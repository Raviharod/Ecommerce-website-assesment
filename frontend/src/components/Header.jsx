import { Link } from 'react-router-dom'

function Header() {
    return (
        <header className="bg-white border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Brand Name */}
                    <div className="shrink-0">
                        <h1 className="text-2xl font-bold text-black">Exclusive</h1>
                    </div>

                    {/* Navigation Links */}
                    <nav className="hidden md:flex items-center space-x-8 flex-1 justify-center">
                        <Link to="/" className="text-black text-base hover:text-gray-700 border-b-2 border-gray-300 pb-1">Home</Link>
                        <a href="#" className="text-black text-base hover:text-gray-700">Contact</a>
                        <a href="#" className="text-black text-base hover:text-gray-700">About</a>
                        <Link to="/signup" className="text-black text-base hover:text-gray-700 hover:underline hover:cursor-pointer">Sign Up</Link>
                    </nav>

                    {/* Search Bar and Icons */}
                    <div className="flex items-center space-x-4">
                        {/* Search Bar */}
                        <div className="relative hidden sm:flex">
                            <input
                                type="text"
                                placeholder="What are you looking for?"
                                className="bg-gray-100 rounded-md px-4 py-2 pr-10 w-64 text-sm text-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-300"
                            />
                            <svg
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-black"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                />
                            </svg>
                        </div>

                        {/* Icons */}
                        <div className="flex items-center space-x-4">
                            {/* Heart Icon */}
                            <button className="text-black hover:text-gray-700 transition-colors">
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                                    />
                                </svg>
                            </button>

                            {/* Shopping Cart Icon */}
                            <button className="text-black hover:text-gray-700 transition-colors">
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header;