
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import {
  Building2,
  CalendarDays,
  Eye,
  RefreshCw,
  FileText,
} from 'lucide-react'

import api from '../../services/api'

function MyApplications() {
  const navigate = useNavigate()

  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchApplications = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await api.get('/applications/my')

      setApplications(
        Array.isArray(response.data) ? response.data : []
      )
    } catch (err) {
      console.error('Error fetching applications:', err)

      setError(
        typeof err.response?.data === 'string'
          ? err.response.data
          : 'Unable to load applications. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchApplications()
  }, [])

  // Format application date
  const formatDate = (date) => {
    if (!date) return 'Date not available'

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) {
      return date
    }

    return parsedDate.toLocaleDateString('en-US', {
      year: 'short',
      month: 'short',
      day: '2-digit',
    })
  }

  // Normalize status values
  const getStatus = (status) => {
    if (!status) return 'Pending'

    const normalized = String(status)
      .toLowerCase()
      .replaceAll('_', ' ')

    return normalized.replace(/\b\w/g, (char) =>
      char.toUpperCase()
    )
  }

  // Status styles
  const getStatusStyle = (status) => {
    const normalized = String(status || '')
      .toLowerCase()
      .replaceAll('_', ' ')

    if (normalized === 'shortlisted') {
      return 'bg-green-100 text-green-700'
    }

    if (normalized === 'rejected') {
      return 'bg-red-100 text-red-700'
    }

    if (normalized === 'accepted') {
      return 'bg-blue-100 text-blue-700'
    }

    return 'bg-yellow-100 text-yellow-700'
  }

  // Dashboard statistics
  const totalApplications = applications.length

  const shortlistedCount = applications.filter(
    (application) =>
      String(application.status).toLowerCase() === 'shortlisted'
  ).length

  const pendingCount = applications.filter(
    (application) =>
      String(application.status).toLowerCase() === 'pending'
  ).length

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              My Applications
            </h1>

            <p className="mt-2 text-slate-500">
              Track and manage your job applications.
            </p>
          </div>

          <button
            onClick={fetchApplications}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-3">

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">
              Total Applications
            </p>

            <h2 className="mt-2 text-3xl font-bold text-slate-800">
              {String(totalApplications).padStart(2, '0')}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">
              Shortlisted
            </p>

            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {String(shortlistedCount).padStart(2, '0')}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">
              Pending
            </p>

            <h2 className="mt-2 text-3xl font-bold text-yellow-600">
              {String(pendingCount).padStart(2, '0')}
            </h2>
          </div>

        </div>

        {/* Loading */}
        {loading && (
          <div className="rounded-xl bg-white p-10 text-center shadow-sm">
            <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600"></div>

            <p className="text-slate-500">
              Loading your applications...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">
            <p className="font-medium">{error}</p>

            <button
              onClick={fetchApplications}
              className="mt-3 text-sm font-semibold underline"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && applications.length === 0 && (
          <div className="rounded-xl border border-slate-200 bg-white px-6 py-14 text-center shadow-sm">
            <FileText
              size={48}
              className="mx-auto mb-4 text-slate-300"
            />

            <h2 className="text-xl font-semibold text-slate-700">
              No Applications Yet
            </h2>

            <p className="mx-auto mt-2 max-w-md text-slate-500">
              You haven't applied for any jobs yet.
              Explore available opportunities and submit your first application.
            </p>

            <button
              onClick={() => navigate('/student/jobs')}
              className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700"
            >
              Find Jobs
            </button>
          </div>
        )}

        {/* Applications List */}
        {!loading && !error && applications.length > 0 && (
          <div className="space-y-5">
            {applications.map((application) => (
              <div
                key={application.id}
                className="rounded-xl bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

                  {/* Application Details */}
                  <div>
                    <h2 className="text-xl font-semibold text-slate-800">
                      {application.jobTitle || 'Job Title Not Available'}
                    </h2>

                    <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-500">

                      <span className="flex items-center gap-2">
                        <Building2 size={16} />
                        {application.companyName || 'Company Not Available'}
                      </span>

                      <span className="flex items-center gap-2">
                        <CalendarDays size={16} />
                        Applied: {formatDate(application.appliedAt)}
                      </span>

                    </div>
                  </div>

                  {/* Status and View */}
                  <div className="flex flex-wrap items-center gap-4">

                    <span
                      className={`rounded-full px-4 py-2 text-sm font-medium ${getStatusStyle(application.status)}`}
                    >
                      {getStatus(application.status)}
                    </span>

                    <button
                      onClick={() =>
                        navigate(`/student/jobs/${application.jobId}`)
                      }
                      className="flex items-center gap-2 font-medium text-blue-600 hover:text-blue-800"
                    >
                      <Eye size={18} />
                      View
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

export default MyApplications
