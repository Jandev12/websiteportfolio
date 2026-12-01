export type CertificationCategory = "ai" | "security";
export type CertificationFilter = "all" | CertificationCategory;

export interface CertificationFilterOption {
  readonly id: CertificationFilter;
  readonly label: string;
}

export interface CertificationItem {
  readonly id: string;
  readonly title: string;
  readonly issuer: string;
  readonly date: string;
  readonly credentialId: string;
  readonly category: CertificationCategory;
  readonly skills: readonly string[];
  readonly image?: string;
  readonly verifyUrl: string;
}

export const CERTIFICATION_CATEGORIES: readonly CertificationFilterOption[] = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI & Dev" },
  { id: "security", label: "Cybersecurity" },
] as const;

export const CERTIFICATIONS: readonly CertificationItem[] = [
  {
    id: "gdg-build-with-ai",
    title: "GDG Build with AI 2026",
    issuer: "Google Developer Groups Bacolod",
    date: "May 2, 2026",
    credentialId: "GDG-AI-2026-JC01",
    category: "ai",
    skills: ["Generative AI", "Prompt Design", "Python", "App Integration"],
    image: "/images/certificates/gdgai.png",
    verifyUrl: "https://gdg.community.dev/",
  },
  {
    id: "gdg-devfest-bacolod-2025",
    title: "Google DevFest Bacolod 2025",
    issuer: "Google Developer Groups Bacolod",
    date: "Nov 22, 2025",
    credentialId: "GDG-DF-2025-JC01",
    category: "ai",
    skills: ["Google Technologies", "AI & Cloud", "Web & Mobile", "Community"],
    image: "/images/certificates/gdg.png",
    verifyUrl: "https://gdg.community.dev/",
  },
  {
    id: "picspro-cybersecurity-training",
    title: "PICSPRO Active Member",
    issuer: "Philippine Institute of Cyber Security Professionals",
    date: "Mar 18, 2026",
    credentialId: "4348-2026",
    category: "security",
    skills: [
      "Network Security",
      "Vulnerability Assessment",
      "Threat Awareness",
      "Defensive Practices",
    ],
    image: "/images/certificates/picspro.png",
    verifyUrl: "https://github.com/Jandev12",
  },
  {
    id: "opswat-icip",
    title: "Introduction to Critical Infrastructure Protection (ICIP)",
    issuer: "OPSWAT Academy",
    date: "Sep 17, 2025",
    credentialId: "8M5Zw3GPEQ",
    category: "security",
    skills: [
      "Critical Infrastructure",
      "OT/ICS Security",
      "Network Defense",
      "Risk Management",
    ],
    image: "/images/certificates/icip.png",
    verifyUrl: "https://learn.opswatacademy.com/certificate/8M5Zw3GPEQ",
  },
] as const;
