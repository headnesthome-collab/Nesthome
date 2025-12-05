import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Shield, Clock, CheckCircle } from "lucide-react";
import heroImage from "@assets/generated_images/premium_luxury_home_exterior.png";

interface HeroProps {
  onGetEstimate: () => void;
}

export function Hero({ onGetEstimate }: HeroProps) {
  return (
    <div className="relative w-full min-h-[600px] md:min-h-[800px] overflow-hidden bg-gradient-to-b from-[#2d5a4a] to-[#1f3a2c]">
      <div className="absolute inset-0 w-full h-full">
        <img 
          src={heroImage} 
          alt="Your Future Dream Home" 
          className="w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2d5a4a] via-[#2d5a4a]/60 to-[#1f3a2c]/30" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#d4af37]/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-10 w-64 h-64 bg-[#d4af37]/5 rounded-full blur-2xl" />
      </div>

      <div className="relative z-10 container h-full flex flex-col justify-center items-start px-4 md:px-6 text-white max-w-5xl py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="space-y-5">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 bg-[#d4af37]/20 backdrop-blur-sm px-4 py-2 rounded-full border border-[#d4af37]/30"
            >
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              <span className="text-[#d4af37] text-sm font-medium">Now Accepting Projects in Indore</span>
            </motion.div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] font-display">
              Your Family Deserves <br className="hidden md:block" />
              <span className="text-[#d4af37]">A Home Built Right</span>
            </h1>
            
            <p className="text-lg sm:text-xl md:text-2xl text-white/90 max-w-2xl leading-relaxed">
              Stop worrying about contractor fraud, hidden costs, and delays. 
              <span className="text-[#d4af37] font-medium"> Build with complete peace of mind.</span>
            </p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap gap-6 text-sm md:text-base"
          >
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#d4af37]" />
              <span>Fixed Price Guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-[#d4af37]" />
              <span>300+ Quality Checks</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#d4af37]" />
              <span>On-Time Delivery</span>
            </div>
          </motion.div>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <Button 
                size="lg" 
                onClick={onGetEstimate}
                className="w-full sm:w-auto text-lg px-10 py-7 h-auto bg-[#d4af37] hover:bg-[#e5c158] text-[#2d5a4a] font-bold shadow-2xl shadow-[#d4af37]/40 transition-all duration-300 group"
                data-testid="hero-cta-primary"
              >
                Get Free Consultation
                <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <Button 
                size="lg" 
                variant="outline" 
                className="w-full sm:w-auto text-lg px-10 py-7 h-auto bg-white/10 hover:bg-white/20 text-white border-2 border-white/30 hover:border-[#d4af37] backdrop-blur-md transition-all duration-300"
                data-testid="hero-cta-secondary"
              >
                Calculate Cost →
              </Button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex items-center gap-4 pt-6 border-t border-white/10"
          >
            <div className="flex -space-x-3">
              <div className="w-10 h-10 rounded-full bg-[#d4af37] flex items-center justify-center text-[#2d5a4a] font-bold text-sm border-2 border-white">P</div>
              <div className="w-10 h-10 rounded-full bg-[#2d5a4a] flex items-center justify-center text-white font-bold text-sm border-2 border-white">R</div>
              <div className="w-10 h-10 rounded-full bg-[#d4af37] flex items-center justify-center text-[#2d5a4a] font-bold text-sm border-2 border-white">A</div>
            </div>
            <div className="text-sm">
              <p className="text-white/90">Trusted by families across Indore</p>
              <p className="text-[#d4af37] font-medium">Join them in building your dream home</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
