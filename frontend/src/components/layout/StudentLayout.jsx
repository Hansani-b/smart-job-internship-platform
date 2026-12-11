
import { NavLink, Outlet, useNavigate } from 'react-router-dom'

import {
  LayoutDashboard,
  Search,
  FileText,
  UserRound,
  BriefcaseBusiness,
  LogOut,
  Code2,
  FolderKanban,
  Award,
  Bell,
  CalendarDays,
} from 'lucide-react'

function StudentLayout() {
  const navigate = useNavigate()

  const menuItems = [
    {
      name: 'Dashboard',
      path: '/student/dashboard',
      icon: LayoutDashboard,
    },
    {
      name: 'Find Jobs',
      path: '/student/jobs',
      icon: Search,
    },
    {
      name: 'My Applications',
      path: '/student/applications',
      icon: FileText,
    },
    {
      name: 'My Profile',
      path: '/student/profile',
      icon: UserRound,
    },
    {
      name: 'My Skills',
      path: '/student/skills',
      icon: Code2,
    },
    {
      name: 'My Projects',
      path: '/student/projects',
      icon: FolderKanban,
    },
    {
      name: 'My Certificates',
      path: '/student/certificates',
      icon: Award,
    },
    {
      name: 'Notifications',
      path: '/student/notifications',
      icon: Bell,
    },
    {
      name: 'Interviews',
      path: '/student/interviews',
      icon: CalendarDays,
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

      {/* Sidebar */}
      <aside className="w-full border-r border-slate-200 bg-white p-6 md:w-64">

        {/* Logo */}
        <div className="mb-10 flex items-center gap-3">
          <div className="rounded-lg bg-blue-600 p-2">
            <BriefcaseBusiness
              className="text-white"
              size={22}
            />
          </div>

          <h1 className="text-xl font-bold text-slate-800">
            SmartJob
          </h1>
        </div>

        {/* Menu Title */}
        <p className="mb-4 text-xs font-semibold uppercase text-slate-400">
          Student Menu
        </p>

        {/* Navigation */}
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-4 py-3 font-medium transition ${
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

        {/* Logout */}
        <div className="mt-10 border-t pt-5">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-red-600 hover:bg-red-50"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>

      </aside>

      {/* Page Content */}
      <main className="min-w-0 flex-1">
        <Outlet />
      </main>

    </div>
  )
}

export default StudentLayout
