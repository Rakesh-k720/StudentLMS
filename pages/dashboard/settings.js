import Head from 'next/head';
import DashboardSidebar from '../../components/DashboardSidebar';
import { Settings, Bell, Lock, Eye, Globe, CreditCard, ChevronRight, ToggleLeft as Toggle } from 'lucide-react';
import { useState } from 'react';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('General');

  const settingsTabs = [
    { label: 'General', icon: Settings },
    { label: 'Security', icon: Lock },
    { label: 'Notifications', icon: Bell },
    { label: 'Billing', icon: CreditCard },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Head>
        <title>Settings | LMSPRO</title>
      </Head>

      <DashboardSidebar />

      <main className="flex-1 p-6 md:p-12 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10 text-center md:text-left">
            <h1 className="text-3xl font-black text-gray-900 mb-2 tracking-tight">Settings & Privacy</h1>
            <p className="text-gray-700 font-bold">Control your experience and manage your data.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Tabs Navigation */}
            <div className="lg:col-span-1 space-y-2">
              {settingsTabs.map((tab) => (
                <button
                  key={tab.label}
                  onClick={() => setActiveTab(tab.label)}
                  className={`w-full flex items-center gap-3 px-6 py-4 rounded-[1.25rem] font-black text-sm transition-all ${
                    activeTab === tab.label 
                    ? 'bg-primary-600 text-white shadow-xl shadow-primary-200' 
                    : 'text-gray-700 hover:bg-white hover:text-gray-900 border border-transparent'
                  }`}
                >
                  <tab.icon className="h-5 w-5" />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Content Area */}
            <div className="lg:col-span-3 space-y-6">
              <div className="bg-white rounded-[2.5rem] p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.03)] border border-gray-100">
                <h3 className="text-2xl font-black text-gray-900 mb-8 border-b border-gray-50 pb-6">{activeTab} Settings</h3>

                {activeTab === 'General' && (
                  <div className="space-y-8">
                    <div className="flex items-center justify-between p-4 rounded-3xl hover:bg-gray-50/50 transition-colors group">
                       <div className="flex items-center gap-4">
                          <div className="bg-blue-100 p-3 rounded-2xl group-hover:scale-110 transition-transform">
                             <Globe className="h-6 w-6 text-blue-600" />
                          </div>
                          <div>
                             <h4 className="font-bold text-gray-900">Language</h4>
                             <p className="text-sm text-gray-400 font-medium">Choose your preferred language</p>
                          </div>
                       </div>
                       <select className="bg-gray-50 border-none rounded-xl px-4 py-2 font-bold text-sm focus:ring-2 focus:ring-primary-500">
                          <option>English (US)</option>
                          <option>Hindi</option>
                          <option>Spanish</option>
                       </select>
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-3xl hover:bg-gray-50/50 transition-colors group">
                       <div className="flex items-center gap-4">
                          <div className="bg-purple-100 p-3 rounded-2xl group-hover:scale-110 transition-transform">
                             <Eye className="h-6 w-6 text-purple-600" />
                          </div>
                          <div>
                             <h4 className="font-bold text-gray-900">Appearance</h4>
                             <p className="text-sm text-gray-400 font-medium">Customize your interface theme</p>
                          </div>
                       </div>
                       <div className="flex bg-gray-100 p-1 rounded-xl">
                          <button className="px-4 py-1.5 rounded-lg text-xs font-black bg-white shadow-sm text-primary-600">Light</button>
                          <button className="px-4 py-1.5 rounded-lg text-xs font-black text-gray-500">Dark</button>
                       </div>
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-3xl hover:bg-gray-50/50 transition-colors group font-black uppercase tracking-widest text-[10px] text-primary-600 pt-10">
                       Account Management
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-3xl hover:bg-gray-50/50 transition-colors group">
                       <div className="flex items-center gap-4">
                          <div className="bg-orange-100 p-3 rounded-2xl group-hover:scale-110 transition-transform">
                             <Bell className="h-6 w-6 text-orange-600" />
                          </div>
                          <div>
                             <h4 className="font-bold text-gray-900">Email Updates</h4>
                             <p className="text-sm text-gray-600 font-bold">Receive marketing emails and newsletters</p>
                          </div>
                       </div>
                       <div className="h-6 w-11 bg-primary-600 rounded-full relative cursor-pointer ring-4 ring-primary-100">
                          <div className="absolute right-1 top-1 h-4 w-4 bg-white rounded-full"></div>
                       </div>
                    </div>
                  </div>
                )}

                {activeTab === 'Security' && (
                  <div className="space-y-8">
                     <div className="bg-gray-50 p-6 rounded-[2rem] border border-gray-100">
                        <h4 className="font-bold text-gray-900 mb-4">Update Password</h4>
                        <div className="space-y-4">
                           <input type="password" placeholder="Current Password" className="w-full px-5 py-4 rounded-2xl border-2 border-white focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-500/5 transition-all text-sm font-bold" />
                           <input type="password" placeholder="New Password" className="w-full px-5 py-4 rounded-2xl border-2 border-white focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-500/5 transition-all text-sm font-bold" />
                           <button className="w-fit bg-primary-600 text-white px-8 py-4 rounded-2xl font-black hover:bg-primary-700 transition-all shadow-lg shadow-primary-200">
                              Change Password
                           </button>
                        </div>
                     </div>
                  </div>
                )}
                
                {activeTab !== 'General' && activeTab !== 'Security' && (
                  <div className="py-20 text-center">
                    <p className="text-gray-400 font-bold tracking-widest uppercase text-xs">Section Coming Soon...</p>
                  </div>
                )}
              </div>

              <div className="bg-indigo-600 rounded-[2.5rem] p-10 text-white relative overflow-hidden group cursor-pointer shadow-2xl shadow-indigo-200">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700"></div>
                 <h3 className="text-2xl font-black mb-2">Need Help?</h3>
                 <p className="text-indigo-100 font-medium mb-6">Our support team is available 24/7 to assist you with any questions or issues.</p>
                 <button className="bg-white text-indigo-600 px-8 py-3.5 rounded-2xl font-black shadow-lg hover:shadow-xl transition-all active:scale-95">
                    Contact Support
                 </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
