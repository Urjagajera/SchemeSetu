# Land ownership and rural/urban residence — dry run (no database writes)

Schemes evaluated: 4722.

| | Schemes |
|---|---|
| Land ownership "yes" (applicant must own farming land) | 34 |
| Land ownership "no" (applicant must be landless) | 7 |
| Residence "rural" | 26 |
| Residence "urban" | 5 |
| Conflicting sentences (left null): land / residence | 0 / 0 |
| Schemes with a land or residence gate | 70 |
| ...of which have NO criteria row today (would get a new row) | 13 |
| Possible misses: land / residence | 136 / 13 |

Everything the parsers would store is listed in section A (the numbers are small). Please look for (a) wrong decisions, (b) rejected sentences that should have counted (section B), (c) misses (section C).

---

## A1. Land ownership "no" — all 7

### Yashwantrao Chavan Mukta Vasahat Yojana for VJNTs
- Maharashtra — https://www.myscheme.gov.in/schemes/ycmvyfvjnts
- **Decision: landOwnership = no**
- Driven by:
  - "The family of the applicant should be landless."

### Mukhyamantri Vas Sthal Kray Sahayata Yojana
- Bihar — https://www.myscheme.gov.in/schemes/mmvsksy
- **Decision: landOwnership = no**
- Driven by:
  - "The applicant must be landless and houseless."

### Mukhyamantri Majadoor Suraksha Yojana
- Madhya Pradesh — https://www.myscheme.gov.in/schemes/mmsymp
- **Decision: landOwnership = no**
- Driven by:
  - "Neither the applicant nor any member of his family should own agricultural land."

### Karma Veer Dadasaheb Gaikwad Sabalikaran & Swabhiman Yojana
- Maharashtra — https://www.myscheme.gov.in/schemes/kvdgssy
- **Decision: landOwnership = no**
- Driven by:
  - "The applicant should be landless."

### Aam Aadmi Bima Yojana (Maharashtra)
- Maharashtra — https://www.myscheme.gov.in/schemes/aabym
- **Decision: landOwnership = no**
- Driven by:
  - "The applicant's family should not own any agricultural land."

### Mukhyamantri Asangathit Mazdoor Yojana
- Madhya Pradesh — https://www.myscheme.gov.in/schemes/mamy-mp
- **Decision: landOwnership = no**
- Driven by:
  - "The applicant must not possess agricultural land."

### Aam Aadmi Bima Yojana
- Ministry Of Labour and Employment — https://www.myscheme.gov.in/schemes/aaby
- **Decision: landOwnership = no**
- Driven by:
  - "The applicant should be part of a rural landless household."

---

## A2. Land ownership "yes" — all 34

### Assistance to Scheduled Caste Farmers for Installation of Submersible / Centrifugal Motor Pumpsets With Accessories
- Puducherry — https://www.myscheme.gov.in/schemes/ascfiscmpa
- **Decision: landOwnership = yes**
- Driven by:
  - "The applicant should hold a minimum of 1.5 acres of land under the command area of the tubewell to be constructed and the applicant should have ownership of the land at least for 2 years and should have a clear ownership title deed in his/her name."

### Anti Bird Net
- Rajasthan — https://www.myscheme.gov.in/schemes/abn
- **Decision: landOwnership = yes**
- Driven by:
  - "The applicant must have ownership of cultivable land, his own fruit orchard, and an irrigation source."

### Scheme to Provide Financial Assistance to Farmers for Purchasing Sanedo Agricultural Equipment
- Gujarat — https://www.myscheme.gov.in/schemes/spfasae
- **Decision: landOwnership = yes**
- Driven by:
  - "The applicant must be a landholding farmer."

### Scheme for Assistance on Purchase of Smartphone by the Farmers
- Gujarat — https://www.myscheme.gov.in/schemes/sapsf
- **Decision: landOwnership = yes**
- Driven by:
  - "The applicant should own a land."

### Mini Sprinkler Sanyantr
- Rajasthan — https://www.myscheme.gov.in/schemes/mss
- **Decision: landOwnership = yes**
- Driven by:
  - "The agricultural land should be owned by the applicant."

### Kharmore Sonchidia Award Scheme
- Madhya Pradesh — https://www.myscheme.gov.in/schemes/ksas
- **Decision: landOwnership = yes**
- Driven by:
  - "The applicant should own private land."
- Mentions REJECTED:
  - "The applicant should be a farmer or landowner." — owning land is one of the ways to qualify ("farmer or landowner"), not the rule

### Assistance to Farmers to Purchase Heavy Farm Equipment (Tractor)
- Gujarat — https://www.myscheme.gov.in/schemes/afphfe
- **Decision: landOwnership = yes**
- Driven by:
  - "The applicant should be a landholding farmer."

### Supply of Fodder Minikit
- Gujarat — https://www.myscheme.gov.in/schemes/sofmg
- **Decision: landOwnership = yes**
- Driven by:
  - "The applicant must own agricultural land."

### Soil Health Card Scheme - Uttarakhand
- Uttarakhand — https://www.myscheme.gov.in/schemes/shc
- **Decision: landOwnership = yes**
- Driven by:
  - "The farmer must own agricultural land in the state and be actively engaged in farming activities."

