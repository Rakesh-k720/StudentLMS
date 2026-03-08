import Head from 'next/head';
import DashboardSidebar from '../../components/DashboardSidebar';
import { Award, Download, Share2, ExternalLink, Calendar, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Certificates() {
  const certs = [
    {
      id: 1,
      name: "Mastering React for Modern Web Development",
      issuedBy: "LMSPRO University",
      date: "March 15, 2024",
      idCode: "CERT-RX-9921",
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&auto=format&fit=crop&q=60"
    },
    {
      id: 2,
      name: "UI/UX Design Secrets for Developers",
      issuedBy: "Creative Design School",
      date: "Feb 10, 2024",
      idCode: "CERT-UI-4482",
      thumbnail: "https://images.unsplash.com/photo-1541461946746-820961793858?w=400&auto=format&fit=crop&q=60"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Head>
        <title>Certificates | LMSPRO</title>
      </Head>

      <DashboardSidebar />

      <main className="flex-1 p-6 md:p-12 overflow-y-auto">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-4xl font-black text-gray-900 mb-2 tracking-tight">Your Achievements</h1>
              <p className="text-gray-700 font-bold uppercase tracking-widest text-xs flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-500" /> Professional Credentials Verified
              </p>
            </div>
            <div className="bg-white px-6 py-4 rounded-[1.5rem] shadow-sm border border-gray-100 flex items-center gap-4">
               <div className="bg-primary-100 p-3 rounded-2xl">
                  <Award className="h-6 w-6 text-primary-600" />
               </div>
               <div>
                  <p className="text-2xl font-black text-gray-900">{certs.length}</p>
                  <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Total Earned</p>
               </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {certs.map((cert) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-[2.5rem] border border-gray-100 shadow-[0_15px_40px_rgba(0,0,0,0.03)] overflow-hidden group"
              >
                <div className="p-8 pb-4">
                  <div className="flex justify-between items-start mb-6">
                    <div className="bg-primary-50 p-3 rounded-2xl">
                      <Award className="h-6 w-6 text-primary-600" />
                    </div>
                    <button className="text-gray-600 hover:text-primary-600 transition-colors">
                      <Share2 className="h-5 w-5" />
                    </button>
                  </div>
                  
                  <h3 className="text-xl font-black text-gray-900 mb-2 leading-tight group-hover:text-primary-600 transition-colors">
                    {cert.name}
                  </h3>
                  <p className="text-gray-600 text-sm font-bold flex items-center gap-2 mb-8">
                    Issued by <span className="text-gray-900 underline decoration-primary-200">{cert.issuedBy}</span>
                  </p>

                  <div className="grid grid-cols-2 gap-4 mb-8">
                     <div className="bg-gray-50 p-4 rounded-2xl">
                        <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-1 flex items-center gap-1">
                          <Calendar className="h-3 w-3" /> Issue Date
                        </p>
                        <p className="text-sm font-bold text-gray-700">{cert.date}</p>
                     </div>
                     <div className="bg-gray-50 p-4 rounded-2xl">
                        <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-1">Cert. ID</p>
                        <p className="text-sm font-bold text-gray-700">{cert.idCode}</p>
                     </div>
                  </div>
                </div>

                <div className="px-8 pb-8 flex gap-3">
                  <button className="flex-1 bg-gray-900 text-white px-6 py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2 hover:bg-black transition-all shadow-lg shadow-gray-200 active:scale-95">
                    <Download className="h-4 w-4" /> Download PDF
                  </button>
                  <button className="p-4 bg-gray-50 rounded-2xl text-gray-600 hover:bg-primary-50 hover:text-primary-600 transition-all border border-transparent hover:border-primary-100 active:scale-95">
                    <ExternalLink className="h-5 w-5" />
                  </button>
                </div>
                
                {/* Decorative cert background effect */}
                <div className="h-1.5 w-full bg-gradient-to-r from-primary-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </motion.div>
            ))}

            {/* Empty Certification Slot */}
            <div className="rounded-[2.5rem] border-2 border-dashed border-gray-200 flex flex-col items-center justify-center p-12 text-center group cursor-pointer hover:border-primary-300 transition-all">
               <div className="bg-gray-100 p-5 rounded-3xl mb-6 group-hover:bg-primary-50 transition-colors">
                  <Award className="h-10 w-10 text-gray-300 group-hover:text-primary-400" />
               </div>
               <h3 className="font-bold text-gray-600 mb-2 group-hover:text-primary-600 transition-colors">Complete more courses</h3>
               <p className="text-xs text-gray-600 max-w-[200px] leading-relaxed">
                 Unlock professional certificates by completing 100% of your current courses.
               </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
