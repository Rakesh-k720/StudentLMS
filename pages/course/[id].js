import { useRouter } from 'next/router';
import Head from 'next/head';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import coursesData from '../../data/courses.json';
import { Star, Users, Clock, Globe, ShieldCheck, PlayCircle, ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../../context/CartContext';

export default function CourseDetail() {
  const router = useRouter();
  const { id } = router.query;
  const course = coursesData.find(c => c.id === parseInt(id));
  const { addToCart, isCourseOwned } = useCart();
  const [expandedLessons, setExpandedLessons] = useState(true);

  if (!course) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  const owned = isCourseOwned(course.id);

  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>{course.title} | LMSPRO</title>
      </Head>

      <Navbar />

      <main>
        {/* Banner Section */}
        <div className="bg-gray-900 text-white pt-12 pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2">
                <div className="flex gap-2 mb-6">
                  <span className="bg-primary-600 px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider">
                    {course.category}
                  </span>
                  <span className="bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider">
                    Best Seller
                  </span>
                </div>
                <h1 className="text-4xl font-bold mb-6 leading-tight">{course.title}</h1>
                <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                  {course.description}
                </p>
                
                <div className="flex flex-wrap items-center gap-6 text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-bold text-yellow-400">{course.rating}</span>
                    <span className="text-gray-500">(4,250 ratings)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-gray-400" />
                    <span>{course.students.toLocaleString()} students</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="h-5 w-5 text-gray-400" />
                    <span>English</span>
                  </div>
                </div>

                <div className="mt-8 flex items-center gap-3">
                  <img src="https://i.pravatar.cc/100?img=12" alt={course.instructor} className="h-10 w-10 rounded-full" />
                  <p className="text-sm font-medium">Created by <span className="text-primary-400 font-bold underline cursor-pointer">{course.instructor}</span></p>
                </div>
              </div>

              {/* Purchase Card */}
              <div className="relative">
                <div className="lg:absolute lg:top-0 lg:right-0 w-full bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100 text-gray-900 z-10 sticky top-24">
                  <div className="relative group cursor-pointer">
                    <img src={course.thumbnail} alt={course.title} className="w-full h-48 object-cover" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <PlayCircle className="h-16 w-16 text-white" />
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <span className="text-3xl font-bold">${course.price}</span>
                      <span className="text-gray-400 line-through text-lg">$149.99</span>
                      <span className="text-green-600 font-bold text-sm">40% OFF</span>
                    </div>
                    
                    {owned ? (
                      <button 
                        onClick={() => router.push(`/learn/${course.id}/l1`)}
                        className="w-full bg-green-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-green-700 transition-all mb-4 shadow-lg shadow-green-100 flex items-center justify-center gap-2"
                      >
                        <CheckCircle2 className="h-5 w-5" /> Already Enrolled
                      </button>
                    ) : (
                      <>
                        <button 
                          onClick={() => {
                            addToCart(course);
                            router.push('/cart');
                          }}
                          className="w-full bg-primary-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-primary-700 transition-all mb-4 shadow-lg shadow-primary-100"
                        >
                          Buy Now
                        </button>
                        <button 
                          onClick={() => addToCart(course)}
                          className="w-full bg-white text-gray-900 border-2 border-gray-100 py-4 rounded-xl font-bold hover:bg-gray-50 transition-all mb-6"
                        >
                          Add to Cart
                        </button>
                      </>
                    )}

                    <div className="space-y-4">
                      <p className="text-sm font-bold text-gray-900">This course includes:</p>
                      <div className="space-y-3">
                         {[
                           { icon: Clock, text: '24 hours on-demand video' },
                           { icon: Globe, text: 'Full lifetime access' },
                           { icon: ShieldCheck, text: 'Certificate of completion' }
                         ].map((item, idx) => (
                           <div key={idx} className="flex items-center gap-3 text-sm text-gray-600">
                             <item.icon className="h-4 w-4 text-primary-600" />
                             <span>{item.text}</span>
                           </div>
                         ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <section className="bg-white p-8 rounded-2xl border border-gray-100 mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">What you'll learn</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    "Master the fundamental concepts of the subject",
                    "Build 5 real-world production projects",
                    "Learn industry standard best practices",
                    "Understand complex problem solving",
                    "Optimize workflows for efficiency",
                    "Collaborate effectively with teams"
                  ].map((benefit, i) => (
                    <div key={i} className="flex items-start gap-3 text-gray-600 text-sm">
                      <CheckCircle className="h-5 w-5 text-green-500 shrink-0" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="mb-12">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Course Content</h2>
                  <span className="text-sm font-medium text-gray-500">12 Sections • 85 Lectures • 24h total length</span>
                </div>
                
                <div className="border border-gray-200 rounded-xl overflow-hidden bg-white">
                  <button 
                    onClick={() => setExpandedLessons(!expandedLessons)}
                    className="w-full flex items-center justify-between p-6 hover:bg-gray-50 transition-colors border-b border-gray-200"
                  >
                    <div className="flex items-center gap-4">
                      {expandedLessons ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                      <span className="font-bold text-gray-900">Module 1: Introduction & Fundamentals</span>
                    </div>
                    <span className="text-sm text-gray-500">5 lectures • 95 min</span>
                  </button>
                  
                  <AnimatePresence>
                    {expandedLessons && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        className="overflow-hidden"
                      >
                        {course.lessons.map((lesson, idx) => (
                          <div key={lesson.id} className="flex items-center justify-between px-6 py-4 border-b border-gray-100 last:border-0 hover:bg-gray-50 cursor-pointer group">
                             <div className="flex items-center gap-4">
                                <PlayCircle className="h-5 w-5 text-gray-400 group-hover:text-primary-600" />
                                <span className="text-sm text-gray-700 group-hover:text-primary-600 font-medium">{idx + 1}. {lesson.title}</span>
                             </div>
                             <div className="flex items-center gap-4">
                                <span className="text-xs text-primary-600 font-bold underline opacity-0 group-hover:opacity-100">Preview</span>
                                <span className="text-xs text-gray-400">{lesson.duration}</span>
                             </div>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function CheckCircle(props) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check-circle-2"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>
  )
}
