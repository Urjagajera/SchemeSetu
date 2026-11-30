# State residency extraction — dry run (no database writes)

Schemes evaluated: 4722 (state authority 4026, central 696).

| | Schemes |
|---|---|
| State gate extracted (total) | 2149 |
| ...state-authority schemes | 2133 |
| ...central schemes | 16 |
| ...via implicit "resident of the State" | 7 |
| ...with a years-of-residence qualifier (gate kept, duration ignored) | 159 |
| ...district-level wording (set is a superset) | 39 |
| ...sets with more than one state | 14 |
| **Text names a different state than the authority (stored, text wins)** | **0** |
| Reviewed by hand and suppressed (source-data errors, left authority-only) | 3 |
| Conflicting gates in different sentences (left null) | 3 |
| Possible misses (state scheme, residency wording, left null) | 60 |
| State-authority schemes with NO gate (stay authority-only, as agreed) | 1893 |

Set sizes: {"1":2135,"2":2,"3":3,"7":1,"8":2,"9":4,"13":2}

Please look for (a) wrong decisions, (b) rejected sentences that should have counted, (c) misses in section E.

---

## A. Text names a different state than the authority (0) — text wins, as decided

---

## A2. Reviewed by hand and suppressed (3): left null on purpose

### Mukhyamantri Sampoorna Pushti Yojana: Maternal Nutrition
- state scheme (Uttarakhand) — https://www.myscheme.gov.in/schemes/maternalnutritionuk
- Why it is here: source-data error, state gate suppressed
- **Decision: state = null**
- The text said: Odisha (not stored: reviewed and judged a source-data error)
- Left null because: suppressed after review: text says Odisha but the authority is Uttarakhand: source-data error

### Medical Assistance to Beneficiaries (HPBOCWWB)
- state scheme (Madhya Pradesh) — https://www.myscheme.gov.in/schemes/matbhpbocwwb
- Why it is here: source-data error, state gate suppressed
- **Decision: state = null**
- The text said: Himachal Pradesh (not stored: reviewed and judged a source-data error)
- Left null because: suppressed after review: text says Himachal Pradesh but the authority is Madhya Pradesh: source-data error
- Mentions REJECTED:
  - "The applicant must be registered under the Himachal Pradesh Building and Other Construction Workers Welfare Board (HPBOCWWB)." — names a state but not as where the applicant lives

### Student Housing Scheme for Students with Disabilities
- state scheme (Madhya Pradesh) — https://www.myscheme.gov.in/schemes/shssd
- Why it is here: source-data error, state gate suppressed
- **Decision: state = null**
- The text said: Chhattisgarh (not stored: reviewed and judged a source-data error)
- Left null because: suppressed after review: text says Chhattisgarh but the authority is Madhya Pradesh: source-data error

---

## B. Every central scheme that would get a state gate (16)

### Pragati Scholarship Scheme For Girl Students (Technical Diploma)
- central scheme (Ministry of Education) — https://www.myscheme.gov.in/schemes/psgs-dip
- Why it is here: central scheme with a state gate
- **Decision: state = Arunachal Pradesh,Assam,Manipur,Meghalaya,Mizoram,Nagaland,Sikkim,Tripura,Andaman and Nicobar Islands,Dadra & Nagar Haveli and Daman & Diu,Jammu and Kashmir,Ladakh,Lakshadweep**
- Driven by:
  - "All eligible girls (who submit an online scholarship form) from the following 13 Union Territories and North Eastern States i.e., Andaman and Nicobar Islands (UT), Jammu and Kashmir (UT), Ladakh (UT), Dadra and Nagar Haveli & Daman and Diu (UT), Lakshadweep (UT), Arunachal Pradesh, Assam, Manipur, M…"

### Pradhan Mantri Uchchatar Shiksha Protsahan Yojana - Special Scholarship Scheme for Jammu & Kashmir and Ladakh
- central scheme (Ministry of Education) — https://www.myscheme.gov.in/schemes/pm-usp-sssjkl
- Why it is here: central scheme with a state gate
- **Decision: state = Jammu and Kashmir,Ladakh**
- Driven by:
  - "Candidates should be domicile of Union Territories of J&K and Ladakh."
- Mentions REJECTED:
  - "Candidates must have passed 12th examination from JKBOSE or CBSE affiliated schools located in UTs of J&K and Ladakh." — location of an institution / business / office, not where the applicant lives
  - "The candidate who wants to take admitted under the Lateral Entry Scheme have to pass a Diploma in Engineering from the Polytechnic Institutes recognized by the Directorate of Technical Education(DTE), UTs of J&K and Lada…" — names a state but not as where the applicant lives
  - "Candidates are compulsorily required to apply online on the AICTE web-portal and verify their documents through nearest Facilitation Centers of UTs of J&K and Ladakh within time frame." — names a state but not as where the applicant lives

### Integrated Scheme for Export Promotion & Quality Improvement in Spices and Research and Development of Cardamom:Large cardamom Irrigation Land Development : Irrigation / water storage structures(nos)
- central scheme (Ministry Of Commerce And Industry) — https://www.myscheme.gov.in/schemes/isfepqiisar
- Why it is here: central scheme with a state gate
- **Decision: state = Arunachal Pradesh,Assam,Manipur,Meghalaya,Mizoram,Nagaland,Sikkim,Tripura,West Bengal**
- Flags: district-level wording: the set is a superset of who qualifies
- Driven by:
  - "The applicant should be a grower of large cardamom located in Sikkim, Darjeeling, and Kalimpong districts of West Bengal, or other North Eastern States."

