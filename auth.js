// auth.js - Complete authentication system

// ============================================
// USER DATABASE (stored in localStorage)
// ============================================

// Default admin account (first time only)
function initializeUsers() {
    if (!localStorage.getItem('grails_users')) {
        const defaultUsers = [
            {
                id: "admin-001",
                username: "admin",
                email: "admin@grails.com",
                password: "admin123",
                role: "admin",
                fullName: "Store Administrator",
                createdAt: new Date().toISOString(),
                mustChangePassword: true
            }
        ];
        localStorage.setItem('grails_users', JSON.stringify(defaultUsers));
        localStorage.setItem('grails_current_user', JSON.stringify(null));
    }
}

// Get all users
function getUsers() {
    return JSON.parse(localStorage.getItem('grails_users')) || [];
}

// Save users
function saveUsers(users) {
    localStorage.setItem('grails_users', JSON.stringify(users));
}

// Get current logged in user
function getCurrentUser() {
    return JSON.parse(localStorage.getItem('grails_current_user'));
}

// Set current user
function setCurrentUser(user) {
    localStorage.setItem('grails_current_user', JSON.stringify(user));
}

// Logout user
function logout() {
    localStorage.setItem('grails_current_user', JSON.stringify(null));
    window.location.href = 'index.html';
}

// Login function
function login(username, password) {
    const users = getUsers();
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        setCurrentUser({
            id: user.id,
            username: user.username,
            role: user.role,
            fullName: user.fullName,
            mustChangePassword: false  // CHANGED: No longer forces password change
        });
        return { success: true, mustChangePassword: false };
    }
    return { success: false, message: "Invalid username or password" };
}

// Create new user (admin only)
function createUser(username, email, password, role, fullName) {
    const users = getUsers();
    
    if (users.find(u => u.username === username)) {
        return { success: false, message: "Username already exists" };
    }
    
    const newUser = {
        id: `user-${Date.now()}`,
        username: username,
        email: email,
        password: password,
        role: role,
        fullName: fullName,
        createdAt: new Date().toISOString(),
        mustChangePassword: true
    };
    
    users.push(newUser);
    saveUsers(users);
    return { success: true, user: newUser };
}

// Update user
function updateUser(userId, updates) {
    const users = getUsers();
    const index = users.findIndex(u => u.id === userId);
    if (index !== -1) {
        users[index] = { ...users[index], ...updates };
        saveUsers(users);
        return { success: true };
    }
    return { success: false };
}

// Delete user
function deleteUser(userId) {
    const users = getUsers();
    const filtered = users.filter(u => u.id !== userId);
    saveUsers(filtered);
    return { success: true };
}

// Change password
function changePassword(username, oldPassword, newPassword) {
    const users = getUsers();
    const user = users.find(u => u.username === username);
    
    if (!user || user.password !== oldPassword) {
        return { success: false, message: "Current password is incorrect" };
    }
    
    user.password = newPassword;
    user.mustChangePassword = false;
    saveUsers(users);
    
    const current = getCurrentUser();
    if (current && current.username === username) {
        current.mustChangePassword = false;
        setCurrentUser(current);
    }
    
    return { success: true };
}

// Check if user is admin
function isAdmin() {
    const user = getCurrentUser();
    return user && user.role === 'admin';
}

// Check if user is logged in
function isLoggedIn() {
    return getCurrentUser() !== null;
}

// Update the auth link in navigation (4th link)
function updateAuthLink() {
    const user = getCurrentUser();
    const authLink = document.getElementById('authLink');
    
    if (!authLink) return;
    
    if (user) {
        // Change to username
        authLink.textContent = user.username.toUpperCase();
        authLink.href = '#';
        authLink.style.background = "#1a1a1a";
        authLink.style.padding = "0.5rem 1.2rem";
        authLink.style.borderRadius = "40px";
        authLink.style.color = "white";
        
        authLink.onclick = (e) => {
            e.preventDefault();
            if (user.role === 'admin') {
                window.location.href = 'admin-dashboard.html';
            } else {
                window.location.href = 'user-settings.html';
            }
        };
    } else {
        // Change back to LOGIN
        authLink.textContent = "LOGIN";
        authLink.href = "login.html";
        authLink.style.background = "transparent";
        authLink.style.padding = "0";
        authLink.style.borderRadius = "0";
        authLink.style.color = "#cccccc";
        authLink.onclick = null;
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initializeUsers();
    updateAuthLink();
});