import { PROCESS_STEPS } from "@/lib/constants";
import { LeadForm } from "@/components/forms/lead-form";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { SEO } from "@/components/seo";

export default function HowItWorks() {
  const detailedSteps = [
    {
      ...PROCESS_STEPS[0],
      details: ["Fill out our simple form", "Upload plot photos", "Discuss requirements with our team"]
    },
    {
      step: 2,
      title: "Remote/Onsite Site Check",
      description: "We evaluate your plot for feasibility and soil conditions.",
      details: ["Expert site visit", "Soil testing guidance", "Local regulations check"]
    },
    {
      ...PROCESS_STEPS[1],
      details: ["Detailed BOQ (Bill of Quantities)", "Material specifications", "Project timeline"]
    },
    {
      step: 4,
      title: "Contract & Milestone Plan",
      description: "Sign a transparent agreement with clear payment milestones.",
      details: ["Legal agreement", "Payment schedule", "Project manager assignment"]
    },
    {
      step: 5,
      title: "Construction & Tracking",
      description: "Watch your home take shape with regular digital updates.",
      details: ["Weekly progress reports", "Quality check photos", "Material delivery alerts"]
    },
    {
      ...PROCESS_STEPS[3],
      details: ["Final quality inspection", "Key handover ceremony", "Warranty documentation"]
    }
  ];

  return (
    <div className="py-12 md:py-24 bg-white min-h-screen">
      <SEO 
        title="How It Works" 
        description="Understand the Nesthome construction process: From sharing plot details to transparent estimates, construction tracking, and final handover."
      />
      <div className="container px-4 md:px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 font-display">How Nesthome Works</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            A transparent, step-by-step journey to your dream home.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-[19px] md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 transform md:-translate-x-1/2" />

          <div className="space-y-12 md:space-y-24">
            {detailedSteps.map((step, index) => (
              <div key={index} className={`relative flex flex-col md:flex-row gap-8 md:gap-0 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 w-10 h-10 rounded-full bg-white border-4 border-primary z-10 flex items-center justify-center transform md:-translate-x-1/2">
                  <span className="font-bold text-primary">{index + 1}</span>
                </div>

                {/* Content */}
                <div className="ml-16 md:ml-0 md:w-1/2 md:px-12">
                  <div className={`bg-slate-50 p-6 rounded-xl border border-slate-100 shadow-sm ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h3>
                    <p className="text-slate-600 mb-4">{step.description}</p>
                    <ul className={`space-y-2 text-sm text-slate-500 ${index % 2 === 0 ? '' : 'md:items-end md:flex md:flex-col'}`}>
                      {step.details?.map((detail, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          {detail}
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

        <div className="mt-24 text-center">
           <LeadForm trigger={<Button size="lg" className="px-12 py-6 text-lg h-auto">Start Your Journey</Button>} />
        </div>
      </div>
    </div>
  );
}
