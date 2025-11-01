import React from "react";
import ProductCard from "./Product";
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";
import { useState , useEffect} from "react";

const ShowProducts = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3000/products")
            .then((res) => res.json())
            .then((data) => setProducts(data))
            .catch((err) => console.error("Error fetching products:", err));
    }, []);


    return (
        <div className="px-6 md:px-16 py-10">
            {/* Header Section */}
            <div className="flex justify-between items-center mb-6">
                <div>
                    <p className="text-red-500 font-medium mb-1">Today's</p>
                    <h2 className="text-2xl md:text-3xl font-bold">Flash Sales</h2>
                </div>

                {/* Timer + Arrows */}
                <div className="flex items-center gap-6">
                    <div className="flex gap-2 text-center">
                        <div>
                            <p className="text-xs text-gray-500">Days</p>
                            <p className="text-2xl font-bold">03</p>
                        </div>
                        <span className="text-2xl font-bold text-red-500">:</span>
                        <div>
                            <p className="text-xs text-gray-500">Hours</p>
                            <p className="text-2xl font-bold">23</p>
                        </div>
                        <span className="text-2xl font-bold text-red-500">:</span>
                        <div>
                            <p className="text-xs text-gray-500">Minutes</p>
                            <p className="text-2xl font-bold">19</p>
                        </div>
                        <span className="text-2xl font-bold text-red-500">:</span>
                        <div>
                            <p className="text-xs text-gray-500">Seconds</p>
                            <p className="text-2xl font-bold">56</p>
                        </div>
                    </div>

                    <div className="flex gap-2">
                        <button className="p-2 rounded-full border border-gray-300 hover:bg-gray-100">
                            <BsArrowLeft />
                        </button>
                        <button className="p-2 rounded-full border border-gray-300 hover:bg-gray-100">
                            <BsArrowRight />
                        </button>
                    </div>
                </div>
            </div>

            {/* Product Grid */}
            <div className="flex gap-6 overflow-x-auto scrollbar-hide px-4 py-2">
                {products.map((product) => (
                    <div key={product.id} className="flex-shrink-0 w-64">
                        <ProductCard product={product} />
                    </div>
                ))}
            </div>

            <div className="text-center mt-8">
                <button className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition">
                    View All Products
                </button>
            </div>
        </div>
    );
};

export default ShowProducts;
