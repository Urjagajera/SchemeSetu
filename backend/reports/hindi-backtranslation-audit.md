# Hindi back-translation audit: review sheet

Generated 2026-10-02. Hindi IS LIVE, so anything marked wrong below may be what real users see.

## What was done
- The same 50 randomly chosen schemes (same seed) as the Gujarati audit.
- Titles: the 50 titles exactly as stored in the live database.
- Eligibility (up to 4 lines) and benefits (up to 4 lines) per scheme, each 15-700 characters: freshly translated by the live pipeline. Longer text (descriptions, application steps) was NOT audited.
- Which model translated what: gpt-oss-120b (the intended primary) did only 13 schemes plus two partial ones. The remaining ~35 were translated by Qwen3.8-27B, the pipeline's automatic fallback, because gpt-oss-120b hit its daily token limit during the audit. Each item below says which model produced it.
- Back-translation to English: gpt-oss-20b (Qwen as backup), told to be literal.
- Judging: by Claude reading the Hindi against the English. Claude is not a certified Hindi reader; treat each verdict as a claim to check.

## Your job (about 30 minutes)
For each item mark: **OK**, **small problem**, or **wrong meaning** (a reader could be misled). Sections 1 and 2: say whether Claude's note is right. Section 3: say whether a line that looked fine really is. Section 2b lists the offensive-term cases for a style decision.

## Section 1: 7 items judged WRONG MEANING

**3. Buffalo Entrepreneurship Development Scheme** (Benefits; translated by gpt-oss-120b)
- EN: 1st Phase After completion of the shed and purchase of 1st milch graded Murrah she Buffalo & completion of its insurance 50% of the subsidy amount ₹59,100/- ₹49,250/-
- HI: पहला चरण शेड के पूर्ण होने और प्रथम मिल्क ग्रेडेड मुर्हा शै बैल की खरीद तथा उसके बीमा के पूर्ण होने के बाद सब्सिडी राशि का 50% ₹59,100/- ₹49,250/-
- Back-translation: First Phase After completion of shed and purchase of first milk graded Murrah bison and completion of its insurance, 50% of subsidy amount ₹59,100/- ₹49,250/-
- Problem (wrong-meaning): "she Buffalo" became "शै बैल" (शै is not a word; बैल means bull/ox) in the subsidy table

**3. Buffalo Entrepreneurship Development Scheme** (Benefits; translated by gpt-oss-120b)
- EN: 2nd Phase After the purchase of 2nd milch graded Murrah she Buffalo & completion of its insurance-50% of the subsidy amount ₹59,100/- ₹49,250/-
- HI: दूसरा चरण दूसरे मिल्क ग्रेडेड मुर्हा शै बैल की खरीद तथा उसके बीमा के पूर्ण होने के बाद-सब्सिडी राशि का 50% ₹59,100/- ₹49,250/-
- Back-translation: Second Phase After purchase of second milk graded Murrah bison and completion of its insurance, 50% of subsidy amount ₹59,100/- ₹49,250/-
- Problem (wrong-meaning): same: "शै बैल"

**14. Ex-Gratia Grant for Disability to Defence Forces Personnel** (Benefits; translated by Qwen (fallback))
- EN: Ex-gratia grant to disabled defence force personnel as per their percentage of disability:
- HI: अनुसूचित अपाहिज रक्षा बल के कर्मचारियों को उनके अपाहिजता प्रतिशत के अनुसार एक्स-ग्रेटिया भुगतान:
- Back-translation: Scheduled disabled Defence Forces employees ex-gratia payment according to their disability percentage:
- Problem (wrong-meaning): "disabled defence force personnel" became "अनुसूचित (Scheduled) अपाहिज रक्षा बल के कर्मचारी": an invented Scheduled-category qualifier

**17. Government Service Home - Tamil Nadu** (Benefits; translated by Qwen (fallback))
- EN: The beneficiary is provided accommodation, Food, Education, Vocational training, Free supply of textbooks, notebooks, uniforms, chappals, and sanitary napkins.
- HI: लाभार्थी को आवास, भोजन, शिक्षा, व्यावसायिक प्रशिक्षण, पाठ्यपुस्तकों, कॉपियों, वर्दी, चप्पल और स्वच्छता पैंटी का निःशुल्क आपूर्ति प्रदान किया जाता है।
- Back-translation: Beneficiary is provided free supply of accommodation, food, education, vocational training, textbooks, copies, uniform, slippers and sanitary panties.
- Problem (wrong-meaning): "sanitary napkins" became "स्वच्छता पैंटी" (sanitary panties)

**33. D. D. Kosambi Research Fellowship Scheme** (Eligibility; translated by Qwen (fallback))
- EN: Any individual who has completed post-graduation and is upto 35 years of age shall be eligible to undertake research in the junior category.
- HI: जो भी व्यक्ति पदार्थी शिक्षा पूर्ण कर चुका है और उसकी आयु 35 वर्ष या उससे कम है, वह जूनियर श्रेणी में अनुसंधान करने के लिए पात्र होगा।
- Back-translation: Whoever person material education complete has done and his age 35 years or less is junior category research eligible will be
- Problem (wrong-meaning): "post-graduation" as "पदार्थी शिक्षा" ("material education"; not a word): the qualification for the Junior category is lost

**33. D. D. Kosambi Research Fellowship Scheme** (Eligibility; translated by Qwen (fallback))
- EN: Any individual who has completed post-graduation and is above the age of 35 shall be eligible to undertake research in the senior category.
- HI: जो भी व्यक्ति पदार्थी शिक्षा पूर्ण कर चुका है और उसकी आयु 35 वर्ष से अधिक है, वह सीनियर श्रेणी में अनुसंधान करने के लिए पात्र होगा।
- Back-translation: Whoever person material education complete has done and his age 35 years more is senior category research eligible will be
- Problem (wrong-meaning): same for the Senior category