### Large cardamom Irrigation Land Development : Irrigation equipment (nos)
- central scheme (Ministry Of Commerce And Industry) — https://www.myscheme.gov.in/schemes/lcildie
- Why it is here: central scheme with a state gate
- **Decision: state = Arunachal Pradesh,Assam,Manipur,Meghalaya,Mizoram,Nagaland,Sikkim,Tripura,West Bengal**
- Flags: district-level wording: the set is a superset of who qualifies
- Driven by:
  - "The applicant should be a large cardamom grower located in Sikkim, Darjeeling and Kalimpong districts of West Bengal, or other North Eastern States."

### Large cardamom Irrigation Land Development : Rainwater harvesting structure(nos)
- central scheme (Ministry Of Commerce And Industry) — https://www.myscheme.gov.in/schemes/lcildrh
- Why it is here: central scheme with a state gate
- **Decision: state = Arunachal Pradesh,Assam,Manipur,Meghalaya,Mizoram,Nagaland,Sikkim,Tripura,West Bengal**
- Flags: district-level wording: the set is a superset of who qualifies
- Driven by:
  - "The applicant should be a large cardamom grower located in Sikkim, Darjeeling and Kalimpong districts of West Bengal, or other North Eastern States."

### Integrated Scheme for Export Promotion & Quality Improvement in Spices and Research and Development of Cardamom: \Small Cardamom Replanting/New Planting: For Kerala & Tamilnadu
- central scheme (Ministry Of Commerce And Industry) — https://www.myscheme.gov.in/schemes/isfepqinsaradocsrnpfkt
- Why it is here: central scheme with a state gate
- **Decision: state = Kerala,Tamil Nadu**
- Driven by:
  - "The applicant should belong to Kerala or Tamil Nadu and undertake Small Cardamom replanting/new planting activities under the scheme."

### Atal Bhujal Yojana
- central scheme (Ministry Of Water Resources,River Development & Ganga Rejuvenation) — https://www.myscheme.gov.in/schemes/aby-mojs
- Why it is here: central scheme with a state gate
- **Decision: state = Gujarat,Haryana,Karnataka,Madhya Pradesh,Maharashtra,Rajasthan,Uttar Pradesh**
- Driven by:
  - "The applicant must be located in one of the seven participating states, namely Gujarat, Haryana, Karnataka, Madhya Pradesh, Maharashtra, Rajasthan, or Uttar Pradesh."

### Integrated Scheme for Export Promotion & Quality Improvement in Spices and Research and Development of Cardamom : Small Cardamom Irrigation Land Development : Irrigation / Water Storage Structure (nos)
- central scheme (Ministry Of Commerce And Industry) — https://www.myscheme.gov.in/schemes/isfepqiisaradocscildiwss
- Why it is here: central scheme with a state gate
- **Decision: state = Karnataka,Kerala,Tamil Nadu**
- Driven by:
  - "The applicant should be a small cardamom grower from Kerala, Tamil Nadu, or Karnataka."

### Financial Support To The Students Of N.E.R For Higher Professional Courses (NEC Merit Scholarship)
- central scheme (Ministry Of Development Of North Eastern Region) — https://www.myscheme.gov.in/schemes/necms
- Why it is here: central scheme with a state gate
- **Decision: state = Arunachal Pradesh,Assam,Manipur,Meghalaya,Mizoram,Nagaland,Sikkim,Tripura**
- Driven by:
  - "The applicant must be a permanent resident of any of the North-Eastern States."
- Mentions REJECTED:
  - "In case the allotted quota remains unfilled for want of eligible candidates, the same may be distributed to remaining eligible students from the other NE States, as per their inte-rse merit list." — relaxation / preference / benefit tier, not a gate

### Pragati Scholarship Scheme For Girl Students (Technical Degree)
- central scheme (Ministry of Education) — https://www.myscheme.gov.in/schemes/psgs-deg
- Why it is here: central scheme with a state gate
- **Decision: state = Arunachal Pradesh,Assam,Manipur,Meghalaya,Mizoram,Nagaland,Sikkim,Tripura,Andaman and Nicobar Islands,Dadra & Nagar Haveli and Daman & Diu,Jammu and Kashmir,Ladakh,Lakshadweep**
- Driven by:
  - "All eligible girls (who submit online scholarship form) from the following 13 Union Territories and North Eastern States i.e. Andaman and Nicobar Islands (UT), Jammu and Kashmir (UT), Ladakh (UT), Dadra and Nagar Haveli & Daman and Diu (UT), Lakshadweep (UT), Arunachal Pradesh, Assam, Manipur, Megha…"

### Promotion of Exportable surplus of identified spices in NE: Cultivation of NE ginger (Ha)
- central scheme (Ministry Of Commerce And Industry) — https://www.myscheme.gov.in/schemes/poesoisincong
- Why it is here: central scheme with a state gate
- **Decision: state = Arunachal Pradesh,Assam,Manipur,Meghalaya,Mizoram,Nagaland,Sikkim,Tripura,West Bengal**
- Flags: district-level wording: the set is a superset of who qualifies
- Driven by:
  - "The applicant must be a ginger grower from Sikkim, Darjeeling and Kalimpong districts of West Bengal, or other North Eastern states."

