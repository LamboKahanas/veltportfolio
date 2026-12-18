
const projects = [
  {
    number: "01",
    title: "AmmoniSense",
    category: "IoT / Environmental Monitoring",
    description:
      "An environmental monitoring system using ESP32 and MQ-137 sensor to measure ammonia in air quality. Designed to help users monitor environmental conditions and identify potential ammonia level.",
    tags: ["ESP32", "MQ-137", "DHT22", "IoT"],
  },
  {
    number: "02",
    title: "Personal Portfolio Website",
    category: "Web Development / UI Design",
    description:
      "A responsive portfolio website showcasing my projects, technical skills, background, and interests in web development and technology.",
    tags: ["HTML", "CSS", "JavaScript", "Next.js"],
  },

];

const skills = [
  "HTML & CSS",
  "JavaScript",
  "Java",
  "React / Next.js",
  "Responsive Design",
  "IoT & ESP32",
  "UI/UX Basics",
  "Problem Solving",
];

export default function Home() {
  return (
    <main>
      {/* Navigation */}
      <nav className="navbar">
        <div className="navContainer">
          <a href="#home" className="logo">
            VJ<span>.</span>
          </a>

          <div className="navLinks">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact" className="navContact">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero sectionContainer" id="home">
        <div className="heroContent">
          <p className="eyebrow">HELLO, I'M</p>

          <h1>
            VELT JADE<span className="highlight">.</span>
          </h1>

          <h2>Web Developer & Creative Designer</h2>

          <p className="heroDescription">
            I build responsive websites and creative digital experiences.
            I enjoy learning new technologies, solving problems, and
            turning ideas into functional and visually appealing projects.
          </p>

          <div className="heroButtons">
            <a href="#projects" className="btn btnPrimary">
              View My Projects <span>↗</span>
            </a>

            <a href="#contact" className="btn btnSecondary">
              Contact Me
            </a>
          </div>

          <div className="heroSocial">
            <span>Interested in technology and the art behind it</span>
            <span className="socialDivider">/</span>
            <span>Always learning</span>
          </div>
        </div>

        <div className="heroVisual profileVisual">
          <div className="visualGrid"></div>
          <div className="orb orbOne"></div>
          <div className="orb orbTwo"></div>

          <div className="profileFrame">
            <img
              src="/me.jpeg"
              alt="My profile picture"
              className="heroProfile"
            />
          </div>

          <span className="floatingTag tagTop">
            Developer / Creator
          </span>

          <span className="floatingTag tagBottom">
            Always learning ↗
          </span>
        </div>
      </section>

      {/* About Section */}
      <section className="about sectionContainer" id="about">
        <div className="sectionHeader">
          <p className="eyebrow">GET TO KNOW ME</p>
          <h2>
            About <span className="highlight">Me.</span>
          </h2>
        </div>

        <div className="aboutContent">
          <div className="aboutText">
            <h3>
              Curious mind.
              <br />
              <span className="highlight">Creative builder.</span>
            </h3>

            <p>
              I am an aspiring developer with an interest in web development,
              programming, and modern technology. I enjoy creating projects
              that combine creativity, functionality, and practical solutions.
            </p>

            <p>
              Through my projects and continuous learning, I aim to improve
              my technical skills, explore new technologies, and build
              meaningful digital experiences.
            </p>

            <a href="#contact" className="textLink">
              Let's connect <span>↗</span>
            </a>
          </div>

          <div className="aboutHighlights">
            <div className="highlightCard">
              <span className="highlightNumber">01</span>
              <h4>Web Development</h4>
              <p>Building modern and responsive websites.</p>
            </div>

            <div className="highlightCard">
              <span className="highlightNumber">02</span>
              <h4>Technology</h4>
              <p>Exploring programming, IoT, and digital solutions.</p>
            </div>

            <div className="highlightCard">
              <span className="highlightNumber">03</span>
              <h4>Continuous Learning</h4>
              <p>Improving my skills through practice and projects.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="projects sectionContainer" id="projects">
        <div className="sectionHeader">
          <p className="eyebrow">WHAT I'VE BEEN WORKING ON</p>

          <div className="sectionTitleRow">
            <h2>
              Selected <span className="highlight">Projects.</span>
            </h2>

            <p className="sectionSubtitle">
              Ideas turned into experiments, concepts, and digital solutions.
            </p>
          </div>
        </div>

        <div className="projectsGrid">
          {projects.map((project) => (
            <article className="projectCard" key={project.number}>
              <div className="projectTop">
                <span className="projectNumber">{project.number}</span>
                <span className="projectArrow">↗</span>
              </div>

              <p className="projectCategory">{project.category}</p>

              <h3>{project.title}</h3>

              <p className="projectDescription">{project.description}</p>

              <div className="projectTags">
                {project.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section className="skills sectionContainer" id="skills">
        <div className="sectionHeader">
          <p className="eyebrow">TOOLS AND TECHNOLOGIES</p>

          <h2>
            My <span className="highlight">Skills.</span>
          </h2>

          <p className="sectionSubtitle">
            Technologies and skills I use while learning and developing projects.
          </p>
        </div>

        <div className="skillsGrid">
          {skills.map((skill, index) => (
            <div className="skillCard" key={skill}>
              <span className="skillNumber">
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3>{skill}</h3>

              <span className="skillArrow">↗</span>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact sectionContainer" id="contact">
        <div className="contactBox">
          <div className="contactContent">
            <p className="eyebrow">HAVE A PROJECT IN MIND?</p>

            <h2>
              Let's create
              <br />
              something <span className="highlight">great.</span>
            </h2>

            <p className="contactDescription">
              I'm always interested in learning, collaborating, and exploring
              new ideas. Feel free to reach out.
            </p>

            <a
              href="https://web.facebook.com/velt.jade.sabal.2025"
              className="btn btnLight"
            >
              Get in Touch <span>↗</span>
            </a>
          </div>

          <div className="contactDecoration">
            <div className="contactCircle circleOne"></div>
            <div className="contactCircle circleTwo"></div>
            <span className="contactSymbol">✳</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footerContainer">
          <a href="#home" className="logo">
            VJ<span>.</span>
          </a>

          <p>Designed and built with curiosity.</p>

          <a href="#home" className="backToTop">
            Back to top ↑
          </a>
        </div>

        <div className="footerBottom">
          <p>© {new Date().getFullYear()} Velt Jade. All rights reserved.</p>
          <p>Personal Portfolio</p>
        </div>
      </footer>
    </main>
  );
}
