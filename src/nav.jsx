import { faSun, faMoon } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { Link } from 'react-router-dom'

import classes from './nav.module.css'
import { useTheme } from './ThemeContext'

export const Nav = () => {
  const { isDarkMode, toggleTheme } = useTheme()

  return (
    <nav className={classes.nav}>
      <ul className={classes.list}>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/about">About</Link>
        </li>
      </ul>
      <button
        className={`${classes.button} dark-mode-button`}
        onClick={toggleTheme}
        aria-label="Toggle dark mode"
      >
        <FontAwesomeIcon icon={isDarkMode ? faMoon : faSun} size="lg" />
      </button>
    </nav>
  )
}
