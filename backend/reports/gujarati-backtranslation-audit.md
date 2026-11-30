# Gujarati back-translation audit: review sheet

Generated 2026-10-02. Nothing here is live: Gujarati is switched off.

## What was done
- 50 schemes drawn at random (fixed seed) from the 4,721 that have both eligibility and benefits text.
- For each: the title, up to the first 4 eligibility lines and up to the first 4 benefits lines (each 15-700 characters). Longer text (descriptions, application steps) was NOT audited.
- Forward translation: the real production translator (Qwen3.8-27B first for Gujarati, with gpt-oss-120b as backup, with the validators).
- Back-translation to English: gpt-oss-120b (gpt-oss-20b as backup) told to translate literally and not to fix anything.
- Judging: read by Claude against the English original, using both the Gujarati and the back-translation. Claude is not a certified Gujarati reader, so treat every verdict as a claim to check, and expect some subtle errors to have been missed.

## Your job (about 30 minutes)
For each item below, mark: **OK**, **small problem**, or **wrong meaning** (a reader could be misled). In the first two sections, say whether Claude's note is right. In the last section, say whether a line that looked fine to Claude really is.

## Section 1: 29 items judged WRONG MEANING

**1. Pradhan Mantri Mudra Yojana** (Eligibility)
- EN: Eligible borrowers
- GU: પાત્ર કિસાન
- Back-translation: Eligible farmer
- Problem (wrong-meaning): "Eligible borrowers" became "eligible farmer" (પાત્ર કિસાન)

**1. Pradhan Mantri Mudra Yojana** (Eligibility)
- EN: Partnership Firm.
- GU: સાહોદરિક સંસ્થા
- Back-translation: Commercial organization
- Problem (wrong-term): "Partnership Firm" became a garbled term (સાહોદરિક સંસ્થા, back-translates "commercial organization"); should be ભાગીદારી પેઢી

**3. Buffalo Entrepreneurship Development Scheme** (Title)
- EN: Buffalo Entrepreneurship Development Scheme
- GU: મોઢાની ઉદ્યોગસાહસિકતા વિકાસ યોજના
- Back-translation: Mouth entrepreneurship development scheme
- Problem (wrong-meaning): "Buffalo ... Scheme" became "Mouth (મોઢાની) ... Scheme"

**3. Buffalo Entrepreneurship Development Scheme** (Eligibility)
- EN: The applicant should purchase two Graded Murrah She Buffaloes, preferably in their 1st or 2nd lactation and yielding a minimum of 8 liters of milk per day.
- GU: અરજીદારે બે ગ્રેડેડ મુર્રાહ ગાયો ખરીદવી જોઈએ, જેમની 1st અથવા 2nd lactation હોવી જોઈએ અને જે દિવસમાં ઓછામાં ઓછા 8 લિટર દૂધ આપતી હોવી જોઈએ.
- Back-translation: Applicant should purchase two graded Murrah cows, which should be in 1st or 2nd lactation and which should give at least 8 liters of milk per day.
- Problem (wrong-meaning): "Murrah She Buffaloes" became cows (ગાયો)

**3. Buffalo Entrepreneurship Development Scheme** (Benefits)
- EN: 1st Phase After completion of the shed and purchase of 1st milch graded Murrah she Buffalo & completion of its insurance 50% of the subsidy amount ₹59,100/- ₹49,250/-
- GU: 1મી પ્રક્રિયા શેડની પૂર્ણતા અને 1મી દૂધ આપતી ગ્રેડેડ મુર્રાહ માદા હાથીની ખરીદી અને તેના વીમાની પૂર્ણતા પછી સબસિડી રકમનો 50% ₹59,100/- ₹49,250/-
- Back-translation: 1st process After completion of shed and purchase of 1st milk giving graded Murrah female elephant and its insurance completion, 50% of subsidy amount ₹59,100/- ₹49,250/-
- Problem (wrong-meaning): "she Buffalo" became "female ELEPHANT" (માદા હાથી) in subsidy-stage table

**3. Buffalo Entrepreneurship Development Scheme** (Benefits)
- EN: 2nd Phase After the purchase of 2nd milch graded Murrah she Buffalo & completion of its insurance-50% of the subsidy amount ₹59,100/- ₹49,250/-
- GU: 2મી પ્રક્રિયા 2મી દૂધ આપતી ગ્રેડેડ મુર્રાહ માદા હાથીની ખરીદી અને તેના વીમાની પૂર્ણતા પછી - સબસિડી રકમનો 50% ₹59,100/- ₹49,250/-
- Back-translation: 2nd process After purchase of 2nd milk giving graded Murrah female elephant and its insurance completion - 50% of subsidy amount ₹59,100/- ₹49,250/-
- Problem (wrong-meaning): same: female elephant

**4. Junior Merit (Class - 11 To 12)** (Benefits)
- EN: The number of scholarships will be awarded to 10,000 students (Boys & Girls in 50:50 ratio).
- GU: 10,000 વિદ્યાર્થીઓ (લોકો અને છોકરીઓ 50:50 ગુણોત્તરમાં) ને સ્કોલરશિપ આપવામાં આવશે.
- Back-translation: Scholarships will be given to 10,000 students (boys and girls in a 50:50 ratio).
- Problem (wrong-meaning): "Boys & Girls" became "people and girls" (લોકો અને છોકરીઓ)

**6. Scheme For Subsidy On Interest For Establishment Of 1 To 20 Milch Animal Farm Fo** (Title)
- EN: Scheme For Subsidy On Interest For Establishment Of 1 To 20 Milch Animal Farm For Scheduled Tribe
- GU: પ્રમાણિત જાતિ માટે ૧ થી ૨૦ દૂધ આપતા પશુઓની ખેડૂતી સ્થાપના માટે વ્યાજ પર સબસિડી માટેની યોજના
- Back-translation: Scheme for interest subsidy for establishing farming of animals giving 1 to 20 milk for the certified tribe
- Problem (official-term): "Scheduled Tribe" in a TITLE became "પ્રમાણિત જાતિ" (certified caste); no English rescue

**6. Scheme For Subsidy On Interest For Establishment Of 1 To 20 Milch Animal Farm Fo** (Benefits)
- EN: The beneficiary can purchase 1 to 20 Milch animals (Any dairy animal cow & buffalo) at a subsidized rate as per their need and capacity to maintain.
- GU: લાભાર્થી પોતાની જરૂરિયાત અને પાલન કરવાની ક્ષમતા મુજબ ૧ થી ૨૦ દૂધ આપતા પ્રાણીઓ (કોઈ પણ દૂધ આપતું પ્રાણી, ગાય અને બકરી) સબસિડીવાળા દરે ખરીદી શકે છે.
- Back-translation: The beneficiary can purchase animals giving 1 to 20 milk (any milk‑giving animal, cow and goat) at subsidized rates as per his/her need and capacity to keep.
- Problem (wrong-meaning): "cow & buffalo" became "cow and goat" (ગાય અને બકરી)

**16. To Provide Interest Subvention to Animal Husbandry of the State at the Rate of 4** (Title)
- EN: To Provide Interest Subvention to Animal Husbandry of the State at the Rate of 4% to the Beneficiaries Kisan Credit Card
- GU: રાજ્યના પશુપાલન ક્ષેત્રે લાભાર્થીઓને 4% દરે રસોઈ સબ્વેન્શન (રસોઈમાં છૂટ) પ્રદાન કરવા માટે કિસાન ક્રેડિટ કાર્ડ
- Back-translation: State's livestock sector beneficiaries to provide a 4% rate cooking subsidy (discount in cooking) via farmer credit card
- Problem (wrong-meaning): "Interest Subvention" became "COOKING subvention" (રસોઈ સબ્વેન્શન)

**16. To Provide Interest Subvention to Animal Husbandry of the State at the Rate of 4** (Benefits)
- EN: To provide interest subvention to animal husbandry of the state at the rate of 4% to the beneficiaries Kishan Credit Card. 4% interest subvention on timely repayment of short-term loan taken by animal husbandry up to ₹2,00,000/-. only once in a financial year
- GU: રાજ્યના પશુપાલનના લાભાર્થીઓને કિશાન ક્રેડિટ કાર્ડ પર 4% દરે વ્યાજ સબ્વેન્શન (વ્યાજમાં ઘટાડો) પ્રદાન કરવા. પશુપાલન દ્વારા લેવાયેલા ₹2,00,000/- સુધીના ટૂંકા ગાળાના લોનના સમયસર પુનઃપ્રતિપાદન પર 4% વ્યાજ સબ્વેન્શન. ફાળો વર્ષમાં ફક્ત એકવાર
- Back-translation: State's livestock beneficiaries to provide a 4% rate interest subsidy (interest reduction) on farmer credit card. 4% interest subsidy on timely repayment of short‑term loans up to ₹2,00,000/- taken by livestock. Contribution only once in a year
- Problem (unintelligible): key condition "timely repayment" rendered "સમયસર પુનઃપ્રતિપાદન" (not repayment); "financial year" lost, "ફાળો"

**20. Tenzing Norgay National Adventure Award** (Title)
- EN: Tenzing Norgay National Adventure Award
- GU: ટેન્ઝિંગ નોર્ગે રાષ્ટ્રીય સંકલ્પ પુરસ્કાર
- Back-translation: Tenzing Norgé National Commitment Award
- Problem (wrong-meaning): "Adventure" became "સંકલ્પ" (resolve/commitment) in the award's name

