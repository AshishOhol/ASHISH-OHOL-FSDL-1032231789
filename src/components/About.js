const education = [
  {
    school: "New Horizon Public School, Bengaluru",
    degree: "Secondary School (10th Science)",
    date: "Jun 2020 - May 2021",
    grade: "PERCENTAGE : 96.8%",
  },
  {
    school: "Miranda PU Composite College, Bengaluru",
    degree: "Higher Secondary School (12th Science)",
    date: "Jun 2022 - Jun 2023",
    grade: "PERCENTAGE : 94.5%",
  },
  {
    school: "Maharashtra Institute of Technology - World Peace University (MIT - WPU)",
    degree: "Bachelor of Technology (BTech) in Computer Science",
    date: "Sep 2023 - Present",
    grade: "CGPA : 8.34",
    note: "Currently in the 6th semester",
  },
];

function About() {
  return (
    <section className="section">
      <div className="section-title">Education</div>
      {education.map((e, i) => (
        <div className="edu-item" key={i}>
          <div className="edu-left">
            <h3>{e.school}</h3>
            <p>{e.degree}</p>
            {e.note && <p className="note">{e.note}</p>}
          </div>
          <div className="edu-right">
            <div className="date">{e.date}</div>
            <div className="grade">{e.grade}</div>
          </div>
        </div>
      ))}
    </section>
  );
}

export default About;
