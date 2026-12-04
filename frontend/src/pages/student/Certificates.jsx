
import { useEffect, useState } from 'react'
import {
  Plus,
  Award,
  ExternalLink,
  Pencil,
  Trash2,
  X,
} from 'lucide-react'
import api from '../../services/api'

function Certificates() {
  const [certificates, setCertificates] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [editingCertificateId, setEditingCertificateId] = useState(null)

  const [certificateName, setCertificateName] = useState('')
  const [issuingOrganization, setIssuingOrganization] = useState('')
  const [issueDate, setIssueDate] = useState('')
  const [expirationDate, setExpirationDate] = useState('')
  const [credentialId, setCredentialId] = useState('')
  const [credentialUrl, setCredentialUrl] = useState('')

  useEffect(() => {
    fetchCertificates()
  }, [])

  const fetchCertificates = async () => {
    try {
      const response = await api.get('/students/certificates')
      setCertificates(response.data)
      setError('')
    } catch (err) {
      setError('Unable to load certificates.')
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setCertificateName('')
    setIssuingOrganization('')
    setIssueDate('')
    setExpirationDate('')
    setCredentialId('')
    setCredentialUrl('')
    setEditingCertificateId(null)
  }

  const handleEdit = (certificate) => {
    setEditingCertificateId(certificate.id)
    setCertificateName(certificate.certificateName || '')
    setIssuingOrganization(certificate.issuingOrganization || '')
    setIssueDate(certificate.issueDate || '')
    setExpirationDate(certificate.expirationDate || '')
    setCredentialId(certificate.credentialId || '')
    setCredentialUrl(certificate.credentialUrl || '')

    setMessage('')
    setError('')

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!certificateName.trim()) {
      setError('Please enter a certificate name.')
      return
    }

    if (issueDate && expirationDate && expirationDate < issueDate) {
      setError('Expiration date cannot be before issue date.')
      return
    }

    const certificateData = {
      certificateName: certificateName.trim(),
      issuingOrganization: issuingOrganization.trim(),
      issueDate: issueDate || null,
      expirationDate: expirationDate || null,
      credentialId: credentialId.trim(),
      credentialUrl: credentialUrl.trim(),
    }

    try {
      if (editingCertificateId) {
        await api.put(
          `/students/certificates/${editingCertificateId}`,
          certificateData
        )
        setMessage('Certificate updated successfully!')
      } else {
        await api.post('/students/certificates', certificateData)
        setMessage('Certificate added successfully!')
      }

      setError('')
      resetForm()
      await fetchCertificates()
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.response?.data ||
        'Unable to save certificate. Please try again.'
      )
      setMessage('')
    }
  }

  const handleDelete = async (certificateId) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this certificate?'
    )

    if (!confirmed) return

    try {
      await api.delete(`/students/certificates/${certificateId}`)

      setCertificates((previous) =>
        previous.filter((certificate) => certificate.id !== certificateId)
      )

      if (editingCertificateId === certificateId) {
        resetForm()
      }

      setMessage('Certificate deleted successfully!')
      setError('')
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.response?.data ||
        'Unable to delete certificate. Please try again.'
      )
      setMessage('')
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-10">

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          My Certificates
        </h1>

        <p className="text-slate-500 mt-2">
          Add and manage your professional and academic certificates.
        </p>
      </div>

      <div className="max-w-4xl bg-white rounded-2xl shadow-sm p-8">

        <h2 className="text-xl font-semibold text-slate-800 mb-5">
          {editingCertificateId ? 'Edit Certificate' : 'Add New Certificate'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4 mb-8">

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Certificate Name *
            </label>

            <input
              type="text"
              value={certificateName}
              onChange={(e) => setCertificateName(e.target.value)}
              placeholder="Enter certificate name"
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Issuing Organization
            </label>

            <input
              type="text"
              value={issuingOrganization}
              onChange={(e) => setIssuingOrganization(e.target.value)}
              placeholder="e.g. MongoDB, freeCodeCamp, Microsoft"
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Issue Date
              </label>

              <input
                type="date"
                value={issueDate}
                onChange={(e) => setIssueDate(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-4 py-3"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Expiration Date
              </label>

              <input
                type="date"
                value={expirationDate}
                onChange={(e) => setExpirationDate(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-4 py-3"
              />
            </div>

          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Credential ID
            </label>

            <input
              type="text"
              value={credentialId}
              onChange={(e) => setCredentialId(e.target.value)}
              placeholder="Enter credential ID"
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Credential URL
            </label>

            <input
              type="url"
              value={credentialUrl}
              onChange={(e) => setCredentialUrl(e.target.value)}
              placeholder="https://example.com/certificate"
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
            />
          </div>

          <div className="flex flex-wrap gap-3">

            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
            >
              {editingCertificateId ? (
                <>
                  <Pencil size={18} />
                  Update Certificate
                </>
              ) : (
                <>
                  <Plus size={18} />
                  Add Certificate
                </>
              )}
            </button>

            {editingCertificateId && (
              <button
                type="button"
                onClick={resetForm}
                className="flex items-center gap-2 bg-slate-200 hover:bg-slate-300 text-slate-700 px-6 py-3 rounded-lg font-semibold"
              >
                <X size={18} />
                Cancel
              </button>
            )}

          </div>

        </form>

        {message && (
          <p className="text-green-600 text-sm mb-5">
            {message}
          </p>
        )}

        {error && (
          <p className="text-red-600 text-sm mb-5">
            {String(error)}
          </p>
        )}

        <div className="border-t border-slate-200 pt-6">

          <h2 className="text-xl font-semibold text-slate-800 mb-5">
            My Certificates
          </h2>

          {loading ? (
            <p className="text-slate-500">
              Loading certificates...
            </p>
          ) : certificates.length === 0 ? (
            <p className="text-slate-500">
              No certificates added yet.
            </p>
          ) : (
            <div className="space-y-4">

              {certificates.map((certificate) => (
                <div
                  key={certificate.id}
                  className="border border-slate-200 rounded-xl p-5 hover:shadow-sm transition"
                >

                  <div className="flex items-start gap-3">

                    <Award
                      size={24}
                      className="text-blue-600 mt-1"
                    />

                    <div className="flex-1 min-w-0">

                      <h3 className="font-semibold text-lg text-slate-800">
                        {certificate.certificateName}
                      </h3>

                      {certificate.issuingOrganization && (
                        <p className="text-slate-600 mt-1">
                          {certificate.issuingOrganization}
                        </p>
                      )}

                      {certificate.issueDate && (
                        <p className="text-sm text-slate-500 mt-2">
                          Issue Date: {certificate.issueDate}
                        </p>
                      )}

                      {certificate.expirationDate && (
                        <p className="text-sm text-slate-500 mt-1">
                          Expiration Date: {certificate.expirationDate}
                        </p>
                      )}

                      {certificate.credentialId && (
                        <p className="text-sm text-slate-500 mt-2">
                          <strong>Credential ID:</strong>{' '}
                          {certificate.credentialId}
                        </p>
                      )}

                      {certificate.credentialUrl && (
                        <a
                          href={certificate.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-blue-600 hover:underline text-sm mt-3"
                        >
                          View Certificate
                          <ExternalLink size={15} />
                        </a>
                      )}

                      <div className="flex gap-3 mt-4">

                        <button
                          type="button"
                          onClick={() => handleEdit(certificate)}
                          className="flex items-center gap-2 text-blue-600 hover:text-blue-800 text-sm font-medium"
                        >
                          <Pencil size={16} />
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(certificate.id)}
                          className="flex items-center gap-2 text-red-600 hover:text-red-800 text-sm font-medium"
                        >
                          <Trash2 size={16} />
                          Delete
                        </button>

                      </div>

                    </div>
                  </div>

                </div>
              ))}

            </div>
          )}

        </div>

      </div>
    </div>
  )
}

export default Certificates
