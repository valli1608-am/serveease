import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  MapPin,
  Star,
  Clock,
  ShieldCheck,
  ArrowRight,
  X,
  Calendar,
  ChevronDown,
} from 'lucide-react';

const SERVICES = [
  {
    id: 1,
    title: 'Ceiling Fan & Switchboard Repair',
    provider: 'Ramesh Electricals',
    category: 'Electrician',
    area: 'MVP Colony, Visakhapatnam',
    slot: '10:00 AM',
    slots: ['09:00 AM', '10:00 AM', '12:00 PM', '03:00 PM', '05:30 PM'],
    price: 399,
    rating: 4.8,
    reviews: 124,
  },
  {
    id: 2,
    title: 'Leak Fixing & Tap Replacement',
    provider: 'Suresh Plumbing Works',
    category: 'Plumbing',
    area: 'Madhurawada, Visakhapatnam',
    slot: '01:00 PM',
    slots: ['09:30 AM', '11:30 AM', '01:00 PM', '03:30 PM', '06:00 PM'],
    price: 349,
    rating: 4.7,
    reviews: 98,
  },
  {
    id: 3,
    title: 'AC Gas Refill & General Service',
    provider: 'CoolCare Technicians',
    category: 'AC Repair',
    area: 'Gajuwaka, Visakhapatnam',
    slot: '03:30 PM',
    slots: ['10:00 AM', '12:30 PM', '03:30 PM', '05:00 PM', '07:00 PM'],
    price: 699,
    rating: 4.9,
    reviews: 210,
  },
  {
    id: 4,
    title: 'Full Home Deep Cleaning',
    provider: 'SparkleClean Team',
    category: 'Cleaning',
    area: 'Seethammadhara, Visakhapatnam',
    slot: '09:00 AM',
    slots: ['08:00 AM', '09:00 AM', '11:00 AM', '02:00 PM'],
    price: 1499,
    rating: 4.8,
    reviews: 86,
  },
  {
    id: 5,
    title: 'RO Water Purifier Servicing',
    provider: 'PureFlow Services',
    category: 'Appliances',
    area: 'Dwaraka Nagar, Visakhapatnam',
    slot: '11:30 AM',
    slots: ['09:30 AM', '11:30 AM', '02:00 PM', '04:30 PM'],
    price: 499,
    rating: 4.6,
    reviews: 64,
  },
  {
    id: 6,
    title: 'Door Lock & Hinge Repair',
    provider: 'Vizag Carpentry Hub',
    category: 'Carpentry',
    area: 'Rushikonda, Visakhapatnam',
    slot: '04:00 PM',
    slots: ['10:30 AM', '01:30 PM', '04:00 PM', '06:00 PM'],
    price: 299,
    rating: 4.7,
    reviews: 73,
  },
];

const CATEGORIES = ['All', 'Electrician', 'Plumbing', 'AC Repair', 'Cleaning', 'Appliances', 'Carpentry'];

