
import { useEffect, useState } from 'react'
import {
  LayoutDashboard,
  Search,
  FileText,
  User,
  Bell,
  Briefcase,
  GraduationCap,
  CheckCircle,
  Circle,
} from 'lucide-react'
import api from '../../services/api'
import { Link } from 'react-router-dom'

function StudentDashboard() {
  const [completion, setCompletion] = useState(0)
  const [completedItems, setCompletedItems] = useState([])
  const [loading, setLoading] = useState(true)

  const [stats, setStats] = useState([
    { title: 'Available Jobs', value: 0, icon: Briefcase },
    { title: 'Applications', value: 0, icon: FileText },
    { title: 'Interviews', value: 0, icon: GraduationCap },
  ])

  useEffect(() => {
    fetchProfileCompletion()
    fetchDashboardStats()
  }, [])

  // Profile Completion
  const fetchProfileCompletion = async () => {
    try {
      const [profileRes, skillsRes, projectsRes, certificatesRes] =
        await Promise.all([
          api.get('/students/me'),
          api.get('/students/skills'),
          api.get('/students/projects'),
          api.get('/students/certificates'),
        ])

      const profile = profileRes.data
      const skills = skillsRes.data || []
      const projects = projectsRes.data || []
      const certificates = certificatesRes.data || []

      const checks = [
        {
          label: 'Personal Information',
          path: '/student/profile',
          completed: Boolean(
            profile?.fullName &&
            profile?.phone &&
            profile?.university &&
            profile?.degree &&
            profile?.graduationYear
          ),
        },
        {
          label: 'Skills',
          path: '/student/skills',
          completed: skills.length > 0,
        },
        {
          label: 'Projects',
          path: '/student/projects',
          completed: projects.length > 0,
        },
        {
          label: 'Certificates',
          path: '/student/certificates',
          completed: certificates.length > 0,
        },
      ]

      const completed = checks.filter((item) => item.completed).length

      setCompletedItems(checks)
      setCompletion(Math.round((completed / checks.length) * 100))
    } catch (error) {
      console.error('Unable to calculate profile completion:', error)
    } finally {
      setLoading(false)
    }
  }

  // Dashboard Statistics
  const fetchDashboardStats = async () => {
    try {
      // Get published jobs and student's applications
      const [jobsRes, applicationsRes] = await Promise.all([
        api.get('/jobs/published'),
        api.get('/applications/my'),
      ])

      const jobs = Array.isArray(jobsRes.data) ? jobsRes.data : []
      const applications = Array.isArray(applicationsRes.data)
        ? applicationsRes.data
        : []

      // Check interviews for each application
      const interviewResults = await Promise.allSettled(
        applications.map((application) =>
          api.get(`/interviews/application/${application.id}`)
        )
      )

      const interviewsCount = interviewResults.filter(
        (result) =>
          result.status === 'fulfilled' &&
          result.value.status >= 200 &&
          result.value.status < 300
      ).length

      // Log unexpected interview errors (404 means no interview)
      interviewResults.forEach((result) => {
        if (
          result.status === 'rejected' &&
          result.reason?.response?.status !== 404
        ) {
          console.error('Unable to fetch an interview:', result.reason)
        }
      })

      setStats([
        {
          title: 'Available Jobs',
          value: jobs.length,
          icon: Briefcase,
        },
        {
          title: 'Applications',
          value: applications.length,
          icon: FileText,
        },
        {
          title: 'Interviews',
          value: interviewsCount,
          icon: GraduationCap,
        },
      ])
    } catch (error) {
      console.error('Unable to fetch dashboard statistics:', error)
    }
  }

  return (
    
  <div className="min-h-screen bg-slate-100">
    

      {/* Sidebar */}
      

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10">

        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">
              Student Dashboard
            </h2>
            <p className="text-slate-500 mt-1">
              Welcome back! Here is your career overview.
            </p>
          </div>

          <button className="p-3 bg-white rounded-full shadow">
            <Bell size={20} className="text-slate-600" />
          </button>
        </div>

        {/* Welcome Card */}
        <div className="bg-blue-600 rounded-2xl p-8 text-white mb-8">
          <h3 className="text-2xl font-bold mb-2">
            Start Your Career Journey!
          </h3>
          <p className="text-blue-100">
            Explore opportunities and find your dream internship.
          </p>
        </div>

        {/* Profile Completion */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-8">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="text-xl font-bold text-slate-800">
                Profile Completion
              </h3>
              <p className="text-slate-500 text-sm mt-1">
                Complete your profile to improve your internship opportunities.
              </p>
            </div>

            <span className="text-2xl font-bold text-blue-600">
              {loading ? '...' : `${completion}%`}
            </span>
          </div>

          <div className="w-full bg-slate-200 rounded-full h-3 mb-5">
            <div
              className="bg-blue-600 h-3 rounded-full transition-all duration-500"
              style={{ width: `${completion}%` }}
            />
          </div>

          {!loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {completedItems.map((item) => (
                <Link
                  to={item.path}
                  key={item.label}
                  className="flex items-center gap-3 text-sm p-3 rounded-lg hover:bg-slate-100 transition"
                >
                  {item.completed ? (
                    <CheckCircle size={19} className="text-green-600" />
                  ) : (
                    <Circle size={19} className="text-slate-400" />
                  )}

                  <span className={item.completed ? 'text-slate-700' : 'text-slate-500'}>
                    {item.label}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon

            return (
              <div key={stat.title} className="bg-white p-6 rounded-xl shadow-sm">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-slate-500 text-sm">{stat.title}</p>
                    <h3 className="text-3xl font-bold text-slate-800 mt-2">
                      {String(stat.value).padStart(2, '0')}
                    </h3>
                  </div>

                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Icon className="text-blue-600" size={24} />
                  </div>
                </div>
              </div>
            )
          })}
        </div>

      </main>
    </div>
  )
}

export default StudentDashboard
