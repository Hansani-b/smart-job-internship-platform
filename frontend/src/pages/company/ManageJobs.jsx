
import {
  BriefcaseBusiness,
  MapPin,
  CalendarDays,
  Pencil,
  Trash2,
} from 'lucide-react'

function ManageJobs() {
  const jobs = [
    {
      id: 1,
      title: 'Frontend Developer Intern',
      location: 'Colombo',
      type: 'Internship',
      applicants: 24,
      status: 'Published',
      deadline: 'Nov 30, 2026',
    },
    {
      id: 2,
      title: 'Backend Developer Intern',
      location: 'Remote',
      type: 'Internship',
      applicants: 18,
      status: 'Pending',
      deadline: 'Dec 05, 2026',
    },
    {
      id: 3,
      title: 'UI/UX Designer',
      location: 'Kandy',
      type: 'Full-time',
      applicants: 12,
      status: 'Closed',
      deadline: 'Nov 10, 2026',
    },
  ]

  const statusStyles = {
    Published: 'bg-green-100 text-green-700',
    Pending: 'bg-yellow-100 text-yellow-700',
    Closed: 'bg-red-100 text-red-700',
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="max-w-6xl mx-auto">

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Manage Jobs
            </h1>
            <p className="text-slate-500 mt-2">
              View and manage your job postings.
            </p>
          </div>

          <div className="bg-blue-600 text-white px-5 py-3 rounded-lg font-medium">
            Total Jobs: 03
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-slate-500 text-sm">Total Jobs</p>
            <h2 className="text-3xl font-bold text-slate-800 mt-2">03</h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-slate-500 text-sm">Published Jobs</p>
            <h2 className="text-3xl font-bold text-green-600 mt-2">01</h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-slate-500 text-sm">Total Applicants</p>
            <h2 className="text-3xl font-bold text-blue-600 mt-2">54</h2>
          </div>
        </div>

        <div className="space-y-5">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="bg-white p-6 rounded-xl shadow-sm"
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-xl font-semibold text-slate-800">
                      {job.title}
                    </h2>

                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[job.status]}`}>
                      {job.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-4 mt-4 text-sm text-slate-500">
                    <span className="flex items-center gap-2">
                      <MapPin size={16} />
                      {job.location}
                    </span>

                    <span className="flex items-center gap-2">
                      <BriefcaseBusiness size={16} />
                      {job.type}
                    </span>

                    <span>
                      {job.applicants} Applicants
                    </span>

                    <span className="flex items-center gap-2">
                      <CalendarDays size={16} />
                      Deadline: {job.deadline}
                    </span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button className="flex items-center gap-2 border border-blue-200 text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg">
                    <Pencil size={16} />
                    Edit
                  </button>

                  <button className="flex items-center gap-2 border border-red-200 text-red-600 hover:bg-red-50 px-4 py-2 rounded-lg">
                    <Trash2 size={16} />
                    Delete
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default ManageJobs
