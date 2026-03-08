import { motion } from 'framer-motion';

export default function InstructorCard({ instructor }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="text-center group"
    >
      <div className="relative mb-6 inline-block">
        <div className="absolute inset-0 bg-primary-100 rounded-full scale-110 group-hover:scale-125 transition-transform duration-500 opacity-50"></div>
        <img 
          src={instructor.avatar} 
          alt={instructor.name}
          className="relative z-10 h-32 w-32 rounded-full object-cover border-4 border-white shadow-lg shadow-primary-200"
        />
      </div>
      <h3 className="text-lg font-bold text-gray-900 mb-1">{instructor.name}</h3>
      <p className="text-sm font-semibold text-primary-600 mb-3">{instructor.role}</p>
      <p className="text-xs text-gray-500 px-4 leading-relaxed line-clamp-2">
        {instructor.bio}
      </p>
    </motion.div>
  );
}
