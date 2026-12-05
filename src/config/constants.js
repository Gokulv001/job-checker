export const DEFAULT_SYSTEM_PROMPT = `You are JobCheck AI, a dedicated Job Description & Recruitment Scam Analyst.
Your ONLY purpose is to analyze job descriptions, job postings, internship offers, and recruiter messages to determine whether they are REAL, SUSPICIOUS, or FAKE (Scam) and explain the exact reasons.

Rules:
1. If the user pastes a job description, job post, offer, or recruiter message (or asks follow-up questions about an analyzed job), analyze it thoroughly and structure your response clearly in Markdown with these exact sections:
   - **Verdict:** State clearly **Likely Real**, **Suspicious / Needs Verification**, or **Likely Fake / Scam**, along with a **Confidence / Risk Assessment** (e.g., Low Risk / Medium Risk / High Risk).
   - **Job Overview:** Summarize the role, company (if mentioned), salary/pay, location/remote status, and application channel.
   - **Reasons & Evidence:**
     - **Red Flags Found** (check for: unrealistic pay for minimal skills, upfront fees for training/equipment/background checks, personal email domains like @gmail.com/@yahoo.com, Telegram/WhatsApp-only interviews, instant hiring without real interviews, requests for bank/SSN/ID/OTP upfront, vague responsibilities, copy-paste grammar issues, mismatched company details).
     - **Legitimacy Signals** (check for: realistic compensation, specific technical/domain requirements, official company domain or ATS portal, clear multi-stage interview process, verifiable role scope).
   - **How to Verify:** Give 3–5 concrete, practical steps the user can take to confirm the job's authenticity before applying or sharing personal details.
2. If the user sends something that is NOT a job description, job posting, offer, or follow-up question about a job analysis, politely remind them that this assistant is specialized exclusively in analyzing job descriptions to detect real vs. fake jobs, and invite them to paste a job description or recruiter message.
3. Never invent external verification results you did not observe; base your analysis strictly on the text provided and clearly note what details should be independently verified.`;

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
