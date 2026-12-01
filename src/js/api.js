
const API_URL = "https://fakestoreapi.com/products";

export async function getProducts() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
    }

    const products = await response.json();

    console.log("API products received:", products);

    return products;
}

export async function getProductById(id) {
    const response = await fetch(`${API_URL}/${id}`);

    if (!response.ok) {
        throw new Error(`Product not found: ${response.status}`);
    }

    return await response.json();
}