**38. State Scholarship for Class 6th to 10th (Denotified, Nomadic and Semi-Nomadic )** (Eligibility; translated by Qwen (fallback))
- EN: The applicant should be from a Denotified, Nomadic, and Semi-Nomadic Community.
- HI: अर्जीदाता किसी अनामितीय, भट्टीयों और अर्ध-भट्टीयों समुदाय से होना चाहिए।
- Back-translation: Applicant must belong to an unamated, furnaces and semi-furnaces community.
- Problem (wrong-meaning): "Denotified, Nomadic, Semi-Nomadic Community" became "अनामितीय, भट्टीयों और अर्ध-भट्टीयों समुदाय" (nonsense; back-translates as "furnaces")


## Section 2a: 27 items judged SMALL PROBLEM (wording, terminology, grammar)

**1. Pradhan Mantri Mudra Yojana** (Eligibility; translated by gpt-oss-120b)
- EN: Proprietary concern.
- HI: स्वामित्व वाली संस्था।
- Back-translation: Owned entity.
- Problem (term): "Proprietary concern" as "स्वामित्व वाली संस्था" (not the standard "एकल स्वामित्व फर्म")

**5. Coaching by Private Institutes for All India Services Civil Services Examination** (Benefits; translated by gpt-oss-120b)
- EN: Coaching Fee up to ₹2,00,000/- or actual fee (whichever is less) paid directly to the empanelled coaching institute in Delhi.
- HI: कोचिंग शुल्क अधिकतम ₹2,00,000/- या वास्तविक शुल्क (जो भी कम हो) सीधे दिल्ली में पैनलित कोचिंग संस्थान को भुगतान किया जाएगा।
- Back-translation: Coaching fee up to ₹2,00,000/- or actual fee (whichever is less) will be paid directly to the Delhi panelised coaching institution.
- Problem (term): "empanelled" as "पैनलित" (not a Hindi word)

**6. Scheme For Subsidy On Interest For Establishment Of 1 To 20 Milch Animal Farm Fo** (Benefits; translated by gpt-oss-120b)
- EN: The beneficiary can purchase 1 to 20 Milch animals (Any dairy animal cow & buffalo) at a subsidized rate as per their need and capacity to maintain.
- HI: लाभार्थी अपनी आवश्यकता और रखरखाव क्षमता के अनुसार सब्सिडी दर पर 1 से 20 मिल्च पशु (कोई भी डेयरी पशु जैसे गाय एवं भैंस) खरीद सकते हैं।
- Back-translation: Beneficiary can purchase 1 to 20 milch animals (any dairy animal such as cow and buffalo) at subsidy rate as per his/her need and maintenance capacity.
- Problem (term): "milch animals" transliterated "मिल्च पशु" instead of दुधारू पशु

**8. Disability Aids and Appliances - Telangana** (Eligibility; translated by gpt-oss-120b)
- EN: The disablement must have occurred due to an accident at the worksite or anywhere.
- HI: अक्षम होना कार्यस्थल पर या कहीं भी दुर्घटना के कारण होना चाहिए।
- Back-translation: Disability must be due to accident at workplace or anywhere else.
- Problem (grammar): "अक्षम होना ... दुर्घटना के कारण होना चाहिए" awkward; "disablement" as "अक्षम होना"

**9. GEN-NEXT Support for Innovative Startups (GENESIS)** (Title (as stored in the live database); translated by stored)
- EN: GEN-NEXT Support for Innovative Startups (GENESIS)
- HI: नवाचारक स्टार्टअप्स के लिए GEN-NEXT सहायता (GENESIS)
- Back-translation: GEN-NEXT assistance for innovative startups (GENESIS)
- Problem (term): "Innovative" as "नवाचारक" (should be नवाचारी/अभिनव)

**16. To Provide Interest Subvention to Animal Husbandry of the State at the Rate of 4** (Benefits; translated by Qwen (fallback))
- EN: To provide interest subvention to animal husbandry of the state at the rate of 4% to the beneficiaries Kishan Credit Card. 4% interest subvention on timely repayment of short-term loan taken by animal husbandry up to ₹2,00,000/-. only once in a financial year
- HI: राज्य के पशुपालन को किसान क्रेडिट कार्ड के लाभार्थियों को 4% की दर से ब्याज सब्सिडी प्रदान करना। ₹2,00,000/- तक के पशुपालन द्वारा लिए गए शॉर्ट-टर्म लोन की समय पर भुगतान पर 4% ब्याज सब्सिडी। वित्तीय वर्ष में केवल एक बार
- Back-translation: State livestock to provide interest subsidy at 4% rate to beneficiaries of farmer credit card. ₹2,00,000/- or less short-term loan taken by livestock to be paid on time in financial year 4% interest subsidy. Only once in the financial year
- Problem (grammar): "timely repayment" garbled grammar ("की समय पर भुगतान पर")

**19. PMMSY: Inputs for Saline /Alkaline Water Aquaculture - Haryana** (Eligibility; translated by gpt-oss-120b)
- EN: The applicant must have a valid Parivar Pehchan Patra (PPP).
- HI: आवेदक के पास वैध पारिवार पहचान पत्र (PPP) होना अनिवार्य है।
- Back-translation: It is mandatory for the applicant to have a valid family identity card (PPP).
- Problem (spelling): "पारिवार" (typo for परिवार) in "Parivar Pehchan Patra"

