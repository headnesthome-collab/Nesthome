import { Phone, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LeadForm } from "@/components/forms/lead-form";

export function MobileCTABar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white border-t border-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.1)] p-3 safe-area-bottom">
      <div className="flex gap-3 max-w-lg mx-auto">
        <LeadForm trigger={
          <Button 
            className="flex-1 h-12 bg-[#d4af37] hover:bg-[#c9a030] text-[#1a3830] font-bold text-sm shadow-md"
            data-testid="mobile-cta-quote"
          >
            <FileText className="w-4 h-4 mr-2" />
            Get Free Quote
          </Button>
        } />
        <a href="tel:+917470404685" className="flex-1">
          <Button 
            variant="outline"
            className="w-full h-12 border-[#2d5a4a] text-[#2d5a4a] hover:bg-[#2d5a4a] hover:text-white font-bold text-sm"
            data-testid="mobile-cta-call"
          >
            <Phone className="w-4 h-4 mr-2" />
            Call Now
          </Button>
        </a>
      </div>
    </div>
  );
}
