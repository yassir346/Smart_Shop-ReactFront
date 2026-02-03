import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { productService } from '../services/productService';

const AddProduct = () => {
    const navigate = useNavigate();

    // State to store form data
    const [product, setProduct] = useState({
        nom: '',
        prixUnitaire: '',
        stockDisponible: ''
    });

    // State for error messages (from Spring Boot @Valid)
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProduct({ ...product, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({}); // Clear previous errors

        try {
            await productService.create(product);
            alert("Produit ajouté avec succès !");
            navigate('/products'); // Redirect to list
        } catch (err) {
            // If Spring Boot returns a 400 (Validation Error), handle it here
            if (err.response && err.response.data) {
                setErrors(err.response.data);
                // Note: Ensure your Backend returns a map of errors for this to work perfectly
            }
        }
    };

    return (
        <div className="max-w-md mx-auto bg-white p-8 border rounded shadow">
            <h2 className="text-2xl font-bold mb-6">Ajouter un Produit</h2>

            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block text-gray-700">Nom du produit</label>
                    <input
                        type="text"
                        name="nom"
                        value={product.nom}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-gray-700">Prix Unitaire (DH)</label>
                    <input
                        type="number"
                        step="0.01"
                        name="prixUnitaire"
                        value={product.prixUnitaire}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-gray-700">Stock Initial</label>
                    <input
                        type="number"
                        name="stockDisponible"
                        value={product.stockDisponible}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>

                <div className="flex justify-between mt-6">
                    <button
                        type="button"
                        onClick={() => navigate('/products')}
                        className="text-gray-600 hover:underline"
                    >
                        Annuler
                    </button>
                    <button
                        type="submit"
                        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                    >
                        Enregistrer
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddProduct;