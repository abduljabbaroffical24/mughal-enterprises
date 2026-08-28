'use client';

import React from 'react';
import Link from 'next/link';
import { FiFacebook, FiInstagram, FiTwitter, FiLinkedin } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Shop',
      links: [
        { name: 'Men', href: '/men' },
        { name: 'Women', href: '/women' },
        { name: 'New Arrivals', href: '/new-arrivals' },
        { name: 'Collections', href: '/collections' },
        { name: 'Sale', href: '/sale' },
      ],
    },
    {
      title: 'About',
      links: [
        { name: 'About Us', href: '/about' },
        { name: 'Our Story', href: '/story' },
        { name: 'Press', href: '/press' },
        { name: 'Careers', href: '/careers' },
      ],
    },
    {
      title: 'Help',
      links: [
        { name: 'Contact Us', href: '/contact' },
        { name: 'FAQ', href: '/faq' },
        { name: 'Shipping Info', href: '/shipping' },
        { name: 'Returns', href: '/returns' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { name: 'Privacy Policy', href: '/privacy' },
        { name: 'Terms & Conditions', href: '/terms' },
        { name: 'Cookie Policy', href: '/cookies' },
        { name: 'Accessibility', href: '/accessibility' },
      ],
    },
  ];

  const socialLinks = [
    { icon: FiFacebook, href: 'https://facebook.com/mughalenterprises', label: 'Facebook' },
    { icon: FiInstagram, href: 'https://instagram.com/mughalenterprises', label: 'Instagram' },
    { icon: FiTwitter, href: 'https://twitter.com/mughalenterprises', label: 'Twitter' },
    { icon: FiLinkedin, href: 'https://linkedin.com/company/mughalenterprises', label: 'LinkedIn' },
  ];

  return (
    <footer className="bg-black text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Brand Section */}
        <div className="mb-12 pb-8 border-b border-charcoal">
          <h2 className="text-3xl font-bold tracking-wider mb-4">
            MUGHAL
            <br />
            <span className="text-sm font-light">ENTERPRISES</span>
          </h2>
          <p className="text-gray-400 max-w-md">
            Premium fashion designed for the modern generation. Discover exclusive collections with worldwide shipping.
          </p>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-bold text-white mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-accent transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social & Contact */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8 border-y border-charcoal mb-8">
          {/* Social Links */}
          <div>
            <h3 className="font-bold text-white mb-4">Follow Us</h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center hover:border-accent hover:text-accent transition-colors"
                    aria-label={social.label}
                  >
                    <IconComponent size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-white mb-4">Contact</h3>
            <div className="space-y-2 text-gray-400 text-sm">
              <p>Email: support@mughalenterprises.com</p>
              <p>Phone: +1 (800) MUGHAL-1</p>
              <p>Address: Fashion District, New York, USA</p>
              <p>Hours: Mon-Fri 9AM-6PM EST</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
          <p>&copy; {currentYear} MUGHAL ENTERPRISES. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-accent transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-accent transition-colors">
              Terms
            </Link>
            <Link href="/cookies" className="hover:text-accent transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="bg-charcoal py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gray-500 text-sm text-center mb-4">We Accept</p>
          <div className="flex justify-center gap-6 flex-wrap">
            {['Visa', 'Mastercard', 'PayPal', 'Apple Pay', 'Google Pay', 'Stripe'].map((method) => (
              <span key={method} className="text-xs text-gray-600 uppercase tracking-wider">
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
