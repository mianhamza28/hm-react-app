import { useEffect, useState } from 'react'
import './App.css'

const API_URL = 'https://hm-sql-api.centralus.cloudapp.azure.com'

function App() {
  const [users, setUsers] = useState([])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('')

  async function loadUsers() {
    setStatus('Loading...')
    try {
      const res = await fetch(API_URL + '/users')
      if (!res.ok) throw new Error('Server error ' + res.status)
      setUsers(await res.json())
      setStatus('')
    } catch (err) {
      setStatus('Error: ' + err.message)
    }
  }

  async function addUser(e) {
    e.preventDefault()
    try {
      const res = await fetch(API_URL + '/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email }),
      })
      if (!res.ok) throw new Error('Server error ' + res.status)
      setName('')
      setEmail('')
      loadUsers()
    } catch (err) {
      setStatus('Error: ' + err.message)
    }
  }

  useEffect(() => {
    loadUsers()
  }, [])

  return (
    <div className="container">
      <h1>Users</h1>

      <form onSubmit={addUser}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          required
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
        />
        <button type="submit">Add User</button>
      </form>

      <p className="status">{status}</p>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default App
