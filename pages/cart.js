import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useCart } from '../context/CartContext';
import { useRouter } from 'next/router';

export default function Cart() {
  const { cart, removeFromCart } = useCart();
  const router = useRouter();

  const subtotal = cart.reduce((acc, item) => acc + item.price, 0);
  const discount = subtotal * 0.4;
  const total = subtotal - discount;

  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>Your Cart | LMSPRO</title>
      </Head>

      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl font-bold text-gray-900 mb-10">Shopping Cart</h1>

        {cart.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
               {cart.map((item) => (
                  <div key={item.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-6">
                     <img src={item.thumbnail} className="h-24 w-32 rounded-xl object-cover shrink-0" />
                     <div className="flex-1">
                        <h3 className="font-bold text-gray-900 text-lg mb-1 line-clamp-1">{item.title}</h3>
                        <p className="text-sm text-gray-500 mb-4">By {item.instructor}</p>
                        <div className="flex items-center gap-4">
                           <span className="text-xl font-extrabold text-gray-900">${item.price}</span>
                           <span className="text-sm text-gray-400 line-through">${(item.price * 1.4).toFixed(2)}</span>
                        </div>
                     </div>
                     <button 
                        onClick={() => removeFromCart(item.id)}
                        className="p-3 text-red-500 hover:bg-red-50 rounded-xl transition-all"
                     >
                        <Trash2 className="h-5 w-5" />
                     </button>
                  </div>
               ))}
               
               {/* Keep Shopping Link */}
               <div className="pt-6">
                  <Link href="/courses" className="text-primary-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
                     <ArrowRight className="h-5 w-5 rotate-180" /> Keep Shopping
                  </Link>
               </div>
            </div>

            {/* Checkout Info */}
            <div className="lg:col-span-1">
               <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-xl sticky top-24">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h3>
                  <div className="space-y-4 mb-8">
                     <div className="flex justify-between text-gray-600">
                        <span>Subtotal</span>
                        <span className="font-bold text-gray-900">${subtotal.toFixed(2)}</span>
                     </div>
                     <div className="flex justify-between text-gray-600">
                        <span>Discount (40%)</span>
                        <span className="font-bold text-green-600">-${discount.toFixed(2)}</span>
                     </div>
                     <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
                        <span className="font-bold text-gray-900 text-lg">Total</span>
                        <span className="font-extrabold text-primary-600 text-3xl">${total.toFixed(2)}</span>
                     </div>
                  </div>

                  <button 
                    onClick={() => router.push('/checkout')}
                    className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold hover:bg-black transition-all mb-4 shadow-lg shadow-gray-200"
                  >
                     Proceed to Checkout
                  </button>
                  <div className="flex items-center justify-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                     <ShoppingBag className="h-4 w-4" /> Secure Checkout
                  </div>
               </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm">
             <div className="bg-gray-50 h-20 w-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingBag className="h-10 w-10 text-gray-300" />
             </div>
             <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
             <p className="text-gray-500 mb-8">Looks like you haven't added any courses yet.</p>
             <Link href="/courses" className="inline-block bg-primary-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-primary-700 transition-all">
                Browse Courses
             </Link>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
