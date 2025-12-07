import { LeadForm } from "@/components/forms/lead-form";
import { Button } from "@/components/ui/button";
import { CheckCircle, Clock, FileText, Users, Home, Shield, Wallet, Calendar, ClipboardCheck, Phone, ArrowRight, Star } from "lucide-react";
import { SEO } from "@/components/seo";
import { motion } from "framer-motion";
import architectImage from "@assets/generated_images/architect_reviewing_home_construction.png";
import constructionImage from "@assets/generated_images/premium_construction_site.png";
import completedHomeImage from "@assets/generated_images/luxury_completed_family_home.png";

const timelineOverview = [
  { phase: "Planning", duration: "2-4 weeks", icon: FileText },
  { phase: "Design", duration: "3-4 weeks", icon: ClipboardCheck },
  { phase: "Construction", duration: "6-10 months", icon: Home },
  { phase: "Handover", duration: "1-2 weeks", icon: Star },
];

const trustBadges = [
  { icon: Shield, text: "No Hidden Costs", description: "Fixed price guarantee" },
  { icon: Wallet, text: "Milestone Payments", description: "Pay only for completed work" },
  { icon: Calendar, text: "Weekly Updates", description: "Stay informed always" },
  { icon: Users, text: "Dedicated Manager", description: "Your single point of contact" },
];

const detailedSteps = [
  {
    step: 1,
    title: "Submit Your Details",
    description: "Share your plot size, location, budget and timeline with us through a simple form. This helps us understand your project scope.",
    duration: "5 minutes",
    deliverables: ["Personalized cost estimate", "Project timeline overview", "Expert callback within 24 hours"],
    icon: FileText,
    color: "from-blue-500 to-blue-600",
    image: null,
  },
  {
    step: 2,
    title: "Free Expert Consultation",
    description: "Our architects and project managers connect with you to understand your requirements, lifestyle needs, and design preferences.",
    duration: "1-2 days",
    deliverables: ["1-on-1 video/phone consultation", "Requirements documentation", "Initial design direction"],
    icon: Phone,
    color: "from-purple-500 to-purple-600",
    image: architectImage,
  },
  {
    step: 3,
    title: "Design & Planning",
    description: "Based on your inputs, we create detailed floor plans and 3D visualizations. You'll work closely with our architects to perfect every detail.",
    duration: "2-4 weeks",
    deliverables: ["Custom floor plan", "3D home visualization", "Material specifications"],
    icon: ClipboardCheck,
    color: "from-amber-500 to-amber-600",
    image: null,
  },
  {
    step: 4,
    title: "Matched With Verified Builder",
    description: "We connect you with a trusted, background-verified local builder selected specifically for your project type and location.",
    duration: "3-5 days",
    deliverables: ["Verified builder profile", "Past project references", "Detailed quotation"],
    icon: Users,
    color: "from-green-500 to-green-600",
    image: null,
  },
  {
    step: 5,
    title: "Transparent Agreement",
    description: "Sign a clear agreement with defined scope, fixed pricing, milestone payments, and guaranteed timeline with penalty clauses.",
    duration: "2-3 days",
    deliverables: ["Legal agreement", "Payment schedule", "Project milestones"],
    icon: Shield,
    color: "from-teal-500 to-teal-600",
    image: null,
  },
  {
    step: 6,
    title: "Construction & Tracking",
    description: "Watch your dream home come to life with regular updates, photos, and quality inspections at every stage.",
    duration: "6-10 months",
    deliverables: ["Daily progress photos", "Quality inspection reports", "Real-time updates"],
    icon: Home,
    color: "from-orange-500 to-orange-600",
    image: constructionImage,
  },
  {
    step: 7,
    title: "Quality Handover",
    description: "After final inspections and quality certification, your beautiful new home is handed over to you — ready to move in.",
    duration: "1-2 weeks",
    deliverables: ["Final quality certification", "All documentation", "Keys to your dream home"],
    icon: Star,
    color: "from-[#d4af37] to-[#c9a030]",
    image: completedHomeImage,
  },
];

const containerVariants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  initial: { opacity: 0, y: 30 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5 }
  },
};