### Integrated Scheme for Export Promotion & Quality Improvement in Spices and Research and Development of Cardamom: Small Cardamom Irrigation Land Development : Irrigation equipment (Nos.)
- central scheme (Ministry Of Commerce And Industry) — https://www.myscheme.gov.in/schemes/isfepqiisaradocscildie
- Why it is here: central scheme with a state gate
- **Decision: state = Karnataka,Kerala,Tamil Nadu**
- Driven by:
  - "The applicant should be a small cardamom grower from the states of Kerala, Tamil Nadu, or Karnataka."

### “Ishan Uday” Special Scholarship Scheme For North Eastern Region
- central scheme (Ministry of Education) — https://www.myscheme.gov.in/schemes/iu-sss-ner
- Why it is here: central scheme with a state gate
- **Decision: state = Arunachal Pradesh,Assam,Manipur,Meghalaya,Mizoram,Nagaland,Sikkim,Tripura**
- Driven by:
  - "The applicant must be a domicile of NER."
- Mentions REJECTED:
  - "Distribution of slots amongst the states of NER will be done on the basis of population census(last)." — names a state but not as where the applicant lives

### Integrated Scheme for Export Promotion & Quality Improvement in Spices and Research and Development of Cardamom: Post-Harvest Improvement: ICCD for Small Cardamom (nos) (Improved Cardamom Curing Devices)
- central scheme (Ministry Of Commerce And Industry) — https://www.myscheme.gov.in/schemes/isfepqiisaradocphicdscnosiccd
- Why it is here: central scheme with a state gate
- **Decision: state = Karnataka,Kerala,Tamil Nadu**
- Driven by:
  - "The applicant should belong to Kerala, Tamil Nadu & Karnataka."

### Central Assistance For One Time Settlement Of Displaced Families From PoK And Chhamb Under Prime Minister's Development Package
- central scheme (Ministry Of Home Affairs) — https://www.myscheme.gov.in/schemes/otsdfpc
- Why it is here: central scheme with a state gate
- **Decision: state = Jammu and Kashmir**
- Driven by:
  - "The applicant should be the Claimant/Head of the Displaced Person (DP) family or his/her successor or heir residing within the State of Jammu & Kashmir."
- Mentions REJECTED:
  - "Pakistan Occupied Jammu & Kashmir 1947 Displaced Persons." — names a state but not as where the applicant lives

### Rashtriya Parivar Sahayata Yojana
- central scheme (Ministry Of Social Justice and Empowerment) — https://www.myscheme.gov.in/schemes/rpsy
- Why it is here: central scheme with a state gate
- **Decision: state = Uttar Pradesh**
- Driven by:
  - "The applicant must be a permanent resident of Uttar Pradesh."

---

## C. Sample of state schemes that would get a gate (32)

### Jharkhand Rajya Fasal Rahat Yojana
- state scheme (Jharkhand) — https://www.myscheme.gov.in/schemes/jrfry
- Why it is here: state scheme, explicit "resident of <own state>"
- **Decision: state = Jharkhand**
- Driven by:
  - "The applicant should be a permanent resident of Jharkhand."

### Dr. Baba Saheb Ambedkar Loan for Higher Study in Foreign Countries
- state scheme (Gujarat) — https://www.myscheme.gov.in/schemes/dbsalhsifc
- Why it is here: state scheme, explicit "resident of <own state>"
- **Decision: state = Gujarat**
- Driven by:
  - "The applicant should be native of Gujarat state."
  - "The applicant should belong to the Scheduled Caste Category of Gujarat State."
- Mentions REJECTED:
  - "Note 04: Students who have passed Class-10 and have completed a recognized ITI course of two years or more duration and have passed the NCVT or GCVT examination for the same according to their choice, Gujarat Secondary a…" — names a state but not as where the applicant lives
  - "12th or Gujarat Open School Examination in English subject, those students will be treated as equivalent to 12th for the purpose of admission to higher secondary education courses." — names a state but not as where the applicant lives

### Education Development Scholarship for Single Girl Child
- state scheme (Madhya Pradesh) — https://www.myscheme.gov.in/schemes/edssgc
- Why it is here: state scheme, explicit "resident of <own state>"
- **Decision: state = Madhya Pradesh**
- Driven by:
  - "The girl student should be a permanent resident of Madhya Pradesh."
- Mentions REJECTED:
  - "The girl student should have scored 60% or more marks in the 10th class examination under the curriculum of the Madhya Pradesh Secondary Education Board." — names a state but not as where the applicant lives

### Annal Gandhi Memorial Award
- state scheme (Tamil Nadu) — https://www.myscheme.gov.in/schemes/agma
- Why it is here: state scheme, explicit "resident of <own state>"
- **Decision: state = Tamil Nadu**
- Driven by:
  - "The beneficiary should be a resident of Tamil Nadu."

### Rehabilitation Treatment For The Disabled
- state scheme (Meghalaya) — https://www.myscheme.gov.in/schemes/rtfd
- Why it is here: state scheme, explicit "resident of <own state>"
- **Decision: state = Meghalaya**
- Driven by:
  - "The person must be a resident of Meghalaya."

### Scheme to Provide Financial Assistance to Farmers for Purchasing Sanedo Agricultural Equipment
- state scheme (Gujarat) — https://www.myscheme.gov.in/schemes/spfasae
- Why it is here: state scheme, explicit "resident of <own state>"
- **Decision: state = Gujarat**
- Driven by:
  - "The applicant must belong to the Gujarat state."

### Assistance for Purchasing Study Materials for Medical and Engineering Students from Socially and Educationally Backward Classes
- state scheme (Gujarat) — https://www.myscheme.gov.in/schemes/iamessec
- Why it is here: state scheme, explicit "resident of <own state>"
- **Decision: state = Gujarat**
- Driven by:
  - "The applicant should be a resident of Gujarat."
