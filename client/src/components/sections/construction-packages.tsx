import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, Sparkles, Crown } from "lucide-react";

interface ConstructionPackagesProps {
  onGetQuote: () => void;
}

const packages = [
  {
    id: "essential",
    name: "Essential",
    icon: Check,
    tagline: "Quality Construction",
    description: "Premium quality construction with trusted brands for your dream home",
    features: [
      "Ultratech / ACC Cement",
      "Tata Tiscon / JSW Steel",
      "Asian Paints Tractor Emulsion",
      "Jaquar / Hindware Fittings",
      "Havells Electrical",
      "Standard Vitrified Tiles",
    ],
    color: "from-gray-600 to-gray-700",
    popular: false,
  },
  {
    id: "premium",
    name: "Premium",
    icon: Sparkles,
    tagline: "Best Value",
    description: "Enhanced materials and finishes for a superior living experience",
    features: [
      "Ultratech Premium Cement",
      "Tata Steel TMT Bars",
      "Asian Paints Royale",
      "Kohler / Grohe Fittings",
      "Havells / Legrand Switches",
      "Kajaria / Somany Tiles",
    ],
    color: "from-[#2d5a4a] to-[#1f3a2c]",
    popular: true,
  },
  {
    id: "luxury",
    name: "Luxury",
    icon: Crown,
    tagline: "Ultimate Excellence",
    description: "Top-tier materials and bespoke finishes for an extraordinary home",
    features: [
      "ACC Gold / Birla A1 Cement",
      "Tata Tiscon SuperLinks",
      "Asian Paints Royale Atmos",
      "Kohler Premium / Duravit",
      "Schneider / Anchor Roma",
      "Italian Marble / Imported Tiles",
    ],
    color: "from-[#d4af37] to-[#b8962d]",
    popular: false,
  },
];

export function ConstructionPackages({ onGetQuote }: ConstructionPackagesProps) {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-[#d4af37] font-semibold text-sm uppercase tracking-widest">Choose Your Package</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-[#2d5a4a] mt-3 mb-5">
            Premium Materials, Premium Home
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Every package includes <span className="text-[#2d5a4a] font-semibold">only trusted brands</span> — 
            the same quality you'd choose yourself, guaranteed.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative rounded-2xl overflow-hidden transition-shadow duration-300 hover:shadow-2xl ${
                pkg.popular ? "ring-2 ring-[#d4af37] shadow-2xl md:scale-105" : "shadow-lg"
              }`}
              data-testid={`package-${pkg.id}`}
            >
              {pkg.popular && (
                <div className="absolute top-4 right-4 bg-[#d4af37] text-[#2d5a4a] text-xs font-bold px-3 py-1 rounded-full z-10">
                  Most Popular
                </div>
              )}

              <div className={`bg-gradient-to-br ${pkg.color} p-6 text-white`}>
                <div className="flex items-center gap-3 mb-2">
                  <pkg.icon className="w-6 h-6" />
                  <span className="text-sm font-medium opacity-90">{pkg.tagline}</span>
                </div>
                <h3 className="text-2xl font-bold font-display">{pkg.name}</h3>
              </div>

              <div className="bg-white p-6">
                <p className="text-muted-foreground text-sm mb-6">
                  {pkg.description}
                </p>

                <div className="space-y-3 mb-8">
                  {pkg.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#2d5a4a]/10 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-[#2d5a4a]" />
                      </div>
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button
                  onClick={onGetQuote}
                  className={`w-full py-6 font-semibold group ${
                    pkg.popular
                      ? "bg-[#d4af37] hover:bg-[#e5c158] text-[#2d5a4a]"
                      : "bg-[#2d5a4a] hover:bg-[#1f3a2c] text-white"
                  }`}
                  data-testid={`quote-button-${pkg.id}`}
                >
                  Get Free Quote
                  <span className="ml-2 group-hover:translate-x-1 transition-transform inline-block">→</span>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
