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
    id: "portfolio-website",
    title: "Portfolio Website",
    category: "Web Engineering",
    description:
      "Personal developer portfolio built with Next.js, TypeScript, and Tailwind CSS, featuring interactive certification inspection, resume viewing, and responsive editorial design.",
    techStack: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
    liveUrl: "https://github.com/Jandev12/websiteportfolio",
    githubUrl: "https://github.com/Jandev12/websiteportfolio",
    image: "/images/projects/website.png",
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
