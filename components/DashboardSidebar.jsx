import { LayoutDashboard, BookOpen, User, Settings, LogOut, Award, Clock } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/router';

export default function DashboardSidebar() {
  const router = useRouter();

  const menuItems = [
    { title: 'Overview', icon: LayoutDashboard, path: '/dashboard' },
    { title: 'My Courses', icon: BookOpen, path: '/dashboard/my-courses' },
    { title: 'Profile', icon: User, path: '/dashboard/profile' },
    { title: 'Certificates', icon: Award, path: '/dashboard/certs' },
    { title: 'Settings', icon: Settings, path: '/dashboard/settings' },
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen sticky top-0 flex flex-col p-6">
      <Link href="/" className="text-2xl font-bold text-primary-600 mb-10 block">
        LMS<span className="text-gray-900">PRO</span>
      </Link>
      
      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => {
          const isActive = router.pathname === item.path;
          return (
            <Link 
              key={item.title} 
              href={item.path}
              className={`flex items-center gap-4 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                isActive 
                ? 'bg-primary-50 text-primary-600' 
                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <item.icon className="h-5 w-5" />
              {item.title}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-6 border-t border-gray-100">
        <button className="flex items-center gap-4 px-4 py-3 rounded-xl font-bold text-sm text-red-500 hover:bg-red-50 w-full transition-all text-left">
          <LogOut className="h-5 w-5" />
          Logout
        </button>
      </div>
    </div>
  );
}
