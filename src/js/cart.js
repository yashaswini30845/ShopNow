
import {
    getCart,
    saveCart,
    getCartCount,
    formatPrice,
    showToast
} from "./utils.js";


// Add product to cart
export function addToCart(product) {

    const cart = getCart();

    const existingProduct = cart.find(
        item => item.id === product.id
    );

    if (existingProduct) {

        existingProduct.quantity =
            Number(existingProduct.quantity || 1) + 1;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    saveCart(cart);

    updateCartCount();

    showToast("Product added to cart!");

}


// Remove product from cart
export function removeFromCart(productId) {

    const cart = getCart().filter(
        item => item.id !== Number(productId)
    );

    saveCart(cart);

    updateCartCount();

    showToast("Product removed from cart!");

}


// Update product quantity
export function updateQuantity(productId, quantity) {

    const cart = getCart();

    const product = cart.find(
        item => item.id === Number(productId)
    );

    if (!product) return;

    const newQuantity = Number(quantity);

    if (!Number.isFinite(newQuantity) || newQuantity < 1) {
        return;
    }

    product.quantity = Math.floor(newQuantity);

    saveCart(cart);

    updateCartCount();

}


// Increase quantity
export function increaseQuantity(productId) {

    const cart = getCart();

    const product = cart.find(
        item => item.id === Number(productId)
    );

    if (!product) return;

    product.quantity = Number(product.quantity || 1) + 1;

    saveCart(cart);

    updateCartCount();

}


// Decrease quantity
export function decreaseQuantity(productId) {

    const cart = getCart();

    const product = cart.find(
        item => item.id === Number(productId)
    );

    if (!product) return;

    if (Number(product.quantity) > 1) {

        product.quantity -= 1;

    } else {

        const updatedCart = cart.filter(
            item => item.id !== Number(productId)
        );

        saveCart(updatedCart);

        updateCartCount();

        return;

    }

    saveCart(cart);

    updateCartCount();

}


// Calculate cart total
export function getCartTotal() {

    return getCart().reduce(
        (total, item) =>
            total + Number(item.price) * Number(item.quantity || 1),
        0
    );

}


// Update cart count in navbar
export function updateCartCount() {

    const countElement = document.getElementById("cart-count");

    if (countElement) {

        countElement.textContent = getCartCount();

    }

}


// Display cart products
export function displayCart() {

    const cartContainer = document.getElementById("cart-items");

    if (!cartContainer) return;

    const cart = getCart();

    const totalElement = document.getElementById("cart-total");

    const subtotalElement = document.getElementById("cart-subtotal");

    updateCartCount();


    // Empty cart
    if (cart.length === 0) {

        cartContainer.innerHTML = `
            <div class="bg-white rounded-xl shadow-md p-10 text-center">

                <h2 class="text-2xl font-bold text-gray-700 mb-3">
                    Your Cart is Empty!
                </h2>

                <p class="text-gray-500 mb-5">
                    Add some products to your shopping cart.
                </p>

                <a href="/"
                    class="inline-block bg-pink-600 text-white px-6 py-3 rounded-lg hover:bg-pink-700">
                    Continue Shopping
                </a>

            </div>
        `;

        if (totalElement) {
            totalElement.textContent = formatPrice(0);
        }

        if (subtotalElement) {
            subtotalElement.textContent = formatPrice(0);
        }

        return;

    }


    // Display cart products
    cartContainer.innerHTML = cart.map(item => `

        <div class="bg-white rounded-xl shadow-md p-5 flex flex-col sm:flex-row items-center gap-5">

            <img
                src="${item.image}"
                alt="${item.title}"
                class="w-28 h-28 object-contain"
                onerror="this.onerror=null; this.src='https://placehold.co/200x200?text=No+Image';"
            >

            <div class="flex-1">

                <h3 class="font-semibold text-lg mb-2">
                    ${item.title}
                </h3>

                <p class="text-pink-600 font-bold mb-3">
                    ${formatPrice(item.price)}
                </p>

                <div class="flex items-center gap-3">

                    <button
                        data-decrease-id="${item.id}"
                        class="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300">
                        -
                    </button>

                    <span class="font-semibold">
                        ${item.quantity || 1}
                    </span>

                    <button
                        data-increase-id="${item.id}"
                        class="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300">
                        +
                    </button>

                </div>

            </div>

            <button
                data-remove-id="${item.id}"
                class="text-red-500 font-semibold hover:text-red-700">
                Remove
            </button>

        </div>

    `).join("");


    // Calculate total
    const total = getCartTotal();

    if (totalElement) {
        totalElement.textContent = formatPrice(total);
    }

    if (subtotalElement) {
        subtotalElement.textContent = formatPrice(total);
    }


    // Increase quantity
    cartContainer.querySelectorAll("[data-increase-id]").forEach(button => {

        button.addEventListener("click", () => {

            increaseQuantity(button.dataset.increaseId);

            displayCart();

        });

    });


    // Decrease quantity
    cartContainer.querySelectorAll("[data-decrease-id]").forEach(button => {

        button.addEventListener("click", () => {

            decreaseQuantity(button.dataset.decreaseId);

            displayCart();

        });

    });


    // Remove product
    cartContainer.querySelectorAll("[data-remove-id]").forEach(button => {

        button.addEventListener("click", () => {

            removeFromCart(button.dataset.removeId);

            displayCart();

        });

    });

}