**20. Tenzing Norgay National Adventure Award** (Eligibility)
- EN: 1. Awards can be given in four categories namely, Land Adventure, Water (Sea) Adventure, Air Adventure, and Life Time Achievement for adventure activities on Land, Sea, and Air.
- GU: 1. પુરસ્કારો ચાર શ્રેણીઓમાં આપવામાં આવશે, જેમાં ભૂમિ સંકલ્પ, જળ (સમુદ્ર) સંકલ્પ, હવાઈ સંકલ્પ અને ભૂમિ, સમુદ્ર અને હવામાં સંકલ્પ પ્રવૃત્તિઓ માટે જીવન સમય સિદ્ધિનો સમાવેશ થાય છે.
- Back-translation: 1. Awards will be given in four categories, which include land commitment, water (sea) commitment, air commitment and lifetime achievement for land, sea and air commitment activities.
- Problem (wrong-meaning): award categories "Land/Water/Air Adventure" became "land/water/air resolve"

**20. Tenzing Norgay National Adventure Award** (Eligibility)
- EN: A person should have excellent performance and outstanding qualities of leadership, a sense of adventure discipline, and continuous achievement in one particular field of adventure viz. Land, Air, or Water (Sea).
- GU: એક વ્યક્તિએ સંકલ્પના એક ચોક્કસ ક્ષેત્રમાં, એટલે કે ભૂમિ, હવા અથવા જળ (સમુદ્ર)માં, ઉત્તમ પ્રદર્શન, નેતૃત્વની અસાધારણ ગુણવત્તાઓ, સંકલ્પની ભાવના અને સતત સિદ્ધિઓ હોવી જોઈએ.
- Back-translation: An individual must have excellent performance, extraordinary qualities of leadership, a spirit of commitment and continuous achievements in a specific field of commitment, that is land, air or water (sea).
- Problem (wrong-meaning): eligibility criterion "adventure" became "resolve/commitment" throughout

**21. Distribution of Rhizobium** (Eligibility)
- EN: The beneficiary should raise seed farms with Pulses crops.
- GU: લાભાર્થી દાણાના ખેતરોમાં ડાળિયાની પાકની ખેતી કરવી જોઈએ.
- Back-translation: Beneficiary should cultivate pulse crops in grain fields.
- Problem (wrong-meaning): "Pulses crops" as "ડાળિયા" (nonsense), crop condition lost

**22. Production of Tiatr in Villages/Urban Areas/Educational Institutions** (Benefits)
- EN: Financial Support: Tiatr Academy of Goa will provide financial support to the extent as fixed by Tiatr Academy of Goa towards various aspects: Direction, Live Band (with at least 2 blowing instruments), Outside Artistes, Stage Setting, Background Music, Costumes, Make-up, Light Effects.
- GU: વિગ્રહીય સહાય: ગોવાના ટિયાટર એકેડમી દ્વારા નિર્દેશન, લાઇવ બેન્ડ (ઓછામાં ઓછા 2 ફૂંકવાનાં સાધનો સાથે), બાહ્ય કલાકારો, સ્ટેજ સેટિંગ, બેકગ્રાઉન્ડ મ્યુઝિક, કોસ્ટ્યુમ્સ, મેક-અપ અને લાઇટ ઇફેક્ટ્સ જેવા વિવિધ પાસાંઓ માટે ટિયાટર એકેડમી દ્વારા નક્કી કરેલો વિગ્રહીય સહાય પ્રદાન કરવામાં આવશે.
- Back-translation: In-kind assistance: In-kind assistance as determined by the Goa Theater Academy will be provided for various aspects such as direction, live band (with at least 2 wind instruments), external artists, stage setting, background music, costumes, make-up and light effects.
- Problem (wrong-meaning): "Financial Support" as વિગ્રહીય સહાય (belligerent/war assistance)

**26. Assistance of Concentrate Feed for Pregnant Animals (Scheduled Caste Category)** (Title)
- EN: Assistance of Concentrate Feed for Pregnant Animals (Scheduled Caste Category)
- GU: ગર્ભવતી પશુઓ માટે સાંદ્રિત ફીડની સહાય (નિર્ધારિત જાતિ શ્રેણી)
- Back-translation: Concentrated feed assistance for pregnant animals (specified breed category)
- Problem (official-term): "(Scheduled Caste Category)" in title became "નિર્ધારિત જાતિ શ્રેણી" (specified caste/breed)

**27. NEC Stipend And Book Grant Scheme** (Title)
- EN: NEC Stipend And Book Grant Scheme
- GU: NEC સ્ટિપેન્ડ અને પુસ્તક ભાડા યોજના
- Back-translation: NEC stipend and book rent scheme
- Problem (wrong-meaning): "Book Grant" became "book RENT" (પુસ્તક ભાડા)

**35. Sathiyavanimuthu Ammaiyar Ninaivu Free Supply of Sewing Machine Scheme** (Title)
- EN: Sathiyavanimuthu Ammaiyar Ninaivu Free Supply of Sewing Machine Scheme
- GU: સાથિયાવનીમુથુ અમ્માયાર નિનાઈવ મફત ટાંકી મશીન પૂરવઠો યોજના
- Back-translation: Sathiyavanimuthu Ammayar ninaiw free tank machine supply scheme
- Problem (wrong-meaning): "Sewing Machine" in the TITLE became "tank machine" (ટાંકી મશીન)

**36. Pradhan Mantri Surakshit Matritva Abhiyan** (Eligibility)
- EN: The applicant must be a pregnant woman in her 2nd or 3rd trimester of pregnancy.
- GU: અરજીદારે ગર્ભાવસ્થાના 2 અથવા 3 મહિનામાં હોવું જોઈએ.
- Back-translation: Applicant should be in 2 or 3 months of pregnancy.
- Problem (wrong-meaning): "2nd or 3rd TRIMESTER of pregnancy" became "2 or 3 MONTHS of pregnancy"

**38. State Scholarship for Class 6th to 10th (Denotified, Nomadic and Semi-Nomadic )** (Title)
- EN: State Scholarship for Class 6th to 10th (Denotified, Nomadic and Semi-Nomadic )
- GU: શ્રેણી 6 થી 10 માટે રાજ્ય સ્તરીય સ્કોલરશિપ (દેનોટિફાઈડ, નામદાર અને અર્ધ-નામદાર)
- Back-translation: State-level scholarship for class 6 to 10 (denotified, named and semi-named)
- Problem (wrong-meaning): "Nomadic" in the TITLE became "નામદાર" (honourable/sir)

**38. State Scholarship for Class 6th to 10th (Denotified, Nomadic and Semi-Nomadic )** (Eligibility)
- EN: The applicant should be from a Denotified, Nomadic, and Semi-Nomadic Community.
- GU: અરજીદાર અપદેશિત, આદિવાસી અને અર્ધ-આદિવાસી સમુદાયનો હોવો જોઈએ.
- Back-translation: Applicant should be from the deprived, tribal and semi-tribal community.
- Problem (wrong-meaning): "Denotified, Nomadic, Semi-Nomadic" became "denotified, TRIBAL and semi-tribal"

**43. Financial Assistance for Purchase of Fuel (Petrol) to the Fishermen for Operatio** (Eligibility)
- EN: The applicant's fishing canoe should be registered under the Merchant Shipping Act, of 1958 and the rules framed there under.
- GU: અરજીદારની માછીમારીની કાનોએ 1958 ના મર્ચન્ટ શિપિંગ એક્ટ અને તેના હેઠળ બનાવવામાં આવેલા નિયમો હેઠળ નોંધાયેલી હોવી જોઈએ.
- Back-translation: Applicant's fishing licence must be registered under the 1958 Merchant Shipping Act and the rules made under it
- Problem (wrong-meaning): "fishing canoe" became "માછીમારીની કાનો" (unintelligible); condition about the registered boat lost

**49. Arun Pig Development Scheme** (Title)
- EN: Arun Pig Development Scheme
- GU: અરુણ સૂરિયા પાલન વિકાસ યોજના
- Back-translation: Arun Suria Palan Development Scheme
- Problem (wrong-meaning): "Pig" in the TITLE became "સૂરિયા" (unintelligible)

**49. Arun Pig Development Scheme** (Eligibility)
- EN: 2. Pig-rearing individual farmers/ Self Help Groups (SHGs), ones identified by the District Pig Development Committee are eligible to apply under the scheme.
- GU: 2. સૂર મેળવનારા વ્યક્તિગત ખેડૂતો/સ્વ-સહાય જૂથો (SHGs), જેઓ જિલ સૂર વિકાસ સમિતિ દ્વારા ઓળખવામાં આવ્યા છે, તેઓ આ યોજના હેઠળ અરજી કરવા માટે લાયક છે.
- Back-translation: 2. Individual farmers/self-help groups (SHGs) receiving SUR, who have been identified by the district SUR development committee, are eligible to apply under this scheme.
- Problem (wrong-meaning): "Pig-rearing farmers" became "farmers receiving SUR"; the district committee name garbled

**49. Arun Pig Development Scheme** (Benefits)
- EN: 4750 farmers will be given piggery subsidy (25% beneficiary contribution and 75% government contribution).
- GU: 4750 ખેડૂતોને ઘરેણી સબસિડી (25% લાભાર્થી ફાળો અને 75% સરકારી ફાળો) આપવામાં આવશે.
- Back-translation: 4750 farmers will be given housing subsidy (25% beneficiary contribution and 75% government contribution).
- Problem (wrong-meaning): "piggery subsidy" became "ઘરેણી" (jewellery) subsidy