### Farmer Pension Scheme
- Uttarakhand — https://www.myscheme.gov.in/schemes/kpy
- **Decision: landOwnership = yes**
- Driven by:
  - "The applicant must be a farmer actively engaged in cultivating their own land."
  - "The applicant must own and cultivate up to 2 hectares of agricultural land."

### Scheme for Loan and Subsidy for Manure and Fertilizer-DNH&DD
- Dadra & Nagar Haveli and Daman & Diu — https://www.myscheme.gov.in/schemes/slsmf
- **Decision: landOwnership = yes**
- Driven by:
  - "The applicant should have a land holding of up to 2 hectares."

### Namo Shetkari Mahasanman Nidhi Yojana
- Maharashtra — https://www.myscheme.gov.in/schemes/namo-shetkari-mahasanman-nidhi-yojana
- **Decision: landOwnership = yes**
- Driven by:
  - "Cultivable land holding farmers families (comprising of husband, wife and minor children) having land holding on dated 01.02.2019 are eligible for both PM KISAN & NSMNY scheme."

### Vermicompost Ikai
- Rajasthan — https://www.myscheme.gov.in/schemes/vi
- **Decision: landOwnership = yes**
- Driven by:
  - "The Applicants must Cultivate horticultural crops on a minimum of 0.4 hectares of own land."

### Use of Advanced Drone Technology (Agriculture Aircraft) in Agriculture Sector
- Gujarat — https://www.myscheme.gov.in/schemes/uadtas
- **Decision: landOwnership = yes**
- Driven by:
  - "The beneficiary should be land holder."

### Paramparagat Krishi Vikas Yojana - Uttarakhand
- Uttarakhand — https://www.myscheme.gov.in/schemes/pkvyuk
- **Decision: landOwnership = yes**
- Driven by:
  - "The farmer must own agricultural land within the state."

### Pradhan Mantri Kisan Maandhan Yojana
- Ministry Of Agriculture and Farmers Welfare — https://www.myscheme.gov.in/schemes/pmkmdy
- **Decision: landOwnership = yes**
- Driven by:
  - "The applicant should have cultivable landholding up to 2 hectares as per State or Union Territory land records."

### Nalkoop Khanan Yojana- Madhya Pradesh
- Madhya Pradesh — https://www.myscheme.gov.in/schemes/nkymp
- **Decision: landOwnership = yes**
- Driven by:
  - "The applicant should own agricultural land within the state."

### Operation of Ashram Hostels
- Rajasthan — https://www.myscheme.gov.in/schemes/oahr
- **Decision: landOwnership = yes**
- Driven by:
  - "The applicant's family should not own more than 15 bighas of agricultural land."

### Procurement of Food Grains From Farmers at Support Price
- Madhya Pradesh — https://www.myscheme.gov.in/schemes/pfgfsp
- **Decision: landOwnership = yes**
- Driven by:
  - "The applicant should be a landholding farmer."

### Balram Talab Yojana
- Madhya Pradesh — https://www.myscheme.gov.in/schemes/bty
- **Decision: landOwnership = yes**
- Driven by:
  - "The applicant must construct the pond on their own land."

### Payment Related to Wheat Procurement
- Madhya Pradesh — https://www.myscheme.gov.in/schemes/prtwp
- **Decision: landOwnership = yes**
- Driven by:
  - "The applicant should be a landholding farmer."

### Mukhya Mantri Mahila Kisan Sashaktikaran Yojana
- Gujarat — https://www.myscheme.gov.in/schemes/mmksy
- **Decision: landOwnership = yes**
- Driven by:
  - "Women farmers who own or operate agricultural land are eligible to apply."
  - "Land Holding: Women farmers who own or operate agricultural land are eligible to apply."

### Assistance to General Farmers for Sinking Tubewell
- Puducherry — https://www.myscheme.gov.in/schemes/agfst
- **Decision: landOwnership = yes**
- Driven by:
  - "The applicant should have ownership of the land for at least 2 years and a clear ownership title deed in his/her name."

### Assistance to Scheduled Caste Farmers for Sinking Tubewell
- Puducherry — https://www.myscheme.gov.in/schemes/ascfst
- **Decision: landOwnership = yes**
- Driven by:
  - "The applicant should have ownership of the land for at least 2 years and a clear ownership title deed in his/her name."

### Sinchai Pipeline Karyakram
- Rajasthan — https://www.myscheme.gov.in/schemes/spk
- **Decision: landOwnership = yes**
- Driven by:
  - "The agricultural land should be owned by the applicant."
  - "Applicants must own at least 2 bighas of cultivable agricultural land."

### Fal Podharopan Yojana
- Madhya Pradesh — https://www.myscheme.gov.in/schemes/fpy
- **Decision: landOwnership = yes**
- Driven by:
  - "The applicant should own private land."

### Krishak Bandhu Scheme
- West Bengal — https://www.myscheme.gov.in/schemes/kbs
- **Decision: landOwnership = yes**
- Driven by:
  - "The applicant must own cultivable land (up to 2 acres)."

### Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)
- Ministry Of Agriculture and Farmers Welfare — https://www.myscheme.gov.in/schemes/pm-kisan
- **Decision: landOwnership = yes**
- Driven by:
  - "All landholding farmers' families, which have cultivable land holding in their names are eligible to get benefit under the scheme."

