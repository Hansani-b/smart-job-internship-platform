
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  Building2,
  MapPin,
  Briefcase,
  CalendarDays,
  ArrowLeft,
  CheckCircle,
  Clock,
} from 'lucide-react'
import api from '../../services/api'

function JobDetails() {
  const { jobId } = useParams()
  const navigate = useNavigate()

  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [applying, setApplying] = useState(false)
  const [message, setMessage] = useState('')
  const [alreadyApplied, setAlreadyApplied] = useState(false)

  useEffect(() => {
    const fetchJobDetails = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await api.get(`/jobs/${jobId}`)
        setJob(response.data)

        try {
          const applicationsResponse = await api.get('/applications/my')
          const applications = applicationsResponse.data

          setAlreadyApplied(
            applications.some(
              (application) => String(application.jobId) === String(jobId)
            )
          )
        } catch (applicationError) {
          console.error('Could not check applications:', applicationError)
        }
      } catch (err) {
        console.error('Error fetching job:', err)
        setError('Unable to load job details. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchJobDetails()
  }, [jobId])

  const handleApply = async () => {
    try {
      setApplying(true)
      setMessage('')

      await api.post(`/applications/job/${jobId}`)

      setAlreadyApplied(true)
      setMessage('Your application has been submitted successfully!')
    } catch (err) {
      console.error('Application error:', err)

      const errorMessage =
        typeof err.response?.data === 'string'
          ? err.response.data
          : 'Unable to submit your application. Please try again.'

      setMessage(errorMessage)
    } finally {
      setApplying(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center">
        <p className="text-slate-600 text-lg">Loading job details...</p>
      </div>
    )
  }

  if (error || !job) {
    return (
      <div className="min-h-screen bg-slate-100 p-6 flex flex-col items-center justify-center">
        <p className="text-red-600 mb-5">
          {error || 'Job not found.'}
        </p>
        <button
          onClick={() => navigate('/student/jobs')}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Back to Find Jobs
        </button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-10">

      <button
        onClick={() => navigate('/student/jobs')}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6 font-medium"
      >
        <ArrowLeft size={18} />
        Back to Find Jobs
      </button>

      <div className="bg-white rounded-2xl shadow-sm p-8 mb-6">

        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
          {job.jobType || 'Job'}
        </span>

        <h1 className="text-3xl font-bold text-slate-800 mt-5">
          {job.title}
        </h1>

        <p className="text-slate-500 flex items-center gap-2 mt-3">
          <Building2 size={18} />
          {job.companyName || 'Company'}
        </p>

        <div className="flex flex-wrap gap-5 mt-6 text-sm text-slate-500">

          <span className="flex items-center gap-2">
            <MapPin size={17} />
            {job.location || 'Not specified'}
          </span>

          <span className="flex items-center gap-2">
            <Briefcase size={17} />
            {job.jobType || 'Not specified'}
          </span>

          <span className="flex items-center gap-2">
            <Clock size={17} />
            {job.salary || 'Negotiable'}
          </span>

          <span className="flex items-center gap-2">
            <CalendarDays size={17} />
            Deadline: {job.deadline || 'Not specified'}
          </span>

        </div>

        {message && (
          <div className="mt-6 p-4 rounded-lg bg-blue-50 text-blue-700">
            {message}
          </div>
        )}

        <button
          onClick={handleApply}
          disabled={applying || alreadyApplied || job.status !== 'PUBLISHED'}
          className="mt-8 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 disabled:cursor-not-allowed text-white px-8 py-3 rounded-lg font-semibold"
        >
          {applying
            ? 'Applying...'
            : alreadyApplied
              ? 'Already Applied'
              : job.status !== 'PUBLISHED'
                ? 'Applications Closed'
                : 'Apply Now'}
        </button>

      </div>

      <div className="bg-white rounded-2xl shadow-sm p-8 mb-6">
        <h2 className="text-xl font-bold text-slate-800 mb-4">
          Job Description
        </h2>

        <p className="text-slate-600 leading-7 whitespace-pre-line">
          {job.description || 'No job description available.'}
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-8">
        <h2 className="text-xl font-bold text-slate-800 mb-4">
          Job Information
        </h2>

        <div className="space-y-4 text-slate-600">

          <p className="flex items-center gap-3">
            <Building2 size={18} className="text-blue-600" />
            <span>
              <strong>Company:</strong> {job.companyName || 'Not specified'}
            </span>
          </p>

          <p className="flex items-center gap-3">
            <MapPin size={18} className="text-blue-600" />
            <span>
              <strong>Location:</strong> {job.location || 'Not specified'}
            </span>
          </p>

          <p className="flex items-center gap-3">
            <Briefcase size={18} className="text-blue-600" />
            <span>
              <strong>Job Type:</strong> {job.jobType || 'Not specified'}
            </span>
          </p>

          <p className="flex items-center gap-3">
            <CheckCircle size={18} className="text-blue-600" />
            <span>
              <strong>Status:</strong> {job.status || 'Not specified'}
            </span>
          </p>

        </div>
      </div>

    </div>
  )
}

export default JobDetails
