import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  motion, AnimatePresence, useScroll, useTransform,
  useSpring, useInView, animate
} from 'framer-motion';
import { Search, Ticket, ArrowRight, X } from 'lucide-react';
import { FilterBar, DiscoveryGrid } from './components/Events';
import { BookingModal } from './components/BookingSystem';

// ─── VelTech Logo — uses real logo images ────────────────────────────────────
const VelTechLogo = ({ compact = false }) => (
  <img
    src={compact ? '/Main Logo.png' : '/Main Logo.png'}
    alt="Vel Tech Rangarajan Dr. Sagunthala R&D Institute of Science and Technology"
    className={compact ? 'h-14 w-auto object-contain' : 'h-32 w-auto object-contain'}
    draggable={false}
  />
);

// ─── Event Data ───────────────────────────────────────────────────────────────
const EVENTS = [
  { id:1,  title:'CodeRush Hackathon',       club:'Coding Guild',          category:'Tech',           date:'Apr 15, 2025', time:'10:00 AM', location:'VelTech CS Block, Lab 3',      price:0,   capacity:100, booked:72,  image:'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80' },
  { id:2,  title:'AI & ML Deep Dive',        club:'Coding Guild',          category:'Tech',           date:'May 05, 2025', time:'9:00 AM',  location:'VelTech Seminar Hall 1',       price:150, capacity:60,  booked:45,  image:'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=800&q=80' },
  { id:3,  title:'Web Dev Bootcamp',         club:'Coding Guild',          category:'Tech',           date:'May 18, 2025', time:'9:00 AM',  location:'VelTech Innovation Lab',       price:0,   capacity:40,  booked:10,  image:'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=800&q=80' },
  { id:4,  title:'RoboWars Championship',    club:'Robotics Club',         category:'Robotics',       date:'Apr 20, 2025', time:'2:00 PM',  location:'VelTech Indoor Stadium',       price:80,  capacity:200, booked:180, image:'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80' },
  { id:5,  title:'Drone Racing Open',        club:'Robotics Club',         category:'Robotics',       date:'Apr 25, 2025', time:'11:00 AM', location:'VelTech Sports Ground',        price:100, capacity:50,  booked:48,  image:'https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=800&q=80' },
  { id:6,  title:'Grand Poetry Slam',        club:'Literary Circle',       category:'Arts & Culture', date:'Apr 18, 2025', time:'5:00 PM',  location:'VelTech Amphitheatre',         price:0,   capacity:80,  booked:30,  image:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80' },
  { id:7,  title:'Forensics Debate Night',   club:'Literary Circle',       category:'Arts & Culture', date:'May 10, 2025', time:'3:00 PM',  location:'VelTech Arts Block, Rm 102',   price:0,   capacity:60,  booked:12,  image:'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80' },
  { id:8,  title:'Bio-Genomics Summit',      club:'Science Society',       category:'Sciences',       date:'May 12, 2025', time:'10:30 AM', location:'VelTech Science Block S1',     price:120, capacity:80,  booked:55,  image:'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=800&q=80' },
  { id:9,  title:'Chemistry Olympiad Prep',  club:'Science Society',       category:'Sciences',       date:'May 20, 2025', time:'2:00 PM',  location:'VelTech Chemistry Lab 2',      price:50,  capacity:30,  booked:18,  image:'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=800&q=80' },
  { id:10, title:'Startup Pitch Fest',       club:'Entrepreneurship Cell', category:'Business',       date:'Apr 28, 2025', time:'1:00 PM',  location:'VelTech Innovation Hub',       price:200, capacity:120, booked:95,  image:'https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=800&q=80' },
  { id:11, title:'Finance & Markets Boot',   club:'Entrepreneurship Cell', category:'Business',       date:'May 8, 2025',  time:'10:00 AM', location:'VelTech Seminar Hall 2',       price:180, capacity:90,  booked:60,  image:'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80' },
  { id:12, title:'Unplugged Live Concert',   club:'Music Society',         category:'Music',          date:'Apr 30, 2025', time:'6:00 PM',  location:'VelTech Open Air Stage',       price:0,   capacity:300, booked:240, image:'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80' },
];

// ─── SVG Illustrations ────────────────────────────────────────────────────────
const RoboticsIllustration = () => (
  <svg viewBox="0 0 120 120" fill="none" className="w-24 h-24 mx-auto">
    <circle cx="60" cy="62" r="28" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4 3"/>
    <rect x="42" y="44" width="36" height="26" rx="5" stroke="#f59e0b" strokeWidth="1.5"/>
    <rect x="50" y="52" width="8" height="8" rx="2" fill="#fcd34d" opacity="0.9"/>
    <rect x="62" y="52" width="8" height="8" rx="2" fill="#fcd34d" opacity="0.9"/>
    <path d="M50 66 Q60 72 70 66" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round"/>
    <rect x="54" y="36" width="12" height="9" rx="2" stroke="#f59e0b" strokeWidth="1.5"/>
    <line x1="60" y1="36" x2="60" y2="44" stroke="#f59e0b" strokeWidth="1.5"/>
    <line x1="36" y1="52" x2="42" y2="57" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="36" y1="64" x2="42" y2="60" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="84" y1="52" x2="78" y2="57" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="84" y1="64" x2="78" y2="60" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round"/>
    <circle cx="36" cy="58" r="3" stroke="#f59e0b" strokeWidth="1.5"/>
    <circle cx="84" cy="58" r="3" stroke="#f59e0b" strokeWidth="1.5"/>
  </svg>
);
const LiteraryIllustration = () => (
  <svg viewBox="0 0 120 120" fill="none" className="w-24 h-24 mx-auto">
    <path d="M28 85 L60 35 L92 85" stroke="#f59e0b" strokeWidth="1.5" strokeLinejoin="round"/>
    <path d="M60 35 L60 88" stroke="#f59e0b" strokeWidth="1.5"/>
    <path d="M36 72 L84 72" stroke="#f59e0b" strokeWidth="1.5"/>
    <path d="M32 80 L88 80" stroke="#f59e0b" strokeWidth="1.5"/>
    <path d="M60 35 Q65 28 70 32" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M70 32 Q74 25 68 22 Q72 18 75 24" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="42" y1="60" x2="54" y2="60" stroke="#fcd34d" strokeWidth="1" opacity="0.6"/>
    <line x1="66" y1="60" x2="78" y2="60" stroke="#fcd34d" strokeWidth="1" opacity="0.6"/>
    <circle cx="60" cy="91" r="3" fill="#f59e0b" opacity="0.8"/>
  </svg>
);
const CodingIllustration = () => (
  <svg viewBox="0 0 120 120" fill="none" className="w-24 h-24 mx-auto">
    <rect x="22" y="32" width="76" height="58" rx="6" stroke="#f59e0b" strokeWidth="1.5"/>
    <line x1="22" y1="46" x2="98" y2="46" stroke="#f59e0b" strokeWidth="1.5"/>
    <circle cx="32" cy="39" r="2.5" fill="#fcd34d" opacity="0.8"/>
    <circle cx="40" cy="39" r="2.5" fill="#f59e0b" opacity="0.5"/>
    <circle cx="48" cy="39" r="2.5" fill="#f59e0b" opacity="0.3"/>
    <path d="M40 62 L32 68 L40 74" stroke="#fcd34d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M80 62 L88 68 L80 74" stroke="#fcd34d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <line x1="55" y1="58" x2="65" y2="78" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const CLUBS_GALLERY = [
  { name:'Robotics Club',         tagline:'Build. Automate. Compete.', desc:'From combat robots to autonomous drones — engineers pushing the limits of mechanical and electronic design.', Illustration:RoboticsIllustration, events:2, members:85,  from:'left'   },
  { name:'Literary Circle',       tagline:'Read. Write. Speak.',       desc:'Poetry slams, debate nights, creative writing workshops. A space for every voice on campus.',                  Illustration:LiteraryIllustration,  events:2, members:120, from:'bottom' },
  { name:'Coding Guild',          tagline:'Code. Hack. Deploy.',       desc:'Competitive programming, hackathons, and cutting-edge workshops on AI, web, and systems design.',               Illustration:CodingIllustration,    events:3, members:200, from:'right'  },
];

// ─── Animated Counter ─────────────────────────────────────────────────────────
// accepts a reset key so counter re-fires each time we navigate back
function Counter({ to, suffix = '', animKey }) {
  const ref   = useRef(null);
  const inView = useInView(ref, { once: false, margin: '-40px' });
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (!inView) return;
    const num = parseFloat(to.replace(/[^0-9.]/g, ''));
    const hasPlus = to.includes('+');
    const isDecimal = to.includes('.');
    const ctrl = animate(0, num, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: v => setDisplay(isDecimal ? v.toFixed(1) : Math.floor(v).toLocaleString() + (hasPlus ? '+' : '')),
    });
    return ctrl.stop;
  }, [inView, to, animKey]);

  return <span ref={ref}>{display}{suffix}</span>;
}

