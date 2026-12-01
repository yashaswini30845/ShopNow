import {
    getStorage,
    setStorage,
    STORAGE_KEYS
} from "./utils.js";

// Get registered users
export function getUsers() {
    return getStorage(STORAGE_KEYS.USERS, []);
}

// Save registered users
function saveUsers(users) {
    setStorage(STORAGE_KEYS.USERS, users);
}

// Register a new user
export function registerUser(firstName, email, password) {
    const users = getUsers();

    const normalizedEmail = email.trim().toLowerCase();

    const alreadyExists = users.some(
        user => user.email.toLowerCase() === normalizedEmail
    );

    if (alreadyExists) {
        return {
            success: false,
            message: "An account with that email already exists. Please login."
        };
    }

    const newUser = {
        id: Date.now(),
        firstName: firstName.trim(),
        email: normalizedEmail,
        password: password
    };

    users.push(newUser);
    saveUsers(users);

    return {
        success: true,
        message: "Account created! You can now log in."
    };
}

// Login user
export function loginUser(email, password) {
    const users = getUsers();

    const normalizedEmail = email.trim().toLowerCase();

    const match = users.find(
        user =>
            user.email.toLowerCase() === normalizedEmail &&
            user.password === password
    );

    if (!match) {
        return {
            success: false,
            message: "Incorrect email or password."
        };
    }

    const sessionUser = {
        id: match.id || null,
        firstName: match.firstName,
        name: match.firstName,
        email: match.email
    };

    setStorage(
        STORAGE_KEYS.SESSION_USER,
        sessionUser,
        true
    );

    return {
        success: true,
        message: "Login successful!"
    };
}

// Get currently logged-in user
export function getCurrentUser() {
    return getStorage(STORAGE_KEYS.SESSION_USER, null, true);
}

// Logout user
export function logoutUser() {
    sessionStorage.removeItem(STORAGE_KEYS.SESSION_USER);
    window.location.href = "/register.html";
}