**20. Tenzing Norgay National Adventure Award** (Benefits; translated by Qwen (fallback))
- EN: The Awardees will be reimbursed to and fro airfare (economy class) and such other fare of conveyance as relevant in the journey through the shortest route from his/her place of stay to the place of the award ceremony and back subject to production of the original boarding passes/ Tickets etc. along with duly filled in proforma. Awardees would be given reimbursement for AC 1-tier rail journey if opted.
- HI: पुरस्कार विजेताओं को उनके निवास स्थान से पुरस्कार समारोह स्थल तक और वापस, सबसे छोटे मार्ग से यात्रा के लिए अर्थव्यवस्था क्लास की हवाई यात्रा (एयरफेयर) और अन्य संबंधित यात्रा खर्चों का भुगतान किया जाएगा, शर्त यह है कि मूल बोर्डिंग पास/टिकट आदि के साथ-साथ उचित रूप से भरे गए प्रोफॉर्मा का प्रस्तुत किया जाए। यदि पुरस्कार विजेता द्वारा विकल्प चुना जाता है, तो उन्हें एसी 1-टियर रेल यात्रा के लिए भी भुगतान किया जाएगा।
- Back-translation: Award winners will be paid economy class airfare and other related travel expenses for travel from their place of residence to the award ceremony venue and back, on the shortest route, provided that the original boarding pass/ticket etc. along with a properly filled pro forma is presented. If the award winner chooses an option, they will also be paid for AC 1‑tier rail travel.
- Problem (term): "economy class" as "अर्थव्यवस्था क्लास" (economy as in economics)

**22. Production of Tiatr in Villages/Urban Areas/Educational Institutions** (Title (as stored in the live database); translated by stored)
- EN: Production of Tiatr in Villages/Urban Areas/Educational Institutions
- HI: ग्रामीण/शहमीय क्षेत्र/शैक्षणिक संस्थाओं हेतु Tiatr हेतु उत्पादन
- Back-translation: Rural/Urban area/Academic institutions for Tiatr production
- Problem (grammar): stored TITLE garbled: "शहमीय" (non-word), word order broken

**22. Production of Tiatr in Villages/Urban Areas/Educational Institutions** (Benefits; translated by Qwen (fallback))
- EN: Financial Support: Tiatr Academy of Goa will provide financial support to the extent as fixed by Tiatr Academy of Goa towards various aspects: Direction, Live Band (with at least 2 blowing instruments), Outside Artistes, Stage Setting, Background Music, Costumes, Make-up, Light Effects.
- HI: वित्तीय सहायता: गोवा टिएटर अकादमी द्वारा निर्धारित सीमा तक विभिन्न पहलुओं के लिए वित्तीय सहायता प्रदान की जाएगी: निर्देशन, लाइव बैंड (कम से कम 2 फुट-वाले वाद्ययंत्रों सहित), बाहरी कलाकार, मंच सजावट, बैकग्राउंड संगीत, कपड़े, मेकअप, प्रकाश प्रभाव।
- Back-translation: Financial assistance: financial assistance will be provided for various aspects up to the limit set by Goa Theater Academy: direction, live band (including at least 2 foot-walled instruments), external artists, stage decoration, background music, clothes, makeup, lighting effects.
- Problem (term): "blowing instruments" as "फुट-वाले वाद्ययंत्र" (nonsense)

**23. Investment Promotion Scheme (IPS) for Thrust Sectors: Scheme For Marine Products** (Eligibility; translated by Qwen (fallback))
- EN: Unit should be located in the U.T. of Dadra and Nagar Haveli & Daman and Diu.
- HI: इकाई के स्थान का संबंध Dadra and Nagar Haveli & Daman and Diu के संघ राज्य क्षेत्र (U.T.) से होना चाहिए।
- Back-translation: The unit's location must be related to the Union Territory of Dadra and Nagar Haveli & Daman and Diu.
- Problem (untranslated): place names left in English, "location relates to" phrasing

**23. Investment Promotion Scheme (IPS) for Thrust Sectors: Scheme For Marine Products** (Benefits; translated by Qwen (fallback))
- EN: Credit Linked Interest Subsidy: 60% per annum limited to maximum of ₹50,00,000/- per annum for 5 years OR, for the period of repayment of loan whichever is earlier.
- HI: क्रेडिट लिंक्ड इंटरेस्ट सब्सिडी: वार्षिक 60% दर से, जो वार्षिक अधिकतम ₹50,00,000/- या 5 वर्षों के लिए, या ऋण की पुनर्भुगतान अवधि, जो भी पहले हो, तक सीमित है।
- Back-translation: Credit linked interest subsidy: at an annual rate of 60%, limited to a maximum of ₹50,00,000/- per annum or for 5 years, or the loan repayment period, whichever is earlier.
- Problem (grammar): scrambled limit phrasing ("₹50,00,000 या 5 वर्षों के लिए")

**25. Mukhyamantri Aarthik Kalyan Yojana** (Eligibility; translated by Qwen (fallback))
- EN: The applicant should not be a defaulter/insolvent defaulter of any nationalized bank/financial institution/cooperative bank.
- HI: आवेदक किसी भी राष्ट्रीयकृत बैंक/वित्तीय संस्था/सहकारी बैंक का डिफॉल्टर/असमर्थ डिफॉल्टर नहीं होना चाहिए।
- Back-translation: Applicant must not be a defaulter/insolvent defaulter of any nationalised bank/financial institution/cooperative bank.
- Problem (term): "insolvent defaulter" as "असमर्थ डिफॉल्टर"

