import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="hero">
      <p className="eyebrow">Hello, I'm</p>
      <h1>Ma. Dazzyl Joy A. Bajao</h1>
      <h2>Bachelor of Science in Information Technology · Cebu Technological University</h2>
      <p className="lead">
        I'm an aspiring developer who loves building clean, useful web apps.
        Take a look at what I've made and feel free to get in touch.
      </p>
      <div className="hero-buttons">
        <Link to="/projects" className="btn btn-primary">View My Projects</Link>
        <Link to="/contact" className="btn btn-outline">Contact Me</Link>
      </div>
    </section>
  );
}

export default Home;
