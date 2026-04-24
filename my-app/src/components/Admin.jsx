import { useState, useEffect } from "react";
import axios from "axios";

export default function Admin({ refreshTrigger }) {
    const [products, setProducts] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({ name: "", price: "", category: "" });
    const [deleteConfirmId, setDeleteConfirmId] = useState(null);
    const [loading, setLoading] = useState(false);

    const fetchProducts = async () => {
        try {
            const response = await axios.get("http://localhost:3000/products");
            setProducts(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, [refreshTrigger]);

    function startEdit(product) {
        setEditingId(product.id);
        setEditForm({ name: product.name, price: product.price, category: product.category });
        setDeleteConfirmId(null);
    }

    function cancelEdit() {
        setEditingId(null);
        setEditForm({ name: "", price: "", category: "" });
    }

    async function handleUpdate(id) {
        if (!editForm.name.trim() || !editForm.price || !editForm.category.trim()) return;
        setLoading(true);
        try {
            await axios.patch(`http://localhost:3000/products/${id}`, {
                name: editForm.name.trim(),
                price: Number(editForm.price),
                category: editForm.category.trim(),
            });
            await fetchProducts();
            cancelEdit();
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    async function handleDelete(id) {
        setLoading(true);
        try {
            await axios.delete(`http://localhost:3000/products/${id}`);
            setDeleteConfirmId(null);
            await fetchProducts();
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="p-8 bg-white min-h-screen">
            <h1 className="text-2xl font-bold mb-6">Product Management</h1>
            <div className="overflow-x-auto shadow-2xl rounded-xl border border-base-300">
                <table className="table w-full bg-white">
                    <thead className="bg-base-200">
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th className="text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product) => (
                            editingId === product.id ? (
                                <tr key={product.id} className="bg-blue-50">
                                    <th className="text-gray-400">{product.id}</th>
                                    <td>
                                        <input
                                            type="text"
                                            value={editForm.name}
                                            onChange={e => setEditForm(p => ({ ...p, name: e.target.value }))}
                                            className="input input-bordered input-sm w-full bg-white"
                                        />
                                    </td>
                                    <td>
                                        <input
                                            type="text"
                                            value={editForm.category}
                                            onChange={e => setEditForm(p => ({ ...p, category: e.target.value }))}
                                            className="input input-bordered input-sm w-full bg-white"
                                        />
                                    </td>
                                    <td>
                                        <input
                                            type="number"
                                            value={editForm.price}
                                            onChange={e => setEditForm(p => ({ ...p, price: e.target.value }))}
                                            className="input input-bordered input-sm w-24 bg-white"
                                            min="0"
                                        />
                                    </td>
                                    <td className="text-center">
                                        <div className="flex gap-2 justify-center">
                                            <button
                                                onClick={() => handleUpdate(product.id)}
                                                disabled={loading}
                                                className="btn btn-success btn-sm text-white"
                                            >
                                                {loading ? <span className="loading loading-spinner loading-xs"></span> : "Save"}
                                            </button>
                                            <button
                                                onClick={cancelEdit}
                                                className="btn btn-ghost btn-sm"
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                <tr key={product.id} className="hover">
                                    <th>{product.id}</th>
                                    <td className="font-bold">{product.name}</td>
                                    <td>
                                        <span className="badge badge-outline">{product.category}</span>
                                    </td>
                                    <td className="text-success font-bold">{product.price}$</td>
                                    <td className="text-center">
                                        {deleteConfirmId === product.id ? (
                                            /* ── Delete confirmation ── */
                                            <div className="flex gap-2 justify-center items-center">
                                                <span className="text-sm text-red-500 font-medium">Sure?</span>
                                                <button
                                                    onClick={() => handleDelete(product.id)}
                                                    disabled={loading}
                                                    className="btn btn-error btn-sm text-white"
                                                >
                                                    {loading ? <span className="loading loading-spinner loading-xs"></span> : "Yes, Delete"}
                                                </button>
                                                <button
                                                    onClick={() => setDeleteConfirmId(null)}
                                                    className="btn btn-ghost btn-sm"
                                                >
                                                    No
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="flex gap-2 justify-center">
                                                {/* Update button — blue */}
                                                <button
                                                    onClick={() => startEdit(product)}
                                                    className="btn btn-sm text-white"
                                                    style={{ backgroundColor: "#3B82F6", borderColor: "#3B82F6" }}
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                    </svg>
                                                    Update
                                                </button>
                                                {/* Delete button — red */}
                                                <button
                                                    onClick={() => { setDeleteConfirmId(product.id); setEditingId(null); }}
                                                    className="btn btn-sm text-white"
                                                    style={{ backgroundColor: "#EF4444", borderColor: "#EF4444" }}
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                    </svg>
                                                    Delete
                                                </button>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            )
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
