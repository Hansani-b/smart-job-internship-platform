
import { useEffect, useState } from 'react'
import {
  CalendarDays,
  Clock,
  Video,
  Building2,
  BriefcaseBusiness,
  ExternalLink,
  RefreshCw,
  CalendarCheck,
} from 'lucide-react'
import api from '../../services/api'

function Interviews() {
  const [interviews, setInterviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [warning, setWarning] = useState('')

  const fetchInterviews = async () => {
    try {
      setLoading(true)
      setError('')
      setWarning('')

      // Get logged-in student's applications
      const applicationsResponse = await api.get('/applications/my')
      const applications = Array.isArray(applicationsResponse.data)
        ? applicationsResponse.data
        : []

      // Find interviews for each application
      const results = await Promise.all(
        applications.map(async (application) => {
          try {
            const response = await api.get(
              `/interviews/application/${application.id}`
            )

            return response.data
          } catch (err) {
            // 404 means this application has no interview
            if (err.response?.status === 404) {
              return null
            }

            return { fetchError: true }
          }
        })
      )

      const validInterviews = results.filter(
        (item) => item && !item.fetchError
      )

      const hasErrors = results.some((item) => item?.fetchError)

      setInterviews(validInterviews)

      if (hasErrors) {
        setWarning('Some interview details could not be loaded.')
      }
    } catch (err) {
      console.error('Error fetching interviews:', err)

      setError(
        err.response?.data?.message ||
        (typeof err.response?.data === 'string'
          ? err.response.data
          : 'Unable to load interviews. Please try again.')
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchInterviews()
  }, [])

  const formatDate = (date) => {
    if (!date) return 'Date not available'

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) {
      return date
    }

    return parsedDate.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  const formatTime = (date) => {
    if (!date) return ''

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) {
      return ''
    }

    return parsedDate.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              My Interviews
            </h1>
            <p className="mt-2 text-gray-500">
              View your scheduled job interviews and meeting details.
            </p>
          </div>

          <button
            onClick={fetchInterviews}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-50"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {/* Interview count */}
        <div className="mb-6 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-purple-100 p-3 text-purple-600">
              <CalendarCheck size={25} />
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Scheduled Interviews
              </p>
              <h2 className="text-2xl font-bold text-gray-800">
                {interviews.length}
              </h2>
            </div>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="rounded-xl bg-white p-10 text-center shadow-sm">
            <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-4 border-purple-200 border-t-purple-600"></div>
            <p className="text-gray-500">Loading interviews...</p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">
            <p className="font-medium">{error}</p>
            <button
              onClick={fetchInterviews}
              className="mt-3 text-sm font-semibold underline"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Partial warning */}
        {!loading && !error && warning && (
          <div className="mb-4 rounded-lg border border-yellow-200 bg-yellow-50 p-3 text-sm text-yellow-800">
            {warning}
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && interviews.length === 0 && (
          <div className="rounded-xl border border-gray-200 bg-white px-6 py-14 text-center shadow-sm">
            <CalendarDays
              size={48}
              className="mx-auto mb-4 text-gray-300"
            />

            <h2 className="text-xl font-semibold text-gray-700">
              No Interviews Scheduled
            </h2>

            <p className="mx-auto mt-2 max-w-md text-gray-500">
              You don't have any scheduled interviews yet.
              When a company schedules an interview for your application,
              the details will appear here.
            </p>
          </div>
        )}

        {/* Interview cards */}
        {!loading && !error && interviews.length > 0 && (
          <div className="grid gap-5 md:grid-cols-2">
            {interviews.map((interview) => (
              <div
                key={interview.id}
                className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-purple-100 p-3 text-purple-600">
                      <CalendarDays size={23} />
                    </div>

                    <div>
                      <h2 className="font-bold text-gray-800">
                        {interview.jobTitle || 'Job Interview'}
                      </h2>
                      <p className="text-sm text-gray-500">
                        {interview.companyName || 'Company'}
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                    Scheduled
                  </span>
                </div>

                <div className="space-y-4 border-t border-gray-100 pt-5">

                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <CalendarDays size={18} className="text-gray-400" />
                    <span>
                      {formatDate(interview.interviewDate)}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Clock size={18} className="text-gray-400" />
                    <span>
                      {formatTime(interview.interviewDate) || 'Time not specified'}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Video size={18} className="text-gray-400" />
                    <span>
                      {interview.interviewType || 'Not specified'}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Building2 size={18} className="text-gray-400" />
                    <span>
                      {interview.studentName || 'Student'}
                    </span>
                  </div>

                  {interview.notes && (
                    <div className="rounded-lg bg-gray-50 p-3">
                      <p className="mb-1 text-xs font-semibold uppercase text-gray-500">
                        Interview Notes
                      </p>
                      <p className="text-sm text-gray-700">
                        {interview.notes}
                      </p>
                    </div>
                  )}

                  {interview.meetingLink && (
                    <a
                      href={interview.meetingLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-purple-600 px-4 py-3 font-medium text-white transition hover:bg-purple-700"
                    >
                      <Video size={18} />
                      Join Interview
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Interviews
