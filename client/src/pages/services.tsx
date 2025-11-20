import { SERVICES } from "@/lib/constants";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LeadForm } from "@/components/forms/lead-form";
import { SEO } from "@/components/seo";

export default function Services() {
  return (
    <div className="py-12 md:py-24 bg-slate-50 min-h-screen">
      <SEO 
        title="Services" 
        description="Comprehensive home construction services in Indore: Architecture, Full Home Construction, Material Procurement, and Legal Approvals."
      />
      <div className="container px-4 md:px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 font-display">Our Services</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Comprehensive home construction solutions tailored to your needs. From design to handover, we handle it all.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="border-none shadow-md hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="flex flex-row items-center gap-4 pb-2">
                  <div className="w-12 h-12 rounded-lg bg-blue-100 text-primary flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-slate-600">
                    {service.description}
                  </CardDescription>
                  <ul className="mt-4 space-y-2 text-sm text-slate-500 list-disc list-inside">
                    <li>Professional consultation</li>
                    <li>Dedicated support team</li>
                    <li>Quality assurance</li>
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-xl text-center max-w-3xl mx-auto border border-slate-100">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">Need a Custom Quote?</h2>
          <p className="text-slate-600 mb-8">
            Every project is unique. Tell us about yours and get a tailored estimate.
          </p>
          <LeadForm trigger={<Button size="lg" className="px-8">Request Estimate</Button>} />
        </div>
      </div>
    </div>
  );
}
