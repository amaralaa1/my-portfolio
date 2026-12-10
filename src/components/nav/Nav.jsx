
import React, { useState } from 'react'
import './nav.css'

import { IoHomeOutline } from "react-icons/io5"
import { LuUserRound } from "react-icons/lu"
import { BiBook } from "react-icons/bi"
import { RiServiceLine } from "react-icons/ri"
import { BiMessageSquareDetail } from "react-icons/bi"
import { FaCode } from "react-icons/fa"

function Nav() {
  const [activeNav, setActiveNav] = useState("#home")

  const navItems = [
    { id: "#home", label: "Home", icon: <IoHomeOutline /> },
    { id: "#about", label: "About", icon: <LuUserRound /> },
    { id: "#skills", label: "Skills", icon: <FaCode /> },
    { id: "#services", label: "Services", icon: <RiServiceLine /> },
    { id: "#projects", label: "Projects", icon: <BiBook /> },
    { id: "#contact", label: "Contact", icon: <BiMessageSquareDetail /> },
  ]

  return (
    <section className="navbar">
      <nav>
        <ul className="nav-link">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={item.id}
                className={activeNav === item.id ? "active" : ""}
                onClick={() => setActiveNav(item.id)}
                aria-label={item.label}
                title={item.label}
              >
                {item.icon}
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  )
}

export default Nav
