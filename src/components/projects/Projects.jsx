
import React from 'react'
import './projects.css'

import IMG1 from '../../assets/aura-store.png'
import IMG2 from '../../assets/social-app.png'
import IMG3 from '../../assets/taskflow.png'
import IMG4 from '../../assets/note app.png'
import IMG5 from '../../assets/nutriplan.png'
import IMG6 from '../../assets/contact_hub.png'
import IMG7 from '../../assets/quiz-app.png'
import IMG8 from '../../assets/COSMOS - Space Dashboard.png'

const PortfolioData = [
  {
    id: 1,
    image: IMG1,
    title: 'AURA Store',
    description: 'Full-Stack E-Commerce application with product management, authentication and online shopping features.',
    technologies: 'React • Node.js • Express • MongoDB • JWT',
    github: 'https://github.com/amaralaa1/AURA-Store',
    demo: 'https://aura-store-henna.vercel.app/'
  },
  {
    id: 2,
    image: IMG2,
    title: 'Social Media App',
    description: 'Social media application with user authentication, posts and interactive features.',
    technologies: 'React • React Query • API • Context API',
    github: 'https://github.com/amaralaa1/socialApp',
    demo: 'https://social-app-delta-one.vercel.app/'
  },
  {
    id: 3,
    image: IMG3,
    title: 'TaskFlow',
    description: 'Task management application to organize tasks and projects with a clean dashboard.',
    technologies: 'React • Vite • React Router • LocalStorage',
    github: 'https://github.com/amaralaa1/TaskFlow',
    demo: 'https://task-flow-steel-nine.vercel.app/'
  },
  {
    id: 4,
    image: IMG4,
    title: 'NoteApp',
    description: 'Notes application with authentication and an interface for managing personal notes.',
    technologies: 'React • JavaScript • API',
    github: 'https://github.com/amaralaa1/notapp',
    demo: 'https://notapp-ten.vercel.app/login'
  },
  {
    id: 5,
    image: IMG5,
    title: 'NutriPlan',
    description: 'Nutrition application for exploring food products and managing daily food logs.',
    technologies: 'JavaScript • OOP • API • LocalStorage',
    github: 'https://github.com/amaralaa1/Nutriplan-Design',
    demo: 'https://nutriplan-design.vercel.app/#Meals'
  },
  {
    id: 6,
    image: IMG6,
    title: 'Contact Hub',
    description: 'Contact management application for organizing and managing contacts.',
    technologies: 'React • JavaScript • API',
    github: 'https://github.com/amaralaa1/ContactHub',
    demo: 'https://contact-hub-eta.vercel.app/'
  },
  {
    id: 7,
    image: IMG7,
    title: 'Quiz App',
    description: 'Interactive quiz application with multiple question types, timer and score tracking.',
    technologies: 'HTML • Tailwind CSS • JavaScript • OOP • REST API',
    github: 'https://github.com/amaralaa1/quizz.app',
    demo: 'https://quizz-app-sage-ten.vercel.app/'
  },
  {
    id: 8,
    image: IMG8,
    title: 'COSMOS Space Dashboard',
    description: 'Space exploration dashboard presenting space-related information in an interactive interface.',
    technologies: 'HTML • CSS • JavaScript • API',
    github: 'https://github.com/amaralaa1/COSMOS---Space-Dashboard',
    demo: 'https://cosmos-space-dashboard-eta.vercel.app/'
  }
]

function Projects() {
  return (
    <section className='projects' id='projects'>
      <div className="top_section">
        <h2>Featured Projects</h2>
        <h5>Some of my recent work</h5>
      </div>

      <div className="container projects_container">
        {PortfolioData.map(({ id, image, title, description, technologies, github, demo }) => (
          <article key={id} className='portfolio_item'>
            <div className="portfolio_item_img">
              <img src={image} alt={title} />
            </div>

            <h3>{title}</h3>

            <p className="project_description">
              {description}
            </p>

            <p className="project_technologies">
              {technologies}
            </p>

            <div className="portfolio_item_btns">
              <a
                href={github}
                target='_blank'
                rel="noreferrer"
                className='btn'
              >
                GitHub
              </a>

              <a
                href={demo}
                target='_blank'
                rel="noreferrer"
                className='btn btn-primary'
              >
                Live Demo
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
