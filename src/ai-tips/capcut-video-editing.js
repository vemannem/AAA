// AI tip: edit videos by chatting, with the CapCut plugin in ChatGPT.
// Edit the text here, then run: node src/build-ai-tips.js
// Every setup step was checked against CapCut's and OpenAI's own pages on the date in `checked`.
module.exports = {
  slug: "capcut-video-editing",
  order: 1,
  title: "Edit videos by chatting: CapCut inside ChatGPT",
  short: "Edit videos with CapCut in ChatGPT",
  tag: "Video",
  minutes: 45,
  description: "Connect the CapCut plugin to ChatGPT, turn raw clips into a finished short video by describing it, and practise writing editing prompts that work.",
  intro: "Connect CapCut to ChatGPT, attach your raw clips and describe the video you want. CapCut plans the edit, builds a first cut with captions, transitions and music, and you refine it in plain words before you export.",
  checked: "November 27, 2026",
  added: "2026-11-27",
  facts: ["About 45 minutes", "No editing skills needed", "Hands-on practice", "5-question self-check"],

  build: [
    "A 30-second vertical (9:16) video made from 4 to 6 of your own phone clips",
    "Captions, background music and tight pacing, done by describing them rather than editing by hand",
    "A reusable style prompt you can paste at the start of every future edit"
  ],

  before: [
    ["A ChatGPT account", "Use the ChatGPT desktop app if you can. CapCut says it gets the most features there (captions, generating media and editing the draft further). Web and mobile can build a rough cut from your clips."],
    ["A CapCut account", "You sign in to CapCut once to connect it. Some CapCut features need a subscription, credits or both, and new users may be offered a 7-day trial. Both vary by region and account."],
    ["Plugin access", "CapCut lists its Plugins route as US only. OpenAI says whether you can install a plugin depends on your plan, workspace, role and region. On a work account, your admin may have plugins turned off."],
    ["Your own clips", "4 to 6 short clips (10 to 20 seconds each) that you filmed yourself. You do not need CapCut Desktop installed: the draft opens in CapCut's editor when you want to fine-tune it."]
  ],

  steps: [
    ["Open Plugins in ChatGPT", "Open ChatGPT and sign in. Select Plugins in the sidebar (CapCut's guide describes it as Customize, then Plugins). This works on web, desktop and mobile."],
    ["Find CapCut", "Search the plugin directory for CapCut and open its listing. Check that the publisher is CapCut before you install anything."],
    ["Install and connect", "Select Install plugin, then Connect, and sign in to your CapCut account when asked, to authorise it. You only do this once."],
    ["Start a chat and attach your clips", "Open a new chat and attach your clips first. Then call CapCut: type @CapCut, select + and enter its name, or select Plugins in the message box and choose CapCut."],
    ["Describe the video", "Say how long it should be, the shape (9:16 vertical or 16:9), which moments to keep, what to cut, the captions and the music. CapCut replies with an edit plan and then a first cut."],
    ["Review, refine, export", "Watch the preview and ask for changes in plain words, one or two at a time. When it's right, download it, or open the draft in CapCut to adjust the timeline and export from the editor."]
  ],

  corrections: [
    ["\"Install CapCut Desktop first\"", "Not needed. Neither CapCut's nor OpenAI's guide lists it. The edit runs through the plugin, and you finish in CapCut's editor if you want to."],
    ["\"Switch ChatGPT to Work mode\"", "Not required. OpenAI's plugin guide says plugins are found under Plugins in the sidebar and called with @ or the Plugins menu in an ordinary chat."],
    ["\"Install it from a shared short link\"", "Don't. Install from ChatGPT's own Plugins directory, or start from CapCut's official ChatGPT page on capcut.com. A shortened link hides where it really goes."],
    ["\"Save your editing style as a Skill\"", "Possible on some plans only. CapCut says you can turn your style into a reusable Skill, but OpenAI says personal Skills are generally available on Business, Enterprise, Healthcare and Edu plans. On other plans, keep the style prompt from this page and paste it each time."]
  ],

  formula: [
    ["Goal", "What the video is for: a product review, a reel, a tutorial, a recap."],
    ["Length and shape", "\"30 seconds, vertical 9:16\" or \"60 seconds, 16:9\"."],
    ["Keep and cut", "The moments that must stay, and what to remove: long pauses, false starts, shaky shots."],
    ["Captions", "Language, style, and how to spell any names or brands."],
    ["Sound", "Music mood and volume, and whether your voice must stay clear."],
    ["Feel", "Pace and tone: calm, upbeat, punchy, professional."]
  ],

  prompts: [
    {
      name: "Starter: short vertical video",
      when: "Your first edit. It covers length, shape, cuts, captions and music in one go.",
      text: "@CapCut Make a 30-second vertical video (9:16) from these clips. Open with the strongest shot, keep [key moments], and cut long pauses and false starts. Add English captions and quiet background music that doesn't cover my voice. Show me the edit plan before you build the first cut."
    },
    {
      name: "Product review",
      when: "Showing off something you use or sell.",
      text: "@CapCut Turn these clips into a 60-second product review of [product]. Order it as: hook (what it is, in one line), 3 features with a close-up for each, then my verdict. Remove pauses and repeated takes, add captions that highlight the key words, use smooth, simple transitions and upbeat background music at low volume. Spell the product name exactly as [Product Name]."
    },
    {
      name: "Social reel cut to the beat",
      when: "Fast, music-led clips for Reels, Shorts or TikTok.",
      text: "@CapCut Make a 20-second vertical reel from these clips for [platform]. Cut on the beat of an energetic track, keep each shot under 2 seconds, start with the most eye-catching moment, and end on [final shot]. Add a 3-word title at the start and no other text."
    },
    {
      name: "How-to tutorial",
      when: "Teaching a process step by step, like a recipe or a software task.",
      text: "@CapCut Edit these clips into a 45-second how-to video on [task]. Keep the steps in order and label each one on screen (\"Step 1: ...\"). Remove waiting time and mistakes, keep my voice clear, add English captions, and use calm background music. End with a 3-second recap of all the steps."
    },
    {
      name: "Refine the first cut",
      when: "After the first cut. Send one or two of these at a time, not all at once.",
      text: "Keep everything else the same, and:\n- tighten the pacing in the middle section; nothing should feel slow\n- make the captions larger, two lines at most, and highlight [key words]\n- lower the music under my voice and fade it out at the end\n- replace the opening shot with [clip or moment]\n- make a 15-second version for a teaser"
    },
    {
      name: "Your reusable style",
      when: "Fill it in once, save it in your notes, and paste it at the start of every edit so you never explain your style twice.",
      text: "My editing style for every video:\n- Format: [9:16 vertical / 16:9]\n- Pace: [calm / upbeat / punchy]; no shot longer than [x] seconds\n- Captions: [language], [font style], two lines at most, key words highlighted\n- Music: [mood], always quieter than my voice\n- Transitions: [simple cuts / smooth fades]; no flashy effects\n- Always cut long pauses, filler words and false starts\n- Brand names spelled: [Name 1], [Name 2]"
    }
  ],

  practice: {
    title: "Practice: a 30-second \"my desk setup\" video",
    brief: "Film 5 short clips on your phone, 10 to 20 seconds each: one wide shot of your desk, three close-ups of things you use every day, and one clip of you saying in a sentence what you use the desk for. Then edit it entirely by chatting.",
    steps: [
      "Install and connect the CapCut plugin, using the steps above.",
      "Attach all 5 clips, then send the starter prompt with your key moments filled in.",
      "Read the edit plan before the cut is built. Ask for one change if anything is missing.",
      "Watch the first cut and send two refinements, one at a time.",
      "Fill in the reusable style prompt and keep it somewhere you can copy from.",
      "Export the final version, or open it in CapCut's editor and export from there."
    ],
    checklist: [
      "The CapCut plugin is installed and connected to my CapCut account",
      "The first cut is between 25 and 35 seconds, in 9:16",
      "Long pauses and false starts are gone",
      "Captions are readable and every name is spelled correctly",
      "The music never covers my voice",
      "I sent at least two refinements and saw them applied",
      "My style prompt is filled in and saved",
      "The final video is downloaded or exported"
    ],
    stretch: "Stretch goal: ask for a 16:9 version of the same video for YouTube, then compare the two. What did CapCut change apart from the shape?"
  },

  problems: [
    ["CapCut doesn't show up in Plugins", "CapCut lists that route as US only, and OpenAI says plugin access depends on plan, workspace, role and region. Update the ChatGPT app, and on a work account ask your admin whether plugins are allowed."],
    ["ChatGPT answers without using CapCut", "Call it directly: type @CapCut at the start of your message, or choose CapCut from Plugins in the message box."],
    ["A feature you expected is missing", "Captions, generating media and editing the draft further are listed for the ChatGPT desktop app. On web or mobile you may only get a rough cut. Switch to the desktop app."],
    ["It asks you to pay or use credits", "Some CapCut features need a subscription, credits or both. Check what your CapCut plan includes before a long session."],
    ["Captions misspell names", "Put the exact spelling in the prompt (\"spell it as [Name]\") and ask it to fix the captions only."],
    ["Uploads are slow or fail", "Attach fewer, shorter clips. Trim the obvious waste on your phone before you upload."],
    ["The cut feels generic", "Your prompt is probably too vague. Run it through the six-part formula: goal, length and shape, keep and cut, captions, sound, feel."]
  ],

  privacy: [
    "The clips you attach go to ChatGPT and to CapCut so they can do the edit, so both companies' privacy policies apply. OpenAI explains what is shared with connected apps in its help article on connected apps in ChatGPT.",
    "Only upload footage you own or have permission to use. Ask before you include other people's faces or voices, and never upload children, screens with private data or anything confidential from work.",
    "Check that the music is cleared for where you post, especially for business or paid content.",
    "Watch the whole video before you post it. AI captions can mishear words and names.",
    "You can disconnect CapCut from ChatGPT when you're done. Plugin names and menus change often, so if a step looks different, check CapCut's and OpenAI's own pages linked below."
  ],

  quiz: [
    {
      q: "Where do you install the CapCut plugin?",
      options: ["From a short link someone shared", "Plugins in the ChatGPT sidebar", "Inside CapCut Desktop's settings", "ChatGPT's Work mode menu"],
      answer: 1,
      why: "OpenAI's guide puts plugins under Plugins in the sidebar on web, desktop and mobile. A shortened link hides where it goes, and neither CapCut Desktop nor Work mode is part of the setup."
    },
    {
      q: "You attached your clips. What is the most reliable way to make ChatGPT use CapCut?",
      options: ["Say \"please edit this\"", "Type @CapCut or choose it from Plugins in the message box", "Upload the clips twice", "Restart the app"],
      answer: 1,
      why: "ChatGPT can pick an installed plugin by itself, but calling it with @CapCut or the Plugins menu makes sure it's used."
    },
    {
      q: "Which prompt will get the best first cut?",
      options: ["\"Make my video better\"", "\"Edit these clips, make it nice\"", "\"30 seconds, 9:16, open with the close-up, cut pauses, English captions, quiet music\"", "\"Use lots of effects and transitions\""],
      answer: 2,
      why: "It covers length and shape, what to keep and cut, captions and sound. The vague prompts leave CapCut to guess."
    },
    {
      q: "Your first cut is close, but the middle drags and the music is too loud. What should you send?",
      options: ["The whole original prompt again", "One message with both fixes, telling it to keep everything else the same", "Ten changes at once", "Nothing; start a new chat"],
      answer: 1,
      why: "Small, specific follow-ups that say what to keep work best. Starting over throws away the work, and many changes at once are harder to check."
    },
    {
      q: "Which clip should you NOT upload?",
      options: ["Your own desk close-ups", "A clip of you talking", "A screen recording showing a colleague's private messages", "A wide shot of your room"],
      answer: 2,
      why: "Uploaded clips go to ChatGPT and CapCut. Never upload private or confidential information, or other people without their permission."
    }
  ],

  sources: [
    ["CapCut: Video editing in ChatGPT with CapCut", "https://www.capcut.com/mcp/chatgpt"],
    ["CapCut: ChatGPT video editing with CapCut, step-by-step guide", "https://www.capcut.com/resource/how-to-use-capcut-in-chatgpt"],
    ["OpenAI Help Center: Plugins in ChatGPT", "https://help.openai.com/en/articles/20001256-plugins-in-chatgpt"]
  ]
};
