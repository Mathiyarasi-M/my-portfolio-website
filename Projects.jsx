const projects = [
  {
    title: 'Department Website',
    description: 'A website developed for the Computer Science department.',
    technologies: 'HTML, CSS, JavaScript'
  },
  {
    title: 'Contact Management System',
    description: 'A system designed to manage contact information.',
    technologies: 'React, MongoDB'
  },
  {
    title: 'Personal Portfolio',
    description: 'A personal website to showcase my skills and projects.',
    technologies: 'React, CSS, JavaScript'
  }
];

function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="section-title">My Projects</h2>

      <div className="projects-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <span>{project.technologies}</span>
          </div>
        ))}
      </div>
      <br /><br /><br /><br /><br />
    </section>
  );
}

export default Projects;