import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition p-3">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover rounded-md"
      />
      <div className="mt-3">
        <h2 className="font-semibold text-lg">{product.name}</h2>
        <p className="text-gray-500">{product.category}</p>
        <p className="text-blue-600 font-bold mt-2">
          {product.price.toLocaleString()}₫
        </p>
        <Link
          to={`/products/${product.id}`}
          className="block text-center bg-blue-600 text-white mt-3 py-2 rounded hover:bg-blue-700"
        >
          Xem chi tiết
        </Link>
      </div>
    </div>
  );
}
