import React from 'react';
import { Heart, Eye } from 'lucide-react';
import StarRating from './ui/StarRating';

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    price: number;
    originalPrice?: number | null;
    rating: number;
    reviews: number;
    discount?: number;
    image: string;
    isNew?: boolean;
  };
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="group w-[270px] flex-shrink-0">
      <div className="relative bg-neutral-200 rounded h-[250px] flex items-center justify-center p-4">
        <img src={product.image} alt={product.name} className="max-h-full max-w-full" />
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button className="bg-white rounded-full p-2 hover:bg-gray-200 transition-colors">
            <Heart size={20} />
          </button>
          <button className="bg-white rounded-full p-2 hover:bg-gray-200 transition-colors">
            <Eye size={20} />
          </button>
        </div>
        {product.discount && (
          <div className="absolute top-3 left-3 bg-primary text-white text-xs px-3 py-1 rounded">
            -{product.discount}%
          </div>
        )}
        {product.isNew && (
            <div className="absolute top-3 left-3 bg-secondary text-white text-xs px-3 py-1 rounded">
                NEW
            </div>
        )}
        <button className="absolute bottom-0 left-0 w-full bg-black text-white py-2 rounded-b opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Add To Cart
        </button>
      </div>
      <div className="mt-4">
        <h3 className="font-medium truncate">{product.name}</h3>
        <div className="flex items-center gap-3 mt-2">
          <p className="text-primary font-medium">${product.price}</p>
          {product.originalPrice && (
            <p className="text-gray-500 line-through">${product.originalPrice}</p>
          )}
        </div>
        <div className="flex items-center gap-2 mt-2">
          <StarRating rating={product.rating} />
          <span className="text-gray-500 text-sm">({product.reviews})</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
