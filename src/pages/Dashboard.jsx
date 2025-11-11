/*import React from 'react'
import { FiUsers, FiDollarSign, FiCalendar, FiShoppingCart } from 'react-icons/fi'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import './PageStyles.css'

const Dashboard = () => {
    const stats = [
        { title: 'Total Events', value: '24', icon: FiCalendar, color: '#3b82f6', change: '+12%' },
        { title: 'Ticket Sales', value: '₹1,24,500', icon: FiDollarSign, color: '#10b981', change: '+8%' },
        { title: 'Total Users', value: '1,234', icon: FiUsers, color: '#f59e0b', change: '+15%' },
        { title: 'Bookings', value: '856', icon: FiShoppingCart, color: '#ef4444', change: '+5%' },
    ]

    const salesData = [
        { name: 'Jan', sales: 4000, bookings: 2400 },
        { name: 'Feb', sales: 3000, bookings: 1398 },
        { name: 'Mar', sales: 2000, bookings: 9800 },
        { name: 'Apr', sales: 2780, bookings: 3908 },
        { name: 'May', sales: 1890, bookings: 4800 },
        { name: 'Jun', sales: 2390, bookings: 3800 },
    ]

    const recentEvents = [
        { id: 1, name: 'Tech Fest 2024', date: '2024-01-15', tickets: 450, revenue: '₹45,000' },
        { id: 2, name: 'Cultural Night', date: '2024-01-20', tickets: 320, revenue: '₹32,000' },
        { id: 3, name: 'Sports Day', date: '2024-01-25', tickets: 280, revenue: '₹28,000' },
        { id: 4, name: 'Music Concert', date: '2024-02-01', tickets: 500, revenue: '₹50,000' },
    ]

    return (
        <div className="page-container">
            <div className="page-header">
                <h1>Dashboard</h1>
                <p>Welcome to College Event Management System</p>
            </div>

            <div className="stats-grid">
                {stats.map((stat, index) => {
                    const Icon = stat.icon
                    return (
                        <div key={index} className="stat-card">
                            <div className="stat-icon" style={{ background: `${stat.color}20`, color: stat.color }}>
                                <Icon />
                            </div>
                            <div className="stat-content">
                                <h3>{stat.title}</h3>
                                <p className="stat-value">{stat.value}</p>
                                <span className="stat-change positive">{stat.change}</span>
                            </div>
                        </div>
                    )
                })}
            </div>

            <div className="charts-grid">
                <div className="chart-card">
                    <h3>Sales Overview</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={salesData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="sales" stroke="#3b82f6" strokeWidth={2} />
                            <Line type="monotone" dataKey="bookings" stroke="#10b981" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-card">
                    <h3>Monthly Revenue</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={salesData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="sales" fill="#3b82f6" />
                            <Bar dataKey="bookings" fill="#10b981" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="table-card">
                <h3>Recent Events</h3>
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Event Name</th>
                            <th>Date</th>
                            <th>Tickets Sold</th>
                            <th>Revenue</th>
                        </tr>
                    </thead>
                    <tbody>
                        {recentEvents.map((event) => (
                            <tr key={event.id}>
                                <td>{event.name}</td>
                                <td>{event.date}</td>
                                <td>{event.tickets}</td>
                                <td className="revenue">{event.revenue}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Dashboard*/


