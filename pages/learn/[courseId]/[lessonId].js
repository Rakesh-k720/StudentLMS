import { useRouter } from 'next/router';
import Head from 'next/head';
import { useState } from 'react';
import { ChevronLeft, ChevronRight, Menu, MessageSquare, FileText, HelpCircle, Star } from 'lucide-react';
import VideoPlayer from '../../../components/VideoPlayer';
import LessonSidebar from '../../../components/LessonSidebar';
import coursesData from '../../../data/courses.json';
import Link from 'next/link';

export default function LearnPage() {
  const router = useRouter();
  const { courseId, lessonId } = router.query;
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const course = coursesData.find(c => c.id === parseInt(courseId));
  const activeLesson = course?.lessons.find(l => l.id === lessonId) || course?.lessons[0];

  if (!course) return null;

  const activeIndex = course.lessons.findIndex(l => l.id === lessonId);
  const nextLesson = course.lessons[activeIndex + 1];
  const prevLesson = course.lessons[activeIndex - 1];

  return (
    <div className="h-screen flex flex-col bg-gray-900">
      <Head>
        <title>{activeLesson?.title} | Learning | LMSPRO</title>
      </Head>

      {/* Top Navbar */}
      <header className="h-16 bg-gray-900 border-b border-gray-800 flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-xl font-bold text-white">
            LMS<span className="text-primary-500">PRO</span>
          </Link>
          <div className="h-8 w-px bg-gray-800 hidden md:block"></div>
          <p className="text-gray-600 text-sm font-bold hidden md:block truncate max-w-sm">
            {course.title}
          </p>
        </div>
        <div className="flex items-center gap-4">
           <Link href="/dashboard" className="text-sm text-gray-500 hover:text-white font-bold">My Dashboard</Link>
           <button className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-sm font-bold transition-all border border-white/10">
              Leave Review
           </button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Video Area */}
        <div className="flex-1 overflow-y-auto bg-black flex flex-col">
          <div className="max-w-5xl mx-auto w-full p-0 md:p-12 flex-1">
             <VideoPlayer videoUrl={activeLesson?.videoUrl} />
             
             <div className="mt-8 p-6 md:p-0">
                <div className="flex justify-between items-start mb-8">
                  <h1 className="text-2xl font-bold text-white mb-2">{activeLesson?.title}</h1>
                  <div className="flex items-center gap-2">
                    <button 
                      disabled={!prevLesson}
                      onClick={() => router.push(`/learn/${courseId}/${prevLesson.id}`)}
                      className="p-3 bg-gray-800 rounded-lg text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-700 transition-all border border-gray-700"
                    >
                      <ChevronLeft className="h-6 w-6" />
                    </button>
                    <button 
                      disabled={!nextLesson}
                      onClick={() => router.push(`/learn/${courseId}/${nextLesson.id}`)}
                      className="flex items-center gap-2 px-6 py-3 bg-primary-600 rounded-lg text-white font-bold hover:bg-primary-700 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      Next Lesson <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-8 border-b border-gray-800 mb-8">
                  {['Overview', 'Notes', 'Resources', 'Q&A'].map((tab, i) => (
                    <button 
                      key={tab} 
                      className={`pb-4 text-sm font-bold transition-all relative ${i === 0 ? 'text-primary-500' : 'text-gray-500 hover:text-gray-300'}`}
                    >
                      {tab}
                      {i === 0 && <div className="absolute bottom-0 left-0 w-full h-1 bg-primary-600 rounded-t-full"></div>}
                    </button>
                  ))}
                </div>

                <div className="text-gray-400 leading-relaxed max-w-3xl pb-12">
                   <p className="mb-4">
                     In this lesson, we cover the core concepts behind {activeLesson?.title}. We'll look at why this is important for your development career and how to implement it using best practices.
                   </p>
                   <p>
                     Make sure to download the resources attached to this lesson and follow along with the code samples provided in the repository.
                   </p>
                </div>
             </div>
          </div>
        </div>

        {/* Right: Sidebar */}
        <div className={`w-96 hidden lg:block transition-all duration-300 ${sidebarOpen ? 'mr-0' : '-mr-96'}`}>
           <LessonSidebar 
             course={course} 
             activeLessonId={lessonId} 
             onLessonSelect={(id) => router.push(`/learn/${courseId}/${id}`)} 
           />
        </div>
      </div>
    </div>
  );
}
