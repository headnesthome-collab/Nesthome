import { Link } from "wouter";
import { NAV_LINKS } from "@/lib/constants";
import { Phone, Mail, MapPin, MessageCircle, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import logo from "@assets/2025-12-06_15.09.24_1765015104415.jpg";

const containerVariants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5 }
  },
};

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#2d5a4a] to-[#1a3830] text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="container px-4 md:px-6 py-10 sm:py-12 md:py-16 relative z-10">
        <motion.div 
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-10"
        >
          <motion.div variants={itemVariants} className="space-y-4 sm:space-y-6 col-span-2 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 sm:gap-3">
              <img src={logo} alt="Nesthome Logo" className="h-10 sm:h-12 md:h-14 w-auto object-contain bg-white rounded-lg sm:rounded-xl p-1.5 sm:p-2 shadow-lg" />
              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-white">Nesthome</h3>
                <p className="text-[10px] sm:text-xs text-[#d4af37] font-medium">Build Your Dream</p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
              Premium home construction with transparency, verified partners, and fixed pricing. Building dreams in Indore.
            </p>
            <div className="flex items-center gap-2 sm:gap-3">
              {[
                { href: "https://wa.me/917470404685", icon: MessageCircle, label: "WhatsApp" },
                { href: "tel:+917470404685", icon: Phone, label: "Call" },
                { href: "mailto:prakhart819@gmail.com", icon: Mail, label: "Email" },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-white/10 hover:bg-[#d4af37] flex items-center justify-center transition-colors duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 className="font-semibold text-[#d4af37] mb-3 sm:mb-4 md:mb-6 text-xs sm:text-sm uppercase tracking-widest">Quick Links</h4>
            <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href}
                    data-testid={`footer-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <motion.span 
                      whileHover={{ x: 5 }}
                      className="text-white/70 hover:text-[#d4af37] transition-colors cursor-pointer duration-300 flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 className="font-semibold text-[#d4af37] mb-3 sm:mb-4 md:mb-6 text-xs sm:text-sm uppercase tracking-widest">Our Services</h4>
            <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-white/70">
              {[
                "Home Planning & Design",
                "Construction Support",
                "Progress Tracking",
                "Payment Structuring",
                "Quality Oversight",
              ].map((service) => (
                <motion.li 
                  key={service}
                  whileHover={{ x: 5 }}
                  className="hover:text-[#d4af37] transition-colors duration-300 cursor-pointer flex items-center gap-1 group"
                >
                  {service}
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants} className="col-span-2 sm:col-span-1">
            <h4 className="font-semibold text-[#d4af37] mb-3 sm:mb-4 md:mb-6 text-xs sm:text-sm uppercase tracking-widest">Contact Us</h4>
            <ul className="space-y-3 sm:space-y-4 text-xs sm:text-sm">
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-[#d4af37]" />
                </div>
                <div>
                  <p className="text-white/90 font-medium">+91 7470404685</p>
                  <p className="text-xs text-white/50">Mon-Sat, 9AM-7PM</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 text-[#d4af37]" />
                </div>
                <span className="text-white/70">prakhart819@gmail.com</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-[#d4af37]" />
                </div>
                <span className="text-white/70">Indore, Madhya Pradesh</span>
              </li>
            </ul>
            <motion.div 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-6"
            >
              <Link href="/partner-signup">
                <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#d4af37] to-[#e5c158] text-[#1a3830] text-sm font-semibold rounded-xl hover:shadow-lg hover:shadow-[#d4af37]/30 transition-all cursor-pointer">
                  Become a Partner
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="border-t border-white/10 mt-8 sm:mt-10 md:mt-12 pt-6 sm:pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4">
            <p className="text-xs sm:text-sm text-white/50">
              © {new Date().getFullYear()} Nesthome. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-end gap-3 sm:gap-4 md:gap-6 text-xs sm:text-sm text-white/40">
              <Link href="/faq">
                <span className="hover:text-[#d4af37] cursor-pointer transition-colors">FAQ</span>
              </Link>
              <Link href="/privacy-policy">
                <span className="hover:text-[#d4af37] cursor-pointer transition-colors">Privacy Policy</span>
              </Link>
              <Link href="/terms">
                <span className="hover:text-[#d4af37] cursor-pointer transition-colors">Terms of Use</span>
              </Link>
              <Link href="/contact">
                <span className="hover:text-[#d4af37] cursor-pointer transition-colors">Contact</span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
