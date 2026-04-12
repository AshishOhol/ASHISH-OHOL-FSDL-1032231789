const projects = [
  {
    title: "Groundwater Resource Evaluation using DWLR Data",
    date: "Present",
    role: "Lead Developer",
    bullets: [
      "Developed a DWLR powered groundwater resource evaluation system that analyzes the trends of the DWLR readings which consist of water level, pH, temperature and rainfall.",
      "Used ML models like LSTM, Random Forest, etc. to predict future water level forecast, rainfall-recharge relationship and water quality index for the South Korea dataset.",
      "Generated visualisations and tailored reports for each user type like farmers, policymakers and planners.",
    ],
    tech: "Technologies / Tools Used : Python, Matplotlib, scikit-learn",
  },
  {
    title: "DevOps Dashboard | GitHub",
    date: "Oct 2025 - Nov 2025",
    github: "https://github.com/AshishOhol/devops-dashboard",
    role: "Lead Developer",
    bullets: [
      "Designed and deployed a real-time infrastructure monitoring system with 5-second metric updates, rolling historical analysis, and interactive dashboards, improving system observability and incident response time.",
      "Engineered smart alerting mechanisms with configurable thresholds (CPU 80%, Memory 85%, Disk 90%), real-time notifications, and severity classification to proactively detect performance bottlenecks.",
      "Delivered a production-grade DevOps pipeline using Docker multi-stage builds, Kubernetes auto-scaling, Jenkins CI/CD automation, and Prometheus-Grafana + ELK stack integration for scalable monitoring and centralized logging.",
    ],
    tech: "Technologies / Tools Used : Docker, Kubernetes, Prometheus, Grafana, ELK",
  },
  {
    title: "Public Speaking Coach | GitHub",
    date: "Oct 2025 - Nov 2025",
    github: "https://github.com/AshishOhol/AI-PUBLIC-SPEAKING-COACH",
    role: "Lead Developer",
    bullets: [
      "Developed an AI-powered public speaking coach that analyzes visual (blink rate, head movement) and vocal (pauses, stuttering, fluency) anxiety indicators in real time.",
      "Integrated MediaPipe, OpenCV, and Librosa for live face tracking and speech analysis with structured 2-minute practice sessions and instant feedback.",
      "Generated comprehensive anxiety reports with Matplotlib visualizations, personalized recommendations, and JSON-based progress tracking using a Flask backend.",
    ],
    tech: "Technologies / Tools Used : Python, MediaPipe, OpenCV2",
  },
];

function Projects() {
  return (
    <section className="section">
      <div className="section-title">Projects</div>
      {projects.map((p, i) => (
        <div className="project-item" key={i}>
          <div className="project-header">
            <h3>{p.title}</h3>
            <span className="date">{p.date}</span>
          </div>
          <div className="project-role">{p.role}</div>
          <ul>
            {p.bullets.map((b, j) => <li key={j}>{b}</li>)}
          </ul>
          <div className="project-tech">{p.tech}</div>
        </div>
      ))}
    </section>
  );
}

export default Projects;
