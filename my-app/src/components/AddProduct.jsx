import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";

export default function AddProduct({ onProductAdded }) {
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: "", price: "", category: "", image: "" });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    function handleChange(e) {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        if (!form.name.trim() || !form.price || !form.category.trim()) {
            setError("Name, Price, and Category are required.");
            return;
        }
        if (isNaN(Number(form.price)) || Number(form.price) <= 0) {
            setError("Price must be a positive number.");
            return;
        }

        setLoading(true);
        try {
            const newProduct = {
                name: form.name.trim(),
                price: Number(form.price),
                category: form.category.trim(),
                image: form.image.trim() || null,
                quantity: 0,
            };
            await axios.post("http://localhost:3000/products", newProduct);
            setSuccess(true);
            if (onProductAdded) onProductAdded();
            setTimeout(() => navigate("/admin"), 1200);
        } catch (err) {
            console.error(err);
            setError("Failed to add product. Make sure the backend is running.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex justify-center items-center min-h-screen p-4 bg-white">
            <div className="card w-full max-w-2xl bg-white shadow-2xl border border-base-300">
                <div className="card-body">
                    <h2 className="card-title text-2xl font-bold mb-2">Add New Product</h2>

                    {error && (
                        <div className="alert alert-error text-sm py-2 px-4 rounded-lg mb-2">
                            {error}
                        </div>
                    )}
                    {success && (
                        <div className="alert alert-success text-sm py-2 px-4 rounded-lg mb-2">
                            Product added! Redirecting to Admin...
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="form-control">
                            <label className="label font-bold text-xs uppercase text-base-content/60">Product Name *</label>
                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="e.g. Large Burger"
                                className="input input-bordered focus:input-primary bg-white"
                            />
                        </div>

                        <div className="form-control">
                            <label className="label font-bold text-xs uppercase text-base-content/60">Price *</label>
                            <input
                                type="number"
                                name="price"
                                value={form.price}
                                onChange={handleChange}
                                placeholder="e.g. 150"
                                min="0"
                                className="input input-bordered focus:input-primary bg-white"
                            />
                        </div>

                        <div className="form-control">
                            <label className="label font-bold text-xs uppercase text-base-content/60">Category *</label>
                            <input
                                type="text"
                                name="category"
                                value={form.category}
                                onChange={handleChange}
                                placeholder="e.g. Burger"
                                className="input input-bordered focus:input-primary bg-white"
                            />
                        </div>

                        <div className="form-control">
                            <label className="label font-bold text-xs uppercase text-base-content/60">Image URL (optional)</label>
                            <input
                                type="text"
                                name="image"
                                value={form.image}
                                onChange={handleChange}
                                placeholder="https://..."
                                className="input input-bordered focus:input-primary bg-white"
                            />
                        </div>

                        <div className="md:col-span-2 flex gap-3 justify-end mt-2">
                            <button
                                type="button"
                                onClick={() => navigate(-1)}
                                className="btn btn-ghost btn-sm"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={loading || success}
                                className="btn btn-primary px-8 shadow-lg shadow-primary/20"
                            >
                                {loading ? <span className="loading loading-spinner loading-sm"></span> : "Add Product"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
