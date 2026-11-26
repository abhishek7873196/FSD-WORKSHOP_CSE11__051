import { useState } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import SignUp from './components/signUp.jsx'
import Login from './components/Login.jsx'
import Dashboard from './components/Dashboard.jsx'

function App() {
  const [loggedInUser, setLoggedInUser] = useState(null)
  const navigate = useNavigate()

  const handleAuthSuccess = (user) => {
    setLoggedInUser(user)
    navigate("/dashboard")
  }

  const handleLogout = () => {
    setLoggedInUser(null)
    navigate("/login")
  }

  return (
    <Routes>
      <Route path="/" element={<SignUp onSuccess={handleAuthSuccess} />} />
      <Route path="/login" element={<Login onSuccess={handleAuthSuccess} />} />
      <Route path="/dashboard" element={<Dashboard onLogout={handleLogout} />} />
    </Routes>
  )
}

export default App