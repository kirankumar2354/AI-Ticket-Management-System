
import { useEffect, useState } from 'react'
import Tickets from './Tickets'
import CreateTicket from './CreateTicket'
import FAQs from './FAQs'
import Users from './Users'

function Dashboard() {
  const username = localStorage.getItem('username')
  const role = localStorage.getItem('role')

  const [showTickets, setShowTickets] = useState(false)
  const [showCreateTicket, setShowCreateTicket] = useState(false)
  const [showFAQs, setShowFAQs] = useState(false)
  const [showUsers, setShowUsers] = useState(false)
  const [stats, setStats] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (role === 'Admin' || role === 'Agent' || role === 'Customer') {
      fetchStats()
    }
  }, [role])

  const fetchStats = async () => {
    try {
      const response = await fetch(
        'http://https://sixth-kick-continuity-consecutive.trycloudflare.com/api/tickets/stats/',
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('access')}`,
          },
        }
      )

      const data = await response.json()

      if (response.ok) {
        setStats(data)
      } else {
        setError('Unable to load ticket statistics')
      }
    } catch (error) {
      setError('Server connection failed')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('access')
    localStorage.removeItem('refresh')
    localStorage.removeItem('role')
    localStorage.removeItem('username')
    window.location.reload()
  }

  const getCount = (status) => {
    return stats?.status_counts?.find(
      (item) => item.status === status
    )?.count || 0
  }

  if (showTickets) {
    return <Tickets onBack={() => setShowTickets(false)} />
  }

  if (showCreateTicket) {
    return <CreateTicket onBack={() => setShowCreateTicket(false)} />
  }

  if (showFAQs) {
    return <FAQs onBack={() => setShowFAQs(false)} />
  }

  if (showUsers) {
    return <Users onBack={() => setShowUsers(false)} />
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-8">

     <div className="bg-white p-6 rounded-xl shadow flex flex-col md:flex-row justify-between items-center gap-4">
  <div>
    <h1 className="text-3xl font-bold text-blue-700">
      AI Ticket Management System
    </h1>

    <p className="text-gray-500 mt-2">
      Manage your support tickets easily
    </p>
  </div>

  <div className="flex items-center gap-4">
    <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg font-semibold">
      {role}
    </span>

    <button
      onClick={handleLogout}
      className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700"
    >
      Logout
    </button>
  </div>
</div>

    <div className="bg-white p-8 rounded-2xl shadow-md mt-8 border border-gray-100">
        <h2 className="text-3xl font-bold text-gray-800">
           Welcome back, {username}!
        </h2>

        <p className="text-gray-500 mt-2">
           You are logged in as a {role}.
        </p>

        <button
          onClick={() => setShowFAQs(true)}
          className="bg-purple-600 text-white px-6 py-3 rounded-lg mt-5 hover:bg-purple-700 transition duration-200 shadow-sm"
        >
          View FAQs
        </button>

        {/* ADMIN DASHBOARD */}
        {role === 'Admin' && (
          <div className="mt-8">
            <h3 className="text-2xl font-bold mb-6">
              Admin Dashboard
            </h3>

            <button
              onClick={() => setShowTickets(true)}
              className="bg-blue-600 text-white px-5 py-3 rounded-lg mt-4 hover:bg-blue-700"
            >
              Manage Tickets
            </button>

            <button
              onClick={() => setShowUsers(true)}
              className="bg-purple-600 text-white px-6 py-3 rounded-lg mt-4 ml-3 hover:bg-purple-700 transition duration-200 shadow-sm"
            >
              Manage Users
            </button>

            {error && <p className="text-red-600 mt-4">{error}</p>}

            {!stats && !error && <p className="mt-4">Loading statistics...</p>}

            {stats && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-6">
                  <div className="bg-blue-50 p-6 rounded-xl shadow-sm border border-blue-100 hover:shadow-md transition duration-200">
                    <p className="text-gray-600">Total Tickets</p>
                    <h2 className="text-3xl font-bold text-blue-700">
                      {stats.total_tickets}
                    </h2>
                  </div>

                  <div className="bg-yellow-50 p-6 rounded-xl shadow-sm border border-yellow-100 hover:shadow-md transition duration-200">
                    <p className="text-gray-600">Open Tickets</p>
                    <h2 className="text-3xl font-bold text-yellow-700">
                      {getCount('Open')}
                    </h2>
                  </div>

                  <div className="bg-orange-50 p-6 rounded-xl shadow-sm border border-orange-100 hover:shadow-md transition duration-200">
                    <p className="text-gray-600">In Progress</p>
                    <h2 className="text-3xl font-bold text-orange-700">
                      {getCount('In Progress')}
                    </h2>
                  </div>

                  <div className="bg-green-50 p-6 rounded-xl shadow-sm border border-green-100 hover:shadow-md transition duration-200">
                    <p className="text-gray-600">Resolved Tickets</p>
                    <h2 className="text-3xl font-bold text-green-700">
                      {getCount('Resolved')}
                    </h2>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-gray-800 mt-10 mb-5">
                  Tickets by Category
                  </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {stats.category_counts.map((item) => (
                    <div
                      key={item.category}
                     className="bg-white border border-gray-100 p-6 rounded-xl shadow-sm hover:shadow-md transition duration-200"
                    >
                      <p className="text-gray-600">{item.category}</p>
                      <h2 className="text-2xl font-bold">{item.count}</h2>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* AGENT DASHBOARD */}
        {role === 'Agent' && (
          <div className="mt-8">
            <h3 className="text-2xl font-bold mb-6">
              Agent Dashboard
            </h3>

            {error && <p className="text-red-600">{error}</p>}
            {!stats && !error && <p>Loading statistics...</p>}

            {stats && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="bg-blue-50 p-6 rounded-xl shadow-sm border border-blue-100 hover:shadow-md transition duration-200">
                  <p className="text-gray-600">My Tickets</p>
                  <h2 className="text-3xl font-bold text-blue-700">
                    {stats.total_tickets}
                  </h2>
                </div>

                <div className="bg-yellow-50 p-6 rounded-xl shadow-sm border border-yellow-100 hover:shadow-md transition duration-200">
                  <p className="text-gray-600">Open Tickets</p>
                  <h2 className="text-3xl font-bold text-yellow-700">
                    {getCount('Open')}
                  </h2>
                </div>

                <div className="bg-orange-50 p-6 rounded-xl shadow-sm border border-orange-100 hover:shadow-md transition duration-200">
                  <p className="text-gray-600">In Progress</p>
                  <h2 className="text-3xl font-bold text-orange-700">
                    {getCount('In Progress')}
                  </h2>
                </div>

                <div className="bg-green-50 p-6 rounded-xl shadow-sm border border-green-100 hover:shadow-md transition duration-200">
                  <p className="text-gray-600">Resolved Tickets</p>
                  <h2 className="text-3xl font-bold text-green-700">
                    {getCount('Resolved')}
                  </h2>
                </div>
              </div>
            )}

            <button
              onClick={() => setShowTickets(true)}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg mt-4 hover:bg-blue-700 transition duration-200 shadow-sm"
            >
              My Assigned Tickets
            </button>

            <button
              onClick={() => setShowCreateTicket(true)}
              className="bg-blue-600 text-white px-5 py-3 rounded-lg mt-6 ml-3 hover:bg-blue-700"
            >
              Create Ticket
            </button>
          </div>
        )}

        {/* CUSTOMER DASHBOARD */}
        {role === 'Customer' && (
          <div className="mt-8">
            <h3 className="text-2xl font-bold mb-6">
              Customer Dashboard
            </h3>

            {error && <p className="text-red-600">{error}</p>}
            {!stats && !error && <p>Loading statistics...</p>}

            {stats && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="bg-blue-50 p-6 rounded-xl shadow-sm border border-blue-100 hover:shadow-md transition duration-200">
                  <p className="text-gray-600">My Total Tickets</p>
                  <h2 className="text-3xl font-bold text-blue-700">
                    {stats.total_tickets}
                  </h2>
                </div>

                <div className="bg-yellow-50 p-6 rounded-xl shadow-sm border border-yellow-100 hover:shadow-md transition duration-200">
                  <p className="text-gray-600">Open Tickets</p>
                  <h2 className="text-3xl font-bold text-yellow-700">
                    {getCount('Open')}
                  </h2>
                </div>

                <div className="bg-orange-50 p-6 rounded-xl shadow-sm border border-orange-100 hover:shadow-md transition duration-200">
                  <p className="text-gray-600">In Progress</p>
                  <h2 className="text-3xl font-bold text-orange-700">
                    {getCount('In Progress')}
                  </h2>
                </div>

                <div className="bg-green-50 p-6 rounded-xl shadow-sm border border-green-100 hover:shadow-md transition duration-200">
                  <p className="text-gray-600">Resolved Tickets</p>
                  <h2 className="text-3xl font-bold text-green-700">
                    {getCount('Resolved')}
                  </h2>
                </div>
              </div>
            )}

            <button
              onClick={() => setShowCreateTicket(true)}
              className="bg-blue-600 text-white px-5 py-3 rounded-lg mt-6 hover:bg-blue-700"
            >
              Create Ticket
            </button>

            <button
              onClick={() => setShowTickets(true)}
              className="bg-green-600 text-white px-5 py-3 rounded-lg mt-6 ml-3 hover:bg-green-700"
            >
              My Tickets
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard
