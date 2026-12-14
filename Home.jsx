function Home() {
  return (
    <section id="home" className="home">
      <div className="home-content">
        <p>Hello, I'm</p>

        <h1>Mathiyarasi M</h1>

        <h2>Aspiring Web Developer</h2>

        <p>
          I am a Computer Science student interested in
          web development and emerging technologies.
          I enjoy learning new skills and building
          meaningful projects.
        </p>

        <div className="home-buttons">
          <a href="#projects" className="btn">View Projects</a>

          <a href="/resume.pdf" download className="btn secondary">
            Download Resume
          </a>
        </div>
      </div>
    
    </section>
  );
}

export default Home;