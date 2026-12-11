
import { useEffect, useState } from 'react'
import { CheckCircle, XCircle, BriefcaseBusiness, MapPin, CalendarDays } from 'lucide-react'
import api from '../../services/api'

function AdminJobPosts() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [processingId, setProcessingId] = useState(null)

  const fetchPendingJobs = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await api.get('/admin/jobs/pending')
      setJobs(response.data)
    } catch (err) {
      setError(err.response?.data || 'Failed to load pending jobs.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPendingJobs()
  }, [])

  const handleJobAction = async (jobId, action) => {
    const actionText = action === 'approve' ? 'approve' : 'reject'

    if (!window.confirm(`Are you sure you want to ${actionText} this job?`)) {
      return
    }

    try {
      setProcessingId(jobId)
      setError('')
      setMessage('')

      await api.put(`/admin/jobs/${jobId}/${action}`)

      setJobs((previousJobs) =>
        previousJobs.filter((job) => job.id !== jobId)
      )

      setMessage(
        action === 'approve'
          ? 'Job approved successfully!'
          : 'Job rejected successfully!'
      )
    } catch (err) {
      setError(err.response?.data || `Failed to ${actionText} job.`)
    } finally {
      setProcessingId(null)
    }
  }

  if (loading) {
    return (
      <div className="p-6 text-gray-600">
        Loading pending job posts...
      </div>
    )
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Job Posts Management
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Review and manage job posts submitted by companies.
        </p>
      </div>

      {message && (
        <div className="mb-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">
          {message}
        </div>
      )}

      {error && (
        <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {typeof error === 'string' ? error : 'Something went wrong.'}
        </div>
      )}

      <div className="mb-5 rounded-xl border bg-white p-4">
        <p className="text-sm text-gray-500">Pending Approval</p>
        <p className="mt-1 text-2xl font-bold text-gray-800">
          {jobs.length}
        </p>
      </div>

      {jobs.length === 0 ? (
        <div className="rounded-xl border bg-white p-10 text-center">
          <BriefcaseBusiness className="mx-auto mb-3 text-gray-400" size={40} />
          <h2 className="text-lg font-semibold text-gray-700">
            No Pending Job Posts
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            There are no job posts waiting for approval.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="rounded-xl border bg-white p-5 shadow-sm"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row">
                <div className="flex-1">
                  <h2 className="text-lg font-semibold text-gray-800">
                    {job.title}
                  </h2>

                  <p className="mt-1 text-sm font-medium text-indigo-600">
                    {job.companyName}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <MapPin size={15} />
                      {job.location || 'Not specified'}
                    </span>

                    <span>{job.jobType || 'Not specified'}</span>

                    <span>{job.salary || 'Negotiable'}</span>

                    <span className="flex items-center gap-1">
                      <CalendarDays size={15} />
                      {job.deadline || 'No deadline'}
                    </span>
                  </div>

                  <p className="mt-4 whitespace-pre-line text-sm leading-6 text-gray-600">
                    {job.description}
                  </p>

                  <span className="mt-4 inline-block rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-700">
                    {job.status}
                  </span>
                </div>

                <div className="flex shrink-0 gap-2 sm:flex-col">
                  <button
                    onClick={() => handleJobAction(job.id, 'approve')}
                    disabled={processingId === job.id}
                    className="flex items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50"
                  >
                    <CheckCircle size={16} />
                    Approve
                  </button>

                  <button
                    onClick={() => handleJobAction(job.id, 'reject')}
                    disabled={processingId === job.id}
                    className="flex items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
                  >
                    <XCircle size={16} />
                    Reject
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default AdminJobPosts
