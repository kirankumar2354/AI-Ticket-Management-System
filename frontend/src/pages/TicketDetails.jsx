
import { useEffect, useState } from 'react'

function TicketDetails({ ticketId, onBack }) {
  const [ticket, setTicket] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [agentId, setAgentId] = useState('3')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('Open')

  const [aiReply, setAiReply] = useState('')
  const [aiLoading, setAiLoading] = useState(false)
  const [aiError, setAiError] = useState('')

  const role = localStorage.getItem('role')

  useEffect(() => {
    fetchTicketDetails()
  }, [ticketId])

  const fetchTicketDetails = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch(
        `http://https://sixth-kick-continuity-consecutive.trycloudflare.com/api/tickets/detail/${ticketId}/`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('access')}`,
          },
        }
      )

      const data = await response.json()

      if (response.ok) {
        setTicket(data)
        setStatus(data.status)
      } else {
        setError('Unable to load ticket details')
      }
    } catch (error) {
      setError('Server connection failed')
    } finally {
      setLoading(false)
    }
  }

  const handleAssign = async () => {
    setMessage('')
    setError('')

    if (!agentId || Number(agentId) <= 0) {
      setError('Please enter a valid Agent ID')
      return
    }

    try {
      const response = await fetch(
        `http://https://sixth-kick-continuity-consecutive.trycloudflare.com/api/tickets/assign/${ticketId}/`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('access')}`,
          },
          body: JSON.stringify({
            agent: Number(agentId),
          }),
        }
      )

      const data = await response.json()

      if (response.ok) {
        setTicket({
          ...ticket,
          agent: Number(agentId),
        })
        setMessage('Ticket assigned successfully!')
      } else {
        setError(data.detail || 'Unable to assign ticket. Check Agent ID.')
      }
    } catch (error) {
      setError('Server connection failed')
    }
  }

  const handleStatusUpdate = async () => {
    setMessage('')
    setError('')

    try {
      const response = await fetch(
        `http://https://sixth-kick-continuity-consecutive.trycloudflare.com/api/tickets/status/${ticketId}/`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('access')}`,
          },
          body: JSON.stringify({
            status: status,
          }),
        }
      )

      const data = await response.json()

      if (response.ok) {
        setTicket({
          ...ticket,
          status: status,
        })
        setMessage('Ticket status updated successfully!')
      } else {
        setError(data.detail || 'Unable to update ticket status.')
      }
    } catch (error) {
      setError('Server connection failed')
    }
  }

  const handleGenerateReply = async () => {
    setAiReply('')
    setAiError('')
    setAiLoading(true)

    try {
      const response = await fetch(
        'http://https://sixth-kick-continuity-consecutive.trycloudflare.com/api/tickets/ai-reply/',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('access')}`,
          },
          body: JSON.stringify({
            title: ticket.title,
            description: ticket.description,
          }),
        }
      )

      const data = await response.json()

      if (response.ok) {
        setAiReply(
          data.reply || data.generated_reply || data.message || ''
        )
      } else {
        setAiError(data.error || data.detail || 'Unable to generate AI reply.')
      }
    } catch (error) {
      setAiError('Server connection failed')
    } finally {
      setAiLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <button
        onClick={onBack}
        className="bg-gray-700 text-white px-5 py-2 rounded-lg mb-6 hover:bg-gray-800"
      >
        Back to Tickets
      </button>

      <h1 className="text-3xl font-bold text-blue-600 mb-6">
        Ticket Details
      </h1>

      {loading && <p>Loading ticket details...</p>}

      {error && <p className="text-red-600 mb-4">{error}</p>}

      {message && <p className="text-green-600 mb-4">{message}</p>}

      {ticket && (
        <div className="bg-white p-6 rounded-xl shadow max-w-3xl">

          <h2 className="text-2xl font-bold mb-5">
            {ticket.ticket_number}
          </h2>

          <div className="space-y-4">
            <p><strong>Title:</strong> {ticket.title}</p>

            <p><strong>Description:</strong> {ticket.description}</p>

            <p><strong>Category:</strong> {ticket.category}</p>

            <p><strong>Status:</strong> {ticket.status}</p>

            <p><strong>Customer ID:</strong> {ticket.customer ?? 'N/A'}</p>

            <p>
              <strong>Assigned Agent ID:</strong>{' '}
              {ticket.agent ?? 'Not assigned'}
            </p>

            <p><strong>Created By ID:</strong> {ticket.created_by ?? 'N/A'}</p>

            <p><strong>Created Date:</strong> {ticket.created_at}</p>
          </div>

          {(role === 'Admin' || role === 'Agent') && (
            <div className="mt-8 border-t pt-6">

              <h3 className="text-xl font-bold mb-4">
                AI Suggested Reply
              </h3>

              <button
                onClick={handleGenerateReply}
                disabled={aiLoading}
                className="bg-purple-600 text-white px-5 py-3 rounded-lg hover:bg-purple-700 disabled:bg-gray-400"
              >
                {aiLoading ? 'Generating Reply...' : 'Generate AI Reply'}
              </button>

              {aiError && (
                <p className="text-red-600 mt-4">{aiError}</p>
              )}

              {aiReply && (
                <div className="mt-5 bg-purple-50 border border-purple-200 p-5 rounded-lg">
                  <h4 className="font-bold text-purple-800 mb-3">
                    Generated Reply
                  </h4>

                  <p className="text-gray-700 whitespace-pre-line">
                    {aiReply}
                  </p>
                </div>
              )}

            </div>
          )}

          {role === 'Admin' && (
            <div className="mt-8 border-t pt-6">

              <h3 className="text-xl font-bold mb-4">
                Assign Ticket to Agent
              </h3>

              <label className="block font-medium mb-2">
                Agent User ID
              </label>

              <input
                type="number"
                value={agentId}
                onChange={(e) => setAgentId(e.target.value)}
                className="w-full border rounded-lg p-3 mb-4"
                placeholder="Enter Agent ID"
              />

              <button
                onClick={handleAssign}
                className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
              >
                Assign Ticket
              </button>

            </div>
          )}

          {(role === 'Admin' || role === 'Agent') && (
            <div className="mt-8 border-t pt-6">

              <h3 className="text-xl font-bold mb-4">
                Update Ticket Status
              </h3>

              <label className="block font-medium mb-2">
                Select Status
              </label>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full border rounded-lg p-3 mb-4"
              >
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Closed">Closed</option>
              </select>

              <button
                onClick={handleStatusUpdate}
                className="bg-green-600 text-white px-5 py-3 rounded-lg hover:bg-green-700"
              >
                Update Status
              </button>

            </div>
          )}

        </div>
      )}

    </div>
  )
}

export default TicketDetails
