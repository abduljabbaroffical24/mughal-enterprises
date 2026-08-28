'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const NewArrivalsPage = () => {
  return (
    <div className="min-h-screen bg-lightGray py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">New Arrivals</h1>
          <p className="text-gray-600 text-lg mb-8">Discover the latest additions to our collection</p>
          <Link href="/men" className="btn-primary inline-block">
            Explore Now
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default NewArrivalsPage;
