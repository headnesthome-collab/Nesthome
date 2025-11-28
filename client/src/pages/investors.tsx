import { SEO } from "@/components/seo";
import { Button } from "@/components/ui/button";
import { TrendingUp, Target, DollarSign, Users, BarChart3, PieChart } from "lucide-react";
import { LineChart, Line, BarChart, Bar, PieChart as RechartsPI, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const revenueProjection = [
  { month: "Month 1", leads: 15, revenue: 150000 },
  { month: "Month 3", leads: 45, revenue: 450000 },
  { month: "Month 6", leads: 120, revenue: 1200000 },
  { month: "Month 9", leads: 210, revenue: 2100000 },
  { month: "Month 12", leads: 360, revenue: 3600000 },
  { month: "Month 18", leads: 600, revenue: 6000000 },
];

const marketBreakdown = [
  { name: "Individual Homeowners (60%)", value: 60 },
  { name: "NRI Investors (25%)", value: 25 },
  { name: "Real Estate Developers (15%)", value: 15 },
];

const conversionMetrics = [
  { stage: "Website Visits", value: 1000, color: "#2d5a4a" },
  { stage: "Form Submissions", value: 150, color: "#d4af37" },
  { stage: "Qualified Leads", value: 50, color: "#1f3a2c" },
  { stage: "Conversions", value: 15, color: "#8b6f47" },
];

export default function Investors() {
  return (
    <div className="min-h-screen bg-white">
      <SEO 
        title="Investor Metrics | Nesthome" 
        description="Nesthome business opportunity: Market size, lead generation economics, and revenue projections for Indore construction market."
      />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#2d5a4a] to-[#1f3a2c] text-white py-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Investment Opportunity</h1>
          <p className="text-xl text-slate-200 max-w-3xl mx-auto">
            Nesthome: Disrupting India's ₹15+ Lakh Crore home construction market with a scalable lead generation and project management platform.
          </p>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          <div className="bg-gradient-to-br from-[#2d5a4a] to-[#1f3a2c] text-white p-8 rounded-2xl" data-testid="metric-market-indore">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-slate-300 text-sm mb-2">Indore Market Size</p>
                <h3 className="text-4xl font-bold">₹45,000 Cr</h3>
              </div>
              <Target className="w-8 h-8 text-[#d4af37]" />
            </div>
            <p className="text-slate-400 text-sm">Annual home construction market</p>
          </div>

          <div className="bg-gradient-to-br from-[#d4af37] to-[#c9a135] text-[#2d5a4a] p-8 rounded-2xl" data-testid="metric-average-lead">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-[#2d5a4a] text-sm mb-2 opacity-80">Avg Lead Value</p>
                <h3 className="text-4xl font-bold">₹10,000</h3>
              </div>
              <DollarSign className="w-8 h-8" />
            </div>
            <p className="text-[#2d5a4a] text-sm opacity-75">Per qualified lead</p>
          </div>

          <div className="bg-gradient-to-br from-[#2d5a4a] to-[#1f3a2c] text-white p-8 rounded-2xl" data-testid="metric-target-leads">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-slate-300 text-sm mb-2">Year 1 Target</p>
                <h3 className="text-4xl font-bold">360</h3>
              </div>
              <Users className="w-8 h-8 text-[#d4af37]" />
            </div>
            <p className="text-slate-400 text-sm">Qualified leads/year</p>
          </div>

          <div className="bg-gradient-to-br from-[#d4af37] to-[#c9a135] text-[#2d5a4a] p-8 rounded-2xl" data-testid="metric-year1-revenue">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-[#2d5a4a] text-sm mb-2 opacity-80">Year 1 Revenue</p>
                <h3 className="text-4xl font-bold">₹36 Lakh</h3>
              </div>
              <TrendingUp className="w-8 h-8" />
            </div>
            <p className="text-[#2d5a4a] text-sm opacity-75">Conservative projection</p>
          </div>
        </div>

        {/* Revenue Projection Chart */}
        <div className="bg-slate-50 rounded-2xl p-8 mb-16 border border-slate-200">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Revenue Projection (18 Months)</h2>
          <p className="text-slate-600 mb-8">Conservative scaling with 20% MoM growth</p>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={revenueProjection}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis yAxisId="left" label={{ value: 'Revenue (₹)', angle: -90, position: 'insideLeft' }} />
              <YAxis yAxisId="right" orientation="right" label={{ value: 'Leads', angle: 90, position: 'insideRight' }} />
              <Tooltip />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="revenue" stroke="#d4af37" strokeWidth={3} name="Revenue (₹)" />
              <Line yAxisId="right" type="monotone" dataKey="leads" stroke="#2d5a4a" strokeWidth={3} name="Leads" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Conversion Funnel */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <BarChart3 className="w-6 h-6 text-[#2d5a4a]" />
              Conversion Funnel
            </h2>
            <div className="space-y-4">
              {conversionMetrics.map((metric, idx) => (
                <div key={idx} data-testid={`funnel-${metric.stage}`}>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold text-slate-900">{metric.stage}</span>
                    <span className="text-slate-600">{metric.value}</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-3">
                    <div
                      className="h-3 rounded-full transition-all"
                      style={{
                        width: `${(metric.value / 1000) * 100}%`,
                        backgroundColor: metric.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Market Breakdown */}
          <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <PieChart className="w-6 h-6 text-[#2d5a4a]" />
              Target Market Breakdown
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsPI>
                <Pie data={marketBreakdown} cx="50%" cy="50%" labelLine={false} label={({ name, value }) => `${name}`} outerRadius={100} fill="#8884d8" dataKey="value">
                  {marketBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={["#2d5a4a", "#d4af37", "#8b6f47"][index]} />
                  ))}
                </Pie>
              </RechartsPI>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Business Model */}
        <div className="bg-gradient-to-r from-[#2d5a4a] to-[#1f3a2c] rounded-2xl p-12 text-white mb-16">
          <h2 className="text-3xl font-bold mb-8">Revenue Model</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-3 text-[#d4af37]">Primary: Lead Generation</h3>
              <p className="text-slate-200 mb-4">₹10,000 per qualified lead from homeowners, NRIs, and builders</p>
              <div className="bg-white/10 p-4 rounded-lg">
                <p className="text-sm">Year 1: 360 leads = ₹36 Lakhs</p>
                <p className="text-sm">Year 2: 1,200 leads = ₹1.2 Crores</p>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3 text-[#d4af37]">Secondary: Platform Fees</h3>
              <p className="text-slate-200 mb-4">2-3% commission on successful project completions</p>
              <div className="bg-white/10 p-4 rounded-lg">
                <p className="text-sm">Avg project: ₹50 Lakhs</p>
                <p className="text-sm">2.5% = ₹1.25 Lakhs per project</p>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3 text-[#d4af37]">Tertiary: Builder Network</h3>
              <p className="text-slate-200 mb-4">Premium builder membership & featured listings</p>
              <div className="bg-white/10 p-4 rounded-lg">
                <p className="text-sm">₹50K-₹2L per builder/year</p>
                <p className="text-sm">Scalable B2B revenue</p>
              </div>
            </div>
          </div>
        </div>

        {/* Competitive Advantages */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-slate-50 rounded-2xl p-8 border-2 border-[#2d5a4a]">
            <h3 className="text-2xl font-bold text-[#2d5a4a] mb-6">Why Nesthome Wins</h3>
            <ul className="space-y-4">
              <li className="flex gap-3" data-testid="advantage-local">
                <span className="text-[#d4af37] font-bold">✓</span>
                <span className="text-slate-700"><strong>Local Market Expertise:</strong> Deep understanding of Indore construction market</span>
              </li>
              <li className="flex gap-3" data-testid="advantage-verified">
                <span className="text-[#d4af37] font-bold">✓</span>
                <span className="text-slate-700"><strong>Verified Network:</strong> Pre-vetted builders and architects (not public listing)</span>
              </li>
              <li className="flex gap-3" data-testid="advantage-transparent">
                <span className="text-[#d4af37] font-bold">✓</span>
                <span className="text-slate-700"><strong>Transparent Process:</strong> Clear pricing, milestone payments, real-time tracking</span>
              </li>
              <li className="flex gap-3" data-testid="advantage-scalable">
                <span className="text-[#d4af37] font-bold">✓</span>
                <span className="text-slate-700"><strong>Scalable Tech:</strong> Cloud-based platform, Firebase backend, mobile-ready</span>
              </li>
            </ul>
          </div>

          <div className="bg-slate-50 rounded-2xl p-8 border-2 border-[#d4af37]">
            <h3 className="text-2xl font-bold text-[#2d5a4a] mb-6">Growth Strategy</h3>
            <ul className="space-y-4">
              <li className="flex gap-3" data-testid="growth-phase1">
                <span className="text-[#2d5a4a] font-bold">1.</span>
                <span className="text-slate-700"><strong>Phase 1 (Months 1-3):</strong> Capture 50 leads, establish case studies</span>
              </li>
              <li className="flex gap-3" data-testid="growth-phase2">
                <span className="text-[#2d5a4a] font-bold">2.</span>
                <span className="text-slate-700"><strong>Phase 2 (Months 4-9):</strong> Build builder network, launch builder app</span>
              </li>
              <li className="flex gap-3" data-testid="growth-phase3">
                <span className="text-[#2d5a4a] font-bold">3.</span>
                <span className="text-slate-700"><strong>Phase 3 (Months 10-18):</strong> Expand to other Tier-2 cities in India</span>
              </li>
              <li className="flex gap-3" data-testid="growth-phase4">
                <span className="text-[#2d5a4a] font-bold">4.</span>
                <span className="text-slate-700"><strong>Phase 4 (Year 2+):</strong> Build vertical integration with material supply</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Ask */}
        <div className="bg-gradient-to-r from-[#d4af37] to-[#c9a135] rounded-2xl p-12 text-[#2d5a4a] text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">The Investment Ask</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            ₹50 Lakhs seed funding for market expansion, builder network development, and team scaling.
          </p>
          <div className="bg-white/30 rounded-xl p-6 inline-block mb-8">
            <p className="text-sm font-semibold mb-2">Expected Use of Funds:</p>
            <ul className="text-sm space-y-1">
              <li>40% - Digital Marketing & Lead Acquisition</li>
              <li>30% - Team (Operations & Builder Relations)</li>
              <li>20% - Technology & Infrastructure</li>
              <li>10% - Working Capital</li>
            </ul>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mb-16">
          <h3 className="text-2xl font-bold text-slate-900 mb-4">Ready to Invest?</h3>
          <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
            Let's discuss how Nesthome is revolutionizing the home construction industry in India.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:prakhart819@gmail.com" className="inline-block">
              <Button 
                size="lg" 
                className="px-8 py-6 text-lg h-auto bg-[#2d5a4a] hover:bg-[#1f3a2c]"
                data-testid="button-contact-investors"
              >
                Schedule Meeting
              </Button>
            </a>
            <a href="tel:+917470404685" className="inline-block">
              <Button 
                size="lg" 
                className="px-8 py-6 text-lg h-auto bg-[#d4af37] text-[#2d5a4a] hover:bg-[#e5c158]"
                data-testid="button-call-investors"
              >
                Call Now: +91 7470404685
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
