# Syed Muhammad Ahmad Raza — Developer Portfolio & Resume

An interactive, single-page developer portfolio and curriculum vitae built for **Syed Muhammad Ahmad Raza** (BS Computer Science student at NUML, Islamabad & AI Engineer Intern). Designed to present internship experience, verified credentials, technical skills, and software engineering projects in a clean, recruiter-friendly web interface ready for **GitHub Pages**.

---

## 1. Technologies & Tools Used

### Core Web Stack
- **HTML5 (`index.html`):** Semantic document structure (`<header>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`), accessible ARIA attributes (`role="dialog"`, `role="tablist"`, `aria-live`), and a dedicated print-only CV section (`#printableResume`).
- **CSS3 (`style.css`):**
  - Custom CSS variables (`:root`) for consistent typography, colors, spacing, and glassmorphism surfaces.
  - CSS Grid & Flexbox responsive layouts across desktop, tablet, and mobile viewports.
  - Keyframe animations for ambient background glows, pulsing availability dot, rotating avatar ring, blinking typewriter cursor, and smooth section transitions.
  - `backdrop-filter: blur(...)` for the sticky header, glass cards, PDF preview modal, and profile lightbox.
  - `@media (prefers-reduced-motion: reduce)` support for accessibility.
  - `@media print` stylesheet that hides interactive UI chrome and formats `#printableResume` as a clean, black-on-white printable CV.
- **Vanilla JavaScript (`script.js`):** Zero external frameworks or build tools; organized into 8 self-contained IIFE modules using modern DOM APIs:
  - **HTML5 Canvas API (`<canvas id="bgCanvas">`):** Renders the interactive particle network and click ripples.
  - **IntersectionObserver API:** Powers scroll-spy navigation highlighting and scroll-triggered reveal animations.
  - **Clipboard API (`navigator.clipboard`):** One-click copying for email and phone number.
  - **Fetch API:** Submits contact messages asynchronously to FormSubmit without reloading the page.

### Typography & External Integrations
- **Google Fonts:** `Plus Jakarta Sans` (headings), `Inter` (body text), and `JetBrains Mono` (code tags, labels, and metadata chips).
- **FormSubmit (`https://formsubmit.co/ajax/ahmedkazmi63@gmail.com`):** Serverless contact form endpoint for direct email delivery from a static GitHub Pages site.
- **Gmail Web Compose (`https://mail.google.com/mail/?view=cm...`):** Pre-filled draft fallback so visitors on Windows/macOS without a configured desktop mail app can still send messages in one click.

---

## 2. Repository File Structure

```text
ahmadraza.github.io/
├── index.html                                  # Main single-page portfolio & print-only CV markup
├── style.css                                   # Complete layout, animations, modal, responsive & print styles
├── script.js                                   # Interactive canvas, typewriter, filters, modals & form logic
├── README.md                                   # Complete project documentation
└── assets/
    ├── dp.jpg                                  # Profile picture (DP) displayed in Hero & Lightbox
    ├── Syed_Muhammad_Ahmad_Raza_Resume.pdf     # Official PDF Resume linked in Hero, Experience & Education
    └── Mediatiz_Internship_Certificate.pdf     # Official Mediatiz Foundation Internship Certificate PDF
```

---

## 3. Section-by-Section Breakdown (`index.html`)

### Global Interactive Layers
- **Scroll Progress Bar (`#scrollProgress`):** Fixed 3px gradient bar at the top of the viewport showing live scroll progress from `0%` to `100%`.
- **Interactive Animated Background (`.ambient-bg` & `#bgCanvas`):** Combines three drifting radial gradient orbs (`.glow-a`, `.glow-b`, `.glow-c`), a subtle radial-masked grid overlay (`.bg-grid`), and an interactive particle network canvas that connects nearby nodes, highlights links to the mouse cursor, and emits expanding ripples on click.
- **Sticky Glass Header (`#siteHeader`):** Fixed top bar with `AR` brand badge, section links (`About`, `Experience`, `Projects`, `Skills`, `Education`, `Contact`) with automatic scroll-spy highlighting, a `Preview CV` button (`#previewResumeBtn`), and a responsive hamburger drawer (`#menuToggle`) for mobile screens.

