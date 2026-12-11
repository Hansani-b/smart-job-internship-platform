
import { Routes, Route, Navigate } from 'react-router-dom'

import Login from './pages/auth/Login'
import Register from './pages/auth/Register'

import StudentDashboard from './pages/student/StudentDashboard.jsx'
import StudentProfile from './pages/student/StudentProfile.jsx'
import JobSearch from './pages/student/JobSearch.jsx'
import JobDetails from './pages/student/JobDetailsPage.jsx'
import MyApplications from './pages/student/MyApplications.jsx'
import Skills from './pages/student/Skills.jsx'
import Projects from './pages/student/Projects.jsx'
import Certificates from './pages/student/Certificates.jsx'
import Notifications from './pages/student/Notifications.jsx'
import Interviews from './pages/student/Interviews.jsx'

import CompanyDashboard from './pages/company/CompanyDashboard.jsx'
import PostJob from './pages/company/PostJob.jsx'
import ManageJobs from './pages/company/ManageJobs.jsx'
import ViewApplications from './pages/company/ViewApplications.jsx'

import AdminDashboard from './pages/admin/AdminDashboard.jsx'
import ManageUsers from './pages/admin/ManageUsers.jsx'
import AdminJobPosts from './pages/admin/AdminJobPosts'

import StudentLayout from './components/layout/StudentLayout.jsx'
import CompanyLayout from './components/layout/CompanyLayout.jsx'
import AdminLayout from './components/layout/AdminLayout.jsx'

import ProtectedRoute from './components/ProtectedRoute.jsx'

function Home() {
  return <Navigate to="/login" replace />
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Student Routes */}
      <Route element={<ProtectedRoute allowedRoles={['STUDENT']} />}>
        <Route path="/student" element={<StudentLayout />}>
          <Route path="dashboard" element={<StudentDashboard />} />
          <Route path="profile" element={<StudentProfile />} />
          <Route path="skills" element={<Skills />} />
          <Route path="jobs" element={<JobSearch />} />
          <Route path="jobs/:jobId" element={<JobDetails />} />
          <Route path="applications" element={<MyApplications />} />
          <Route path="projects" element={<Projects />} />
          <Route path="certificates" element={<Certificates />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="interviews" element={<Interviews />} />
        </Route>
      </Route>

      {/* Company Routes */}
      <Route element={<ProtectedRoute allowedRoles={['COMPANY']} />}>
        <Route path="/company" element={<CompanyLayout />}>
          <Route path="dashboard" element={<CompanyDashboard />} />
          <Route path="jobs/post" element={<PostJob />} />
          <Route path="jobs" element={<ManageJobs />} />
          <Route path="applications" element={<ViewApplications />} />
        </Route>
      </Route>

      {/* Admin Routes */}
      <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<ManageUsers />} />
          <Route path="jobs" element={<AdminJobPosts />} />
        </Route>
      </Route>
    </Routes>
  )
}

export default App
