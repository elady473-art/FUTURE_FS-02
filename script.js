// Data Storage
let students = [
    { id: 'S001', name: 'John Doe', email: 'john@example.com', course: 'Computer Science', enrollmentDate: '2026-01-15', status: 'active' },
    { id: 'S002', name: 'Jane Smith', email: 'jane@example.com', course: 'Data Science', enrollmentDate: '2026-01-20', status: 'active' },
    { id: 'S003', name: 'Mike Johnson', email: 'mike@example.com', course: 'Web Development', enrollmentDate: '2025-12-10', status: 'graduated' },
];

let courses = [
    { id: 'C001', name: 'Computer Science', description: 'Comprehensive CS program', duration: 24, instructor: 'Dr. Smith', status: 'active', enrolled: 45 },
    { id: 'C002', name: 'Data Science', description: 'ML and AI focused course', duration: 18, instructor: 'Dr. Johnson', status: 'active', enrolled: 32 },
    { id: 'C003', name: 'Web Development', description: 'Full-stack development', duration: 12, instructor: 'Prof. Williams', status: 'active', enrolled: 28 },
];

let instructors = [
    { id: 'I001', name: 'Dr. Smith', email: 'smith@edu.com', department: 'Computer Science', courses: ['C001'], status: 'active' },
    { id: 'I002', name: 'Dr. Johnson', email: 'johnson@edu.com', department: 'Data Science', courses: ['C002'], status: 'active' },
    { id: 'I003', name: 'Prof. Williams', email: 'williams@edu.com', department: 'Engineering', courses: ['C003'], status: 'active' },
];

let notifications = [
    { id: 'N001', title: 'New Student Enrolled', message: 'John Doe has enrolled in Computer Science', time: '2 hours ago', read: false, type: 'success' },
    { id: 'N002', title: 'Course Updated', message: 'Data Science curriculum has been updated', time: '5 hours ago', read: false, type: 'info' },
    { id: 'N003', title: 'Report Generated', message: 'Monthly performance report is ready', time: '1 day ago', read: true, type: 'warning' },
];

// State
let currentSection = 'dashboard';
let currentModal = null;
let editingItem = null;
let searchQuery = '';

// DOM Elements
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const menuBtn = document.getElementById('menuBtn');
const mainContent = document.getElementById('mainContent');
const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');
const searchInput = document.getElementById('searchInput');
const notificationBadge = document.getElementById('notificationBadge');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    updateNotificationBadge();
    renderContent();
});

// Event Listeners
function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            const section = e.currentTarget.dataset.section;
            navigateTo(section);
        });
    });

    // Mobile menu
    menuBtn.addEventListener('click', toggleSidebar);
    overlay.addEventListener('click', closeSidebar);

    // Search
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase();
        renderContent();
    });

    // Modal close
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
}

// Navigation
function navigateTo(section) {
    currentSection = section;
    
    // Update active nav item
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.toggle('active', item.dataset.section === section);
    });

    closeSidebar();
    renderContent();
}

function toggleSidebar() {
    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');
}

function closeSidebar() {
    sidebar.classList.remove('active');
    overlay.classList.remove('active');
}

// Render Functions
function renderContent() {
    switch (currentSection) {
        case 'dashboard':
            renderDashboard();
            break;
        case 'students':
            renderStudents();
            break;
        case 'courses':
            renderCourses();
            break;
        case 'instructors':
            renderInstructors();
            break;
        case 'reports':
            renderReports();
            break;
        case 'notifications':
            renderNotifications();
            break;
        case 'settings':
            renderSettings();
            break;
    }
}

