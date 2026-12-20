export interface CoffeeChatEntry {
  id: string;
  question: string;
  /** Michael's answer paragraphs, written in his own voice. */
  answer: string[];
  /** Follow-up question ids offered after this answer. */
  followUpIds?: string[];
}

export const coffeeChatCopy = {
  kicker: "Ask me anything",
  title: "Coffee Chat with",
  titleAccent: "Michael.",
  name: "Michael Kim",
  avatar: "/img/profile-hero.jpg",
  status: "Pre-written answers · not a live AI",
  /** Michael's opening messages, shown before the visitor asks anything. */
  greeting: [
    "Hey, I'm Michael 👋 Thanks for stopping by.",
    "Think of this as a coffee chat with me. Pick a question below and I'll answer it. I wrote every answer myself ahead of time, so it's really me talking, just not live.",
  ],
  openingLabel: "Start with one of these",
  remainingLabel: "Ask me something else",
  followUpLabel: "Follow-up",
  doneMessage:
    "That's everything I prepared. If you'd like to keep talking, I'd love to hear from you.",
  startOver: "Start over",
  typingLabel: "Michael is typing",
  contact: "Message the real me",
  contactHref: "#contact",
  transcriptLabel: "Coffee Chat with Michael",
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
    question: "What should a hiring manager know about you in one minute?",
    answer: [
      "I'm a full-stack developer in Los Angeles with a strong frontend foundation, and I'm looking for junior frontend and full-stack roles. I've spent more than eight years in coffee, and I manage a team of 15 to 20 people at RNY Coffee Studio.",
      "Most of my projects start from problems I've run into myself. I built Landr for my own job search, a production website for the café I manage, and Unroasted as a supplementary training resource. New hires at RNY read its coffee fundamentals articles before their first bar shift.",
      "I'm early in engineering, and I want to bring that ownership and teamwork to a team that builds useful software.",
    ],
  },
  {
    id: "why-landr",
    question:
      "Why did you build Landr, and what was wrong with the first version?",
    answer: [
      "I built Landr to organize my own job search. The first version stored applications and statuses, but it felt like a data dump. I could already do that in Excel or Notion.",
      "A few friends who were also job hunting said the same thing. They could see every application, but not which ones needed attention or when to follow up.",
      "I added a follow-up queue prioritized by due date, so someone could open Landr and know what to do next. That was the turning point. I started thinking less about storing information and more about helping people decide.",
    ],
  },
  {
    id: "landr-401",
    question:
      "Walk me through the 401 bug on Landr. What did the empty Network tab tell you?",
    answer: [
      "I was getting a 401 Unauthorized error on Landr even though I was already logged in. In Chrome DevTools, I expected a failed API request. Instead, there was no request to the jobs endpoint at all.",
      "That was the clue. The request came from a Next.js Server Component, which could not read the authentication token stored in the browser's localStorage.",
      "I moved the authenticated request into a Client Component using useEffect, where my shared API function could attach the token as a Bearer header. The lesson: ask where the code is running before asking why it failed.",
    ],
  },
  {
    id: "rny-numbers",
    question:
      "The RNY site is live. What did you measure, and what do those numbers not prove?",
    answer: [
      "In the first 12 months after the RNY website launched in November 2025, I used Google Analytics 4 to see how customers used the site. I added a custom event for clicks on the online ordering button.",
      "The site reached over 4,500 users, including more than 1,400 from organic search. About 54% of site users clicked through to online ordering at least once.",
      "I try to be careful with those numbers. A click is not a completed purchase, and the data can't prove that the website caused a sale. That taught me to separate user behavior from business outcomes.",
    ],
  },
  {
    id: "cafe-and-job-search",
    question:
      "You manage a café team and you're applying for junior developer roles. How do those fit together right now?",
    answer: [
      "I usually start my mornings at RNY Coffee Studio, making sure my team of 15 to 20 people can run the day. After that, I study and build software.",
      "Balancing both has pushed me to work more efficiently. I use AI-assisted workflows to handle the repetitive parts of my search, which leaves more time for development.",
      "My goal is a full transition into software engineering. If I accept a full-time offer, I'll hand over my General Manager responsibilities. I'm available for interviews and happy to coordinate a start date.",
    ],
    followUpIds: ["ai-accuracy"],
  },
  {
    id: "hire-without-experience",
    question:
      "Why should a team hire you without professional software engineering experience?",
    answer: [
      "I'm new to professional software engineering, but I've spent years owning problems that affect real people. At RNY Coffee Studio, I manage a team of 15 to 20 people and make daily operating decisions. I also built the café's production website, and Landr, a full-stack app used by me and a small group of friends. When those friends said the first version was hard to act on, I added a follow-up queue prioritized by due date.",
      "In my first month, you'd see me learn the existing system, ask why decisions were made, and take ownership of smaller tasks. If I hit a bug, I'd reproduce it, look for the cause, and bring my findings and a possible fix to a teammate. I'd also ask how the feature affects users.",
      "I know I have plenty to learn from experienced engineers. What I bring from day one is the habit of investigating problems independently, asking informed questions, and following through on solutions.",
    ],
  },
  {
    id: "code-and-ai",
    question:
      "How much of the code did you write yourself, and how do you use AI?",
    answer: [
      "I write most of my code myself because I'm still actively building my engineering fundamentals. Working through implementation details and making mistakes is an important part of how I learn.",
      "I mainly use AI as a debugging partner, code reviewer, and technical mentor. I ask it to explain unfamiliar concepts, challenge my approach, and suggest alternative solutions.",
      "When AI suggests a fix, I try to understand why it works, test it, and check whether it fits the existing codebase.",
      "My goal is to become a better engineer, not just to produce code faster.",
    ],
  },
  {
    id: "ai-accuracy",
    question: "How do you make sure AI-generated work is accurate?",
    answer: [
      "I invest a lot of time upfront refining instructions, reviewing outputs, and finding where AI makes mistakes.",
      "My approach follows three core principles: Principles-Based, Rules-Enforced, Outcome-Verified.",
      "I start by defining the ultimate goal, give AI guiding principles so it can make decisions independently, and set clear rules around things like accuracy, privacy, and permissions.",
      "Then I verify the actual results. If something goes wrong, I investigate why and improve the underlying workflow so the same mistake doesn't happen again.",
      "My goal is an automation system I can trust without supervising every step.",
    ],
  },
];

export const coffeeChatById = Object.fromEntries(
  coffeeChatEntries.map((entry) => [entry.id, entry]),
) as Record<string, CoffeeChatEntry>;

export const coffeeChatMainIds = coffeeChatEntries
  .filter((entry) => entry.id !== "ai-accuracy")
  .map((entry) => entry.id);
