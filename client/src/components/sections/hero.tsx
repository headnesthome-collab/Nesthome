import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import heroImage from "@assets/generated_images/modern_finished_home_exterior_for_hero_section.png";

interface HeroProps {
  onGetEstimate: () => void;
}

export function Hero({ onGetEstimate }: HeroProps) {
  return (
    <div className="relative w-full h-[550px] md:h-[700px] overflow-hidden bg-slate-900">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 w-full h-full">
        <img 
          src={heroImage} 
          alt="Modern Dream Home" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container h-full flex flex-col justify-center items-start px-4 md:px-6 text-white max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight mb-6 font-display">
            Build your dream home with <span className="text-amber-400">transparency</span> and trust.
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-light">
            Share your plot details and get a clear fixed-cost estimate. No hidden charges, verified partners, and timely delivery.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Button 
              size="lg" 
              onClick={onGetEstimate}
              className="w-full sm:w-auto text-lg px-8 py-6 h-auto bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20"
            >
              Get My Estimate
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 py-6 h-auto bg-white/10 hover:bg-white/20 text-white border-white/20 backdrop-blur-sm">
              View Our Projects
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
