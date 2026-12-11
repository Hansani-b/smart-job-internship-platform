
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Search,
  MapPin,
  Briefcase,
  Clock,
  Building2,
} from 'lucide-react'
import api from '../../services/api'

function JobSearch() {
  const navigate = useNavigate()

  const [jobs, setJobs] = useState([])
  const [keyword, setKeyword] = useState('')
  const [location, setLocation] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await api.get('/jobs/published')
        setJobs(Array.isArray(response.data) ? response.data : [])
      } catch (err) {
        console.error('Error fetching jobs:', err)
        setError('Unable to load jobs. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchJobs()
  }, [])

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const searchText = keyword.toLowerCase().trim()
      const searchLocation = location.toLowerCase().trim()

      const matchesKeyword =
        !searchText ||
        job.title?.toLowerCase().includes(searchText) ||
        job.companyName?.toLowerCase().includes(searchText) ||
        job.description?.toLowerCase().includes(searchText) ||
        job.jobType?.toLowerCase().includes(searchText)

      const matchesLocation =
        !searchLocation ||
        job.location?.toLowerCase().includes(searchLocation)

      return matchesKeyword && matchesLocation
    })
  }, [jobs, keyword, location])

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-10">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          Find Jobs
        </h1>

        <p className="text-slate-500 mt-2">
          Discover opportunities that match your skills and career goals.
        </p>
      </div>

      {/* Search Section */}
      <div className="bg-white rounded-2xl shadow-sm p-6 mb-8">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Job Title / Keyword
            </label>

            <div className="flex items-center border border-slate-300 rounded-lg px-4">
              <Search size={19} className="text-slate-400" />

              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Search job title or company..."
                className="w-full p-3 outline-none bg-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Location
            </label>

            <div className="flex items-center border border-slate-300 rounded-lg px-4">
              <MapPin size={19} className="text-slate-400" />

              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter location..."
                className="w-full p-3 outline-none bg-transparent"
              />
            </div>
          </div>

        </div>

        <button
          onClick={() => {
            setKeyword('')
            setLocation('')
          }}
          className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
        >
          Clear Search
        </button>

      </div>

      {/* Job Listings */}
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800">
          Latest Opportunities
        </h2>

        {!loading && (
          <span className="text-sm text-slate-500">
            {filteredJobs.length} Jobs Found
          </span>
        )}
      </div>

      {loading && (
        <div className="bg-white rounded-xl p-10 text-center">
          <p className="text-slate-500">Loading available jobs...</p>
        </div>
      )}

      {error && (
        <div className="bg-white rounded-xl p-8 text-center">
          <p className="text-red-600">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg"
          >
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && filteredJobs.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm p-10 text-center">
          <Briefcase size={40} className="mx-auto text-slate-400 mb-4" />

          <h3 className="text-xl font-semibold text-slate-700">
            No Jobs Found
          </h3>

          <p className="text-slate-500 mt-2">
            No published jobs match your search. Try another keyword or location.
          </p>
        </div>
      )}

      {!loading && !error && filteredJobs.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition"
            >

              <div className="flex items-start justify-between gap-3">

                <div>
                  <h3 className="text-xl font-bold text-slate-800">
                    {job.title}
                  </h3>

                  <p className="text-slate-500 flex items-center gap-2 mt-2">
                    <Building2 size={17} />
                    {job.companyName || 'Company'}
                  </p>
                </div>

                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">
                  {job.jobType || 'Job'}
                </span>

              </div>

              <div className="flex flex-wrap gap-5 mt-6 text-sm text-slate-500">

                <span className="flex items-center gap-2">
                  <MapPin size={17} />
                  {job.location || 'Not specified'}
                </span>

                <span className="flex items-center gap-2">
                  <Briefcase size={17} />
                  {job.salary || 'Negotiable'}
                </span>

                <span className="flex items-center gap-2">
                  <Clock size={17} />
                  {job.deadline
                    ? `Deadline: ${job.deadline}`
                    : 'Deadline not specified'}
                </span>

              </div>

              <p className="text-slate-600 mt-5 leading-6">
                {job.description
                  ? `${job.description.substring(0, 150)}${job.description.length > 150 ? '...' : ''}`
                  : 'No description available.'}
              </p>

              <button
                onClick={() => navigate(`/student/jobs/${job.id}`)}
                className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"
              >
                View Details
              </button>

            </div>
          ))}

        </div>
      )}

    </div>
  )
}

export default JobSearch
