import { WHY_CHOOSE_US } from "@/lib/constants";
import { motion } from "framer-motion";

const containerVariants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  initial: { opacity: 0, x: -20 },
  animate: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.5 }
  },
};

export function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 bg-[#1a3830] text-white">
      <div className="container px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#d4af37] font-semibold text-sm uppercase tracking-widest">Why Us</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-6 font-display">Why Choose Nesthome?</h2>
            <p className="text-white/80 mb-8 text-lg leading-relaxed">
              We are fixing the broken home construction experience using technology, structure, and transparency.
            </p>
            
            <motion.ul 
              variants={containerVariants}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="space-y-5"
            >
              {WHY_CHOOSE_US.map((item, index) => (
                <motion.li 
                  key={index} 
                  variants={itemVariants}
                  className="flex items-start gap-4"
                >
                  <motion.div 
                    whileHover={{ scale: 1.2 }}
                    className="mt-1 text-[#d4af37]"
                  >
                    <item.icon className="w-6 h-6" />
                  </motion.div>
                  <span className="text-lg font-medium text-white/90">{item.title}</span>
                </motion.li>
              ))}
            </motion.ul>

            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-8 text-white/70 text-base leading-relaxed border-t border-white/10 pt-6"
            >
              We manage construction through a structured, transparent process that emphasizes accountability and gives homeowners greater clarity and control throughout the build.
            </motion.p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-[#2d5a4a] p-8 rounded-2xl border border-white/10 shadow-2xl"
          >
            <h3 className="text-xl font-bold mb-4 font-display">The Nesthome Guarantee</h3>
            <div className="space-y-4 text-white/80">
              <p>
                Construction in Tier-2 and Tier-3 cities has plagued with delays and hidden costs. We change that.
              </p>
              <p>
                Our managed marketplace ensures that every partner is vetted, every material is quality-checked, and every rupee is accounted for.
              </p>
              <div className="pt-4">
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  className="text-5xl font-bold text-[#d4af37] mb-1"
                >
                  100%
                </motion.div>
                <div className="text-sm text-white/60 uppercase tracking-wider font-semibold">Project Completion Record</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
