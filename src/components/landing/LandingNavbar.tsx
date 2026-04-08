import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Zap, Menu, X } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";
import { useState } from "react";

const navLinks = [
  { label: "Focus Room", path: "/dashboard" },
  { label: "How it works", path: "#features" },
  { label: "Leaderboard", path: "/leaderboard" },
  { label: "Contact Us", path: "#" },
];

const LandingNavbar = () => {
  const { user } = useAuthStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl glass rounded-full px-6 transition-all duration-300">
      <div className="h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg group">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Zap className="w-4 h-4 text-primary" />
          </div>
          <span className="text-foreground tracking-tight">StudyFlare</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.path}
              className="text-sm text-foreground/70 hover:text-foreground hover:scale-105 transition-all font-medium"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Link to={user ? "/dashboard" : "/auth"}>
            <Button className="glow-button bg-background text-foreground font-semibold text-xs px-6 py-2 rounded-full uppercase tracking-wider border border-white/10 shadow-lg">
              See others live
            </Button>
          </Link>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-foreground p-2 rounded-full hover:bg-white/10 transition-colors" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden glass-panel absolute top-full left-0 right-0 mt-4 rounded-2xl p-4 flex flex-col gap-4 border border-white/10 shadow-2xl animate-in fade-in slide-in-from-top-4">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.path}
              onClick={() => setMobileOpen(false)}
              className="block text-sm p-3 rounded-xl text-foreground/80 hover:bg-white/10 hover:text-foreground transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link to={user ? "/dashboard" : "/auth"} onClick={() => setMobileOpen(false)}>
            <Button className="glow-button bg-background text-foreground font-semibold text-xs w-full py-4 rounded-xl uppercase tracking-wider border border-white/10">
              See others live
            </Button>
          </Link>
        </div>
      )}
    </nav>
  );
};

export default LandingNavbar;
