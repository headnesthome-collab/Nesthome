import { motion } from "framer-motion";
import { Shield, BadgeCheck, Clock, Banknote } from "lucide-react";

const badges = [
  {
    icon: Shield,
    title: "100% Safe",
    description: "Verified & Insured Partners",
    stat: "Zero",
    statLabel: "Fraud Cases",
  },
  {
    icon: Banknote,
    title: "Fixed Price",
    description: "No Hidden Costs Ever",
    stat: "₹0",
    statLabel: "Surprise Charges",
  },
  {
    icon: BadgeCheck,
    title: "Quality Assured",
    description: "Multi-Stage Inspections",
    stat: "300+",
    statLabel: "Quality Checks",
  },
  {
    icon: Clock,
    title: "On-Time",
    description: "Guaranteed Delivery",
    stat: "100%",
    statLabel: "Commitment",
  },
];

export function TrustBadges() {
  return (
    <section className="py-8 md:py-10 bg-[#2d5a4a]">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {badges.map((badge, index) => (
            <motion.div
              key={badge.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center text-center p-4 md:p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors duration-300"
              data-testid={`badge-${badge.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#d4af37] flex items-center justify-center mb-3">
                <badge.icon className="w-6 h-6 md:w-7 md:h-7 text-[#2d5a4a]" />
              </div>
              <div className="text-2xl md:text-3xl font-bold text-[#d4af37] mb-1">{badge.stat}</div>
              <div className="text-xs text-white/70 mb-2">{badge.statLabel}</div>
              <h3 className="font-semibold text-white text-sm md:text-base mb-1">
                {badge.title}
              </h3>
              <p className="text-xs text-white/60">
                {badge.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
