import React, { useState, useEffect } from 'react';
import { getAllCourses, getAllStudents, registerStudent } from '../api/api';
import RegistrationForm from './RegistrationForm';

function CourseList() {
    const [courses, setCourses] = useState([]);
    const [students, setStudents] = useState([]);
    const [filteredCourses, setFilteredCourses] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('All');
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [alert, setAlert] = useState({ show: false, type: '', message: '' });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    useEffect(() => {
        filterCourses();
    }, [searchTerm, categoryFilter, courses]);

    const fetchData = async () => {
        try {
            const [coursesRes, studentsRes] = await Promise.all([
                getAllCourses(),
                getAllStudents()
            ]);
            setCourses(coursesRes.data);
            setStudents(studentsRes.data);
            setFilteredCourses(coursesRes.data);
        } catch (error) {
            showAlertMessage('danger', 'Failed to load data. Please ensure the backend is running.');
        } finally {
            setLoading(false);
        }
    };

    const filterCourses = () => {
        let filtered = courses;

        // Category filter
        if (categoryFilter !== 'All') {
            filtered = filtered.filter(course =>
                getCourseCategory(course.code) === categoryFilter
            );
        }

        // Search filter
        if (searchTerm) {
            filtered = filtered.filter(course =>
                course.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                course.title.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        setFilteredCourses(filtered);
    };

    const getCourseCategory = (code) => {
        if (code.startsWith('CS')) return 'Design';
        if (code.startsWith('BUS')) return 'Business';
        if (code.startsWith('LANG')) return 'Languages';
        return 'Other';
    };

    const handleRegister = (course) => {
        setSelectedCourse(course);
        setShowModal(true);
    };

    const handleRegistrationSubmit = async (registrationData) => {
        try {
            await registerStudent(registrationData);
            showAlertMessage('success', '✓ Registration successful!');
            setShowModal(false);
            fetchData(); // Refresh courses
        } catch (error) {
            const errorMsg = error.response?.data?.message || 'Registration failed. Please try again.';
            showAlertMessage('danger', errorMsg);
        }
    };

    const showAlertMessage = (type, message) => {
        setAlert({ show: true, type, message });
        setTimeout(() => setAlert({ show: false, type: '', message: '' }), 5000);
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p className="loading-text">Loading courses...</p>
            </div>
        );
    }

    const categories = ['All', 'Design', 'Business', 'Languages'];

    return (
        <div>
            {/* Page Header */}
            <div className="page-header">
                <h1 className="page-title">My Courses</h1>
                <p className="page-subtitle">Explore and register for available courses</p>
            </div>

            {/* Alert */}
            {alert.show && (
                <div className={`alert alert-${alert.type}`}>
                    <span>{alert.message}</span>
                </div>
            )}

            {/* Filter Bar */}
            <div className="filter-bar">
                <span className="filter-label">Categories:</span>
                <div className="filter-pills">
                    {categories.map(category => (
                        <button
                            key={category}
                            className={`filter-pill ${categoryFilter === category ? 'active' : ''}`}
                            onClick={() => setCategoryFilter(category)}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </div>

            {/* Search Bar */}
            <div className="search-container">
                <span className="search-icon">🔍</span>
                <input
                    type="text"
                    className="search-input"
                    placeholder="Search courses..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {/* Course Cards */}
            {filteredCourses.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-icon">📚</div>
                    <h3 className="empty-title">No courses found</h3>
                    <p className="empty-text">Try adjusting your search or filter criteria</p>
                </div>
            ) : (
                <div className="courses-grid">
                    {filteredCourses.map(course => {
                        const category = getCourseCategory(course.code);
                        const categoryClass = category.toLowerCase();

                        return (
                            <div key={course.id} className={`course-card ${categoryClass}`}>
                                <div className="course-header">
                  <span className={`course-category ${categoryClass}`}>
                    {category}
                  </span>
                                    <div className="course-bookmark">🔖</div>
                                </div>

                                <div className="course-body">
                                    <h3 className="course-title">{course.title}</h3>
                                    <p className="course-code">{course.code}</p>

                                    <div className="course-meta">
                                        <div className="meta-item">
                                            <span>📚</span>
                                            <span>{course.creditHours} Credits</span>
                                        </div>
                                        <div className="meta-item">
                                            <span>👥</span>
                                            <span>{course.maxSeats} Seats</span>
                                        </div>
                                    </div>

                                    {course.prerequisite && (
                                        <div className="warning-card">
                                            <strong>⚠️ Prerequisite:</strong> {course.prerequisite.code}
                                        </div>
                                    )}

                                    <div style={{ flex: 1 }}></div>

                                    <button
                                        className="btn btn-primary"
                                        style={{ width: '100%', marginTop: 'var(--space-md)' }}
                                        onClick={() => handleRegister(course)}
                                    >
                                        Register
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Registration Modal */}
            {showModal && (
                <RegistrationForm
                    course={selectedCourse}
                    students={students}
                    onSubmit={handleRegistrationSubmit}
                    onClose={() => setShowModal(false)}
                />
            )}
        </div>
    );
}

export default CourseList;