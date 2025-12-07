import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle, Gift, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function ExitIntentPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasShown, setHasShown] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", mobile: "", email: "" });
  const { toast } = useToast();

  useEffect(() => {
    const alreadyShown = localStorage.getItem("nesthome_exit_popup_shown");
    if (alreadyShown) {
      setHasShown(true);
      return;
    }

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShown) {
        setIsOpen(true);
        setHasShown(true);
        localStorage.setItem("nesthome_exit_popup_shown", "true");
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, [hasShown]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.mobile) {
      toast({
        title: "Please fill required fields",
        description: "Name and mobile number are required.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          mobile: formData.mobile,
          city: "Indore",
          plotSize: "Not specified",
          budget: "Not specified",
          projectType: "Site Checklist Request",
          startMonth: "Not specified",
          notes: `Exit popup lead - Email: ${formData.email || "Not provided"}`,
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
        toast({
          title: "Checklist on its way!",
          description: "We'll send the site checklist to your WhatsApp shortly.",
        });
      } else {
        throw new Error("Failed to submit");
      }
    } catch (error) {
      toast({
        title: "Something went wrong",
        description: "Please try again or call us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-md mx-4 rounded-2xl">
        {!isSubmitted ? (
          <>
            <DialogHeader className="text-center pb-2">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#d4af37]/10 flex items-center justify-center">
                <Gift className="w-8 h-8 text-[#d4af37]" />
              </div>
              <DialogTitle className="text-xl font-display text-[#2d5a4a]">
                Before you go...
              </DialogTitle>
              <DialogDescription className="text-gray-600 mt-2">
                Get a <span className="font-semibold text-[#2d5a4a]">FREE Site Checklist</span> for your plot — things to verify before you start construction.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="exit-name" className="text-sm font-medium text-gray-700">
                  Your Name *
                </Label>
                <Input
                  id="exit-name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="h-11"
                  data-testid="exit-popup-name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="exit-mobile" className="text-sm font-medium text-gray-700">
                  WhatsApp Number *
                </Label>
                <Input
                  id="exit-mobile"
                  placeholder="Enter 10-digit mobile number"
                  value={formData.mobile}
                  onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                  className="h-11"
                  data-testid="exit-popup-mobile"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="exit-email" className="text-sm font-medium text-gray-700">
                  Email (Optional)
                </Label>
                <Input
                  id="exit-email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="h-11"
                  data-testid="exit-popup-email"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-12 bg-[#2d5a4a] hover:bg-[#1f4a3a] text-white font-bold"
                data-testid="exit-popup-submit"
              >
                {isSubmitting ? "Sending..." : "Send Me the Checklist"}
              </Button>

              <p className="text-xs text-center text-gray-500">
                We respect your privacy. No spam, ever.
              </p>
            </form>
          </>
        ) : (
          <div className="text-center py-6">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <DialogTitle className="text-xl font-display text-[#2d5a4a] mb-2">
              Checklist on its way!
            </DialogTitle>
            <DialogDescription className="text-gray-600">
              We'll send the site checklist to your WhatsApp within 24 hours. Our team may also call to help you further.
            </DialogDescription>
            <Button
              onClick={() => setIsOpen(false)}
              className="mt-6 bg-[#2d5a4a] hover:bg-[#1f4a3a]"
            >
              Continue Browsing
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
