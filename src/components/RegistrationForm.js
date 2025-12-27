import React, { useState } from 'react';

function RegistrationForm({ course, students, onSubmit, onClose }) {
    const [selectedStudentId, setSelectedStudentId] = useState('');
    const [semester, setSemester] = useState('Fall 2025');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!selectedStudentId) {
            alert('⚠️ Please select a student');
            return;
        }

        const registrationData = {
            studentId: parseInt(selectedStudentId),
            courseId: course.id,
            semester: semester
        };

        setIsSubmitting(true);
        try {
            await onSubmit(registrationData);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2 className="modal-title">📝 Register for Course</h2>
                    <button className="modal-close" onClick={onClose}>×</button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="modal-body">
                        {/* Course Info */}
                        <div className="info-card mb-lg">
                            <h3 style={{ fontSize: '1.1rem', marginBottom: 'var(--space-sm)' }}>
                                Course Details
                            </h3>
                            <div style={{ display: 'grid', gap: 'var(--space-xs)' }}>
                                <div><strong>Code:</strong> {course.code}</div>
                                <div><strong>Title:</strong> {course.title}</div>
                                <div><strong>Credits:</strong> {course.creditHours}</div>
                                <div><strong>Max Seats:</strong> {course.maxSeats}</div>
                            </div>

                            {course.prerequisite && (
                                <div className="warning-card" style={{ marginTop: 'var(--space-md)' }}>
                                    <strong>⚠️ Prerequisite Required:</strong><br />
                                    {course.prerequisite.code} - {course.prerequisite.title}
                                </div>
                            )}
                        </div>

                        {/* Student Selection */}
                        <div className="form-group">
                            <label className="form-label">Select Student *</label>
                            <select
                                className="form-select"
                                value={selectedStudentId}
                                onChange={(e) => setSelectedStudentId(e.target.value)}
                                required
                            >
                                <option value="">-- Choose a student --</option>
                                {students.map(student => (
                                    <option key={student.id} value={student.id}>
                                        {student.rollNo} - {student.name} ({student.program}, Sem {student.semester})
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Semester Selection */}
                        <div className="form-group">
                            <label className="form-label">Semester *</label>
                            <select
                                className="form-select"
                                value={semester}
                                onChange={(e) => setSemester(e.target.value)}
                                required
                            >
                                <option value="Spring 2025">Spring 2025</option>
                                <option value="Fall 2025">Fall 2025</option>
                                <option value="Spring 2026">Spring 2026</option>
                                <option value="Summer 2026">Summer 2026</option>
                                <option value="Fall 2026">Fall 2026</option>
                            </select>
                        </div>
                    </div>

                    <div className="modal-footer">
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={onClose}
                            disabled={isSubmitting}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <>
                                    <span className="spinner" style={{ width: '16px', height: '16px', borderWidth: '2px' }}></span>
                                    Processing...
                                </>
                            ) : (
                                '✓ Register Student'
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default RegistrationForm;