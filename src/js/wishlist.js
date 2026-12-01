
import { addToCart } from "./cart.js";
import { formatPrice, showToast } from "./utils.js";

const wishlistContainer = document.getElementById("wishlist-container");

// Get wishlist
function getWishlist() {
    return JSON.parse(localStorage.getItem("wishlist") || "[]");
}

// Save wishlist
function saveWishlist(wishlist) {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
}

// Display wishlist
function displayWishlist() {
    const wishlist = getWishlist();

    if (!wishlistContainer) return;

    if (wishlist.length === 0) {
        wishlistContainer.innerHTML = `
            <div class="col-span-full text-center bg-white p-10 rounded-xl shadow">
                <h2 class="text-2xl font-bold text-gray-700 mb-3">
                    Your Wishlist is Empty ❤️
                </h2>

                <p class="text-gray-500 mb-5">
                    Add your favourite products to your wishlist.
                </p>

                <a href="/"
                   class="inline-block bg-pink-600 text-white px-6 py-3 rounded-lg hover:bg-pink-700">
                    Continue Shopping
                </a>
            </div>
        `;
        return;
    }

    wishlistContainer.innerHTML = wishlist.map(product => `
        <div class="bg-white rounded-xl shadow-md p-4">

            <a href="/product.html?id=${encodeURIComponent(product.id)}">
                <img
                    src="${product.image}"
                    alt="${product.title}"
                    class="w-full h-48 object-contain mb-4">
            </a>

            <h3 class="font-semibold text-gray-800 mb-2">
                ${product.title}
            </h3>

            <p class="text-pink-600 font-bold mb-4">
                ${formatPrice(product.price)}
            </p>

            <div class="flex flex-col gap-3">

                <button
                    class="add-to-cart-btn bg-pink-600 text-white py-2 rounded-lg hover:bg-pink-700"
                    data-id="${product.id}">
                    Add to Cart
                </button>

                <button
                    class="remove-wishlist-btn border border-red-500 text-red-500 py-2 rounded-lg hover:bg-red-50"
                    data-id="${product.id}">
                    Remove ❤️
                </button>

            </div>
        </div>
    `).join("");
}

// Handle wishlist buttons
wishlistContainer.addEventListener("click", (event) => {
    const productId = event.target.dataset.id;

    if (!productId) return;

    const wishlist = getWishlist();

    if (event.target.classList.contains("remove-wishlist-btn")) {
        const updatedWishlist = wishlist.filter(
            product => String(product.id) !== String(productId)
        );

        saveWishlist(updatedWishlist);
        displayWishlist();
        showToast("Product removed from wishlist!");
    }

    if (event.target.classList.contains("add-to-cart-btn")) {
        const product = wishlist.find(
            item => String(item.id) === String(productId)
        );

        if (product) {
            addToCart(product);

            showToast("Product added to cart!");
        }
    }
});

// Initialize
document.addEventListener("DOMContentLoaded", () => {
    displayWishlist();
});