### Hamara Ped Hamara Dhan
- Uttarakhand — https://www.myscheme.gov.in/schemes/otows
- **Decision: landOwnership = yes**
- Driven by:
  - "The applicant must have either their own private land or a joint landholding suitable for plantation."

### Free Electricity Supply Scheme
- Madhya Pradesh — https://www.myscheme.gov.in/schemes/fess
- **Decision: landOwnership = yes**
- Driven by:
  - "The applicant must be a farmer owning agricultural land up to 1 hectare."

### Atma Nirbhar Plantation Yojana
- Arunachal Pradesh — https://www.myscheme.gov.in/schemes/anpyap
- **Decision: landOwnership = yes**
- Driven by:
  - "The applicant should have landholding between 0.50 hectares and 25 hectares."

### Registration for Crop Procurement
- Madhya Pradesh — https://www.myscheme.gov.in/schemes/rfcp
- **Decision: landOwnership = yes**
- Driven by:
  - "The applicant should be a landholding farmer."

### Scheme to Provide Financial Assistance to Purchase Solar Power Unit/Kit for Solar Fencing around the Farm
- Gujarat — https://www.myscheme.gov.in/schemes/spatsp
- **Decision: landOwnership = yes**
- Driven by:
  - "Only one landholder mentioned in the 8-A land record shall be eligible for the benefit."
  - "The selected landholder must have the consent of all other joint landholders."
- Mentions REJECTED:
  - "For Joint Landholder Farmers:" — heading that introduces a list or segment, not a rule

### Assistance to General Farmers for Installation of Submersible / Centrifugal Motor Pumpsets With Accessories
- Puducherry — https://www.myscheme.gov.in/schemes/agfiscmpwa
- **Decision: landOwnership = yes**
- Driven by:
  - "The applicant should hold a minimum of 1.5 acres of land under the command area of the tubewell to be constructed and the applicant should have ownership of the land at least for 2 years and should have a clear ownership title deed in his/her name."

---

## A3. Residence "rural" — all 26

### Gausevak Training (Initial and Refresher)
- Madhya Pradesh — https://www.myscheme.gov.in/schemes/gtiar
- **Decision: residence = rural**
- Driven by:
  - "The applicant should be from a rural area."

### Halpati Housing Scheme
- Gujarat — https://www.myscheme.gov.in/schemes/hhs
- **Decision: residence = rural**
- Driven by:
  - "The applicant should be a resident of rural areas within the specified districts."

### Birsa Awas Nirman Yojana
- Jharkhand — https://www.myscheme.gov.in/schemes/bany
- **Decision: residence = rural**
- Driven by:
  - "Only individuals residing in rural areas are eligible."

### INDIRAMMA Disabled Pension (Rural)
- Andhra Pradesh — https://www.myscheme.gov.in/schemes/idp-andhra
- **Decision: residence = rural**
- Driven by:
  - "The applicant should be from a rural area."

### Mukhyamantri Gramin Street Vendor Rin Yojana
- Madhya Pradesh — https://www.myscheme.gov.in/schemes/mgsvry
- **Decision: residence = rural**
- Driven by:
  - "The applicant must reside in a rural area."
- Mentions REJECTED:
  - "The applicant must be applying for a loan for an existing enterprise located in a rural area." — mentions rural/urban but not as where the applicant lives

### Cultivation of Aromatic Plants under MGNREGA - Centre for Aromatic Plants
- Uttarakhand — https://www.myscheme.gov.in/schemes/capmgnrega
- **Decision: residence = rural**
- Driven by:
  - "The applicant must be a farmer residing in a rural area of Uttarakhand."

### Swachh Bharat Mission – Grameen PHASE I
- Ministry Of Jal Shakti — https://www.myscheme.gov.in/schemes/sbm-g-i
- **Decision: residence = rural**
- Driven by:
  - "The applicant should be from a rural household that lacked a toilet before the scheme."

### Gaon Ki Beti
- Madhya Pradesh — https://www.myscheme.gov.in/schemes/gkb
- **Decision: residence = rural**
- Driven by:
  - "The girl must reside in a rural area and possess a "Gaon Ki Beti" (Daughter of the Village) certificate."

### Rural Girls’ Incentive Scheme
- Tamil Nadu — https://www.myscheme.gov.in/schemes/rgis
- **Decision: residence = rural**
- Driven by:
  - "The beneficiary should be from a rural area."

### Mukhyamantri Gram Parivahan Yojana
- Bihar — https://www.myscheme.gov.in/schemes/mgpy
- **Decision: residence = rural**
- Driven by:
  - "The applicant must belong to a rural area."

### Chief Minister Rural Path Vendor Loan Scheme
- Madhya Pradesh — https://www.myscheme.gov.in/schemes/cmrpvls
- **Decision: residence = rural**
- Driven by:
  - "The applicant should be a resident of a rural area."
- Mentions REJECTED:
  - "The applicant should be a small trader or vendor from the rural poor class." — mentions rural/urban but not as where the applicant lives

### INDIRAMMA Old Age Pension (Rural)
- Andhra Pradesh — https://www.myscheme.gov.in/schemes/ioap
- **Decision: residence = rural**
- Driven by:
  - "The applicant should be from a rural area."

