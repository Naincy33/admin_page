/*import React, { useState } from 'react'
import { FiSearch, FiUserPlus, FiMail, FiPhone, FiCalendar, FiEdit, FiTrash2 } from 'react-icons/fi'
import './PageStyles.css'

const People = () => {
    const [searchTerm, setSearchTerm] = useState('')
    const [filterRole, setFilterRole] = useState('All')

    const people = [
        { id: 1, name: 'Rajesh Kumar', email: 'rajesh@example.com', phone: '+91 98765 43210', role: 'Student', events: 5, joinDate: '2023-01-15' },
        { id: 2, name: 'Priya Sharma', email: 'priya@example.com', phone: '+91 98765 43211', role: 'Student', events: 8, joinDate: '2023-02-20' },
        { id: 3, name: 'Amit Singh', email: 'amit@example.com', phone: '+91 98765 43212', role: 'Organizer', events: 12, joinDate: '2022-11-10' },
        { id: 4, name: 'Sneha Patel', email: 'sneha@example.com', phone: '+91 98765 43213', role: 'Student', events: 3, joinDate: '2023-03-05' },
        { id: 5, name: 'Vikram Mehta', email: 'vikram@example.com', phone: '+91 98765 43214', role: 'Admin', events: 20, joinDate: '2022-08-15' },
        { id: 6, name: 'Anjali Desai', email: 'anjali@example.com', phone: '+91 98765 43215', role: 'Student', events: 6, joinDate: '2023-04-12' },
        { id: 7, name: 'Rohit Verma', email: 'rohit@example.com', phone: '+91 98765 43216', role: 'Organizer', events: 15, joinDate: '2022-12-01' },
        { id: 8, name: 'Kavita Reddy', email: 'kavita@example.com', phone: '+91 98765 43217', role: 'Student', events: 4, joinDate: '2023-05-20' },
    ]

    const filteredPeople = people.filter(person => {
        const matchesSearch = person.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            person.email.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesRole = filterRole === 'All' || person.role === filterRole
        return matchesSearch && matchesRole
    })

    const roleCounts = {
        All: people.length,
        Student: people.filter(p => p.role === 'Student').length,
        Organizer: people.filter(p => p.role === 'Organizer').length,
        Admin: people.filter(p => p.role === 'Admin').length,
    }

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1>People</h1>
                    <p>Manage users and participants</p>
                </div>
                <button className="btn-primary">
                    <FiUserPlus /> Add Person
                </button>
            </div>

            <div className="stats-grid">
                {Object.entries(roleCounts).map(([role, count]) => (
                    <div
                        key={role}
                        className={`stat-card ${filterRole === role ? 'selected' : ''}`}
                        onClick={() => setFilterRole(role)}
                        style={{ cursor: 'pointer' }}
                    >
                        <div className="stat-content">
                            <h3>{role}</h3>
                            <p className="stat-value">{count}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="table-card">
                <div className="table-header">
                    <div className="search-box">
                        <FiSearch className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search by name or email..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="filter-buttons">
                        {['All', 'Student', 'Organizer', 'Admin'].map(role => (
                            <button
                                key={role}
                                className={`filter-btn ${filterRole === role ? 'active' : ''}`}
                                onClick={() => setFilterRole(role)}
                            >
                                {role}
                            </button>
                        ))}
                    </div>
                </div>

                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Role</th>
                            <th>Events</th>
                            <th>Join Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredPeople.map((person) => (
                            <tr key={person.id}>
                                <td>
                                    <div className="user-info">
                                        <div className="user-avatar">
                                            {person.name.charAt(0)}
                                        </div>
                                        {person.name}
                                    </div>
                                </td>
                                <td>
                                    <div className="contact-info">
                                        <FiMail /> {person.email}
                                    </div>
                                </td>
                                <td>
                                    <div className="contact-info">
                                        <FiPhone /> {person.phone}
                                    </div>
                                </td>
                                <td>
                                    <span className={`role-badge ${person.role.toLowerCase()}`}>
                                        {person.role}
                                    </span>
                                </td>
                                <td>{person.events}</td>
                                <td>
                                    <div className="contact-info">
                                        <FiCalendar /> {person.joinDate}
                                    </div>
                                </td>
                                <td>
                                    <div className="action-buttons">
                                        <button className="icon-btn" title="Edit">
                                            <FiEdit />
                                        </button>
                                        <button className="icon-btn danger" title="Delete">
                                            <FiTrash2 />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default People
*/

import React, { useState } from 'react';
import { FiSearch, FiUserPlus, FiMail, FiPhone, FiCalendar, FiEdit, FiTrash2 } from 'react-icons/fi';
import './PageStyles.css';

