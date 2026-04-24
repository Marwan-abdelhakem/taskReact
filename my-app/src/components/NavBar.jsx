import { Link } from "react-router";

export default function NavBar({ totalCount, onReset }) {
    return (
        <div className="navbar bg-base-200 border-b border-base-300 shadow-sm px-6 sticky top-0 z-50">
            <div className="flex-1 items-center gap-6">
                <div className="hidden md:flex gap-1">
                    <Link to="/" className="btn btn-ghost btn-sm rounded-lg text-sm uppercase">Home</Link>
                    <Link to="/addProduct" className="btn btn-ghost btn-sm rounded-lg text-sm uppercase">Add Product</Link>
                    <Link to="/admin" className="btn btn-ghost btn-sm rounded-lg text-sm uppercase font-bold">Admin</Link>
                </div>
            </div>

            <div className="flex-none flex items-center gap-4">
                <Link to="/cart" className="btn btn-ghost btn-circle">
                    <div className="indicator">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        {totalCount > 0 && (
                            <span className="badge badge-sm badge-secondary">
                                {totalCount}
                            </span>
                        )}
                    </div>
                </Link>

                <div className="border-l border-base-300 h-8 hidden sm:block"></div>

                <button
                    onClick={onReset}
                    className="btn btn-outline btn-error btn-sm rounded-full px-5 hidden sm:flex"
                >
                    Reset Cart
                </button>
            </div>
        </div>
    );
}
