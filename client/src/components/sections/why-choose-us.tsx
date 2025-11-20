import { WHY_CHOOSE_US } from "@/lib/constants";
import { CheckCircle2 } from "lucide-react";

export function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 bg-slate-900 text-white">
      <div className="container px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose Nesthome?</h2>
            <p className="text-slate-300 mb-8 text-lg">
              We are fixing the broken construction experience with technology, transparency, and trust.
            </p>
            
            <ul className="space-y-6">
              {WHY_CHOOSE_US.map((item, index) => (
                <li key={index} className="flex items-start gap-4">
                  <div className="mt-1 text-green-400">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <span className="text-lg font-medium">{item.title}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700">
            <h3 className="text-xl font-bold mb-4">The Nesthome Guarantee</h3>
            <div className="space-y-4 text-slate-300">
              <p>
                Construction in Tier-2 and Tier-3 cities has plagued with delays and hidden costs. We change that.
              </p>
              <p>
                Our managed marketplace ensures that every partner is vetted, every material is quality-checked, and every rupee is accounted for.
              </p>
              <div className="pt-4">
                <div className="text-4xl font-bold text-blue-400 mb-1">100%</div>
                <div className="text-sm text-slate-400 uppercase tracking-wider font-semibold">Project Completion Record</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
