'use client';

import React from 'react';
import Hero from '@/components/Hero';
import FeaturedCollections from '@/components/FeaturedCollections';
import NewArrivals from '@/components/NewArrivals';
import BestSellers from '@/components/BestSellers';
import LimitedOffers from '@/components/LimitedOffers';
import CustomerReviews from '@/components/CustomerReviews';
import Newsletter from '@/components/Newsletter';

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedCollections />
      <NewArrivals />
      <BestSellers />
      <LimitedOffers />
      <CustomerReviews />
      <Newsletter />
    </>
  );
}
