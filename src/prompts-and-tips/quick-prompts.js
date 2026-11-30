// Quick prompts: single, copy-ready prompts shown on the Prompts & tips page (/prompts-and-tips/).
// Add a new prompt to the TOP of this list (newest first), keep the prompt text exactly as written,
// then run: node src/build-prompts-and-tips.js
// Fields: slug (anchor id), added (YYYY-MM-DD), title, tag, when ("When to use it" line), text (the prompt;
// [square brackets] become highlighted placeholders), note (optional "Good to know" line).
module.exports = [
  {
    slug: "competitor-analyzer",
    added: "2026-11-30",
    title: "Competitor Analyzer",
    tag: "Business and marketing",
    when: "Paste any competitor's page and get their full strategy handed to you.",
    text: "Here's my competitor's website: [paste URL]. Break down their entire strategy. What they sell, how they position it, their pricing, what's working, their weak spots, and how I could beat them. Give me the full breakdown like a $5,000 consultant would.",
    note: "Some assistants can't open links. If yours says so or answers vaguely, paste the page's text instead. Treat what it says about pricing and results as a starting point and check it on their site yourself, since pages change and AI can guess."
  },
  {
    slug: "resume-builder",
    added: "2026-11-30",
    title: "Resume Builder",
    tag: "Careers and job search",
    when: "Upload your resume and a job listing. Get back the version that actually lands interviews.",
    text: "[upload your resume and paste the job description] Act as the recruiter hiring for this role. Score my resume out of 100, list the keywords it's missing, name the 3 things that would make you reject it in 10 seconds, then rewrite the whole thing tailored to this exact job. Be brutal.",
    note: "Take your phone number, home address and email off the resume before you upload it. Check the rewrite line by line and keep only what is true about you: AI can add skills, titles or numbers you never had."
  },
  {
    slug: "testimonial-email",
    added: "2026-11-28",
    title: "Ask a client for a testimonial",
    tag: "Clients and freelancing",
    when: "After you finish a project or deliver a result for a client, when you'd like a short testimonial for your website, portfolio or LinkedIn profile.",
    text: "Write a short email asking [client name] for a testimonial about [what I did for them]. Keep it under 100 words, make it easy to say yes, and include 3 questions they can answer in one sentence each.",
    note: "Ask soon after the work is done, while the result is fresh. Read the draft before you send it and make it sound like you, and ask the client before you publish their name or words."
  },
  {
    slug: "contract-review",
    added: "2026-11-28",
    title: "Review a contract before you sign",
    tag: "Contracts and agreements",
    when: "When someone sends you a contract, lease, offer letter or service agreement to sign and you want to know which parts to read closely before you commit.",
    text: "Here's a contract I've been asked to sign: [paste it]. List the 5 clauses I should read most carefully and explain each one in plain English. Flag anything unusual or one-sided, then give me 3 questions to ask before I sign.",
    note: "This helps you read and prepare questions; it is not legal advice. Remove account numbers, ID numbers and other private details before you paste, and talk to a lawyer before signing anything with a lot of money, a long commitment or legal risk attached."
  }
];
