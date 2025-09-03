import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'experience', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="App">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <span>Xue Li</span>
          </div>
          <ul className="nav-menu">
            <li className="nav-item">
              <a 
                href="#home" 
                className={activeSection === 'home' ? 'nav-link active' : 'nav-link'}
                onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}
              >
                Home
              </a>
            </li>
            <li className="nav-item">
              <a 
                href="#about" 
                className={activeSection === 'about' ? 'nav-link active' : 'nav-link'}
                onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}
              >
                About
              </a>
            </li>
            <li className="nav-item">
              <a 
                href="#experience" 
                className={activeSection === 'experience' ? 'nav-link active' : 'nav-link'}
                onClick={(e) => { e.preventDefault(); scrollToSection('experience'); }}
              >
                Experience
              </a>
            </li>
            <li className="nav-item">
              <a 
                href="#skills" 
                className={activeSection === 'skills' ? 'nav-link active' : 'nav-link'}
                onClick={(e) => { e.preventDefault(); scrollToSection('skills'); }}
              >
                Skills
              </a>
            </li>
            <li className="nav-item">
              <a 
                href="#projects" 
                className={activeSection === 'projects' ? 'nav-link active' : 'nav-link'}
                onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }}
              >
                Research
              </a>
            </li>
            <li className="nav-item">
              <a 
                href="#contact" 
                className={activeSection === 'contact' ? 'nav-link active' : 'nav-link'}
                onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Hi, I'm <span className="highlight">Xue Li</span>
            </h1>
            <h2 className="hero-subtitle">
              Assistant Professor in Computer Science
            </h2>
            <p className="hero-description">
              Highly motivated computer science professional with expertise in cloud computing, 
              serverless architectures, and data engineering. Passionate about teaching, research, 
              and developing innovative solutions for sustainable AI deployment.
            </p>
            <div className="hero-buttons">
              <button 
                className="btn btn-primary"
                onClick={() => scrollToSection('contact')}
              >
                Get In Touch
              </button>
              <button 
                className="btn btn-secondary"
                onClick={() => scrollToSection('projects')}
              >
                View My Research
              </button>
            </div>
          </div>
          <div className="hero-image">
            <div className="profile-photo">
              <img src="/headshot.jpg" alt="Dr. Xue Li" />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                I am an Assistant Professor in Computer Science at Webster University with a Ph.D. 
                in Computer Science from the University of Texas at San Antonio. My research focuses 
                on efficient resource management for serverless computing and optimizing large language 
                model inference for energy efficiency in low-resource environments.
              </p>
              <p>
                With extensive experience in both academia and industry, I bring a unique perspective 
                to computer science education and research. I have worked as a Data Warehouse Engineer 
                at Neulion and have published research papers in top-tier conferences, including 
                receiving the Best Paper Award at IEEE Cloud Summit 2024.
              </p>
            </div>
            <div className="about-stats">
              <div className="stat">
                <h3>5+</h3>
                <p>Years Industry Experience</p>
              </div>
              <div className="stat">
                <h3>3+</h3>
                <p>Research Publications</p>
              </div>
              <div className="stat">
                <h3>1</h3>
                <p>Best Paper Award</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="experience">
        <div className="container">
          <h2 className="section-title">Experience</h2>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-content">
                <h3>Assistant Professor in Computer Science</h3>
                <h4>Webster University</h4>
                <span className="timeline-date">Jan. 2024 - Present</span>
                <p>Teaching computer science courses, conducting cloud computing research, contributing to curriculum development, and serving as a Faculty Senate At-Large Senator.</p>
                <ul>
                  <li>Teach courses in Computer Architecture, Network Principles, Database Concepts, and Software Development</li>
                  <li>Conduct research in serverless computing and AI optimization</li>
                  <li>Contribute to academic governance and curriculum development</li>
                </ul>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-content">
                <h3>Data Warehouse Engineer</h3>
                <h4>Neulion</h4>
                <span className="timeline-date">Aug. 2013 - Dec. 2018</span>
                <p>Designed real-time data flows and optimized capacity planning for large-scale data processing systems.</p>
                <ul>
                  <li>Designed real-time data flows with Kafka and Storm</li>
                  <li>Optimized capacity planning and performance tuning</li>
                  <li>Managed AWS EC2 and Linux server deployments</li>
                </ul>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-content">
                <h3>Data Processing Engineer</h3>
                <h4>Aspire Info</h4>
                <span className="timeline-date">Dec. 2011 - June 2013</span>
                <p>Managed data sources and BI systems with focus on distributed processing and automation.</p>
                <ul>
                  <li>Managed data sources and BI systems</li>
                  <li>Automated data collection with SHELL scripts</li>
                  <li>Supported Hadoop-based distributed processing with Sqoop and Hive</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills">
        <div className="container">
          <h2 className="section-title">Skills & Expertise</h2>
          <div className="skills-grid">
            <div className="skill-category">
              <h3>Research Areas</h3>
              <div className="skill-tags">
                <span className="skill-tag">Serverless Computing</span>
                <span className="skill-tag">Cloud Computing</span>
                <span className="skill-tag">Resource Management</span>
                <span className="skill-tag">AI Optimization</span>
                <span className="skill-tag">Edge Computing</span>
              </div>
            </div>
            <div className="skill-category">
              <h3>Programming Languages</h3>
              <div className="skill-tags">
                <span className="skill-tag">Python</span>
                <span className="skill-tag">Java</span>
                <span className="skill-tag">C++</span>
                <span className="skill-tag">JavaScript</span>
                <span className="skill-tag">SQL</span>
              </div>
            </div>
            <div className="skill-category">
              <h3>Technologies & Tools</h3>
              <div className="skill-tags">
                <span className="skill-tag">AWS</span>
                <span className="skill-tag">Kafka</span>
                <span className="skill-tag">Storm</span>
                <span className="skill-tag">Hadoop</span>
                <span className="skill-tag">Docker</span>
                <span className="skill-tag">Kubernetes</span>
              </div>
            </div>
            <div className="skill-category">
              <h3>Teaching & Research</h3>
              <div className="skill-tags">
                <span className="skill-tag">Computer Architecture</span>
                <span className="skill-tag">Database Systems</span>
                <span className="skill-tag">Network Principles</span>
                <span className="skill-tag">Software Development</span>
                <span className="skill-tag">Academic Writing</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research Section */}
      <section id="projects" className="projects">
        <div className="container">
          <h2 className="section-title">Research & Publications</h2>
          <div className="projects-grid">
            <div className="project-card">
              <div className="project-content">
                <h3>Optimizing Large Language Model Inference for Energy Efficiency</h3>
                <span className="project-date">Jan. 2025 - Present</span>
                <p>Principal Investigator developing techniques for efficient LLM inference by optimizing architectures and hybrid edge-cloud strategies to reduce latency and energy consumption, enabling sustainable AI deployment in resource-limited environments.</p>
                <div className="project-tech">
                  <span className="tech-tag">AI Optimization</span>
                  <span className="tech-tag">Edge Computing</span>
                  <span className="tech-tag">Energy Efficiency</span>
                </div>
              </div>
            </div>
            <div className="project-card">
              <div className="project-content">
                <h3>KneeScale: Efficient Resource Scaling for Serverless Computing at the Edge</h3>
                <span className="project-date">Published in CCGrid 2022</span>
                <p>Designed and evaluated KneeScale, a lightweight resource management system, demonstrating its efficiency over HPA and OpenFaaS's scheduler using FunctionBench.</p>
                <div className="project-tech">
                  <span className="tech-tag">Serverless Computing</span>
                  <span className="tech-tag">Resource Management</span>
                  <span className="tech-tag">Edge Computing</span>
                </div>
                <div className="project-links">
                  <a href="#" className="project-link">View Paper</a>
                </div>
              </div>
            </div>
            <div className="project-card">
              <div className="project-content">
                <h3>Towards Quality of Experience Fairness for Serverless Functions</h3>
                <span className="project-date">IEEE Cloud Summit 2024 - Best Paper Award</span>
                <p>Collected hardware performance data from serverless function containers, built a machine learning model to predict performance degradation under resource contention, and implemented a fair resource allocation strategy.</p>
                <div className="project-tech">
                  <span className="tech-tag">Machine Learning</span>
                  <span className="tech-tag">Performance Optimization</span>
                  <span className="tech-tag">Fairness</span>
                </div>
                <div className="project-links">
                  <a href="#" className="project-link">View Paper</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <div className="contact-content">
            <div className="contact-info">
              <h3>Let's Connect</h3>
              <p>I'm always interested in new research collaborations, teaching opportunities, and exciting projects. Feel free to reach out!</p>
              <div className="contact-details">
                <div className="contact-item">
                  <span className="contact-icon">📧</span>
                  <span>xueli@webster.edu</span>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">🏫</span>
                  <span>Webster University</span>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">📍</span>
                  <span>St. Louis, Missouri</span>
                </div>
              </div>
              <div className="social-links">
                <a href="#" className="social-link">LinkedIn</a>
                <a href="#" className="social-link">Google Scholar</a>
                <a href="#" className="social-link">ResearchGate</a>
              </div>
            </div>
            <div className="contact-form">
              <form>
                <div className="form-group">
                  <input type="text" placeholder="Your Name" required />
                </div>
                <div className="form-group">
                  <input type="email" placeholder="Your Email" required />
                </div>
                <div className="form-group">
                  <input type="text" placeholder="Subject" required />
                </div>
                <div className="form-group">
                  <textarea placeholder="Your Message" rows="5" required></textarea>
                </div>
                <button type="submit" className="btn btn-primary">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 Xue Li. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
