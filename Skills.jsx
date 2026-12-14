const skills = [
  { name: 'HTML', level: '75%' },
  { name: 'CSS', level: '75%' },
  { name: 'JavaScript', level: 'Basic' },
  { name: 'React', level: 'Learning' },
  { name: 'C Programming', level: 'Basic' },
  { name: 'SQL', level: 'Basic' },
  { name: 'MongoDB', level: 'Learning' }
];

function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="section-title">My Skills</h2>

      <div className="skills-container">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.name}>
            <h3>{skill.name}</h3>
            <p>{skill.level}</p>
          </div>
        ))}
      </div>
      <br /><br />
    </section>
  );
}

export default Skills;