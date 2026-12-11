// All site content lives here. Add a project by adding one entry to `projects`.

export type Media =
  | { kind: 'image'; src: string; alt: string }
  | { kind: 'video'; src: string; poster: string; alt: string };

export interface Project {
  id: string;
  name: string;
  title: string;
  tags: string[];
  role: string;
  hook: string;
  stats: string[];
  href: string;
  media: Media;
}

export interface LabItem {
  name: string;
  status: string;
  hook: string;
  media?: Media;
}

export interface Principle {
  title: string;
  body: string;
}

const SITE = 'https://christinenoh.com';

export const intro = {
  eyebrow: 'Senior Product Designer · Gen AI · 0→1',
  lead: 'I lead design for complex products, from ambiguity to',
  accent: 'measurable outcomes.',
  sub: 'I led Creator Studio, Kajabi’s first paid AI product, from 0→1 through GA. Now I design AI products, and design with AI, in Figma and Claude.',
};

export const projects: Project[] = [
  {
    id: 'creator-studio',
    name: 'Creator Studio',
    title: 'Turning creator content into a marketing funnel',
    tags: ['Gen AI', '0→1', 'Kajabi'],
    role: 'Senior Product Designer · 2023–2024',
    hook: 'Kajabi’s first paid AI product. Creators turn one video or post into a full marketing funnel that still sounds like them.',
    stats: ['131 paid in ~2 weeks', '109% of launch goal', '2× usage after pivot'],
    href: `${SITE}/case-study-01.html`,
    media: { kind: 'image', src: 'assets/cs-hero-browser-3x.webp', alt: 'Creator Studio turning one video into marketing content' },
  },
  {
    id: 'comment-to-dm',
    name: 'Comment to DM',
    title: 'Turning Instagram engagement into multi-channel nurture',
    tags: ['Automation', 'Workflows', 'Kajabi'],
    role: 'Senior Product Designer · 2024–2025',
    hook: 'Instagram comments become contacts without getting creators flagged, and the whole follow-up, from DM to email to SMS, lives on one canvas.',
    stats: ['Comment to DM shipped', 'Visual Editor, up to 50 actions per flow'],
    href: `${SITE}/case-study-03.html`,
    media: { kind: 'video', src: 'assets/cs3-ctd-fullflow.mp4', poster: 'assets/cs3-ctd-fullflow-poster.png', alt: 'Comment to DM automation flow from comment to DM to email' },
  },
  {
    id: 'ab-testing',
    name: 'Email A/B Testing',
    title: 'A/B testing as a learning loop for small lists',
    tags: ['Experimentation', 'Email', 'Kajabi'],
    role: 'Senior Product Designer · 2024',
    hook: 'Small lists can’t prove much, so creators decide what counts as a win and what happens when a test is too close to call.',
    stats: ['84% of creators expected it', 'Pattern reused on landing pages'],
    href: `${SITE}/case-study-02.html`,
    media: { kind: 'video', src: 'assets/cs2-project-card-v2.mp4', poster: 'assets/cs2-project-card-v2-poster.jpg', alt: 'Email A/B test picking a winning version' },
  },
  {
    id: 'add-to-bag',
    name: 'Add to Bag',
    title: 'Stopping accidental duplicate orders at checkout',
    tags: ['E-commerce', 'Moda Operandi'],
    role: 'UX/UI Designer · 2019',
    hook: 'A three-second button state was sending shoppers to support. I made “already in your bag” impossible to miss.',
    stats: ['~18% fewer duplicate-order contacts'],
    href: `${SITE}/case-study-04.html`,
    media: { kind: 'image', src: 'assets/moda/cart-design-3.webp', alt: 'Moda Operandi add to bag design' },
  },
  {
    id: 'personalization',
    name: 'Personalization Sprint',
    title: 'Personalization before the data was ready',
    tags: ['Design sprint', 'Moda Operandi'],
    role: 'Product Designer · 2019',
    hook: 'A five-day sprint across seven teams to decide what a luxury retailer could personalize now, and what had to wait for data.',
    stats: ['3-month roadmap', '2 concepts tested'],
    href: `${SITE}/case-study-05.html`,
    media: { kind: 'image', src: 'assets/moda/pers-pdp-prototype.webp', alt: 'Personalized product page prototype' },
  },
];

export const lab: LabItem[] = [
  {
    name: 'Audire',
    status: 'In progress · iOS · Voice AI',
    hook: 'Gives AI an ear and a voice through Siri, straight from the iPhone with no extra hardware. Say “Hey Siri, ask Claude,” speak, and hear Claude answer back.',
  },
  {
    name: 'Open Loops',
    status: 'Live · Daily use · AI workflow',
    hook: 'Catches every unfinished thread from Claude chats and vibe coding, so I can switch tasks without dropping anything.',
    media: { kind: 'video', src: 'assets/open-loops-reel.mp4', poster: 'assets/open-loops-reel-poster.jpg', alt: 'Open Loops app catching unfinished threads' },
  },
  {
    name: 'Gesture mode',
    status: 'Live · On-device ML',
    hook: 'Browse my site with your hands: point to move, thumbs up to click, open palm and fist to scroll. Hand tracking runs entirely on your device.',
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
    { label: 'Email', href: 'mailto:hi@christinenoh.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/xtinesun' },
    { label: 'Resume', href: `${SITE}/resume.html` },
  ],
  city: 'Irvine, CA',
  timeZone: 'America/Los_Angeles',
};
