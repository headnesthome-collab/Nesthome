import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const comparisons = [
  {
    feature: "Fixed Price Guarantee",
    nesthome: true,
    traditional: false,
  },
  {
    feature: "Verified Contractors",
    nesthome: true,
    traditional: false,
  },
  {
    feature: "300+ Quality Checks",
    nesthome: true,
    traditional: false,
  },
  {
    feature: "Transparent Pricing",
    nesthome: true,
    traditional: false,
  },
  {
    feature: "Milestone-Based Payments",
    nesthome: true,
    traditional: false,
  },
  {
    feature: "Dedicated Project Manager",
    nesthome: true,
    traditional: false,
  },
  {
    feature: "Real-Time Progress Tracking",
    nesthome: true,
    traditional: false,
  },
  {
    feature: "Premium Brand Materials",
    nesthome: true,
    traditional: false,
  },
];

export function ComparisonTable() {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-[#2d5a4a] mb-4">
            Why Choose Nesthome?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            See how we compare to traditional builders
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border">
            <div className="grid grid-cols-3 bg-[#2d5a4a] text-white">
              <div className="p-4 md:p-6 font-semibold text-sm md:text-base">
                Feature
              </div>
              <div className="p-4 md:p-6 font-semibold text-center text-sm md:text-base border-l border-white/20">
                <span className="text-[#d4af37]">Nesthome</span>
              </div>
              <div className="p-4 md:p-6 font-semibold text-center text-sm md:text-base border-l border-white/20">
                Traditional
              </div>
            </div>

            {comparisons.map((item, index) => (
              <div
                key={item.feature}
                className={`grid grid-cols-3 ${
                  index % 2 === 0 ? "bg-white" : "bg-gray-50"
                } ${index !== comparisons.length - 1 ? "border-b" : ""}`}
                data-testid={`comparison-row-${index}`}
              >
                <div className="p-4 md:p-5 text-sm md:text-base text-gray-700 flex items-center">
                  {item.feature}
                </div>
                <div className="p-4 md:p-5 flex items-center justify-center border-l">
                  {item.nesthome ? (
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                      <Check className="w-5 h-5 text-green-600" />
                    </div>
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                      <X className="w-5 h-5 text-red-500" />
                    </div>
                  )}
                </div>
                <div className="p-4 md:p-5 flex items-center justify-center border-l">
                  {item.traditional ? (
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                      <Check className="w-5 h-5 text-green-600" />
                    </div>
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                      <X className="w-5 h-5 text-red-500" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
