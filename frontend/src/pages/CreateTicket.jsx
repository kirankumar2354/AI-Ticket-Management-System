
import { useState } from 'react'

function CreateTicket({ onBack }) {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Technical')
  const [description, setDescription] = useState('')
  const [ticketNumber, setTicketNumber] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch(
        'http://https://sixth-kick-continuity-consecutive.trycloudflare.com/api/tickets/create/',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('access')}`,
          },
          body: JSON.stringify({
            title: title,
            category: category,
            description: description,
          }),
        }
      )

      const data = await response.json()

      if (response.ok) {
        setTicketNumber(data.ticket_number || data.id)
        setSuccess(true)
      } else {
        setError('Unable to create ticket. Please check your details.')
      }
    } catch (error) {
      setError('Server connection failed')
    } finally {
      setLoading(false)
    }
  }

  // SUCCESS SCREEN
  if (success) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

        <div className="bg-white p-10 rounded-xl shadow-lg text-center max-w-lg w-full">

          <div className="text-6xl mb-4">
            ✅
          </div>

          <h1 className="text-3xl font-bold text-green-600 mb-4">
            Ticket Created Successfully!
          </h1>

          <p className="text-gray-600 mb-4">
            Your support ticket has been submitted successfully.
          </p>

          <div className="bg-blue-50 p-5 rounded-lg mb-6">
            <p className="text-gray-600">
              Your Ticket Number
            </p>

            <h2 className="text-2xl font-bold text-blue-700 mt-2">
              {ticketNumber}
            </h2>
          </div>

          <button
            onClick={onBack}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Back to Dashboard
          </button>

        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <button
        onClick={onBack}
        className="bg-gray-700 text-white px-5 py-2 rounded-lg mb-6 hover:bg-gray-800"
      >
        Back to Dashboard
      </button>

      <div className="bg-white p-8 rounded-xl shadow max-w-2xl mx-auto">

        <h1 className="text-3xl font-bold text-blue-600 mb-6">
          Create New Ticket
        </h1>

        <form onSubmit={handleSubmit}>

          <label className="block font-medium mb-2">
            Ticket Title
          </label>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter ticket title"
            className="w-full border rounded-lg p-3 mb-5"
            required
          />

          <label className="block font-medium mb-2">
            Category
          </label>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border rounded-lg p-3 mb-5"
          >
            <option value="Technical">Technical</option>
            <option value="Billing">Billing</option>
            <option value="General">General</option>
          </select>

          <label className="block font-medium mb-2">
            Description
          </label>

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your issue"
            rows="5"
            className="w-full border rounded-lg p-3 mb-5"
            required
          />

          {error && (
            <p className="text-red-600 mb-4">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
          >
            {loading ? 'Submitting...' : 'Submit Ticket'}
          </button>

        </form>
      </div>
    </div>
  )
}

export default CreateTicket