- Mentions REJECTED:
  - "The applicant should be pursuing a medical, engineering, or diploma/degree course within the state of Gujarat." — names a state but not as where the applicant lives

### Financial Assistance for Purchase of Fuel (Petrol) to the Fishermen for Operation of Out Board Motors
- state scheme (Goa) — https://www.myscheme.gov.in/schemes/fapfpfoobm
- Why it is here: state scheme, explicit "resident of <own state>"
- **Decision: state = Goa**
- Driven by:
  - "The applicant should be a resident of Goa."
- Mentions REJECTED:
  - "The applicant should not be a violator of the Goa Daman & Diu Marine Fishing Regulation Act,1980 (Act No.3 of 1981)." — names a state but not as where the applicant lives

### Assam Arogya Nidhi Scheme
- state scheme (Assam) — https://www.myscheme.gov.in/schemes/aan
- Why it is here: state scheme, explicit "resident of <own state>"
- **Decision: state = Assam**
- Driven by:
  - "All Indian citizens who are ordinarily resident of the State of Assam will be eligible under the scheme."

### Compensation for Crop Damage Caused by Wildlife (in Revenue and Forest Villages)
- state scheme (Madhya Pradesh) — https://www.myscheme.gov.in/schemes/rccdcwrfv
- Why it is here: state scheme, explicit "resident of <own state>"
- **Decision: state = Madhya Pradesh**
- Driven by:
  - "The applicant must be a resident of Madhya Pradesh."

### Maintenance of Govt Boys and Girls Hostels (SC)
- state scheme (Gujarat) — https://www.myscheme.gov.in/schemes/mgbghsc
- Why it is here: state scheme, explicit "resident of <own state>"
- **Decision: state = Gujarat**
- Driven by:
  - "The applicant must be a permanent resident of Gujarat."

### Professional Education (PEJKBOCWWB)
- state scheme (Jammu and Kashmir) — https://www.myscheme.gov.in/schemes/pfjkbocwwb
- Why it is here: state scheme, explicit "resident of <own state>"
- **Decision: state = Jammu and Kashmir**
- Driven by:
  - "The applicant should be a resident of Jammu & Kashmir."
- Mentions REJECTED:
  - "The parents must be registered members of the "Jammu & Kashmir Building and Other Construction Workers Welfare Board"." — names a state but not as where the applicant lives

### Financial Assistance To Self-Employment For Trained Disabled Persons
- state scheme (Maharashtra) — https://www.myscheme.gov.in/schemes/fasetdp
- Why it is here: state scheme, explicit "resident of <own state>"
- **Decision: state = Maharashtra**
- Driven by:
  - "The applicant should be a permanent resident of Maharashtra State."

### Sugarcane Seed Replacement Programme / Production Enhancement Scheme
- state scheme (Uttarakhand) — https://www.myscheme.gov.in/schemes/ssrppes
- Why it is here: state scheme, explicit "resident of <own state>"
- **Decision: state = Uttarakhand**
- Driven by:
  - "The applicant must be a resident of Uttarakhand."

### Incentive Scheme for Sericulture Reelers
- state scheme (Karnataka) — https://www.myscheme.gov.in/schemes/isfsr
- Why it is here: state scheme, "resident of the State" (implicit)
- **Decision: state = Karnataka**
- Flags: "resident of the State" resolved to the scheme's own state
- Driven by:
  - "The applicant should be a permanent resident of the state."

### Mukhyamantri Gram Parivahan Yojana
- state scheme (Bihar) — https://www.myscheme.gov.in/schemes/mgpy
- Why it is here: state scheme, "resident of the State" (implicit)
- **Decision: state = Bihar**
- Flags: "resident of the State" resolved to the scheme's own state
- Driven by:
  - "The applicant must be a resident of the state."

### Sikhligar’s Community Development Scheme
- state scheme (Karnataka) — https://www.myscheme.gov.in/schemes/scds
- Why it is here: state scheme, "resident of the State" (implicit)
- **Decision: state = Karnataka**
- Flags: "resident of the State" resolved to the scheme's own state
- Driven by:
  - "The applicant must be a permanent resident of the state."

### Self Employment Scheme
- state scheme (Karnataka) — https://www.myscheme.gov.in/schemes/ses
- Why it is here: state scheme, "resident of the State" (implicit)
- **Decision: state = Karnataka**
- Flags: "resident of the State" resolved to the scheme's own state
- Driven by:
  - "The applicant must be a permanent resident of the State."

### Shrama Shakthi Scheme
- state scheme (Karnataka) — https://www.myscheme.gov.in/schemes/sss
- Why it is here: state scheme, "resident of the State" (implicit)
- **Decision: state = Karnataka**
- Flags: "resident of the State" resolved to the scheme's own state
- Driven by:
  - "The applicant must be a permanent resident of the State."

### Arivu Education Loan Scheme
- state scheme (Karnataka) — https://www.myscheme.gov.in/schemes/aels
- Why it is here: state scheme, "resident of the State" (implicit)
- **Decision: state = Karnataka**
- Flags: "resident of the State" resolved to the scheme's own state
- Driven by:
  - "The student should be a permanent resident of the State."