import React from 'react'
import { FiUsers, FiDollarSign, FiCalendar, FiShoppingCart } from 'react-icons/fi'
import {
    AreaChart,
    Area,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from 'recharts'
import './PageStyles.css'

const Dashboard = () => {
    const stats = [
        { title: 'Total Events', value: '24', icon: FiCalendar, colorClass: 'purple1', change: '+12%' },
        { title: 'Ticket Sales', value: '₹1,24,500', icon: FiDollarSign, colorClass: 'purple2', change: '+8%' },
        { title: 'Total Users', value: '1,234', icon: FiUsers, colorClass: 'purple3', change: '+15%' },
        { title: 'Bookings', value: '856', icon: FiShoppingCart, colorClass: 'purple4', change: '+5%' },
    ]

    const salesData = [
        { name: 'Jan', sales: 4000, bookings: 2400 },
        { name: 'Feb', sales: 3000, bookings: 1398 },
        { name: 'Mar', sales: 2000, bookings: 9800 },
        { name: 'Apr', sales: 2780, bookings: 3908 },
        { name: 'May', sales: 1890, bookings: 4800 },
        { name: 'Jun', sales: 2390, bookings: 3800 },
    ]

    const recentEvents = [
        { id: 1, name: 'Tech Fest', date: '2026-01-15', tickets: 450, revenue: '₹45,000' },
        { id: 2, name: 'Kala Vibe', date: '2026-01-20', tickets: 320, revenue: '₹32,000' },
        { id: 3, name: 'Sports Day', date: '2026-01-25', tickets: 280, revenue: '₹28,000' },
        { id: 4, name: 'VibeSphere', date: '2026-02-01', tickets: 500, revenue: '₹50,000' },
    ]

    return (
        <div className="page-container">
            <div className="page-header">
                <h1>Dashboard</h1>
                <p>Welcome to College Event Management System</p>
            </div>

            {/* ==== Stats Section ==== */}
            <div className="stats-grid">
                {stats.map((stat, index) => {
                    const Icon = stat.icon
                    return (
                        <div key={index} className="stat-card hover-animate">
                            <div className={`stat-icon ${stat.colorClass}`}>
                                <Icon />
                            </div>
                            <div className="stat-content">
                                <h3>{stat.title}</h3>
                                <p className="stat-value">{stat.value}</p>
                                <span className="stat-change positive">{stat.change}</span>
                            </div>
                        </div>
                    )
                })}
            </div>

            {/* ==== Charts Section ==== */}
            <div className="charts-grid">
                <div className="chart-card">
                    <h3>Sales Overview</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <AreaChart data={salesData}>
                            <defs>
                                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#a855f7" stopOpacity={0.4} />
                                    <stop offset="100%" stopColor="#a855f7" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorBookings" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#c084fc" stopOpacity={0.4} />
                                    <stop offset="100%" stopColor="#c084fc" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" className="chart-grid" />
                            <XAxis dataKey="name" stroke="#9ca3af" />
                            <YAxis stroke="#9ca3af" />
                            <Tooltip
                                contentStyle={{ borderRadius: 10, background: '#fff' }}
                                labelStyle={{ color: '#6b21a8' }}
                            />
                            <Legend />
                            <Area
                                type="monotone"
                                dataKey="sales"
                                stroke="#a855f7"
                                fill="url(#colorSales)"
                                strokeWidth={2}
                                animationDuration={1500}
                            />
                            <Area
                                type="monotone"
                                dataKey="bookings"
                                stroke="#c084fc"
                                fill="url(#colorBookings)"
                                strokeWidth={2}
                                animationDuration={1500}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-card">
                    <h3>Monthly Revenue</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={salesData}>
                            <CartesianGrid strokeDasharray="3 3" className="chart-grid" />
                            <XAxis dataKey="name" stroke="#9ca3af" />
                            <YAxis stroke="#9ca3af" />
                            <Tooltip
                                contentStyle={{ borderRadius: 10, background: '#fff' }}
                                labelStyle={{ color: '#6b21a8' }}
                            />
                            <Legend />
                            <Bar dataKey="sales" fill="#a855f7" radius={[6, 6, 0, 0]} barSize={20} />
                            <Bar dataKey="bookings" fill="#c084fc" radius={[6, 6, 0, 0]} barSize={20} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* ==== Recent Events ==== */}
            <div className="table-card">
                <h3>Recent Events</h3>
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Event Name</th>
                            <th>Date</th>
                            <th>Tickets Sold</th>
                            <th>Revenue</th>
                        </tr>
                    </thead>
                    <tbody>
                        {recentEvents.map((event) => (
                            <tr key={event.id}>
                                <td>{event.name}</td>
                                <td>{event.date}</td>
                                <td>{event.tickets}</td>
                                <td className="revenue">{event.revenue}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Dashboard
