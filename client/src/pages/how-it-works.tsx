import { PROCESS_STEPS } from "@/lib/constants";
import { LeadForm } from "@/components/forms/lead-form";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { SEO } from "@/components/seo";

export default function HowItWorks() {
  const detailedSteps = [
    {
      step: 1,
      title: "Submit Your Details",
      description: "Share your plot size, location, budget and timeline with us through a simple form.",
      details: ["Plot size information", "Location details", "Budget & timeline clarity"]
    },
    {
      step: 2,
      title: "Speak With Our Architects",
      description: "Our team connects with you on a call to understand your requirements and lifestyle needs.",
      details: ["1-on-1 consultation", "Lifestyle assessment", "Requirements documentation"]
    },
    {
      step: 3,
      title: "Finalise the Design",
      description: "Based on the discussion, we prepare and finalise your floor plan and basic design.",
      details: ["Custom floor plan", "Design finalisation", "3D visualization"]
    },
    {
      step: 4,
      title: "Get Matched With a Verified Builder",
      description: "Once the design is clear, we connect you with a trusted, verified local builder — selected specifically for your project. We do not list contractors publicly.",
      details: ["Verified builder selection", "Local expertise", "Project-specific matching"]
    },
    {
      step: 5,
      title: "Sign Agreement & Start Construction",
      description: "A transparent agreement is created with a clear scope, timeline and milestone-based payment plan.",
      details: ["Transparent agreement", "Payment milestones", "Clear scope & timeline"]
    },
    {
      step: 6,
      title: "Track Progress & Quality",
      description: "We continuously monitor the project and share updates with you.",
      details: ["Regular progress updates", "Quality monitoring", "Transparent communication"]
    },
    {
      step: 7,
      title: "Final Handover of Your Home",
      description: "After completion and final checks, your home is handed over to you.",
      details: ["Final inspection", "Quality certification", "Home handover"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-white">
      <SEO 
        title="How It Works | Nesthome" 
        description="Understand the Nesthome construction process: From sharing plot details to transparent estimates, construction tracking, and final handover."
      />
      <div className="container px-4 md:px-6 py-12 md:py-24">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">How Nesthome Works</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            A transparent, step-by-step journey to your dream home. From your initial consultation to final handover, we guide you through every stage.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">
          {/* Vertical Line - Hidden on mobile */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#2d5a4a] to-[#d4af37] transform -translate-x-1/2" />

          <div className="space-y-16 md:space-y-24">
            {detailedSteps.map((step, index) => (
              <div 
                key={index} 
                className={`relative flex flex-col md:flex-row gap-8 md:gap-0 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
                data-testid={`step-${step.step}`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 w-12 h-12 rounded-full bg-gradient-to-br from-[#2d5a4a] to-[#1f3a2c] border-4 border-white shadow-lg z-10 flex items-center justify-center transform md:-translate-x-1/2">
                  <span className="font-bold text-[#d4af37] text-lg">{step.step}</span>
                </div>

                {/* Content */}
                <div className="ml-16 md:ml-0 md:w-1/2 md:px-12">
                  <div className={`bg-white p-8 rounded-2xl border border-slate-200 shadow-lg hover:shadow-xl transition-shadow duration-300 ${
                    index % 2 === 0 ? 'md:text-left' : 'md:text-right'
                  }`}>
                    <h3 className="text-2xl font-bold text-[#2d5a4a] mb-3">{step.title}</h3>
                    <p className="text-slate-600 mb-6 leading-relaxed">{step.description}</p>
                    <ul className={`space-y-3 text-sm ${index % 2 === 0 ? '' : 'md:items-end md:flex md:flex-col'}`}>
                      {step.details?.map((detail, i) => (
                        <li key={i} className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-[#d4af37] flex-shrink-0" />
                          <span className="text-slate-700">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                {/* Empty space for the other side */}
                <div className="hidden md:block md:w-1/2" />
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-24 text-center">
          <div className="bg-gradient-to-r from-[#2d5a4a] to-[#1f3a2c] rounded-2xl p-12 text-white">
            <h2 className="text-3xl font-bold mb-4">Ready to Build Your Dream Home?</h2>
            <p className="text-slate-200 mb-8 max-w-2xl mx-auto">
              Start your journey with Nesthome today. Share your details and let our team guide you through the perfect home construction experience.
            </p>
            <LeadForm trigger={
              <Button 
                size="lg" 
                className="px-12 py-6 text-lg h-auto bg-[#d4af37] text-[#2d5a4a] hover:bg-[#e5c158] font-bold"
                data-testid="button-start-journey"
              >
                Start Your Journey
              </Button>
            } />
          </div>
        </div>
      </div>
    </div>
  );
}