### "Training in Silk" Component of the "Development of Silk" Scheme
- state scheme (Puducherry) — https://www.myscheme.gov.in/schemes/ts-ds
- Why it is here: state scheme, with a years-of-residence qualifier
- **Decision: state = Puducherry**
- Flags: asks for a number of years of residence (not modelled)
- Driven by:
  - "The applicant should be a native of Puducherry or a continuous resident of Puducherry for three years."

### "Training in Handicrafts" Component of the "Development Of Handicrafts" Scheme
- state scheme (Puducherry) — https://www.myscheme.gov.in/schemes/tihcdohs
- Why it is here: state scheme, with a years-of-residence qualifier
- **Decision: state = Puducherry**
- Flags: asks for a number of years of residence (not modelled)
- Driven by:
  - "The applicant should be a native of the Union Territory of Puducherry or a continuous resident for the past three years."

### Award of Puducherry State Post-Matric Scholarship Scheme
- state scheme (Puducherry) — https://www.myscheme.gov.in/schemes/apspmss
- Why it is here: state scheme, with a years-of-residence qualifier
- **Decision: state = Puducherry**
- Flags: asks for a number of years of residence (not modelled)
- Driven by:
  - "The applicant should be a native of the Union Territory of Puducherry by birth or by continuous residence for not less than five years."

### Scheme for Providing Financial Assistance for the Purchase of Laptop or Desktop Computer to the Media Persons of the Union Territory of Puducherry
- state scheme (Puducherry) — https://www.myscheme.gov.in/schemes/spfapldcmputp
- Why it is here: state scheme, with a years-of-residence qualifier
- **Decision: state = Puducherry**
- Flags: asks for a number of years of residence (not modelled)
- Driven by:
  - "The applicant should be a native of the Union Territory of Puducherry by birth or by continuous residence for not less than ten years."
- Mentions REJECTED:
  - "A full-time Editor/Reporter/Sub-Editor/Press Photographer/Correspondent of a Newspaper/Periodical duly registered with the Registrar of Newspapers of India, New Delhi." — names a state but not as where the applicant lives
  - "Reporter/Photographer of News Agencies in Puducherry with headquarters outside the Union territory of Puducherry." — names a state but not as where the applicant lives

### Financial Assistance to Widower and Unmarried Persons Scheme : For Unmarried
- state scheme (Haryana) — https://www.myscheme.gov.in/schemes/faups
- Why it is here: state scheme, with a years-of-residence qualifier
- **Decision: state = Haryana**
- Flags: asks for a number of years of residence (not modelled)
- Driven by:
  - "The applicant should be a domicile of Haryana or have been residing in the state for at least the last 15 years."
- Mentions REJECTED:
  - "The applicant should possess a Family ID, as verification is based on data from the Haryana Parivar Pehchan Authority (HPPA)." — names a state but not as where the applicant lives

### “Training in Coir” Component of the "Development of Coir" Scheme
- state scheme (Puducherry) — https://www.myscheme.gov.in/schemes/ticcotdocs
- Why it is here: state scheme, with a years-of-residence qualifier
- **Decision: state = Puducherry**
- Flags: asks for a number of years of residence (not modelled)
- Driven by:
  - "The applicant should be a native of Puducherry Union Territory or a continuous resident for the past three years."

### Gomantak Govsamvardhan Yojana
- state scheme (Goa) — https://www.myscheme.gov.in/schemes/ggy-goa
- Why it is here: state scheme, with a years-of-residence qualifier
- **Decision: state = Goa**
- Flags: asks for a number of years of residence (not modelled)
- Driven by:
  - "The applicant must be a bonafide resident of Goa for at least the preceding 15 years."
- Mentions REJECTED:
  - "The applicant must be a Dairy Farmer or an Individual of the State of Goa." — names a state but not as where the applicant lives

### West Bengal Artisans Financial Benefit Scheme 2024: Grant to Industrial Cooperative Society
- state scheme (West Bengal) — https://www.myscheme.gov.in/schemes/wbafbsgics
- Why it is here: state scheme, with a years-of-residence qualifier
- **Decision: state = West Bengal**
- Flags: asks for a number of years of residence (not modelled)
- Driven by:
  - "Applicant should be an Indian citizen permanent resident of West Bengal for the past 10 years."

### INDIRAMMA Disabled Pension (Urban)
- state scheme (Andhra Pradesh) — https://www.myscheme.gov.in/schemes/idp-u
- Why it is here: state scheme, district-level wording
- **Decision: state = Andhra Pradesh**
- Flags: district-level wording: the set is a superset of who qualifies
- Driven by:
  - "The applicant should be a local resident of a district of Andhra Pradesh."

### INDIRAMMA Old Age Pension (Urban)
- state scheme (Andhra Pradesh) — https://www.myscheme.gov.in/schemes/ioap-u
- Why it is here: state scheme, district-level wording
- **Decision: state = Andhra Pradesh**
- Flags: district-level wording: the set is a superset of who qualifies
- Driven by:
  - "The applicant should be a local resident of a district of Andhra Pradesh."

### Indira Gandhi Matritva Poshan Yojana
- state scheme (Rajasthan) — https://www.myscheme.gov.in/schemes/igmpy
- Why it is here: state scheme, district-level wording
- **Decision: state = Rajasthan**
- Flags: district-level wording: the set is a superset of who qualifies
- Driven by:
  - "The applicant should be a permanent resident of one of the five tribal districts of Rajasthan: Pratapgarh, Dungarpur, Banswara, Udaipur, or Baran."

