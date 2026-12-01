
import { getCurrentUser, logoutUser } from "./auth.js";
import { formatPrice } from "./utils.js";

const user = getCurrentUser();

const nameElement = document.getElementById("profile-name");
const emailElement = document.getElementById("profile-email");
const idElement = document.getElementById("profile-user-id");

const totalOrdersElement = document.getElementById("total-orders");
const totalSpentElement = document.getElementById("total-spent");
const latestOrderElement = document.getElementById("latest-order");
const ordersContainer = document.getElementById("profile-orders");

function getUserOrders() {
    const allOrders = JSON.parse(
        localStorage.getItem("orders") || "[]"
    );

    return allOrders.filter(order => {
        const sameId =
            user.id != null &&
            order.userId != null &&
            String(order.userId) === String(user.id);

        const sameEmail =
            order.email &&
            order.email.toLowerCase() === user.email.toLowerCase();

        return sameId || sameEmail;
    });
}

function getTrackingStage(status) {
    const value = String(status || "Placed").toLowerCase();

    if (value.includes("deliver")) return 4;
    if (value.includes("out for")) return 3;
    if (value.includes("shipped")) return 2;
    if (value.includes("process")) return 1;

    return 0;
}

function displayTracking(status) {
    const stages = [
        "Order Placed",
        "Processing",
        "Shipped",
        "Out for Delivery",
        "Delivered"
    ];

    const currentStage = getTrackingStage(status);

    return `
        <div class="mt-5">
            <h4 class="font-bold text-pink-700 mb-3">Order Tracking</h4>
            <div class="grid grid-cols-2 sm:grid-cols-5 gap-2">
                ${stages.map((stage, index) => `
                    <div class="text-center">
                        <div class="mx-auto w-7 h-7 rounded-full flex items-center justify-center
                            ${index <= currentStage
                                ? "bg-pink-600 text-white"
                                : "bg-gray-200 text-gray-500"}">
                            ${index <= currentStage ? "✓" : index + 1}
                        </div>
                        <p class="text-xs mt-2 ${
                            index <= currentStage
                                ? "text-pink-700 font-semibold"
                                : "text-gray-500"
                        }">${stage}</p>
                    </div>
                `).join("")}
            </div>
            <p class="text-sm text-gray-600 mt-3">
                Current status: <strong>${status || "Placed"}</strong>
            </p>
        </div>
    `;
}

function displayOrders() {
    const orders = getUserOrders();

    if (totalOrdersElement) {
        totalOrdersElement.textContent = orders.length;
    }

    const totalSpent = orders.reduce(
        (sum, order) => sum + Number(order.total || 0),
        0
    );

    if (totalSpentElement) {
        totalSpentElement.textContent = formatPrice(totalSpent);
    }

    if (latestOrderElement) {
        latestOrderElement.textContent = orders.length
            ? `#${orders[orders.length - 1].id}`
            : "No orders";
    }

    if (!ordersContainer) return;

    if (orders.length === 0) {
        ordersContainer.innerHTML = `
            <div class="text-center py-8">
                <p class="text-gray-500 mb-4">You have not placed any orders yet.</p>
                <a href="/" class="text-pink-600 font-semibold hover:underline">
                    Start Shopping
                </a>
            </div>
        `;
        return;
    }

    ordersContainer.innerHTML = orders.slice().reverse().map(order => `
        <div class="border border-pink-100 rounded-xl p-5 mb-5">
            <div class="flex flex-wrap justify-between gap-3">
                <div>
                    <h3 class="font-bold text-lg">Order #${order.id}</h3>
                    <p class="text-sm text-gray-500">${order.date || ""}</p>
                </div>
                <span class="font-semibold text-pink-600">
                    ${order.status || "Placed"}
                </span>
            </div>

            <div class="my-4 space-y-2">
                ${(order.items || []).map(item => `
                    <p class="text-gray-700">
                        ${item.title || item.name || "Product"}
                        × ${Number(item.quantity || 1)}
                    </p>
                `).join("")}
            </div>

            <p class="text-sm text-gray-600">
                Payment: ${order.paymentMethod || "N/A"}
            </p>

            <p class="font-bold text-pink-700 mt-2">
                Total: ${formatPrice(order.total)}
            </p>

            ${displayTracking(order.status)}
        </div>
    `).join("");
}

function loadProfile() {
    if (!user) {
        window.location.href = "/login.html";
        return;
    }

    if (nameElement) {
        nameElement.textContent = user.firstName || "Customer";
    }

    if (emailElement) {
        emailElement.textContent = user.email || "";
    }

    if (idElement) {
        idElement.textContent = user.id || "N/A";
    }

    displayOrders();
}

document.getElementById("logout-btn")?.addEventListener(
    "click",
    logoutUser
);

loadProfile();
