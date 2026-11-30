# Occupation requirement extraction — dry run (no database writes)

Schemes evaluated: 4722.

| | Schemes |
|---|---|
| occupation = student | 332 |
| occupation = farmer | 288 |
| occupation = unemployed | 47 |
| occupation = entrepreneur | 10 |
| occupation = employee | 2 |
| occupation = farmer,entrepreneur | 2 |
| occupation = student,entrepreneur | 1 |
| occupation = student,employee | 1 |
| **Total with an occupation requirement** | **683** |
| ...of which have NO criteria row today (would get a new row) | 149 |
| Conflicting sentences (left null) | 1 |
| Possible misses (applicant-must-be sentence, left null) | 90 |

## Impact preview: what the SOFT ranking would do

Soft means: a match raises a scheme's ranking, a mismatch lowers it and adds a note ("this scheme is for farmers; your profile says student"), and **nothing is ever excluded**. A blank profile occupation or "other" changes nothing.

| Profile occupation | Schemes boosted (match) | Schemes demoted + noted (mismatch) |
|---|---|---|
| farmer | 290 | 393 |
| student | 334 | 349 |
| entrepreneur | 13 | 670 |
| employee | 3 | 680 |
| unemployed | 47 | 636 |

---

## A. What would be stored

### A1. Every value other than plain "farmer" / "student" (63)

### Industrial Skill Development Allowance To The New Employees Employed In Industries In H.p
- Himachal Pradesh — https://www.myscheme.gov.in/schemes/isdane
- **Decision: occupation = unemployed**
  - "Therefore, applicants should be currently unemployed and seeking employment to be eligible for participation."

### Back-To-Lab Post-Doctoral Fellowship Programme
- Kerala — https://www.myscheme.gov.in/schemes/btlpdfp
- **Decision: occupation = unemployed**
  - "Applicant should be unemployed and should be under career-break due to family commitments or other related matters, at the time of application."

### Afforestation Schemes Providing Incentives And Employment To Tribals In Forest
- Tamil Nadu — https://www.myscheme.gov.in/schemes/aspie
- **Decision: occupation = unemployed**
  - "The beneficiary should be Unemployed."

### District Central Cooperative Banks and through its Branches: For Women Entrepreneurs
- Tamil Nadu — https://www.myscheme.gov.in/schemes/dccbfwe
- **Decision: occupation = entrepreneur**
  - "The beneficiary should be a woman entrepreneur."

### Savitribai Phule Self-Help Scheme
- Madhya Pradesh — https://www.myscheme.gov.in/schemes/spshs
- **Decision: occupation = unemployed**
  - "The applicant should be currently unemployed."

### Gausevak Training (Initial and Refresher)
- Madhya Pradesh — https://www.myscheme.gov.in/schemes/gtiar
- **Decision: occupation = unemployed**
  - "The applicant should be unemployed."

### Banglar Yuba Sathi
- West Bengal — https://www.myscheme.gov.in/schemes/byswb
- **Decision: occupation = unemployed**
  - "The applicant must be unemployed."

### Swayam Saksham Yojana (GBCDC)
- Gujarat — https://www.myscheme.gov.in/schemes/sssgbcdc
- **Decision: occupation = unemployed**
  - "The applicant should be unemployed but professionally educated (e.g., doctor, engineer, lawyer, CA, etc.)."

### NBCFDC General Loan Scheme
- Ministry Of Social Justice and Empowerment — https://www.myscheme.gov.in/schemes/nbcfdc-gls
- **Decision: occupation = entrepreneur**
  - "The applicant must be an Entrepreneur"

### National Disabled Finance and Development Corporation
- Himachal Pradesh — https://www.myscheme.gov.in/schemes/ndfadc
- **Decision: occupation = unemployed**
  - "The applicant should be an unemployed Person with Disability."

### "Vocational Training" Component of the "Development of Industries" Scheme
- Puducherry — https://www.myscheme.gov.in/schemes/vt-pudu
- **Decision: occupation = unemployed**
  - "The applicant should be unemployed."

### One Time Cash Incentive towards acquiring BEd, BPEd, DTEd, PGDCA (Sainik Welfare)
- Puducherry — https://www.myscheme.gov.in/schemes/otca-bbdp
- **Decision: occupation = unemployed**
  - "The applicant should be unemployed."

### Scheme for Providing Employment Opportunities to Scheduled Castes by Establishing Livestock Units under Mukhya Mantri Antyodaya Parivaar Utthan Yojana
- Haryana — https://www.myscheme.gov.in/schemes/speoselummapuy
- **Decision: occupation = unemployed**
  - "The applicant must be unemployed."