### Mahatma Gandhi National Rural Employment Guarantee Act
- Ministry Of Rural Development — https://www.myscheme.gov.in/schemes/mgnrega
- **Decision: residence = rural**
- Driven by:
  - "The applicant must be residing in a Rural Area."

### Mukhyamantri Gramin Awas Yojana
- Bihar — https://www.myscheme.gov.in/schemes/mgawb
- **Decision: residence = rural**
- Driven by:
  - "The applicant must belong to rural area."

### INDIRAMMA Weavers Pension (Rural)
- Andhra Pradesh — https://www.myscheme.gov.in/schemes/iwp
- **Decision: residence = rural**
- Driven by:
  - "The applicant should be from a rural area."

### Top Working Program
- Madhya Pradesh — https://www.myscheme.gov.in/schemes/twp
- **Decision: residence = rural**
- Driven by:
  - "The applicant must belong to rural area."

### Aam Aadmi Bima Yojana (Maharashtra)
- Maharashtra — https://www.myscheme.gov.in/schemes/aabym
- **Decision: residence = rural**
- Driven by:
  - "The applicant should be residing in a rural area."

### Nandi Shala Yojana
- Madhya Pradesh — https://www.myscheme.gov.in/schemes/nsymp
- **Decision: residence = rural**
- Driven by:
  - "The applicant should be residing in a rural area of Madhya Pradesh."

### Deendayal Upadhyay Gram Jyoti Yojana
- Madhya Pradesh — https://www.myscheme.gov.in/schemes/dugjy
- **Decision: residence = rural**
- Driven by:
  - "The applicant should be residing in a rural area."

### Antyodaya Gruha Yojana: Incentive to Beneficiaries
- Odisha — https://www.myscheme.gov.in/schemes/agy-itb
- **Decision: residence = rural**
- Driven by:
  - "The applicant household must be residing in rural Odisha and must be houseless or living in a kutcha house."
- Mentions REJECTED:
  - "The applicant must be a beneficiary of Pradhan Mantri Awaas Yojana (Gramin), PM-JANMAN, or any other Government-funded rural housing scheme." — mentions rural/urban but not as where the applicant lives

### Antyodaya Gruha Yojana: Construction of New House
- Odisha — https://www.myscheme.gov.in/schemes/agy
- **Decision: residence = rural**
- Driven by:
  - "The applicant household must be residing in rural Odisha and must be houseless or living in a kutcha house."
- Mentions REJECTED:
  - "Lower-income households that are eligible but left out of existing Government rural housing schemes." — mentions rural/urban but not as where the applicant lives

### Aam Aadmi Bima Yojana
- Ministry Of Labour and Employment — https://www.myscheme.gov.in/schemes/aaby
- **Decision: residence = rural**
- Driven by:
  - "The applicant should be part of a rural landless household."

### Mukhyamantri Madad Yojana
- Madhya Pradesh — https://www.myscheme.gov.in/schemes/mmmy
- **Decision: residence = rural**
- Driven by:
  - "The beneficiary should reside in a rural area."

### Mukhyamantri Alpsankhyak Rozgar Rinn Yojana
- Bihar — https://www.myscheme.gov.in/schemes/marry
- **Decision: residence = rural**
- Driven by:
  - "Reside in a rural area"

### INDIRAMMA Widow Pension (Rural)
- Andhra Pradesh — https://www.myscheme.gov.in/schemes/iwp-andhra
- **Decision: residence = rural**
- Driven by:
  - "The applicant should be from a rural area."

### Mukhyamantri Gramin Peyjal Nishchay Yojana
- Bihar — https://www.myscheme.gov.in/schemes/mgpny
- **Decision: residence = rural**
- Driven by:
  - "The applicant must be a resident of a rural area in Bihar."

---

## A4. Residence "urban" — all 5

### INDIRAMMA Old Age Pension (Urban)
- Andhra Pradesh — https://www.myscheme.gov.in/schemes/ioap-u
- **Decision: residence = urban**
- Driven by:
  - "The applicant should be from an urban area."

### INDIRAMMA Widow Pension (Urban)
- Andhra Pradesh — https://www.myscheme.gov.in/schemes/iwp-urban
- **Decision: residence = urban**
- Driven by:
  - "The applicant should be from an urban area."

### INDIRAMMA Disabled Pension (Urban)
- Andhra Pradesh — https://www.myscheme.gov.in/schemes/idp-u
- **Decision: residence = urban**
- Driven by:
  - "The applicant should be from an urban area."

### INDIRAMMA Weavers Pension (Urban)
- Andhra Pradesh — https://www.myscheme.gov.in/schemes/iwp-u
- **Decision: residence = urban**
- Driven by:
  - "The applicant should be from an urban area."

### Water Connection for ₹100 to BPL/Poor Families Residing in Urban Areas of Uttarakhand
- Uttarakhand — https://www.myscheme.gov.in/schemes/wcbplpfruauk
- **Decision: residence = urban**
- Driven by:
  - "The applicant must be a resident of an urban area in Uttarakhand."

---

## B1. Land: rejected mentions, a few per reason

### leased / rented / allotted land also allowed: ownership is not required (73 sentences)