### Section 1: Hero & About (`#about`)
- **Purpose:** Introduces Ahmad Raza, availability status, current role, summary, and core engineering pillars.
- **Key Elements:**
  - **Availability Pill:** Animated emerald pulse indicator (*"Open to AI & Software Engineering Opportunities"*).
  - **Dynamic Role Typewriter (`#typedRole`):** Cycles smoothly through verified roles (`AI Engineer Intern · Mediatiz Foundation`, `RAG & LLM Pipeline Developer`, `BSCS Student · NUML Islamabad`, `FastAPI & React.js Builder`).
  - **Quick Actions & Metadata Chips:** Direct PDF Resume download, Certificate modal button (`#heroCertBtn`), Contact jump link, location badge (`Islamabad, Pakistan`), and click-to-copy email (`ahmedkazmi63@gmail.com`) and phone (`0323-6703500`) buttons.
  - **Profile Card (`#dpBtn`):** Displays your profile picture (`assets/dp.jpg`) with hover zoom and quick highlights (`RAG` AI Pipelines, `FastAPI` + `React.js`), and opens the animated zoom-and-blur `#dpLightbox` modal on click.
  - **Core Pillars Grid:** Three spotlight cards summarizing core focus areas:
    1. *01 — AI & RAG Systems*
    2. *02 — Full-Stack Engineering*
    3. *03 — Core CS & Problem Solving*

### Section 2: Work Experience & Credentials (`#experience`)
- **Purpose:** Highlights practical industry experience alongside verifiable documentation.
- **Left Card — AI Engineer Intern:** Details internship at **Mediatiz Foundation, Islamabad** (`July 27, 2026 – September 04, 2026`), covering AI/ML model design and evaluation, hybrid RAG Chatbot development, prompt engineering, preprocessing, and performance optimization.
- **Right Card — Verified Certificate:** Displays official certificate metadata (`Ref: MF/HR/INT/130/FT`, issued `Sep 04, 2026`, signed by **Dr. Muhammad Rehan Rasheed, CEO**) with buttons to preview the certificate inline (`#openCertModalBtn`) or open `assets/Mediatiz_Internship_Certificate.pdf` in a new tab.

### Section 3: Featured Projects (`#projects`)
- **Purpose:** Showcases four verified software and AI projects with detailed breakdowns, tech tags, and direct GitHub repository links:
  1. **RAG-Based AI Chatbot** (`https://github.com/FurquanCodes/rag-chatbot`) — Collaborative internship project built with a partner during the AI Engineer Internship at Mediatiz Foundation. Features separated `backend/` (async FastAPI, FAISS vector indexing, Google Gemini API) and `frontend/` (React.js, Tailwind CSS), plus an interactive **Show Architecture Flow ▾** drawer (`#pipelineDrawer`) illustrating the 4-stage pipeline (`React.js + Tailwind` → `Async FastAPI` → `FAISS Vector Index` → `Google Gemini API`).
  2. **Interactive Portfolio & Resume Platform** (`https://github.com/ahmedkazmi63-png/ahmadraza.github.io`) — This single-page portfolio featuring the HTML5 canvas animation, cursor spotlights, built-in PDF modal viewer, FormSubmit + Gmail Web contact flow, and print-ready summary CV.
  3. **Hotel Management System (Hotel Management Studio)** (`https://github.com/ahmedkazmi63-png/Hotel-Management-System`) — C# Windows Forms desktop application backed by PostgreSQL for room availability tracking, active bookings, booking history, guest check-in (name, phone, CNIC, room, check-in date), check-out bill calculation, and automatic schema/room initialization.
  4. **E-Commerce Backend API (`POST /users`)** (`https://github.com/ahmedkazmi63-png/E-Commerce-project`) — Course assignment backend built with Node.js, Express, and PostgreSQL (`src/app.js`, `src/server.js`, `src/routes/users.js`, `src/db/pool.js`, `sql/schema.sql`), verified with unmocked PostgreSQL integration tests (`tests/users.integration.test.js`) and GitHub Actions CI (`.github/workflows/test.yml`).

### Section 4: Skills & Capabilities (`#skills`)
- **Purpose:** Lets visitors inspect Ahmad's technical stack interactively by domain.
- **Interactive Filter Bar (`.filter-bar`):** Clicking `All Stack`, `AI & ML`, `Web & Frameworks`, `Languages`, or `Databases & CS` dynamically filters `.skill-card` items by `data-category`.
- **Categories Covered:**
  - *AI & Machine Learning:* RAG, FAISS, Prompt Engineering, Scikit-Learn, Gemini API
  - *Frameworks & UI:* FastAPI, Node.js & Express, React.js, Tailwind CSS, Streamlit, ASP.NET / Windows Forms
  - *Languages:* Python, C#, C++, SQL, JavaScript, PHP, HTML / CSS
  - *Databases, Tools & Core CS:* PostgreSQL, SQL Server, Database Design, DSA, OOP, Git, GitHub & Actions CI, Integration Testing, MS Office