### Stipend to Educated Unemployed
- Mizoram — https://www.myscheme.gov.in/schemes/steu
- **Decision: occupation = unemployed**
  - "The applicant should be an educated unemployed registered with an Employment Exchange for at least three years."

### Mukhyamantri Anusuchit Janjati Gram Vikas Yojana
- Jharkhand — https://www.myscheme.gov.in/schemes/majgvy
- **Decision: occupation = unemployed**
  - "The applicant should be an unemployed educated youth."

### Scheme For Women Entrepreneurs Mahila Udyam Nidhi (MUN)
- Puducherry — https://www.myscheme.gov.in/schemes/sfwemun
- **Decision: occupation = entrepreneur**
  - "The applicant must be a woman entrepreneur."

### Aamar Dukan On Wheels
- Assam — https://www.myscheme.gov.in/schemes/adow
- **Decision: occupation = unemployed**
  - "The applicant should be educated unemployed youth."

### Swayam Saksham Yojana (GTKVN)
- Gujarat — https://www.myscheme.gov.in/schemes/sssgtkdc
- **Decision: occupation = unemployed**
  - "The applicant should be unemployed and looking to start a self-employment unit."

### Bankable Scheme
- Gujarat — https://www.myscheme.gov.in/schemes/bsg
- **Decision: occupation = unemployed**
  - "The applicant must be unemployed."

### Social Security for Tea Plantation Workers in Assam
- Ministry Of Labour and Employment — https://www.myscheme.gov.in/schemes/sstpwa
- **Decision: occupation = employee**
  - "The applicant must be an employee of a plantation or a tea factory in the state of Assam."

### New Entrepreneur-cum-enterprise Development Scheme
- Tamil Nadu — https://www.myscheme.gov.in/schemes/needs
- **Decision: occupation = entrepreneur**
  - "The applicant should be a first-generation entrepreneur."

### Yuvasree
- West Bengal — https://www.myscheme.gov.in/schemes/yuvasree
- **Decision: occupation = unemployed**
  - "The applicant must be unemployed."

### Unemployment Allowance to Disabled Persons
- Chandigarh — https://www.myscheme.gov.in/schemes/uatdp
- **Decision: occupation = unemployed**
  - "The applicant should be an unemployed person."

### Mukhyamantri Protsahan Yojana Jharkhand
- Jharkhand — https://www.myscheme.gov.in/schemes/mmpyj
- **Decision: occupation = unemployed**
  - "The applicant must be unemployed (not employed in the public/private sector or self-employed)."

### Post Doctoral Fellowship To Women Candidates
- Ministry of Education — https://www.myscheme.gov.in/schemes/pdfwc
- **Decision: occupation = unemployed**
  - "The candidate should be unemployed."

### "In-Plant Training" Component of the "Development of Industries" Scheme
- Puducherry — https://www.myscheme.gov.in/schemes/ipt
- **Decision: occupation = unemployed**
  - "The applicant should be unemployed."

### Scheme for Establishment of Hi-Tech and Mini Dairy Units under Mukhya Mantri Antyodaya Parivaar Utthan Yojana
- Haryana — https://www.myscheme.gov.in/schemes/seh-tmdummapuy
- **Decision: occupation = unemployed**
  - "The applicant must be unemployed."

### Scheme for Establishment of Backyard Poultry Units under Mukhya Mantri Antyodaya Parivaar Utthan Yojana
- Haryana — https://www.myscheme.gov.in/schemes/sebpummapuy
- **Decision: occupation = unemployed**
  - "The applicant should be unemployed."

### Scheme for Providing Employment Opportunities by Establishing Piggery, Sheep and Goat Units (General)
- Haryana — https://www.myscheme.gov.in/schemes/speoepsgug
- **Decision: occupation = unemployed**
  - "The applicant must be unemployed (employment even in the private sector would bar an applicant from availing assistance under the Scheme)."

### Training on Artificial Insemination for Self-Employment
- Madhya Pradesh — https://www.myscheme.gov.in/schemes/toaifse
- **Decision: occupation = unemployed**
  - "The applicant should be an unemployed youth."

### Motorized Tricycle Yojana
- Rajasthan — https://www.myscheme.gov.in/schemes/mts
- **Decision: occupation = student,entrepreneur**
  - "The applicant should be self-employed or a student pursuing senior higher secondary education."

### Self Employment Scheme Gujarat
- Gujarat — https://www.myscheme.gov.in/schemes/sesg
- **Decision: occupation = unemployed**
  - "The applicant must be unemployed at the time of applying."

### Top Working Program
- Madhya Pradesh — https://www.myscheme.gov.in/schemes/twp
- **Decision: occupation = unemployed**
  - "The applicant must be an unemployed youth."

