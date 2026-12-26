import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  XCircle,
  Star,
  Briefcase,
  IndianRupee,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

const STATUS_STYLE = {
  Requested: 'bg-amber-100 text-amber-800 border-amber-200',
  Accepted: 'bg-cyan-100 text-cyan-800 border-cyan-200',
  'In Progress': 'bg-sky-100 text-sky-800 border-sky-200',
  Completed: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  Cancelled: 'bg-slate-200 text-slate-700 border-slate-300',
  Rejected: 'bg-rose-100 text-rose-800 border-rose-200',
};

const FILTERS = ['All', 'Requested', 'Accepted', 'In Progress', 'Completed', 'Cancelled', 'Rejected'];

export default function CustomerDashboard() {
  const [refresh, setRefresh] = useState(0);
  const [filter, setFilter] = useState('All');

  let bookings = [];
  try {
    bookings = JSON.parse(localStorage.getItem('serveease_bookings') || '[]');
  } catch {
    bookings = [];
  }

  const saveBookings = (updated) => {
    localStorage.setItem('serveease_bookings', JSON.stringify(updated));
    setRefresh((r) => r + 1);
  };

  const handleCancel = (id) => {
    const updated = bookings.map((b) =>
      b.id === id ? { ...b, status: 'Cancelled' } : b
    );
    saveBookings(updated);
  };

  const handleRate = (id, rating) => {
    const updated = bookings.map((b) =>
      b.id === id ? { ...b, reviewed: true, userRating: rating } : b
    );
    saveBookings(updated);
  };

  const activeCount = bookings.filter((b) =>
    ['Requested', 'Accepted', 'In Progress'].includes(b.status)
  ).length;
  const completedCount = bookings.filter((b) => b.status === 'Completed').length;
  const totalSpent = bookings
    .filter((b) => b.status !== 'Cancelled' && b.status !== 'Rejected')
    .reduce((sum, b) => sum + Number(b.price || 0), 0);

  const filteredBookings =
    filter === 'All' ? bookings : bookings.filter((b) => b.status === filter);

  return (
    <div
      className="min-h-[calc(100vh-4rem)] text-white py-10 relative overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 12% 18%, rgba(20, 184, 166, 0.28) 0%, transparent 45%), radial-gradient(circle at 88% 24%, rgba(6, 182, 212, 0.25) 0%, transparent 48%), radial-gradient(circle at 50% 92%, rgba(15, 118, 110, 0.3) 0%, transparent 52%), linear-gradient(135deg, #061418 0%, #092229 40%, #0c2b33 72%, #07191f 100%)',
      }}
    >
      {/* Subtle ocean-teal glow orbs */}
      <div className="pointer-events-none absolute -top-28 -left-24 w-80 h-80 rounded-full bg-teal-500/15 blur-3xl" />
      <div className="pointer-events-none absolute top-16 -right-24 w-96 h-96 rounded-full bg-cyan-500/12 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 left-1/2 -translate-x-1/2 w-[38rem] h-52 rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-up">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-200 bg-amber-500/15 border border-amber-400/30 px-3 py-1 rounded-full mb-3">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Your live booking tracker
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              My Bookings
            </h1>
            <p className="text-cyan-100/80 text-sm mt-1">
              Track your upcoming home services, manage schedules, and rate completed jobs.
            </p>
          </div>
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 text-sm font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-slate-950/30 transition-all duration-300 hover:-translate-y-0.5"
          >
            Book New Service <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* High-Contrast Solid KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white text-slate-900 rounded-2xl p-5 shadow-lg shadow-slate-950/25 border border-white/80 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl">
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wide mb-3">
              <span>Total Bookings</span>
              <span className="p-2 rounded-xl bg-teal-50 text-teal-700">
                <Briefcase className="w-4 h-4" />
              </span>
            </div>
            <p className="text-3xl font-extrabold text-slate-900">{bookings.length}</p>
            <p className="text-xs text-slate-500 mt-1">All-time requests</p>
          </div>

          <div className="bg-white text-slate-900 rounded-2xl p-5 shadow-lg shadow-slate-950/25 border border-white/80 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl">
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wide mb-3">
              <span>Active Jobs</span>
              <span className="p-2 rounded-xl bg-amber-50 text-amber-600">
                <Clock className="w-4 h-4" />
              </span>
            </div>
            <p className="text-3xl font-extrabold text-amber-600">{activeCount}</p>
            <p className="text-xs text-slate-500 mt-1">In queue or progress</p>
          </div>

          <div className="bg-white text-slate-900 rounded-2xl p-5 shadow-lg shadow-slate-950/25 border border-white/80 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl">
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wide mb-3">
              <span>Completed</span>
              <span className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="w-4 h-4" />
              </span>
            </div>
            <p className="text-3xl font-extrabold text-emerald-600">{completedCount}</p>
            <p className="text-xs text-slate-500 mt-1">Successfully finished</p>
          </div>

          <div className="bg-white text-slate-900 rounded-2xl p-5 shadow-lg shadow-slate-950/25 border border-white/80 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl">
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wide mb-3">
              <span>Total Value</span>
              <span className="p-2 rounded-xl bg-orange-50 text-orange-600">
                <IndianRupee className="w-4 h-4" />
              </span>
            </div>
            <p className="text-3xl font-extrabold text-slate-900">
              ₹{totalSpent.toLocaleString('en-IN')}
            </p>
            <p className="text-xs text-slate-500 mt-1">Active & completed</p>
          </div>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {FILTERS.map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-all duration-200 ${
                filter === tab
                  ? 'bg-amber-400 text-slate-950 shadow-md scale-[1.03]'
                  : 'bg-[#0f2f38] text-cyan-100 border border-teal-300/20 hover:bg-[#15414d] hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Bookings List */}
        {filteredBookings.length === 0 ? (
          <div className="bg-white/95 text-slate-900 rounded-2xl p-12 text-center shadow-lg transition-all duration-300">
            <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center mx-auto mb-3">
              <Calendar className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">No bookings here yet</h3>
            <p className="text-sm text-slate-500 mt-1 max-w-sm mx-auto">
              {filter === 'All'
                ? 'Explore verified electricians, plumbers, AC technicians, and cleaners to book your first slot.'
                : `You don't have any bookings with status "${filter}" right now.`}
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 mt-5 bg-teal-700 hover:bg-teal-800 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
            >
              Explore Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredBookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-white/95 text-slate-900 rounded-2xl p-5 shadow-lg shadow-slate-950/20 border border-white/80 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-xs font-mono text-slate-500">
                      {booking.id}
                    </span>
                    <span
                      className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                        STATUS_STYLE[booking.status] ||
                        'bg-slate-100 text-slate-700 border-slate-200'
                      }`}
                    >
                      {booking.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900">
                    {booking.service}
                  </h3>
                  <p className="text-sm text-slate-600 mt-0.5">
                    {booking.provider}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mt-3">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-teal-600" /> {booking.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-teal-600" /> {booking.slot}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-teal-600" /> {booking.area}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end justify-between gap-3 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100">
                  <span className="text-2xl font-extrabold text-slate-900">
                    ₹{booking.price}
                  </span>

                  {/* Cancel option for active unstarted bookings */}
                  {(booking.status === 'Requested' || booking.status === 'Accepted') && (
                    <button
                      onClick={() => handleCancel(booking.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 px-3.5 py-2 rounded-lg cursor-pointer transition-colors duration-200"
                    >
                      <XCircle className="w-3.5 h-3.5" /> Cancel Booking
                    </button>
                  )}

                  {/* Quick rating for completed jobs */}
                  {booking.status === 'Completed' && !booking.reviewed && (
                    <div className="flex items-center gap-1">
                      <span className="text-xs text-slate-500 mr-1">Rate:</span>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => handleRate(booking.id, star)}
                          className="text-amber-400 hover:text-amber-500 cursor-pointer transition-transform hover:scale-110"
                          title={`Rate ${star} stars`}
                        >
                          <Star className="w-4 h-4 fill-amber-200 hover:fill-amber-400" />
                        </button>
                      ))}
                    </div>
                  )}

                  {booking.reviewed && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      Rated {booking.userRating || 5}/5
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}