import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import { 
  TriangleAlert, Plus, ArrowUpRight, Shield, Clapperboard, 
  Paperclip, Smile, Mic, SendHorizontal, Lock, Pin, HelpCircle
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { useAuthStore } from "@/stores/authStore";
import { toast } from "sonner";

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [createOpen, setCreateOpen] = useState(false);
  const [newRoom, setNewRoom] = useState({ name: "", topic: "DSA", isPrivate: false });

  const createRoom = async () => {
    if (!newRoom.name.trim() || !user) {
      toast.error("Please enter a room name");
      return;
    }
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    const { data, error } = await supabase.from("rooms").insert({
      name: newRoom.name.trim(),
      topic: newRoom.topic,
      is_private: newRoom.isPrivate,
      room_code: code,
      host_id: user.id,
    }).select().single();
    
    if (error) { toast.error("Failed to create room"); return; }
    toast.success(`Room created! Code: ${code}`);
    setCreateOpen(false);
    setNewRoom({ name: "", topic: "DSA", isPrivate: false });
    if (data?.id) {
       navigate(`/room/${data.id}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#1b1c24] relative overflow-hidden text-slate-200 font-sans">
      <Navbar />
      
      <main className="container max-w-[1400px] mx-auto px-4 md:px-8 pt-24 pb-12 relative z-10">
        <motion.div 
           initial={{ opacity: 0, y: 15 }} 
           animate={{ opacity: 1, y: 0 }}
           className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-8 mt-2"
        >
          
          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-6">
            
            {/* Streak Progress Top Bar */}
            <div className="flex items-center justify-between pb-2">
               <div className="flex-1 max-w-[600px] pr-8">
                  <div className="flex items-center justify-between text-sm font-bold text-slate-400 mb-2">
                     <span className="tracking-widest uppercase text-[11px]">Streak Progress</span>
                     <span className="text-[13px]"><span className="text-white font-extrabold mr-1">3m</span>/30m</span>
                  </div>
                  <div className="h-1.5 bg-[#323544] rounded-full overflow-hidden">
                     <div className="h-full bg-orange-400 w-[10%] rounded-full shadow-[0_0_10px_rgba(251,146,60,0.8)]"></div>
                  </div>
               </div>
               <div className="flex items-center gap-3">
                  <Dialog open={createOpen} onOpenChange={setCreateOpen}>
                    <DialogTrigger asChild>
                      <button className="flex items-center gap-2 bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-1.5 rounded-xl text-[13px] font-bold transition-colors shadow-sm">
                         <Plus className="w-4 h-4 ml-[-2px]" />
                         Create Room
                      </button>
                    </DialogTrigger>
                    <DialogContent className="bg-[#1b1c24] border-white/10 text-white">
                      <DialogHeader><DialogTitle className="text-xl">Create Study Room</DialogTitle></DialogHeader>
                      <div className="space-y-4 mt-4">
                        <Input placeholder="Room name..." value={newRoom.name} onChange={(e) => setNewRoom({ ...newRoom, name: e.target.value })} className="bg-white/5 border-white/10 focus-visible:ring-indigo-500 h-12" />
                        <div className="flex gap-2">
                          {["DSA", "MERN", "AI"].map((t) => (
                            <button key={t} onClick={() => setNewRoom({ ...newRoom, topic: t })} className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${newRoom.topic === t ? "bg-indigo-500 text-white" : "bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10"}`}>{t}</button>
                          ))}
                        </div>
                        <label className="flex items-center gap-3 text-sm text-slate-300 pt-2 cursor-pointer">
                          <input type="checkbox" checked={newRoom.isPrivate} onChange={(e) => setNewRoom({ ...newRoom, isPrivate: e.target.checked })} className="rounded border-white/20 bg-black/20 w-4 h-4 text-indigo-500 focus:ring-indigo-500" />
                          Private room (Invite only)
                        </label>
                        <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 rounded-xl mt-4 shadow-md transition-colors" onClick={createRoom}>Create & Join Room</button>
                      </div>
                    </DialogContent>
                  </Dialog>
                  
                  <button className="flex items-center gap-2 bg-[#2d303e] hover:bg-[#383c4f] text-slate-300 px-4 py-1.5 rounded-xl text-[13px] font-medium transition-colors border border-white/5 shadow-sm">
                     <TriangleAlert className="w-4 h-4 text-indigo-400" />
                     Report an Issue
                  </button>
               </div>
            </div>

            {/* Latest Room */}
            <div className="bg-[#242631] rounded-[24px] p-6 border border-white/5 shadow-md">
               <h2 className="text-[17px] font-bold text-white mb-4">Latest Room</h2>
               
               <div className="bg-[#1b1c24] rounded-2xl p-8 mb-5 flex flex-col items-center justify-center border border-white/5 relative overflow-hidden h-[180px]">
                  <h3 className="font-bold text-[15px] mb-2 z-10 text-white tracking-wide">Focus Room 2</h3>
                  <div className="flex items-center gap-1.5 text-[13px] text-slate-300 mb-8 z-10">
                     <div className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]"></div>
                     60 online
                     <HelpCircle className="w-3.5 h-3.5 text-slate-500 cursor-help" />
                  </div>
                  
                  {/* Avatars Overlaying */}
                  <div className="flex items-center justify-center -space-x-3.5 z-10">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
                      <img key={i} src={`https://i.pravatar.cc/150?img=${i+44}`} alt="avatar" className="w-[34px] h-[34px] rounded-full border-2 border-[#1b1c24] shadow-sm object-cover" />
                    ))}
                  </div>
               </div>
               
               <div className="flex gap-3">
                  <button className="bg-[#323544] hover:bg-[#3e4254] text-slate-100 border border-white/5 px-6 py-3.5 rounded-2xl text-[14px] font-semibold flex items-center gap-2 transition-colors">
                     <span className="w-4 h-4 bg-slate-600 rounded-[4px] flex items-center justify-center text-[10px]">🏢</span> Join lite
                  </button>
                  <button onClick={() => navigate('/room/f47ac10b-58cc-4372-a567-0e02b2c3d479')} className="bg-blue-500 hover:bg-blue-600 text-white flex-1 py-3.5 rounded-2xl text-[14px] font-bold shadow-[0_4px_12px_rgba(59,130,246,0.25)] transition-colors tracking-wide">
                     Join Focus Room 2
                  </button>
               </div>
            </div>

            {/* Who's Online */}
            <div>
               <h2 className="text-[17px] font-bold text-white mb-6 mt-4">Who's Online</h2>
               
               <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6 px-1">
                  
                  {/* User 1 */}
                  <div className="flex flex-col items-center text-center">
                     <div className="relative mb-2">
                        <img src="https://i.pravatar.cc/150?img=1" className="w-[50px] h-[50px] rounded-full object-cover shadow-sm" />
                     </div>
                     <div className="flex items-center gap-1 justify-center max-w-full">
                        <div className="w-3.5 h-3.5 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
                           <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        </div>
                        <span className="font-bold text-[13px] tracking-tight truncate max-w-[80px] text-white">not going down</span>
                        <span className="text-[13px]">🤝</span>
                     </div>
                     <span className="text-[11px] text-slate-400 mt-0.5 max-w-[120px] truncate leading-tight">Looking at you guy...</span>
                  </div>
                  
                  {/* User 2 */}
                  <div className="flex flex-col items-center text-center">
                     <div className="relative mb-2">
                        <img src="https://i.pravatar.cc/150?img=11" className="w-[50px] h-[50px] rounded-full object-cover shadow-sm" />
                     </div>
                     <div className="flex items-center gap-1 justify-center max-w-full">
                        <div className="w-3.5 h-3.5 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
                           <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        </div>
                        <span className="font-bold text-[13px] tracking-tight text-white">Sam Pr</span>
                        <div className="bg-pink-500 text-white text-[9px] px-1 rounded-[3px] font-bold shadow-sm">7</div>
                     </div>
                     <span className="text-[11px] text-slate-400 mt-0.5 max-w-[120px] truncate leading-tight w-full text-center">knock knock</span>
                  </div>

                  {/* User 3 */}
                  <div className="flex flex-col items-center text-center">
                     <div className="relative mb-2">
                        <img src="https://i.pravatar.cc/150?img=68" className="w-[50px] h-[50px] rounded-full object-cover shadow-sm" />
                     </div>
                     <div className="flex items-center gap-1 justify-center max-w-full">
                        <div className="w-3.5 h-3.5 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
                           <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        </div>
                        <span className="font-bold text-[13px] tracking-tight text-white">Srijan</span>
                        <span className="text-[13px]">🤝</span>
                     </div>
                     <span className="text-[11px] text-slate-400 mt-0.5 max-w-[120px] truncate leading-tight">Phonk music produ...</span>
                  </div>

                  {/* User 4 */}
                  <div className="flex flex-col items-center text-center">
                     <div className="relative mb-2">
                        <img src="https://i.pravatar.cc/150?img=65" className="w-[50px] h-[50px] rounded-full object-cover shadow-sm" />
                     </div>
                     <div className="flex items-center gap-1 justify-center max-w-full">
                        <div className="w-3.5 h-3.5 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
                           <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        </div>
                        <span className="font-bold text-[13px] tracking-tight truncate max-w-[80px] text-white">sutirth vishal</span>
                        <span className="text-[13px]">🤝</span>
                     </div>
                     <span className="text-[11px] text-slate-400 mt-0.5 max-w-[120px] truncate leading-tight">I seem Bumrah's ac...</span>
                  </div>

                  {/* User 5 (Bottom Row Left) */}
                  <div className="flex flex-col items-center text-center mt-3">
                     <div className="relative mb-2">
                        <img src="https://i.pravatar.cc/150?img=60" className="w-[50px] h-[50px] rounded-full object-cover shadow-sm" />
                     </div>
                     <div className="flex items-center gap-1 justify-center max-w-full">
                        <div className="w-3.5 h-3.5 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
                           <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        </div>
                        <span className="font-bold text-[13px] tracking-tight text-white">Pankaj</span>
                        <span className="text-[13px]">🤝</span>
                     </div>
                     <span className="text-[11px] text-slate-400 mt-0.5 max-w-[120px] truncate leading-tight">Unprofessional Poe...</span>
                  </div>
               </div>
               
               <button className="w-full bg-[#1b1c24] hover:bg-[#20212b] text-slate-300 py-3 rounded-[16px] text-sm font-bold flex items-center justify-center gap-2 transition-colors border border-[#323544]">
                  <Pin className="w-4 h-4 fill-current rotate-[45deg] scale-90" />
                  Pin all and join
               </button>
            </div>
            
            {/* Today Widget */}
            <div className="bg-[#242631] rounded-[24px] p-6 border border-white/5 shadow-md mt-4 relative overflow-hidden">
               <h2 className="text-[20px] font-bold text-white mb-6">Today</h2>
               
               <div className="bg-[#1b1c24] rounded-2xl border border-[#323544]/70 overflow-hidden shadow-inner">
                  
                  {/* Top Stats */}
                  <div className="grid grid-cols-3 p-6 border-b border-[#323544]/70">
                     <div className="flex flex-col">
                        <div className="text-[13px] font-bold text-white mb-1.5 tracking-wide">Statistics</div>
                        <div className="text-[15px] text-slate-400 mb-1 font-medium">Duration</div>
                        <div className="text-[32px] font-bold text-white tracking-tight leading-none mt-1">0h 3m</div>
                     </div>
                     <div className="flex flex-col justify-end">
                        <div className="text-[15px] text-slate-400 mb-1 font-medium flex items-center gap-1.5">All pins <HelpCircle className="w-4 h-4" /></div>
                        <div className="text-[32px] font-bold text-white tracking-tight leading-none mt-1">5</div>
                     </div>
                     <div className="flex flex-col justify-end">
                        <div className="text-[15px] text-slate-400 mb-1 font-medium">Encouragements</div>
                        <div className="text-[32px] font-bold text-white tracking-tight leading-none mt-1">0</div>
                     </div>
                  </div>
                  
                  {/* People who pinned you today block */}
                  <div className="p-6 relative text-center">
                     <div className="text-left font-bold text-white mb-6 flex items-center gap-2 text-[14px]">
                        People who pinned you today 
                        <span className="bg-blue-500 w-[22px] h-[22px] flex items-center justify-center rounded-full text-xs text-white">5</span>
                     </div>
                     
                     {/* Blurred simulated items */}
                     <div className="flex justify-between blur-[5px] opacity-60 px-4 pb-2 pointer-events-none select-none">
                        {[1, 2, 3, 4].map(i => (
                           <div key={i} className="flex flex-col items-center">
                              <div className="relative">
                                 <img src={`https://i.pravatar.cc/150?img=${i+24}`} className="w-[50px] h-[50px] rounded-full object-cover" />
                                 <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-[#1b1c24]"></div>
                              </div>
                              <div className="w-[52px] h-[14px] bg-white rounded-full mt-4"></div>
                           </div>
                        ))}
                     </div>
                     
                     {/* Upgrade padlock overlay */}
                     <div className="absolute inset-x-0 bottom-6 top-14 flex items-center justify-center z-10">
                        <div className="flex items-center gap-2">
                           <Lock className="w-4 h-4 text-slate-100" />
                           <span className="text-[14px] font-medium text-slate-100 drop-shadow-sm">
                             To see everyone who pinned you today, <a href="#" className="text-indigo-400 hover:text-indigo-300 transition-colors pointer-events-auto">upgrade to premium.</a>
                           </span>
                        </div>
                     </div>
                  </div>
               </div>
            </div>

          </div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col gap-6">
            
            {/* Today's Tasks */}
            <div className="bg-[#242631] rounded-[24px] px-6 py-5 border border-white/5 shadow-md flex flex-col h-[160px] relative">
               <div className="flex justify-between items-center mb-auto">
                  <h2 className="text-[16px] font-bold text-white tracking-wide">Today's tasks</h2>
                  <div className="flex gap-2">
                     <button className="bg-blue-500 hover:bg-blue-600 text-white w-[30px] h-[30px] rounded-md flex items-center justify-center transition-colors">
                        <Plus className="w-4 h-4" />
                     </button>
                     <button className="bg-blue-500 hover:bg-blue-600 text-white w-[30px] h-[30px] rounded-md flex items-center justify-center transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                     </button>
                  </div>
               </div>
               
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center mt-3">
                 <div className="text-[13px] text-slate-300">
                    No tasks for today
                 </div>
               </div>
            </div>

            {/* Feed */}
            <div className="bg-[#242631] rounded-[24px] p-6 border border-white/5 shadow-md flex-1 overflow-hidden flex flex-col">
               <div className="flex justify-between items-center mb-6">
                  <h2 className="text-[18px] font-bold text-white">Feed</h2>
                  <Shield className="w-4 h-4 text-slate-400 hover:text-slate-200 cursor-pointer transition-colors" />
               </div>
               
               {/* Toggles */}
               <div className="flex gap-3 mb-6">
                  <button className="bg-blue-500 text-white px-5 py-1.5 rounded-full text-[13px] font-medium flex items-center gap-1.5 border border-blue-400/50 shadow-sm">
                     <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                     Following
                  </button>
                  <button className="bg-[#323544] text-slate-400 hover:text-slate-200 px-5 py-1.5 rounded-full text-[13px] font-medium transition-colors">
                     Popular
                  </button>
               </div>

               {/* Post Input */}
               <div className="bg-[#1b1c24] rounded-[16px] p-4 border border-white/5 mb-6">
                  <input type="text" placeholder="Post an update..." className="bg-transparent border-none outline-none w-full text-[13px] text-white placeholder-slate-500 mb-6 focus:ring-0" />
                  <div className="flex items-center justify-end gap-3 text-slate-500">
                     <Clapperboard className="w-[18px] h-[18px] cursor-pointer hover:text-indigo-400 transition stroke-[1.5]" />
                     <Paperclip className="w-[18px] h-[18px] cursor-pointer hover:text-indigo-400 transition stroke-[1.5]" />
                     <div className="text-[9px] font-black tracking-wider border-[1.5px] border-slate-500 rounded px-1 py-[1px] cursor-pointer hover:text-indigo-400 hover:border-indigo-400 transition">GIF</div>
                     <Smile className="w-[18px] h-[18px] cursor-pointer hover:text-indigo-400 transition stroke-[1.5]" />
                     <Mic className="w-[18px] h-[18px] cursor-pointer hover:text-indigo-400 transition stroke-[1.5]" />
                     <div className="w-[26px] h-[26px] flex items-center justify-center p-0.5 ml-1 bg-transparent hover:bg-slate-700 rounded-md cursor-pointer transition">
                        <SendHorizontal className="w-4 h-4 text-slate-400" />
                     </div>
                  </div>
               </div>

               {/* Feed Items (Scrollable portion) */}
               <div className="space-y-4 pr-1 h-[400px] overflow-y-auto custom-scrollbar flex-1 relative">
                  
                  {/* Faded bottom gradient overlay for timeline */}
                  <div className="absolute inset-0 border-l-[3px] border-[#323544] left-[15px] -z-10 pointer-events-none rounded-b-lg"></div>

                  {/* Feed Item 1 */}
                  <div className="bg-[#1b1c24] rounded-[16px] p-4 border border-[#323544]/60 flex items-center justify-between text-sm shadow-sm relative z-0">
                     <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-full bg-cyan-400 flex items-center justify-center text-slate-900 text-xs font-bold shadow-sm z-10 shrink-0">R</div>
                        <div className="text-slate-400 text-[13px]">
                           <span className="text-slate-200 font-medium">ROSEtttte</span> followed <span className="text-slate-200 font-medium">You</span>.
                        </div>
                     </div>
                     <div className="text-slate-500 text-xs font-medium">3d</div>
                  </div>

                  {/* Feed Item 2 */}
                  <div className="bg-[#1b1c24] rounded-[16px] p-4 border border-[#323544]/60 flex items-center justify-between text-sm shadow-sm relative z-0">
                     <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-full bg-lime-300 flex items-center justify-center text-slate-900 text-[11px] font-bold shadow-sm z-10 shrink-0">30</div>
                        <div className="text-slate-400 text-[13px]">
                           <span className="text-slate-200 font-medium">Caliente</span> followed <span className="text-slate-200 font-medium">You</span>.
                        </div>
                     </div>
                     <div className="text-slate-500 text-xs font-medium">2w</div>
                  </div>

                  {/* Feed Item 3 */}
                  <div className="bg-[#1b1c24] rounded-[16px] p-5 border border-[#323544]/60 text-sm shadow-sm relative z-0">
                     <div className="flex justify-between items-start mb-4">
                        <div className="flex items-start gap-3">
                           <img src="https://i.pravatar.cc/150?img=47" className="w-[42px] h-[42px] rounded-full object-cover shadow-sm shrink-0" />
                           <div className="flex flex-col -mt-0.5">
                              <div className="flex items-center gap-1.5">
                                 <div className="w-3.5 h-3.5 rounded-full bg-blue-500 flex items-center justify-center">
                                    <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                 </div>
                                 <span className="font-bold text-[13px] text-white tracking-wide">Prakrati M.</span>
                                 <span className="text-sm">🤝</span>
                              </div>
                              <span className="text-[11px] text-slate-400 mt-0.5">25| CA Finalist| Author - Unwind Emotions| Poet</span>
                           </div>
                        </div>
                        <div className="text-slate-500 text-xs font-medium mt-1">3w</div>
                     </div>
                     <div className="text-slate-300 text-[13px] leading-relaxed pl-1 pr-4">
                        Apne haq mein Jeet likhungi.<br/>Mehnat karungi, sabr rakhungi.<br/><br/>Haarungi nahi ye kehna guroor hoga,<br/>Girna sambhalna uthna ye sab zaroor hoga.
                     </div>
                  </div>
                  
               </div>
            </div>

          </div>

        </motion.div>
      </main>
    </div>
  );
};

export default Dashboard;
