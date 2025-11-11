import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
    FiLayout,
    FiDollarSign,
    FiShoppingCart,
    FiCalendar,
    FiUsers,
    FiCalendar as FiCal,
    FiMenu,
    FiX
} from 'react-icons/fi'
import './Sidebar.css'

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
    const location = useLocation()

    const menuItems = [
        { path: '/dashboard', icon: FiLayout, label: 'Dashboard' },
        { path: '/ticket-sale', icon: FiDollarSign, label: 'Ticket Sale' },
        { path: '/book-ticket', icon: FiShoppingCart, label: 'Book Ticket' },
        { path: '/events', icon: FiCalendar, label: 'Events' },
        { path: '/people', icon: FiUsers, label: 'People' },
        { path: '/calendar', icon: FiCal, label: 'Calendar' },
    ]

    return (
        <div className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
            <div className="sidebar-header">
                <h2 className="sidebar-logo">
                    {sidebarOpen ? 'Event Admin' : 'EA'}
                </h2>
                <button
                    className="sidebar-toggle"
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                >
                    {sidebarOpen ? <FiX /> : <FiMenu />}
                </button>
            </div>

            <nav className="sidebar-nav">
                {menuItems.map((item) => {
                    const Icon = item.icon
                    const isActive = location.pathname === item.path

                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`nav-item ${isActive ? 'active' : ''}`}
                        >
                            <Icon className="nav-icon" />
                            {sidebarOpen && <span className="nav-label">{item.label}</span>}
                        </Link>
                    )
                })}
            </nav>
        </div>
    )
}

export default Sidebar