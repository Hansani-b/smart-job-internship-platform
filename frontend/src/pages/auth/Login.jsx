
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  BriefcaseBusiness,
  Mail,
  Lock,
  ArrowRight,
} from 'lucide-react'
import api from '../../services/api'

function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()

    setError('')
    setLoading(true)

    try {
      // Login request
      const response = await api.post('/auth/login', {
        email: email.trim(),
        password,
      })

      const {
        token,
        role,
        email: userEmail,
      } = response.data

      // Validate login response
      if (!token || !role || !userEmail) {
        throw new Error('Invalid login response from server.')
      }

      // Check user role
      const dashboardRoutes = {
        STUDENT: '/student/dashboard',
        COMPANY: '/company/dashboard',
        ADMIN: '/admin/dashboard',
      }

      const dashboard = dashboardRoutes[role]

      if (!dashboard) {
        throw new Error('Invalid user role.')
      }

      // Save authentication details
      localStorage.setItem('token', token)
      localStorage.setItem('email', userEmail)
      localStorage.setItem('role', role)

      // Navigate to dashboard
      navigate(dashboard, { replace: true })

    } catch (err) {
      console.error('Login error:', err)

      setError(
        typeof err.response?.data === 'string'
          ? err.response.data
          : err.message || 'Login failed. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-blue-100 px-4 py-10">

      {/* Background Decorations */}
      <div className="absolute -top-24 -left-20 w-80 h-80 bg-blue-200/40 rounded-full blur-3xl" />

      <div className="absolute -bottom-24 -right-20 w-96 h-96 bg-indigo-200/40 rounded-full blur-3xl" />

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md bg-white/90 backdrop-blur-sm p-8 sm:p-10 rounded-3xl shadow-xl shadow-blue-900/10 border border-white">

        {/* Logo */}
        <div className="flex justify-center mb-7">
          <div className="flex items-center gap-3">

            <div className="bg-blue-600 p-3 rounded-xl shadow-lg shadow-blue-600/20">
              <BriefcaseBusiness
                size={27}
                className="text-white"
              />
            </div>

            <h1 className="text-2xl font-bold text-slate-800">
              Smart<span className="text-blue-600">Job</span>
            </h1>

          </div>
        </div>

        {/* Heading */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-3">
            Welcome Back!
          </h2>

          <p className="text-slate-500 text-sm">
            Sign in to continue your career journey.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-5">

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Email Address
            </label>

            <div className="relative">
              <Mail
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                autoComplete="email"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3.5 text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Password
            </label>

            <div className="relative">
              <Lock
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                autoComplete="current-password"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3.5 text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <p className="bg-red-50 border border-red-200 text-red-600 text-sm text-center p-3 rounded-lg">
              {error}
            </p>
          )}

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-blue-600/20 transition duration-200"
          >
            {loading ? 'Logging in...' : 'Login to Account'}

            {!loading && <ArrowRight size={19} />}
          </button>

        </form>

        {/* Register Link */}
        <div className="text-center mt-8 pt-6 border-t border-slate-100">
          <p className="text-sm text-slate-500">
            Don't have an account?{' '}

            <Link
              to="/register"
              className="text-blue-600 font-bold hover:text-blue-700 hover:underline"
            >
              Create Account
            </Link>
          </p>
        </div>

      </div>

      {/* Footer */}
      <div className="absolute bottom-4 text-center text-xs text-slate-400">
        © 2026 SmartJob. All rights reserved.
      </div>

    </div>
  )
}

export default Login
