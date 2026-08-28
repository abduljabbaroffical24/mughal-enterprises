'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ProductCard from '@/components/ProductCard';
import { FiFilter, FiX } from 'react-icons/fi';

const MenPage = () => {
  const [showFilters, setShowFilters] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState({
    category: [],
    price: [0, 500],
    size: [],
    color: [],
  });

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
      badge: 'SALE',
    },
    {
      id: '2',
      name: 'Modern Hoodie',
      image: 'https://images.unsplash.com/photo-1556821552-5ff63b1b6bcc?w=500&h=600&fit=crop',
      price: 79.99,
      rating: 4.8,
      reviews: 95,
      colors: ['#000000', '#1a1a1a', '#d4af37'],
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
    },
    {
      id: '4',
      name: 'Elegant Blazer',
      image: 'https://images.unsplash.com/photo-1591047990975-46a7797e20a2?w=500&h=600&fit=crop',
      price: 129.99,
      rating: 4.9,
      reviews: 87,
      colors: ['#000000', '#2a2a2a', '#4a4a4a'],
    },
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
      badge: 'TRENDING',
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

  const categories = [
    { name: 'T-Shirts', count: 24 },
    { name: 'Shirts', count: 18 },
    { name: 'Hoodies', count: 12 },
    { name: 'Jackets', count: 8 },
    { name: 'Jeans', count: 15 },
    { name: 'Trousers', count: 10 },
    { name: 'Traditional Wear', count: 6 },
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
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">Men's Collection</h1>
          <p className="text-gray-600 text-lg">Discover premium fashion designed for the modern man</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters */}
          <div className={`${showFilters ? 'block' : 'hidden'} lg:block lg:col-span-1`}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-lg p-6 sticky top-20"
            >
              <div className="flex justify-between items-center mb-6 lg:hidden">
                <h2 className="text-xl font-bold">Filters</h2>
                <button onClick={() => setShowFilters(false)}>
                  <FiX size={24} />
                </button>
              </div>

              {/* Categories Filter */}
              <div className="mb-8">
                <h3 className="font-bold text-black mb-4">Categories</h3>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <label key={cat.name} className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <span className="text-gray-600">{cat.name}</span>
                      <span className="text-xs text-gray-400">({cat.count})</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="mb-8">
                <h3 className="font-bold text-black mb-4">Price Range</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-gray-600">Min: ${selectedFilters.price[0]}</label>
                    <input type="range" min="0" max="500" defaultValue="0" className="w-full" />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Max: ${selectedFilters.price[1]}</label>
                    <input type="range" min="0" max="500" defaultValue="500" className="w-full" />
                  </div>
                </div>
              </div>

              {/* Size Filter */}
              <div className="mb-8">
                <h3 className="font-bold text-black mb-4">Size</h3>
                <div className="grid grid-cols-3 gap-2">
                  {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                    <label key={size} className="flex items-center justify-center gap-2">
                      <input type="checkbox" />
                      <span className="text-sm">{size}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Rating Filter */}
              <div>
                <h3 className="font-bold text-black mb-4">Rating</h3>
                <div className="space-y-2">
                  {[5, 4, 3, 2, 1].map((rating) => (
                    <label key={rating} className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" />
                      <div className="flex text-accent text-sm">
                        {'★'.repeat(rating)}{'☆'.repeat(5 - rating)}
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Products */}
          <div className="lg:col-span-3">
            {/* Toolbar */}
            <div className="flex justify-between items-center mb-8">
              <p className="text-gray-600">
                Showing <span className="font-bold">{products.length}</span> products
              </p>
              <div className="flex gap-4">
                <select className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none">
                  <option>Sort by Newest</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Best Sellers</option>
                  <option>Top Rated</option>
                </select>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg"
                >
                  <FiFilter size={18} />
                  Filters
                </button>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
      </div>
    </div>
  );
};

export default MenPage;
