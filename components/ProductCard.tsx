'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FiHeart, FiEye, FiShoppingCart } from 'react-icons/fi';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import toast from 'react-hot-toast';

interface ProductCardProps {
  id: string;
  name: string;
  image: string;
  price: number;
  discountedPrice?: number;
  rating: number;
  reviews: number;
  colors: string[];
  badge?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({
  id,
  name,
  image,
  price,
  discountedPrice,
  rating,
  reviews,
  colors,
  badge,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const inWishlist = isInWishlist(id);

  const discountPercent = discountedPrice
    ? Math.round(((price - discountedPrice) / price) * 100)
    : 0;

  const handleAddToCart = () => {
    addToCart({
      id,
      name,
      image,
      price: discountedPrice || price,
      quantity: 1,
    });
    toast.success('Added to cart!');
  };

  const handleWishlist = () => {
    if (inWishlist) {
      removeFromWishlist(id);
      toast.success('Removed from wishlist');
    } else {
      addToWishlist({ id, name, image, price: discountedPrice || price });
      toast.success('Added to wishlist!');
    }
  };

  return (
    <div className="bg-white rounded-sm overflow-hidden hover-shadow group">
      {/* Image Container */}
      <div
        className="relative overflow-hidden bg-lightGray aspect-square"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-300"
        />

        {/* Badge */}
        {badge && (
          <div className="absolute top-4 left-4 bg-accent text-black text-xs font-bold px-3 py-1 rounded-full">
            {badge}
          </div>
        )}

        {/* Discount Badge */}
        {discountPercent > 0 && (
          <div className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            -{discountPercent}%
          </div>
        )}

        {/* Quick Actions */}
        {isHovered && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center gap-4 animate-fadeIn">
            <button
              onClick={handleWishlist}
              className="p-3 bg-white rounded-full hover:bg-accent transition-colors"
            >
              <FiHeart
                size={20}
                className={inWishlist ? 'fill-red-500 text-red-500' : ''}
              />
            </button>
            <Link
              href={`/product/${id}`}
              className="p-3 bg-white rounded-full hover:bg-accent transition-colors"
            >
              <FiEye size={20} />
            </Link>
            <button
              onClick={handleAddToCart}
              className="p-3 bg-accent text-black rounded-full hover:opacity-90 transition-opacity font-bold"
            >
              <FiShoppingCart size={20} />
            </button>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4">
        <Link href={`/product/${id}`}>
          <h3 className="text-sm font-semibold text-black mb-2 hover:text-accent transition-colors">
            {name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex text-accent text-xs">
            {'★'.repeat(Math.round(rating))}{'☆'.repeat(5 - Math.round(rating))}
          </div>
          <span className="text-xs text-gray-500">({reviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mb-3">
          {discountedPrice ? (
            <>
              <span className="text-lg font-bold text-black">${discountedPrice}</span>
              <span className="text-sm text-gray-400 line-through">${price}</span>
            </>
          ) : (
            <span className="text-lg font-bold text-black">${price}</span>
          )}
        </div>

        {/* Colors */}
        <div className="flex gap-2 mb-4">
          {colors.map((color) => (
            <div
              key={color}
              className="w-6 h-6 rounded-full border border-gray-300 hover:border-black cursor-pointer"
              style={{ backgroundColor: color }}
              title={color}
            />
          ))}
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          className="w-full py-2 bg-black text-white font-semibold rounded-sm hover:bg-charcoal transition-colors"
        >
          ADD TO CART
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