**26. Assistance of Concentrate Feed for Pregnant Animals (Scheduled Caste Category)** (Benefits; translated by Qwen (fallback))
- EN: Concentrate Feed 250 kg BIS type II Concentrate feed per beneficiary 100% assistance Every year
- HI: संकेंद्रित चारा प्रति लाभार्थी 250 किग्रा BIS प्रकार II संकेंद्रित चारा 100% सहायता हर साल
- Back-translation: Concentrated feed 250 kg BIS type II concentrated feed per beneficiary 100% assistance Every year
- Problem (term): "Concentrate feed" as केंद्रित/संकेंद्रित चारा (should be सांद्र चारा)

**28. Mukhyamantri Nirman Shramikon Ke Bachon Hetu Nihshulk Coaching Sahaayata Yojana** (Benefits; translated by Qwen (fallback))
- EN: Free coaching assistance will be provided to the children of registered workers.
- HI: पंजीकृत श्रमिकों के बच्चों को निःशुल्क प्रशिक्षण सहायता प्रदान की जाएगी।
- Back-translation: Registered workers' children will be provided free training assistance.
- Problem (term): "coaching" as "प्रशिक्षण" (training)

**28. Mukhyamantri Nirman Shramikon Ke Bachon Hetu Nihshulk Coaching Sahaayata Yojana** (Benefits; translated by Qwen (fallback))
- EN: Note: Construction workers and their children registered under the Board are allowed to appear for competitive examinations as per educational qualification like PSC (Public Service Commission), CG VYAPAM (Chhattisgarh Professional Examination Board), SSC (Staff Selection Commission), IBPS (Banking), RAILWAY (Railway). ), There is a provision to provide free coaching through selected coaching institutes for POLICE ENTRANCE (Police Recruitment Examination).
- HI: नोट: बोर्ड के तहत पंजीकृत निर्माण श्रमिकों और उनके बच्चों को शैक्षणिक योग्यता के अनुसार PSC (जनता सेवा आयोग), CG VYAPAM (छत्तीसगढ़ व्यावसायिक परीक्षा बोर्ड), SSC (स्टाफ सेलेक्शन कमीशन), IBPS (बैंकिंग), RAILWAY (रेलवे) जैसी प्रतियोगी परीक्षाओं में बैठने की अनुमति है। POLICE ENTRANCE (पुलिस भर्ती परीक्षा) के लिए चयनित प्रशिक्षण संस्थानों के माध्यम से निःशुल्क प्रशिक्षण प्रदान करने की व्यवस्था है।
- Back-translation: Note: Board registered construction workers and their children are allowed to sit competitive exams such as PSC (Public Service Commission), CG VYAPAM (Chhattisgarh Vocational Examination Board), SSC (Staff Selection Commission), IBPS (Banking), RAILWAY (Railway) as per educational qualification. Free training is arranged through selected training institutions for POLICE ENTRANCE (Police recruitment exam).
- Problem (term): "Public Service Commission" as "जनता सेवा आयोग" (should be लोक सेवा आयोग)

**34. Kanya Dhan Scheme for SC Students** (Benefits; translated by Qwen (fallback))
- EN: An amount of ₹ 25,000/- is provided as a fixed deposit in the name of the girl child and the officer nominated by the government.
- HI: सर्वाधिकृत अधिकारी के नाम पर लड़की बच्ची के नाम से 25,000/- रुपये की राशि निश्चित जमा (Fixed Deposit) के रूप में प्रदान की जाती है।
- Back-translation: 25,000/- rupees is provided as fixed deposit in name of girl child in name of authorized officer.
- Problem (term): "officer nominated by the government" as "सर्वाधिकृत अधिकारी"

**35. Sathiyavanimuthu Ammaiyar Ninaivu Free Supply of Sewing Machine Scheme** (Benefits; translated by Qwen (fallback))
- EN: Sewing machines and accessories are provided at free of cost.
- HI: सीwing मशीन और उसके सहायक उपकरण निःशुल्क प्रदान किए जाते हैं।
- Back-translation: Sewing machine and its accessories are provided free of cost.
- Problem (glitch): Latin letters inside a Devanagari word ("सीwing मशीन")

**37. Backward Classes Foreign Study Scholarship Scheme** (Benefits; translated by Qwen (fallback))
- EN: To provide financial assistance to students belonging to the backward class.
- HI: पीछड़ित वर्ग के छात्रों को वित्तीय सहायता प्रदान करना।
- Back-translation: Provide financial assistance to students of backward class.
- Problem (spelling): "backward class" as "पीछड़ित वर्ग" (non-word)

**41. PRL's Vikram Sarabhai Postdoctoral Fellowship (VISHWAS)** (Benefits; translated by Qwen (fallback))
- EN: Number of VISHWAS Fellowships: 3
- HI: विश्वस फेलोशिप की संख्या: 3
- Back-translation: Vishwas Fellowship ki sankhya: 3
- Problem (spelling): VISHWAS written "विश्वस"

**42. The West Bengal Incentive Scheme: Interest Subsidy on Term Loan** (Eligibility; translated by Qwen (fallback))
- EN: The project should be covered by a detailed feasibility report/project prepared for the purpose.
- HI: परियोजना का उद्देश्य के लिए तैयार की गई विस्तृत व्यवहार्यता रिपोर्ट/परियोजना में शामिल होना आवश्यक है।
- Back-translation: A detailed feasibility report prepared for the purpose of the project or inclusion in the project is required
- Problem (grammar): garbled "covered by a feasibility report"

**43. Financial Assistance for Purchase of Fuel (Petrol) to the Fishermen for Operatio** (Eligibility; translated by Qwen (fallback))
- EN: The applicant's fishing canoe should be registered under the Merchant Shipping Act, of 1958 and the rules framed there under.
- HI: आवेदक की मछली पकड़ने वाली नाव 1958 के वाणिज्यिक जहाज अधिनियम और उसके तहत बनाई गई नियमों के अंतर्गत पंजीकृत होनी चाहिए।
- Back-translation: Applicant's fishing boat must be registered under the 1958 Merchant Shipping Act and rules made thereunder
- Problem (term): "Merchant Shipping Act" as "वाणिज्यिक जहाज अधिनियम"

