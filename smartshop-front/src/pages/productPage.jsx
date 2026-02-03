import React, { useEffect, useState } from 'react';
import { productService } from '../services/productService';
import { useNavigate } from 'react-router-dom';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [page, setPage] = useState(0);

    const navigate = useNavigate();

    // This triggers every time 'page' or 'searchTerm' changes
    useEffect(() => {
        fetchProducts();
    }, [page, searchTerm]);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            // Calling the service we created
            const response = await productService.getAll(page, 10, 'nom', 'asc', searchTerm);
            // Spring Boot's Page object stores the list in '.content'
            setProducts(response.data.content);
        } catch (error) {
            console.error("Fetch failed", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure?")) {
            await productService.delete(id);
            fetchProducts(); // Refresh the list
        }
    };

    return (
        <div className="p-6">
            <button
                onClick={() => navigate('/products/new')}
                className="bg-blue-600 text-white px-4 py-2 rounded mb-4"
            >
                + Nouveau Produit
            </button>
            <input
                type="text"
                placeholder="Search products..."
                className="border p-2 mb-4"
                onChange={(e) => setSearchTerm(e.target.value)}
            />

            {loading ? <p>Loading...</p> : (
                <table className="w-full border-collapse border">
                    <thead>
                    <tr className="bg-gray-200">
                        <th className="border p-2">ID</th>
                        <th className="border p-2">Nom</th>
                        <th className="border p-2">Prix</th>
                        <th className="border p-2">Stock</th>
                        <th className="border p-2">Actions</th>
                    </tr>
                    </thead>
                    <tbody>
                    {products.map(product => (
                        <tr key={product.id}>
                            <td className="border p-2">{product.id}</td>
                            <td className="border p-2">{product.nom}</td>
                            <td className="border p-2">{product.prixUnitaire.toFixed(2)} DH</td>
                            <td className="border p-2">{product.stockDisponible}</td>
                            <td className="border p-2">
                                <button onClick={() => handleDelete(product.id)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            )}

            <div className="mt-4">
                <button disabled={page === 0} onClick={() => setPage(page - 1)} className="mr-2 border p-1">Previous</button>
                <button onClick={() => setPage(page + 1)} className="border p-1">Next</button>
            </div>
        </div>
    );
};

export default ProductList;