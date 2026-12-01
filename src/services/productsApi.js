const API_URL =
    "https://6b0d48da895470b8a15ff3b9.mockapi.io/products/products";

// Fetch all products from MockAPI
export const getProducts = async (signal) => {
    const response = await fetch(API_URL, { signal });

    if (!response.ok) {
        throw new Error("Unable to load products.");
    }

    return response.json();
};

// Fetch one product using its ID
export const getProductById = async (id, signal) => {
    const response = await fetch(`${API_URL}/${id}`, { signal });

    if (!response.ok) {
        throw new Error("Product not found.");
    }

    return response.json();
};