
import React from "react";
import "./services.css";

import { FaReact, FaServer, FaCode } from "react-icons/fa";

function Services() {
  return (
    <section id="services">
      <div className="top_section">
        <h2>Services</h2>
        <h5>Building modern web applications</h5>
      </div>

      <div className="container container_services">
        <article className="card">
          <FaReact className="icon" />
          <h3>Frontend Development</h3>
          <p className="text-light">
            I build modern, responsive, and interactive user interfaces
            using React.js, JavaScript, and modern CSS frameworks.
          </p>
        </article>

        <article className="card">
          <FaServer className="icon" />
          <h3>Backend Development</h3>
          <p className="text-light">
            I develop RESTful APIs, handle authentication, and manage
            databases using Node.js, Express.js, and MongoDB.
          </p>
        </article>

        <article className="card">
          <FaCode className="icon" />
          <h3>Full-Stack Applications</h3>
          <p className="text-light">
            I combine frontend and backend technologies to build
            complete web applications with clean code and good performance.
          </p>
        </article>
      </div>
    </section>
  );
}

export default Services;