**49. Arun Pig Development Scheme** (Benefits)
- EN: Piglets will be procured by the District Administration and handed over to the farmers after ensuring that a suitable sty was constructed by the selected farmer.
- GU: જિલ્લા પ્રશાસન દ્વારા ઘરેણીઓ ખરીદવામાં આવશે અને પસંદ કરાયેલા ખેડૂત દ્વારા યોગ્ય સ્ટાઈ (ઘરેણીનું ઘર) ની રચના થઈ ગઈ હોવાની ખાતરી પછી તે ખેડૂતોને સોંપવામાં આવશે.
- Back-translation: Houses will be purchased by the district administration and, after confirmation that the selected farmer has constructed an appropriate stai (house of the hut), they will be handed over to those farmers.
- Problem (wrong-meaning): "Piglets" became "ઘરેણીઓ" (jewellery) and are "purchased by the district"

**49. Arun Pig Development Scheme** (Benefits)
- EN: The sty should accommodate 5 piglets with a scope to accommodate a further 15 nos.
- GU: સ્ટાઈમાં 5 ઘરેણીઓ માટે જગ્યા હોવી જોઈએ અને વધુ 15 ઘરેણીઓ માટેની સુવિધા હોવી જોઈએ.
- Back-translation: The stai should have space for 5 houses and facilities for an additional 15 houses.
- Problem (wrong-meaning): "5 piglets" became "5 ઘરેણીઓ"

**49. Arun Pig Development Scheme** (Benefits)
- EN: 5 pig entrepreneurs will be selected per district and each will be given an assistance of 15 piglets per unit @₹1.5 Lakh (govt. share)
- GU: દરેક જિલ્લામાં 5 ઘરેણી ઉદ્યોગસાહસિકો પસંદ કરવામાં આવશે અને દરેકને દરેક એકમ માટે 15 ઘરેણીઓની સહાય @₹1.5 લાખ (સરકારી ફાળો) આપવામાં આવશે.
- Back-translation: In each district, 5 housing entrepreneurs will be selected and each will be given assistance for 15 houses per unit @ ₹1.5 lakh (government contribution).
- Problem (wrong-meaning): "pig entrepreneurs / 15 piglets" became "ઘરેણી ઉદ્યોગસાહસિકો / 15 ઘરેણીઓ"


## Section 2: 70 items judged SMALL PROBLEM (wording, terminology, grammar)

**1. Pradhan Mantri Mudra Yojana** (Eligibility)
- EN: Proprietary concern.
- GU: વ્યક્તિગત વેપારી
- Back-translation: Individual trader
- Problem (term): "Proprietary concern" became "individual trader"

**2. Dr. APJ Abdul Kalam Shramik Pravidhik Shiksha Sahaayata Yojana** (Eligibility)
- EN: The monthly salary (basic salary + dearness allowance) of the worker should not exceed ₹15,000/-.
- GU: કામદારની માસિક પગાર (મૂળભૂત પગાર + મહેંગાઈ ભાટા) ₹15,000/- થી વધુ ન હોવી જોઈએ.
- Back-translation: The worker's monthly salary (basic salary + inflation allowance) should not be more than ₹15,000/-.
- Problem (term): "dearness allowance" rendered "મહેંગાઈ ભાટા" (non-standard, typo of ભથ્થું)

**3. Buffalo Entrepreneurship Development Scheme** (Benefits)
- EN: Phase Time SC/ST/Women/PwD/ Transgender General
- GU: પ્રક્રિયા સમય SC/ST/સ્ત્રી/PwD/ટ્રાન્સજેન્ડર સામાન્ય
- Back-translation: Process Time SC/ST/woman/PwD/transgender General
- Problem (term): "Phase Time" became "process time"

**4. Junior Merit (Class - 11 To 12)** (Eligibility)
- EN: The Student must have passed HSC with 60% or more marks from an institution recognized by BSE Odisha, CBSE, ICSE, or Equivalent Boards, and pursuing regular Class XI courses of 10+2.
- GU: વિદ્યાર્થીએ BSE Odisha, CBSE, ICSE અથવા સમકક્ષ બોર્ડ દ્વારા માન્યતા પ્રાપ્ત સંસ્થામાંથી 60% અથવા તેથી વધુ ગુણો સાથે HSC પાસ કર્યું હોવું જોઈએ અને 10+2 ની નિયમિત Class XI ની અભ્યાસક્રમમાં અભ્યાસ કરતો હોવો જોઈએ.
- Back-translation: Student must have passed HSC with 60% or more marks from an institution recognized by BSE Odisha, CBSE, ICSE or an equivalent board and must be studying in the regular Class XI curriculum of 10+2.
- Problem (untranslated): "Class XI" left in English inside Gujarati sentence

**5. Coaching by Private Institutes for All India Services Civil Services Examination** (Eligibility)
- EN: The applicant should be from a Scheduled Tribe.
- GU: અરજીદાર સ્થાનિક જાતિ (Scheduled Tribe) માંથી હોવો જોઈએ.
- Back-translation: Applicant must be from local tribe (Scheduled Tribe)
- Problem (official-term): "Scheduled Tribe" rendered "સ્થાનિક જાતિ" (local tribe), English kept in brackets

**5. Coaching by Private Institutes for All India Services Civil Services Examination** (Benefits)
- EN: Coaching Fee up to ₹2,00,000/- or actual fee (whichever is less) paid directly to the empanelled coaching institute in Delhi.
- GU: દિલ્હીમાં સંલગ્ન કોચિંગ ઇન્સ્ટિટ્યૂટને સીધું ચૂકવવામાં આવતું કોચિંગ ફી ₹2,00,000/- અથવા વાસ્તવિક ફી (જે ઓછું હોય તે).
- Back-translation: Coaching fee payable directly to the affiliated coaching institute in Delhi ₹2,00,000/- or actual fee (whichever is lower)
- Problem (term): "empanelled" became "affiliated"

**6. Scheme For Subsidy On Interest For Establishment Of 1 To 20 Milch Animal Farm Fo** (Eligibility)
- EN: The applicant will be eligible for assistance only if he/she has obtained a loan for setting up the unit in the current financial year 2023-24 through a nationalized bank or a financial institution approved by the Reserve Bank of India.
- GU: અરજીદારને માત્ર ત્યારે જ સહાયકી માટે યોગ્ય ગણવામાં આવશે જો તેણે રાષ્ટ્રીયકરણ બેંક અથવા રિઝર્વ બેંક ઓફ ઇન્ડિયા દ્વારા મંજૂર કરાયેલ નાણાંકીય સંસ્થા દ્વારા વર્તમાન નાણાંકીય વર્ષ 2023-24 માં એકમ સ્થાપના માટે લોન મેળવી હોય.
- Back-translation: The applicant will be considered eligible for assistance only if he/she has obtained a loan for unit establishment in the current financial year 2023-24 from a financial institution approved by Nationalization Bank or Reserve Bank of India.
- Problem (term): "nationalized bank" became "nationalisation bank"

**7. Scheme of Extending Family Maintenance Grant to the Families of the Deceased Fam** (Title)
- EN: Scheme of Extending Family Maintenance Grant to the Families of the Deceased Famous Artists
- GU: મૃત પ્રખ્યાત કલાકારોના પરિવારોને પરિવાર જાળવણી ભાટા વિસ્તારવાની યોજના
- Back-translation: Dead famous artists' families family maintenance allowance expansion plan
- Problem (grammar): "ભાટા" typo, awkward

**8. Disability Aids and Appliances - Telangana** (Title)
- EN: Disability Aids and Appliances - Telangana
- GU: અપાહજ સહાયક સાધનો અને ઉપકરણો - તેલંગાના
- Back-translation: Disability aid tools and equipment - Telangana
- Problem (spelling): અપાહજ misspelt

**8. Disability Aids and Appliances - Telangana** (Eligibility)
- EN: The disablement must have occurred due to an accident at the worksite or anywhere.
- GU: અપાહજતા કામના સ્થળે અથવા કોઈ પણ સ્થળે ઘટનાને કારણે સર્જાવી હોવી જોઈએ.
- Back-translation: Should have been caused by an incident at the workplace or any place due to disability.
- Problem (grammar): garbled word order; accident became "incident"

**9. GEN-NEXT Support for Innovative Startups (GENESIS)** (Title)
- EN: GEN-NEXT Support for Innovative Startups (GENESIS)
- GU: જીન-નેક્સ્ટ નવીનતમ સ્ટાર્ટઅપ્સ માટે સહાય (જીનેસિસ)
- Back-translation: Gene-next assistance for latest startups (Genesis)
- Problem (term): "Innovative" became "latest" (નવીનતમ)

**9. GEN-NEXT Support for Innovative Startups (GENESIS)** (Eligibility)
- EN: The applicant should be an entity registered under Section 8 of the Companies Act; OR
- GU: અરજીદાર કંપનીઓ એક્ટ, 2013 ના વિભાગ 8 હેઠળ નોંધાયેલ સંસ્થા હોવી જોઈએ; અથવા
- Back-translation: Applicant must be an organization registered under Section 8 of the Companies Act, 2013; or
- Problem (added): added "2013" after "Companies Act" (not in source)

**9. GEN-NEXT Support for Innovative Startups (GENESIS)** (Benefits)
- EN: Investment Support:
- GU: નિવેશ સહાય:
- Back-translation: Investment assistance:
- Problem (term): "Investment" as નિવેશ (Hindi-style word)

