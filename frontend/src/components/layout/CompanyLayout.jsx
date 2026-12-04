
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  PlusCircle,
  BriefcaseBusiness,
  Users,
  LogOut,
} from 'lucide-react'

function CompanyLayout() {
  const navigate = useNavigate()

  const menuItems = [
    {
      name: 'Dashboard',
      path: '/company/dashboard',
      icon: LayoutDashboard,
    },
    {
      name: 'Post a Job',
      path: '/company/jobs/post',
      icon: PlusCircle,
    },
    {
      name: 'Manage Jobs',
      path: '/company/jobs',
      icon: BriefcaseBusiness,
    },
    {
      name: 'Applications',
      path: '/company/applications',
      icon: Users,
    },
  ]

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('email')
    localStorage.removeItem('role')

    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-slate-100 md:flex">

      <aside className="w-full md:w-64 bg-white border-r border-slate-200 p-6">

        <div className="flex items-center gap-3 mb-10">
          <div className="bg-blue-600 p-2 rounded-lg">
            <BriefcaseBusiness className="text-white" size={22} />
          </div>

          <h1 className="text-xl font-bold text-slate-800">
            SmartJob
          </h1>
        </div>

        <p className="text-xs font-semibold text-slate-400 uppercase mb-4">
          Company Menu
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === '/company/jobs'}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`
                }
              >
                <Icon size={20} />
                {item.name}
              </NavLink>
            )
          })}
        </nav>

        <div className="mt-10 border-t pt-5">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg w-full"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>

      </aside>

      <main className="flex-1 min-w-0">
        <Outlet />
      </main>

    </div>
  )
}

export default CompanyLayout