### Passenger Vehicle/Loading Vehicle Loan Scheme (DAADC)
- Gujarat — https://www.myscheme.gov.in/schemes/pvlvls
- **Decision: occupation = unemployed**
  - "The applicant must be unemployed."

### New Swarnima Scheme For Women
- Ministry Of Social Justice and Empowerment — https://www.myscheme.gov.in/schemes/nssw
- **Decision: occupation = entrepreneur**
  - "The applicant must be an Entrepreneur"

### Integrated Dairy Development Scheme Gujarat
- Gujarat — https://www.myscheme.gov.in/schemes/iddsg
- **Decision: occupation = farmer,entrepreneur**
  - "The applicant should be a farmer, livestock keeper (Pashu Palak), or self-employed woman in tribal or forest areas."

### Tejaswini-the Radiant
- Jammu and Kashmir — https://www.myscheme.gov.in/schemes/ttr
- **Decision: occupation = unemployed**
  - "The beneficiary must be unemployed and registered with the concerned District Employment & Counseling Center"

### Basic Agriculture Training Centre Scheme
- Meghalaya — https://www.myscheme.gov.in/schemes/batcs
- **Decision: occupation = unemployed**
  - "The applicant should be an unemployed rural youth."

### "Entrepreneurship Development Programme" Component of the "Development of Coir" Scheme
- Puducherry — https://www.myscheme.gov.in/schemes/edp-dc
- **Decision: occupation = entrepreneur**
  - "The applicant should be a prospective entrepreneur willing to start a coir industry."
  - "The applicant should be an entrepreneur with a coir industry."

### One Time Cash Incentive towards Learning Driving (Sainik Welfare)
- Puducherry — https://www.myscheme.gov.in/schemes/otcild-sw
- **Decision: occupation = unemployed**
  - "The applicant should be unemployed."

### Unemployment Allowance to Differently Abled Persons
- Tamil Nadu — https://www.myscheme.gov.in/schemes/uatdap
- **Decision: occupation = unemployed**
  - "The applicant should be unemployed."

### Scheme for Providing Employment Opportunities by Establishing Piggery, Sheep and Goat Units (General) under Mukhya Mantri Antyodaya Parivaar Utthan Yojana
- Haryana — https://www.myscheme.gov.in/schemes/speoepsgugmmapuy
- **Decision: occupation = unemployed**
  - "The applicant must be unemployed."

### Mukhyamantri Divyangjan Sashaktikaran Chhatra Yojana
- Bihar — https://www.myscheme.gov.in/schemes/mdscy
- **Decision: occupation = student,employee**
  - "The applicant should be a locomotor-disabled student/employee."

### Chief Minister's Self Employment Scheme
- Sikkim — https://www.myscheme.gov.in/schemes/cmses
- **Decision: occupation = unemployed**
  - "The applicant should be unemployed."

### Akhil Bharatiya Civil Services Pratiyogita
- Uttarakhand — https://www.myscheme.gov.in/schemes/abcsp
- **Decision: occupation = employee**
  - "The applicant must be an employee of a government department in Uttarakhand."

### Parivahan Scheme (GBCDC)
- Gujarat — https://www.myscheme.gov.in/schemes/psgbcdc
- **Decision: occupation = unemployed**
  - "The applicant should be unemployed."

### E-Rickshaw Kalyan Yojana
- Uttarakhand — https://www.myscheme.gov.in/schemes/erky
- **Decision: occupation = unemployed**
  - "The applicant should be currently unemployed."

### Bhesaj Krishi Vikas Yojana (Herbal Cultivation Programme)
- Uttarakhand — https://www.myscheme.gov.in/schemes/bkvyhcp
- **Decision: occupation = unemployed**
  - "The applicant must be unemployed."

### Direct Finance Scheme by NSFDC (GSCDC)
- Gujarat — https://www.myscheme.gov.in/schemes/dfsbnsfdc
- **Decision: occupation = unemployed**
  - "The applicant must be unemployed."

### Rise Together
- Jammu and Kashmir — https://www.myscheme.gov.in/schemes/rt
- **Decision: occupation = unemployed**
  - "The beneficiary must be unemployed."

### "Capital Investment Subsidy: SC/ST/Women Entrepreneurs" Component of the "Motivation of Entrepreneurs to Start Industries and Fiscal Assistance to Industries" Scheme
- Puducherry — https://www.myscheme.gov.in/schemes/cisscstwe-mesifai
- **Decision: occupation = entrepreneur**
  - "The applicant should be a Scheduled Caste/ Scheduled Tribe/ Woman Entrepreneur."

### Personal Interest Subsidy Scheme
- Uttarakhand — https://www.myscheme.gov.in/schemes/pissuk
- **Decision: occupation = unemployed**
  - "The applicant should be an educated unemployed youth who is no longer eligible for government service due to the age limit."

