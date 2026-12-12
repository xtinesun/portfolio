// All site content lives here. Add a project by adding one entry to `projects`.

export interface Project {
  id: string;
  name: string;
  title: string;
  role: string;
  years: string;
  hook: string;
  stats: string[];
  href: string;
  /** Transparent "stage" image: screens + detail card, shadows baked in. The page paints the panel color. */
  stage: string;
  alt: string;
  /** Quotes about this project, shown under its stats */
  quotes?: { quote: string; name: string; role: string }[];
}

export interface LabItem {
  name: string;
  status: string;
  hook: string;
  /** cover: the video fills the card edge to edge (videos made at the card's 4:3 size). */
  video?: { src: string; poster: string; alt: string; cover?: boolean };
  glyph?: string;
  /** Optional link under the description, e.g. a live demo. */
  link?: { href: string; label: string };
  /** "Read more": extra notes that expand under the description. */
  more?: { title: string; body: string }[];
  /** Gesture mode: a button that turns it on, right in the card. */
  tryGesture?: boolean;
}

export interface Principle {
  title: string;
  body: string;
}


export const intro = {
  lead: 'Hi, I’m Christine – I design for complex products, from ambiguity to',
  accent: 'measurable outcomes.',
  sub: 'I led Creator Studio, Kajabi’s first paid AI product, from 0→1 through GA. Now I design AI products, and design with AI, in Figma and Claude.',
};

export const projects: Project[] = [
  {
    id: 'creator-studio',
    name: 'Creator Studio',
    title: 'Turning creator content into a marketing funnel',
    role: 'Senior Product Designer',
    years: '2023–2024',
    hook: 'Kajabi’s first paid AI product. Creators turn one video or post into a full marketing funnel that still sounds like them.',
    stats: ['131 paid in ~2 weeks', '109% of launch goal', '2× usage after pivot'],
    href: './case-study-01.html',
    stage: 'assets/stage/stage-cs-bleed.webp',
    alt: 'Creator Studio picking AI-suggested highlights from a video',
    quotes: [
      {
        quote:
          '“We would have 1 person to do the transcript, 1 for video editing, 1 for creating the Canva graphics and scheduling. Imagine how fast 1 person can do this now.”',
        name: 'Beta creator',
        role: 'on the team they used to need',
      },
      {
        quote: '“Within probably 2 or 3 hours, I had created a year’s worth of blog posts.”',
        name: 'Scott',
        role: 'creator, after turning one webinar into content',
      },
    ],
  },
  {
    id: 'comment-to-dm',
    name: 'Automations 2.0',
    title: 'Making complex workflows simple to build and easy to see',
    role: 'Senior Product Designer',
    years: '2024–2025',
    hook: 'A visual editor that lays out every trigger, branch and action on one canvas, so creators can build, follow and manage complex workflows at a glance, from Instagram comments to DMs, email and SMS.',
    stats: ['Visual Editor, up to 50 actions per flow', 'Comment to DM for Instagram shipped'],
    href: './case-study-03.html',
    stage: 'assets/stage/stage-ctd-bleed.webp',
    alt: 'The automations visual editor, with the Instagram keyword trigger card in front',
  },
  {
    id: 'ab-testing',
    name: 'Email A/B Testing',
    title: 'A/B testing as a learning loop for small lists',
    role: 'Senior Product Designer',
    years: '2024',
    hook: 'Small lists can’t prove much, so creators decide what counts as a win and what happens when a test is too close to call.',
    stats: ['84% of creators expected it', 'Pattern reused on landing pages'],
    href: './case-study-02.html',
    stage: 'assets/stage/stage-ab-bleed.webp',
    alt: 'Two email versions side by side, with the A, B and winner split in front',
  },
];

export const lab: LabItem[] = [
  {
    name: 'Audire',
    status: 'Proof of concept · iOS · Voice AI',
    hook: 'Brings AI agents to the tip of your tongue, without your hands or extra hardware. Say “Hey Siri, ask Claude,” speak, and hear the answer back. Claude is the first agent; Audire is built so you can connect the AI agents you use, with one switch each, and soon compare their answers. Already in daily use, like hands-free while driving.',
    video: { src: 'assets/audire-reel.mp4', poster: 'assets/audire-reel-poster.jpg', alt: 'Audire: asking Claude a question through Siri and hearing the answer', cover: true },
    more: [
      { title: 'What it taught', body: 'Don’t reinvent the wheel. Siri and Shortcuts already handle the hard parts, and building on them is what makes Audire work. It also means anyone can set it up out of the box. Coding it directly caught a missing “listening” indicator that would normally surface only after real users tried it.' },
      { title: 'How it’s built', body: 'Feasibility first. The core loop (ask, speak, hear back) was validated in about 3 days in Xcode with Claude, versus the 2–3 weeks it would take with engineering. It started on Meta’s Muse, then switched to Claude when API limits got in the way.' },
      { title: 'What’s next', body: 'Support for more AI agents and side-by-side comparison of their answers, then designing the full experience in Figma through MCP.' },
    ],
  },
  {
    name: 'Open Loops',
    status: 'Live · Daily use · AI workflow',
    hook: 'Nothing falls through the cracks, even when your brain moves faster than your tools. When I’m vibe coding across several Claude chats, Open Loops catches every unanswered question and unfinished thread on its own, with the exact line where I stopped, so I can switch tasks and jump right back in. The rule I designed around: the best capture is no capture.',
    video: { src: 'assets/open-loops-reel.mp4', poster: 'assets/open-loops-reel-poster.jpg', alt: 'Open Loops catching unfinished threads' },
    link: { href: 'https://claude.ai/artifact/68LzWkBbgpQwNwT6qRa5xx', label: 'Try it live' },
    more: [
      { title: 'What it taught', body: 'The best capture is no capture. Every manual step to log a thought breaks flow, so the list fills itself: Claude logs unanswered questions, git flags unpushed code, and a note becomes a to-do in one keystroke. Automation still needs an override: a one-word /mt command saves what auto-capture misses, and a switch pauses it entirely.' },
      { title: 'How it’s built', body: 'Concept to a live desktop and mobile app in about an hour with Claude, then 30+ iterations of daily use. Each change came from friction felt in real use: “Mid-thought” above WIP, done items greyed until midnight, one ⋯ menu per row, undo everything.' },
      { title: 'What’s next', body: 'Grok Build (previously Cursor) chat capture, reminders that pop up when work is parked, and a shareable version.' },
    ],
  },
  {
    name: 'Gesture mode',
    status: 'Live · On-device ML',
    hook: 'Browse this site with your hands: point to move, thumbs up to click, open palm to scroll down, fist to scroll up. Hand tracking runs entirely on your device.',
    video: { src: 'assets/gesture-mode-reel.mp4', poster: 'assets/gesture-mode-reel-poster.jpg', alt: 'Gesture mode: a hand points, clicks and scrolls through this site', cover: true },
    tryGesture: true,
  },
];

