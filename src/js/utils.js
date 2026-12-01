
// Storage keys
export const STORAGE_KEYS = {
    USERS: "users",
    SESSION_USER: "sessionUser",
    CART: "cart"
};

// Get data from storage
export function getStorage(key, defaultValue = [], useSessionStorage = false) {
    try {
        const storage = useSessionStorage ? sessionStorage : localStorage;
        const data = storage.getItem(key);

        return data ? JSON.parse(data) : defaultValue;
    } catch (error) {
        console.error("Storage error:", error);
        return defaultValue;
    }
}

// Save data to storage
export function setStorage(key, value, useSessionStorage = false) {
    const storage = useSessionStorage ? sessionStorage : localStorage;
    storage.setItem(key, JSON.stringify(value));
}

// Get cart
export function getCart() {
    return getStorage(STORAGE_KEYS.CART, []);
}

// Save cart
export function saveCart(cart) {
    setStorage(STORAGE_KEYS.CART, cart);
}

// Get cart count
export function getCartCount() {
    return getCart().reduce(
        (total, item) => total + Number(item.quantity || 1),
        0
    );
}

// Format price in Indian Rupees
export function formatPrice(price) {
    return "₹" + Number(price || 0).toFixed(2);
}

// Show notification
export function showToast(message) {
    const toast = document.createElement("div");

    toast.textContent = message;
    toast.className =
        "fixed bottom-5 right-5 bg-pink-600 text-white px-6 py-3 rounded-lg shadow-lg z-50";

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 2500);
}
