export interface Experience {
  when: string;
  title: string;
  place: string;
  detail?: string;
  // id of the project that came out of it
  project?: { id: string; label: string };
}

// Newest first.
export const experience: Experience[] = [
  {
    when: "Dec 2026 to now",
    title: "Software Engineer Intern",
    place: "Alterra Bills",
  },
  {
    when: "2024 to 2028",
    title: "Computer Science, bachelor's degree",
    place: "Universitas Sultan Ageng Tirtayasa",
    detail: "Still studying, expected to graduate in 2028. I built the Stepback Store backend here with a team in my third semester.",
    project: { id: "02", label: "See Stepback Store" },
  },
];
