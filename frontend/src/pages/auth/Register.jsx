
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  BriefcaseBusiness,
  UserRound,
  Mail,
  Lock,
  ArrowRight,
  GraduationCap,
  Building2,
} from 'lucide-react'
import api from '../../services/api'

function Register() {
  const navigate = useNavigate()

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('STUDENT')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleRegister = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await api.post('/users/register', {
        name: fullName,
        email,
        password,
        role,
      })

      alert('Account created successfully! Please login.')
      navigate('/login')

    } catch (err) {
      setError(
        typeof err.response?.data === 'string'
          ? err.response.data
          : 'Registration failed. Please try again.'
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

      {/* Register Card */}
      <div className="relative z-10 w-full max-w-md bg-white/90 backdrop-blur-sm p-8 sm:p-10 rounded-3xl shadow-xl shadow-blue-900/10 border border-white">

        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-3 rounded-xl shadow-lg shadow-blue-600/20">
              <BriefcaseBusiness size={27} className="text-white" />
            </div>

            <h1 className="text-2xl font-bold text-slate-800">
              Smart<span className="text-blue-600">Job</span>
            </h1>
          </div>
        </div>

        {/* Heading */}
        <div className="text-center mb-7">
          <h2 className="text-3xl font-bold text-slate-800 mb-3">
            Create Account
          </h2>

          <p className="text-slate-500 text-sm">
            Join us and take the next step in your career.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleRegister} className="space-y-4">

          {/* Full Name */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Full Name
            </label>

            <div className="relative">
              <UserRound
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>
          </div>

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
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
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
                placeholder="Create a password"
                required
                minLength={6}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>

            <p className="text-xs text-slate-400 mt-1">
              Password must contain at least 6 characters.
            </p>
          </div>

          {/* Account Type */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Account Type
            </label>

            <div className="relative">
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              >
                <option value="STUDENT">Student</option>
                <option value="COMPANY">Company</option>
              </select>
            </div>

            <div className="flex items-center gap-2 mt-2 text-xs text-slate-400">
              {role === 'STUDENT' ? (
                <GraduationCap size={16} />
              ) : (
                <Building2 size={16} />
              )}

              <span>
                {role === 'STUDENT'
                  ? 'Create an account to explore jobs and internships.'
                  : 'Create an account to manage recruitment opportunities.'}
              </span>
            </div>
          </div>

          {/* Error */}
          {error && (
            <p className="bg-red-50 border border-red-200 text-red-600 text-sm text-center p-3 rounded-lg">
              {error}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-blue-600/20 transition duration-200"
          >
            {loading ? 'Creating Account...' : 'Create Account'}
            {!loading && <ArrowRight size={19} />}
          </button>

        </form>

        {/* Login Link */}
        <div className="text-center mt-7 pt-6 border-t border-slate-100">
          <p className="text-sm text-slate-500">
            Already have an account?{' '}
            <Link
              to="/login"
              className="text-blue-600 font-bold hover:text-blue-700 hover:underline"
            >
              Login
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

export default Register
