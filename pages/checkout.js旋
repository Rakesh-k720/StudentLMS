import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ShieldCheck, CreditCard, Lock, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Checkout() {
  const { cart, purchaseCourses } = useCart();
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + item.price, 0);
  const discount = subtotal * 0.4;
  const total = subtotal - discount;

  const handlePayment = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment processing delay
    setTimeout(() => {
      purchaseCourses();
      router.push('/payment/success');
    }, 2000);
  };

  if (cart.length === 0 && !isProcessing) {
     if (typeof window !== 'undefined') router.push('/courses');
     return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Head>
        <title>Checkout | LMSPRO</title>
      </Head>

      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Payment Form */}
          <div>
            <h1 className="text-3xl font-black text-gray-900 mb-8 tracking-tight">Checkout</h1>
            
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.03)] border-t-4 border-t-primary-600">
               <div className="flex items-center gap-4 mb-8">
                  <div className="bg-primary-50 p-3 rounded-2xl">
                     <CreditCard className="h-6 w-6 text-primary-600" />
                  </div>
                  <div>
                     <h3 className="font-bold text-gray-900">Payment Information</h3>
                     <p className="text-sm text-gray-500">All transactions are secure and encrypted.</p>
                  </div>
               </div>

               <form onSubmit={handlePayment} className="space-y-6">
                  <div className="space-y-2">
                     <label className="text-sm font-bold text-gray-700 ml-1">Cardholder Name</label>
                     <input 
                        type="text" 
                        placeholder="John Doe"
                        className="w-full px-6 py-4 rounded-2xl border-2 border-gray-50 bg-gray-50/50 focus:bg-white focus:outline-none focus:border-primary-500 transition-all font-medium text-gray-900"
                        required 
                     />
                  </div>

                  <div className="space-y-2">
                     <label className="text-sm font-bold text-gray-700 ml-1">Card Number</label>
                     <div className="relative">
                        <CreditCard className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input 
                           type="text" 
                           placeholder="0000 0000 0000 0000"
                           className="w-full pl-16 pr-6 py-4 rounded-2xl border-2 border-gray-50 bg-gray-50/50 focus:bg-white focus:outline-none focus:border-primary-500 transition-all font-medium text-gray-900"
                           required 
                        />
                     </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700 ml-1">Expiry Date</label>
                        <input 
                           type="text" 
                           placeholder="MM/YY"
                           className="w-full px-6 py-4 rounded-2xl border-2 border-gray-50 bg-gray-50/50 focus:bg-white focus:outline-none focus:border-primary-500 transition-all font-medium text-gray-900"
                           required 
                        />
                     </div>
                     <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700 ml-1">CVV</label>
                        <div className="relative">
                           <Lock className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                           <input 
                              type="text" 
                              placeholder="123"
                              className="w-full pl-16 pr-6 py-4 rounded-2xl border-2 border-gray-50 bg-gray-50/50 focus:bg-white focus:outline-none focus:border-primary-500 transition-all font-medium text-gray-900"
                              required 
                           />
                        </div>
                     </div>
                  </div>

                  <div className="pt-4">
                     <button 
                        disabled={isProcessing}
                        className={`w-full py-5 rounded-2xl font-black text-lg transition-all shadow-xl flex items-center justify-center gap-3 ${
                           isProcessing 
                           ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                           : 'bg-gray-900 text-white hover:bg-black shadow-gray-200 active:scale-95'
                        }`}
                     >
                        {isProcessing ? (
                           <>
                              <div className="h-5 w-5 border-2 border-gray-400 border-t-white rounded-full animate-spin"></div>
                              Processing...
                           </>
                        ) : (
                           <>
                              <ShieldCheck className="h-6 w-6" /> Pay ${total.toFixed(2)}
                           </>
                        )}
                     </button>
                  </div>
               </form>

               <div className="mt-8 flex items-center justify-center gap-8 text-gray-400 opacity-50">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png" className="h-4" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png" className="h-8" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/PayPal.svg/1200px-PayPal.svg.png" className="h-5" />
               </div>
            </div>
          </div>

          {/* Checkout Summary */}
          <div className="lg:pt-20">
             <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.02)]">
                <h3 className="text-xl font-bold text-gray-900 mb-8 flex items-center justify-between">
                   Summary
                   <span className="text-sm font-medium text-gray-400 bg-gray-50 px-3 py-1 rounded-full">{cart.length} Courses</span>
                </h3>

                <div className="space-y-6 mb-10 overflow-y-auto max-h-[300px] pr-2 custom-scrollbar">
                   {cart.map((item) => (
                      <div key={item.id} className="flex gap-4 group">
                         <div className="h-16 w-24 rounded-xl overflow-hidden shrink-0 border border-gray-100">
                            <img src={item.thumbnail} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                         </div>
                         <div className="flex-1">
                            <h4 className="text-sm font-bold text-gray-900 line-clamp-1 mb-1">{item.title}</h4>
                            <p className="text-xs text-gray-500 font-medium">${item.price}</p>
                         </div>
                      </div>
                   ))}
                </div>

                <div className="space-y-4 pt-8 border-t border-gray-50">
                   <div className="flex justify-between text-gray-600 font-medium">
                      <span>Subtotal</span>
                      <span className="text-gray-900">${subtotal.toFixed(2)}</span>
                   </div>
                   <div className="flex justify-between text-gray-600 font-medium">
                      <span>Course Discount</span>
                      <span className="text-green-600">-${discount.toFixed(2)}</span>
                   </div>
                   <div className="border-t border-gray-100 pt-6 flex justify-between items-center">
                      <span className="font-black text-gray-900 text-lg uppercase tracking-tight">Total due</span>
                      <span className="font-black text-primary-600 text-4xl">${total.toFixed(2)}</span>
                   </div>
                </div>
             </div>

             <div className="mt-8 flex items-start gap-4 p-6 bg-indigo-50/50 rounded-2xl border border-indigo-100/50">
                <ShieldCheck className="h-6 w-6 text-indigo-600 shrink-0" />
                <div>
                   <h5 className="text-sm font-bold text-indigo-900">30-Day Money-Back Guarantee</h5>
                   <p className="text-xs text-indigo-700 mt-1 leading-relaxed">Not satisfied with your course? No problem. Get a full refund within 30 days of purchase.</p>
                </div>
             </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
