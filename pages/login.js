import Head from 'next/head';
import Link from 'next/link';
import { Mail, Lock, Github, Chrome, ArrowRight, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { useRouter } from 'next/router';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    if (email === 'admin@lmspro.com' && password === 'admin123') {
      router.push('/admin');
    } else if (email === 'student@lmspro.com' && password === 'student123') {
      router.push('/dashboard');
    } else {
      setError('Invalid email or password. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <Head>
        <title>Sign In | LMSPRO</title>
      </Head>

      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-[40rem] h-[40rem] bg-primary-100/40 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[30rem] h-[30rem] bg-indigo-100/30 rounded-full blur-[100px]"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-[480px]"
      >
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6 group">
             <div className="bg-primary-600 text-white p-2.5 rounded-2xl shadow-lg shadow-primary-200 group-hover:scale-110 transition-transform">
                <ArrowLeft className="h-5 w-5" />
             </div>
             <span className="text-sm font-bold text-gray-400 group-hover:text-primary-600 transition-colors">Back to home</span>
          </Link>
          
          <div className="flex justify-center mb-6">
            <Link href="/" className="text-3xl font-black tracking-tighter text-gray-900 flex items-center gap-1">
              LMS<span className="text-primary-600 italic underline decoration-primary-200 decoration-8 underline-offset-[-4px]">PRO</span>
            </Link>
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Welcome back!</h1>
          <p className="text-gray-500 font-medium mt-2">Ready to continue your learning journey?</p>
        </div>

        <div className="bg-white p-10 rounded-[40px] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-gray-100 relative overflow-hidden">
          {/* Subtle pattern across the card */}
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary-400 via-primary-600 to-indigo-600"></div>

          <form className="space-y-6" onSubmit={handleLogin}>
            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-sm font-bold text-center border border-red-100">
                {error}
              </div>
            )}
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-primary-600 transition-colors" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@example.com"
                  className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-50 bg-gray-50/30 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-500/5 focus:border-primary-500 transition-all font-medium text-gray-900 placeholder:text-gray-400"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-sm font-bold text-gray-700">Password</label>
                <a href="#" className="text-xs font-bold text-primary-600 hover:text-primary-700">Forgot?</a>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-primary-600 transition-colors" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-50 bg-gray-50/30 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-500/5 focus:border-primary-500 transition-all font-medium text-gray-900 placeholder:text-gray-400"
                  required
                />
              </div>
            </div>

            <button type="submit" className="w-full bg-gray-900 text-white py-4.5 rounded-2xl font-black text-lg hover:bg-black transition-all text-center shadow-xl shadow-gray-200 transform active:scale-[0.98]">
              Sign In
            </button>
          </form>

          <div className="relative my-10">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-100"></div>
            </div>
            <div className="relative flex justify-center text-[10px] font-black uppercase tracking-[2px]">
              <span className="bg-white px-5 text-gray-500 italic">Or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-3 border-2 border-gray-50 py-4 rounded-2xl font-bold text-gray-900 hover:bg-gray-50 transition-all group">
              <Chrome className="h-5 w-5 text-primary-600 group-hover:scale-110 transition-transform shadow-sm" /> Google
            </button>
            <button className="flex items-center justify-center gap-3 border-2 border-gray-50 py-4 rounded-2xl font-bold text-gray-900 hover:bg-gray-50 transition-all group">
              <Github className="h-5 w-5 text-gray-900 group-hover:scale-110 transition-transform shadow-sm" /> GitHub
            </button>
          </div>
        </div>

        <p className="text-center mt-10 text-gray-500 font-medium tracking-tight">
          Login with demo credentials provided by the administrator.
        </p>
      </motion.div>

      <style jsx global>{`
        .py-4\.5 { padding-top: 1.125rem; padding-bottom: 1.125rem; }
      `}</style>
    </div>
  );
}