- [Chhattisgarh] "Leased landholders."
- [Gujarat] "The applicant must have their own private land or a minimum 10-year lease agreement for land to avail construction-related assistance on land."
- [Uttarakhand] "The farmer must either own agricultural land or have land on lease."
- [Gujarat] "The beneficiary should have either his/her own land or will have to take land for two years on a lease base."
- [Gujarat] "The applicant must have own land or government-allotted land for shrimp farming."
- [West Bengal] "The applicant should have sufficient land under his possession (own land/leased/hired) for setting up the FMB/FMH."

### a condition ("if ...", "where ... is required"), not a requirement on every applicant (11 sentences)

- [Uttarakhand] "If the landowner becomes a partner with the applicant as a co-borrower or guarantor, the grant amount will be payable only to the applicant."
- [Meghalaya] "The applicant should possess their own land (for construction in case of a dwelling house)."
- [Uttarakhand] "If the farmer owns land, the maximum land allowed per beneficiary is 4 hectares and the minimum land allowed is 0.02 hectares."
- [Gujarat] "Applicant must have own private land/leased land to avail new pond construction assistance for fish farming (In case of two or more land holders consent form of other land holders must be submitted)."
- [Gujarat] "Note: If the beneficiary does not own land, the dairy farm can be established on leased land for a minimum of 7 (seven) years."
- [West Bengal] "In case the beneficiary does not own land for the construction of the dwelling house, the State Government will mobilize vested and other lands whenever possible for providing housing facilities to such families."

### land for a business, house site or premises, not farming land (10 sentences)

- [Gujarat] "The applicant must have their own land of 1000 to 1200 square feet area."
- [Ministry Of Culture] "The applicant should own the land where the museum is situated or proposed to be constructed."
- [Jharkhand] "The applicant must own land for house construction."
- [Uttarakhand] "The applicant's unit should be established on fully owned land."
- [Uttarakhand] "The applicant should have their own land for constructing a house."
- [Goa] "The applicant must have the cattle shed constructed on their own land."

### land held by a group or organisation, not the applicant (7 sentences)

- [Madhya Pradesh] "The applicant should be a landholding farmer/group-farmer."
- [Gujarat] "Taluka and District Purchase and Sale Associations should have their own land."
- [Gujarat] "The Society must have its own land available for the construction of the Dudhghar or Godown."
- [Gujarat] "The applicant must be a landholding farmer or a farmer group"
- [Uttarakhand] "Any individual, founder, developer, partnership firm, LLP, company, or institution legally registered under the Companies Act, Societies Act, or Limited Liability Partnership Act, as well as entities operating in Joint Venture or Public-Pri…"
- [Gujarat] "The Society must have its own land available for the construction of the Dudhghar or Godown."

### ownership of land that is not clearly farming land (the profile asks about cultivable land) (5 sentences)

- [Maharashtra] "The applicant should have his/her own land"
- [Uttarakhand] "All landowners in the Haridwar district of Uttarakhand are eligible."
- [Uttarakhand] "All landowners in the Haridwar district of Uttarakhand are eligible."
- [Madhya Pradesh] "The applicant must be a landowner who desires to take responsibility for the management of any tree covered area."
- [Uttarakhand] "All landowners in the Haridwar district of Uttarakhand are eligible."

### mentions ownership but is not phrased as an eligibility rule (4 sentences)

- [Bihar] "All such farmers cultivate their own land."
- [Rajasthan] "Own agricultural land in his/her own name."
- [Bihar] "Such farmers do farming on their own land as well as on the land of others."
- [Jharkhand] "The landowners with verifiable land records (minimum 0.5 acres, maximum 50 acres)."

### relaxation / preference / benefit tier, not a gate (4 sentences)

- [Uttarakhand] "If land is required for implementing the scheme, the applicant must either be the owner of the land or, if the land is in the name of a close relative, the mortgage of the land will be acceptable as priority security."
- [Gujarat] "The institution should possess 100% ownership of the land required for the project."
- [Uttarakhand] "Preference will also be given to applicant institutions that own land or have taken land on lease for at least 30 years."
- [Chhattisgarh] "The applicant should be a landless, small or marginal farmer, BPL family member, milk co-operative society member, village resident on a milk collection route, Garva Yojana beneficiary, women SHG member, or an existing dairy farmer, as they…"

### land paperwork (certificate / declaration / copy), not the rule itself (3 sentences)

- [Madhya Pradesh] "The applicant (Landowner) must attach a declaration regarding land title/possession, including an attested photocopy of the latest land records (Khasra)."
- [Haryana] "The applicant, having their own land, must furnish revenue records with a clear land title."
- [Madhya Pradesh] "The applicant should be eligible to obtain a landholder certificate in the village population."

### heading that introduces a list or segment, not a rule (2 sentences)

- [Goa] "The following entities owning land not less than 2,000 square meters within the Municipal jurisdiction shall be eligible for the benefit under this scheme:"
- [Gujarat] "For Joint Landholder Farmers:"

### owning land is one of the ways to qualify ("farmer or landowner"), not the rule (1 sentences)

- [Madhya Pradesh] "The applicant should be a farmer or landowner."

### landholder is one of several groups that may apply (1 sentences)