// ─── SVG Wave Divider ─────────────────────────────────────────────────────────
function WaveDivider({ flip = false }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: false, margin: '-40px' });
  return (
    <div ref={ref} className="relative h-16 overflow-hidden my-2 pointer-events-none">
      <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="w-full h-full" style={{ transform: flip ? 'scaleX(-1)' : 'none' }}>
        <motion.path d="M0 30 C200 0 400 60 600 30 C800 0 1000 60 1200 30"
          stroke="rgba(245,158,11,0.22)" strokeWidth="1.5" fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
          transition={{ duration: 1.4, ease: 'easeInOut' }}
        />
        <motion.path d="M0 38 C200 8 400 68 600 38 C800 8 1000 68 1200 38"
          stroke="rgba(245,158,11,0.08)" strokeWidth="1" fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
          transition={{ duration: 1.7, ease: 'easeInOut', delay: 0.2 }}
        />
      </svg>
    </div>
  );
}

// ─── Word-by-word text reveal — replays every time inView fires ───────────────
function RevealText({ text, className = '', delay = 0 }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: false, margin: '-60px' });
  return (
    <span ref={ref} className={className} aria-label={text}>
      {text.split(' ').map((word, i) => (
        <motion.span key={i} className="inline-block mr-[0.25em]"
          initial={{ opacity: 0, y: 22, filter: 'blur(6px)' }}
          animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 22, filter: 'blur(6px)' }}
          transition={{ duration: 0.5, delay: delay + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
        >{word}</motion.span>
      ))}
    </span>
  );
}

