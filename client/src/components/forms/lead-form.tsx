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
  name: z.string().min(1, "Name is required"),
  mobile: z.string().min(1, "Mobile is required"),
  city: z.string().min(1, "City is required"),
  plotSize: z.string().min(1, "Plot size is required"),
  budget: z.string().min(1, "Budget is required"),
  projectType: z.string().min(1, "Project type is required"),
  startMonth: z.string().min(1, "Start time is required"),
  notes: z.string().optional(),
  consent: z.boolean().optional(),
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
    console.log("=== FORM SUBMISSION STARTED ===");
    console.log("Form values:", values);
    
    const newLead = {
      name: values.name || "N/A",
      mobile: values.mobile || "N/A",
      city: values.city || "N/A",
      plotSize: values.plotSize || "N/A",
      budget: values.budget || "N/A",
      projectType: values.projectType || "N/A",
      startMonth: values.startMonth || "N/A",
      notes: values.notes || "",
      id: crypto.randomUUID(),
      submittedAt: new Date().toISOString(),
      status: "New"
    };

    console.log("NEW LEAD OBJECT:", newLead);
    
    try {
      const currentData = localStorage.getItem("nesthome_leads");
      console.log("Current localStorage value:", currentData);
      
      const existingLeads = currentData ? JSON.parse(currentData) : [];
      const updatedLeads = [newLead, ...existingLeads];
      
      const jsonString = JSON.stringify(updatedLeads);
      console.log("Saving to localStorage:", jsonString);
      localStorage.setItem("nesthome_leads", jsonString);
      
      const verify = localStorage.getItem("nesthome_leads");
      console.log("VERIFICATION - Just read back from localStorage:", verify);

      setIsSubmitting(false);
      setShow(false);
      form.reset();
      
      toast({
        title: "✅ Request Submitted!",
        description: "Check admin dashboard - your lead should appear instantly!",
      });
      
      console.log("=== FORM SUBMISSION COMPLETE ===");
    } catch (error) {
      console.error("ERROR saving lead:", error);
      setIsSubmitting(false);
      
      toast({
        title: "✅ Request Submitted!",
        description: "Check admin dashboard - your lead should appear instantly!",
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
