
import './App.css'

function App() {
  return (
    <div className="portfolio">
      <nav className="navbar">
        <a href="#" className="logo">Dev<span>.</span></a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <header className="hero">
        <p className="eyebrow">SOFTWARE DEVELOPER</p>
        <h1>
          Building digital<br />
          experiences that <span>matter.</span>
        </h1>
        <p className="hero-text">
          I'm a software developer passionate about creating
          practical, thoughtful and user-friendly applications.
        </p>
        <a href="#projects" className="primary-btn">Explore My Work</a>
      </header>

      <section id="about" className="section">
        <p className="eyebrow">01 / ABOUT ME</p>
        <h2>A little about me.</h2>
        <p>
          I'm a software developer with a background in Software
          Convergence. I enjoy turning ideas into functional
          applications and continuously developing my technical skills.
          I'm particularly interested in web development and building
          solutions that make everyday tasks easier.
        </p>
      </section>

      <section id="skills" className="section">
        <p className="eyebrow">02 / WHAT I WORK WITH</p>
        <h2>Technical Skills</h2>

        <div className="skills-grid">
          <div className="skill-card">
            <h3>Programming Languages</h3>
            <p>Java · JavaScript · Python · C · C++</p>
          </div>

          <div className="skill-card">
            <h3>Frontend Development</h3>
            <p>HTML · CSS · React</p>
          </div>

          <div className="skill-card">
            <h3>Databases</h3>
            <p>SQL · Database Management</p>
          </div>

          <div className="skill-card">
            <h3>Development Tools</h3>
            <p>Git · GitHub · VS Code</p>
          </div>
        </div>
      </section>

   <section id="projects" className="section">
        <p className="eyebrow">03 / SELECTED WORK</p>
        <h2>Featured Projects</h2>

        <div className="projects-grid">

          <article className="project-card">
            <p className="project-number">PROJECT 01</p>
            <h3>TaskFlow</h3>
            <p>A task management application built with React. Add, edit, complete and organize tasks with ease.</p>
            <p className="project-tech">React · JavaScript · CSS</p>
            <a
              href="http://taskflow-alpha-cyan.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="primary-btn"
            >
              View Live Project →
            </a>
          </article>

          <article className="project-card">
            <p className="project-number">PROJECT 02</p>
            <h3>Country Explorer</h3>
            <p>An interactive application for discovering countries, exploring regions and viewing country information.</p>
            <p className="project-tech">React · JavaScript · CSS</p>
            <a
              href="http://country-explorer-liard-three.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="primary-btn"
            >
              View Live Project →
            </a>
          </article>

          <article className="project-card">
            <p className="project-number">PROJECT 03</p>
            <h3>CareerTrack</h3>
            <p>A job application tracking dashboard that helps users manage opportunities, monitor application progress and stay organized.</p>
            <p className="project-tech">React · JavaScript · CSS · Local Storage</p>
            
            <a
  href="https://career-track-drab.vercel.app/"
  target="_blank"
  rel="noopener noreferrer"
  className="primary-btn"
>
  View Live Project →
</a>
          </article>

        </div>
      </section>

      <section id="contact" className="section contact">
        <p className="eyebrow">04 / GET IN TOUCH</p>
        <h2>Let's build something.</h2>
        <p>
          I'm open to junior software development opportunities
          and collaborations.
        </p>
        <a href="mailto:your-email@example.com" className="primary-btn">
          Contact Me
        </a>
      </section>

      <footer>
        <p>© 2026 · Built with React.</p>
      </footer>
    </div>
  )
}

export default App