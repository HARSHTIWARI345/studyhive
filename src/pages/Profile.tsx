import { useState } from "react";
import {
  Heart,
  Target,
  MoreHorizontal,
  Linkedin,
  Instagram,
  Bell,
  Sparkles,
  MessageSquare,
  Clock,
  ChevronDown,
  Info,
  Search,
  ArrowLeft,
  Trophy,
  Star
} from "lucide-react";
import { Link } from "react-router-dom";

const RibbonBadge = ({ colors, num }: { colors: string[], num: string }) => (
  <div className="w-[72px] h-[90px] relative flex flex-col items-center justify-start drop-shadow-lg transition-transform hover:scale-105 cursor-pointer">
    <svg viewBox="0 0 100 125" className="w-full h-full absolute inset-0">
      <path d="M10 0 L90 0 L90 95 L50 125 L10 95 Z" fill={colors[0]} />
      <path d="M20 0 L80 0 L80 83 L50 105 L20 83 Z" fill={colors[1]} />
      <path d="M50 105 L80 83 L80 105 L50 125 L20 105 L20 83 Z" fill={colors[2]} />
    </svg>
    <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 font-black text-white text-[38px] tracking-tighter drop-shadow-sm">{num}</div>
  </div>
);

const LevelBadge = ({ num, active }: { num: string, active?: boolean }) => (
  <div className="w-[72px] h-[85px] relative flex items-center justify-center drop-shadow-lg mt-1 transition-transform hover:scale-105 cursor-pointer">
    <svg viewBox="0 0 100 120" className="w-full h-full">
      <path d="M50 0 L100 25 L100 85 L50 120 L0 85 L0 25 Z" fill={active ? "#ff5a4c" : "#474b5c"} />
      <path d="M50 12 L88 32 L88 80 L50 105 L12 80 L12 32 Z" fill={active ? "#ff766b" : "#575a6c"} />
      <path d="M50 105 L88 80 L88 100 L50 120 L12 100 L12 80 Z" fill={active ? "#d94b3f" : "#373a48"} />
      <path d="M50 85 L78 65 L78 85 L50 105 L22 85 L22 65 Z" fill={active ? "#d94b3f" : "#373a48"} />
    </svg>
    <div className={`absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 font-black ${active ? 'text-white' : 'text-[#373a48]'} text-[34px] tracking-tighter`}>{num}</div>
  </div>
);

const ShieldBadge = ({ num }: { num: string }) => (
  <div className="w-[72px] h-[95px] relative flex items-center justify-center mt-3 transition-transform hover:scale-105 cursor-pointer">
    <div className="absolute -top-3 text-[#575a6c] z-10">
      <svg viewBox="0 0 24 24" fill="#696c7e" className="w-8 h-8 drop-shadow-md">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
      </svg>
    </div>
    <svg viewBox="0 0 100 120" className="w-full h-full drop-shadow-md">
       <path d="M5 25 L50 0 L95 25 L95 75 L50 120 L5 75 Z" fill="#474b5c" />
       <path d="M15 32 L50 12 L85 32 L85 70 L50 105 L15 70 Z" fill="#575a6c" />
    </svg>
    <div className="absolute top-[55%] left-1/2 -translate-x-1/2 -translate-y-1/2 font-black text-[#373a48] text-[26px] tracking-tighter">{num}</div>
  </div>
);

