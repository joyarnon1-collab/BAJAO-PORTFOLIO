function Contact() {
  return (
    <section className="page">
      <h1>Contact Me</h1>
      <p>I'd love to hear from you. Reach me through any of these:</p>
      <ul className="contact-list">
        <li>
          📧 Email:{" "}
          <a href="mailto:joyarnon@gmail.com">joyarnon@gmail.com</a>
        </li>
        <li>
          💻 GitHub:{" "}
          <a href="https://github.com/joyarnon1-collab" target="_blank" rel="noreferrer">
            github.com/joyarnon1-collab
          </a>
        </li>
        <li>📍 Location: Jubay, Liloan Cebu, Philippines</li>
      </ul>
    </section>
  );
}

export default Contact;