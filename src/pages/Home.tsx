import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="hero">
      <p className="eyebrow">Hello, I'm</p>
      <h1>Ma. Dazzyl Joy A. Bajao</h1>
      <h2>BSIT Student | Turning ideas into clean and useful web apps</h2>
      <p className="lead">
      Explore my projects, learn more about my background, and leave a message in the guestbook. I'd love to hear from you.
      </p>
      <div className="hero-buttons">
        <Link to="/projects" className="btn btn-primary">View My Projects</Link>
        <Link to="/contact" className="btn btn-outline">Contact Me</Link>
      </div>
    </section>
  );
}

export default Home;
