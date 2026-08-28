'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FiArrowLeft, FiShoppingCart, FiTrash2 } from 'react-icons/fi';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const WishlistPage = () => {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleAddToCart = (item: any) => {
    addToCart({
      id: item.id,
      name: item.name,
      image: item.image,
      price: item.price,
      quantity: 1,
    });
    toast.success('Added to cart!');
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-screen bg-lightGray py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <h1 className="text-4xl font-bold text-black mb-4">Your Wishlist is Empty</h1>
            <p className="text-gray-600 mb-8">Save your favorite items to your wishlist and shop them later!</p>
            <Link href="/" className="btn-primary inline-block">
              Continue Shopping
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-lightGray py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 text-black hover:text-accent mb-8 transition-colors">
          <FiArrowLeft size={20} />
          Back to Shopping
        </Link>

        <h1 className="text-4xl font-bold text-black mb-12">My Wishlist</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlistItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-lg overflow-hidden hover-shadow"
            >
              {/* Image */}
              <div className="relative w-full h-48 bg-gray-200 overflow-hidden group">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              {/* Info */}
              <div className="p-4">
                <Link href={`/product/${item.id}`}>
                  <h3 className="font-semibold text-black hover:text-accent mb-2 transition-colors">
                    {item.name}
                  </h3>
                </Link>
                <p className="text-lg font-bold text-black mb-4">${item.price}</p>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleAddToCart(item)}
                    className="flex-1 py-2 bg-black text-white rounded-lg font-semibold hover:bg-charcoal transition-colors flex items-center justify-center gap-2"
                  >
                    <FiShoppingCart size={18} />
                    Add
                  </button>
                  <button
                    onClick={() => removeFromWishlist(item.id)}
                    className="p-2 bg-red-50 hover:bg-red-100 rounded-lg transition-colors text-red-500"
                  >
                    <FiTrash2 size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WishlistPage;
