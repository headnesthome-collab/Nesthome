import { Link } from "wouter";
import { NAV_LINKS } from "@/lib/constants";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import logo from "@assets/2025-08-31 15.57.41_1763665942192.jpg";

export function Footer() {
  return (
    <footer className="bg-[#2d5a4a] text-white">
      <div className="container px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <img src={logo} alt="Nesthome Logo" className="h-14 w-auto object-contain rounded-lg" />
              <div>
                <h3 className="font-display text-xl font-bold text-white">Nesthome</h3>
                <p className="text-xs text-[#d4af37]">Build Your Dream</p>
              </div>
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">
              Premium home construction with transparency, verified partners, and fixed pricing. Building dreams in Indore.
            </p>
            <div className="flex items-center gap-4">
              <a 
                href="https://wa.me/917470404685" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#d4af37] flex items-center justify-center transition-colors duration-300"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a 
                href="tel:+917470404685"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#d4af37] flex items-center justify-center transition-colors duration-300"
                aria-label="Call Us"
              >
                <Phone className="w-5 h-5" />
              </a>
              <a 
                href="mailto:prakhart819@gmail.com"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#d4af37] flex items-center justify-center transition-colors duration-300"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-[#d4af37] mb-6 text-sm uppercase tracking-widest">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span className="text-slate-200 hover:text-[#d4af37] transition-colors cursor-pointer duration-300">{link.label}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/calculator">
                  <span className="text-slate-200 hover:text-[#d4af37] transition-colors cursor-pointer duration-300">Cost Calculator</span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#d4af37] mb-6 text-sm uppercase tracking-widest">Our Services</h4>
            <ul className="space-y-3 text-sm text-slate-200">
              <li className="hover:text-[#d4af37] transition-colors duration-300 cursor-pointer">Complete Home Construction</li>
              <li className="hover:text-[#d4af37] transition-colors duration-300 cursor-pointer">Architecture & Design</li>
              <li className="hover:text-[#d4af37] transition-colors duration-300 cursor-pointer">Interior Finishing</li>
              <li className="hover:text-[#d4af37] transition-colors duration-300 cursor-pointer">Project Management</li>
              <li className="hover:text-[#d4af37] transition-colors duration-300 cursor-pointer">Quality Assurance</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#d4af37] mb-6 text-sm uppercase tracking-widest">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#d4af37] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-slate-200">+91 7470404685</p>
                  <p className="text-xs text-slate-400">Mon-Sat, 9AM-7PM</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#d4af37] mt-0.5 flex-shrink-0" />
                <span className="text-slate-200">prakhart819@gmail.com</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#d4af37] mt-0.5 flex-shrink-0" />
                <span className="text-slate-200">Indore, Madhya Pradesh</span>
              </li>
            </ul>
            <div className="mt-6">
              <Link href="/partner-signup">
                <span className="inline-block px-4 py-2 bg-[#d4af37] text-[#2d5a4a] text-sm font-semibold rounded-lg hover:bg-[#e5c158] transition-colors cursor-pointer">
                  Become a Partner
                </span>
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-300">
              © {new Date().getFullYear()} Nesthome. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-slate-400">
              <Link href="/contact">
                <span className="hover:text-[#d4af37] cursor-pointer transition-colors">Contact Us</span>
              </Link>
              <Link href="/partner-signup">
                <span className="hover:text-[#d4af37] cursor-pointer transition-colors">Partner Login</span>
              </Link>
              <Link href="/admin">
                <span className="hover:text-[#d4af37] cursor-pointer transition-colors text-xs">Admin</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