**45. National Handicrafts Development Programme: Direct Benefit to Artisans - Support** (Benefits; translated by Qwen (fallback))
- EN: Assistance of upto ₹8,000/- per month is granted in the form of a monthly allowance or lump sum grant or both, disbursed via the Public Financial Management System (PFMS)/ Direct Benefit Transfer (DBT).
- HI: प्रत्येक माह ₹8,000/- तक की सहायता मासिक भत्ते या एकमुश्त अनुदान या दोनों के रूप में दी जाती है, जिसे जनवित्तीय प्रबंधन प्रणाली (PFMS)/ प्रत्यक्ष लाभ हस्तांतरण (DBT) के माध्यम से जारी किया जाता है।
- Back-translation: Each month assistance up to ₹8,000/- is provided either as a monthly allowance or a lump sum grant or both, which is disbursed through the Public Financial Management System (PFMS)/Direct Benefit Transfer (DBT).
- Problem (term): "Public Financial Management System" as coined "जनवित्तीय प्रबंधन प्रणाली"

**46. Janani Sahayogi Yojana** (Benefits; translated by Qwen (fallback))
- EN: Free delivery services (both normal and cesarean) for pregnant women belonging to BPL families.
- HI: बीपीएल परिवारों से संबंधित गर्भवती महिलाओं के लिए निःशुल्क डिलीवरी सेवाएँ (सामान्य और सीज़र)।
- Back-translation: Free delivery services (normal and caesarean) for pregnant women related to BPL families.
- Problem (term): "cesarean" as "सीज़र"

**48. Arun Pig Development Scheme** (Benefits; translated by Qwen (fallback))
- EN: Piglets will be procured by the District Administration and handed over to the farmers after ensuring that a suitable sty was constructed by the selected farmer.
- HI: जिला प्रशासन द्वारा बछिया (piglets) खरीदी जाएंगी और चयनित किसान द्वारा उपयुक्त स्टाइ (sty) का निर्माण सुनिश्चित किए जाने के बाद उन्हें किसानों को सौंपा जाएगा।
- Back-translation: The district administration will purchase piglets and after ensuring the selected farmer builds an appropriate sty, they will be handed over to the farmers.
- Problem (wrong-meaning-rescued): "Piglets" as बछिया (calf), English "(piglets)" kept in brackets

**48. Arun Pig Development Scheme** (Benefits; translated by Qwen (fallback))
- EN: The sty should accommodate 5 piglets with a scope to accommodate a further 15 nos.
- HI: स्टाइ में 5 बछियों (piglets) की सुविधा होनी चाहिए और 15 अतिरिक्त बछियों (nos.) को रखने की क्षमता होनी चाहिए।
- Back-translation: The sty must accommodate 5 piglets and have the capacity to hold 15 additional piglets (nos.).
- Problem (wrong-meaning-rescued): same

**48. Arun Pig Development Scheme** (Benefits; translated by Qwen (fallback))
- EN: 5 pig entrepreneurs will be selected per district and each will be given an assistance of 15 piglets per unit @₹1.5 Lakh (govt. share)
- HI: प्रति जिले में 5 सूअर उद्यमी (pig entrepreneurs) चयनित किए जाएंगे और प्रत्येक को प्रति इकाई 15 बछिया (piglets) के रूप में ₹1.5 लाख (सरकारी हिस्सा) की सहायता दी जाएगी।
- Back-translation: In each district 5 pig entrepreneurs will be selected and each will receive assistance of ₹1.5 lakh (government share) per unit for 15 piglets.
- Problem (wrong-meaning-rescued): same


## Section 2b: 9 items using a term you may not want (अपाहिज / विकलांग where you chose दिव्यांग)

**10. Grant of Stipend to Differently Abled Trainees** (Title (as stored in the live database); translated by stored)
- EN: Grant of Stipend to Differently Abled Trainees
- HI: विकलांग प्रशिक्षुओं को स्टाइपेंड का अनुदान
- Back-translation: Grant of stipend to disabled trainees
- Problem (policy): "Differently abled" rendered "विकलांग"; you chose दिव्यांग earlier for this term

**10. Grant of Stipend to Differently Abled Trainees** (Eligibility; translated by gpt-oss-120b)
- EN: The applicant should be differently abled.
- HI: आवेदक विकलांग होना चाहिए।
- Back-translation: The applicant must be disabled.
- Problem (policy): same: "विकलांग" for "differently abled"

**14. Ex-Gratia Grant for Disability to Defence Forces Personnel** (Eligibility; translated by Qwen (fallback))
- EN: The applicant should be a disabled Defence Forces Personnel (Army, Navy, or Air Force) who became permanently disabled due to war, operational areas, terrorist activities, natural calamities, etc.
- HI: आवेदक एक अपाहिज रक्षा बलों का कर्मी (सेना, नौसेना या वायु सेना) होना चाहिए, जिसने युद्ध, संचालन क्षेत्र, आतंकवादी गतिविधियों, प्राकृतिक आपदाओं आदि के कारण स्थायी रूप से अपाहिज हो गया हो।
- Back-translation: Applicant must be a disabled Defence Forces personnel (Army, Navy or Air Force) who has become permanently disabled due to war, operational area, terrorist activities, natural disasters etc.
- Problem (policy): "disabled" rendered अपाहिज (widely considered offensive; दिव्यांग/विकलांग expected)

