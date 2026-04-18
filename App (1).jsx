import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useSpring, useMotionValue } from "framer-motion";
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar, RadialBarChart, RadialBar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";
import {
  Heart, Brain, Moon, Droplets, Footprints, Smile, Calendar, Bell,
  Search, ChevronRight, Star, Activity, Shield, Zap, MessageCircle,
  Phone, MapPin, Download, Settings, User, Sun, Wind, BookOpen,
  TrendingUp, Award, Target, Clock, Video, Users, Stethoscope,
  AlertCircle, Check, X, Plus, Minus, BarChart2, Home, Menu,
  ChevronDown, Flame, Coffee, Dumbbell, Battery, Wifi, Send,
  Mic, Play, Pause, SkipForward, RefreshCw, Volume2
} from "lucide-react";

// ═══════════════════════════════════════════════════════════════
// DESIGN TOKENS & CONSTANTS
// ═══════════════════════════════════════════════════════════════
const FONTS = `
  @import url('https://fonts.googleapis.com/css2?family=Clash+Display:wght@400;500;600;700&family=Satoshi:wght@300;400;500;600;700;800&display=swap');
`;

const CSS_VARS = `
  :root {
    --teal: #0D9488;
    --teal-light: #CCFBF1;
    --teal-mid: #14B8A6;
    --blue: #0EA5E9;
    --blue-dark: #0369A1;
    --navy: #0F172A;
    --slate: #1E293B;
    --muted: #64748B;
    --surface: #F8FAFC;
    --card: #FFFFFF;
    --border: #E2E8F0;
    --accent: #6366F1;
    --rose: #F43F5E;
    --amber: #F59E0B;
    --emerald: #10B981;
  }
  .dark {
    --surface: #0F172A;
    --card: #1E293B;
    --border: #334155;
    --navy: #F1F5F9;
    --slate: #CBD5E1;
    --muted: #94A3B8;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { font-family: 'Satoshi', system-ui, sans-serif; background: var(--surface); color: var(--navy); }
  h1,h2,h3,h4 { font-family: 'Clash Display', sans-serif; }
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--teal); border-radius: 99px; }
  .glass {
    background: rgba(255,255,255,0.7);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid rgba(255,255,255,0.5);
  }
  .dark .glass {
    background: rgba(30,41,59,0.8);
    border: 1px solid rgba(255,255,255,0.08);
  }
  .gradient-text {
    background: linear-gradient(135deg, #0D9488, #0EA5E9, #6366F1);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .pulse-ring {
    animation: pulseRing 2s ease-in-out infinite;
  }
  @keyframes pulseRing {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.05); opacity: 0.8; }
  }
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-8px); }
  }
  @keyframes shimmer {
    0% { background-position: -200% 0; }
    100% { background-position: 200% 0; }
  }
  .skeleton {
    background: linear-gradient(90deg, var(--border) 25%, var(--surface) 50%, var(--border) 75%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
    border-radius: 12px;
  }
  .floating { animation: float 4s ease-in-out infinite; }
  .card-hover { transition: all 0.3s cubic-bezier(0.4,0,0.2,1); }
  .card-hover:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgba(13,148,136,0.12); }
`;

// ═══════════════════════════════════════════════════════════════
// MOCK DATA
// ═══════════════════════════════════════════════════════════════
const DOCTORS = [
  { id:1, name:"Dr. Ananya Krishnan", specialty:"Cardiologist", exp:14, rating:4.9, reviews:412, available:true, img:"AK", fee:1200, bio:"AIIMS Delhi • Interventional Cardiology", nextSlot:"Today 4PM", dept:"Cardiology", consult:["In-Person","Video"] },
  { id:2, name:"Dr. Rahul Mehrotra", specialty:"Neurologist", exp:11, rating:4.8, reviews:287, available:false, img:"RM", fee:1500, bio:"PGI Chandigarh • Epilepsy & Stroke", nextSlot:"Tomorrow 10AM", dept:"Neurology", consult:["In-Person"] },
  { id:3, name:"Dr. Preethi Nair", specialty:"Psychiatrist", exp:9, rating:4.9, reviews:531, available:true, img:"PN", fee:1100, bio:"NIMHANS • CBT & Mindfulness", nextSlot:"Today 6PM", dept:"Psychiatry", consult:["In-Person","Video"] },
  { id:4, name:"Dr. Vikram Subramaniam", specialty:"Orthopedic", exp:16, rating:4.7, reviews:334, available:true, img:"VS", fee:1300, bio:"CMC Vellore • Sports Medicine", nextSlot:"Today 5PM", dept:"Orthopedics", consult:["In-Person"] },
  { id:5, name:"Dr. Meenakshi Rao", specialty:"Dermatologist", exp:8, rating:4.8, reviews:621, available:true, img:"MR", fee:900, bio:"JIPMER • Cosmetic & Medical Derm", nextSlot:"Today 3PM", dept:"Dermatology", consult:["In-Person","Video"] },
  { id:6, name:"Dr. Arjun Sharma", specialty:"Endocrinologist", exp:12, rating:4.9, reviews:198, available:false, img:"AS", fee:1400, bio:"AIIMS Mumbai • Diabetes Specialist", nextSlot:"Mon 9AM", dept:"Endocrinology", consult:["Video"] },
  { id:7, name:"Dr. Divya Pillai", specialty:"Gynecologist", exp:15, rating:5.0, reviews:487, available:true, img:"DP", fee:1000, bio:"St. John's • Women's Health", nextSlot:"Today 7PM", dept:"Gynecology", consult:["In-Person","Video"] },
  { id:8, name:"Dr. Karthik Balan", specialty:"Oncologist", exp:19, rating:4.9, reviews:156, available:true, img:"KB", fee:2000, bio:"Tata Memorial • Immunotherapy", nextSlot:"Tue 11AM", dept:"Oncology", consult:["In-Person"] },
];

const SLEEP_DATA = [
  {day:"Mon",deep:1.8,light:3.2,rem:1.4},{day:"Tue",deep:2.1,light:3.5,rem:1.6},
  {day:"Wed",deep:1.5,light:2.8,rem:1.2},{day:"Thu",deep:2.4,light:4.0,rem:1.8},
  {day:"Fri",deep:1.9,light:3.1,rem:1.5},{day:"Sat",deep:2.8,light:4.5,rem:2.0},
  {day:"Sun",deep:2.3,light:3.8,rem:1.7},
];

const BP_DATA = [
  {time:"Mon",systolic:118,diastolic:76},{time:"Tue",systolic:122,diastolic:79},
  {time:"Wed",systolic:115,diastolic:74},{time:"Thu",systolic:128,diastolic:83},
  {time:"Fri",systolic:120,diastolic:77},{time:"Sat",systolic:116,diastolic:75},
  {time:"Sun",systolic:119,diastolic:76},
];

const ACTIVITY_DATA = [
  {day:"Mon",calories:420,steps:6200,active:45},{day:"Tue",calories:580,steps:9100,active:62},
  {day:"Wed",calories:320,steps:4800,active:30},{day:"Thu",calories:710,steps:11200,active:78},
  {day:"Fri",calories:490,steps:7500,active:52},{day:"Sat",calories:820,steps:13400,active:95},
  {day:"Sun",calories:380,steps:5900,active:40},
];

const STRESS_DATA = [
  {time:"6AM",score:25},{time:"9AM",score:48},{time:"12PM",score:62},
  {time:"3PM",score:55},{time:"6PM",score:38},{time:"9PM",score:22},
];

const APPOINTMENTS = [
  { id:1, doctor:"Dr. Ananya Krishnan", specialty:"Cardiologist", date:"Today", time:"4:00 PM", type:"Video", avatar:"AK", status:"confirmed" },
  { id:2, doctor:"Dr. Preethi Nair", specialty:"Psychiatrist", date:"Tomorrow", time:"11:00 AM", type:"In-Person", avatar:"PN", status:"confirmed" },
  { id:3, doctor:"Dr. Meenakshi Rao", specialty:"Dermatologist", date:"Apr 24", time:"3:30 PM", type:"Video", avatar:"MR", status:"pending" },
];

const HABITS = [
  { name:"Water 8 glasses", streak:12, icon:"💧", done:true },
  { name:"Meditation 10min", streak:7, icon:"🧘", done:true },
  { name:"Walk 8,000 steps", streak:5, icon:"👟", done:false },
  { name:"Sleep before 11PM", streak:3, icon:"🌙", done:true },
  { name:"No sugar today", streak:2, icon:"🍎", done:false },
];

const MOODS = [
  { emoji:"😄", label:"Great", color:"#10B981" },
  { emoji:"😊", label:"Good", color:"#0D9488" },
  { emoji:"😐", label:"Okay", color:"#F59E0B" },
  { emoji:"😔", label:"Low", color:"#F97316" },
  { emoji:"😰", label:"Anxious", color:"#F43F5E" },
];

const MEDITATIONS = [
  { title:"Morning Calm", duration:"10 min", category:"Anxiety", plays:2341, img:"🌅" },
  { title:"Deep Focus", duration:"15 min", category:"Productivity", plays:1892, img:"🎯" },
  { title:"Sleep Prep", duration:"20 min", category:"Sleep", plays:3112, img:"🌙" },
  { title:"Body Scan", duration:"12 min", category:"Relaxation", plays:1654, img:"✨" },
];

const JOURNALS = [
  { date:"Today", title:"Feeling more energetic", mood:"😊", preview:"Started the day with a 20-minute walk. Noticed my energy levels..." },
  { date:"Yesterday", title:"Work stress crept in", mood:"😐", preview:"Had a tough meeting but managed to use the 4-7-8 breathing..." },
  { date:"Apr 20", title:"Proud of my progress", mood:"😄", preview:"Hit all my wellness goals for the third day in a row..." },
];

const AI_MESSAGES = [
  { role:"ai", text:"Hello! I'm VitaCare AI, your personal health assistant. How can I support your wellness journey today? 💙" },
  { role:"user", text:"I've been feeling tired lately despite sleeping 7 hours." },
  { role:"ai", text:"I understand — fatigue despite adequate sleep is quite common and can have several causes. Based on your recent health data, I notice your deep sleep percentage has been below 25% this week.\n\nHere are some personalized insights:\n• Your evening screen time may be affecting sleep quality\n• Your hydration levels dipped mid-week\n• Consider a 10-min wind-down routine before bed\n\nWould you like me to book a consultation with Dr. Ananya or suggest a sleep improvement plan?" },
];

const HOSPITALS = [
  { name:"Manipal Hospitals", dist:"1.4 km", time:"5 min", beds:18, rating:4.8, specialty:"Multi-specialty" },
  { name:"Apollo Clinic", dist:"2.1 km", time:"8 min", beds:9, rating:4.9, specialty:"Super-specialty" },
  { name:"Fortis Medical", dist:"3.8 km", time:"14 min", beds:32, rating:4.7, specialty:"Trauma Centre" },
];

const QUOTES = [
  { text:"Take care of your body. It's the only place you have to live.", author:"Jim Rohn" },
  { text:"Health is not valued till sickness comes.", author:"Thomas Fuller" },
  { text:"A healthy outside starts from the inside.", author:"Robert Urich" },
  { text:"Your health is an investment, not an expense.", author:"Unknown" },
];

const DEPTS = ["All","Cardiology","Neurology","Psychiatry","Orthopedics","Dermatology","Endocrinology","Gynecology","Oncology"];
const TIME_SLOTS = ["9:00","9:30","10:00","10:30","11:00","11:30","14:00","14:30","15:00","15:30","16:00","17:00"];

// ═══════════════════════════════════════════════════════════════
// UTILITY COMPONENTS
// ═══════════════════════════════════════════════════════════════
const avatarPalette = ["#0D9488","#0EA5E9","#6366F1","#F43F5E","#F59E0B","#10B981","#8B5CF6","#EC4899"];
const getColor = (s) => avatarPalette[s.charCodeAt(0) % avatarPalette.length];

function Avatar({ initials, size=44, className="" }) {
  return (
    <div style={{ width:size, height:size, background:`linear-gradient(135deg, ${getColor(initials)}, ${getColor(initials+"1")})`, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontWeight:700, fontSize:size*0.34, flexShrink:0 }} className={className}>
      {initials}
    </div>
  );
}

