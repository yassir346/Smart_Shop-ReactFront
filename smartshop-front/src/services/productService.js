import api from './api';

const PRODUCT_BASE_URL = '/products';

export const productService = {
    // GET /api/products (with Pagination & Search)
    getAll: (page = 0, size = 10, sortField = 'nom', direction = 'asc', keyword = '') => {
        const queryParams = new URLSearchParams({
            page,
            size,
            sort: `${sortField},${direction}`,
        });

        if (keyword) queryParams.append('keyword', keyword);

        return api.get(`${PRODUCT_BASE_URL}?${queryParams.toString()}`);
    },

    // GET /api/products/{id}
    getById: (id) => api.get(`${PRODUCT_BASE_URL}/${id}`),

    // POST /api/products
    create: (productData) => api.post(PRODUCT_BASE_URL, productData),

    // PUT /api/products/{id}
    update: (id, productData) => api.put(`${PRODUCT_BASE_URL}/${id}`, productData),

    // DELETE /api/products/{id}
    delete: (id) => api.delete(`${PRODUCT_BASE_URL}/${id}`)
};