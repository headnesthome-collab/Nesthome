import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import heroImage from "@assets/generated_images/modern_finished_home_exterior_for_hero_section.png";

interface HeroProps {
  onGetEstimate: () => void;
}

export function Hero({ onGetEstimate }: HeroProps) {
  return (
    <div className="relative w-full h-[550px] md:h-[750px] overflow-hidden bg-gradient-to-b from-[#2d5a4a] to-[#1f3a2c]">
      {/* Background Image with Premium Overlay */}
      <div className="absolute inset-0 w-full h-full">
        <img 
          src={heroImage} 
          alt="Modern Dream Home" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2d5a4a] via-[#2d5a4a]/50 to-[#1f3a2c]/20 backdrop-blur-sm" />
        
        {/* Animated gradient accent */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#d4af37]/10 rounded-full blur-3xl animate-pulse" />
      </div>

      {/* Content */}
      <div className="relative z-10 container h-full flex flex-col justify-center items-start px-4 md:px-6 text-white max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <div className="inline-block">
              <span className="text-[#d4af37] text-sm md:text-base font-semibold tracking-widest uppercase">Welcome to Nesthome</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-tight font-display">
              Build Your Dream <br className="hidden md:block" />
              <span className="text-[#d4af37]">Home with Luxury</span> <br className="hidden md:block" />
              and Transparency
            </h1>
          </div>

          <p className="text-base sm:text-lg md:text-xl text-slate-100 max-w-2xl leading-relaxed font-light">
            Premium home construction with transparent pricing, verified architects, and milestone-based payments. Your dream home deserves nothing less than excellence.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                size="lg" 
                onClick={onGetEstimate}
                className="w-full sm:w-auto text-lg px-10 py-7 h-auto bg-[#d4af37] hover:bg-[#e5c158] text-[#2d5a4a] font-bold shadow-2xl shadow-[#d4af37]/30 transition-all duration-300"
              >
                Get Your Estimate
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                size="lg" 
                variant="outline" 
                className="w-full sm:w-auto text-lg px-10 py-7 h-auto bg-white/10 hover:bg-white/20 text-white border-2 border-[#d4af37]/40 hover:border-[#d4af37] backdrop-blur-md transition-all duration-300"
              >
                View Our Projects
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
