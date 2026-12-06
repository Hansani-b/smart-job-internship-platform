
import { useEffect, useState } from 'react'
import {
  Bell,
  CheckCheck,
  Clock,
  Inbox,
  LoaderCircle,
  AlertCircle,
} from 'lucide-react'
import api from '../../services/api'

function Notifications() {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatingId, setUpdatingId] = useState(null)

  useEffect(() => {
    fetchNotifications()
  }, [])

  const fetchNotifications = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await api.get('/notifications/my')

      setNotifications(
        Array.isArray(response.data) ? response.data : []
      )
    } catch (err) {
      console.error('Unable to fetch notifications:', err)
      setError('Unable to load notifications. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleMarkAsRead = async (notificationId) => {
    try {
      setUpdatingId(notificationId)

      await api.put(`/notifications/${notificationId}/read`)

      setNotifications((previous) =>
        previous.map((notification) =>
          notification.id === notificationId
            ? { ...notification, read: true }
            : notification
        )
      )
    } catch (err) {
      console.error('Unable to mark notification as read:', err)
      alert('Unable to update notification. Please try again.')
    } finally {
      setUpdatingId(null)
    }
  }

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length

  const formatDate = (date) => {
    if (!date) return 'Date unavailable'

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) {
      return 'Date unavailable'
    }

    return parsedDate.toLocaleString()
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-10">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-3 rounded-xl">
              <Bell className="text-blue-600" size={25} />
            </div>

            <h1 className="text-2xl font-bold text-slate-800">
              Notifications
            </h1>
          </div>

          <p className="text-slate-500 mt-3">
            Stay updated with your applications and career activities.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl px-5 py-3 shadow-sm">
          <p className="text-sm text-slate-500">Unread Notifications</p>
          <p className="text-2xl font-bold text-blue-600">
            {unreadCount}
          </p>
        </div>
      </div>

      {/* Notifications Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">

        <div className="flex items-center justify-between p-5 border-b border-slate-100">
          <h2 className="font-bold text-slate-800">
            Recent Notifications
          </h2>

          <button
            onClick={fetchNotifications}
            disabled={loading}
            className="text-sm text-blue-600 hover:text-blue-700 font-semibold disabled:opacity-50"
          >
            Refresh
          </button>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-16">
            <LoaderCircle
              className="animate-spin text-blue-600 mb-3"
              size={32}
            />
            <p className="text-slate-500 text-sm">
              Loading notifications...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="flex flex-col items-center py-12 px-5 text-center">
            <AlertCircle className="text-red-500 mb-3" size={35} />
            <p className="text-red-600 mb-4">{error}</p>

            <button
              onClick={fetchNotifications}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && notifications.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 px-5 text-center">
            <div className="bg-blue-50 p-5 rounded-full mb-4">
              <Inbox size={38} className="text-blue-500" />
            </div>

            <h3 className="text-lg font-bold text-slate-800 mb-2">
              No Notifications Yet
            </h3>

            <p className="text-slate-500 text-sm max-w-sm">
              You will see updates about your job applications and interviews here.
            </p>
          </div>
        )}

        {/* Notification List */}
        {!loading && !error && notifications.length > 0 && (
          <div className="divide-y divide-slate-100">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-5 flex flex-col sm:flex-row gap-4 sm:items-center justify-between transition ${
                  notification.read
                    ? 'bg-white'
                    : 'bg-blue-50/60'
                }`}
              >
                <div className="flex gap-4 min-w-0">
                  <div
                    className={`shrink-0 p-3 rounded-xl ${
                      notification.read
                        ? 'bg-slate-100'
                        : 'bg-blue-100'
                    }`}
                  >
                    <Bell
                      size={21}
                      className={
                        notification.read
                          ? 'text-slate-500'
                          : 'text-blue-600'
                      }
                    />
                  </div>

                  <div className="min-w-0">
                    <p className="text-slate-800 font-medium">
                      {notification.message}
                    </p>

                    <div className="flex items-center gap-2 mt-2 text-xs text-slate-400">
                      <Clock size={14} />
                      {formatDate(notification.createdAt)}
                    </div>

                    <span
                      className={`inline-block mt-2 text-xs font-semibold ${
                        notification.read
                          ? 'text-slate-400'
                          : 'text-blue-600'
                      }`}
                    >
                      {notification.read ? 'Read' : 'Unread'}
                    </span>
                  </div>
                </div>

                {!notification.read && (
                  <button
                    onClick={() => handleMarkAsRead(notification.id)}
                    disabled={updatingId === notification.id}
                    className="flex items-center justify-center gap-2 text-sm font-semibold text-blue-600 hover:bg-blue-100 px-4 py-2 rounded-lg transition disabled:opacity-50"
                  >
                    {updatingId === notification.id ? (
                      <LoaderCircle size={16} className="animate-spin" />
                    ) : (
                      <CheckCheck size={16} />
                    )}

                    Mark as Read
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  )
}

export default Notifications