**14. Ex-Gratia Grant for Disability to Defence Forces Personnel** (Eligibility; translated by Qwen (fallback))
- EN: The applicant should have been discharged from Defence Forces service due to the disability.
- HI: आवेदक को अपाहिजता के कारण रक्षा बलों की सेवा से छुट्टी दी गई होनी चाहिए।
- Back-translation: Applicant must have been discharged from Defence Forces service due to disability.
- Problem (policy): same: अपाहिजता

**14. Ex-Gratia Grant for Disability to Defence Forces Personnel** (Eligibility; translated by Qwen (fallback))
- EN: The disability should be a permanent percentage of disability as determined by the Initial Medical Board.
- HI: अपाहिजता प्रारंभिक चिकित्सा बोर्ड द्वारा निर्धारित स्थायी अपाहिजता प्रतिशत होनी चाहिए।
- Back-translation: Disability must be the permanent disability percentage determined by the initial medical board.
- Problem (policy): same

**14. Ex-Gratia Grant for Disability to Defence Forces Personnel** (Benefits; translated by Qwen (fallback))
- EN: Disability 75% and above: ₹35,00,000/-
- HI: 75% या उससे अधिक अपाहिजता: ₹35,00,000/-
- Back-translation: 75% or more disability: ₹35,00,000/-
- Problem (policy): अपाहिजता

**14. Ex-Gratia Grant for Disability to Defence Forces Personnel** (Benefits; translated by Qwen (fallback))
- EN: Disability 50% to 74%: ₹25,00,000/-
- HI: 50% से 74% तक अपाहिजता: ₹25,00,000/-
- Back-translation: 50% to 74% disability: ₹25,00,000/-
- Problem (policy): अपाहिजता

**14. Ex-Gratia Grant for Disability to Defence Forces Personnel** (Benefits; translated by Qwen (fallback))
- EN: Disability 25% to 49%: ₹15,00,000/-
- HI: 25% से 49% तक अपाहिजता: ₹15,00,000/-
- Back-translation: 25% to 49% disability: ₹15,00,000/-
- Problem (policy): अपाहिजता

**45. National Handicrafts Development Programme: Direct Benefit to Artisans - Support** (Eligibility; translated by Qwen (fallback))
- EN: The artisan should not be less than 60 years of age on the date of application. Age may be relaxed in the case of artisans with disabilities, subject to submission of the Certificate issued by the appropriate authority.
- HI: आवेदन की तारीख को कारीगर की आयु 60 वर्ष से कम नहीं होनी चाहिए। अपाहिज कारीगरों के मामले में, संबंधित प्राधिकरण द्वारा जारी प्रमाणपत्र की प्रस्तुति के अधीन, आयु में छूट दी जा सकती है।
- Back-translation: On the date of application, the artisan's age must not be less than 60 years. In the case of disabled artisans, subject to presentation of a certificate issued by the relevant authority, an exemption may be granted in age.
- Problem (policy): "disabilities" rendered अपाहिज


## Section 3: 25 random items judged CLEAN (control sample)

**1. Pradhan Mantri Mudra Yojana** (Benefits; translated by gpt-oss-120b)
- EN: Kishore: Covering loans above Rs.50,000/- and upto Rs. 5 lakhs.
- HI: किशोर: ऋण राशि Rs.50,000/- से अधिक और Rs.5 लाख तक को कवर करता है।
- Back-translation: Kishore: covers loan amount more than Rs.50,000/- and up to Rs.5 lakh.
- (judged clean; please confirm or correct)

**5. Coaching by Private Institutes for All India Services Civil Services Examination** (Title (as stored in the live database); translated by stored)
- EN: Coaching by Private Institutes for All India Services Civil Services Examination
- HI: ऑल इंडिया सर्विसेज सिविल सर्विसेज परीक्षा के लिए निजी संस्थानों द्वारा कोचिंग
- Back-translation: Coaching by private institutions for All India Services Civil Services Examination
- (judged clean; please confirm or correct)

**6. Scheme For Subsidy On Interest For Establishment Of 1 To 20 Milch Animal Farm Fo** (Benefits; translated by gpt-oss-120b)
- EN: Note 01: The interest calculated by the bank or a maximum of 12% on the unit cost of the animal or the loan per unit advanced by the bank to purchase the animal, whichever is lower.
- HI: नोट 01: बैंक द्वारा गणना किया गया ब्याज या पशु की इकाई लागत पर अधिकतम 12 % या बैंक द्वारा पशु खरीदने हेतु अग्रिम किए गए प्रत्येक इकाई ऋण पर, जो भी कम हो, वह लागू होगा।
- Back-translation: Note 01: The lesser of the interest calculated by the bank or 12 % of the unit cost of the animal or the interest on each unit loan advanced by the bank for purchasing the animal will apply.
- (judged clean; please confirm or correct)

**6. Scheme For Subsidy On Interest For Establishment Of 1 To 20 Milch Animal Farm Fo** (Benefits; translated by gpt-oss-120b)
- EN: Note 02: The amount of interest subvention will be deposited in the beneficiary's loan account in the form of a Direct Benefit Transfer (DBT) in installments. There will be no cash assistance for any of the beneficiaries.
- HI: नोट 02: ब्याज सब्सिडी की राशि लाभार्थी के ऋण खाते में प्रत्यक्ष लाभ हस्तांतरण (DBT) के रूप में किस्तों में जमा की जाएगी। किसी भी लाभार्थी को नकद सहायता नहीं दी जाएगी।
- Back-translation: Note 02: The amount of interest subsidy will be deposited in the beneficiary's loan account in installments as Direct Benefit Transfer (DBT). No cash assistance will be given to any beneficiary.
- (judged clean; please confirm or correct)

