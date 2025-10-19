import React, { useEffect, useState } from 'react'
import api from '../api/client'
import SkillCard from '../components/SkillCard'
import { Skill } from '../api/types'

export default function Dashboard() {
  const [skills, setSkills] = useState<Skill[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/skills')
        setSkills(res.data.skills)
      } catch (e) {
        console.error(e)
      } finally { setLoading(false) }
    }
    load()
  }, [])

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Your Skills</h2>
      </div>

      {loading ? <div>Loading...</div> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {skills.map(s => <SkillCard key={s.id} skill={s} />)}
        </div>
      )}
    </div>
  )
}