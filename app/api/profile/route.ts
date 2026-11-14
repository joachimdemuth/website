import { education, experience, highlights, skills } from "@/lib/profile";

export const dynamic = "force-static";

export function GET() {
  return Response.json({
    name: "Joachim Demuth",
    title: "Tech Lead",
    location: "Copenhagen, Denmark",
    url: "https://joachimdemuth.com",
    email: "hello@joachimdemuth.com",
    links: {
      github: "https://github.com/joachimdemuth",
      x: "https://x.com/joachimdemuth",
      linkedin: "https://linkedin.com/in/joachimdemuth",
    },
    highlights,
    experience,
    skills,
    education,
  });
}
