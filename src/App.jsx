import React from "react";
import profile from "./assets/profile.png";
import banner from "./assets/banner.png";
import "./style.css";

export default function App() {
  return (
    <div className="container">
      {/* FULLSCREEN BANNER */}
      <div className="banner-full">
        <img src={banner} alt="Portfolio Banner" className="banner-img" />
        <div className="hero-card-overlay">
          <img src={profile} alt="Debojyoti Mondal" className="profile-img" />
          <h1>Debojyoti Mondal</h1>
          <h2>Computer Science & Business Systems Graduate</h2>
          <p className="location">Khakurdaha, South 24 Parganas, West Bengal, India</p>
          <p className="contact">📞 7864932246 | ✉️ mondaldebojyoti05@gmail.com</p>
          <div className="links">
            <a href="https://www.linkedin.com/in/debojyoti-mondal-/" target="_blank">LinkedIn</a>
            <a href="https://github.com/Debojyoti-Mondal" target="_blank">GitHub</a>
            <a href="https://x.com/Debojyoti369" target="_blank">X</a>
          </div>
        </div>
      </div>

      {/* OBJECTIVE */}
      <section>
        <h3>Career Objective</h3>
        <p>
          Detail-oriented Computer Science & Business Systems student skilled in C++, Python, and full-stack web
          development. Experienced in building real-world projects using React.js, Node.js, and MongoDB. Passionate
          about software development, testing, and automation with strong problem-solving and teamwork skills.
        </p>
      </section>

      {/* EXPERIENCE */}
      <section>
        <h3>Professional Experience</h3>
        <div className="card">
          <h4>Mukti – IT Support Intern</h4>
          <span>01 July 2025 – Present</span>
          <ul>
            <li>Assisting in software development and IT support to improve internal workflows.</li>
            <li>Working on web-based tools, debugging, and database management under guidance of senior developers.</li>
            <li>Supporting Government of India Herbarium Digitization Project.</li>
            <li>Gaining hands-on exposure to real-world IT operations and client support systems.</li>
          </ul>
        </div>
      </section>

      {/* EDUCATION */}
      <section>
        <h3>Education</h3>
        <div className="edu-grid">
          <div className="edu-card">
            <h4>Netaji Subhash Engineering College</h4>
            <p>B.Tech – Computer Science & Business Systems</p>
            <p><b>CGPA:</b> 8.06</p>
            <p><b>Address:</b> Technocity, Panchpota, Garia, Kolkata - 700152, West Bengal, India</p>
          </div>

          <div className="edu-card">
            <h4>T.S. Sanatan High School</h4>
            <p>Class 12 (WBCHSE): 70%</p>
            <p>Class 10 (WBBSE): 71%</p>
            <p><b>Address:</b> Kulpi Road, Sarberia, Narayani Tala, West Bengal 743372</p>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section>
        <h3>Skills & Tools</h3>
        <div className="skills-detailed">
          <p><b>Programming Languages:</b> C++ (OOP), SQL, Java</p>
          <p><b>Web Development:</b> HTML, CSS, JavaScript, React.js, Node.js</p>
          <p><b>CS Fundamentals:</b> DSA, SDLC, Computer Networks, AI/ML, Operating System</p>
          <p><b>Database Management:</b> MySQL, MongoDB</p>
          <p><b>Tools:</b> GitHub, Git, VS Code, MS Office</p>
          <p><b>Problem-Solving:</b> Analyzing problems and proposing data-driven solutions</p>
          <p><b>Soft Skills:</b> Communication (Verbal & Written), Teamwork, Time Management</p>
        </div>
      </section>

      {/* PROJECTS */}
      <section>
        <h3>Projects</h3>
        <div className="card">
          <h4>Fake News Detection (ML Model)</h4>
          <p>Developed a machine learning model to identify and classify fake news articles using reliable datasets.</p>
          <p className="tech">Tech Stack: Python, NLP, Scikit-learn, NumPy, Pandas</p>
        </div>

        <div className="card">
          <h4>E-Commerce Website</h4>
          <p>Fully functional e-commerce web application mimicking core features of Amazon.</p>
          <p className="tech">Tech Stack: HTML, CSS, JavaScript, React.js, Node.js, MongoDB</p>
        </div>

        <div className="card">
          <h4>News App (Web)</h4>
          <p>Web application to check the authenticity of news articles using an external API for validation.</p>
          <p className="tech">Tech Stack: PHP, REST API, JavaScript</p>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section>
        <h3>Certifications</h3>
        <ul>
          <li>React, Node.js & Agile Certification | Sep 2023</li>
          <li>Python Fundamentals | Dec 2024</li>
          <li>Oracle Database Foundations | May 2025</li>
        </ul>
      </section>

      {/* HOBBIES */}
      <section>
        <h3>Hobbies & Interests</h3>
        <p>Traveling, Gardening, Nature Conservation</p>
      </section>

      <footer>
        © 2026 Debojyoti Mondal | Built with React
      </footer>
    </div>
  );
}
