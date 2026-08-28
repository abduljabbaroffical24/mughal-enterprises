'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';

const CustomerReviews = () => {
  const reviews = [
    {
      id: 1,
      name: 'Sarah Johnson',
      location: 'New York, USA',
      rating: 5,
      title: 'Exceptional Quality!',
      review: 'The premium collection is absolutely stunning. The quality, fabric, and fit are beyond expectations. Highly recommended!',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    },
    {
      id: 2,
      name: 'Ahmed Hassan',
      location: 'Dubai, UAE',
      rating: 5,
      title: 'Perfect Fit & Style',
      review: 'Ordered the traditional wear collection and I was impressed with the attention to detail. Fast international shipping too!',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    },
    {
      id: 3,
      name: 'Emma Wilson',
      location: 'London, UK',
      rating: 5,
      title: 'Modern & Elegant',
      review: 'MUGHAL ENTERPRISES offers the perfect blend of modern design and elegance. My go-to brand for special occasions!',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    },
    {
      id: 4,
      name: 'Raj Patel',
      location: 'Mumbai, India',
      rating: 5,
      title: 'Best Fashion Brand',
      review: 'Finally a brand that understands the need for quality fashion at reasonable prices. Excellent customer service!',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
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
            What Our Customers Say
          </h2>
          <p className="text-gray-600 text-lg">
            Join thousands of satisfied customers worldwide who trust MUGHAL ENTERPRISES
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-lg p-8 shadow-md hover:shadow-lg transition-shadow"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <FiStar key={i} className="fill-accent text-accent" size={18} />
                ))}
              </div>

              {/* Review Title */}
              <h3 className="text-lg font-bold text-black mb-2">{review.title}</h3>

              {/* Review Text */}
              <p className="text-gray-600 mb-6 leading-relaxed">{review.review}</p>

              {/* Customer Info */}
              <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-black">{review.name}</p>
                  <p className="text-sm text-gray-500">{review.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;
