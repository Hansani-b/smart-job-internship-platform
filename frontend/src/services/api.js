
import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Attach JWT only to protected API requests
api.interceptors.request.use(
  (config) => {
    const url = config.url || ''

    const isPublicRequest =
      url.includes('/auth/login') ||
      url.includes('/users/register')

    if (isPublicRequest) {
      delete config.headers.Authorization
      return config
    }

    const token = localStorage.getItem('token')

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => Promise.reject(error)
)

// Handle expired or invalid JWT tokens
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status
    const url = error.config?.url || ''

    const isAuthRequest =
      url.includes('/auth/login') ||
      url.includes('/users/register')

    if (status === 401 && !isAuthRequest) {
      localStorage.removeItem('token')
      localStorage.removeItem('email')
      localStorage.removeItem('role')

      if (window.location.pathname !== '/login') {
        window.location.replace('/login')
      }
    }

    return Promise.reject(error)
  }
)

export default api
