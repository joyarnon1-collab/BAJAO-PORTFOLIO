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
     "A personal portfolio website with Home, About, Projects, Contact, and Guestbook pages, built with reusable components and React Router. This project focuses on showcasing my skills and work in a clean, responsive layout.",
    tech: ["React", "TypeScript", "React Router", "CSS"],
  },
  {
    title: "Student Information System",
    description:
    "A record management system for storing and managing student information, where users can add, view, update, and delete records. This project focuses on organized data management and easy record handling.",
    tech: ["HTML", "CSS", "JavaScript", "MySQL"],
  },
  
   {
  title: "BiyaheGo",
    description: 
"An online bus booking system where passengers can reserve their trips without going to the actual bus station. This project focuses on convenient, hassle-free travel booking from anywhere.",
  tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
   }
  ,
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