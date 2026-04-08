import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import avatar1 from "@/assets/avatar-1.jpg";
import avatar2 from "@/assets/avatar-2.jpg";
import avatar3 from "@/assets/avatar-3.jpg";
import avatar4 from "@/assets/avatar-4.jpg";
import avatar5 from "@/assets/avatar-5.jpg";
import avatar6 from "@/assets/avatar-6.jpg";
import appMockup from "@/assets/app-mockup.jpg";

const floatingUsers = [
  { name: "Reena", img: avatar1, style: "top-[8%] left-[5%] w-36 h-44 lg:w-44 lg:h-52 rotate-[-4deg]" },
  { name: "Naomi", img: avatar2, style: "top-[28%] left-[2%] w-32 h-36 lg:w-36 lg:h-40 rotate-[2deg]" },
  { name: "Dominika", img: avatar3, style: "top-[50%] left-[4%] w-32 h-36 lg:w-36 lg:h-40 rotate-[-3deg]" },
  { name: "Alexa", img: avatar4, style: "top-[18%] right-[3%] w-28 h-32 lg:w-32 lg:h-36 rotate-[3deg]" },
  { name: "Melissa", img: avatar5, style: "top-[38%] right-[1%] w-32 h-36 lg:w-36 lg:h-40 rotate-[-2deg]" },
  { name: "David", img: avatar6, style: "top-[58%] right-[4%] w-28 h-32 lg:w-32 lg:h-36 rotate-[4deg]" },
];

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-start pt-32 pb-16 overflow-hidden bg-background">
      {/* Animated Background Blobs */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-primary/20 blob-shape"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent/20 blob-shape" style={{ animationDelay: "2s" }}></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 blob-shape" style={{ animationDelay: "4s" }}></div>
      {/* Floating user thumbnails - hidden on mobile */}
      <div className="hidden lg:block">
        {floatingUsers.map((user, i) => (
          <motion.div
            key={user.name}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
            className={`absolute ${user.style} rounded-2xl overflow-hidden shadow-lg z-0`}
          >
            <img
              src={user.img}
              alt={user.name}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <span className="absolute bottom-2 left-2 glass text-foreground text-xs font-medium px-2 py-0.5 rounded-full backdrop-blur-md">
              {user.name}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Center content */}
      <div className="relative z-10 text-center max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Online badge */}
          <div className="inline-flex items-center gap-2 border border-border/50 rounded-full px-4 py-1.5 text-sm mb-10 glass shadow-md">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-foreground/80 font-medium tracking-wide uppercase text-xs">
              17 200 online now
            </span>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.1] mb-6">
            Working towards your dreams is hard.<br />
            <span className="gradient-text">Not reaching them is harder.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto font-medium">
            Join thousands getting deep work done with peers from around the 🌎
          </p>

          {/* CTA */}
          <Link to="/dashboard">
            <Button className="glow-button bg-background text-foreground font-semibold text-sm px-10 py-7 rounded-xl uppercase tracking-wider border border-white/20 shadow-[0_0_15px_rgba(255,255,255,0.1)]">
              See others live
            </Button>
          </Link>
        </motion.div>
      </div>

      {/* App mockup */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="relative z-10 mt-16 w-full max-w-5xl mx-auto px-6"
      >
        <div className="rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 glass-panel">
          {/* Browser chrome dots */}
          <div className="bg-background/80 backdrop-blur-sm px-4 py-3 flex items-center gap-2 border-b border-border">
            <span className="w-3 h-3 rounded-full bg-red-500" />
            <span className="w-3 h-3 rounded-full bg-yellow-500" />
            <span className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <img
            src={appMockup}
            alt="StudyFlare app interface showing collaborative study rooms"
            className="w-full opacity-90 border-t border-black/20"
            width={1200}
            height={800}
          />
        </div>
      </motion.div>

      {/* Bottom text */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="relative z-10 mt-8 text-sm text-gray-400 text-center max-w-md mx-auto px-6"
      >
        This includes people who are currently live in our community and the StudyFlare app.
      </motion.p>
    </section>
  );
};

export default HeroSection;