### Deen Dayal Upadhyaya Swawlamban Yojana
- Arunachal Pradesh — https://www.myscheme.gov.in/schemes/ddusy
- **Decision: occupation = unemployed**
  - "The applicant must be an unemployed individual."

### Post-Harvest Management
- Uttarakhand — https://www.myscheme.gov.in/schemes/phm
- **Decision: occupation = farmer,entrepreneur**
  - "The applicant must be an interested entrepreneur or farmer."

### "Rent Subsidy" under "Motivation of Entrepreneurs to Start Industries and Fiscal Assistance to Industries"
- Puducherry — https://www.myscheme.gov.in/schemes/rs-mesifai
- **Decision: occupation = entrepreneur**
  - "The applicant should be an Entrepreneur."

### Financial Assistance to Orphan Children of Ex-Servicemen
- Haryana — https://www.myscheme.gov.in/schemes/faocesm
- **Decision: occupation = unemployed**
  - "The applicant should be unemployed."

### Credit Based Schemes For SC - Term Loan (TL)
- Ministry Of Social Justice and Empowerment — https://www.myscheme.gov.in/schemes/cbssc-tl
- **Decision: occupation = entrepreneur**
  - "The applicant should be an entrepreneur of the Scheduled Caste Category."

### Arunachal Pradesh Entrepreneurship Challenge
- Arunachal Pradesh — https://www.myscheme.gov.in/schemes/apepc
- **Decision: occupation = entrepreneur**
  - "The applicant should be an Entrepreneur with good communication skills."
  - "The applicant should be an existing entrepreneur in your district."
  - rejected: "The applicant should be Self-employed people in innovative businesses." — an alternative we cannot model ("Self-employed people"): the real set is larger than the part we can name

### Goa Tribal's Employment Generation Programme Scheme
- Goa — https://www.myscheme.gov.in/schemes/gtegp
- **Decision: occupation = unemployed**
  - "The applicant should be Unemployed."

### Mumkin - Livelihood Generation Scheme
- Jammu and Kashmir — https://www.myscheme.gov.in/schemes/mlgs
- **Decision: occupation = unemployed**
  - "Applicant must be unemployed."

### Skilled Youth Startup Scheme
- Sikkim — https://www.myscheme.gov.in/schemes/syss
- **Decision: occupation = unemployed**
  - "Applicant must be unemployed and have completed at least Class V from a recognized school."

### Scheme for Establishment of Hi-Tech and Mini Dairy Units
- Haryana — https://www.myscheme.gov.in/schemes/sehtmdu
- **Decision: occupation = unemployed**
  - "The applicant must be unemployed (employment even in the private sector will bar an applicant from availing assistance under the Scheme)."

### Scheme for Providing Employment Opportunities to Scheduled Castes by Establishing Livestock Units
- Haryana — https://www.myscheme.gov.in/schemes/speoscelu
- **Decision: occupation = unemployed**
  - "The applicant must be unemployed (employment even in the private sector would bar an applicant from availing assistance under the Scheme)."

### A2. Sample of "farmer" (15 of 288)

### Assistance to Farmers to Purchase Heavy Farm Equipment (Tractor)
- Gujarat — https://www.myscheme.gov.in/schemes/afphfe
- **Decision: occupation = farmer**
  - "The applicant should be a landholding farmer."

### Distribution of Seeds of more productions verities / Hybrids verities Seeds and fertilizer at subsidies etc. to Adivasi farmers in Tribal Area: Distribution of Minor and Micro Elements - Gujarat
- Gujarat — https://www.myscheme.gov.in/schemes/distributionseedsguj
- **Decision: occupation = farmer**
  - "The applicant should be a farmer."

### Distribution of Nuclear Poly Hedrosis Virus
- Tamil Nadu — https://www.myscheme.gov.in/schemes/donpv
- **Decision: occupation = farmer**
  - "The beneficiary should be a Farmer."

### Planting Assistance Program for Hybrid Seeds of Vegetable Crops
- Gujarat — https://www.myscheme.gov.in/schemes/paphsvc
- **Decision: occupation = farmer**
  - "The applicant must be a farmer."

### Exhibition Fair and Publicity
- Madhya Pradesh — https://www.myscheme.gov.in/schemes/efap
- **Decision: occupation = farmer**
  - "The applicant must be a farmer."

### Rajiv Gandhi Kisan Nyay Yojana
- Chhattisgarh — https://www.myscheme.gov.in/schemes/rgkny
- **Decision: occupation = farmer**
  - "The applicant should be a marginal farmer, small farmer or large farmer."

### Organizing Block Demonstration on Polythene Mulch Technology in Groundnut
- Tamil Nadu — https://www.myscheme.gov.in/schemes/obdopmtig
- **Decision: occupation = farmer**
  - "The beneficiary should be a Farmer."

