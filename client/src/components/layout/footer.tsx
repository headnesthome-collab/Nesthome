import { Link } from "wouter";
import { NAV_LINKS } from "@/lib/constants";
import logo from "@assets/2025-08-31 15.57.41_1763665942192.jpg";

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#1f3a2c] to-[#0f1a16] text-slate-200 border-t border-[#d4af37]/20">
      <div className="container px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <img src={logo} alt="Nesthome Logo" className="h-16 w-auto object-contain mb-4 rounded-lg shadow-lg" />
            <p className="text-sm text-slate-300 leading-relaxed font-light">
              Premium home construction with transparency, trust, and excellence. 
              Available in Indore and expanding to premium markets.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6 text-sm uppercase tracking-widest text-[#d4af37]">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span className="text-slate-300 hover:text-[#d4af37] transition-colors cursor-pointer duration-300">{link.label}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/partner-signup">
                  <span className="text-slate-300 hover:text-[#d4af37] transition-colors cursor-pointer duration-300">Partner Login</span>
                </Link>
              </li>
              <li>
                <Link href="/admin">
                  <span className="text-slate-400 hover:text-[#d4af37] transition-colors cursor-pointer duration-300 text-xs">Admin Access</span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6 text-sm uppercase tracking-widest text-[#d4af37]">Services</h4>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="hover:text-[#d4af37] transition-colors duration-300 cursor-pointer">Architecture & Design</li>
              <li className="hover:text-[#d4af37] transition-colors duration-300 cursor-pointer">Premium Construction</li>
              <li className="hover:text-[#d4af37] transition-colors duration-300 cursor-pointer">Project Monitoring</li>
              <li className="hover:text-[#d4af37] transition-colors duration-300 cursor-pointer">Material Procurement</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6 text-sm uppercase tracking-widest text-[#d4af37]">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="text-slate-300">+91 7470404685</li>
              <li className="text-slate-300">prakhart819@gmail.com</li>
              <li>
                <a href="https://wa.me/917470404685" className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 transition-colors duration-300">
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700/50 mt-12 pt-8 text-center md:text-left">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-slate-400">
              © {new Date().getFullYear()} Nesthome. All rights reserved.
            </p>
            <p className="text-xs text-slate-400 max-w-md text-center md:text-right">
              Trust Note: Nesthome operates with verified partner network. Premium quality assured.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
