import { Hero } from "@/components/sections/hero";
import { ValuePillars } from "@/components/sections/value-pillars";
import { ProcessSteps } from "@/components/sections/process-steps";
import { ServicesPreview } from "@/components/sections/services-preview";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { ProjectSnippets } from "@/components/sections/project-snippets";
import { CityAvailability } from "@/components/sections/city-availability";
import { LeadForm } from "@/components/forms/lead-form";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/seo";

export default function Home() {
  const [isLeadFormOpen, setIsLeadFormOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      <SEO 
        title="Home" 
        description="Nesthome helps you find verified contractors, accurate construction costs, and a secure home-building experience in Indore. No fraud, no guesswork, only transparency."
        keywords="house construction Indore, contractors in Indore, home builder Indore, construction cost calculator, verified contractors"
        canonical="https://yourdomain.com/"
      />
      <Hero onGetEstimate={() => setIsLeadFormOpen(true)} />
      <ValuePillars />
      <ProcessSteps />
      <ServicesPreview />
      <WhyChooseUs />
      <ProjectSnippets />
      
      {/* Lead Form Preview Section */}
      <section className="py-16 md:py-24 bg-emerald-800 text-white text-center">
        <div className="container px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 font-display">Ready to start your dream project?</h2>
          <p className="text-emerald-50 max-w-2xl mx-auto mb-8 text-lg">
            Get a free, transparent cost estimate for your home construction today.
          </p>
          <Button 
            size="lg" 
            variant="secondary" 
            className="text-lg px-10 py-6 h-auto font-bold bg-amber-500 hover:bg-amber-600 text-emerald-900"
            onClick={() => setIsLeadFormOpen(true)}
          >
            Start Building
          </Button>
        </div>
      </section>

      <CityAvailability />

      <LeadForm open={isLeadFormOpen} onOpenChange={setIsLeadFormOpen} />
    </div>
  );
}
