export type Experience = {
  role: string;
  company: string;
  href: string | null;
  period: string;
};

export const experience: Experience[] = [
  { role: "Tech Lead", company: "P-Secure", href: "https://p-secure.com", period: "2025 --" },
  { role: "Design Engineer", company: "P-Secure", href: "https://p-secure.com", period: "2024 -- 2025" },
  { role: "Product Designer", company: "Maybe Tomorrow", href: null, period: "2023 -- 2024" },
  { role: "Digital Designer", company: "VENZO", href: "https://venzo.com", period: "2022 -- 2023" },
  { role: "Digital Designer", company: "Telenor", href: "https://telenor.dk", period: "2021 -- 2022" },
  { role: "UX Design Student", company: "Telenor", href: "https://telenor.dk", period: "2020 -- 2021" },
];

export const highlights = [
  "Built and lead a team of 10 developers at P-Secure.",
  "Redesigned and migrated P-Secure's platform from .NET Razor to a modern React/Next.js frontend, now the startup's main product.",
  "P-Secure has raised two funding rounds since the migration.",
];

export const skills = {
  design: ["UX design", "Product design", "Interaction design", "Figma"],
  engineering: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Node.js", "AI/agentic workflows"],
  leadership: ["Product direction", "Engineering team management", "Technical decision-making"],
};

export const education = [
  "MSc in Digital Design & Interactive Technologies, IT University of Copenhagen",
  "BSc in Digital Design & Interactive Technologies, Aarhus University",
];
