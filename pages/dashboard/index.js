import Head from 'next/head';
import DashboardSidebar from '../../components/DashboardSidebar';
import { Clock, BookOpen, Star, PlayCircle, ChevronRight } from 'lucide-react';
import coursesData from '../../data/courses.json';
import Link from 'next/link';

export default function Dashboard() {
  const enrolledCourses = coursesData.slice(0, 2);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Head>
        <title>Student Dashboard | LMSPRO</title>
      </Head>

      <DashboardSidebar />

      <main className="flex-1 p-8 md:p-12 overflow-y-auto">
        <div className="max-w-5xl mx-auto">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, Alex! 👋</h1>
              <p className="text-gray-600 font-medium">You've completed <span className="text-primary-600 font-bold">85%</span> of your goal this week. Keep it up!</p>
            </div>
            <div className="hidden md:flex gap-4">
               <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
                  <div className="bg-orange-100 p-2 rounded-lg">
                    <Clock className="h-6 w-6 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 font-bold uppercase">Hours Spent</p>
                    <p className="text-xl font-bold text-gray-900">24.5h</p>
                  </div>
               </div>
               <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <BookOpen className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 font-bold uppercase">Courses Done</p>
                    <p className="text-xl font-bold text-gray-900">12</p>
                  </div>
               </div>
            </div>
          </div>

          {/* Continue Learning */}
          <section className="mb-12">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              Continue Learning <PlayCircle className="h-5 w-5 text-primary-600" />
            </h2>
            <div className="bg-white rounded-[32px] p-8 border border-gray-100 shadow-sm flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
               <div className="absolute top-0 right-0 h-full w-1/4 bg-primary-50/50 -z-0 rounded-l-[50px] pointer-events-none"></div>
               <div className="w-full md:w-64 h-40 bg-gray-200 rounded-2xl overflow-hidden shrink-0 relative z-10">
                  <img src={enrolledCourses[0].thumbnail} alt="Course" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <PlayCircle className="h-12 w-12 text-white" />
                  </div>
               </div>
               <div className="flex-1 relative z-10">
                  <p className="text-xs font-bold text-primary-600 uppercase mb-2">Module 4: Global State Management</p>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{enrolledCourses[0].title}</h3>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex-1 bg-gray-100 h-2 rounded-full overflow-hidden">
                       <div className="bg-primary-600 h-full w-[65%]" />
                    </div>
                    <span className="text-sm font-bold text-gray-500 whitespace-nowrap">65% Complete</span>
                  </div>
                  <Link 
                    href={`/learn/${enrolledCourses[0].id}/l1`}
                    className="inline-flex items-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-primary-700 transition-all shadow-lg shadow-primary-100"
                  >
                    Resume Lesson <ChevronRight className="h-4 w-4" />
                  </Link>
               </div>
            </div>
          </section>

          {/* My Courses */}
          <section>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Registered Courses</h2>
              <Link href="/dashboard/my-courses" className="text-sm font-bold text-primary-600">View all</Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {enrolledCourses.map((course) => (
                <div key={course.id} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4 hover:shadow-md transition-all cursor-pointer">
                  <img src={course.thumbnail} className="h-20 w-20 rounded-xl object-cover" />
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 mb-1 truncate">{course.title}</h4>
                    <p className="text-xs text-gray-500 font-medium mb-3">{course.instructor}</p>
                    <div className="bg-gray-100 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-primary-600 h-full w-[40%]" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
