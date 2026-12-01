
import { getLoggedInUser, logoutUser } from "./auth.js";
import { formatPrice } from "./utils.js";

function loadAccount() {
    const user = getLoggedInUser();

    const accountDetails = document.getElementById("account-details");
    const accountOrders = document.getElementById("account-orders");
    const logoutButton = document.getElementById("logout-button");

    if (!user) {
        window.location.href = "/login.html";
        return;
    }

    // Display customer details
    accountDetails.innerHTML = `
        <h2 class="text-2xl font-bold text-pink-700 mb-4">
            Welcome, ${user.name}!
        </h2>

        <p class="mb-2">
            <strong>Name:</strong> ${user.name}
        </p>

        <p>
            <strong>Email:</strong> ${user.email}
        </p>
    `;

    // Load customer orders
    const orders = JSON.parse(localStorage.getItem("orders")) || [];

    const userOrders = orders.filter(
        order => order.userId === user.id
    );

    if (userOrders.length === 0) {
        accountOrders.innerHTML = `
            <p class="text-gray-500">
                You have not placed any orders yet.
            </p>
        `;
    } else {
        accountOrders.innerHTML = userOrders.map(order => `
            <div class="border rounded-lg p-5 mb-4">

                <p class="font-semibold mb-2">
                    Order ID: ${order.id}
                </p>

                <p class="text-gray-600 mb-2">
                    Date: ${order.date}
                </p>

                <p class="text-pink-600 font-bold">
                    Total: ${formatPrice(order.total)}
                </p>

                <p class="text-green-600 mt-2">
                    Status: ${order.status}
                </p>

            </div>
        `).join("");
    }

    logoutButton.addEventListener("click", logoutUser);
}

document.addEventListener("DOMContentLoaded", loadAccount);
