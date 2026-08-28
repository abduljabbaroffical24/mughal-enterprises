'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ProductCard from '@/components/ProductCard';
import { FiFilter, FiX } from 'react-icons/fi';

const WomenPage = () => {
  const [showFilters, setShowFilters] = useState(false);

  const products = [
    {
      id: '11',
      name: 'Elegant Dress',
      image: 'https://images.unsplash.com/photo-1595777707802-78b122c67d4d?w=500&h=600&fit=crop',
      price: 119.99,
      discountedPrice: 89.99,
      rating: 4.7,
      reviews: 156,
      colors: ['#000000', '#8b4789', '#c41e3a'],
      badge: 'TRENDING',
    },
    {
      id: '12',
      name: 'Classic Top',
      image: 'https://images.unsplash.com/photo-1609925166175-87e93d8ebc34?w=500&h=600&fit=crop',
      price: 59.99,
      rating: 4.4,
      reviews: 98,
      colors: ['#ffffff', '#000000', '#ffc0cb'],
    },
    {
      id: '13',
      name: 'Premium Jeans',
      image: 'https://images.unsplash.com/photo-1542272604-787c62d465d1?w=500&h=600&fit=crop',
      price: 99.99,
      discountedPrice: 74.99,
      rating: 4.6,
      reviews: 234,
      colors: ['#1a4d7c', '#2a5a8c', '#4a6a9c'],
    },
    {
      id: '14',
      name: 'Stylish Blazer',
      image: 'https://images.unsplash.com/photo-1591047990975-46a7797e20a2?w=500&h=600&fit=crop',
      price: 139.99,
      rating: 4.8,
      reviews: 112,
      colors: ['#000000', '#8b4513', '#4a4a4a'],
    },
    {
      id: '15',
      name: 'Casual Hoodie',
      image: 'https://images.unsplash.com/photo-1556821552-5ff63b1b6bcc?w=500&h=600&fit=crop',
      price: 79.99,
      discountedPrice: 59.99,
      rating: 4.5,
      reviews: 189,
      colors: ['#c41e3a', '#ffc0cb', '#000000'],
    },
    {
      id: '16',
      name: 'Premium Trousers',
      image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&h=600&fit=crop',
      price: 89.99,
      rating: 4.4,
      reviews: 167,
      colors: ['#000000', '#2a2a2a', '#8b8b8b'],
    },
    {
      id: '17',
      name: 'Elegant Saree',
      image: 'https://images.unsplash.com/photo-1609925166175-87e93d8ebc34?w=500&h=600&fit=crop',
      price: 149.99,
      rating: 4.9,
      reviews: 203,
      colors: ['#c41e3a', '#ffc0cb', '#8b4789'],
      badge: 'TRADITIONAL',
    },
    {
      id: '18',
      name: 'Casual Jacket',
      image: 'https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=500&h=600&fit=crop',
      price: 109.99,
      discountedPrice: 84.99,
      rating: 4.6,
      reviews: 145,
      colors: ['#000000', '#8b4513', '#4a4a4a'],
    },
  ];

  const categories = [
    { name: 'Dresses', count: 28 },
    { name: 'Tops', count: 22 },
    { name: 'Hoodies', count: 14 },
    { name: 'Jackets', count: 11 },
    { name: 'Jeans', count: 19 },
    { name: 'Trousers', count: 12 },
    { name: 'Traditional Wear', count: 9 },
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
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">Women's Collection</h1>
          <p className="text-gray-600 text-lg">Discover premium fashion for the modern woman</p>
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

              {/* Categories */}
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
                    <label className="text-sm text-gray-600">Min: $0</label>
                    <input type="range" min="0" max="500" defaultValue="0" className="w-full" />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Max: $500</label>
                    <input type="range" min="0" max="500" defaultValue="500" className="w-full" />
                  </div>
                </div>
              </div>

              {/* Size Filter */}
              <div className="mb-8">
                <h3 className="font-bold text-black mb-4">Size</h3>
                <div className="grid grid-cols-3 gap-2">
                  {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                    <label key={size}>
                      <input type="checkbox" />
                      <span className="text-sm">{size}</span>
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

export default WomenPage;
