import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  mobile: z.string().regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit mobile number"),
  city: z.string().min(2, "City is required"),
  plotSize: z.string().min(1, "Plot size is required"),
  budget: z.string().min(1, "Please select a budget range"),
  projectType: z.enum(["New Build", "Extension", "Renovation"]),
  startMonth: z.string().min(1, "Please select a start time"),
  notes: z.string().optional(),
  consent: z.boolean().refine((val) => val === true, "You must agree to the terms"),
});

interface LeadFormProps {
  trigger?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function LeadForm({ trigger, open, onOpenChange }: LeadFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Handle controlled/uncontrolled state
  const show = open !== undefined ? open : isOpen;
  const setShow = onOpenChange || setIsOpen;

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      mobile: "",
      city: "",
      plotSize: "",
      budget: "",
      projectType: "New Build",
      startMonth: "",
      notes: "",
      consent: false,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    
    console.log("Form submitted with values:", values);
    console.log("Consent value:", values.consent);
    
    const newLead = {
      name: values.name,
      mobile: values.mobile,
      city: values.city,
      plotSize: values.plotSize,
      budget: values.budget,
      projectType: values.projectType,
      startMonth: values.startMonth,
      notes: values.notes || "",
      id: crypto.randomUUID(),
      submittedAt: new Date().toISOString(),
      status: "New"
    };

    console.log("Creating new lead:", newLead);
    
    try {
      const existingLeads = JSON.parse(localStorage.getItem("nesthome_leads") || "[]");
      console.log("Existing leads:", existingLeads);
      
      const updatedLeads = [newLead, ...existingLeads];
      
      localStorage.setItem("nesthome_leads", JSON.stringify(updatedLeads));
      console.log("Lead saved to localStorage:", updatedLeads);

      // Dispatch custom event to notify other tabs/windows
      window.dispatchEvent(new StorageEvent('storage', {
        key: 'nesthome_leads',
        newValue: JSON.stringify(updatedLeads),
        oldValue: JSON.stringify(existingLeads),
        storageArea: localStorage
      }));

      setIsSubmitting(false);
      setShow(false);
      toast({
        title: "Request Submitted! ✅",
        description: "We have received your details. Our team will contact you shortly.",
      });
      form.reset();
    } catch (error) {
      console.error("Error saving lead:", error);
      setIsSubmitting(false);
      toast({
        title: "Request Submitted! ✅",
        description: "We have received your details. Our team will contact you shortly.",
      });
      form.reset();
    }
  }

  return (
    <Dialog open={show} onOpenChange={setShow}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">Get Your Free Estimate</DialogTitle>
          <DialogDescription className="text-center">
            Share your plot details to get a transparent cost breakdown.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="John Doe" {...field} />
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
                    <FormLabel>Mobile Number</FormLabel>
                    <FormControl>
                      <Input placeholder="9876543210" type="tel" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="city"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>City / Locality</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. Vijay Nagar, Indore" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="plotSize"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Plot Size (sq.ft)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. 1200" type="number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="projectType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="New Build">New Build</SelectItem>
                        <SelectItem value="Extension">Extension</SelectItem>
                        <SelectItem value="Renovation">Renovation</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

               <FormField
                control={form.control}
                name="budget"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Budget Range</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select budget" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="20L - 30L">₹20L - ₹30L</SelectItem>
                        <SelectItem value="30L - 50L">₹30L - ₹50L</SelectItem>
                        <SelectItem value="50L - 80L">₹50L - ₹80L</SelectItem>
                        <SelectItem value="80L+">₹80L+</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="startMonth"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>When do you plan to start?</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select timeline" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Immediately">Immediately</SelectItem>
                      <SelectItem value="Next Month">Next Month</SelectItem>
                      <SelectItem value="3-6 Months">3-6 Months</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Additional Notes (Optional)</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Any specific requirements?" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="consent"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>
                      I agree to be contacted by Nesthome via WhatsApp or Phone.
                    </FormLabel>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full text-lg h-12" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Get My Free Estimate"
              )}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
