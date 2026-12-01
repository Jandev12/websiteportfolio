export interface NavLink {
  readonly id: string;
  readonly label: string;
  readonly href: string;
}

export interface SocialLinks {
  readonly githubHandle: string;
  readonly githubUsername: string;
  readonly githubUrl: string;
  readonly facebookName: string;
  readonly facebookUrl: string;
}

export interface LocationInfo {
  readonly shortLabel: string;
  readonly fullAddress: string;
  readonly timezone: string;
  readonly timezoneLabel: string;
  readonly availability: string;
  readonly coordinatesLabel: string;
}

export interface HighlightItem {
  readonly title: string;
  readonly subtitle: string;
  readonly description: string;
}

export interface ProfileData {
  readonly fullName: string;
  readonly shortName: string;
  readonly monogram: string;
  readonly profileImage?: string;
  readonly role: string;
  readonly headline: string;
  readonly intro: string;
  readonly bioParagraphs: readonly string[];
  readonly techStack: readonly string[];
  readonly highlights: readonly HighlightItem[];
  readonly resumeUrl: string;
  readonly resumeFileName: string;
  readonly email: string;
  readonly phone: string;
  readonly location: LocationInfo;
  readonly socials: SocialLinks;
}

export const NAV_LINKS: readonly NavLink[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "certification", label: "Certification", href: "#certification" },
  { id: "location", label: "Location", href: "#location" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export const PROFILE: ProfileData = {
  fullName: "Johnly Avelino Casuyon",
  shortName: "Johnly Casuyon",
  monogram: "JC",
  profileImage: "/images/profile/profile.png",
  role: "4th Year BS in Information Technology Student",
  headline: "Building purposeful software across web, mobile, and security.",
  intro:
    "I am a 4th Year BS in Information Technology student at Binalbagan Catholic College crafting full-stack web applications, Android experiences, and security-minded tools.",
  bioParagraphs: [
    "Currently completing my 4th Year in Bachelor of Science in Information Technology at Binalbagan Catholic College, I focus on Full-Stack Web Development and dependable software architecture.",
    "I've study some fundamentals like Java, C++, Python, Node.js, Android Studio and my core toolkit spans is Web development and Vibe Coding, allowing me to move comfortably between backend services, interactive web interfaces, and native mobile applications.",
    "Beyond coursework, I actively deepen my practice in Cybersecurity and applied AI through community workshops such as GDG Build with AI and Picspro cybersecurity training.",
  ],
  techStack: [
    "Java",
    "C++",
    "Python",
    "Node.js",
    "Android Studio",
    "TypeScript",
    "React & Next.js",
    "Full-Stack Web Development",
    "Cybersecurity",
    "Vibe Coding",
  ],
  highlights: [
    {
      title: "Binalbagan Catholic College",
      subtitle: "4th Year BS in Information Technology",
      description:
        "Focused on software engineering, full-stack web development, systems programming, and secure application design.",
    },
    {
      title: "GDG & Picspro",
      subtitle: "Community Workshops & Training",
      description:
        "Completed GDG Build with AI sessions and Picspro cybersecurity training to sharpen practical AI integration and security skills.",
    },
  ],
  resumeUrl: "/resume/JohnlyResume.pdf",
  resumeFileName: "JohnlyResume.pdf",
  email: "johnlycasuyon12@gmail.com",
  phone: "09937370056",
  location: {
    shortLabel: "Binalbagan, Negros Occidental",
    fullAddress:
      "Magallanes Street, Barangay San Pedro, Binalbagan, Negros Occidental, Philippines",
    timezone: "Asia/Manila",
    timezoneLabel: "GMT+8",
    availability: "Internship & Entry-Level",
    coordinatesLabel: "10.1939° N, 122.8594° E",
  },
  socials: {
    githubHandle: "@Jandev12",
    githubUsername: "Jandev12",
    githubUrl: "https://github.com/Jandev12",
    facebookName: "Johnly Casuyon",
    facebookUrl: "https://www.facebook.com/",
  },
} as const;