### Section 5: Education & Coursework (`#education`)
- **Purpose:** Summarizes academic background, spoken languages, coursework, and CV export options.
- **Degree Card:** **Bachelor of Science in Computer Science (BSCS)** at **National University of Modern Languages (NUML), Islamabad** (`2024 – 2028 Expected`), plus spoken languages (`English: Proficient`, `Urdu: Native`).
- **Coursework Card:** Lists *Introduction to Artificial Intelligence*, *Data Structures and Algorithms*, *Database Systems & Object-Oriented Programming*, *Discrete Structures*, and analytical/teamwork strengths.
- **Actions:** Download full PDF resume or trigger `window.print()` (`#resumePrintBtn`) to save/print the clean summary CV.

### Section 6: Contact (`#contact`)
- **Purpose:** Provides direct contact channels and an interactive message form.
- **Contact Details:** Email (`ahmedkazmi63@gmail.com`) and Phone (`0323-6703500`) with copy buttons, Location (`Islamabad, Pakistan`), and official portfolio/GitHub link (`https://ahmadkazmi63-png.github.io/ahmadraza.github.io/`).
- **Interactive Message Form (`#contactForm`):** Collects sender Name, Email, Subject, and Message.
  - **Send Message:** Submits via FormSubmit AJAX and displays live inline status feedback (`#formStatus`). *(First-time setup requires clicking FormSubmit's one-time activation link sent to `ahmedkazmi63@gmail.com`.)*
  - **Send via Gmail Web ↗ (`#gmailSendBtn`):** Opens a pre-filled Gmail compose window in a new browser tab.

### Supporting Overlays & Footer
- **Document Preview Modal (`#docModal`):** Opens an embedded PDF viewer (`<iframe>`) with dark blurred backdrop and external tab option for both the Resume PDF and Internship Certificate PDF.
- **Profile Lightbox (`#dpLightbox`):** Animated zoom modal with blurred backdrop and Escape/click-outside dismissal (activates automatically when a profile image is set on `#dpBtn`).
- **Toast Notification (`#toast`):** Non-intrusive bottom status pill confirming copy actions and email submissions.
- **Floating Back-to-Top (`#floatTop`) & Footer (`.site-footer`):** Auto-updating copyright year and quick scroll-to-top anchor.

---

## 4. JavaScript Architecture (`script.js`)

| Module | Responsibility |
| --- | --- |
| `initInteractiveBackground` | Manages responsive DPR canvas sizing, drifting nodes, proximity lines, cursor connections, and click ripple animations. |
| `initRoleTypewriter` | Types and deletes role titles sequentially in `#typedRole` (disabled automatically under `prefers-reduced-motion`). |
| `initCardSpotlights` | Tracks `mousemove` coordinates (`--mx`, `--my`) on `.spotlight-card` elements to render radial hover highlights. |
| `initNavigation` | Updates header shadow, scroll progress width, floating back-to-top visibility, mobile drawer state, and scroll-spy active links. |
| `initReveal` | Observes `.reveal` elements with `IntersectionObserver` to trigger smooth entrance animations once scrolled into view. |
| `initInteractiveSections` | Controls the RAG chatbot architecture drawer (`#togglePipelineBtn`) and Skills category filter tabs (`.filter-btn`). |
| `initModals` | Handles opening/closing `#docModal` (PDF iframe preview) and `#dpLightbox` with `Escape` key and backdrop support. |
| `initUtilities` | Wires `[data-copy]` clipboard buttons, print trigger (`#resumePrintBtn`), FormSubmit + Gmail Web submission, and dynamic footer year. |

---

## 5. Running Locally & Deployment

### Preview Locally
Run any static HTTP server from the repository root:

```bash
python -m http.server 5500
```

Then open **http://localhost:5500** in your browser.

### Deploy on GitHub Pages
1. Commit and push changes to the `main` branch (`git add . && git commit -m "Update portfolio" && git push`).
2. In the GitHub repository, go to **Settings → Pages**, select **Deploy from a branch** (`main` / `/ (root)`), and save.
