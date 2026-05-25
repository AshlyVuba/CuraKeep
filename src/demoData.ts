import { DemoSample } from "./types";

export const demoSamples: DemoSample[] = [
  {
    id: "sample-1",
    title: "Handwritten Shorthand Rx",
    subtitle: "General Practice Prescription Slip",
    type: "prescription",
    difficulty: "Handwritten (Moderate)",
    textEquivalent: `Dr. Sarah Jenkins, MD - Green Valley Clinic
Date: 2026-05-20
Patient: Oliver Thompson
Rx:
1. Tab Paracetamol 500mg PO TDS PRN for fever & pain x 5 days.
2. Tab Amoxicillin 250mg PO BD x 7 days.
3. Topical Hydrocortisone cream 1% BD apply to skin arm rash.
Sig: Follow up in 10 days if symptoms persist.`,
    svgContent: `<svg viewBox="0 0 400 500" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="500" rx="4" fill="#faf9f5" stroke="#e4e2db" stroke-width="4"/>
      <path d="M 15,15 L 385,15 L 385,485 L 15,485 Z" fill="none" stroke="#2a6f97" stroke-width="1" stroke-dasharray="4,4"/>
      
      <!-- Clinic Header -->
      <text x="200" y="50" font-family="'Inter', sans-serif" font-weight="600" font-size="16" fill="#1b4965" text-anchor="middle">GREEN VALLEY CLINIC</text>
      <text x="200" y="68" font-family="'Inter', sans-serif" font-size="10" fill="#62b6cb" text-anchor="middle">DR. SARAH JENKINS, MD — GENERAL PRACTITIONER</text>
      <line x1="40" y1="85" x2="360" y2="85" stroke="#1b4965" stroke-width="1.5"/>
      <line x1="40" y1="88" x2="360" y2="88" stroke="#1b4965" stroke-dasharray="2,2"/>
      
      <!-- Date & Patient Metadata -->
      <text x="50" y="115" font-family="'Courier New', monospace" font-size="11" fill="#4a4a4a">DATE: <tspan font-weight="bold">20/05/2026</tspan></text>
      <text x="50" y="135" font-family="'Courier New', monospace" font-size="11" fill="#4a4a4a">PATIENT: <tspan font-weight="bold">Oliver Thompson</tspan></text>
      <line x1="40" y1="150" x2="360" y2="150" stroke="#e0e0e0" stroke-width="1"/>
      
      <!-- Rx Symbol -->
      <text x="50" y="195" font-family="'Times New Roman', serif" font-size="42" font-weight="bold" fill="#1b4965" font-style="italic">℞</text>
      
      <!-- Handwritten prescription scribble simulations (Cursive style) -->
      <g stroke="none">
        <text x="85" y="195" font-family="'Brush Script MT', 'Comic Sans MS', cursive" font-size="18" fill="#1d3557" font-weight="700">Tab. Paracetamol 500mg PO TDS</text>
        <text x="100" y="215" font-family="'Brush Script MT', 'Comic Sans MS', cursive" font-size="16" fill="#2b2d42">PRN for fever &amp; pain x 5 days</text>
        
        <text x="85" y="255" font-family="'Brush Script MT', 'Comic Sans MS', cursive" font-size="18" fill="#1d3557" font-weight="700">Tab. Amoxicillin 250mg PO BD</text>
        <text x="100" y="275" font-family="'Brush Script MT', 'Comic Sans MS', cursive" font-size="16" fill="#2b2d42">x 7 days</text>
        
        <text x="85" y="315" font-family="'Brush Script MT', 'Comic Sans MS', cursive" font-size="18" fill="#1d3557" font-weight="700">Topical Hydrocortisone 1% cream</text>
        <text x="100" y="335" font-family="'Brush Script MT', 'Comic Sans MS', cursive" font-size="16" fill="#2b2d42">BD - apply to skin arm rash</text>
      </g>
      
      <!-- Doctor's Notes -->
      <text x="50" y="380" font-family="'Inter', sans-serif" font-size="10" fill="#7f8c8d" font-weight="bold">RE-APPT / FOLLOW-UP:</text>
      <text x="50" y="398" font-family="'Brush Script MT', 'Comic Sans MS', cursive" font-size="17" fill="#1d3557">In 10 days if symptoms persist</text>
      
      <!-- Signature line -->
      <line x1="230" y1="440" x2="350" y2="440" stroke="#7f8c8d" stroke-width="1"/>
      <path d="M 240,438 C 250,400 280,390 290,430 C 300,438 310,400 330,425" fill="none" stroke="#2a6f97" stroke-width="2"/>
      <text x="290" y="455" font-family="'Inter', sans-serif" font-size="10" fill="#7f8c8d" text-anchor="middle">Authorized Signature</text>
    </svg>`
  },
  {
    id: "sample-2",
    title: "Clinic Immunization Card",
    subtitle: "Scribbled Pediatric Clinic Card",
    type: "clinic_card",
    difficulty: "Handwritten (Hard - Shorthand)",
    textEquivalent: `Central District Wellness Centre
Department of Pediatrics
Clinic Visit: May 12, 2026
Patient: Baby Leo (6-month checkup)
Diagnosis: 6-month immunization schedule
Meds given: Oral Rotavirus Vaccine Mano, DTaP booster IM injection.
Administer Tab Paracetamol 120mg PO PRN for post-immunization pyrexia/fever Nocte (max QID x 2 days).
Re-appointment date: In 2 months for 8-month follow-up booster.`,
    svgContent: `<svg viewBox="0 0 400 500" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="500" rx="8" fill="#e8f1f2" stroke="#13505b" stroke-width="4"/>
      <rect x="10" y="10" width="380" height="480" fill="none" stroke="#fff" stroke-style="dashed" stroke-width="2"/>
      
      <!-- Header -->
      <rect x="20" y="20" width="360" height="70" fill="#13505b" rx="4"/>
      <text x="200" y="45" font-family="'Inter', sans-serif" font-weight="700" font-size="14" fill="#ffffff" text-anchor="middle">CENTRAL DISTRICT WELLNESS CENTRE</text>
      <text x="200" y="65" font-family="'Inter', sans-serif" font-weight="500" font-size="11" fill="#80e2d9" text-anchor="middle">PEDIATRIC IMMUNIZATION CARD &amp; VISITS</text>
      
      <!-- Card Fields -->
      <text x="40" y="125" font-family="'Inter', sans-serif" font-size="11" fill="#333333" font-weight="bold">CHILD'S NAME:</text>
      <text x="140" y="125" font-family="'Brush Script MT', 'Comic Sans MS', cursive" font-size="18" fill="#003554">Baby Leo</text>
      <line x1="135" y1="130" x2="350" y2="130" stroke="#b0c4de" stroke-width="1"/>
      
      <text x="40" y="155" font-family="'Inter', sans-serif" font-size="11" fill="#333333" font-weight="bold">DATE OF VISIT:</text>
      <text x="140" y="155" font-family="'Brush Script MT', 'Comic Sans MS', cursive" font-size="18" fill="#003554">May 12, 2026</text>
      <line x1="135" y1="160" x2="350" y2="160" stroke="#b0c4de" stroke-width="1"/>
      
      <text x="40" y="185" font-family="'Inter', sans-serif" font-size="11" fill="#333333" font-weight="bold">DIAGNOSIS:</text>
      <text x="140" y="185" font-family="'Brush Script MT', 'Comic Sans MS', cursive" font-size="16" fill="#d90429">Routine 6m checkup &amp; immunizations</text>
      <line x1="135" y1="190" x2="350" y2="190" stroke="#b0c4de" stroke-width="1"/>

      <!-- Clinic notes -->
      <rect x="30" y="210" width="340" height="180" fill="#f8f9fa" rx="4" stroke="#dcdde1" stroke-width="1"/>
      <text x="40" y="235" font-family="'Inter', sans-serif" font-size="10" fill="#7f8c8d" font-weight="bold">ADMINISTERED VACCINATIONS / IMMUNIZATIONS:</text>
      
      <!-- Immunization list marked -->
      <g font-family="'Inter', sans-serif" font-size="11" fill="#2f3640">
        <text x="50" y="260">☑ Rotavirus Vaccine (Oral) Mano (Morn)</text>
        <text x="50" y="280">☑ DTaP-HepB-IPV (6-month dose) IM</text>
      </g>
      
      <!-- Handwritten prescription -->
      <text x="40" y="315" font-family="'Inter', sans-serif" font-size="10" fill="#7f8c8d" font-weight="bold">HOME MEDICATION INSTRUCTIONS / CLINICAL NOTES:</text>
      <text x="50" y="340" font-family="'Brush Script MT', 'Comic Sans MS', cursive" font-size="17" fill="#1b4965">Paracetamol 120mg PO PRN for pyrexia</text>
      <text x="50" y="360" font-family="'Brush Script MT', 'Comic Sans MS', cursive" font-size="16" fill="#1b4965">Nocte. (Max QID - keep watch for high temp)</text>

      <!-- Next appt schedule -->
      <text x="40" y="420" font-family="'Inter', sans-serif" font-size="11" fill="#333333" font-weight="bold">NEXT APPOINTMENT:</text>
      <text x="175" y="420" font-family="'Brush Script MT', 'Comic Sans MS', cursive" font-size="18" fill="#d90429">In 2 months (for 8-month follow-up)</text>
      <line x1="170" y1="425" x2="360" y2="425" stroke="#b0c4de" stroke-width="1"/>
      
      <!-- Nurse signature -->
      <text x="240" y="475" font-family="'Inter', sans-serif" font-size="9" fill="#7f8c8d">Sister Margaret, RN</text>
      <path d="M 245,465 C 265,455 285,455 295,468" fill="none" stroke="#13505b" stroke-width="1.5"/>
    </svg>`
  },
  {
    id: "sample-3",
    title: "Printed Discharge Summary",
    subtitle: "Post-Surgical Hospital Letter",
    type: "discharge_summary",
    difficulty: "Printed (Easy)",
    textEquivalent: `ST. JUDE MEDICAL CENTER
Department of Surgery
Discharge Summary Report
Discharge Date: 2026-05-15
Patient Name: Evelyn Vance
Consultant Surgeon: Dr. Robert Adams, FRCSEd
Primary Diagnosis: Acute Mild Appendicitis
Procedure Performed: Laparoscopic Appendectomy (Complication-free)
Medication Plan:
1. Ciprofloxacin 500 mg PO BD (twice daily) for 7 days.
2. Ibuprofen 400 mg PO QID (four times daily) PRN (as needed for pain) x 5 days.
Next Scheduled Appointment: In 2 weeks with Dr. Adams.
Safety warning: Seek emergency care immediately if patient experiences temperature above 38.5C, severe abdominal bloating, or sudden surgical wound leakage.`,
    svgContent: `<svg viewBox="0 0 400 500" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="500" rx="4" fill="#ffffff" stroke="#ced6e0" stroke-width="3"/>
      
      <!-- Header with Hospital Logo -->
      <g transform="translate(30, 20)">
        <rect x="0" y="5" width="40" height="40" fill="#e84118" rx="4"/>
        <text x="20" y="32" font-family="'Inter', sans-serif" font-weight="900" font-size="24" fill="#ffffff" text-anchor="middle">+</text>
        <text x="50" y="22" font-family="'Inter', sans-serif" font-weight="800" font-size="13" fill="#2f3640">ST. JUDE MEDICAL CENTER</text>
        <text x="50" y="36" font-family="'Inter', sans-serif" font-size="9" fill="#718093" letter-spacing="1">DEPT OF GENERAL SURGERY</text>
      </g>
      <line x1="20" y1="75" x2="380" y2="75" stroke="#dfe4ea" stroke-width="2"/>
      
      <!-- Main Fields Styled Like Printed Document -->
      <g font-family="'Arial', sans-serif" font-size="10" fill="#2f3640" transform="translate(30, 95)">
        <text x="0" y="10" font-weight="bold" fill="#718093">DISCHARGE CLINICAL REPORT</text>
        
        <text x="0" y="35" font-weight="bold">PATIENT NAME:</text>
        <text x="110" y="35" font-weight="normal">Evelyn Vance</text>
        
        <text x="0" y="52" font-weight="bold">DISCHARGE DATE:</text>
        <text x="110" y="52" font-weight="normal">2026-05-15</text>
        
        <text x="0" y="69" font-weight="bold">SURGEON:</text>
        <text x="110" y="69" font-weight="normal">Dr. Robert Adams, FRCSEd</text>
        
        <text x="0" y="86" font-weight="bold">DIAGNOSIS:</text>
        <text x="110" y="86" font-style="italic" font-weight="bold">Acute Mild Appendicitis</text>

        <text x="0" y="103" font-weight="bold">PROCEDURE:</text>
        <text x="110" y="103" font-weight="normal">Laparoscopic Appendectomy (Uncomplicated)</text>
      </g>
      
      <line x1="30" y1="215" x2="370" y2="215" stroke="#dfe4ea" stroke-width="1"/>
      
      <!-- Prescribed Meds Table Header -->
      <g font-family="'Arial', sans-serif" font-size="10" transform="translate(30, 235)">
        <text x="0" y="0" font-weight="bold" fill="#1e3799">POST-OPERATIVE DISCHARGE MEDICATIONS Plan:</text>
        
        <rect x="0" y="12" width="340" height="18" fill="#f1f2f6" stroke="#ced6e0"/>
        <text x="10" y="24" font-weight="bold" font-size="9">MEDICATION</text>
        <text x="130" y="24" font-weight="bold" font-size="9">DOSAGE</text>
        <text x="190" y="24" font-weight="bold" font-size="9">ROUTE/FREQ</text>
        <text x="280" y="24" font-weight="bold" font-size="9">DURATION</text>
        
        <!-- Table Row 1 -->
        <text x="10" y="44" font-weight="bold">1. Ciprofloxacin</text>
        <text x="130" y="44">500 mg</text>
        <text x="190" y="44">PO BD</text>
        <text x="280" y="44">7 Days</text>
        
        <!-- Table Row 2 -->
        <text x="10" y="64" font-weight="bold">2. Ibuprofen</text>
        <text x="130" y="64">400 mg</text>
        <text x="190" y="64">PO QID (PRN)</text>
        <text x="280" y="64">5 Days</text>
        
        <!-- Booking & Follow up -->
        <line x1="0" y1="80" x2="340" y2="80" stroke="#f1f2f6" stroke-width="1"/>
        <text x="0" y="98" font-weight="bold">Next Appointment Booking:</text>
        <text x="150" y="98" fill="#e84118">In 2 weeks with Dr. Adams</text>
        
        <!-- Warnings block -->
        <rect x="0" y="112" width="340" height="42" fill="#fff5f5" stroke="#ffcccc" stroke-width="1" rx="2"/>
        <text x="10" y="126" font-weight="bold" fill="#c0392b" font-size="8">WARNING:</text>
        <text x="10" y="137" fill="#c0392b" font-size="8">Contact ER immediately if temperature exceeds 38.5C,</text>
        <text x="10" y="147" fill="#c0392b" font-size="8">experiences severe abdominal bloating, or sudden wound drainage.</text>
      </g>
      
      <!-- Bottom Footer -->
      <text x="200" y="485" font-family="'Arial', sans-serif" font-size="8" fill="#a4b0be" text-anchor="middle">ST. JUDE MEDICAL DISCHARGE DOCUMENT RECORD #8874-9</text>
    </svg>`
  },
  {
    id: "sample-4",
    title: "Multilingual/Abbrev. Clinic Card",
    subtitle: "Complex Shorthand & Mixed Languages",
    type: "abbreviation_heavy",
    difficulty: "Mixed Layout",
    textEquivalent: `Siyabonga Clinic - General Practitioner Notes
Aphiwe Avuba (Patient Name)
Date: 2026-05-24
Symptom: Severe gastroesophageal reflux & localized joint inflammation.
Treatment and Medication Plan:
1. Omeprazole 20mg PO Nocte x 14 days (before dinner).
2. Ibuprofen 400mg PO TDS pc (post cibum - write 'after meals') for severe swelling for 10 days.
3. Gaviscon liquid 10ml PO BD and PRN (max 40ml/day).
4. Sorbact dressing Topical apply directly Mano.
Warning / critical safety flags: Patient reports mild allergy to penicillin class. Do not admin penicillins or cephalosporins.
Next Visit: 2 weeks.`,
    svgContent: `<svg viewBox="0 0 400 500" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="500" rx="4" fill="#f0fdf4" stroke="#16a34a" stroke-width="4"/>
      <path d="M 12,12 L 388,12 L 388,488 L 12,488 Z" fill="none" stroke="#22c55e" stroke-width="1"/>
      
      <!-- Clinic Header -->
      <text x="200" y="45" font-family="'Inter', sans-serif" font-weight="800" font-size="15" fill="#14532d" text-anchor="middle">SIYABONGA CLINIC &amp; WALLET ENGINE</text>
      <text x="200" y="60" font-family="'Inter', sans-serif" font-size="9" fill="#15803d" text-anchor="middle">DR. K.B. NKOSI — MEDICAL PRACTITIONER</text>
      <line x1="40" y1="75" x2="360" y2="75" stroke="#22c55e" stroke-width="1.5"/>
      <line x1="40" y1="78" x2="360" y2="78" stroke="#16a34a" stroke-dasharray="3,3"/>
      
      <!-- Patient Information -->
      <text x="45" y="110" font-family="'Courier New', monospace" font-size="11" fill="#14532d">PATIENT NAME: <tspan font-weight="bold" fill="#000">Aphiwe Avuba</tspan></text>
      <text x="45" y="128" font-family="'Courier New', monospace" font-size="11" fill="#14532d">DATE: <tspan font-weight="bold" fill="#000">May 24, 2026</tspan></text>
      <line x1="40" y1="145" x2="360" y2="145" stroke="#e0e0e0" stroke-width="1"/>
      
      <!-- Prescription Body with Heavy Shorthand -->
      <text x="45" y="175" font-family="'Inter', sans-serif" font-weight="bold" font-size="11" fill="#15803d">Rx (PRESCRIPTION SLIP):</text>
      
      <g stroke="none" font-family="'Brush Script MT', 'Comic Sans MS', cursive" font-size="17" fill="#1e293b">
        <text x="50" y="205">1. Omeprazole 20mg PO Nocte x 14 days</text>
        <text x="70" y="223">(take before meal for reflux)</text>
        
        <text x="50" y="255">2. Ibuprofen 400mg PO TDS pc (after meals)</text>
        <text x="70" y="273">for joint inflammation x 10 days</text>
        
        <text x="50" y="305">3. Gaviscon liquid 10ml PO BD &amp; PRN</text>
        
        <text x="50" y="335">4. Sorbact dressing Topical apply Mano</text>
      </g>
      
      <!-- Critical allergies & Shorthand Flags -->
      <rect x="40" y="365" width="320" height="55" fill="#fef2f2" stroke="#fecaca" stroke-width="1" rx="4"/>
      <text x="50" y="382" font-family="'Inter', sans-serif" font-weight="bold" font-size="9" fill="#991b1b">CRITICAL PATIENT WARNING:</text>
      <text x="50" y="398" font-family="'Inter', sans-serif" font-weight="medium" font-size="10" fill="#991b1b">Allergies: Penicillin Class. Do not administer</text>
      <text x="50" y="410" font-family="'Inter', sans-serif" font-weight="medium" font-size="10" fill="#991b1b">penicillin class compounds or cephalosporins.</text>
      
      <!-- Footnotes -->
      <text x="45" y="445" font-family="'Inter', sans-serif" font-size="10" fill="#7f8c8d" font-weight="bold">NEXT VISIT: <tspan font-weight="normal" fill="#16a34a">In 2 weeks</tspan></text>
      <line x1="240" y1="465" x2="350" y2="465" stroke="#7f8c8d" stroke-width="1"/>
      <text x="295" y="480" font-family="'Inter', sans-serif" font-size="9" fill="#7f8c8d" text-anchor="middle">Practitioner Signature</text>
    </g>
    </svg>`
  }
];
