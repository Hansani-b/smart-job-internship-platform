
import { useEffect, useState } from 'react'
import {
  Plus,
  FolderKanban,
  ExternalLink,
  Pencil,
  X,
  Trash2,
} from 'lucide-react'
import api from '../../services/api'

function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const [projectTitle, setProjectTitle] = useState('')
  const [projectDescription, setProjectDescription] = useState('')
  const [projectTechnologies, setProjectTechnologies] = useState('')
  const [projectUrl, setProjectUrl] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [currentlyWorking, setCurrentlyWorking] = useState(false)

  const [editingProjectId, setEditingProjectId] = useState(null)
  const [isEditing, setIsEditing] = useState(false)

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    try {
      const response = await api.get('/students/projects')
      setProjects(response.data)
      setError('')
    } catch (err) {
      setError('Unable to load projects.')
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setProjectTitle('')
    setProjectDescription('')
    setProjectTechnologies('')
    setProjectUrl('')
    setStartDate('')
    setEndDate('')
    setCurrentlyWorking(false)
    setEditingProjectId(null)
    setIsEditing(false)
  }

  const handleEditProject = (project) => {
    setEditingProjectId(project.id)
    setIsEditing(true)

    setProjectTitle(project.title || '')
    setProjectDescription(project.description || '')
    setProjectTechnologies(project.technologies || '')
    setProjectUrl(project.projectUrl || '')
    setStartDate(project.startDate || '')
    setEndDate(project.endDate || '')
    setCurrentlyWorking(project.currentlyWorking || false)

    setMessage('')
    setError('')

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  const handleCancelEdit = () => {
    resetForm()
    setError('')
    setMessage('')
  }

  const handleAddProject = async (e) => {
    e.preventDefault()

    if (!projectTitle.trim()) {
      setError('Please enter a project title.')
      return
    }

    if (startDate && endDate && !currentlyWorking && endDate < startDate) {
      setError('End date cannot be before start date.')
      return
    }

    try {
      await api.post('/students/projects', {
        title: projectTitle.trim(),
        description: projectDescription.trim(),
        technologies: projectTechnologies.trim(),
        projectUrl: projectUrl.trim(),
        startDate: startDate || null,
        endDate: currentlyWorking ? null : endDate || null,
        currentlyWorking: currentlyWorking,
      })

      setMessage('Project added successfully!')
      setError('')
      resetForm()

      await fetchProjects()
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.response?.data ||
        'Unable to add project. Please try again.'
      )
      setMessage('')
    }
  }

  const handleUpdateProject = async (e) => {
    e.preventDefault()

    if (!projectTitle.trim()) {
      setError('Please enter a project title.')
      return
    }

    if (startDate && endDate && !currentlyWorking && endDate < startDate) {
      setError('End date cannot be before start date.')
      return
    }

    try {
      await api.put(`/students/projects/${editingProjectId}`, {
        title: projectTitle.trim(),
        description: projectDescription.trim(),
        technologies: projectTechnologies.trim(),
        projectUrl: projectUrl.trim(),
        startDate: startDate || null,
        endDate: currentlyWorking ? null : endDate || null,
        currentlyWorking: currentlyWorking,
      })

      setMessage('Project updated successfully!')
      setError('')
      resetForm()

      await fetchProjects()
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.response?.data ||
        'Unable to update project.'
      )
      setMessage('')
    }
  }

  const handleDeleteProject = async (projectId) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this project?'
    )

    if (!confirmed) return

    try {
      await api.delete(`/students/projects/${projectId}`)

      setProjects((prevProjects) =>
        prevProjects.filter((project) => project.id !== projectId)
      )

      setMessage('Project deleted successfully!')
      setError('')

      if (editingProjectId === projectId) {
        resetForm()
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.response?.data ||
        'Unable to delete project.'
      )
      setMessage('')
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-10">

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          My Projects
        </h1>

        <p className="text-slate-500 mt-2">
          Add and manage your academic and personal projects.
        </p>
      </div>

      <div className="max-w-4xl bg-white rounded-2xl shadow-sm p-8">

        <h2 className="text-xl font-semibold text-slate-800 mb-5">
          {isEditing ? 'Edit Project' : 'Add New Project'}
        </h2>

        <form
          onSubmit={isEditing ? handleUpdateProject : handleAddProject}
          className="space-y-4 mb-8"
        >

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Project Title
            </label>

            <input
              type="text"
              value={projectTitle}
              onChange={(e) => setProjectTitle(e.target.value)}
              placeholder="Enter project title"
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Description
            </label>

            <textarea
              value={projectDescription}
              onChange={(e) => setProjectDescription(e.target.value)}
              placeholder="Describe your project"
              rows="4"
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Technologies
            </label>

            <input
              type="text"
              value={projectTechnologies}
              onChange={(e) => setProjectTechnologies(e.target.value)}
              placeholder="React, Java, Spring Boot, MySQL"
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Project URL
            </label>

            <input
              type="url"
              value={projectUrl}
              onChange={(e) => setProjectUrl(e.target.value)}
              placeholder="https://github.com/username/project"
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Start Date
              </label>

              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-4 py-3"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                End Date
              </label>

              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                disabled={currentlyWorking}
                className="w-full border border-slate-300 rounded-lg px-4 py-3 disabled:bg-slate-100"
              />
            </div>

          </div>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={currentlyWorking}
              onChange={(e) => setCurrentlyWorking(e.target.checked)}
            />

            <span className="text-sm text-slate-700">
              Currently working on this project
            </span>
          </label>

          <div className="flex flex-wrap gap-3">

            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
            >
              {isEditing ? (
                'Update Project'
              ) : (
                <>
                  <Plus size={18} />
                  Add Project
                </>
              )}
            </button>

            {isEditing && (
              <button
                type="button"
                onClick={handleCancelEdit}
                className="flex items-center justify-center gap-2 bg-slate-500 hover:bg-slate-600 text-white px-6 py-3 rounded-lg font-semibold"
              >
                <X size={18} />
                Cancel
              </button>
            )}

          </div>

        </form>

        {message && (
          <p className="text-green-600 text-sm mb-5">
            {message}
          </p>
        )}

        {error && (
          <p className="text-red-600 text-sm mb-5">
            {String(error)}
          </p>
        )}

        <div className="border-t border-slate-200 pt-6">

          <h2 className="text-xl font-semibold text-slate-800 mb-5">
            My Projects
          </h2>

          {loading ? (
            <p className="text-slate-500">
              Loading projects...
            </p>
          ) : projects.length === 0 ? (
            <p className="text-slate-500">
              No projects added yet.
            </p>
          ) : (
            <div className="space-y-4">

              {projects.map((project) => (
                <div
                  key={project.id}
                  className="border border-slate-200 rounded-xl p-5 hover:shadow-sm transition"
                >

                  <div className="flex items-start gap-3">

                    <FolderKanban
                      size={22}
                      className="text-blue-600 mt-1"
                    />

                    <div className="flex-1">

                      <h3 className="font-semibold text-lg text-slate-800">
                        {project.title}
                      </h3>

                      {project.description && (
                        <p className="text-slate-600 mt-2 whitespace-pre-wrap">
                          {project.description}
                        </p>
                      )}

                      {project.technologies && (
                        <p className="text-sm text-blue-700 mt-3">
                          <strong>Technologies:</strong> {project.technologies}
                        </p>
                      )}

                      {(project.startDate || project.endDate) && (
                        <p className="text-sm text-slate-500 mt-2">
                          {project.startDate || 'Start date not specified'}
                          {' - '}
                          {project.currentlyWorking
                            ? 'Present'
                            : project.endDate || 'Not specified'}
                        </p>
                      )}

                      {project.projectUrl && (
                        <a
                          href={project.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-blue-600 hover:underline text-sm mt-3"
                        >
                          View Project
                          <ExternalLink size={15} />
                        </a>
                      )}

                      {project.currentlyWorking && (
                        <span className="inline-block bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full mt-3">
                          Currently Working
                        </span>
                      )}

                      <div className="flex flex-wrap gap-3 mt-4">

                        <button
                          type="button"
                          onClick={() => handleEditProject(project)}
                          className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg text-sm font-medium"
                        >
                          <Pencil size={16} />
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteProject(project.id)}
                          className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
                        >
                          <Trash2 size={16} />
                          Delete
                        </button>

                      </div>

                    </div>
                  </div>

                </div>
              ))}

            </div>
          )}

        </div>

      </div>
    </div>
  )
}

export default Projects
