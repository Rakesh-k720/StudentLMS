import { useState } from 'react';
import Link from 'next/link';
import { Search, ShoppingCart, User, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const { cart } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-black text-gray-900 tracking-tight">
              LMS<span className="text-primary-600">PRO</span>
            </Link>
          </div>

          {/* Desktop Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500 group-focus-within:text-primary-600 transition-colors" />
              <input
                type="text"
                placeholder="Search for courses, skills, or mentors..."
                className="w-full bg-gray-50 border-gray-200 border rounded-2xl py-2.5 pl-12 pr-4 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all placeholder:text-gray-600"
              />
            </div>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-10">
            <Link href="/courses" className="text-sm font-black text-gray-700 hover:text-primary-600 transition-colors">Courses</Link>
            <Link href="/dashboard" className="text-sm font-black text-gray-700 hover:text-primary-600 transition-colors font-bold">My Learning</Link>
            
            <div className="flex items-center gap-6 border-l border-gray-200 pl-8">
              <Link href="/cart" className="relative text-gray-700 hover:text-primary-600 transition-colors">
                <ShoppingCart className="h-6 w-6" />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                    {cart.length}
                  </span>
                )}
              </Link>
              <Link href="/login" className="bg-gray-900 text-white px-6 py-2.5 rounded-xl text-sm font-black hover:bg-black transition-all shadow-lg shadow-gray-200">
                Sign In
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <Link href="/cart" className="relative text-gray-700">
              <ShoppingCart className="h-6 w-6" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </Link>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 p-2 hover:bg-gray-100 rounded-xl transition-colors"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-4 pb-8 space-y-6">
              {/* Mobile Search */}
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                <input
                  type="text"
                  placeholder="Search courses..."
                  className="w-full bg-gray-50 border-gray-200 border rounded-2xl py-3 pl-12 pr-4 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all"
                />
              </div>

              {/* Mobile Links */}
              <div className="flex flex-col gap-4">
                <Link 
                  href="/courses" 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-lg font-black text-gray-900 px-4 py-2 hover:bg-gray-50 rounded-xl transition-all"
                >
                  Courses
                </Link>
                <Link 
                  href="/dashboard" 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-lg font-black text-gray-900 px-4 py-2 hover:bg-gray-50 rounded-xl transition-all"
                >
                  My Learning
                </Link>
                <Link 
                  href="/cart" 
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-between text-lg font-black text-gray-900 px-4 py-2 hover:bg-gray-50 rounded-xl transition-all"
                >
                  <span>Shopping Cart</span>
                  {cart.length > 0 && (
                    <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                      {cart.length}
                    </span>
                  )}
                </Link>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <Link 
                  href="/login" 
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full bg-gray-900 text-white text-center py-4 rounded-2xl font-black shadow-lg shadow-gray-200"
                >
                  Sign In
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
