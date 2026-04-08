import { useEffect } from "react";
import { useTimerStore } from "@/stores/timerStore";
import { Button } from "@/components/ui/button";
import { Play, Pause, RotateCcw } from "lucide-react";

const PomodoroTimer = () => {
  const { seconds, isRunning, isBreak, start, pause, reset, tick } = useTimerStore();

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [isRunning, tick]);

  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;

  return (
    <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-full pl-4 pr-1 py-1 shadow-sm backdrop-blur-md">
      <div className="flex items-center gap-2">
        <div className={`w-2 h-2 rounded-full animate-pulse transition-colors ${isBreak ? "bg-accent" : "bg-primary"}`}></div>
        <span className="font-mono font-bold text-sm tracking-widest text-foreground">
          {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
        </span>
      </div>
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon" onClick={isRunning ? pause : start} className="h-7 w-7 rounded-full hover:bg-white/10">
          {isRunning ? <Pause className="w-3.5 h-3.5 text-foreground" /> : <Play className="w-3.5 h-3.5 text-foreground" />}
        </Button>
        <Button variant="ghost" size="icon" onClick={reset} className="h-7 w-7 rounded-full hover:bg-white/10">
          <RotateCcw className="w-3.5 h-3.5 text-muted-foreground" />
        </Button>
      </div>
    </div>
  );
};

export default PomodoroTimer;
