module.exports = [
  { id: "M2-01", lec: "W4: Transfusion Medicine", weeks: [4], mods: [2],
    stem: "A 450-kg Thoroughbred gelding lacerated a large vessel on a fence 3 days ago and was managed with a pressure bandage. Today he is weak, with a heart rate of 72 beats/min (reference 28-44), pale mucous membranes, and a PCV of 12% (reference 32-48%). The clinician decides he needs whole blood and aims to raise his PCV to 24%. A healthy Quarter Horse gelding donor has a PCV of 36%. Using the equine transfusion formula from lecture, what volume of whole blood should the recipient receive?",
    options: ["12 L", "36 L", "24 L", "18 L", "1.2 L"],
    why: "The lecture gives no PCV cutoff, so his weakness and tachycardia justify transfusing. The equine formula is (desired PCV minus patient PCV) divided by donor PCV, multiplied by blood volume (0.08 x BW kg): (24 minus 12)/36 x (0.08 x 450 = 36 L) = 0.333 x 36 = 12 L.",
    wrong: [
      "36 L is the estimated blood volume (0.08 x 450 kg), so the PCV fraction step was skipped.",
      "24 L uses the desired PCV of 24% in the numerator without subtracting the patient's 12%.",
      "18 L divides the PCV difference by the desired PCV (24%) instead of the donor PCV (36%).",
      "1.2 L misplaces a decimal; 0.08 x 450 kg is 36 L, not 3.6 L."
    ],
    disc: "Clinical pathology", species: "Horse", type: "Calculation",
    flags: "Supplied: equine heart rate and PCV reference intervals." },

  { id: "M2-02", lec: "W4: Approach to Anemia and Thrombocytopenia", weeks: [4], mods: [2],
    stem: "A 3-year-old neutered male Labrador retriever collapsed after a long run on a hot afternoon; his rectal temperature on arrival was 42.2°C (108°F). Six hours after cooling he has petechiae on the gums and ventral abdomen. CBC: platelets 32,000/µL (reference 200,000-450,000), PCV 46% (reference 35-55%), WBC within reference interval. He receives no medications, has no tick exposure, and a repeat clean venipuncture confirms the platelet count. Which category of thrombocytopenia best fits this dog?",
    options: ["Consumption", "Increased destruction", "Decreased production", "Pseudothrombocytopenia", "Thrombopathy"],
    why: "The slides list vasculitis from heat stroke (with SIRS, sepsis, and DIC) under consumption, where platelets are used up because they are somewhere doing their job. The acute onset after hyperthermia, with no drugs, ticks, or other cytopenias, points away from destruction and production causes, and the clean redraw shows the count is real.",
    wrong: [
      "Increased destruction is a major category, but its listed triggers (Anaplasma, Rickettsia, Leishmania, immune-mediated disease, TMS) are absent here.",
      "Decreased production is the rare bone marrow category (infectious, immune-mediated, neoplasia, toxin, MDS), and none of these fits an acute event right after heat stroke.",
      "Platelet clumping is common, but the repeat clean stick confirmed the low count, and petechiae show a real deficit.",
      "A thrombopathy is a function defect that bleeds with a normal count, and this dog's count is clearly low."
    ],
    disc: "Clinical pathology", species: "Dog", type: "Interpretation",
    flags: "None" },

  { id: "M2-03", lec: "W4: Common Immune-Mediated Diseases", weeks: [4], mods: [2],
    stem: "A 9-year-old spayed female miniature schnauzer with diabetes mellitus, controlled for 2 years on twice-daily insulin, collapses at home. Her PCV is 13% (reference 37-55%) with a strongly regenerative response, spherocytes, and saline autoagglutination. Infectious disease testing, thoracic radiographs, and abdominal ultrasound find no trigger, and she has had no new drugs or vaccines. After stabilization at your general practice, the owner asks about the long-term plan. Which plan best fits the lecture's guidance?",
    options: ["Specialist referral", "Prednisone 2-4 mg/kg/day at home", "Prednisone 0.5-1 mg/kg/day", "Prednisone 0.1-0.25 mg/kg/day", "Insulin withdrawal during treatment"],
    why: "Two of the five IMHA criteria are met (spherocytes, autoagglutination) and no trigger was found, so this is primary IMHA needing immunosuppression. The slides list a patient with a second disease that makes treating the IMD difficult, such as a diabetic on insulin, as a reason to refer to a specialist, and note that concurrent disease can make prednisone a poor choice.",
    wrong: [
      "This is the standard immunosuppressive dose, but the slides single out a diabetic on insulin as the case to refer rather than manage routinely.",
      "0.5-1 mg/kg/day is the anti-inflammatory range, too low to stop immune destruction of red cells.",
      "0.1-0.25 mg/kg/day is the physiologic dose and has no immunosuppressive effect.",
      "Nothing in the lecture supports stopping insulin; the concurrent disease still needs management, which is why referral is advised."
    ],
    disc: "Clinical pathology", species: "Dog", type: "Management",
    flags: "None" },

  { id: "M2-04", lec: "W4: Vector-Borne Diseases in Small Animals", weeks: [4], mods: [2],
    stem: "A 4-year-old intact male coonhound in eastern Texas hunts rabbits and has had waxing and waning fever, weight loss, muscle atrophy, and a stiff gait for 2 months. Radiographs show extensive periosteal bone proliferation along the long bones, and a skeletal muscle biopsy confirms Hepatozoon americanum. He improves after 2 weeks of trimethoprim-sulfadiazine, clindamycin, and pyrimethamine. Which long-term plan does the lecture recommend next?",
    options: ["Decoquinate for 2 years", "Toltrazuril with doxycycline", "Imidocarb dipropionate", "Doxycycline for 28 days", "Atovaquone with azithromycin"],
    why: "Periosteal proliferation with confirmed H. americanum (acquired by ingesting Gulf Coast ticks or parasitized prey in the Southeast USA) is American canine hepatozoonosis, which is manageable but not cured. After initial triple therapy, the slides list decoquinate 10-20 mg/kg PO q12h mixed with food for 2 years, often lifelong, because relapses are common.",
    wrong: [
      "Toltrazuril and doxycycline are listed for Hepatozoon canis, the Old World disease from the brown dog tick.",
      "Imidocarb is listed for H. canis and Babesia canis, not for long-term control of H. americanum.",
      "Doxycycline for 28 days is the E. canis regimen, and Hepatozoon is a protozoan managed with a coccidiostat.",
      "Atovaquone with azithromycin treats B. gibsoni and Cytauxzoon, not hepatozoonosis."
    ],
    disc: "Infectious disease", species: "Dog", type: "Management",
    flags: "None" },

  { id: "M2-05", lec: "W4: Morphologic Diagnosis", weeks: [4], mods: [2],
    stem: "A 6-year-old Warmblood mare is kicked in the chest by a pasture mate in the morning and dies that afternoon. At necropsy, both lungs contain several separate, well-demarcated, dark red areas of hemorrhage, 2-5 cm across, with normal lung between them. No inflammatory exudate is present. Which morphologic diagnosis is best?",
    options: ["Severe, acute, multifocal pulmonary hemorrhage", "Severe, chronic, multifocal pulmonary hemorrhage", "Severe, acute, multifocal hemorrhagic pneumonia", "Severe, acute, diffuse pulmonary hemorrhage", "Severe, acute, multifocal serohemorrhagic pneumonia"],
    why: "Morphologic diagnoses are not just for exudates: a hemostatic lesion is written as the tissue plus the lesion, without an inflammatory suffix. Separate lesions with normal tissue between them are multifocal, and for non-inflammatory lesions the timeframe comes from the clinical history (hours here, so acute), as in the lecture's rodenticide ecchymosis example.",
    wrong: [
      "Chronic describes lesions present from about 3 days to months, and the history shows these formed within hours.",
      "The -itis suffix denotes inflammation, and with no exudate this lesion is hemorrhage, not pneumonia.",
      "Diffuse means the whole tissue is involved, but these lesions are separate with normal lung between them.",
      "Serohemorrhagic is an inflammatory exudate term, and no exudate is present."
    ],
    disc: "Clinical pathology", species: "Horse", type: "Interpretation",
    flags: "None" },

  { id: "M2-06", lec: "W5: Viral Diseases in Companion Animals", weeks: [5], mods: [2],
    stem: "A 10-month-old intact male Bengal from a cattery was diagnosed with effusive FIP (Rivalta-positive abdominal effusion, A:G ratio 0.4, FCoV RT-PCR positive on the fluid) and started oral GS-441524. The effusion resolved by week 2, and at week 10 he is bright and has gained weight. The owner asks whether stopping treatment at 12 weeks is reasonable. Which test result is most useful for predicting remission?",
    options: ["Serum AGP concentration", "Serum FCoV antibody titer", "Fecal FCoV RT-PCR", "Blood FCoV RT-PCR", "Repeat Rivalta test"],
    why: "Improvement within days, effusion resolution by 2 weeks, and weight gain fit a good response to the 6-12 week antiviral course. The slides state that normalization of AGP (alpha-1 acid glycoprotein, an acute phase protein) is useful for predicting remission, alongside CBC and chemistry rechecks at 2, 6, and 12 weeks.",
    wrong: [
      "Serum FCoV antibodies only confirm exposure to the virus and do not track FIP remission.",
      "Fecal RT-PCR reflects enteric FCoV shedding, which about 70-80% of infected cats do intermittently without FIP.",
      "Blood PCR confirms exposure, so it cannot show whether the FIP inflammatory process has resolved.",
      "The Rivalta test separates exudates from transudates and needs effusion, which resolved at week 2."
    ],
    disc: "Infectious disease", species: "Cat", type: "Next step",
    flags: "None" },

  { id: "M2-07", lec: "W5: Equine Vector-Borne and Viral Diseases", weeks: [5], mods: [2],
    stem: "A US importer plans to bring a 5-year-old sport horse from a region of Africa where a Culicoides-borne disease causing high fever, supraorbital swelling, frothy nasal discharge, and up to 90% fatality in naive horses is reported. The receiving veterinarian is setting up isolation in an insect-proof facility. Based on the lecture, how long should the horse be isolated?",
    options: ["40 days", "21 days", "7-14 days", "3-5 days", "16-42 days"],
    why: "A Culicoides vector, supraorbital swelling, frothy discharge, and about 90% fatality in naive horses describe African horse sickness, an orbivirus. Incubation is usually 7-14 days but can reach 21 days, so the slides recommend isolating for 40 days for quarantine purposes.",
    wrong: [
      "21 days is the longest reported incubation, and the slide's quarantine period extends beyond it to 40 days.",
      "7-14 days is the typical (cardiac form) incubation and would miss horses with longer incubations.",
      "3-5 days is the short incubation of the pulmonary form only.",
      "16-42 days is the EIA seroconversion window for Coggins testing, a different equine virus."
    ],
    disc: "Infectious disease", species: "Horse", type: "Prevention",
    flags: "None" },

  { id: "M2-08", lec: "W5: Vector-Borne Diseases in Production Animals", weeks: [5], mods: [2],
    stem: "A 2-year-old female alpaca kept in a fenced dry-lot pen with no deer access has had progressive hind limb weakness for 2 days and is now sternal and unable to rise. Temperature, heart rate, and respiratory rate are within reference intervals. Clipping the neck and axillae reveals several large, reddish-brown ticks with silvery-gray mottled markings on the dorsal shield. Alongside supportive NSAIDs and fluids, which treatment is indicated?",
    options: ["Ectoparasite treatment", "Fenbendazole and steroids", "Imidocarb dipropionate", "Oxytetracycline", "Deer and snail control"],
    why: "Large reddish-brown ticks with silvery mottled markings on the shield identify Dermacentor, which the Week 5 production animal vector slides list as a carrier of tick paralysis. The slides treat tick paralysis in alpacas and cattle with supportive care (NSAIDs, fluids) plus ectoparasite treatment, and name meningeal worm as the main differential, which needs exposure to deer.",
    wrong: [
      "Fenbendazole with or without steroids treats meningeal worm, the slides' differential, but this alpaca has no deer exposure and is carrying ticks.",
      "Imidocarb is listed for tick-borne blood parasites such as Babesia and Anaplasma, not for paralysis caused by the tick itself.",
      "Oxytetracycline treats anaplasmosis, another Dermacentor-borne disease, which causes anemia and icterus rather than paralysis.",
      "Keeping out deer and removing snails prevents meningeal worm, not tick paralysis."
    ],
    disc: "Infectious disease", species: "Camelid", type: "Management",
    flags: "None" },

  { id: "M2-09", lec: "W5: Viral Diseases in Production Animals", weeks: [5], mods: [2],
    stem: "A 400-cow dairy tests every cow by ELISA, and 62% are positive for bovine leukemia virus antibodies. The herd has never received any BLV vaccine. The owner already uses single-use needles and an electric dehorner and now wants to reduce transmission to newborn heifer calves through colostrum; culling all positive cows is not affordable. Which colostrum strategy fits this herd?",
    options: ["Frozen colostrum", "Colostrum from negative cows", "Pasteurized colostrum", "Pooled fresh colostrum", "Colostrum from vaccinated cows"],
    why: "With no BLV vaccine, a positive ELISA means infection, so 62% marks a high-prevalence herd. The slides recommend colostrum from negative cows in low-prevalence herds and frozen colostrum in high-prevalence herds, alongside testing and separating positive and negative groups.",
    wrong: [
      "The slides reserve colostrum from negative cows for low-prevalence herds, and this herd is high prevalence.",
      "Pasteurized colostrum and milk is the slide's control for Mycoplasma bovis in calves, not the BLV recommendation.",
      "BLV is blood-borne and lives in lymphocytes, so pooling fresh colostrum from a mostly positive herd spreads infection.",
      "No BLV vaccine exists, which is why a positive ELISA is read as infection."
    ],
    disc: "Infectious disease", species: "Cattle", type: "Prevention",
    flags: "The slides give no numeric cutoff between low- and high-prevalence herds; 62% is treated as high." },

  { id: "M2-10", lec: "W5: Bacterial Diseases in Livestock", weeks: [5], mods: [2],
    stem: "A farrow-to-finish pig farm vaccinates all breeding stock and growers against erysipelas. Several 5-month-old finishing pigs are now lame with swollen hocks and carpi, and none have skin plaques. A herd ELISA on 20 finishers shows 85% seropositive. The producer asks how to confirm whether Erysipelothrix rhusiopathiae is causing the lameness. Which sample is best?",
    options: ["Synovial fluid PCR", "Repeat herd ELISA", "Paired serum ELISA", "Fecal culture", "Skin scraping cytology"],
    why: "Lameness with swollen joints fits the chronic polyarthritis form of erysipelas. The slides state ELISA monitors herd exposure and vaccination success but cannot differentiate vaccine from infection antibodies, so in this vaccinated herd serology cannot confirm disease; culture and PCR of blood, tissues, or synovial fluid identify the organism.",
    wrong: [
      "Repeating the herd ELISA has the same problem, because vaccine and infection antibodies look alike.",
      "Paired titers still measure antibody that vaccination also produces, so they cannot attribute the result to infection.",
      "Healthy pigs carry the organism in lymphoid tissue and shed it intermittently, so a fecal isolate would not prove it caused the arthritis.",
      "No skin lesions are present, and the slides list culture and PCR, not scrapings, for diagnosis."
    ],
    disc: "Infectious disease", species: "Pig", type: "Next step",
    flags: "None" },

  { id: "M2-11", lec: "W6: Antimicrobial Stewardship", weeks: [6], mods: [2],
    stem: "A 4-month-old intact male Great Dane puppy has fever, tachypnea, and crackles over the cranioventral lung fields, and thoracic radiographs show an alveolar pattern consistent with bacterial pneumonia. The clinician starts the combination listed in lecture for canine bacterial pneumonia: high-dose ampicillin q6h plus enrofloxacin 20 mg/kg q24h. Which adverse effect is most important to discuss with the owner for this patient?",
    options: ["Cartilage damage", "Retinal blindness", "Nephrotoxicity", "Enamel discoloration", "Keratoconjunctivitis sicca"],
    why: "Of the two drugs, enrofloxacin carries the age-related risk: the slides list failure of cartilage development in young animals, along with seizures and blindness in cats. A 4-month-old giant-breed puppy is still growing, so cartilage damage is the key point to discuss.",
    wrong: [
      "Enrofloxacin blindness is listed for cats, not dogs.",
      "Nephrotoxicity (with ototoxicity) is listed for aminoglycosides, which are not in this protocol.",
      "Tooth enamel effects are listed for tetracyclines, not penicillins or fluoroquinolones.",
      "KCS is the classic sulfonamide adverse effect, not a listed effect of ampicillin or enrofloxacin."
    ],
    disc: "Public health and pharmacology", species: "Dog", type: "Management",
    flags: "None" },

  { id: "M2-12", lec: "W6: Prescribing in Livestock Species", weeks: [6], mods: [2],
    stem: "A veterinarian with a valid VCPR diagnoses a bacterial infection in a lactating dairy goat whose milk is sold. No drug is FDA-approved for this indication in goats, so she plans extra-label use of a cattle-approved antimicrobial that is not on any prohibited or restricted list. Before treating, which step does AMDUCA require?",
    options: ["FARAD withdrawal interval", "Cattle label withdrawal time", "Veterinary Feed Directive", "State veterinarian approval", "Records kept for 6 months"],
    why: "Goats are a minor species; with a valid VCPR, a diagnosis, no approved drug, and a permitted drug, extra-label use is allowed. The final step of the AMDUCA decision tree is establishing a scientifically based withdrawal interval through FARAD and documenting it, because ELDU deviates from labeled withdrawal times.",
    wrong: [
      "Use in a different species is ELDU, so the cattle label withdrawal time does not apply and a science-based interval is needed.",
      "A VFD covers medicated feed for group treatment, not an individual extra-label prescription.",
      "AMDUCA requires a VCPR, a diagnosis, and a withdrawal interval, not state veterinarian approval.",
      "ELDU records must be kept for at least 2 years, not 6 months."
    ],
    disc: "Public health and pharmacology", species: "Small ruminant", type: "Next step",
    flags: "None" },

  { id: "M2-13", lec: "W6: Systemic Fungal Infections", weeks: [6], mods: [2],
    stem: "A 7-year-old neutered male domestic shorthair cat with a nasal bridge swelling and stertor was diagnosed with nasal cryptococcosis by cytology and a serum cryptococcal antigen titer of 1:2048. After 2 months of fluconazole the titer is 1:128, and this week the swelling and stertor have fully resolved. He has no CNS or ocular signs. How long should fluconazole continue?",
    options: ["2 months past resolution", "4-6 months beyond clinical cure", "3-6 months, until signs resolve", "4-6 months, to resolution", "Lifelong maintenance azole"],
    why: "A 16-fold fall over 2 months matches the expected 2-4 fold antigen decrease per month, so the cat is responding. For cryptococcosis the slides advise treating for 2 months past resolution of clinical signs, with monthly rechecks and serum antigen monitoring.",
    wrong: [
      "4-6 months beyond clinical cure is the coccidioidomycosis recommendation, where relapse is common.",
      "At least 3-6 months, until no clinical signs, is the blastomycosis itraconazole guideline.",
      "4-6 months to resolution of clinical signs is the histoplasmosis itraconazole course.",
      "The slides give cryptococcosis a defined end point, 2 months past resolution, rather than lifelong therapy."
    ],
    disc: "Infectious disease", species: "Cat", type: "Management",
    flags: "None" },

  { id: "M2-14", lec: "W6: Mast Cell Tumors", weeks: [6], mods: [2],
    stem: "A 9-year-old neutered male Labrador retriever had a 3-cm subcutaneous mast cell tumor excised from the flank with complete margins. The histopathology report states: well circumscribed growth, mitotic count 2 per 10 hpf, no multinucleated cells, low cytologic grade, and Ki67 index 31. Which reported feature increases this tumor's risk of recurrence or metastasis?",
    options: ["Ki67 index", "Mitotic count", "Growth pattern", "Cytologic grade", "Multinucleated cells"],
    why: "For subcutaneous MCT, the slides list mitotic count above 4 per 10 hpf, multinucleated cells, infiltrative growth, high cytologic grade, and Ki67 index above 23 as predictors of recurrence or metastasis. Comparing each value with its cutoff, only the Ki67 index of 31 crosses its threshold.",
    wrong: [
      "Mitotic count raises risk only above 4 per 10 hpf, and 2 is below that cutoff.",
      "Infiltrative growth raises risk, but this tumor was well circumscribed.",
      "High cytologic grade raises risk, but this tumor was low grade.",
      "Multinucleated cells raise risk only when present, and none were seen."
    ],
    disc: "Oncology", species: "Dog", type: "Interpretation",
    flags: "None" },

  { id: "M2-15", lec: "W6: Public Health 2: Food Safety", weeks: [6], mods: [2],
    stem: "In August, 40 people develop acute gastroenteritis 1-2 days after eating raw oysters at a coastal festival. Leftover oysters from the same harvest are collected for testing. Which laboratory analysis of the oysters best supports the most likely agent?",
    options: ["Virulence gene testing", "Histamine measurement", "Visual larval inspection", "Enterotoxin PCR", "Microaerophilic culture"],
    why: "Raw shellfish such as oysters eaten in warm months point to Vibrio parahaemolyticus or V. vulnificus. Because pathogenic and nonpathogenic Vibrio both occur naturally in marine and estuarine water, the slides state that food analysis should test for virulence genes.",
    wrong: [
      "Histamine marks scombrotoxin in improperly chilled fish such as tuna or mahi-mahi, not shellfish.",
      "Larval inspection fits Anisakis, acquired from raw or undercooked fish rather than oysters.",
      "Enterotoxin PCR is used for Clostridium perfringens in slowly cooled meat and poultry dishes.",
      "Microaerophilic culture is needed for Campylobacter, mainly from poultry and raw milk."
    ],
    disc: "Public health and pharmacology", species: "Multiple", type: "Next step",
    flags: "None" },

  { id: "M2-16", lec: "W6: Public Health 3: Bovine TB and Testing", weeks: [6], mods: [2],
    stem: "At routine slaughter, a 2-year-old steer has firm, caseous, partly mineralized granulomatous lesions in the mediastinal and bronchial lymph nodes. The lymph nodes are submitted to an approved laboratory. Histopathology shows granulomatous lymphadenitis with acid-fast bacilli, and PCR on the tissue detects Mycobacterium bovis genetic material. Which result is still needed to confirm bovine tuberculosis before the source herd is traced?",
    options: ["Mycobacterial culture", "Acid-fast histopathology", "M. bovis PCR", "Interferon gamma test", "Gross lesion inspection"],
    why: "Slaughter surveillance sends suspicious granulomatous lesions to an approved laboratory, where histopathology identifies the pathologic changes and acid-fast bacteria and PCR detects M. bovis genetic material. The Week 6 Public Health 3 slides name culture and isolation of the bacteria as the confirmation (gold standard), and a positive animal is then traced back to its source herd.",
    wrong: [
      "Histopathology shows the granulomatous changes and acid-fast bacteria, but it is not the gold standard, and it has already been done.",
      "PCR detects M. bovis genetic material and supports the diagnosis, but the slides name culture as the confirmation.",
      "The bovine interferon gamma blood test is follow-up testing for live CFT responders, not confirmation of lesions found at slaughter.",
      "Gross lesions trigger the submission and make the animal a suspect, not a confirmed case."
    ],
    disc: "Public health and pharmacology", species: "Cattle", type: "Next step",
    flags: "None" },

  { id: "M2-17", lec: "W7: Introduction to Oncology", weeks: [7], mods: [2],
    stem: "A 7-year-old spayed female boxer with multicentric lymphoma received doxorubicin 7 days ago in week 4 of a CHOP protocol. At a scheduled recheck she is bright and eating, with no vomiting or diarrhea, and her rectal temperature is 38.6°C (101.5°F). CBC: neutrophils 800/µL (reference 3,000-11,500), platelets 210,000/µL (reference 200,000-500,000), hematocrit 41% (reference 37-55%). Which plan is most appropriate?",
    options: ["Oral antibiotics at home", "Hospitalize, IV antibiotics", "Blood and urine cultures", "Next doxorubicin at full dose", "Activity restriction only"],
    why: "A neutrophil count below 1,000/µL without fever is normothermic neutropenia. The slides recommend oral antibiotics at home, stopping them when neutrophils rebound in 5-7 days, hospitalizing only if she becomes lethargic or febrile, and reducing the dose of that drug next time.",
    wrong: [
      "Hospitalization with IV antibiotics is the plan for febrile neutropenia (treated as sepsis), and she is afebrile and bright.",
      "Even in febrile neutropenia the slides say blood and urine cultures are usually not indicated.",
      "The slides call for a dose reduction of the drug that caused the myelosuppression.",
      "Restricting traumatic activity is the plan for chemotherapy-induced thrombocytopenia, and her platelets are normal."
    ],
    disc: "Oncology", species: "Dog", type: "Management",
    flags: "The slide reads \"Neutrophil count <1000 k/uL\" (unit typo); the item uses 800/µL." },

  { id: "M2-18", lec: "W7: Lymphoma in Dogs and Cats", weeks: [7], mods: [2],
    stem: "A 13-year-old spayed female domestic shorthair cat has 4 months of weight loss and intermittent vomiting. Abdominal ultrasound shows diffusely thickened small intestine and mildly enlarged mesenteric lymph nodes. Full-thickness intestinal biopsies taken at laparotomy show infiltration by small, mature lymphocytes, and the pathologist diagnoses low-grade (small cell) alimentary lymphoma. Which treatment fits this diagnosis?",
    options: ["Chlorambucil and prednisolone", "Diet change with or without prednisolone", "Radiation therapy", "Wide surgical resection", "Vinblastine and prednisone"],
    why: "Full-thickness biopsies (the preferred sample) separate small cell lymphoma from IBD, and the slides stress that the distinction changes therapy and prognosis. They contrast IBD (diet change with or without prednisolone) with small cell lymphoma (chlorambucil plus prednisolone), the slow-course form behind about 70% of feline GI lymphomas.",
    wrong: [
      "Diet change with or without prednisolone is the IBD plan, and these biopsies confirmed lymphoma.",
      "Radiation therapy is recommended for solitary lymphoma such as nasal lymphoma, not diffuse intestinal disease.",
      "Wide surgical resection is the treatment listed for feline intestinal mast cell tumor, not diffuse small cell lymphoma.",
      "Vinblastine and prednisone is the post-operative protocol for high-risk canine mast cell tumors."
    ],
    disc: "Oncology", species: "Cat", type: "Management",
    flags: "None" },

  { id: "M2-19", lec: "W7: Sarcomas (OSA, HSA, STSA)", weeks: [7], mods: [2],
    stem: "A 10-year-old neutered male Rottweiler has had 6 weeks of right forelimb lameness that became suddenly non-weight-bearing yesterday. Radiographs show an aggressive lytic and proliferative lesion of the distal radial metaphysis with a fracture through the lesion. Thoracic radiographs are normal, and an aspirate is consistent with osteosarcoma. The owner's priority is pain control. Which local therapy is recommended?",
    options: ["Amputation", "Palliative radiation therapy", "Carboplatin chemotherapy", "Zoledronate infusion", "Limb-sparing surgery"],
    why: "An aggressive metaphyseal lesion in an older large-breed dog, confirmed on aspirate, is osteosarcoma, and the sudden non-weight-bearing lameness reflects a pathologic fracture with no visible metastasis. The slides state that if a pathologic fracture has occurred, amputation is the local therapy, and amputation is the standard of care for local control and quality of life.",
    wrong: [
      "Radiation is a local option, but the slides list pathologic fracture as its risk, and this bone has already fractured.",
      "Chemotherapy does not provide local tumor control and is not recommended while pain is uncontrolled.",
      "Bisphosphonates are listed for use with radiation, not as treatment once the bone has fractured.",
      "Limb sparing is location- and lesion-dependent, and the slides name amputation once a pathologic fracture has occurred."
    ],
    disc: "Oncology", species: "Dog", type: "Next step",
    flags: "None" },

  { id: "M2-20", lec: "W7: Bone Marrow and Leukemia", weeks: [7], mods: [2],
    stem: "A 9-year-old spayed female domestic shorthair cat has persistent, unexplained thrombocytosis on three CBCs over 2 months: platelets 1,900,000/µL (reference 300,000-800,000) with mature-appearing platelets, no blasts in the blood, and normal WBC and hematocrit. There is no evidence of infection or inflammation. A bone marrow aspirate shows increased, well-differentiated megakaryocytes with orderly maturation, and blasts make up 2% of marrow cells. How is this disorder best classified?",
    options: ["Chronic MPD", "Acute MPD", "Chronic LPD", "Acute LPD", "Reactive hyperplasia"],
    why: "The Week 7 bone marrow slides place megakaryocytic leukemia under myeloproliferative disease (MPD), with lymphocytes and plasma cells under lymphoproliferative disease (LPD). Chronic leukemias are well differentiated and include thrombocythemia, while acute leukemias are blasts, with more than 20% marrow blasts suggesting acute leukemia (normal is under 5%). Persistent, unexplained thrombocytosis with mature megakaryocytes and 2% blasts is therefore a chronic MPD.",
    wrong: [
      "Acute leukemias are made of blasts, and marrow blasts here are 2%, well under the 20% that suggests acute leukemia.",
      "Chronic LPD is chronic lymphocytic leukemia, and this proliferation is megakaryocytic, not lymphoid.",
      "Acute LPD would show lymphoid blasts, and this marrow shows mature megakaryocytes.",
      "Megakaryocytic hyperplasia occurs with infection or inflammation, and this cytosis is persistent and unexplained with neither present."
    ],
    disc: "Clinical pathology", species: "Cat", type: "Interpretation",
    flags: "Feline platelet reference interval supplied." },

  { id: "M2-21", lec: "W7: Large Animal Tumors", weeks: [7], mods: [2],
    stem: "A 10-year-old bay Arabian gelding has a single, firm, well-circumscribed 2-cm dermal nodule on the side of the head that has been present for 6 months without change. He is otherwise healthy. A fine-needle aspirate is highly cellular and contains mostly individual round cells, many with abundant purple cytoplasmic granules. Which diagnosis is most likely?",
    options: ["Mast cell tumor", "Lymphoma", "Melanocytic tumor", "Equine sarcoid", "Squamous cell carcinoma"],
    why: "Individual round cells place the lesion in the round cell family, which in horses includes lymphoma and mast cell tumor (Week 7 Large Animal Tumors). Purple cytoplasmic granules are the key clue for mast cell tumor, and the slides note that equine cutaneous mast cell lesions are often localized, fitting a single stable nodule.",
    wrong: [
      "Lymphoma also exfoliates as individual round cells, but it is an expanded atypical lymphoid population without cytoplasmic granules.",
      "Melanocytic tumors are typical of older grey horses under the tail or around the anus, with melanin in the tumor cells, and the slides advise identifying which cell carries any pigment.",
      "Sarcoids are mesenchymal and often poorly cellular, yielding spindle cells rather than a cellular round cell aspirate.",
      "Squamous cell carcinoma forms cohesive clusters of epithelial cells, usually at the eye or external genitalia."
    ],
    disc: "Oncology", species: "Horse", type: "Diagnosis",
    flags: "None" },

  { id: "M2-22", lec: "Integration: W4 + W9", weeks: [4,9], mods: [2,3],
    stem: "A 2-year-old spayed female Doberman pinscher bled excessively from her incision after spay as a puppy and is now scheduled for elective stifle surgery in 4 weeks. Platelet count is 260,000/µL (reference 200,000-450,000), PT and aPTT are within reference intervals, buccal mucosal bleeding time is prolonged, and quantification shows a low concentration of structurally normal von Willebrand factor. The surgeon wants a transfusion plan ready. Which transfusion approach is listed for her disease?",
    options: ["Planned autologous donation", "Intraoperative blood salvage", "Platelet concentrate", "DEA 1.1-negative pRBC", "Xenotransfusion"],
    why: "A normal platelet count and coagulation times with a prolonged BMBT indicate a primary hemostatic defect, and a low concentration of normal vWF in a Doberman is type 1 von Willebrand disease (Week 9 Coagulation Disorders). The Week 4 Transfusion Medicine slides list planned autologous transfusion, donated a few weeks before a known procedure, specifically for type 1 vWD.",
    wrong: [
      "Emergency autotransfusion of salvaged blood is for unplanned intraoperative hemorrhage, not a procedure planned 4 weeks ahead.",
      "Platelet products are for thrombocytopenia such as IMTP, and her platelet count is normal.",
      "pRBCs restore oxygen-carrying capacity but supply no vWF, and she is not anemic.",
      "Xenotransfusion is an emergency option for cats receiving dog blood, not a plan for a dog."
    ],
    disc: "Clinical pathology", species: "Dog", type: "Management",
    flags: "Desmopressin (Week 9) is deliberately not offered because the lead-in asks for a transfusion approach." },

  { id: "M2-23", lec: "Integration: W6 + W11 (+ W5)", weeks: [6,11,5], mods: [2,3],
    stem: "Several 6-week-old dairy heifer calves have fever, cough, head tilt from otitis, and swollen carpal joints. Transtracheal wash culture from two untreated calves grows Mycoplasma bovis. The farm's usual first-line drug for calf pneumonia is procaine penicillin for 5 days. Which antimicrobial plan best fits this outbreak?",
    options: ["Tulathromycin for 3 weeks", "Procaine penicillin, 3 weeks", "Tulathromycin for 3 days", "Extra-label metronidazole", "Extra-label chloramphenicol"],
    why: "Pneumonia with otitis and arthritis plus a positive TTW culture fit multisystemic M. bovis. Week 11 Production Animal Lower Airway calls for longer-term coverage with drugs labeled for M. bovis, including tulathromycin, and Week 5 Bacterial Diseases in Livestock gives that coverage as about 3 weeks. Week 6 rules out the extra-label alternatives, because metronidazole and chloramphenicol are prohibited in food animals.",
    wrong: [
      "Penicillin is the farm's routine drug but is not among the drugs listed as labeled for M. bovis in Weeks 5 and 11, so lengthening the course does not fix the choice.",
      "The drug fits, but Week 11 calls for longer-term coverage and Week 5 sets it at about 3 weeks, not 3 days.",
      "Nitroimidazoles such as metronidazole are prohibited for extra-label use in any food animal (Week 6).",
      "Chloramphenicol is on the Week 6 list of drugs never permitted for extra-label use in food animals."
    ],
    disc: "Public health and pharmacology", species: "Cattle", type: "Management",
    flags: "The slides give about 3 weeks of coverage without a dosing schedule; options state duration only." },

  { id: "M2-24", lec: "Integration: W6 + W13", weeks: [6,13], mods: [2,4],
    stem: "A 12-year-old neutered male domestic shorthair cat has seven dermal nodules on the trunk, limbs, and head that appeared over 2 months. Aspirates of three nodules confirm mast cell tumor. Abdominal palpation reveals marked splenomegaly, and a blood smear shows circulating mast cells. Which interpretation best fits these findings?",
    options: ["Metastatic splenic MCT", "Benign cutaneous MCTs", "Metastatic intestinal MCT", "Nodular cutaneous lymphoma", "Disseminated histiocytic sarcoma"],
    why: "Week 13 Nodular Diseases notes that feline cutaneous MCTs are usually benign lesions of the head, pinnae, and neck, but multiple tumors at multiple body sites are probably metastatic disease from the spleen, with a poor prognosis. Week 6 Mast Cell Tumors adds that splenic MCT commonly involves other organs and can appear as mast cell leukemia on a blood smear, matching this cat's splenomegaly and circulating mast cells.",
    wrong: [
      "Benign cutaneous MCTs in cats are typically on the head, pinnae, and neck and cured by surgery, not spread over many sites with splenomegaly.",
      "Intestinal MCT metastasizes to lymph nodes, liver, and spleen, but nothing here localizes disease to the gut.",
      "Nodular cutaneous lymphoma also causes many nodules, but these aspirates confirmed mast cells.",
      "Disseminated histiocytic sarcoma is described in Bernese mountain dogs, Rottweilers, and retrievers, and this cytology is mast cell tumor."
    ],
    disc: "Oncology", species: "Cat", type: "Interpretation",
    flags: "None" },

  { id: "M2-25", lec: "Integration: W4 + W12", weeks: [4,12], mods: [2,4],
    stem: "A beef herd was moved onto a turnip and kale field 3 weeks ago. Several cows are now weak and tachycardic, with pale, slightly icteric mucous membranes. One cow's PCV is 13% (reference 24-46%) with a regenerative response, and her blood smear shows many Heinz bodies. There is no external or body cavity bleeding. Which immediate management step is most important?",
    options: ["Feed withdrawal", "Methylene blue 1-2% IV", "Ascorbic acid 30 mg/kg IV", "Vitamin K1 1-5 mg/kg SC", "Thiamine 5 mg/kg IM"],
    why: "With no bleeding and a regenerative anemia, Week 4 Approach to Anemia places this in increased destruction, where oxidative toxins are identified by history, and Heinz bodies confirm oxidative injury. Week 12 Toxins describes Brassica anemia after 2-3 weeks of eating turnip tops or kale, treated by immediate withdrawal of the feed, with activated charcoal, laxatives, and supportive care.",
    wrong: [
      "Methylene blue treats nitrate-induced methemoglobinemia from forages such as sorghum, which strikes within hours of eating, not after 3 weeks.",
      "Ascorbic acid is listed for methemoglobinemia in red maple toxicity, mainly in horses.",
      "Vitamin K1 treats sweet clover (dicoumarol) poisoning, a bleeding disorder rather than Heinz body hemolysis.",
      "Thiamine is for bracken fern thiaminase effects, and bracken causes marrow suppression, not regenerative Heinz body anemia."
    ],
    disc: "Clinical pathology", species: "Cattle", type: "Management",
    flags: "Supplied: bovine PCV reference interval." },

  { id: "M2-26", lec: "Integration: W5 + W15", weeks: [5,15], mods: [2,4],
    stem: "A 9-year-old Warmblood mare in Connecticut, where Ixodes ticks are common, has 10 days of squinting and tearing in both eyes. Both eyes show miosis and aqueous flare, and intraocular pressure is low. She is also reluctant to lift her head above horizontal. A Lyme multiplex assay shows a high OspC antibody level. Trauma, corneal disease, and lens-induced causes are excluded, and the rest of the infectious workup is negative. Which antimicrobial is most appropriate?",
    options: ["Minocycline", "Enrofloxacin", "Metronidazole", "Ceftriaxone", "No antimicrobials"],
    why: "Miosis, aqueous flare, and low IOP are anterior uveitis signs, and Week 15 Uveitis lists Borrelia burgdorferi among the infectious causes in horses. Week 5 Vector-Borne Diseases in Horses describes Lyme uveitis as rapidly progressive and bilateral, recommends treating seropositive horses with compatible signs once other causes are excluded, and notes that a high OspC marks early infection that responds to antibiotics like doxycycline or minocycline; tetracyclines are on the recommended list.",
    wrong: [
      "Enrofloxacin is on the Week 5 list of drugs not recommended for equine Lyme disease.",
      "Metronidazole is listed as not recommended for equine Lyme disease.",
      "Ceftriaxone is not recommended; the cephalosporin on the recommended list is ceftiofur.",
      "Withholding treatment is the Week 5 approach for healthy seropositive horses, but this mare has compatible signs with other causes excluded."
    ],
    disc: "Ophthalmology", species: "Horse", type: "Management",
    flags: "None" }

];
