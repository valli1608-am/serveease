import { useState } from 'react';
import {
  LayoutDashboard,
  ClipboardList,
  Users,
  BarChart3,
  ShieldCheck,
  Search,
  IndianRupee,
  CheckCircle2,
  Clock,
  AlertTriangle,
  MapPin,
  Star,
  ArrowUpRight,
  Ban,
  Check,
} from 'lucide-react';

const STATUS_META = {
  Requested: { badge: 'bg-amber-50 text-amber-700 ring-amber-200', bar: 'bg-amber-500' },
  Accepted: { badge: 'bg-sky-50 text-sky-700 ring-sky-200', bar: 'bg-sky-500' },
  'In Progress': { badge: 'bg-blue-50 text-blue-700 ring-blue-200', bar: 'bg-blue-600' },
  Completed: { badge: 'bg-emerald-50 text-emerald-700 ring-emerald-200', bar: 'bg-emerald-500' },
  Cancelled: { badge: 'bg-slate-100 text-slate-600 ring-slate-200', bar: 'bg-slate-400' },
  Rejected: { badge: 'bg-rose-50 text-rose-700 ring-rose-200', bar: 'bg-rose-500' },
};

const INITIAL_PROVIDERS = [
  { id: 'PR-101', name: 'Ramesh Electricals', category: 'Electrician', area: 'MVP Colony', jobs: 124, rating: 4.8, verified: true },
  { id: 'PR-102', name: 'Suresh Plumbing Works', category: 'Plumbing', area: 'Madhurawada', jobs: 98, rating: 4.7, verified: true },
  { id: 'PR-103', name: 'CoolCare Technicians', category: 'AC Repair', area: 'Gajuwaka', jobs: 210, rating: 4.9, verified: true },
  { id: 'PR-104', name: 'SparkleClean Team', category: 'Cleaning', area: 'Seethammadhara', jobs: 86, rating: 4.6, verified: false },
  { id: 'PR-105', name: 'PureFlow Services', category: 'Appliances', area: 'Dwaraka Nagar', jobs: 64, rating: 4.6, verified: true },
  { id: 'PR-106', name: 'Vizag Carpentry Hub', category: 'Carpentry', area: 'Rushikonda', jobs: 73, rating: 4.7, verified: false },
];

const WEEK_TREND = [
  { day: 'Mon', bookings: 12, revenue: 5400 },
  { day: 'Tue', bookings: 18, revenue: 8200 },
  { day: 'Wed', bookings: 15, revenue: 6900 },
  { day: 'Thu', bookings: 22, revenue: 11400 },
  { day: 'Fri', bookings: 26, revenue: 13800 },
  { day: 'Sat', bookings: 31, revenue: 16200 },
  { day: 'Sun', bookings: 19, revenue: 9100 },
];

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'bookings', label: 'Live Bookings', icon: ClipboardList },
  { id: 'providers', label: 'Providers', icon: Users },
  { id: 'analytics', label: 'Revenue & Areas', icon: BarChart3 },
];

