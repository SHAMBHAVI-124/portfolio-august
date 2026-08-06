import "../styles/Skills.css";

function Skills() {

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Java",
    "Python",
    "Git",
    "GitHub"
  ];

  return (
    <section className="skills" id="skills">

      <h2>My Skills</h2>

      <div className="skills-container">

        {skills.map((skill) => (
  <div key={skill} className="skill-card">
    {skill}
  </div>
))}

      </div>

    </section>
  );
}

export default Skills;