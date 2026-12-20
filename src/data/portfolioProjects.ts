export interface PortfolioProject {
  title: string;
  description: string;

  tech: string[];
  image: string | null;
  images?: { src: string; label: string; alt: string }[];
  github: string | null;
  demo: string | null;
  /** Optional heads-up shown under the demo link, e.g. free-tier cold-start warning. */
  note?: string;
  /** Optional real-world results, e.g. analytics numbers. */
  metrics?: { value: string; label: string }[];
  /** Source / timeframe caption shown under the metrics. */
  metricsSource?: string;
  /** Why it was built, what the problem was, how it was solved, and what came of it. */
  caseStudy?: {
    why: string;
    problem: string;
    solution: string[];
    result: string[];
  };
  /** Planned next features, shown as a small "What's next" list under the result. */
  next?: string[];
}

export const portfolioProjects: PortfolioProject[] = [
  {
    title: "Landr",
    description:
      "I built a job tracker that shows me which applications need a follow-up each day.",
    caseStudy: {
      why: "I needed it for my own job search. Notion and Google Sheets can store a list of applications, but that's all they do: they're a data dump. I figured that if I needed something better, other job seekers did too, so I set out to build a real product around one question: how can a tool actually help people job hunt?",
      problem:
        "This was my first full-stack app, so there were plenty of technical problems, but the biggest one wasn't technical. After I deployed it and used it myself, I realized I had rebuilt the same data dump: it showed me a list of jobs I'd applied to and nothing more. The hardest technical problem came while wiring up login: every page returned \"401 token does not exist\", and every debugging tool told a different story. The browser console showed four errors, the Next.js overlay showed one, the Network tab showed no request at all, and the API server logged nothing.",
      solution: [
        'Went back and redesigned the MVP around what a job seeker actually needs to do next. I added a follow-up queue that flags applications where you haven\'t heard back from the company in a while, with a one-click "mark as followed up".',
        "Debugged the 401 by treating each contradiction as a clue instead of guessing. The empty Network tab meant the request wasn't coming from the browser at all. Since the server logged nothing, I added my own logging middleware, which proved the Authorization header arrived as undefined.",
        "That pointed to a wrong assumption on my part. The page was a React Server Component, so its fetch ran on the Next.js server, where DevTools can't see it and the browser's stored token isn't available. I made the page a client component, so the request is sent from the browser with the user's credentials.",
        "Built authentication from scratch instead of using a library, to understand each layer: JWTs stored in httpOnly cookies with refresh tokens, so JavaScript on the page can never read the token, and Zod validation on every request body.",
        'Secured the data: bcrypt-hashed passwords, every /jobs query scoped by user_id, an allowlist of editable columns, and parameterized SQL. "Not found" and "not yours" return the same 404, so the API doesn\'t reveal which IDs exist.',
        'Redesigned the dashboard: "Add job" moved into the header, follow-ups became a simple list, and the stats show percentages so you can see your response rate at a glance.',
        'Made "mark as followed up" an optimistic update that rolls back if the request fails, and fixed a bug where the follow-up logic wrote into the job object and corrupted the snapshot used for the rollback.',
      ],
      result: [
        "Landr went from a list of applications to a tool that tells me who to follow up with. It's live at landr.land, and I use it for my own job search.",
        "I shared it with a few friends who were also job hunting, and they started using it too. They liked having one app just for their job search, and hearing that is what made me want to build software for a living.",
        "I learned to look at the big picture even when building a small feature: how each part connects, and whether it actually helps the user. I also learned that an empty log or an empty Network tab is evidence, not a dead end.",
      ],
    },
    next: [
      "AI job match: paste your resume and a job description, and get a fit score, whether it's worth applying, and the skills you're missing.",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Express",
      "PostgreSQL",
      "Node.js",
      "Neon",
      "Zod",
      "Vitest",
      "Tailwind CSS",
    ],
    image: null,
    images: [
      {
        src: "/img/portfolio/landr-dashboard.png",
        label: "Dashboard",
        alt: "Landr dashboard with six follow-ups due and a searchable application list",
      },
      {
        src: "/img/portfolio/landr-editor.png",
        label: "Application editor",
        alt: "Edit application panel showing hiring stages, salary and interview notes",
      },
    ],
    github: "https://github.com/ChanYeob1202/job-tracker",
    demo: "https://landr.land",
    note: "Hosted on a free tier — the first load may take ~30–60s while the server wakes from sleep.",
  },
  {
    title: "RNY Coffee Studio",
    description:
      "I put ordering one tap away on mobile. 54% of visitors clicked through to the ordering page.",
    caseStudy: {
      why: "I'm the general manager at RNY Coffee Studio. The café relied on Instagram and Google Maps, and online ordering lived on a separate Toast page that customers had to find on their own. The owner needed a website that turned visitors into orders.",
      problem:
        "Most visitors were on their phones and wanted three things fast: hours, location, and a way to order. The first version loaded slowly on mobile because of large, unoptimized images (one photo alone was 3 MB). And there was no way to tell whether the site was actually bringing in orders.",
      solution: [
        'Designed a mobile-first single page with an "Order Online" button in the hero that goes straight to Toast, plus location, hours, and a contact form.',
        "Ran Lighthouse audits and fixed what they flagged: compressed images (the About photo went from 3 MB to 34 KB), lazy-loaded images below the fold, and set long-term cache headers.",
        "Added accessible names to icon-only links so screen readers can announce them.",
        "Set up Google Analytics 4 with a custom order_online_click event, so the owner can see how many visitors go on to order.",
        'Used that data to add a sticky "Order Now" bar on mobile, with UTM-tagged links that show which orders came from the website.',
      ],
      result: [
        'Over 4,500 visitors and 2,400+ clicks on "Order Online" since launch. More than half of all visitors go on to the ordering page, and 1,400+ visitors found the site through organic search.',
        "Online ordering sales rose 14% year over year after launch, while the café's overall sales fell 23% (Toast POS reports).",
        "The owner now has real numbers showing what the website does for the business, instead of guessing.",
      ],
    },
    next: [
      "Our own online store, so the café can sell its own products directly on the website.",
    ],
    tech: ["React", "Tailwind CSS", "Google Analytics", "Vercel"],
    image: "/img/portfolio/rny.jpg",
    github: "https://github.com/ChanYeob1202/RNY-Studio-Coffee",
    demo: "https://rnycoffeestudio.com",
    metrics: [
      { value: "4.5K+", label: "Visitors" },
      { value: "2.4K+", label: "Clicked “Order Online”" },
      { value: "54%", label: "Visitor-to-order-click rate" },
    ],
    metricsSource: "Google Analytics 4 · Feb – Oct 2026",
  },
  {
    title: "Unroasted",
    description:
      "I turned the lessons I repeat with every new group of baristas into a coffee training site.",
    caseStudy: {
      why: "As general manager at RNY Coffee Studio, I trained a new group of 5–10 baristas every few months, and I was explaining the same coffee basics over and over.",
      problem:
        "Training was repetitive and only happened in person. Once it ended, new baristas had nowhere to review what they'd learned or ask follow-up questions, and they couldn't learn from each other.",
      solution: [
        "Used Strapi as a headless CMS so a manager can write a training article once and publish it from any device, without touching code.",
        "Built a community board on Firebase where signed-in users can post questions, reply, and like helpful answers.",
        "Added Firebase Authentication so every post is tied to a real account, which keeps discussions safe and accountable.",
        "Kept two backends on purpose: Strapi for content managers edit, Firebase for content users create, each fitting its job. Article text lives in Neon Postgres and images on Cloudinary.",
        "Ran a security cleanup in October 2026: rotated leaked secrets and removed them from Git history, stopped tracking the .env file and local database, and rewrote the Firestore rules so profiles are private, users can't change their own role, and only a post's author can edit or delete it.",
      ],
      result: [
        "Built a working platform: managers can publish training articles from any device, and trainees can ask questions on a real-time community board.",
        "It has two training articles so far, and the community board is waiting for its first real users. What I took from it was how to split content between a CMS and a real-time database based on who creates it, and that security work has to be checked, not assumed.",
      ],
    },
    next: [
      "Turn it into a trainee onboarding tool: a short training path of 5–8 articles with a quiz on each, trainee and manager roles, and a manager view of who finished what before their first shift.",
      "Put real RNY trainees through it and measure how much on-bar training time it saves.",
    ],
    tech: [
      "React",
      "Strapi",
      "Firebase",
      "Firestore",
      "Neon",
      "Cloudinary",
      "Render",
      "Tailwind CSS",
    ],
    image: "/img/portfolio/unRoasted.jpg",
    github: "https://github.com/ChanYeob1202/Unroasted",
    demo: "https://unroasted.vercel.app/",
  },
];