export default function AdminDashboard() {
  const [section, setSection] = useState('overview');
  const [providers, setProviders] = useState(INITIAL_PROVIDERS);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [, setTick] = useState(0);

  let bookings = [];
  try {
    bookings = JSON.parse(localStorage.getItem('serveease_bookings') || '[]');
  } catch {
    bookings = [];
  }

  const updateBookingStatus = (id, status) => {
    const updated = bookings.map((b) => (b.id === id ? { ...b, status } : b));
    localStorage.setItem('serveease_bookings', JSON.stringify(updated));
    setTick((t) => t + 1);
  };

  const toggleVerify = (id) => {
    setProviders((prev) =>
      prev.map((p) => (p.id === id ? { ...p, verified: !p.verified } : p))
    );
  };

  const completed = bookings.filter((b) => b.status === 'Completed').length;
  const active = bookings.filter((b) =>
    ['Requested', 'Accepted', 'In Progress'].includes(b.status)
  ).length;
  const cancelledOrRejected = bookings.filter((b) =>
    ['Cancelled', 'Rejected'].includes(b.status)
  ).length;
  const pendingProviders = providers.filter((p) => !p.verified).length;
  const liveRevenue = bookings
    .filter((b) => b.status !== 'Cancelled' && b.status !== 'Rejected')
    .reduce((sum, b) => sum + Number(b.price || 0), 0);

  const filteredBookings = bookings.filter((b) => {
    const matchesStatus = statusFilter === 'All' || b.status === statusFilter;
    const q = search.toLowerCase();
    const matchesQuery =
      !q ||
      b.service?.toLowerCase().includes(q) ||
      b.provider?.toLowerCase().includes(q) ||
      b.id?.toLowerCase().includes(q) ||
      b.area?.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const filteredProviders = providers.filter((p) => {
    const q = search.toLowerCase();
    return (
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.area.toLowerCase().includes(q)
    );
  });

  const maxWeekBookings = Math.max(...WEEK_TREND.map((d) => d.bookings));
  const areaStats = [
    { area: 'MVP Colony', share: 32, bookings: 48 },
    { area: 'Gajuwaka', share: 24, bookings: 36 },
    { area: 'Madhurawada', share: 19, bookings: 29 },
    { area: 'Seethammadhara', share: 15, bookings: 22 },
    { area: 'Rushikonda', share: 10, bookings: 15 },
  ];

  const statusCounts = ['Requested', 'Accepted', 'In Progress', 'Completed', 'Cancelled', 'Rejected'].map(
    (s) => ({
      name: s,
      count: bookings.filter((b) => b.status === s).length,
    })
  );

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-stone-100 text-slate-900 flex flex-col lg:flex-row">
      {/* Left Admin Sidebar */}
      <aside className="w-full lg:w-64 bg-slate-900 text-slate-200 flex flex-col justify-between shrink-0 lg:min-h-[calc(100vh-4rem)]">
        <div className="p-5">
          <div className="flex items-center gap-2.5 pb-5 mb-5 border-b border-slate-800">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <p className="text-sm font-bold text-white leading-tight">ServeEase Admin</p>
              <p className="text-[11px] text-slate-400">Visakhapatnam Ops</p>
            </div>
          </div>

          <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = section === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setSection(item.id)}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-emerald-500 text-slate-950 shadow-sm'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                  {item.id === 'providers' && pendingProviders > 0 && (
                    <span
                      className={`ml-auto text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                        isActive ? 'bg-slate-900 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
                      }`}
                    >
                      {pendingProviders}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden lg:block p-5 border-t border-slate-800">
          <div className="bg-slate-800/70 rounded-xl p-3.5 text-xs">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold mb-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Live Data Sync
            </div>
            <p className="text-slate-400 leading-relaxed">
              Changes made here immediately reflect in Customer & Provider views.
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content Workspace */}
      <main className="flex-1 p-5 sm:p-8 overflow-x-hidden">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              {NAV_ITEMS.find((n) => n.id === section)?.label}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Friday, 25 Dec 2026 · Real-time platform control
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search bookings, providers, areas..."
              className="w-full pl-10 pr-4 py-2 bg-white border border-stone-300 rounded-xl text-xs text-slate-900 placeholder-slate-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        {/* KPI Strip (always visible on overview & analytics) */}
        {(section === 'overview' || section === 'analytics') && (
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-7">
            <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-slate-500">Gross Revenue</span>
                <span className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
                  <IndianRupee className="w-4 h-4" />
                </span>
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                ₹{(71000 + liveRevenue).toLocaleString('en-IN')}
              </p>
              <p className="text-[11px] font-semibold text-emerald-600 mt-1.5 flex items-center gap-0.5">
                <ArrowUpRight className="w-3.5 h-3.5" /> +₹{liveRevenue.toLocaleString('en-IN')} from live bookings
              </p>
            </div>

            <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-slate-500">Active Bookings</span>
                <span className="p-2 rounded-xl bg-sky-50 text-sky-600">
                  <Clock className="w-4 h-4" />
                </span>
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">{active}</p>
              <p className="text-[11px] text-slate-500 mt-1.5">{bookings.length} total in current queue</p>
            </div>

            <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-slate-500">Completed Jobs</span>
                <span className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="w-4 h-4" />
                </span>
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">{completed}</p>
              <p className="text-[11px] text-slate-500 mt-1.5">{cancelledOrRejected} cancelled / rejected</p>
            </div>

            <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-slate-500">Pending Approvals</span>
                <span className="p-2 rounded-xl bg-amber-50 text-amber-600">
                  <AlertTriangle className="w-4 h-4" />
                </span>
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">{pendingProviders}</p>
              <p className="text-[11px] text-amber-600 font-semibold mt-1.5">
                {providers.length - pendingProviders} verified pros active
              </p>
            </div>
          </div>
        )}

        {/* OVERVIEW SECTION */}
        {section === 'overview' && (
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Weekly Booking Trend Chart */}
            <div className="xl:col-span-2 bg-white border border-stone-200 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-base font-bold text-slate-900">7-Day Booking Volume</h2>
                  <p className="text-xs text-slate-500">Daily completed & requested services</p>
                </div>
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                  +14.2% vs last week
                </span>
              </div>

              <div className="h-52 flex items-end justify-between gap-3 pt-4 border-b border-stone-200 px-2">
                {WEEK_TREND.map((item) => {
                  const pct = Math.max((item.bookings / maxWeekBookings) * 100, 12);
                  return (
                    <div key={item.day} className="flex-1 flex flex-col items-center justify-end h-full group">
                      <span className="text-[11px] font-bold text-slate-700 mb-1.5">
                        {item.bookings}
                      </span>
                      <div
                        className="w-full max-w-[44px] rounded-t-xl bg-slate-900 group-hover:bg-emerald-500 transition-colors duration-200"
                        style={{ height: `${pct}%` }}
                        title={`${item.day}: ${item.bookings} bookings (₹${item.revenue.toLocaleString('en-IN')})`}
                      />
                    </div>
                  );
                })}
              </div>
              <div className="flex justify-between px-2 pt-2.5">
                {WEEK_TREND.map((item) => (
                  <span key={item.day} className="flex-1 text-center text-xs font-medium text-slate-500">
                    {item.day}
                  </span>
                ))}
              </div>
            </div>

            {/* Live Status Distribution */}
            <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">Live Status Mix</h2>
                <p className="text-xs text-slate-500 mb-5">Current session bookings</p>

                <div className="space-y-3.5">
                  {statusCounts.map((item) => {
                    const pct = bookings.length ? Math.round((item.count / bookings.length) * 100) : 0;
                    const barColor = STATUS_META[item.name]?.bar || 'bg-slate-400';
                    return (
                      <div key={item.name}>
                        <div className="flex justify-between text-xs font-semibold mb-1">
                          <span className="text-slate-700">{item.name}</span>
                          <span className="text-slate-500">
                            {item.count} ({pct}%)
                          </span>
                        </div>
                        <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <button
                onClick={() => setSection('bookings')}
                className="mt-6 w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer transition-colors"
              >
                Manage All Bookings
              </button>
            </div>
          </div>
        )}

        {/* LIVE BOOKINGS TABLE */}
        {section === 'bookings' && (
          <div className="bg-white border border-stone-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="p-4 border-b border-stone-200 flex flex-wrap items-center gap-2">
              {['All', 'Requested', 'Accepted', 'In Progress', 'Completed', 'Cancelled', 'Rejected'].map(
                (tab) => (
                  <button
                    key={tab}
                    onClick={() => setStatusFilter(tab)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                      statusFilter === tab
                        ? 'bg-slate-900 text-white'
                        : 'bg-stone-100 text-slate-600 hover:bg-stone-200'
                    }`}
                  >
                    {tab}
                  </button>
                )
              )}
            </div>

            {filteredBookings.length === 0 ? (
              <div className="p-12 text-center text-sm text-slate-500">
                No matching bookings found. Book a service on Explore to see it appear live.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-stone-50 border-b border-stone-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      <th className="py-3 px-5">ID</th>
                      <th className="py-3 px-5">Service & Provider</th>
                      <th className="py-3 px-5">Area & Slot</th>
                      <th className="py-3 px-5">Amount</th>
                      <th className="py-3 px-5">Status</th>
                      <th className="py-3 px-5 text-right">Admin Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 text-sm">
                    {filteredBookings.map((b) => (
                      <tr key={b.id} className="hover:bg-stone-50/70 transition-colors">
                        <td className="py-4 px-5 font-mono text-xs text-slate-500">{b.id}</td>
                        <td className="py-4 px-5">
                          <p className="font-bold text-slate-900">{b.service}</p>
                          <p className="text-xs text-slate-500">{b.provider}</p>
                        </td>
                        <td className="py-4 px-5 text-xs text-slate-600">
                          <p className="font-medium text-slate-800">{b.date} · {b.slot}</p>
                          <p className="text-slate-500">{b.area}</p>
                        </td>
                        <td className="py-4 px-5 font-extrabold text-slate-900">₹{b.price}</td>
                        <td className="py-4 px-5">
                          <span
                            className={`text-xs font-semibold px-2.5 py-1 rounded-full ring-1 ring-inset ${
                              STATUS_META[b.status]?.badge || 'bg-slate-100 text-slate-600 ring-slate-200'
                            }`}
                          >
                            {b.status}
                          </span>
                        </td>
                        <td className="py-4 px-5 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            {b.status !== 'Completed' && b.status !== 'Cancelled' && (
                              <button
                                onClick={() => updateBookingStatus(b.id, 'Completed')}
                                className="inline-flex items-center gap-1 text-[11px] font-semibold bg-emerald-50 hover:bg-emerald-100 text-emerald-700 px-2.5 py-1.5 rounded-lg cursor-pointer"
                                title="Mark Completed"
                              >
                                <Check className="w-3.5 h-3.5" /> Complete
                              </button>
                            )}
                            {b.status !== 'Cancelled' && b.status !== 'Completed' && (
                              <button
                                onClick={() => updateBookingStatus(b.id, 'Cancelled')}
                                className="inline-flex items-center gap-1 text-[11px] font-semibold bg-rose-50 hover:bg-rose-100 text-rose-700 px-2.5 py-1.5 rounded-lg cursor-pointer"
                                title="Cancel Booking"
                              >
                                <Ban className="w-3.5 h-3.5" /> Cancel
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* PROVIDERS MANAGEMENT */}
        {section === 'providers' && (
          <div className="bg-white border border-stone-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-stone-50 border-b border-stone-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <th className="py-3 px-5">Provider</th>
                    <th className="py-3 px-5">Category</th>
                    <th className="py-3 px-5">Area</th>
                    <th className="py-3 px-5">Performance</th>
                    <th className="py-3 px-5">Verification</th>
                    <th className="py-3 px-5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 text-sm">
                  {filteredProviders.map((p) => (
                    <tr key={p.id} className="hover:bg-stone-50/70 transition-colors">
                      <td className="py-4 px-5">
                        <p className="font-bold text-slate-900">{p.name}</p>
                        <p className="text-xs font-mono text-slate-400">{p.id}</p>
                      </td>
                      <td className="py-4 px-5">
                        <span className="text-xs font-semibold bg-stone-100 text-slate-700 px-2.5 py-1 rounded-lg">
                          {p.category}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-xs text-slate-600">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" /> {p.area}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-xs">
                        <span className="inline-flex items-center gap-1 font-bold text-amber-600">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {p.rating}
                        </span>
                        <span className="text-slate-400 ml-2">{p.jobs} jobs</span>
                      </td>
                      <td className="py-4 px-5">
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${
                            p.verified
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-amber-50 text-amber-700'
                          }`}
                        >
                          {p.verified ? 'Verified' : 'Pending Review'}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-right">
                        <button
                          onClick={() => toggleVerify(p.id)}
                          className={`text-xs font-semibold px-3.5 py-1.5 rounded-lg cursor-pointer transition-colors ${
                            p.verified
                              ? 'bg-rose-50 hover:bg-rose-100 text-rose-700'
                              : 'bg-slate-900 hover:bg-emerald-600 text-white'
                          }`}
                        >
                          {p.verified ? 'Revoke' : 'Approve'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ANALYTICS & AREAS */}
        {section === 'analytics' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm">
              <h2 className="text-base font-bold text-slate-900 mb-1">Top Visakhapatnam Areas</h2>
              <p className="text-xs text-slate-500 mb-5">Share of total platform bookings</p>
              <div className="space-y-4">
                {areaStats.map((a) => (
                  <div key={a.area}>
                    <div className="flex justify-between text-xs font-semibold mb-1.5">
                      <span className="text-slate-800">{a.area}</span>
                      <span className="text-slate-500">
                        {a.bookings} bookings · {a.share}%
                      </span>
                    </div>
                    <div className="h-2.5 bg-stone-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full"
                        style={{ width: `${a.share}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm">
              <h2 className="text-base font-bold text-slate-900 mb-1">Daily Revenue (₹)</h2>
              <p className="text-xs text-slate-500 mb-5">Last 7 days breakdown</p>
              <div className="divide-y divide-stone-100">
                {WEEK_TREND.map((d) => (
                  <div key={d.day} className="flex items-center justify-between py-2.5 text-sm">
                    <span className="font-semibold text-slate-700">{d.day}</span>
                    <span className="text-xs text-slate-500">{d.bookings} jobs</span>
                    <span className="font-bold text-slate-900">
                      ₹{d.revenue.toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}