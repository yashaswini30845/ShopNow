
import { getCurrentUser, logoutUser } from "./auth.js";
import { formatPrice } from "./utils.js";

const user = getCurrentUser();
const ordersContainer = document.getElementById("orders-container");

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
    }).reverse();
}

function getTrackingStage(status) {
    const value = String(status || "Placed").toLowerCase();

    if (value.includes("deliver")) return 4;
    if (value.includes("out for")) return 3;
    if (value.includes("shipped")) return 2;
    if (value.includes("process")) return 1;

    return 0;
}

function createTracking(status) {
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
            <h3 class="font-bold text-pink-700 mb-3">Order Tracking</h3>
            <div class="grid grid-cols-2 sm:grid-cols-5 gap-2">
                ${stages.map((stage, index) => `
                    <div class="text-center">
                        <div class="mx-auto w-7 h-7 rounded-full flex items-center justify-center
                            ${index <= currentStage
                                ? "bg-pink-600 text-white"
                                : "bg-gray-200 text-gray-500"}">
                            ${index <= currentStage ? "✓" : index + 1}
                        </div>
                        <p class="text-xs mt-2">${stage}</p>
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
    if (!user) {
        window.location.href = "/login.html";
        return;
    }

    if (!ordersContainer) return;

    const orders = getUserOrders();

    if (orders.length === 0) {
        ordersContainer.innerHTML = `
            <div class="bg-white rounded-xl shadow p-8 text-center">
                <h2 class="text-xl font-bold mb-2">No Orders Yet</h2>
                <p class="text-gray-500 mb-4">
                    Your orders will appear here after checkout.
                </p>
                <a href="/" class="text-pink-600 font-semibold hover:underline">
                    Start Shopping
                </a>
            </div>
        `;
        return;
    }

    ordersContainer.innerHTML = orders.map(order => `
        <div class="bg-white rounded-xl shadow-md p-6 mb-6">
            <div class="flex flex-wrap justify-between gap-3">
                <div>
                    <h2 class="text-lg font-bold">Order #${order.id}</h2>
                    <p class="text-sm text-gray-500">${order.date || ""}</p>
                </div>

                <span class="font-semibold text-pink-600">
                    ${order.status || "Placed"}
                </span>
            </div>

            <hr class="my-4">

            <h3 class="font-semibold mb-2">Products</h3>

            <div class="space-y-2">
                ${(order.items || []).map(item => `
                    <div class="flex justify-between gap-3 text-gray-700">
                        <span>
                            ${item.title || item.name || "Product"}
                            × ${Number(item.quantity || 1)}
                        </span>
                        <span>
                            ${formatPrice(
                                Number(item.price || 0) *
                                Number(item.quantity || 1)
                            )}
                        </span>
                    </div>
                `).join("")}
            </div>

            <hr class="my-4">

            <p class="mb-2">
                <strong>Customer:</strong> ${order.customerName || user.firstName}
            </p>

            <p class="mb-2">
                <strong>Email:</strong> ${order.email}
            </p>

            <p class="mb-2">
                <strong>Payment:</strong> ${order.paymentMethod || "N/A"}
            </p>

            <p class="mb-2">
                <strong>Delivery Address:</strong>
                ${order.deliveryAddress?.address || ""},
                ${order.deliveryAddress?.city || ""},
                ${order.deliveryAddress?.state || ""}
                ${order.deliveryAddress?.pincode || ""}
            </p>

            <p class="font-bold text-lg text-pink-700 mt-4">
                Total: ${formatPrice(order.total)}
            </p>

            ${createTracking(order.status)}
        </div>
    `).join("");
}

document.getElementById("logout-btn")?.addEventListener(
    "click",
    logoutUser
);

displayOrders();
