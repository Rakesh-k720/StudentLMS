import Head from 'next/head';
import DashboardSidebar from '../../components/DashboardSidebar';
import { User, Mail, Shield, Bell, Camera, ChevronRight, Save } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Profile() {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Head>
        <title>Student Profile | LMSPRO</title>
      </Head>

      <DashboardSidebar />

      <main className="flex-1 p-6 md:p-12 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Account Settings</h1>
            <p className="text-gray-700 font-medium">Manage your personal information, security, and preferences.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Navigation / Side Sections */}
            <div className="lg:col-span-1 space-y-2">
              {[
                { label: 'Public Profile', icon: User, active: true },
                { label: 'Security', icon: Shield },
                { label: 'Notifications', icon: Bell },
              ].map((item) => (
                <button
                  key={item.label}
                  className={`w-full flex items-center justify-between px-6 py-4 rounded-2xl font-bold text-sm transition-all ${
                    item.active 
                    ? 'bg-white text-primary-600 shadow-sm border border-gray-100' 
                    : 'text-gray-700 hover:bg-white hover:text-gray-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="h-5 w-5" />
                    {item.label}
                  </div>
                  {item.active && <ChevronRight className="h-4 w-4" />}
                </button>
              ))}
            </div>

            {/* Main Content Card */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-[2.5rem] shadow-[0_15px_40px_rgba(0,0,0,0.03)] border border-gray-100 overflow-hidden">
                <div className="h-32 bg-gradient-to-r from-primary-600 to-indigo-600 relative">
                   <div className="absolute -bottom-12 left-10">
                      <div className="relative group">
                        <img 
                          src="https://i.pravatar.cc/150?img=12" 
                          alt="Profile" 
                          className="h-24 w-24 rounded-3xl object-cover border-4 border-white shadow-xl"
                        />
                        <button className="absolute inset-0 bg-black/40 rounded-3xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                           <Camera className="h-6 w-6 text-white" />
                        </button>
                      </div>
                   </div>
                </div>

                <div className="pt-16 p-10 pb-12">
                   <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-gray-700 ml-1 uppercase tracking-wider text-[11px]">Full Name</label>
                          <input
                            type="text"
                            defaultValue="Alex Rivera"
                            className="w-full px-5 py-4 rounded-2xl border-2 border-gray-50 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-500/5 focus:border-primary-500 transition-all font-bold text-gray-900"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-gray-700 ml-1 uppercase tracking-wider text-[11px]">Email Address</label>
                          <input
                            type="email"
                            defaultValue="alex.rivera@example.com"
                            className="w-full px-5 py-4 rounded-2xl border-2 border-gray-50 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-500/5 focus:border-primary-500 transition-all font-bold text-gray-900"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700 ml-1 uppercase tracking-wider text-[11px]">Professional Bio</label>
                        <textarea
                          rows="4"
                          placeholder="Tell us a bit about yourself..."
                          defaultValue="Full stack developer passionate about creating beautiful and functional user experiences. Always learning, always exploring."
                          className="w-full px-5 py-4 rounded-2xl border-2 border-gray-50 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-500/5 focus:border-primary-500 transition-all font-bold text-gray-900 resize-none"
                        ></textarea>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-gray-700 ml-1 uppercase tracking-wider text-[11px]">Location</label>
                          <input
                            type="text"
                            defaultValue="San Francisco, CA"
                            className="w-full px-5 py-4 rounded-2xl border-2 border-gray-50 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-500/5 focus:border-primary-500 transition-all font-bold text-gray-900"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-gray-700 ml-1 uppercase tracking-wider text-[11px]">Job Title</label>
                          <input
                            type="text"
                            defaultValue="Senior Frontend Engineer"
                            className="w-full px-5 py-4 rounded-2xl border-2 border-gray-50 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-500/5 focus:border-primary-500 transition-all font-bold text-gray-900"
                          />
                        </div>
                      </div>

                      <hr className="border-gray-50" />

                      <div className="flex justify-end gap-4">
                        <button className="px-8 py-4 rounded-xl font-bold text-gray-500 hover:bg-gray-50 transition-all">
                           Cancel
                        </button>
                        <button className="bg-primary-600 text-white px-10 py-4 rounded-2xl font-black shadow-lg shadow-primary-200 flex items-center gap-2 hover:bg-primary-700 transition-all">
                           <Save className="h-5 w-5" /> Save Changes
                        </button>
                      </div>
                   </form>
                </div>
              </div>

              {/* Danger Zone */}
              <div className="mt-8 bg-red-50 p-8 rounded-[2.5rem] border border-red-100">
                 <h4 className="text-red-900 font-bold mb-2">Danger Zone</h4>
                 <p className="text-red-700/70 text-sm font-medium mb-6">Once you delete your account, there is no going back. All your data will be permanently removed.</p>
                 <button className="bg-white text-red-600 border border-red-200 px-6 py-3 rounded-xl font-bold text-sm hover:bg-red-600 hover:text-white transition-all">
                    Delete Account
                 </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