**10. Grant of Stipend to Differently Abled Trainees** (Title)
- EN: Grant of Stipend to Differently Abled Trainees
- GU: વિવિધ અંગીય અપંગ તાલીમાર્થીઓને સહાય (સ્ટિપેન્ડ) ની આપવા
- Back-translation: Various physically disabled trainees to be given assistance (stipend)
- Problem (grammar): "વિવિધ અંગીય અપંગ ... ની આપવા" garbled

**10. Grant of Stipend to Differently Abled Trainees** (Eligibility)
- EN: The applicant should have undertaken a full-time vocational training course in any recognized vocational training centre, workshop, ITI, or any other institution sanctioned by the Central/State Government, local body, or voluntary organization.
- GU: અરજીદારે કેન્દ્ર/રાજ્ય સરકાર, સ્થાનિક સંસ્થા અથવા સ્વેચ્છા સંસ્થા દ્વારા મંજૂર કરવામાં આવેલા કોઈપણ માન્ય વ્યવસાયિક તાલીમ કેન્દ્ર, વર્કશોપ, ITI અથવા કોઈપણ અન્ય સંસ્થામાં સંપૂર્ણ સમય માટે વ્યવસાયિક તાલીમ કોર્સ પૂર્ણ કર્યો હોવો જોઈએ.
- Back-translation: Applicant must have completed a full‑time vocational training course at any valid vocational training centre, workshop, ITI or any other institution approved by central/state government, local body or voluntary organisation
- Problem (wrong-meaning): "undertaken" became "completed" (પૂર્ણ કર્યો)

**10. Grant of Stipend to Differently Abled Trainees** (Benefits)
- EN: A monthly stipend of ₹1,000/-.
- GU: દર મહિને ₹1,000/- ની સહાયક રકમ.
- Back-translation: Assistance amount of ₹1,000/- per month
- Problem (term): "stipend" became "assistance amount"

**11. Rajiv Gandhi Krishak Sathi Sahayta Yojana** (Title)
- EN: Rajiv Gandhi Krishak Sathi Sahayta Yojana
- GU: રાજીવ ગાંધી કૃષિ સાથી સહાયતા યોજના
- Back-translation: Rajiv Gandhi Krushi Saathi Assistance Scheme
- Problem (term): "Krishak" (farmer) became "કૃષિ" (agriculture)

**11. Rajiv Gandhi Krishak Sathi Sahayta Yojana** (Benefits)
- EN: Situation Relief fund
- GU: સ્થિતિ સહાય કિંમત
- Back-translation: Condition Assistance amount
- Problem (term): table heading garbled

**11. Rajiv Gandhi Krishak Sathi Sahayta Yojana** (Benefits)
- EN: By cutting off any part of both hands, both legs, or both eyes separately. ₹50,000/-
- GU: બંને હાથ, બંને પગ અથવા બંને આંખોમાંથી કોઈપણ એક ભાગ કાપી નાખવાની સ્થિતિમાં ₹50,000/-
- Back-translation: In the situation of cutting off any one part of both hands, both legs or both eyes ₹50,000/-
- Problem (wrong-meaning): ambiguous "any one part of both hands..." compared with the English

**12. Galvanizing Organic Bio-Agro Resources Dhan (GOBARdhan)** (Eligibility)
- EN: For Individual Household Model: Individual Households identified by the Gram Panchayats.
- GU: વ્યક્તિગત ઘરેલું મોડેલ માટે: ગ્રામ પંચાયત દ્વારા ઓળખાયેલા વ્યક્તિગત ઘરેલું.
- Back-translation: For individual household model: individual household identified by Gram Panchayat.
- Problem (term): "households" rendered ઘરેલું (domestic)

**12. Galvanizing Organic Bio-Agro Resources Dhan (GOBARdhan)** (Eligibility)
- EN: For Cluster Model: Cluster of Households identified by the Gram Panchayats, in association with Cooperatives, Milk Unions, Farmer Producer Organizations (FPOs), SHGs, CBOs developed under DAY-NRLM, Private entrepreneurs, etc. These households should have a minimum of 3 to 4 cattle.
- GU: ક્લસ્ટર મોડેલ માટે: ગ્રામ પંચાયત દ્વારા સહકારી સંસ્થાઓ, દૂધ સંઘો, ખેડૂત ઉત્પાદક સંસ્થાઓ (FPOs), DAY-NRLM હેઠળ વિકસાવવામાં આવેલી SHGs, CBOs, ખાનગી ઉદ્યોગપતિઓ, વગેરેના સહયોગમાં ઓળખાયેલા ઘરેલું ક્લસ્ટર. આ ઘરેલું પાસે ઓછામાં ઓછા 3 થી 4 પશુ હોવા જોઈએ.
- Back-translation: For cluster model: household cluster identified in cooperation with cooperative institutions, milk unions, farmer producer organizations (FPOs), SHGs developed under DAY-NRLM, CBOs, private entrepreneurs, etc., by Gram Panchayat. This household should have at least 3 to 4 animals.
- Problem (term): same

**12. Galvanizing Organic Bio-Agro Resources Dhan (GOBARdhan)** (Eligibility)
- EN: For Community Model: Households identified by the Gram Panchayats.
- GU: સમુદાય મોડેલ માટે: ગ્રામ પંચાયત દ્વારા ઓળખાયેલા ઘરેલું.
- Back-translation: For community model: household identified by Gram Panchayat.
- Problem (term): same

**13. Denture, Spectacles & Hearing Aid Scheme (P.B.O.C.W.W.B)** (Eligibility)
- EN: For Registration as a Building/ Construction Worker:
- GU: ભવન/નિર્માણ કારીગર તરીકે નોંધણી માટે:
- Back-translation: For registration as building/construction worker:
- Problem (term): "Building/Construction worker" as ભવન/નિર્માણ કારીગર (Hindi-style)

**13. Denture, Spectacles & Hearing Aid Scheme (P.B.O.C.W.W.B)** (Eligibility)
- EN: The applicant should be a Building/ Construction Worker (Unorganised Worker).
- GU: અરજીદાર ભવન/નિર્માણ કારીગર (અસંગઠિત કારીગર) હોવો જોઈએ.
- Back-translation: Applicant must be a building/construction worker (unorganized worker).
- Problem (term): same

**13. Denture, Spectacles & Hearing Aid Scheme (P.B.O.C.W.W.B)** (Benefits)
- EN: Denture: ₹5,000/-.
- GU: ડેન્ટલ (દાંત): ₹5,000/-.
- Back-translation: Dental (teeth): ₹5,000/-
- Problem (term): "Denture" became "dental (teeth)"

**13. Denture, Spectacles & Hearing Aid Scheme (P.B.O.C.W.W.B)** (Benefits)
- EN: Hearing Aid: ₹6,000/-.
- GU: શ્રવણસંકેતક: ₹6,000/-.
- Back-translation: Hearing aid: ₹6,000/-
- Problem (term): "Hearing Aid" as an obscure coined word શ્રવણસંકેતક

**13. Denture, Spectacles & Hearing Aid Scheme (P.B.O.C.W.W.B)** (Benefits)
- EN: Financial assistance under this scheme shall be granted on the recommendation of Govt. medical officer/Incharge of the E.S.I Dispensary.
- GU: આ યોજના હેઠળ આર્થિક સહાય સરકારી વૈદ્યિક અધિકારી / E.S.I ડિસ્પેન્સરીના અધિકારીની ભલામણ પર આપવામાં આવશે.
- Back-translation: Under this scheme financial assistance will be given on the recommendation of a government medical officer / E.S.I dispensary officer.
- Problem (term): "medical officer" as વૈદ્યિક અધિકારી

**14. Ex-Gratia Grant for Disability to Defence Forces Personnel** (Title)
- EN: Ex-Gratia Grant for Disability to Defence Forces Personnel
- GU: રક્ષા દળોના વ્યક્તિઓને અપાતા અપંગતા માટેના એક્સ-ગ્રેશિયા (Ex-Gratia) ભાગદાણ
- Back-translation: Ex-Gratia contribution for disability given to defence forces persons
- Problem (term): "Grant" rendered ભાગદાણ (garbled)

**14. Ex-Gratia Grant for Disability to Defence Forces Personnel** (Eligibility)
- EN: The applicant should be a disabled Defence Forces Personnel (Army, Navy, or Air Force) who became permanently disabled due to war, operational areas, terrorist activities, natural calamities, etc.
- GU: અરજીદાર સશસ્ત્ર દળોના (સેના, નૌસેના અથવા હવાઈ દળ) વિકલાંગ સભ્ય હોવો જોઈએ, જેને યુદ્ધ, કાર્યપ્રદેશો, આતંકવાદી પ્રવૃત્તિઓ, કુદરતી આફતો વગેરેને કારણે કાયમી વિકલાંગતા થઈ હોવી જોઈએ.
- Back-translation: Applicant should be a disabled member of the armed forces (army, navy or air force), who has become permanently disabled due to war, operational areas, terrorist activities, natural disasters, etc.
- Problem (term): "operational areas" as કાર્યપ્રદેશો (obscure)

**14. Ex-Gratia Grant for Disability to Defence Forces Personnel** (Eligibility)
- EN: The applicant should have been discharged from Defence Forces service due to the disability.
- GU: વિકલાંગતાને કારણે અરજીદારને સશસ્ત્ર દળોની સેવામાંથી છૂટ આપવામાં આવી હોવી જોઈએ.
- Back-translation: Due to disability the applicant should have been released from service of the armed forces.
- Problem (term): "discharged" as "given exemption" (છૂટ આપવામાં આવી)

