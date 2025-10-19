import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../api/client'
import { Skill, ProgressLog } from '../api/types'

export default function SkillDetail() {
  const { id } = useParams()
  const [skill, setSkill] = useState<Skill | null>(null)
  const [logs, setLogs] = useState<ProgressLog[]>([])

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get(`/skills/${id}`)
        setSkill(res.data.skill)
        setLogs(res.data.logs || [])
      } catch (e) { console.error(e) }
    }
    load()
  }, [id])

  return (
    <div>
      {!skill ? <div>Loading...</div> : (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">{skill.title} — {skill.progress}%</h2>
          <p className="text-slate-600">{skill.description}</p>
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-2">Progress Logs</h3>
            {logs.length === 0 ? <div className="text-slate-500">No logs yet</div> : (
              <ul className="space-y-2">
                {logs.map(l => (
                  <li key={l.id} className="border rounded p-2">
                    <div className="text-sm text-slate-500">{new Date(l.createdAt).toLocaleString()}</div>
                    <div>{l.note}</div>
                    <div className="text-xs text-slate-600">+{l.percent}%</div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  )
}