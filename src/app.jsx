import React from 'react'
import { Route, Routes } from 'react-router-dom'

import classes from './app.module.css'
import { About } from './about'
import { Home } from './home'
import { Nav } from './nav'

export const App = () => {
  return (
    <div className={classes.app}>
      <Nav />
      <Routes>
        <Route path="/about" element={<About />} />
        <Route path="/" element={<Home />} />
      </Routes>
    </div>
  )
}
