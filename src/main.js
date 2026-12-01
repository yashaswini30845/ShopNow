
import { getProducts } from "./js/api.js";
import { addToCart, updateCartCount } from "./js/cart.js";
import { formatPrice } from "./js/utils.js";
import { initializeUI } from "./js/ui.js";
import { logoutUser } from "./js/auth.js";

const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");

let allProducts = [];

// Get Wishlist
function getWishlist() {
    return JSON.parse(
        localStorage.getItem("wishlist") || "[]"
    );
}

// Save Wishlist
function saveWishlist(wishlist) {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
}

// Display Products
function displayProducts(products) {
    if (!productGrid) return;

    if (!products || products.length === 0) {
        productGrid.innerHTML = `
            <p class="col-span-full text-center text-gray-500">
                No products found.
            </p>
        `;
        return;
    }

    const wishlist = getWishlist();

    productGrid.innerHTML = products.map(product => {

        const isWishlisted = wishlist.some(
            item => String(item.id) === String(product.id)
        );

        return `
            <div class="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition">

                <!-- Product Image -->
                <div class="relative">

                    <a href="/product.html?id=${product.id}">
                        <img
                            src="${product.image}"
                            alt="${product.title}"
                            class="w-full h-48 object-contain mb-4 cursor-pointer">
                    </a>

                    <!-- Wishlist Heart Icon -->
                    <button
                        type="button"
                        class="wishlist-btn absolute top-2 right-2 text-3xl transition
                        ${isWishlisted ? "text-red-500" : "text-gray-400"}
                        hover:text-red-500"
                        data-id="${product.id}"
                        title="Add to Wishlist">

                        ${isWishlisted ? "♥" : "♡"}

                    </button>

                </div>

                <!-- Product Details -->
                <h3 class="text-lg font-semibold mb-2">
                    ${product.title}
                </h3>

                <p class="text-pink-600 font-bold mb-4">
                    ${formatPrice(product.price)}
                </p>

                <!-- Product Buttons -->
                <div class="flex flex-col gap-2">

                    <button
                        type="button"
                        class="add-to-cart-btn bg-pink-600 text-white py-2 rounded-lg hover:bg-pink-700"
                        data-id="${product.id}">

                        Add to Cart

                    </button>

                    <button
                        type="button"
                        class="buy-now-btn bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
                        data-id="${product.id}">

                        Buy Now

                    </button>

                </div>

            </div>
        `;
    }).join("");
}

// Handle Product Button Clicks
if (productGrid) {

    productGrid.addEventListener("click", (event) => {

        // Add to Cart
        const cartButton = event.target.closest(".add-to-cart-btn");

        if (cartButton) {

            const product = allProducts.find(
                item => String(item.id) === String(cartButton.dataset.id)
            );

            if (product) {
                addToCart(product);
                updateCartCount();
            }

            return;
        }

        // Buy Now
        const buyButton = event.target.closest(".buy-now-btn");

        if (buyButton) {

            const product = allProducts.find(
                item => String(item.id) === String(buyButton.dataset.id)
            );

            if (product) {
                addToCart(product);
                updateCartCount();

                window.location.href = "/cart.html";
            }

            return;
        }

        // Wishlist Heart Button
        const wishlistButton = event.target.closest(".wishlist-btn");

        if (wishlistButton) {

            const product = allProducts.find(
                item => String(item.id) === String(wishlistButton.dataset.id)
            );

            if (!product) return;

            const wishlist = getWishlist();

            const index = wishlist.findIndex(
                item => String(item.id) === String(product.id)
            );

            if (index !== -1) {

                // Remove from Wishlist
                wishlist.splice(index, 1);

                wishlistButton.innerHTML = "♡";

                wishlistButton.classList.remove("text-red-500");
                wishlistButton.classList.add("text-gray-400");

            } else {

                // Add to Wishlist
                wishlist.push(product);

                wishlistButton.innerHTML = "♥";

                wishlistButton.classList.remove("text-gray-400");
                wishlistButton.classList.add("text-red-500");

            }

            saveWishlist(wishlist);
        }

    });

}

// Load Products
async function loadProducts() {

    try {

        const products = await getProducts();

        if (!Array.isArray(products)) {
            throw new Error("Products could not be loaded.");
        }

        allProducts = products;

        displayProducts(allProducts);

    } catch (error) {

        console.error("Product loading error:", error);

        if (productGrid) {
            productGrid.innerHTML = `
                <p class="col-span-full text-center text-red-500">
                    Unable to load products. Please refresh the page.
                </p>
            `;
        }
    }
}

// Search Products
if (searchInput) {

    searchInput.addEventListener("input", () => {

        const searchText = searchInput.value.toLowerCase().trim();

        const filteredProducts = allProducts.filter(product =>
            product.title.toLowerCase().includes(searchText)
        );

        displayProducts(filteredProducts);

    });

}

// Initialize Homepage
document.addEventListener("DOMContentLoaded", () => {

    initializeUI();

    updateCartCount();

    loadProducts();

    // Logout
    const logoutButton = document.getElementById("logout-btn");

    if (logoutButton) {

        logoutButton.addEventListener("click", (event) => {

            event.preventDefault();

            logoutUser();

        });

    }

});