export default function HowItWorks() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-white">
      <SEO 
        title="How It Works | Nesthome" 
        description="Understand the Nesthome construction process: From sharing plot details to transparent estimates, construction tracking, and final handover."
      />
      
      {/* Hero Section with Timeline Overview */}
      <section className="relative bg-gradient-to-br from-[#2d5a4a] via-[#1f4a3a] to-[#1a3830] text-white py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyem0wLTRWMjhIMjR2Mmg')] opacity-20" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#d4af37]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#d4af37]/10 rounded-full blur-3xl" />
        
        <div className="container px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-1.5 bg-[#d4af37]/20 text-[#d4af37] rounded-full text-sm font-semibold mb-4">
              Your Home Building Journey
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold mb-6">
              From Dream to Reality
            </h1>
            <p className="text-lg sm:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
              A transparent, milestone-based journey to your dream home. We guide you through every stage — from first consultation to final handover.
            </p>
          </motion.div>

          {/* Timeline Overview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/20">
              <div className="text-center mb-6">
                <h2 className="text-xl font-semibold text-[#d4af37]">Your Home in 8-14 Months</h2>
                <p className="text-white/60 text-sm mt-1">Average timeline for a complete home construction</p>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {timelineOverview.map((phase, index) => (
                  <motion.div
                    key={phase.phase}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="relative"
                  >
                    <div className="bg-white/10 rounded-xl p-4 text-center hover:bg-white/15 transition-colors">
                      <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-[#d4af37]/20 flex items-center justify-center">
                        <phase.icon className="w-6 h-6 text-[#d4af37]" />
                      </div>
                      <h3 className="font-semibold text-white text-sm mb-1">{phase.phase}</h3>
                      <p className="text-[#d4af37] font-bold text-sm">{phase.duration}</p>
                    </div>
                    {index < timelineOverview.length - 1 && (
                      <ArrowRight className="hidden md:block absolute top-1/2 -right-2 transform -translate-y-1/2 w-4 h-4 text-white/40" />
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-8 md:py-12 bg-white border-b border-gray-100">
        <div className="container px-4 md:px-6">
          <motion.div
            variants={containerVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
          >
            {trustBadges.map((badge, index) => (
              <motion.div
                key={badge.text}
                variants={itemVariants}
                className="flex flex-col items-center text-center p-4"
              >
                <div className="w-12 h-12 rounded-full bg-[#2d5a4a]/10 flex items-center justify-center mb-3">
                  <badge.icon className="w-6 h-6 text-[#2d5a4a]" />
                </div>
                <h3 className="font-semibold text-[#2d5a4a] text-sm mb-1">{badge.text}</h3>
                <p className="text-gray-500 text-xs">{badge.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Detailed Steps */}
      <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-[#2d5a4a] mb-4">
              Your Step-by-Step Journey
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Every step is designed for transparency, quality, and your peace of mind.
            </p>
          </motion.div>

          <div className="relative max-w-5xl mx-auto">
            {/* Vertical Timeline Line */}
            <div className="hidden md:block absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-[#2d5a4a] via-[#d4af37] to-[#2d5a4a]" />

            <div className="space-y-8 md:space-y-12">
              {detailedSteps.map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: index * 0.1 }}
                  className="relative"
                  data-testid={`step-${step.step}`}
                >
                  {/* Step Number Badge */}
                  <div className="absolute left-0 md:left-4 w-8 h-8 md:w-10 md:h-10 rounded-full bg-gradient-to-br from-[#2d5a4a] to-[#1f3a2c] border-4 border-white shadow-lg z-10 flex items-center justify-center">
                    <span className="font-bold text-[#d4af37] text-sm md:text-base">{step.step}</span>
                  </div>

                  {/* Card */}
                  <div className="ml-12 md:ml-20">
                    <div className={`bg-white rounded-2xl border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden ${step.image ? 'md:grid md:grid-cols-5' : ''}`}>
                      {/* Image Section (if exists) */}
                      {step.image && (
                        <div className="md:col-span-2 h-48 md:h-auto">
                          <img 
                            src={step.image} 
                            alt={step.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      
                      {/* Content Section */}
                      <div className={`p-6 md:p-8 ${step.image ? 'md:col-span-3' : ''}`}>
                        <div className="flex items-start gap-4 mb-4">
                          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center flex-shrink-0`}>
                            <step.icon className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-1 flex-wrap">
                              <h3 className="text-xl md:text-2xl font-bold text-[#2d5a4a]">{step.title}</h3>
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-gray-100 rounded-full text-xs font-medium text-gray-600">
                                <Clock className="w-3 h-3" />
                                {step.duration}
                              </span>
                            </div>
                            <p className="text-gray-600 leading-relaxed">{step.description}</p>
                          </div>
                        </div>

                        {/* Deliverables */}
                        <div className="mt-4 pt-4 border-t border-gray-100">
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">What You'll Get</p>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {step.deliverables.map((item, i) => (
                              <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                                <CheckCircle className="w-4 h-4 text-[#d4af37] flex-shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[#2d5a4a] to-[#1a3830] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyem0wLTRWMjhIMjR2Mmg')] opacity-20" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#d4af37]/10 rounded-full blur-3xl" />
        
        <div className="container px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="inline-block px-4 py-1.5 bg-[#d4af37]/20 text-[#d4af37] rounded-full text-sm font-semibold mb-6">
              Ready to Begin?
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white mb-6">
              Start Your Home Building Journey Today
            </h2>
            <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
              Get a free consultation and personalized cost estimate. Our team will guide you through every step of building your dream home.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <LeadForm trigger={
                <Button 
                  size="lg" 
                  className="px-8 py-6 text-lg h-auto bg-[#d4af37] text-[#2d5a4a] hover:bg-[#e5c158] font-bold shadow-lg hover:shadow-xl transition-all"
                  data-testid="button-start-journey"
                >
                  Get Free Consultation
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              } />
              <a href="https://wa.me/917470404685" target="_blank" rel="noopener noreferrer">
                <Button 
                  size="lg" 
                  variant="outline"
                  className="px-8 py-6 text-lg h-auto border-white/30 text-white hover:bg-white/10 font-semibold w-full sm:w-auto"
                  data-testid="button-whatsapp"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Chat on WhatsApp
                </Button>
              </a>
            </div>

            <p className="mt-6 text-white/60 text-sm">
              No obligations. Get expert advice for free.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
