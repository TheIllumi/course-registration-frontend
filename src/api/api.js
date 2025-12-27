import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// ============================================
// STUDENT APIs
// ============================================
export const getAllStudents = () => api.get('/students');
export const getStudentById = (id) => api.get(`/students/${id}`);
export const getStudentRegistrations = (id) => api.get(`/students/${id}/registrations`);
export const createStudent = (data) => api.post('/students', data);
export const updateStudent = (id, data) => api.put(`/students/${id}`, data);
export const deleteStudent = (id) => api.delete(`/students/${id}`);

// ============================================
// COURSE APIs
// ============================================
export const getAllCourses = (page, size) => {
    if (page !== undefined && size !== undefined) {
        return api.get(`/courses?page=${page}&size=${size}`);
    }
    return api.get('/courses');
};
export const getCourseById = (id) => api.get(`/courses/${id}`);
export const getCourseRegistrations = (id) => api.get(`/courses/${id}/registrations`);
export const createCourse = (data) => api.post('/courses', data);
export const updateCourse = (id, data) => api.put(`/courses/${id}`, data);
export const deleteCourse = (id) => api.delete(`/courses/${id}`);

// ============================================
// REGISTRATION APIs
// ============================================
export const registerStudent = (data) => api.post('/registrations', data);
export const getAllRegistrations = () => api.get('/registrations');
export const getRegistrationById = (id) => api.get(`/registrations/${id}`);
export const updateRegistrationStatus = (id, data) => api.patch(`/registrations/${id}`, data);
export const deleteRegistration = (id) => api.delete(`/registrations/${id}`);

export default api;