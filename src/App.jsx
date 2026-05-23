function App() {
  return (
    <div
      style={{
        backgroundColor: "#0f172a",
        color: "white",
        minHeight: "100vh",
        fontFamily: "Arial",
        padding: "30px",
      }}
    >
      {/* HERO SECTION */}
      <section style={{ textAlign: "center", marginBottom: "70px" }}>
        <h1
          style={{
            fontSize: "50px",
            marginBottom: "10px",
            color: "#FFFFFF",
            fontWeight: "bold",
            textShadow: "0 0 30px #FFFFFF",
            letterSpacing: "2px",
          }}
        >
          Manasa Hiremath
        </h1>

        <p
          style={{
            maxWidth: "800px",
            margin: "20px auto",
            lineHeight: "1.8",
            fontSize: "18px",
          }}
        >
          Passionate Software Development Engineer with experience in Full Stack
          Development, Backend Engineering, Machine Learning, and scalable
          application development using modern technologies.
        </p>
      </section>

      {/* ABOUT */}
      <section style={{ marginBottom: "70px" }}>
        <h2 style={{ color: "#38bdf8", fontSize: "35px" }}>About Me</h2>

        <p style={{ lineHeight: "1.9", fontSize: "18px" }}>
          I am pursuing B.E. in Artificial Intelligence & Machine Learning at
          PDA College of Engineering. I am passionate about building scalable
          full stack applications, backend systems, REST APIs, and AI/ML
          solutions. I enjoy problem solving, software engineering, and
          developing real-world applications.
        </p>
      </section>

      {/* SKILLS */}
      <section style={{ marginBottom: "70px" }}>
        <h2 style={{ color: "#38bdf8", fontSize: "35px" }}>Skills</h2>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "15px",
            marginTop: "25px",
          }}
        >
          {[
            "Java",
            "Python",
            "JavaScript",
            "React",
            "Node.js",
            "Express.js",
            "Spring Boot",
            "REST APIs",
            "HTML",
            "CSS",
            "SQL",
            "Machine Learning",
            "Deep Learning",
            "Scikit-Learn",
            "Pandas",
            "NumPy",
            "Git",
            "GitHub",
            "AWS",
            "DSA",
            "DBMS",
          ].map((skill) => (
            <div
              key={skill}
              style={{
                backgroundColor: "#1e293b",
                padding: "12px 20px",
                borderRadius: "10px",
                fontSize: "16px",
              }}
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section style={{ marginBottom: "70px" }}>
        <h2 style={{ color: "#38bdf8", fontSize: "35px" }}>Experience</h2>

        <div
          style={{
            backgroundColor: "#1e293b",
            padding: "25px",
            borderRadius: "15px",
            marginTop: "25px",
            marginBottom: "20px",
          }}
        >
          <h3>SDE Intern — Blue Stock Fintech</h3>

          <p>Jan 2025 – Mar 2025</p>

          <ul style={{ lineHeight: "2" }}>
            <li>Developed backend modules using Java & Spring Boot</li>
            <li>Built scalable REST APIs</li>
            <li>Optimized backend application performance</li>
          </ul>
        </div>

        <div
          style={{
            backgroundColor: "#1e293b",
            padding: "25px",
            borderRadius: "15px",
          }}
        >
          <h3>ML Intern — Cognifyz Technologies</h3>

          <p>Jun 2025 – Aug 2025</p>

          <ul style={{ lineHeight: "2" }}>
            <li>Developed Machine Learning models using Python</li>
            <li>Performed feature engineering & preprocessing</li>
            <li>Worked with Scikit-Learn, Pandas, and NumPy</li>
          </ul>
        </div>
      </section>

      {/* PROJECTS */}
      <section style={{ marginBottom: "70px" }}>
        <h2 style={{ color: "#38bdf8", fontSize: "35px" }}>Projects</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "25px",
            marginTop: "25px",
          }}
        >
          {/* Project 1 */}
          <div
            style={{
              backgroundColor: "#1e293b",
              padding: "25px",
              borderRadius: "15px",
            }}
          >
            <h3>Weather Stack Application</h3>

            <p style={{ lineHeight: "1.8" }}>
              Developed a full stack weather application with real-time weather
              updates using OpenWeatherMap API and responsive frontend design.
            </p>

            <p>
              <strong>Tech:</strong> Node.js, Express.js, HTML, CSS, JavaScript
            </p>
          </div>

          {/* Project 2 */}
          <div
            style={{
              backgroundColor: "#1e293b",
              padding: "25px",
              borderRadius: "15px",
            }}
          >
            <h3>IPL Score Prediction System</h3>

            <p style={{ lineHeight: "1.8" }}>
              Built a regression-based Machine Learning model for IPL score
              prediction using historical IPL datasets and feature engineering.
            </p>

            <p>
              <strong>Tech:</strong> Python, Scikit-Learn, Pandas
            </p>
          </div>

          {/* Project 3 */}
          <div
            style={{
              backgroundColor: "#1e293b",
              padding: "25px",
              borderRadius: "15px",
            }}
          >
            <h3>AI Auto Navigation System</h3>

            <p style={{ lineHeight: "1.8" }}>
              Designed an AI-powered obstacle detection and path planning system
              using intelligent navigation techniques.
            </p>

            <p>
              <strong>Tech:</strong> Python, AI, Computer Vision
            </p>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section style={{ marginBottom: "70px" }}>
        <h2 style={{ color: "#38bdf8", fontSize: "35px" }}>Certifications</h2>

        <ul style={{ lineHeight: "2", fontSize: "18px" }}>
          <li>AWS — Machine Learning</li>
          <li>Microsoft — Generative AI</li>
          <li>Great Learning — Python</li>
          <li>NPTEL — IoT</li>
          <li>Deloitte — Software Engineering</li>
        </ul>
      </section>

      {/* CONTACT */}
      <section>
        <h2 style={{ color: "#38bdf8", fontSize: "35px" }}>Contact</h2>

        <p style={{ fontSize: "18px" }}>Email: hiremathmansa@gmail.com</p>

        <p style={{ fontSize: "18px" }}>GitHub: github.com/manasa476</p>

        <p style={{ fontSize: "18px" }}>
          LinkedIn: linkedin.com/in/manasa-hiremath-22548a332
        </p>
      </section>
    </div>
  );
}

export default App;
