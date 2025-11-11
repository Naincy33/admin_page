/*import React, { useState } from 'react'
import { FiPlus, FiEdit, FiTrash2, FiEye, FiSearch, FiCalendar, FiMapPin, FiUsers } from 'react-icons/fi'
import './PageStyles.css'

const Events = () => {
    const [searchTerm, setSearchTerm] = useState('')
    const [showModal, setShowModal] = useState(false)
    const [editingEvent, setEditingEvent] = useState(null)

    const [events, setEvents] = useState([
        { id: 1, name: 'Tech Fest', date: '2026-01-15', time: '10:00 AM', venue: 'Main Auditorium', tickets: 500, sold: 450, status: 'Active' },
        { id: 2, name: 'Kala Vibe', date: '2026-01-20', time: '6:00 PM', venue: 'Open Air Theatre', tickets: 300, sold: 320, status: 'Active' },
        { id: 3, name: 'Sports Day', date: '2026-01-25', time: '9:00 AM', venue: 'Sports Ground', tickets: 1000, sold: 280, status: 'Active' },
        { id: 4, name: 'VibeSphere', date: '2026-02-01', time: '7:00 PM', venue: 'Main Auditorium', tickets: 200, sold: 180, status: 'Active' },
        { id: 5, name: 'CodeFordge', date: '2026-02-10', time: '9:00 AM', venue: 'Computer Lab', tickets: 100, sold: 95, status: 'Completed' },
    ])

    const filteredEvents = events.filter(event =>
        event.name.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this event?')) {
            setEvents(events.filter(event => event.id !== id))
        }
    }

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1>Events</h1>
                    <p>Manage all college events</p>
                </div>
                <button className="btn-primary" onClick={() => setShowModal(true)}>
                    <FiPlus /> Add New Event
                </button>
            </div>

            <div className="table-card">
                <div className="table-header">
                    <div className="search-box">
                        <FiSearch className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search events..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="events-grid">
                    {filteredEvents.map((event) => (
                        <div key={event.id} className="event-management-card">
                            <div className="event-card-header">
                                <h3>{event.name}</h3>
                                <span className={`status-badge ${event.status.toLowerCase()}`}>
                                    {event.status}
                                </span>
                            </div>
                            <div className="event-card-details">
                                <div className="event-detail">
                                    <FiCalendar /> {event.date}
                                </div>
                                <div className="event-detail">
                                    <FiMapPin /> {event.venue}
                                </div>
                                <div className="event-detail">
                                    <FiUsers /> {event.sold} / {event.tickets} tickets sold
                                </div>
                            </div>
                            <div className="progress-bar">
                                <div
                                    className="progress-fill"
                                    style={{ width: `${(event.sold / event.tickets) * 100}%` }}
                                />
                            </div>
                            <div className="event-card-actions">
                                <button className="icon-btn" title="View">
                                    <FiEye />
                                </button>
                                <button className="icon-btn" title="Edit" onClick={() => setEditingEvent(event)}>
                                    <FiEdit />
                                </button>
                                <button className="icon-btn danger" title="Delete" onClick={() => handleDelete(event.id)}>
                                    <FiTrash2 />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <h2>Add New Event</h2>
                        <form className="event-form">
                            <div className="form-group">
                                <label>Event Name</label>
                                <input type="text" required />
                            </div>
                            <div className="form-group">
                                <label>Date</label>
                                <input type="date" required />
                            </div>
                            <div className="form-group">
                                <label>Time</label>
                                <input type="time" required />
                            </div>
                            <div className="form-group">
                                <label>Venue</label>
                                <input type="text" required />
                            </div>
                            <div className="form-group">
                                <label>Total Tickets</label>
                                <input type="number" required />
                            </div>
                            <div className="form-actions">
                                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn-primary">
                                    Create Event
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Events
*/

import React, { useState } from "react";
import {
    FiPlus,
    FiEdit,
    FiTrash2,
    FiEye,
    FiSearch,
    FiCalendar,
    FiMapPin,
    FiUsers,
} from "react-icons/fi";
import "./PageStyles.css";

