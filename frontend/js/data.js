const API_URL = 'http://localhost:3000/api';

const DB = {
    getStats: async () => {
        const response = await fetch(`${API_URL}/stats`);
        return await response.json();
    },

    getProducts: async () => {
        const response = await fetch(`${API_URL}/products`);
        return await response.json();
    },

    addProduct: async (product) => {
        const response = await fetch(`${API_URL}/products`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(product)
        });
        return await response.json();
    },

    getSales: async () => {
        const response = await fetch(`${API_URL}/sales`);
        return await response.json();
    },

    processSale: async (cartItems, paymentMethod) => {
        const items = cartItems.map(item => ({
            productId: item.id,
            quantity: item.qty
        }));

        const response = await fetch(`${API_URL}/sales`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ payment: paymentMethod, items: items })
        });
        return await response.json();
    },

    moveStock: async (type, productId, quantity, note) => {
        const response = await fetch(`${API_URL}/stock/${type}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ productId, quantity, note })
        });
        return await response.json();
    }
};