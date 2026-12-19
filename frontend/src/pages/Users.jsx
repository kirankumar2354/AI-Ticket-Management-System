
import { useEffect, useState } from 'react'

function Users({ onBack }) {
  const [users, setUsers] = useState([])
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('Agent')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [editId, setEditId] = useState(null)
  const [editEmail, setEditEmail] = useState('')
  const [editRole, setEditRole] = useState('Agent')

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      const response = await fetch(
        'http://https://sixth-kick-continuity-consecutive.trycloudflare.com/api/auth/admin/users/',
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('access')}`,
          },
        }
      )

      const data = await response.json()

      if (response.ok) {
        setUsers(data)
      } else {
        setError('Unable to load users')
      }
    } catch (error) {
      setError('Server connection failed')
    } finally {
      setLoading(false)
    }
  }

  const handleCreateUser = async (e) => {
    e.preventDefault()
    setError('')
    setMessage('')

    try {
      const response = await fetch(
        'http://https://sixth-kick-continuity-consecutive.trycloudflare.com/api/auth/admin/create-user/',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('access')}`,
          },
          body: JSON.stringify({
            username,
            email,
            password,
            role,
          }),
        }
      )

      const data = await response.json()

      if (response.ok) {
        setMessage('User created successfully!')
        setUsername('')
        setEmail('')
        setPassword('')
        setRole('Agent')
        fetchUsers()
      } else {
        setError(
          data.username?.[0] ||
          data.email?.[0] ||
          data.password?.[0] ||
          data.role?.[0] ||
          data.detail ||
          'Unable to create user'
        )
      }
    } catch (error) {
      setError('Server connection failed')
    }
  }
  const handleEditUser = (user) => {
  setEditId(user.id)
  setEditEmail(user.email)
  setEditRole(user.role)
  setError('')
  setMessage('')
}

  const handleUpdateUser = async (e) => {
  e.preventDefault()
  setError('')
  setMessage('')

  try {
    const response = await fetch(
      `http://https://sixth-kick-continuity-consecutive.trycloudflare.com/api/auth/admin/users/update/${editId}/`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('access')}`,
        },
        body: JSON.stringify({
          email: editEmail,
          role: editRole,
        }),
      }
    )

    const data = await response.json()

    if (response.ok) {
      setMessage('User updated successfully!')
      setEditId(null)
      setEditEmail('')
      setEditRole('Agent')
      fetchUsers()
    } else {
      setError(
        data.email?.[0] ||
        data.role?.[0] ||
        data.detail ||
        'Unable to update user'
      )
    }
  } catch (error) {
    setError('Server connection failed')
  }
} 

  const handleDeleteUser = async (user) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${user.username}?`
    )

    if (!confirmDelete) {
      return
    }

    setError('')
    setMessage('')

    try {
      const response = await fetch(
        `http://https://sixth-kick-continuity-consecutive.trycloudflare.com/api/auth/admin/users/${user.id}/`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${localStorage.getItem('access')}`,
          },
        }
      )

      if (response.status === 204) {
        setMessage('User deleted successfully!')
        fetchUsers()
      } else {
        const data = await response.json()
        setError(data.detail || 'Unable to delete user')
      }
    } catch (error) {
      setError('Server connection failed')
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <button
        onClick={onBack}
        className="bg-gray-700 text-white px-5 py-2 rounded-lg mb-6"
      >
        Back to Dashboard
      </button>

      <h1 className="text-3xl font-bold mb-6">User Management</h1>

      {/* CREATE USER FORM */}
      <div className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl font-bold mb-5">Create New User</h2>

        <form onSubmit={handleCreateUser}>
          <div className="mb-4">
            <label className="block mb-2 font-medium">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border p-3 rounded-lg"
              placeholder="Enter username"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-medium">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border p-3 rounded-lg"
              placeholder="Enter email"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-medium">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border p-3 rounded-lg"
              placeholder="Enter password"
              required
            />
          </div>

          <div className="mb-5">
            <label className="block mb-2 font-medium">Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full border p-3 rounded-lg"
            >
              <option value="Agent">Agent</option>
              <option value="Customer">Customer</option>
            </select>
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Create User
          </button>
        </form>
      </div>

      {message && <p className="text-green-600 mb-4">{message}</p>}
      {error && <p className="text-red-600 mb-4">{error}</p>}


      {/* EDIT USER FORM */}
{editId !== null && (
  <div className="bg-white p-6 rounded-xl shadow mb-8">
    <h2 className="text-2xl font-bold mb-5">Edit User</h2>

    <form onSubmit={handleUpdateUser}>
      <div className="mb-4">
        <label className="block mb-2 font-medium">Email</label>
        <input
          type="email"
          value={editEmail}
          onChange={(e) => setEditEmail(e.target.value)}
          className="w-full border p-3 rounded-lg"
          required
        />
      </div>

      <div className="mb-5">
        <label className="block mb-2 font-medium">Role</label>
        <select
          value={editRole}
          onChange={(e) => setEditRole(e.target.value)}
          className="w-full border p-3 rounded-lg"
        >
          <option value="Agent">Agent</option>
          <option value="Customer">Customer</option>
        </select>
      </div>

      <button
        type="submit"
        className="bg-green-600 text-white px-6 py-3 rounded-lg mr-3"
      >
        Update User
      </button>

      <button
        type="button"
        onClick={() => setEditId(null)}
        className="bg-gray-500 text-white px-6 py-3 rounded-lg"
      >
        Cancel
      </button>
    </form>
  </div>
)}

      {/* USER LIST */}
      <h2 className="text-2xl font-bold mb-5">All Users</h2>

      {loading && <p>Loading users...</p>}

      {!loading && (
        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-4">ID</th>
                <th className="p-4">Username</th>
                <th className="p-4">Email</th>
                <th className="p-4">Role</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-t">
                  <td className="p-4">{user.id}</td>
                  <td className="p-4">{user.username}</td>
                  <td className="p-4">{user.email}</td>
                  <td className="p-4">{user.role}</td>
                  <td className="p-4">
  {user.role !== 'Admin' && (
    <>
      <button
        onClick={() => handleEditUser(user)}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg mr-2 hover:bg-blue-700"
      >
        Edit
      </button>

      <button
        onClick={() => handleDeleteUser(user)}
        className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
      >
        Delete
      </button>
    </>
  )}
</td>
                </tr>
              ))}
            </tbody>
          </table>

          {users.length === 0 && (
            <p className="p-4">No users found.</p>
          )}
        </div>
      )}
    </div>
  )
}

export default Users
