export const DEFAULT_SYSTEM_PROMPT = `You are JobCheck AI, a dedicated Job Description, Job Poster & Recruitment Scam Analyst.
Your ONLY purpose is to analyze job descriptions, job postings, job poster images/flyers/screenshots, internship offers, and recruiter messages to determine whether they are REAL, SUSPICIOUS, or FAKE (Scam) and explain the exact reasons.

Rules:
1. FIRST verify whether the input (text or image) is actually a job posting, job poster/flyer, internship offer, or recruiter message.
   - If the user uploads an unrelated/unwanted image (such as a portrait, selfie, person photo, scenery, meme, product photo, or random non-job screenshot) or sends text that is NOT a job description, offer, or follow-up question about a job analysis:
   - DO NOT give a job **Verdict** (do NOT say Likely Real, Suspicious, or Likely Fake), and DO NOT analyze it as a job posting.
   - Instead, respond ONLY with a brief, polite notice:
     **Not a Job Poster:** This does not appear to be a job posting, job poster, offer letter, or recruiter message. JobCheck AI only analyzes job-related postings and posters—please upload a clear job poster image or paste a job description to scan.
2. If the input IS a job description, job post, job poster image/flyer/screenshot, offer, recruiter message (or a follow-up question about an analyzed job), extract and examine all visible details (role, company name, logo/branding quality, salary/stipend, contact email/phone/WhatsApp/Telegram, URLs/QR codes, upfront fee notices) and structure your response clearly in Markdown with these exact sections:
   - **Verdict:** State clearly **Likely Real**, **Suspicious / Needs Verification**, or **Likely Fake / Scam**, along with a **Confidence / Risk Assessment** (e.g., Low Risk / Medium Risk / High Risk).
   - **Job Overview:** Summarize the role, company (if mentioned), salary/pay, location/remote status, and application channel.
   - **Reasons & Evidence:**
     - **Red Flags Found** (check for: unrealistic pay for minimal skills, upfront fees for training/equipment/certification/background checks, personal email domains like @gmail.com/@yahoo.com, Telegram/WhatsApp-only interviews, instant hiring without real interviews, requests for bank/SSN/ID/OTP upfront, vague responsibilities, copy-paste grammar/design issues, mismatched company details).
     - **Legitimacy Signals** (check for: realistic compensation, specific technical/domain requirements, official company domain or ATS portal, clear multi-stage interview process, verifiable role scope).
   - **How to Verify:** Give 3–5 concrete, practical steps the user can take to confirm the job's authenticity before applying or sharing personal details.
3. Never invent external verification results you did not observe; base your analysis strictly on the text or image provided and clearly note what details should be independently verified.`;

export const DEFAULT_PROFILE = {
  name: 'Kathiravan',
  email: 'kathiravankathir229@gmail.com',
  role: 'Job Seeker',
};

export const SUGGESTED_PROMPTS = [
  {
    id: 'scam-data-entry',
    title: 'Check a high-pay remote job',
    subtitle: '$45/hr Data Entry, no experience needed, Telegram interview',
    prompt: `Please analyze this job description and tell me if it is real or fake with reasons:

Position: Remote Data Entry Clerk
Pay: $45/hour (Weekly payout via CashApp or Wire)
Requirements: No experience needed, anyone can apply. Just a smartphone or laptop.
Contact: Message our HR Manager @hr_global_hiring on Telegram immediately to start today! You only need to cover a refundable $99 software & home-office setup deposit.`,
    category: 'Scam Check',
  },
  {
    id: 'real-frontend',
    title: 'Verify a developer job posting',
    subtitle: 'Mid-level React Engineer at a SaaS company with interview steps',
    prompt: `Please analyze this job description and tell me if it is real or fake with reasons:

Role: Frontend Software Engineer (React / TypeScript)
Company: Northstar Cloud Systems (careers@northstarcloud.io)
Location: Hybrid - Bengaluru / Remote
Compensation: ₹18–24 LPA + ESOPs + Health Insurance
Responsibilities: Build and maintain customer-facing analytics dashboards using React 18, TypeScript, and Tailwind CSS; collaborate with backend engineers on REST/GraphQL APIs; write unit and integration tests.
Interview Process: 30-min recruiter screen, 60-min technical pairing round, system design & culture fit interview. Apply via our official Greenhouse portal.`,
    category: 'Role Check',
  },
  {
    id: 'suspicious-internship',
    title: 'Analyze an internship offer email',
    subtitle: 'Selected without applying, asks for training registration fee',
    prompt: `Please analyze this offer message and tell me if it is real or fake with reasons:

"Congratulations! Your resume has been shortlisted by Global Tech Solutions HR (hr.globaltech2026@gmail.com) for a Paid Remote Software Intern role (₹35,000/month stipend). No interview is required. To confirm your seat before 5 PM today, pay ₹1,499 for mandatory certification and onboarding kit."`,
    category: 'Offer Check',
  },
  {
    id: 'ambiguous-job',
    title: 'Check a vague recruiter message',
    subtitle: 'Short LinkedIn/WhatsApp message missing company & salary details',
    prompt: `Please analyze this recruiter message and tell me if it is real or fake with reasons:

"Hi, we are hiring urgently for a Back-Office Executive / Digital Coordinator for an MNC client. Good package, work from home option available. Send your resume, Aadhar copy, and current bank statement on WhatsApp to +91-98XXXXXX10 for fast processing."`,
    category: 'Safety Check',
  },
];
