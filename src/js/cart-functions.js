
export function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

export function addToCart(product) {

    let cart = getCart();

    const existingProduct = cart.find(
        item => item.id === product.id
    );

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));

    return cart;
}
