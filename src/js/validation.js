// Validate email
export function validateEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email.trim());
}

// Validate password
export function validatePassword(password) {
    return password.length >= 6;
}

// Validate name
export function validateName(name) {
    return name.trim().length >= 3;
}

// Validate registration form
export function validateRegisterForm(
    name,
    email,
    password,
    confirmPassword
) {
    if (!validateName(name)) {
        return {
            valid: false,
            message: "Name must contain at least 3 characters."
        };
    }

    if (!validateEmail(email)) {
        return {
            valid: false,
            message: "Please enter a valid email address."
        };
    }

    if (!validatePassword(password)) {
        return {
            valid: false,
            message: "Password must contain at least 6 characters."
        };
    }

    if (password !== confirmPassword) {
        return {
            valid: false,
            message: "Passwords do not match."
        };
    }

    return {
        valid: true,
        message: "Validation successful."
    };
}

// Validate login form
export function validateLoginForm(email, password) {
    if (!validateEmail(email)) {
        return {
            valid: false,
            message: "Please enter a valid email address."
        };
    }

    if (!password) {
        return {
            valid: false,
            message: "Please enter your password."
        };
    }

    return {
        valid: true,
        message: "Validation successful."
    };
}