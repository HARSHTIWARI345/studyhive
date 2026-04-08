import { useEffect, useState } from "react";
import { findStudyBuddies, type BuddySuggestion } from "@/lib/buddyMatching";
import { useAuthStore } from "@/stores/authStore";
import { Users } from "lucide-react";

const BuddyMatchPanel = () => {
  const { user, profile } = useAuthStore();
  const [buddies, setBuddies] = useState<BuddySuggestion[]>([]);

  useEffect(() => {
    if (user && profile?.interests?.length) {
      findStudyBuddies(user.id, profile.interests).then(setBuddies);
    }
  }, [user, profile]);

  if (!buddies.length) return null;

  return (
    <div className="glass-panel rounded-xl p-5 border border-white/10 shadow-lg relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl pointer-events-none -mr-10 -mt-10"></div>
      
      <h3 className="font-semibold flex items-center gap-2 mb-4 text-foreground relative z-10">
        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
          <Users className="w-4 h-4 text-primary" />
        </div>
        Suggested Buddies
      </h3>
      <div className="space-y-3 relative z-10">
        {buddies.slice(0, 5).map((b) => (
          <div key={b.user_id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/5 transition-all cursor-pointer group">
            <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-sm font-semibold shadow-inner text-white">
              {b.display_name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate text-foreground group-hover:text-primary transition-colors">{b.display_name}</div>
              <div className="text-xs text-muted-foreground mt-0.5">
                <span className="text-foreground/60">{b.interests?.join(", ")}</span> • <span className="text-secondary-foreground font-medium">🔥 {b.focus_score}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BuddyMatchPanel;