### INDIRAMMA Weavers Pension (Urban)
- state scheme (Andhra Pradesh) — https://www.myscheme.gov.in/schemes/iwp-u
- Why it is here: state scheme, district-level wording
- **Decision: state = Andhra Pradesh**
- Flags: district-level wording: the set is a superset of who qualifies
- Driven by:
  - "The applicant should be a local resident of a district of Andhra Pradesh."

---

## D. Rejected mentions, a few per reason

### names a state but not as where the applicant lives (1540 sentences)

- [Chhattisgarh] "The applicant is eligible for age relaxations as per the Chhattisgarh Government reservation rules."
- [Chhattisgarh] "The applicant must be enrolled in a recognized engineering college outside Chhattisgarh."
- [Andhra Pradesh] "The parents should be studying in Andhra Pradesh."
- [Chhattisgarh] "Only those students will be eligible to receive scholarships who have passed the qualifying examination from any testing body of Chhattisgarh."
- [Puducherry] "The applicant should be registered with the Department of Sainik Welfare, Puducherry."
- [Mizoram] "The applicant must be admitted to Sainik School Chhingchhip, Mizoram."

### the subject of the location phrase is not the applicant (50 sentences)

- [Gujarat] "A registered milk cooperative society located in the tribal areas of Gujarat shall be eligible under this scheme."
- [Dadra & Nagar Haveli and Daman & Diu] "Unit should be located in the U.T. of Dadra and Nagar Haveli & Daman and Diu."
- [Delhi] "Small-Scale Industrial units with a total investment in plant, machinery, and equipment, not exceeding the ceiling prescribed for small-scale units by the Central Government from time to time and must be located within the N. C. T. of Delhi…"
- [Dadra & Nagar Haveli and Daman & Diu] "Unit should be located in the U.T. of Dadra and Nagar Haveli & Daman and Diu."
- [Dadra & Nagar Haveli and Daman & Diu] "Unit should be located in the U.T. of Dadra and Nagar Haveli & Daman and Diu."
- [Dadra & Nagar Haveli and Daman & Diu] "Unit should be located in the U.T. of Dadra and Nagar Haveli & Daman and Diu."

### location of an institution / business / office, not where the applicant lives (38 sentences)

- [Uttarakhand] "The applicant must be a student enrolled in a school located in Uttarakhand."
- [Uttarakhand] "The girl student must be studying from class 6 to class 12 in a Sanskrit school of Uttarakhand."
- [Madhya Pradesh] "The worker must be employed in an industrial unit or establishment located within the jurisdiction of the Madhya Pradesh Shram Kalyan Mandal."
- [Uttarakhand] "The applicant must be a firm or an individual belonging to Uttarakhand."
- [Madhya Pradesh] "The applicant should be a regular student currently enrolled in or admitted to an undergraduate (first year) or higher class, or professional course at a government or recognized institution located in Delhi."
- [Uttarakhand] "The beneficiary must be a farmer, organization, or group belonging to Uttarakhand."

### residence wording but the state is not named close to it (27 sentences)

- [Assam] "The applicant must belong to the Scheduled Tribes (ST)/Other Backward Classes (OBC)/More Other Backward Classes (MOBC) community of Assam."
- [Uttarakhand] "The World Bank–funded Uttarakhand Drinking Water Supply Programme for Semi-Urban Areas provides benefits to families residing in selected semi-urban regions of the state."
- [Kerala] "• Tenable only in R&D institutions (National/State level) or University Departments in Kerala and should belong to the category of “Government Institutions” [however, premier National Institutions viz., IISER, IIT, IISc. etc. outside the St…"
- [Assam] "The applicant must belong to the Scheduled Tribe (Plain) / Other Backward Class / More Other Backward Class community of Assam."
- [Rajasthan] "Note - A person suffering from silicosis will be eligible to get assistance only under any one of the schemes of Rajasthan Environment and Health Cess Fund or the Board."
- [Karnataka] "The applicant should belongs to sub-castes Arundathiyar, Chammadiya, Chamar, Chambar, Chamagar, Madar, Madig, Madiga, Mini Madig, Jambavalu, Haralayya, Machigar, Mochigar, Mochi, muchi, Telugu Mochi, kamaati mocha, Rohidas, Dhor, kakkayya, …"

### mentions residence but is not phrased as an eligibility rule (17 sentences)

- [Madhya Pradesh] "Farmers from Shajapur and Indore districts of Madhya Pradesh are excluded from this scheme."
- [Mizoram] "Scheduled Tribes and Scheduled Castes persons permanently residing within the State of Mizoram"
- [West Bengal] "Indian citizen & resident of West Bengal for 10 years (self-declaration)."
- [Madhya Pradesh] "Children of labor family native of Madhya Pradesh."
- [Sikkim] "Bonafede/possessing domicile of Sikkim State"
- [Madhya Pradesh] "However, if the parents of either the bride/groom are not natives of the state, the benefits under the scheme will not be available."

### relaxation / preference / benefit tier, not a gate (10 sentences)

- [Ministry Of Development Of North Eastern Region] "In case the allotted quota remains unfilled for want of eligible candidates, the same may be distributed to remaining eligible students from the other NE States, as per their inte-rse merit list."
- [Andaman and Nicobar Islands] "Only those students who belong to STs so specified and notified in relation to Andaman and Nicobar Islands and are domicile of A&N islands and who have passed Senior Secondary (10+2) from a recognized Board of Senior Secondary Education or …"
- [Madhya Pradesh] "The applicant must mandatorily provide employment to 70% residents of Madhya Pradesh for new Standard hotels."
- [Ministry Of Home Affairs] "Additionally, students from the Northeast region and wards of stakeholders deployed with LPAI will be given preference."
- [Puducherry] "The concession envisaged under the scheme will be granted to Scheduled Caste Girls Students who are native of the Union Territory of Puducherry or are residing in the Union Territory of Puducherry for a continuous period of not less than fi…"
- [Goa] "Individuals born and resident in Goa for 15 years were given preference."

