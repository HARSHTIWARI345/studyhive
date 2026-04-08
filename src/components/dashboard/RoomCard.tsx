import { Users, Clock, Lock, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface RoomCardProps {
  id: string;
  name: string;
  topic: string;
  userCount: number;
  isPrivate: boolean;
  isGlobal?: boolean;
}

const topicColors: Record<string, string> = {
  DSA: "text-blue-400 border-blue-500/30 bg-blue-500/10",
  MERN: "text-purple-400 border-purple-500/30 bg-purple-500/10",
  AI: "text-pink-400 border-pink-500/30 bg-pink-500/10",
  General: "text-muted-foreground border-white/10 bg-white/5",
};

const RoomCard = ({ id, name, topic, userCount, isPrivate, isGlobal }: RoomCardProps) => (
  <div className={`glass-panel rounded-xl p-5 flex flex-col gap-4 border border-white/10 shadow-lg hover:shadow-[0_0_20px_rgba(139,92,246,0.2)] hover:border-primary/30 transition-all duration-300 group`}>
    <div className="flex items-start justify-between">
      <div>
        <div className="flex items-center gap-2 mb-1">
          {isGlobal ? (
            <Globe className="w-4 h-4 text-primary animate-pulse" />
          ) : isPrivate ? (
            <Lock className="w-4 h-4 text-muted-foreground" />
          ) : null}
          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{name}</h3>
        </div>
        <span className={`text-xs px-2 py-0.5 rounded-full border ${topicColors[topic] || topicColors.General}`}>
          {topic}
        </span>
      </div>
      <div className="flex items-center gap-1 text-sm text-muted-foreground bg-white/5 px-2 py-1 rounded-md border border-white/5">
        <Users className="w-4 h-4 text-primary" />
        <span>{userCount}</span>
      </div>
    </div>

    <div className="flex items-center gap-2 text-xs text-muted-foreground">
      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
      <span className="text-foreground/70">Pomodoro active</span>
    </div>

    <Link to={`/room/${id}`}>
      <Button className={isGlobal ? "glow-button bg-primary text-primary-foreground w-full" : "w-full glass border-white/10 hover:bg-white/10 text-foreground"}>
        {isGlobal ? "Join Global Room" : "Enter Room"}
      </Button>
    </Link>
  </div>
);

export default RoomCard;
