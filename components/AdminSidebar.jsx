import Link from 'next/link';
import { useRouter } from 'next/router';
import { LayoutDashboard, BookOpen, Users, DollarSign, LogOut } from 'lucide-react';

export default function AdminSidebar() {
  const router = useRouter();
  const currentPath = router.pathname;

  const menuItems = [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/admin' },
    { label: 'Managed Courses', icon: BookOpen, href: '/admin/courses' },
    { label: 'Students', icon: Users, href: '/admin/students' },
    { label: 'Sales & Revenue', icon: DollarSign, href: '/admin/sales' },
  ];

  return (
    <aside className="w-72 bg-[#0f172a] border-r border-slate-800 flex flex-col hidden lg:flex h-screen sticky top-0">
      <div className="p-8">
        <Link href="/" className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
          <div className="bg-primary-600 p-1.5 rounded-lg">
             <div className="h-5 w-5 border-4 border-white rounded-full"></div>
          </div>
          LMS<span className="text-slate-500 font-medium">ADMIN</span>
        </Link>
      </div>

      <nav className="flex-1 px-6 space-y-1.5 mt-4">
        {menuItems.map((item) => {
          const isActive = currentPath === item.href;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3.5 px-6 py-4 rounded-2xl font-bold text-[13px] transition-all duration-300 ${
                isActive 
                ? 'bg-primary-600 text-white shadow-2xl shadow-primary-500/30 translate-x-1' 
                : 'text-slate-500 hover:bg-slate-800/50 hover:text-white'
              }`}
            >
              <item.icon className={`h-5 w-5 transition-transform duration-300 ${isActive ? 'scale-110' : ''}`} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-6 mt-auto border-t border-slate-800/50">
        <Link 
           href="/login"
           className="flex items-center gap-3 text-slate-500 hover:text-red-400 px-6 py-4 rounded-2xl font-bold text-sm transition-colors"
        >
          <LogOut className="h-5 w-5" />
          Logout
        </Link>
      </div>
    </aside>
  );
}