### Phool Vikash Yojana
- Bihar — https://www.myscheme.gov.in/schemes/fvy
- **Decision: occupation = farmer**
  - "The applicant should be a farmer."

### Payment Related to Wheat Procurement
- Madhya Pradesh — https://www.myscheme.gov.in/schemes/prtwp
- **Decision: occupation = farmer**
  - "The applicant should be a landholding farmer."

### Registration of Aromatic Plant Farmers - Centre for Aromatic Plants
- Uttarakhand — https://www.myscheme.gov.in/schemes/rapf
- **Decision: occupation = farmer**
  - "The applicant must be a farmer."

### Assistance for Area Expansion of Vegetable Crops through Hybrid Seed
- Gujarat — https://www.myscheme.gov.in/schemes/aaevcths
- **Decision: occupation = farmer**
  - "The applicant should be a farmer."

### Coffee Development Programme in North Eastern Region: Consolidation of Coffee
- Ministry Of Commerce And Industry — https://www.myscheme.gov.in/schemes/cdpnercc
- **Decision: occupation = farmer**
  - "The applicant must be a tribal grower."

### Pradhan Mantri Kisan Maandhan Yojana
- Ministry Of Agriculture and Farmers Welfare — https://www.myscheme.gov.in/schemes/pmkmdy
- **Decision: occupation = farmer**
  - "The applicant should be a Small or Marginal Farmer."

### Development and Maintenance of Orchard Cum Horti Nurseries
- Meghalaya — https://www.myscheme.gov.in/schemes/dmochn
- **Decision: occupation = farmer**
  - "The applicant should be a bonafide farmer engaged in agriculture."

### Rotavator/Thresher Machine Equipment Assistance Scheme
- Gujarat — https://www.myscheme.gov.in/schemes/rtmeas
- **Decision: occupation = farmer**
  - "The applicant should be a farmer."
  - rejected: "The applicant should be a farmer dependent on agriculture as the main source of livelihood." — an alternative we cannot model ("farmer dependent"): the real set is larger than the part we can name

### A3. Sample of "student" (15 of 332)

### Chief Minister’s College Students Rehabilitation Scheme (CMCSRS)
- Manipur — https://www.myscheme.gov.in/schemes/cmcsrs
- **Decision: occupation = student**
  - "The applicant should be a student."

### Grant of Stipends to the Physically Handicapped Students
- Goa — https://www.myscheme.gov.in/schemes/gsphs
- **Decision: occupation = student**
  - "The applicant must be a regular student of a recognized school"

### Backward Classes Foreign Study Scholarship Scheme
- Madhya Pradesh — https://www.myscheme.gov.in/schemes/bcfsss
- **Decision: occupation = student**
  - "The applicant should be a student with first class or 60% marks (or equivalent grade) in the previous examination."

### Divyangjan Scholarship Scheme
- Chhattisgarh — https://www.myscheme.gov.in/schemes/dssmp
- **Decision: occupation = student**
  - "The applicant should be a Student."
  - "The applicant should be a regular student in a college/technical school."

### Super IAS 500 Scholarship Manipur
- Manipur — https://www.myscheme.gov.in/schemes/alsias
- **Decision: occupation = student**
  - "The applicant must be a civil service student."

### Gagan Bharari Shiksha Yojana for SC Students
- Goa — https://www.myscheme.gov.in/schemes/gbsysc
- **Decision: occupation = student**
  - "The applicant should be a Student."

### Green Skill Development Programme (GSDP)
- Uttarakhand — https://www.myscheme.gov.in/schemes/gsdpuk
- **Decision: occupation = student**
  - "The applicant should be a student."
  - rejected: "The applicant should be a farmer/ youth or individual seeking self-employment." — an alternative we cannot model ("youth"): the real set is larger than the part we can name

### Pragati Scholarship Scheme For Girl Students (Technical Degree)
- Ministry of Education — https://www.myscheme.gov.in/schemes/psgs-deg
- **Decision: occupation = student**
  - "The applicant must be a Girl Student."

### S.T. Bus Pass Fee Concession Scheme For Government/ Non Government Primary, Secondary & Higher Secondary and Higher Technical Education Students
- Gujarat — https://www.myscheme.gov.in/schemes/stbpfcsgngpshshtes
- **Decision: occupation = student**
  - "The applicant must be a Student."

### Rajya Pratibha Khoj Pariksha Chhatravriti Yojana
- Rajasthan — https://www.myscheme.gov.in/schemes/rpkpcy
- **Decision: occupation = student**
  - "The applicant should be a student currently enrolled in Class 10 or Class 12."