const StatisticsChart = () => {
  const [timeframe, setTimeframe] = useState("Last Week");
  
  const weekData = [
    { label: 'Thu', val: 25 },
    { label: 'Fri', val: 18 },
    { label: 'Sat', val: 32 },
    { label: 'Sun', val: 40 },
    { label: 'Mon', val: 30 },
    { label: 'Tue', val: 35 },
    { label: 'Wed', val: 0 },
  ];
  
  const monthData = [
    { label: 'Jan', val: 50 },
    { label: 'Feb', val: 100 },
    { label: 'Mar', val: 80 },
    { label: 'Apr', val: 120 },
    { label: 'May', val: 90 },
    { label: 'Jun', val: 40 },
    { label: 'Jul', val: 0 },
  ];

  const data = timeframe === "Last Week" ? weekData : monthData;
  const maxVal = Math.max(...data.map(d => d.val), 1);
  
  const points = data.map((d, i) => {
     const x = (i / (data.length - 1)) * 100;
     const y = 80 - (d.val / maxVal) * 70; // Map val to 10%-80% vertical space
     return { x, y, label: d.label, val: d.val };
  });

  const pathData = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

  return (
     <div className="bg-[#242631] rounded-[24px] p-8 border border-white/5 shadow-md">
        <div className="flex justify-between items-start mb-16">
           <div>
              <div className="text-[22px] font-bold text-slate-200 tracking-tight">5.5 hours</div>
              <div className="text-[13px] text-slate-400 mt-0.5">spent studying</div>
           </div>
           <div className="flex gap-3">
              <button className="bg-[#1b1c24] border border-white/10 text-slate-300 text-[13px] px-5 py-2 rounded-full flex items-center gap-1.5 transition hover:bg-slate-800">
                Chart <ChevronDown className="w-3.5 h-3.5" />
              </button>
              <div className="relative group">
                <button className="bg-[#1b1c24] border border-white/10 text-slate-300 text-[13px] px-5 py-2 rounded-full flex items-center gap-1.5 transition hover:bg-slate-800 focus:ring-1 focus:ring-indigo-500">
                  {timeframe} <ChevronDown className="w-3.5 h-3.5" />
                </button>
                <div className="absolute top-full right-0 mt-2 bg-[#323544] border border-white/10 rounded-xl shadow-xl w-36 hidden group-hover:block z-20 overflow-hidden">
                  <button onClick={() => setTimeframe("Last Week")} className="w-full text-left px-4 py-3 text-[13px] text-slate-300 hover:bg-slate-600 transition">Last Week</button>
                  <button onClick={() => setTimeframe("Months")} className="w-full text-left px-4 py-3 text-[13px] text-slate-300 hover:bg-slate-600 transition">Months</button>
                </div>
              </div>
           </div>
        </div>

        <div className="relative w-full h-[120px] px-6">
          <div className="absolute inset-x-8 top-0 bottom-0">
             <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full overflow-visible absolute top-0 left-0">
               <path d={pathData} fill="none" stroke="#6366f1" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" className="opacity-80 drop-shadow-sm" />
             </svg>
             {points.map((p, i) => (
                <div key={i} className="absolute" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
                   <div className="absolute -translate-x-1/2 -translate-y-1/2 text-[22px] drop-shadow-[0_2px_10px_rgba(255,100,50,0.6)] select-none pointer-events-none mt-1">
                      {p.val > 0 ? "☄️" : <div className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)] border-2 border-[#1b1c24] mt-[-6px]" />}
                   </div>
                   <div className="absolute top-[100px] -translate-x-1/2 text-[12px] text-slate-400 font-medium w-max text-center">
                      {p.label}
                   </div>
                </div>
             ))}
          </div>
        </div>

        <div className="mt-20 text-[12px] text-indigo-400 flex items-center gap-1.5 border-t border-white/5 pt-5 cursor-pointer hover:text-indigo-300 w-max">
           <Info className="w-3.5 h-3.5"/> Update Timezone
        </div>
     </div>
  );
};

