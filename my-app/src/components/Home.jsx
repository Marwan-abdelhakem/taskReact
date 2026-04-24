import { useState } from "react";
import { Link } from "react-router";

export default function Home({ items, onFilterChange, onIncrement }) {
    const categories = ["All", "Burger", "Fries", "Water"];
    const [searchQuery, setSearchQuery] = useState("");

    const displayedItems = items.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="flex p-6 gap-6 relative min-h-screen bg-white">
            {/* Sidebar categories */}
            <div className="w-1/4">
                <div className="flex flex-col border border-base-300 rounded-lg overflow-hidden bg-white shadow-sm">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => onFilterChange(cat)}
                            className="p-4 text-left hover:bg-base-200 transition-colors border-b border-base-300 last:border-0"
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Main content */}
            <div className="flex-1 flex flex-col gap-4">
                {/* Search bar */}
                <div className="flex items-center gap-2">
                    <div className="relative flex-1">
                        <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                            </svg>
                        </span>
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                            className="input input-bordered w-full pl-10 bg-white focus:outline-none focus:border-primary"
                        />
                    </div>
                    {searchQuery && (
                        <button
                            onClick={() => setSearchQuery("")}
                            className="btn btn-ghost btn-sm"
                        >
                            Clear
                        </button>
                    )}
                </div>

                {/* Products table */}
                <div className="overflow-x-auto">
                    <table className="table w-full bg-white shadow-xl rounded-lg border border-base-300">
                        <thead>
                            <tr className="bg-base-200">
                                <th>Name</th>
                                <th>Price</th>
                                <th className="text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {displayedItems.length === 0 ? (
                                <tr>
                                    <td colSpan={3} className="text-center py-8 text-gray-400">
                                        No products found.
                                    </td>
                                </tr>
                            ) : (
                                displayedItems.map(item => (
                                    <tr key={item.id} className="hover">
                                        <td>{item.name}</td>
                                        <td>{item.price}$</td>
                                        <td className="text-center">
                                            <button
                                                onClick={() => onIncrement(item.id)}
                                                className="btn btn-ghost btn-circle"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
                                                </svg>
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* FAB */}
            <Link
                to="/addProduct"
                className="btn btn-primary btn-circle btn-lg fixed bottom-10 right-10 shadow-2xl hover:scale-110 active:scale-95 transition-all"
            >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
            </Link>
        </div>
    );
}
