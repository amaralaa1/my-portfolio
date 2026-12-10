
import React from 'react'
import './about.css'
import IMageME from '../../assets/me-about.jpg'

function About() {
  return (
    <section className="about" id="about">
      <div className="top_section">
        <h2>About Me</h2>
        <h5>Get to know me</h5>
      </div>

      <div className="container about_container">

        <div className="about_me">
          <div className="about_me_image">
            <img src={IMageME} alt="About my work" />
          </div>
        </div>

        <div className="about_content">
          <p>
            I'm a Computer Science graduate and Full-Stack Developer
            passionate about building modern, responsive, and user-friendly
            web applications.
          </p>

          <p>
            On the frontend, I work with React.js, JavaScript, Next.js,
            and modern CSS frameworks to create clean and interactive
            user interfaces.
          </p>

          <p>
            On the backend, I use Node.js, Express.js, and MongoDB
            to build RESTful APIs, implement authentication, and
            manage application data.
          </p>

          <p>
            I enjoy learning new technologies, solving problems,
            and turning ideas into complete web applications.
            I'm currently looking for an opportunity to grow as a
            Full-Stack Developer and contribute to real-world projects.
          </p>

          <a href="#contact" className="btn btn-primary">
            Let's Talk
          </a>
        </div>

      </div>
    </section>
  )
}

export default About
