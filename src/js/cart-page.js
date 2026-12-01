
import {
    displayCart,
    updateCartCount
} from "./cart.js";

import { logoutUser } from "./auth.js";


// Initialize Cart Page
document.addEventListener("DOMContentLoaded", () => {

    displayCart();

    updateCartCount();


    // Logout Functionality
    const logoutBtn = document.getElementById("logout-btn");

    if (logoutBtn) {

        logoutBtn.addEventListener("click", (event) => {

            event.preventDefault();

            logoutUser();

        });

    }


    // Checkout Button
    const checkoutBtn = document.getElementById("checkout-btn");

    if (checkoutBtn) {

        checkoutBtn.addEventListener("click", (event) => {

            const cartItems = JSON.parse(
                localStorage.getItem("cart") || "[]"
            );

            if (cartItems.length === 0) {

                event.preventDefault();

                alert("Your cart is empty! Please add products first.");

            }

        });

    }

});

console.log("CART PAGE IS RUNNING");
