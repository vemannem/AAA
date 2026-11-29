// Prompt pack: Build a website with AI, 10 prompts from idea to launch.
// Edit the prompts here, then run: node src/build-prompt-packs.js
module.exports = {
  slug: "build-a-website",
  title: "Build a website with AI: 10 prompts from idea to launch",
  short: "Build a website with AI",
  added: "2026-11-27",
  // Card on the home page and the Prompts & tips page
  card: {
    title: "Build a website with AI: from idea to launch",
    blurb: "Plan, design, write, build, test and launch a complete website with an AI assistant, one prompt per stage.",
    eyebrow: "No code needed",
    facts: ["Plan to launch", "Works with Claude or ChatGPT", "Copy or download"]
  },
  description: "Ten copy-ready prompts that take a website from first plan to launch with an AI assistant, even if you don't write code.",
  intro: "Ten prompts, run in order, that take a website from first plan to launch with an AI assistant such as Claude or ChatGPT, even if you don't write code.",
  howTo: [
    ["Run them in order", "Each prompt builds on the one before it: the plan, then the design, the copy, the pages, the features, and finally testing and launch."],
    ["Stay in one conversation", "Keep the whole build in one chat or project, so the assistant can see the approved plan, design system and copy that later prompts refer to."],
    ["Fill the [placeholders]", "Replace every highlighted [placeholder] with your own details before you send the prompt. Leave one in and the assistant has to guess."],
    ["Review before you approve", "Read each result and ask for changes until it is right. \"Approved\" in the next prompt should mean you really approved it."]
  ],
  prompts: [
    {
      stage: "Plan your website",
      when: "Start here, before any design or code, to agree on pages, audience and scope.",
      text: "Act as a website strategist. Help me plan a website for [business/project] targeting [audience]. My goal is to [desired action], and I need [key features]. Ask up to 5 essential questions, then create a clear blueprint covering pages, navigation, user journeys, and recommended technology. Keep the scope practical."
    },
    {
      stage: "Create the visual design",
      when: "Once the plan is approved, to fix the look and feel that every page will reuse.",
      text: "Design a visual system for our website based on the approved plan. My preferred style is [style], with [brand colors]. Define the typography, colors, spacing, buttons, cards, and navigation. Show how the design should adapt to mobile and desktop. Create reusable design tokens for development."
    },
    {
      stage: "Write the website copy",
      when: "Before building pages, so every section has real words instead of filler text.",
      text: "Write the complete website copy using our approved plan. Include headlines, descriptions, benefits, CTAs, FAQs, and button labels. Match this brand voice: [tone]. Keep the language clear, persuasive, and specific. Avoid filler, repetition, and fabricated claims. Mark missing details with placeholders."
    },
    {
      stage: "Build the homepage",
      when: "When the plan, design and copy are ready, to build the first page and set up the project.",
      text: "Build the homepage using our approved plan, design system, and copy. Use [technology or recommend one]. Include navigation, hero section, content sections, CTAs, and footer. Make everything responsive, accessible, and reusable. Create the project files and ensure the code runs correctly."
    },
    {
      stage: "Build the remaining pages",
      when: "After the homepage works, to add every other page from the plan in the same style.",
      text: "Continue the existing project and build all remaining pages from our website plan. Reuse the established design system and shared components. Give each page its own relevant content and layout. Connect all navigation links, configure working routes, and include a custom 404 page. Preserve existing functionality."
    },
    {
      stage: "Add working features",
      when: "When the pages are in place, to make forms, bookings, sign-ups and other interactions actually work.",
      text: "Implement these features in our website: [list features]. Make every interaction functional, with proper validation, loading states, and success or error messages. Secure sensitive data, configure necessary integrations, and clearly identify anything that still requires external setup. Don't present unfinished demos as working features."
    },
    {
      stage: "Perfect the mobile experience",
      when: "Once everything works, to make every page comfortable on phones and tablets.",
      text: "Audit the website across mobile, tablet, and desktop. Fix overflowing content, broken menus, tiny text, awkward spacing, and difficult touch targets. Improve navigation, accessibility, and image positioning. Preserve the existing design while ensuring every page works smoothly on all screen sizes."
    },
    {
      stage: "Improve SEO and loading speed",
      when: "Before launch, so search engines can find the site and pages load quickly.",
      text: "Optimize the website for SEO and performance. Add page titles, meta descriptions, heading structure, image alt text, social metadata, sitemap, and robots.txt. Compress images, reduce unnecessary scripts, and improve loading times. Use accurate structured data and report any improvements that couldn't be tested."
    },
    {
      stage: "Test and fix the website",
      when: "Right before launch, as a full check that nothing is broken or left unfinished.",
      text: "Perform a complete website audit before launch. Test navigation, links, forms, buttons, page routes, responsiveness, and accessibility. Find and fix broken elements, missing assets, errors, and unfinished placeholders. Retest everything and provide a report of passed tests, remaining issues, and unverified functionality."
    },
    {
      stage: "Prepare for launch",
      when: "When the audit passes, to put the site online and learn how to update it later.",
      text: "Prepare the website for deployment using [hosting provider]. Check the production build and configuration. Guide me through hosting, domain connection, environment variables, and HTTPS. Explain how to update the website and restore previous versions. Identify remaining launch requirements and confirm whether the site is actually live."
    }
  ],
  checkpoint: [
    "You have a written plan with pages, navigation and user journeys that you approved.",
    "Your site has a design system, real copy and every page from the plan, linked together.",
    "Every feature works for real, or is clearly listed as still needing setup.",
    "The site works on a phone, passes the pre-launch audit and is live at its own address."
  ]
};
