import React from 'react'
import './footer.css'

function Footer() {
  return (
    <footer>
      <a href="#home" className="footer_logo">
        Ammar Alaa
      </a>

      <ul className="permalinks">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <div className="footer_copyright">
        <small>
          © {new Date().getFullYear()} Ammar Alaa. All rights reserved.
        </small>
      </div>
    </footer>
  )
}

export default Footer