**14. Ex-Gratia Grant for Disability to Defence Forces Personnel** (Benefits)
- EN: Ex-gratia grant to disabled defence force personnel as per their percentage of disability:
- GU: અપંગતાના ટકાવારી મુજબ અપંગ રક્ષક બળના કર્મચારીઓને એક્સ-ગ્રેશિયા ભાગવંટી:
- Back-translation: Ex-Gratia grant to disabled defence force employees according to disability percentage:
- Problem (term): "grant" as ભાગવંટી (means partition/sharing)

**15. Financial Assistance For Marriage (APB&OCWWB)** (Eligibility)
- EN: 2. The applicant must be employed in the Building and Other Construction works.
- GU: 2. અરજીદારે બિલ્ડિંગ એન્ડ ઓથર કન્સ્ટ્રક્શન વર્ક્સમાં નિયુક્ત હોવો જોઈએ.
- Back-translation: 2. Applicant must be employed in Building and Other Construction Works.
- Problem (term): "employed" as "appointed" (નિયુક્ત)

**15. Financial Assistance For Marriage (APB&OCWWB)** (Benefits)
- EN: 1. Under this scheme, the cash assistance of ₹10,000/- will be given to the registered workers.
- GU: 1. આ યોજના હેઠળ, નોંધાયેલા કારીગરોને ₹10,000/- ની રોકડ સહાય આપવામાં આવશે.
- Back-translation: 1. Under this scheme, registered craftsmen will be given cash assistance of ₹10,000/-.
- Problem (term): "workers" as "craftsmen"

**16. To Provide Interest Subvention to Animal Husbandry of the State at the Rate of 4** (Eligibility)
- EN: The applicant must have taken a short-term loan from any of the following during the financial year:
- GU: અરજીદારે નીચે મુજબના કોઈ એક સંસ્થામાંથી નાણાકીય વર્ષ દરમિયાન ટૂંકા ગાળાનો કિંમતી લોન લીધો હોવો જોઈએ:
- Back-translation: The applicant must have taken a short-term priced loan during the financial year from any one of the following institutions:
- Problem (term): "short-term loan" as "priced/valuable loan"

**16. To Provide Interest Subvention to Animal Husbandry of the State at the Rate of 4** (Eligibility)
- EN: Primary Agricultural Credit Cooperative Society
- GU: મુખ્ય કૃષિ ક્રેડિટ સહકારી સંઘ
- Back-translation: Main Agricultural Credit Cooperative Union
- Problem (official-term): "Primary Agricultural Credit Cooperative Society" as "Main ... Union"

**16. To Provide Interest Subvention to Animal Husbandry of the State at the Rate of 4** (Benefits)
- EN: Name of Component Standard of Assistance Minimum Time Limit (in Year) for Reclaiming Benefits)
- GU: ઘટકનું નામ સહાયકાંડ ફાયદાઓ પાછા મેળવવા માટે ન્યૂનતમ સમયમર્યાદા (વર્ષમાં)
- Back-translation: Component name Sub-component Minimum time limit to recover benefits (in years)
- Problem (term): table header garbled (સહાયકાંડ)

**17. Government Service Home - Tamil Nadu** (Eligibility)
- EN: The applicant's annual income should not exceed ₹ 72,000/- (not applicable for differently abled).
- GU: અરજીદારની વાર્ષિક આવક ₹ 72,000/- થી વધુ ન હોવી જોઈએ (વિવિધ અંગીય અપંગો માટે લાગુ પડતું નથી).
- Back-translation: Applicant's annual income should not be more than ₹ 72,000/- (not applicable for various physical disabilities).
- Problem (term): "differently abled" as વિવિધ અંગીય અપંગો

**17. Government Service Home - Tamil Nadu** (Benefits)
- EN: The beneficiary is provided accommodation, Food, Education, Vocational training, Free supply of textbooks, notebooks, uniforms, chappals, and sanitary napkins.
- GU: લાભાર્થીને આવાસ, ખોરાક, શિક્ષણ, વ્યવસાયિક તાલીમ, મફતમાં પાઠ્યપુસ્તકો, નોટબુક, યુનિફોર્મ, ચપ્પલ અને સેનિટરી નેપકિન પૂરવા કરવામાં આવે છે.
- Back-translation: Beneficiary is provided with housing, food, education, vocational training, free textbooks, notebook, uniform, slippers and sanitary napkin.
- Problem (grammar): garbled verb (પૂરવા કરવામાં આવે છે)

**18. Funeral Assistance Scheme (PBAOCWWB)** (Eligibility)
- EN: The applicant should be the nominee/dependent of the deceased Construction Worker.
- GU: અરજીદાર મૃતક નિર્માણ કારીગરનો નિયુક્ત વારસદાર/આધારિત વ્યક્તિ હોવો જોઈએ.
- Back-translation: Applicant must be the appointed heir/dependent person of the deceased construction worker.
- Problem (term): "nominee" as "appointed heir"

**19. PMMSY: Inputs for Saline /Alkaline Water Aquaculture - Haryana** (Title)
- EN: PMMSY: Inputs for Saline /Alkaline Water Aquaculture - Haryana
- GU: પીએમએમએસવાય: લવણીય/ક્ષારીય પાણીમાં માછીમારી માટેના ઇનપુટ્સ - હરિયાણા
- Back-translation: PMMSY: Inputs for fishing in brackish/alkaline water - Haryana
- Problem (term): "aquaculture" as "fishing"

**19. PMMSY: Inputs for Saline /Alkaline Water Aquaculture - Haryana** (Eligibility)
- EN: The applicant must ensure the ponds/tanks are fully ready for fish or shrimp culture before claiming input cost assistance.
- GU: ઇનપુટ કોસ્ટ સહાય માંગતા પહેલાં અરજીદારે ખાતરી કરવી પડશે કે તળાવો/પાણીના ટાંકીઓ માછીમારી અથવા ચીંટાડાની સંવર્ધના માટે સંપૂર્ણ રીતે તૈયાર છે.
- Back-translation: Before demanding input cost assistance, the applicant must ensure that ponds/water tanks are fully prepared for fishing or aquaculture.
- Problem (term): "shrimp culture" as ચીંટાડા

**20. Tenzing Norgay National Adventure Award** (Eligibility)
- EN: 3. The Ministry may increase the number of awards in a particular year for specific reasons recorded in writing and with the approval of the Minister of Youth Affairs and Sports.
- GU: 3. યુવાન કાર્યો અને खेलો મંત્રાલય લેખિતમાં નોંધાયેલા ચોક્કસ કારણોસર અને યુવાન કાર્યો અને खेलો મંત્રીની મંજૂરી સાથે ચોક્કસ વર્ષમાં પુરસ્કારોની સંખ્યા વધારી શકે છે.
- Back-translation: 3. The Ministry of Youth Affairs and Sports can increase the number of awards in a particular year for specific reasons recorded in writing and with the approval of the Minister of Youth Affairs and Sports.
- Problem (script-leak): ministry name garbled and Devanagari (खेलो) inside Gujarati text

**20. Tenzing Norgay National Adventure Award** (Benefits)
- EN: The award consists of a bronze statuette, a certificate, a blazer with a silken tie/a saree, and award money of ₹ 15,00,000. The Awards are presented to the winners along with Arjuna Awards by the Government of India.
- GU: આ પુરસ્કારમાં ઓરિંજ (Bronze) પ્રતિમા, પ્રમાણપત્ર, સિલ્કનું ટાઇ/સાડી સાથે બ્લેઝર અને ₹ 15,00,000 નો પુરસ્કાર રકમનો સમાવેશ થાય છે. ભારત સરકાર દ્વારા વિજેતાઓને અર્જુન પુરસ્કારો સાથે આ પુરસ્કારો પ્રદાન કરવામાં આવશે.
- Back-translation: This award includes an orange (Bronze) statue, certificate, silk tie/sari with blazer and a prize amount of ₹15,00,000. These awards will be presented to winners by the Government of India along with Arjun awards.
- Problem (term): "bronze" transliterated as ઓરિંજ (orange)

**20. Tenzing Norgay National Adventure Award** (Benefits)
- EN: The Status of the Award will be the same as the Arjuna Awards conferred in the field of Sports by the Ministry of Youth Affairs and Sports.'
- GU: યુવા વ્યવહાર અને खेल મંત્રાલય દ્વારા खेल ક્ષેત્રમાં અર્જુન પુરસ્કારોને સમાન સ્થિતિ આ પુરસ્કારને મળશે.
- Back-translation: The award will receive a status equivalent to Arjun awards in the sports field by the Ministry of Youth Affairs and Sports.
- Problem (script-leak): Devanagari (खेल) inside Gujarati text, ministry name garbled

**20. Tenzing Norgay National Adventure Award** (Benefits)
- EN: The Awardees will be reimbursed to and fro airfare (economy class) and such other fare of conveyance as relevant in the journey through the shortest route from his/her place of stay to the place of the award ceremony and back subject to production of the original boarding passes/ Tickets etc. along with duly filled in proforma. Awardees would be given reimbursement for AC 1-tier rail journey if opted.
- GU: પુરસ્કાર પ્રાપ્તિ કરનારો વ્યક્તિ તેમના રહેઠાણના સ્થળથી પુરસ્કાર સમારોહના સ્થળ સુધી અને પાછા, સૌથી ટૂંકા રસ્તા દ્વારા સફર માટે અર્થપૂર્ણ હવાઈ યાત્રા (ઈકોનોમી ક્લાસ) અને અન્ય વહીવટી ખર્ચની ભરપાઈ કરવામાં આવશે, જો કે મૂળ બોર્ડિંગ પાસ/ટિકટ વગેરે સાથે યોગ્ય રીતે ભરેલો પ્રોફોર્મા સબમિટ કરવો પડશે. જો પુરસ્કાર પ્રાપ્તિ કરનારે AC 1-ટિયર રેલ્વે યાત્રા પસંદ કરે, તો તેની ભરપાઈ પણ કરવામાં આવશે.
- Back-translation: The award recipient will be reimbursed for a reasonable air travel (economy class) and other administrative expenses for the journey from their place of residence to the award ceremony venue and back by the shortest route, provided a properly filled proforma is submitted with the original boarding pass/ticket etc. If the award recipient chooses an AC 1-tier railway travel, its reimbursement will also be made.
- Problem (term): "reimbursed airfare" as "meaningful air travel"; "to and fro" lost

