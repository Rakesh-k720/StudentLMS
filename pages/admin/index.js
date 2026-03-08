import Head from 'next/head';
import AdminSidebar from '../../components/AdminSidebar';
import { BookOpen, Users, DollarSign, Star, TrendingUp, Search, MoreHorizontal, Edit3, Trash2, Plus } from 'lucide-react';
import coursesData from '../../data/courses.json';
import Link from 'next/link';
import { useState } from 'react';

export default function AdminDashboard() {
  const [courses, setCourses] = useState(coursesData);

  const stats = [
    { label: 'Total Revenue', value: '$45,280', icon: DollarSign, color: 'text-green-600', bg: 'bg-green-100' },
    { label: 'Total Students', value: '12,450', icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Active Courses', value: coursesData.length.toString(), icon: BookOpen, color: 'text-purple-600', bg: 'bg-purple-100' },
    { label: 'Avg. Rating', value: '4.8', icon: Star, color: 'text-orange-600', bg: 'bg-orange-100' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Head>
        <title>Admin Dashboard | LMSPRO</title>
      </Head>

      <AdminSidebar />

      {/* Main Admin Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-10">
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <button className="bg-primary-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-primary-700 transition-all shadow-lg shadow-primary-100">
              <Plus className="h-5 w-5" /> Add New Course
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                 <div className={`${stat.bg} ${stat.color} h-12 w-12 rounded-xl flex items-center justify-center mb-4`}>
                    <stat.icon className="h-6 w-6" />
                 </div>
                 <p className="text-sm font-bold text-gray-600 uppercase tracking-wider mb-1">{stat.label}</p>
                 <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Courses Table */}
          <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden">
             <div className="p-6 border-b border-gray-50 flex justify-between items-center">
                <h3 className="text-xl font-bold text-gray-900">Recent Courses</h3>
                <div className="relative">
                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-600" />
                   <input 
                     type="text" 
                     placeholder="Search courses..." 
                     className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" 
                   />
                </div>
             </div>
             
             <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50/50">
                    <tr>
                      <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider">Course</th>
                      <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider">Instructor</th>
                      <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider">Price</th>
                      <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider">Students</th>
                      <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {courses.map((course) => (
                      <tr key={course.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <img src={course.thumbnail} className="h-10 w-10 rounded-lg object-cover" />
                            <span className="font-bold text-gray-900 text-sm line-clamp-1">{course.title}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600 font-medium">{course.instructor}</td>
                        <td className="px-6 py-4 text-sm font-bold text-gray-900">${course.price}</td>
                        <td className="px-6 py-4 text-sm text-gray-600 font-medium">{course.students.toLocaleString()}</td>
                        <td className="px-6 py-4 text-right">
                           <div className="flex justify-end gap-2">
                             <button className="p-2 text-gray-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all">
                                <Edit3 className="h-4 w-4" />
                             </button>
                             <button className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all">
                                <Trash2 className="h-4 w-4" />
                             </button>
                           </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
             </div>
          </div>
        </div>
      </main>
    </div>
  );
}