### exclusionary wording (5 sentences)

- [Arunachal Pradesh] "The applicant should be a resident of Arunachal Pradesh above 18 years of age with principal business units or should have a proposal to set up branches in Arunachal Pradesh or an Arunachali currently working or residing outside the state, …"
- [Himachal Pradesh] "The marriage grant will be given even if the girl from Himachal Pradesh is marrying a boy from outside the state of Himachal Pradesh."
- [Meghalaya] "The applicant must have studied in the State of Meghalaya; or the applicant should be a resident of Meghalaya who studied outside the State."
- [Madhya Pradesh] "Victims outside the state but residing in Madhya Pradesh are eligible for interim relief."
- [Telangana] "Non-residents of the state are not eligible to receive the nutrition kit."

### implicit "the State" ignored: a state is named explicitly elsewhere in the scheme (4 sentences)

- [Himachal Pradesh] "Applicants must be permanent residents of the state to be eligible for the scheme."
- [Jammu and Kashmir] "All widows and destitute residing in the Union Territory are eligible under the scheme."
- [Karnataka] "The applicant should be a permanent resident of the state."
- [West Bengal] "The applicant should be residing in the State for not less than ten years on the date of making the application."

### another route to eligibility (study/work/registration) in the same sentence (4 sentences)

- [Gujarat] "The applicant should be a native of Gujarat or should have been studying, residing, working, or doing business in Gujarat for the past 2 years."
- [Haryana] "The biological single parent/parents of the family should be domiciled in Haryana or should be working for the Government of Haryana."
- [Delhi] "Only students belonging to the Scheduled Caste category residing in Delhi & who have passed 10th and 12th class (or studying in class XII) from the schools in Delhi, having a total family income of not more than ₹6.00 lakh per annum will be…"
- [Goa] "The applicant should have a resident of Goa for the last 05 yrs as of 1st January of the respective year OR has worked in the State for at least two years shall be considered."

### paperwork requirement (certificate/proof), not the rule itself (3 sentences)

- [Rajasthan] "The certificate that the guardian is a native of Rajasthan state or has been residing in the state for more than three years."
- [Haryana] "Applicant should have passed the 10+2 examination, as a regular student, from any recognized school, affiliated to the Board of School Education Haryana, Bhiwani, Central Board of School Education (CBSE) Delhi and Indian Certificate of Seco…"
- [Goa] "NOTE: In case the applicant is an affected person of Tillari Irrigation Project (a joint venture of the Government of Goa and the government of Maharashtra) and was rehabilitated in the State of Goa, her application shall be sanctioned if s…"

### open to people from other states or an open-ended list (2 sentences)

- [Andhra Pradesh] "However, toppers of Professional Education Course may have completed the course from anywhere in India but the parents should be residing in Andhra Pradesh."
- [Ministry Of Commerce And Industry] "The applicants from Karnataka and other states having potential areas suitable for Small Cardamom cultivation are eligible to apply under the scheme."

### inclusion list ("including ... belonging to ..."), not a gate (1 sentences)

- [Odisha] "All weavers, whether male or female, between the age group of 18 and 59 years are eligible to be covered under the scheme, including minorities, women weavers, and weavers belonging to NER."

---

## E. Possible misses: state schemes with residency wording where the extractor stayed null (sample of 25 of 60)

### Deendayal Upadhyay Gram Jyoti Yojana
- state scheme (Madhya Pradesh) — https://www.myscheme.gov.in/schemes/dugjy
  - "The applicant should be residing in a rural area."

### Jai Bhim Mukhyamantri Pratibha Vikas Yojana
- state scheme (Delhi) — https://www.myscheme.gov.in/schemes/jbmpvy
  - "Only students belonging to the Scheduled Caste category residing in Delhi & who have passed 10th and 12th class (or studying in class XII) from the schools in Delhi, having a total family income of not more than ₹6.00 lakh per annum will be eligible under the …"
  - rejected: another route to eligibility (study/work/registration) in the same sentence

### Pandit Deen Dayal Upadhyay Vigyaan Gram Sankul Pariyojana
- state scheme (Uttarakhand) — https://www.myscheme.gov.in/schemes/pdduvgsp
  - "The beneficiaries of the project include selected farmers, entrepreneurs, self-help groups, and general public residing in Uttarakhand."
  - rejected: mentions residence but is not phrased as an eligibility rule

### Whale Shark Conservation Programme
- state scheme (Gujarat) — https://www.myscheme.gov.in/schemes/wscp
  - "The applicant must be a fisherman, particularly from the Kharva and Koli communities residing in the coastal talukas of Veraval, Sutrapada, and Mangrol in Junagadh district."
  - rejected: names a state but not as where the applicant lives
  - rejected: names a state but not as where the applicant lives

### Grant Of Retention Scholarship to Scheduled Caste Girl Students
- state scheme (Puducherry) — https://www.myscheme.gov.in/schemes/grsscgs
  - "The concession envisaged under the scheme will be granted to Scheduled Caste Girls Students who are native of the Union Territory of Puducherry or are residing in the Union Territory of Puducherry for a continuous period of not less than five years."
  - rejected: names a state but not as where the applicant lives
  - rejected: relaxation / preference / benefit tier, not a gate