**23. Investment Promotion Scheme (IPS) for Thrust Sectors: Scheme For Marine Products** (Benefits)
- EN: Credit Linked Interest Subsidy: 60% per annum limited to maximum of ₹50,00,000/- per annum for 5 years OR, for the period of repayment of loan whichever is earlier.
- GU: ક્રેડિટ લિંકેડ ઇન્ટરેસ્ટ સબસિડી: વાર્ષિક 60% દર, જે વાર્ષિક મહત્તમ ₹50,00,000/- સુધી મર્યાદિત છે, 5 વર્ષ માટે અથવા, લોનની પુનઃપ્રતિભૂતિની ગાળી, જેમાંથી જે વહેલું હોય તેટલા સમય માટે.
- Back-translation: Credit linked interest subsidy: annual 60% rate, which is limited to a maximum of ₹50,00,000/- per year, for 5 years or until loan repayment, whichever is earlier.
- Problem (term): "period of repayment of loan" garbled

**25. Mukhyamantri Aarthik Kalyan Yojana** (Eligibility)
- EN: The applicant should not be a defaulter/insolvent defaulter of any nationalized bank/financial institution/cooperative bank.
- GU: અરજીદાર કોઈપણ રાષ્ટ્રીયકરણ બેંક/વિગ્રહીય સંસ્થા/સહકારી બેંકનો ડિફોલ્ટર/અપાહાર્ય ડિફોલ્ટર ન હોવો જોઈએ.
- Back-translation: Applicant must not be a defaulter / non‑performing defaulter of any nationalized bank / non‑banking financial institution / cooperative bank.
- Problem (term): "insolvent defaulter" and "financial institution" garbled (અપાહાર્ય, વિગ્રહીય)

**26. Assistance of Concentrate Feed for Pregnant Animals (Scheduled Caste Category)** (Eligibility)
- EN: The animal/ cattle should be in the last trimester of pregnancy.
- GU: પશુ/ગાય અંતિમ ત્રિમાસિક ગર્ભાવસ્થામાં હોવી જોઈએ.
- Back-translation: Animal/cow must be in the final trimester of pregnancy.
- Problem (term): "animal/cattle" narrowed to cow

**26. Assistance of Concentrate Feed for Pregnant Animals (Scheduled Caste Category)** (Benefits)
- EN: Name of Component Standard of assistance Remarks Minimum Time Limit (in Years) for Reclaiming Benefits
- GU: ઘટકનું નામ સહાયની માપદંડ ટિપ્પણી ફાયદાઓ પાછા મેળવવા માટેની ન્યૂનતમ સમયમર્યાદા (વર્ષોમાં)
- Back-translation: Component name Assistance criteria Comment Minimum time limit to recover benefits (in years)
- Problem (term): table header garbled

**27. NEC Stipend And Book Grant Scheme** (Eligibility)
- EN: The applicant should have secured a minimum of 60% marks in the last qualifying examination if belonging to the ST category.
- GU: જો અરજીદાર ST શ્રેણીનો હોય, તો તેણે છેલ્લા પાત્રતા માટેના પરીક્ષણમાં ઓછામાં ઓછા 60% ગુણ મેળવ્યા હોવા જોઈએ.
- Back-translation: If applicant is of ST category, then he/she must have obtained at least 60% marks in the last eligibility test.
- Problem (term): "qualifying examination" as "eligibility test"

**27. NEC Stipend And Book Grant Scheme** (Eligibility)
- EN: The applicant should have secured a minimum of 75% marks in the last qualifying examination if belonging to the General category.
- GU: જો અરજીદાર સામાન્ય શ્રેણીનો હોય, તો તેણે છેલ્લા પાત્રતા માટેના પરીક્ષણમાં ઓછામાં ઓછા 75% ગુણ મેળવ્યા હોવા જોઈએ.
- Back-translation: If applicant is of general category, then he/she must have obtained at least 75% marks in the last eligibility test.
- Problem (term): same

**27. NEC Stipend And Book Grant Scheme** (Benefits)
- EN: The selected students will receive stipends and book grants for studies in India only.
- GU: પસંદ કરવામાં આવેલા વિદ્યાર્થીઓને ફક્ત ભારતમાં અભ્યાસ માટે સ્ટિપેન્ડ અને પુસ્તકો માટેની ભાડવો (બુક ગ્રાન્ટ્સ) મળશે.
- Back-translation: Selected students will receive only stipend and book rent (book grants) for study in India.
- Problem (term): "book grants" shown as "book rent (book grants)"

**30. Community Food Processing Centre** (Benefits)
- EN: Training: The Community Food Processing Centre provides training in fruit and vegetable processing for 10 days in urban areas and 15 days in rural areas.
- GU: શિક્ષણ: સમુદાયીય ખોરાક પ્રક્રિયા કેન્દ્ર શહેરી વિસ્તારોમાં 10 દિવસ અને ગ્રામીણ વિસ્તારોમાં 15 દિવસ માટે ફળો અને શાકભાજીની પ્રક્રિયા માટે તાલીમ પ્રદાન કરે છે.
- Back-translation: Education: The community food processing centre provides training for fruit and vegetable processing for 10 days in urban areas and 15 days in rural areas.
- Problem (term): "Training" as "શિક્ષણ" (education)

**33. D. D. Kosambi Research Fellowship Scheme** (Eligibility)
- EN: The fellowship shall be awarded to any scholar only once in his lifetime under each category.
- GU: દરેક શ્રેણી હેઠળ, ફેલોશિપ કોઈપણ વિદ્વાસને તેના જીવનકાળમાં ફક્ત એક જ વાર આપવામાં આવશે.
- Back-translation: Under each category, the fellowship will be given to any scholar only once in his/her lifetime.
- Problem (spelling): "scholar" misspelt (વિદ્વાસ)

**37. Backward Classes Foreign Study Scholarship Scheme** (Title)
- EN: Backward Classes Foreign Study Scholarship Scheme
- GU: પાછળ પડેલા વર્ગોની વિદેશી અભ્યાસ સ્કોલરશિપ યોજના
- Back-translation: Foreign study scholarship scheme for lagging classes
- Problem (official-term): "Backward Classes" as "lagging classes" (પાછળ પડેલા વર્ગો)

**37. Backward Classes Foreign Study Scholarship Scheme** (Eligibility)
- EN: The applicant should be a student with first class or 60% marks (or equivalent grade) in the previous examination.
- GU: અરજીદારે પાછલા પરીક્ષામાં પ્રથમ શ્રેણી અથવા 60% નાંક (અથવા સમકક્ષ ગ્રેડ) મેળવેલા હોવા જોઈએ.
- Back-translation: Applicant must have obtained first class or 60% marks (or equivalent grade) in the previous exam.
- Problem (spelling): "marks" as નાંક (typo)

**37. Backward Classes Foreign Study Scholarship Scheme** (Benefits)
- EN: To provide financial assistance to students belonging to the backward class.
- GU: પાછળ પડેલા વર્ગના વિદ્યાર્થીઓને આર્થિક સહાય પૂરી પાડવા માટે.
- Back-translation: To provide financial assistance to students of lagging classes.
- Problem (official-term): same "lagging classes"

**38. State Scholarship for Class 6th to 10th (Denotified, Nomadic and Semi-Nomadic )** (Benefits)
- EN: For Classes 6th to 8th
- GU: શ્રેણી ૬ થી ૮ માટે
- Back-translation: For class 6 to 8
- Problem (term): "Classes 6th to 8th" as શ્રેણી (series/category) not ધોરણ

**38. State Scholarship for Class 6th to 10th (Denotified, Nomadic and Semi-Nomadic )** (Benefits)
- EN: For Classes 9th to 10th
- GU: શ્રેણી ૯ થી ૧૦ માટે
- Back-translation: For class 9 to 10
- Problem (term): same

**41. PRL's Vikram Sarabhai Postdoctoral Fellowship (VISHWAS)** (Benefits)
- EN: Duration: Maximum of 2 years (subject to successful annual reviews). It may be extended for 1 additional year based on justification and approval.
- GU: કાલમ: વધુમાં વધુ 2 વર્ષ (સફળ વાર્ષિક સમીક્ષાઓને આધીન). સમજૂતી અને મંજૂરીના આધારે 1 વધારાના વર્ષ માટે વિસ્તારી શકાય છે.
- Back-translation: Tenure: maximum 2 years (subject to successful annual reviews). Can be extended for 1 additional year based on understanding and approval.
- Problem (term): "Duration" as કાલમ; "justification" as "understanding"

**42. The West Bengal Incentive Scheme: Interest Subsidy on Term Loan** (Title)
- EN: The West Bengal Incentive Scheme: Interest Subsidy on Term Loan
- GU: પશ્ચિમ બંગાળ પ્રોત્સાહન યોજના: કાલમ લોન પર વ્યાજ સબસિડી
- Back-translation: West Bengal Incentive Scheme: Interest subsidy on term loan
- Problem (term): "Term Loan" as કાલમ લોન (garbled)

