import { Hero } from "@/components/sections/hero";
import { TrustBadges } from "@/components/sections/trust-badges";
import { ValuePillars } from "@/components/sections/value-pillars";
import { ProcessSteps } from "@/components/sections/process-steps";
import { ServicesPreview } from "@/components/sections/services-preview";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { ComparisonTable } from "@/components/sections/comparison-table";
import { ConstructionPackages } from "@/components/sections/construction-packages";
import { ProjectSnippets } from "@/components/sections/project-snippets";
import { CityAvailability } from "@/components/sections/city-availability";
import { LeadForm } from "@/components/forms/lead-form";
import { CostCalculator } from "@/components/calculator/cost-calculator";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/seo";

export default function Home() {
  const [isLeadFormOpen, setIsLeadFormOpen] = useState(false);
  const [calculatorData, setCalculatorData] = useState<{ plotSize?: string; notes?: string; budget?: string } | undefined>();

  const handleCalculatorQuote = (data: { plotSize: string; floors: string; quality: string; estimate: string }) => {
    // Pre-fill the lead form with calculator data
    setCalculatorData({
      plotSize: data.plotSize,
      notes: `Estimate from calculator: ${data.estimate} | ${data.floors} | ${data.quality} quality`,
      budget: data.estimate.includes("Cr") ? "1Cr+" : data.estimate.includes("50") ? "50L - 1Cr" : "30L - 50L"
    });
    setIsLeadFormOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <SEO 
        title="Home" 
        description="Nesthome helps you find verified contractors, accurate construction costs, and a secure home-building experience in Indore. No fraud, no guesswork, only transparency."
        keywords="house construction Indore, contractors in Indore, home builder Indore, construction cost calculator, verified contractors"
        canonical="https://yourdomain.com/"
      />
      <Hero onGetEstimate={() => setIsLeadFormOpen(true)} />
      
      {/* Trust Badges */}
      <TrustBadges />
      
      {/* Cost Calculator Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-[#2d5a4a] mb-4">
              Calculate Your Home Cost
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Get an instant estimate for your dream home in just 30 seconds
            </p>
          </div>
          <CostCalculator onGetQuote={handleCalculatorQuote} />
        </div>
      </section>

      <ValuePillars />
      <ProcessSteps />
      <ServicesPreview />
      <WhyChooseUs />
      
      {/* Comparison Table */}
      <ComparisonTable />
      
      {/* Construction Packages */}
      <ConstructionPackages onGetQuote={() => setIsLeadFormOpen(true)} />
      
      <ProjectSnippets />
      
      {/* Lead Form Preview Section */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-[#2d5a4a] to-[#1f3a2c] text-white text-center relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#d4af37]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#d4af37]/5 rounded-full blur-3xl" />
        
        <div className="container px-4 md:px-6 relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-display">Ready to Build <span className="text-[#d4af37]">Your Dream?</span></h2>
          <p className="text-slate-100 max-w-2xl mx-auto mb-10 text-lg leading-relaxed font-light">
            Get a premium, transparent cost estimate for your luxury home construction. No hidden charges, only excellence.
          </p>
          <Button 
            size="lg" 
            className="text-lg px-12 py-7 h-auto font-bold bg-[#d4af37] hover:bg-[#e5c158] text-[#2d5a4a] shadow-2xl shadow-[#d4af37]/40 transition-all duration-300"
            onClick={() => setIsLeadFormOpen(true)}
          >
            Start Your Journey
          </Button>
        </div>
      </section>

      <CityAvailability />

      <LeadForm open={isLeadFormOpen} onOpenChange={setIsLeadFormOpen} initialValues={calculatorData} />
    </div>
  );
}
