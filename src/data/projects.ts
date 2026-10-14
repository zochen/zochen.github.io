import { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    id: "capyconnect",
    title: "CapyConnect",
    description:
      "A web extension that gives candidates and interviewers the tools they need to reduce bias and make interviews a more inclusive opportunity for everyone.",
    thumbnail: "/images/projects/capyconnect.png",
    tags: ["React", "Node.js", "MongoDB"],
    category: "web",
    link: "https://devpost.com/software/capyconnect-jt7wue",
  },
  {
    id: "kotoba",
    title: "Kotoba",
    description:
      "A Japanese-learning web app styled as a skeuomorphic desk scene, where you learn vocabulary through song lyrics — looking up words in a dictionary, taking quizzes, and earning points. Built with a static-HTML-first architecture bridged to a React shell.",
    thumbnail: "/images/projects/kotoba.png",
    tags: ["React", "TypeScript", "Vite", "IndexedDB"],
    category: "web",
    detail: {
      wip: true,
      longDescription: [
        "Kotoba is a Japanese-learning web app built around a playful, skeuomorphic desk scene. Instead of a conventional dashboard, you interact with physical objects on a desk — a laptop, CDs, photocards, and a dictionary book — to move between learning tools.",
        "The core loop is learning vocabulary through song lyrics: pick a track, read along with its Japanese lyrics, tap unfamiliar words to look them up in the built-in dictionary, then reinforce what you've learned through quizzes that earn you points.",
        "Under the hood, Kotoba takes an unusual architectural stance. Rather than a component-driven React app, the UI is a set of hand-designed static HTML pages, each with inline CSS and JavaScript. React exists only as a thin shell that hosts the current page in an iframe and bridges its DOM events to the real backend services — a deliberate trade that keeps each page's visual design fully hand-authored while still wiring into typed domain logic.",
      ],
      highlights: [
        "Skeuomorphic desk-metaphor UI — drag-and-drop CDs, a laptop popup, photocards, and a dictionary book",
        "Learn vocabulary in context by tapping words directly in song lyrics",
        "Built-in Japanese dictionary with instant word lookup",
        "Quizzes and a points/rewards system to reinforce learning",
        "Local-first data persistence with Dexie over IndexedDB — no backend server required",
        "Unusual 'static-HTML-first with a thin React bridge' architecture",
      ],
      screenshots: [
        { src: "/images/projects/kotoba/home.png", caption: "The desk scene — the app's home and main navigation." },
        { src: "/images/projects/kotoba/lyric.png", caption: "Reading along with song lyrics; tap a word to look it up." },
        { src: "/images/projects/kotoba/dictionary.png", caption: "The built-in dictionary book." },
        { src: "/images/projects/kotoba/quiz.png", caption: "Quizzes reinforce vocabulary and earn points." },
      ],
      repo: "https://github.com/tior-msaki/Kotoba",
      demoNote: "Runs locally with Vite — no live deploy yet.",
    },
  },
  {
    id: "myos",
    title: "Myos",
    description:
      "An app for dementia patient caregivers task, medical, and overall caretaking information and organization.",
    thumbnail: "/images/projects/myos.jpg",
    tags: [],
    category: "web",
    detail: {
      longDescription: [
        "An app for dementia patient caregivers task, medical, and overall caretaking information and organization.",
      ],
      screenshots: [
        { src: "/images/projects/myos/slides/slide-01.jpg", caption: "Slide 1" },
        { src: "/images/projects/myos/slides/slide-02.jpg", caption: "Slide 2" },
        { src: "/images/projects/myos/slides/slide-03.jpg", caption: "Slide 3" },
        { src: "/images/projects/myos/slides/slide-04.jpg", caption: "Slide 4" },
        { src: "/images/projects/myos/slides/slide-05.jpg", caption: "Slide 5" },
        { src: "/images/projects/myos/slides/slide-06.jpg", caption: "Slide 6" },
        { src: "/images/projects/myos/slides/slide-07.jpg", caption: "Slide 7" },
        { src: "/images/projects/myos/slides/slide-08.jpg", caption: "Slide 8" },
        { src: "/images/projects/myos/slides/slide-09.jpg", caption: "Slide 9" },
        { src: "/images/projects/myos/slides/slide-10.jpg", caption: "Slide 10" },
        { src: "/images/projects/myos/slides/slide-11.jpg", caption: "Slide 11" },
        { src: "/images/projects/myos/slides/slide-12.jpg", caption: "Slide 12" },
        { src: "/images/projects/myos/slides/slide-13.jpg", caption: "Slide 13" },
        { src: "/images/projects/myos/slides/slide-14.jpg", caption: "Slide 14" },
        { src: "/images/projects/myos/slides/slide-15.jpg", caption: "Slide 15" },
        { src: "/images/projects/myos/slides/slide-16.jpg", caption: "Slide 16" },
        { src: "/images/projects/myos/slides/slide-17.jpg", caption: "Slide 17" },
        { src: "/images/projects/myos/slides/slide-18.jpg", caption: "Slide 18" },
        { src: "/images/projects/myos/slides/slide-19.jpg", caption: "Slide 19" },
        { src: "/images/projects/myos/slides/slide-20.jpg", caption: "Slide 20" },
        { src: "/images/projects/myos/slides/slide-21.jpg", caption: "Slide 21" },
        { src: "/images/projects/myos/slides/slide-22.jpg", caption: "Slide 22" },
      ],
      demo: "https://www.figma.com/design/fVImMbVrlgXY8aU5e11Ery/Myos-Wireframes?node-id=1421-2813&t=BEdAP9NcRBXUP0yX-1",
      demoLabel: "View the Figma file",
    },
  },
  {
    id: "gilgamesh",
    title: "Gilgamesh Destroys The World",
    description:
      "You can't destroy the world on an empty stomach... A puzzle game made at UCI, winter quarter 2026.",
    thumbnail: "/images/projects/gilgamesh.png",
    tags: ["Unity", "C#", "Project Teams", "VGDC"],
    category: "games",
    link: "https://itscalamari.itch.io/gilgamesh",
  },
  {
    id: "rose-tinted-vision",
    title: "Rose-Tinted Vision",
    description:
      "Woo your crush, but don't get noticed! A simulation game made collaboratively for winter game jam 2026.",
    thumbnail: "/images/projects/rose-tinted-vision.png",
    tags: ["Unity", "C#", "ZotJam", "VGDC"],
    category: "games",
    link: "https://cherriesandroses.itch.io/rose-tinted-vision",
  },
  {
    id: "ant-eater",
    title: "Ant Eater",
    description:
      "Shrink inside an anthill and fight ants now on equal footing. A 2D metroidvania platformer made at UCI, Fall quarter 2025.",
    thumbnail: "/images/projects/ant-eater.png",
    tags: ["Unity", "C#", "Project Teams", "VGDC"],
    category: "games",
    link: "https://fire-fusion101.itch.io/anteater",
  },
  {
    id: "unforgettable-spirit",
    title: "Unforgettable Spirit",
    description:
      "discover the mystery of your lost memories. A visual novel puzzle game made at UCI, Fall Zotjam 2025.",
    thumbnail: "/images/projects/unforgettable-spirit.png",
    tags: ["Unity", "C#", "ZotJam", "VGDC"],
    category: "games",
    link: "https://p1cotee.itch.io/unforgettable-spirit2",
  },
  {
    id: "formilife",
    title: "Formilife",
    description:
      "A top-down 2.5D ant farm simulator where you grow your colony and complete quests for your queen to keep it alive. Made at UCI, winter quarter 2026.",
    thumbnail: "/images/projects/formilife.png",
    tags: ["Unity", "C#"],
    category: "games",
    link: "https://kirill-volynsky.itch.io/formilife",
  },
  {
    id: "portfolio",
    title: "Portfolio Website",
    description:
      "A responsive personal portfolio built with Next.js, TypeScript, Tailwind CSS, and Framer Motion. Features static site generation, dark mode support, and animated UI components. You are looking at it right now!",
    thumbnail: "/images/projects/portfolio.png",
    tags: ["Next.js", "Tailwind CSS", "TypeScript"],
    category: "web",
    link: "https://zochen.github.io/",
  },
  {
    id: "weather-forecast",
    title: "Weather Forecast",
    description:
      "A weather forecast app that displays current conditions and upcoming forecasts for any location. Built using the National Weather Service API and OpenStreetMap/Nominatim for geocoding.",
    thumbnail: "/images/projects/weatherthumb.png",
    tags: ["HTML", "JavaScript", "CSS"],
    category: "web",
    link: "https://zochen.github.io/weather-forecast/",
  },
  {
    id: "petrdex",
    title: "Petrdex",
    description:
      "A Pokedex-style catalog of UCI Petr stickers. Discover rare stickers, track collections, and learn about the artists behind the designs.",
    thumbnail: "/images/projects/petrdex.png",
    tags: ["HTML", "JavaScript", "CSS"],
    category: "web",
    link: "https://jasminelilou.github.io/Petrdex/",
  },
];
