import React, { useState } from 'react'
import { FiSearch, FiFilter, FiDownload, FiEye, FiDollarSign, FiShoppingCart, FiUsers } from 'react-icons/fi'
import './PageStyles.css'

const TicketSale = () => {
    const [searchTerm, setSearchTerm] = useState('')

    /*const sales = [
        { id: 1, event: 'Tech Fest 2024', customer: 'Rajesh Kumar', tickets: 2, amount: '₹2,000', date: '2024-01-10', status: 'Completed' },
        { id: 2, event: 'Cultural Night', customer: 'Priya Sharma', tickets: 3, amount: '₹3,000', date: '2024-01-12', status: 'Completed' },
        { id: 3, event: 'Sports Day', customer: 'Amit Singh', tickets: 1, amount: '₹1,000', date: '2024-01-14', status: 'Pending' },
        { id: 4, event: 'Music Concert', customer: 'Sneha Patel', tickets: 4, amount: '₹4,000', date: '2024-01-15', status: 'Completed' },
        { id: 5, event: 'Tech Fest 2024', customer: 'Vikram Mehta', tickets: 2, amount: '₹2,000', date: '2024-01-16', status: 'Completed' },
        { id: 6, event: 'Cultural Night', customer: 'Anjali Desai', tickets: 5, amount: '₹5,000', date: '2024-01-17', status: 'Refunded' },
    ]*/
    const [sales, setSales] = useState([
        {
            id: 1,
            event: "Tech Fest",
            customer: "Rajesh Kumar",
            tickets: 2,
            amount: "₹2,000",
            date: "2026-01-10",
            status: "Completed",
        },
        {
            id: 2,
            event: "Kala Vibe",
            customer: "Priya Sharma",
            tickets: 3,
            amount: "₹2,400",
            date: "2026-01-12",
            status: "Completed",
        },
        {
            id: 3,
            event: "Sports Day",
            customer: "Amit Singh",
            tickets: 1,
            amount: "₹500",
            date: "2026-01-14",
            status: "Pending",
        },
        {
            id: 4,
            event: "VibeSphere",
            customer: "Sneha Patel",
            tickets: 4,
            amount: "₹4,800",
            date: "2026-01-15",
            status: "Completed",
        },
        {
            id: 5,
            event: "Tech Fest",
            customer: "Vikram Mehta",
            tickets: 2,
            amount: "₹2,000",
            date: "2026-01-16",
            status: "Completed",
        },
        {
            id: 6,
            event: "CodeFordge",
            customer: "Anjali Desai",
            tickets: 5,
            amount: "₹3,000",
            date: "2026-01-17",
            status: "Refunded",
        },
    ]);


    const filteredSales = sales.filter(sale =>
        sale.event.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sale.customer.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const totalRevenue = sales
        .filter(s => s.status === 'Completed')
        .reduce((sum, sale) => sum + parseInt(sale.amount.replace(/[₹,]/g, '')), 0)

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1>Ticket Sales</h1>
                    <p>Manage and track all ticket sales</p>
                </div>
                <div className="header-actions">
                    <button className="btn-secondary">
                        <FiDownload /> Export
                    </button>
                </div>
            </div>

            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon" style={{ background: '#10b98120', color: '#10b981' }}>
                        <FiDollarSign />
                    </div>
                    <div className="stat-content">
                        <h3>Total Revenue</h3>
                        <p className="stat-value">₹{totalRevenue.toLocaleString('en-IN')}</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon" style={{ background: '#3b82f620', color: '#3b82f6' }}>
                        <FiShoppingCart />
                    </div>
                    <div className="stat-content">
                        <h3>Total Sales</h3>
                        <p className="stat-value">{sales.length}</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon" style={{ background: '#f59e0b20', color: '#f59e0b' }}>
                        <FiUsers />
                    </div>
                    <div className="stat-content">
                        <h3>Completed</h3>
                        <p className="stat-value">{sales.filter(s => s.status === 'Completed').length}</p>
                    </div>
                </div>
            </div>

            <div className="table-card">
                <div className="table-header">
                    <div className="search-box">
                        <FiSearch className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search by event or customer..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button className="btn-secondary">
                        <FiFilter /> Filter
                    </button>
                </div>

                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Event</th>
                            <th>Customer</th>
                            <th>Tickets</th>
                            <th>Amount</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredSales.map((sale) => (
                            <tr key={sale.id}>
                                <td>#{sale.id}</td>
                                <td>{sale.event}</td>
                                <td>{sale.customer}</td>
                                <td>{sale.tickets}</td>
                                <td className="revenue">{sale.amount}</td>
                                <td>{sale.date}</td>
                                <td>
                                    <span className={`status-badge ${sale.status.toLowerCase()}`}>
                                        {sale.status}
                                    </span>
                                </td>
                                <td>
                                    <button className="icon-btn">
                                        <FiEye />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default TicketSale