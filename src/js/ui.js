
// Show toast notification
export function showNotification(message, type = "success") {
    const notification = document.createElement("div");

    notification.textContent = message;

    notification.className = `
        fixed bottom-5 right-5 z-50
        px-6 py-3 rounded-lg shadow-lg text-white
        ${type === "error" ? "bg-red-600" : "bg-pink-600"}
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Update navigation according to login status
export function updateNavigation() {
    const user = JSON.parse(
        localStorage.getItem("loggedInUser")
    );

    const authLinks = document.getElementById("auth-links");

    if (!authLinks) return;

    if (user) {
        authLinks.innerHTML = `
            <span class="text-pink-700 font-semibold">
                Hello, ${user.name}
            </span>
            <button id="logout-button"
                class="text-pink-600 hover:text-pink-800">
                Logout
            </button>
        `;

        document.getElementById("logout-button")
            .addEventListener("click", () => {
                localStorage.removeItem("loggedInUser");
                window.location.href = "/login.html";
            });
    } else {
        authLinks.innerHTML = `
            <a href="/login.html" class="hover:text-pink-600">Login</a>
            <a href="/register.html" class="hover:text-pink-600">Register</a>
        `;
    }
}

// Initialize shared UI
export function initializeUI() {
    updateNavigation();
}
