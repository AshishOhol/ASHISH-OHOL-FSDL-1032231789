function Skills() {
  const skills = [
    { label: "Programming Languages", value: "Python, C++, C, HTML" },
    { label: "Frameworks & Libraries", value: "Pandas, Numpy, Seaborn, Matplotlib" },
    { label: "Tools & Platforms", value: "MySQL, Excel, AWS, Docker, Kubernetes, Jenkins, Power BI, GitHub" },
    { label: "Databases", value: "MySQL" },
    { label: "Soft Skills", value: "Teamwork, Adaptability, Creativity, Time Management, Communication" },
    { label: "Languages", value: "Hindi, English" },
  ];

  return (
    <section className="section">
      <div className="section-title">Skills</div>
      <div className="skills-grid">
        {skills.map((s, i) => (
          <div className="skill-row" key={i}>
            <span className="skill-label">{s.label}</span>
            <span className="skill-value">{s.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
