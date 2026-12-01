import { loginUser } from "./auth.js";
import { validateLoginForm } from "./validation.js";

const loginForm = document.getElementById("login-form");

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        const message = document.getElementById("login-message");

        // Validate login fields
        const validation = validateLoginForm(email, password);

        if (!validation.valid) {
            message.textContent = validation.message;
            message.className = "text-sm text-red-600";
            return;
        }

        // Login user
        const result = loginUser(email, password);

        if (!result.success) {
            message.textContent = result.message;
            message.className = "text-sm text-red-600";
            return;
        }

        message.textContent = result.message;
        message.className = "text-sm text-green-600";

        // Redirect to homepage
        setTimeout(() => {
            window.location.href = "/";
        }, 1000);
    });
}