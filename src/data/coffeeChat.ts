export interface CoffeeChatEntry {
  id: string;
  question: string;
  /** Approved answer paragraphs, stored exactly as written. */
  answer: string[];
  /** Follow-up question ids offered after this answer. */
  followUpIds?: string[];
}

export const coffeeChatCopy = {
  kicker: "Ask about Michael",
  title: "Coffee Chat with",
  titleAccent: "Michael.",
  name: "Michael's assistant",
  status: "Answers prepared by Michael · not a live AI",
  /** The assistant's opening messages, shown before the visitor asks anything. */
  greeting: [
    "Hi! I'm Michael's assistant ☕",
    "I can tell you about Michael: his projects, how he got into software engineering, and what he'd bring to your team. Pick a question below. Every answer was prepared by Michael himself, so this isn't a live AI.",
  ],
  openingLabel: "Start with one of these",
  remainingLabel: "Ask something else",
  followUpLabel: "Follow-up",
  doneMessage:
    "That's everything Michael prepared for this chat. If you'd like to keep talking, he'd love to hear from you.",
  startOver: "Start over",
  typingLabel: "Michael's assistant is typing",
  speakerLabel: "Michael's assistant",
  contact: "Contact Michael",
  contactHref: "#contact",
  transcriptLabel: "Coffee Chat about Michael",
} as const;

export const coffeeChatOpeningIds = [
  "one-minute-intro",
  "why-landr",
  "landr-401",
  "rny-numbers",
  "cafe-and-job-search",
] as const;

export const coffeeChatEntries: CoffeeChatEntry[] = [
  {
    id: "one-minute-intro",
    question: "What should a hiring manager know about Michael in one minute?",
    answer: [
      "Michael is a full-stack developer in Los Angeles with a strong frontend foundation, pursuing junior frontend and full-stack roles. He has spent more than eight years in coffee and manages a team of 15 to 20 people at RNY Coffee Studio.",
      "Many of his projects start from problems he has faced himself. He built Landr for his own job search, a production website for the café he manages, and Unroasted as a supplementary training resource. New hires at RNY read its coffee fundamentals articles before their first bar shift.",
      "He is early in engineering, and he wants to bring that ownership and teamwork to a team that builds useful software.",
    ],
  },
  {
    id: "why-landr",
    question:
      "Why did Michael build Landr, and what was wrong with the first version?",
    answer: [
      "Michael built Landr to organize his own job search. The first version stored applications and statuses, but it felt like a data dump. He could already do that in Excel or Notion.",
      "A few friends who were also job hunting said the same thing. They could see every application, but not which ones needed attention or when to follow up.",
      "He introduced a follow-up queue prioritized by due date, so someone could open Landr and know what to do next. That was the turning point. He started thinking less about storing information and more about helping people decide.",
    ],
  },
  {
    id: "landr-401",
    question:
      "Walk me through the 401 bug on Landr. What did the empty Network tab tell Michael?",
    answer: [
      "Michael was getting a 401 Unauthorized error on Landr even though he was already logged in. In Chrome DevTools, he expected a failed API request. Instead, there was no request to the jobs endpoint at all.",
      "That was the clue. The request came from a Next.js Server Component, which could not read the authentication token stored in the browser's localStorage.",
      "He moved the authenticated request into a Client Component using useEffect, where his shared API function could attach the token as a Bearer header. The lesson was to ask where the code was running before asking why it failed.",
    ],
  },
  {
    id: "rny-numbers",
    question:
      "The RNY site is live. What did Michael measure, and what do those numbers not prove?",
    answer: [
      "In the first 12 months after the RNY website launched in November 2025, Michael used Google Analytics 4 to see how customers used the site. He added a custom event for clicks on the online ordering button.",
      "The site reached over 4,500 users, including more than 1,400 from organic search. About 54% of site users clicked through to online ordering at least once.",
      "He was careful with those numbers. A click is not a completed purchase, and the data could not prove that the website caused a sale. That taught him to separate user behavior from business outcomes.",
    ],
  },
  {
    id: "cafe-and-job-search",
    question:
      "Michael manages a café team and is applying for junior developer roles. How do those two jobs fit together right now?",
    answer: [
      "Michael usually starts his mornings at RNY Coffee Studio, making sure his team of 15 to 20 people can run the day. After that, he studies and builds software.",
      "Balancing both has pushed him to work more efficiently. He uses AI-assisted workflows to handle repetitive parts of his search, which leaves more time for development.",
      "His goal is a full transition into software engineering. If he accepts a full-time offer, he will hand over his General Manager responsibilities. He is available for interviews and can coordinate a start date with the employer.",
    ],
    followUpIds: ["ai-accuracy"],
  },
  {
    id: "hire-without-experience",
    question:
      "Why should a team hire Michael without professional software engineering experience?",
    answer: [
      "Michael is new to professional software engineering, but he has spent years owning problems that affect real people. At RNY Coffee Studio, he manages a team of 15 to 20 people and makes daily operating decisions. He also built the café's production website, and Landr, a full-stack app used by him and a small group of friends. When those friends said the first version was hard to act on, he introduced a follow-up queue prioritized by due date.",
      "In his first month, a teammate would see him learn the existing system, ask why decisions were made, and take ownership of smaller tasks. If he hit a bug, he would reproduce it, look for the cause, and bring findings and a possible fix to a teammate. He would also ask how the feature affects users.",
      "Michael knows he has plenty to learn from experienced engineers. What he brings from day one is the habit of investigating problems independently, asking informed questions, and following through on solutions.",
    ],
  },
  {
    id: "code-and-ai",
    question:
      "How much of the code did Michael write himself, and how does he use AI?",
    answer: [
      "Michael writes most of his code himself because he's still actively developing his engineering fundamentals. For him, working through implementation details and making mistakes are important parts of learning.",
      "He primarily uses AI as a debugging partner, code reviewer, and technical mentor. He asks it to explain unfamiliar concepts, challenge his approach, and suggest alternative solutions.",
      "When AI suggests a fix, he tries to understand why it works, tests it, and evaluates whether it fits the existing codebase.",
      "His goal is to become a better engineer, not simply to produce code faster.",
    ],
  },
  {
    id: "ai-accuracy",
    question: "How does Michael make sure AI-generated work is accurate?",
    answer: [
      "Michael invests a lot of time upfront refining instructions, reviewing outputs, and identifying where AI makes mistakes.",
      "His approach follows three core principles: Principles-Based, Rules-Enforced, Outcome-Verified.",
      "He starts by defining the ultimate goal, gives AI guiding principles to make decisions independently, and establishes clear rules around things like accuracy, privacy, and permissions.",
      "Then he verifies the actual results. If something goes wrong, he investigates why and improves the underlying workflow to prevent the same mistake from recurring.",
      "His goal is to build an automation system he can trust without having to supervise every step.",
    ],
  },
];

export const coffeeChatById = Object.fromEntries(
  coffeeChatEntries.map((entry) => [entry.id, entry]),
) as Record<string, CoffeeChatEntry>;

export const coffeeChatMainIds = coffeeChatEntries
  .filter((entry) => entry.id !== "ai-accuracy")
  .map((entry) => entry.id);
