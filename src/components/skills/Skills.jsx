
import React from "react";
import "./skills.css";

import HTML from "../../assets/Html.png";
import CSS from "../../assets/css3.svg";
import Bootstrap from "../../assets/bootsrap.jpg";
import Javascript from "../../assets/javascript.svg";
import Reactjs from "../../assets/react.svg";
import Nextjs from "../../assets/next.jpg";
import Figma from "../../assets/figma.svg";
import Claude from "../../assets/claude_logo.jpg";

import Nodejs from "../../assets/Node.js.png";
import Express from "../../assets/Express.js.png";
import MongoDB from "../../assets/MongoDB.png";
import Mongoose from "../../assets/Mongoose.png";
import Tailwind from "../../assets/Tailwind CSS.png";
import Git from "../../assets/Git.png";
import GitHub from "../../assets/GitHub.png";
import Postman from "../../assets/Postman.png";
import VSCode from "../../assets/VS Code.png";

const skillsData = [
  {
    category: "Frontend Development",
    skills: [
      { title: "HTML5", description: "Markup & structure", image: HTML },
      { title: "CSS3", description: "Responsive design", image: CSS },
      { title: "Bootstrap", description: "UI framework", image: Bootstrap },
      { title: "JavaScript", description: "Logic & interactivity", image: Javascript },
      { title: "React.js", description: "Frontend library", image: Reactjs },
      { title: "Next.js", description: "React framework", image: Nextjs },
      { title: "Tailwind CSS", description: "Utility-first styling", image: Tailwind },
    ],
  },
  {
    category: "Backend Development",
    skills: [
      { title: "Node.js", description: "Server-side JavaScript", image: Nodejs },
      { title: "Express.js", description: "Backend framework", image: Express },
      { title: "MongoDB", description: "NoSQL database", image: MongoDB },
      { title: "Mongoose", description: "Database modeling", image: Mongoose },
    ],
  },
  {
    category: "Tools & Other Skills",
    skills: [
      { title: "Git", description: "Version control", image: Git },
      { title: "GitHub", description: "Code hosting", image: GitHub },
      { title: "Postman", description: "API testing", image: Postman },
      { title: "VS Code", description: "Code editor", image: VSCode },
      { title: "Figma", description: "UI/UX design", image: Figma },
      { title: "Claude AI", description: "AI development assistant", image: Claude },
    ],
  },
];

function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="top_section">
        <h2>My Skills</h2>
        <h5>Technologies I work with</h5>
      </div>

      <div className="container skills_container">
        {skillsData.map((group) => (
          <div className="skills_group" key={group.category}>
            <h3>{group.category}</h3>

            <div className="skills_grid">
              {group.skills.map((skill) => (
                <article className="card_skill" key={skill.title}>
                  <div className="skill_icon">
                    <img src={skill.image} alt={skill.title} />
                  </div>

                  <div className="skill_content">
                    <h4>{skill.title}</h4>
                    <p>{skill.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
