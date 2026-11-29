export interface Tech {
  name: string;
  logo: string;
  group: "Frontend" | "Backend" | "Tools";
}

export const techStack: Tech[] = [
  { name: "JavaScript", logo: "/tech/javascript-svgrepo-com.svg", group: "Frontend" },
  { name: "React", logo: "/tech/react.svg", group: "Frontend" },
  { name: "Next.js", logo: "/tech/nextjs.png", group: "Frontend" },
  { name: "Tailwind", logo: "/tech/tailwind.svg", group: "Frontend" },
  { name: "Express.js", logo: "/tech/expressjs.png", group: "Backend" },
  { name: "Python", logo: "/tech/python-svgrepo-com.svg", group: "Backend" },
  { name: "Django", logo: "/tech/django.png", group: "Backend" },
  { name: "Laravel", logo: "/tech/Laravel.png", group: "Backend" },
  { name: "MySQL", logo: "/tech/mysql.png", group: "Backend" },
  { name: "PostgreSQL", logo: "/tech/postgresql.png", group: "Backend" },
  { name: "Docker", logo: "/tech/docker.png", group: "Tools" },
  { name: "Linux", logo: "/tech/linux.png", group: "Tools" },
];

export const techGroups = (["Frontend", "Backend", "Tools"] as const).map(
  (label) => ({
    label,
    items: techStack.filter((tech) => tech.group === label),
  })
);
