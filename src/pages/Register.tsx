import React, { useState } from 'react'
import api from '../api/client'
import { setToken } from '../api/auth'
import { useNavigate } from 'react-router-dom'

export default function Register() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const navigate = useNavigate()

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const res = await api.post('/auth/register', { email, password })
      setToken(res.data.token)
      navigate('/')
    } catch (e: any) {
      setErr(e.response?.data?.error || 'Registration failed')
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Register</h2>
      {err && <div className="text-red-600 mb-3">{err}</div>}
      <form onSubmit={submit} className="flex flex-col gap-3">
        <input className="border p-2" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <input type="password" className="border p-2" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        <button className="bg-indigo-600 text-white px-3 py-2 rounded">Register</button>
      </form>
    </div>
  )
}