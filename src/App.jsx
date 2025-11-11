import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import TicketSale from './pages/TicketSale'
import BookTicket from './pages/BookTicket'
import Events from './pages/Events'
import People from './pages/People'
import Calendar from './pages/Calendar'
import './App.css'

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <Router>
      <div className="app-container">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <div className={`main-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/ticket-sale" element={<TicketSale />} />
            <Route path="/book-ticket" element={<BookTicket />} />
            <Route path="/events" element={<Events />} />
            <Route path="/people" element={<People />} />
            <Route path="/calendar" element={<Calendar />} />
          </Routes>
        </div>
      </div>
    </Router>
  )
}

export default App
