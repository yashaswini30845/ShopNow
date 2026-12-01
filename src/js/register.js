import { registerUser } from "./auth.js";
import { validateRegisterForm } from "./validation.js";

const registerForm = document.getElementById("register-form");

if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const firstName = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword =
            document.getElementById("confirm-password").value;

        const message = document.getElementById("register-message");

        // Validate all registration fields
        const validation = validateRegisterForm(
            firstName,
            email,
            password,
            confirmPassword
        );

        if (!validation.valid) {
            message.textContent = validation.message;
            message.className = "text-sm text-red-600";
            return;
        }

        // Register user
        const result = registerUser(firstName, email, password);

        if (!result.success) {
            message.textContent = result.message;
            message.className = "text-sm text-red-600";
            return;
        }

        message.textContent = result.message;
        message.className = "text-sm text-green-600";

        registerForm.reset();

        // Redirect to login page
        setTimeout(() => {
            window.location.href = "/login.html";
        }, 1000);
    });
}