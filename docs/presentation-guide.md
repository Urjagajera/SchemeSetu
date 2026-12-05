# SchemeSetu: presentation guide

Prepared for the presentation on 5 December 2026. Numbers were measured on the live site on 4 December 2026 unless a
date is given.

**How to use this file**

- **Short on time?** Read sections 1, 2, 3, 6 and 10.
- **They may open the code:** section 7.
- **They may ask how you debug:** sections 8 and 9.
- Understand the reasons; don't memorise the sentences.

| Section | What it covers |
|---|---|
| [1](#1-one-page-cheat-sheet) | One-page cheat sheet |
| [2](#2-the-60-second-introduction) | The 60-second introduction |
| [3](#3-live-demo-script) | Live demo script, with a backup plan |
| [4](#4-what-the-project-does) | What the project does |
| [5](#5-architecture) | Architecture and the main flows |
| [6](#6-why-i-chose-each-thing) | **Why I chose each thing** |
| [7](#7-code-walkthrough) | **Code walkthrough** |
| [8](#8-debugging-strategy) | **Debugging strategy** |
| [9](#9-real-bugs-and-how-they-were-fixed) | Real bugs and how they were fixed |
| [10](#10-likely-questions-with-answers) | Likely questions, with answers |
| [11](#11-limitations-and-future-work) | Limitations and future work |
| [12](#12-checklist-for-tonight-and-tomorrow) | Checklist for tonight and tomorrow |

---

## 1. One-page cheat sheet

**What it is:** a web app that helps Indian citizens find the government schemes they are likely eligible for, and
shows *why*.

**Live site:** https://schemesetu-chi.vercel.app

| Fact | Number |
|---|---|
| Schemes | 5,206 (747 central, 4,459 state) |
| Schemes with structured eligibility rules | 3,288 |
| Kinds of eligibility rule checked | 12 |
| Topics / states and UTs | 16 / 36 |
| Languages | English, Hindi, Gujarati |
| Automated tests | 1,595 (630 frontend, 965 backend) |
| Code | about 25,000 lines of TypeScript, without tests |
| Running cost | ₹0: every service is on a free plan |

**Stack:** React 19, TypeScript, Vite, Tailwind · Node.js 22, Express 4 · PostgreSQL, Prisma 5 · Groq (AI) ·
Google sign-in · Vercel, Render, Neon · GitHub Actions

**Five ideas to remember**

1. **Unknown is not a failure.** A blank profile answer never hides a scheme.
2. **Rules decide eligibility, not AI.** The same answers always give the same result, with reasons.
3. **SetuAI is told to answer only from our data.** The app removes any link that isn't to a scheme it was given.
4. **Missing a rule is safer than inventing one.** A wrong rule would hide a scheme someone needs.
5. **Automation only adds schemes.** The weekly job never edits or deletes one.

---

## 2. The 60-second introduction

> India has thousands of central and state welfare schemes, but a citizen has no simple way to find the few that fit
> them. The information is long, formal and mostly in English.
>
> SchemeSetu puts more than 5,200 schemes in one place. You answer a few questions, such as your age, state, income and
> category, and it shows the schemes you are likely eligible for, with the reason for each one. You can search by
> typing or speaking, in English, Hindi or Gujarati. You can also ask SetuAI, an assistant that works from our own
> scheme data.
>
> It is built with React, Node.js and PostgreSQL. It updates itself every week with new schemes, has 1,595
> automated tests, and runs entirely on free services.
>
> It is an independent information service, not a government website. People always apply on the official portal.

---

## 3. Live demo script

About 5 minutes. Every step marked ✔ was run against the live site on 4 December.

| # | Do this | Say this |
|---|---|---|
| 1 | Open the home page | "Over 5,200 schemes from the centre and all states, in one place." |
| 2 | Search **`scolarship for girls`** (misspelt on purpose) ✔ | "It understood the typing mistake and searched for *scholarship*." |
| 3 | Search **`pension schemes for widows in Gujarat`** ✔ | "It drops filler words, and treats *Gujarat* as a state filter, not just a word." |
| 4 | Search **`विधवा पेंशन`** ✔ | "A Hindi search works on English data." |
| 5 | Search **`tractor`** ✔ (17 schemes) and open the first one | "Benefits, eligibility, documents and how to apply, with the official link." |
| 6 | Switch that page to Hindi | "It is labelled as machine translated, and the English is one click away." |
| 7 | Open **Eligibility** as a guest and fill it in | "No account is needed." |
| 8 | Show one result card | "It doesn't only say yes or no. It shows which rules passed, failed or couldn't be checked." |
| 9 | Ask SetuAI: **`I want to buy a tractor. I am a farmer in Gujarat.`** ✔ | "It names real schemes from our database and links to them." |

**A good example for steps 7 and 8** ✔ Age 20, female, SC, Gujarat, student, ₹1,50,000, rural:

- 521 matches, and *Manav Garima Yojana* comes first at **100%** (5 of 5 rules passed).
- Change the income to ₹90,00,000 and remove the age. The same scheme becomes **67%, not eligible**. It says the income
  limit is ₹6,00,000, and that age could not be checked.

That second result shows the main idea: **failed** and **unknown** are different things.

**If something goes wrong**

| What you see | Say | Do |
|---|---|---|
| "Waking up the server…" | "The free server sleeps when nobody uses it. It wakes in under a minute." | Wait, or talk through the architecture |
| SetuAI lists schemes but writes no answer | "The free AI limit is reached, so it falls back to search results instead of inventing an answer." | Carry on: this is designed behaviour |
| A section stays in English | "That translation failed our quality check, so we show correct English." | Carry on |
| No internet | — | Use the local copy ([demo-day-checklist.md](demo-day-checklist.md)) |

---

## 4. What the project does

**For anyone, without an account**
- Search by typing or voice, with spelling correction and filters.
- Eligibility check in three steps.
- Scheme pages with share, print, read aloud and a "what to carry" list.
- Report a problem with a scheme.

**After Google sign-in**
- Saved profile and family members' profiles.
- Recommended schemes, "New for you", saved schemes, and comparing up to three side by side.
- Document checklist.
- Download or delete all personal data.

**For accessibility**
- Three languages, voice input, read aloud, large-text simple mode, dark mode, keyboard and screen-reader support.
- Can be installed like an app; recently opened scheme pages work offline.

**In the background**
- Every Sunday a job adds new schemes from myScheme.

**What it deliberately does not do**
- It does not submit applications, and it does not decide eligibility officially.

---

## 5. Architecture

### 5.1 The whole system

```mermaid
flowchart LR
    U([Citizen's browser]) -->|HTTPS| V[Vercel<br/>React website]
    V -->|/api requests| R[Render<br/>Node.js + Express API]
    R -->|Prisma| N[(Neon<br/>PostgreSQL)]
    R -->|translate, SetuAI| Q[Groq AI]
    R -->|check sign-in token| G[Google]
    A[GitHub Actions<br/>every Sunday] -->|read new schemes| M[myScheme]
    A -->|add new schemes| N
```

It is a **three-tier** application: presentation (React), logic (Express) and data (PostgreSQL).

### 5.2 Where the data comes from

1. Scheme data comes from **myScheme**, the Government of India's scheme portal, as a CSV file.
2. A parser repairs broken characters and joins the numbered columns.
3. Separate parsers read the eligibility *sentences* and turn them into *rules*.
4. Each rule type was first tried in a **dry run** that writes nothing. The results were reviewed, then applied.

Example: *"The applicant should be between 18 and 35 years of age"* becomes `ageMin = 18, ageMax = 35`.

### 5.3 What happens in a search

1. The browser calls `GET /api/schemes?q=...`.
2. If the text is Hindi or Gujarati, AI turns it into English search words, and the result is remembered.
3. Filler words are dropped ("show", "me", "schemes"), and plurals are trimmed.
4. A state's name becomes a state filter.
5. A word that appears nowhere in the data is replaced by the closest word that does.
6. The database finds schemes containing **any** of the words.
7. The code ranks them: more matching words first, then where they matched (name 3 points, tag 2, ministry 1,
   description 1).

### 5.4 What happens in an eligibility check

1. Pick the candidates: central schemes, plus the person's own state.
2. Compare each rule with the profile. Each gives **passed**, **failed** or **unknown**.
3. Match % = passed ÷ rules that could be checked × 100.
4. Schemes with a failed hard rule are left out of the recommendations.
5. Sort by match %, then by fewer unanswered rules, then by relevance.

| Rule type | Rules | Effect |
|---|---|---|
| **Hard** | Age, income, gender, social category, state, land, rural/urban, government job, income tax, BPL, pension | Can exclude a scheme |
| **Soft** | Occupation | Only changes the order and adds a note |

### 5.5 What happens when you ask SetuAI

This pattern is called **RAG** (retrieval-augmented generation): first find the facts, then let the AI write.

1. AI turns the question into search words.
2. **Our database** finds up to 5 matching schemes.
3. AI writes the answer, told to use only those schemes.
4. The code removes every link that isn't to one of those schemes, Search or Eligibility.
5. If the AI fails, the user gets the list of matching schemes instead.

### 5.6 What happens at sign-in

1. Google gives the browser a signed **ID token**.
2. Our server checks its signature and that it was issued for our app.
3. The server creates or finds the user, then sets its own session in an **httpOnly cookie** for 7 days.
4. Later requests send the cookie automatically, and `requireAuth` checks it.

We never see or store a password.

### 5.7 Main database tables

| Table | Holds |
|---|---|
| `Scheme` | The scheme's text; its myScheme link is unique |
| `EligibilityCriteria` | The structured rules, at most one row per scheme |
| `Category`, `Tag` | Ministry or state, and topics (many-to-many) |
| `SchemeTranslation` | One row per scheme, language and section |
| `User`, `Profile`, `FamilyMember` | Accounts and eligibility answers |
| `Bookmark`, `DocumentChecklist` | Saved schemes and ticked documents |
| `SchemeReport` | Anonymous problem reports |

---

## 6. Why I chose each thing

> **Check this before you present.** Rows marked **📌** are reasons written down in the project's decision log when the
> choice was made. The others are sound technical reasons for the choice, but the log doesn't record them. If your own
> reason was different, such as "we learned it in class", say that. It is a perfectly good answer.

### 6.1 Technology

| I chose | Instead of | Why |
|---|---|---|
| **React** | Plain HTML/JS, Angular | The screen has many parts that change together (filters, cards, language). Components let me reuse them, and the ecosystem is large. |
| **TypeScript** | JavaScript | It catches mistakes such as a missing field before the code runs. That matters with about 25,000 lines. |
| **Vite** | Create React App | Fast start and instant updates while coding, and a small production build. |
| **Tailwind CSS** | Separate CSS files | Consistent spacing and colours, easy dark mode and phone layouts, no unused CSS. |
| **Node.js + Express** | Django, Spring Boot | One language on both sides. Express is small, and an API like this needs little more. |
| **PostgreSQL** | MongoDB | The data is relational: schemes have tags, rules, translations and bookmarks. I need joins, unique constraints and transactions. |
| **Prisma** | Writing SQL by hand | Typed queries, values passed separately from SQL (which prevents SQL injection), and versioned migrations. |
| **REST API** | GraphQL | The resources are simple and clear. REST is easy to test with a browser or `curl`. |
| **Zod** | Checks written by hand | One clear description of valid input, with a useful error for each field. |
| **Vitest** | Jest | Works directly with Vite and TypeScript, and has the same style as Jest. |

### 6.2 Hosting and cost

| I chose | Why |
|---|---|
| 📌 **Free plans only** | The project has no income, so nothing may cost money. |
| 📌 **Vercel + Render + Neon** | No single free platform does everything. Render's free database expires after 30 days; Neon's doesn't. |
| 📌 **`/api` forwarded through Vercel** | The browser sees one website, so the sign-in cookie is first-party and isn't blocked. |
| 📌 **Wait for a sleeping server** | Showing sample data looked broken. Now the site says the server is waking up and retries for up to 75 seconds. |

### 6.3 Eligibility

| I chose | Why |
|---|---|
| **Rules, not AI** | Eligibility must give the same answer every time and show its reason. An AI model can do neither reliably, and checking thousands of schemes would be slow and use up the free limit. |
| 📌 **Unknown never excludes** | People leave questions blank. They should still get results, with a note on what to add. |
| 📌 **Accuracy over coverage when reading rules** | A wrong rule hides a scheme from someone who deserves it. A missed rule only shows one extra scheme. |
| 📌 **Occupation is soft** | A profile holds one occupation, but a person can be a student *and* a farmer. |
| 📌 **Review before writing** | Each rule type was dry-run and checked before it changed the database. |
| 📌 **Age worked out from date of birth** | A typed age goes out of date. |

### 6.4 AI and languages

| I chose | Why |
|---|---|
| 📌 **Groq** | It has a free plan. The larger model (`gpt-oss-120b`) did best in our translation audits, and the smaller one (`gpt-oss-20b`) is fast enough for chat. |
| **Search first, then AI (RAG)** | A model alone can invent schemes and amounts. Giving it our data, and checking its links, reduces that risk. |
| 📌 **Translate details only when opened** | Translating everything would need about 10 million tokens, around 50 days of the free limit. |
| **Store every translation** | The next visitor gets it at once, at no cost. |
| 📌 **A checker for every translation** | Output is rejected if numbers or links are missing, list items are merged, or letters from another script appear. |
| 📌 **No second model for Gujarati** | In our audit, Qwen got 8.8% of Gujarati lines wrong in meaning and gpt-oss-120b got 3.1%. |
| 📌 **"Machine translated" label** | No native speaker has reviewed it, so the site says so. |
| 📌 **The browser's own speech-to-text** | Free, supports all three languages, and our server never receives the recording. |

### 6.5 Security and privacy

| I chose | Why |
|---|---|
| **Google sign-in** | We store no passwords, so there are none to leak. |
| **httpOnly cookie, not localStorage** | JavaScript can't read it, so a script injected into the page can't steal the session. |
| 📌 **Only eligibility answers go to the AI** | Never name, email, date of birth or district. |
| 📌 **Download and delete my data** | If we collect data, people must be able to control it. |

### 6.6 Data updates

| I chose | Why |
|---|---|
| 📌 **A real hidden browser (Playwright)** | myScheme builds its pages with JavaScript, so a plain download is empty. |
| 📌 **Add only, never edit or delete** | If the website changes or the job has a bug, existing data stays safe. |
| 📌 **Check 5 known schemes first** | If they don't read correctly, the page layout has changed and the job stops. |
| 📌 **The CSV file is the master record** | If the database step fails, the next run adds whatever is missing. |
| 📌 **Batches of 20** | One big transaction timed out and lost everything (see bug 5). |

---

## 7. Code walkthrough

If they say "show me the code", open these in this order.

| # | File | What to point at |
|---|---|---|
| 1 | [backend/src/utils/criteriaMatch.ts](../backend/src/utils/criteriaMatch.ts) | `evaluateCriteria` (line 127): the heart of the project |
| 2 | [backend/src/utils/matchPercent.ts](../backend/src/utils/matchPercent.ts) | Three lines that decide the percentage |
| 3 | [backend/src/routes/schemes.ts](../backend/src/routes/schemes.ts) | `/recommended` (line 251): choose, score, sort, page |
| 4 | [backend/src/search/searchWords.ts](../backend/src/search/searchWords.ts) | `searchWords` (line 36) and `rankSchemes` (line 85) |
| 5 | [backend/src/search/spelling.ts](../backend/src/search/spelling.ts) | `editDistance` (line 27): a classic algorithm |
| 6 | [backend/src/chat/assistant.ts](../backend/src/chat/assistant.ts) | `answerQuestion` (line 129) and `keepKnownLinks` (line 115) |
| 7 | [backend/src/routes/auth.ts](../backend/src/routes/auth.ts) | Google token check (line 30) |
| 8 | [backend/src/app.ts](../backend/src/app.ts) | The order of middleware |
| 9 | [src/services/dataSourceStatus.ts](../src/services/dataSourceStatus.ts) | Retrying while the server wakes |

### 7.1 The eligibility engine

```ts
if (isNaN(age)) {
  out.push(unknown('Age', 'age'));          // not answered: unknown, never "failed"
} else if (criteria.ageMin !== null) {
  out.push(age >= criteria.ageMin ? passed : failed);
}
```

*(Simplified from lines 136–157.)*

**Say:** "Each rule gives one of three results. Unknown is separate from failed. That one decision means an incomplete
profile still gets useful results."

**Why one shared function?** The eligibility card and the recommended list both call `evaluateCriteria` and
`matchPercent`. So a scheme can't be 100% on one screen and 20% on another.

### 7.2 The match percentage

```ts
if (m.structuredChecked > 0) return Math.round((m.structuredPassed / m.structuredChecked) * 100);
if (m.unverifiedCount > 0) return 0;                                    // rules exist, none could be checked
return Math.round((m.tagMatchCount / (m.tagCount || 1)) * 100);         // no rules: compare interests with tags
```

**Why `|| 1`?** To avoid dividing by zero when a scheme has no tags.

### 7.3 Spelling correction

`editDistance` counts the fewest changes (add, remove, replace, or swap two neighbours) that turn one word into
another. It uses **dynamic programming**: it builds the answer from smaller answers.

- `scolarship` → `scholarship` is 1 change, so it is corrected.
- Words of 4 to 6 letters may have 1 mistake, and longer words 2.
- Common real words are never changed.
- It stops early when the distance is already too big, which keeps it fast.

Time is O(m × n) for two words of length m and n.

### 7.4 Keeping the AI honest

```ts
if ((scheme && ids.has(scheme[1])) || href === '/search' || href === '/eligibility') return whole;
return label;   // any other link: keep the words, remove the link
```

**Say:** "A prompt is only a request. This is code, so a made-up link can't get through."

**Be precise if asked:** this guarantees the *links*. The text can still contain a mistake, so the page says SetuAI can
be wrong and to confirm on the official portal.

### 7.5 Backend middleware order

Security headers → allowed website (CORS) → read JSON → read cookies → log → no caching → routes → **error handler last**.

**Why last?** Express passes an error forward to the next error handler, so it must come after every route.
`asyncHandler` catches errors in async routes and sends them there.

### 7.6 If they ask you to change something

| They say | What to do |
|---|---|
| "Add a new eligibility rule" | 1. Column in `schema.prisma` and a migration. 2. A parser in `ingestion/`. 3. A check in `evaluateCriteria`. 4. The profile question. 5. Tests. |
| "Add a language" | A `locales/xx.json` file, the language switcher, and an entry in `translation/languages.ts` |
| "Make a match in the name count more" | Change the `3` in `rankSchemes` (line 96) and run the search tests |
| "Where is this API called from?" | Search for the path in `src/services/` |

---

## 8. Debugging strategy

### 8.1 My method

1. **Reproduce it.** Find the exact steps that make it happen every time.
2. **Find the layer.** Is it the browser, the network, the server, the database or an outside service?
3. **Read the real error.** The message, the status code and the log, not a guess.
4. **Make it smaller.** Find the smallest input that still fails.
5. **Find the cause, not the symptom.** Keep asking why.
6. **Write a test that fails** because of the bug.
7. **Fix it**, then see that test and all the others pass.
8. **Check it in the real app**, because tests can miss things.

**One sentence to remember:** *"I follow the request from the browser to the database, and find the first place where
it goes wrong."*

### 8.2 Finding the layer

```mermaid
flowchart TD
    A[Something is wrong] --> B{Browser Console:<br/>red error?}
    B -->|yes| C[Frontend: read the file and line]
    B -->|no| D{Network tab:<br/>status of the request?}
    D -->|no request| C
    D -->|4xx| E[The request: input, sign-in, address]
    D -->|5xx| F[Server: open Render's Logs]
    D -->|200, but wrong data| G[Logic or data:<br/>run the function in a test]
    F --> H{Database error?}
    H -->|yes| I[DATABASE_URL, Neon, migrations]
    H -->|no| J[Stack trace: file and line]
```

### 8.3 Status codes in this project

| Code | Meaning here | Look at |
|---|---|---|
| 400 | The input is wrong | The request body |
| 401 | Not signed in. **Normal** for a guest on `/api/auth/me` | The session cookie |
| 404 | No such scheme or address | The id; `vercel.json` |
| 429 | Too many requests | `middleware/rateLimiters.ts` |
| 500 | Our server failed | Render's logs |
| No answer | The server is asleep or down | `/health` |

### 8.4 Tools

| Tool | Used for |
|---|---|
| Browser DevTools | Console errors, requests and responses, cookies |
| Render logs (Pino) | Every request with its method, path, status and time |
| `/health` | Is the server running? |
| `curl` | Calling the API without the website, which shows whether the frontend or backend is at fault |
| Vitest | Repeating a bug in milliseconds |
| TypeScript check | Finding mismatched data before running |
| `git log`, `git diff` | What changed since it last worked? |
| GitHub Actions | Running everything on a clean machine |

### 8.5 Commands you can run in front of them

Is the live server up?

```bash
curl https://schemesetu-backend-ms7u.onrender.com/health
```

Does search work without the website?

```bash
curl "https://schemesetu-chi.vercel.app/api/schemes?q=tractor&limit=1"
```

Test only the eligibility engine:

```bash
npm --prefix backend test -- criteriaMatch
```

Check all frontend types:

```bash
npm run typecheck
```

### 8.6 Stopping bugs before they reach users

- **Tests** for the engine, search, parsers, API, pages and AI (with a fake AI, so they are free and repeatable).
- **Continuous integration:** every push runs type checks, tests and builds on a clean machine.
- **Breaking code on purpose** in the main modules, to see whether the tests notice.
- **Dry runs** before changing data, and a backup before risky database work.
- **A fallback for each AI feature**, so a failure never means an empty page.

---

## 9. Real bugs and how they were fixed

Pick **two or three** you can explain well. Bugs 1, 3 and 6 are the easiest to tell.

### Bug 1. Two people shared one profile
- **Symptom:** a profile seemed not to follow a person between devices.
- **Cause:** it was worse than that. The profile was in the browser's storage under one fixed name, so two accounts on
  the same computer read and overwrote the same data.
- **Fix:** profiles moved to the database, one per user, behind sign-in.
- **Lesson:** look past the reported symptom.

### Bug 2. Sign-in could be faked
- **Cause:** the early version only *decoded* Google's token in the browser and never checked its signature. Anyone
  could have made a fake one.
- **Fix:** the server now verifies it with Google's library and public keys.
- **Lesson:** decoding is not verifying. Never trust the browser.

### Bug 3. Age limits were silently missing
- **Symptom:** "should not exceed 55 years" worked when tested alone, but not in real schemes.
- **Cause:** the parser **returned early** after the first sentence with an age range, so later sentences were never read.
- **Fix:** it reads every sentence, and fills each value only once.
- **Lesson:** test with real data, not only neat examples.

### Bug 4. Refreshing the page signed people out
- **Cause:** "am I signed in?" runs on every page load, and shared the sign-in limit of 20 requests in 15 minutes. After a
  few refreshes it got a 429, which the page treated as signed out.
- **Fix:** the limit applies only to signing in.
- **Lesson:** a safety feature in the wrong place becomes a bug.

### Bug 5. 198 new schemes disappeared
- **Symptom:** the weekly job read the schemes correctly, but none reached the database.
- **Clue:** it stopped after almost exactly **10 minutes** both times, which pointed to a time limit.
- **Cause:** all 198 were in one transaction. It timed out, and a transaction is all or nothing.
- **Fix:** batches of 20, each with its own transaction. The next run added all 441 missing schemes.
- **Lesson:** an exact, repeated time is a strong clue.

### Bug 6. The Google button didn't work after deployment
- **Checked in order:** the server's setting was fine, the server's sign-in address answered properly, and then the
  button itself: its client ID was literally `undefined`.
- **Cause:** Vite only includes settings whose names start with `VITE_`, and that one was missing on Vercel.
- **Fix:** added `VITE_GOOGLE_CLIENT_ID` and built again, because the value is inserted at build time.
- **Lesson:** rule out one layer at a time.

### Bug 7. "Backend unreachable" on the first visit
- **Cause:** the free server was asleep, and the site gave up after one failed request.
- **Fix:** retry for up to 75 seconds with a clear message. Only reading requests are retried, so nothing is saved twice.
- **Lesson:** know how your hosting behaves, and which requests are safe to repeat.

### Bug 8. The eligibility checker skipped its last step
- **Symptom:** pressing **Next** on step 2 went straight to the results. Category, residence and land were never asked.
- **Cause:** React reused one button for "Next" and "Find Schemes". In the middle of the click it became a submit button, so
  the browser sent the form.
- **Why tests missed it:** the test browser (jsdom) doesn't behave like a real one here. A script driving a real browser did.
- **Fix:** each button has its own `key`, so React keeps them separate.
- **Lesson:** test in a real browser too.

---

## 10. Likely questions, with answers

### About the idea

**Isn't this the same as myScheme?**
> The data comes from myScheme, and we say so. What we add is a reason for each result, "unknown" kept apart from "not
> eligible", spelling correction, voice, an assistant, comparison, and a document checklist with "what to carry".

*Don't claim myScheme lacks any of these unless you have checked it yourself.*

**Is the data official?**
> It is public information from the government portal, but we are not a government site. Every scheme links to the
> official page, and we ask people to confirm there.

**How accurate is the eligibility result?**
> It is guidance, not a decision. Each type of rule was reviewed before use. In the last review, of government job,
> income tax, BPL and pension rules, 378 of 379 were correct. About 63% of schemes have structured rules. The rest are
> matched by interests.

### About the engine

**What if someone leaves a question blank?**
> That rule becomes *unknown*. The scheme stays, and the card says what to add.

**What if a scheme has no rules?**
> We compare its tags with the person's interests.

**Why isn't this machine learning?**
> We have no data on who applied and who was accepted, so there is nothing to train on. The rules are also written in
> the scheme, so checking them directly is more accurate and can be explained.

**Why does 100% not mean approved?**
> It means every rule we could check passed. The department may have conditions we don't store, and it decides.

### About search

**How does search rank results?**
> First by how many of the words match, then by where: the name counts 3, a tag 2, the ministry and description 1 each.
> If the whole phrase is in the name, it gets 5 more.

**Why not Elasticsearch?**
> For about 5,200 schemes PostgreSQL is enough; searches took 0.3 to 1.9 seconds in today's check. Elasticsearch would be
> another server to run and pay for.

**Will it work with 1 lakh schemes?**
> Not as it is. Ranking happens in the server's memory, which is fine at this size. I would move to PostgreSQL's
> full-text search with an index first.

### About the AI

**How do you stop the AI from making things up?**
> Three ways. It is given only schemes our database found. It is told to use only those. And code removes any link that
> isn't to one of them. It can still make a mistake in the text, and the page says so.

**What if the AI service is down?**
> Search and eligibility still work, because they don't depend on it. SetuAI shows the matching schemes as a list, and
> new translations stay in English. Only a new Hindi or Gujarati search is affected: it is searched as typed.

**Do you send personal data to the AI?**
> Not name, email, date of birth or district. For signed-in users it gets answers that affect eligibility, such as age
> and state. It also gets whatever the person types.

**Did you train a model?**
> No. I use existing open models through Groq. My work is the search, the prompts, the checks and the fallbacks.

### About security

**How are you protected from SQL injection?**
> Prisma sends values separately from the SQL, so input is never run as a command.

**And from cross-site scripting (XSS)?**
> React escapes text by default, and the session cookie can't be read by JavaScript.

**What about CSRF?**
> The API reads only JSON, and allows only our website to make cross-site requests. A browser must ask permission before
> sending JSON from another site, and it is refused. A further improvement would be a stricter cookie setting
> (`SameSite=Lax`), now that everything goes through one address.

**What is the difference between authentication and authorisation here?**
> Authentication is who you are: Google and our session. Authorisation is what you may do: each private route takes the
> user's id from the session, never from the request, so nobody can ask for another person's data.

**Where are the secrets?**
> In the hosting services' settings. `.env` files are not in Git.

### About the database

**Why is eligibility in a separate table?**
> Not every scheme has rules, and the original text stays untouched if the rules are read again.

**What is a migration?**
> A saved, numbered change to the database structure, so every copy of the database can be brought to the same state.
> This project has 15.

**What is a transaction, and where do you use one?**
> Several changes that all happen or none do. For example, deleting an account, and adding each batch of new schemes.

### About the process

**How did you test it?**
> 1,595 automated tests, plus checking real use in the browser. Each push is tested again on GitHub.

**What was the hardest part?**
> *Use your own answer.* One honest option: turning free-written eligibility text into reliable rules. The same condition
> is written in many ways, and 85 schemes had several different income limits. For those we store no income limit rather
> than guess.

**Did you use AI tools to build it?**
> *Answer truthfully.* Yes, an AI coding assistant was used, and the Git history shows it. Explain what you decided:
> free services only, what happens to unknown answers, which languages to switch on, when to change data, and what to
> check before release. Then show that you understand the code by explaining any part they pick.

**What would you do differently?**
> Put profiles and token checks on the server from the first day. Bugs 1 and 2 came from doing too much in the browser.

**If you don't know an answer, say:**
> "I'm not sure. I would find out by…" and describe the first step from section 8.

---

## 11. Limitations and future work

Say these yourself. It shows you understand the project.

**Limitations**
1. Hindi and Gujarati text is machine translated and not reviewed by a native speaker.
2. Gujarati cards are still being filled in: 912 of 5,206 titles were ready when this was written.
3. Rules for EWS, minority status and some tribal groups are not read yet.
4. If myScheme edits an old scheme, we don't copy the change.
5. The free server sleeps, so the first visit can be slow.
6. The free AI plan has a daily limit.
7. Voice input doesn't work in Firefox.
8. There are no automated full-browser tests, load tests or formal accessibility audit yet.

**Next steps**
1. Review by native Hindi and Gujarati speakers.
2. More eligibility rules, starting with EWS and minority.
3. Detecting when existing schemes change.
4. An Android app from the installable website.
5. Full-text search, if the number of schemes grows a lot.

---

## 12. Checklist for tonight and tomorrow

**Tonight**
- [ ] Read sections 1, 2, 6 and 9 aloud once.
- [ ] Open the 9 files in section 7 and explain each in your own words.
- [ ] Do the full demo once on the live site, in the same browser you will use.
- [ ] Open the 2 or 3 schemes you will show **in Hindi**, so the translations are saved.
- [ ] Sign in with Google in that browser (it lasts 7 days).
- [ ] Take screenshots of each demo step, in case the internet fails.
- [ ] Charge the laptop.

**Tomorrow**
- [ ] **Don't run a translation batch** before you present. It uses the same daily AI limit as live Hindi pages.
- [ ] Open the site **5 minutes before**, then use it every few minutes. The server sleeps after 15 minutes.
- [ ] **Do one search before you start** (any word). In the first seconds after the server wakes, spelling correction isn't
      ready yet, so `scolarship for girls` would not be corrected.
- [ ] Keep these tabs open: the live site, the code editor, this file, and GitHub Actions (showing green checks).
- [ ] Keep a phone hotspot ready.
- [ ] Close other heavy programs.

**While presenting**
- Start with the problem, not the technology.
- For each choice, say: *what I needed → what I chose → what I gave up.*
- If something breaks, stay calm and use section 8 out loud. That is a live debugging demonstration.

---

*More detail: [details.md](../details.md) (full specification and decision log), [RENDER.md](../RENDER.md) (deployment),
[SchemeSetu-Project-Book.md](SchemeSetu-Project-Book.md) (history).*
