
import { useEffect, useState } from 'react'
import TicketDetails from './TicketDetails'

function Tickets({ onBack }) {
  const [tickets, setTickets] = useState([])
  const [nextPage, setNextPage] = useState(null)
  const [previousPage, setPreviousPage] = useState(null)
  const [totalCount, setTotalCount] = useState(0)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedTicketId, setSelectedTicketId] = useState(null)

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [status, setStatus] = useState('')
  const [ordering, setOrdering] = useState('-created_at')

  const fetchTickets = async (
    url = 'http://https://sixth-kick-continuity-consecutive.trycloudflare.com/api/tickets/list/'
  ) => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('access')}`,
        },
      })

      const data = await response.json()

      if (response.ok) {
        setTickets(data.results)
        setNextPage(data.next)
        setPreviousPage(data.previous)
        setTotalCount(data.count)
      } else {
        setError('Unable to load tickets')
      }
    } catch (error) {
      setError('Server connection failed')
    } finally {
      setLoading(false)
    }
  }

 const applyFilters = () => {
  const params = new URLSearchParams()

  if (search.trim()) {
    params.append('search', search.trim())
  }

  if (category) {
    params.append('category', category)
  }

  if (status) {
    params.append('status', status)
  }

  params.append('ordering', ordering)

  const url = `http://https://sixth-kick-continuity-consecutive.trycloudflare.com/api/tickets/list/?${params.toString()}`

  fetchTickets(url)
}
  const clearFilters = () => {
  setSearch('')
  setCategory('')
  setStatus('')
  setOrdering('-created_at')
  fetchTickets()
}
  useEffect(() => {
    fetchTickets()
  }, [])

  if (selectedTicketId !== null) {
    return (
      <TicketDetails
        ticketId={selectedTicketId}
        onBack={() => setSelectedTicketId(null)}
      />
    )
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-blue-600">
          Manage Tickets
        </h1>

        <button
          onClick={onBack}
          className="bg-gray-700 text-white px-5 py-2 rounded-lg hover:bg-gray-800"
        >
          Back to Dashboard
        </button>
      </div>

      {/* SEARCH AND FILTERS */}
      <div className="bg-white p-5 rounded-xl shadow mb-6">

        <h2 className="text-xl font-bold mb-4">
          Search and Filter Tickets
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <input
            type="text"
            placeholder="Search by title or description"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border p-3 rounded-lg w-full"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border p-3 rounded-lg w-full"
          >
            <option value="">All Categories</option>
            <option value="Technical">Technical</option>
            <option value="Billing">Billing</option>
            <option value="General">General</option>
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border p-3 rounded-lg w-full"
          >
            <option value="">All Statuses</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
            <option value="Closed">Closed</option>
          </select>

          <select
            value={ordering}
            onChange={(e) => setOrdering(e.target.value)}
            className="border p-3 rounded-lg w-full"
>
            <option value="-created_at">Newest First</option>
            <option value="created_at">Oldest First</option>
             <option value="title">Title (A-Z)</option>
              <option value="-title">Title (Z-A)</option>
            </select>

        </div>

        <div className="mt-4 flex gap-3">

          <button
            onClick={applyFilters}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
          >
            Search
          </button>

          <button
            onClick={clearFilters}
            className="bg-gray-600 text-white px-5 py-2 rounded-lg hover:bg-gray-700"
          >
            Clear Filters
          </button>

        </div>
      </div>

      {loading && <p>Loading tickets...</p>}

      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && (
        <>
          <div className="bg-white rounded-xl shadow overflow-x-auto">

            <table className="w-full text-left">

              <thead className="bg-blue-100">
                <tr>
                  <th className="p-4">Ticket No.</th>
                  <th className="p-4">Title</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Customer ID</th>
                </tr>
              </thead>

              <tbody>
                {tickets.length > 0 ? (
                  tickets.map((ticket) => (
                    <tr
                      key={ticket.id}
                      onClick={() => setSelectedTicketId(ticket.id)}
                      className="border-t hover:bg-blue-50 cursor-pointer"
                    >
                      <td className="p-4 font-semibold">
                        {ticket.ticket_number}
                      </td>

                      <td className="p-4">{ticket.title}</td>
                      <td className="p-4">{ticket.category}</td>
                      <td className="p-4">
  <span
    className={`px-3 py-1 rounded-full text-sm font-semibold ${
      ticket.status === 'Open'
        ? 'bg-yellow-100 text-yellow-700'
        : ticket.status === 'In Progress'
        ? 'bg-blue-100 text-blue-700'
        : ticket.status === 'Resolved'
        ? 'bg-green-100 text-green-700'
        : 'bg-gray-200 text-gray-700'
    }`}
  >
    {ticket.status}
  </span>
</td>

                      <td className="p-4">
                        {ticket.customer ?? 'N/A'}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="p-6 text-center text-gray-500">
                      No tickets found
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>

          <div className="flex justify-between items-center mt-6">

            <button
              onClick={() => fetchTickets(previousPage)}
              disabled={!previousPage}
              className="bg-blue-600 text-white px-5 py-2 rounded-lg disabled:bg-gray-400"
            >
              Previous
            </button>

            <p className="font-medium">
              Total Tickets: {totalCount}
            </p>

            <button
              onClick={() => fetchTickets(nextPage)}
              disabled={!nextPage}
              className="bg-blue-600 text-white px-5 py-2 rounded-lg disabled:bg-gray-400"
            >
              Next
            </button>

          </div>
        </>
      )}

    </div>
  )
}

export default Tickets