const Profile = () => {
  const [activeTab, setActiveTab] = useState("Summary");

  return (
    <div className="min-h-screen bg-[#1b1c24] text-slate-200 font-sans pb-20">
      {/* Custom Topbar mirroring the prototype screenshot exactly */}
      <div className="flex items-center justify-between p-4 bg-[#1b1c24] border-b border-white/5 sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <Link to="/dashboard">
            <div className="w-9 h-9 rounded-full bg-[#242631] flex items-center justify-center cursor-pointer hover:bg-slate-700 transition">
              <ArrowLeft className="w-4 h-4 text-slate-300" />
            </div>
          </Link>
          <h1 className="text-lg font-semibold text-white ml-2">Your Profile</h1>
          <div className="ml-4 relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search app users..." 
              className="bg-[#242631] text-sm rounded-full pl-9 pr-4 py-2 text-slate-300 border border-white/5 outline-none focus:ring-1 focus:ring-indigo-500 w-64 shadow-inner"
            />
          </div>
          <span className="text-sm text-slate-400 ml-4 font-medium hidden md:inline">Daily time left: <span className="text-white">0h 56m</span></span>
        </div>

        <div className="flex items-center gap-3">
          <button className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-sm font-medium px-5 py-2 rounded-full hover:opacity-90 shadow-[0_0_15px_rgba(99,102,241,0.4)] mr-2">
            Unlock more
          </button>
          <div className="w-9 h-9 rounded-full bg-[#242631] flex items-center justify-center cursor-pointer hover:bg-slate-700"><Bell className="w-4 h-4 text-slate-400" /></div>
          <div className="w-9 h-9 rounded-full bg-[#242631] flex items-center justify-center cursor-pointer hover:bg-slate-700"><Sparkles className="w-4 h-4 text-slate-400" /></div>
          <div className="w-9 h-9 rounded-full bg-[#242631] flex items-center justify-center cursor-pointer hover:bg-slate-700"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-slate-400" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg></div>
          <div className="w-9 h-9 rounded-full bg-[#242631] flex items-center justify-center cursor-pointer hover:bg-slate-700"><MessageSquare className="w-4 h-4 text-slate-400" /></div>
          <div className="w-9 h-9 rounded-full bg-[#242631] flex items-center justify-center cursor-pointer hover:bg-slate-700"><Clock className="w-4 h-4 text-slate-400" /></div>
          <div className="w-9 h-9 rounded-full bg-[#242631] flex items-center justify-center cursor-pointer hover:bg-slate-700 relative">
            <Bell className="w-4 h-4 text-slate-400" />
            <span className="w-2 h-2 bg-red-500 rounded-full absolute top-2 right-2 border-[1.5px] border-[#242631]"></span>
          </div>
          <img src="https://i.pravatar.cc/150?img=11" alt="Me" className="w-9 h-9 rounded-full cursor-pointer ml-1 shadow-md" />
        </div>
      </div>

      <div className="container mx-auto px-6 mt-10">
        <div className="flex flex-col lg:flex-row gap-10 max-w-6xl mx-auto items-start">
          
          {/* Left Column - Identity Logic & Card */}
          <div className="w-full lg:w-[350px] shrink-0">
            <div className="bg-[#242631] rounded-3xl p-5 overflow-hidden relative border border-white/5 shadow-xl">
              {/* Banner */}
              <div className="h-32 rounded-2xl bg-cover bg-center relative" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=1000')" }}>
                <div className="absolute inset-0 bg-black/20 rounded-2xl" />
                <div className="absolute top-3 right-3 w-7 h-7 bg-blue-500/80 rounded-md flex items-center justify-center backdrop-blur-sm shadow-md cursor-pointer hover:bg-blue-600/80">
                  <span className="text-white text-xs">📋</span>
                </div>
                <div className="absolute bottom-3 right-3 bg-[#242631]/90 text-slate-300 text-xs px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-md">
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full"></div>
                  Seen today
                </div>
              </div>

              {/* Avatar & Socials */}
              <div className="flex justify-between items-end mt-[-36px] px-2 relative z-10">
                <div className="w-[110px] h-[110px] rounded-full border-[5px] border-[#242631] bg-slate-800 overflow-hidden shadow-lg">
                  <img src="https://i.pravatar.cc/300?img=11" alt="Naman_13 Avatar" className="w-full h-full object-cover" />
                </div>
                <div className="flex gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full bg-[#323544] flex items-center justify-center cursor-pointer hover:bg-slate-600 transition-colors">
                    <Linkedin className="w-3.5 h-3.5 text-slate-300" />
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#323544] flex items-center justify-center cursor-pointer hover:bg-slate-600 transition-colors">
                    <Instagram className="w-3.5 h-3.5 text-slate-300" />
                  </div>
                </div>
              </div>

              {/* Identity Info */}
              <div className="px-2 mt-4 space-y-4">
                <div>
                  <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                    Naman_13 
                    <div className="bg-[#ff5a4c] text-white text-[11px] font-black w-5 h-6 flex items-center justify-center rounded-sm shadow-sm relative overflow-hidden">
                      <div className="absolute bottom-0 w-full h-[3px] bg-white/20"></div>
                      10
                    </div>
                  </h2>
                  <div className="text-[13px] text-slate-400 mt-1 flex items-center gap-2">
                    <span className="font-medium">(he/him)</span> 
                    <span className="text-base leading-none">🇮🇳</span> 
                    <span className="text-base leading-none">🎓</span>
                  </div>
                </div>

                <div className="text-[13px] text-slate-400">
                  <p>20 | studying Engineering</p>
                </div>

                <div className="space-y-2 mt-2">
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <Heart className="w-4 h-4 text-indigo-400 fill-indigo-400/20" />
                    <span>Single</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <Search className="w-4 h-4 text-indigo-400" />
                    <span className="bg-[#323544] text-slate-300 px-2 py-0.5 rounded text-xs flex items-center gap-1 border border-white/5"><Target className="w-3 h-3 text-[#ff5a4c]"/> Just here to focus</span>
                  </div>
                </div>

                {/* Bio text */}
                <div className="bg-[#1b1c24] rounded-xl p-4 text-[13px] text-slate-300 border border-white/5 mt-4 text-center sm:text-left">
                  Just figuring out life...!
                </div>

                {/* Follow Stats */}
                <div className="flex items-center justify-center gap-12 py-4 border-t border-white/5 mt-4 mx-2">
                  <div className="text-center group cursor-pointer hover:opacity-80">
                    <div className="text-xs text-slate-400 mb-1">Followers</div>
                    <div className="text-lg font-bold text-white">3</div>
                  </div>
                  <div className="w-[1px] h-8 bg-white/10"></div>
                  <div className="text-center group cursor-pointer hover:opacity-80">
                    <div className="text-xs text-slate-400 mb-1">Following</div>
                    <div className="text-lg font-bold text-white">2</div>
                  </div>
                </div>

                {/* Main Action Buttons */}
                <div className="flex gap-2">
                  <button className="flex-1 bg-indigo-500 hover:bg-indigo-600 text-white font-medium py-2.5 rounded-xl transition-colors text-sm shadow-md">
                    Manage followers
                  </button>
                  <button className="w-12 bg-[#323544] hover:bg-slate-600 rounded-xl flex items-center justify-center border border-white/5 transition-colors shadow-sm">
                    <MoreHorizontal className="w-5 h-5 text-slate-300" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Tabs and Dashboard Logic */}
          <div className="flex-1 w-full relative">
            {/* Scroll decorative track line */}
            <div className="absolute right-[-24px] top-4 bottom-0 w-[2px] bg-slate-800 rounded-full hidden xl:block">
              <div className="w-full h-1/3 bg-slate-600 rounded-full"></div>
            </div>

            {/* Tabs */}
            <div className="flex bg-[#242631] rounded-full p-1.5 w-max border border-white/5 mb-8 shadow-sm overflow-x-auto text-sm">
              {["Summary", "Achievements", "Statistics", "Focus Partners"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2 font-medium rounded-full transition-colors whitespace-nowrap ${
                    activeTab === tab ? "bg-[#323544] text-white shadow-sm" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Content Area */}
            {activeTab === "Summary" && (
              <div className="space-y-8 animate-in fade-in duration-300">
                
                {/* Metrics Cards */}
                <div className="bg-[#242631] rounded-3xl p-6 border border-white/5 flex gap-4 overflow-x-auto shadow-md">
                  <div className="flex-1 min-w-[140px] bg-[#323544] rounded-2xl p-4 flex flex-col items-center justify-center text-center gap-3 border border-white/5 shadow-sm">
                    <div className="text-[13px] font-medium text-slate-300">Join date</div>
                    <div className="bg-[#242631] px-5 py-2.5 rounded-xl text-sm text-slate-200 font-semibold border border-white/5">
                      19 Jun<br/><span className="text-xs text-slate-400 font-normal mt-0.5 inline-block">2025</span>
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-[140px] bg-[#323544] rounded-2xl p-4 flex flex-col items-center justify-center text-center gap-3 border border-white/5 shadow-sm">
                    <div className="text-[13px] font-medium text-slate-300">Highest Badge</div>
                    {/* Recreating exactly the hex badge level 10 */}
                    <div className="w-14 h-16 relative flex items-center justify-center mt-1">
                      <svg viewBox="0 0 100 120" className="w-full h-full drop-shadow-md">
                        <path d="M50 0 L100 25 L100 85 L50 120 L0 85 L0 25 Z" fill="#ff5a4c" />
                        <path d="M50 12 L90 32 L90 80 L50 108 L10 80 L10 32 Z" fill="#ff766b" />
                        <path d="M50 108 L90 80 L90 100 L50 120 L10 100 L10 80 Z" fill="#d94b3f" />
                      </svg>
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -mt-1 font-black text-white text-2xl tracking-tighter">10</div>
                    </div>
                  </div>

                  <div className="flex-1 min-w-[140px] bg-[#323544] rounded-2xl p-4 flex flex-col items-center justify-center text-center gap-3 border border-white/5 shadow-sm">
                    <div className="text-[13px] font-medium text-slate-300 flex items-center justify-center gap-1.5 cursor-help">
                      Pin Count <Info className="w-3.5 h-3.5 text-slate-500" />
                    </div>
                    <div className="bg-[#242631] w-[70px] h-[52px] rounded-xl flex items-center justify-center text-xl text-slate-200 font-semibold mt-1 border border-white/5">
                      51
                    </div>
                  </div>
                </div>

                {/* Interests Widget */}
                <div>
                  <h3 className="text-[15px] font-bold text-white mb-3 tracking-wide">Interests</h3>
                  <div className="bg-[#242631] rounded-[20px] p-5 border border-white/5 flex flex-wrap gap-2.5 shadow-md">
                    {["Music", "Sports", "Programming", "Travel", "Cars"].map(interest => (
                      <span key={interest} className="bg-[#323544] px-4 py-1.5 rounded-md text-[13px] text-slate-300 border border-white/5 hover:bg-slate-600 transition cursor-pointer">
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Sessions Graph Widget */}
                <div>
                  <div className="flex items-end gap-3 mb-3">
                    <h3 className="text-[15px] font-bold text-white tracking-wide">Recent Sessions</h3>
                    <span className="text-[13px] text-slate-500 pb-px font-medium italic">(2:04 PM in your timezone)</span>
                  </div>
                  <div className="bg-[#242631] rounded-[20px] rounded-b-md flex border border-white/5 overflow-hidden shadow-sm">
                    <button className="flex-1 bg-[#323544] text-slate-200 py-3 text-[13px] font-medium shadow-sm transition">
                      Focus room time
                    </button>
                    <button className="flex-1 text-slate-400 py-3 text-[13px] font-medium hover:text-slate-300 transition">
                      Video on time
                    </button>
                  </div>
                  
                  {/* Faux Data Upgrade Banner */}
                  <div className="bg-gradient-to-r from-indigo-500/90 to-purple-600/90 rounded-xl rounded-t-md p-2.5 px-5 flex items-center justify-between border border-indigo-400/20 shadow-md">
                    <span className="text-white font-medium text-[13px] tracking-wide">
                      Upgrade to see detailed session times
                    </span>
                    <button className="bg-[#1b1c24] hover:bg-[#242631] text-slate-200 text-[13px] font-medium px-5 py-2 rounded-full transition-colors border border-white/10 shadow-lg">
                      Upgrade
                    </button>
                  </div>
                </div>

                {/* Recent Activity Dropdown */}
                <div className="pt-2">
                  <div className="flex items-center justify-between cursor-pointer group pb-2 border-b border-white/5">
                    <h3 className="text-[15px] font-bold text-white group-hover:text-indigo-400 transition-colors tracking-wide">Recent Activity</h3>
                    <ChevronDown className="w-5 h-5 text-slate-500 group-hover:text-indigo-400 transition-colors" />
                  </div>
                </div>

              </div>
            )}
            
            {activeTab === "Achievements" && (
              <div className="bg-[#1b1c24] rounded-3xl p-8 border border-white/5 animate-in fade-in duration-300">
                <h3 className="text-xl font-bold text-white mb-8 tracking-wide">Streaks</h3>
                <div className="grid grid-cols-5 gap-y-10 gap-x-2 place-items-center">
                  
                  {/* Row 1: Ribbon Badges */}
                  <RibbonBadge colors={["#635bd6", "#7e78e6", "#4e46c4"]} num="1" />
                  <RibbonBadge colors={["#894ce6", "#a673f0", "#7132cb"]} num="2" />
                  <RibbonBadge colors={["#ab3df0", "#c667f5", "#8c28cc"]} num="3" />
                  <RibbonBadge colors={["#c636ab", "#df5fc8", "#a6248c"]} num="5" />
                  <RibbonBadge colors={["#dd5378", "#ea7c98", "#b63c5d"]} num="7" />

                  {/* Row 2: Level 10 and Disabled Levels */}
                  <LevelBadge num="10" active />
                  <LevelBadge num="25" />
                  <LevelBadge num="50" />
                  <LevelBadge num="75" />
                  <ShieldBadge num="100" />
                  
                  {/* Row 3: Disabled Shields */}
                  <ShieldBadge num="200" />
                  <ShieldBadge num="300" />
                  <ShieldBadge num="400" />
                  <ShieldBadge num="500" />
                  <ShieldBadge num="600" />

                  {/* Row 4: Disabled Shields */}
                  <ShieldBadge num="700" />
                  <ShieldBadge num="800" />
                  <ShieldBadge num="900" />
                  <ShieldBadge num="1K" />
                  <div className="w-[72px]"></div> {/* Empty space for last col */}
                </div>
              </div>
            )}

            {activeTab === "Focus Partners" && (
              <div className="bg-[#242631] rounded-[24px] p-8 pb-6 border border-white/5 animate-in fade-in duration-300 shadow-md flex flex-col">
                <div className="text-[13px] text-slate-400/90 italic mb-8">
                  Your table of Focus Partners is currently only visible to yourself
                </div>

                {/* Table Header */}
                <div className="grid grid-cols-[2fr_1fr_1fr_2fr_1fr] items-center text-[13px] font-bold text-white mb-3 pl-2">
                  <div>Partner</div>
                  <div className="flex items-center gap-1.5 cursor-help">Time <Info className="w-3 h-3 text-slate-400" /></div>
                  <div className="flex items-center gap-1.5 cursor-help">Days <Info className="w-3 h-3 text-slate-400" /></div>
                  <div className="flex items-center gap-1.5 cursor-help">Level <Info className="w-3 h-3 text-slate-400" /></div>
                  <div className="text-center">Favorite</div>
                </div>

                {/* Row 1 */}
                <div className="grid grid-cols-[2fr_1fr_1fr_2fr_1fr] items-center text-sm text-slate-300 py-3.5 hover:bg-[#323544]/50 rounded-xl transition px-2">
                  <div className="flex items-center gap-3">
                    <img src="https://i.pravatar.cc/150?img=5" alt="Nishaaa" className="w-9 h-9 rounded-full object-cover shadow-sm" />
                    <div className="flex items-center gap-1.5">
                      <div className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                      </div>
                      <span className="font-medium text-[14px] text-white tracking-wide">Nishaaa 🤝</span>
                    </div>
                  </div>
                  <div className="text-[13px] font-medium text-slate-300">3h 58m</div>
                  <div className="text-[13px] font-medium text-slate-300 ml-1">12</div>
                  <div className="pr-10">
                    <div className="flex items-center justify-between text-[12px] mb-2 text-slate-300/90">
                      <span>Reliable Connection 🤝</span>
                    </div>
                    <div className="h-[3px] bg-[#323544] rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500 w-[95%]"></div>
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <Star className="w-4 h-4 text-slate-500 hover:text-yellow-400 cursor-pointer transition fill-transparent" />
                  </div>
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-[2fr_1fr_1fr_2fr_1fr] items-center text-sm text-slate-300 py-3.5 hover:bg-[#323544]/50 rounded-xl transition px-2">
                  <div className="flex items-center gap-3">
                    <img src="https://i.pravatar.cc/150?img=9" alt="Twinklelllina" className="w-9 h-9 rounded-full object-cover shadow-sm" />
                    <div className="flex items-center gap-1.5">
                      <span className="font-medium text-[14px] ml-5 text-slate-300 tracking-wide opacity-90">Twinklelllina 🤝</span>
                    </div>
                  </div>
                  <div className="text-[13px] font-medium text-slate-300/90">1h 57m</div>
                  <div className="text-[13px] font-medium text-slate-300/90 ml-1">3</div>
                  <div className="pr-10">
                    <div className="flex items-center justify-between text-[12px] mb-2 text-slate-300/90">
                      <span>Reliable Connection 🤝</span>
                    </div>
                    <div className="h-[3px] bg-[#323544] rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500 w-[45%]"></div>
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <Star className="w-4 h-4 text-slate-500 hover:text-yellow-400 cursor-pointer transition fill-transparent" />
                  </div>
                </div>

                {/* Footer / UPSell */}
                <div className="flex flex-col items-center mt-12 mb-2">
                  <span className="text-[13px] text-slate-200 mb-3 font-medium">You have 20 focus partners.</span>
                  <button className="bg-indigo-500 hover:bg-indigo-600 text-white font-medium py-2 px-6 rounded-xl transition-colors text-[13px] shadow-[0_4px_12px_rgba(99,102,241,0.25)] tracking-wide">
                    Upgrade to see more
                  </button>
                </div>

                <div className="text-right text-[11px] text-slate-400 mt-2 font-medium tracking-wide">
                  Last updated moments ago
                </div>
              </div>
            )}

            {activeTab === "Statistics" && (
              <div className="space-y-6 animate-in fade-in duration-300">
                {/* Top Metrics Row */}
                <div className="bg-[#242631] rounded-3xl p-6 border border-white/5 flex gap-4 overflow-x-auto shadow-md">
                   
                   {/* Overall Rank */}
                   <div className="flex-1 min-w-[150px] flex flex-col items-center justify-center gap-2">
                     <div className="w-12 h-12 bg-[#323544] rounded-full flex items-center justify-center border border-white/5 shadow-inner">
                        <Trophy className="w-6 h-6 text-slate-200" />
                     </div>
                     <div className="text-center mt-2">
                       <div className="text-slate-400 text-[13px] font-medium">Overall Rank:</div>
                       <div className="text-white font-bold text-[20px] flex items-center gap-1.5 justify-center tracking-tight mt-0.5">
                         #1000+ <Info className="w-3.5 h-3.5 text-slate-500 cursor-help" />
                       </div>
                     </div>
                   </div>

                   {/* Best streak */}
                   <div className="flex-1 min-w-[150px] bg-[#323544] rounded-2xl p-4 flex flex-col items-center justify-center text-center gap-3 border border-white/5 shadow-sm">
                     <div className="text-[13px] font-medium text-slate-300">Best streak</div>
                     <div className="bg-[#242631] px-6 py-2 rounded-xl text-xl text-slate-200 font-bold border border-white/5">
                        22 <span className="text-xs font-normal text-slate-400 ml-0.5">days</span>
                     </div>
                     <div className="bg-[#242631] px-5 py-1.5 rounded-full text-xs text-slate-400 border border-white/5">
                        Top <span className="font-bold text-slate-200 tracking-wide">20%</span>
                     </div>
                   </div>

                   {/* Current streak */}
                   <div className="flex-1 min-w-[150px] bg-[#323544] rounded-2xl p-4 flex flex-col items-center justify-center text-center gap-3 border border-white/5 shadow-sm">
                     <div className="text-[13px] font-medium text-slate-300">Current streak</div>
                     <div className="bg-[#242631] px-6 py-2 rounded-xl text-xl text-slate-200 font-bold border border-white/5">
                        22 <span className="text-xs font-normal text-slate-400 ml-0.5">days</span>
                     </div>
                     <div className="bg-[#242631] px-5 py-1.5 rounded-full text-xs text-slate-400 border border-white/5">
                        Top <span className="font-bold text-slate-200 tracking-wide">31%</span>
                     </div>
                   </div>

                   {/* Streak Freezes */}
                   <div className="flex-1 min-w-[150px] bg-[#323544] rounded-2xl p-4 flex flex-col items-center justify-start text-center border border-white/5 shadow-sm relative pt-5">
                     <div className="absolute top-3 right-3 bg-white/10 rounded-full w-5 h-5 flex items-center justify-center cursor-help">
                       <span className="text-[11px] font-bold text-slate-300">?</span>
                     </div>
                     <div className="text-[13px] font-medium text-slate-300 mt-1">Streak Freezes</div>
                     <div className="text-[14px] font-bold text-slate-200 mt-1">1 out of 1 left</div>
                     <div className="text-[40px] mt-4 drop-shadow-[0_4px_12px_rgba(255,255,255,0.2)]">🧊</div>
                   </div>
                </div>

                {/* Chart Section */}
                <StatisticsChart />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
