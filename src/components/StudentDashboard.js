import React, { useState, useEffect } from 'react';
import { getAllStudents, getStudentRegistrations } from '../api/api';

function StudentDashboard() {
    const [students, setStudents] = useState([]);
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [registrations, setRegistrations] = useState([]);
    const [filteredRegistrations, setFilteredRegistrations] = useState([]);
    const [statusFilter, setStatusFilter] = useState('ALL');
    const [alert, setAlert] = useState({ show: false, type: '', message: '' });
    const [loading, setLoading] = useState(true);
    const [loadingRegistrations, setLoadingRegistrations] = useState(false);

    useEffect(() => {
        fetchStudents();
    }, []);

    useEffect(() => {
        filterRegistrations();
    }, [statusFilter, registrations]);

    const fetchStudents = async () => {
        try {
            const response = await getAllStudents();
            setStudents(response.data);
        } catch (error) {
            showAlertMessage('danger', 'Failed to load students. Please ensure the backend is running.');
        } finally {
            setLoading(false);
        }
    };

    const handleStudentSelect = async (e) => {
        const studentId = e.target.value;

        if (!studentId) {
            setSelectedStudent(null);
            setRegistrations([]);
            setFilteredRegistrations([]);
            return;
        }

        const student = students.find(s => s.id === parseInt(studentId));
        setSelectedStudent(student);
        setLoadingRegistrations(true);

        try {
            const response = await getStudentRegistrations(studentId);
            setRegistrations(response.data);
            setFilteredRegistrations(response.data);
        } catch (error) {
            showAlertMessage('danger', 'Failed to load registrations');
        } finally {
            setLoadingRegistrations(false);
        }
    };

    const filterRegistrations = () => {
        if (statusFilter === 'ALL') {
            setFilteredRegistrations(registrations);
        } else {
            setFilteredRegistrations(
                registrations.filter(reg => reg.status === statusFilter)
            );
        }
    };

    const showAlertMessage = (type, message) => {
        setAlert({ show: true, type, message });
        setTimeout(() => setAlert({ show: false, type: '', message: '' }), 5000);
    };

    const getStatusBadge = (status) => {
        const classes = {
            REGISTERED: 'badge-primary',
            COMPLETED: 'badge-success',
            DROPPED: 'badge-danger'
        };
        return `badge ${classes[status] || 'badge-secondary'}`;
    };

    const calculateStats = () => {
        if (registrations.length === 0) return null;

        return {
            registered: registrations.filter(r => r.status === 'REGISTERED').length,
            completed: registrations.filter(r => r.status === 'COMPLETED').length,
            dropped: registrations.filter(r => r.status === 'DROPPED').length
        };
    };

    const stats = calculateStats();

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p className="loading-text">Loading dashboard...</p>
            </div>
        );
    }

    return (
        <div>
            {/* Page Header */}
            <div className="page-header">
                <h1 className="page-title">Student Dashboard</h1>
                <p className="page-subtitle">View student course registrations and progress</p>
            </div>

            {/* Alert */}
            {alert.show && (
                <div className={`alert alert-${alert.type}`}>
                    <span>{alert.message}</span>
                </div>
            )}

            {/* Student Selection Card */}
            <div className="card mb-lg">
                <div style={{ display: 'grid', gridTemplateColumns: selectedStudent ? 'repeat(auto-fit, minmax(250px, 1fr))' : '1fr', gap: 'var(--space-md)' }}>
                    {/* Student Dropdown */}
                    <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Select Student</label>
                        <select
                            className="form-select"
                            onChange={handleStudentSelect}
                            value={selectedStudent?.id || ''}
                        >
                            <option value="">-- Choose a student --</option>
                            {students.map(student => (
                                <option key={student.id} value={student.id}>
                                    {student.rollNo} - {student.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Status Filter */}
                    {selectedStudent && (
                        <div className="form-group" style={{ marginBottom: 0 }}>
                            <label className="form-label">Filter by Status</label>
                            <select
                                className="form-select"
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >
                                <option value="ALL">All Registrations</option>
                                <option value="REGISTERED">Registered</option>
                                <option value="COMPLETED">Completed</option>
                                <option value="DROPPED">Dropped</option>
                            </select>
                        </div>
                    )}
                </div>

                {/* Student Information */}
                {selectedStudent && (
                    <div className="info-card" style={{ marginTop: 'var(--space-lg)' }}>
                        <h3 style={{ fontSize: '1.1rem', marginBottom: 'var(--space-md)' }}>
                            Student Information
                        </h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-md)' }}>
                            <div>
                                <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>Name</div>
                                <div style={{ fontWeight: '600' }}>{selectedStudent.name}</div>
                            </div>
                            <div>
                                <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>Roll No</div>
                                <div style={{ fontWeight: '600' }}>{selectedStudent.rollNo}</div>
                            </div>
                            <div>
                                <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>Email</div>
                                <div style={{ fontWeight: '600' }}>{selectedStudent.email}</div>
                            </div>
                            <div>
                                <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>Program</div>
                                <div style={{ fontWeight: '600' }}>{selectedStudent.program}</div>
                            </div>
                            <div>
                                <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>Semester</div>
                                <div style={{ fontWeight: '600' }}>{selectedStudent.semester}</div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Statistics Cards */}
            {selectedStudent && stats && (
                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-value primary">{stats.registered}</div>
                        <div className="stat-label">Registered</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-value success">{stats.completed}</div>
                        <div className="stat-label">Completed</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-value danger">{stats.dropped}</div>
                        <div className="stat-label">Dropped</div>
                    </div>
                </div>
            )}

            {/* Registrations Table */}
            {selectedStudent && (
                <div className="table-container">
                    {loadingRegistrations ? (
                        <div className="loading-container">
                            <div className="spinner"></div>
                            <p className="loading-text">Loading registrations...</p>
                        </div>
                    ) : filteredRegistrations.length === 0 ? (
                        <div className="empty-state">
                            <div className="empty-icon">📚</div>
                            <h3 className="empty-title">No registrations found</h3>
                            <p className="empty-text">
                                {statusFilter === 'ALL'
                                    ? 'This student has no course registrations'
                                    : `No ${statusFilter.toLowerCase()} registrations found`}
                            </p>
                        </div>
                    ) : (
                        <table className="table">
                            <thead>
                            <tr>
                                <th>Course Code</th>
                                <th>Course Title</th>
                                <th>Semester</th>
                                <th>Status</th>
                                <th>Grade</th>
                                <th>Registered On</th>
                            </tr>
                            </thead>
                            <tbody>
                            {filteredRegistrations.map(reg => (
                                <tr key={reg.id}>
                                    <td>
                                        <strong style={{ color: 'var(--color-primary)' }}>
                                            {reg.courseCode}
                                        </strong>
                                    </td>
                                    <td>{reg.courseTitle}</td>
                                    <td>
                                        <span className="badge badge-warning">{reg.semester}</span>
                                    </td>
                                    <td>
                      <span className={getStatusBadge(reg.status)}>
                        {reg.status}
                      </span>
                                    </td>
                                    <td>
                                        {reg.grade ? (
                                            <span className="badge badge-success">{reg.grade}</span>
                                        ) : (
                                            <span style={{ color: 'var(--color-text-secondary)' }}>-</span>
                                        )}
                                    </td>
                                    <td>
                                        {new Date(reg.registrationDate).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'short',
                                            day: 'numeric'
                                        })}
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    )}
                </div>
            )}

            {/* Initial State */}
            {!selectedStudent && (
                <div className="empty-state">
                    <div className="empty-icon">👤</div>
                    <h3 className="empty-title">Select a student to view registrations</h3>
                    <p className="empty-text">
                        Choose a student from the dropdown above to see their course enrollment history
                    </p>
                </div>
            )}
        </div>
    );
}

export default StudentDashboard;