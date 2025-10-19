import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { clearToken, getToken } from '../api/auth'

export default function Nav() {
  const navigate = useNavigate()
  const token = getToken()

  const logout = () => {
    clearToken()
    navigate('/login')
  }

  return (
    <nav className="bg-white shadow">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-bold text-lg">SkillForge</Link>
        <div className="flex gap-3">
          {token ? (
            <>
              <Link to="/add-skill" className="px-3 py-1 border rounded">Add Skill</Link>
              <button onClick={logout} className="px-3 py-1 border rounded">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-3 py-1 border rounded">Login</Link>
              <Link to="/register" className="px-3 py-1 border rounded">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}