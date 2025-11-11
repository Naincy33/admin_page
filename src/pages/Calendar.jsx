import React, { useState } from 'react'
import { FiChevronLeft, FiChevronRight, FiPlus, FiCalendar as FiCal } from 'react-icons/fi'
import './PageStyles.css'

const Calendar = () => {
    const [currentDate, setCurrentDate] = useState(new Date())
    const [selectedDate, setSelectedDate] = useState(null)

    const events = [
        { id: 1, name: 'Tech Fest 2024', date: '2024-01-15', time: '10:00 AM', color: '#3b82f6' },
        { id: 2, name: 'Cultural Night', date: '2024-01-20', time: '6:00 PM', color: '#10b981' },
        { id: 3, name: 'Sports Day', date: '2024-01-25', time: '9:00 AM', color: '#f59e0b' },
        { id: 4, name: 'Music Concert', date: '2024-02-01', time: '7:00 PM', color: '#ef4444' },
        { id: 5, name: 'Hackathon 2024', date: '2024-02-10', time: '9:00 AM', color: '#8b5cf6' },
    ]

    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

    const getDaysInMonth = (date) => {
        const year = date.getFullYear()
        const month = date.getMonth()
        const firstDay = new Date(year, month, 1)
        const lastDay = new Date(year, month + 1, 0)
        const daysInMonth = lastDay.getDate()
        const startingDayOfWeek = firstDay.getDay()

        const days = []

        // Add empty cells for days before the first day of the month
        for (let i = 0; i < startingDayOfWeek; i++) {
            days.push(null)
        }

        // Add all days of the month
        for (let i = 1; i <= daysInMonth; i++) {
            days.push(new Date(year, month, i))
        }

        return days
    }

    const getEventsForDate = (date) => {
        if (!date) return []
        const dateStr = date.toISOString().split('T')[0]
        return events.filter(event => event.date === dateStr)
    }

    const previousMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))
    }

    const nextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))
    }

    const days = getDaysInMonth(currentDate)
    const today = new Date()
    const isToday = (date) => {
        if (!date) return false
        return date.toDateString() === today.toDateString()
    }

    const upcomingEvents = events
        .filter(event => new Date(event.date) >= today)
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .slice(0, 5)

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1>Calendar</h1>
                    <p>View and manage events calendar</p>
                </div>
                <button className="btn-primary">
                    <FiPlus /> Add Event
                </button>
            </div>

            <div className="calendar-layout">
                <div className="calendar-main">
                    <div className="calendar-header">
                        <button className="calendar-nav-btn" onClick={previousMonth}>
                            <FiChevronLeft />
                        </button>
                        <h2>
                            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                        </h2>
                        <button className="calendar-nav-btn" onClick={nextMonth}>
                            <FiChevronRight />
                        </button>
                    </div>

                    <div className="calendar-grid">
                        {dayNames.map(day => (
                            <div key={day} className="calendar-day-header">
                                {day}
                            </div>
                        ))}

                        {days.map((date, index) => {
                            const dayEvents = getEventsForDate(date)
                            const isCurrentDay = isToday(date)
                            const isSelected = selectedDate && date && date.toDateString() === selectedDate.toDateString()

                            return (
                                <div
                                    key={index}
                                    className={`calendar-day ${!date ? 'empty' : ''} ${isCurrentDay ? 'today' : ''} ${isSelected ? 'selected' : ''}`}
                                    onClick={() => date && setSelectedDate(date)}
                                >
                                    {date && (
                                        <>
                                            <div className="calendar-day-number">{date.getDate()}</div>
                                            <div className="calendar-day-events">
                                                {dayEvents.slice(0, 2).map(event => (
                                                    <div
                                                        key={event.id}
                                                        className="calendar-event-dot"
                                                        style={{ background: event.color }}
                                                        title={event.name}
                                                    />
                                                ))}
                                                {dayEvents.length > 2 && (
                                                    <div className="calendar-event-more">+{dayEvents.length - 2}</div>
                                                )}
                                            </div>
                                        </>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                </div>

                <div className="calendar-sidebar">
                    <div className="upcoming-events">
                        <h3>
                            <FiCal /> Upcoming Events
                        </h3>
                        {upcomingEvents.length > 0 ? (
                            <div className="events-list">
                                {upcomingEvents.map(event => (
                                    <div key={event.id} className="event-item">
                                        <div className="event-item-color" style={{ background: event.color }} />
                                        <div className="event-item-content">
                                            <h4>{event.name}</h4>
                                            <p>{event.date} • {event.time}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="no-events">No upcoming events</p>
                        )}
                    </div>

                    {selectedDate && (
                        <div className="selected-date-events">
                            <h3>
                                Events on {selectedDate.toLocaleDateString('en-IN', {
                                    weekday: 'long',
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}
                            </h3>
                            {getEventsForDate(selectedDate).length > 0 ? (
                                <div className="events-list">
                                    {getEventsForDate(selectedDate).map(event => (
                                        <div key={event.id} className="event-item">
                                            <div className="event-item-color" style={{ background: event.color }} />
                                            <div className="event-item-content">
                                                <h4>{event.name}</h4>
                                                <p>{event.time}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="no-events">No events on this date</p>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Calendar