// 🔹 Import local images
import event1 from "../assets/images/event1.jpg";
import event2 from "../assets/images/event2.jpg";
import event3 from "../assets/images/event3.jpg";
import event4 from "../assets/images/event4.jpg";

const Events = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [showModal, setShowModal] = useState(false);

    // 🔹 Local Events Data
    const [events, setEvents] = useState([
        {
            id: 1,
            name: "Tech Fest 2026",
            date: "2026-01-15",
            venue: "Main Auditorium",
            tickets: 500,
            sold: 450,
            status: "Active",
            image: event1,
        },
        {
            id: 2,
            name: "Kala Vibe 2026",
            date: "2026-01-20",
            venue: "Open Air Theatre",
            tickets: 300,
            sold: 280,
            status: "Active",
            image: event2,
        },
        {
            id: 3,
            name: "Sports Day 2026",
            date: "2026-01-25",
            venue: "Sports Ground",
            tickets: 1000,
            sold: 750,
            status: "Active",
            image: event3,
        },
        {
            id: 4,
            name: "VibeSphere",
            date: "2026-02-01",
            venue: "Main Auditorium",
            tickets: 200,
            sold: 160,
            status: "Upcoming",
            image: event4,
        },
    ]);

    const filteredEvents = events.filter((event) =>
        event.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this event?")) {
            setEvents(events.filter((event) => event.id !== id));
        }
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1>Events</h1>
                    <p>Manage all college events</p>
                </div>
                <button className="btn-primary" onClick={() => setShowModal(true)}>
                    <FiPlus /> Add New Event
                </button>
            </div>

            <div className="table-card">
                <div className="table-header">
                    <div className="search-box">
                        <FiSearch className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search events..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {/* 🔹 Events Grid */}
                <div className="event-card-grid">
                    {filteredEvents.map((event) => (
                        <div key={event.id} className="event-card">
                            <div className="event-image">
                                <img src={event.image} alt={event.name} />
                            </div>

                            <div className="event-info">
                                <div className="event-content">
                                    <h3>{event.name}</h3>
                                    <span className={`status ${event.status.toLowerCase()}`}>
                                        {event.status}
                                    </span>

                                    <p className="event-detail">
                                        <FiCalendar /> {event.date}
                                    </p>
                                    <p className="event-detail">
                                        <FiMapPin /> {event.venue}
                                    </p>
                                    <p className="event-detail">
                                        <FiUsers /> {event.sold} / {event.tickets} tickets sold
                                    </p>
                                </div>

                                <div>
                                    <div className="progress-bar">
                                        <div
                                            className="progress-fill"
                                            style={{
                                                width: `${(event.sold / event.tickets) * 100}%`,
                                            }}
                                        ></div>
                                    </div>

                                    <div className="event-actions">
                                        <button className="icon-btn">
                                            <FiEye />
                                        </button>
                                        <button className="icon-btn">
                                            <FiEdit />
                                        </button>
                                        <button
                                            className="icon-btn danger"
                                            onClick={() => handleDelete(event.id)}
                                        >
                                            <FiTrash2 />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* 🔹 Modal (Optional, can be styled later) */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <h2>Add New Event</h2>
                        <form className="event-form">
                            <div className="form-group">
                                <label>Event Name</label>
                                <input type="text" required />
                            </div>
                            <div className="form-group">
                                <label>Date</label>
                                <input type="date" required />
                            </div>
                            <div className="form-group">
                                <label>Venue</label>
                                <input type="text" required />
                            </div>
                            <div className="form-group">
                                <label>Total Tickets</label>
                                <input type="number" required />
                            </div>
                            <div className="form-actions">
                                <button
                                    type="button"
                                    className="btn-secondary"
                                    onClick={() => setShowModal(false)}
                                >
                                    Cancel
                                </button>
                                <button type="submit" className="btn-primary">
                                    Create Event
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Events;
