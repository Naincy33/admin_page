/*
import React, { useState } from 'react'
import { FiCalendar, FiClock, FiMapPin, FiUsers, FiDollarSign } from 'react-icons/fi'
import './PageStyles.css'

const BookTicket = () => {
    const [selectedEvent, setSelectedEvent] = useState(null)
    const [ticketCount, setTicketCount] = useState(1)
    const [customerName, setCustomerName] = useState('')
    const [customerEmail, setCustomerEmail] = useState('')
    const [customerPhone, setCustomerPhone] = useState('')

   
    const [events, setEvents] = useState([
        {
            id: 1,
            name: "Tech Fest",
            date: "2026-01-15",
            time: "10:00 AM",
            venue: "Main Auditorium",
            price: 1000,
            available: 50,
            status: "Active",
        },
        {
            id: 2,
            name: "Kala Vibe",
            date: "2026-01-20",
            time: "6:00 PM",
            venue: "Open Air Theatre",
            price: 800,
            available: 30,
            status: "Active",
        },
        {
            id: 3,
            name: "Sports Day",
            date: "2026-01-25",
            time: "9:00 AM",
            venue: "Sports Ground",
            price: 500,
            available: 100,
            status: "Active",
        },
        {
            id: 4,
            name: "VibeSphere",
            date: "2026-02-01",
            time: "7:00 PM",
            venue: "Main Auditorium",
            price: 1200,
            available: 20,
            status: "Active",
        },
        {
            id: 5,
            name: "CodeFordge",
            date: "2026-02-10",
            time: "9:00 AM",
            venue: "Computer Lab",
            price: 600,
            available: 40,
            status: "Completed",
        },
    ]);


    const handleBookTicket = (e) => {
        e.preventDefault()
        if (!selectedEvent || !customerName || !customerEmail || !customerPhone) {
            alert('Please fill all fields')
            return
        }
        alert(`Ticket booked successfully for ${selectedEvent.name}!`)
        // Reset form
        setSelectedEvent(null)
        setTicketCount(1)
        setCustomerName('')
        setCustomerEmail('')
        setCustomerPhone('')
    }

    const totalAmount = selectedEvent ? selectedEvent.price * ticketCount : 0

    return (
        <div className="page-container">
            <div className="page-header">
                <h1>Book Ticket</h1>
                <p>Book tickets for upcoming events</p>
            </div>

            <div className="book-ticket-layout">
                <div className="events-list">
                    <h3>Available Events</h3>
                    {events.map((event) => (
                        <div
                            key={event.id}
                            className={`event-card ${selectedEvent?.id === event.id ? 'selected' : ''}`}
                            onClick={() => setSelectedEvent(event)}
                        >
                            <div className="event-header">
                                <h4>{event.name}</h4>
                                <span className="event-price">₹{event.price}</span>
                            </div>
                            <div className="event-details">
                                <div className="event-detail">
                                    <FiCalendar /> {event.date}
                                </div>
                                <div className="event-detail">
                                    <FiClock /> {event.time}
                                </div>
                                <div className="event-detail">
                                    <FiMapPin /> {event.venue}
                                </div>
                                <div className="event-detail">
                                    <FiUsers /> {event.available} tickets available
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="booking-form-card">
                    <h3>Booking Details</h3>
                    {selectedEvent ? (
                        <form onSubmit={handleBookTicket} className="booking-form">
                            <div className="form-group">
                                <label>Event</label>
                                <input type="text" value={selectedEvent.name} disabled />
                            </div>

                            <div className="form-group">
                                <label>Number of Tickets</label>
                                <div className="ticket-counter">
                                    <button
                                        type="button"
                                        onClick={() => setTicketCount(Math.max(1, ticketCount - 1))}
                                        disabled={ticketCount <= 1}
                                    >
                                        -
                                    </button>
                                    <input
                                        type="number"
                                        value={ticketCount}
                                        onChange={(e) => setTicketCount(Math.max(1, parseInt(e.target.value) || 1))}
                                        min="1"
                                        max={selectedEvent.available}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setTicketCount(Math.min(selectedEvent.available, ticketCount + 1))}
                                        disabled={ticketCount >= selectedEvent.available}
                                    >
                                        +
                                    </button>
                                </div>
                                <small>Max {selectedEvent.available} tickets available</small>
                            </div>

                            <div className="form-group">
                                <label>Customer Name</label>
                                <input
                                    type="text"
                                    value={customerName}
                                    onChange={(e) => setCustomerName(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Email</label>
                                <input
                                    type="email"
                                    value={customerEmail}
                                    onChange={(e) => setCustomerEmail(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Phone Number</label>
                                <input
                                    type="tel"
                                    value={customerPhone}
                                    onChange={(e) => setCustomerPhone(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="total-amount">
                                <div className="total-row">
                                    <span>Ticket Price:</span>
                                    <span>₹{selectedEvent.price} × {ticketCount}</span>
                                </div>
                                <div className="total-row final">
                                    <span>Total Amount:</span>
                                    <span>₹{totalAmount.toLocaleString('en-IN')}</span>
                                </div>
                            </div>

                            <button type="submit" className="btn-primary">
                                <FiDollarSign /> Book Ticket
                            </button>
                        </form>
                    ) : (
                        <div className="no-selection">
                            <p>Please select an event to book tickets</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default BookTicket
*/

import React, { useState } from "react";
import {
    FiCalendar,
    FiClock,
    FiMapPin,
    FiUsers,
    FiDollarSign,
} from "react-icons/fi";
import "./PageStyles.css";