**42. The West Bengal Incentive Scheme: Interest Subsidy on Term Loan** (Eligibility)
- EN: The project should be covered by a detailed feasibility report/project prepared for the purpose.
- GU: પ્રોજેક્ટ માટે તૈયાર કરવામાં આવેલા વિગતવાર સંભવિતતા અહેવાલ/પ્રોજેક્ટ હેઠળ આવવો જોઈએ.
- Back-translation: A detailed feasibility report/project prepared for the project must be submitted.
- Problem (grammar): garbled "covered by a feasibility report"

**42. The West Bengal Incentive Scheme: Interest Subsidy on Term Loan** (Benefits)
- EN: Note: The interest subsidy will be payable annually subject to submission of statement or certificate by the lending bank/financial institution to prove that the unit has paid the due interest to the institution on the due dates. The subsidy shall, however, not be paid in respect of term loans availed for second-hand plant and machinery or hire-purchase equipment.
- GU: નોંધ: રોકાણ બેંક/વિનાયિક સંસ્થા દ્વારા એકમે નિર્ધારિત તારીખે સંસ્થાને નિર્ધારિત વ્યાજ ચૂકવ્યું છે તે સાબિત કરવા માટે વિગતો અથવા પ્રમાણપત્ર સબમિટ કરવાની શરતે વ્યાજ સબસિડી વાર્ષિક રૂપે ચૂકવવામાં આવશે. જોકે, બીજા હાથની મશીનરી અથવા હાયર-પર્ચેસ સાધનો માટે લેવાયેલા ટર્મ લોન માટે સબસિડી ચૂકવવામાં આવશે નહીં.
- Back-translation: Note: Interest subsidy will be paid annually subject to submission of details or certificate proving that the investment bank/financial institution has paid the specified interest to the unit on the prescribed date. However, subsidy will not be paid for term loans taken for second-hand machinery or hire-purchase equipment.
- Problem (term): "lending bank" as "investment bank"; "financial institution" garbled

**44. Bicycle Scheme (HBOCWWB)** (Benefits)
- EN: 1. The registered worker will be provided ₹3000/- for the purchase of the bicycle.
- GU: 1. નોંધાયેલા કારીગરને સાયકલ ખરીદવા માટે ₹3000/- ની રકમ પ્રદાન કરવામાં આવશે.
- Back-translation: 1. The registered artisan will be provided an amount of ₹3000/- to purchase a bicycle.
- Problem (term): "registered worker" as "registered craftsman"

**46. Janani Sahayogi Yojana** (Benefits)
- EN: Free delivery services (both normal and cesarean) for pregnant women belonging to BPL families.
- GU: BPL પરિવારોમાંથી આવતા ગર્ભવતી મહિલાઓ માટે મફત ડિલિવરી સેવાઓ (સામાન્ય અને સિઝર).
- Back-translation: Free delivery services (normal and cesarean) for pregnant women coming from BPL families.
- Problem (term): "cesarean" as "સિઝર"

**47. Scheme for Marketing Organisations** (Benefits)
- EN: Financial assistance is provided for the purpose of setting up new sales outlets or undertaking renovation and expansion of existing outlets for marketing Village and Small Industries (VSI) Products.
- GU: ગ્રામીણ અને નાના ઉદ્યોગો (VSI) ના ઉત્પાદનોના વેચાણ માટે નવા વેચાણ કેન્દ્રો સ્થાપવા અથવા અસ્તિત્વમાં રહેલા કેન્દ્રોનું પુનઃરચના અને વિસ્તરણ કરવાની હેતુસાધન તરીકે આર્થિક સહાય પ્રદાન કરવામાં આવે છે.
- Back-translation: Financial assistance is provided as a means to establish new sales centers or to restructure and expand existing centers for the sale of products of Rural and Small Industries (VSI).
- Problem (term): "renovation" as "restructuring"

**48. Revised Education Scheme For Children Of Artisans/Weavers Of Handicrafts And Han** (Title)
- EN: Revised Education Scheme For Children Of Artisans/Weavers Of Handicrafts And Handloom Departments
- GU: હસ્તકલા અને હસ્તવેલણ વિભાગોના કારીગરો/વેલણકારોના બાળકો માટે સુધારેલું શૈક્ષણિક યોજન
- Back-translation: Revised educational scheme for children of artisans/weavers of the Handicrafts and Handloom departments
- Problem (term): "Handloom" and "Weavers" garbled in the title (હસ્તવેલણ, વેલણકારો)

**48. Revised Education Scheme For Children Of Artisans/Weavers Of Handicrafts And Han** (Eligibility)
- EN: The parent should be registered with the Handicrafts and Handloom Departments having valid registration car/certificate.
- GU: માતા-પિતા હસ્તકલા અને હસ્તવણા વિભાગોમાં નોંધાયેલા હોવા જોઈએ અને તેમ પાસે માન્ય નોંધણી કાર્ડ/પ્રમાણપત્ર હોવું જોઈએ.
- Back-translation: Parents should be registered in the Handicrafts and Handloom departments and they must have a valid registration card/certificate
- Problem (term): "Handloom" garbled again, typo "તેમ પાસે"

**50. Personal Accident Assistance Scheme** (Eligibility)
- EN: The applicant must be at least 18 years of age to be eligible to claim compensation.
- GU: પરિહાર માંગવા માટે અરજીદારની ઉંમર ઓછામાં ઓછી 18 વર્ષ હોવી જોઈએ.
- Back-translation: To claim relief, applicant's age must be at least 18 years.
- Problem (term): "compensation" as "પરિહાર"

**50. Personal Accident Assistance Scheme** (Benefits)
- EN: Under the Mandi Act of Uttarakhand, farmers, agricultural labourers, and Mandi labourers working in Mandi areas regulated by the state, who are engaged in agricultural activities or the operation of agricultural equipment such as power equipment, digging or deepening wells and ponds for irrigation, using tractors for threshing or transporting produce, or performing other fieldwork are covered under the scheme operated by the Mandi Marketing Board through Mandi Committees. In case of physical injury or death resulting from an accident, the scheme provides them with compensation.
- GU: ઉત્તરાખંડ મંડી એક્ટ હેઠળ, રાજ્ય દ્વારા નિયંત્રિત મંડી વિસ્તારોમાં કૃષિ પ્રવૃત્તિઓ અથવા પાવર સાધનો, સિંચાઈ માટે કૂવા કે તળાવો ખોદવા કે ઊંડા કરવા, પાકની પીકારી અથવા વહન માટે ટ્રેક્ટરોનો ઉપયોગ કરવો, અથવા અન્ય ક્ષેત્રીય કામો જેવા કૃષિ સાધનોની ચાલવું જેવા કાર્યોમાં સંલગ્ન ખેડૂતો, કૃષિ મજૂરો અને મંડી મજૂરો મંડી માર્કેટિંગ બોર્ડ દ્વારા મંડી કમિટીઓ દ્વારા સંચાલિત યોજના હેઠળ આવે છે. દુર્ઘટનાને કારણે શારીરિક ઇજા કે મૃત્યુ થવાની સ્થિતિમાં, યોજના તેમને પડતર ચૂકવે છે.
- Back-translation: Under the Uttarakhanda Mandi Act, farmers, agricultural labourers and mandi labourers involved in agricultural activities or power equipment, digging or deepening wells or ponds for irrigation, using tractors for crop drinking or transport, or other field works such as operating agricultural equipment in mandi areas controlled by the state, come under the scheme operated by mandi committees of the Mandi Marketing Board. In case of physical injury or death due to an accident, the scheme pays them compensation.
- Problem (grammar): garbled farm-activity list ("crop drinking" / પીકારી)


## Section 3: 25 random items judged CLEAN (control sample)

**1. Pradhan Mantri Mudra Yojana** (Title)
- EN: Pradhan Mantri Mudra Yojana
- GU: પ્રધાનમંત્રી મુદ્રા યોજના
- Back-translation: Prime Minister Currency Scheme
- (judged clean; please confirm or correct)

**1. Pradhan Mantri Mudra Yojana** (Eligibility)
- EN: Private Ltd. Company.
- GU: પ્રાઇવેટ લિમિટેડ કંપની
- Back-translation: Private limited company
- (judged clean; please confirm or correct)

**5. Coaching by Private Institutes for All India Services Civil Services Examination** (Benefits)
- EN: Monthly Stipend of ₹12,500/- for up to 18 months, based on attendance.
- GU: હાજરીના આધારે 18 મહિના સુધી માસિક ₹12,500/- ની સ્ટિપેન્ડ.
- Back-translation: Monthly stipend of ₹12,500/- for up to 18 months based on attendance
- (judged clean; please confirm or correct)

**7. Scheme of Extending Family Maintenance Grant to the Families of the Deceased Fam** (Eligibility)
- EN: The benefit of the scheme will be given only on the death of the famous artist.
- GU: પ્રખ્યાત કલાકારના મૃત્યુના કિસ્સામાં જ આ યોજનાનો લાભ આપવામાં આવશે.
- Back-translation: Benefit of this plan will be given only in case of death of a famous artist
- (judged clean; please confirm or correct)

**8. Disability Aids and Appliances - Telangana** (Benefits)
- EN: Free distribution of artificial limbs, wheelchairs/tricycles, and fabricated appliances.
- GU: કૃત્રિમ અંગો, વ્હીલચેર/ટ્રાઇસાઇકલ અને બનાવેલા સાધનોનું મફત વિતરણ.
- Back-translation: Free distribution of artificial limbs, wheelchair/tricycle and manufactured tools.
- (judged clean; please confirm or correct)

