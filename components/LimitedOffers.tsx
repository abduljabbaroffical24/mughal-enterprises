'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const LimitedOffers = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 33,
    seconds: 22,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) {
          seconds = 59;
          minutes--;
          if (minutes < 0) {
            minutes = 59;
            hours--;
            if (hours < 0) {
              hours = 23;
              days--;
            }
          }
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 bg-gradient-to-r from-black via-charcoal to-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Limited Time Offers</h2>
          <p className="text-gray-300 text-lg mb-8">
            Exclusive deals available only for a limited time. Don't miss out!
          </p>
        </motion.div>

        {/* Countdown Timer */}
        <div className="grid grid-cols-4 gap-4 mb-12 max-w-md mx-auto">
          {[
            { value: timeLeft.days, label: 'Days' },
            { value: timeLeft.hours, label: 'Hours' },
            { value: timeLeft.minutes, label: 'Minutes' },
            { value: timeLeft.seconds, label: 'Seconds' },
          ].map((item) => (
            <motion.div
              key={item.label}
              className="bg-accent bg-opacity-20 border border-accent rounded-lg p-4 text-center"
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-3xl font-bold text-accent">
                {String(item.value).padStart(2, '0')}
              </div>
              <div className="text-xs text-gray-300 mt-2">{item.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Offer Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {[
            {
              title: 'Up to 50% OFF',
              description: 'Selected Premium Collection items',
              discount: '50%',
            },
            {
              title: 'Buy 2 Get 1 Free',
              description: 'On all T-Shirts and Hoodies',
              discount: 'BOGO',
            },
            {
              title: 'Free Shipping',
              description: 'On orders over $100 worldwide',
              discount: 'FREE',
            },
          ].map((offer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white bg-opacity-5 border border-accent border-opacity-30 rounded-lg p-8 text-center hover:border-accent hover:border-opacity-100 transition-all duration-300"
            >
              <div className="text-4xl font-bold text-accent mb-3">{offer.discount}</div>
              <h3 className="text-xl font-bold mb-2">{offer.title}</h3>
              <p className="text-gray-300 text-sm">{offer.description}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Link href="/sale" className="btn-accent text-black inline-block">
            SHOP LIMITED OFFERS
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default LimitedOffers;
