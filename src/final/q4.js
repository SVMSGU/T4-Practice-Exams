// Final Mock Exam, Module 4 drafter (Weeks 12-15 plus 5 cross-module items led by Module 4). Correct option FIRST.
module.exports = [
  // ---------------- WEEK 12 ----------------
  { id: "M4-01", lec: "W12: CV and Respiratory Toxins", weeks: [12], mods: [4],
    stem: "A farrow-to-finish farm switched its grower ration to include a large amount of cottonseed meal 6 weeks ago. Several growers now show abrupt muscle weakness, frothy salivation, generalized edema, and severe respiratory distress, and some die within a week of onset. Necropsy shows free fluid in the chest and abdomen, pulmonary edema, a mottled nutmeg liver, and a dilated, flabby heart. Which change to the feed program best prevents new cases?",
    options: ["Cottonseed meal below 9%", "Remove ionophores from feed", "Thiamine supplement in feed", "Oral probiotics before forage", "Vitamin K1 in the ration"],
    why: "Chronic ingestion of cottonseed meal (gossypol) causes cardiac failure with abrupt muscular weakness, frothy salivation, generalized edema, and severe respiratory distress in swine, and the necropsy (free fluid in chest and abdomen, pulmonary edema, nutmeg liver, dilated flabby heart) matches the W12 toxins lecture. The slide's prevention is to keep free gossypol under 100 ppm and to limit cottonseed meal to 9% of the total swine ration.",
    wrong: [
      "Ionophores damage striated muscle, but this farm's change was cottonseed meal, and effusions with a nutmeg liver and a dilated, flabby heart are the gossypol picture on the slide.",
      "Thiamine replacement treats bracken fern thiaminase toxicity (bracken staggers), which causes incoordination rather than heart failure with effusions.",
      "Adapting animals with oral probiotics is the slide's prevention for nitrate poisoning in ruminants fed drought-stressed forage.",
      "Vitamin K1 treats dicoumarol from moldy sweet clover, which causes hemorrhage, not heart failure with edema."
    ],
    disc: "Public health and pharmacology", species: "Pig", type: "Prevention", flags: "None" },

  { id: "M4-02", lec: "W12: Pruritic Diseases Part I", weeks: [12], mods: [4],
    stem: "A 10-year-old neutered male Boxer has received chlorambucil and high-dose prednisone for 4 months for an immune-mediated disease. Over 3 weeks he has developed very thick crusts on the pinnal margins, elbows, hocks, and trunk. The owner rates his itch at 2/10. Broad superficial scrapings that include crust show numerous Sarcoptes mites, eggs, and scybala on every slide, and impression cytology shows no acantholytic keratinocytes. Which diagnosis best fits?",
    options: ["Norwegian scabies", "Classic sarcoptic mange", "Generalized demodicosis", "Pemphigus foliaceus", "Cheyletiellosis"],
    why: "Norwegian scabies is a severe Sarcoptes infestation in a severely immunocompromised host, so the mites grow unchecked and the dog develops very thick crusting that is not pruritic (W12 Pruritic Diseases Part I). Long-term immunosuppressive drugs, minimal itch, and mites found easily on every scraping fit this form.",
    wrong: [
      "Classic sarcoptic mange is typically intensely pruritic (9-10/10), and mites are found on only 25-50% of scrapings, unlike this dog.",
      "Generalized demodicosis can follow immunosuppressive therapy, but these scrapings show Sarcoptes mites, eggs, and scybala rather than Demodex.",
      "Pemphigus foliaceus causes crusting with mild pruritus, but it requires acantholytic keratinocytes, which are absent, and it does not explain the mites.",
      "Cheyletiellosis causes heavy scale on the dorsal and lateral trunk with large surface mites (walking dandruff), not burrowing Sarcoptes with scybala."
    ],
    disc: "Dermatology", species: "Dog", type: "Diagnosis", flags: "Supplied: drug history and itch score." },

  { id: "M4-03", lec: "W12: Focal-to-Multifocal Alopecia", weeks: [12], mods: [4],
    stem: "A 10-month-old intact female Staffordshire terrier has multifocal to patchy alopecia with erythema, comedones, and scale on the face, forelimbs, and trunk, and several lesions are larger than 2.5 cm. Deep skin scrapings from several sites show many live Demodex canis mites. Cytology of a few papules shows cocci with neutrophils. An oral isoxazoline is started, with topical chlorhexidine for the papules. Which additional recommendation is most appropriate?",
    options: ["Ovariohysterectomy", "Search for underlying disease", "Triple-combination parasiticide", "Benign neglect instead", "Stop at first negative scrape"],
    why: "Lesions over 2.5 cm in several body regions of a dog under 12-18 months old make this juvenile-onset generalized demodicosis, treated with an isoxazoline plus topical therapy for secondary infection (W12 Focal-to-Multifocal Alopecia). The generalized demodicosis treatment slide adds: if juvenile-onset, spay or neuter.",
    wrong: [
      "Concurrent systemic illness and long-term immunomodulatory therapy are history points the slides check, but for juvenile-onset generalized disease the slide's added step is to spay or neuter.",
      "The slide warns not to use triple or quad combination products when an isoxazoline is used to treat mites.",
      "Benign neglect suits localized juvenile lesions (90% resolve), not generalized disease with lesions over 2.5 cm.",
      "The slides continue treatment for 1 month beyond two consecutive negative monthly scrapings, not until the first negative one."
    ],
    disc: "Dermatology", species: "Dog", type: "Management", flags: "None" },

  { id: "M4-04", lec: "W12: Erosive and Crusting Dermatoses", weeks: [12], mods: [4],
    stem: "An 11-year-old neutered male West Highland white terrier has severe crusting, fissuring, and ulceration of all footpads, so walking is painful, plus crusts around the eyes and mouth. He has received phenobarbital for 4 years. CBC: normocytic, normochromic, nonregenerative anemia. Chemistry: ALP 1,240 U/L (RI 20-150), AST 98 U/L (RI 10-50), glucose 265 mg/dL (RI 70-140), albumin 2.0 g/dL (RI 2.5-4.0). Abdominal ultrasound shows a honeycomb liver, and plasma amino acids are low. Which prognosis is most appropriate to discuss?",
    options: ["Usually under 6 months", "6-12 months with lomustine", "Good with zinc supplements", "About 50% complete remission", "Curable with wide excision"],
    why: "An older male small-breed dog on phenobarbital with severe footpad fissuring, hyperglycemia, raised liver enzymes, a honeycomb liver, and hypoaminoacidemia has superficial necrolytic dermatitis (hepatocutaneous syndrome). The W12 erosive dermatoses lecture calls SND a marker of serious internal disease with a poor prognosis, typically under 6 months of survival (one study reported 12 months or more with IV amino acid infusions and a high-protein diet).",
    wrong: [
      "Survival of 6-12 months with lomustine is the figure for epitheliotropic T-cell lymphoma.",
      "A good prognosis with zinc applies to zinc-responsive dermatosis of young Nordic breeds, which is not linked to liver disease.",
      "About 50% complete remission is the canine pemphigus foliaceus figure, and PF requires acantholytic keratinocytes.",
      "A good prognosis with surgery applies to early squamous cell carcinoma, not to a metabolic disease."
    ],
    disc: "Dermatology", species: "Dog", type: "Interpretation", flags: "Supplied: lab values." },

  { id: "M4-05", lec: "W12: Equine Respiratory Conditions", weeks: [12], mods: [4],
    stem: "A 2-year-old Quarter Horse filly in quarantine after purchase has a rectal temperature of 105.1°F (40.6°C; RI 99-101°F), is depressed, and will not eat. She has a large, painful left retropharyngeal lymph node and bilateral purulent nasal discharge, and the rebreathing exam is normal. PCR on a nasal wash is positive for Streptococcus equi subsp. equi. Which treatment is most appropriate now?",
    options: ["Penicillin", "Hot packs and NSAIDs only", "Intranasal live vaccine", "Bronchoalveolar lavage", "Release after one negative PCR"],
    why: "PCR confirms strangles, and this filly is systemically sick (high fever, depression, anorexia), which the W12 Equine Medical Respiratory Conditions lecture separates from horses that are not sick. Sick horses need antibiotics, and penicillin is the drug of choice, while she stays isolated.",
    wrong: [
      "Hot packs, soft feed, and NSAIDs without antibiotics are the plan for strangles cases that are not sick.",
      "Strangles vaccine must never be given to an infected or exposed animal.",
      "BAL samples the lower airway for diffuse nonseptic disease; the rebreathing exam is normal and this disease is in the upper airway.",
      "Release requires 3 negative PCRs or cultures, and shedding continues for 2-3 weeks."
    ],
    disc: "Infectious disease", species: "Horse", type: "Management", flags: "Supplied: vital signs. The slide conflict (No antibiotics vs Antibiotic GP infusions) concerns horses that are not sick and is not tested." },

  // ---------------- WEEK 13 ----------------
  { id: "M4-06", lec: "W13: Otitis Externa and Media/Interna", weeks: [13], mods: [4],
    stem: "A 2-year-old cat has had a right head tilt, nystagmus, and miosis with ptosis of the right eye for 3 weeks. Otoscopy under anesthesia shows a smooth, pink mass filling the horizontal canal and extending through the tympanic membrane, and cytology shows bacteria with neutrophils. The owner declines ventral bulla osteotomy, so the mass is removed by traction-avulsion followed by a middle ear flush. Which follow-up plan best reduces the risk of regrowth?",
    options: ["Glucocorticoids for 4-8 weeks", "Repeat traction-avulsion monthly", "Topical aminoglycoside ear drops", "Total ear canal ablation", "Maintenance ear cleaning only"],
    why: "A young cat with a smooth pink middle-ear mass, bacterial otitis, vestibular signs, and Horner syndrome has an aural inflammatory polyp. Traction-avulsion alone has about 50% recurrence, and the W13 otitis lecture says following it with 4-8 weeks of oral and/or topical glucocorticoid reduces the recurrence rate.",
    wrong: [
      "Scheduled repeat avulsions are not the slide's plan; recurrence is reduced with glucocorticoids, and VBO is the lower-recurrence surgery.",
      "Aminoglycosides carry the highest risk of ototoxicity, which matters more when the tympanic membrane is breached.",
      "TECA is a salvage procedure for end-stage otitis or neoplasia, not routine polyp follow-up.",
      "Cleaning removes canal debris but does not address regrowth from the middle ear, which is what the glucocorticoid course targets."
    ],
    disc: "Surgery", species: "Cat", type: "Management", flags: "None" },

  { id: "M4-07", lec: "W13: Alopecia", weeks: [13], mods: [4],
    stem: "A 9-year-old neutered male Dachshund has PU/PD, polyphagia, a pot belly, and panting. Hair loss spares the head and limbs, the skin is thin with comedones, and he has had recurrent pyoderma. ALP is 860 U/L (RI 20-150) and ALT is 210 U/L (RI 10-100). An LDDST confirms hyperadrenocorticism, and abdominal ultrasound shows a 3-cm mass in the left adrenal gland. Which treatment best addresses the cause of his skin disease?",
    options: ["Adrenalectomy", "Pituitary radiation", "Levothyroxine supplementation", "Melatonin implants", "Deslorelin acetate implant"],
    why: "Truncal alopecia sparing the head and extremities, thin skin, comedones, recurrent pyoderma, and raised ALP and ALT fit hyperadrenocorticism, confirmed by LDDST (W13 Alopecia). The adrenal mass points to the 15% of cases caused by a functional adrenal cortical neoplasm, and the slide lists surgery for adrenal tumors; hair regrows once the endocrine disease is controlled.",
    wrong: [
      "Radiation is the slide's option for pituitary tumors, which cause 85% of cases but not this adrenal mass.",
      "Levothyroxine treats hypothyroidism, which causes friction-site alopecia and a tragic expression rather than PU/PD with an adrenal mass.",
      "Melatonin is a trial treatment for alopecia X and canine recurrent alopecia, which have no systemic signs.",
      "Deslorelin implants are an alopecia X option for young plush-coated dogs without systemic illness."
    ],
    disc: "Dermatology", species: "Dog", type: "Management", flags: "Supplied: lab values." },

  { id: "M4-08", lec: "W13: Nodular Diseases", weeks: [13], mods: [4],
    stem: "A 12-year-old neutered male domestic shorthair cat has a firm, well-circumscribed, alopecic dermal nodule on a digit. FNA cytology shows a uniform population of plasma cells. The owner says her dog had the same type of tumor removed and was cured, and she asks for the same plan. Which recommendation is most appropriate?",
    options: ["Oncology referral", "Excision alone, then recheck", "Watchful waiting for regression", "Vincristine chemotherapy", "Imiquimod 5% cream"],
    why: "In dogs, cutaneous plasmacytomas on the digits, ears, and mouth are benign, and complete excision gives an excellent prognosis. The W13 Nodular Diseases lecture notes that in cats, plasma cell tumors are typically extensions of disease in the bone marrow or visceral organs, so referral to an oncologist is recommended.",
    wrong: [
      "Excision alone cures the canine plasmacytoma, but a feline plasma cell tumor usually reflects marrow or visceral disease.",
      "Watchful waiting suits histiocytomas in young dogs, which regress over 8-12 weeks.",
      "Vincristine is the treatment for transmissible venereal tumor.",
      "Imiquimod is used for viral papillomas and Bowen's disease, not plasma cell tumors."
    ],
    disc: "Oncology", species: "Cat", type: "Next step", flags: "None" },

  { id: "M4-09", lec: "W13: Feline Dermatoses", weeks: [13], mods: [4],
    stem: "A 6-year-old neutered male domestic shorthair cat has had chin lesions for 5 months. The chin and lip commissures have comedones, papules, crusts, and erythema, and the chin is now swollen, painful, and scarred, with draining tracts. Medicated chlorhexidine wipes, then a topical antibiotic ointment for 6 weeks, did not help. Skin scrapings, trichoscopy, Wood's lamp, and fungal culture are negative, and there is no sneezing or ocular discharge. Cytology shows neutrophils with cocci, and biopsy shows follicular plugging, furunculosis, and scarring. Which treatment is most appropriate now?",
    options: ["Oral antibiotics and steroids", "Chlorhexidine wipes, more often", "Benzoyl peroxide 5% gel", "Oral cyclosporine", "Famciclovir"],
    why: "Comedones, papules, and crusts on the chin and lip commissures with follicular plugging on biopsy are feline chin acne, an idiopathic disorder of follicular keratinization with no evidence of FHV-1 or FCV (W13 Feline Dermatoses). The slide tiers treatment: mild cases get medicated wipes, moderate cases get an antibiotic ointment or 5% benzoyl peroxide gel, and severe cases get systemic antibiotics and glucocorticoids, which fits this cat with furunculosis and scarring after topical therapy failed.",
    wrong: [
      "Chlorhexidine wipes are the mild-case treatment, and wipes have already failed in a cat with furunculosis and scarring.",
      "Benzoyl peroxide 5% gel is a moderate-case topical, and moderate topical therapy has already failed here.",
      "Oral glucocorticoids and/or cyclosporine are listed for severe idiopathic facial dermatitis in Persians and Himalayans, which causes black waxy facial exudate rather than chin comedones.",
      "Famciclovir treats feline herpesviral dermatitis, and the slides state chin acne has no evidence of FHV-1; this cat has no respiratory or ocular signs."
    ],
    disc: "Dermatology", species: "Cat", type: "Management", flags: "The slide lists mild, moderate, and severe tiers without defining them; severity here rests on furunculosis, scarring, and failed topical therapy." },

  { id: "M4-10", lec: "W13: Butts, Paws, and Others", weeks: [13], mods: [4],
    stem: "A 6-year-old neutered male Cocker spaniel has scooting and leaking anal sacs. Rectal exam finds thickened sacs with purulent discharge and no masses. Over 9 months he has had three sedated flush-and-infusion treatments at 2- to 4-week intervals, and his allergy and weight are being managed, yet the signs keep returning. The owner now asks about removing the sacs. Which complication should be discussed before this procedure?",
    options: ["Fecal incontinence", "Facial nerve paralysis", "Permanent hearing loss", "Hemorrhagic cystitis", "Horner syndrome"],
    why: "This is refractory anal sacculitis: the dog has had the expected 2-3 rounds of local flushing and infusion, and his underlying causes are being addressed. The W13 Butts, Paws, and Others lecture calls anal sacculectomy a salvage procedure for refractory cases or masses and lists its risks as fecal incontinence and rectal stricture.",
    wrong: [
      "Facial nerve damage is a complication of TECA and bulla osteotomy, not anal sac surgery.",
      "Hearing impairment follows total ear canal ablation.",
      "Hemorrhagic cystitis is an adverse effect of cyclophosphamide.",
      "Horner syndrome is a risk of ear and bulla surgery."
    ],
    disc: "Surgery", species: "Dog", type: "Management", flags: "None" },

  // ---------------- WEEK 14 ----------------
  { id: "M4-11", lec: "W14: Corneal Injury and Disease", weeks: [14], mods: [4],
    stem: "An 8-year-old spayed female Chihuahua has slowly progressive cloudiness in both eyes. The edema began temporally and now extends axially in both corneas, with small bullae. The eyes are not painful, there are no corneal vessels, fluorescein stain is negative, and IOP is 16 mmHg OU (RI 15-25). Which medical treatment is most appropriate?",
    options: ["Topical 5% NaCl", "Grid keratotomy", "Topical cyclosporine", "Topical antibiotic drops", "Topical EDTA drops"],
    why: "Non-painful bilateral edema that starts temporally and spreads axially in a predisposed breed, with no vessels, no ulcer, and normal IOP, is corneal endothelial dystrophy (W14 Corneal Injury and Disease). Endothelial decompensation is managed with topical hyperosmotics (5-10% NaCl), with Gunderson flaps, thermokeratoplasty, or keratoplasty as surgical options.",
    wrong: [
      "Grid keratotomy treats indolent superficial ulcers, and there is no ulcer here.",
      "Cyclosporine is used for immune-mediated keratitis such as pannus and for KCS, not endothelial failure.",
      "Antibiotics are toxic to epithelial cells and should not be used when there is no ulcer.",
      "EDTA drops are used for corneal degeneration and as an anti-melting agent, not endothelial decompensation."
    ],
    disc: "Ophthalmology", species: "Dog", type: "Management", flags: "None" },

  { id: "M4-12", lec: "W14: Eye Exam and Ocular Pharmacology", weeks: [14], mods: [4],
    stem: "A 9-year-old Thoroughbred gelding has a fresh laceration through the medial part of the upper eyelid that will be sutured standing. He is sedated, and an auriculopalpebral block has stopped him squeezing the lids, but he still flinches when the wound edges are touched with forceps. Which additional block best provides analgesia for the repair?",
    options: ["Supraorbital nerve block", "Second auriculopalpebral block", "Topical proparacaine drops", "Infraorbital nerve block", "Mandibular nerve block"],
    why: "The auriculopalpebral block is a motor block of the facial nerve (CN VII) that gives akinesia, so the lid stops moving but keeps its sensation (W14 eye exam lesson). The supraorbital (frontal) block is a sensory block of CN V that covers the medial two-thirds of the upper lid, where this laceration is.",
    wrong: [
      "Repeating a motor block deepens akinesia but adds no sensory analgesia.",
      "Topical anesthetic is used on the slides for corneal sampling and applanation tonometry, not as the block for a lid laceration repair.",
      "The infraorbital block desensitizes the ipsilateral lip, nostril, and face (Week 2 equine anesthesia), not the upper eyelid.",
      "The mandibular block desensitizes the mandible and its teeth (Week 2 equine anesthesia)."
    ],
    disc: "Anesthesia", species: "Horse", type: "Next step", flags: "None" },

  { id: "M4-13", lec: "W14: Diseases of the Eyelids", weeks: [14], mods: [4],
    stem: "A 9-year-old neutered male Beagle started topical dorzolamide solution in the right eye 6 weeks ago for primary glaucoma. The right upper and lower lids are now red, swollen, and losing pigment along the margins, while the lids of the left eye are normal. Skin scrapings are negative and cytology shows no bacteria. Which diagnosis is most likely?",
    options: ["Topical drug reaction", "Demodectic blepharitis", "Discoid lupus erythematosus", "Meibomianitis", "Puppy strangles"],
    why: "Blepharitis with depigmentation limited to the eye receiving a new topical drug, after infection is ruled out with scrapings and cytology, fits drug reaction blepharitis (W14 Diseases of the Eyelids). The slide lists topical ophthalmic medications (preservatives, neomycin, dorzolamide, cyclosporine, and nepafenac) as causes, and notes that this reaction frequently occurs with depigmentation.",
    wrong: [
      "Demodex is an infectious cause of blepharitis, but skin scrapings are negative.",
      "Discoid lupus affects the nasal planum and periocular skin with loss of nasal cobblestone architecture, and it would not track the one medicated eye.",
      "Meibomianitis causes swelling of the glands or ductal openings and does not explain depigmentation tied to a new drug.",
      "Puppy strangles is an immune reaction to staphylococcal flora in puppies, not a 9-year-old dog."
    ],
    disc: "Ophthalmology", species: "Dog", type: "Diagnosis", flags: "None" },

  { id: "M4-14", lec: "W14: Conjunctiva and Lacrimal System", weeks: [14], mods: [4],
    stem: "A 14-month-old Labrador retriever has had mild bilateral conjunctival hyperemia and mucoid discharge for 2 months. Many raised lymphoid follicles cover the bulbar surface of both third eyelids. STT is 21 mm/min OU (RI 15-25), fluorescein stain is negative, and there are no lash or lid abnormalities. Which treatment is most appropriate?",
    options: ["Topical steroid, slow taper", "Topical antibiotic ointment", "Cyclosporine for 3-4 months", "Systemic tetracycline", "Excise the third eyelid gland"],
    why: "Primary conjunctivitis is diagnosed by excluding secondary causes, and a normal STT, negative fluorescein, and normal lids and lashes do that here. Lymphoid follicles in a young dog indicate follicular conjunctivitis, which the W14 conjunctiva lecture treats with topical steroids and lubricants, tapering over a longer period (3-8 weeks).",
    wrong: [
      "Topical antibiotics are used only for an infectious etiology, which nothing here suggests.",
      "Cyclosporine for 3-4 months is the trial for immune-mediated KCS, and tear production is normal.",
      "Systemic tetracycline is for Chlamydia felis in cats, which causes marked chemosis.",
      "Removing the third eyelid gland is contraindicated (68% develop KCS) and does not treat follicles."
    ],
    disc: "Ophthalmology", species: "Dog", type: "Management", flags: "None" },

  { id: "M4-15", lec: "W14: Disorders of the Lens", weeks: [14], mods: [4],
    stem: "A 7-year-old spayed female Miniature Schnauzer with diabetes mellitus, now well regulated, developed cloudiness in both lenses over 3 weeks. Retroillumination shows water clefts and opacities that began at the equator and now cover about 70% of each lens, and a fundic reflex is still seen peripherally. There is mild aqueous flare, she still navigates, and ERG and ocular ultrasound are normal. The owner wants to wait until she is completely blind before considering surgery. Which advice is best?",
    options: ["Early surgical referral", "Wait until mature", "Topical lens-dissolving drops", "Monitor without medication", "Intracapsular lens extraction"],
    why: "Rapid equatorial cataract with water clefts in a diabetic is a diabetic cataract at the immature stage (15-99%), with lens-induced uveitis (flare) that must be treated (W14 Disorders of the Lens). Regulated diabetics with immature to mature cataracts are good candidates, success is better when cataracts are removed early, and the slide warns not to wait until they are ripe; fast swelling can also rupture the lens.",
    wrong: [
      "Waiting for maturity lowers success and risks lens rupture with massive lens-induced uveitis.",
      "There are currently no effective medical therapies that remove cataracts.",
      "Lens-induced uveitis must be treated and IOP monitored even if surgery is declined.",
      "Phacoemulsification is the preferred removal technique; intracapsular extraction is used for luxated lenses."
    ],
    disc: "Ophthalmology", species: "Dog", type: "Next step", flags: "None" },

  { id: "M4-16", lec: "W14: Farm Animal Dermatology", weeks: [14], mods: [4],
    stem: "On a 900-head dairy heifer-raising operation, many 6- to 10-month-old heifers have sessile and pedunculated warts on the head, neck, and shoulders that have persisted for months, and new groups keep becoming affected. Biopsy confirms papillomas rather than SCC, and PCR identifies a bovine papillomavirus strain that is not in the commercial vaccine. Shared halters and ear taggers are already being disinfected. Which additional control measure is most appropriate?",
    options: ["Autogenous wart vaccine", "Commercial wart vaccine", "Whitfield's ointment", "Long-acting oxytetracycline", "Surgical removal of all warts"],
    why: "Juvenile cattle with head, neck, and shoulder warts have bovine papillomavirus infection, and the W14 farm animal dermatology lecture notes that control in naive animals is tough. When the commercial vaccine may not contain the farm's strain, autogenous vaccines made from tissue collected on the farm are the option, and they suit a large herd rather than a small one, alongside equipment hygiene.",
    wrong: [
      "The slide's question for a commercial vaccine is whether the strain is represented, and here it is not.",
      "Whitfield's ointment is a keratolytic antifungal for ringworm.",
      "Long-acting oxytetracycline is an antibiotic option for Dermatophilus, and warts are viral.",
      "Irritating or removing warts is an individual option for lesions that mostly regress on their own; it does not control spread in a large herd."
    ],
    disc: "Infectious disease", species: "Cattle", type: "Prevention", flags: "None" },

  // ---------------- WEEK 15 ----------------
  { id: "M4-17", lec: "W15: Diseases of the Uvea", weeks: [15], mods: [4],
    stem: "A 7-year-old Warmblood mare has developed headshaking over 2 months. The right eye has a smooth, round, dark structure attached to the dorsal pupillary margin that now hangs into the axial visual field. There is no aqueous flare, miosis, or corneal edema, and IOP is normal. Ocular ultrasound shows a hyperechoic wall with an anechoic center. Which treatment is most appropriate?",
    options: ["Cyst aspiration or laser", "Enucleation", "Topical atropine", "Cyclosporine implant", "Systemic flunixin meglumine"],
    why: "A hyperechoic wall with an anechoic center identifies a fluid-filled iris cyst rather than a mass; in horses these arise at the corpora nigra (W15 Diseases of the Uvea). Iris cysts are usually incidental, but in horses they can cause headshaking and cause problems when they enter the axial field of view, so removal by aspiration or laser is indicated.",
    wrong: [
      "Enucleation is not indicated for a benign cyst, and the slide warns not to confuse a cyst with a mass.",
      "Atropine is part of uveitis therapy, and this eye has no flare, miosis, or edema.",
      "Cyclosporine implants are used for immune-mediated disease such as ERU and IMMK.",
      "Systemic NSAIDs treat uveitis, whereas a cyst blocking the visual axis needs removal."
    ],
    disc: "Ophthalmology", species: "Horse", type: "Management", flags: "None" },

  { id: "M4-18", lec: "W15: Glaucoma", weeks: [15], mods: [4],
    stem: "A 10-year-old spayed female Shih Tzu had acute primary angle-closure glaucoma in the left eye 5 months ago. That eye now has no menace response or dazzle reflex, buphthalmia, and optic disc cupping, and IOP is 44 mmHg (RI 15-25) despite a topical CAI and beta-blocker. The right eye is normal on a prophylactic beta-blocker. She no longer squints or rubs the left eye, but she sleeps most of the day, rarely greets the family, and has stopped playing. The owner believes she has adapted and asks to keep using the drops. Which response is most appropriate?",
    options: ["Salvage procedure for comfort", "Continue drops; she has adapted", "Add an oral opioid", "Gonioshunt to restore vision", "Add topical pilocarpine"],
    why: "No menace or dazzle, buphthalmia, and disc cupping mean the eye has permanently lost vision, so the W15 Glaucoma slides say the goal of therapy changes to comfort, with enucleation, pharmacologic ablation, or evisceration as salvage options. The quality-of-life slides warn that adaptation does not mean the pain goes away: signs become chronic, such as lethargy, long periods of sleep, and fewer interactions, and pain relief requires normalizing IOP, which the drops have not done.",
    wrong: [
      "The owner reads the lack of squinting as adaptation, but the slides state adaptation does not mean the pain goes away, and her lethargy and sleep are chronic pain signs.",
      "The slides state opioids may modestly blunt discomfort or sedate but do not relieve pressure pain.",
      "Gonioshunts are IOP-lowering surgery, but this eye has already lost vision, so the goal becomes comfort through a salvage procedure.",
      "The slides state parasympathomimetics are not for first-line use and do not work well in dogs and cats."
    ],
    disc: "Ophthalmology", species: "Dog", type: "Management", flags: "None" },

  { id: "M4-19", lec: "W15: Posterior Segment", weeks: [15], mods: [4],
    stem: "A 5-year-old Pug had a traumatic proptosis of the right eye 4 months ago that was replaced. The right eye now has no menace response and no direct PLR, and light shone in the right eye does not constrict the left pupil; the left eye is normal. Fundic exam of the right eye shows a pale, recessed optic disc with an otherwise normal-looking retina. Which diagnosis is most likely?",
    options: ["Optic nerve atrophy", "Optic neuritis", "SARDS", "Progressive retinal atrophy", "Rhegmatogenous retinal detachment"],
    why: "Blindness with absent PLRs localizes to the retina or optic nerve (W14 eye exam rules of thumb), and a pale, recessed disc after trauma is optic nerve atrophy. The W15 Posterior Segment lecture lists trauma, especially proptosis, as a common cause, along with orbital disease, PRA, and glaucoma.",
    wrong: [
      "Optic neuritis makes the disc swollen and hyperemic with fuzzy margins, not pale and recessed.",
      "SARDS causes acute vision loss with a normal fundus at first and an extinguished ERG, not a pale disc after trauma.",
      "PRA is inherited and bilateral, with night blindness first, vessel attenuation, and tapetal hyperreflectivity.",
      "A detachment would show retina displaced from its normal position, and this retina looks normal."
    ],
    disc: "Ophthalmology", species: "Dog", type: "Diagnosis", flags: "None" },

  { id: "M4-20", lec: "W15: Ocular Signs of Systemic Disease", weeks: [15], mods: [4],
    stem: "A 3-year-old silver-coated horse has several large uveal cysts, miotic and misshapen pupils, abnormal corneal curvature, and cataracts in both eyes. Other horses of the same coat color in the breeding herd have similar eyes. There has never been redness, squinting, or tearing, and there is no aqueous flare. Which underlying cause is most likely?",
    options: ["PMEL17 mutation", "MITF (S-gene) variant", "Merle (M-gene) dysgenesis", "Equine recurrent uveitis", "In utero BVDV infection"],
    why: "Multiple congenital anomalies (uveal cysts, miosis or dyscoria, abnormal corneal curvature, cataract) in a line sharing a coat color fit anterior segment dysgenesis/MCOA, which the W15 uvea lecture links to coat color genetics, especially the PMEL17 mutation in horses. The OMSD lecture also lists PMEL-17 (equine) among coat color related developmental anomalies.",
    wrong: [
      "MITF (the S-gene) is a coat color related anomaly on the OMSD slide, but PMEL-17 is the one the slides label equine.",
      "Merle ocular dysgenesis (M-gene) belongs to merle coats, while PMEL-17 is the gene the slides tie to horses.",
      "ERU is recurrent immune-mediated inflammation, and this horse has never shown signs of uveitis.",
      "BVDV infection in utero causes ocular defects in calves, not horses."
    ],
    disc: "Ophthalmology", species: "Horse", type: "Mechanism", flags: "Supplied: silver coat and herd history." },

  { id: "M4-21", lec: "W15: Large Animal Eye Disease", weeks: [15], mods: [4],
    stem: "Three of 40 housed 7-month-old beef calves became blind over 2 days. They walk into walls and have no menace response, but pupil size and PLRs are normal in both eyes. Corneas and anterior chambers are clear, and fundic exam is normal. The ration contains good-quality green forage, and the calves have no access to old paint, batteries, or machinery. Which diagnosis is most likely?",
    options: ["Polioencephalomalacia", "Lead poisoning", "Hypovitaminosis A", "In utero BVDV infection", "Silage eye"],
    why: "Blindness with normal PLRs points to a lesion behind the reflex arc, such as cortical disease (W14 eye exam rules of thumb), and the W15 large animal lesson lists cerebrocortical necrosis/polioencephalomalacia as a cause of cortical blindness in cattle. Normal pupils argue against lead (no menace with mydriasis), and a normal fundus argues against hypovitaminosis A, which causes optic nerve compression and atrophy with retinal degeneration.",
    wrong: [
      "Lead poisoning causes loss of menace with mydriasis, and these pupils are normal.",
      "Hypovitaminosis A blinds through optic nerve compression, nerve atrophy, and retinal degeneration, and these fundi are normal.",
      "BVDV in utero causes congenital defects such as cataract, retinal atrophy, and microphthalmia present from birth.",
      "Silage eye from Listeria presents as uveitis, and these eyes are quiet."
    ],
    disc: "Ophthalmology", species: "Cattle", type: "Diagnosis", flags: "Supplied: no access to lead sources; the green forage detail is supplied and is not the deciding clue." },

  // ---------------- CROSS-MODULE (lead module 4) ----------------
  { id: "M4-22", lec: "Integration: W15 + W6", weeks: [15, 6], mods: [4, 2],
    stem: "In July, a 10-month-old beef heifer on pasture with many face flies has tearing, photophobia, and a central corneal ulcer in one eye, and two herdmates have similar signs. She is due to be sold for slaughter in 8 months. Under a valid VCPR, the owner asks to use a bottle of gentamicin eye drops left over from his horse. Which statement best describes this plan?",
    options: ["Withdrawal outlasts the sale", "Prohibited drug class", "No withdrawal for eye drops", "Legal with label withdrawal", "Banned only in lactating dairy cows"],
    why: "Summer onset, face flies, and a central ulcer spreading through the group point to IBK (W15 Large Animal Eye Disease). Using a horse product in cattle is extra-label use, and AMDUCA requires a science-based (FARAD) withdrawal interval (W6 Clinical Prescribing in Livestock); the W15 slide warns that gentamicin drops carry a prolonged withdrawal time of 18 months, longer than her 8 months to slaughter.",
    wrong: [
      "Gentamicin is not on the Group I prohibited list (chloramphenicol, clenbuterol, DES, fluoroquinolones, nitroimidazoles, nitrofurans, glycopeptides).",
      "Any use off the label, including a different species or route, is extra-label use that still needs a withdrawal interval.",
      "There is no cattle label for this horse product, so the withdrawal must be science-based (FARAD) rather than taken from a label.",
      "Restrictions tied to lactating or older female dairy cattle apply to sulfonamides and phenylbutazone (Group II), not this heifer."
    ],
    disc: "Public health and pharmacology", species: "Cattle", type: "Interpretation", flags: "Supplied: sale timeline." },

  { id: "M4-23", lec: "Integration: W12 + W9", weeks: [12, 9], mods: [4, 3],
    stem: "A 4-year-old spayed female domestic shorthair cat that hunts mice around a neighbor's barn presents with acute dyspnea, pale mucous membranes, and a hemothorax on TFAST. The owners keep no rodent bait at home, and the cat has no history of abnormal bleeding. PCV is 22% (RI 30-45), platelets are 310,000/µL (RI 200,000-500,000), PT is 68 seconds (RI 9-20), and aPTT is 48 seconds (RI 15-25). Liver enzymes, bilirubin, and albumin are within reference intervals. Which explanation best fits these findings?",
    options: ["Relay toxicosis from prey", "Disseminated intravascular coagulation", "Hemophilia A", "von Willebrand disease", "NSAID-induced thrombopathy"],
    why: "A normal platelet count with a markedly prolonged PT, a prolonged aPTT, and cavity bleeding is a secondary hemostatic defect, most commonly from rodenticide or liver disease (W9 Common Coagulation Disorders). Rodenticide toxicity is rare in cats, but W9 notes they can have relay toxicosis from ingested prey, and W12 Cardiovascular and Respiratory Toxins notes exposure is possible by eating a dead rodent that ate the bait.",
    wrong: [
      "DIC combines primary and secondary defects with platelet consumption, and this platelet count is normal.",
      "Hemophilia A is an inherited factor VIII deficiency of males, and this is a female with no prior bleeding history.",
      "von Willebrand disease is a primary hemostatic defect with mostly normal screening tests (at most a prolonged aPTT), not a markedly prolonged PT.",
      "NSAIDs cause thrombopathy, a primary platelet function defect, whereas this cat has a secondary (coagulation factor) defect."
    ],
    disc: "Clinical pathology", species: "Cat", type: "Interpretation", flags: "Supplied: lab values, including the aPTT value and normal liver panel. The garbled W9 testing table is not used." },

  { id: "M4-24", lec: "Integration: W12 + W2", weeks: [12, 2], mods: [4, 1],
    stem: "A 17-year-old Warmblood gelding has had a chronic cough and increased expiratory effort for three winters, worse when stabled on hay and straw, and he has a visible heaves line. BAL cytology supports equine asthma. He now needs general anesthesia for orthopedic surgery that cannot be done standing. Which perianesthetic problem should the team plan for most specifically because of his airway disease?",
    options: ["Hypoxemia under anesthesia", "Muscle weakness from HYPP", "Paraphimosis from acepromazine", "Gastric ulceration from fasting", "Post-anesthetic myopathy"],
    why: "An older horse with a seasonal, stable-related cough, expiratory effort, and a heaves line has moderate to severe equine asthma, also called recurrent airway obstruction or heaves (W12 Equine Medical Respiratory Conditions). W2 Equine Anesthesia lists RAO as a pre-existing condition whose anesthetic considerations are hypoxemia (low SpO2 and/or PaO2) and airway obstruction at recovery.",
    wrong: [
      "HYPP is a Quarter Horse sodium channel disease that causes muscle weakness at recovery and is unrelated to asthma.",
      "Penile prolapse or paraphimosis is an acepromazine risk mainly in stallions, not a consequence of airway disease.",
      "Fasting over 4 hours raises gastric ulcer risk in any horse, not specifically one with asthma.",
      "Post-anesthetic myopathy follows hypotension and long anesthesia in heavy breeds, not airway disease."
    ],
    disc: "Anesthesia", species: "Horse", type: "Interpretation", flags: "The W12 BAL cell-type poll has no answer shown and is not used." },

  { id: "M4-25", lec: "Integration: W15 + W1", weeks: [15, 1], mods: [4, 1],
    stem: "A 6-year-old spayed female American Cocker spaniel has acute glaucoma in the right eye with a dilated pupil, corneal edema, and episcleral injection. IOP is 62 mmHg OD (RI 15-25) and is still 55 mmHg after topical latanoprost every 15 minutes for 1 hour and IV mannitol. The lens is in normal position and the owner cannot travel for referral surgery, so aqueocentesis is planned. The draft anesthetic plan uses ketamine with diazepam for induction, but the anesthetist removes the ketamine. Which ketamine effect is the reason?",
    options: ["Raised intraocular pressure", "Adrenal steroid synthesis inhibition", "Bronchoconstriction", "Profound muscle relaxation", "Absence of analgesia"],
    why: "When IOP does not fall with a prostaglandin analogue or mannitol, W15 Glaucoma calls for aqueocentesis under deep sedation, preferably general anesthesia. W1 Induction and Maintenance lists increased HR, BP, ICP, and IOP among ketamine's effects, so ketamine works against the goal of lowering pressure in this eye.",
    wrong: [
      "Inhibition of adrenal steroid synthesis for 2-6 hours after one dose is an etomidate effect.",
      "Ketamine causes bronchodilation, not bronchoconstriction.",
      "Ketamine causes muscle rigidity, which is why it is combined with a benzodiazepine.",
      "Ketamine provides analgesia and is even given as an analgesic CRI."
    ],
    disc: "Anesthesia", species: "Dog", type: "Mechanism", flags: "None" },

  { id: "M4-26", lec: "Integration: W13 + W5", weeks: [13, 5], mods: [4, 2],
    stem: "A 5-year-old neutered male domestic shorthair cat, now kept indoors with one calm, adult housemate cat, has ulcerated, crusted lesions on the nose and face, with sneezing and conjunctivitis. The lesions worsened after another clinic gave a glucocorticoid. Biopsy shows epithelial necrosis with eosinophils, and PCR on tissue detects FHV-1 DNA. A point-of-care FIV antibody test is positive, and an FIV Western blot confirms infection. Famciclovir is started. How should his FIV status change the plan?",
    options: ["Longer treatment course", "Add oral prednisolone", "Start zidovudine (AZT)", "Interferon in place of famciclovir", "Separate from all cats for life"],
    why: "Facial ulcers and crusts with respiratory and ocular signs, worsening on steroids, eosinophilic inflammation, and FHV-1 DNA on PCR fit feline herpesviral dermatitis, treated with famciclovir and reduction of immunosuppressive drugs (W13 Feline Dermatoses). For FIV-positive cats, W5 Companion Animal Viral Diseases advises treating the clinical disease with a possibly longer course, especially for infections, and avoiding steroids and immunosuppressants.",
    wrong: [
      "Steroids are a flare factor for FHV-1 (W13) and should be avoided in FIV-positive cats (W5).",
      "AZT must be used with care because it can cause nonregenerative anemia, and it does not target FHV-1.",
      "Interferon lacks evidence of benefit, while famciclovir is the antiviral listed for herpesviral dermatitis.",
      "The slides say FIV-positive cats can live with other cats if there is no fighting, as in this calm household, so lifelong isolation is not required."
    ],
    disc: "Infectious disease", species: "Cat", type: "Management", flags: "None" }
];
