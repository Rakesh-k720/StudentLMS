import Link from 'next/link';
import { Search, ShoppingCart, User, Menu } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { cart } = useCart();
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
          <div className="md:hidden flex items-center">
            <button className="text-gray-700 p-2">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