### Khel Mahakumbh
- state scheme (Gujarat) — https://www.myscheme.gov.in/schemes/kmk
  - "The applicant should be a native of Gujarat or should have been studying, residing, working, or doing business in Gujarat for the past 2 years."
  - rejected: another route to eligibility (study/work/registration) in the same sentence

### Cash Incentive Award to Bonafede Meritorious Sportspersons
- state scheme (Sikkim) — https://www.myscheme.gov.in/schemes/cia
  - "3. Bonafede/possessing domicile of Sikkim State"
  - rejected: mentions residence but is not phrased as an eligibility rule

### Chief Minister BC & EBC Chhatravas Anudan Yojana
- state scheme (Bihar) — https://www.myscheme.gov.in/schemes/cmbccay
  - "The student must be residing in a government hostel."

### Lakshadweep Scholarship Scheme
- state scheme (Lakshadweep) — https://www.myscheme.gov.in/schemes/lkdss
  - "The student and the Islander parent must reside in the Islands."
  - rejected: names a state but not as where the applicant lives

### INDIRAMMA Old Age Pension (Rural)
- state scheme (Andhra Pradesh) — https://www.myscheme.gov.in/schemes/ioap
  - "The applicant should be a local resident of the district."

### Palanhar Scheme
- state scheme (Rajasthan) — https://www.myscheme.gov.in/schemes/ps
  - "The certificate that the guardian is a native of Rajasthan state or has been residing in the state for more than three years."
  - rejected: paperwork requirement (certificate/proof), not the rule itself

### Financial Assistance for Education of Children of Beneficiary
- state scheme (Manipur) — https://www.myscheme.gov.in/schemes/faecb
  - "The worker should be residing in a relief camp due to the violence."
  - rejected: names a state but not as where the applicant lives

### “RAKSHAK PURASKARS’’ Award
- state scheme (Goa) — https://www.myscheme.gov.in/schemes/rpa
  - "The applicant should have a resident of Goa for the last 05 yrs as of 1st January of the respective year OR has worked in the State for at least two years shall be considered."
  - rejected: names a state but not as where the applicant lives
  - rejected: another route to eligibility (study/work/registration) in the same sentence

### Green Passage Scheme
- state scheme (Odisha) — https://www.myscheme.gov.in/schemes/gps
  - "d) The child should be residing in a Child Care Institution, OR under foster care OR the care of a guardian OR any fit person/ surviving parent."

### Sardar Patel Awas Yojana
- state scheme (Gujarat) — https://www.myscheme.gov.in/schemes/spay
  - "If a beneficiary is a native of the village he should hold a card Below the Poverty Line of that village such person should obtain a certificate from the Sarpanch of his native village that “this beneficiary has not taken advantage of Sardar Patel Awas Yojana …"

### Share Capital to Local Entrepreneurs and Self Employed Scheme, 2008
- state scheme (Goa) — https://www.myscheme.gov.in/schemes/scleses
  - "The applicant could be Individuals or groups of individuals could apply. Individuals born and resident in Goa for 15 years were given preference."
  - rejected: relaxation / preference / benefit tier, not a gate

### NIJASHAREE HOUSING SCHEME
- state scheme (West Bengal) — https://www.myscheme.gov.in/schemes/nhs-west-bengal
  - "The applicant must be an inhabitant of the same district in which the project is to be implemented."

### Manav Kalyan Yojana
- state scheme (Gujarat) — https://www.myscheme.gov.in/schemes/mky-gujarat
  - "*For all other applicants, the annual family income must not exceed ₹6,00,000/-, whether residing in rural or urban areas."

### Mukhya Mantri Shahri Ajeevika Guarantee Yojna
- state scheme (Himachal Pradesh) — https://www.myscheme.gov.in/schemes/mmsagy
  - "Local resident of the Urban Local Body. (Meaning thereby they should be residing within the jurisdiction of the Urban Local Body either in their own house or on rent)."

### Border Areas Scholarship
- state scheme (Meghalaya) — https://www.myscheme.gov.in/schemes/bas
  - "The applicant should be a student residing in a village notified as a Border Area village by the Border Areas Department."

### Grant-in-aid (TB)
- state scheme (Mizoram) — https://www.myscheme.gov.in/schemes/giatb
  - "Scheduled Tribes and Scheduled Castes persons permanently residing within the State of Mizoram"
  - rejected: mentions residence but is not phrased as an eligibility rule

### Super 5000
- state scheme (Madhya Pradesh) — https://www.myscheme.gov.in/schemes/spr
  - "Children of labor family native of Madhya Pradesh."
  - rejected: mentions residence but is not phrased as an eligibility rule
  - rejected: names a state but not as where the applicant lives
  - rejected: names a state but not as where the applicant lives

### INDIRAMMA Disabled Pension (Rural)
- state scheme (Andhra Pradesh) — https://www.myscheme.gov.in/schemes/idp-andhra
  - "The applicant should be a local resident of the district."

### Mukhyamantree Baal Aasheervaad Yojana
- state scheme (Madhya Pradesh) — https://www.myscheme.gov.in/schemes/mbay
  - "Children residing in childcare institutions continuously for 05 years including the year of release date."

### Orunodoi 3.0
- state scheme (Assam) — https://www.myscheme.gov.in/schemes/aos
  - "4. Old/Infirm woman including those residing in Government registered old age home"
