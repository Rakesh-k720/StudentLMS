import Head from 'next/head';
import AdminSidebar from '../../components/AdminSidebar';
import { BookOpen, Plus, Search, Edit3, Trash2, Video, FileText } from 'lucide-react';
import coursesData from '../../data/courses.json';
import Link from 'next/link';

export default function AdminCourses() {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Head>
        <title>Manage Courses | Admin | LMSPRO</title>
      </Head>

      <AdminSidebar />

      <main className="flex-1 p-8 md:p-12 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
              <h1 className="text-4xl font-black text-gray-900 mb-2">Manage Courses</h1>
              <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px]">Total Active Courses: {coursesData.length}</p>
            </div>
            <button className="bg-primary-600 text-white px-8 py-4 rounded-2xl font-black shadow-xl shadow-primary-200 flex items-center gap-2 hover:bg-primary-700 transition-all transform active:scale-95">
              <Plus className="h-5 w-5" /> Create New Course
            </button>
          </div>

          {/* Search and Filters */}
          <div className="bg-white p-4 rounded-[2rem] shadow-sm border border-gray-100 flex items-center gap-4 mb-8">
             <div className="flex-1 relative">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-300" />
                <input 
                  type="text" 
                  placeholder="Filter courses by name or instructor..." 
                  className="w-full pl-14 pr-6 py-4 bg-gray-50 rounded-2xl border-none font-bold text-sm focus:ring-4 focus:ring-primary-500/5 transition-all"
                />
             </div>
          </div>

          {/* Courses Table/Grid */}
          <div className="grid grid-cols-1 gap-6">
            {coursesData.map((course) => (
              <div 
                key={course.id}
                className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-[0_15px_40px_rgba(0,0,0,0.02)] flex flex-col md:flex-row items-center gap-8 group hover:shadow-xl transition-all"
              >
                <div className="h-24 w-40 rounded-2xl overflow-hidden shrink-0 border border-gray-100">
                   <img src={course.thumbnail} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>

                <div className="flex-1">
                   <div className="flex items-center gap-3 mb-2">
                     <span className="text-[10px] font-black uppercase tracking-widest bg-primary-50 text-primary-600 px-3 py-1 rounded-full">
                       {course.category}
                     </span>
                     <span className="text-xs font-bold text-gray-300">ID: {course.id}</span>
                   </div>
                   <h3 className="text-xl font-extrabold text-gray-900 group-hover:text-primary-600 transition-colors">{course.title}</h3>
                   <div className="flex items-center gap-4 mt-3 text-sm font-bold text-gray-400">
                      <div className="flex items-center gap-1.5">
                        <Video className="h-4 w-4" /> {course.lessons.length} Lectures
                      </div>
                      <div className="flex items-center gap-1.5">
                        <FileText className="h-4 w-4" /> 4 Notes
                      </div>
                   </div>
                </div>

                <div className="flex gap-2">
                   <Link 
                     href={`/admin/manage/${course.id}`}
                     className="bg-gray-50 text-gray-900 px-6 py-3.5 rounded-2xl font-black text-sm flex items-center gap-2 hover:bg-primary-600 hover:text-white transition-all shadow-sm border border-gray-100"
                   >
                     <Edit3 className="h-4 w-4" /> Manage Content
                   </Link>
                   <button className="p-4 bg-red-50 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all shadow-sm border border-red-100 active:scale-90">
                     <Trash2 className="h-5 w-5" />
                   </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