function Badge({ children, color="teal" }) {
  const map = { teal:"bg-teal-100 text-teal-700", blue:"bg-sky-100 text-sky-700", rose:"bg-rose-100 text-rose-700", amber:"bg-amber-100 text-amber-700", purple:"bg-indigo-100 text-indigo-700", green:"bg-emerald-100 text-emerald-700" };
  return <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${map[color]}`}>{children}</span>;
}

function ProgressBar({ value, max=100, color="#0D9488", height=8, animated=true }) {
  return (
    <div style={{ background:"#E2E8F0", borderRadius:99, height, overflow:"hidden" }}>
      <motion.div initial={{ width:0 }} animate={{ width:`${(value/max)*100}%` }} transition={{ duration:1, ease:"easeOut" }}
        style={{ height:"100%", background:`linear-gradient(90deg, ${color}, ${color}CC)`, borderRadius:99 }} />
    </div>
  );
}

function Tooltip_({ content, children }) {
  const [show, setShow] = useState(false);
  return (
    <div style={{ position:"relative", display:"inline-block" }} onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}>
      {children}
      <AnimatePresence>
        {show && <motion.div initial={{ opacity:0, y:4 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
          style={{ position:"absolute", bottom:"calc(100% + 8px)", left:"50%", transform:"translateX(-50%)", background:"#0F172A", color:"#fff", padding:"4px 10px", borderRadius:6, fontSize:12, whiteSpace:"nowrap", zIndex:50 }}>
          {content}
        </motion.div>}
      </AnimatePresence>
    </div>
  );
}

function AnimCounter({ to, suffix="", prefix="" }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start=0; const inc=to/60;
    const t=setInterval(() => { start+=inc; if(start>=to){setVal(to);clearInterval(t);}else setVal(Math.floor(start)); }, 16);
    return () => clearInterval(t);
  }, [to]);
  return <span>{prefix}{val.toLocaleString()}{suffix}</span>;
}

function StarRating({ val, size=14 }) {
  return <div style={{ display:"flex", gap:2 }}>{[1,2,3,4,5].map(i => <svg key={i} width={size} height={size} viewBox="0 0 20 20" fill={i<=Math.floor(val)?"#F59E0B":"#E2E8F0"}><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>)}</div>;
}

function Toggle({ value, onChange }) {
  return (
    <button onClick={() => onChange(!value)} style={{ width:44, height:24, borderRadius:99, background:value?"#0D9488":"#CBD5E1", border:"none", cursor:"pointer", position:"relative", transition:"background 0.3s", padding:3 }}>
      <motion.div animate={{ x: value ? 20 : 0 }} transition={{ type:"spring", stiffness:500, damping:30 }}
        style={{ width:18, height:18, borderRadius:"50%", background:"#fff", boxShadow:"0 1px 4px rgba(0,0,0,0.2)" }} />
    </button>
  );
}

function Card({ children, className="", style={}, onClick }) {
  return (
    <div onClick={onClick} className={`card-hover ${className}`}
      style={{ background:"var(--card)", border:"1px solid var(--border)", borderRadius:20, ...style }}>
      {children}
    </div>
  );
}

function GlassCard({ children, className="", style={} }) {
  return (
    <div className={`glass ${className}`} style={{ borderRadius:20, ...style }}>
      {children}
    </div>
  );
}

function SectionHeader({ icon:Icon, label, action, onAction }) {
  return (
    <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:16 }}>
      <div style={{ display:"flex", alignItems:"center", gap:8 }}>
        {Icon && <div style={{ width:32, height:32, borderRadius:10, background:"linear-gradient(135deg, #0D9488, #0EA5E9)", display:"flex", alignItems:"center", justifyContent:"center" }}><Icon size={16} color="#fff" /></div>}
        <span style={{ fontFamily:"Clash Display", fontWeight:600, fontSize:17, color:"var(--navy)" }}>{label}</span>
      </div>
      {action && <button onClick={onAction} style={{ fontSize:13, color:"var(--teal)", fontWeight:600, background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:4 }}>{action} <ChevronRight size={14} /></button>}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// SIDEBAR NAV
// ═══════════════════════════════════════════════════════════════
const NAV = [
  { id:"landing", icon:Home, label:"Home" },
  { id:"dashboard", icon:Activity, label:"Dashboard" },
  { id:"appointments", icon:Calendar, label:"Appointments" },
  { id:"analytics", icon:BarChart2, label:"Analytics" },
  { id:"wellness", icon:Brain, label:"Wellness" },
  { id:"doctors", icon:Stethoscope, label:"Doctors" },
  { id:"emergency", icon:AlertCircle, label:"Emergency" },
  { id:"profile", icon:User, label:"Profile" },
];

function Sidebar({ page, setPage, dark, open, setOpen }) {
  return (
    <>
      {open && <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.4)", zIndex:40 }} className="lg:hidden" onClick={() => setOpen(false)} />}
      <div style={{
        position:"fixed", top:0, left:0, height:"100%", width:240, zIndex:50,
        background: dark ? "#0F172A" : "#fff",
        borderRight:`1px solid var(--border)`,
        display:"flex", flexDirection:"column",
        transform: open ? "translateX(0)" : "translateX(-100%)",
        transition:"transform 0.3s cubic-bezier(0.4,0,0.2,1)",
        boxShadow: open ? "4px 0 30px rgba(0,0,0,0.1)" : "none"
      }} className="lg:translate-x-0" style2={{ transform:"none" }}>
        {/* Logo */}
        <div style={{ padding:"24px 20px 20px", borderBottom:`1px solid var(--border)` }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:38, height:38, borderRadius:12, background:"linear-gradient(135deg, #0D9488, #0EA5E9)", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <Heart size={20} color="#fff" />
            </div>
            <div>
              <div style={{ fontFamily:"Clash Display", fontWeight:700, fontSize:17, color:"var(--navy)" }}>VitaCare</div>
              <div style={{ fontSize:11, color:"var(--teal)", fontWeight:600, letterSpacing:1 }}>AI HEALTH</div>
            </div>
            <button onClick={() => setOpen(false)} style={{ marginLeft:"auto", background:"none", border:"none", cursor:"pointer", color:"var(--muted)" }} className="lg:hidden">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex:1, padding:"16px 12px", overflowY:"auto" }}>
          <div style={{ fontSize:10, fontWeight:700, color:"var(--muted)", letterSpacing:1.5, padding:"0 8px 8px", textTransform:"uppercase" }}>Navigation</div>
          {NAV.map(item => (
            <motion.button key={item.id} whileHover={{ x:3 }} whileTap={{ scale:0.97 }}
              onClick={() => { setPage(item.id); setOpen(false); }}
              style={{
                width:"100%", display:"flex", alignItems:"center", gap:12, padding:"11px 12px", borderRadius:12,
                border:"none", cursor:"pointer", textAlign:"left", marginBottom:4,
                background: page===item.id ? "linear-gradient(135deg, rgba(13,148,136,0.12), rgba(14,165,233,0.08))" : "transparent",
                color: page===item.id ? "var(--teal)" : "var(--muted)",
                transition:"all 0.2s",
                fontWeight: page===item.id ? 600 : 400,
                fontSize:14,
              }}>
              <item.icon size={18} />
              {item.label}
              {item.id==="emergency" && <span style={{ marginLeft:"auto", width:7, height:7, background:"#F43F5E", borderRadius:"50%", animation:"pulseRing 1.5s infinite" }} />}
              {page===item.id && <motion.div layoutId="activePill" style={{ position:"absolute", left:12, width:3, height:20, background:"var(--teal)", borderRadius:99 }} />}
            </motion.button>
          ))}
        </nav>

        {/* User */}
        <div style={{ padding:"12px 16px", borderTop:`1px solid var(--border)` }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 12px", borderRadius:12, background:"var(--surface)" }}>
            <Avatar initials="AK" size={34} />
            <div style={{ minWidth:0 }}>
              <div style={{ fontWeight:600, fontSize:13, color:"var(--navy)", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>Akash Kumar</div>
              <div style={{ fontSize:11, color:"var(--teal)" }}>Premium Member</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// ═══════════════════════════════════════════════════════════════
// TOP BAR
// ═══════════════════════════════════════════════════════════════
function TopBar({ page, dark, setDark, setOpen }) {
  const labels = { landing:"Home", dashboard:"Dashboard", appointments:"Appointments", analytics:"Health Analytics", wellness:"Mental Wellness", doctors:"Doctor Directory", emergency:"Emergency", profile:"Profile" };
  return (
    <header style={{
      height:64, display:"flex", alignItems:"center", justifyContent:"space-between",
      padding:"0 24px", background:"var(--card)", borderBottom:`1px solid var(--border)`,
      position:"sticky", top:0, zIndex:30, backdropFilter:"blur(20px)"
    }}>
      <div style={{ display:"flex", alignItems:"center", gap:12 }}>
        <button onClick={() => setOpen(true)} style={{ background:"none", border:"none", cursor:"pointer", color:"var(--muted)", display:"flex" }}>
          <Menu size={22} />
        </button>
        <h1 style={{ fontFamily:"Clash Display", fontSize:20, fontWeight:600, color:"var(--navy)" }}>{labels[page]}</h1>
      </div>
      <div style={{ display:"flex", alignItems:"center", gap:8 }}>
        <div style={{ position:"relative" }}>
          <button style={{ width:38, height:38, borderRadius:12, background:"var(--surface)", border:`1px solid var(--border)`, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <Bell size={18} color="var(--muted)" />
          </button>
          <span style={{ position:"absolute", top:6, right:6, width:8, height:8, background:"#F43F5E", borderRadius:"50%", border:"2px solid var(--card)" }} />
        </div>
        <button onClick={() => setDark(!dark)} style={{ width:38, height:38, borderRadius:12, background:"var(--surface)", border:`1px solid var(--border)`, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
          {dark ? <Sun size={18} color="var(--muted)" /> : <Moon size={18} color="var(--muted)" />}
        </button>
        <Avatar initials="AK" size={36} />
      </div>
    </header>
  );
}

// ═══════════════════════════════════════════════════════════════
// PAGE: LANDING
// ═══════════════════════════════════════════════════════════════
function LandingPage({ setPage, dark, setDark }) {
  const [loading, setLoading] = useState(true);
  const [quoteIdx] = useState(0);
  useEffect(() => { setTimeout(() => setLoading(false), 1400); }, []);

  if (loading) return (
    <div style={{ minHeight:"100vh", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:24 }}>
      <motion.div animate={{ rotate:360 }} transition={{ duration:2, repeat:Infinity, ease:"linear" }}
        style={{ width:56, height:56, borderRadius:16, background:"linear-gradient(135deg, #0D9488, #0EA5E9)", display:"flex", alignItems:"center", justifyContent:"center" }}>
        <Heart size={28} color="#fff" />
      </motion.div>
      <div style={{ display:"flex", flexDirection:"column", gap:10, width:320 }}>
        <div className="skeleton" style={{ height:16 }} />
        <div className="skeleton" style={{ height:16, width:"80%" }} />
        <div className="skeleton" style={{ height:16, width:"60%" }} />
      </div>
      <p style={{ fontSize:14, color:"var(--muted)", fontWeight:500 }}>Initializing VitaCare AI...</p>
    </div>
  );

  const features = [
    { icon:Calendar, title:"Smart Booking", desc:"AI-powered scheduling with real-time availability across 500+ specialists.", color:"#0D9488" },
    { icon:Activity, title:"Health Analytics", desc:"Beautiful charts tracking vitals, sleep, activity, and wellness trends.", color:"#0EA5E9" },
    { icon:Brain, title:"Mental Wellness", desc:"Guided meditation, mood tracking, journaling, and breathing exercises.", color:"#6366F1" },
    { icon:Zap, title:"AI Health Chat", desc:"24/7 AI assistant with personalized health insights and recommendations.", color:"#F59E0B" },
    { icon:Shield, title:"Emergency SOS", desc:"One-tap emergency with real-time hospital proximity and ambulance dispatch.", color:"#F43F5E" },
    { icon:Target, title:"Habit Tracking", desc:"Build lasting health habits with streak tracking and smart reminders.", color:"#10B981" },
  ];

  return (
    <div style={{ minHeight:"100vh", overflowX:"hidden" }}>
      {/* Navbar */}
      <nav style={{ position:"sticky", top:0, zIndex:50, backdropFilter:"blur(20px)", background:"rgba(248,250,252,0.9)", borderBottom:`1px solid var(--border)` }}>
        <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 24px", height:64, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:36, height:36, borderRadius:10, background:"linear-gradient(135deg, #0D9488, #0EA5E9)", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <Heart size={18} color="#fff" />
            </div>
            <span style={{ fontFamily:"Clash Display", fontWeight:700, fontSize:18 }}>VitaCare <span style={{ color:"var(--teal)" }}>AI</span></span>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:20, fontSize:14, fontWeight:500, color:"var(--muted)" }}>
            {["Features","Doctors","Pricing","About"].map(l => <a key={l} href="#" style={{ color:"var(--muted)", textDecoration:"none" }}>{l}</a>)}
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <button onClick={() => setDark(!dark)} style={{ width:36, height:36, borderRadius:10, background:"var(--surface)", border:`1px solid var(--border)`, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
              {dark ? <Sun size={16} color="var(--muted)" /> : <Moon size={16} color="var(--muted)" />}
            </button>
            <button onClick={() => setPage("dashboard")} style={{ padding:"8px 16px", background:"linear-gradient(135deg, #0D9488, #0EA5E9)", color:"#fff", border:"none", borderRadius:10, fontSize:14, fontWeight:600, cursor:"pointer" }}>
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ position:"relative", overflow:"hidden", padding:"80px 24px 100px", textAlign:"center" }}>
        <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse at 50% 0%, rgba(13,148,136,0.08) 0%, transparent 70%)" }} />
        <div style={{ position:"absolute", top:60, right:"10%", width:300, height:300, borderRadius:"50%", background:"rgba(14,165,233,0.06)", filter:"blur(60px)" }} />
        <div style={{ position:"absolute", bottom:60, left:"10%", width:200, height:200, borderRadius:"50%", background:"rgba(99,102,241,0.06)", filter:"blur(40px)" }} />
        <div style={{ maxWidth:800, margin:"0 auto", position:"relative" }}>
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6 }}>
            <Badge color="teal">🏆 India's #1 AI Health Platform</Badge>
            <h1 style={{ fontFamily:"Clash Display", fontSize:"clamp(40px,6vw,72px)", fontWeight:700, lineHeight:1.1, marginTop:20, marginBottom:16 }}>
              Healthcare Access<br />
              <span className="gradient-text">Made Simple</span>
            </h1>
            <p style={{ fontSize:18, color:"var(--muted)", maxWidth:560, margin:"0 auto 40px", lineHeight:1.7 }}>
              Book appointments, track wellness, and stay healthier every day — powered by AI that actually understands you.
            </p>
            <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
              <motion.button whileHover={{ scale:1.04 }} whileTap={{ scale:0.97 }}
                onClick={() => setPage("dashboard")}
                style={{ padding:"14px 32px", background:"linear-gradient(135deg, #0D9488, #0EA5E9)", color:"#fff", border:"none", borderRadius:14, fontSize:16, fontWeight:700, cursor:"pointer", boxShadow:"0 8px 24px rgba(13,148,136,0.3)" }}>
                Get Started Free →
              </motion.button>
              <motion.button whileHover={{ scale:1.04 }} whileTap={{ scale:0.97 }}
                onClick={() => setPage("appointments")}
                style={{ padding:"14px 32px", background:"var(--card)", border:`2px solid var(--border)`, borderRadius:14, fontSize:16, fontWeight:600, cursor:"pointer", color:"var(--navy)" }}>
                Book Appointment
              </motion.button>
            </div>
          </motion.div>

          {/* Floating Health Cards */}
          <motion.div initial={{ opacity:0, y:40 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.3, duration:0.7 }}
            style={{ marginTop:60, display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:16, maxWidth:780, margin:"60px auto 0" }}>
            {[
              { label:"Heart Rate", value:"72 bpm", icon:Heart, color:"#F43F5E", trend:"+2%" },
              { label:"Sleep Score", value:"87/100", icon:Moon, color:"#6366F1", trend:"+5pts" },
              { label:"Steps Today", value:"8,241", icon:Footprints, color:"#0D9488", trend:"+12%" },
              { label:"Wellness Score", value:"92%", icon:Activity, color:"#0EA5E9", trend:"↑ Good" },
            ].map((card, i) => (
              <motion.div key={i} animate={{ y:[0,-6,0] }} transition={{ duration:3+i*0.5, repeat:Infinity, ease:"easeInOut", delay:i*0.3 }}
                style={{ background:"var(--card)", borderRadius:20, padding:"20px 16px", border:`1px solid var(--border)`, boxShadow:"0 8px 24px rgba(0,0,0,0.06)", textAlign:"left" }}>
                <div style={{ width:36, height:36, borderRadius:10, background:`${card.color}18`, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:10 }}>
                  <card.icon size={18} color={card.color} />
                </div>
                <div style={{ fontSize:20, fontWeight:700, color:"var(--navy)", fontFamily:"Clash Display" }}>{card.value}</div>
                <div style={{ fontSize:12, color:"var(--muted)", marginTop:2 }}>{card.label}</div>
                <div style={{ fontSize:11, color:"var(--teal)", fontWeight:600, marginTop:4 }}>{card.trend}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding:"40px 24px", background:"linear-gradient(135deg, #0D9488, #0EA5E9)" }}>
        <div style={{ maxWidth:1000, margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))", gap:24, textAlign:"center" }}>
          {[{v:500,s:"+",l:"Expert Doctors"},{v:50000,s:"+",l:"Happy Patients"},{v:98,s:"%",l:"Satisfaction Rate"},{v:24,s:"/7",l:"AI Support"}].map((s,i) => (
            <motion.div key={i} initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.1 }}>
              <div style={{ fontSize:36, fontWeight:700, color:"#fff", fontFamily:"Clash Display" }}><AnimCounter to={s.v} suffix={s.s} /></div>
              <div style={{ color:"rgba(255,255,255,0.8)", fontSize:14, marginTop:4 }}>{s.l}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ padding:"80px 24px", maxWidth:1100, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:56 }}>
          <h2 style={{ fontFamily:"Clash Display", fontSize:"clamp(28px,4vw,44px)", fontWeight:700 }}>Everything You Need</h2>
          <p style={{ color:"var(--muted)", fontSize:17, marginTop:12 }}>One platform. Complete healthcare.</p>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:20 }}>
          {features.map((f,i) => (
            <motion.div key={i} initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.08 }}
              whileHover={{ y:-6, boxShadow:"0 20px 40px rgba(0,0,0,0.08)" }}
              style={{ background:"var(--card)", borderRadius:20, padding:"28px 24px", border:`1px solid var(--border)`, cursor:"pointer", transition:"all 0.3s" }}>
              <div style={{ width:48, height:48, borderRadius:14, background:`${f.color}15`, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:16 }}>
                <f.icon size={22} color={f.color} />
              </div>
              <h3 style={{ fontFamily:"Clash Display", fontSize:18, fontWeight:600, marginBottom:8 }}>{f.title}</h3>
              <p style={{ color:"var(--muted)", fontSize:14, lineHeight:1.6 }}>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding:"60px 24px", background:"var(--surface)" }}>
        <div style={{ maxWidth:1000, margin:"0 auto" }}>
          <h2 style={{ fontFamily:"Clash Display", fontSize:"clamp(24px,3vw,38px)", fontWeight:700, textAlign:"center", marginBottom:48 }}>Loved by Thousands</h2>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:20 }}>
            {[
              { name:"Divya S.", role:"Software Engineer", text:"VitaCare AI completely changed how I manage my health. The analytics are beautiful and the AI recommendations are spot on!", rating:5, avatar:"DS" },
              { name:"Dr. Rajan M.", role:"Senior Physician", text:"As a doctor, I recommend VitaCare to all my patients. The appointment system is smooth and the health tracking is medically accurate.", rating:5, avatar:"RM" },
              { name:"Priya K.", role:"Working Parent", text:"Managing family health was chaos before. Now I have everything in one place — appointments, medicines, reports. Game changer!", rating:5, avatar:"PK" },
            ].map((t,i) => (
              <motion.div key={i} whileHover={{ y:-4 }} style={{ background:"var(--card)", borderRadius:20, padding:"24px", border:`1px solid var(--border)` }}>
                <div style={{ display:"flex", gap:2, marginBottom:14 }}>{[...Array(t.rating)].map((_,j) => <span key={j} style={{ color:"#F59E0B", fontSize:14 }}>★</span>)}</div>
                <p style={{ color:"var(--muted)", fontSize:14, lineHeight:1.7, fontStyle:"italic", marginBottom:20 }}>"{t.text}"</p>
                <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <Avatar initials={t.avatar} size={38} />
                  <div><div style={{ fontWeight:600, fontSize:14, color:"var(--navy)" }}>{t.name}</div><div style={{ fontSize:12, color:"var(--teal)" }}>{t.role}</div></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding:"80px 24px", textAlign:"center" }}>
        <div style={{ maxWidth:600, margin:"0 auto", background:"linear-gradient(135deg, #0D9488, #0EA5E9, #6366F1)", borderRadius:28, padding:"56px 40px", boxShadow:"0 24px 48px rgba(13,148,136,0.25)" }}>
          <h2 style={{ fontFamily:"Clash Display", fontSize:36, fontWeight:700, color:"#fff", marginBottom:12 }}>Start Your Health Journey</h2>
          <p style={{ color:"rgba(255,255,255,0.85)", fontSize:16, marginBottom:32 }}>Join 50,000+ patients managing their health smarter.</p>
          <motion.button whileHover={{ scale:1.04 }} whileTap={{ scale:0.97 }} onClick={() => setPage("dashboard")}
            style={{ padding:"16px 40px", background:"#fff", color:"#0D9488", border:"none", borderRadius:14, fontSize:16, fontWeight:700, cursor:"pointer" }}>
            Launch Dashboard →
          </motion.button>
        </div>
      </section>

      <footer style={{ textAlign:"center", padding:"32px 24px", borderTop:`1px solid var(--border)`, color:"var(--muted)", fontSize:14 }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:8, marginBottom:12 }}>
          <Heart size={16} color="var(--teal)" />
          <span style={{ fontFamily:"Clash Display", fontWeight:600, color:"var(--navy)" }}>VitaCare AI</span>
        </div>
        © 2025 VitaCare AI. Built with care for better health.
      </footer>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// PAGE: DASHBOARD
// ═══════════════════════════════════════════════════════════════
function DashboardPage({ setPage }) {
  const [loading, setLoading] = useState(true);
  const [selectedMood, setSelectedMood] = useState(null);
  const [water, setWater] = useState(5);
  useEffect(() => { setTimeout(() => setLoading(false), 900); }, []);

  if (loading) return (
    <div style={{ padding:24, display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:16 }}>
      {[...Array(8)].map((_,i) => <div key={i} className="skeleton" style={{ height:160 }} />)}
    </div>
  );

  return (
    <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} style={{ padding:"24px", maxWidth:1200, margin:"0 auto" }}>
      {/* Welcome Banner */}
      <div style={{ background:"linear-gradient(135deg, #0D9488, #0EA5E9)", borderRadius:24, padding:"28px 32px", marginBottom:24, position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", right:-20, top:-20, width:200, height:200, borderRadius:"50%", background:"rgba(255,255,255,0.06)" }} />
        <div style={{ position:"absolute", right:60, bottom:-40, width:140, height:140, borderRadius:"50%", background:"rgba(255,255,255,0.04)" }} />
        <div style={{ position:"relative", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:16 }}>
          <div>
            <p style={{ color:"rgba(255,255,255,0.8)", fontSize:14, fontWeight:500 }}>Good morning, 🌤️</p>
            <h2 style={{ fontFamily:"Clash Display", fontSize:26, fontWeight:700, color:"#fff", margin:"4px 0 6px" }}>Akash Kumar</h2>
            <p style={{ color:"rgba(255,255,255,0.75)", fontSize:14 }}>Your health score improved by 4 points this week.</p>
          </div>
          <div style={{ textAlign:"center", background:"rgba(255,255,255,0.15)", backdropFilter:"blur(10px)", borderRadius:16, padding:"16px 24px" }}>
            <div style={{ fontFamily:"Clash Display", fontSize:44, fontWeight:700, color:"#fff" }}>92</div>
            <div style={{ color:"rgba(255,255,255,0.8)", fontSize:12, fontWeight:600, textTransform:"uppercase", letterSpacing:1 }}>Health Score</div>
            <div style={{ color:"rgba(255,255,255,0.7)", fontSize:11, marginTop:4 }}>↑ 4 pts this week</div>
          </div>
        </div>
      </div>

      {/* Vital Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))", gap:16, marginBottom:24 }}>
        {[
          { label:"Heart Rate", value:"72", unit:"bpm", icon:Heart, color:"#F43F5E", trend:"Normal", bg:"#FFF1F2" },
          { label:"Blood Pressure", value:"118/76", unit:"mmHg", icon:Activity, color:"#0D9488", trend:"Optimal", bg:"#F0FDFA" },
          { label:"Sleep", value:"7.4", unit:"hrs", icon:Moon, color:"#6366F1", trend:"Good", bg:"#EEF2FF" },
          { label:"SpO₂", value:"98", unit:"%", icon:Wind, color:"#0EA5E9", trend:"Normal", bg:"#F0F9FF" },
          { label:"Steps", value:"8,241", unit:"steps", icon:Footprints, color:"#10B981", trend:"↑ 12%", bg:"#ECFDF5" },
          { label:"Calories", value:"1,842", unit:"kcal", icon:Flame, color:"#F59E0B", trend:"On track", bg:"#FFFBEB" },
        ].map((s,i) => (
          <motion.div key={i} initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.07 }}
            whileHover={{ y:-4, boxShadow:"0 12px 32px rgba(0,0,0,0.08)" }}
            style={{ background:"var(--card)", borderRadius:18, padding:"18px 16px", border:`1px solid var(--border)`, cursor:"pointer", transition:"all 0.3s" }}>
            <div style={{ width:38, height:38, borderRadius:10, background:s.bg, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:12 }}>
              <s.icon size={18} color={s.color} />
            </div>
            <div style={{ fontFamily:"Clash Display", fontSize:22, fontWeight:700, color:"var(--navy)" }}>{s.value} <span style={{ fontSize:12, fontFamily:"Satoshi", fontWeight:400, color:"var(--muted)" }}>{s.unit}</span></div>
            <div style={{ fontSize:12, color:"var(--muted)", marginTop:2 }}>{s.label}</div>
            <div style={{ fontSize:11, color:s.color, fontWeight:600, marginTop:4 }}>{s.trend}</div>
          </motion.div>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:20, marginBottom:24 }}>
        {/* Upcoming Appointments */}
        <div style={{ gridColumn:"1/3" }}>
          <Card style={{ padding:20 }}>
            <SectionHeader icon={Calendar} label="Upcoming Appointments" action="Book New" onAction={() => setPage("appointments")} />
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {APPOINTMENTS.map((apt,i) => (
                <motion.div key={apt.id} initial={{ opacity:0, x:-20 }} animate={{ opacity:1, x:0 }} transition={{ delay:i*0.1 }}
                  whileHover={{ x:4 }}
                  style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 14px", borderRadius:14, background:"var(--surface)", cursor:"pointer", transition:"all 0.2s" }}>
                  <Avatar initials={apt.avatar} size={42} />
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:600, fontSize:14, color:"var(--navy)" }}>{apt.doctor}</div>
                    <div style={{ fontSize:12, color:"var(--teal)", fontWeight:500 }}>{apt.specialty}</div>
                    <div style={{ fontSize:11, color:"var(--muted)", marginTop:2 }}>📅 {apt.date} at {apt.time}</div>
                  </div>
                  <div style={{ textAlign:"right" }}>
                    <Badge color={apt.type==="Video"?"blue":"teal"}>{apt.type==="Video"?"📹 Video":"🏥 In-Person"}</Badge>
                    <div style={{ marginTop:6 }}><Badge color={apt.status==="confirmed"?"green":"amber"}>{apt.status}</Badge></div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </div>

        {/* Mood + Water */}
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <Card style={{ padding:20 }}>
            <SectionHeader icon={Smile} label="Mood Check-in" />
            <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:6 }}>
              {MOODS.map((m,i) => (
                <motion.button key={i} whileHover={{ scale:1.15 }} whileTap={{ scale:0.9 }}
                  onClick={() => setSelectedMood(i)}
                  style={{ padding:"10px 4px", borderRadius:12, border:`2px solid ${selectedMood===i ? m.color : "transparent"}`, background:selectedMood===i ? `${m.color}15` : "var(--surface)", cursor:"pointer", textAlign:"center", transition:"all 0.2s" }}>
                  <div style={{ fontSize:22 }}>{m.emoji}</div>
                  <div style={{ fontSize:9, color:"var(--muted)", marginTop:4, fontWeight:500 }}>{m.label}</div>
                </motion.button>
              ))}
            </div>
          </Card>
          <Card style={{ padding:20 }}>
            <SectionHeader icon={Droplets} label="Water Intake" />
            <div style={{ textAlign:"center", marginBottom:12 }}>
              <span style={{ fontFamily:"Clash Display", fontSize:32, fontWeight:700, color:"#0EA5E9" }}>{water}</span>
              <span style={{ color:"var(--muted)", fontSize:14 }}>/8 glasses</span>
            </div>
            <ProgressBar value={water} max={8} color="#0EA5E9" height={10} />
            <div style={{ display:"flex", justifyContent:"center", gap:10, marginTop:14 }}>
              <motion.button whileTap={{ scale:0.9 }} onClick={() => setWater(Math.max(0,water-1))}
                style={{ width:36, height:36, borderRadius:10, border:`1px solid var(--border)`, background:"var(--surface)", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <Minus size={16} color="var(--muted)" />
              </motion.button>
              <motion.button whileTap={{ scale:0.9 }} onClick={() => setWater(Math.min(8,water+1))}
                style={{ width:36, height:36, borderRadius:10, background:"linear-gradient(135deg, #0D9488, #0EA5E9)", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <Plus size={16} color="#fff" />
              </motion.button>
            </div>
          </Card>
        </div>
      </div>

      {/* Habit Streaks */}
      <Card style={{ padding:20, marginBottom:24 }}>
        <SectionHeader icon={Flame} label="Habit Streaks" action="View All" />
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))", gap:12 }}>
          {HABITS.map((h,i) => (
            <motion.div key={i} whileHover={{ scale:1.03 }}
              style={{ padding:"14px", borderRadius:14, border:`2px solid ${h.done?"var(--teal)":"var(--border)"}`, background:h.done?"rgba(13,148,136,0.05)":"var(--surface)", cursor:"pointer", transition:"all 0.2s" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8 }}>
                <span style={{ fontSize:24 }}>{h.icon}</span>
                <div style={{ width:22, height:22, borderRadius:"50%", background:h.done?"var(--teal)":"var(--border)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                  {h.done && <Check size={12} color="#fff" />}
                </div>
              </div>
              <div style={{ fontWeight:600, fontSize:12, color:"var(--navy)", marginBottom:4 }}>{h.name}</div>
              <div style={{ display:"flex", alignItems:"center", gap:4 }}>
                <Flame size={12} color="#F59E0B" />
                <span style={{ fontSize:12, fontWeight:700, color:"#F59E0B" }}>{h.streak} days</span>
              </div>
            </motion.div>
          ))}
        </div>
      </Card>

      {/* Quick Actions */}
      <Card style={{ padding:20 }}>
        <SectionHeader icon={Zap} label="Quick Actions" />
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(120px,1fr))", gap:12 }}>
          {[
            { label:"Book Appointment", icon:Calendar, color:"#0D9488", bg:"#F0FDFA", page:"appointments" },
            { label:"Find Doctor", icon:Stethoscope, color:"#0EA5E9", bg:"#F0F9FF", page:"doctors" },
            { label:"View Reports", icon:BarChart2, color:"#6366F1", bg:"#EEF2FF", page:"analytics" },
            { label:"Mental Wellness", icon:Brain, color:"#10B981", bg:"#ECFDF5", page:"wellness" },
            { label:"Emergency SOS", icon:AlertCircle, color:"#F43F5E", bg:"#FFF1F2", page:"emergency" },
            { label:"AI Assistant", icon:MessageCircle, color:"#F59E0B", bg:"#FFFBEB", page:"dashboard" },
          ].map((a,i) => (
            <motion.button key={i} whileHover={{ y:-4 }} whileTap={{ scale:0.96 }} onClick={() => setPage(a.page)}
              style={{ padding:"18px 12px", borderRadius:16, border:`1px solid ${a.bg}`, background:a.bg, cursor:"pointer", textAlign:"center", transition:"all 0.2s" }}>
              <a.icon size={24} color={a.color} />
              <div style={{ fontSize:12, fontWeight:600, color:"var(--navy)", marginTop:8 }}>{a.label}</div>
            </motion.button>
          ))}
        </div>
      </Card>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════
// PAGE: APPOINTMENTS
// ═══════════════════════════════════════════════════════════════
function AppointmentsPage() {
  const [search, setSearch] = useState("");
  const [dept, setDept] = useState("All");
  const [consult, setConsult] = useState("All");
  const [selected, setSelected] = useState(null);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [type, setType] = useState("Video");
  const [booked, setBooked] = useState(false);

  const filtered = DOCTORS.filter(d =>
    (dept==="All"||d.dept===dept) &&
    (consult==="All"||d.consult.includes(consult)) &&
    (d.name.toLowerCase().includes(search.toLowerCase())||d.specialty.toLowerCase().includes(search.toLowerCase()))
  );

  if (booked) return (
    <motion.div initial={{ scale:0.9, opacity:0 }} animate={{ scale:1, opacity:1 }} style={{ padding:40, maxWidth:500, margin:"0 auto", textAlign:"center" }}>
      <div style={{ background:"var(--card)", borderRadius:24, padding:"48px 32px", border:`1px solid var(--border)` }}>
        <motion.div initial={{ scale:0 }} animate={{ scale:1 }} transition={{ delay:0.2, type:"spring" }}
          style={{ width:72, height:72, borderRadius:"50%", background:"#ECFDF5", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 20px" }}>
          <Check size={36} color="#10B981" />
        </motion.div>
        <h2 style={{ fontFamily:"Clash Display", fontSize:26, fontWeight:700, marginBottom:8 }}>Appointment Confirmed!</h2>
        <p style={{ color:"var(--muted)", fontSize:14, marginBottom:24 }}>
          Your {type} appointment with <strong>{selected?.name}</strong> on <strong>{date}</strong> at <strong>{slot}</strong> is confirmed.
        </p>
        <div style={{ background:"var(--surface)", borderRadius:16, padding:"16px 20px", marginBottom:24 }}>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            <Avatar initials={selected?.img} size={48} />
            <div style={{ textAlign:"left" }}>
              <div style={{ fontWeight:700, color:"var(--navy)" }}>{selected?.name}</div>
              <div style={{ color:"var(--teal)", fontSize:13 }}>{selected?.specialty}</div>
              <Badge color={type==="Video"?"blue":"teal"}>{type==="Video"?"📹 Video Call":"🏥 In-Person"}</Badge>
            </div>
          </div>
        </div>
        <motion.button whileHover={{ scale:1.02 }} onClick={() => { setBooked(false); setSelected(null); setSlot(""); setDate(""); }}
          style={{ width:"100%", padding:"14px", background:"linear-gradient(135deg, #0D9488, #0EA5E9)", color:"#fff", border:"none", borderRadius:12, fontWeight:700, cursor:"pointer", fontSize:15 }}>
          Book Another
        </motion.button>
      </div>
    </motion.div>
  );

  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} style={{ padding:24, maxWidth:1200, margin:"0 auto" }}>
      {/* Search & Filters */}
      <Card style={{ padding:20, marginBottom:20 }}>
        <div style={{ display:"flex", gap:12, flexWrap:"wrap", marginBottom:16 }}>
          <div style={{ flex:1, minWidth:200, position:"relative" }}>
            <Search size={16} color="var(--muted)" style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)" }} />
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search doctors, specialties..."
              style={{ width:"100%", padding:"10px 12px 10px 38px", borderRadius:12, border:`1px solid var(--border)`, background:"var(--surface)", color:"var(--navy)", fontSize:14, outline:"none" }} />
          </div>
          <select value={consult} onChange={e=>setConsult(e.target.value)}
            style={{ padding:"10px 14px", borderRadius:12, border:`1px solid var(--border)`, background:"var(--surface)", color:"var(--navy)", fontSize:14, outline:"none" }}>
            <option value="All">All Types</option>
            <option value="Video">Video Only</option>
            <option value="In-Person">In-Person Only</option>
          </select>
        </div>
        <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
          {DEPTS.map(d => (
            <button key={d} onClick={() => setDept(d)}
              style={{ padding:"6px 14px", borderRadius:99, border:`1px solid ${dept===d?"var(--teal)":"var(--border)"}`, background:dept===d?"rgba(13,148,136,0.1)":"transparent", color:dept===d?"var(--teal)":"var(--muted)", fontSize:13, fontWeight:500, cursor:"pointer", transition:"all 0.2s" }}>
              {d}
            </button>
          ))}
        </div>
      </Card>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 340px", gap:20 }}>
        {/* Doctor List */}
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          {filtered.map((doc,i) => (
            <motion.div key={doc.id} initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.04 }}
              onClick={() => setSelected(doc)}
              style={{ background:"var(--card)", borderRadius:18, padding:"18px 20px", border:`2px solid ${selected?.id===doc.id?"var(--teal)":"var(--border)"}`, cursor:"pointer", transition:"all 0.2s" }}
              whileHover={{ y:-2, boxShadow:"0 8px 24px rgba(0,0,0,0.06)" }}>
              <div style={{ display:"flex", gap:14, alignItems:"flex-start" }}>
                <Avatar initials={doc.img} size={56} />
                <div style={{ flex:1 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                    <div>
                      <div style={{ fontWeight:700, fontSize:16, color:"var(--navy)" }}>{doc.name}</div>
                      <div style={{ color:"var(--teal)", fontSize:13, fontWeight:500 }}>{doc.specialty}</div>
                      <div style={{ color:"var(--muted)", fontSize:12, marginTop:2 }}>{doc.bio}</div>
                    </div>
                    <Badge color={doc.available?"green":"rose"}>{doc.available?"● Available":"Busy"}</Badge>
                  </div>
                  <div style={{ display:"flex", alignItems:"center", gap:16, marginTop:10, flexWrap:"wrap" }}>
                    <StarRating val={doc.rating} />
                    <span style={{ fontSize:12, color:"var(--muted)" }}>{doc.rating} ({doc.reviews} reviews)</span>
                    <span style={{ fontSize:12, color:"var(--muted)" }}>🏥 {doc.exp} yrs exp</span>
                    <span style={{ fontSize:12, color:"#10B981", fontWeight:600 }}>₹{doc.fee}/visit</span>
                  </div>
                  <div style={{ display:"flex", gap:6, marginTop:10 }}>
                    {doc.consult.map(c => <Badge key={c} color={c==="Video"?"blue":"teal"}>{c==="Video"?"📹 Video":"🏥 In-Person"}</Badge>)}
                    <span style={{ fontSize:12, color:"var(--muted)", marginLeft:4 }}>Next: {doc.nextSlot}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
          {filtered.length===0 && (
            <div style={{ textAlign:"center", padding:60, color:"var(--muted)" }}>
              <Search size={48} style={{ marginBottom:16, opacity:0.3 }} />
              <div style={{ fontWeight:600 }}>No doctors found</div>
            </div>
          )}
        </div>

        {/* Booking Panel */}
        <div style={{ position:"sticky", top:80, height:"fit-content" }}>
          <Card style={{ padding:20 }}>
            <div style={{ fontFamily:"Clash Display", fontSize:17, fontWeight:600, color:"var(--navy)", marginBottom:16 }}>
              {selected ? `Book with ${selected.name.split(" ").pop()}` : "Select a Doctor"}
            </div>
            {!selected ? (
              <div style={{ textAlign:"center", padding:"40px 20px", color:"var(--muted)" }}>
                <Stethoscope size={40} style={{ marginBottom:12, opacity:0.3 }} />
                <div style={{ fontSize:14 }}>Click a doctor to begin booking</div>
              </div>
            ) : (
              <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
                <div style={{ display:"flex", gap:10, background:"rgba(13,148,136,0.06)", borderRadius:14, padding:"12px" }}>
                  <Avatar initials={selected.img} size={44} />
                  <div><div style={{ fontWeight:700, color:"var(--navy)", fontSize:14 }}>{selected.name}</div><div style={{ color:"var(--teal)", fontSize:12 }}>{selected.specialty} • ₹{selected.fee}</div></div>
                </div>

                <div>
                  <label style={{ fontSize:12, fontWeight:600, color:"var(--muted)", display:"block", marginBottom:6 }}>Consultation Type</label>
                  <div style={{ display:"flex", gap:8 }}>
                    {selected.consult.map(c => (
                      <button key={c} onClick={() => setType(c)}
                        style={{ flex:1, padding:"10px", borderRadius:10, border:`2px solid ${type===c?"var(--teal)":"var(--border)"}`, background:type===c?"rgba(13,148,136,0.08)":"transparent", cursor:"pointer", fontSize:13, fontWeight:600, color:type===c?"var(--teal)":"var(--muted)", transition:"all 0.2s" }}>
                        {c==="Video"?"📹":"🏥"} {c}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label style={{ fontSize:12, fontWeight:600, color:"var(--muted)", display:"block", marginBottom:6 }}>Select Date</label>
                  <input type="date" value={date} onChange={e=>setDate(e.target.value)} min={new Date().toISOString().split("T")[0]}
                    style={{ width:"100%", padding:"10px 14px", borderRadius:10, border:`1px solid var(--border)`, background:"var(--surface)", color:"var(--navy)", fontSize:14, outline:"none" }} />
                </div>

                {date && (
                  <motion.div initial={{ opacity:0, height:0 }} animate={{ opacity:1, height:"auto" }}>
                    <label style={{ fontSize:12, fontWeight:600, color:"var(--muted)", display:"block", marginBottom:6 }}>Available Slots</label>
                    <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:6 }}>
                      {TIME_SLOTS.map(s => (
                        <button key={s} onClick={() => setSlot(s)}
                          style={{ padding:"8px 4px", borderRadius:8, border:`2px solid ${slot===s?"var(--teal)":"var(--border)"}`, background:slot===s?"rgba(13,148,136,0.1)":"var(--surface)", cursor:"pointer", fontSize:12, fontWeight:600, color:slot===s?"var(--teal)":"var(--muted)", transition:"all 0.2s" }}>
                          {s}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                <motion.button whileHover={{ scale:1.02 }} whileTap={{ scale:0.97 }}
                  onClick={() => date && slot && setBooked(true)}
                  disabled={!date||!slot}
                  style={{ padding:"14px", background:date&&slot?"linear-gradient(135deg, #0D9488, #0EA5E9)":"var(--border)", color:date&&slot?"#fff":"var(--muted)", border:"none", borderRadius:12, fontWeight:700, cursor:date&&slot?"pointer":"not-allowed", fontSize:15, transition:"all 0.3s" }}>
                  Confirm Booking ✓
                </motion.button>
              </div>
            )}
          </Card>
        </div>
      </div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════
// PAGE: ANALYTICS
// ═══════════════════════════════════════════════════════════════
function AnalyticsPage() {
  const bmiData = [{ name:"Underweight",value:20 },{ name:"Normal",value:40 },{ name:"Overweight",value:25 },{ name:"Obese",value:15 }];
  const BMICOLORS = ["#0EA5E9","#10B981","#F59E0B","#F43F5E"];

  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} style={{ padding:24, maxWidth:1200, margin:"0 auto" }}>
      {/* Summary Metrics */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))", gap:14, marginBottom:24 }}>
        {[
          { label:"Avg Sleep", value:"7.4 hrs", icon:Moon, color:"#6366F1", trend:"↑ 12min" },
          { label:"Avg Steps", value:"8,109", icon:Footprints, color:"#10B981", trend:"↑ 8%" },
          { label:"Avg BP", value:"119/76", icon:Activity, color:"#0D9488", trend:"Optimal" },
          { label:"Avg Stress", value:"38/100", icon:Brain, color:"#F59E0B", trend:"↓ Low" },
          { label:"Avg Calories", value:"531 kcal", icon:Flame, color:"#F43F5E", trend:"↑ 15%" },
          { label:"BMI", value:"22.8", icon:TrendingUp, color:"#0EA5E9", trend:"Normal" },
        ].map((m,i) => (
          <motion.div key={i} whileHover={{ y:-4 }} initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.06 }}
            style={{ background:"var(--card)", borderRadius:16, padding:"16px", border:`1px solid var(--border)` }}>
            <div style={{ width:32, height:32, borderRadius:9, background:`${m.color}15`, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:10 }}>
              <m.icon size={16} color={m.color} />
            </div>
            <div style={{ fontFamily:"Clash Display", fontSize:20, fontWeight:700, color:"var(--navy)" }}>{m.value}</div>
            <div style={{ fontSize:11, color:"var(--muted)", marginTop:2 }}>{m.label}</div>
            <div style={{ fontSize:11, color:m.color, fontWeight:600, marginTop:3 }}>{m.trend}</div>
          </motion.div>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, marginBottom:20 }}>
        {/* Sleep Chart */}
        <Card style={{ padding:20 }}>
          <SectionHeader icon={Moon} label="Weekly Sleep Breakdown" />
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={SLEEP_DATA} barCategoryGap="30%">
              <defs>
                <linearGradient id="deepGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6366F1" /><stop offset="100%" stopColor="#818CF8" /></linearGradient>
                <linearGradient id="lightGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0EA5E9" /><stop offset="100%" stopColor="#7DD3FC" /></linearGradient>
                <linearGradient id="remGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#10B981" /><stop offset="100%" stopColor="#6EE7B7" /></linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize:11, fill:"var(--muted)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize:11, fill:"var(--muted)" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius:12, border:"none", boxShadow:"0 8px 24px rgba(0,0,0,0.1)", fontSize:12 }} />
              <Bar dataKey="deep" name="Deep" stackId="a" fill="url(#deepGrad)" radius={[0,0,0,0]} />
              <Bar dataKey="light" name="Light" stackId="a" fill="url(#lightGrad)" />
              <Bar dataKey="rem" name="REM" stackId="a" fill="url(#remGrad)" radius={[6,6,0,0]} />
            </BarChart>
          </ResponsiveContainer>
          <div style={{ display:"flex", gap:16, justifyContent:"center", marginTop:8 }}>
            {[["#6366F1","Deep"],["#0EA5E9","Light"],["#10B981","REM"]].map(([c,l]) => (
              <div key={l} style={{ display:"flex", alignItems:"center", gap:5, fontSize:11, color:"var(--muted)" }}>
                <div style={{ width:10, height:10, borderRadius:2, background:c }} /> {l}
              </div>
            ))}
          </div>
        </Card>

        {/* BP Chart */}
        <Card style={{ padding:20 }}>
          <SectionHeader icon={Activity} label="Blood Pressure Trends" />
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={BP_DATA}>
              <defs>
                <linearGradient id="sysGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#F43F5E" stopOpacity={0.2} /><stop offset="95%" stopColor="#F43F5E" stopOpacity={0} /></linearGradient>
                <linearGradient id="diaGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#0D9488" stopOpacity={0.2} /><stop offset="95%" stopColor="#0D9488" stopOpacity={0} /></linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="time" tick={{ fontSize:11, fill:"var(--muted)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize:11, fill:"var(--muted)" }} axisLine={false} tickLine={false} domain={[60,140]} />
              <Tooltip contentStyle={{ borderRadius:12, border:"none", boxShadow:"0 8px 24px rgba(0,0,0,0.1)", fontSize:12 }} />
              <Area type="monotone" dataKey="systolic" name="Systolic" stroke="#F43F5E" strokeWidth={2.5} fill="url(#sysGrad)" dot={{ r:4, fill:"#F43F5E" }} />
              <Area type="monotone" dataKey="diastolic" name="Diastolic" stroke="#0D9488" strokeWidth={2.5} fill="url(#diaGrad)" dot={{ r:4, fill:"#0D9488" }} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr", gap:20, marginBottom:20 }}>
        {/* Activity Chart */}
        <Card style={{ padding:20 }}>
          <SectionHeader icon={Dumbbell} label="Weekly Activity & Calories" />
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={ACTIVITY_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize:11, fill:"var(--muted)" }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="left" tick={{ fontSize:11, fill:"var(--muted)" }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize:11, fill:"var(--muted)" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius:12, border:"none", boxShadow:"0 8px 24px rgba(0,0,0,0.1)", fontSize:12 }} />
              <Bar yAxisId="left" dataKey="calories" name="Calories" fill="#F59E0B" radius={[6,6,0,0]} />
              <Bar yAxisId="right" dataKey="steps" name="Steps" fill="#0D9488" radius={[6,6,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* BMI + Stress */}
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <Card style={{ padding:20, flex:1 }}>
            <SectionHeader icon={Target} label="BMI Distribution" />
            <ResponsiveContainer width="100%" height={140}>
              <PieChart>
                <Pie data={bmiData} cx="50%" cy="50%" innerRadius={40} outerRadius={60} paddingAngle={3} dataKey="value">
                  {bmiData.map((_,i) => <Cell key={i} fill={BMICOLORS[i]} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius:10, fontSize:12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ textAlign:"center", marginTop:4 }}>
              <span style={{ fontFamily:"Clash Display", fontSize:22, fontWeight:700, color:"#10B981" }}>22.8</span>
              <span style={{ fontSize:12, color:"var(--muted)", marginLeft:6 }}>Normal BMI</span>
            </div>
          </Card>

          <Card style={{ padding:20 }}>
            <SectionHeader icon={Brain} label="Stress Today" />
            <ResponsiveContainer width="100%" height={100}>
              <LineChart data={STRESS_DATA}>
                <Line type="monotone" dataKey="score" stroke="#F59E0B" strokeWidth={2.5} dot={false} />
                <XAxis dataKey="time" tick={{ fontSize:9, fill:"var(--muted)" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius:10, fontSize:12 }} />
              </LineChart>
            </ResponsiveContainer>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:8 }}>
              <span style={{ fontSize:12, color:"var(--muted)" }}>Avg score today</span>
              <Badge color="amber">42 / 100 - Moderate</Badge>
            </div>
          </Card>
        </div>
      </div>

      {/* Progress Bars Summary */}
      <Card style={{ padding:20 }}>
        <SectionHeader icon={TrendingUp} label="Weekly Goal Progress" />
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
          {[
            { label:"Daily Steps (Target: 10,000)", val:82, color:"#10B981" },
            { label:"Hydration (Target: 8 glasses)", val:63, color:"#0EA5E9" },
            { label:"Sleep Quality (Target: 90%)", val:87, color:"#6366F1" },
            { label:"Active Minutes (Target: 60min)", val:71, color:"#F59E0B" },
            { label:"Calorie Burn (Target: 600 kcal)", val:76, color:"#F43F5E" },
            { label:"Meditation (Target: 10min)", val:90, color:"#0D9488" },
          ].map((p,i) => (
            <div key={i}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
                <span style={{ fontSize:13, color:"var(--muted)" }}>{p.label}</span>
                <span style={{ fontSize:13, fontWeight:700, color:p.color }}>{p.val}%</span>
              </div>
              <ProgressBar value={p.val} color={p.color} height={8} />
            </div>
          ))}
        </div>
      </Card>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════
// PAGE: MENTAL WELLNESS
// ═══════════════════════════════════════════════════════════════
function WellnessPage() {
  const [mood, setMood] = useState(null);
  const [breathPhase, setBreathPhase] = useState("idle"); // idle, inhale, hold, exhale
  const [breathCount, setBreathCount] = useState(0);
  const [playing, setPlaying] = useState(null);
  const [journalOpen, setJournalOpen] = useState(false);
  const [journalText, setJournalText] = useState("");
  const [quoteIdx, setQuoteIdx] = useState(0);
  const breathRef = useRef(null);

  const startBreath = () => {
    if (breathRef.current) { clearTimeout(breathRef.current); }
    setBreathPhase("inhale");
    setBreathCount(c => c+1);
    breathRef.current = setTimeout(() => {
      setBreathPhase("hold");
      breathRef.current = setTimeout(() => {
        setBreathPhase("exhale");
        breathRef.current = setTimeout(() => setBreathPhase("idle"), 8000);
      }, 4000);
    }, 4000);
  };

  const breathConfig = {
    idle: { scale:1, color:"#0D9488", label:"Tap to Start", sub:"4-7-8 Breathing" },
    inhale: { scale:1.4, color:"#0EA5E9", label:"Inhale", sub:"4 seconds" },
    hold: { scale:1.4, color:"#6366F1", label:"Hold", sub:"7 seconds" },
    exhale: { scale:1, color:"#10B981", label:"Exhale", sub:"8 seconds" },
  };
  const bc = breathConfig[breathPhase];

  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} style={{ padding:24, maxWidth:1100, margin:"0 auto" }}>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:20, marginBottom:24 }}>
        {/* Breathing */}
        <Card style={{ padding:28, textAlign:"center", gridColumn:"1/2" }}>
          <SectionHeader icon={Wind} label="Breathing Timer" />
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center", padding:"20px 0" }}>
            <div style={{ position:"relative", cursor:"pointer" }} onClick={breathPhase==="idle" ? startBreath : undefined}>
              <motion.div animate={{ scale:bc.scale }} transition={{ duration:breathPhase==="inhale"?4:breathPhase==="exhale"?8:0.3, ease:"easeInOut" }}
                style={{ width:120, height:120, borderRadius:"50%", background:`${bc.color}20`, border:`3px solid ${bc.color}`, display:"flex", alignItems:"center", justifyContent:"center" }}>
                <motion.div animate={{ scale:bc.scale>1?0.9:1 }} transition={{ duration:2, repeat:Infinity }}
                  style={{ width:80, height:80, borderRadius:"50%", background:bc.color, display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <Wind size={28} color="#fff" />
                </motion.div>
              </motion.div>
            </div>
            <div style={{ fontFamily:"Clash Display", fontSize:22, fontWeight:700, color:"var(--navy)", marginTop:20 }}>{bc.label}</div>
            <div style={{ color:"var(--muted)", fontSize:13, marginTop:4 }}>{bc.sub}</div>
            {breathCount > 0 && <Badge color="teal" style={{ marginTop:12 }}>🌬️ {breathCount} cycles completed</Badge>}
            {breathPhase==="idle" && breathCount>0 && <button onClick={startBreath} style={{ marginTop:14, padding:"8px 20px", borderRadius:10, background:"var(--surface)", border:`1px solid var(--border)`, cursor:"pointer", fontSize:13, fontWeight:600, color:"var(--teal)" }}>Continue →</button>}
          </div>
        </Card>

        {/* Daily Mood */}
        <Card style={{ padding:20 }}>
          <SectionHeader icon={Smile} label="Daily Mood Log" />
          <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:8, marginBottom:16 }}>
            {MOODS.map((m,i) => (
              <motion.button key={i} whileHover={{ scale:1.1 }} whileTap={{ scale:0.9 }} onClick={() => setMood(i)}
                style={{ padding:"10px 4px", borderRadius:12, border:`2px solid ${mood===i?m.color:"transparent"}`, background:mood===i?`${m.color}10`:"var(--surface)", cursor:"pointer" }}>
                <div style={{ fontSize:28 }}>{m.emoji}</div>
                <div style={{ fontSize:10, color:"var(--muted)", marginTop:4 }}>{m.label}</div>
              </motion.button>
            ))}
          </div>
          {mood!==null && (
            <motion.div initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }}
              style={{ padding:"12px", borderRadius:12, background:`${MOODS[mood].color}10`, border:`1px solid ${MOODS[mood].color}30`, textAlign:"center" }}>
              <div style={{ fontSize:24, marginBottom:4 }}>{MOODS[mood].emoji}</div>
              <div style={{ fontSize:13, fontWeight:600, color:"var(--navy)" }}>Feeling {MOODS[mood].label} today</div>
              <div style={{ fontSize:11, color:"var(--muted)", marginTop:4 }}>Logged at {new Date().toLocaleTimeString()}</div>
            </motion.div>
          )}
          <div style={{ marginTop:16 }}>
            <div style={{ fontSize:12, fontWeight:600, color:"var(--muted)", marginBottom:8 }}>This Week</div>
            <div style={{ display:"flex", gap:6, alignItems:"flex-end" }}>
              {["😊","😐","😄","😊","😔","😊","😄"].map((e,i) => (
                <div key={i} style={{ textAlign:"center" }}>
                  <div style={{ fontSize:18 }}>{e}</div>
                  <div style={{ fontSize:9, color:"var(--muted)" }}>{["M","T","W","T","F","S","S"][i]}</div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Quote */}
        <Card style={{ padding:24, display:"flex", flexDirection:"column" }}>
          <SectionHeader icon={BookOpen} label="Daily Inspiration" />
          <div style={{ flex:1, display:"flex", flexDirection:"column", justifyContent:"center" }}>
            <div style={{ fontSize:32, marginBottom:12 }}>💭</div>
            <blockquote style={{ fontSize:16, fontStyle:"italic", color:"var(--navy)", lineHeight:1.7, marginBottom:12 }}>
              "{QUOTES[quoteIdx].text}"
            </blockquote>
            <div style={{ fontSize:13, color:"var(--teal)", fontWeight:600 }}>— {QUOTES[quoteIdx].author}</div>
          </div>
          <button onClick={() => setQuoteIdx((quoteIdx+1)%QUOTES.length)}
            style={{ marginTop:16, padding:"8px", borderRadius:10, background:"var(--surface)", border:`1px solid var(--border)`, cursor:"pointer", fontSize:13, fontWeight:600, color:"var(--muted)", display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}>
            <RefreshCw size={14} /> New Quote
          </button>
        </Card>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, marginBottom:24 }}>
        {/* Meditations */}
        <Card style={{ padding:20 }}>
          <SectionHeader icon={Volume2} label="Meditation Sessions" />
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            {MEDITATIONS.map((m,i) => (
              <motion.div key={i} whileHover={{ x:4 }}
                style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 14px", borderRadius:14, background:"var(--surface)", cursor:"pointer", transition:"all 0.2s" }}>
                <div style={{ width:44, height:44, borderRadius:12, background:"linear-gradient(135deg, #0D9488, #0EA5E9)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>
                  {m.img}
                </div>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:600, fontSize:14, color:"var(--navy)" }}>{m.title}</div>
                  <div style={{ fontSize:12, color:"var(--muted)" }}>{m.category} • {m.duration}</div>
                  <div style={{ fontSize:11, color:"var(--muted)", marginTop:2 }}>🎧 {m.plays.toLocaleString()} plays</div>
                </div>
                <motion.button whileHover={{ scale:1.1 }} whileTap={{ scale:0.9 }}
                  onClick={() => setPlaying(playing===i?null:i)}
                  style={{ width:38, height:38, borderRadius:"50%", background:playing===i?"var(--teal)":"linear-gradient(135deg,#0D9488,#0EA5E9)", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
                  {playing===i ? <Pause size={16} color="#fff" /> : <Play size={16} color="#fff" />}
                </motion.button>
              </motion.div>
            ))}
          </div>
        </Card>

        {/* Journal */}
        <Card style={{ padding:20 }}>
          <SectionHeader icon={BookOpen} label="Wellness Journal" action="New Entry" onAction={() => setJournalOpen(true)} />
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {JOURNALS.map((j,i) => (
              <motion.div key={i} whileHover={{ x:3 }}
                style={{ padding:"14px", borderRadius:14, border:`1px solid var(--border)`, cursor:"pointer", transition:"all 0.2s" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:6 }}>
                  <div style={{ fontWeight:600, fontSize:14, color:"var(--navy)" }}>{j.title}</div>
                  <span style={{ fontSize:18 }}>{j.mood}</span>
                </div>
                <div style={{ fontSize:12, color:"var(--muted)", lineHeight:1.5, marginBottom:6 }}>{j.preview}</div>
                <div style={{ fontSize:11, color:"var(--teal)", fontWeight:500 }}>{j.date}</div>
              </motion.div>
            ))}
          </div>
        </Card>
      </div>

      {/* Stress Meter */}
      <Card style={{ padding:24 }}>
        <SectionHeader icon={Activity} label="Stress Trends — Today" />
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={STRESS_DATA}>
            <defs>
              <linearGradient id="stressGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis dataKey="time" tick={{ fontSize:11, fill:"var(--muted)" }} axisLine={false} tickLine={false} />
            <YAxis domain={[0,100]} tick={{ fontSize:11, fill:"var(--muted)" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius:12, border:"none", boxShadow:"0 8px 24px rgba(0,0,0,0.1)", fontSize:12 }} />
            <Area type="monotone" dataKey="score" name="Stress" stroke="#F59E0B" strokeWidth={3} fill="url(#stressGrad)" dot={{ r:5, fill:"#F59E0B", strokeWidth:0 }} />
          </AreaChart>
        </ResponsiveContainer>
        <div style={{ display:"flex", gap:16, marginTop:12, flexWrap:"wrap" }}>
          {[{c:"#10B981",r:"0-30",l:"Low"},{c:"#F59E0B",r:"31-60",l:"Moderate"},{c:"#F43F5E",r:"61-100",l:"High"}].map(s => (
            <div key={s.l} style={{ display:"flex", alignItems:"center", gap:6, fontSize:12, color:"var(--muted)" }}>
              <div style={{ width:10, height:10, borderRadius:2, background:s.c }} /> {s.r}: {s.l}
            </div>
          ))}
        </div>
      </Card>

      {/* Journal Modal */}
      <AnimatePresence>
        {journalOpen && (
          <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.5)", zIndex:100, display:"flex", alignItems:"center", justifyContent:"center", padding:24 }}>
            <motion.div initial={{ scale:0.9, opacity:0 }} animate={{ scale:1, opacity:1 }} exit={{ scale:0.9, opacity:0 }}
              style={{ background:"var(--card)", borderRadius:24, padding:32, width:"100%", maxWidth:500 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:20 }}>
                <h3 style={{ fontFamily:"Clash Display", fontSize:20, fontWeight:700 }}>New Journal Entry</h3>
                <button onClick={() => setJournalOpen(false)} style={{ background:"none", border:"none", cursor:"pointer", color:"var(--muted)" }}><X size={22} /></button>
              </div>
              <div style={{ marginBottom:12 }}>
                <div style={{ fontSize:13, fontWeight:600, color:"var(--muted)", marginBottom:6 }}>How are you feeling?</div>
                <div style={{ display:"flex", gap:8 }}>
                  {MOODS.map((m,i) => <button key={i} style={{ fontSize:22, background:"none", border:"none", cursor:"pointer" }}>{m.emoji}</button>)}
                </div>
              </div>
              <textarea value={journalText} onChange={e=>setJournalText(e.target.value)} placeholder="Write your thoughts..."
                style={{ width:"100%", height:150, padding:"12px", borderRadius:12, border:`1px solid var(--border)`, background:"var(--surface)", color:"var(--navy)", fontSize:14, resize:"none", outline:"none", fontFamily:"Satoshi" }} />
              <div style={{ display:"flex", gap:10, marginTop:16 }}>
                <button onClick={() => setJournalOpen(false)} style={{ flex:1, padding:"12px", borderRadius:12, border:`1px solid var(--border)`, background:"transparent", cursor:"pointer", fontWeight:600, color:"var(--muted)" }}>Cancel</button>
                <button onClick={() => setJournalOpen(false)} style={{ flex:2, padding:"12px", borderRadius:12, background:"linear-gradient(135deg,#0D9488,#0EA5E9)", color:"#fff", border:"none", cursor:"pointer", fontWeight:700 }}>Save Entry ✓</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════
// PAGE: DOCTORS
// ═══════════════════════════════════════════════════════════════
function DoctorsPage({ setPage }) {
  const [filter, setFilter] = useState("All");
  const [view, setView] = useState("grid");
  const filtered = filter==="All" ? DOCTORS : DOCTORS.filter(d=>d.dept===filter);
  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} style={{ padding:24, maxWidth:1200, margin:"0 auto" }}>
      <div style={{ display:"flex", gap:10, marginBottom:20, flexWrap:"wrap", alignItems:"center" }}>
        <div style={{ flex:1, display:"flex", gap:8, flexWrap:"wrap" }}>
          {DEPTS.map(d => (
            <button key={d} onClick={() => setFilter(d)}
              style={{ padding:"6px 14px", borderRadius:99, border:`1px solid ${filter===d?"var(--teal)":"var(--border)"}`, background:filter===d?"rgba(13,148,136,0.1)":"transparent", color:filter===d?"var(--teal)":"var(--muted)", fontSize:13, fontWeight:500, cursor:"pointer", transition:"all 0.2s" }}>
              {d}
            </button>
          ))}
        </div>
        <div style={{ display:"flex", border:`1px solid var(--border)`, borderRadius:10, overflow:"hidden" }}>
          {["grid","list"].map(v => (
            <button key={v} onClick={() => setView(v)}
              style={{ padding:"7px 14px", background:view===v?"var(--teal)":"transparent", color:view===v?"#fff":"var(--muted)", border:"none", cursor:"pointer", fontSize:13, fontWeight:500 }}>
              {v==="grid"?"⊞":"☰"}
            </button>
          ))}
        </div>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:view==="grid"?"repeat(auto-fill,minmax(260px,1fr))":"1fr", gap:18 }}>
        {filtered.map((doc,i) => (
          <motion.div key={doc.id} initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.05 }}
            whileHover={{ y:-5, boxShadow:"0 16px 36px rgba(0,0,0,0.08)" }}
            style={{ background:"var(--card)", borderRadius:20, padding:20, border:`1px solid var(--border)`, cursor:"pointer", transition:"all 0.3s" }}>
            <div style={{ display:"flex", gap:14, alignItems:"flex-start" }}>
              <div style={{ position:"relative" }}>
                <Avatar initials={doc.img} size={view==="grid"?56:52} />
                {doc.available && <div style={{ position:"absolute", bottom:2, right:2, width:12, height:12, background:"#10B981", borderRadius:"50%", border:"2px solid var(--card)" }} />}
              </div>
              <div style={{ flex:1 }}>
                <div style={{ fontFamily:"Clash Display", fontWeight:700, fontSize:15, color:"var(--navy)" }}>{doc.name}</div>
                <div style={{ color:"var(--teal)", fontSize:13, fontWeight:500 }}>{doc.specialty}</div>
                <div style={{ color:"var(--muted)", fontSize:11, marginTop:2 }}>{doc.bio}</div>
                <div style={{ display:"flex", alignItems:"center", gap:8, marginTop:8, flexWrap:"wrap" }}>
                  <StarRating val={doc.rating} />
                  <span style={{ fontSize:11, color:"var(--muted)" }}>{doc.rating} · {doc.exp}y exp · ₹{doc.fee}</span>
                </div>
                {view==="grid" && (
                  <div style={{ display:"flex", gap:6, marginTop:8 }}>
                    {doc.consult.map(c => <Badge key={c} color={c==="Video"?"blue":"teal"}>{c}</Badge>)}
                  </div>
                )}
              </div>
              {view==="list" && (
                <div style={{ display:"flex", gap:6, flexShrink:0 }}>
                  {doc.consult.map(c => <Badge key={c} color={c==="Video"?"blue":"teal"}>{c}</Badge>)}
                </div>
              )}
            </div>
            <div style={{ display:"flex", gap:8, marginTop:16 }}>
              <Badge color={doc.available?"green":"rose"}>{doc.available?"● Available Now":"Busy"}</Badge>
              <span style={{ fontSize:12, color:"var(--muted)", marginLeft:"auto", alignSelf:"center" }}>Next: {doc.nextSlot}</span>
            </div>
            <motion.button whileHover={{ scale:1.02 }} whileTap={{ scale:0.97 }}
              onClick={() => setPage("appointments")}
              style={{ width:"100%", marginTop:12, padding:"10px", borderRadius:12, background:"linear-gradient(135deg, #0D9488, #0EA5E9)", color:"#fff", border:"none", cursor:"pointer", fontWeight:700, fontSize:14 }}>
              Book Appointment
            </motion.button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════
// PAGE: EMERGENCY
// ═══════════════════════════════════════════════════════════════
function EmergencyPage() {
  const [sosActive, setSosActive] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [dispatched, setDispatched] = useState(false);
  const ctRef = useRef(null);

  const triggerSOS = () => {
    setSosActive(true);
    let c=5;
    ctRef.current = setInterval(() => {
      c--;
      setCountdown(c);
      if(c<=0){ clearInterval(ctRef.current); setDispatched(true); }
    }, 1000);
  };
  const cancelSOS = () => { clearInterval(ctRef.current); setSosActive(false); setCountdown(5); setDispatched(false); };

  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} style={{ padding:24, maxWidth:900, margin:"0 auto" }}>
      {/* SOS */}
      <Card style={{ padding:40, marginBottom:24, textAlign:"center" }}>
        <div style={{ marginBottom:8 }}>
          <Badge color="rose">🚨 Emergency Mode</Badge>
        </div>
        <h2 style={{ fontFamily:"Clash Display", fontSize:28, fontWeight:700, marginBottom:8 }}>Emergency SOS</h2>
        <p style={{ color:"var(--muted)", marginBottom:40, fontSize:15 }}>Press and hold to alert emergency services and your emergency contacts.</p>

        {!dispatched ? (
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
            <motion.button
              onClick={!sosActive ? triggerSOS : undefined}
              disabled={sosActive}
              animate={sosActive ? { boxShadow:["0 0 0 0 rgba(244,63,94,0.4)","0 0 0 30px rgba(244,63,94,0)"] } : {}}
              transition={sosActive ? { duration:1, repeat:Infinity } : {}}
              whileHover={!sosActive ? { scale:1.05 } : {}}
              whileTap={!sosActive ? { scale:0.95 } : {}}
              style={{ width:160, height:160, borderRadius:"50%", background:sosActive?"#DC2626":"linear-gradient(135deg, #F43F5E, #E11D48)", border:"none", cursor:sosActive?"default":"pointer", color:"#fff", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:4, boxShadow:"0 8px 32px rgba(244,63,94,0.4)" }}>
              <span style={{ fontFamily:"Clash Display", fontSize:sosActive?48:32, fontWeight:700 }}>{sosActive ? countdown : "SOS"}</span>
              {sosActive && <span style={{ fontSize:11, opacity:0.9 }}>Alerting...</span>}
            </motion.button>
            {sosActive && (
              <motion.button initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }}
                onClick={cancelSOS}
                style={{ marginTop:20, padding:"10px 24px", borderRadius:12, background:"var(--surface)", border:`2px solid #F43F5E`, color:"#F43F5E", fontWeight:700, cursor:"pointer", fontSize:14 }}>
                Cancel Alert
              </motion.button>
            )}
          </div>
        ) : (
          <motion.div initial={{ scale:0.8, opacity:0 }} animate={{ scale:1, opacity:1 }} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:12 }}>
            <div style={{ width:80, height:80, borderRadius:"50%", background:"#FFF1F2", display:"flex", alignItems:"center", justifyContent:"center", fontSize:40 }}>🚑</div>
            <h3 style={{ fontFamily:"Clash Display", fontSize:24, color:"#F43F5E" }}>Help is on the way!</h3>
            <p style={{ color:"var(--muted)", fontSize:14 }}>Ambulance dispatched. ETA ~6 minutes. Emergency contacts notified.</p>
            <button onClick={cancelSOS} style={{ padding:"10px 24px", borderRadius:12, border:`1px solid var(--border)`, background:"transparent", cursor:"pointer", color:"var(--muted)", fontWeight:600 }}>Cancel Alert</button>
          </motion.div>
        )}
      </Card>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
        {/* Hospitals */}
        <Card style={{ padding:20 }}>
          <SectionHeader icon={MapPin} label="Nearby Hospitals" />
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            {HOSPITALS.map((h,i) => (
              <motion.div key={i} whileHover={{ x:4 }}
                style={{ display:"flex", gap:12, padding:"14px", borderRadius:14, background:"var(--surface)", cursor:"pointer", alignItems:"center" }}>
                <div style={{ width:44, height:44, borderRadius:12, background:"#FFF1F2", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>🏥</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:700, fontSize:14, color:"var(--navy)" }}>{h.name}</div>
                  <div style={{ fontSize:12, color:"var(--muted)" }}>{h.specialty} • {h.dist} • ~{h.time}</div>
                  <div style={{ display:"flex", gap:8, marginTop:4 }}>
                    <span style={{ fontSize:11, color:"#10B981", fontWeight:600 }}>{h.beds} beds available</span>
                    <span style={{ fontSize:11, color:"#F59E0B" }}>★ {h.rating}</span>
                  </div>
                </div>
                <div style={{ width:32, height:32, borderRadius:10, background:"#F43F5E", display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <Phone size={14} color="#fff" />
                </div>
              </motion.div>
            ))}
          </div>
        </Card>

        {/* Emergency Contacts */}
        <Card style={{ padding:20 }}>
          <SectionHeader icon={Phone} label="Emergency Contacts" />
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {[
              { name:"National Ambulance", num:"108", icon:"🚑", color:"#F43F5E" },
              { name:"Police Helpline", num:"100", icon:"👮", color:"#0D9488" },
              { name:"Fire Brigade", num:"101", icon:"🔥", color:"#F59E0B" },
              { name:"Dr. Ananya (Family)", num:"+91 98765 43210", icon:"👩‍⚕️", color:"#6366F1" },
              { name:"Suresh K. (Family)", num:"+91 87654 32109", icon:"👨‍👩‍👦", color:"#10B981" },
            ].map((c,i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 14px", borderRadius:12, border:`1px solid var(--border)` }}>
                <div style={{ width:40, height:40, borderRadius:10, background:`${c.color}15`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>{c.icon}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:600, fontSize:14, color:"var(--navy)" }}>{c.name}</div>
                  <div style={{ fontSize:12, color:"var(--muted)" }}>{c.num}</div>
                </div>
                <button style={{ padding:"6px 12px", borderRadius:8, background:c.color, color:"#fff", border:"none", cursor:"pointer", fontSize:12, fontWeight:700 }}>Call</button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════
// PAGE: PROFILE & SETTINGS
// ═══════════════════════════════════════════════════════════════
function ProfilePage({ dark, setDark }) {
  const [notif, setNotif] = useState({ email:true, push:true, sms:false, reminders:true, appointments:true });
  const [goals, setGoals] = useState({ steps:10000, sleep:8, water:8, calories:600 });
  const [tab, setTab] = useState("profile");

  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} style={{ padding:24, maxWidth:900, margin:"0 auto" }}>
      {/* Profile Hero */}
      <div style={{ background:"linear-gradient(135deg, #0D9488, #0EA5E9, #6366F1)", borderRadius:24, padding:"40px 32px", marginBottom:24, position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", right:-30, top:-30, width:200, height:200, borderRadius:"50%", background:"rgba(255,255,255,0.06)" }} />
        <div style={{ display:"flex", alignItems:"center", gap:20, position:"relative" }}>
          <div style={{ position:"relative" }}>
            <Avatar initials="AK" size={88} />
            <button style={{ position:"absolute", bottom:0, right:0, width:28, height:28, borderRadius:"50%", background:"#fff", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <span style={{ fontSize:14 }}>✎</span>
            </button>
          </div>
          <div>
            <h2 style={{ fontFamily:"Clash Display", fontSize:28, fontWeight:700, color:"#fff" }}>Akash Kumar</h2>
            <p style={{ color:"rgba(255,255,255,0.8)", fontSize:14 }}>akash.kumar@gmail.com</p>
            <p style={{ color:"rgba(255,255,255,0.7)", fontSize:13 }}>+91 98765 43210</p>
            <div style={{ display:"flex", gap:8, marginTop:10 }}>
              <span style={{ background:"rgba(255,255,255,0.2)", color:"#fff", padding:"3px 10px", borderRadius:99, fontSize:12, fontWeight:600 }}>Premium Member</span>
              <span style={{ background:"rgba(255,255,255,0.2)", color:"#fff", padding:"3px 10px", borderRadius:99, fontSize:12, fontWeight:600 }}>Since Jan 2024</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display:"flex", borderBottom:`2px solid var(--border)`, marginBottom:24, gap:0 }}>
        {["profile","health","settings","notifications"].map(t => (
          <button key={t} onClick={() => setTab(t)}
            style={{ padding:"12px 20px", border:"none", background:"transparent", cursor:"pointer", fontSize:14, fontWeight:600, color:tab===t?"var(--teal)":"var(--muted)", borderBottom:`2px solid ${tab===t?"var(--teal)":"transparent"}`, marginBottom:-2, textTransform:"capitalize", transition:"all 0.2s" }}>
            {t}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {tab==="profile" && (
          <motion.div key="profile" initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}>
            <Card style={{ padding:24 }}>
              <div style={{ fontFamily:"Clash Display", fontSize:17, fontWeight:600, marginBottom:20 }}>Health Profile</div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:0 }}>
                {[["Age","24 years"],["Blood Group","B+"],["Height","172 cm"],["Weight","68 kg"],["BMI","22.8 (Normal)"],["Allergies","Penicillin"],["Conditions","None"],["Blood Pressure","Normal"]].map(([l,v]) => (
                  <div key={l} style={{ display:"flex", justifyContent:"space-between", padding:"14px 0", borderBottom:`1px solid var(--border)` }}>
                    <span style={{ color:"var(--muted)", fontSize:14 }}>{l}</span>
                    <span style={{ fontWeight:600, fontSize:14, color:"var(--navy)" }}>{v}</span>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        )}
        {tab==="health" && (
          <motion.div key="health" initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}>
            <Card style={{ padding:24 }}>
              <div style={{ fontFamily:"Clash Display", fontSize:17, fontWeight:600, marginBottom:20 }}>Health Goals</div>
              <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
                {[
                  { key:"steps", label:"Daily Steps", min:2000, max:20000, step:500, unit:"steps" },
                  { key:"sleep", label:"Sleep Target", min:5, max:12, step:0.5, unit:"hours" },
                  { key:"water", label:"Water Intake", min:2, max:15, step:1, unit:"glasses" },
                  { key:"calories", label:"Calorie Burn", min:200, max:1500, step:50, unit:"kcal" },
                ].map(g => (
                  <div key={g.key}>
                    <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                      <span style={{ fontWeight:600, color:"var(--navy)", fontSize:14 }}>{g.label}</span>
                      <span style={{ fontWeight:700, color:"var(--teal)", fontSize:14 }}>{goals[g.key]} {g.unit}</span>
                    </div>
                    <input type="range" min={g.min} max={g.max} step={g.step} value={goals[g.key]}
                      onChange={e=>setGoals({...goals,[g.key]:Number(e.target.value)})}
                      style={{ width:"100%", accentColor:"var(--teal)" }} />
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        )}
        {tab==="settings" && (
          <motion.div key="settings" initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}>
            <Card style={{ padding:24 }}>
              <div style={{ fontFamily:"Clash Display", fontSize:17, fontWeight:600, marginBottom:20 }}>Accessibility & Display</div>
              <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
                {[
                  { label:"Dark Mode", desc:"Switch to dark theme", key:"dark", val:dark, fn:()=>setDark(!dark) },
                  { label:"Large Text Mode", desc:"Increase text size throughout the app", key:"lt", val:false, fn:()=>{} },
                  { label:"Reduced Motion", desc:"Disable animations for accessibility", key:"rm", val:false, fn:()=>{} },
                  { label:"High Contrast", desc:"Increase contrast for better visibility", key:"hc", val:false, fn:()=>{} },
                ].map(s => (
                  <div key={s.key} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"14px 0", borderBottom:`1px solid var(--border)` }}>
                    <div>
                      <div style={{ fontWeight:600, fontSize:14, color:"var(--navy)" }}>{s.label}</div>
                      <div style={{ fontSize:12, color:"var(--muted)", marginTop:2 }}>{s.desc}</div>
                    </div>
                    <Toggle value={s.val} onChange={s.fn} />
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        )}
        {tab==="notifications" && (
          <motion.div key="notif" initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}>
            <Card style={{ padding:24 }}>
              <div style={{ fontFamily:"Clash Display", fontSize:17, fontWeight:600, marginBottom:20 }}>Notification Preferences</div>
              <div style={{ display:"flex", flexDirection:"column", gap:0 }}>
                {Object.entries(notif).map(([k,v]) => (
                  <div key={k} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"16px 0", borderBottom:`1px solid var(--border)` }}>
                    <div style={{ fontWeight:600, fontSize:14, color:"var(--navy)", textTransform:"capitalize" }}>
                      {k==="sms"?"SMS Alerts":k==="push"?"Push Notifications":k==="email"?"Email Updates":k==="reminders"?"Medicine Reminders":"Appointment Alerts"}
                    </div>
                    <Toggle value={v} onChange={() => setNotif({...notif,[k]:!v})} />
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════
// AI CHAT PANEL
// ═══════════════════════════════════════════════════════════════
function AIChatPanel({ open, setOpen }) {
  const [messages, setMessages] = useState(AI_MESSAGES);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  const send = () => {
    if (!input.trim()) return;
    const userMsg = { role:"user", text:input };
    setMessages(m => [...m, userMsg]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages(m => [...m, { role:"ai", text:"I understand your concern. Based on your health data, I'd suggest scheduling a consultation. Your recent vitals look good, but let's keep monitoring. Would you like me to book an appointment with one of our specialists?" }]);
    }, 1800);
  };

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior:"smooth" }); }, [messages, typing]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity:0, y:20, scale:0.95 }} animate={{ opacity:1, y:0, scale:1 }} exit={{ opacity:0, y:20, scale:0.95 }}
          style={{ position:"fixed", bottom:80, right:24, width:380, height:520, background:"var(--card)", borderRadius:24, border:`1px solid var(--border)`, boxShadow:"0 24px 60px rgba(0,0,0,0.15)", display:"flex", flexDirection:"column", zIndex:200, overflow:"hidden" }}>
          {/* Header */}
          <div style={{ padding:"16px 20px", background:"linear-gradient(135deg, #0D9488, #0EA5E9)", display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:36, height:36, borderRadius:10, background:"rgba(255,255,255,0.2)", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <Brain size={18} color="#fff" />
            </div>
            <div>
              <div style={{ fontFamily:"Clash Display", fontWeight:700, color:"#fff", fontSize:15 }}>VitaCare AI</div>
              <div style={{ fontSize:11, color:"rgba(255,255,255,0.8)" }}>● Always here for you</div>
            </div>
            <button onClick={() => setOpen(false)} style={{ marginLeft:"auto", background:"rgba(255,255,255,0.2)", border:"none", borderRadius:8, width:28, height:28, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <X size={14} color="#fff" />
            </button>
          </div>

          {/* Messages */}
          <div style={{ flex:1, overflowY:"auto", padding:"16px" }}>
            {messages.map((m,i) => (
              <div key={i} style={{ display:"flex", justifyContent:m.role==="user"?"flex-end":"flex-start", marginBottom:12 }}>
                <div style={{ maxWidth:"82%", padding:"12px 14px", borderRadius:m.role==="user"?"18px 18px 4px 18px":"18px 18px 18px 4px",
                  background:m.role==="user"?"linear-gradient(135deg,#0D9488,#0EA5E9)":"var(--surface)",
                  color:m.role==="user"?"#fff":"var(--navy)", fontSize:13, lineHeight:1.6, whiteSpace:"pre-line" }}>
                  {m.text}
                </div>
              </div>
            ))}
            {typing && (
              <div style={{ display:"flex", justifyContent:"flex-start", marginBottom:12 }}>
                <div style={{ padding:"12px 16px", borderRadius:"18px 18px 18px 4px", background:"var(--surface)" }}>
                  <div style={{ display:"flex", gap:4 }}>
                    {[0,1,2].map(i => <motion.div key={i} animate={{ y:[-2,2,-2] }} transition={{ duration:0.6, repeat:Infinity, delay:i*0.15 }} style={{ width:6, height:6, borderRadius:"50%", background:"var(--teal)" }} />)}
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div style={{ padding:"12px 16px", borderTop:`1px solid var(--border)`, display:"flex", gap:8 }}>
            <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Ask anything about your health..."
              style={{ flex:1, padding:"10px 14px", borderRadius:12, border:`1px solid var(--border)`, background:"var(--surface)", color:"var(--navy)", fontSize:13, outline:"none" }} />
            <motion.button whileHover={{ scale:1.05 }} whileTap={{ scale:0.95 }} onClick={send}
              style={{ width:38, height:38, borderRadius:12, background:"linear-gradient(135deg, #0D9488, #0EA5E9)", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <Send size={16} color="#fff" />
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ═══════════════════════════════════════════════════════════════
// FLOATING ACTION BUTTON
// ═══════════════════════════════════════════════════════════════
function FloatingButton({ chatOpen, setChatOpen }) {
  return (
    <motion.button whileHover={{ scale:1.1 }} whileTap={{ scale:0.95 }} onClick={() => setChatOpen(!chatOpen)}
      style={{ position:"fixed", bottom:24, right:24, width:56, height:56, borderRadius:"50%", background:chatOpen?"#F43F5E":"linear-gradient(135deg, #0D9488, #0EA5E9)", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 8px 24px rgba(13,148,136,0.4)", zIndex:150 }}>
      {chatOpen ? <X size={22} color="#fff" /> : <MessageCircle size={22} color="#fff" />}
      {!chatOpen && <span style={{ position:"absolute", top:8, right:8, width:10, height:10, background:"#F43F5E", borderRadius:"50%", border:"2px solid white" }} />}
    </motion.button>
  );
}

// ═══════════════════════════════════════════════════════════════
// ROOT APP
// ═══════════════════════════════════════════════════════════════
export default function App() {
  const [page, setPage] = useState("landing");
  const [dark, setDark] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const showShell = !["landing"].includes(page);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <div className={dark ? "dark" : ""} style={{ minHeight:"100vh", background:"var(--surface)" }}>
      <style>{FONTS + CSS_VARS}</style>

      {!showShell ? (
        <AnimatePresence mode="wait">
          <motion.div key={page} initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}>
            <LandingPage setPage={setPage} dark={dark} setDark={setDark} />
          </motion.div>
        </AnimatePresence>
      ) : (
        <div style={{ display:"flex", minHeight:"100vh" }}>
          <Sidebar page={page} setPage={setPage} dark={dark} open={sidebarOpen} setOpen={setSidebarOpen} />
          <div style={{ flex:1, display:"flex", flexDirection:"column", marginLeft:240, minWidth:0 }}>
            <TopBar page={page} dark={dark} setDark={setDark} setOpen={setSidebarOpen} />
            <main style={{ flex:1, overflowY:"auto" }}>
              <AnimatePresence mode="wait">
                <motion.div key={page} initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-8 }} transition={{ duration:0.3 }}>
                  {page==="dashboard" && <DashboardPage setPage={setPage} />}
                  {page==="appointments" && <AppointmentsPage />}
                  {page==="analytics" && <AnalyticsPage />}
                  {page==="wellness" && <WellnessPage />}
                  {page==="doctors" && <DoctorsPage setPage={setPage} />}
                  {page==="emergency" && <EmergencyPage />}
                  {page==="profile" && <ProfilePage dark={dark} setDark={setDark} />}
                </motion.div>
              </AnimatePresence>
            </main>
          </div>
          <AIChatPanel open={chatOpen} setOpen={setChatOpen} />
          <FloatingButton chatOpen={chatOpen} setChatOpen={setChatOpen} />
        </div>
      )}
    </div>
  );
}
