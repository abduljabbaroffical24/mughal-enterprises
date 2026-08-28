'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiPlus, FiMinus, FiHeart, FiShoppingCart, FiShare2 } from 'react-icons/fi';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import toast from 'react-hot-toast';

const ProductDetail = ({ params }: { params: { id: string } }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('#000000');
  const { addToCart } = useCart();
  const { addToWishlist, isInWishlist, removeFromWishlist } = useWishlist();
  const inWishlist = isInWishlist(params.id);

  // Mock product data
  const product = {
    id: params.id,
    name: 'Premium Black Shirt',
    price: 89.99,
    discountedPrice: 69.99,
    rating: 4.5,
    reviews: 128,
    image: 'https://images.unsplash.com/photo-1596362051325-8d35d0dfd651?w=800&h=1000&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1596362051325-8d35d0dfd651?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=1000&fit=crop',
    ],
    description: 'Experience the perfect blend of comfort and style with our Premium Black Shirt. Crafted from the finest materials, this shirt is designed for the modern gentleman who values quality and elegance.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Black', value: '#000000' },
      { name: 'White', value: '#ffffff' },
      { name: 'Charcoal', value: '#4a4a4a' },
    ],
    features: [
      'Premium quality fabric',
      '100% breathable material',
      'Perfect fit and comfort',
      'Machine washable',
      'Available in multiple colors',
    ],
  };

  const [mainImage, setMainImage] = useState(product.images[0]);

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      image: product.image,
      price: product.discountedPrice || product.price,
      quantity,
      size: selectedSize,
      color: selectedColor,
    });
    toast.success('Added to cart!');
  };

  const handleWishlist = () => {
    if (inWishlist) {
      removeFromWishlist(product.id);
      toast.success('Removed from wishlist');
    } else {
      addToWishlist({
        id: product.id,
        name: product.name,
        image: product.image,
        price: product.discountedPrice || product.price,
      });
      toast.success('Added to wishlist!');
    }
  };

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 text-black hover:text-accent mb-8 transition-colors">
          <FiArrowLeft size={20} />
          Back to Shopping
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-6">
              <Image
                src={mainImage}
                alt={product.name}
                width={500}
                height={600}
                className="w-full h-auto object-cover rounded-lg"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setMainImage(img)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                    mainImage === img ? 'border-black' : 'border-gray-200'
                  }`}
                >
                  <Image
                    src={img}
                    alt={`Product view ${idx + 1}`}
                    width={150}
                    height={150}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Product Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex text-accent">
                  {'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))}
                </div>
                <span className="text-sm text-gray-600">({product.reviews} reviews)</span>
              </div>
              <h1 className="text-4xl font-bold text-black mb-4">{product.name}</h1>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-4xl font-bold text-black">${product.discountedPrice}</span>
                {product.price > (product.discountedPrice || product.price) && (
                  <span className="text-xl text-gray-500 line-through">${product.price}</span>
                )}
                <span className="text-lg font-bold bg-red-100 text-red-600 px-3 py-1 rounded-full">
                  -{Math.round(((product.price - (product.discountedPrice || product.price)) / product.price) * 100)}%
                </span>
              </div>
              <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>
            </div>

            {/* Size Selection */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-3">Select Size</label>
              <div className="grid grid-cols-3 gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 rounded-lg font-semibold transition-all ${
                      selectedSize === size
                        ? 'bg-black text-white'
                        : 'bg-gray-100 text-black hover:bg-gray-200'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              <Link href="#" className="text-sm text-accent hover:underline mt-2 inline-block">
                View Size Guide
              </Link>
            </div>

            {/* Color Selection */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-3">Select Color</label>
              <div className="flex gap-4">
                {product.colors.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => setSelectedColor(color.value)}
                    className={`w-12 h-12 rounded-full border-2 transition-all ${
                      selectedColor === color.value ? 'border-black scale-110' : 'border-gray-300'
                    }`}
                    style={{ backgroundColor: color.value }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-8">
              <label className="block text-sm font-semibold mb-3">Quantity</label>
              <div className="flex items-center gap-4 w-fit">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <FiMinus size={20} />
                </button>
                <span className="text-xl font-semibold w-8 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <FiPlus size={20} />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mb-8">
              <button
                onClick={handleAddToCart}
                className="flex-1 py-4 bg-black text-white font-bold rounded-lg hover:bg-charcoal transition-colors flex items-center justify-center gap-2"
              >
                <FiShoppingCart size={20} />
                ADD TO CART
              </button>
              <button
                onClick={handleWishlist}
                className={`px-6 py-4 rounded-lg font-bold transition-colors ${
                  inWishlist
                    ? 'bg-red-100 text-red-600 hover:bg-red-200'
                    : 'bg-gray-100 text-black hover:bg-gray-200'
                }`}
              >
                <FiHeart size={20} fill={inWishlist ? 'currentColor' : 'none'} />
              </button>
              <button className="px-6 py-4 bg-gray-100 text-black rounded-lg hover:bg-gray-200 transition-colors">
                <FiShare2 size={20} />
              </button>
            </div>

            {/* Features */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-bold mb-4">Key Features</h3>
              <ul className="space-y-2">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-accent rounded-full"></span>
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
