import React from "react";
import { AiOutlineHeart, AiFillStar } from "react-icons/ai";
import { FiEye } from "react-icons/fi";

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border hover:shadow-md transition overflow-hidden relative">
      <div className="p-4 flex justify-center relative">
        {/* Discount Badge */}
        <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
          -{product.discount}%
        </span>

        {/* Product Image */}
        <img
          src={product.image}
          alt={product.name}
          className="h-36 object-contain"
        />

        {/* Action Buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button className="p-1 bg-white rounded-full shadow hover:text-red-500">
            <AiOutlineHeart />
          </button>
          <button className="p-1 bg-white rounded-full shadow hover:text-red-500">
            <FiEye />
          </button>
        </div>
      </div>

      <div className="px-4 pb-4">
        {/* Name */}
        <h3 className="text-sm font-medium mb-1">{product.name}</h3>

        {/* Price */}
        <div className="flex items-center gap-2 mb-2">
          <p className="text-red-500 font-semibold">${product.price}</p>
          <p className="text-gray-400 text-sm line-through">
            ${product.oldPrice}
          </p>
        </div>

        {/* Ratings */}
        <div className="flex items-center text-yellow-500 mb-3">
          {Array(5)
            .fill(0)
            .map((_, i) => (
              <AiFillStar key={i} />
            ))}
          <span className="text-gray-500 text-xs ml-1">
            ({product.rating})
          </span>
        </div>

        {/* Button */}
        <button className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition">
          Add To Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