export interface Voice {
  quote: string;
  name: string;
  role: string;
  tag?: string;
}

/** In their words: the same quotes as the 1.0 homepage, word for word. */
export const voices = {
  featured: [
    {
      quote:
        '“Big shoutout to [Christine and the team] for pulling together an awesome presentation about ways for us and Adobe to work more closely.”',
      name: 'Ahad K.',
      role: 'CEO of Kajabi, after our Adobe partnership pitch',
    },
    {
      quote:
        '“Engineers lean on her expertise and love bouncing ideas off her. Her ability to lead collaborative sessions and take inputs from many people has earned her lots of trust with engineering and leaders across the team.”',
      name: 'Matt R.',
      role: 'Senior Director of Engineering',
    },
  ] as Voice[],
  more: [
    { quote: '“[Christine] killed it today during the Adobe meeting!”', name: 'Sean K.', role: 'President and Chief Product Officer, Kajabi' },
    {
      quote: '“The event emails have been AMAZING this past week. They added 10k in revenue for me!”',
      name: 'Doulton',
      role: 'creator',
      tag: 'Event emails',
    },
    {
      quote:
        '“Her meticulous attention to detail and hero-first approach were instrumental in simplifying a highly complex feature into something truly usable… an indispensable asset to both the engineering and product teams.”',
      name: 'Brent T.',
      role: 'Director of Product',
    },
    {
      quote:
        '“Your creativity and dedication to design have consistently impressed me. This level of rigour sets you apart from other designers I’ve worked with outside of Kajabi.”',
      name: 'David W.',
      role: 'Senior Product Manager, Creator Tools',
    },
    {
      quote: '“She is an invaluable partner who enables our team to move quickly and thoughtfully.”',
      name: 'Sophia S.',
      role: 'Senior Product Manager, Marketing Tools',
    },
    {
      quote:
        '“Her approachable and professional demeanor creates a space where team members freely share ideas and feedback.”',
      name: 'Gabriel T.',
      role: 'Senior Product Designer',
    },
  ] as Voice[],
};

export const about = {
  hello: 'Hi, I’m Christine.',
  photo: 'assets/christine-portrait.webp',
  text: 'I’m an AI product designer in Southern California, a mom of two, and a goldendoodle’s favorite person. I trained in graphic design at RISD and information experience design at Pratt, and I fell for product design because of the messy beginning: the part where nobody has the answer yet and every opinion is in the room. Today I design products where AI does the making and people stay in charge, and I build with AI every day. What I bring is what AI can’t: taste, judgment, and knowing which trade-off is worth making. Off-screen, you’ll find me at the pottery wheel, in an escape room, or down a research rabbit hole with a spreadsheet for everything.',
};

export const principles: Principle[] = [
  {
    title: 'Build together, early and often.',
    body: 'The best ideas come from the whole room. I bring engineering, product, stakeholders, and other designers in from the start, and I keep them in as the work evolves. Pairing, critiques, and whiteboard sessions catch problems early, while they’re still cheap to fix.',
  },
  {
    title: 'Show it, don’t spec it.',
    body: 'A working prototype answers questions a document can’t. I build in code with Claude, Cursor, and Xcode so we can put something real in front of people within days, not weeks, and learn from how they use it.',
  },
  {
    title: 'Stay close to the people we serve.',
    body: 'Users aren’t a phase of the project. I talk with them at the start, put prototypes in their hands along the way, and keep listening after launch. What they tell us shapes every decision.',
  },
  {
    title: 'Keep humans in the loop.',
    body: 'AI will make mistakes, so we design for them. People should see what AI did, understand when it’s unsure, and step in easily when it’s wrong. That’s how trust is built.',
  },
];

export const contact = {
  email: 'hi@christinenoh.com',
  links: [
    { label: 'Resume', href: './resume.html' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/xtinesun' },
  ],
  timeZone: 'America/Los_Angeles',
};
