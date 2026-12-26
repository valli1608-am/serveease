import { Link } from 'react-router-dom';
import { Wrench, ShieldCheck } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-sm">
            <Wrench className="w-5 h-5" />
          </div>
          <div className="leading-tight">
            <span className="font-bold text-lg text-slate-900 tracking-tight">
              Serve<span className="text-indigo-600">Ease</span>
            </span>
            <span className="hidden sm:flex items-center gap-1 text-[10px] font-medium text-emerald-600">
              <ShieldCheck className="w-3 h-3" /> Verified local pros
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2 text-sm font-medium">
          <Link to="/" className="hidden md:block text-slate-600 hover:text-indigo-600 px-3 py-2 rounded-lg hover:bg-slate-50 transition">
            Explore
          </Link>
          <Link to="/customer" className="text-slate-600 hover:text-indigo-600 px-2.5 py-2 rounded-lg hover:bg-slate-50 transition">
            My Bookings
          </Link>
          <Link to="/provider" className="text-slate-600 hover:text-indigo-600 px-2.5 py-2 rounded-lg hover:bg-slate-50 transition">
            Provider
          </Link>
          <Link to="/admin" className="hidden sm:block text-slate-600 hover:text-indigo-600 px-2.5 py-2 rounded-lg hover:bg-slate-50 transition">
            Admin
          </Link>
          <Link to="/login" className="text-slate-700 hover:text-indigo-600 px-3 py-2 rounded-lg hover:bg-slate-50 transition">
            Log in
          </Link>
          <Link to="/register" className="bg-slate-900 text-white px-4 py-2 rounded-xl hover:bg-indigo-600 transition shadow-sm">
            Sign up
          </Link>
        </div>
      </div>
    </nav>
  );
}