function renderDashboard() {
    const filteredStudents = getFilteredData().students;
    
    mainContent.innerHTML = `
        <div class="page-header">
            <h1 class="page-title">Welcome back, Admin</h1>
            <p class="page-subtitle">Monday, April 20, 2026</p>
        </div>

        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon blue">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                        <circle cx="9" cy="7" r="4"></circle>
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                    </svg>
                </div>
                <div class="stat-label">Total Students</div>
                <div class="stat-value">${students.length}</div>
                <div class="stat-trend">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                    </svg>
                    +12 this month
                </div>
            </div>

            <div class="stat-card">
                <div class="stat-icon purple">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                    </svg>
                </div>
                <div class="stat-label">Active Courses</div>
                <div class="stat-value">${courses.filter(c => c.status === 'active').length}</div>
                <div class="stat-trend">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                    </svg>
                    +2 this month
                </div>
            </div>

            <div class="stat-card">
                <div class="stat-icon green">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                        <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                    </svg>
                </div>
                <div class="stat-label">Graduates</div>
                <div class="stat-value">${students.filter(s => s.status === 'graduated').length}</div>
                <div class="stat-trend">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                    </svg>
                    +8 this month
                </div>
            </div>

            <div class="stat-card">
                <div class="stat-icon orange">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                    </svg>
                </div>
                <div class="stat-label">Success Rate</div>
                <div class="stat-value">92%</div>
                <div class="stat-trend">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                    </svg>
                    +3%
                </div>
            </div>
        </div>

        <div class="data-section">
            <div class="section-header">
                <h2 class="section-title">Recent Students</h2>
                <button class="btn-primary" onclick="openAddModal('student')">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="12" y1="5" x2="12" y2="19"></line>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                    <span>Add Student</span>
                </button>
            </div>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Course</th>
                            <th>Enrollment</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${filteredStudents.slice(0, 5).map(student => `
                            <tr>
                                <td>${student.id}</td>
                                <td><strong>${student.name}</strong></td>
                                <td>${student.email}</td>
                                <td>${student.course}</td>
                                <td>${student.enrollmentDate}</td>
                                <td><span class="status-badge ${student.status}">${student.status}</span></td>
                                <td>
                                    <div class="action-buttons">
                                        <button class="btn-icon edit" onclick="openEditModal('student', '${student.id}')">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                                            </svg>
                                        </button>
                                        <button class="btn-icon delete" onclick="openDeleteModal('student', '${student.id}', '${student.name}')">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                                <polyline points="3 6 5 6 21 6"></polyline>
                                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                            </svg>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function renderStudents() {
    const filteredStudents = getFilteredData().students;
    
    mainContent.innerHTML = `
        <div class="data-section">
            <div class="section-header">
                <h2 class="section-title">Student Management</h2>
                <button class="btn-primary" onclick="openAddModal('student')">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="12" y1="5" x2="12" y2="19"></line>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                    <span>Add Student</span>
                </button>
            </div>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Course</th>
                            <th>Enrollment</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${filteredStudents.map(student => `
                            <tr>
                                <td>${student.id}</td>
                                <td><strong>${student.name}</strong></td>
                                <td>${student.email}</td>
                                <td>${student.course}</td>
                                <td>${student.enrollmentDate}</td>
                                <td><span class="status-badge ${student.status}">${student.status}</span></td>
                                <td>
                                    <div class="action-buttons">
                                        <button class="btn-icon edit" onclick="openEditModal('student', '${student.id}')">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                                            </svg>
                                        </button>
                                        <button class="btn-icon delete" onclick="openDeleteModal('student', '${student.id}', '${student.name}')">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                                <polyline points="3 6 5 6 21 6"></polyline>
                                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                            </svg>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function renderCourses() {
    const filteredCourses = getFilteredData().courses;
    
    mainContent.innerHTML = `
        <div class="data-section">
            <div class="section-header">
                <h2 class="section-title">Course Management</h2>
                <button class="btn-primary" onclick="openAddModal('course')">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="12" y1="5" x2="12" y2="19"></line>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                    <span>Add Course</span>
                </button>
            </div>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Description</th>
                            <th>Duration</th>
                            <th>Enrolled</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${filteredCourses.map(course => `
                            <tr>
                                <td>${course.id}</td>
                                <td><strong>${course.name}</strong></td>
                                <td>${course.description}</td>
                                <td>${course.duration} months</td>
                                <td>${course.enrolled} students</td>
                                <td><span class="status-badge ${course.status}">${course.status}</span></td>
                                <td>
                                    <div class="action-buttons">
                                        <button class="btn-icon edit" onclick="openEditModal('course', '${course.id}')">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                                            </svg>
                                        </button>
                                        <button class="btn-icon delete" onclick="openDeleteModal('course', '${course.id}', '${course.name}')">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                                <polyline points="3 6 5 6 21 6"></polyline>
                                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                            </svg>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function renderInstructors() {
    const filteredInstructors = getFilteredData().instructors;
    
    mainContent.innerHTML = `
        <div class="data-section">
            <div class="section-header">
                <h2 class="section-title">Instructor Management</h2>
                <button class="btn-primary" onclick="openAddModal('instructor')">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="12" y1="5" x2="12" y2="19"></line>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                    <span>Add Instructor</span>
                </button>
            </div>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Department</th>
                            <th>Courses</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${filteredInstructors.map(instructor => `
                            <tr>
                                <td>${instructor.id}</td>
                                <td><strong>${instructor.name}</strong></td>
                                <td>${instructor.email}</td>
                                <td>${instructor.department}</td>
                                <td>${instructor.courses.length} courses</td>
                                <td><span class="status-badge ${instructor.status}">${instructor.status}</span></td>
                                <td>
                                    <div class="action-buttons">
                                        <button class="btn-icon edit" onclick="openEditModal('instructor', '${instructor.id}')">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                                            </svg>
                                        </button>
                                        <button class="btn-icon delete" onclick="openDeleteModal('instructor', '${instructor.id}', '${instructor.name}')">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                                <polyline points="3 6 5 6 21 6"></polyline>
                                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                            </svg>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function renderReports() {
    mainContent.innerHTML = `
        <div class="page-header">
            <h2 class="page-title">Reports & Analytics</h2>
            <p class="page-subtitle">View and generate detailed reports</p>
        </div>

        <div class="reports-grid">
            <div class="report-card">
                <h3 class="report-title">Student Performance</h3>
                <div class="progress-item">
                    <div class="progress-header">
                        <span class="progress-label">Excellent (90-100%)</span>
                        <span class="progress-value">45%</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill green" style="width: 45%"></div>
                    </div>
                </div>
                <div class="progress-item">
                    <div class="progress-header">
                        <span class="progress-label">Good (75-89%)</span>
                        <span class="progress-value">35%</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill blue" style="width: 35%"></div>
                    </div>
                </div>
                <div class="progress-item">
                    <div class="progress-header">
                        <span class="progress-label">Average (60-74%)</span>
                        <span class="progress-value">15%</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill yellow" style="width: 15%"></div>
                    </div>
                </div>
                <div class="progress-item">
                    <div class="progress-header">
                        <span class="progress-label">Below Average (&lt;60%)</span>
                        <span class="progress-value">5%</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill red" style="width: 5%"></div>
                    </div>
                </div>
            </div>

            <div class="report-card">
                <h3 class="report-title">Course Enrollment</h3>
                ${courses.map(course => `
                    <div class="progress-item">
                        <div class="progress-header">
                            <span class="progress-label">${course.name}</span>
                            <span class="progress-value">${course.enrolled} students</span>
                        </div>
                        <div class="progress-bar">
                            <div class="progress-fill indigo" style="width: ${(course.enrolled / 50) * 100}%"></div>
                        </div>
                    </div>
                `).join('')}
            </div>

            <div class="report-card">
                <h3 class="report-title">Monthly Trends</h3>
                <div class="trend-card green">
                    <div class="trend-header">
                        <div>
                            <div class="trend-label">New Enrollments</div>
                            <div class="trend-value">24</div>
                        </div>
                        <div class="trend-change green">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                            </svg>
                            +18%
                        </div>
                    </div>
                </div>
                <div class="trend-card blue">
                    <div class="trend-header">
                        <div>
                            <div class="trend-label">Course Completions</div>
                            <div class="trend-value">16</div>
                        </div>
                        <div class="trend-change blue">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                            </svg>
                            +12%
                        </div>
                    </div>
                </div>
                <div class="trend-card purple">
                    <div class="trend-header">
                        <div>
                            <div class="trend-label">Attendance Rate</div>
                            <div class="trend-value">94%</div>
                        </div>
                        <div class="trend-change purple">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                            </svg>
                            +5%
                        </div>
                    </div>
                </div>
            </div>

            <div class="report-card">
                <h3 class="report-title">Quick Reports</h3>
                <button class="report-btn">
                    <span class="report-btn-text">Student Attendance Report</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                        <polyline points="14 2 14 8 20 8"></polyline>
                    </svg>
                </button>
                <button class="report-btn">
                    <span class="report-btn-text">Course Performance Report</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                        <polyline points="14 2 14 8 20 8"></polyline>
                    </svg>
                </button>
                <button class="report-btn">
                    <span class="report-btn-text">Financial Summary</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                        <polyline points="14 2 14 8 20 8"></polyline>
                    </svg>
                </button>
                <button class="report-btn">
                    <span class="report-btn-text">Custom Report Builder</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                        <polyline points="14 2 14 8 20 8"></polyline>
                    </svg>
                </button>
            </div>
        </div>
    `;
}

function renderNotifications() {
    mainContent.innerHTML = `
        <div class="page-header">
            <h2 class="page-title">Notifications</h2>
            <p class="page-subtitle">Stay updated with latest activities</p>
        </div>

        <div class="notifications-list">
            ${notifications.map(notification => `
                <div class="notification-item ${!notification.read ? 'unread' : ''}" onclick="markAsRead('${notification.id}')">
                    <div class="notification-icon ${notification.type}">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                            <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                        </svg>
                    </div>
                    <div class="notification-content">
                        <div class="notification-header">
                            <h3 class="notification-title">${notification.title}</h3>
                            ${!notification.read ? '<span class="unread-dot"></span>' : ''}
                        </div>
                        <p class="notification-message">${notification.message}</p>
                        <p class="notification-time">${notification.time}</p>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function renderSettings() {
    mainContent.innerHTML = `
        <div class="page-header">
            <h2 class="page-title">Settings</h2>
            <p class="page-subtitle">Manage your application preferences</p>
        </div>

        <div class="settings-grid">
            <div class="settings-card">
                <h3 class="settings-title">Profile Settings</h3>
                <form onsubmit="event.preventDefault(); alert('Profile updated!');">
                    <div class="form-group">
                        <label class="form-label">Full Name</label>
                        <input type="text" class="form-input" value="Admin User">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Email Address</label>
                        <input type="email" class="form-input" value="admin@edumanager.com">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Role</label>
                        <select class="form-select">
                            <option selected>Super Admin</option>
                            <option>Admin</option>
                            <option>Instructor</option>
                        </select>
                    </div>
                    <button type="submit" class="btn-submit">Update Profile</button>
                </form>
            </div>

            <div class="settings-card">
                <h3 class="settings-title">Notification Preferences</h3>
                <div class="form-checkbox-group">
                    <label class="form-checkbox-label">Email Notifications</label>
                    <input type="checkbox" class="form-checkbox" checked>
                </div>
                <div class="form-checkbox-group">
                    <label class="form-checkbox-label">SMS Notifications</label>
                    <input type="checkbox" class="form-checkbox">
                </div>
                <div class="form-checkbox-group">
                    <label class="form-checkbox-label">New Student Enrollments</label>
                    <input type="checkbox" class="form-checkbox" checked>
                </div>
                <div class="form-checkbox-group">
                    <label class="form-checkbox-label">Course Updates</label>
                    <input type="checkbox" class="form-checkbox" checked>
                </div>
                <div class="form-checkbox-group">
                    <label class="form-checkbox-label">System Alerts</label>
                    <input type="checkbox" class="form-checkbox" checked>
                </div>
            </div>

            <div class="settings-card">
                <h3 class="settings-title">Security Settings</h3>
                <form onsubmit="event.preventDefault(); alert('Password changed!');">
                    <div class="form-group">
                        <label class="form-label">Current Password</label>
                        <input type="password" class="form-input" placeholder="Enter current password">
                    </div>
                    <div class="form-group">
                        <label class="form-label">New Password</label>
                        <input type="password" class="form-input" placeholder="Enter new password">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Confirm Password</label>
                        <input type="password" class="form-input" placeholder="Confirm new password">
                    </div>
                    <button type="submit" class="btn-submit">Change Password</button>
                </form>
            </div>

            <div class="settings-card">
                <h3 class="settings-title">System Settings</h3>
                <form onsubmit="event.preventDefault(); alert('Settings saved!');">
                    <div class="form-group">
                        <label class="form-label">Academic Year</label>
                        <select class="form-select">
                            <option selected>2025-2026</option>
                            <option>2026-2027</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Timezone</label>
                        <select class="form-select">
                            <option>UTC-5 (Eastern)</option>
                            <option>UTC-6 (Central)</option>
                            <option>UTC-7 (Mountain)</option>
                            <option>UTC-8 (Pacific)</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Language</label>
                        <select class="form-select">
                            <option selected>English</option>
                            <option>Spanish</option>
                            <option>French</option>
                        </select>
                    </div>
                    <button type="submit" class="btn-submit">Save Settings</button>
                </form>
            </div>
        </div>
    `;
}

// Modal Functions
function openAddModal(type) {
    currentModal = type;
    editingItem = null;
    renderModal();
}

function openEditModal(type, id) {
    currentModal = type;
    
    if (type === 'student') {
        editingItem = students.find(s => s.id === id);
    } else if (type === 'course') {
        editingItem = courses.find(c => c.id === id);
    } else if (type === 'instructor') {
        editingItem = instructors.find(i => i.id === id);
    }
    
    renderModal();
}

function openDeleteModal(type, id, name) {
    currentModal = 'delete';
    editingItem = { type, id, name };
    renderModal();
}

function renderModal() {
    if (currentModal === 'delete') {
        modalContent.innerHTML = `
            <div class="modal-header">
                <h2 class="modal-title">Confirm Delete</h2>
                <button class="btn-close" onclick="closeModal()">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            </div>
            <div class="modal-body">
                <p class="delete-message">
                    Are you sure you want to delete <strong>${editingItem.name}</strong>? This action cannot be undone.
                </p>
            </div>
            <div class="modal-footer">
                <button class="btn-secondary" onclick="closeModal()">Cancel</button>
                <button class="btn-danger" onclick="confirmDelete()">Delete</button>
            </div>
        `;
    } else {
        renderFormModal();
    }
    
    modal.classList.add('active');
}

function renderFormModal() {
    const isEdit = editingItem !== null;
    const title = `${isEdit ? 'Edit' : 'Add'} ${currentModal.charAt(0).toUpperCase() + currentModal.slice(1)}`;
    
    let formFields = '';
    
    if (currentModal === 'student') {
        formFields = `
            <div class="form-group">
                <label class="form-label">Name</label>
                <input type="text" id="name" class="form-input" value="${editingItem?.name || ''}" required>
            </div>
            <div class="form-group">
                <label class="form-label">Email</label>
                <input type="email" id="email" class="form-input" value="${editingItem?.email || ''}" required>
            </div>
            <div class="form-group">
                <label class="form-label">Course</label>
                <select id="course" class="form-select" required>
                    <option value="">Select a course</option>
                    ${courses.map(c => `
                        <option value="${c.name}" ${editingItem?.course === c.name ? 'selected' : ''}>${c.name}</option>
                    `).join('')}
                </select>
            </div>
            <div class="form-group">
                <label class="form-label">Enrollment Date</label>
                <input type="date" id="enrollmentDate" class="form-input" value="${editingItem?.enrollmentDate || ''}" required>
            </div>
            <div class="form-group">
                <label class="form-label">Status</label>
                <select id="status" class="form-select" required>
                    <option value="active" ${editingItem?.status === 'active' ? 'selected' : ''}>Active</option>
                    <option value="inactive" ${editingItem?.status === 'inactive' ? 'selected' : ''}>Inactive</option>
                    <option value="graduated" ${editingItem?.status === 'graduated' ? 'selected' : ''}>Graduated</option>
                </select>
            </div>
        `;
    } else if (currentModal === 'course') {
        formFields = `
            <div class="form-group">
                <label class="form-label">Course Name</label>
                <input type="text" id="name" class="form-input" value="${editingItem?.name || ''}" required>
            </div>
            <div class="form-group">
                <label class="form-label">Description</label>
                <textarea id="description" class="form-textarea" required>${editingItem?.description || ''}</textarea>
            </div>
            <div class="form-group">
                <label class="form-label">Duration (months)</label>
                <input type="number" id="duration" class="form-input" min="1" value="${editingItem?.duration || ''}" required>
            </div>
            <div class="form-group">
                <label class="form-label">Instructor</label>
                <input type="text" id="instructor" class="form-input" value="${editingItem?.instructor || ''}" required>
            </div>
            <div class="form-group">
                <label class="form-label">Status</label>
                <select id="status" class="form-select" required>
                    <option value="active" ${editingItem?.status === 'active' ? 'selected' : ''}>Active</option>
                    <option value="inactive" ${editingItem?.status === 'inactive' ? 'selected' : ''}>Inactive</option>
                </select>
            </div>
        `;
    } else if (currentModal === 'instructor') {
        formFields = `
            <div class="form-group">
                <label class="form-label">Name</label>
                <input type="text" id="name" class="form-input" value="${editingItem?.name || ''}" required>
            </div>
            <div class="form-group">
                <label class="form-label">Email</label>
                <input type="email" id="email" class="form-input" value="${editingItem?.email || ''}" required>
            </div>
            <div class="form-group">
                <label class="form-label">Department</label>
                <input type="text" id="department" class="form-input" value="${editingItem?.department || ''}" required>
            </div>
            <div class="form-group">
                <label class="form-label">Courses (comma-separated IDs)</label>
                <input type="text" id="courses" class="form-input" value="${editingItem?.courses?.join(', ') || ''}" placeholder="C001, C002" required>
            </div>
            <div class="form-group">
                <label class="form-label">Status</label>
                <select id="status" class="form-select" required>
                    <option value="active" ${editingItem?.status === 'active' ? 'selected' : ''}>Active</option>
                    <option value="inactive" ${editingItem?.status === 'inactive' ? 'selected' : ''}>Inactive</option>
                </select>
            </div>
        `;
    }
    
    modalContent.innerHTML = `
        <form onsubmit="event.preventDefault(); handleFormSubmit();">
            <div class="modal-header">
                <h2 class="modal-title">${title}</h2>
                <button type="button" class="btn-close" onclick="closeModal()">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            </div>
            <div class="modal-body">
                ${formFields}
            </div>
            <div class="modal-footer">
                <button type="button" class="btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn-primary">${isEdit ? 'Update' : 'Add'}</button>
            </div>
        </form>
    `;
}

function handleFormSubmit() {
    const formData = {};
    
    if (currentModal === 'student') {
        formData.name = document.getElementById('name').value;
        formData.email = document.getElementById('email').value;
        formData.course = document.getElementById('course').value;
        formData.enrollmentDate = document.getElementById('enrollmentDate').value;
        formData.status = document.getElementById('status').value;
        
        if (editingItem) {
            const index = students.findIndex(s => s.id === editingItem.id);
            students[index] = { ...students[index], ...formData };
        } else {
            formData.id = `S${String(students.length + 1).padStart(3, '0')}`;
            students.push(formData);
        }
    } else if (currentModal === 'course') {
        formData.name = document.getElementById('name').value;
        formData.description = document.getElementById('description').value;
        formData.duration = parseInt(document.getElementById('duration').value);
        formData.instructor = document.getElementById('instructor').value;
        formData.status = document.getElementById('status').value;
        
        if (editingItem) {
            const index = courses.findIndex(c => c.id === editingItem.id);
            courses[index] = { ...courses[index], ...formData };
        } else {
            formData.id = `C${String(courses.length + 1).padStart(3, '0')}`;
            formData.enrolled = 0;
            courses.push(formData);
        }
    } else if (currentModal === 'instructor') {
        formData.name = document.getElementById('name').value;
        formData.email = document.getElementById('email').value;
        formData.department = document.getElementById('department').value;
        formData.courses = document.getElementById('courses').value.split(',').map(c => c.trim());
        formData.status = document.getElementById('status').value;
        
        if (editingItem) {
            const index = instructors.findIndex(i => i.id === editingItem.id);
            instructors[index] = { ...instructors[index], ...formData };
        } else {
            formData.id = `I${String(instructors.length + 1).padStart(3, '0')}`;
            instructors.push(formData);
        }
    }
    
    closeModal();
    renderContent();
}

function confirmDelete() {
    const { type, id } = editingItem;
    
    if (type === 'student') {
        students = students.filter(s => s.id !== id);
    } else if (type === 'course') {
        courses = courses.filter(c => c.id !== id);
    } else if (type === 'instructor') {
        instructors = instructors.filter(i => i.id !== id);
    }
    
    closeModal();
    renderContent();
}

function closeModal() {
    modal.classList.remove('active');
    currentModal = null;
    editingItem = null;
}

// Utility Functions
function getFilteredData() {
    if (!searchQuery) {
        return { students, courses, instructors };
    }
    
    return {
        students: students.filter(s =>
            s.name.toLowerCase().includes(searchQuery) ||
            s.email.toLowerCase().includes(searchQuery) ||
            s.course.toLowerCase().includes(searchQuery)
        ),
        courses: courses.filter(c =>
            c.name.toLowerCase().includes(searchQuery) ||
            c.description.toLowerCase().includes(searchQuery)
        ),
        instructors: instructors.filter(i =>
            i.name.toLowerCase().includes(searchQuery) ||
            i.email.toLowerCase().includes(searchQuery)
        ),
    };
}

function markAsRead(id) {
    const notification = notifications.find(n => n.id === id);
    if (notification) {
        notification.read = true;
        updateNotificationBadge();
        renderNotifications();
    }
}

function updateNotificationBadge() {
    const unreadCount = notifications.filter(n => !n.read).length;
    if (unreadCount > 0) {
        notificationBadge.textContent = unreadCount;
        notificationBadge.style.display = 'flex';
    } else {
        notificationBadge.style.display = 'none';
    }
}