- [Madhya Pradesh] "The applicant must be a landholding farmer, marginal farmer, small farmer, fish farmer, livestock owner, BPL beneficiary, unorganized worker card holder, or registered worker."

### "landless" is one group in a list, not a requirement (1 sentences)

- [Chhattisgarh] "Under the landless agricultural laborer families of Gram Panchayat / Nagar Panchayat area, such as shepherd, carpenter, blacksmith, cobbler, barber, washerman, priest - families associated with Pauni - Pasari system, forest produce collecto…"

---

## B2. Residence: rejected mentions, a few per reason

### mentions rural/urban but not as where the applicant lives (270 sentences)

- [Uttarakhand] "To form a Self-Help Group, the beneficiary must belong to an urban body."
- [Haryana] "The applicant will be eligible for input cost subsidy provided by the State Government only for the expansion of fisheries in urban or semi-urban areas under the construction of new ponds."
- [Gujarat] "This scheme of the State Govt. being poor-oriented the persons registered Below the Poverty Line in rural areas may avail the benefit of the scheme."
- [Karnataka] "The applicant's annual family income should not exceed ₹30,000/ in rural areas and ₹25,000/- in urban areas."
- [Haryana] "The applicant's annual family income should not exceed ₹1,80,000/- in both rural and urban areas."
- [Uttar Pradesh] "The annual income of the applicant or his family is within the definition of the poverty line (currently fixed at Rs. 46,080/- in rural areas and Rs. 56,460/- per family per year in urban areas) will be eligible for the grant."

### an amount or income limit that differs by area, not a residence gate (8 sentences)

- [Maharashtra] "If the applicant resides in an urban area, his/her total household income should be less than ₹50,000."
- [Gujarat] "The applicant's annual income must not exceed ₹1,50,000/- (if residing in urban area) and ₹1,20,000/- (if residing in rural area)."
- [Maharashtra] "If the applicant resides in a rural area, his/her total household income should be less than ₹40,000."
- [Uttar Pradesh] "The family income of the applicant should not be more than Rs. 56, 450/- if the family is from the urban area and Rs. 46, 080/- if the family is from the rural area."
- [Gujarat] "The applicant must have an annual income not exceeding ₹1,20,000/- (One Lakh Twenty Thousand Rupees), if residing in rural areas."
- [Odisha] "The annual income of the artist shall not exceed ₹50,000/- only for the artists belonging to the Rural Area and ₹60,000/- only for the artists belonging to the Urban Area or as may further be determined by the Government from time to time."

### a place of work or study, a local body or paperwork, not where the applicant lives (2 sentences)

- [Uttarakhand] "This benefit is applicable only to villages located within a 2-kilometer radius of the trekking traction center identified by the Tourism Department, and these villages must be separate from urban areas."
- [Haryana] "The students claiming the benefit of rural area must submit the rural area school certificate of passing 11th and 12th class from the rural area school duly signed by the Principal of the school, Sarpanch/Gram Sachiv of the village panchaya…"

### mentions residence but is not phrased as an eligibility rule (1 sentences)

- [Madhya Pradesh] "The applicant can be a resident of the urban area of MP state."

---

## C1. Land: possible misses (sample of 25 of 136)

### Sub-mission On Agriculture Mechanization
- Ministry Of Agriculture and Farmers Welfare — https://www.myscheme.gov.in/schemes/smam
  - "All landholding farmers' families, Self Help Groups (SHGs), User Groups, Cooperative Societies, Farmer Producer Organizations (FPOs) and Entrepreneurs"

### Old Age Pension Scheme under Chief Minister’s Uzhavar Padhukappu Thittam
- Tamil Nadu — https://www.myscheme.gov.in/schemes/oapsucmupt
  - "The applicant should be farmer or a landless agricultural labour."

### Plant Protection Scheme
- Meghalaya — https://www.myscheme.gov.in/schemes/pps
  - "The applicant should be a bonafide farmer engaged in Agriculture, possessing own or leased land of at least 0.2 (hectares) or more."

### Plantation Crop Development Scheme
- Meghalaya — https://www.myscheme.gov.in/schemes/pcds
  - "The applicant should be a bonafide farmer engaged in Agriculture, possessing own or leased land of at least 0.2 (hectares) or more."

### Kisan Credit Card Scheme for Fisheries- Chief Minister Fishermen Prosperity Scheme
- Madhya Pradesh — https://www.myscheme.gov.in/schemes/kccsf-cmfps
  - "The applicant must be a landholding farmer, marginal farmer, small farmer, fish farmer, livestock owner, BPL beneficiary, unorganized worker card holder, or registered worker."

### Meghalaya Agriculture Warehouse Scheme
- Meghalaya — https://www.myscheme.gov.in/schemes/maws
  - "The applicant should have ownership of the land where the warehouse is proposed or leased land for at least the next 10 years."
  - "The applicant should possess land, either self-owned or leased, duly verified by the competent authority."

### Farm Machinery Bank (FMB)/Farm Machinery Hub (FMH)
- West Bengal — https://www.myscheme.gov.in/schemes/fmh
  - "The applicant should have sufficient land under his possession (own land/leased/hired) for setting up the FMB/FMH."

