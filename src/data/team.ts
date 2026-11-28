export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: "Leadership" | "Engineering" | "Design" | "Marketing" | "Sales";
  bio: string;
  image: string;
  email: string;
}

export const team: TeamMember[] = [
  {
    id: "aman-kapoor",
    name: "Aman Kapoor",
    role: "Founder & Business Development",
    department: "Leadership",
    bio: "Leading strategic partnership development, enterprise client relationships, and business growth directions at CodeKap.",
    image: "/images/team/aman.png",
    email: "aman@codekap.in"
  },
  {
    id: "manya-singh",
    name: "Manya Singh",
    role: "Brand & Communications Lead",
    department: "Marketing",
    bio: "Managing public relations, B2B campaigns, copywriting direction, and social outreach.",
    image: "/images/team/manya.png",
    email: "manya@codekap.in"
  },
  {
    id: "ankit-kumar",
    name: "Ankit Kumar",
    role: "Head of Engineering & Product Development",
    department: "Engineering",
    bio: "Architecting secure database schemas, scaling cloud server systems, and leading the core engineering squad.",
    image: "/images/team/ankit.png",
    email: "ankit@codekap.in"
  },
  {
    id: "yuvraj-singh",
    name: "Yuvraj Singh",
    role: "Head of Business Operations & Growth",
    department: "Leadership",
    bio: "Directing daily client delivery workflows, operational timelines, scaling pipelines, and business expansions.",
    image: "/images/team/Yuvraj.png",
    email: "yuvraj@codekap.in"
  },
  {
    id: "akash-design",
    name: "Akash",
    role: "Head of Designing",
    department: "Design",
    bio: "Spearheading user journey mappings, dynamic UI layout mockups, interactive prototypes, and typography styling.",
    image: "/images/team/akash.png",
    email: "akash@codekap.in"
  },
  {
    id: "bhumika-arora",
    name: "Bhumika Arora",
    role: "Sales, Operations & Client Acquisition",
    department: "Sales",
    bio: "Facilitating corporate client onboarding, sales operation pipelines, and client project synchronization.",
    image: "/images/team/bhumica.png",
    email: "bhumika@codekap.in"
  }
];
