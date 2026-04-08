import { Link, useNavigate } from "react-router-dom";
import { 
  Search, Bell, Sparkles, LayoutList, MessageSquare, Clock, 
  Home, User, MessageCircle, BarChart2, Flame, ChevronsLeft, 
  ChevronLeft, ChevronRight, ChevronsRight, Filter, CornerUpLeft, 
  Users, VideoOff, MicOff, Shield, Settings, ChevronDown, Pin, Smile, Music, LayoutGrid, Check
} from "lucide-react";

// Helper component for the Video Card
const VideoCard = ({ 
  userImg, 
  msg, 
  pin, 
  flags = [], 
  points, 
  likes, 
  spotify = null,
  active = false
}: any) => {
  return (
    <div className={`relative rounded-xl overflow-hidden bg-[#242631] border overflow-hidden transition-all duration-300 ${active ? 'border-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.4)]' : 'border-[#323544]'}`}>
      
      {/* Underlying Video/Image */}
      <img src={userImg} className="w-full h-full object-cover opacity-80" />
      
      {/* Overlay - Top Left Tag */}
      {pin && (
         <div className="absolute top-2 left-2 flex gap-1">
            <div className="bg-black/50 backdrop-blur-md rounded px-2 py-0.5 flex items-center gap-1.5 text-white text-[10px] font-bold">
               <Pin className="w-3 h-3 fill-white" /> {pin}
            </div>
         </div>
      )}

      {/* Overlay - Top Right Emoji */}
      <div className="absolute top-2 right-2">
         <div className="w-5 h-5 bg-yellow-500/90 rounded-sm flex items-center justify-center text-[10px]">
            🤜
         </div>
      </div>

      {/* Overlay - Spotify Widget */}
      {spotify && (
         <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-md rounded-lg flex items-center p-1.5 pr-3 gap-2 w-max max-w-[150px] overflow-hidden">
            <div className="w-5 h-5 bg-indigo-500 rounded flex-shrink-0 flex items-center justify-center relative overflow-hidden">
                <Music className="w-3 h-3 text-white absolute" />
            </div>
            <div className="flex flex-col text-left">
               <span className="text-[9px] text-white font-bold leading-tight truncate">{spotify.title}</span>
               <span className="text-[8px] text-slate-300 leading-tight truncate">{spotify.artist}</span>
            </div>
            <div className="w-4 h-4 ml-auto rounded-full bg-[#1DB954] flex items-center justify-center flex-shrink-0">
               <svg viewBox="0 0 24 24" fill="black" className="w-2.5 h-2.5"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.6 14.4c-.17.28-.54.38-.82.21-2.25-1.37-5.08-1.68-8.41-.92-.32.07-.63-.13-.7-.45-.07-.32.13-.63.45-.7 3.63-.82 6.77-.47 9.27 1.05.28.17.37.54.21.81zm1.18-3.15c-.22.35-.68.46-1.03.24-2.57-1.57-6.52-2.03-9.59-1.11-.4.12-.82-.11-.94-.51-.12-.4.11-.82.51-.94 3.52-1.05 7.9-.53 10.8 1.25.36.21.48.68.25 1.07zm.12-3.32c-3.1-1.84-8.2-2.01-11.15-1.12-.48.15-1-.13-1.15-.61-.15-.48.13-1 .61-1.15 3.38-1.03 9.07-.82 12.63 1.29.43.25.57.81.33 1.25-.25.43-.81.57-1.27.34z"/></svg>
            </div>
         </div>
      )}

      {/* Overlay - Bottom Gradient & Message */}
      <div className="absolute bottom-0 inset-x-0 h-14 bg-gradient-to-t from-[#1b1c24] to-transparent pointer-events-none"></div>
      <div className="absolute bottom-0 inset-x-0 p-2 flex items-end justify-between z-10">
         <span className="text-[11px] font-bold text-white max-w-[65%] truncate bg-black/40 px-1.5 py-0.5 rounded leading-tight">
            {msg}
         </span>
         
         <div className="flex items-center gap-1">
            {points && (
               <div className="bg-[#1b1c24]/80 backdrop-blur-sm px-1.5 py-0.5 rounded flex items-center gap-1 border border-white/10">
                  <span className="text-[10px]">{flags[0] || "🔥"}</span>
                  <span className="text-[10px] font-bold text-white">{points}</span>
               </div>
            )}
            {likes && (
               <div className="bg-[#1b1c24]/80 backdrop-blur-sm px-1.5 py-0.5 rounded flex items-center border border-white/10">
                  <span className="text-[10px] font-bold text-white">+{likes}</span>
               </div>
            )}
            <div className="w-5 h-5 bg-indigo-500 rounded flex items-center justify-center shadow-lg border border-indigo-400">
               <Smile className="w-3 h-3 text-white" />
            </div>
         </div>
      </div>
    </div>
  );
};

