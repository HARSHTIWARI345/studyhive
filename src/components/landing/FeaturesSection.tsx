import { motion } from "framer-motion";
import { Timer, MessageSquare, Trophy, Brain, Users, Shield } from "lucide-react";

const features = [
  { icon: Timer, title: "Pomodoro Timer", desc: "Server-synced timers so everyone stays in flow together." },
  { icon: MessageSquare, title: "Real-Time Chat", desc: "Chat with your study group without leaving the room." },
  { icon: Trophy, title: "Leaderboards", desc: "Compete on study time, streaks, and focus scores." },
  { icon: Brain, title: "Focus Score", desc: "AI-powered distraction detection keeps you accountable." },
  { icon: Users, title: "Buddy Matching", desc: "Get paired with students studying the same topics." },
  { icon: Shield, title: "Private Rooms", desc: "Create invite-only rooms for your study group." },
];

const FeaturesSection = () => (
  <section className="py-24 relative overflow-hidden bg-background">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background pointer-events-none"></div>
    <div className="container mx-auto px-6 relative z-10">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
          Everything you need to <span className="gradient-text">stay focused</span>
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto font-medium">
          Built for serious students who want accountability, community, and results.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-xl p-6 hover:scale-[1.02] transition-transform duration-300 group"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4 border border-primary/30 group-hover:bg-primary/30 transition-colors">
              <f.icon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-lg text-foreground mb-2">{f.title}</h3>
            <p className="text-sm text-muted-foreground">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturesSection;
