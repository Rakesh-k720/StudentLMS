import Head from 'next/head';
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import { ArrowLeft, Save, Plus, Video, FileText, Trash2, Edit3, CheckCircle2, CloudUpload, Play, X } from 'lucide-react';
import coursesData from '../../../data/courses.json';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export default function ManageCourse() {
  const router = useRouter();
  const { id } = router.query;
  const [course, setCourse] = useState(null);
  const [items, setItems] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [formData, setFormData] = useState({ title: '', videoUrl: '', type: 'lecture' });

  useEffect(() => {
    if (id) {
      const found = coursesData.find(c => c.id === id);
      if (found) {
        setCourse(found);
        setItems(found.lessons.map(l => ({ ...l, type: 'lecture' })));
      }
    }
  }, [id]);

  const handleAddItem = () => {
    setEditItem(null);
    setFormData({ title: '', videoUrl: '', type: 'lecture' });
    setShowModal(true);
  };

  const handleEditItem = (item) => {
    setEditItem(item);
    setFormData({ title: item.title, videoUrl: item.videoUrl || '', type: item.type });
    setShowModal(true);
  };

  const handleSave = () => {
    if (editItem) {
      setItems(items.map(i => i.id === editItem.id ? { ...i, ...formData } : i));
    } else {
      setItems([...items, { ...formData, id: `l${items.length + 1}` }]);
    }
    setShowModal(false);
  };

  const handleDelete = (itemId) => {
    setItems(items.filter(i => i.id !== itemId));
  };

  if (!course) return <div className="p-20 text-center font-bold text-gray-400">Loading course management...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12 relative">
      <Head>
        <title>Manage Content | {course.title} | LMSPRO</title>
      </Head>

      <div className="max-w-4xl mx-auto">
        {/* Header Navigation */}
        <div className="flex items-center justify-between mb-10">
           <Link href="/admin/courses" className="flex items-center gap-2 group">
              <div className="bg-white p-2.5 rounded-xl border border-gray-100 shadow-sm group-hover:bg-gray-900 group-hover:text-white transition-all">
                <ArrowLeft className="h-5 w-5" />
              </div>
              <span className="text-sm font-black text-gray-400 group-hover:text-gray-900 transition-colors">Course List</span>
           </Link>
           <button className="bg-green-600 text-white px-8 py-4 rounded-2xl font-black shadow-xl shadow-green-100 flex items-center gap-2 hover:bg-green-700 transition-all active:scale-95">
              <Save className="h-5 w-5" /> Publish Changes
           </button>
        </div>

        {/* Course Summary Card */}
        <div className="bg-gray-900 rounded-[3rem] p-10 text-white flex flex-col md:flex-row items-center gap-10 mb-12 shadow-2xl shadow-gray-200 overflow-hidden relative">
           <div className="absolute top-0 right-0 w-64 h-64 bg-primary-600/10 rounded-full -mr-32 -mt-32 blur-[100px]"></div>
           <img src={course.thumbnail} className="h-32 w-48 rounded-2xl object-cover border-4 border-white/10 shrink-0" />
           <div className="relative z-10">
              <p className="text-[10px] font-black uppercase tracking-[3px] text-primary-400 mb-2">Content Management</p>
              <h1 className="text-3xl font-black mb-1">{course.title}</h1>
              <p className="text-gray-400 text-sm font-bold flex items-center gap-4">
                 <span>Instructor: {course.instructor}</span>
                 <span className="h-1 w-1 bg-gray-600 rounded-full"></span>
                 <span>ID: {course.id}</span>
              </p>
           </div>
        </div>

        {/* Content Management Section */}
        <div className="space-y-6">
           <div className="flex items-center justify-between px-4">
              <h2 className="text-xl font-black text-gray-900 uppercase tracking-widest text-xs">Curriculum (Lectures & Notes)</h2>
              <button 
                onClick={handleAddItem}
                className="text-primary-600 font-extrabold flex items-center gap-2 text-sm hover:underline"
              >
                 <Plus className="h-5 w-5" /> New Lecture
              </button>
           </div>

           <div className="space-y-4">
              {items.map((item, idx) => (
                <motion.div 
                  layout
                  key={item.id}
                  className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-[0_10px_30px_rgba(0,0,0,0.02)] flex items-center gap-6 group"
                >
                   <div className="bg-gray-50 h-14 w-14 rounded-2xl flex items-center justify-center shrink-0 border border-gray-100 group-hover:bg-primary-50 transition-colors">
                      {item.type === 'lecture' ? <Video className="h-6 w-6 text-primary-600" /> : <FileText className="h-6 w-6 text-orange-600" />}
                   </div>
                   <div className="flex-1">
                      <h4 className="font-extrabold text-gray-900 group-hover:text-primary-600 transition-colors">{item.title}</h4>
                      <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-1">
                        {item.type === 'lecture' ? 'Video Lecture' : 'Downloadable Resource'}
                      </p>
                   </div>
                   <div className="flex gap-2">
                      <button 
                        onClick={() => handleEditItem(item)}
                        className="p-3 bg-gray-50 text-gray-400 rounded-xl hover:bg-gray-900 hover:text-white transition-all border border-gray-100"
                      >
                         <Edit3 className="h-4.5 w-4.5" />
                      </button>
                      <button 
                        onClick={() => handleDelete(item.id)}
                        className="p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all border border-red-100"
                      >
                         <Trash2 className="h-4.5 w-4.5" />
                      </button>
                   </div>
                </motion.div>
              ))}
           </div>

           {/* Add Notes Section */}
           <div className="pt-10">
              <button className="w-full h-32 rounded-[2.5rem] border-4 border-dashed border-gray-200 flex flex-col items-center justify-center p-8 group hover:border-orange-200 transition-all">
                  <CloudUpload className="h-8 w-8 text-gray-300 group-hover:text-orange-400 mb-2 transition-transform group-hover:-translate-y-1" />
                  <p className="font-bold text-gray-400 group-hover:text-orange-600 transition-colors">Upload Additional Notes or PDF Resources</p>
              </button>
           </div>
        </div>
      </div>

      {/* Modal for Add/Edit */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-6">
             <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               exit={{ opacity: 0, scale: 0.95 }}
               className="bg-white w-full max-w-lg rounded-[3rem] shadow-2xl overflow-hidden"
             >
                <div className="p-10">
                   <div className="flex justify-between items-center mb-10">
                      <h3 className="text-2xl font-black text-gray-900">{editItem ? 'Edit Lecture' : 'Add New Lecture'}</h3>
                      <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-900 transition-colors">
                         <X className="h-6 w-6" />
                      </button>
                   </div>

                   <div className="space-y-6">
                      <div className="space-y-2">
                         <label className="text-[10px] font-black uppercase text-gray-400 ml-1">Lecture Title</label>
                         <input 
                           type="text" 
                           value={formData.title}
                           onChange={(e) => setFormData({...formData, title: e.target.value})}
                           placeholder="e.g. Introduction to CSS Grid"
                           className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-primary-500 focus:bg-white focus:outline-none font-bold text-gray-900 transition-all shadow-sm"
                         />
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-black uppercase text-gray-400 ml-1">Video URL (YouTube/Vimeo)</label>
                         <div className="relative">
                            <Play className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-300" />
                            <input 
                              type="text" 
                              value={formData.videoUrl}
                              onChange={(e) => setFormData({...formData, videoUrl: e.target.value})}
                              placeholder="https://youtube.com/..."
                              className="w-full pl-14 pr-6 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-primary-500 focus:bg-white focus:outline-none font-bold text-gray-900 transition-all shadow-sm"
                            />
                         </div>
                      </div>
                      
                      <div className="pt-4 flex gap-4">
                         <button 
                           onClick={() => setShowModal(false)}
                           className="flex-1 px-8 py-4 bg-gray-100 text-gray-500 rounded-2xl font-black hover:bg-gray-200 transition-all"
                         >
                            Cancel
                         </button>
                         <button 
                           onClick={handleSave}
                           className="flex-[2] px-8 py-4 bg-primary-600 text-white rounded-2xl font-black hover:bg-primary-700 transition-all shadow-xl shadow-primary-100"
                         >
                            {editItem ? 'Update Lecture' : 'Add to Curriculum'}
                         </button>
                      </div>
                   </div>
                </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .h-4\.5 { height: 1.125rem; }
        .w-4\.5 { width: 1.125rem; }
      `}</style>
    </div>
  );
}
