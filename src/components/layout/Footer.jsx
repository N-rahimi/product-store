import React from 'react'
import { Link } from 'react-router-dom'
import { HiTruck, HiCreditCard, HiShieldCheck, HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi'
import { FaLinkedin, FaGithub, FaTwitter, FaInstagram } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gold/30 dark:border-gold/20 mt-16">
      {/* Newsletter Section */}
      <div className="gold-gradient py-10 sm:py-12">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              Join the GoldenStore
            </h2>
            <p className="text-white/90 text-base sm:text-lg mb-6">
              Subscribe to receive exclusive offers, early access to new collections, and VIP treatment.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Your email address"
                className="flex-1 px-4 py-3 rounded-xl bg-white/20 backdrop-blur-sm text-white placeholder-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <button className="bg-white text-deep-gold font-semibold px-6 py-3 rounded-xl hover:bg-gray-100 transition-all shadow-lg">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Brand Column */}
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-4">
              <div className="gold-gradient w-10 h-10 rounded-full flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-lg">G</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-amber-500 to-amber-700 dark:from-yellow-400 dark:to-amber-500 bg-clip-text text-transparent">
                GoldenStore
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4">
              Experience the pinnacle of luxury shopping. Curated collections from world-renowned brands, delivered with white-glove service.
            </p>
            <div className="flex flex-wrap justify-center sm:justify-start gap-3">
              <span className="text-xs sm:text-sm text-amber-600 dark:text-yellow-400 font-semibold">✨ Premium Quality</span>
              <span className="text-xs sm:text-sm text-amber-600 dark:text-yellow-400 font-semibold">⭐ 5-Star Service</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center sm:text-left">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 pb-2 border-b-2 border-gold/30 inline-block">
              Quick Links
            </h3>
            <ul className="space-y-2 mt-4">
              <li>
                <Link to="/" className="text-gray-600 dark:text-gray-300 hover:text-amber-600 dark:hover:text-yellow-400 transition-colors text-sm flex items-center justify-center sm:justify-start gap-2 group">
                  <span className="w-0 group-hover:w-1 h-1 bg-amber-500 rounded-full transition-all"></span>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/cart" className="text-gray-600 dark:text-gray-300 hover:text-amber-600 dark:hover:text-yellow-400 transition-colors text-sm flex items-center justify-center sm:justify-start gap-2 group">
                  <span className="w-0 group-hover:w-1 h-1 bg-amber-500 rounded-full transition-all"></span>
                  Cart
                </Link>
              </li>
              <li>
                <span className="text-gray-600 dark:text-gray-300 hover:text-amber-600 dark:hover:text-yellow-400 transition-colors text-sm cursor-pointer flex items-center justify-center sm:justify-start gap-2 group">
                  <span className="w-0 group-hover:w-1 h-1 bg-amber-500 rounded-full transition-all"></span>
                  New Arrivals
                </span>
              </li>
              <li>
                <span className="text-gray-600 dark:text-gray-300 hover:text-amber-600 dark:hover:text-yellow-400 transition-colors text-sm cursor-pointer flex items-center justify-center sm:justify-start gap-2 group">
                  <span className="w-0 group-hover:w-1 h-1 bg-amber-500 rounded-full transition-all"></span>
                  Best Sellers
                </span>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="text-center sm:text-left">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 pb-2 border-b-2 border-gold/30 inline-block">
              Categories
            </h3>
            <ul className="space-y-2 mt-4">
              {["Men's Fashion", "Women's Fashion", "Jewelry", "Electronics", "Handbags", "Watches"].map(cat => (
                <li key={cat}>
                  <span className="text-gray-600 dark:text-gray-300 hover:text-amber-600 dark:hover:text-yellow-400 transition-colors text-sm cursor-pointer flex items-center justify-center sm:justify-start gap-2">
                    <span className="text-amber-500">•</span> {cat}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="text-center sm:text-left">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 pb-2 border-b-2 border-gold/30 inline-block">
              Connect With Us
            </h3>
            
            {/* Contact Info */}
            <ul className="space-y-3 mt-4">
              <li className="flex items-center justify-center sm:justify-start gap-3 text-gray-600 dark:text-gray-300 text-sm">
                <HiMail className="w-5 h-5 text-amber-500" />
                <span>support@goldenstore.com</span>
              </li>
              <li className="flex items-center justify-center sm:justify-start gap-3 text-gray-600 dark:text-gray-300 text-sm">
                <HiPhone className="w-5 h-5 text-amber-500" />
                <span>+1 (888) 888-8888</span>
              </li>
              <li className="flex items-center justify-center sm:justify-start gap-3 text-gray-600 dark:text-gray-300 text-sm">
                <HiLocationMarker className="w-5 h-5 text-amber-500" />
                <span>New York, NY 10001</span>
              </li>
            </ul>
            
            {/* Social Media Links - با لینکدین و گیت‌هاب */}
            <div className="mt-6">
              <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 text-center sm:text-left">
                Follow Us
              </h4>
              <div className="flex justify-center sm:justify-start gap-3">
                {/* LinkedIn */}
                <a 
                  href="https://linkedin.com/in/nadimarahimi-webdevdesign" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center hover:bg-[#0077b5] transition-all group"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-white transition-all" />
                </a>
                
                {/* GitHub */}
                <a 
                  href="https://github.com/N-rahimi" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center hover:bg-[#333] transition-all group"
                  aria-label="GitHub"
                >
                  <FaGithub className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-white transition-all" />
                </a>
                
                {/* Twitter */}
                <a 
                  href="https://twitter.com/yourusername" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center hover:bg-[#1DA1F2] transition-all group"
                  aria-label="Twitter"
                >
                  <FaTwitter className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-white transition-all" />
                </a>
                
                {/* Instagram */}
                <a 
                  href="https://instagram.com/yourusername" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center hover:bg-gradient-to-tr from-[#f09433] to-[#bc1888] transition-all group"
                  aria-label="Instagram"
                >
                  <FaInstagram className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-white transition-all" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Features Bar */}
        <div className="border-t border-gray-200 dark:border-gray-800 mt-10 pt-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="w-12 h-12 bg-amber-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-2">
                <HiTruck className="w-6 h-6 text-amber-600 dark:text-yellow-400" />
              </div>
              <p className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-white">Free Express</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Shipping</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-amber-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-2">
                <HiCreditCard className="w-6 h-6 text-amber-600 dark:text-yellow-400" />
              </div>
              <p className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-white">Secure</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Payment</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-amber-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-amber-600 dark:text-yellow-400 font-bold text-sm">24/7</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-white">VIP</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Support</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-amber-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-2">
                <HiShieldCheck className="w-6 h-6 text-amber-600 dark:text-yellow-400" />
              </div>
              <p className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-white">Price Match</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Guarantee</p>
            </div>
          </div>
        </div>
        
        {/* Copyright with Developer Credit */}
        <div className="border-t border-gray-200 dark:border-gray-800 mt-8 pt-6 text-center">
          <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm">
            © 2025 GoldenStore. All rights reserved.
          </p>
          <p className="text-gray-400 dark:text-gray-500 text-xs mt-2">
            Developed with 💛 by <span className="text-amber-600 dark:text-yellow-400">Your Name</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer