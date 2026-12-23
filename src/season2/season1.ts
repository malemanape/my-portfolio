// The longer content of the season 1 site, word for word where it could stay that way.
export const long: Record<string, { meta: string; summary: string; facts: [string, string][] }> = {
 "merlin": {
  "meta": "Personal project · Solo · Desktop app for Windows · 2026",
  "summary": "The skull of a long-dead archmage, haunting your desktop. Merlin floats on your screen, vibes to your music, falls asleep when you leave, rages when your CPU maxes out, and talks back.",
  "facts": [
   [
    "Who it’s for",
    "Developers who want company while they code: a companion with a personality that lives on the desktop, not another window to manage."
   ],
   [
    "What I built",
    "All of it, from the art to the release. His flame is generated in code and never stops moving, he has ten-plus moods, he senses music, idle time and CPU load through Windows, and his replies stream from a local Ollama model or the Claude API. Every sense can be switched off, and the API key lives in the Windows Credential Manager."
   ],
   [
    "Stack",
    "Rust · Tauri 2 · Windows Credential Manager · Ollama and the Claude API · TypeScript · Vite · SVG and CSS animation · Web Audio · GitHub Actions (releases)"
   ]
  ]
 },
 "thriftbite": {
  "meta": "IT222 Integrative Technologies · Team 7, rebuilt solo · Web app · 2026",
  "summary": "Tonight’s surplus, saved before closing. End-of-day food from Baguio bakeries and carinderias at a portion of the usual price: reserve it now, pick it up tonight.",
  "facts": [
   [
    "Who it’s for",
    "People after a cheap dinner, and the bakeries and carinderias that would rather sell their leftovers than throw them out."
   ],
   [
    "What I built",
    "The whole backend, twice. The first version was Team 7’s Java socket project for our prelim-to-midterm requirement. I then rebuilt it on my own into a real web app with live stock: when someone reserves, every open page updates."
   ],
   [
    "Stack",
    "Java 21 · Spring Boot (REST and WebSockets) · Spring Security (JWT) · PostgreSQL (Neon) · Flyway · React · TypeScript · Vite · Vercel and Render"
   ]
  ]
 },
 "kadugo": {
  "meta": "IT312 Web Technologies · Team Douyin-it Right · Installable web app · 2026",
  "summary": "A blood donation web app that installs like a phone app. Donors book a drive and carry a QR donor card; blood banks scan it and log the donation, even with no signal.",
  "facts": [
   [
    "Who it’s for",
    "Donors booking a drive, the organizers running it, and the blood banks logging every donation: one app, a dashboard for each."
   ],
   [
    "What I built",
    "Most of the backend. I wrote the PHP API behind all three dashboards and its login and session security, got the offline donation queue syncing once the connection comes back, and made the QR scan log a donor in one go."
   ],
   [
    "Stack",
    "PHP (REST API) · PHP sessions · MySQL · Service worker (offline sync) · JavaScript · HTML · CSS"
   ]
  ]
 },
 "hapag": {
  "meta": "IT313 Software Engineering · Team PurplePowers · Web app · 2026",
  "summary": "A place at the table for everyone. Baguio shops sell their surplus cheaply, and what still doesn’t sell before it expires moves on its own to partners like LGUs and community kitchens, as a deeper discount or a donation.",
  "facts": [
   [
    "Who it’s for",
    "Buyers after affordable food, shops that would rather not throw it out, and the partners who get it to the people they serve. Every order a partner marks distributed counts toward the food rescued in Baguio."
   ],
   [
    "What I built",
    "Team lead and head of the backend. I owned the architecture, API contract, database schema and migrations, sign-in and sessions for all four roles (buyer, seller, partner, admin), rate limiting, partner registration, the admin endpoints and audit log, notifications, the analytics and impact reports, and the scheduled job that moves near-expiry food to the partners’ Surplus Board."
   ],
   [
    "Stack",
    "Python · FastAPI (REST and WebSockets) · Supabase Auth (JWT) · PostgreSQL (Supabase) · SQLAlchemy and Alembic · Celery and Redis · Resend · Astro · TypeScript · Vercel and Render"
   ]
  ]
 },
 "ariadne": {
  "meta": "Personal project · Solo · Web app · 2026",
  "summary": "Follow the thread through any codebase. Paste a GitHub repo and Ariadne maps it, as a graph or a pixel-art city. Ask how something works and the answer lights up the thread: a numbered path through the files and functions involved.",
  "facts": [
   [
    "Who it’s for",
    "Developers dropped into code they didn’t write, like a new team’s repo, an open-source project or a handed-down capstone, who need to see how it fits together before they change it."
   ],
   [
    "What I built",
    "All of it, as my first RAG app. The map comes from parsing, never from the AI: tree-sitter reads every file, so every link on it is real. Questions run through embeddings in pgvector, retrieval that also follows the code’s own links, and an answer that can only cite code it was given, streamed as it’s written. Around that: a blast radius for what a change may break, a guided tour, git hotspots and the 3D city in Three.js."
   ],
   [
    "Stack",
    "Python · FastAPI (REST and SSE) · tree-sitter · PostgreSQL and pgvector (Supabase) · Gemini, Groq or Ollama · React · TypeScript · Vite · Tailwind · React Flow · Three.js · Vercel and Render"
   ]
  ]
 }
};
export const terms: { label: string; status: string; quests: { name: string; learned?: string; tag?: string }[] }[] = [
 {
  "label": "1st year, 1st sem",
  "status": "cleared",
  "quests": [
   {
    "name": "Introduction to Computing",
    "learned": "Where it started: computer basics, how to research properly, and my first HTML and CSS."
   },
   {
    "name": "Computer Programming 1",
    "learned": "My first real language, Java. Variables, loops, methods, and learning to think in code."
   },
   {
    "name": "Discrete Mathematics",
    "learned": "The math under computing: logic, sets, relations, counting and graphs."
   }
  ]
 },
 {
  "label": "1st year, 2nd sem",
  "status": "cleared",
  "quests": [
   {
    "name": "Information System Fundamentals",
    "learned": "How information systems work: the different kinds, the core concepts, and how they run an organization."
   },
   {
    "name": "Computer Programming 2",
    "learned": "Java, levelled up. This is where I started building real Java apps with a GUI."
   },
   {
    "name": "Platform Technologies",
    "learned": "Bash scripting and Linux, set up and run inside virtual machines."
   }
  ]
 },
 {
  "label": "1st year, Short term",
  "status": "cleared",
  "quests": [
   {
    "name": "Computer Architecture",
    "learned": "How a computer is built on the inside, plus hands-on Arduino builds through Cisco NetAcad."
   }
  ]
 },
 {
  "label": "2nd year, 1st sem",
  "status": "cleared",
  "quests": [
   {
    "name": "Requirements Analysis and Modeling",
    "learned": "How software gets planned: the SDLC, development models, and modeling requirements before writing code."
   },
   {
    "name": "Data Structures",
    "learned": "Data structures and the algorithms that run on them: lists, stacks, queues, trees, sorting and searching."
   },
   {
    "name": "Network Fundamentals",
    "learned": "Networking from the ground up. I liked setting up servers, and learned to read live traffic with Wireshark."
   }
  ]
 },
 {
  "label": "2nd year, 2nd sem",
  "status": "cleared",
  "quests": [
   {
    "name": "Information Management",
    "learned": "Where I really learned to structure a project: database design, naming conventions, and the diagrams that hold it all together."
   },
   {
    "name": "Integrative Technologies",
    "tag": "Boss fight",
    "learned": "Still the hardest course I’ve taken. Java across machines: socket programming, RMI, gRPC and more."
   },
   {
    "name": "Human Computer Interaction",
    "learned": "Designing for people: usability heuristics, and how to spot and avoid dark patterns."
   }
  ]
 },
 {
  "label": "2nd year, Short term",
  "status": "cleared",
  "quests": [
   {
    "name": "Social and Personal Development in the ICT Workplace",
    "learned": "How a real tech workplace runs, from job interviews to working professionally on a team."
   },
   {
    "name": "Technology-Assisted Presentation and Communication",
    "learned": "How to deliver a presentation properly, with tech that helps the message instead of distracting from it."
   }
  ]
 },
 {
  "label": "3rd year, 1st sem",
  "status": "active",
  "quests": [
   {
    "name": "Applications Development"
   },
   {
    "name": "Web Technologies"
   },
   {
    "name": "Software Engineering"
   },
   {
    "name": "Social and Professional Issues in IT"
   },
   {
    "name": "Technopreneurship"
   },
   {
    "name": "IT Security Management"
   }
  ]
 },
 {
  "label": "3rd year, 2nd sem",
  "status": "locked",
  "quests": []
 }
];
export const events: { kind: string; title: string; role: string; when: string; note: string }[] = [
 {
  "kind": "Club",
  "title": "AWS Learning Club SLU",
  "role": "Associate Operations Officer",
  "when": "Now",
  "note": "I help our operations head with the work behind our events: program flows, event letters, processing documents, and errands."
 },
 {
  "kind": "Hackathon",
  "title": "PinaSIKlab",
  "role": "Team parZval",
  "when": "Oct 2026",
  "note": "We carried KitaKlaro forward and built a working PWA prototype. No win this time, but it went from a pitch to a product."
 },
 {
  "kind": "Competition",
  "title": "Philippine Startup Challenge XI",
  "role": "Team TindaTech, CAR regional",
  "when": "Oct 2026",
  "note": "We pitched KitaKlaro, a solution built for MSMEs, with our concept note. We didn’t place, but the idea kept going."
 }
];
export const self: { title: string; note: string }[] = [
 {
  "title": "AI engineering",
  "note": "Studying the core concepts first. Merlin came first, then Ariadne, my first RAG app."
 },
 {
  "title": "DevOps and cloud",
  "note": "Containers, deploys and the cloud, with Docker and AWS, alongside the AWS Learning Club."
 },
 {
  "title": "Hobbies into apps",
  "note": "I take the things I love doing and build apps around them that solve real-life problems."
 }
];
export const lore: { name: string; epithet?: string; year?: string; hook: string; quote?: string; specs: { label: string; value: string }[] }[] = [
 {
  "name": "The Otherverse",
  "epithet": "My original universe",
  "year": "Since 2021",
  "hook": "A cosmos ruled by Aether that flows, Aura that burns and Divine Authority that speaks, and by the rare souls whose Fables refuse all three.",
  "specs": [
   {
    "label": "Powers",
    "value": "Aether, Aura, Divine Authority, Fables"
   },
   {
    "label": "Threat",
    "value": "The Outers, beyond the Otherversal Barrier"
   },
   {
    "label": "Order",
    "value": "The Council of Transcendents"
   }
  ]
 },
 {
  "name": "Fables",
  "epithet": "The Soul Chronicle",
  "year": "2023",
  "hook": "A power shaped by a single soul, written by no god and no law. At its peak, it lets a mortal stand before a deity and simply say no.",
  "specs": [
   {
    "label": "Born from",
    "value": "The bearer’s own identity"
   },
   {
    "label": "Grows",
    "value": "Common at first, unique as the soul evolves"
   },
   {
    "label": "Rule",
    "value": "Can’t be taught, granted or stolen"
   }
  ]
 },
 {
  "name": "Ryuoden",
  "epithet": "The Forging Legend",
  "year": "2023",
  "hook": "Mocked as his house’s failure, he forged himself into the strongest being in the Otherverse.",
  "quote": "It remains outside because it knows I am waiting.",
  "specs": [
   {
    "label": "From",
    "value": "Mythoria, the Otherverse"
   },
   {
    "label": "Power",
    "value": "Caelumbra’s Echo, a void-bending bloodline gift"
   },
   {
    "label": "Flaw",
    "value": "Believes he is never enough"
   }
  ]
 }
];
export const notes: Record<string, string> = {
 "Java": "First language I learned, still my strongest",
 "SQL": "Schemas, joins and queries that stay fast",
 "Python": "APIs and AI work: Ariadne runs on it",
 "JavaScript": "The web’s first language, front to back",
 "TypeScript": "JavaScript with types, on every web project",
 "Elixir": "Functional, with Phoenix on the web",
 "Rust": "Merlin runs on it, through Tauri",
 "Kotlin": "Java’s cleaner sibling",
 "Git": "Solo and in teams"
};