const Room = () => {
  const navigate = useNavigate();

  return (
    <div className="h-screen bg-[#111116] flex flex-col font-sans overflow-hidden text-slate-200">
      
      {/* 1. TOP NAVBAR */}
      <div className="h-14 bg-[#1b1c24] border-b border-white/5 flex items-center justify-between px-3 md:px-6 shrink-0 relative z-20">
         
         {/* Left: Branding & Search */}
         <div className="flex items-center gap-6">
            <button onClick={() => navigate('/dashboard')} className="bg-indigo-500 hover:bg-indigo-600 text-white text-[13px] font-bold py-1.5 px-4 rounded-xl shadow-lg transition-colors border border-indigo-400">
               Finish session
            </button>
            <div className="relative hidden md:flex items-center">
               <Search className="absolute left-3 w-4 h-4 text-slate-500" />
               <input type="text" placeholder="Search app users..." className="bg-[#111116] border border-white/10 rounded-full pl-9 pr-4 py-1.5 text-[13px] text-white w-[220px] focus:outline-none focus:ring-1 focus:ring-indigo-500" />
            </div>
            <div className="hidden lg:block text-[12px] text-slate-400">
               Daily time left: <span className="text-blue-400 font-bold">0h 56m</span>
            </div>
         </div>

         {/* Center/Right: Actions */}
         <div className="flex items-center gap-3">
            <button className="hidden sm:block bg-transparent text-slate-200 border border-indigo-400 hover:bg-indigo-500/10 px-4 py-1.5 rounded-full text-[13px] font-bold transition-colors">
               Unlock more
            </button>
            <button className="hidden md:flex items-center gap-1.5 bg-[#171821] border border-white/10 hover:border-white/20 text-white px-3 py-1.5 rounded-xl text-[12px] font-medium transition-colors">
               <Sparkles className="w-3.5 h-3.5 text-blue-400" />
               <div className="flex flex-col text-left leading-none tracking-tight">
                  <span className="font-bold">Start working</span>
                  <span className="text-[9px] text-slate-400">Focus+</span>
               </div>
            </button>
            
            <div className="flex items-center gap-1.5 ml-2">
               <button className="w-8 h-8 rounded-full bg-[#323544] flex items-center justify-center hover:bg-white/10 transition-colors relative">
                  <Bell className="w-4 h-4 text-slate-300" />
               </button>
               <button className="w-8 h-8 rounded-full bg-[#323544] flex items-center justify-center hover:bg-white/10 transition-colors">
                  <Sparkles className="w-4 h-4 text-slate-300" />
               </button>
               <button className="w-8 h-8 rounded-full bg-[#323544] flex items-center justify-center hover:bg-white/10 transition-colors">
                  <LayoutList className="w-4 h-4 text-slate-300" />
               </button>
               <button className="w-8 h-8 rounded-full bg-[#323544] flex items-center justify-center hover:bg-white/10 transition-colors">
                  <MessageSquare className="w-4 h-4 text-slate-300" />
               </button>
               <button className="w-8 h-8 rounded-full bg-[#323544] flex items-center justify-center hover:bg-white/10 transition-colors">
                  <Clock className="w-4 h-4 text-slate-300" />
               </button>
               <button className="w-8 h-8 rounded-full bg-[#323544] flex items-center justify-center hover:bg-white/10 transition-colors relative">
                  <Bell className="w-4 h-4 text-slate-300" />
                  <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-red-500 rounded-full"></div>
               </button>
            </div>
            
            <div className="ml-2">
               <img src="https://i.pravatar.cc/150?img=11" className="w-8 h-8 rounded-full object-cover border border-[#323544]" />
            </div>
         </div>
      </div>

      <div className="flex flex-1 overflow-hidden relative">
         
         {/* 2. SLIM LEFT SIDEBAR */}
         <div className="w-[52px] bg-[#171821] border-r border-[#1b1c24] flex flex-col items-center py-4 z-10 hidden sm:flex shrink-0">
            {/* Logo */}
            <div className="text-blue-500 rotate-12 mb-8">
               <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
            </div>

            {/* Nav Icons */}
            <div className="flex flex-col gap-6 w-full items-center">
               <div className="w-8 h-8 rounded flex items-center justify-center hover:bg-white/5 cursor-pointer text-slate-400">
                  <Home className="w-5 h-5" />
               </div>
               <div className="w-8 h-8 rounded flex items-center justify-center hover:bg-white/5 cursor-pointer text-slate-400">
                  <User className="w-5 h-5" />
               </div>
               <div className="w-8 h-8 rounded flex items-center justify-center hover:bg-white/5 cursor-pointer text-slate-400 relative">
                  <MessageCircle className="w-5 h-5" />
                  <div className="absolute top-1 right-1 w-2 h-2 bg-indigo-500 rounded-full"></div>
               </div>
               <div className="w-8 h-8 rounded flex items-center justify-center hover:bg-white/5 cursor-pointer text-slate-400">
                  <Users className="w-5 h-5" />
               </div>
               <div className="w-8 h-8 rounded flex items-center justify-center hover:bg-white/5 cursor-pointer text-slate-400">
                  <BarChart2 className="w-5 h-5" />
               </div>
               <div className="w-8 h-8 rounded flex items-center justify-center hover:bg-white/5 cursor-pointer text-slate-400">
                  <LayoutGrid className="w-5 h-5" />
               </div>
               <div className="w-8 h-8 rounded flex items-center justify-center hover:bg-white/5 cursor-pointer text-slate-400">
                  <Sparkles className="w-5 h-5" />
               </div>
            </div>

            <div className="mt-auto flex flex-col items-center gap-4">
               {/* Flame Box */}
               <div className="flex flex-col items-center gap-1">
                  <Flame className="w-6 h-6 text-orange-500 fill-orange-500" />
                  <span className="text-[11px] font-bold text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">22</span>
               </div>
               {/* Toggle Switch */}
               <div className="w-8 h-4 bg-indigo-500 rounded-full relative cursor-pointer mb-2">
                  <div className="absolute right-1 top-0.5 w-3 h-3 bg-white rounded-full"></div>
               </div>
            </div>
         </div>

         {/* 3. MAIN ROOM AREA */}
         <div className="flex-1 flex flex-col bg-[#1b1c24]/50 relative z-0">
            
            {/* SUB-HEADER */}
            <div className="h-14 flex items-center justify-between px-4 shrink-0">
               
               {/* Viewer Pill */}
               <div className="flex items-center bg-[#111116] rounded-xl p-1 pr-3 border border-white/10 gap-3">
                  <div className="w-7 h-7 rounded-lg overflow-hidden relative">
                     <img src="https://i.pravatar.cc/150?img=60" className="w-full h-full object-cover" />
                     <div className="absolute bottom-0 right-0 bg-blue-500 rounded-tl w-2 h-2 flex items-center justify-center"></div>
                  </div>
                  <div className="text-[10px] font-bold tracking-widest text-slate-300">
                     VIEWER
                  </div>
                  <div className="flex items-center gap-2 text-white">
                     <VideoOff className="w-3.5 h-3.5 hover:text-indigo-400 cursor-pointer" />
                     <MicOff className="w-3.5 h-3.5 hover:text-indigo-400 cursor-pointer" />
                     <Shield className="w-3.5 h-3.5 hover:text-indigo-400 cursor-pointer" />
                     <Settings className="w-3.5 h-3.5 hover:text-indigo-400 cursor-pointer" />
                     <ChevronDown className="w-3.5 h-3.5 text-slate-500 cursor-pointer" />
                  </div>
               </div>

               {/* Pagination */}
               <div className="flex items-center gap-3 text-slate-400 hidden md:flex">
                  <ChevronsLeft className="w-4 h-4 cursor-pointer hover:text-white" />
                  <ChevronLeft className="w-4 h-4 cursor-pointer hover:text-white" />
                  <span className="text-[13px] font-medium text-slate-300 select-none">1 / 3</span>
                  <ChevronRight className="w-4 h-4 cursor-pointer hover:text-white" />
                  <ChevronsRight className="w-4 h-4 cursor-pointer hover:text-white" />
               </div>

               {/* Right Actions */}
               <div className="flex items-center gap-2">
                  <button className="w-8 h-8 rounded-xl bg-[#111116] border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors">
                     <Filter className="w-4 h-4 text-slate-300" />
                  </button>
                  <button className="w-8 h-8 rounded-xl bg-[#111116] border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors">
                     <MessageCircle className="w-4 h-4 text-slate-300" />
                  </button>
                  <button className="w-8 h-8 rounded-xl bg-[#111116] border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors">
                     <CornerUpLeft className="w-4 h-4 text-slate-300" />
                  </button>
                  <button className="flex items-center gap-1.5 bg-[#111116] border border-white/10 text-white px-3 py-1.5 rounded-xl text-[13px] font-bold hover:bg-white/10 transition-colors ml-1">
                     <Users className="w-3.5 h-3.5 text-indigo-400" /> 58
                  </button>
               </div>
            </div>

            {/* 4. VIDEO GRID */}
            <div className="flex-1 p-3 pt-0 overflow-y-auto custom-scrollbar">
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 grid-rows-[repeat(auto-fit,minmax(200px,1fr))] gap-3 h-full pb-4">
                  
                  {/* Row 1 */}
                  <VideoCard 
                    userImg="https://images.unsplash.com/photo-1577563908411-5079b6a1d00d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    pin="19" 
                    msg="always dead no cap" 
                    points="468" 
                    flags={["🇩🇪"]} 
                    likes="218" 
                  />
                  <VideoCard 
                    userImg="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    pin="15" 
                    msg="Future looks dark but my dark circles are getting darker😅" 
                    points="20" 
                    flags={["🔥"]} 
                    likes="4" 
                    spotify={{ title: "No Idea - DJ Purp...", artist: "Don Toliver, DJ Purp..." }}
                    active={true}
                  />
                  <VideoCard 
                    userImg="https://images.unsplash.com/photo-1544717305-2782549b5136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    pin="9" 
                    msg="praise the Lord" 
                    points="42" 
                    flags={["✝️"]} 
                    likes="13" 
                    spotify={{ title: "Right now", artist: "Gracie Abrams" }}
                  />
                  <VideoCard 
                    userImg="https://images.unsplash.com/photo-1516383740770-fbcc5ccbece0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    pin="2" 
                    msg="Lets goooo!!!!![lecture on another tab" 
                  />

                  {/* Row 2 */}
                  <VideoCard 
                    userImg="https://images.unsplash.com/photo-1533472097368-2a919ac9afab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    pin="7" 
                    msg="Worrying is basically thinking that God is going to mess up" 
                    points="3" 
                    likes="2" 
                  />
                  <VideoCard 
                    userImg="https://images.unsplash.com/photo-1580894723150-0ff6e9b907ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    pin="4" 
                    msg="surviving and learning from the bad outcomes" 
                    points="2" 
                  />
                  <VideoCard 
                    userImg="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    msg="Civil Services" 
                  />
                  <VideoCard 
                    userImg="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    pin="13" 
                    msg="FAANG Prep | Day 4/90 | Still sick and sleepy" 
                    points="1" 
                  />

                  {/* Row 3 */}
                  <VideoCard 
                    userImg="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    pin="13" 
                    msg="Better than yesterday💪" 
                    points="53" 
                    likes="20" 
                  />
                  <VideoCard 
                    userImg="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    pin="12" 
                    msg="💻 Anatomy of a downfall, 8 weeks out, now streaming🎥" 
                    points="5" 
                    likes="2" 
                  />
                  <VideoCard 
                    userImg="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    pin="11" 
                    msg="31/46D ..GL :). 90/10" 
                  />
                  <VideoCard 
                    userImg="https://images.unsplash.com/photo-1542596594-649edbc13630?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    pin="9" 
                    msg="Eco Revision || CSAT || PYQ Analysis" 
                    points="2" 
                  />
               </div>
            </div>

            {/* Absolute Bottom Footer Bar text */}
            <div className="absolute bottom-2 right-4 flex gap-3 text-[10px] text-slate-500 font-medium z-10 hidden sm:flex">
               <a href="#" className="hover:text-slate-300">Terms</a>
               <a href="#" className="hover:text-slate-300">Privacy</a>
            </div>

         </div>
      </div>
    </div>
  );
};

export default Room;
