
import { getProductById } from "./api.js";
import { addToCart, updateCartCount } from "./cart.js";
import { formatPrice } from "./utils.js";
import { showNotification } from "./ui.js";

// Get product ID from URL
const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

const detailsContainer = document.getElementById("product-details");

// Load product details
async function loadProductDetails() {
    if (!productId || !detailsContainer) {
        if (detailsContainer) {
            detailsContainer.innerHTML = `
                <p class="text-center text-red-500">
                    Invalid product ID.
                </p>
            `;
        }
        return;
    }

    detailsContainer.innerHTML = `
        <p class="text-center">Loading product...</p>
    `;

    const product = await getProductById(productId);

    if (!product) {
        detailsContainer.innerHTML = `
            <p class="text-center text-red-500">
                Product not found.
            </p>
        `;
        return;
    }

    detailsContainer.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

            <div class="flex justify-center">
                <img
                    src="${product.image}"
                    alt="${product.title}"
                    class="max-h-96 object-contain"
                >
            </div>

            <div>
                <p class="text-pink-600 uppercase font-semibold mb-3">
                    ${product.category}
                </p>

                <h1 class="text-3xl font-bold mb-4">
                    ${product.title}
                </h1>

                <p class="text-2xl text-pink-600 font-bold mb-5">
                    ${formatPrice(product.price)}
                </p>

                <p class="text-gray-600 leading-7 mb-6">
                    ${product.description}
                </p>

                <p class="text-yellow-500 mb-6">
                    ⭐ ${product.rating?.rate ?? "N/A"}
                    (${product.rating?.count ?? 0} reviews)
                </p>

                <button
                    id="add-to-cart"
                    class="bg-pink-600 text-white px-8 py-3 rounded-lg hover:bg-pink-700">
                    Add to Cart
                </button>

            </div>

        </div>
    `;

    document.getElementById("add-to-cart").addEventListener("click", () => {
        addToCart(product);
    });

    updateCartCount();
}

document.addEventListener("DOMContentLoaded", loadProductDetails);
