# HireSmart — Free Tool List & Alternatives (Step 1)

Rule: **Free tools only.** No paid subscriptions, no credit card required for the recommended stack.

| Prototype Layer | Recommended Pick (Free) | Free Alternative(s) | Why / Trade-offs | Account Needed? |
| :--- | :--- | :--- | :--- | :--- |
| **Careers Page & UI** | Single-file **HTML + CSS + vanilla JS** | Bootstrap CDN, Tailwind Play CDN (light prototyping) | Zero build step, mobile-friendly, easy to read and edit, works offline or on any static host. | No |
| **Application Form** | **Google Forms** | Tally.so (free tier), Microsoft Forms (free account) | Connects directly to Google Sheets + Apps Script. Easy to avoid photo/bias fields. | Yes (Google) |
| **Application Database** | **Google Sheets** | Airtable (free tier), Excel Online (free) | Free, simple column layout, native trigger support for Apps Script. | Yes (Google) |
| **Automation & Email** | **Google Apps Script** | Make.com (free tier), Zapier (free tier, tight limits) | Runs inside Google Workspace at \$0. Writes Candidate ID, timestamp, and sends auto-acknowledgement email (`~100 emails/day` cap on personal Gmail). | Yes (Google) |
| **Ask HR Logic** | **In-browser JS rule/keyword matcher** reading `knowledge.md` data | **Optional free-tier LLM:** Gemini API free tier, Groq free tier, Hugging Face Inference API | Keyword matcher is 100% free, instant, offline-capable, deterministic, and **never hallucinates** or leaks data. Free-tier LLM can be demonstrated separately in the Step 7 Prompt Demo without exposing API keys in public HTML. | No (matcher) / Yes (LLM API) |
| **Hiring Dashboard & Charts** | **HTML + CSS + JS + inline SVG/Canvas** (single file) | Chart.js via free CDN, Google Looker Studio (free) | Inline SVG/Canvas works offline with zero external dependencies and easy customization. | No |
| **Static Hosting** | **GitHub Pages** | Netlify (free tier), Cloudflare Pages (free tier), Vercel Hobby (free) | Free HTTPS URL for Careers Page, Ask HR, and Dashboard. Simple push-to-deploy. | Yes (GitHub) |
| **Version Control & Docs** | **Git + Markdown** (`.md`) | Google Docs (free), Notion (free personal) | Plain text, easy to diff and feed into Ask HR directly. | Optional |
| **Wireframing** | **ASCII / Markdown** (done) | Excalidraw (free), Draw.io / diagrams.net (free) | Fast, version-controlled, readable anywhere. | No |
| **Slide Deck (Step 7)** | **HTML Reveal/slide deck** or **Google Slides** | LibreOffice Impress (free desktop), Canva (free tier) | Google Slides is easiest for sharing; HTML deck matches the prototype style. | Optional |
| **Backup Demo Video (Step 7)** | **OBS Studio** (free, open source) | Windows Clipchamp (built-in), Loom (free tier, 5-min limit) | OBS has no watermark and no time limit. | No |

---

## Important Security Note on Free-Tier LLMs
If you ever connect a free-tier LLM API (e.g., Gemini API or Groq):
- **Never** paste your API key into public GitHub Pages HTML/JS. Anyone can view and steal it.
- Keep the public Ask HR prototype running on the **local rule/keyword matcher** grounded strictly in `knowledge.md`.
- Run LLM comparisons locally (or in a separate prompt demo during Step 7).

## Recommended Setup Order (Later Steps)
1. **Step 2:** Open `careers.html` locally in any browser; later push to GitHub Pages.
2. **Step 3:** Create Google Form + linked Sheet + paste `Code.gs` into Extensions → Apps Script.
3. **Step 4:** Open `ask-hr.html` locally or host alongside `careers.html`.
4. **Step 5:** Open `dashboard.html` locally or host alongside the other pages.
5. **Step 6–7:** Test end-to-end, update docs, build deck, and record backup video.
