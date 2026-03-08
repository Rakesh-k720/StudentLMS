import { Play, CheckCircle2, ChevronRight, Lock } from 'lucide-react';

export default function LessonSidebar({ course, activeLessonId, onLessonSelect }) {
  return (
    <div className="h-full bg-white border-l border-gray-200 flex flex-col">
      <div className="p-6 border-b border-gray-200 bg-gray-50">
        <h2 className="font-bold text-gray-900 mb-1">Course Content</h2>
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>{course.lessons.length} lessons</span>
          <span>45% Complete</span>
        </div>
        <div className="w-full bg-gray-200 h-1.5 rounded-full mt-3 overflow-hidden">
          <div className="bg-primary-600 h-full w-[45%] rounded-full"></div>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        {course.lessons.map((lesson, idx) => {
          const isActive = lesson.id === activeLessonId;
          const isLocked = idx > 2; // Demo: lock some lessons

          return (
            <div 
              key={lesson.id}
              onClick={() => !isLocked && onLessonSelect(lesson.id)}
              className={`flex items-start gap-4 p-4 border-b border-gray-100 cursor-pointer transition-colors ${
                isActive ? 'bg-primary-50 border-l-4 border-l-primary-600' : 'hover:bg-gray-50'
              } ${isLocked ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <div className={`mt-1 flex-shrink-0 ${isActive ? 'text-primary-600' : 'text-gray-400'}`}>
                {isLocked ? <Lock className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-bold truncate ${isActive ? 'text-primary-600' : 'text-gray-900'}`}>
                  {idx + 1}. {lesson.title}
                </p>
                <p className="text-xs text-gray-500 mt-1">{lesson.duration}</p>
              </div>
              {idx < 1 && (
                <CheckCircle2 className="h-4 w-4 text-green-500" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
