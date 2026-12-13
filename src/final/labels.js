const SHORT = {
  "Induction and Maintenance": "Induction", "Anesthesia Monitoring": "Monitoring", "Anesthetic Complications and CPR": "CPR",
  "Anesthesia Equipment": "Equipment", "Physiological Life Stages": "Life stages", "Mechanical Ventilation": "Ventilation",
  "Equine Anesthesia": "Equine anes", "Pig Anesthesia": "Pig anes", "Surgical Asepsis and Sterility": "Asepsis",
  "Suture Materials and Needles": "Suture", "Abdominal Radiographs I": "Abd rads", "Surgical Approaches to the Abdomen": "Abd approach",
  "Wound Management": "Wounds", "Thoracic Radiographs": "Thoracic rads", "Basics of Abdominal Ultrasound": "Abd US",
  "MSK Radiographs (Bone Disease and Fractures)": "MSK rads",
  "Transfusion Medicine": "Transfusion", "Approach to Anemia and Thrombocytopenia": "Anemia/plts", "Common Immune-Mediated Diseases": "IMD",
  "Vector-Borne Diseases in Small Animals": "SA VBD", "Morphologic Diagnosis": "Morph dx", "Viral Diseases in Companion Animals": "CA viruses",
  "Equine Vector-Borne and Viral Diseases": "Equine VBD", "Vector-Borne Diseases in Production Animals": "Livestock VBD",
  "Viral Diseases in Production Animals": "PA viruses", "Bacterial Diseases in Livestock": "LA bacteria", "Antimicrobial Stewardship": "Stewardship",
  "Prescribing in Livestock Species": "LA prescribing", "Systemic Fungal Infections": "Fungal", "Mast Cell Tumors": "Mast cell",
  "Public Health 2: Food Safety": "Food safety", "Public Health 3: Bovine TB and Testing": "Bovine TB", "Introduction to Oncology": "Intro onc",
  "Lymphoma in Dogs and Cats": "Lymphoma", "Sarcomas (OSA, HSA, STSA)": "Sarcomas", "Bone Marrow and Leukemia": "Marrow",
  "Large Animal Tumors": "LA tumors", "Arrhythmias": "Arrhythmias", "Interpreting ECGs": "ECGs", "Acquired Cardiac Disease": "Acquired CD",
  "Congenital Cardiac Disease": "Congenital CD", "Congestive Heart Failure": "CHF", "Pulmonary Patterns": "Lung patterns",
  "Shock and Sepsis": "Shock", "Coagulation Disorders": "Coagulation", "Pericardial Disease": "Pericardial",
  "Systemic and Pulmonary Hypertension": "Hypertension", "Vascular Parasitic Diseases": "Vascular paras", "Effusions": "Effusions",
  "Thoracic Trauma": "Chest trauma", "Small Animal Nasal Disorders": "Nasal", "Respiratory Emergencies": "Resp emerg",
  "Equine Airway Surgery 1": "Eq airway surg", "Surgical Approaches to the Thorax": "Thorax surg", "Cardiovascular Anesthesia": "CV anes",
  "Acid-Base and A-a Gradient": "Acid-base", "SA Lower Airway 2": "SA airway", "Lower Airway Disease in Pigs": "Pig airway",
  "Equine Upper Airway Surgery Cases": "Eq URT cases", "CV and Respiratory Toxins": "Toxins", "Pruritic Diseases Part I": "Pruritus",
  "Focal-to-Multifocal Alopecia": "Focal alopecia", "Erosive and Crusting Dermatoses": "Erosive derm", "Equine Respiratory Conditions": "Equine resp",
  "Otitis Externa and Media/Interna": "Otitis", "Alopecia": "Alopecia", "Nodular Diseases": "Nodular", "Feline Dermatoses": "Feline derm",
  "Butts, Paws, and Others": "Butts, paws", "Corneal Injury and Disease": "Cornea", "Eye Exam and Ocular Pharmacology": "Eye exam",
  "Diseases of the Eyelids": "Eyelids", "Conjunctiva and Lacrimal System": "Conjunctiva", "Disorders of the Lens": "Lens",
  "Farm Animal Dermatology": "Farm derm", "Diseases of the Uvea": "Uvea", "Glaucoma": "Glaucoma", "Posterior Segment": "Posterior seg",
  "Ocular Signs of Systemic Disease": "Systemic eye", "Large Animal Eye Disease": "LA eye",
};
const isX = (q) => q.weeks.length > 1;
const lecName = (q) => q.lec.replace(/^W\d+: /, "");
const keyName = (q) => isX(q) ? q.mods.map((m) => "M" + m).join("+") + " " + q.weeks.slice(0, 2).map((w) => "W" + w).join("+")
  : `M${q.mods[0]} W${q.weeks[0]} ${SHORT[lecName(q)]}`;
const pill = (q) => q.lec;
const MODS = { 1: "Module 1 (Weeks 1-3)", 2: "Module 2 (Weeks 4-7)", 3: "Module 3 (Weeks 8-11)", 4: "Module 4 (Weeks 12-15)" };
const DISC = ["Anesthesia", "Surgery", "Imaging", "Clinical pathology", "Infectious disease", "Oncology", "Cardiorespiratory", "Dermatology", "Ophthalmology", "Public health and pharmacology"];
const SPEC = ["Dog", "Cat", "Horse", "Cattle", "Small ruminant", "Pig", "Camelid", "Multiple"];
module.exports = { SHORT, isX, lecName, keyName, pill, MODS, DISC, SPEC };