**9. GEN-NEXT Support for Innovative Startups (GENESIS)** (Eligibility)
- EN: Eligibility for Implementing Agencies (IAs):
- GU: અમલ કરતી એજન્સીઓ (IAs) માટે લાયકાત:
- Back-translation: Eligibility for implementing agencies (IAs):
- (judged clean; please confirm or correct)

**11. Rajiv Gandhi Krishak Sathi Sahayta Yojana** (Benefits)
- EN: In case of death in an accident ₹2,00,000/-.
- GU: દુર્ઘટનામાં મૃત્યુ થવાની સ્થિતિમાં ₹2,00,000/-
- Back-translation: In case of death in an accident ₹2,00,000/-
- (judged clean; please confirm or correct)

**12. Galvanizing Organic Bio-Agro Resources Dhan (GOBARdhan)** (Benefits)
- EN: Helps in generating organic manure which enhances agriculture and farm productivity.
- GU: જૈવિક ખાતર ઉત્પન્ન કરવામાં મદદ કરે છે, જે ખેતી અને ખેત ઉત્પાદકતાને વધારે છે.
- Back-translation: Helps in producing organic fertilizer, which increases farming and crop productivity.
- (judged clean; please confirm or correct)

**14. Ex-Gratia Grant for Disability to Defence Forces Personnel** (Benefits)
- EN: Disability 75% and above: ₹35,00,000/-
- GU: અપંગતા 75% અને તેથી વધુ: ₹35,00,000/-
- Back-translation: Disability 75% and above: ₹35,00,000/-
- (judged clean; please confirm or correct)

**17. Government Service Home - Tamil Nadu** (Eligibility)
- EN: The age of the applicant should be between 14 to 45 years.
- GU: અરજીદારની ઉંમર 14 થી 45 વર્ષ વચ્ચે હોવી જોઈએ.
- Back-translation: Applicant's age should be between 14 and 45 years.
- (judged clean; please confirm or correct)

**20. Tenzing Norgay National Adventure Award** (Benefits)
- EN: The Awards will be presented to the winners along with Arjuna Awards by the Government of India.
- GU: ભારત સરકાર દ્વારા વિજેતાઓને અર્જુન પુરસ્કારો સાથે આ પુરસ્કારો પ્રદાન કરવામાં આવશે.
- Back-translation: These awards will be presented to winners by the Government of India along with Arjun awards.
- (judged clean; please confirm or correct)

**21. Distribution of Rhizobium** (Title)
- EN: Distribution of Rhizobium
- GU: રિઝોબિયમનું વિતરણ
- Back-translation: Distribution of Rizobium
- (judged clean; please confirm or correct)

**22. Production of Tiatr in Villages/Urban Areas/Educational Institutions** (Title)
- EN: Production of Tiatr in Villages/Urban Areas/Educational Institutions
- GU: ગામો/શહેરી વિસ્તારો/શૈક્ષણિક સંસ્થાઓમાં તિયતરનું ઉત્પાદન
- Back-translation: Production of theater in villages/urban areas/educational institutions
- (judged clean; please confirm or correct)

**29. USERC Establishment and Operation of Entrepreneurship Development Centers** (Eligibility)
- EN: All students, women, and general public in Uttarakhand will be eligible to receive the training.
- GU: ઉત્તરાખંડમાં બધા વિદ્યાર્થીઓ, મહિલાઓ અને સામાન્ય જનતાને તાલીમ મેળવવા માટે લાયક હશે.
- Back-translation: In Uttarakhanda all students, women and general public will be eligible to receive training
- (judged clean; please confirm or correct)

**30. Community Food Processing Centre** (Title)
- EN: Community Food Processing Centre
- GU: સમુદાયીય ખોરાક પ્રોસેસિંગ કેન્દ્ર
- Back-translation: Community food processing centre
- (judged clean; please confirm or correct)

**30. Community Food Processing Centre** (Benefits)
- EN: Food Processing: The Community Food Processing Centre facilitates community-based food processing activities.
- GU: ખોરાક પ્રક્રિયા: સમુદાયીય ખોરાક પ્રક્રિયા કેન્દ્ર સમુદાય-આધારિત ખોરાક પ્રક્રિયા પ્રવૃત્તિઓને સુગમ બનાવે છે.
- Back-translation: Food processing: The community food processing centre facilitates community-based food processing activities.
- (judged clean; please confirm or correct)

**30. Community Food Processing Centre** (Eligibility)
- EN: Any individual or farmer from Uttarakhand can receive training at the Community Food Processing Centre. A fee of ₹15/- is charged per trainee for the training.
- GU: ઉત્તરાખંડના કોઈપણ વ્યક્તિ કે ખેડૂત સમુદાયીય ખોરાક પ્રોસેસિંગ કેન્દ્રે તાલીમ મેળવી શકે છે. તાલીમ માટે દરેક તાલીમાર્થી માટે ₹15/- ની ફી વસૂલવામાં આવે છે.
- Back-translation: Any person or farmer of Uttarakhand can receive training at the community food processing centre. A fee of ₹15/- is charged for each trainee for the training.
- (judged clean; please confirm or correct)

**33. D. D. Kosambi Research Fellowship Scheme** (Eligibility)
- EN: Any individual who has completed post-graduation and is above the age of 35 shall be eligible to undertake research in the senior category.
- GU: પોસ્ટ-ગ્રેજ્યુએશન પૂર્ણ કરેલો અને વય 35 વર્ષથી વધુનો કોઈપણ વ્યક્તિ સિનિયર શ્રેણીમાં સંશોધન કરવા માટે લાયક હશે.
- Back-translation: Any person who has completed post-graduation and is older than 35 years will be eligible to do research in the senior category.
- (judged clean; please confirm or correct)

**39. Mukhyamantri Sampoorna Pushti Yojana: Nutrition for Severely Underweight and Mod** (Eligibility)
- EN: The child must be identified as Severely Underweight (SUW) or Moderately Acute Malnourished (MAM) by the Anganwadi Worker or ICDS functionary.
- GU: આંગણવાડી કામદાર અથવા ICDS કાર્યવાહક દ્વારા બાળકને ગંભીર રીતે વજનમાં ઓછું (Severely Underweight - SUW) અથવા મધ્યમ તીવ્ર પોષણહીનતા (Moderately Acute Malnourished - MAM) ધરાવતું તરીકે ઓળખવામાં આવ્યું હોવું જોઈએ.
- Back-translation: The child must have been identified by an Anganwadi worker or ICDS functionary as severely underweight (Severely Underweight - SUW) or moderately acute malnourished (Moderately Acute Malnourished - MAM).
- (judged clean; please confirm or correct)

**40. Old Age Pension Scheme - On Completion of 60 Years (UKBOCWWB)** (Eligibility)
- EN: The applicant must be a construction worker registered with the Uttarakhand Building and Other Construction Workers Welfare Board.
- GU: અરજીદાર ઉત્તરાખંડ બિલ્ડિંગ એન્ડ ઓથર કન્સ્ટ્રક્શન વર્કર્સ વેલફેર બોર્ડમાં નોંધાયેલો કન્સ્ટ્રક્શન વર્કર હોવો જોઈએ.
- Back-translation: Applicant must be a construction worker registered in Uttarakhanda Building and Other Construction Workers Welfare Board
- (judged clean; please confirm or correct)

**45. National Handicrafts Development Programme: Direct Benefit to Artisans - Support** (Title)
- EN: National Handicrafts Development Programme: Direct Benefit to Artisans - Supports to Artisans in Indigent Circumstances
- GU: રાષ્ટ્રીય હાથકલા વિકાસ કાર્યક્રમ: કારીગરોને સીધી લાભ - ગરીબ પરિસ્થિતિમાં હોય તેવા કારીગરોને સહાય
- Back-translation: National Handicraft Development Programme: Direct benefit to artisans - assistance to artisans who are in poor condition
- (judged clean; please confirm or correct)

**47. Scheme for Marketing Organisations** (Benefits)
- EN: A down payment of at least 50% of the Value of goods purchased is mandatory.
- GU: ખરીદેલા માલની કિંમતમાં ઓછામાં ઓછું 50% ની અગ્રીમ ચૂકવણી ફરજિયાત છે.
- Back-translation: An advance payment of at least 50% of the purchase price of the goods is mandatory.
- (judged clean; please confirm or correct)

**48. Revised Education Scheme For Children Of Artisans/Weavers Of Handicrafts And Han** (Benefits)
- EN: Rate of the Scholarship:
- GU: શૈક્ષણિક સહાય (સ્કોલરશિપ) દર:
- Back-translation: Educational assistance (scholarship) rates:
- (judged clean; please confirm or correct)

**48. Revised Education Scheme For Children Of Artisans/Weavers Of Handicrafts And Han** (Eligibility)
- EN: The applicant should fulfill one of the following conditions:
- GU: અરજીદારે નીચેનામાંથી કોઈ એક શરત પૂર્ણ કરવી જોઈએ:
- Back-translation: Applicant must fulfill any one of the following conditions:
- (judged clean; please confirm or correct)

**50. Personal Accident Assistance Scheme** (Eligibility)
- EN: The applicant must be a resident of Uttarakhand.
- GU: અરજીદાર ઉત્તરાખંડનો રહેવાસી હોવો જોઈએ.
- Back-translation: Applicant must be a resident of Uttarakhanda.
- (judged clean; please confirm or correct)

