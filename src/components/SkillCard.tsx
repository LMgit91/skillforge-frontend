import React from 'react'
import { Skill } from '../api/types'
import { Link } from 'react-router-dom'

export default function SkillCard({ skill }: { skill: Skill }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-semibold">{skill.title}</h3>
          <p className="text-sm text-slate-500">{skill.description}</p>
        </div>
        <div className="text-sm">{skill.progress}%</div>
      </div>
      <div className="mt-3 flex justify-end">
        <Link to={`/skills/${skill.id}`} className="text-indigo-600">Open</Link>
      </div>
    </div>
  )
}