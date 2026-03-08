export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <span className="text-2xl font-bold text-white mb-4 block">
              LMS<span className="text-primary-400">PRO</span>
            </span>
            <p className="text-sm leading-relaxed text-gray-400 font-medium">
              Empowering learners worldwide with premium quality education from industry experts.
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-bold mb-4">Platform</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary-400">Browse Courses</a></li>
              <li><a href="#" className="hover:text-primary-400">Instructor Dashboard</a></li>
              <li><a href="#" className="hover:text-primary-400">Mobile Apps</a></li>
              <li><a href="#" className="hover:text-primary-400">Corporate Training</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-bold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary-400">Help Center</a></li>
              <li><a href="#" className="hover:text-primary-400">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary-400">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary-400">Privacy Policy</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-bold mb-4">Newsletter</h3>
            <p className="text-sm mb-4">Subscribe to get latest updates and offers.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Enter email"
                className="bg-gray-800 border-none rounded-l-lg px-4 py-2 text-sm w-full focus:ring-1 focus:ring-primary-500"
              />
              <button className="bg-primary-600 text-white rounded-r-lg px-4 py-2 font-semibold hover:bg-primary-700 transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm">
          <p>© 2024 LMSPRO Online Learning. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
