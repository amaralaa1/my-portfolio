
import React from 'react'
import './home.css'
import Me from '../../assets/me.png'
import Homesocials from './Homesocials'

function Home() {
  return (
    <div className="Home">
      <div className="container home_container" id="home">

        <div className="home_content">
          <span className="home_intro">HELLO, I'M</span>

          <h1>
            Ammar Alaa<span>.</span>
          </h1>

          <h2>Full-Stack Developer</h2>

          <p>
            I build modern web applications using React, Node.js,
            Express.js and MongoDB.
          </p>

          <div className="btns">
            <a href="#projects" className="btn btn-primary">
              View My Work
            </a>

            <a href="#contact" className="btn">
              Contact Me
            </a>

            <a
              href="/Ammar_Alaa_Full-Stack_Developer.pdf"
              download
              className="btn"
            >
              Download CV
            </a>
          </div>

          <div className="home_tech">
            <span>React</span>
            <span>Node.js</span>
            <span>Express</span>
            <span>MongoDB</span>
          </div>
        </div>

        <div className="home_image">
          <div className="home_image_glow"></div>
          <div className="me">
            <img src={Me} alt="Ammar Alaa" />
          </div>
        </div>

        <Homesocials />

      </div>
    </div>
  )
}

export default Home