### Dr. Ambedkar Awas Yojana
- Gujarat — https://www.myscheme.gov.in/schemes/daay
  - "A scheduled caste beneficiary can also be given the benefit under this scheme if his adult sons or brother builds a house on the first floor of the person whose name currently has a house on the ground floor to build his own house with the consent of the house…"

### Establishment of Broiler Farms
- Uttarakhand — https://www.myscheme.gov.in/schemes/ebfuk
  - "The applicant must own land or have land on lease."

### Meghalaya Sports & Wellness Centre Scheme
- Meghalaya — https://www.myscheme.gov.in/schemes/mswcs
  - "The applicant must possess land, either self-owned or on lease, verified by the competent authority."
  - "The entity must possess land, either self-owned or on lease, verified by the competent authority."

### Deen Dayal Upadhyaya Sahkarita Kisan Kalyan Yojana
- Uttarakhand — https://www.myscheme.gov.in/schemes/dduskky
  - "(Note: A small farmer is one who owns up to 5 acres of unirrigated land or up to 2.5 acres of irrigated land."
  - "A marginal farmer is one who owns up to 2.5 acres of unirrigated land or up to 1.25 acres of irrigated land.)"

### Pradhan Mantri Garib Kalyan Anna Yojana
- Ministry Of Finance — https://www.myscheme.gov.in/schemes/pm-gkay
  - "The applicant should be a landless agricultural laborer, a marginal farmer, or a rural artisan or craftsman (such as a potter, tanner, weaver, blacksmith, or carpenter); a slum dweller; or a person earning a livelihood on a daily basis in the informal sector (…"

### Subsidy for Developing Business Premises for Persons with Disabilities
- Haryana — https://www.myscheme.gov.in/schemes/sdbppd
  - "The land on which commercial/business complexes are proposed to be constructed should be the applicant's own or it should be on long term lease for more than 20 years from a government agency."

### Kisan Samriddhi Yojana Jharkhand
- Jharkhand — https://www.myscheme.gov.in/schemes/ksyj
  - "The applicant must own or have access to land near a water source."

### Spices Development Ginger, Turmeric, Black Pepper, Cardamom, Coriander, Cinnamon and Chillies
- Meghalaya — https://www.myscheme.gov.in/schemes/sdgtbpcccc
  - "The applicant should possess their own or leased land of at least 0.2 (hectares) or more."

### Pradhan Mantri Matsya Sampada Yojana (PMMSY-Inland): Backyard Ornamental Fish Rearing Unit - Gujarat
- Gujarat — https://www.myscheme.gov.in/schemes/pmmsybofrguj
  - "The applicant must have their own private land or a minimum 10-year lease agreement for land to avail construction-related assistance on land."

### Chief Minister's Building and Other Construction Workers Housing (Rural) Scheme
- Madhya Pradesh — https://www.myscheme.gov.in/schemes/cmbocwhrs
  - "The applicant should be willing to construct a house on agricultural land owned by them."
  - "The applicant should be eligible to obtain a landholder certificate in the village population."

### Veer Chandra Singh Garhwali Paryatan Swarojgar Yojana
- Uttarakhand — https://www.myscheme.gov.in/schemes/vcsgpsyuk
  - "If land is required for implementing the scheme, the applicant must either be the owner of the land or, if the land is in the name of a close relative, the mortgage of the land will be acceptable as priority security."
  - "If the landowner becomes a partner with the applicant as a co-borrower or guarantor, the grant amount will be payable only to the applicant."

### Establishment of 1 to 20 Milch Animal Farm
- Gujarat — https://www.myscheme.gov.in/schemes/eotmaf
  - "The applicant must be a livestock farmer, which includes agricultural laborers, small and marginal farmers, landless people, Maldhari (pastoralists), and educated unemployed individuals."

### Regional Centre for Training and Production of Mushroom
- Meghalaya — https://www.myscheme.gov.in/schemes/rctpm
  - "The applicant should be a bonafide farmer engaged in agriculture, possessing own or leased land of at least 0.2 (hectares) or more."

### Scheme For Subsidy On Interest For Establishment Of 1 To 20 Milch Animal Farm For Scheduled Tribe
- Gujarat — https://www.myscheme.gov.in/schemes/ssiemafst
  - "Note 01: The land should be owned by a member of the family or a beneficiary of the scheme."

### Pradhan Mantri Matsya Sampada Yojana (PMMSY-Inland): Establishment of Large RAS Culture System Gujarat
- Gujarat — https://www.myscheme.gov.in/schemes/pmmsyelrasguj
  - "The applicant must have their own private land or a minimum 10-year lease agreement for land to avail construction-related assistance on land."

### Financial Assistance for setting up of Ornamental Fish Unit in Goa
- Goa — https://www.myscheme.gov.in/schemes/fasuofug
  - "The applicant should have own/ leased land, adequate to set up an ornamental unit."

### Scheme for Small Business Owners of Scheduled Castes to Buy a Place of Business/Shop
- Gujarat — https://www.myscheme.gov.in/schemes/ssboscbpbs
  - "If the applicant constructs on his own land, he will have to submit proof that the title of his land is cleared, and the land is' uncultivated '."

### Sub-Mission on Agricultural Mechanization (SMAM) for Custom Hiring Centres / Big Farmers - Uttarakhand
- Uttarakhand — https://www.myscheme.gov.in/schemes/smamchcbfuk
  - "The applicant must be a large farmer (owning 5 hectares or more of land), a cooperative group, self-help group, or a custom hiring centre in Uttarakhand."

