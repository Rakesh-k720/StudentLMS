import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Play, CheckCircle, ArrowRight, Zap, Target, Award } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CourseGrid from '../components/CourseGrid';
import InstructorCard from '../components/InstructorCard';
import TestimonialCard from '../components/TestimonialCard';
import coursesData from '../data/courses.json';
import instructorsData from '../data/instructors.json';
import testimonialsData from '../data/testimonials.json';

export default function Home() {
  const featuredCourses = coursesData.slice(0, 3);

  return (
    <div className="min-h-screen">
      <Head>
        <title>LMSPRO | Expert-Led Online Courses</title>
        <meta name="description" content="Join thousands of students learning skills for the future." />
      </Head>

      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative pt-10 md:pt-16 pb-20 md:pb-32 overflow-hidden">
          <div className="absolute top-0 right-0 -z-10 w-full md:w-1/2 h-full bg-primary-50 rounded-b-[50px] md:rounded-l-[100px]"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
                  </span>
                  New Courses Available
                </div>
                <h1 className="text-4xl md:text-7xl font-extrabold text-gray-900 leading-tight mb-6">
                  Unlock Your <span className="text-primary-600">Potential</span> with Expert Learning
                </h1>
                <p className="text-xl text-gray-700 mb-8 leading-relaxed max-w-lg font-medium">
                  Access 1,000+ premium courses from world-class instructors. Master the skills that matter today.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="bg-primary-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-primary-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary-200 w-full sm:w-auto">
                    Explore Courses <ArrowRight className="h-5 w-5" />
                  </button>
                  <button className="bg-white text-gray-900 border-2 border-gray-100 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all flex items-center justify-center gap-2 w-full sm:w-auto">
                    <Play className="h-5 w-5 fill-current" /> Watch Demo
                  </button>
                </div>
                <div className="mt-10 flex items-center gap-4">
                  <div className="flex -space-x-3">
                    {[1, 2, 3, 4].map((i) => (
                      <img 
                        key={i} 
                        className="h-10 w-10 rounded-full border-2 border-white grayscale-[50%]" 
                        src={`https://i.pravatar.cc/100?img=${i+10}`} 
                        alt="Student"
                      />
                    ))}
                    <div className="h-10 w-10 rounded-full border-2 border-white bg-primary-600 flex items-center justify-center text-[10px] text-white font-bold">
                      +12k
                    </div>
                  </div>
                  <p className="text-sm font-medium text-gray-600">
                    Join <span className="text-gray-900 font-bold">12,000+</span> happy students
                  </p>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1000&auto=format&fit=crop&q=80" 
                  alt="Students Learning" 
                  className="rounded-3xl shadow-2xl relative z-10"
                />
                <div className="absolute -bottom-4 md:-bottom-6 -left-4 md:-left-6 bg-white p-4 md:p-6 rounded-2xl shadow-xl z-20 flex items-center gap-4 border border-gray-100 animate-bounce-slow">
                  <div className="bg-green-100 p-2 md:p-3 rounded-full">
                    <CheckCircle className="h-5 w-5 md:h-6 md:w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs md:text-sm font-bold text-gray-900">Course Completed</p>
                    <p className="text-[10px] md:text-xs text-gray-600 font-medium">Skill verified by expert</p>
                  </div>
                </div>
                <div className="absolute top-1/2 -right-8 h-32 w-32 bg-primary-600/10 rounded-full blur-3xl -z-10"></div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Featured Courses */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Courses</h2>
                <p className="text-gray-600 max-w-xl font-medium">
                  Hand-picked selections of our most popular and high-rated courses.
                </p>
              </div>
              <Link href="/courses" className="text-primary-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
                View all courses <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
            
            <CourseGrid courses={featuredCourses} />
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Popular Categories</h2>
              <p className="text-gray-600 font-medium">Discover top categories to start your learning journey.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { name: 'Development', icon: Zap, color: 'bg-blue-100 text-blue-600' },
                { name: 'Design', icon: Target, color: 'bg-purple-100 text-purple-600' },
                { name: 'Marketing', icon: Award, color: 'bg-orange-100 text-orange-600' },
                { name: 'Business', icon: Play, color: 'bg-green-100 text-green-600' },
              ].map((cat) => (
                <div key={cat.name} className="bg-white p-8 rounded-2xl border border-gray-100 hover:shadow-xl transition-all text-center group cursor-pointer">
                  <div className={`${cat.color} h-16 w-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-6 transition-transform`}>
                    <cat.icon className="h-8 w-8" />
                  </div>
                  <h3 className="font-bold text-gray-900">{cat.name}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Top Instructors */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-16">Learn from Industry Leaders</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
              {instructorsData.map((instructor) => (
                <InstructorCard key={instructor.id} instructor={instructor} />
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-primary-600 text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
             <div className="grid grid-cols-6 gap-2">
                {[...Array(60)].map((_, i) => (
                  <div key={i} className="h-12 w-12 border border-white rounded-full"></div>
                ))}
             </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">What Our Students Say</h2>
              <p className="text-primary-100">Don't just take our word for it, hear from our global community.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonialsData.map((t) => (
                <TestimonialCard key={t.id} testimonial={t} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gray-900 rounded-[32px] p-12 text-center text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 h-full w-1/3 bg-primary-600/20 blur-3xl -z-10"></div>
              <h2 className="text-4xl font-bold mb-6">Ready to Start Learning?</h2>
              <p className="text-gray-500 font-medium mb-10 max-w-xl mx-auto">
                Join thousands of students and start your journey towards mastering new skills today. No commitments, cancel anytime.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-primary-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-primary-700 transition-all">
                  Get Started Now
                </button>
                <button className="bg-white/10 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all border border-white/10">
                  Contact Sales
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      
      <style jsx global>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
