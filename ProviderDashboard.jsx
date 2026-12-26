import { useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  XCircle,
  PlayCircle,
  TrendingUp,
  Briefcase,
  IndianRupee,
  AlertCircle,
} from 'lucide-react';

const STATUS_STYLE = {
  Requested: 'bg-amber-50 text-amber-700 border-amber-200',
  Accepted: 'bg-sky-50 text-sky-700 border-sky-200',
  'In Progress': 'bg-indigo-50 text-indigo-700 border-indigo-200',
  Completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Cancelled: 'bg-slate-100 text-slate-600 border-slate-200',
  Rejected: 'bg-rose-50 text-rose-700 border-rose-200',
};

// Baseline monthly history (Dec 2026) — real bookings from localStorage are added on top
const BASE_MONTHLY_STATS = [
  { week: 'Week 1 (Dec 1–7)', provided: 14, cancelled: 2, rejected: 1 },
  { week: 'Week 2 (Dec 8–14)', provided: 18, cancelled: 3, rejected: 2 },
  { week: 'Week 3 (Dec 15–21)', provided: 16, cancelled: 1, rejected: 1 },
  { week: 'Week 4 (Dec 22–31)', provided: 12, cancelled: 2, rejected: 1 },
];

export default function ProviderDashboard() {
  const [refresh, setRefresh] = useState(0);
  const [filter, setFilter] = useState('All');

  let bookings = [];
  try {
    bookings = JSON.parse(localStorage.getItem('serveease_bookings') || '[]');
  } catch {
    bookings = [];
  }

  const updateStatus = (id, newStatus) => {
    const updated = bookings.map((b) =>
      b.id === id ? { ...b, status: newStatus } : b
    );
    localStorage.setItem('serveease_bookings', JSON.stringify(updated));
    setRefresh((r) => r + 1);
  };

  // Combine baseline monthly history with live localStorage counts in Week 4
  const liveProvided = bookings.filter((b) => b.status === 'Completed').length;
  const liveCancelled = bookings.filter((b) => b.status === 'Cancelled').length;
  const liveRejected = bookings.filter((b) => b.status === 'Rejected').length;
  const activeCount = bookings.filter((b) =>
    ['Requested', 'Accepted', 'In Progress'].includes(b.status)
  ).length;
  const liveRevenue = bookings
    .filter((b) => b.status === 'Completed')
    .reduce((sum, b) => sum + Number(b.price || 0), 0);

  const monthlyData = BASE_MONTHLY_STATS.map((item, idx) =>
    idx === 3
      ? {
          ...item,
          provided: item.provided + liveProvided,
          cancelled: item.cancelled + liveCancelled,
          rejected: item.rejected + liveRejected,
        }
      : item
  );

  const totalProvided = monthlyData.reduce((s, d) => s + d.provided, 0);
  const totalCancelled = monthlyData.reduce((s, d) => s + d.cancelled, 0);
  const totalRejected = monthlyData.reduce((s, d) => s + d.rejected, 0);
  const maxVal = Math.max(
    ...monthlyData.flatMap((d) => [d.provided, d.cancelled, d.rejected]),
    1
  );

  const filteredBookings =
    filter === 'All'
      ? bookings
      : bookings.filter((b) => b.status === filter);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-slate-950 via-indigo-950 to-blue-950 text-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-up">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-200 bg-indigo-500/20 border border-indigo-400/30 px-3 py-1 rounded-full mb-3">
              <TrendingUp className="w-3.5 h-3.5" /> December 2026 Overview
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Provider Workspace
            </h1>
            <p className="text-indigo-200/80 text-sm mt-1">
              Manage incoming jobs, track monthly performance, and update booking statuses live.
            </p>
          </div>
          <div className="text-xs font-semibold text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-4 py-2 rounded-xl">
            Synced with live bookings
          </div>
        </div>

        {/* High-Contrast Solid KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white text-slate-900 rounded-2xl p-5 shadow-lg shadow-slate-950/25 border border-white/80 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl">
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wide mb-3">
              <span>Active Requests</span>
              <span className="p-2 rounded-xl bg-sky-50 text-sky-600">
                <Briefcase className="w-4 h-4" />
              </span>
            </div>
            <p className="text-3xl font-extrabold text-slate-900">{activeCount}</p>
            <p className="text-xs text-slate-500 mt-1">Awaiting action or in progress</p>
          </div>

          <div className="bg-white text-slate-900 rounded-2xl p-5 shadow-lg shadow-slate-950/25 border border-white/80 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl">
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wide mb-3">
              <span>Provided (Month)</span>
              <span className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="w-4 h-4" />
              </span>
            </div>
            <p className="text-3xl font-extrabold text-emerald-600">{totalProvided}</p>
            <p className="text-xs text-slate-500 mt-1">+{liveProvided} from current session</p>
          </div>

          <div className="bg-white text-slate-900 rounded-2xl p-5 shadow-lg shadow-slate-950/25 border border-white/80 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl">
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wide mb-3">
              <span>Cancelled / Rejected</span>
              <span className="p-2 rounded-xl bg-rose-50 text-rose-600">
                <AlertCircle className="w-4 h-4" />
              </span>
            </div>
            <p className="text-3xl font-extrabold text-rose-600">
              {totalCancelled + totalRejected}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {totalCancelled} cancelled · {totalRejected} rejected
            </p>
          </div>

          <div className="bg-white text-slate-900 rounded-2xl p-5 shadow-lg shadow-slate-950/25 border border-white/80 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl">
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wide mb-3">
              <span>Completed Earnings</span>
              <span className="p-2 rounded-xl bg-amber-50 text-amber-600">
                <IndianRupee className="w-4 h-4" />
              </span>
            </div>
            <p className="text-3xl font-extrabold text-slate-900">
              ₹{(28450 + liveRevenue).toLocaleString('en-IN')}
            </p>
            <p className="text-xs text-slate-500 mt-1">December 2026 total</p>
          </div>
        </div>

        {/* Monthly Performance Graph (Crisp White Card) */}
        <div className="bg-white text-slate-900 border border-white/80 rounded-2xl p-6 mb-8 shadow-xl shadow-slate-950/25">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Monthly Service Breakdown
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Services provided, cancelled, and rejected across December 2026
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 text-emerald-700">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Provided ({totalProvided})
              </span>
              <span className="inline-flex items-center gap-1.5 text-amber-700">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Cancelled ({totalCancelled})
              </span>
              <span className="inline-flex items-center gap-1.5 text-rose-700">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Rejected ({totalRejected})
              </span>
            </div>
          </div>

          {(() => {
            const chartMax = Math.ceil(maxVal / 5) * 5 || 20;
            const yTicks = [
              chartMax,
              Math.round(chartMax * 0.75),
              Math.round(chartMax * 0.5),
              Math.round(chartMax * 0.25),
              0,
            ];
            return (
              <div className="flex gap-3">
                {/* Y-Axis Labels */}
                <div className="flex flex-col justify-between items-end h-56 pb-7 pr-1 text-[11px] font-mono text-slate-500 select-none">
                  {yTicks.map((tick) => (
                    <span key={tick} className="leading-none">
                      {tick}
                    </span>
                  ))}
                </div>

                {/* Plot Area with Gridlines & Axes */}
                <div className="flex-1 flex flex-col">
                  <div className="relative h-56 border-l-2 border-b-2 border-slate-300 px-2 sm:px-6 flex items-end justify-around">
                    {/* Horizontal Dashed Gridlines */}
                    {yTicks.slice(0, -1).map((_, idx) => (
                      <div
                        key={idx}
                        className="absolute left-0 right-0 border-t border-dashed border-slate-200 pointer-events-none"
                        style={{ top: `${(idx / (yTicks.length - 1)) * 100}%` }}
                      />
                    ))}

                    {/* Bars */}
                    {monthlyData.map((d) => (
                      <div
                        key={d.week}
                        className="relative z-10 flex items-end justify-center gap-1.5 sm:gap-2.5 h-full"
                      >
                        {/* Provided bar */}
                        <div className="flex flex-col items-center justify-end h-full w-6 sm:w-8 group">
                          <span className="text-[10px] font-bold text-emerald-700 mb-1">
                            {d.provided}
                          </span>
                          <div
                            className="w-full rounded-t-md bg-gradient-to-t from-emerald-600 to-emerald-400 transition-all duration-500 group-hover:brightness-110"
                            style={{ height: `${Math.max((d.provided / chartMax) * 100, 3)}%` }}
                            title={`Provided: ${d.provided}`}
                          />
                        </div>

                        {/* Cancelled bar */}
                        <div className="flex flex-col items-center justify-end h-full w-6 sm:w-8 group">
                          <span className="text-[10px] font-bold text-amber-700 mb-1">
                            {d.cancelled}
                          </span>
                          <div
                            className="w-full rounded-t-md bg-gradient-to-t from-amber-500 to-amber-400 transition-all duration-500 group-hover:brightness-110"
                            style={{ height: `${Math.max((d.cancelled / chartMax) * 100, 3)}%` }}
                            title={`Cancelled: ${d.cancelled}`}
                          />
                        </div>

                        {/* Rejected bar */}
                        <div className="flex flex-col items-center justify-end h-full w-6 sm:w-8 group">
                          <span className="text-[10px] font-bold text-rose-700 mb-1">
                            {d.rejected}
                          </span>
                          <div
                            className="w-full rounded-t-md bg-gradient-to-t from-rose-600 to-rose-400 transition-all duration-500 group-hover:brightness-110"
                            style={{ height: `${Math.max((d.rejected / chartMax) * 100, 3)}%` }}
                            title={`Rejected: ${d.rejected}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* X-Axis Labels */}
                  <div className="px-2 sm:px-6 flex justify-around pt-2.5">
                    {monthlyData.map((d) => (
                      <span
                        key={d.week}
                        className="text-[11px] font-semibold text-slate-600 text-center w-20 sm:w-28"
                      >
                        {d.week}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>

        {/* Live Bookings Queue */}
        <div className="bg-white text-slate-900 rounded-2xl p-6 shadow-xl shadow-slate-950/25">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <h2 className="text-lg font-bold text-slate-900">
              Incoming & Assigned Jobs
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {['All', 'Requested', 'Accepted', 'In Progress', 'Completed', 'Cancelled', 'Rejected'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer btn-smooth ${
                    filter === tab
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredBookings.length === 0 ? (
              <div className="text-center py-10 text-slate-500 text-sm bg-slate-50 rounded-xl border border-dashed border-slate-200">
                No bookings found for this filter. Book a service on the Explore page to see it appear here.
              </div>
            ) : (
              filteredBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="border border-slate-200 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-indigo-300 transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-xs font-mono text-slate-400">{booking.id}</span>
                      <span
                        className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                          STATUS_STYLE[booking.status] || 'bg-slate-100 text-slate-600 border-slate-200'
                        }`}
                      >
                        {booking.status}
                      </span>
                    </div>
                    <h3 className="font-bold text-slate-900">{booking.service}</h3>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mt-1.5">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-indigo-500" /> {booking.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-indigo-500" /> {booking.slot}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-indigo-500" /> {booking.area}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-lg font-extrabold text-slate-900 mr-2">
                      ₹{booking.price}
                    </span>

                    {booking.status === 'Requested' && (
                      <>
                        <button
                          onClick={() => updateStatus(booking.id, 'Accepted')}
                          className="inline-flex items-center gap-1 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white px-3.5 py-2 rounded-lg cursor-pointer btn-smooth"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" /> Accept
                        </button>
                        <button
                          onClick={() => updateStatus(booking.id, 'Rejected')}
                          className="inline-flex items-center gap-1 text-xs font-semibold bg-rose-50 hover:bg-rose-100 text-rose-600 px-3.5 py-2 rounded-lg cursor-pointer btn-smooth"
                        >
                          <XCircle className="w-3.5 h-3.5" /> Reject
                        </button>
                      </>
                    )}

                    {booking.status === 'Accepted' && (
                      <button
                        onClick={() => updateStatus(booking.id, 'In Progress')}
                        className="inline-flex items-center gap-1 text-xs font-semibold bg-sky-600 hover:bg-sky-700 text-white px-3.5 py-2 rounded-lg cursor-pointer btn-smooth"
                      >
                        <PlayCircle className="w-3.5 h-3.5" /> Start Job
                      </button>
                    )}

                    {booking.status === 'In Progress' && (
                      <button
                        onClick={() => updateStatus(booking.id, 'Completed')}
                        className="inline-flex items-center gap-1 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 rounded-lg cursor-pointer btn-smooth"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> Mark Completed
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}