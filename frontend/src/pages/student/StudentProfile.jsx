
import { useEffect, useState } from 'react'
import {
  User,
  Mail,
  Phone,
  GraduationCap,
  Save,
} from 'lucide-react'
import api from '../../services/api'

function StudentProfile() {
  const [profile, setProfile] = useState({
    fullName: '',
    email: localStorage.getItem('email') || '',
    phone: '',
    university: '',
    degree: '',
    graduationYear: '',
    bio: '',
  })

  const [profileExists, setProfileExists] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get('/students/me')

        setProfile({
          fullName: response.data.fullName || '',
          email: response.data.email || '',
          phone: response.data.phone || '',
          university: response.data.university || '',
          degree: response.data.degree || '',
          graduationYear: response.data.graduationYear || '',
          bio: response.data.bio || '',
        })

        setProfileExists(true)

      } catch (err) {
        if (err.response?.status === 404) {
          setProfileExists(false)
        } else {
          setError('Unable to load profile. Please try again.')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [])

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    })
  }

  const handleSave = async (e) => {
    e.preventDefault()

    setSaving(true)
    setMessage('')
    setError('')

    try {
      let response

      if (profileExists) {
        response = await api.put('/students/me', profile)
      } else {
        response = await api.post('/students/me', profile)
        setProfileExists(true)
      }

      setProfile({
        ...profile,
        ...response.data,
      })

      setMessage('Profile saved successfully!')

    } catch (err) {
      setError(
        typeof err.response?.data === 'string'
          ? err.response.data
          : 'Unable to save profile. Please try again.'
      )
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-600">Loading profile...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-10">

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          My Profile
        </h1>
        <p className="text-slate-500 mt-2">
          Manage your personal and academic information.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="bg-white rounded-2xl shadow-sm p-8 max-w-4xl"
      >

        <div className="flex items-center gap-5 mb-8">
          <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center">
            <User size={40} className="text-blue-600" />
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-800">
              {profile.fullName || 'Student Name'}
            </h2>
            <p className="text-slate-500">
              IT Undergraduate
            </p>
          </div>
        </div>

        <h3 className="text-lg font-semibold text-slate-800 mb-5">
          Personal Information
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Full Name
            </label>
            <div className="relative">
              <User size={18} className="absolute left-3 top-3.5 text-slate-400" />
              <input
                type="text"
                name="fullName"
                value={profile.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-3"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail size={18} className="absolute left-3 top-3.5 text-slate-400" />
              <input
                type="email"
                value={profile.email}
                readOnly
                className="w-full border border-slate-300 bg-slate-100 rounded-lg pl-10 pr-4 py-3"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Phone Number
            </label>
            <div className="relative">
              <Phone size={18} className="absolute left-3 top-3.5 text-slate-400" />
              <input
                type="tel"
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-3"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              University
            </label>
            <input
              type="text"
              name="university"
              value={profile.university}
              onChange={handleChange}
              placeholder="Enter your university"
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
            />
          </div>

        </div>

        <h3 className="text-lg font-semibold text-slate-800 mt-10 mb-5">
          Education Information
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Degree / Qualification
            </label>
            <div className="relative">
              <GraduationCap size={18} className="absolute left-3 top-3.5 text-slate-400" />
              <input
                type="text"
                name="degree"
                value={profile.degree}
                onChange={handleChange}
                placeholder="Enter your degree"
                className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-3"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Graduation Year
            </label>
            <input
              type="text"
              name="graduationYear"
              value={profile.graduationYear}
              onChange={handleChange}
              placeholder="Enter graduation year"
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
            />
          </div>

        </div>

        <div className="mt-5">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            About Me
          </label>
          <textarea
            name="bio"
            value={profile.bio}
            onChange={handleChange}
            placeholder="Write something about yourself"
            rows={4}
            className="w-full border border-slate-300 rounded-lg px-4 py-3"
          />
        </div>

        {message && (
          <p className="text-green-600 text-sm mt-5">
            {message}
          </p>
        )}

        {error && (
          <p className="text-red-600 text-sm mt-5">
            {error}
          </p>
        )}

        <div className="flex justify-end mt-8">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-6 py-3 rounded-lg font-semibold"
          >
            <Save size={18} />
            {saving ? 'Saving...' : 'Save Profile'}
          </button>
        </div>

      </form>
    </div>
  )
}

export default StudentProfile