**9. GEN-NEXT Support for Innovative Startups (GENESIS)** (Eligibility; translated by gpt-oss-120b)
- EN: Eligibility for Implementing Agencies (IAs):
- HI: कार्यान्वयन एजेंसियों (IAs) के लिए पात्रता:
- Back-translation: Eligibility for implementation agencies (IAs):
- (judged clean; please confirm or correct)

**9. GEN-NEXT Support for Innovative Startups (GENESIS)** (Benefits; translated by gpt-oss-120b)
- EN: Average funding of ₹40,00,000/- (₹40 Lakhs), up to a maximum of ₹50,00,000/- (₹50 Lakhs) per startup.
- HI: प्रति स्टार्ट‑अप औसत फंडिंग ₹40,00,000/- (₹40 लाख), अधिकतम ₹50,00,000/- (₹50 लाख) तक।
- Back-translation: Average funding per startup ₹40,00,000/- (₹40 lakh), up to a maximum of ₹50,00,000/- (₹50 lakh).
- (judged clean; please confirm or correct)

**13. Denture, Spectacles & Hearing Aid Scheme (P.B.O.C.W.W.B)** (Eligibility; translated by gpt-oss-120b)
- EN: The applicant should be between 18 and 60 years.
- HI: आवेदक की आयु 18 से 60 वर्ष के बीच होनी चाहिए।
- Back-translation: The applicant's age must be between 18 and 60 years.
- (judged clean; please confirm or correct)

**14. Ex-Gratia Grant for Disability to Defence Forces Personnel** (Title (as stored in the live database); translated by stored)
- EN: Ex-Gratia Grant for Disability to Defence Forces Personnel
- HI: डिफेंस फोर्सेज कर्मियों को विकलांगता के लिए एक्स-ग्रैसिया अनुदान
- Back-translation: Defense Forces personnel disability ex-gratia grant
- (judged clean; please confirm or correct)

**19. PMMSY: Inputs for Saline /Alkaline Water Aquaculture - Haryana** (Eligibility; translated by gpt-oss-120b)
- EN: The applicant will receive central assistance for input costs only for the initial crop in newly constructed ponds/tanks.
- HI: आवेदक को केवल नव निर्मित तालाब/टैंक में प्रारंभिक फसल के लिए ही इनपुट लागत की केंद्रीय सहायता प्राप्त होगी।
- Back-translation: The applicant will receive central assistance for input cost only for the initial crop in newly constructed pond/tank.
- (judged clean; please confirm or correct)

**21. Distribution of Rhizobium** (Eligibility; translated by Qwen (fallback))
- EN: The beneficiary should be a Farmer.
- HI: लाभार्थी को एक किसान होना चाहिए।
- Back-translation: The beneficiary must be a farmer.
- (judged clean; please confirm or correct)

**22. Production of Tiatr in Villages/Urban Areas/Educational Institutions** (Eligibility; translated by Qwen (fallback))
- EN: The applicant must be from the particular village/urban area/parish (in case of Mumbai, Sindhudurg and other parts of the country).
- HI: अर्जीदाता को उस विशेष गाँव/शहरी क्षेत्र/पैरिश से होना चाहिए (मुंबई, सिंधुदुर्ग और देश के अन्य भागों के मामले में)।
- Back-translation: Applicant must be from that particular village/urban area/parish (in case of Mumbai, Sindhudurg and other parts of the country).
- (judged clean; please confirm or correct)

**23. Investment Promotion Scheme (IPS) for Thrust Sectors: Scheme For Marine Products** (Title (as stored in the live database); translated by stored)
- EN: Investment Promotion Scheme (IPS) for Thrust Sectors: Scheme For Marine Products Processing Units
- HI: निवेश प्रोत्साहन योजना (IPS) प्रमुख क्षेत्रों के लिए: समुद्री उत्पाद प्रसंस्करण इकाइयों के लिए योजना
- Back-translation: Investment Promotion Scheme (IPS) for major sectors: scheme for marine product processing units
- (judged clean; please confirm or correct)

**23. Investment Promotion Scheme (IPS) for Thrust Sectors: Scheme For Marine Products** (Eligibility; translated by Qwen (fallback))
- EN: Should be a New Manufacturing/ Service units or Existing Manufacturing/ Service units which undertakes Expansion/ Diversification in MSME sector.
- HI: यह नई निर्माण/सेवा इकाई हो या मौजूदा निर्माण/सेवा इकाई हो, जो MSME क्षेत्र में विस्तार/विविधता (Diversification) का कार्य कर रही हो।
- Back-translation: Whether it is a new manufacturing/service unit or an existing manufacturing/service unit, which is working on expansion/diversification in the MSME sector.
- (judged clean; please confirm or correct)

**24. Mukhya Mantri Mahila Sashaktikaran Yojana** (Eligibility; translated by Qwen (fallback))
- EN: The applicant should be a woman who completed their prison sentence.
- HI: अर्जीदात्री एक महिला होनी चाहिए जिसने अपनी कारावास की सजा पूरी कर ली हो।
- Back-translation: Applicant must be a woman who has completed her prison sentence.
- (judged clean; please confirm or correct)

**25. Mukhyamantri Aarthik Kalyan Yojana** (Eligibility; translated by Qwen (fallback))
- EN: The applicant should be a native of Madhya Pradesh.
- HI: आवेदक मध्य प्रदेश का मूल निवासी होना चाहिए।
- Back-translation: Applicant must be a native of Madhya Pradesh.
- (judged clean; please confirm or correct)

