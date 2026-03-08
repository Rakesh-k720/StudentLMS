import Head from 'next/head';
import DashboardSidebar from '../../components/DashboardSidebar';
import { Search, PlayCircle, MoreVertical, Clock, Filter, BookOpen } from 'lucide-react';
import coursesData from '../../data/courses.json';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useCart } from '../../context/CartContext';

export default function MyCourses() {
  const { ownedCourses } = useCart();
  
  const enrolledCourses = coursesData.filter(course => ownedCourses.includes(course.id)).map((course, index) => ({
    ...course,
    progress: [75, 45, 90, 10, 0, 0][index % 6],
    lastAccessed: ["2 hours ago", "Yesterday", "3 days ago", "1 week ago", "Just now", "Just now"][index % 6]
  }));

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Head>
        <title>My Courses | LMSPRO</title>
      </Head>

      <DashboardSidebar />

      <main className="flex-1 p-6 md:p-12 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          {/* Header section with Stats */}
          <div className="mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h1 className="text-4xl font-black text-gray-900 mb-2 tracking-tight">My Courses</h1>
              <p className="text-gray-700 font-bold uppercase tracking-widest text-[10px] flex items-center gap-2">
                <BookOpen className="h-3 w-3 text-primary-600" /> Currently learning {enrolledCourses.length} subjects
              </p>
            </div>
            
            <div className="flex bg-white p-2 rounded-[2rem] shadow-sm border border-gray-100 items-center gap-2">
               <div className="relative group">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 group-focus-within:text-primary-600 transition-colors" />
                  <input 
                    type="text" 
                    placeholder="Search your courses..." 
                    className="pl-11 pr-4 py-3 bg-gray-50 rounded-[1.5rem] border-none text-sm font-bold w-64 focus:ring-2 focus:ring-primary-500 transition-all"
                  />
               </div>
               <button className="p-3 bg-primary-600 text-white rounded-[1.5rem] shadow-lg shadow-primary-200">
                  <Filter className="h-5 w-5" />
               </button>
            </div>
          </div>

          {/* Courses List */}
          <div className="space-y-6">
            {enrolledCourses.length > 0 ? (
               enrolledCourses.map((course, idx) => (
                 <motion.div
                   key={course.id}
                   initial={{ opacity: 0, x: -10 }}
                   animate={{ opacity: 1, x: 0 }}
                   transition={{ delay: idx * 0.1 }}
                   className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-[0_15px_40px_rgba(0,0,0,0.03)] hover:shadow-xl transition-all group flex flex-col md:flex-row items-center gap-8"
                 >
                   <div className="h-32 w-full md:w-56 rounded-3xl overflow-hidden shrink-0 relative">
                      <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                         <PlayCircle className="h-10 w-10 text-white" />
                      </div>
                   </div>

                   <div className="flex-1 w-full">
                     <div className="flex justify-between items-start mb-2">
                       <span className="text-[10px] font-black text-primary-600 uppercase tracking-[2px] bg-primary-50 px-3 py-1 rounded-full">
                          {course.category}
                       </span>
                       <button className="text-gray-300 hover:text-gray-900 transition-colors">
                          <MoreVertical className="h-5 w-5" />
                       </button>
                     </div>
                     
                     <h3 className="text-xl font-black text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">
                       {course.title}
                     </h3>
                     <p className="text-gray-600 text-xs font-bold mb-6 flex items-center gap-2">
                       By <span className="text-gray-800 underline decoration-primary-200">{course.instructor}</span>
                       <span className="inline-block w-1 h-1 bg-gray-400 rounded-full"></span>
                       Last accessed {course.lastAccessed}
                     </p>

                     <div className="flex flex-col md:flex-row md:items-center gap-6">
                        <div className="flex-1">
                           <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-gray-600 mb-2">
                              <span>Progress</span>
                              <span>{course.progress}%</span>
                           </div>
                           <div className="h-2 bg-gray-50 rounded-full overflow-hidden border border-gray-100">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${course.progress}%` }}
                                className="h-full bg-gradient-to-r from-primary-600 to-indigo-600 shadow-[0_0_10px_rgba(37,99,235,0.3)]"
                              />
                           </div>
                        </div>
                        <Link 
                          href={`/learn/${course.id}/l1`}
                          className="bg-gray-900 text-white px-8 py-3.5 rounded-2xl font-black text-sm hover:bg-black transition-all shadow-lg shadow-gray-200 active:scale-95 whitespace-nowrap"
                        >
                          Continue Learning
                        </Link>
                     </div>
                   </div>
                 </motion.div>
               ))
            ) : (
               <div className="bg-white p-12 rounded-[3rem] text-center border border-gray-100 shadow-sm">
                  <div className="bg-gray-50 h-20 w-20 rounded-full flex items-center justify-center mx-auto mb-6">
                     <PlayCircle className="h-10 w-10 text-gray-300" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">No courses enrolled yet</h3>
                  <p className="text-gray-500 mb-8 max-w-sm mx-auto">Start your learning journey today by exploring our hand-picked courses.</p>
                  <Link href="/courses" className="bg-primary-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-primary-700 transition-all">
                     Browse Courses
                  </Link>
               </div>
            )}
          </div>

          <div className="mt-12 bg-white rounded-[3rem] p-12 text-center border-4 border-dashed border-gray-100 group cursor-pointer hover:border-primary-100 transition-all">
             <div className="bg-primary-50 w-20 h-20 rounded-[2rem] flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-primary-50">
                <BookOpen className="h-10 w-10 text-primary-600" />
             </div>
             <h2 className="text-2xl font-black text-gray-900 mb-2">Want to learn something new?</h2>
             <p className="text-gray-600 font-bold max-w-sm mx-auto mb-8">
               Explore over 1,000+ premium courses curated just for your professional growth.
             </p>
             <Link href="/courses" className="inline-block bg-primary-600 text-white px-10 py-4 rounded-[1.5rem] font-black shadow-2xl shadow-primary-200 hover:bg-primary-700 transition-all active:scale-95">
               Explore Course Catalog
             </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