### Hostel Facility for Students Availing Education in Delhi
- Madhya Pradesh — https://www.myscheme.gov.in/schemes/hfsaed
- **Decision: occupation = student**
  - "The applicant should be a regular student currently enrolled in or admitted to an undergraduate (first year) or higher class, or professional course at a government or recognized institution located in Delhi."

### Stipends to Students of Minority Caste for Technical and Vocational Courses after SSC
- Gujarat — https://www.myscheme.gov.in/schemes/ssmctvc
- **Decision: occupation = student**
  - "The applicant should be a student who has passed the Secondary School Certificate (SSC) examination."

### Sports Scholarship (UG) - Uttarakhand
- Uttarakhand — https://www.myscheme.gov.in/schemes/khelchhatravritiuk
- **Decision: occupation = student**
  - "The applicant must be a student."

### Top Class Education For Scheduled Caste Students
- Ministry Of Social Justice and Empowerment — https://www.myscheme.gov.in/schemes/tce-sc
- **Decision: occupation = student**
  - "The applicant should be a first-year student of the approved course for consideration under the fresh scholarship category."

### Vidhya Sadhana Yojana Gujarat
- Gujarat — https://www.myscheme.gov.in/schemes/vsyg
- **Decision: occupation = student**
  - "The applicant should be a girl student."

---

## C. Rejected mentions, a few per reason

### an alternative we cannot model ("…"): the real set is larger than the part we can name (113 sentences)

- [Maharashtra] "The applicant should be a student admitted/enrolled in a school recognized by the Govt. of Maharashtra."
- [Uttarakhand] "The applicant must be an interested Entrepreneur/NGO Scientist/Researcher/Teacher from Uttarakhand."
- [Tamil Nadu] "The beneficiary should be among the Top 10 meritorious students from each district."
- [Uttarakhand] "The applicant must be a student, teacher, woman, and the general public."
- [Bihar] "The applicant should be an individual farmers/ farmers group/ Farmers Producer Organisation (FPO)/ cooperative society or registered institution."
- [Puducherry] "The applicant must be a student appearing in Secondary School Leaving Certificate/Secondary School Certificate/Intermediate/Higher Secondary Public Examinations in Government Schools."
- [Madhya Pradesh] "The applicant must be a landless laborer/ marginal farmer/ small farmer."

### another group (a relative, a different occupation or a member) can also qualify, later in the sentence (10 sentences)

- [Uttarakhand] "The applicant must be a livestock farmer, a farmer producer company, a registered company under Section 8, or a self-help group based in Uttarakhand."
- [Sikkim] "The applicant should be a regular employee in service of the Government of Sikkim or the dependent family members of such employee (spouse; brother and/or sister; children (own or legally adopted); parents of self or spouse) (up to a maximu…"
- [Uttarakhand] "The applicant must be a student from a government or private school, college, or university, a researcher, or a member of a farmers’ group or self-help group."
- [Uttarakhand] "The applicant must be a farmer associated with a sugar mill area or a member of a cooperative society."
- [Uttarakhand] "The applicant must be a youth, a farmer, a member of a self-help group, or a livestock farmer."
- [Uttarakhand] "The applicant must be either a girl student, or a boy student belonging to the Scheduled Caste, Scheduled Tribe, or General Category BPL family."
- [Ministry Of Social Justice and Empowerment] "The applicant must be a student belonging to a Scheduled Caste, Denotified Nomadic, Semi Nomadic Tribe, Landless Agricultural Labourer, or a Traditional Artisan."

### negated wording (7 sentences)

- [Karnataka] "No member of the applicant's family shall be an employee of the State/Central/ Government PSU."
- [Karnataka] "No member of the applicant's family should be a State/Central Government employee."
- [Tripura] "None of the family members of the applicant should be a government employee."
- [Karnataka] "No family member of the applicant should be a State/Central Government employee."
- [Karnataka] "Exclusions No member of the applicant's family should be an employee of the State/Central/ Government Public Sector Units."
- [Tripura] "No member of the family of the applicant should be a government employee."
- [Karnataka] "No member of the applicant's family shall be an employee of the State/Central/ Government PSU."

### relaxation / preference / benefit tier, not a gate (5 sentences)

- [Ministry Of Personnel, Public Grievances And Pensions] "The applicant should be a Graduate (awaiting final year results) /Post Graduate or Research Student enrolled in reputed Universities/Institutions within India or abroad and preferably studying Law, IT, MBA, Social Sciences and associated su…"
- [Chhattisgarh] "The applicant should be a first-time cultivator of summer pulses, oilseeds, or maize to receive priority."
- [Kerala] "Note 03: 30% of the beneficiaries under the scheme shall be women entrepreneurs."
- [Chhattisgarh] "The applicant should be a landless, small or marginal farmer, BPL family member, milk co-operative society member, village resident on a milk collection route, Garva Yojana beneficiary, women SHG member, or an existing dairy farmer, as they…"
- [Dadra & Nagar Haveli and Daman & Diu] "The applicant must be divyang students are eligible for an additional 10% allowance."