// ─── Club card — directional entrance, replays on re-enter ───────────────────
function ClubCard({ club, index }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: false, margin: '-80px' });
  const fromX  = club.from === 'left' ? -70 : club.from === 'right' ? 70 : 0;
  const fromY  = club.from === 'bottom' ? 60 : 20;
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, x: fromX, y: fromY }}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: fromX, y: fromY }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div whileHover={{ y: -10, transition: { duration: 0.3 } }}
        className="glass-card rounded-3xl p-8 text-center border-amber-900/15 transition-all duration-300 card-hover-gold h-full">
        <motion.div className="mb-6"
          animate={inView ? { y: [0, -8, 0] } : {}}
          transition={{ duration: 4 + index, repeat: Infinity, ease: 'easeInOut', delay: index * 0.6 }}
        >
          <club.Illustration />
        </motion.div>
        <h3 className="font-display text-xl font-bold text-[#f0ebe1] mb-1">{club.name}</h3>
        <p className="text-amber-500/80 text-xs font-bold uppercase tracking-widest mb-3">{club.tagline}</p>
        <p className="text-[#8a7e6e] text-sm leading-relaxed mb-6">{club.desc}</p>
        <div className="divider-gold mb-5" />
        <div className="flex justify-center gap-8">
          {[{ v: club.events, l: 'Events' }, { v: club.members, l: 'Members' }].map(({ v, l }) => (
            <div key={l} className="text-center">
              <p className="text-gold font-bold text-lg font-display">{v}</p>
              <p className="text-[#6a5e4e] text-[11px] uppercase tracking-wider">{l}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Scroll Progress Bar ──────────────────────────────────────────────────────
function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  return (
    <motion.div className="fixed top-0 left-0 right-0 h-[3px] z-[60] origin-left"
      style={{ scaleX, background: 'linear-gradient(90deg,#b45309,#f59e0b,#fcd34d)', boxShadow: '0 0 12px rgba(245,158,11,0.7)' }}
    />
  );
}

// ─── Parallax Hero ────────────────────────────────────────────────────────────
function ParallaxHero({ onExplore, onTickets }) {
  const ref     = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y       = useTransform(scrollYProgress, [0, 1], ['0%', '35%']);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale   = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
  const orbY1   = useTransform(scrollYProgress, [0, 1], ['0px', '-80px']);
  const orbY2   = useTransform(scrollYProgress, [0, 1], ['0px', '-45px']);

  return (
    <section ref={ref} className="relative pt-36 pb-28 px-6 text-center overflow-hidden texture-overlay min-h-[92vh] flex flex-col items-center justify-center">
      <motion.div style={{ y: orbY1 }} className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-[-5%] left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full blur-[130px]"
          style={{ background: 'radial-gradient(circle,rgba(22,101,52,0.28) 0%,transparent 65%)' }} />
        <div className="absolute top-24 right-[12%] w-72 h-72 rounded-full blur-[90px]"
          style={{ background: 'radial-gradient(circle,rgba(180,83,9,0.18) 0%,transparent 65%)' }} />
      </motion.div>
      <motion.div style={{ y: orbY2 }} className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute bottom-10 left-[8%] w-56 h-56 rounded-full blur-[70px]"
          style={{ background: 'radial-gradient(circle,rgba(120,50,10,0.12) 0%,transparent 65%)' }} />
      </motion.div>

      <motion.div style={{ y, opacity, scale }} className="relative z-10 flex flex-col items-center">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 glass-card px-4 py-1.5 rounded-full text-amber-400/90 text-xs font-bold mb-8 border-amber-800/25 uppercase tracking-widest">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute h-full w-full rounded-full bg-amber-400 opacity-75" />
            <span className="relative h-2 w-2 rounded-full bg-amber-400" />
          </span>
          VelTech University · Official Student Event Platform
        </motion.div>

        <h1 className="font-display text-5xl md:text-[68px] font-bold tracking-tight leading-[1.06] mb-7 max-w-4xl">
          <RevealText text="Your Campus Life," className="text-[#f0ebe1]" delay={0.1} />
          <br />
          <RevealText text="Supercharged." className="text-gold" delay={0.35} />
        </h1>

        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
          className="text-[#9a8c7c] text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
          Discover events across <span className="text-[#f0ebe1] font-semibold">7 student clubs</span> at
          <span className="text-amber-400 font-semibold"> VelTech University</span>, Avadi.
          Book tickets, track your campus schedule, and never miss a moment.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85 }}
          className="flex items-center justify-center gap-4 flex-wrap">
          <button onClick={onExplore} className="btn-gold px-8 py-3.5 rounded-2xl font-bold flex items-center gap-2 group">
            Explore Events <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button onClick={onTickets} className="btn-emerald px-8 py-3.5 rounded-2xl font-bold">My Tickets</button>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div style={{ opacity }} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[#5a4e3e] text-xs uppercase tracking-widest">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className="w-5 h-8 rounded-full border border-amber-800/30 flex items-start justify-center p-1">
          <div className="w-1 h-2 rounded-full bg-amber-600/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}

// ─── My Tickets ───────────────────────────────────────────────────────────────
function MyTickets({ tickets, onBack }) {
  return (
    <motion.div key="tv" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }} className="max-w-3xl mx-auto px-4 pt-10 pb-32">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h2 className="font-display text-3xl font-bold text-[#f0ebe1]">My Tickets</h2>
          <p className="text-[#8a7e6e] mt-1 text-sm">{tickets.length} booking{tickets.length !== 1 ? 's' : ''} confirmed</p>
        </div>
        <button onClick={onBack} className="glass-card px-5 py-2.5 rounded-xl text-[#c8b89a] text-sm font-semibold border-amber-900/25 hover:border-amber-700/40 transition-all">
          ← Events
        </button>
      </div>
      {tickets.length === 0 ? (
        <div className="text-center py-24 glass-card rounded-3xl border-amber-900/15">
          <div className="text-5xl mb-4">🎟️</div>
          <h3 className="font-display text-xl font-bold text-[#f0ebe1] mb-2">No tickets yet</h3>
          <p className="text-[#8a7e6e] text-sm">Reserve an event to see your bookings here</p>
        </div>
      ) : (
        <div className="space-y-4">
          {tickets.map((t, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }} className="glass-card rounded-2xl overflow-hidden flex border-amber-800/15">
              <div className="w-1.5 shrink-0" style={{ background: 'linear-gradient(to bottom,#f59e0b,#b45309,#065f46)' }} />
              <div className="flex-1 p-5 flex gap-4">
                <img src={t.event.image} alt={t.event.title} className="w-20 h-20 rounded-xl object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-widest text-amber-600/80 mb-0.5">{t.event.club}</p>
                      <h3 className="text-[#f0ebe1] font-bold leading-tight">{t.event.title}</h3>
                    </div>
                    <span className="text-[10px] text-emerald-400 border border-emerald-700/40 bg-emerald-900/20 px-2.5 py-1 rounded-full font-bold shrink-0">✓ Confirmed</span>
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-[#8a7e6e] text-[11px]">
                    <span>📅 {t.event.date}</span>
                    <span>📍 {t.event.location}</span>
                    <span>🎟 {t.form.tickets} ticket{t.form.tickets > 1 ? 's' : ''}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [category, setCategory] = useState('All');
  const [query, setQuery]       = useState('');
  const [event, setEvent]       = useState(null);
  const [tickets, setTickets]   = useState([]);
  const [view, setView]         = useState('home');
  const [navSolid, setNavSolid] = useState(false);
  // homeKey increments every time we navigate back → forces full remount of home view
  const [homeKey, setHomeKey]   = useState(0);

  useEffect(() => {
    const fn = () => setNavSolid(window.scrollY > 60);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const goHome = () => {
    setHomeKey(k => k + 1);   // forces remount → all animations reset + replay
    setView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filtered = useMemo(() => EVENTS.filter(e => {
    const mc = category === 'All' || e.category === category;
    const mq = !query || [e.title, e.club, e.category].some(s => s.toLowerCase().includes(query.toLowerCase()));
    return mc && mq;
  }), [category, query]);

  const confirmBooking = (ev, form) => {
    setTickets(p => [...p, { event: ev, form }]);
    setTimeout(() => { setEvent(null); setView('tickets'); }, 150);
  };

  return (
    <div className="page-bg min-h-screen text-[#f0ebe1]">
      <ScrollProgressBar />

      {/* ── Navbar ── */}
      <motion.nav className={`fixed inset-x-0 top-[3px] z-40 transition-all duration-500 ${navSolid ? 'glass-nav' : ''}`}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          {/* VelTech Logo */}
          <button onClick={goHome} className="flex items-center shrink-0 group">
            <motion.div whileHover={{ scale: 1.04 }} transition={{ type: 'spring', stiffness: 300 }}>
              <VelTechLogo compact />
            </motion.div>
          </button>

          {/* Search */}
          <div className="relative flex-1 max-w-sm hidden md:block">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8a7e6e] pointer-events-none" />
            <input value={query} onChange={e => { setQuery(e.target.value); setView('home'); setHomeKey(k => k + 1); }}
              placeholder="Search events, clubs…" className="input-academic w-full pl-9 pr-9 py-2.5 text-sm" />
            {query && <button onClick={() => setQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8a7e6e] hover:text-[#f0ebe1]"><X size={14} /></button>}
          </div>

          {/* My Tickets */}
          <button onClick={() => view === 'tickets' ? goHome() : setView('tickets')}
            className="relative btn-emerald px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 shrink-0">
            <Ticket size={15} /><span className="hidden sm:inline">My Tickets</span>
            {tickets.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full btn-gold text-stone-900 text-[10px] font-bold flex items-center justify-center">{tickets.length}</span>
            )}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence mode="wait">
        {view === 'tickets' ? (
          <motion.div key="tv" className="pt-16" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <MyTickets tickets={tickets} onBack={goHome} />
          </motion.div>
        ) : (
          <motion.div key={`hv-${homeKey}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>

            {/* ── Hero ── */}
            <ParallaxHero
              onExplore={() => document.getElementById('events-section').scrollIntoView({ behavior: 'smooth' })}
              onTickets={() => setView('tickets')}
            />

            <WaveDivider />

            {/* ── Stat Band ── */}
            <div className="stat-band py-6">
              <div className="max-w-4xl mx-auto px-6">
                <div className="flex flex-wrap justify-center gap-12">
                  {[
                    { raw: '12+',   suffix: '',   label: 'Events'        },
                    { raw: '7',     suffix: '',   label: 'Student Clubs' },
                    { raw: '8000+', suffix: '',   label: 'VT Students'   },
                    { raw: '4.9',   suffix: ' ★', label: 'Avg. Rating'  },
                  ].map((s, i) => (
                    <motion.div key={i} className="text-center"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: false, margin: '-40px' }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}>
                      <p className="text-gold text-2xl font-display font-bold">
                        <Counter to={s.raw} suffix={s.suffix} animKey={homeKey} />
                      </p>
                      <p className="text-[#6a5e4e] text-xs uppercase tracking-widest mt-0.5">{s.label}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            <WaveDivider flip />

            {/* ── Club Gallery ── */}
            <section className="max-w-7xl mx-auto px-6 py-24">
              <div className="text-center mb-16">
                <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: false, margin: '-60px' }}
                  className="text-amber-600/80 text-xs font-bold uppercase tracking-widest mb-3">VelTech Member Clubs</motion.p>
                <h2 className="font-display text-4xl font-bold mb-3">
                  <RevealText text="Club Gallery" className="text-[#f0ebe1]" />
                </h2>
                <motion.div className="w-16 h-px mx-auto divider-gold"
                  initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: false, margin: '-60px' }}
                  transition={{ duration: 0.8 }} style={{ transformOrigin: 'center' }} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {CLUBS_GALLERY.map((club, i) => <ClubCard key={club.name} club={club} index={i} />)}
              </div>
            </section>

            <WaveDivider />

            {/* ── Events Section ── */}
            <section id="events-section" className="max-w-7xl mx-auto px-6 py-16 pb-32">
              <div className="flex flex-col items-center mb-14">
                <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: false, margin: '-60px' }}
                  className="text-amber-600/80 text-xs font-bold uppercase tracking-widest mb-3">Discover & Book</motion.p>
                <h2 className="font-display text-4xl font-bold mb-3 text-center">
                  <RevealText text="Upcoming Events" className="text-[#f0ebe1]" />
                </h2>
                <motion.div className="w-16 h-px divider-gold mb-8"
                  initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: false, margin: '-60px' }}
                  transition={{ duration: 0.8 }} style={{ transformOrigin: 'center' }} />

                {/* Mobile search */}
                <div className="relative w-full max-w-sm mb-6 md:hidden">
                  <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8a7e6e]" />
                  <input value={query} onChange={e => setQuery(e.target.value)}
                    className="input-academic w-full pl-9 pr-4 py-2.5 text-sm" placeholder="Search events…" />
                </div>

                {query && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[#8a7e6e] text-sm mb-6">
                    <span className="text-[#f0ebe1] font-semibold">{filtered.length}</span> results for "
                    <span className="text-amber-400">{query}</span>"
                    <button onClick={() => setQuery('')} className="ml-2 text-[#5a4e3e] hover:text-red-400 transition-colors">× Clear</button>
                  </motion.p>
                )}

                <FilterBar active={category} onChange={setCategory} />
              </div>

              <AnimatePresence mode="wait">
                <DiscoveryGrid key={category + query} events={filtered} onBook={setEvent} />
              </AnimatePresence>
            </section>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Footer ── */}
      <footer className="border-t py-14 text-center" style={{ borderColor: 'rgba(245,158,11,0.10)' }}>
        <div className="flex flex-col items-center gap-2">
          <div className="bg-white/95 rounded-2xl px-8 py-4 shadow-2xl shadow-amber-900/25 inline-block">
            <VelTechLogo compact={false} />
          </div>
          <p className="text-amber-600/60 text-[11px] font-semibold uppercase tracking-widest mt-2">ClubConnect · Student Event Platform</p>
        </div>
        <div className="w-32 h-px divider-gold mx-auto my-6" />
        <div className="flex flex-wrap justify-center gap-6 text-[#5a4e3e] text-xs mb-4">
          <span>📍 Avadi, Chennai — 600 062</span>
          <span>🌐 veltech.edu.in</span>
          <span>📞 +91 44 2684 0603</span>
        </div>
        <p className="text-[#3a3028] text-xs">© 2025 VelTech University · All Rights Reserved · Events subject to availability</p>
      </footer>

      <AnimatePresence>
        {event && <BookingModal event={event} onClose={() => setEvent(null)} onConfirm={confirmBooking} />}
      </AnimatePresence>
    </div>
  );
}
