import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  return (
    <div className="app">

    {/* Code for NavBar */}
      <nav className="navBar">
        <ul className="navLinks">
          <li>Home</li>
          <li>About</li>
          <li>Project</li>
          <li>Contact</li>
        </ul>
      </nav>

    {/* Code for main Section  */}
    <section className="main">
      <div className="heroText"></div>
     <h1>Victoria</h1>
      <p>Aspiring Web Developer || Digital Marketing</p>
    </section>

      </div>
      
  )
}

export default App
