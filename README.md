<div align="center">

<img src="https://resume-forge-pro-mrjayvirtual.vercel.app/icons/icon-512.png" width="128" alt="Resume Forge Pro logo" />

# Resume Forge Pro

### Shape Your Experience. Tell Your Story. Move Your Career Forward.

[![Live app](https://img.shields.io/badge/Live_app-Open-9b8cff?style=for-the-badge)](https://resume-forge-pro-mrjayvirtual.vercel.app)
[![Installable PWA](https://img.shields.io/badge/PWA-Installable-e9d5a1?style=for-the-badge)](https://resume-forge-pro-mrjayvirtual.vercel.app)

![React](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-ff0055?logo=framer&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-lightgrey)

</div>

**Resume Forge Pro** is a practical career-document and job-application workspace designed to help people turn their experience, skills, education, projects, and ambitions into clear, polished professional documents.

Whether you are preparing your first CV, updating an established professional profile, changing careers, applying for a new opportunity, or tailoring your experience to a specific role, Resume Forge Pro brings important parts of the process together in one place.

It combines document creation, job-description alignment, writing assistance, application organisation, and export tools in a single accessible workspace.

> **Your experience has value. Present it with clarity.**

---

## 🌍 The Bigger Picture

A strong application is more than a list of job titles. It is a clear account of what you know, what you have done, the value you can contribute, and why your experience matters to the opportunity ahead.

Resume Forge Pro is built to make that process more organised and approachable. It helps users structure their information, improve how they communicate their experience, review how closely a document relates to a role, and keep their career materials ready for the next opportunity.

The goal is not to manufacture qualifications or promise employment. It is to help people present their genuine experience more effectively.

## 🎯 Who It's For

Resume Forge Pro can support:

- **Students and recent graduates** preparing their first CV or entering the job market.
- **Early-career professionals** organising experience, skills, projects, and certifications.
- **Experienced professionals** refreshing or repositioning an established CV.
- **Career changers** connecting transferable skills with a new direction.
- **Freelancers and independent creators** presenting projects, services, and practical experience.
- **Remote-job seekers** preparing applications for opportunities across different markets.
- **Job seekers and career explorers** who want a more organised way to prepare, tailor, and track applications.

## ✨ What You Can Do

### 📝 Create Professional Documents
- Build resumes, CVs, and cover letters.
- Work with six document templates.
- Edit structured sections with a live preview.
- Organise professional experience, education, certifications, projects, skills, languages, and references, with start and end dates or "Currently".
- Add a profile photo or signature where appropriate.
- Create and refine documents for different roles and career directions.

### 🎯 Understand Job Alignment
- Compare a resume with a target job description.
- Review explainable readiness indicators covering completeness, job alignment, content quality, and formatting, with strengths and next fixes while you type.
- Use the job-link reader to bring publicly accessible job-post information into the review process.
- Identify areas that may need clearer wording, stronger evidence, or closer alignment with the role.

### ✍️ Improve Your Writing
- Use optional AI-assisted writing to help refine professional language, draft cover letters and rewrite bullet points.
- Practise interview questions with the AI Coach and get scored feedback with a stronger model answer.
- Work with supported AI providers when a provider key is configured.
- Continue using core document-building features in Basic mode without an AI provider key.

### 🔎 Explore Opportunities
- Discover job leads surfaced from public job boards, tailored to the roles in your profile.
- Use quick search links (including Jobberman, MyJobMag and Indeed) to explore additional opportunities.
- Open the original source and verify role details, eligibility, deadlines, and application requirements before applying.

### 📌 Keep Your Career Activity Organised
- Track job applications.
- Maintain a document library.
- Save and manage career-document versions in the browser.
- Back up and restore your information using the available backup tools.

### 📤 Export and Share
- Export documents through the PDF print workflow.
- Download editable Word-compatible documents.
- Export plain text.
- Copy document content.
- Create a share link when you choose to share your document (a consent prompt appears first).

### 📲 Install It Like an App
- **Android and desktop Chrome or Edge:** use the Install button inside the app.
- **iPhone and iPad:** tap Share, then Add to Home Screen.

---

## 🔄 A Simple Workflow

1. **Start with your story** — add your contact details, experience, education, skills, projects, and achievements.
2. **Choose a presentation** — select a template and review the live document preview.
3. **Shape the application** — refine your wording and adapt relevant sections to your target opportunity.
4. **Review the match** — use the readiness indicators to identify possible gaps and improvements.
5. **Prepare your documents** — create a resume or CV and, where useful, a tailored cover letter.
6. **Export and organise** — download, back up, and keep track of your application materials.

## 🧭 Built Around Better Career Communication

Resume Forge Pro is useful beyond the act of generating a document. It encourages a more thoughtful approach to career preparation:

- **Clarity:** communicate experience in a way that is easier to understand.
- **Relevance:** bring the most applicable skills and achievements forward.
- **Consistency:** keep dates, sections, and professional details organised.
- **Adaptability:** prepare different versions for different opportunities.
- **Ownership:** review your information and decide what to include before sharing.

## 🏗️ Architecture

```mermaid
flowchart LR
  U[Browser: React and Framer Motion] --> S[(Browser storage)]
  U --> API1[api/ai]
  U --> API2[api/jobs]
  U --> API3[api/fetch-job]
  U --> API4[api/feedback]
  API1 --> P{AI provider chain}
  P --> G[Gemini]
  P --> Q[Groq]
  P --> O[OpenAI]
  API2 --> J[Open job boards]
  API4 --> N[ntfy alerts]
```

## 🔐 Privacy, Storage & User Control

Resume Forge Pro is designed to keep core document work accessible in the browser.

- Resume imports are processed on the device.
- Documents are stored in browser storage.
- Use the built-in backup feature to preserve important work.
- Share links contain document text in the URL; profile photos and signatures are excluded.
- Review a document and its contents before creating or sharing a link.
- Never enter passwords, private identification numbers, or other information that does not belong in a job application.

**Important:** Clearing browser or site data can remove locally stored documents. Export a backup before clearing data or changing devices.

## ⚖️ Responsible Use & Important Notes

Resume Forge Pro is a career preparation tool, not a recruitment agency, employer, or guaranteed route to employment.

- Readiness scores are heuristic guidance. They are not results from a commercial applicant tracking system (ATS), and they do not predict whether an employer will shortlist or hire an applicant.
- AI-assisted suggestions can be incomplete or inaccurate. Review and edit all generated content before using it.
- Keep every qualification, skill, achievement, date, and employment claim truthful and verifiable.
- Job listings collected from public sources may be outdated or incomplete. Confirm details on the original employer or job-board page.
- AI writing requires a configured provider key. Without one, the app remains usable in Basic mode.
- The current free AI usage counter is client-side and should be treated as a soft limit, not account-level enforcement.
- LinkedIn blocks automated reading. Export your profile as a PDF and import it instead.

## 🗺️ Roadmap

- Google sign-in and cloud sync
- Automatic Pro activation after payment
- Team and coach workspaces
- Deeper job matching

## 🌐 Try Resume Forge Pro

**Live application:** [resume-forge-pro-mrjayvirtual.vercel.app](https://resume-forge-pro-mrjayvirtual.vercel.app)

Open the workspace, build or import a document, explore the available tools, and prepare your next application with greater confidence.

## 🛠️ Technology

Built with:
- **React** — interactive user interface.
- **Vite** — development and production build tooling.
- **Framer Motion** — interface animation and transitions.
- **Mammoth** — DOCX document import support.
- **Vercel serverless functions** — optional server-side AI provider integration.

### Run Locally

~~~bash
npm install
npm run dev
~~~

To create a production build:

~~~bash
npm run build
~~~

### Configuration

Optional AI provider configuration is documented in the [environment example file](.env.example). Keep provider keys private. Do not commit real credentials or place secret keys in client-side code.

| Name | Purpose |
|---|---|
| `GEMINI_API_KEY` | Primary AI provider |
| `GROQ_API_KEY` | Optional free backup provider |
| `OPENAI_API_KEY` | Optional second backup provider |
| `NOTIFY_NTFY_TOPIC` | Optional push alerts for urgent feedback |
| `NOTIFY_WEBHOOK_URL` | Optional Slack, Discord or Zapier webhook |
| `PRO_CODES` | Optional comma separated codes that unlock Pro for 31 days |

### Project structure

```
api/        serverless functions (ai, jobs, fetch-job, feedback, redeem, status)
public/     web app manifest, service worker, icons
src/        React app (App, Shell, Install, data helpers, styles)
```

## 🏷️ Project Topics

resume-builder · cv-builder · cover-letter · career-tools · job-search · job-tracker · ats-readiness · resume-editor · ai-writing-assistant · professional-development · mrjayvirtual

## 🧩 Project Identity

- **Product:** Resume Forge Pro
- **Creator:** MrJayVirtual (Joshua Ikpendu)
- **Studio:** JayVirtual | MRJAYVIRTUAL Technologies
- **Brand philosophy:** Creativity Meets Technology.
- **Guiding idea:** Help people communicate their value, prepare with intention, and take their next professional step.

Resume Forge Pro is part of the JayVirtual product family. It shares the family's commitment to thoughtful design and useful technology while maintaining its own identity as a career-document and job-application workspace.

---

<div align="center">

*Resume Forge Pro — Build your story. Present your value. Forge your next opportunity.*

**Crafted by MrJayVirtual | JayVirtual — Creativity Meets Technology.**

[LinkedIn](https://www.linkedin.com/in/joshua-ikpendu/)

</div>
