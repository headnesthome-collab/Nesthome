import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { saveLead } from "@/lib/firebase";
import { Loader2, ArrowRight, CheckCircle } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  mobile: z.string().regex(/^[6-9]\d{9}$/, "Enter valid 10-digit mobile"),
  city: z.string().min(1, "Select your city"),
  plotSize: z.string().min(1, "Enter plot size"),
});

const CITIES = [
  "Indore",
  "Other",
];

export function HeroLeadForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      mobile: "",
      city: "",
      plotSize: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);

    try {
      const leadData = {
        name: String(values.name),
        mobile: String(values.mobile),
        city: String(values.city),
        plotSize: String(values.plotSize),
        budget: "Not specified",
        projectType: "New Construction",
        startMonth: "Not specified",
        notes: "Submitted via Hero Form",
      };

      const newLead = {
        ...leadData,
        id: crypto.randomUUID(),
        submittedAt: new Date().toISOString(),
        status: "New",
      };

      const existingLeads = JSON.parse(
        localStorage.getItem("nesthome_leads") || "[]"
      );
      const updatedLeads = [newLead, ...existingLeads];
      localStorage.setItem("nesthome_leads", JSON.stringify(updatedLeads));

      fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newLead),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.googleSheetsSynced) {
            console.log("Lead synced to Google Sheets");
          }
        })
        .catch((err) => console.warn("Backend sync warning:", err));

      try {
        const firebasePromise = saveLead(leadData);
        const timeoutPromise = new Promise((_, reject) =>
          setTimeout(() => reject(new Error("Firebase timeout")), 3000)
        );
        await Promise.race([firebasePromise, timeoutPromise]);
      } catch (firebaseError) {
        console.warn("Firebase sync failed (data saved locally):", firebaseError);
      }

      setIsSubmitting(false);
      setIsSuccess(true);
      form.reset();

      toast({
        title: "Thank you!",
        description: "You're one step closer — we'll contact you shortly.",
      });
    } catch (error) {
      console.error("Submit error:", error);
      setIsSubmitting(false);
      toast({ title: "Error submitting", variant: "destructive" });
    }
  }

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="bg-white rounded-xl sm:rounded-2xl shadow-2xl p-5 sm:p-6 md:p-8 w-full max-w-[340px] sm:max-w-md text-center mx-auto"
        data-testid="hero-form-success"
      >
        <div className="mb-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-xl md:text-2xl font-bold text-[#2d5a4a] font-display">
            Thank You!
          </h3>
          <p className="text-gray-600 mt-2">
            Thank you for reaching out. You're one step closer — we'll contact you shortly.
          </p>
        </div>
        <Button
          onClick={() => setIsSuccess(false)}
          variant="outline"
          className="mt-4 border-[#2d5a4a] text-[#2d5a4a] hover:bg-[#2d5a4a] hover:text-white"
          data-testid="hero-form-submit-another"
        >
          Submit Another Enquiry
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="bg-white rounded-xl sm:rounded-2xl shadow-2xl p-5 sm:p-6 md:p-8 w-full max-w-[340px] sm:max-w-md mx-auto"
    >
      <div className="text-center mb-4 sm:mb-6">
        <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-[#2d5a4a] font-display">
          Talk to Our Expert
        </h3>
        <p className="text-gray-500 text-xs sm:text-sm mt-1">
          Get free consultation for your dream home
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3 sm:space-y-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    placeholder="Your Name *"
                    className="h-11 sm:h-12 text-base border-gray-200 focus:border-[#2d5a4a] focus:ring-[#2d5a4a]"
                    data-testid="hero-input-name"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="mobile"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
                      +91
                    </span>
                    <Input
                      placeholder="Mobile Number *"
                      className="h-11 sm:h-12 pl-12 text-base border-gray-200 focus:border-[#2d5a4a] focus:ring-[#2d5a4a]"
                      data-testid="hero-input-mobile"
                      maxLength={10}
                      {...field}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="city"
            render={({ field }) => (
              <FormItem>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger 
                      className="h-11 sm:h-12 text-base border-gray-200 focus:border-[#2d5a4a] focus:ring-[#2d5a4a]"
                      data-testid="hero-select-city"
                    >
                      <SelectValue placeholder="Select City *" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {CITIES.map((city) => (
                      <SelectItem key={city} value={city}>
                        {city}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="plotSize"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    placeholder="Plot Size (sq.ft) *"
                    className="h-11 sm:h-12 text-base border-gray-200 focus:border-[#2d5a4a] focus:ring-[#2d5a4a]"
                    data-testid="hero-input-plotsize"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-12 sm:h-14 text-base sm:text-lg font-bold bg-gradient-to-r from-[#d4af37] to-[#e5c158] hover:from-[#e5c158] hover:to-[#d4af37] text-[#1a3830] shadow-lg transition-all duration-300 rounded-xl"
            data-testid="hero-submit-button"
          >
            {isSubmitting ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                Book Free Consultation
                <ArrowRight className="ml-2 w-5 h-5" />
              </>
            )}
          </Button>

          <p className="text-xs text-gray-400 text-center mt-3">
            By submitting, you agree to our{" "}
            <a href="/privacy-policy" className="text-[#2d5a4a] hover:underline">Privacy Policy</a>
          </p>
        </form>
      </Form>
    </motion.div>
  );
}
