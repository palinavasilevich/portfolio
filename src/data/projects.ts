interface Technology {
  icon: string;
  name: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: Technology[];
  githubLink: string;
  deployLink?: string;
  imageUrl: string;
}

export const projects: Project[] = [
  {
    id: "mighty-verbs",
    title: "Mighty Verbs",
    description:
      "Mighty Verbs is a full-stack application for learning German irregular verbs through interactive practice. Users can browse verbs, practice different forms, track their progress, and focus on the verbs they find difficult. The project uses a structured frontend architecture with server-side data fetching, client-side state management, form validation, and a typed API layer.",
    technologies: [
      { icon: "SiReact", name: "React" },
      { icon: "SiTypescript", name: "TypeScript" },
      { icon: "SiTailwindcss", name: "Tailwind CSS" },
      { icon: "SiShadcnui", name: "ShadCN UI" },
    ],
    githubLink:
      "https://github.com/palinavasilevich/german-irregular-verbs-app",
    deployLink: "https://german-irregular-verbs-app.onrender.com",
    imageUrl: "/images/projects/mighty-verbs.png",
  },

  {
    id: "the-light-of-memory",
    title: "The Light Of Memory",
    description:
      "The Light Of Memory is an interactive story game built with React and TypeScript. Players explore a sequence of story scenes, interact with characters, solve puzzles, and make decisions that influence the progression of the story. The project focuses on state-driven gameplay, reusable scene components, animations, audio, and interactive canvas-based puzzles.",
    technologies: [
      { icon: "SiReact", name: "React" },
      { icon: "SiTypescript", name: "TypeScript" },
      { icon: "SiTailwindcss", name: "Tailwind CSS" },
      { icon: "SiShadcnui", name: "ShadCN UI" },
    ],
    githubLink: "https://github.com/palinavasilevich/the-light-of-memory-game",
    deployLink: "https://the-light-of-memory-game.onrender.com/",
    imageUrl: "/images/projects/the-light-of-memory.png",
  },

  {
    id: "board-game-tracker",
    title: "Board Game Tracker",
    description:
      "Board Game Tracker is a full-stack application for managing a personal board game collection. Users can browse games from the BoardGameGeek API, add titles to their collection, track their games, and discover new ones. The project combines external API integration with authentication, database persistence, client-side caching, and responsive UI.",
    technologies: [
      { icon: "SiNextdotjs", name: "Next.js" },
      { icon: "SiTypescript", name: "TypeScript" },
      { icon: "SiPrisma", name: "Prisma" },
      { icon: "SiPostgresql", name: "PostgreSQL" },
      { icon: "SiReacthookform", name: "React Hook Form" },
      { icon: "SiZod", name: "Zod" },
      { icon: "SiDocker", name: "Docker" },
      { icon: "SiShadcnui", name: "ShadCN UI" },
      { icon: "SiTailwindcss", name: "Tailwind CSS" },
    ],
    githubLink: "https://github.com/palinavasilevich/board-game-tracker",
    deployLink: "https://board-game-tracker-xugx.onrender.com/",
    imageUrl: "/images/projects/board-game-tracker.png",
  },

  {
    id: "musubu",
    title: "MUSUBU",
    description:
      "MUSUBU is a full-stack crochet project management platform where users can create, organize, and share their crochet projects. Projects can include images, materials, step-by-step instructions, difficulty levels, and video tutorials. The app features authentication, draft and published project states, ownership-based access control, likes, and image uploads.",
    technologies: [
      { icon: "SiNextdotjs", name: "Next.js" },
      { icon: "SiTypescript", name: "TypeScript" },
      { icon: "SiPrisma", name: "Prisma" },
      { icon: "SiPostgresql", name: "PostgreSQL" },
      { icon: "SiZod", name: "Zod" },
      { icon: "SiDocker", name: "Docker" },
      { icon: "SiShadcnui", name: "ShadCN UI" },
      { icon: "SiTailwindcss", name: "Tailwind CSS" },
    ],
    githubLink: "https://github.com/palinavasilevich/musubu",
    deployLink: "https://musubu-pi.vercel.app/projects",
    imageUrl: "/images/projects/musubu.png",
  },

  {
    id: "events",
    title: "Event App",
    description:
      "Event App is a full-stack event management platform where users can create, discover, and join events. It supports authentication, event CRUD operations, participant management, event capacity limits, and dynamic event pages. The project focuses on form handling, validation, server-side data management, and building a responsive interface across desktop and mobile.",
    technologies: [
      { icon: "SiReact", name: "React" },
      { icon: "SiTypescript", name: "TypeScript" },
      { icon: "SiFastify", name: "Fastify" },
      { icon: "SiTypeorm", name: "Typeorm" },
      { icon: "SiPostgresql", name: "Postgresql" },
      { icon: "SiReacthookform", name: "React Hook Form" },
      { icon: "SiZod", name: "Zod" },
      { icon: "SiDocker", name: "Docker" },
      { icon: "SiShadcnui", name: "ShadCN UI" },
      { icon: "SiTailwindcss", name: "Tailwind CSS" },
    ],
    githubLink: "https://github.com/palinavasilevich/event-app",
    deployLink: "https://event-web-rgg7.onrender.com/login",
    imageUrl: "/images/projects/events.png",
  },

  {
    id: "youtube-clone",
    title: "YouTube Clone",
    description:
      "YouTube Clone is a responsive video streaming application built around a third-party video API. Users can browse videos, search for content, explore categories, and open individual video pages through dynamic routing. The project focuses on reusable components, API integration, asynchronous data handling, responsive layouts, and performance-conscious rendering.",
    technologies: [
      { icon: "SiNextdotjs", name: "Next.js" },
      { icon: "SiTypescript", name: "TypeScript" },
      { icon: "SiPrisma", name: "Prisma" },
      { icon: "SiReacthookform", name: "React Hook Form" },
      { icon: "SiZod", name: "Zod" },
    ],
    githubLink: "https://github.com/palinavasilevich/youtube-clone",
    deployLink: "https://youtube-clone-jet-zeta.vercel.app",
    imageUrl: "/images/projects/youtube-clone.png",
  },

  {
    id: "miro-clone",
    title: "Miro Clone",
    description:
      "Miro Clone is a collaborative whiteboard-inspired application for creating and managing interactive boards. It features reusable UI components, dynamic layouts, state-driven interactions, and a Feature-Sliced Design architecture. The project focuses on organizing a complex frontend codebase into scalable and maintainable feature modules.",
    technologies: [
      { icon: "SiReact", name: "React" },
      { icon: "SiTypescript", name: "TypeScript" },
      { icon: "SiReactquery", name: "TanStack Query" },
      { icon: "SiTailwindcss", name: "Tailwind CSS" },
      { icon: "SiShadcnui", name: "ShadCN UI" },
    ],
    githubLink: "https://github.com/palinavasilevich/react-miro-app",
    deployLink: "https://react-miro-app.onrender.com/login",
    imageUrl: "/images/projects/miro.png",
  },

  {
    id: "what-to-read",
    title: "What can I read today?",
    description: `"What can I read today?" is a web application that helps users discover their next favorite book through personalized recommendations. By exploring books based on language, genre, author, and more, readers can easily find titles that match their interests. The app provides a clean, intuitive interface and a seamless way to explore new reads, making book discovery simple and enjoyable.`,
    technologies: [
      { icon: "SiNextdotjs", name: "Next.js" },
      { icon: "SiTypescript", name: "TypeScript" },
      { icon: "SiReactquery", name: "TanStack Query" },
      { icon: "SiTailwindcss", name: "Tailwind CSS" },
      { icon: "SiShadcnui", name: "ShadCN UI" },
    ],
    githubLink: "https://github.com/palinavasilevich/book-app",
    deployLink: "https://book-app-mu-smoky.vercel.app",
    imageUrl: "/images/projects/what-to-read.png",
  },
];
