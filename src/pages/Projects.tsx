import ProjectCard from "../components/ProjectCard";

interface Project {
  title: string;
  description: string;
  tech: string[];
  link?: string;
}

const projects: Project[] = [
  {
    title: "My Portfolio Website",
    description:
      "A personal portfolio with Home, About, Projects and Contact pages, built with reusable components and React Router.",
    tech: ["React", "TypeScript", "React Router", "CSS"],
  },
  {
    title: "Student Information System",
    description:
      "A system for storing and managing student records, where users can add, view, update, and delete student information.",
    tech: ["HTML", "CSS", "JavaScript", "MySQL"],
  },
  {
    title: "To-Do List App",
    description:
      "A task manager where users can add, check off, and delete tasks to stay organized.",
    tech: ["React", "TypeScript"],
  },
];

function Projects() {
  return (
    <section className="page">
      <h1>My Projects</h1>
      <div className="project-grid">
        {projects.map((p) => (
          <ProjectCard
            key={p.title}
            title={p.title}
            description={p.description}
            tech={p.tech}
            link={p.link}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;