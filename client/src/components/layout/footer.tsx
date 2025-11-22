import { Link } from "wouter";
import { NAV_LINKS } from "@/lib/constants";
import logo from "@assets/2025-08-31 15.57.41_1763665942192.jpg";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200">
      <div className="container px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <img src={logo} alt="Nesthome Logo" className="h-16 w-auto object-contain mb-2 rounded-md" />
            <p className="text-sm text-slate-400">
              Building your dream home with transparency and trust. 
              Available in Indore and expanding soon.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span className="hover:text-white transition-colors cursor-pointer">{link.label}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/partner-signup">
                  <span className="hover:text-white transition-colors cursor-pointer">Partner Login</span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>Architecture & Design</li>
              <li>Construction</li>
              <li>Project Monitoring</li>
              <li>Material Procurement</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>+91 98765 43210</li>
              <li>hello@nesthome.in</li>
              <li>
                <a href="https://wa.me/919876543210" className="inline-flex items-center gap-2 text-green-400 hover:text-green-300">
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 text-center md:text-left">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-slate-500">
              © {new Date().getFullYear()} Nesthome. All rights reserved. 
              <Link href="/admin">
                <span className="text-slate-600 hover:text-slate-400 transition-colors ml-2 text-[10px] cursor-pointer">[admin]</span>
              </Link>
            </p>
            <p className="text-xs text-slate-500 max-w-md text-center md:text-right">
              Trust Note: Nesthome does not publicly display contractor details. All projects are delivered through our verified and managed partner network.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
