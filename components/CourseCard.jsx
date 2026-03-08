import Link from 'next/link';
import { Star, Users, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CourseCard({ course }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl overflow-hidden border border-gray-100 course-card-shadow transition-all group"
    >
      <Link href={`/course/${course.id}`}>
        <div className="relative h-48 overflow-hidden">
          <img 
            src={course.thumbnail} 
            alt={course.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-primary-600 uppercase tracking-wider">
            {course.category}
          </div>
        </div>
        
        <div className="p-5 text-left">
          <div className="flex items-center gap-1 mb-2">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-bold text-gray-700">{course.rating}</span>
            <span className="text-xs text-gray-500 font-medium">({course.students.toLocaleString()} students)</span>
          </div>
          
          <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 h-14 group-hover:text-primary-600 transition-colors">
            {course.title}
          </h3>
          
          <p className="text-sm text-gray-500 font-medium mb-4">
            {course.instructor}
          </p>
          
          <div className="flex justify-between items-center pt-4 border-t border-gray-50">
            <div className="text-xl font-bold text-gray-900">
              ${course.price}
            </div>
            <div className="flex items-center gap-1 text-primary-600 font-bold text-sm">
              Enroll Now <ArrowRight className="h-4 w-4" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