### the occupation belongs to a relative or dependent, not the applicant (1 sentences)

- [Puducherry] "The child of the applicant should be a Student."

---

## D. Possible misses (sample of 25 of 90)

### National Career Service Centers For SC/STs (erstwhile Coaching-cum-Guidance Centre for SC/STs)
- Ministry Of Labour and Employment — https://www.myscheme.gov.in/schemes/ncscscst
  - "The applicant must be an unemployed jobseeker."
  - rejected: an alternative we cannot model ("unemployed jobseeker"): the real set is larger than the part we can name

### State Pre-metric Scholarship For Disabled
- Maharashtra — https://www.myscheme.gov.in/schemes/spremsd
  - "The applicant should be a student admitted/enrolled in a school recognized by the Govt. of Maharashtra."
  - rejected: an alternative we cannot model ("student admitted"): the real set is larger than the part we can name

### Entrepreneurship and Development Programme
- Uttarakhand — https://www.myscheme.gov.in/schemes/eadp
  - "The applicant must be an interested Entrepreneur/NGO Scientist/Researcher/Teacher from Uttarakhand."
  - rejected: an alternative we cannot model ("NGO Scientist"): the real set is larger than the part we can name

### Employment Linked Skill Training Programme (ELSTP)
- Uttarakhand — https://www.myscheme.gov.in/schemes/rpyelstp
  - "The applicant must be an unemployed, school dropout, or other underprivileged youth of the state."
  - rejected: an alternative we cannot model ("dropout"): the real set is larger than the part we can name

### Atma Nirbhar Bagwani Yojana
- Arunachal Pradesh — https://www.myscheme.gov.in/schemes/anby
  - "The applicant must be a resident and farmer of Arunachal Pradesh."
  - rejected: an alternative we cannot model ("resident"): the real set is larger than the part we can name

### Kisan Samriddhi Yojana Jharkhand
- Jharkhand — https://www.myscheme.gov.in/schemes/ksyj
  - "The applicant should be a farmer, self-help group, cooperative, or farmer producer organization registered in Jharkhand."
  - rejected: an alternative we cannot model ("self-help group"): the real set is larger than the part we can name

### Kisan Credit Card Scheme for Fisheries- Chief Minister Fishermen Prosperity Scheme
- Madhya Pradesh — https://www.myscheme.gov.in/schemes/kccsf-cmfps
  - "The applicant must be a landholding farmer, marginal farmer, small farmer, fish farmer, livestock owner, BPL beneficiary, unorganized worker card holder, or registered worker."
  - rejected: an alternative we cannot model ("livestock owner"): the real set is larger than the part we can name

### District Plan: Inter-Village Road Construction Scheme on Contributory Basis
- Uttarakhand — https://www.myscheme.gov.in/schemes/dpivrcscb
  - "The beneficiaries of the scheme shall be farmers, sugarcane societies, and sugar mills involved in the transportation of sugarcane within Uttarakhand."
  - rejected: an alternative we cannot model ("sugarcane societies"): the real set is larger than the part we can name

### Scheme for Margin Money Grant to Nano Units
- Kerala — https://www.myscheme.gov.in/schemes/smmgnu
  - "Note 03: 30% of the beneficiaries under the scheme shall be women entrepreneurs."
  - rejected: relaxation / preference / benefit tier, not a gate

### Jute Diversification Scheme
- Ministry Of Textiles — https://www.myscheme.gov.in/schemes/jds
  - "The applicant must be a reputed registered jute entrepreneur, manufacturer, exporter, merchant trader, non-governmental organization, cooperative society, federation, public sector undertaking, or organization."
  - rejected: an alternative we cannot model ("manufacturer"): the real set is larger than the part we can name

### Vrutti Protsaha Loan Scheme
- Karnataka — https://www.myscheme.gov.in/schemes/vpls
  - "No member of the applicant's family shall be an employee of the State/Central/ Government PSU."
  - rejected: negated wording

### Uttarakhand@25 Adarsh Champawat
- Uttarakhand — https://www.myscheme.gov.in/schemes/u25ac
  - "The beneficiaries must be farmers, entrepreneurs, self-help groups, students, researchers, and the general public of Champawat district of Uttarakhand."
  - rejected: an alternative we cannot model ("self-help groups"): the real set is larger than the part we can name

