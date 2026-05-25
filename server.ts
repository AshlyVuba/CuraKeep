import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Set up JSON body parser with increased limit for base64 images
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Lazy initializer for GoogleGenAI
let ai: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!ai) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not defined. Please add it in Settings > Secrets.");
    }
    ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return ai;
}

// REST Api endpoint to check secrets status
app.get("/api/config-status", (req, res) => {
  res.json({
    hasApiKey: !!process.env.GEMINI_API_KEY,
  });
});

// Primary OCR & Clinical Reasoning Extraction Endpoint
app.post("/api/extract", async (req, res) => {
  try {
    const { image, mimeType, textFallback, filename } = req.body;

    const googleAi = getGeminiClient();

    let contentsParts: any[] = [];

    if (image) {
      // Clean base64 header if sent by frontend
      const base64Data = image.replace(/^data:image\/\w+;base64,/, "");
      contentsParts.push({
        inlineData: {
          mimeType: mimeType || "image/png",
          data: base64Data,
        },
      });
    }

    // Add prompt instructions
    let promptText = `Please analyze the attached medical document image (or transcription text below) and extract all relevant fields into the requested JSON schema, performing necessary OCR, clinical normalization, and translating shorthand frequencies/routes.

Clinical shorthand translation cheat-sheet:
- Frequency: BD / b.i.d -> Twice a day
- Frequency: TDS / t.i.d -> Three times a day
- Frequency: QID / q.i.d -> Four times a day
- Frequency: Mano -> In the morning
- Frequency: Nocte -> At night
- Frequency: PRN -> As needed
- Route: PO -> By mouth
- Route: Topical -> Apply to skin

If any critical clinical information (like a dosage or medication frequency) is partially or fully illegible, unreadable, or missing, immediately note this inside 'critical_flags'. This is crucial for patient safety.
If some fields like Patient Name, Facility Name, Diagnoses, or Next Appointment are missing, do not hallucinate; return null for these.
`;

    if (textFallback) {
      promptText += `\n\nFallback text transcript of document:\n"${textFallback}"`;
    }

    contentsParts.push({ text: promptText });

    const systemInstruction = `You are an advanced medical data extraction engine designed for digital health wallets.
Your primary task is to perform high-accuracy Optical Character Recognition (OCR) and clinical reasoning on images of handwritten or printed medical documents, clinic cards, prescriptions, and discharge summaries.

CLINICAL TRANSLATION RULES:
Translate complex clinical shorthand and abbreviations into plain, empathetic, everyday language for the patient:
- "BD/b.i.d" -> "Twice a day", "TDS/t.i.d" -> "Three times a day", "QID/q.i.d" -> "Four times a day", "Mano" -> "In the morning", "Nocte" -> "At night", "PRN" -> "As needed".
- "PO" -> "By mouth", "Topical" -> "Apply to skin".
- Normalize outputs into clear English if local languages and shorthand are mixed, preserving the precise medical intent.

STRICT CONSTRAINTS:
1. Guard Rails: Do not assume, guess, or hallucinate. If a field is omitted, illegible, or cut off, return null for that field.
2. Safety: If a dosage or frequency is completely unreadable, flag it immediately in the \`critical_flags\` field.
`;

    const response = await googleAi.models.generateContent({
      model: "gemini-3.5-flash",
      contents: { parts: contentsParts },
      config: {
        systemInstruction,
        temperature: 0.1, // low temperature for precise extraction
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            patient_name: {
              type: Type.STRING,
              description: "The patient's full name, or null if omitted, illegible, or cut off.",
            },
            date_of_visit: {
              type: Type.STRING,
              description: "Date of visit in YYYY-MM-DD format if identifiable, otherwise null.",
            },
            facility_name: {
              type: Type.STRING,
              description: "Name of the clinic, hospital, workspace, or practice, or null.",
            },
            diagnoses: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Array of identified conditions, symptoms, or reasons for visit written in clear plain English.",
            },
            medications: {
              type: Type.ARRAY,
              description: "Collection of extracted medications.",
              items: {
                type: Type.OBJECT,
                properties: {
                  medication_name: {
                    type: Type.STRING,
                    description: "Standardized generic or brand name of the medication.",
                  },
                  dosage: {
                    type: Type.STRING,
                    description: "Dosage of the medicine (e.g. 500mg, 20ml, 1 tablet).",
                  },
                  frequency: {
                    type: Type.STRING,
                    description: "Translated, patient-friendly frequency written in plain language (e.g., 'Three times a day', 'Twice a day', 'As needed').",
                  },
                  duration: {
                    type: Type.STRING,
                    description: "e.g., 5 days, 1 month, or null if not specified.",
                  },
                  instructions_simplified: {
                    type: Type.STRING,
                    description: "Clear, empathetic patient instructions in plain language explaining dosage, route, and timing: e.g. 'Take 1 tablet by mouth twice a day after meals.' PO -> By mouth, Topical -> Apply to skin.",
                  },
                },
                required: ["medication_name", "dosage", "frequency", "duration", "instructions_simplified"],
              },
            },
            next_appointment: {
              type: Type.STRING,
              description: "Date string, descriptive timing (e.g., 'In 2 weeks', '2026-06-15'), or null.",
            },
            critical_flags: {
              type: Type.STRING,
              description: "String highlighting urgent warnings, high risks, missing critical dosages, unreadable instructions, or null if perfectly clear.",
            },
          },
          required: [
            "patient_name",
            "date_of_visit",
            "facility_name",
            "diagnoses",
            "medications",
            "next_appointment",
            "critical_flags",
          ],
        },
      },
    });

    const textOutput = response.text;
    if (!textOutput) {
      throw new Error("Empty response returned from Gemini extraction model.");
    }

    const parsedData = JSON.parse(textOutput.trim());
    return res.json({
      success: true,
      data: parsedData,
      rawOutput: textOutput,
    });
  } catch (error: any) {
    console.error("Extraction error:", error);
    return res.status(500).json({
      success: false,
      error: error.message || "An unknown error occurred during medical extraction.",
    });
  }
});

// Configure Vite middleware in development or serve static files in production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express server running on http://localhost:${PORT} in ${process.env.NODE_ENV || "development"} mode.`);
  });
}

startServer();
