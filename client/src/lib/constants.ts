import { 
  ShieldCheck, 
  FileCheck, 
  IndianRupee, 
  UserCheck, 
  HardHat, 
  PencilRuler, 
  Truck, 
  Scale,
  Clock,
  CheckCircle2,
  Smartphone,
  ClipboardCheck,
  FileText,
  Users,
  Headphones
} from "lucide-react";

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const SERVICES = [
  {
    title: "Architecture & Design",
    description: "Custom home designs, 3D modeling, and structural planning tailored to your plot.",
    icon: PencilRuler,
  },
  {
    title: "Full Home Construction",
    description: "End-to-end construction with material procurement and workforce management.",
    icon: HardHat,
  },
  {
    title: "Material Procurement",
    description: "Sourcing high-quality materials at transparent prices directly from manufacturers.",
    icon: Truck,
  },
  {
    title: "Legal & Approvals",
    description: "Handling all municipal approvals, paperworks, and legal compliances.",
    icon: Scale,
  },
];

export const VALUE_PILLARS = [
  {
    title: "Verified Professionals",
    description: "Only trusted, background-checked contractors & architects.",
    icon: UserCheck,
  },
  {
    title: "Milestone-Based Payments",
    description: "Pay safely as work progresses.",
    icon: IndianRupee,
  },
  {
    title: "Real-Time Tracking",
    description: "Daily updates, photos, and timeline transparency.",
    icon: Smartphone,
  },
  {
    title: "Quality Checks",
    description: "Stage-wise inspections for assured build quality.",
    icon: ClipboardCheck,
  },
  {
    title: "Transparent Pricing",
    description: "Clear budgets, no hidden charges.",
    icon: FileText,
  },
  {
    title: "Personalized Builder Match",
    description: "Get the right team based on your needs.",
    icon: Users,
  },
  {
    title: "End-to-End Support",
    description: "From planning to handover, everything in one platform.",
    icon: Headphones,
  },
];

export const PROCESS_STEPS = [
  {
    step: 1,
    title: "Share Plot Details",
    description: "Tell us about your plot location, size, and your dream home requirements.",
  },
  {
    step: 2,
    title: "Get Transparent Estimate",
    description: "Receive a detailed cost breakdown and project timeline within 48 hours.",
  },
  {
    step: 3,
    title: "Sign & Start",
    description: "Approve the design and contract to kickstart the construction.",
  },
  {
    step: 4,
    title: "Track & Handover",
    description: "Monitor progress online and move into your quality-assured home.",
  },
];

export const WHY_CHOOSE_US = [
  { title: "No hidden costs or last-minute surprises", icon: CheckCircle2 },
  { title: "Milestone-based payment structure", icon: CheckCircle2 },
  { title: "Full project tracking via digital updates", icon: CheckCircle2 },
  { title: "Verified workforce and quality checks", icon: CheckCircle2 },
];

export const PROJECT_SNIPPETS = [
  {
    id: 1,
    title: "Modern Villa in Indore",
    description: "3BHK | 2400 sq.ft | Delivered in 11 Months",
    image: "modern_finished_home_exterior_for_hero_section.png" // Placeholder ref
  },
  {
    id: 2,
    title: "Contemporary Duplex",
    description: "4BHK | 3200 sq.ft | Delivered in 14 Months",
    image: "completed_villa_exterior_for_portfolio.png" // Placeholder ref
  },
  {
    id: 3,
    title: "Luxury Interior Finish",
    description: "Interior Project | Premium Materials",
    image: "modern_living_room_interior_for_project_snippet.png" // Placeholder ref
  }
];
