
import { formatPrice } from "./utils.js";

// Display the latest order receipt
function displayReceipt() {

    const receiptContainer = document.getElementById("receipt-details");

    const order = JSON.parse(
        localStorage.getItem("latestOrder")
    );

    if (!receiptContainer) return;

    // Check whether order exists
    if (!order) {
        receiptContainer.innerHTML = `
            <p class="text-center text-red-500">
                No order details found.
            </p>
        `;
        return;
    }

    // Display order information
    receiptContainer.innerHTML = `
        <div class="space-y-4">

            <div class="flex justify-between">
                <span class="font-semibold">Order ID:</span>
                <span>${order.id}</span>
            </div>

            <div class="flex justify-between">
                <span class="font-semibold">Customer:</span>
                <span>${order.customerName}</span>
            </div>

            <div class="flex justify-between">
                <span class="font-semibold">Order Date:</span>
                <span>${order.date}</span>
            </div>

            <div class="flex justify-between">
                <span class="font-semibold">Status:</span>
                <span class="text-green-600 font-semibold">
                    ${order.status}
                </span>
            </div>

            <hr>

            <h2 class="text-xl font-bold text-pink-700">
                Purchased Products
            </h2>

            ${order.items.map(item => `
                <div class="flex justify-between gap-4 border-b pb-3">

                    <span>
                        ${item.title} × ${item.quantity || 1}
                    </span>

                    <span class="font-semibold">
                        ${formatPrice(
                            item.price * (item.quantity || 1)
                        )}
                    </span>

                </div>
            `).join("")}

            <div class="flex justify-between text-xl font-bold pt-4">

                <span>Total Amount:</span>

                <span class="text-pink-600">
                    ${formatPrice(order.total)}
                </span>

            </div>

        </div>
    `;
}

// Run when page loads
document.addEventListener(
    "DOMContentLoaded",
    displayReceipt
);
