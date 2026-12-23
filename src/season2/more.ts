// What the lit windows and the weapons say. All of it comes from the season 1 site.
export const facts: { label: string; value: string; note: string; link?: [string, string] }[] = [
  { label: 'First language', value: 'Java', note: 'Still the one I’m strongest in. SQL, JavaScript, TypeScript and Python came after.' },
  { label: 'Fun fact', value: 'Ex tech boomer', note: 'Before college, tech and I were not friends. Now I build web apps from front to back.' },
  { label: 'On the side', value: 'Lore writer', note: 'I write lore and power systems for clients, and I have my own universe, the Otherverse.', link: ['See my Fiverr', 'https://www.fiverr.com/ryuniii'] },
  { label: 'Next', value: 'AI engineering', note: 'Just starting out and learning it properly. Two builds are out: Merlin and Ariadne.' },
  { label: 'Studying', value: '3rd-year IT', note: 'BS Information Technology at Saint Louis University.' },
  { label: 'In school', value: 'AWS Learning Club', note: 'Associate Operations Officer at the Saint Louis University club.' },
  { label: 'Local time', value: 'Baguio, Philippines', note: 'This clock shows the real time where I live.' },
];
/** One row on the wall. `items` shows under the weapon, `rows` opens when you press it. */
export const weapons: { id: string; img: string; name: string; items: string; title: string; mark?: string; rows: [string, string][] }[] = [
  { id: 'languages', img: 'w9_great', name: 'Languages', items: 'Java, SQL, Python, JavaScript, TypeScript, Rust, Elixir, Kotlin', title: 'Languages', mark: 'The biggest one. Everything else starts here.', rows: [['Going deeper on', 'Java, Python, Rust, TypeScript'], ['Have also used', 'C, C++, C#, Go, Ruby, Dart, PHP, Bash']] },
  { id: 'front', img: 'w9_zwei', name: 'Front end', items: 'Astro, React, Next.js, Tailwind, Vite, Tauri', title: 'Front end', mark: 'Long reach and a clean edge. The part people see.', rows: [['Also', 'HTML, CSS, Bootstrap'], ['Ariadne', 'React and Three.js'], ['ThriftBite', 'React'], ['Hapag', 'Astro'], ['Merlin', 'Tauri 2 and TypeScript']] },
  { id: 'back', img: 'w9_maul', name: 'Back end', items: 'Node.js, Express, Spring Boot, FastAPI, Phoenix', title: 'Back end', mark: 'One solid block. It does the heavy lifting.', rows: [['ThriftBite', 'Spring Boot and WebSockets'], ['Ariadne', 'FastAPI'], ['Hapag', 'FastAPI'], ['Ka-dugo', 'PHP']] },
  { id: 'data', img: 'w9_axe', name: 'Data', items: 'PostgreSQL, MySQL, Supabase, MongoDB, Firebase, Redis', title: 'Data', mark: 'The beard hooks what you need and pulls it in.', rows: [['ThriftBite', 'PostgreSQL'], ['Hapag', 'PostgreSQL and Redis'], ['Ariadne', 'PostgreSQL and pgvector'], ['Ka-dugo', 'MySQL']] },
  { id: 'tools', img: 'w9_guns', name: 'Tools', items: 'Git, Docker, GitHub Actions, Vercel, Render, Figma', title: 'Tools', mark: 'A matched pair. Forging it is half the job; this half gets it out the door.', rows: [['Editors', 'VS Code, IntelliJ IDEA, Zed, Sublime Text'], ['Build', 'Docker, npm, Maven, Gradle, Ant, Mix, GitHub Actions'], ['Hosting', 'Vercel, Render, GitHub'], ['Design and notes', 'Figma, Canva, Obsidian, Docs']] },
  { id: 'certs', img: 'w6_certs', name: 'Certificates', items: '2 Claude certifications, 5 courses', title: 'Certificates', rows: [] },
  { id: 'ai', img: '', name: 'AI, still on the anvil', items: 'RAG, Ollama, Claude API, pgvector', title: 'AI engineering', rows: [['Built', 'Merlin, an AI desktop companion. Ariadne, a RAG app that maps codebases.'], ['Studying', 'The core concepts, properly and in order'], ['Use daily', 'Claude Code, Ollama, ChatGPT, Gemini']] },
];