export default function Home() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedService, setSelectedService] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [selectedDate, setSelectedDate] = useState('2026-12-26');
  // Stages: 'fight' -> 'collide' -> 'hero' -> 'done'
  const [stage, setStage] = useState('fight');
  const navigate = useNavigate();

  useEffect(() => {
    const t1 = setTimeout(() => setStage('collide'), 1350);
    const t2 = setTimeout(() => setStage('hero'), 2150);
    const t3 = setTimeout(() => setStage('done'), 3450);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const isIntro = stage !== 'done';

  const filtered = SERVICES.filter((s) => {
    const matchesCat = activeCategory === 'All' || s.category === activeCategory;
    const matchesSearch =
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.provider.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const openSlotModal = (service) => {
    setSelectedService(service);
    setSelectedSlot(service.slots[0]);
  };

  const confirmBooking = () => {
    if (!selectedService || !selectedSlot) return;

    const formattedDate = new Date(selectedDate).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

    const newBooking = {
      id: `BK-${Date.now().toString().slice(-5)}`,
      service: selectedService.title,
      provider: selectedService.provider,
      area: selectedService.area,
      date: formattedDate,
      slot: selectedSlot,
      price: selectedService.price,
      status: 'Requested',
      reviewed: false,
    };

    const existing = JSON.parse(localStorage.getItem('serveease_bookings') || '[]');
    localStorage.setItem('serveease_bookings', JSON.stringify([newBooking, ...existing]));

    setSelectedService(null);
    navigate('/customer');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-violet-100/70 via-purple-50 to-white overflow-x-hidden">
      {/* Inline keyframes for cartoon Wrench vs Hammer fight & comic cloud */}
      <style>{`
        @keyframes cartoonWrenchFight {
          0%   { transform: translateX(-160px) rotate(-18deg) scale(0.85); opacity: 0; }
          18%  { transform: translateX(-60px) rotate(12deg) scale(1); opacity: 1; }
          34%  { transform: translateX(-85px) translateY(-14px) rotate(-20deg) scale(1.05); }
          50%  { transform: translateX(-18px) translateY(0) rotate(22deg) scale(1.1); }
          66%  { transform: translateX(-58px) translateY(-10px) rotate(-14deg) scale(1); }
          84%  { transform: translateX(-12px) translateY(-4px) rotate(28deg) scale(1.12); }
          100% { transform: translateX(0px) rotate(40deg) scale(0.35); opacity: 0; }
        }
        @keyframes cartoonHammerFight {
          0%   { transform: translateX(160px) rotate(18deg) scale(0.85); opacity: 0; }
          18%  { transform: translateX(60px) rotate(-12deg) scale(1); opacity: 1; }
          34%  { transform: translateX(85px) translateY(-14px) rotate(20deg) scale(1.05); }
          50%  { transform: translateX(18px) translateY(0) rotate(-22deg) scale(1.1); }
          66%  { transform: translateX(58px) translateY(-10px) rotate(14deg) scale(1); }
          84%  { transform: translateX(12px) translateY(-4px) rotate(-28deg) scale(1.12); }
          100% { transform: translateX(0px) rotate(-40deg) scale(0.35); opacity: 0; }
        }
        @keyframes comicCloudPop {
          0%   { transform: scale(0.2) rotate(-15deg); opacity: 0; }
          35%  { transform: scale(1.22) rotate(8deg); opacity: 1; }
          55%  { transform: scale(0.95) rotate(-5deg); opacity: 1; }
          75%  { transform: scale(1.08) rotate(3deg); opacity: 1; }
          100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }
        @keyframes bonkSpark {
          0%, 42% { transform: scale(0); opacity: 0; }
          50% { transform: scale(1.25); opacity: 1; }
          62% { transform: scale(0); opacity: 0; }
          78% { transform: scale(0); opacity: 0; }
          86% { transform: scale(1.35); opacity: 1; }
          100% { transform: scale(0); opacity: 0; }
        }
        .animate-cartoon-wrench {
          animation: cartoonWrenchFight 1.35s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .animate-cartoon-hammer {
          animation: cartoonHammerFight 1.35s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .animate-comic-cloud {
          animation: comicCloudPop 0.75s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .animate-bonk-spark {
          animation: bonkSpark 1.35s ease-out forwards;
        }
      `}</style>

      {/* Hero section: dark midnight indigo-violet-blue gradient that slides up smoothly */}
      <div
        onClick={() => isIntro && setStage('done')}
        className={`relative overflow-hidden will-change-[padding,border-radius] transition-[padding,border-radius,box-shadow] duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isIntro
            ? 'pt-[26vh] pb-[34vh] rounded-b-none cursor-pointer'
            : 'pt-10 pb-8 rounded-b-[2.5rem] shadow-xl shadow-slate-950/30'
        }`}
        style={{
          background:
            'radial-gradient(circle at 18% 22%, rgba(67, 56, 202, 0.55) 0%, transparent 45%), radial-gradient(circle at 82% 28%, rgba(109, 40, 217, 0.48) 0%, transparent 48%), radial-gradient(circle at 50% 90%, rgba(30, 64, 175, 0.5) 0%, transparent 52%), radial-gradient(circle at 75% 75%, rgba(255, 255, 255, 0.08) 0%, transparent 40%), linear-gradient(135deg, #070614 0%, #0f102b 32%, #1b1647 68%, #0a1430 100%)',
        }}
      >
        {/* Subtle atmospheric glow orbs */}
        <div className="pointer-events-none absolute -top-28 -left-24 w-80 h-80 rounded-full bg-indigo-600/20 blur-3xl" />
        <div className="pointer-events-none absolute top-6 -right-24 w-96 h-96 rounded-full bg-violet-600/18 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 left-1/2 -translate-x-1/2 w-[38rem] h-52 rounded-full bg-blue-500/15 blur-3xl" />

        {/* Stage 1 & 2: Playful cartoon Wrench vs Hammer fight -> puffy circle lump */}
        {(stage === 'fight' || stage === 'collide') && (
          <div className="relative z-20 flex flex-col items-center justify-center min-h-[240px]">
            {stage === 'fight' && (
              <div className="relative flex items-center justify-center w-80 h-44">
                {/* Mr. Wrench (Cartoon SVG with angry eyebrows & determined smile) */}
                <div className="absolute animate-cartoon-wrench">
                  <svg width="96" height="96" viewBox="0 0 100 100" fill="none">
                    {/* Handle */}
                    <rect x="41" y="40" width="18" height="48" rx="9" fill="#60A5FA" stroke="#1E3A8A" strokeWidth="4" />
                    {/* Wrench head */}
                    <path
                      d="M32 16C22 22 20 35 28 43C33 48 41 49 48 46L52 46C59 49 67 48 72 43C80 35 78 22 68 16L62 28L50 32L38 28L32 16Z"
                      fill="#93C5FD"
                      stroke="#1E3A8A"
                      strokeWidth="4"
                      strokeLinejoin="round"
                    />
                    {/* Cute cartoon eyes */}
                    <circle cx="43" cy="54" r="4.5" fill="white" stroke="#1E3A8A" strokeWidth="2" />
                    <circle cx="57" cy="54" r="4.5" fill="white" stroke="#1E3A8A" strokeWidth="2" />
                    <circle cx="44.5" cy="54" r="2" fill="#0F172A" />
                    <circle cx="58.5" cy="54" r="2" fill="#0F172A" />
                    {/* Playful determined eyebrows */}
                    <path d="M38 47L46 50" stroke="#1E3A8A" strokeWidth="2.8" strokeLinecap="round" />
                    <path d="M62 47L54 50" stroke="#1E3A8A" strokeWidth="2.8" strokeLinecap="round" />
                    {/* Little grin */}
                    <path d="M44 63Q50 68 56 63" stroke="#1E3A8A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                  </svg>
                </div>

                {/* Comic BONK burst in the middle on impact */}
                <div className="absolute z-10 animate-bonk-spark pointer-events-none">
                  <svg width="70" height="70" viewBox="0 0 80 80" fill="none">
                    <path
                      d="M40 4L47 26L70 18L55 36L76 46L53 49L58 72L40 56L22 72L27 49L4 46L25 36L10 18L33 26L40 4Z"
                      fill="#FDE047"
                      stroke="#92400E"
                      strokeWidth="3"
                    />
                  </svg>
                </div>

                {/* Mr. Hammer (Cartoon SVG with fierce goofy face) */}
                <div className="absolute animate-cartoon-hammer">
                  <svg width="96" height="96" viewBox="0 0 100 100" fill="none">
                    {/* Wooden handle */}
                    <rect x="42" y="38" width="16" height="50" rx="8" fill="#FBBF24" stroke="#78350F" strokeWidth="4" />
                    {/* Hammer head */}
                    <rect x="20" y="16" width="60" height="28" rx="8" fill="#C4B5FD" stroke="#312E81" strokeWidth="4" />
                    {/* Cute cartoon eyes on hammer head */}
                    <circle cx="40" cy="30" r="4.8" fill="white" stroke="#312E81" strokeWidth="2" />
                    <circle cx="60" cy="30" r="4.8" fill="white" stroke="#312E81" strokeWidth="2" />
                    <circle cx="38.5" cy="30" r="2.2" fill="#0F172A" />
                    <circle cx="58.5" cy="30" r="2.2" fill="#0F172A" />
                    {/* Playful fierce eyebrows */}
                    <path d="M35 22L44 25" stroke="#312E81" strokeWidth="2.8" strokeLinecap="round" />
                    <path d="M65 22L56 25" stroke="#312E81" strokeWidth="2.8" strokeLinecap="round" />
                    {/* Open cheeky mouth */}
                    <path d="M44 37Q50 42 56 37" stroke="#312E81" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                  </svg>
                </div>
              </div>
            )}

            {stage === 'collide' && (
              <div className="relative flex items-center justify-center animate-comic-cloud">
                {/* Puffy cartoon circle lump / dust cloud */}
                <svg width="168" height="168" viewBox="0 0 180 180" fill="none">
                  <circle cx="90" cy="90" r="58" fill="#E0E7FF" />
                  <circle cx="56" cy="76" r="34" fill="#C7D2FE" />
                  <circle cx="126" cy="78" r="34" fill="#DDD6FE" />
                  <circle cx="72" cy="120" r="32" fill="#BAE6FD" />
                  <circle cx="114" cy="118" r="30" fill="#E0E7FF" />
                  <circle cx="90" cy="58" r="34" fill="#F5F3FF" />
                  {/* Playful dizzy stars popping out */}
                  <text x="28" y="48" fontSize="20" fill="#FDE047">✦</text>
                  <text x="138" y="46" fontSize="18" fill="#FDE047">✦</text>
                  <text x="142" y="138" fontSize="16" fill="#7DD3FC">✦</text>
                </svg>
                <span className="absolute text-sm font-black tracking-wider text-indigo-900 uppercase">
                  POOF!
                </span>
              </div>
            )}

            <p className="text-xs font-semibold text-indigo-200/85 mt-4 tracking-wide">
              {stage === 'fight' ? 'Wrench vs Hammer...' : 'Teamwork makes it happen!'}
            </p>
          </div>
        )}

        {/* Stage 3 & 4: Circle drags the sentences into view, then slides up smoothly */}
        <div
          className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            stage === 'fight' || stage === 'collide'
              ? 'opacity-0 scale-75 h-0 overflow-hidden pointer-events-none'
              : 'opacity-100 scale-100 h-auto'
          }`}
        >
          <div
            className={`text-center max-w-3xl mx-auto will-change-transform transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              stage === 'hero' ? 'scale-[1.06] translate-y-1' : 'scale-100 translate-y-0'
            }`}
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-white/15 backdrop-blur-md border border-white/30 px-3.5 py-1.5 rounded-full shadow-sm mb-4">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-200" /> Trusted local professionals near you
            </span>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight drop-shadow-sm">
              Home services,{' '}
              <span className="bg-gradient-to-r from-sky-200 via-violet-100 to-white bg-clip-text text-transparent">
                booked in seconds
              </span>
            </h1>

            <p className="text-indigo-50/90 mt-3 text-sm sm:text-lg font-medium max-w-2xl mx-auto">
              Pick a verified electrician, plumber, AC technician, or cleaner and track your booking live.
            </p>

            {/* Search bar & Categories smoothly unfold once hero slides up */}
            <div
              className={`grid transition-[grid-template-rows,opacity,margin] duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] delay-150 ${
                stage !== 'done'
                  ? 'grid-rows-[0fr] opacity-0 mt-0 pointer-events-none'
                  : 'grid-rows-[1fr] opacity-100 mt-6'
              }`}
            >
              <div className="overflow-hidden">
                <div className="relative max-w-lg mx-auto">
                  <Search className="w-4 h-4 text-indigo-400 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search for AC repair, plumber, cleaning..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-white/95 backdrop-blur-sm border border-white/60 rounded-2xl text-sm text-slate-800 shadow-lg focus:outline-none focus:ring-2 focus:ring-sky-300"
                  />
                </div>

                <div className="flex flex-wrap justify-center gap-2 mt-5 pb-1">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer btn-smooth ${
                        activeCategory === cat
                          ? 'bg-white text-indigo-700 shadow-md'
                          : 'bg-white/15 text-white border border-white/30 backdrop-blur-sm hover:bg-white/25'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Subtle scroll hint during hero hold */}
            <div
              className={`transition-all duration-700 ease-out overflow-hidden ${
                stage === 'hero' ? 'max-h-16 opacity-100 mt-10' : 'max-h-0 opacity-0 mt-0'
              }`}
            >
              <span className="inline-flex items-center gap-1 text-xs font-medium text-white/85 animate-bounce">
                Exploring services <ChevronDown className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Service Cards Grid: glides up gently in sync with the hero */}
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pb-16 will-change-transform transition-[transform,opacity] duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] delay-200 ${
          stage !== 'done'
            ? 'opacity-0 translate-y-12 pointer-events-none'
            : 'opacity-100 translate-y-0'
        }`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((service) => (
            <div
              key={service.id}
              className="bg-white/90 backdrop-blur-sm border border-purple-200/70 rounded-2xl p-6 shadow-sm flex flex-col justify-between box-smooth"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-violet-700 bg-violet-50 border border-violet-200/60 px-2.5 py-0.5 rounded-full">
                    {service.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    {service.rating} ({service.reviews})
                  </span>
                </div>

                <h2 className="text-lg font-bold text-slate-900">
                  {service.title}
                </h2>
                <p className="text-sm text-slate-600 mt-0.5">{service.provider}</p>

                <div className="flex flex-col gap-1.5 text-xs text-slate-500 mt-4">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-violet-500" /> {service.area}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-violet-500" /> Next slot: {service.slot}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between mt-6 pt-4 border-t border-purple-100">
                <div>
                  <span className="text-[11px] text-slate-400 block">Starts at</span>
                  <span className="text-xl font-extrabold text-slate-900">
                    ₹{service.price}
                  </span>
                </div>
                <button
                  onClick={() => openSlotModal(service)}
                  className="inline-flex items-center gap-1.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl cursor-pointer shadow-md shadow-violet-500/20 btn-smooth"
                >
                  Book Slot <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Time Slot Selection Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-purple-200 rounded-2xl max-w-md w-full p-6 shadow-xl animate-fade-up">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  {selectedService.title}
                </h3>
                <p className="text-sm text-slate-500">{selectedService.provider}</p>
              </div>
              <button
                onClick={() => setSelectedService(null)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mb-5">
              <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-2">
                <Calendar className="w-3.5 h-3.5 text-violet-500" /> Select Date
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full border border-purple-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>

            <div className="mb-6">
              <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-2">
                <Clock className="w-3.5 h-3.5 text-violet-500" /> Select Time Slot
              </label>
              <div className="grid grid-cols-3 gap-2">
                {selectedService.slots.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => setSelectedSlot(slot)}
                    className={`py-2 px-2 rounded-xl text-xs font-semibold border cursor-pointer btn-smooth ${
                      selectedSlot === slot
                        ? 'bg-violet-600 text-white border-violet-600 shadow-sm'
                        : 'bg-purple-50/50 text-slate-700 border-purple-200 hover:border-violet-400'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-purple-100">
              <div>
                <span className="text-[11px] text-slate-400 block">Total Amount</span>
                <span className="text-xl font-extrabold text-slate-900">
                  ₹{selectedService.price}
                </span>
              </div>
              <button
                onClick={confirmBooking}
                className="inline-flex items-center gap-1.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl cursor-pointer shadow-md shadow-violet-500/20 btn-smooth"
              >
                Book Now <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}