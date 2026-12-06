const skills: string[] = ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Git"];

function About() {
  return (
    <section className="page">
      <h1>About Me</h1>
      <p>
        Hi! I'm <strong>Ma. Dazzyl Joy A. Bajao</strong>, a student taking <strong>Bachelor of Science in Information Technology</strong> at
        Cebu Technological University. I enjoy learning how websites and apps are built, and I'm working on becoming a web developer. I like turning ideas into clean and useful projects.
      </p>

      <h2>Skills</h2>
      <ul className="skills">
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </section>
  );
}

export default About;
