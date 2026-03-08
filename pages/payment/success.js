import Head from 'next/head';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { CheckCircle2, Play, Layout, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function PaymentSuccess() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Head>
        <title>Payment Successful | LMSPRO</title>
      </Head>

      <Navbar />

      <main className="flex-1 flex items-center justify-center p-6 py-20">
        <div className="max-w-2xl w-full text-center">
           <motion.div
             initial={{ scale: 0 }}
             animate={{ scale: 1 }}
             className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-green-100"
           >
              <CheckCircle2 className="h-12 w-12 text-green-600" />
           </motion.div>

           <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.2 }}
             className="text-4xl font-black text-gray-900 mb-4 tracking-tight"
           >
             Registration Confirmed!
           </motion.h1>
           
           <motion.p 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.3 }}
             className="text-gray-500 text-lg mb-12 font-medium"
           >
             Thank you for your purchase. You now have full lifetime access to the courses. Start your learning journey now!
           </motion.p>

           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                 <Link 
                   href="/dashboard/my-courses" 
                   className="flex items-center justify-center gap-3 bg-gray-900 text-white px-8 py-5 rounded-[2rem] font-black text-lg hover:bg-black transition-all shadow-2xl shadow-gray-200 active:scale-95 group"
                 >
                   <Play className="h-5 w-5 fill-white" /> Go to My Courses
                 </Link>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                 <Link 
                   href="/dashboard" 
                   className="flex items-center justify-center gap-3 bg-white text-gray-900 border-2 border-gray-100 px-8 py-5 rounded-[2rem] font-black text-lg hover:bg-gray-50 transition-all active:scale-95"
                 >
                   <Layout className="h-5 w-5" /> Visit Dashboard
                 </Link>
              </motion.div>
           </div>

           <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 1 }}
             className="mt-16"
           >
              <Link href="/courses" className="text-primary-600 font-black flex items-center justify-center gap-2 hover:gap-4 transition-all">
                 Browse more courses <ArrowRight className="h-5 w-5" />
              </Link>
           </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