---

## C2. Residence: possible misses (sample of 13 of 13)

### Mukhyamantri Yuva Annadoot Yojana
- Madhya Pradesh — https://www.myscheme.gov.in/schemes/myay-mp
  - "The applicant must be a native resident of the rural or urban local body of the concerned district of Madhya Pradesh."
  - rejected: mentions rural/urban but not as where the applicant lives

### Providing Tin stalls to Gatai Kamgar
- Maharashtra — https://www.myscheme.gov.in/schemes/ptstgk
  - "If the applicant resides in a rural area, his/her total household income should be less than ₹40,000."
  - "If the applicant resides in an urban area, his/her total household income should be less than ₹50,000."
  - rejected: an amount or income limit that differs by area, not a residence gate
  - rejected: an amount or income limit that differs by area, not a residence gate

### Bankable Scheme
- Gujarat — https://www.myscheme.gov.in/schemes/bsg
  - "The applicant's annual income must not exceed ₹1,50,000/- (if residing in urban area) and ₹1,20,000/- (if residing in rural area)."
  - rejected: an amount or income limit that differs by area, not a residence gate

### Netaji Subhash Chandra Bose Residential Hostel
- Uttarakhand — https://www.myscheme.gov.in/schemes/nscbrhuk
  - "Are ragpickers, beggars, or from urban deprived and weaker sections."
  - rejected: mentions rural/urban but not as where the applicant lives

### Promotion of Science Education (POSE) Scholarship Scheme
- Haryana — https://www.myscheme.gov.in/schemes/posess
  - "The students who have passed their 11th & 12th class from rural area elite schools will not be given additional weightage of 2%. ‘Elite’ schools are defined to be schools, where tuition fees and other charges payable exceed Rs. one lakh per year."
  - "The students claiming the benefit of rural area must submit the rural area school certificate of passing 11th and 12th class from the rural area school duly signed by the Principal of the school, Sarpanch/Gram Sachiv of the village panchayat from where 11th an…"
  - rejected: mentions rural/urban but not as where the applicant lives
  - rejected: an amount or income limit that differs by area, not a residence gate

### Pratibha Kiran Scholarship
- Madhya Pradesh — https://www.myscheme.gov.in/schemes/pks
  - "The applicant can be a resident of the urban area of MP state."
  - rejected: mentions residence but is not phrased as an eligibility rule

### Jharkhand Mukhyamantri Shramik Yojana
- Jharkhand — https://www.myscheme.gov.in/schemes/jmsy
  - "The applicant must be a resident of Jharkhand and living in an urban local body (own/rented/slum) since before April 1, 2015."
  - rejected: mentions rural/urban but not as where the applicant lives
  - rejected: mentions rural/urban but not as where the applicant lives

### Trekking Traction Centre Home-stay Grant Scheme
- Uttarakhand — https://www.myscheme.gov.in/schemes/ttchsuk
  - "This benefit is applicable only to villages located within a 2-kilometer radius of the trekking traction center identified by the Tourism Department, and these villages must be separate from urban areas."
  - rejected: a place of work or study, a local body or paperwork, not where the applicant lives

### National Family Benefit Scheme - Uttar Pradesh
- Uttar Pradesh — https://www.myscheme.gov.in/schemes/nfbsup
  - "The family income of the applicant should not be more than Rs. 56, 450/- if the family is from the urban area and Rs. 46, 080/- if the family is from the rural area."
  - rejected: an amount or income limit that differs by area, not a residence gate

### Fish Extension, Research, and Training Scheme
- Jharkhand — https://www.myscheme.gov.in/schemes/ferts
  - "Preference will be given to applicants from rural and underdeveloped areas."
  - rejected: mentions rural/urban but not as where the applicant lives

### Manav Kalyan Yojana
- Gujarat — https://www.myscheme.gov.in/schemes/mky-gujarat
  - "*For all other applicants, the annual family income must not exceed ₹6,00,000/-, whether residing in rural or urban areas."
  - rejected: mentions rural/urban but not as where the applicant lives
  - rejected: mentions rural/urban but not as where the applicant lives

### Mukhya Mantri Shahri Ajeevika Guarantee Yojna
- Himachal Pradesh — https://www.myscheme.gov.in/schemes/mmsagy
  - "Local resident of the Urban Local Body. (Meaning thereby they should be residing within the jurisdiction of the Urban Local Body either in their own house or on rent)."
  - rejected: mentions rural/urban but not as where the applicant lives
  - rejected: mentions rural/urban but not as where the applicant lives

### Funeral Assistance Scheme for Unorganized Workers (Except Construction Workers)
- Gujarat — https://www.myscheme.gov.in/schemes/fasuw-ecw
  - "The applicant must have an annual income not exceeding ₹1,20,000/- (One Lakh Twenty Thousand Rupees), if residing in rural areas."
  - "The applicant must have an annual income not exceeding ₹1,50,000/- (One Lakh Fifty Thousand Rupees), if residing in urban areas."
  - rejected: an amount or income limit that differs by area, not a residence gate
  - rejected: an amount or income limit that differs by area, not a residence gate
