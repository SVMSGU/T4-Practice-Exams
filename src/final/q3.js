// Final Mock Exam, Module 3 items (Weeks 8-11). Correct option is listed FIRST.
module.exports = [
  // ---------------- Week 8 ----------------
  { id: "M3-01", lec: "W8: Arrhythmias", weeks: [8], mods: [3],
    stem: "A 9-year-old male neutered Labrador Retriever is in the ICU 18 hours after splenectomy for a splenic mass. He is alert, with pink mucous membranes, a CRT under 2 seconds, strong femoral pulses, and a systolic pressure of 120 mmHg. The continuous lead II ECG shows sinus complexes at about 130 bpm alternating with runs of wide, bizarre QRS complexes at about 140 bpm that have no preceding P waves. The wide complexes are not premature, and fusion complexes appear where the two rhythms change over. Which rhythm is this?",
    options: ["Accelerated idioventricular rhythm", "Paroxysmal ventricular tachycardia", "Third-degree AV block", "Atrial fibrillation", "Multiform ventricular premature complexes"],
    why: "The ventricular rate (about 140 bpm) is similar to the sinus rate (about 130 bpm), the wide complexes are not premature, and fusion beats mark the transitions. The Arrhythmias Part 1 slides define accelerated idioventricular rhythm (AIVR) by sinus and ventricular rates that are similar, note that it is common after GDV, and advise no specific treatment unless it becomes rapid. The same lecture lists splenic disease as a cause of arrhythmias that usually resolve.",
    wrong: [
      "Runs of wide complexes suggest ventricular tachycardia, but the slides describe paroxysmal VT as a fast rhythm, whereas here the ventricular rate matches the sinus rate.",
      "Third-degree block has no relationship between P waves and QRS complexes with slow escape beats, but here normal sinus complexes are conducted between the runs.",
      "Atrial fibrillation is irregularly irregular with f waves instead of P waves, but this dog has normal P waves before every sinus complex.",
      "Wide bizarre complexes of different shapes suggest VPCs, but the slides stress that VPCs are premature, and these complexes are not."
    ],
    disc: "Cardiorespiratory", species: "Dog", type: "Diagnosis",
    flags: "None" },

  { id: "M3-02", lec: "W8: Interpreting ECGs", weeks: [8], mods: [3],
    stem: "An 8-week-old female Toy Poodle (1.1 kg) has been weak and has eaten little for 24 hours since moving to a new home. Rectal temperature is 38.6 C, and serum potassium is 4.4 mmol/L (RI 3.6-5.5). A lead II ECG at 50 mm/sec shows a regular rhythm with a P wave before every QRS complex, a constant P-R interval, and normal QRS complexes. There are 50 small boxes between consecutive R waves. Which cause of this rhythm should be checked for first?",
    options: ["Hypoglycemia", "Hyperkalemia", "Hypothermia", "Hyperthyroidism", "Fever"],
    why: "At 50 mm/sec, heart rate is 3000 divided by the small boxes between R waves, so 3000/50 = 60 bpm, a sinus bradycardia for a puppy (normal up to 220 bpm). The Interpreting ECGs table lists hypoglycemia, hypothermia, hyperkalemia, late shock, and drugs as bradycardia causes, and the Arrhythmias Part 1 slide on sinus bradycardia warns that puppies get hypoglycemic. With normal temperature and potassium, hypoglycemia in a young toy puppy that is not eating is the cause to check first.",
    wrong: [
      "Hyperkalemia is on the bradycardia list, but this puppy's potassium is within the reference interval.",
      "Hypothermia also slows the heart, but her rectal temperature of 38.6 C is normal.",
      "Hyperthyroidism is a listed cause of sinus tachycardia, so it does not explain a rate of 60 bpm.",
      "Fever is a listed cause of sinus tachycardia, and this puppy is bradycardic with a normal temperature."
    ],
    disc: "Cardiorespiratory", species: "Dog", type: "Calculation",
    flags: "Supplied values: temperature and potassium (with RI) given to exclude other bradycardia causes." },

  { id: "M3-03", lec: "W8: Acquired Cardiac Disease", weeks: [8], mods: [3],
    stem: "A 4-year-old male neutered pit bull terrier has mild exercise intolerance and a soft systolic murmur. For 3 years he has eaten a boutique grain-free diet based on peas and lentils. Echocardiography shows a dilated, poorly contractile left ventricle with left atrial enlargement. Thoracic radiographs show no pulmonary edema or pleural fluid, the ECG shows sinus rhythm with no VPCs, and whole-blood taurine is within the reference interval. Pimobendan is started. Which additional recommendation is most likely to improve his outcome?",
    options: ["WSAVA-approved diet", "Taurine supplementation", "L-carnitine supplementation", "Sotalol therapy", "Furosemide therapy"],
    why: "A dilated, weak left ventricle in a dog of a listed breed fed a grain-free boutique diet fits diet-associated secondary DCM, which the Acquired Cardiac Diseases slides say is not all due to taurine. The slides tell clinicians to have owners purchase WSAVA-approved diets, note that returning to an appropriate diet has allowed some dogs to improve, and list changing a boutique diet in DCM treatment and prognosis (increased median survival).",
    wrong: [
      "Taurine deficiency historically caused nutritional DCM in cats, but the slides stress that boutique diet DCM is not all due to taurine, and his taurine is normal.",
      "L-carnitine deficiency is the secondary DCM listed for Cockers, Goldens, and Newfies, while the key step for diet-associated DCM is changing the diet.",
      "Sotalol treats ARVC when a Holter recording shows over 50-100 VPCs per day, and this dog has no VPCs.",
      "Furosemide treats congestive heart failure, and he has no pulmonary edema or effusion."
    ],
    disc: "Cardiorespiratory", species: "Dog", type: "Management",
    flags: "Supplied: taurine result." },

  { id: "M3-04", lec: "W8: Congenital Cardiac Disease", weeks: [8], mods: [3],
    stem: "A 3-month-old female alpaca cria grows slowly and tires when the herd runs. She has a holosystolic plateau murmur loudest on the right chest wall and a softer systolic murmur at the left heart base. Mucous membranes are pink, PCV is 32% (RI 25-45%), pulses are normal (not bounding), and there is no jugular distension, ascites, or split second heart sound. Which congenital defect is most likely?",
    options: ["Ventricular septal defect", "Patent ductus arteriosus", "Tetralogy of Fallot", "Atrial septal defect", "Tricuspid dysplasia (Ebstein-like)"],
    why: "The Congenital Cardiac Conditions slides list ruminants, horses, and alpacas for VSD and describe a holosystolic murmur heard best on the right. A VSD can also create a functional pulmonic stenosis, which explains the softer left basilar murmur. Mild signs fit the slide note that clinical signs range from none to exercise intolerance depending on defect size.",
    wrong: [
      "PDA occurs in any species, but it causes a continuous left basilar murmur with bounding pulses, and this cria's pulses are normal.",
      "Tetralogy includes a VSD, but the slides describe cyanosis-driven polycythemia and exertional weakness, and this cria is pink with a normal PCV.",
      "ASD is listed for ruminants and pigs, but its clue is a split second heart sound, which is absent here.",
      "Tricuspid dysplasia produces right heart enlargement and right-sided CHF, and this cria has no jugular distension or ascites."
    ],
    disc: "Cardiorespiratory", species: "Camelid", type: "Diagnosis",
    flags: "Supplied value: alpaca PCV reference interval." },

  { id: "M3-05", lec: "W8: Congestive Heart Failure", weeks: [8], mods: [3],
    stem: "An 8-year-old male Doberman Pinscher with dilated cardiomyopathy has fainted twice on walks and tires quickly. Heart rate is 150 bpm, femoral pulses are weak, and the CRT is 2.5 seconds. Lungs are clear, there is no jugular distension, and no fluid wave is felt. Thoracic radiographs show no pulmonary edema or pleural fluid. BUN is 48 mg/dL (RI 7-27) and creatinine is 2.1 mg/dL (RI 0.5-1.5) with a urine specific gravity of 1.045. Which physiologic process best explains his findings?",
    options: ["Low-output forward failure", "Left-sided backward failure", "Right-sided backward failure", "Pressure-overload hypertrophy", "Pulmonary hypertension"],
    why: "The CHF slides separate backward failure (respiratory signs, ascites) from signs of low cardiac output, called forward failure: exercise intolerance, syncope, pre-renal azotemia, and cyanosis. This dog has syncope, exercise intolerance, weak pulses, and azotemia with concentrated urine, but no edema, effusion, or ascites, so forward failure explains the picture.",
    wrong: [
      "Left-sided backward failure is common with DCM, but it causes pulmonary edema, and his lungs and radiographs are clear.",
      "Right-sided backward failure causes ascites, hepatic congestion, and jugular pulses, none of which are present.",
      "Pressure overload causes concentric hypertrophy, but DCM is a pump failure with a dilated, weak ventricle.",
      "The slides link pulmonary hypertension to ascites with right ventricular hypertrophy on POCUS, which this dog does not have."
    ],
    disc: "Cardiorespiratory", species: "Dog", type: "Interpretation",
    flags: "Supplied values: BUN, creatinine, and USG." },

  { id: "M3-06", lec: "W8: Pulmonary Patterns", weeks: [8], mods: [3],
    stem: "An 11-year-old spayed female Miniature Schnauzer with pituitary-dependent hyperadrenocorticism has thoracic radiographs before a dental procedure. She has no cough and a normal resting respiratory rate. The bronchial walls throughout both lungs appear as thin, sharply marginated, mineral-opaque rings and parallel lines. The bronchi taper normally, and there are no soft-tissue nodules, alveolar changes, or hazy interstitial opacity. Which interpretation fits best?",
    options: ["Bronchial mineralization", "Pulmonary osteomas", "Bronchiectasis", "Peribronchial cuffing", "Miliary interstitial nodules"],
    why: "The Imaging of the Thorax II slides describe bronchial mineralization (dystrophic mineralization of the bronchial wall or of endobronchial plugs) as a sequel of chronic bronchitis that is most common in cats but can be seen in dogs with hyperadrenocorticism. Mineral-opaque, sharply marginated bronchial walls in a dog with known hyperadrenocorticism and no respiratory signs fit this finding.",
    wrong: [
      "Pulmonary osteomas are mineral opacities, but the slides describe them as discrete nodules not adjacent to a bronchus, not lines along the bronchial walls.",
      "Bronchiectasis affects the bronchi, but its radiographic hallmark is bronchi that fail to taper, and these taper normally.",
      "Peribronchial cuffing also makes donuts and tram lines, but it comes from soft-tissue cells or fluid around the bronchi, not mineral.",
      "Miliary nodules are a structured interstitial pattern of many small nodules, and none are present."
    ],
    disc: "Imaging", species: "Dog", type: "Interpretation",
    flags: "None" },

  // ---------------- Week 9 ----------------
  { id: "M3-07", lec: "W9: Shock and Sepsis", weeks: [9], mods: [3],
    stem: "A 7-year-old male Doberman Pinscher with dilated cardiomyopathy collapses at home. Heart rate is 180 bpm with frequent multiform VPCs, pulses are weak, mucous membranes are pale, the CRT is 3 seconds, systolic pressure is 78 mmHg, and crackles are heard. POCUS shows B-lines and left atrial enlargement. Lactate is 5.2 mmol/L (RI under 2.5). Oxygen and IV furosemide have been started. Which additional therapy best supports his perfusion?",
    options: ["IV pimobendan bolus", "Dobutamine CRI", "Isotonic crystalloid boluses", "Norepinephrine CRI", "Synthetic colloid bolus"],
    why: "Poor contractility with pulmonary edema and hypotension is cardiogenic shock with concurrent heart failure, so the Shock and Sepsis slides say fluid therapy is typically contraindicated and an inotrope is needed. The slides list dobutamine (adverse effects: tachyarrhythmias) and pimobendan, an inodilator given at 0.15 mg/kg IV that does not cause arrhythmias. With frequent multiform VPCs already present, pimobendan is the safer inotrope.",
    wrong: [
      "Dobutamine is a listed inotrope for poor contractility, but the slides warn it causes tachyarrhythmias, which this dog already has.",
      "Fluids are the cornerstone of most shock, but the slides make cardiogenic shock with heart failure the exception.",
      "Norepinephrine is the first-line vasopressor for vasodilation in distributive shock, not for a weak, failing pump.",
      "Colloids expand volume, but the slides warn against them in patients prone to fluid overload, including those with cardiac disease."
    ],
    disc: "Cardiorespiratory", species: "Dog", type: "Management",
    flags: "None" },

  { id: "M3-08", lec: "W9: Coagulation Disorders", weeks: [9], mods: [3],
    stem: "A 4-month-old Belgian draft filly bled for hours after removal of a jugular catheter and keeps oozing from a small wire laceration. She nurses well and has had no access to moldy hay or rodent bait. Platelet count is 210 x 10^3/uL (RI 100-350), buccal mucosal bleeding time is normal, PT is 10 seconds (RI 9-12), aPTT is 85 seconds (RI 35-55), and fibrinogen is normal. Which disorder is most likely?",
    options: ["Prekallikrein deficiency", "Hemophilia A", "Von Willebrand disease", "Moldy sweet clover toxicosis", "Disseminated intravascular coagulation"],
    why: "A normal platelet count and bleeding time show that primary hemostasis is intact, so this is a secondary (coagulation factor) defect. The Coagulation Disorders slides list rare inherited secondary disorders: hemophilia A (factor VIII, males only) and prekallikrein deficiency in Belgians and Miniature horses, with testing for the specific factor. A Belgian filly fits prekallikrein deficiency.",
    wrong: [
      "Hemophilia A is an inherited factor defect, but the slides state it affects males only, and this is a filly.",
      "Von Willebrand disease is the most common inherited bleeding disorder in dogs, but it is a primary hemostatic defect with a prolonged bleeding time, and hers is normal.",
      "Moldy sweet clover blocks vitamin K-dependent factors, and the slides state PT prolongs first, but her PT is normal and she had no exposure.",
      "DIC causes both bleeding and clotting with abnormal platelets, FDPs, and other tests, while her platelets and fibrinogen are normal."
    ],
    disc: "Clinical pathology", species: "Horse", type: "Diagnosis",
    flags: "Supplied values: equine coagulation reference intervals and aPTT result; the slides do not state which screening test prekallikrein deficiency prolongs (the deciding clues are breed and sex)." },

  { id: "M3-09", lec: "W9: Pericardial Disease", weeks: [9], mods: [3],
    stem: "A 4-year-old Holstein cow has had falling milk yield and a poor appetite for 10 days. Temperature is 40.0 C and heart rate is 110 bpm. Heart sounds are muffled with a splashing \"washing machine\" sound, the jugular veins are distended, and there is brisket edema. When the withers are pinched she grunts and stays rigid instead of dipping her back. Ultrasound shows pericardial fluid with fibrin strands. Where should pericardiocentesis be performed to collect fluid for cytology and culture?",
    options: ["Left 6th intercostal space", "Right 4th intercostal space", "Dorsal 8th intercostal space", "8-10 cm caudal to the xiphoid", "Left 9th intercostal space"],
    why: "A positive withers pinch test indicates cranial abdominal pain from hardware disease, and muffled heart sounds with a washing machine sound, jugular distension, and fibrinous effusion indicate traumatic pericarditis. The Pericardial Effusions in Large Animals slides place pericardiocentesis at the left 6th intercostal space with local anesthetic, noting the fluid is often a foul-smelling exudate to submit for cytology, culture, and sensitivity.",
    wrong: [
      "The right 4th or 5th space is the small animal site chosen to avoid coronary arteries, not the site on the farm animal slide.",
      "A dorsal 7th to 9th space is the Week 10 site for removing pleural air, not pericardial fluid.",
      "The site 8-10 cm caudal to the xiphoid is the Week 10 cattle abdominocentesis site, which samples peritoneal fluid.",
      "The left 9th space is the Week 10 thoracotomy approach to the caudal esophagus, not a pericardiocentesis site."
    ],
    disc: "Cardiorespiratory", species: "Cattle", type: "Next step",
    flags: "None" },

  { id: "M3-10", lec: "W9: Systemic and Pulmonary Hypertension", weeks: [9], mods: [3],
    stem: "A 10-year-old spayed female mixed-breed dog has systolic pressures of 190-200 mmHg by Doppler on three visits over 4 weeks, each measured in a quiet room after acclimation. She takes no medications, and no workup has been done beyond a physical exam, which shows no murmur and no respiratory signs. What is the best next step?",
    options: ["Workup for underlying disease", "Diagnose idiopathic hypertension", "Recheck pressure in 12 months", "Start sildenafil", "Echocardiographic TR velocity"],
    why: "Calm, repeated readings over several visits make white coat syndrome (sympathetic activation) unlikely, so the hypertension is persistent. The Systemic and Pulmonary Hypertension slides state that secondary hypertension, with concurrent disease such as CKD, HAC, hyperthyroidism, pheochromocytoma, diabetes, liver disease, or intracranial lesions, is the most common form, so a search for an underlying disease comes next.",
    wrong: [
      "Idiopathic hypertension may be more common than once thought (18-20%), but secondary hypertension is the most common form and must be looked for first.",
      "Waiting a year ignores persistent hypertension that the slides say must be measured for diagnosis and monitoring.",
      "Sildenafil treats precapillary pulmonary hypertension, not systemic arterial hypertension.",
      "Tricuspid regurgitation velocity over 3.0 m/sec assesses pulmonary hypertension, which is not the problem in this dog."
    ],
    disc: "Cardiorespiratory", species: "Dog", type: "Next step",
    flags: "None" },

  { id: "M3-11", lec: "W9: Vascular Parasitic Diseases", weeks: [9], mods: [3],
    stem: "A 4-year-old Quarter Horse gelding with irregular deworming has had three episodes of mild colic in 2 months, with fever and depression. Ultrasonography shows a thickened cranial mesenteric artery with altered blood flow, and larval culture of feces identifies Strongylus vulgaris. Which drug is directed at the migrating larvae causing the arterial lesion?",
    options: ["Moxidectin", "Fenbendazole", "Melarsomine", "Doxycycline", "Prednisone"],
    why: "S. vulgaris larvae migrate in the cranial mesenteric artery, causing endarteritis, thrombosis, and intestinal infarction that present as colic with fever. The Vascular Parasitic Diseases slides state that adult worms respond to all available anthelmintics but that the larvae require ivermectin or moxidectin, so moxidectin targets the larval stage that drives this disease.",
    wrong: [
      "Fenbendazole is one of the anthelmintics that kill adult strongyles, but the slide names only ivermectin or moxidectin for the larvae.",
      "Melarsomine is the canine heartworm adulticide in the same lecture, not a treatment for equine strongyle larvae.",
      "Doxycycline targets Wolbachia inside Dirofilaria, which has no role in S. vulgaris.",
      "Prednisone is used in canine heartworm treatment to limit inflammation from dying worms, not to kill strongyle larvae."
    ],
    disc: "Infectious disease", species: "Horse", type: "Management",
    flags: "None" },

  // ---------------- Week 10 ----------------
  { id: "M3-12", lec: "W10: Effusions", weeks: [10], mods: [3],
    stem: "A 3-year-old male Brittany used for upland hunting has fever, weight loss, and rapid, shallow breathing. Ultrasound shows bilateral pleural effusion, and thoracocentesis yields a foul-smelling, turbid fluid with degenerate neutrophils and filamentous bacteria. He has been stabilized with oxygen and needle drainage, but the fluid reaccumulates within hours. Culture-based antibiotics have been started. Which drainage plan is most appropriate?",
    options: ["Bilateral chest tubes, lavage", "Repeated needle thoracocentesis", "Thoracic duct ligation", "Subtotal pericardectomy", "Rutin and a low-fat diet"],
    why: "A septic exudate with degenerate neutrophils and bacteria in a hunting dog is pyothorax, which in dogs follows grass awn migration or wounds (Nocardia, Actinomyces). The Effusions treatment slide lists supportive care, drainage with bilateral chest tubes or thoracotomy, lavage, constant or intermittent suction, and 4-6 weeks of antibiotics. Bilateral, reaccumulating fluid needs chest tubes with lavage.",
    wrong: [
      "Needle drainage helped stabilize him, but the slide's drainage plan for pyothorax is chest tubes or thoracotomy with lavage.",
      "Thoracic duct ligation is the surgical treatment for chylothorax, not for a septic exudate.",
      "Pericardectomy is paired with duct ligation for chylothorax and does not drain an infected pleural space.",
      "Rutin and a low-fat diet are medical treatments for chylothorax, not pyothorax."
    ],
    disc: "Cardiorespiratory", species: "Dog", type: "Next step",
    flags: "None" },

  { id: "M3-13", lec: "W10: Thoracic Trauma", weeks: [10], mods: [3],
    stem: "A 2-year-old male neutered domestic shorthair cat was hit by a car 5 days ago. His pulmonary contusions have improved, and he is now stable for repair of a traumatic diaphragmatic hernia. At celiotomy, the liver and some small intestine have herniated through a radial tear in the muscular diaphragm. They are not adhered and are gently returned to the abdomen. Which step comes next?",
    options: ["Suture from the dorsal margin", "Suture from the ventral margin", "Anchor sutures around ribs", "Extend the incision cranially", "Rapid full lung re-inflation"],
    why: "The tear is radial, and the viscera have already been reduced without adhesions. The Thoracic Trauma surgical technique slides say to begin suturing a radial tear at its most dorsal margin and to anchor circumferential tears by suturing around the ribs. Lungs are inflated gradually because of the risk of re-expansion pulmonary edema, especially in cats.",
    wrong: [
      "Starting ventrally reverses the slide's instruction to begin a radial tear at the most dorsal margin.",
      "Sutures around the ribs anchor a circumferential tear, and this tear is radial.",
      "The slides extend the incision cranially only when viscera are adhered in the thorax, and these were not.",
      "The slides call for gradual inflation because cats are prone to re-expansion pulmonary edema."
    ],
    disc: "Surgery", species: "Cat", type: "Next step",
    flags: "None" },

  { id: "M3-14", lec: "W10: Small Animal Nasal Disorders", weeks: [10], mods: [3],
    stem: "A 6-year-old spayed female domestic shorthair cat had a dental cleaning under general anesthesia 4 weeks ago and vomited during recovery. Since then she has developed progressive inspiratory stertor and open-mouth breathing that worsens when she eats. She has no sneezing and no nasal or ocular discharge, and otoscopic exams are normal. FeLV and FIV tests and a cryptococcal antigen titer are negative. Which diagnosis is most likely?",
    options: ["Nasopharyngeal stenosis", "Nasopharyngeal polyp", "Nasal lymphoma", "Cryptococcosis", "Feline herpesvirus rhinitis"],
    why: "Stertor that began after anesthesia with vomiting fits the Nasal Disorders slide on nasopharyngeal stenosis, which lists post-anesthesia, post-foreign body, and a history of vomiting as causes and stenting as a treatment option. The absence of discharge, normal ears, and negative cryptococcal antigen make the other nasal diseases less likely.",
    wrong: [
      "Polyps also cause stertor, but nothing links them to recent anesthesia with vomiting, the history the slides tie to nasopharyngeal stenosis, and she has no discharge or otitis.",
      "Nasal tumors such as lymphoma cause unilateral progressing to bilateral nasal discharge or sneezing and can cause facial deformity, which she lacks.",
      "Cryptococcosis is the most common feline fungal infection, but her antigen titer, the slide's test, is negative.",
      "Herpesvirus causes sneezing, nasal and ocular discharge, and conjunctivitis, none of which are present."
    ],
    disc: "Cardiorespiratory", species: "Cat", type: "Diagnosis",
    flags: "None" },

  { id: "M3-15", lec: "W10: Respiratory Emergencies", weeks: [10], mods: [3],
    stem: "A 4-year-old male neutered Dachshund was attacked by a larger dog 3 hours ago. He has several puncture wounds over the left lateral thorax with subcutaneous emphysema. After oxygen and dorsal thoracocentesis to remove pleural air, he is stable, the wounds are covered, and antibiotics have been started. What is the next step for the chest wall wounds?",
    options: ["Full surgical exploration", "Primary closure of punctures", "Bandage and monitor only", "Systemic antibiotics alone", "Radiographs, then discharge"],
    why: "Bite wounds are penetrating trauma, and the pleural air shows the chest wall may have been breached. The Respiratory Emergency Considerations thoracic wall slide says to cover and protect penetrating wounds, start antibiotics, stabilize any pneumothorax or hemothorax, and then explore the wounds fully to check whether the pleural space was invaded, with debridement, lavage, culture, reconstruction, and drainage as needed.",
    wrong: [
      "Closing small punctures looks tidy, but it skips the full exploration the slide requires to find deeper injury.",
      "Covering the wounds was the first step, but the slide's surgical plan is full exploration once he is stable.",
      "Antibiotics are on the slide's list, but they do not replace exploring the wounds for pleural invasion.",
      "The slides warn that trauma is usually polytrauma, and the wounds still need exploration, not discharge."
    ],
    disc: "Surgery", species: "Dog", type: "Next step",
    flags: "None" },

  { id: "M3-16", lec: "W10: Equine Airway Surgery 1", weeks: [10], mods: [3],
    stem: "An 11-year-old Warmblood mare has had a malodorous, purulent discharge from the left nostril for 2 months, with mild swelling and dull percussion over the left rostral maxillary area. Endoscopy shows pus at the left sinus drainage angle. CT shows fluid in the left rostral maxillary and ventral conchal sinuses and a periapical lesion at the root of the upper left 09 tooth. Which treatment addresses the cause?",
    options: ["Extract the infected tooth", "Antimicrobials alone", "Topical enilconazole", "10% formalin injections", "Trephination and lavage only"],
    why: "The Surgery of the Equine Airway slides state that 60% of sinusitis is secondary and that dental disease is its most common cause, with the upper 09s (and caudal 08s) draining into the rostral maxillary and ventral conchal sinuses. Treatment of dental sinusitis is to remove the infected tooth and then manage the sinusitis with flushing.",
    wrong: [
      "Antimicrobials are used for primary sinusitis and tried only once, and they do not remove an infected tooth root.",
      "Enilconazole is the topical treatment for fungal rhinitis plaques, which are not described here.",
      "Formalin injections treat progressive ethmoid hematoma, not dental sinusitis.",
      "Flushing manages the sinusitis, but without removing the infected tooth the cause remains."
    ],
    disc: "Surgery", species: "Horse", type: "Management",
    flags: "None" },

  { id: "M3-17", lec: "W10: Surgical Approaches to the Thorax", weeks: [10], mods: [3],
    stem: "A 6-year-old spayed female Shiba Inu has idiopathic chylothorax confirmed by fluid analysis, including fluid and serum triglyceride comparison. Repeated thoracocentesis, a low-fat diet, and rutin have failed, and thoracic duct ligation is planned through a lateral thoracotomy. Which intercostal space gives access to the thoracic duct?",
    options: ["8th intercostal space", "4th intercostal space", "5th intercostal space", "9th intercostal space", "Ventral median sternotomy"],
    why: "Chylothorax that fails medical management is treated surgically by thoracic duct ligation. The Surgical Approaches to the Thorax lateral thoracotomy table places the thoracic duct at the 8th interspace on both the left and the right, and the median sternotomy slide lists the thoracic duct among structures for which sternotomy is not ideal.",
    wrong: [
      "The 4th space is used for the PDA, pulmonic stenosis, and heart base structures, not the thoracic duct.",
      "The 5th space is used for cranial lung lobectomy.",
      "The left 9th space is used for the caudal esophagus.",
      "Median sternotomy gives wide bilateral access, but the slides say it is not ideal for the thoracic duct or dorsal mediastinum."
    ],
    disc: "Surgery", species: "Dog", type: "Next step",
    flags: "None" },

  // ---------------- Week 11 ----------------
  { id: "M3-18", lec: "W11: Cardiovascular Anesthesia", weeks: [11], mods: [3],
    stem: "A 7-year-old male Great Dane (62 kg) with dilated cardiomyopathy and a thin-walled, poorly contracting left ventricle on echocardiography needs general anesthesia to repair an infected wound that cannot wait. He is induced with fentanyl and a benzodiazepine and maintained on low-dose isoflurane with a fentanyl CRI, and a dobutamine CRI is running. Twenty minutes later his EtCO2 is 62 mmHg (RI 35-45) and IPPV is started. Which peak inspiratory pressure best protects his cardiac output?",
    options: ["7-8 cmH2O", "10-15 cmH2O", "Under 20 cmH2O", "2-4 cmH2O", "10-12 cmH2O"],
    why: "A thin, dilated, weak ventricle with poor systolic function is DCM, and the Anesthesia in Cardiovascularly Compromised Patients slides set two goals: support systolic function with an inotrope and support cardiac output by preserving venous return, using IPPV with a minimal peak inspiratory pressure of 7-8 cmH2O. Positive pressure ventilation decreases venous return and preload (Week 1 Mechanical Ventilation), so the lowest effective pressure is chosen.",
    wrong: [
      "10-15 cmH2O is the routine Week 1 closed-chest setting for small animals, but the DCM slide lowers peak pressure to 7-8 cmH2O to preserve venous return.",
      "Under 20 cmH2O is the Week 1 closed-chest guide for large animals, not a dog with a failing ventricle.",
      "2-4 cmH2O is a PEEP value from Week 1, not a peak inspiratory pressure.",
      "10-12 cmH2O is the Week 1 limit for manual breaths, which is still above the DCM recommendation."
    ],
    disc: "Anesthesia", species: "Dog", type: "Management",
    flags: "Supplied: EtCO2 value and reference interval." },

  { id: "M3-19", lec: "W11: Acid-Base and A-a Gradient", weeks: [11], mods: [3],
    stem: "A 9-year-old Arabian endurance gelding finished an 80-km ride in hot, humid weather after sweating heavily for hours. He is now dull with mild muscle tremors. An arterial sample from the transverse facial artery shows pH 7.53, PaCO2 49 mmHg, HCO3- 37 mmol/L, and PaO2 92 mmHg (arterial reference values: pH 7.35-7.45, PaCO2 35-45 mmHg, HCO3- 21-27 mmol/L, PaO2 85-100 mmHg). Which mechanism best explains this blood gas?",
    options: ["Massive sweat loss", "Lactic acid gain", "Hypoventilation", "Hyperventilation", "Diarrheal bicarbonate loss"],
    why: "A high pH with a high bicarbonate is a primary metabolic alkalosis, and the raised PaCO2 is the expected compensation because both values move in the same direction. The Acid-Base slides list causes of metabolic alkalosis as loss of chloride in excess of ECF, high GI obstruction, diuretics, and, in horses, massive sweat loss, which fits this endurance horse.",
    wrong: [
      "Lactate accumulates with hard exercise, but gain of acid causes metabolic acidosis, and this horse is alkalemic.",
      "The PaCO2 is high, but primary hypoventilation causes acidemia, while here the pH is high and the CO2 is compensatory.",
      "Hyperventilation causes respiratory alkalosis with a low PaCO2, and his PaCO2 is high.",
      "Loss of base through diarrhea causes a normal anion gap metabolic acidosis, the opposite of this result."
    ],
    disc: "Clinical pathology", species: "Horse", type: "Mechanism",
    flags: "Reference values are the general arterial blood gas values on the slides (species not stated); equine-specific intervals were not supplied." },

  { id: "M3-20", lec: "W11: SA Lower Airway 2", weeks: [11], mods: [3],
    stem: "A 10-year-old spayed female Cocker Spaniel has had a loud, harsh cough for 4 months but is otherwise well, with no fever. Crackles on inspiration and an expiratory wheeze are heard. Radiographs show a bronchial pattern. Bronchoscopy shows mucus and a rough, hyperemic mucosa, and BAL fluid has neutrophilic inflammation with increased mucus, no eosinophils, and a negative bacterial culture. Baermann fecal and heartworm antigen tests are negative. Which diagnosis is most likely?",
    options: ["Chronic bronchitis", "Eosinophilic bronchopneumopathy", "Bacterial bronchitis", "Heartworm disease", "Lungworm infection"],
    why: "The SA Lower Airway Part 2 slides define chronic bronchitis as a frequent cough for 2 or more consecutive months without other disease, seen in middle-aged to older small breeds such as Cockers, often with inspiratory crackles and an expiratory wheeze. It is a diagnosis of exclusion, and BAL shows neutrophilic or mixed inflammation with increased mucus. This dog's negative culture, Baermann, and heartworm tests exclude the active diseases on the slide's list (infection, parasites, heartworm).",
    wrong: [
      "Eosinophilic bronchopneumopathy affects young dogs, especially Siberian huskies, and BAL shows eosinophilic inflammation, which is absent here.",
      "Bacterial infection is an active disease the slides require excluding before chronic bronchitis is diagnosed, and this dog's BAL culture is negative.",
      "Heartworm is on the slides' list of active diseases to rule out, and this dog's heartworm antigen test is negative.",
      "Parasites are on the exclusion list, and the Baermann, the first test the slides list for lungworms, is negative."
    ],
    disc: "Cardiorespiratory", species: "Dog", type: "Diagnosis",
    flags: "None" },

  { id: "M3-21", lec: "W11: Lower Airway Disease in Pigs", weeks: [11], mods: [3],
    stem: "A group of 4-month-old finishing pigs is raised outdoors on dirt lots where they root heavily. Many have a chronic cough, increased respiratory effort, and poor growth, with no fever and low mortality. A Baermann examination of pooled feces finds larvae. At necropsy of a cull pig, adult worms are visible in the bronchi, and histopathology shows eosinophilic bronchitis. Which treatment is indicated?",
    options: ["Ivermectin", "Tulathromycin", "Florfenicol", "Ceftiofur", "Tilmicosin"],
    why: "Rooting outdoors exposes pigs to earthworms, the intermediate hosts of Metastrongylus lungworms. Larvae on Baermann, adult worms at necropsy, and eosinophilic bronchitis confirm the diagnosis on the Lower Airway Disease in Pigs slides, which list fenbendazole or macrocyclic lactones as treatment; ivermectin is a macrocyclic lactone (Week 9 Vascular Parasitic Diseases).",
    wrong: [
      "Tulathromycin is on the slides' list for bacterial pneumonia, which this parasitic, afebrile problem is not.",
      "Florfenicol treats bacterial lower airway disease such as APP, not lungworms.",
      "Ceftiofur is a bacterial option that pigs in the slides' PRRS case improved on only briefly, and it does not kill nematodes.",
      "Tilmicosin is another antibacterial on the slides' treatment list and has no effect on Metastrongylus."
    ],
    disc: "Infectious disease", species: "Pig", type: "Management",
    flags: "Ivermectin is named through the Week 9 list of macrocyclic lactones; the pig slide lists macrocyclic lactones as a class." },

  { id: "M3-22", lec: "W11: Equine Upper Airway Surgery Cases", weeks: [11], mods: [3],
    stem: "A 2-day-old Holstein bull calf was delivered by forced extraction during a difficult calving. He now has inspiratory stertor, coughing, and increasing respiratory effort. Palpation reveals fractures of the cranial ribs, and endoscopy and radiography show dorsoventral collapse of the trachea at the thoracic inlet. Which management is described for this problem in calves?",
    options: ["Syringe-barrel tracheal stent", "Rest and NSAIDs only", "Debridement, second-intention healing", "Prosthetic laryngoplasty", "Permanent tracheostomy"],
    why: "The tracheal collapse slide in the upper airway surgery lecture notes that in calves the trachea can collapse after trauma during dystocia, such as cranial rib fractures. For calves, the slide describes a temporary stent made from a 60 mL syringe barrel placed on the trachea.",
    wrong: [
      "Rest and NSAIDs are the conservative plan for tracheal collapse in Shetland or Miniature ponies and donkeys, not the calf option on the slide.",
      "Debridement with second-intention healing is the plan for tracheal lacerations or kick wounds, not collapse.",
      "Prosthetic laryngoplasty abducts the arytenoid in recurrent laryngeal neuropathy and does not support a collapsed trachea.",
      "A tracheostomy bypasses upper airway obstruction above the stoma, but this collapse is at the thoracic inlet, and the slide's calf option is a stent."
    ],
    disc: "Surgery", species: "Cattle", type: "Management",
    flags: "None" },

  // ---------------- Cross-module integration ----------------
  { id: "M3-23", lec: "Integration: W9 + W1", weeks: [9, 1], mods: [3, 1],
    stem: "A 25-kg, 4-year-old male Labrador Retriever with a gastrointestinal foreign body has vomited for 3 days. On arrival he had a heart rate of 170 bpm, weak pulses, pale mucous membranes, a CRT of 2.5 seconds, and lactate of 4.8 mmol/L (RI under 2.5). After two 400-mL boluses of lactated Ringer's solution, his heart rate is 110 bpm, mucous membranes are pink, the CRT is 1.5 seconds, systolic pressure is 110 mmHg, lactate is 2.0 mmol/L, and urine output is 2 mL/kg/h. He now goes to surgery for an enterotomy under isoflurane. What crystalloid rate should run during anesthesia?",
    options: ["125 mL/h", "75 mL/h", "50-75 mL/h", "375-500 mL/h", "1,500-2,250 mL/h"],
    why: "His values now meet the Week 9 Shock and Sepsis resuscitation endpoints (dog HR 80-140 bpm, pink mucous membranes, CRT 1-2 seconds, SAP 100-120 mmHg, lactate under 2.5 mmol/L, diuresis over 1 mL/kg/h), so shock boluses stop. The Week 1 Anesthesia Planning slide sets the fluid rate under anesthesia at 5 mL/kg/hour for dogs, so 25 kg x 5 mL/kg/h = 125 mL/h.",
    wrong: [
      "75 mL/h is 3 mL/kg/h, the Week 1 anesthetic rate for cats, not dogs.",
      "50-75 mL/h is 2-3 mL/kg/h, the Week 9 holding rate for a hypothermic cat in shock while it is rewarmed, not a dog under anesthesia.",
      "375-500 mL/h is another 15-20 mL/kg shock aliquot, which is no longer needed once endpoints are reached.",
      "1,500-2,250 mL is the 60-90 mL/kg total shock dose for a dog, a ceiling for resuscitation, not an anesthetic rate."
    ],
    disc: "Anesthesia", species: "Dog", type: "Calculation",
    flags: "None" },

  { id: "M3-24", lec: "Integration: W9 + W4", weeks: [9, 4], mods: [3, 2],
    stem: "A 9-month-old female dog was adopted from a shelter on a tropical island where heartworm is endemic and flown to Canada 3 weeks ago. She never received heartworm preventive and is clinically normal. Today her heartworm antigen test and modified Knott's test are both negative, and a monthly macrocyclic lactone is started. What heartworm testing plan is most appropriate?",
    options: ["Antigen retest in 6 months", "No further testing needed", "Antibody test for exposure now", "Melarsomine series now", "Test only in mosquito season"],
    why: "The Week 4 Introduction to Vector-Borne Diseases slides state that in endemic areas and the tropics heartworm transmission is year-round, so she may have been infected in the months before she left. The Week 9 Vascular Parasitic Diseases slides state that the antigen test detects adult female worms and turns positive as early as 6 months post-infection, with a prepatent period of about 6-7 months, so negative tests now cannot exclude a recent infection and she should be retested in about 6 months.",
    wrong: [
      "Negative results are reassuring, but antigen and microfilariae are not detectable until months after infection.",
      "The Week 9 slides list the antibody test as not used in dogs and useful in cats, where it shows exposure.",
      "Melarsomine is the adulticide for confirmed infections, and she has no diagnosis.",
      "Seasonal transmission applies to temperate regions, but her exposure happened in the tropics where transmission is year-round."
    ],
    disc: "Infectious disease", species: "Dog", type: "Next step",
    flags: "The 6-month retest is reasoned from the Week 9 antigen window (positive as early as 6 months post-infection; prepatent period 6-7 months); the slides do not state a retest interval." },

  { id: "M3-25", lec: "Integration: W10 + W7", weeks: [10, 7], mods: [3, 2],
    stem: "A 14-year-old Thoroughbred gelding has lost weight over 2 months and now has ventral edema, tachypnea, and dull percussion over the ventral thorax on both sides. Ultrasound shows bilateral pleural fluid. Echocardiography shows normal cardiac structure and function. Thoracocentesis yields cloudy, non-bloody fluid. Cytology shows a highly cellular sample dominated by an expanded population of large, atypical lymphoid cells, with few non-degenerate neutrophils and no bacteria. Which interpretation fits best?",
    options: ["Thoracic lymphoma", "Septic pleuritis", "Cardiogenic effusion", "Hemothorax", "Hypoalbuminemic transudate"],
    why: "The Week 10 Effusions slides list lymphoma under thoracic neoplasia as a cause of pleural effusion and use cytology to evaluate cells and infectious agents. The Week 7 Large Animal Tumors slides describe equine lymphoma as an expanded atypical lymphoid population that exfoliates as individual round cells and may involve nodes, organs, or effusions, which matches this fluid.",
    wrong: [
      "Septic pleuritis produces an exudate with degenerate neutrophils and bacteria, and this fluid has neither.",
      "Cardiogenic effusion is a listed cause of pleural fluid, but echocardiography is normal and the fluid is full of atypical lymphoid cells.",
      "Hemothorax follows trauma or bleeding disorders and yields bloody fluid, which this is not.",
      "A hypoalbuminemic transudate is low in cells, while this fluid is highly cellular with atypical lymphoid cells."
    ],
    disc: "Oncology", species: "Horse", type: "Interpretation",
    flags: "Combined case: the Week 7 equine lymphoma image is peritoneal fluid; the slide text states effusions may be involved." },

  { id: "M3-26", lec: "Integration: W10 + W3", weeks: [10, 3], mods: [3, 1],
    stem: "A 7-year-old Warmblood gelding ran through a wooden fence overnight and was found 14 hours later. A 6-cm wound over the right lateral thorax sucks air in and out with each breath, and he is dyspneic. The wound edges are swollen with purulent material. Which description best fits this injury?",
    options: ["Open pneumothorax; infected wound", "Open pneumothorax; contaminated wound", "Closed pneumothorax; infected wound", "Tension pneumothorax; contaminated wound", "Closed pneumothorax; clean-contaminated wound"],
    why: "The Week 10 Thoracic Trauma slides define an open pneumothorax as one caused by penetration or rupture of the chest wall, as with bites, stabs, gunshots, or impalement, and air moving through this wound confirms it. The Week 3 Wound Management slides classify traumatic wounds older than 12 hours or overtly infected as infected (dirty) and call for antibiotics, lavage, debridement, and drainage.",
    wrong: [
      "The pneumothorax type is right, but traumatic wounds are contaminated only when under 12 hours old, and this one is 14 hours old and purulent.",
      "The infected label is right, but air entering through a chest wall wound makes the pneumothorax open, not closed.",
      "Tension pneumothorax is listed with spontaneous pulmonary causes, but air entering through a chest wall wound makes this open, and a wound past 12 hours is infected, not contaminated.",
      "A closed pneumothorax with a clean-contaminated wound describes a surgical wound with a minor break in sterility, not a 14-hour-old fence injury."
    ],
    disc: "Surgery", species: "Horse", type: "Interpretation",
    flags: "None" },

  { id: "M3-27", lec: "Integration: W9 + W15", weeks: [9, 15], mods: [3, 4],
    stem: "A 15-year-old spayed female domestic shorthair cat is suddenly blind. Both pupils are dilated with poor PLRs, and fundic exam shows bilateral bullous retinal detachments with subretinal fluid and retinal hemorrhages. Systolic pressure by Doppler is 240, 235, and 245 mmHg in a quiet room. Creatinine is 3.2 mg/dL (RI 0.8-2.4), the platelet count is normal, and PT and aPTT are normal. What mechanism best explains the retinal lesions?",
    options: ["Increased hydrostatic pressure", "Immune-mediated microangiopathy", "Vasculitis from infection", "Hyperviscosity syndrome", "Thrombocytopenic hemorrhage"],
    why: "The Week 9 Systemic and Pulmonary Hypertension slides list CKD as a cause of systemic hypertension, which Doppler measures as systolic pressure, and repeated calm readings this high confirm it. The Week 15 Ocular Manifestations of Systemic Disease slides describe hypertensive retinopathy (hemorrhages, edema, and detachments with subretinal effusion) as caused by an increase in intravascular hydrostatic pressure, very common in older cats and usually secondary to renal disease.",
    wrong: [
      "Immune-mediated microangiopathy is listed under diabetes on the Week 15 slides, and this cat has hypertension from CKD with no sign of diabetes.",
      "Rickettsial agents such as Ehrlichia incite a retinal vasculitis, but nothing here suggests infection, and the blood pressure explains the findings.",
      "Hyperviscosity is a vasculopathy that causes ocular hemorrhage, but it does not explain severe hypertension with renal azotemia.",
      "Thrombocytopenia causes retinal bleeding, but her platelet count and clotting times are normal."
    ],
    disc: "Ophthalmology", species: "Cat", type: "Mechanism",
    flags: "None" },
];
