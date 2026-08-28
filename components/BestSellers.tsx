'use client';

import React from 'react';
import { motion } from 'framer-motion';
import ProductCard from './ProductCard';

const BestSellers = () => {
  const products = [
    {
      id: '5',
      name: 'Slim Fit Jeans',
      image: 'https://images.unsplash.com/photo-1542272604-787c62d465d1?w=500&h=600&fit=crop',
      price: 89.99,
      discountedPrice: 69.99,
      rating: 4.7,
      reviews: 312,
      colors: ['#1a1a1a', '#2a4a7c', '#4a4a4a'],
    },
    {
      id: '6',
      name: 'Casual Polo Shirt',
      image: 'https://images.unsplash.com/photo-1552062407-5c5ca7f0a8e0?w=500&h=600&fit=crop',
      price: 59.99,
      rating: 4.6,
      reviews: 289,
      colors: ['#000000', '#ffffff', '#d4af37'],
    },
    {
      id: '7',
      name: 'Leather Jacket',
      image: 'https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=500&h=600&fit=crop',
      price: 199.99,
      discountedPrice: 149.99,
      rating: 4.9,
      reviews: 178,
      colors: ['#000000', '#2a2a2a', '#8b4513'],
    },
    {
      id: '8',
      name: 'Premium Trousers',
      image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&h=600&fit=crop',
      price: 79.99,
      rating: 4.5,
      reviews: 145,
      colors: ['#000000', '#2a2a2a', '#4a4a4a'],
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Best Sellers
          </h2>
          <p className="text-gray-600 text-lg">
            Most loved and recommended products by our customers worldwide
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <ProductCard {...product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSellers;
