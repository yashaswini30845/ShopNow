
import { formatPrice } from "./utils.js";

document.addEventListener("DOMContentLoaded", () => {
    const savedOrder = localStorage.getItem("latestOrder");

    if (!savedOrder) {
        window.location.replace("/");
        return;
    }

    const order = JSON.parse(savedOrder);

    document.getElementById("order-id").textContent = order.id;
    document.getElementById("customer-name").textContent =
        order.customerName;
    document.getElementById("payment-method").textContent =
        order.paymentMethod;
    document.getElementById("order-total").textContent =
        formatPrice(order.total);
});