// Import event images
import event1 from "../assets/images/event1.jpg";
import event2 from "../assets/images/event2.jpg";
import event3 from "../assets/images/event3.jpg";
import event4 from "../assets/images/event4.jpg";
import event5 from "../assets/images/event4.jpg";

const BookTicket = () => {
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [ticketCount, setTicketCount] = useState(1);
    const [customerName, setCustomerName] = useState("");
    const [customerEmail, setCustomerEmail] = useState("");
    const [customerPhone, setCustomerPhone] = useState("");

    const [events] = useState([
        {
            id: 1,
            name: "Tech Fest 2026",
            date: "2026-01-15",
            time: "10:00 AM",
            venue: "Main Auditorium",
            price: 1000,
            available: 50,
            image: event1,
        },
        {
            id: 2,
            name: "Kala Vibe 2026",
            date: "2026-01-20",
            time: "6:00 PM",
            venue: "Open Air Theatre",
            price: 800,
            available: 30,
            image: event2,
        },
        {
            id: 3,
            name: "Sports Day 2026",
            date: "2026-01-25",
            time: "9:00 AM",
            venue: "Sports Ground",
            price: 500,
            available: 100,
            image: event3,
        },
        {
            id: 4,
            name: "VibeSphere",
            date: "2026-02-01",
            time: "7:00 PM",
            venue: "Main Auditorium",
            price: 1200,
            available: 20,
            image: event4,
        },
        {
            id: 5,
            name: "CodeForge",
            date: "2026-02-10",
            time: "9:00 AM",
            venue: "Computer Lab",
            price: 600,
            available: 40,
            image: event5,
        },
    ]);

    const handleBookTicket = (e) => {
        e.preventDefault();
        if (!selectedEvent || !customerName || !customerEmail || !customerPhone) {
            alert("Please fill all fields before booking!");
            return;
        }

        alert(
            `🎟️ Ticket booked successfully for ${selectedEvent.name}!\nTotal: ₹${selectedEvent.price * ticketCount
            }`
        );

        // Reset form
        setSelectedEvent(null);
        setTicketCount(1);
        setCustomerName("");
        setCustomerEmail("");
        setCustomerPhone("");
    };

    const totalAmount = selectedEvent ? selectedEvent.price * ticketCount : 0;

    return (
        <div className="page-container">
            <div className="page-header">
                <h1>Book Ticket</h1>
                <p>Book tickets for upcoming college events</p>
            </div>

            <div className="book-ticket-layout">
                {/* 🔹 Event List Section */}
                <div className="event-card-grid">
                    {events.map((event) => (
                        <div
                            key={event.id}
                            className={`event-card ${selectedEvent?.id === event.id ? "selected" : ""
                                }`}
                            onClick={() => setSelectedEvent(event)}
                        >
                            <div className="event-image">
                                <img src={event.image} alt={event.name} />
                            </div>

                            <div className="event-info">
                                <div className="event-content">
                                    <h3>{event.name}</h3>
                                    <p className="event-detail">
                                        <FiCalendar /> {event.date}
                                    </p>
                                    <p className="event-detail">
                                        <FiClock /> {event.time}
                                    </p>
                                    <p className="event-detail">
                                        <FiMapPin /> {event.venue}
                                    </p>
                                    <p className="event-detail">
                                        <FiUsers /> {event.available} tickets available
                                    </p>
                                </div>

                                <div className="event-price">₹{event.price}</div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* 🔹 Booking Form Section */}
                <div className="booking-form-card">
                    <h3>Booking Details</h3>
                    {selectedEvent ? (
                        <form onSubmit={handleBookTicket} className="booking-form">
                            <div className="form-group">
                                <label>Event</label>
                                <input type="text" value={selectedEvent.name} disabled />
                            </div>

                            <div className="form-group">
                                <label>Number of Tickets</label>
                                <div className="ticket-counter">
                                    <button
                                        type="button"
                                        onClick={() => setTicketCount(Math.max(1, ticketCount - 1))}
                                    >
                                        -
                                    </button>
                                    <input
                                        type="number"
                                        value={ticketCount}
                                        onChange={(e) =>
                                            setTicketCount(
                                                Math.max(1, parseInt(e.target.value) || 1)
                                            )
                                        }
                                        min="1"
                                        max={selectedEvent.available}
                                    />
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setTicketCount(
                                                Math.min(selectedEvent.available, ticketCount + 1)
                                            )
                                        }
                                    >
                                        +
                                    </button>
                                </div>
                                <small>Max {selectedEvent.available} tickets available</small>
                            </div>

                            <div className="form-group">
                                <label>Customer Name</label>
                                <input
                                    type="text"
                                    value={customerName}
                                    onChange={(e) => setCustomerName(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Email</label>
                                <input
                                    type="email"
                                    value={customerEmail}
                                    onChange={(e) => setCustomerEmail(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Phone Number</label>
                                <input
                                    type="tel"
                                    value={customerPhone}
                                    onChange={(e) => setCustomerPhone(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="total-amount">
                                <div className="total-row">
                                    <span>Ticket Price:</span>
                                    <span>
                                        ₹{selectedEvent.price} × {ticketCount}
                                    </span>
                                </div>
                                <div className="total-row final">
                                    <span>Total Amount:</span>
                                    <span>₹{totalAmount.toLocaleString("en-IN")}</span>
                                </div>
                            </div>

                            <button type="submit" className="btn-primary">
                                <FiDollarSign /> Book Ticket
                            </button>
                        </form>
                    ) : (
                        <div className="no-selection">
                            <p>Please select an event to book tickets</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default BookTicket;
