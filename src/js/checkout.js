
import {
    displayCart,
    getCartTotal,
    updateCartCount
} from "./cart.js";

import {
    getCart,
    saveCart,
    formatPrice,
    showToast
} from "./utils.js";

import { getCurrentUser } from "./auth.js";

// Load checkout page
function loadCheckout() {
    const user = getCurrentUser();

    if (!user) {
        alert("Please login before checkout.");
        window.location.href = "/login.html";
        return;
    }

    displayCart();
    updateCartCount();

    // Fill customer information from logged-in account
    const nameInput = document.getElementById("full-name");
    const emailInput = document.getElementById("email");

    if (nameInput && !nameInput.value) {
        nameInput.value = user.firstName || "";
    }

    if (emailInput) {
        emailInput.value = user.email || "";
        emailInput.readOnly = true;
    }

    const total = getCartTotal();

    const subtotalElement = document.getElementById("cart-subtotal");
    const totalElement = document.getElementById("cart-total");

    if (subtotalElement) {
        subtotalElement.textContent = formatPrice(total);
    }

    if (totalElement) {
        totalElement.textContent = formatPrice(total);
    }
}

// Place order
function placeOrder(event) {
    event.preventDefault();

    try {
        const user = getCurrentUser();

        if (!user) {
            showToast("Please login before placing an order.");
            window.location.href = "/login.html";
            return;
        }

        const cart = getCart();

        if (!cart || cart.length === 0) {
            showToast("Your cart is empty!");
            return;
        }

        const checkoutForm = document.getElementById("checkout-form");

        if (!checkoutForm.checkValidity()) {
            checkoutForm.reportValidity();
            return;
        }

        const customerName =
            document.getElementById("full-name").value.trim();

        const phone =
            document.getElementById("phone").value.trim();

        const address =
            document.getElementById("address").value.trim();

        const city =
            document.getElementById("city").value.trim();

        const state =
            document.getElementById("state").value;

        const pincode =
            document.getElementById("pincode").value.trim();

        const landmark =
            document.getElementById("landmark").value.trim();

        const selectedPayment = document.querySelector(
            'input[name="payment"]:checked'
        );

        if (!selectedPayment) {
            showToast("Please select a payment method!");
            return;
        }

        const total = getCartTotal();

        // Create order linked to the logged-in account
        const order = {
            id: Date.now(),
            userId: user.id,
            customerName: customerName || user.firstName,
            email: user.email,
            phone: phone,

            deliveryAddress: {
                address,
                city,
                state,
                pincode,
                landmark
            },

            paymentMethod: selectedPayment.value,
            items: cart,
            total: total,
            date: new Date().toLocaleString(),
            status: "Placed"
        };

        // Save order
        const orders = JSON.parse(
            localStorage.getItem("orders") || "[]"
        );

        orders.push(order);

        localStorage.setItem("orders", JSON.stringify(orders));

        // Save latest order for success page
        localStorage.setItem(
            "latestOrder",
            JSON.stringify(order)
        );

        // Clear cart
        saveCart([]);
        updateCartCount();

        showToast("Order placed successfully!");

        setTimeout(() => {
            window.location.href = "/success.html";
        }, 700);

    } catch (error) {
        console.error("Checkout error:", error);
        showToast("Unable to place order. Please try again.");
    }
}

// Initialize checkout
document.addEventListener("DOMContentLoaded", () => {
    const user = getCurrentUser();

    if (!user) {
        window.location.href = "/login.html";
        return;
    }

    loadCheckout();

    const checkoutForm = document.getElementById("checkout-form");

    if (checkoutForm) {
        checkoutForm.addEventListener("submit", placeOrder);
    }
});
