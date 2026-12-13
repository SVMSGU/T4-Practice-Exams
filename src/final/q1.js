module.exports = [
  { id: "M1-01", lec: "W1: Induction and Maintenance", weeks: [1], mods: [1],
    stem: "A 5-year-old neutered male domestic shorthair cat is maintained on isoflurane in a mixture of 70% nitrous oxide and 30% oxygen for dental extractions. At the end of the procedure the vaporizer and both flowmeters are turned off, and the cat is disconnected from the breathing system to breathe room air while still intubated. Within 2 minutes SpO2 falls from 98% to 86%. Respiratory rate is 14 breaths/min with good chest excursions, ETCO2 was 38 mmHg just before disconnection, the endotracheal tube is patent, and breath sounds are normal on both sides. Which mechanism best explains the fall in SpO2?",
    options: ["Diffusion hypoxia", "Second gas effect", "Hypoventilation", "Intrapulmonary shunt", "Alveolar dead space"],
    why: "Nitrous oxide was stopped and the cat went straight to room air. The Week 1 induction slides describe diffusion hypoxia: when N2O is discontinued it leaves the blood rapidly and re-enters the alveoli, diluting and displacing oxygen, so 100% oxygen should be given immediately after stopping N2O. Good chest movement, a normal ETCO2, and normal breath sounds argue against hypoventilation or an airway problem.",
    wrong: [
      "The second gas effect is N2O speeding the uptake of other inhalants at the start of anesthesia, not a cause of hypoxemia when N2O stops.",
      "Hypoventilation raises PaCO2 through a low minute volume, but this cat has good chest excursions and a normal ETCO2.",
      "Shunt (V/Q of 0) from atelectasis or airway obstruction causes hypoxemia, but the timing right after N2O was stopped, with normal breath sounds, points to diffusion hypoxia.",
      "Alveolar dead space is ventilated but not perfused lung (V/Q infinite), as with an embolus, and nothing here suggests it."
    ],
    disc: "Anesthesia", species: "Cat", type: "Mechanism",
    flags: "None" },

  { id: "M1-02", lec: "W1: Anesthesia Monitoring", weeks: [1], mods: [1],
    stem: "A 7-year-old spayed female Labrador retriever weighing 30 kg has been under isoflurane for 4 hours for a TPLO and is mechanically ventilated at 10 breaths/min with a tidal volume of 350 mL. The capnograph reads an ETCO2 of 56 mmHg. An arterial blood gas drawn at the same moment shows pH 7.38 (7.35-7.45), PaCO2 41 mmHg (35-45 mmHg), and PaO2 410 mmHg on 100% oxygen. Which factor best explains the difference between the two CO2 values?",
    options: ["Water in the sample line", "Rapid shallow breathing", "Increased alveolar dead space", "Slow deep breaths", "Hypoventilation"],
    why: "In healthy anesthetized dogs ETCO2 is usually 5-10 mmHg lower than PaCO2 (Week 1 monitoring), so an ETCO2 well above a normal PaCO2 points to a measurement problem rather than a change in the patient. The capnography slide lists moisture in the sample line or probe as the cause of ETCO2 reading higher than PaCO2. The normal PaCO2 also rules out hypoventilation, which the slides define by PaCO2 above 45 mmHg.",
    wrong: [
      "Rapid shallow breaths remove the alveolar plateau and make ETCO2 read lower than PaCO2, and this ventilator delivers 10 breaths/min at about 12 mL/kg.",
      "Increased dead space makes ETCO2 lower than PaCO2, the opposite of this reading.",
      "Slow deep breaths give a full alveolar plateau so ETCO2 approximates PaCO2; they do not push it 15 mmHg above.",
      "Hypoventilation would raise the arterial PaCO2 above 45 mmHg as well, and the arterial value is normal."
    ],
    disc: "Anesthesia", species: "Dog", type: "Interpretation",
    flags: "None" },

  { id: "M1-03", lec: "W1: Anesthetic Complications and CPR", weeks: [1], mods: [1],
    stem: "A 9-year-old neutered male domestic shorthair cat weighing 5 kg arrests during anesthesia for dental extractions. Chest compressions and ventilation at 10 breaths/min with 100% oxygen are started. The ECG shows ventricular fibrillation, which persists after a shock at 2 J/kg and a second at 4 J/kg. Low-dose epinephrine has been given. Venous pH is 7.18 (reference 7.35-7.45), and electrolytes, including calcium and potassium, are within reference intervals. Which drug should be added for this rhythm?",
    options: ["Amiodarone", "Lidocaine", "Sodium bicarbonate", "Calcium gluconate", "Atropine"],
    why: "Ventricular fibrillation is a shockable rhythm, and persistence after more than two shocks makes it refractory. For refractory shockable rhythms the Week 1 CPR slides add an antiarrhythmic and list amiodarone 5 mg/kg for cats, with lidocaine listed for dogs. Bicarbonate is reserved for pH below 7, and calcium gluconate for low calcium or hyperkalemia.",
    wrong: [
      "Lidocaine is the antiarrhythmic the slides list for dogs, not cats.",
      "Sodium bicarbonate 1 mEq/kg is for prolonged CPR with pH below 7, and this cat's pH is 7.18.",
      "Calcium gluconate is for low calcium or hyperkalemia, and both are normal here.",
      "Atropine is vagolytic therapy given once, early; it does not treat refractory ventricular fibrillation."
    ],
    disc: "Anesthesia", species: "Cat", type: "Next step",
    flags: "Slide reads 'Lidocaine 2m/kg dogs' (likely 2 mg/kg). Esmolol is also listed for refractory shockable rhythms and was left out of the options. Electrolyte and pH values supplied; the pH reference is the Week 1 blood gas slide (acidemia below 7.35)." },

  { id: "M1-04", lec: "W1: Anesthesia Equipment", weeks: [1], mods: [1],
    stem: "Before a 25-kg dog is anesthetized, the team notices that the CO2 absorbent granules in the circle system are completely desiccated, but there is no time to replace them. The dog is maintained with desflurane through that circle at low fresh gas flow. Throughout the procedure ETCO2 stays at 38-42 mmHg, the granules show no color change, and SpO2 reads 98-99%. Which toxic product is the main concern with this combination?",
    options: ["Carbon monoxide", "Compound A", "Rebreathed carbon dioxide", "Hepatotoxic metabolites", "Excess heat and water"],
    why: "The Week 1 equipment slides warn that desflurane produces carbon monoxide, mainly in the presence of desiccated absorbent. A normal ETCO2 and no color change show the absorbent is still removing CO2, so rebreathing is not the problem. The monitoring slides list abnormal hemoglobins such as carboxyhemoglobin among pulse oximeter limitations, so a normal SpO2 does not exclude this risk.",
    wrong: [
      "Compound A is the nephrotoxic product (in rats) of sevoflurane reacting with the granules, not desflurane.",
      "Exhausted absorbent causes CO2 rebreathing with a color change and high ETCO2, and neither is present.",
      "High hepatic metabolism and liver toxicity are listed for halothane, not desflurane.",
      "Heat and water are normal products of the absorbent reaction with CO2 and are not the toxic concern with dry granules."
    ],
    disc: "Anesthesia", species: "Dog", type: "Interpretation",
    flags: "None" },

  { id: "M1-05", lec: "W1: Physiological Life Stages", weeks: [1], mods: [1],
    stem: "A 3-year-old intact female domestic shorthair cat in the last week of gestation has a deep forelimb laceration repaired under light sedation and a local infiltration block. The owner wants the kittens to survive. For postoperative analgesia a student proposes a course of an NSAID, and the clinician objects because of the effect on the fetuses. Which fetal effect underlies the clinician's concern?",
    options: ["Premature ductus closure", "Fetal teratogenesis", "Fetal bradycardia", "Fetal ion trapping", "Prolonged maternal hypotension"],
    why: "In late gestation the Week 1 life-stages slides list NSAIDs as generally contraindicated because prostaglandin inhibition reduces uterine blood flow, causes premature closure of the ductus arteriosus, and impairs fetal renal function. Teratogenesis is the early-gestation risk, so the timing in the stem points to the ductus. Local anesthetic techniques, which the slides strongly recommend, give minimal fetal exposure.",
    wrong: [
      "Teratogenesis and spontaneous abortion are early-gestation risks, and this queen is in the last week.",
      "Fetal bradycardia is listed for alpha-2 agonists, not NSAIDs.",
      "Ion trapping is described for opioids and local anesthetics crossing the placenta, not NSAIDs.",
      "Prolonged maternal hypotension that compromises uteroplacental perfusion is the slides' reason to avoid acepromazine."
    ],
    disc: "Anesthesia", species: "Cat", type: "Mechanism",
    flags: "None" },

  { id: "M1-06", lec: "W1: Mechanical Ventilation", weeks: [1], mods: [1],
    stem: "A 20-kg, 5-year-old neutered male Border collie is anesthetized with isoflurane for a 3-hour abdominal procedure. The endotracheal tube was premeasured to the thoracic inlet, and both sides of the chest rise symmetrically. The volume-controlled ventilator is set at a tidal volume of 500 mL, respiratory rate 10 breaths/min, I:E ratio 1:2, PEEP 3 cmH2O, and the peak inspiratory pressure reads 15 cmH2O. ETCO2 is 32 mmHg. Which ventilator-related lung injury do these settings most risk?",
    options: ["Volutrauma", "Barotrauma", "Atelectrauma", "Biotrauma", "Endobronchial intubation"],
    why: "Volutrauma is lung injury from excessive stretch caused by high tidal volumes (Week 1 mechanical ventilation). This dog receives 500 mL, or 25 mL/kg, well above the small-animal guide of 10-15 mL/kg, while PIP, PEEP, rate, and I:E ratio are within the listed small-animal settings. Barotrauma is the pressure-related form.",
    wrong: [
      "Both cause overdistension, but barotrauma is pressure-related and the PIP of 15 cmH2O is within the closed-chest range of 10-15 cmH2O.",
      "Atelectrauma comes from cyclic opening and closing of collapsed alveoli, which the PEEP of 3 cmH2O helps prevent.",
      "Biotrauma is the downstream cytokine response, not the mechanical injury these settings create.",
      "A tube that is too long causes endobronchial intubation, but this tube was premeasured and both sides of the chest rise."
    ],
    disc: "Anesthesia", species: "Dog", type: "Mechanism",
    flags: "ETCO2 value supplied." },

  { id: "M1-07", lec: "W2: Equine Anesthesia", weeks: [2], mods: [1],
    stem: "A 9-year-old Warmblood gelding recovers from 2.5 hours of general anesthesia in left lateral recumbency for stifle arthroscopy. His halter was left on throughout surgery. He stands after 50 minutes, is bright and eating, bears weight on all four limbs, and shows no sweating, muscle firmness, or pain on palpation. The left ear and upper lip droop, and the left nostril does not flare. Which preventive measure would most likely have avoided this complication?",
    options: ["Halter removal", "Dobutamine CRI", "Phenylephrine nasal drops", "Head and tail ropes", "Shorter fasting time"],
    why: "A non-painful, partial loss of facial nerve function after recumbency fits peripheral neuropathy, which the Week 2 equine slides attribute to prolonged pressure or stretching, naming the facial nerve among those commonly affected. The positioning slide says to remove the halter to protect the facial nerve. Myopathy would be painful, and myelomalacia would cause a dog-sitting posture.",
    wrong: [
      "Dobutamine restores MAP to prevent post-anesthetic myopathy, which is painful, and this horse has no muscle pain.",
      "Phenylephrine nasal drops reduce nasal edema to prevent hypoxemia in recovery, not nerve injury.",
      "Head and tail ropes give stability and direction during recovery but do not protect the facial nerve during surgery.",
      "Fasting length affects gastric ulcer and ileus risk, not neuropathy."
    ],
    disc: "Anesthesia", species: "Horse", type: "Prevention",
    flags: "None" },

  { id: "M1-08", lec: "W2: Pig Anesthesia", weeks: [2], mods: [1],
    stem: "A 2-year-old Vietnamese potbellied pig weighing 45 kg is scheduled for an elective gastrotomy to remove a toy seen on radiographs. She is bright, has not vomited, and is eating and drinking normally. The team is planning her preparation before IM premedication. Which fasting plan is most appropriate?",
    options: ["Food withheld 6-12 hours", "Food withheld 2-4 hours", "No fasting", "Food withheld 6-8 hours", "Food and water withheld 24 hours"],
    why: "Pigs have rapid gastric emptying, so 2-4 hours of fasting is usual before sedation, but the Week 2 pig slides extend this to 6-12 hours for stomach or small intestine surgery. Fasting matters because pig gastric content is highly acidic (pH 1.5-2.5) and aspiration causes direct lung tissue damage. Water stays freely available.",
    wrong: [
      "2-4 hours is the routine pig fast, and it is too short before stomach surgery.",
      "Only pre-weaning piglets are not fasted, because of their hypoglycemia risk.",
      "6-8 hours is the fasting time most anesthetists recommend for horses.",
      "The slides advise free access to water and warn that prolonged fasting increases stress and discomfort."
    ],
    disc: "Anesthesia", species: "Pig", type: "Prevention",
    flags: "None" },

  { id: "M1-09", lec: "W2: Surgical Asepsis and Sterility", weeks: [2], mods: [1],
    stem: "A 4-year-old Thoroughbred filly has arthroscopic removal of a chip fragment from the carpus. Preparation, draping, and the procedure follow strict aseptic technique with no break in sterility. The trainer asks for a 7-day course of a broad-spectrum antibiotic after surgery \"just in case.\" Which antimicrobial plan best follows the stewardship guidance?",
    options: ["Stop prophylaxis within 24 h", "No antimicrobials at any point", "7-day broad-spectrum course", "Antibiotics until suture removal", "5-day narrow-spectrum course"],
    why: "This is a clean procedure, but the Week 2 asepsis slides list orthopedic procedures among the indications for prophylaxis under strict guidelines, with the 24-hour rule to discontinue. Postoperative courses of 5-10 days and 'just in case' antibiotics are listed as misuse, and antibiotics do not replace aseptic technique.",
    wrong: [
      "Clean surgeries do not need postoperative antibiotics, but orthopedic procedures are a listed exception for prophylaxis.",
      "'Just in case' broad-spectrum courses are listed as misuse.",
      "A course lasting until suture removal is a prolonged postoperative course, which the slides call misuse.",
      "Choosing narrow spectrum is good practice, but 5-10 day postoperative courses are still listed as misuse."
    ],
    disc: "Surgery", species: "Horse", type: "Management",
    flags: "The slides state the prophylaxis rule for orthopedic procedures in general; arthroscopy is treated as orthopedic." },

  { id: "M1-10", lec: "W2: Suture Materials and Needles", weeks: [2], mods: [1],
    stem: "A 6-year-old pet pygmy goat wether had a cystotomy at another practice 10 months ago. He now has stranguria, and a second cystotomy retrieves a calculus that formed around a strand of old suture. The previous record describes the bladder closure material as a natural, braided fiber with high tissue reactivity and strong initial tensile strength that is absorbed slowly, over about 2 years. Which suture material was most likely used?",
    options: ["Silk", "Polyester", "Chromic catgut", "Polyglactin 910", "Nylon"],
    why: "Silk is the only natural, braided material on the Week 2 suture slides that is absorbed slowly over about 2 years with high tissue reactivity. The slides warn that silk is contraindicated in hollow organs and is a potential nidus for calculus formation in the bladder, which explains this complication.",
    wrong: [
      "Polyester is braided and nonabsorbable, but it is synthetic with low tissue reactivity and remains a permanent foreign body.",
      "Chromic catgut is natural but twisted rather than braided, and it is an absorbable gut suture removed by enzymatic digestion far sooner than 2 years.",
      "Polyglactin 910 is braided but synthetic and is fully absorbed in 56-70 days.",
      "Nylon is synthetic with very low tissue reactivity and minimal absorption."
    ],
    disc: "Surgery", species: "Small ruminant", type: "Interpretation",
    flags: "Goat urolithiasis is case context; the deciding clues are the suture properties on the slides." },

  { id: "M1-11", lec: "W2: Abdominal Radiographs I", weeks: [2], mods: [1],
    stem: "A 4-year-old neutered male Labrador retriever ate an anticoagulant rodent bait 4 days ago and is now lethargic with pale mucous membranes and lumbar discomfort. PCV is 24% (37-55%), and PT is 38 seconds (11-17 seconds). Abdominal radiographs show loss of detail with streaky soft tissue opacity in the space ventral to the lumbar vertebrae and around the kidneys, while serosal detail of the peritoneal organs remains good. Which radiographic diagnosis is most likely?",
    options: ["Retroperitoneal hemorrhage", "Peritoneal hemorrhage", "Retroperitoneal urine leakage", "Pneumoretroperitoneum", "Peritoneal carcinomatosis"],
    why: "The retroperitoneum lies ventral to the vertebrae and contains the kidneys, so loss of detail with streaking there, with preserved peritoneal serosal detail, places the fluid in the retroperitoneal space (Week 2 abdominal radiographs). The slides list blood from coagulopathy, including rodenticide, among the causes of retroperitoneal effusion, and the prolonged PT and low PCV fit hemorrhage.",
    wrong: [
      "Peritoneal fluid would reduce serosal detail of the peritoneal organs, which is preserved here.",
      "The slides list retroperitoneal urine after trauma or necrotic neoplasia, and this dog has neither but does have a coagulopathy.",
      "Gas would decrease opacity and outline structures clearly, not add streaky soft tissue opacity.",
      "Carcinomatosis causes hazy loss of peritoneal detail with nodular serosal margins, not a retroperitoneal pattern."
    ],
    disc: "Imaging", species: "Dog", type: "Interpretation",
    flags: "PCV and PT reference intervals are supplied." },

  { id: "M1-12", lec: "W3: Surgical Approaches to the Abdomen", weeks: [3], mods: [1],
    stem: "A 25-kg, 4-year-old spayed female mixed-breed dog is having a ventral midline celiotomy for a gastric foreign body. Before closure, the surgeon gives an intraperitoneal splash block of lidocaine 2% (20 mg/mL) at 4 mg/kg, diluted to a total of 0.5 mL/kg. The surgeon now wants to add an incisional line block with more lidocaine 2%. Which additional volume of lidocaine 2% keeps the total dose within the recommended limit?",
    options: ["2.5-5 mL", "7.5-10 mL", "10-15 mL", "5-7.5 mL", "No further lidocaine"],
    why: "The Week 3 surgical approaches slides cap total lidocaine 2% at 6-8 mg/kg when an incisional line block is added to a splash block. For 25 kg that is 150-200 mg; the splash already used 100 mg (4 mg/kg), leaving 50-100 mg, which is 2.5-5 mL of a 20 mg/mL solution.",
    wrong: [
      "This is the whole 6-8 mg/kg allowance (150-200 mg) and ignores the 100 mg already given in the splash block.",
      "This is the 0.4-0.6 mL/kg dilution volume for a splash block, not a lidocaine dose.",
      "This subtracts a 2 mg/kg splash dose, the bottom of the 2-4 mg/kg range, rather than the 4 mg/kg actually given.",
      "Four mg/kg is the top of the splash range but still below the 6-8 mg/kg total limit, so a line block is allowed."
    ],
    disc: "Surgery", species: "Dog", type: "Calculation",
    flags: "None" },

  { id: "M1-13", lec: "W3: Wound Management", weeks: [3], mods: [1],
    stem: "A 3-week-old Suffolk lamb has a 3-hour-old, 4-cm laceration on the hind limb from a fence. The wound is packed with soil and sheep feces. The lamb is bright, and the clinician clips the area and begins lavage before deciding on closure. Which antiseptic solution best addresses the main infectious risk of this wound?",
    options: ["Hydrogen peroxide", "Chlorhexidine 0.05%", "Povidone-iodine 0.1-1%", "Chlorhexidine 4% scrub", "Isotonic saline alone"],
    why: "Lambs are among the species most susceptible to tetanus (Week 3 wound management), and soil and fecal contamination means possible exposure to Clostridium spores. The antiseptic slide lists hydrogen peroxide as an effective sporicide to use when Clostridium spore exposure is possible, while noting it is cytotoxic and a weaker general antiseptic. Tetanus prevention also belongs in this lamb's wound plan.",
    wrong: [
      "0.05% chlorhexidine is the wound concentration with residual activity, but the slides give the sporicidal role to hydrogen peroxide.",
      "Povidone-iodine is inactivated by organic debris, and this wound is packed with soil and feces.",
      "Scrub formulations are for surgical prep; wounds need a dilute solution formulation.",
      "Saline is a suitable isotonic lavage fluid, but the slides name hydrogen peroxide for possible Clostridium spore exposure."
    ],
    disc: "Surgery", species: "Small ruminant", type: "Management",
    flags: "None" },

  { id: "M1-14", lec: "W3: Thoracic Radiographs", weeks: [3], mods: [1],
    stem: "A 3-year-old intact male outdoor domestic shorthair cat has 4 days of lethargy, anorexia, and labored breathing. Rectal temperature is 40.2°C (38.1-39.2°C), and there are two healing puncture wounds over the right lateral thorax. Thoracic radiographs show fluid opacity with scalloped, retracted lung borders confined to the right hemithorax. Views repeated in a different recumbency show the fluid in the same position, not moving with gravity. Which diagnosis is most likely?",
    options: ["Pyothorax", "Hydrothorax", "Chylothorax", "Hemothorax", "Pneumothorax"],
    why: "Fluid that is loculated and does not move with gravity is encapsulated, which the Week 3 thoracic radiograph slides attribute to pyothorax and chronic pleuritis. The slides list systemic infection, penetrating wounds, and foreign bodies as causes of pyothorax and note that it often involves one hemithorax in cats, matching the fever, the thoracic puncture wounds, and the right-sided fluid.",
    wrong: [
      "Hydrothorax from heart failure or hypoproteinemia is free fluid that moves with gravity, and it does not explain the fever.",
      "Chylothorax is often idiopathic or follows thoracic duct disruption, and the slides do not link it to encapsulated fluid.",
      "Hemothorax follows trauma, coagulopathy, or neoplasia, but encapsulated fluid with fever points to pyothorax.",
      "Pneumothorax is gas, which elevates the heart and removes peripheral lung markings rather than adding fluid opacity."
    ],
    disc: "Imaging", species: "Cat", type: "Diagnosis",
    flags: "Feline temperature reference interval supplied." },

  { id: "M1-15", lec: "W3: Basics of Abdominal Ultrasound", weeks: [3], mods: [1],
    stem: "A 15-year-old spayed female domestic shorthair cat has had weight loss, polyuria, and polydipsia for 8 months. Creatinine is 4.1 mg/dL (0.8-2.4 mg/dL), and urine specific gravity is 1.012. On abdominal ultrasound both kidneys measure 2.5 cm in length and have irregular margins. The renal pelvis measures 1 mm in the transverse plane, and no anechoic cortical structures or masses are seen. Which diagnosis best fits?",
    options: ["Chronic kidney disease", "Polycystic kidney disease", "Hydronephrosis", "Perinephric pseudocyst", "Acute interstitial nephritis"],
    why: "Normal feline renal length is 3.0-4.5 cm (Week 3 abdominal ultrasound), so 2.5-cm kidneys with irregular margins are small and irregular, the pattern the slides list for CKD in cats. The long history and azotemia fit. Every other option on the slides causes renomegaly.",
    wrong: [
      "Polycystic kidney disease causes renomegaly with multiple anechoic structures in the cortex.",
      "Hydronephrosis enlarges the kidney with a dilated pelvis, and this pelvis is under 2 mm, which is normal.",
      "A perinephric pseudocyst is listed as a cause of renomegaly, not small kidneys.",
      "Leptospirosis or acute interstitial nephritis produces enlarged, diffusely hyperechoic kidneys."
    ],
    disc: "Imaging", species: "Cat", type: "Diagnosis",
    flags: "Creatinine reference interval and urine specific gravity are supplied." },

  { id: "M1-16", lec: "W3: MSK Radiographs (Bone Disease and Fractures)", weeks: [3], mods: [1],
    stem: "A 3-year-old intact male Border collie was hit by a car 2 hours ago. Radiographs show a complete, short oblique fracture of the mid-diaphysis of the right tibia. Over the fracture is a 2-cm wound where road debris punctured the skin from the outside, with a small area of skin missing. The fragments did not protrude through the skin, the wound is clean, and no bone is missing. How should this fracture be classified?",
    options: ["Open, second degree", "Open, first degree", "Open, third degree", "Closed", "Incomplete greenstick"],
    why: "Communication between the fracture site and the outside makes it open (Week 3 MSK radiographs). The slides grade open fractures as first degree when a fragment punctures the skin with no soft tissue loss, second degree when the skin is punctured from outside with some soft tissue loss, and third degree when there is gross contamination and loss of soft tissue or bone. This wound was made from outside with some skin loss and no gross contamination.",
    wrong: [
      "First degree means a fracture fragment punctured the skin with no loss of soft tissue.",
      "Third degree requires gross contamination and loss of soft tissue or bone.",
      "Closed is assumed only when the overlying skin is intact.",
      "Incomplete fractures such as greenstick disrupt only part of the bone, and this fracture is complete."
    ],
    disc: "Imaging", species: "Dog", type: "Interpretation",
    flags: "None" },

  { id: "M1-17", lec: "Integration: W1 + W11", weeks: [1,11], mods: [1,3],
    stem: "An 11-year-old spayed female Miniature Poodle weighing 6 kg has stage B2 myxomatous mitral valve disease, with a grade III/VI left apical holosystolic murmur and an LA:Ao of 1.7. She received her pimobendan this morning. She is premedicated with methadone and midazolam, induced with propofol, and maintained on isoflurane for dental extractions. Twenty minutes in, MAP is 54 mmHg and HR is 58 beats/min in sinus rhythm. Temperature is 37.6°C, ETCO2 is 40 mmHg, and the vaporizer has already been turned down. Which drug is most appropriate next?",
    options: ["Glycopyrrolate", "Crystalloid bolus", "Phenylephrine", "Esmolol", "Lidocaine"],
    why: "The Week 1 hypotension approach is to reduce depth, give fluids if the patient is hypovolemic, give an anticholinergic if it is bradycardic, and only then use vasopressors; 58 beats/min is below the anesthetized small-dog range of 80-120. For mitral valve disease the Week 11 cardiovascular anesthesia slides stress avoiding bradycardia, which lengthens the time for regurgitation, and keeping glycopyrrolate or atropine available. They also note that fluids for hypotension are often contraindicated in cardiac patients.",
    wrong: [
      "A bolus is step 2 of the Week 1 approach, but Week 11 warns that fluids are often contraindicated in cardiac patients and keeps IV fluids conservative to avoid pulmonary edema.",
      "Vasopressors come last in the Week 1 approach, and Week 11's mitral goal is to reduce afterload, not raise it.",
      "Esmolol is a beta-blocker listed for tachycardia, and it would slow this heart further.",
      "Week 11 uses lidocaine for VPCs or VT that affect blood pressure, and this dog is in sinus rhythm."
    ],
    disc: "Anesthesia", species: "Dog", type: "Next step",
    flags: "LA:Ao value supplied. Week 11 also lists dobutamine for hypotension in cardiac patients; it was not offered as an option." },

  { id: "M1-18", lec: "Integration: W2 + W11", weeks: [2,11], mods: [1,3],
    stem: "A 12-year-old Warmblood gelding has progressive inspiratory stertor. Endoscopy shows both arytenoid cartilages thickened and distorted, with granulation tissue and a narrowed rima glottidis. The surgeon plans a partial arytenoidectomy under general anesthesia with orotracheal intubation. The anesthetist is planning for recovery, when the horse is extubated and must breathe through its upper airway again. Which airway plan is most appropriate?",
    options: ["Elective tracheostomy", "Phenylephrine nasal drops", "Supplemental oxygen alone", "Head and tail rope recovery", "Pool-assisted recovery"],
    why: "Arytenoid chondritis narrows the larynx, and the Week 11 equine airway slides list elective tracheostomy for surgery when upper respiratory tract obstruction is likely. The Week 2 equine anesthesia slides note that 42% of perioperative deaths in horses occur during recovery and that recovery requires the transition to nasal breathing, which this obstructed larynx cannot support. A tracheostomy tube bypasses the lesion.",
    wrong: [
      "Phenylephrine drops reduce nasal edema, but this obstruction is laryngeal, not nasal.",
      "Supplemental oxygen helps prevent hypoxemia but does not open an obstructed airway.",
      "Ropes give stability and direction while the horse stands but do nothing for the airway.",
      "Pool-assisted recovery is ideal after orthopedic surgery and needs dedicated equipment, but it does nothing for an obstructed airway."
    ],
    disc: "Anesthesia", species: "Horse", type: "Management",
    flags: "None" },

  { id: "M1-19", lec: "Integration: W3 + W7", weeks: [3,7], mods: [1,2],
    stem: "A 16-year-old Paint gelding was treated for 8 weeks for a wound on the prepuce that the owner thought came from a kick. Despite lavage and non-adherent dressings, the lesion has become a raised, proliferative, partly ulcerated mass. There is no excessive movement, foreign body, or infection to explain delayed healing. An aspirate from deep in the lesion shows cohesive clusters of atypical epithelial cells with keratinization and nuclear abnormalities, mixed with neutrophils. Which diagnosis is most likely?",
    options: ["Squamous cell carcinoma", "Exuberant granulation tissue", "Equine sarcoid", "Melanocytic tumor", "Cutaneous lymphoma"],
    why: "The Week 7 large animal tumor slides list squamous cell carcinoma for the eye or external genitalia, presenting as a persistent ulcer or proliferative lesion, with atypical epithelial cells, keratinization, and nuclear abnormalities on cytology, often with inflammation. The Week 3 wound slides attribute exuberant granulation tissue to delayed healing from movement, infection, foreign body, poor blood supply, or malnutrition, none of which apply here. A biopsy would then assess invasion.",
    wrong: [
      "Proud flesh is the classic equine healing complication, but it needs a cause of delayed healing and would not yield atypical epithelial cells.",
      "Sarcoids occur on skin, scars, eyelids, and limbs and give poorly cellular aspirates of spindle cells, not cohesive epithelial clusters.",
      "Melanocytic tumors are typical of older grey horses under the tail or around the anus and contain melanin.",
      "Lymphoma exfoliates as individual round lymphoid cells, not cohesive epithelial clusters."
    ],
    disc: "Oncology", species: "Horse", type: "Diagnosis",
    flags: "None" },

  { id: "M1-20", lec: "Integration: W3 + W8", weeks: [3,8], mods: [1,3],
    stem: "A 10-year-old spayed female Dachshund has a grade IV/VI left apical holosystolic murmur and 2 days of tachypnea and cough. She has had no seizures, electrocution, near-drowning, or upper airway obstruction. Lateral thoracic radiographs show a straight caudodorsal cardiac margin forming a tent, elevation of the left caudal mainstem bronchus, pulmonary veins wider than their paired arteries, and a hazy interstitial to alveolar opacity in the caudodorsal lung fields. The VD view shows divergence of the caudal mainstem bronchi. Which interpretation best explains the lung opacity?",
    options: ["Cardiogenic pulmonary edema", "Non-cardiogenic pulmonary edema", "Bacterial pneumonia", "Pulmonary thromboembolism", "Left bronchial compression"],
    why: "The tent-shaped caudodorsal margin, elevated left mainstem bronchus, and 'cowboy legs' are signs of left atrial enlargement, and veins larger than arteries indicate volume overload with mitral insufficiency (Week 3 thoracic radiographs). The Week 8 congestive heart failure slides tie pulmonary edema to left-sided backward heart failure, and the Week 8 pulmonary pattern slide gives cardiogenic edema a variable distribution, so a caudodorsal location does not exclude it.",
    wrong: [
      "Non-cardiogenic edema is typically caudodorsal, but it follows seizures, near-drowning, electrocution, or airway obstruction and does not explain left atrial and venous enlargement.",
      "Pneumonia gives a ventral alveolar distribution.",
      "Thromboembolic disease enlarges the pulmonary arteries, not the veins.",
      "An enlarged left atrium can compress the bronchus and cause cough, but compression does not create an interstitial to alveolar lung opacity."
    ],
    disc: "Imaging", species: "Dog", type: "Interpretation",
    flags: "The Week 8 pulmonary pattern table is in the file titled 'Imaging of the heart' (content is Lesson 73, Imaging of the Thorax II)." },

  { id: "M1-21", lec: "Integration: W1 + W4", weeks: [1,4], mods: [1,2],
    stem: "A 7-year-old spayed female German shepherd weighing 32 kg has a bleeding splenic mass and a PCV of 16% (37-55%). She received a blood transfusion at another clinic 3 weeks ago. Because of the emergency, a whole blood transfusion is started at induction without a crossmatch. She is anesthetized with methadone, midazolam, propofol, isoflurane, and a fentanyl CRI for splenectomy. Twenty minutes into the transfusion, HR has risen from 95 to 170 beats/min and rectal temperature from 37.8°C to 40.1°C. MAP is 72 mmHg, ETCO2 is 41 mmHg, SpO2 is 98%, jaw tone is absent, and surgical stimulation has not changed. Which action is most appropriate first?",
    options: ["Stop the transfusion", "Additional fentanyl bolus", "Higher vaporizer setting", "Esmolol bolus", "Dantrolene"],
    why: "Week 1 lists nociception, awareness, hypovolemia, hypotension, hypercapnia, and hypoxemia as causes of tachycardia under anesthesia, and this dog has unchanged stimulation, absent jaw tone, and normal MAP, ETCO2, and SpO2. The Week 4 transfusion slides say any previously transfused dog should be crossmatched, describe acute hemolytic reactions with fever and tachycardia, and make stopping or slowing the transfusion the first step of treatment, followed by supportive care.",
    wrong: [
      "Additional analgesia treats tachycardia from nociception, but a fentanyl CRI is running, stimulation has not changed, and pain would not explain fever.",
      "Deepening anesthesia treats awareness, but jaw tone is absent and the dog is not responding.",
      "Week 1 lists beta-blockers as specific treatment after the underlying cause is addressed, and here the cause is the transfusion.",
      "Dantrolene treats malignant hyperthermia, which occurs mainly in pigs and humans and raises ETCO2 with muscle rigidity."
    ],
    disc: "Anesthesia", species: "Dog", type: "Next step",
    flags: "Heart rate and temperature values supplied. The Week 4 slides list fever and tachycardia for acute hemolytic reactions without describing how they appear under anesthesia. Week 4 transfusion volume formulas differ (85 vs 90 mL/kg), so no volume is tested." }

];
