'use client';

import React from 'react';
import { motion } from 'framer-motion';
import ProductCard from '@/components/ProductCard';

const SalePage = () => {
  const products = [
    {
      id: '1',
      name: 'Premium Black Shirt',
      image: 'https://images.unsplash.com/photo-1596362051325-8d35d0dfd651?w=500&h=600&fit=crop',
      price: 89.99,
      discountedPrice: 49.99,
      rating: 4.5,
      reviews: 128,
      colors: ['#000000', '#ffffff', '#4a4a4a'],
      badge: 'SALE 45%',
    },
    {
      id: '2',
      name: 'Modern Hoodie',
      image: 'https://images.unsplash.com/photo-1556821552-5ff63b1b6bcc?w=500&h=600&fit=crop',
      price: 79.99,
      discountedPrice: 39.99,
      rating: 4.8,
      reviews: 95,
      colors: ['#000000', '#1a1a1a', '#d4af37'],
      badge: 'SALE 50%',
    },
    {
      id: '4',
      name: 'Elegant Blazer',
      image: 'https://images.unsplash.com/photo-1591047990975-46a7797e20a2?w=500&h=600&fit=crop',
      price: 129.99,
      discountedPrice: 79.99,
      rating: 4.9,
      reviews: 87,
      colors: ['#000000', '#2a2a2a', '#4a4a4a'],
      badge: 'SALE 38%',
    },
    {
      id: '5',
      name: 'Slim Fit Jeans',
      image: 'https://images.unsplash.com/photo-1542272604-787c62d465d1?w=500&h=600&fit=crop',
      price: 89.99,
      discountedPrice: 49.99,
      rating: 4.7,
      reviews: 312,
      colors: ['#1a1a1a', '#2a4a7c', '#4a4a4a'],
      badge: 'SALE 44%',
    },
    {
      id: '7',
      name: 'Leather Jacket',
      image: 'https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=500&h=600&fit=crop',
      price: 199.99,
      discountedPrice: 99.99,
      rating: 4.9,
      reviews: 178,
      colors: ['#000000', '#2a2a2a', '#8b4513'],
      badge: 'SALE 50%',
    },
    {
      id: '11',
      name: 'Elegant Dress',
      image: 'https://images.unsplash.com/photo-1595777707802-78b122c67d4d?w=500&h=600&fit=crop',
      price: 119.99,
      discountedPrice: 59.99,
      rating: 4.7,
      reviews: 156,
      colors: ['#000000', '#8b4789', '#c41e3a'],
      badge: 'SALE 50%',
    },
    {
      id: '13',
      name: 'Premium Jeans',
      image: 'https://images.unsplash.com/photo-1542272604-787c62d465d1?w=500&h=600&fit=crop',
      price: 99.99,
      discountedPrice: 54.99,
      rating: 4.6,
      reviews: 234,
      colors: ['#1a4d7c', '#2a5a8c', '#4a6a9c'],
      badge: 'SALE 45%',
    },
    {
      id: '17',
      name: 'Elegant Saree',
      image: 'https://images.unsplash.com/photo-1609925166175-87e93d8ebc34?w=500&h=600&fit=crop',
      price: 149.99,
      discountedPrice: 89.99,
      rating: 4.9,
      reviews: 203,
      colors: ['#c41e3a', '#ffc0cb', '#8b4789'],
      badge: 'SALE 40%',
    },
  ];

  return (
    <div className="min-h-screen bg-lightGray py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">SALE - Up to 50% OFF</h1>
          <p className="text-gray-600 text-lg mb-4">Limited time offers on premium fashion items</p>
          <div className="bg-red-100 border-l-4 border-red-500 p-4 text-red-700">
            Hurry! These sale items are moving fast. Free shipping on orders over $100!
          </div>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
            >
              <ProductCard {...product} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SalePage;