### Credit Enhancement Guarantee Scheme For The Scheduled Castes
- Ministry Of Social Justice and Empowerment — https://www.myscheme.gov.in/schemes/cegssc
  - "The applicant should be a Scheduled Caste entrepreneur, company, partnership firm, society, sole proprietorship firm, or individual entrepreneur as specified under the scheme."
  - rejected: an alternative we cannot model ("company"): the real set is larger than the part we can name

### Pradhan Mantri Uchchatar Shiksha Protsahan Yojana - Special Scholarship Scheme for Jammu & Kashmir and Ladakh
- Ministry of Education — https://www.myscheme.gov.in/schemes/pm-usp-sssjkl
  - "Merit list will be prepared for HSC and Lateral Entry students and the same shall be displayed on the student’s portal only for conduction of online counselling for final allotment of seats in colleges to eligible candidate’s subject to choice filling/availabi…"

### Training Programme for Sugarcane Farmers
- Uttarakhand — https://www.myscheme.gov.in/schemes/trainsugarfarmers
  - "The applicant must be a farmer associated with a sugar mill area or a member of a cooperative society."
  - rejected: another group (a relative, a different occupation or a member) can also qualify, later in the sentence

### Old Age Pension Scheme under Chief Minister’s Uzhavar Padhukappu Thittam
- Tamil Nadu — https://www.myscheme.gov.in/schemes/oapsucmupt
  - "The applicant should be farmer or a landless agricultural labour."
  - rejected: an alternative we cannot model ("landless agricultural labour"): the real set is larger than the part we can name

### Book Allowance to the Wards of Ex-Servicemen/Widows (Sainik Welfare)
- Puducherry — https://www.myscheme.gov.in/schemes/bawesmw-sw
  - "The applicant should be a Ward of an Unemployed ESM / Ward of the Widow of an ESM."

### Award of Cash Incentive to the Toppers at Regional Level and Students Scoring Centum in the Subjects Involving Theory in Secondary School Leaving Certificate/Secondary School Certificate/Intermediate/Higher Secondary Public Examinations in Government Schools in the Union Territory of Puducherry
- Puducherry — https://www.myscheme.gov.in/schemes/acitrlsscstsslcsscihspegsutp
  - "The applicant must be a student appearing in Secondary School Leaving Certificate/Secondary School Certificate/Intermediate/Higher Secondary Public Examinations in Government Schools."
  - rejected: an alternative we cannot model ("student appearing"): the real set is larger than the part we can name

### Livestock Health and Diseases Control
- Ministry of Fisheries,Animal Husbandry and Dairying — https://www.myscheme.gov.in/schemes/lhadc
  - "Beneficiary must be a bona fide farmer or livestock owner."
  - rejected: an alternative we cannot model ("livestock owner"): the real set is larger than the part we can name

### Financial Assistance for Setting up Crab Culture Unit
- Goa — https://www.myscheme.gov.in/schemes/fasuccu
  - "The applicant should be a Fish Farmer/ Individual/ Registered Self Help Group/ Societies, interested in the setting up of the Crab Farming Unit in the State of Goa."
  - rejected: an alternative we cannot model ("Self Help Group"): the real set is larger than the part we can name

### Breed Multiplication Farms - Uttarakhand Livestock Development Board
- Uttarakhand — https://www.myscheme.gov.in/schemes/bmf
  - "The applicant must be a livestock farmer, a farmer producer company, a registered company under Section 8, or a self-help group based in Uttarakhand."
  - rejected: another group (a relative, a different occupation or a member) can also qualify, later in the sentence

### Assistance for Damage to Agricultural Land and Other Losses
- Uttarakhand — https://www.myscheme.gov.in/schemes/aaoduk
  - "The applicant must be a farmer/family who has suffered disaster-related losses."
  - rejected: an alternative we cannot model ("family"): the real set is larger than the part we can name

### Scheme of Providing Assistance to Encourage Farmers for Adoption of Organic Farming
- Gujarat — https://www.myscheme.gov.in/schemes/spafof
  - "The applicant must be an Individual farmer or farmers group."
  - rejected: an alternative we cannot model ("farmers group"): the real set is larger than the part we can name

### Financial Assistance to Mussel Culture and Oyster Farming in Goa
- Goa — https://www.myscheme.gov.in/schemes/famcofg
  - "The applicant should be a Fish Farmer/ Individual/ Registered Self Help Groups/ Societies/ Associations, interested in setting up the Mussel Culture/ Oyster Farming Unit in Goa."
  - rejected: an alternative we cannot model ("Self Help Groups"): the real set is larger than the part we can name

### Organization of Various Conclaves and Felicitations to Encourage Women, Women Scientists, Teachers and Young Students
- Uttarakhand — https://www.myscheme.gov.in/schemes/ovcaewfstys
  - "The applicant must be a student, teacher, woman, and the general public."
  - rejected: an alternative we cannot model ("teacher"): the real set is larger than the part we can name
