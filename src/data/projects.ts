export interface ProjectItem {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly description: string;
  readonly techStack: readonly string[];
  readonly liveUrl: string;
  readonly githubUrl: string;
  readonly image?: string;
}

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: "full-stack-web-app",
    title: "Full-Stack Web App",
    category: "Web Engineering",
    description:
      "Modular full-stack web platform built with Node.js and modern React architecture, featuring structured API routes, responsive editorial UI, and role-aware workflows.",
    techStack: ["Node.js", "TypeScript", "Next.js", "REST API"],
    liveUrl: "https://github.com/Jandev12",
    githubUrl: "https://github.com/Jandev12",
  },
  {
    id: "android-mobile-app",
    title: "Android Mobile App",
    category: "Mobile Development",
    description:
      "Native Android application developed in Android Studio using Java, designed for offline-friendly local persistence, clean navigation, and responsive mobile ergonomics.",
    techStack: ["Java", "Android Studio", "SQLite", "Material UI"],
    liveUrl: "https://github.com/Jandev12",
    githubUrl: "https://github.com/Jandev12",
  },
  {
    id: "python-security-tool",
    title: "Python / Security Tool",
    category: "Cybersecurity & Systems",
    description:
      "Automated security inspection and log analysis utility written in Python with C++ performance helpers to audit configurations and flag common vulnerabilities.",
    techStack: ["Python", "C++", "Cybersecurity", "CLI"],
    liveUrl: "https://github.com/Jandev12",
    githubUrl: "https://github.com/Jandev12",
  },
] as const;
