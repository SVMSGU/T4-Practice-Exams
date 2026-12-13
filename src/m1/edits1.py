rep("A 6-year-old neutered male Labrador retriever (34 kg) receives dexmed", r'''
q(T.P1, [1], "A 6-year-old neutered male Labrador retriever (34 kg) receives dexmedetomidine and methadone IM before a dental procedure. At 10 minutes his heart rate is 48 beats/min and mean arterial pressure (MAP) is 128 mmHg with pale pink mucous membranes. At 45 minutes, before induction, heart rate is 44 beats/min and MAP is 82 mmHg. Which mechanism best explains the bradycardia at 45 minutes?",
  ["Reduced central sympathetic tone", "Baroreceptor reflex to hypertension", "Peripheral vasoconstriction", "Direct myocardial depression", "Opioid vagal stimulation alone"],
  "By 45 minutes the MAP has returned to normal, so the early hypertension is gone but the bradycardia persists. That pattern is phase II of the alpha-2 response, a presynaptic central effect that lowers sympathetic tone. The lecture separates this from phase I, about 20 minutes of vasoconstriction, hypertension, and reflex bradycardia.",
  ["This is the phase I mechanism, which fit the 10-minute values when MAP was 128 mmHg.", "Vasoconstriction belongs to phase I and does not explain a slow rate with a normal MAP.", "The lecture explains alpha-2 bradycardia through the two phases, not myocardial depression.", "The lecture attributes this two-phase pattern to the alpha-2 agonist, not the opioid."]),
''')
rep("with a 3-month history of a honking cough", r'''
q(T.P1, [1], "A veterinarian reviews five patients scheduled for sedation this morning and wants to use dexmedetomidine in the premedication of only one. All have normal temperament. Which patient is the most appropriate candidate?",
  ["Healthy 4-year-old dog", "8-week-old puppy", "Dog with mitral valve disease", "Cat with diabetes mellitus", "Male cat with urethral obstruction"],
  "The anesthesia planning lecture lists cautions for alpha-2 agonists: pediatric patients, dogs with mitral valve disease or dilated cardiomyopathy, blocked cats, and diabetic patients. Only the healthy adult dog has none of these.",
  ["Pediatric patients are on the lecture's caution list for alpha-2 agonists.", "Mitral valve disease is on the lecture's caution list for alpha-2 agonists.", "Diabetic patients are on the lecture's caution list for alpha-2 agonists.", "Blocked cats are on the lecture's caution list for alpha-2 agonists."]),
''')
rep("Intubation is expected to be difficult and may take several attempts", r'''
q(T.P3, [1], "A 7-year-old pug with stertor and a hypoplastic trachea is scheduled for anesthesia. Intubation is expected to be difficult and may take several attempts. Before induction, the anesthetist provides 100% oxygen by face mask for 3 minutes. What is the main benefit of this step?",
  ["Longer time to desaturation", "Faster inhalant uptake", "Reduced induction dose", "Prevention of laryngospasm", "Lower aspiration risk at intubation"],
  "A slow, difficult intubation can leave the pug apneic for a while. The induction lecture states that pre-oxygenation increases the time to hypoxemia during apnea, which buys time for several intubation attempts.",
  ["Mask oxygen is given before any inhalant is turned on, so it does not affect uptake.", "The lecture does not link pre-oxygenation to the induction dose.", "Laryngospasm prevention is a separate step, such as topical lidocaine in cats.", "The lecture's stated benefit is time before hypoxemia, not aspiration protection."]),
''')
rep("the reservoir bag keeps collapsing", r'''
q(T.P4, [1], "During maintenance of a 30 kg dog on isoflurane through a rebreathing circuit, the reservoir bag keeps collapsing. The technician repeatedly presses the oxygen flush valve to refill it. Over the next 10 minutes the dog begins to blink and its heart rate rises. Which explains the lighter plane?",
  ["Flush bypasses the vaporizer", "Vaporizer output rises with flow", "Soda lime is exhausted", "Fresh gas flow is too low", "APL valve is fully closed"],
  "The equipment lecture states that the flush valve delivers 35-75 L/min of pure oxygen that bypasses the vaporizer. Repeated flushing fills the circuit with oxygen that carries no isoflurane, so the dog lightens.",
  ["Flush oxygen never passes through the vaporizer, so output cannot rise.", "Exhausted absorbent affects CO2 removal, not the inhalant concentration.", "Low flow may explain the collapsing bag, but the flushing is what lightened the dog.", "A closed APL valve fills the bag rather than collapsing it."]),
''')
rep("E-cylinder of nitrous oxide", r'''
q(T.P4, [1], "A new technician tries to connect an E-cylinder of nitrous oxide to the oxygen hanger yoke of an anesthesia machine. The cylinder will not seat no matter how it is turned. Which design feature prevented the connection?",
  ["Pin Index Safety System", "First-stage pressure regulator", "Oxygen flush valve", "Flowmeter control knob", "Cylinder pressure gauge"],
  "The equipment lecture describes the Pin Index Safety System, which keys each gas cylinder to its own yoke. A nitrous oxide cylinder cannot seat on an oxygen yoke, so the wrong gas cannot be connected.",
  ["The regulator lowers cylinder pressure from about 2000 psi to about 50 psi; it does not key cylinders to yokes.", "The flush valve delivers oxygen at 35-75 L/min; it plays no part in mounting a cylinder.", "The flowmeter sets fresh gas flow downstream; it cannot stop a cylinder from seating.", "A gauge shows cylinder pressure; it cannot block a connection."]),
''')
rep("calculates a single endotracheal tube size", r'''
q(T.P6, [1], "A new graduate calculates a single endotracheal tube size for a 22 kg mixed-breed dog using a body weight formula and prepares only that tube. During induction, the tube does not pass the larynx and the dog becomes apneic. Which preparation step would have prevented the delay?",
  ["Three tube sizes ready", "A body weight chart lookup", "Nasal septum width estimate", "The largest tube available", "Tracheal palpation alone"],
  "Tube size estimates are inaccurate; the lecture cites accuracy as low as 46% and 21% for common methods. Because no estimate is reliable, the lecture recommends preparing three tube sizes before induction.",
  ["A chart is still an estimate and shares the same low accuracy.", "Septum width is another estimate with limited accuracy.", "Choosing one tube, even a large one, still leaves no backup size.", "Palpation is an estimate and still leaves only one tube ready."]),
''')
rep("in dorsal recumbency for a 3-hour orthopedic procedure has SpO2 90%", r'''
q(T.P7, [1], "A 40 kg dog in dorsal recumbency for a 3-hour orthopedic procedure has SpO2 90% on 100% oxygen. ETCO2 is 41 mmHg and PaCO2 is 45 mmHg. PaO2 is 68 mmHg. Increasing the vaporizer setting has no effect on SpO2. Which ventilation-perfusion problem best explains the hypoxemia?",
  ["Intrapulmonary shunt", "Alveolar dead space", "Hypoventilation", "Low inspired oxygen", "Impaired gas diffusion"],
  "PaO2 is far below the expected value on 100% oxygen while ETCO2 and PaCO2 are normal, so overall ventilation is adequate. Perfused areas of lung that receive no ventilation have a V/Q of 0, which the monitoring lecture defines as shunt.",
  ["The lecture defines dead space as a V/Q of infinity, ventilated but not perfused, which does not explain low PaO2 with normal CO2.", "Hypoventilation raises PaCO2 above 45 mmHg, and it is not raised here.", "The dog is breathing 100% oxygen, so inspired oxygen is not low.", "Diffusion is not the V/Q problem the lecture uses to explain this pattern."]),
''')
rep("A 25 kg dog with a splenic mass and a PCV of 26%", r'''
q(T.P10, [1], "A 25 kg dog with a PCV of 26% and a recent history of blood loss is anesthetized. MAP is 78 mmHg breathing spontaneously. The mechanical ventilator is started, and within 3 minutes MAP falls to 55 mmHg and heart rate rises. The vaporizer setting has not changed. What best explains the hypotension?",
  ["Reduced venous return", "Isoflurane vasodilation", "Low inspired oxygen", "Vagal reflex activation", "Exhausted CO2 absorbent"],
  "The mechanical ventilation lecture lists decreased venous return and preload, leading to hypotension, as a key complication of positive pressure ventilation. The timing, right after the ventilator started, and the recent blood loss point to this cause.",
  ["The vaporizer was unchanged and MAP was stable before ventilation began.", "Inspired oxygen does not change when the ventilator starts.", "A vagal reflex would lower heart rate, but heart rate rose.", "An exhausted absorbent does not explain a sudden pressure drop tied to starting IPPV."]),
''')
rep("in stage 2 labor with a nonviable", r'''
q(T.P11, [1], "A 4-year-old Labrador retriever in stage 2 labor with a nonviable fetal heart rate on ultrasound is brought in for cesarean section. She last ate 12 hours ago. Which airway plan is most appropriate at induction?",
  ["Prompt cuffed intubation", "Mask induction with isoflurane", "Supraglottic airway device", "Delayed intubation after prep", "Uncuffed tube to limit trauma"],
  "The life stages lecture warns of regurgitation risk in pregnancy and says to treat a pregnant patient as not fasted, whatever the time since her last meal. The airway must be secured quickly with a cuffed tube to protect against aspiration.",
  ["Mask induction leaves the airway unprotected in a patient at risk of regurgitation.", "A supraglottic device does not enter the trachea, so it cannot seal against aspiration.", "Any delay leaves the airway unprotected in a patient treated as not fasted.", "An uncuffed tube does not seal the trachea against aspiration."]),
''')
rep("A 9-year-old Warmblood gelding (550 kg) is anesthetized for arthroscopy", r'''
q(T.EQ, [2], "A 9-year-old Warmblood gelding (550 kg) is anesthetized for arthroscopy. Ten minutes after positioning, systolic arterial pressure falls from 105 to 86 mmHg. Heart rate, isoflurane setting, and ETCO2 are unchanged. The only new event was an IV drug given 5 minutes earlier. Which drug most likely caused the drop?",
  ["IV sodium penicillin", "IV butorphanol", "IV detomidine", "IV ketamine", "IV midazolam"],
  "The equine lecture warns that sodium penicillin can lower systolic pressure by 15-20 mmHg in anesthetized horses, which matches this 19 mmHg fall. That is why the lecture advises giving ancillary drugs such as antibiotics before sedation.",
  ["Butorphanol is a premedication opioid, not the drug the lecture links to a pressure drop.", "Detomidine is given at premedication, and the lecture does not link it to this intraoperative drop.", "Ketamine is an induction drug, not the one the lecture links to hypotension.", "Midazolam is an induction co-agent, not the one the lecture links to hypotension."]),
''')
rep("The owner asks why the retained testis should be removed", r'''
q(T.CAS, [2], "A 2-year-old dog has one scrotal testis; the other is not palpable. The owner asks why the retained testis should be removed rather than left alone since the dog will be sterile anyway. Which reason did the castration lecture emphasize?",
  ["Higher neoplasia risk", "Higher hernia risk", "Urine odor control", "Behavioral aggression", "Scrotal dermatitis"],
  "The castration lecture states that undescended abdominal testes are up to 14 times more likely to become neoplastic and are more prone to torsion. That health risk, not fertility, is the reason to remove it.",
  ["Hernia risk is not the reason the lecture gives for removing a retained testis.", "Urine odor is listed as a reason to castrate cats, not the reason to remove a retained testis.", "Behavior is not the lecture's reason for removing a retained testis.", "The lecture does not cite skin disease as a reason."]),
''')
rep("the surgeon injects lidocaine into each testis", r'''
q(T.CAS, [2], "A 1-year-old intact male domestic shorthair cat is castrated through two scrotal incisions. After both pedicles are replaced in the scrotal sac, the student asks how to manage the skin incisions. What does the castration lecture recommend?",
  ["Leave them open to drain", "Close with intradermal suture", "Close with tissue adhesive", "Close with skin staples", "Close with interrupted skin sutures"],
  "The feline castration technique in the lecture ends with leaving the scrotal incisions open to drain and heal by second intention. The lecture also notes that castration complications are rare in cats.",
  ["The lecture leaves feline scrotal incisions open rather than closing them.", "The lecture leaves feline scrotal incisions open rather than gluing them.", "The lecture leaves feline scrotal incisions open rather than stapling them.", "The lecture leaves feline scrotal incisions open; skin sutures belong to the canine prescrotal closure."]),
''')
rep("At extubation after castration, Bashful", r'''
q(T.BAS, [2], "At extubation after castration, Bashful (2.5 kg cat) suddenly develops inspiratory stridor and labored breathing. SpO2 falls from 98% to 88%. Which complication did the CBL list as a feline risk at intubation and extubation?",
  ["Laryngospasm", "Bronchospasm", "Hypothermia", "Fluid overload", "Catecholamine arrhythmia"],
  "The Bashful CBL lists cats as prone to laryngospasm during intubation and extubation. Stridor and desaturation at the moment of extubation fit that risk.",
  ["The CBL names laryngospasm, not bronchospasm, as the feline airway risk at extubation.", "The CBL lists hypothermia as a size-related risk, but it does not cause stridor at extubation.", "Fluid overload is a size-related risk in the CBL, but it does not cause sudden stridor at extubation.", "Stress-related arrhythmia is a CBL risk, but it does not cause stridor."]),
''')
rep("Pink, granular tissue now protrudes", r'''
q(T.WND, [3], "A 4-year-old Quarter Horse has a 3-week-old wire laceration over the dorsal metatarsus managed by second intention. Pink, granular tissue now protrudes above the skin edges, and epithelium is not advancing over it. Which complication is this?",
  ["Exuberant granulation tissue", "Wound contracture", "Incisional dehiscence", "Chronic seroma", "Hypertrophic epithelial overgrowth"],
  "Granulation tissue that grows above the skin edges blocks the advancing epithelium. The wound lecture names exuberant granulation tissue, or proud flesh, as a complication of second intention healing in the horse.",
  ["Contracture is the other complication the lecture lists, and it impairs joint motion rather than protruding.", "Dehiscence is separation of a sutured wound; this wound was left open.", "A seroma is a fluid pocket, not raised tissue.", "Epithelium is not advancing, so it is not overgrowing."]),
''')
rep("from a car accident. It is managed by second intention", r'''
q(T.WND, [3], "A 3-year-old dog has a large skin loss wound across the flexor surface of the carpus from a car accident. It is managed by second intention healing. Six weeks later the wound is closed, but the dog cannot fully extend the carpus. Which complication explains this?",
  ["Wound contracture", "Exuberant granulation", "Incisional dehiscence", "Chronic seroma", "Epithelial overgrowth"],
  "The wound lecture lists contracture as a complication of second intention healing and warns that it can impair the affected joint's ability to move. A wound across the flexor surface of the carpus fits that pattern.",
  ["Proud flesh is the horse complication and protrudes above the skin.", "Dehiscence is separation of a sutured wound; this one healed open.", "A seroma is a fluid pocket and does not limit joint motion.", "The wound has closed, and overgrowth would not limit joint motion."]),
''')
rep("with known tricuspid valve disease and ascites", r'''
q(T.US, [3], "A 10-year-old dog with known right-sided heart failure and ascites has an abdominal ultrasound. The liver is enlarged with diffusely reduced echogenicity compared with a normal liver. Which differential best fits this pattern?",
  ["Passive congestion", "Hepatic lipidosis", "Hepatic lymphoma", "Hepatic cirrhosis", "Normal hepatic parenchyma"],
  "The ultrasound lecture lists acute hepatitis and passive congestion as causes of a diffusely hypoechoic liver. Right-sided heart failure makes passive congestion the best fit.",
  ["The lecture lists lipidosis under diffuse hyperechogenicity.", "The lecture lists lymphoma under diffuse hyperechogenicity.", "The lecture lists cirrhosis under diffuse hyperechogenicity.", "A normal liver is uniformly hypoechoic to the spleen, but it is not enlarged or darker than normal."]),
''')
rep("that swims in farm ponds", r'''
q(T.US, [3], "A 3-year-old dog that swims in farm ponds has vomiting and azotemia. Ultrasound shows enlarged kidneys that are diffusely hyperechoic, with reduced corticomedullary distinction. No medullary rim sign is seen. Which differential is listed for this pattern?",
  ["Leptospirosis", "Ethylene glycol toxicity", "Renal neoplasia", "Hydronephrosis", "Polycystic disease"],
  "The ultrasound lecture pairs renomegaly, diffuse hyperechogenicity, and reduced corticomedullary distinction with leptospirosis or acute interstitial nephritis. Pond exposure supports this differential.",
  ["The lecture shows ethylene glycol with a hyperechoic cortex and a medullary rim sign.", "The lecture shows renal neoplasia as a mass, with FNA needed to tell it from infiltrative disease.", "Hydronephrosis shows a dilated renal pelvis.", "Polycystic kidneys show multiple anechoic cysts."]),
''')
rep("the carina sits caudal to the sixth", r'''
q(T.THX, [3], "A 6-year-old cat has dyspnea and reduced cranial chest compressibility. On the lateral radiograph the carina sits caudal to the sixth intercostal space and the trachea is displaced. The DV view shows a widened cranial mediastinum. Which is most likely?",
  ["Cranial mediastinal mass", "Generalized cardiac enlargement", "Left atrial enlargement", "Cranial lung lobe mass", "Pleural effusion"],
  "The thoracic lecture notes that a carina caudal to the sixth intercostal space on a lateral view signals cardiac displacement, not enlargement. Large mediastinal masses push the heart caudally and displace the trachea, and the DV view helps tell a mediastinal mass from a cranial lung lobe mass.",
  ["The lecture says this carina position means displacement, not enlargement.", "Left atrial enlargement is an enlargement, and the carina position here signals displacement.", "A widened mediastinum on the DV view points to the mediastinum, not a lung lobe.", "Effusion does not explain a widened cranial mediastinum with cardiac displacement."]),
''')
rep("A 10-year-old spayed female Pointer has anorexia", r'''
q(T.AR2, [3], "An 11-year-old spayed female Scottish terrier has anorexia and azotemia. Ultrasound shows bilateral hydroureter and hydronephrosis, with both ureters dilated down to the bladder. There is irregular thickening of the dorsal bladder wall at the bladder neck. What is the most likely cause of the obstruction?",
  ["Trigonal bladder mass", "Urethral calculus", "Emphysematous ureteritis", "Hepatic lipidosis", "Pyelonephritis"],
  "Both ureters are obstructed at the trigone, where they enter the bladder. The abdominal radiographs II lecture lists a trigonal bladder mass, such as transitional cell carcinoma, as a cause of ureteral obstruction.",
  ["A urethral stone would distend the bladder rather than cause trigone thickening.", "The lecture shows emphysematous ureteritis as gas in the ureter, not a bladder neck mass.", "Lipidosis affects the liver, not the ureters.", "Pyelonephritis does not explain a mass at the trigone."]),
''')
rep("with poorly controlled diabetes mellitus has stranguria", r'''
q(T.AR2, [3], "A 7-year-old spayed female dog with diabetes mellitus has stranguria. Abdominal radiographs show a gas lucency outlining the bladder wall. The dog has not been catheterized and no cystocentesis has been done. What is the most likely finding?",
  ["Emphysematous cystitis", "Bladder rupture", "Cystic calculi", "Gas from catheterization", "Emphysematous pyelitis"],
  "Gas outlining the bladder wall in a diabetic dog that has not had a procedure fits emphysematous cystitis, which the abdominal radiographs II lecture shows in a diabetic dog.",
  ["Rupture causes loss of abdominal detail and free fluid, not a gas outline of the wall.", "Calculi are mineral opacities, not gas outlines.", "No catheterization or cystocentesis was done.", "Pyelitis puts gas in the renal pelvis, not the bladder wall."]),
''')
rep("Radiographs of the distal radius show a lytic lesion", r'''
q(T.BON, [3], "A 9-year-old Rottweiler has a 3-week lameness. Radiographs of the distal radius show a lytic lesion with rapid, progressive changes, cortical destruction, and irregular new bone production. What is the most appropriate next diagnostic step?",
  ["Bone aspirate or biopsy", "Serial radiographs in 4 weeks", "Empirical antifungal therapy", "Immediate limb amputation", "Joint fluid cytology"],
  "These features fit an aggressive lesion. The bone lecture lists neoplasia, fungal disease, and bacterial osteomyelitis as causes and stresses that diagnosis always needs cytology or histopathology of the lesion.",
  ["Waiting 4 weeks delays the cytology or histopathology the lecture requires.", "Antifungals before a diagnosis treat only one differential.", "Amputation before a diagnosis skips the required cytology or histopathology.", "The lesion is in the bone, so joint fluid does not sample it."]),
''')
rep("had a bite wound over the distal tibia", r'''
q(T.BON, [3], "A 2-year-old dog had a bite wound over the distal tibia 3 weeks ago and now is lame and febrile. Radiographs show an aggressive lesion with lysis and new bone production centered at the bite site. Which differential is most likely?",
  ["Bacterial osteomyelitis", "Osteosarcoma", "Fungal osteomyelitis", "Degenerative joint disease", "Non-aggressive bone cyst"],
  "The bone lecture lists bacterial osteomyelitis as a cause of aggressive lesions. A young dog with fever and a lesion at the site of a recent bite wound fits infection introduced by the bite.",
  ["Neoplasia is aggressive, but the bite site and fever in a young dog point to infection.", "Fungal disease is aggressive, but nothing here links it to the bite.", "The lecture separates degenerative change from aggressive lesions.", "This lesion is aggressive, not non-aggressive."]),
''')
rep("Dental radiographs of a 3-year-old dog", r'''
q(T.JNT, [3], "Dental radiographs of a 3-year-old dog show 2 maxillary molars and 3 mandibular molars on each side. There are no retained deciduous teeth and no periapical changes. How should the molar count be interpreted?",
  ["Normal canine dentition", "Missing maxillary molar", "Supernumerary mandibular molar", "Retained deciduous molar", "Feline-pattern dentition"],
  "The lecture's normal dental formula for dogs gives 2 maxillary and 3 mandibular molars per side. This dog matches it.",
  ["Two maxillary molars is normal for dogs.", "Three mandibular molars is normal for dogs.", "No deciduous teeth remain.", "The lecture gives cats 1 maxillary molar per side."]),
''')
rep("the gastric axis appears normal, but the liver", r'''
q(T.AR1, [2], "A 12-year-old spayed female miniature schnauzer has polyuria and a pot belly. On abdominal radiographs the gastric axis appears normal, but the liver extends well beyond the costal arch. What is the radiographic finding?",
  ["Hepatomegaly", "Splenomegaly", "Microhepatia", "Gastric distension", "Pancreatitis"],
  "The abdominal radiographs I lecture warns that in hepatomegaly the gastric axis may still be normal while the liver extends beyond the costal arch, and that more testing is needed. A normal gastric axis does not rule out an enlarged liver.",
  ["The finding is liver extending past the costal arch, not the spleen.", "A small liver would not extend beyond the costal arch.", "The stomach itself is not described as distended.", "The lecture's pancreatitis signs are loss of detail in the right cranial abdomen, not liver past the costal arch."]),
''')
rep("A 4-month-old intact male puppy has abdominal radiographs", r'''
q(T.AR1, [2], "A 4-month-old intact male puppy has abdominal radiographs before a foreign body is ruled out. He is bright, eating, and has normal bloodwork. The radiologist notes generally poor serosal detail with no gas pattern abnormalities and no mass effect. What is the most likely interpretation?",
  ["Normal for age", "Peritoneal effusion", "Septic peritonitis", "Emaciation", "Carcinomatosis"],
  "The abdominal radiographs I lecture notes that neonates and juveniles up to about 6 months old normally have reduced serosal detail. A bright, healthy 4-month-old with no other changes fits this normal age-related finding.",
  ["Effusion is unlikely in a bright puppy with no distension.", "Peritonitis would make the puppy ill with abnormal bloodwork.", "This puppy is eating well and is not emaciated.", "Carcinomatosis does not fit a healthy puppy with normal bloodwork."]),
''')
# cross-week replacements
rep("A 5-year-old dog has an 8-hour-old contaminated laceration", r'''
q(X([2, 3], "Cow flank closure"), [2, 3], "A 5-year-old Holstein cow has a standing right flank laparotomy. The surgeon closes the muscle layers and asks which material to use for the skin, which will be closed with a Ford interlocking pattern. Which suture material fits?",
  ["Heavy monofilament", "Braided silk", "Braided polyglactin 910", "Plain gut", "Chromic gut"],
  "The surgical approaches lecture closes flank skin with a Ford interlocking pattern in heavy monofilament, removed in 2-3 weeks (Week 3). The suture lecture explains that braided materials wick bacteria and carry a higher infection risk (Week 2).",
  ["Silk is braided, and the suture lecture links braided suture to wicking and infection.", "Polyglactin 910 is braided, and the suture lecture says to avoid it in infected fields.", "Plain gut loses all strength by 10 days, too soon for skin removed at 2-3 weeks.", "Chromic gut is absorbable, and the lecture closes flank skin with monofilament removed at 2-3 weeks."]),
''')
rep("Thoracic radiographs show retraction of lung lobes", r'''
q(X([1, 3], "Cow airway"), [1, 3], "A 600 kg Holstein cow needs a ventral abdominal approach, so she will be under general anesthesia in dorsal recumbency rather than standing. The anesthetist chooses the endotracheal tube. Which airway device fits this patient?",
  ["Silicone tube, 28 mm ID", "PVC tube, size 14", "Cole tube", "Supraglottic airway device", "No airway device needed"],
  "A ventral approach in cattle requires recumbency under general anesthesia rather than standing surgery (Week 3). The Week 1 anesthesia CBL lists silicone tubes of 28 mm internal diameter for species with elongated necks, such as horses and large ruminants.",
  ["PVC tubes are mostly for small animals, and size 14 is the largest PVC size.", "Cole tubes are mainly for birds and some reptiles.", "Supraglottic devices are made for dogs, cats, and rabbits.", "A recumbent cow under general anesthesia needs a protected airway."]),
''')
rep("A 1-year-old cat hit by a car has marked abdominal distension", r'''
q(X([2, 3], "Standing castration"), [2, 3], "A trainer asks whether a 2-year-old Thoroughbred colt can be castrated standing at the barn instead of under general anesthesia. Which advantage of standing castration does the equine anesthesia lecture also stress?",
  ["Avoids induction and recovery", "Lower eventration risk", "Lower hemorrhage risk", "Better sterile technique", "Safer for the operator"],
  "The equine anesthesia lecture prefers standing sedation whenever possible because it avoids the risks of induction and recovery and has lower morbidity and mortality (Week 2). The castration CBL lists standing castration as quick and low in cost, with recumbent castration needing general anesthesia (Week 3).",
  ["The CBL lists reduced eventration risk as an advantage of recumbent castration.", "The CBL lists reduced hemorrhage, with ligation, as a recumbent advantage.", "The CBL lists better sterility as a recumbent advantage.", "The CBL lists danger to the operator as a disadvantage of standing castration."]),
''')
rep("A Landrace pig under isoflurane", r'''
q(X([1, 2], "Bashful breathing system"), [1, 2], "Bashful, a 7-month-old domestic shorthair cat, is being prepared for castration. His recorded weight is 2.5 kg. Which breathing system does the anesthesia CBL recommend for a patient of his size?",
  ["Non-rebreathing system", "Rebreathing circle system", "Mask with rebreathing bag", "Supraglottic device only", "Ventilator with circle system"],
  "Bashful's record gives his weight as 2.5 kg (Week 2 CBL). The Week 1 anesthesia CBL recommends non-rebreathing systems for patients under 7 kg, because rebreathing systems resist ventilation in small patients.",
  ["Rebreathing systems are for patients over 7 kg because of their resistance to ventilation.", "A mask does not change the weight-based breathing system choice.", "A supraglottic device is an airway, not a breathing system.", "A circle system is a rebreathing system, meant for patients over 7 kg."]),
''')
