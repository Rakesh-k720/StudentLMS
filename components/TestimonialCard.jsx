import { Quote } from 'lucide-react';

export default function TestimonialCard({ testimonial }) {
  return (
    <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden">
      <Quote className="absolute top-4 right-4 h-12 w-12 text-gray-50 -scale-x-100" />
      <div className="relative z-10">
        <p className="text-gray-600 italic mb-6 leading-relaxed">
          "{testimonial.content}"
        </p>
        <div className="flex items-center gap-4">
          <img 
            src={testimonial.avatar} 
            alt={testimonial.name}
            className="h-12 w-12 rounded-full object-cover border-2 border-primary-50"
          />
          <div>
            <h4 className="text-sm font-bold text-gray-900">{testimonial.name}</h4>
            <p className="text-xs text-gray-500 font-medium">{testimonial.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
