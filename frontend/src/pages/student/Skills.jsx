
import { useEffect, useState } from 'react'
import { Plus, Trash2, Code2 } from 'lucide-react'
import api from '../../services/api'

function Skills() {
  const [skills, setSkills] = useState([])
  const [skillName, setSkillName] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetchSkills()
  }, [])

  const fetchSkills = async () => {
    try {
      const response = await api.get('/students/skills')
      setSkills(response.data)
    } catch (err) {
      setError('Unable to load skills.')
    } finally {
      setLoading(false)
    }
  }

  const handleAddSkill = async (e) => {
    e.preventDefault()

    if (!skillName.trim()) return

    try {
      await api.post('/students/skills', null, {
        params: { skillName: skillName.trim() },
      })

      setSkillName('')
      setMessage('Skill added successfully!')
      setError('')
      fetchSkills()
    } catch (err) {
      setError('Unable to add skill.')
      setMessage('')
    }
  }

  const handleDeleteSkill = async (skillId) => {
    try {
      await api.delete(`/students/skills/${skillId}`)

      setSkills((previousSkills) =>
        previousSkills.filter((skill) => skill.id !== skillId)
      )

      setMessage('Skill deleted successfully!')
      setError('')
    } catch (err) {
      setError('Unable to delete skill.')
      setMessage('')
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">My Skills</h1>
        <p className="text-slate-500 mt-2">
          Add and manage your technical skills.
        </p>
      </div>

      <div className="max-w-4xl bg-white rounded-2xl shadow-sm p-8">
        <form
          onSubmit={handleAddSkill}
          className="flex flex-col sm:flex-row gap-3"
        >
          <input
            type="text"
            value={skillName}
            onChange={(e) => setSkillName(e.target.value)}
            placeholder="Enter a skill (e.g. React, Java, MySQL)"
            className="flex-1 border border-slate-300 rounded-lg px-4 py-3"
            required
          />

          <button
            type="submit"
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
          >
            <Plus size={18} />
            Add Skill
          </button>
        </form>

        {message && (
          <p className="text-green-600 text-sm mt-5">{message}</p>
        )}

        {error && (
          <p className="text-red-600 text-sm mt-5">{error}</p>
        )}

        <div className="mt-8">
          <h2 className="text-xl font-semibold text-slate-800 mb-5">
            My Technical Skills
          </h2>

          {loading ? (
            <p className="text-slate-500">Loading skills...</p>
          ) : skills.length === 0 ? (
            <p className="text-slate-500">No skills added yet.</p>
          ) : (
            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <div
                  key={skill.id}
                  className="flex items-center gap-3 bg-blue-50 text-blue-700 px-4 py-3 rounded-lg"
                >
                  <Code2 size={18} />

                  <span className="font-medium">
                    {skill.skillName}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleDeleteSkill(skill.id)}
                    className="text-red-500 hover:text-red-700"
                    title="Delete skill"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Skills
