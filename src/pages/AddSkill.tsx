import React, { useState } from 'react'
import api from '../api/client'
import { useNavigate } from 'react-router-dom'

export default function AddSkill() {
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [err, setErr] = useState('')
  const navigate = useNavigate()

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await api.post('/skills', { title, description: desc })
      navigate('/')
    } catch (e: any) {
      setErr(e.response?.data?.error || 'Failed to add')
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Add Skill</h2>
      {err && <div className="text-red-600 mb-3">{err}</div>}
      <form onSubmit={submit} className="flex flex-col gap-3">
        <input className="border p-2" placeholder="Skill title" value={title} onChange={(e)=>setTitle(e.target.value)} />
        <textarea className="border p-2" placeholder="Description" value={desc} onChange={(e)=>setDesc(e.target.value)} />
        <button className="bg-emerald-600 text-white px-3 py-2 rounded">Add</button>
      </form>
    </div>
  )
}