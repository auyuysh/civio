import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { LoginModal, RegisterModal } from './auth/AuthModal'
import './Navbar.css'

function Navbar() {
  const { user, logout } = useAuth()
  const [showLogin, setShowLogin] = useState(false)
  const [showRegister, setShowRegister] = useState(false)

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h1>Civio</h1>
      </div>
      <div className="navbar-actions">
        {user ? (
          <>
            <span className="username">{user.username}</span>
            <button className="btn btn-logout" onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <button className="btn btn-login" onClick={() => setShowLogin(true)}>Login</button>
            <button className="btn btn-register" onClick={() => setShowRegister(true)}>Register</button>
          </>
        )}
      </div>
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
      {showRegister && <RegisterModal onClose={() => setShowRegister(false)} />}
    </nav>
  )
}

export default Navbar
