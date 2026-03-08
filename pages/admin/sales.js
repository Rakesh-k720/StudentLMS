import Head from 'next/head';
import AdminSidebar from '../../components/AdminSidebar';
import { DollarSign, TrendingUp, CreditCard, ArrowUpRight, Search, Download, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AdminSales() {
  const transactions = [
    { id: 1, student: "Alex Rivera", course: "Mastering React", amount: "$89.99", date: "Today, 12:45 PM", status: "Success" },
    { id: 2, student: "Sarah Johnson", course: "UI/UX Secrets", amount: "$74.99", date: "Today, 10:20 AM", status: "Success" },
    { id: 3, student: "Kevin Miller", course: "Next.js Masterclass", amount: "$99.99", date: "Yesterday", status: "Success" },
    { id: 4, student: "Emily Chen", course: "Digital Marketing", amount: "$59.99", date: "Yesterday", status: "Refunded" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Head>
        <title>Sales & Revenue | Admin</title>
      </Head>

      <AdminSidebar />

      <main className="flex-1 p-8 md:p-12 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
              <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">Sales & Revenue</h1>
              <p className="text-slate-600 font-bold uppercase tracking-widest text-[10px]">Financial overview for March 2024</p>
            </div>
            <div className="flex gap-3">
               <button className="bg-white text-slate-700 px-6 py-4 rounded-2xl font-bold shadow-sm border border-slate-100 flex items-center gap-2 hover:bg-slate-50 transition-all">
                 <Calendar className="h-5 w-5" /> Last 30 Days
               </button>
               <button className="bg-primary-600 text-white px-8 py-4 rounded-2xl font-black shadow-2xl shadow-primary-200 flex items-center gap-2 hover:bg-primary-700 transition-all active:scale-95">
                 <Download className="h-5 w-5" /> Export Report
               </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
             {[
               { label: 'Total Revenue', value: '$45,280.40', trend: '+12.5%', icon: DollarSign, color: 'text-green-600', bg: 'bg-green-600' },
               { label: 'Average Order', value: '$72.20', trend: '+5.2%', icon: TrendingUp, color: 'text-primary-600', bg: 'bg-primary-600' },
               { label: 'Active Subscriptions', value: '1,245', trend: '+14%', icon: CreditCard, color: 'text-indigo-600', bg: 'bg-indigo-600' },
             ].map((stat, i) => (
                <div key={i} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 relative overflow-hidden group">
                   <div className={`${stat.bg} h-1 w-full absolute top-0 left-0`}></div>
                   <div className="flex justify-between items-start mb-6">
                      <div className={`${stat.bg}/10 p-3 rounded-2xl`}>
                         <stat.icon className={`h-6 w-6 ${stat.color}`} />
                      </div>
                      <span className="bg-green-50 text-green-600 px-3 py-1 rounded-full text-[10px] font-black tracking-widest">
                         {stat.trend}
                      </span>
                   </div>
                   <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-1">{stat.label}</p>
                   <p className="text-3xl font-black text-slate-900">{stat.value}</p>
                </div>
             ))}
          </div>

          <div className="bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.02)] border border-slate-100 overflow-hidden">
             <div className="px-10 py-8 border-b border-slate-50 flex justify-between items-center">
                <h3 className="text-xl font-extrabold text-slate-900">Recent Transactions</h3>
                <div className="relative">
                   <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                   <input type="text" placeholder="Search sales..." className="pl-10 pr-4 py-2.5 bg-slate-50 border-none rounded-xl text-xs font-bold w-48 focus:ring-2 focus:ring-primary-500 placeholder:text-slate-500" />
                </div>
             </div>
             <table className="w-full text-left">
                <tbody className="divide-y divide-slate-50">
                    {transactions.map((tx) => (
                       <tr key={tx.id} className="hover:bg-slate-50/50 transition-colors group">
                          <td className="px-10 py-6">
                             <p className="font-black text-slate-900 group-hover:text-primary-600 transition-colors">{tx.student}</p>
                             <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">{tx.course}</p>
                          </td>
                          <td className="px-10 py-6 font-black text-slate-900">
                             {tx.amount}
                          </td>
                          <td className="px-10 py-6 text-sm font-bold text-slate-600">
                             {tx.date}
                          </td>
                          <td className="px-10 py-6">
                             <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                                tx.status === 'Success' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-red-50 text-red-600 border-red-100'
                             }`}>
                                {tx.status}
                             </span>
                          </td>
                          <td className="px-10 py-6 text-right">
                             <ArrowUpRight className="h-5 w-5 text-slate-500 group-hover:text-primary-600 transition-all cursor-pointer" />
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
