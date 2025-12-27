import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import CourseList from './components/CourseList';
import StudentDashboard from './components/StudentDashboard';
import './App.css';

function App() {
    return (
        <Router>
            <div className="app">
                {/* Navigation Header */}
                <header className="app-header">
                    <div className="header-content">
                        <div className="logo">
                            <span className="logo-bright">Bright</span>
                            <span className="logo-path">Path</span>
                        </div>

                        <nav className="main-nav">
                            <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                                All Courses
                            </NavLink>
                            <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                                My Dashboard
                            </NavLink>
                        </nav>

                        <div className="user-profile">
                            <div className="user-avatar">JM</div>
                            <div className="user-info">
                                <div className="user-name">Student Portal</div>
                                <div className="user-role">@student</div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Main Content Area */}
                <main className="app-main">
                    <Routes>
                        <Route path="/" element={<CourseList />} />
                        <Route path="/dashboard" element={<StudentDashboard />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;