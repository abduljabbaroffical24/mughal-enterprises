'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

const FeaturedCollections = () => {
  const collections = [
    {
      id: 1,
      name: 'Premium Collection',
      image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=800&h=600&fit=crop',
      href: '/collections/premium',
      description: 'Luxury pieces for the discerning gentleman',
    },
    {
      id: 2,
      name: 'Seasonal',
      image: 'https://images.unsplash.com/photo-1595777707802-78b122c67d4d?w=800&h=600&fit=crop',
      href: '/collections/seasonal',
      description: 'Latest trends this season',
    },
    {
      id: 3,
      name: 'Traditional Wear',
      image: 'https://images.unsplash.com/photo-1609925166175-87e93d8ebc34?w=800&h=600&fit=crop',
      href: '/collections/traditional',
      description: 'Elegant cultural heritage pieces',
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
            Featured Collections
          </h2>
          <p className="text-gray-600 text-lg">
            Explore our curated collections designed for every occasion
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link href={collection.href}>
                <div className="group relative overflow-hidden rounded-lg h-96 cursor-pointer">
                  <Image
                    src={collection.image}
                    alt={collection.name}
                    fill
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-end">
                    <div className="w-full p-6 text-white translate-y-12 group-hover:translate-y-0 transition-transform duration-300">
                      <h3 className="text-2xl font-bold mb-2">{collection.name}</h3>
                      <p className="text-sm">{collection.description}</p>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollections;
