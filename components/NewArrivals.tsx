'use client';

import React from 'react';
import { motion } from 'framer-motion';
import ProductCard from './ProductCard';

const NewArrivals = () => {
  const products = [
    {
      id: '1',
      name: 'Premium Black Shirt',
      image: 'https://images.unsplash.com/photo-1596362051325-8d35d0dfd651?w=500&h=600&fit=crop',
      price: 89.99,
      discountedPrice: 69.99,
      rating: 4.5,
      reviews: 128,
      colors: ['#000000', '#ffffff', '#4a4a4a'],
      badge: 'NEW',
    },
    {
      id: '2',
      name: 'Modern Hoodie',
      image: 'https://images.unsplash.com/photo-1556821552-5ff63b1b6bcc?w=500&h=600&fit=crop',
      price: 79.99,
      rating: 4.8,
      reviews: 95,
      colors: ['#000000', '#1a1a1a', '#d4af37'],
      badge: 'NEW',
    },
    {
      id: '3',
      name: 'Classic White T-Shirt',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=600&fit=crop',
      price: 39.99,
      discountedPrice: 29.99,
      rating: 4.3,
      reviews: 256,
      colors: ['#ffffff', '#000000', '#f5f5f5'],
      badge: 'NEW',
    },
    {
      id: '4',
      name: 'Elegant Blazer',
      image: 'https://images.unsplash.com/photo-1591047990975-46a7797e20a2?w=500&h=600&fit=crop',
      price: 129.99,
      rating: 4.9,
      reviews: 87,
      colors: ['#000000', '#2a2a2a', '#4a4a4a'],
      badge: 'NEW',
    },
  ];

  return (
    <section className="py-20 bg-lightGray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            New Arrivals
          </h2>
          <p className="text-gray-600 text-lg">
            Discover the latest fashion pieces just added to our collection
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

export default NewArrivals;
