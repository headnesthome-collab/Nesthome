import { motion } from "framer-motion";
import { Shield, IndianRupee, UserCheck, Eye } from "lucide-react";

const badges = [
  {
    icon: Shield,
    title: "Quality Assured",
    description: "300+ Quality Checks",
  },
  {
    icon: IndianRupee,
    title: "Fixed Pricing",
    description: "No Hidden Costs",
  },
  {
    icon: UserCheck,
    title: "Verified Partners",
    description: "Certified Architects & Contractors",
  },
  {
    icon: Eye,
    title: "Transparent Process",
    description: "Track Every Step",
  },
];

export function TrustBadges() {
  return (
    <section className="py-12 md:py-16 bg-white border-b">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {badges.map((badge, index) => (
            <motion.div
              key={badge.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05, y: -5 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center text-center p-4 md:p-6 cursor-pointer group"
              data-testid={`badge-${badge.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#2d5a4a]/10 flex items-center justify-center mb-4 group-hover:bg-[#2d5a4a] transition-colors duration-300">
                <badge.icon className="w-8 h-8 md:w-10 md:h-10 text-[#2d5a4a] group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-semibold text-[#2d5a4a] text-base md:text-lg mb-1">
                {badge.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {badge.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
