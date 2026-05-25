/**
 * TypeScript definitions for the Medical Data Extraction Engine
 */

export interface Medication {
  medication_name: string;
  dosage: string;
  frequency: string;
  duration: string | null;
  instructions_simplified: string;
}

export interface MedicalExtractionData {
  patient_name: string | null;
  date_of_visit: string | null; // YYYY-MM-DD format if identifiable, otherwise null
  facility_name: string | null;
  diagnoses: string[];
  medications: Medication[];
  next_appointment: string | null;
  critical_flags: string | null;
}

export interface SavedRecord {
  id: string;
  timestamp: string;
  filename: string;
  status: "success" | "warning" | "partial";
  sourceType: "upload" | "demo";
  sourceName: string;
  sourceImage: string | null; // Base64 or local symbol
  extractedData: MedicalExtractionData;
}

export interface DemoSample {
  id: string;
  title: string;
  subtitle: string;
  type: "prescription" | "clinic_card" | "discharge_summary" | "abbreviation_heavy";
  difficulty: "Handwritten (Moderate)" | "Printed (Easy)" | "Handwritten (Hard - Shorthand)" | "Mixed Layout";
  textEquivalent: string;
  svgContent: string; // inline SVG markup that simulates a medical slip
}
