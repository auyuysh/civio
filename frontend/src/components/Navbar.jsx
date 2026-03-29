import React from 'react'
import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h1>Civio</h1>
      </div>
      <div className="navbar-actions">
        <button className="btn btn-login">Login</button>
        <button className="btn btn-register">Register</button>
      </div>
    </nav>
  )
}

export default Navbar
