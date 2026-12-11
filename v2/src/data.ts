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
}

export interface Principle {
  title: string;
  body: string;
}

const SITE = 'https://christinenoh.com';

export const intro = {
  lead: 'Hi, I’m Christine — I design for complex products, from ambiguity to',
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
    stage: 'assets/stage/stage-cs.webp',
    alt: 'Creator Studio picking AI-suggested highlights from a video, with the finished social post beside it',
  },
  {
    id: 'comment-to-dm',
    name: 'Comment to DM',
    title: 'Turning Instagram engagement into multi-channel nurture',
    role: 'Senior Product Designer',
    years: '2024–2025',
    hook: 'Instagram comments become contacts without getting creators flagged, and the whole follow-up, from DM to email to SMS, lives on one canvas.',
    stats: ['Comment to DM shipped', 'Visual Editor, up to 50 actions per flow'],
    href: './case-study-03.html',
    stage: 'assets/stage/stage-ctd.webp',
    alt: 'Setting up a Comment to DM automation, with the keyword trigger card in front',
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
    stage: 'assets/stage/stage-ab.webp',
    alt: 'Two email versions side by side, with the A, B and winner split in front',
  },
];

export const lab: LabItem[] = [
  {
    name: 'Audire',
    status: 'Proof of concept · iOS · Voice AI',
    hook: 'Brings AI agents to the tip of your tongue, without your hands or extra hardware. Say “Hey Siri, ask Claude,” speak, and hear the answer back. Claude is the first agent; Audire is built so you can connect the AI agents you use, with one switch each, and soon compare their answers.',
    video: { src: 'assets/audire-reel.mp4', poster: 'assets/audire-reel-poster.jpg', alt: 'Audire: asking Claude a question through Siri and hearing the answer', cover: true },
  },
  {
    name: 'Open Loops',
    status: 'Live · Daily use · AI workflow',
    hook: 'Nothing falls through the cracks, even when your brain moves faster than your tools. When I’m vibe coding across several Claude chats, Open Loops catches every unanswered question and unfinished thread on its own, with the exact line where I stopped, so I can switch tasks and jump right back in. The rule I designed around: the best capture is no capture.',
    video: { src: 'assets/open-loops-reel.mp4', poster: 'assets/open-loops-reel-poster.jpg', alt: 'Open Loops catching unfinished threads' },
    link: { href: 'https://claude.ai/artifact/68LzWkBbgpQwNwT6qRa5xx', label: 'Try the demo' },
  },
  {
    name: 'Gesture mode',
    status: 'Live · On-device ML',
    hook: 'Browse this site with your hands: point to move, thumbs up to click, open palm and fist to scroll. Try the ✋ button at the bottom left.',
    video: { src: 'assets/gesture-mode-reel.mp4', poster: 'assets/gesture-mode-reel-poster.jpg', alt: 'Gesture mode: a hand points, clicks and scrolls through this site', cover: true },
  },
];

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
    { label: 'Resume', href: `${SITE}/resume.html` },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/xtinesun' },
  ],
  timeZone: 'America/Los_Angeles',
};
