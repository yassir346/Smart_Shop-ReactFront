import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ProductList from './pages/productPage.jsx';
import ProductPage from "./pages/productPage.jsx";
import AddProduct from './pages/AddProduct';

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-gray-50">
                {/* Simple Navbar so you can click around */}
                <nav className="p-4 bg-blue-600 text-white flex gap-4">
                    <Link to="/" className="hover:underline">Home</Link>
                    <Link to="/products" className="hover:underline">Products</Link>
                    <Link to="/clients" className="hover:underline">Clients</Link>
                </nav>

                {/* The "Map" that decides what to show */}
                <div className="container mx-auto mt-8">
                    <Routes>
                        <Route path="/" element={<h1 className="text-3xl p-6">Welcome to SmartShop</h1>} />
                        <Route path="/products" element={<ProductPage />} />
                        <Route path="/products/new" element={<AddProduct />} />
                    </Routes>
                </div>
            </div>
        </Router>
    );
}

export default App;