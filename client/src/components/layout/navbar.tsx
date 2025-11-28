import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { NAV_LINKS } from "@/lib/constants";
import { Menu } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import logo from "@assets/2025-08-31 15.57.41_1763665942192.jpg";
import { LeadForm } from "@/components/forms/lead-form";

export function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isLeadFormOpen, setIsLeadFormOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-2">
          <Link href="/">
            <span className="flex items-center gap-2 font-display text-xl font-bold tracking-tighter text-primary cursor-pointer">
              <img src={logo} alt="Nesthome Logo" className="h-10 md:h-12 w-auto object-contain" />
            </span>
          </Link>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href}>
              <span
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary cursor-pointer",
                  location === link.href
                    ? "text-primary"
                    : "text-muted-foreground"
                )}
              >
                {link.label}
              </span>
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Link href="/investors">
            <Button variant="outline" size="sm" className="border-[#2d5a4a] text-[#2d5a4a] hover:bg-[#2d5a4a] hover:text-white">
              For Investors
            </Button>
          </Link>
          <Link href="/partner-signup">
            <Button variant="ghost" size="sm">
              Partner with us
            </Button>
          </Link>
          <Button size="sm" onClick={() => setIsLeadFormOpen(true)}>Get My Estimate</Button>
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col gap-6 pt-10">
                <Link href="/">
                  <span className="flex items-center gap-2 font-display text-xl font-bold text-primary cursor-pointer" onClick={() => setIsOpen(false)}>
                    <img src={logo} alt="Nesthome Logo" className="h-10 w-auto object-contain" />
                  </span>
                </Link>
                <div className="flex flex-col gap-4">
                  {NAV_LINKS.map((link) => (
                    <Link key={link.href} href={link.href}>
                      <span
                        className={cn(
                          "text-lg font-medium transition-colors hover:text-primary cursor-pointer",
                          location === link.href
                            ? "text-primary"
                            : "text-muted-foreground"
                        )}
                        onClick={() => setIsOpen(false)}
                      >
                        {link.label}
                      </span>
                    </Link>
                  ))}
                  <Link href="/partner-signup">
                    <span className="text-lg font-medium text-muted-foreground hover:text-primary cursor-pointer" onClick={() => setIsOpen(false)}>
                      Partner with us
                    </span>
                  </Link>
                  <Link href="/investors">
                    <span className="text-lg font-medium text-[#2d5a4a] hover:text-primary cursor-pointer" onClick={() => setIsOpen(false)}>
                      For Investors
                    </span>
                  </Link>
                </div>
                <Button 
                  className="mt-4" 
                  onClick={() => {
                    setIsOpen(false);
                    setIsLeadFormOpen(true);
                  }}
                >
                  Get My Estimate
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      <LeadForm open={isLeadFormOpen} onOpenChange={setIsLeadFormOpen} />
    </nav>
  );
}
