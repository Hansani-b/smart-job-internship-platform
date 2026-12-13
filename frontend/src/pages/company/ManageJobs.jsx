
import { useEffect, useState } from 'react'
import {
  BriefcaseBusiness,
  MapPin,
  CalendarDays,
  Trash2,
  RefreshCw,
} from 'lucide-react'
import api from '../../services/api'

function ManageJobs() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [deletingId, setDeletingId] = useState(null)

  const fetchJobs = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await api.get('/jobs/my')
      setJobs(response.data)
    } catch (err) {
      setError(
        typeof err.response?.data === 'string'
          ? err.response.data
          : 'Failed to load your jobs.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchJobs()
  }, [])

  const handleDelete = async (jobId) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this job?'
    )

    if (!confirmed) return

    try {
      setDeletingId(jobId)
      setError('')
      setMessage('')

      await api.delete(`/jobs/${jobId}`)

      setJobs((previousJobs) =>
        previousJobs.filter((job) => job.id !== jobId)
      )

      setMessage('Job deleted successfully!')
    } catch (err) {
      setError(
        typeof err.response?.data === 'string'
          ? err.response.data
          : 'Failed to delete job.'
      )
    } finally {
      setDeletingId(null)
    }
  }

  const getStatusStyle = (status) => {
    switch (status) {
      case 'PUBLISHED':
        return 'bg-green-100 text-green-700'
      case 'PENDING_APPROVAL':
        return 'bg-yellow-100 text-yellow-700'
      case 'REJECTED':
        return 'bg-red-100 text-red-700'
      default:
        return 'bg-slate-100 text-slate-700'
    }
  }

  const formatStatus = (status) => {
    if (status === 'PENDING_APPROVAL') return 'Pending Approval'
    return status?.replaceAll('_', ' ') || 'Unknown'
  }

  const totalJobs = jobs.length
  const publishedJobs = jobs.filter(
    (job) => job.status === 'PUBLISHED'
  ).length
  const pendingJobs = jobs.filter(
    (job) => job.status === 'PENDING_APPROVAL'
  ).length

  if (loading) {
    return (
      <div className="p-8 text-center text-slate-600">
        Loading your jobs...
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="mx-auto max-w-6xl">

        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Manage Jobs
            </h1>
            <p className="mt-2 text-slate-500">
              View and manage your job postings.
            </p>
          </div>

          <button
            onClick={fetchJobs}
            className="flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <RefreshCw size={17} />
            Refresh
          </button>
        </div>

        {message && (
          <div className="mb-5 rounded-lg bg-green-50 p-4 text-sm text-green-700">
            {message}
          </div>
        )}

        {error && (
          <div className="mb-5 rounded-lg bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Total Jobs</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-800">
              {totalJobs}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Published Jobs</p>
            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {publishedJobs}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Pending Approval</p>
            <h2 className="mt-2 text-3xl font-bold text-yellow-600">
              {pendingJobs}
            </h2>
          </div>
        </div>

        {jobs.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center shadow-sm">
            <BriefcaseBusiness
              size={42}
              className="mx-auto mb-3 text-slate-400"
            />
            <h2 className="text-lg font-semibold text-slate-700">
              No Jobs Posted Yet
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Your job postings will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="rounded-xl bg-white p-6 shadow-sm"
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="text-xl font-semibold text-slate-800">
                        {job.title}
                      </h2>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(job.status)}`}
                      >
                        {formatStatus(job.status)}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-500">
                      <span className="flex items-center gap-2">
                        <MapPin size={16} />
                        {job.location || 'Not specified'}
                      </span>

                      <span className="flex items-center gap-2">
                        <BriefcaseBusiness size={16} />
                        {job.jobType}
                      </span>

                      <span>
                        Salary: {job.salary != null
                          ? `LKR ${Number(job.salary).toLocaleString()}`
                          : 'Negotiable'}
                      </span>

                      <span className="flex items-center gap-2">
                        <CalendarDays size={16} />
                        Deadline: {job.deadline || 'Not specified'}
                      </span>
                    </div>

                    <p className="mt-4 whitespace-pre-line text-sm leading-6 text-slate-600">
                      {job.description}
                    </p>
                  </div>

                  <div className="flex shrink-0">
                    <button
                      onClick={() => handleDelete(job.id)}
                      disabled={deletingId === job.id}
                      className="flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                    >
                      <Trash2 size={16} />
                      {deletingId === job.id ? 'Deleting...' : 'Delete'}
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  )
}

export default ManageJobs