const People = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterRole, setFilterRole] = useState('All');
    const [people, setPeople] = useState([
        { id: 1, name: 'Rajesh Kumar', email: 'rajesh@example.com', phone: '+91 98765 43210', role: 'Student', events: 5, joinDate: '2023-01-15' },
        { id: 2, name: 'Priya Sharma', email: 'priya@example.com', phone: '+91 98765 43211', role: 'Student', events: 8, joinDate: '2023-02-20' },
        { id: 3, name: 'Amit Singh', email: 'amit@example.com', phone: '+91 98765 43212', role: 'Organizer', events: 12, joinDate: '2022-11-10' },
        { id: 4, name: 'Sneha Patel', email: 'sneha@example.com', phone: '+91 98765 43213', role: 'Student', events: 3, joinDate: '2023-03-05' },
        { id: 5, name: 'Vikram Mehta', email: 'vikram@example.com', phone: '+91 98765 43214', role: 'Admin', events: 20, joinDate: '2022-08-15' },
        { id: 6, name: 'Anjali Desai', email: 'anjali@example.com', phone: '+91 98765 43215', role: 'Student', events: 6, joinDate: '2023-04-12' },
        { id: 7, name: 'Rohit Verma', email: 'rohit@example.com', phone: '+91 98765 43216', role: 'Organizer', events: 15, joinDate: '2022-12-01' },
        { id: 8, name: 'Kavita Reddy', email: 'kavita@example.com', phone: '+91 98765 43217', role: 'Student', events: 4, joinDate: '2023-05-20' },
    ]);

    const [showModal, setShowModal] = useState(false);
    const [newPerson, setNewPerson] = useState({
        name: '',
        email: '',
        phone: '',
        role: 'Student',
        events: 0,
        joinDate: '',
    });

    // Handle add new person
    const handleAddPerson = () => {
        if (!newPerson.name || !newPerson.email || !newPerson.phone || !newPerson.joinDate) {
            alert('Please fill all fields!');
            return;
        }

        setPeople([...people, { id: people.length + 1, ...newPerson }]);
        setShowModal(false);
        setNewPerson({ name: '', email: '', phone: '', role: 'Student', events: 0, joinDate: '' });
    };

    const filteredPeople = people.filter((person) => {
        const matchesSearch =
            person.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            person.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesRole = filterRole === 'All' || person.role === filterRole;
        return matchesSearch && matchesRole;
    });

    const roleCounts = {
        All: people.length,
        Student: people.filter((p) => p.role === 'Student').length,
        Organizer: people.filter((p) => p.role === 'Organizer').length,
        Admin: people.filter((p) => p.role === 'Admin').length,
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1>People</h1>
                    <p>Manage users and participants</p>
                </div>
                <button className="btn-primary" onClick={() => setShowModal(true)}>
                    <FiUserPlus /> Add Person
                </button>
            </div>

            {/* Modal for Adding Person */}
            {showModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h2>Add New Person</h2>
                        <div className="event-form">
                            <input
                                type="text"
                                placeholder="Full Name"
                                value={newPerson.name}
                                onChange={(e) => setNewPerson({ ...newPerson, name: e.target.value })}
                            />
                            <input
                                type="email"
                                placeholder="Email"
                                value={newPerson.email}
                                onChange={(e) => setNewPerson({ ...newPerson, email: e.target.value })}
                            />
                            <input
                                type="text"
                                placeholder="Phone"
                                value={newPerson.phone}
                                onChange={(e) => setNewPerson({ ...newPerson, phone: e.target.value })}
                            />
                            <select
                                value={newPerson.role}
                                onChange={(e) => setNewPerson({ ...newPerson, role: e.target.value })}
                            >
                                <option value="Student">Student</option>
                                <option value="Organizer">Organizer</option>
                                <option value="Admin">Admin</option>
                            </select>
                            <input
                                type="date"
                                value={newPerson.joinDate}
                                onChange={(e) => setNewPerson({ ...newPerson, joinDate: e.target.value })}
                            />
                            <div className="form-actions">
                                <button className="btn-secondary" onClick={() => setShowModal(false)}>
                                    Cancel
                                </button>
                                <button className="btn-primary" onClick={handleAddPerson}>
                                    Add
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Existing Stats + Table Code */}
            <div className="stats-grid">
                {Object.entries(roleCounts).map(([role, count]) => (
                    <div
                        key={role}
                        className={`stat-card ${filterRole === role ? 'selected' : ''}`}
                        onClick={() => setFilterRole(role)}
                        style={{ cursor: 'pointer' }}
                    >
                        <div className="stat-content">
                            <h3>{role}</h3>
                            <p className="stat-value">{count}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="table-card">
                <div className="table-header">
                    <div className="search-box">
                        <FiSearch className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search by name or email..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="filter-buttons">
                        {['All', 'Student', 'Organizer', 'Admin'].map((role) => (
                            <button
                                key={role}
                                className={`filter-btn ${filterRole === role ? 'active' : ''}`}
                                onClick={() => setFilterRole(role)}
                            >
                                {role}
                            </button>
                        ))}
                    </div>
                </div>

                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Role</th>
                            <th>Events</th>
                            <th>Join Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredPeople.map((person) => (
                            <tr key={person.id}>
                                <td>
                                    <div className="user-info">
                                        <div className="user-avatar">{person.name.charAt(0)}</div>
                                        {person.name}
                                    </div>
                                </td>
                                <td>
                                    <div className="contact-info">
                                        <FiMail /> {person.email}
                                    </div>
                                </td>
                                <td>
                                    <div className="contact-info">
                                        <FiPhone /> {person.phone}
                                    </div>
                                </td>
                                <td>
                                    <span className={`role-badge ${person.role.toLowerCase()}`}>
                                        {person.role}
                                    </span>
                                </td>
                                <td>{person.events}</td>
                                <td>
                                    <div className="contact-info">
                                        <FiCalendar /> {person.joinDate}
                                    </div>
                                </td>
                                <td>
                                    <div className="action-buttons">
                                        <button className="icon-btn" title="Edit">
                                            <FiEdit />
                                        </button>
                                        <button className="icon-btn danger" title="Delete">
                                            <FiTrash2 />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default People;