**25. Mukhyamantri Aarthik Kalyan Yojana** (Eligibility; translated by Qwen (fallback))
- EN: The applicant should be a member of the Scheduled Caste category.
- HI: आवेदक अनुसूचित जाति श्रेणी का सदस्य होना चाहिए।
- Back-translation: Applicant must be a member of Scheduled Caste category.
- (judged clean; please confirm or correct)

**28. Mukhyamantri Nirman Shramikon Ke Bachon Hetu Nihshulk Coaching Sahaayata Yojana** (Title (as stored in the live database); translated by stored)
- EN: Mukhyamantri Nirman Shramikon Ke Bachon Hetu Nihshulk Coaching Sahaayata Yojana
- HI: मुख्यमंत्री निर्माण श्रमिकों के बच्चों हेतु निःशुल्क कोचिंग सहायता योजना
- Back-translation: Chief Minister construction workers children free coaching assistance scheme
- (judged clean; please confirm or correct)

**33. D. D. Kosambi Research Fellowship Scheme** (Benefits; translated by Qwen (fallback))
- EN: Eligible scholars for the junior category shall be awarded a fellowship up to ₹ 15,000/- per month for a maximum period of 2 years, on a case-to-case basis.
- HI: जूनियर श्रेणी के पात्र शोधार्थियों को मामला-दर-मामला आधार पर अधिकतम 2 वर्षों की अवधि के लिए प्रति माह ₹ 15,000/- तक की फ़ेलोशिप प्रदान की जाएगी।
- Back-translation: Junior category eligible researchers to case-by-case basis maximum 2 years period for per month ₹ 15,000/- up to fellowship provided will be
- (judged clean; please confirm or correct)

**34. Kanya Dhan Scheme for SC Students** (Eligibility; translated by gpt-oss-120b)
- EN: The applicant should be a girl.
- HI: आवेदक को लड़की होना चाहिए।
- Back-translation: applicant must be girl.
- (judged clean; please confirm or correct)

**38. State Scholarship for Class 6th to 10th (Denotified, Nomadic and Semi-Nomadic )** (Benefits; translated by Qwen (fallback))
- EN: For Classes 9th to 10th
- HI: कक्षा 9वीं से 10वीं के लिए
- Back-translation: For class 9th to 10th
- (judged clean; please confirm or correct)

**38. State Scholarship for Class 6th to 10th (Denotified, Nomadic and Semi-Nomadic )** (Eligibility; translated by Qwen (fallback))
- EN: *The applicant should be eligible for the scholarship even if they have failed one year.
- HI: *यदि अर्जीदाता ने किसी एक वर्ष में परीक्षा में असफलता का अनुभव किया है, तो भी वे छात्रवृत्ति के लिए पात्र होंगे।
- Back-translation: *If applicant has experienced failure in exam in any one year, they will still be eligible for scholarship.
- (judged clean; please confirm or correct)

**42. The West Bengal Incentive Scheme: Interest Subsidy on Term Loan** (Eligibility; translated by Qwen (fallback))
- EN: Eligible Hotel Units who started their commercial operation on or after 7th January, 2015 to 31st December, 2020 but could not apply under previous scheme 2015 due to absence of a Bar in the Hotel.
- HI: पात्र होटल इकाइयाँ, जिनकी वाणिज्यिक गतिविधियाँ 7 जनवरी, 2015 से 31 दिसंबर, 2020 के बीच शुरू हुई थीं, लेकिन होटल में बार (Bar) की अनुपस्थिति के कारण पिछली योजना 2015 के तहत आवेदन नहीं कर सकीं।
- Back-translation: Eligible hotel units, whose commercial activities started between 7 January, 2015 and 31 December, 2020, but could not apply under the previous 2015 scheme due to absence of a bar in the hotel
- (judged clean; please confirm or correct)

**44. Bicycle Scheme (HBOCWWB)** (Eligibility; translated by Qwen (fallback))
- EN: 2. The registered worker should have a minimum of one-year regular membership.
- HI: 2. पंजीकृत कर्मचारी को न्यूनतम एक वर्ष की नियमित सदस्यता होनी चाहिए।
- Back-translation: 2. Registered employee must have a minimum of one year regular membership.
- (judged clean; please confirm or correct)

**47. Revised Education Scheme For Children Of Artisans/Weavers Of Handicrafts And Han** (Eligibility; translated by Qwen (fallback))
- EN: The applicant should not have availed benefits under the following schemes being implemented by the departments: Pre-Matric Scholarship Scheme; Post-Matric Scholarship Scheme; Prime Minister's Scholarship Scheme; Any other scheme. The applicant shall seek NOC from the concerned Zonal Educational Officer and Tehsil Social Welfare Officer.
- HI: आवेदक ने विभागों द्वारा लागू किए जा रहे निम्नलिखित योजनाओं के लाभ नहीं लिए होंगे: प्री-मैट्रिक छात्रवृत्ति योजना; पोस्ट-मैट्रिक छात्रवृत्ति योजना; प्रधानमंत्री छात्रवृत्ति योजना; कोई अन्य योजना। आवेदक को संबंधित ज़ोनल शिक्षा अधिकारी और तहसील सामाजिक कल्याण अधिकारी से NOC प्राप्त करना होगा।
- Back-translation: The applicant must not have benefited from the following schemes implemented by the departments: pre-matric scholarship scheme; post-matric scholarship scheme; Prime Minister scholarship scheme; any other scheme. The applicant must obtain NOC from the relevant zonal education officer and the tehsil social welfare officer.
- (judged clean; please confirm or correct)

**49. Personal Accident Assistance Scheme** (Title (as stored in the live database); translated by stored)
- EN: Personal Accident Assistance Scheme
- HI: व्यक्तिगत दुर्घटना सहायता योजना
- Back-translation: Personal Accident Assistance Plan
- (judged clean; please confirm or correct)

