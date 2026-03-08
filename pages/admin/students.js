import Head from 'next/head';
import AdminSidebar from '../../components/AdminSidebar';
import { Search, Mail, MoreHorizontal, Filter, UserPlus } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AdminStudents() {
  const students = [
    { id: 1, name: "Alex Rivera", email: "alex@example.com", courses: 4, joined: "2 days ago", status: "Active" },
    { id: 2, name: "Sarah Johnson", email: "sarah@edu.com", courses: 12, joined: "1 week ago", status: "Active" },
    { id: 3, name: "Kevin Miller", email: "kevin@dev.io", courses: 2, joined: "3 hours ago", status: "Review" },
    { id: 4, name: "Emily Chen", email: "emily@design.com", courses: 8, joined: "1 month ago", status: "Active" },
    { id: 5, name: "Michael Ross", email: "mross@law.com", courses: 1, joined: "Just now", status: "New" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Head>
        <title>Student Management | Admin</title>
      </Head>

      <AdminSidebar />

      <main className="flex-1 p-8 md:p-12 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <div>
              <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">Students</h1>
              <p className="text-slate-600 font-bold uppercase tracking-widest text-[10px]">Total Registered: 12,450</p>
            </div>
            <button className="bg-primary-600 text-white px-8 py-4 rounded-2xl font-black shadow-2xl shadow-primary-200 flex items-center gap-2 hover:bg-primary-700 transition-all active:scale-95">
              <UserPlus className="h-5 w-5" /> Invite New Student
            </button>
          </div>

          <div className="bg-white p-4 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col md:flex-row items-center gap-4 mb-8">
             <div className="flex-1 relative w-full font-bold">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
                <input 
                  type="text" 
                  placeholder="Search by name, email or ID..." 
                  className="w-full pl-14 pr-6 py-4 bg-slate-50/50 rounded-2xl border-none focus:ring-4 focus:ring-primary-500/5 transition-all outline-none placeholder:text-slate-500"
                />
             </div>
             <button className="flex items-center gap-2 px-6 py-4 bg-slate-50 rounded-2xl text-slate-600 font-bold text-sm hover:bg-slate-100 transition-all">
                <Filter className="h-4 w-4" /> Filters
             </button>
          </div>

          <div className="bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.02)] border border-slate-100 overflow-hidden">
             <table className="w-full text-left">
                <thead>
                   <tr className="bg-slate-50/50 border-b border-slate-100 font-black text-[10px] uppercase tracking-widest text-slate-600">
                      <th className="px-8 py-5">Student</th>
                      <th className="px-8 py-5">Status</th>
                      <th className="px-8 py-5">Courses</th>
                      <th className="px-8 py-5">Joined</th>
                      <th className="px-8 py-5 text-right">Action</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                   {students.map((student) => (
                      <tr key={student.id} className="hover:bg-slate-50/50 transition-colors group">
                         <td className="px-8 py-6">
                            <div className="flex items-center gap-4">
                               <img src={`https://i.pravatar.cc/150?img=${student.id + 10}`} className="h-12 w-12 rounded-2xl shadow-sm border border-white" />
                               <div>
                                  <p className="font-black text-slate-900 group-hover:text-primary-600 transition-colors">{student.name}</p>
                                  <p className="text-xs font-medium text-slate-600">{student.email}</p>
                               </div>
                            </div>
                         </td>
                         <td className="px-8 py-6">
                            <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                               student.status === 'Active' ? 'bg-green-50 text-green-600 border-green-100' : 
                               student.status === 'New' ? 'bg-blue-50 text-blue-600 border-blue-100' : 
                               'bg-orange-50 text-orange-600 border-orange-100'
                            }`}>
                               {student.status}
                            </span>
                         </td>
                         <td className="px-8 py-6">
                            <p className="font-black text-slate-900">{student.courses}</p>
                            <p className="text-[10px] font-bold text-slate-600 uppercase tracking-tighter">Enrolled</p>
                         </td>
                         <td className="px-8 py-6 font-bold text-slate-600 text-sm">
                            {student.joined}
                         </td>
                         <td className="px-8 py-6 text-right">
                            <button className="p-3 hover:bg-white hover:shadow-lg rounded-xl transition-all text-slate-500 hover:text-primary-600">
                               <MoreHorizontal className="h-5 w-5" />
                            </button>
                         </td>
                      </tr>
                   ))}
                </tbody>
             </table>
          </div>
        </div>
      </main>
    </div>
  );
}
