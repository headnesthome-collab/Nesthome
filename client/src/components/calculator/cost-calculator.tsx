import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calculator, Home, Building2, Sparkles } from "lucide-react";

interface CostEstimate {
  totalCost: number;
  minCost: number;
  maxCost: number;
  builtUpArea: number;
  costPerSqft: number;
}

const CONSTRUCTION_RATES = {
  standard: { min: 1400, max: 1800, label: "Standard", description: "Quality construction with standard finishes" },
  premium: { min: 1800, max: 2500, label: "Premium", description: "Premium materials & modern finishes" },
  luxury: { min: 2500, max: 3500, label: "Luxury", description: "Top-tier materials & designer finishes" }
};

const FLOOR_MULTIPLIERS: Record<string, number> = {
  "G": 1,
  "G+1": 1.85,
  "G+2": 2.7,
  "G+3": 3.5
};

export function CostCalculator({ onGetQuote }: { onGetQuote?: (data: { plotSize: string; floors: string; quality: string; estimate: string }) => void }) {
  const [plotSize, setPlotSize] = useState("");
  const [floors, setFloors] = useState("");
  const [quality, setQuality] = useState("");
  const [estimate, setEstimate] = useState<CostEstimate | null>(null);
  const [showResult, setShowResult] = useState(false);

  const calculateCost = () => {
    if (!plotSize || !floors || !quality) return;

    const plotSqft = parseInt(plotSize);
    const floorMultiplier = FLOOR_MULTIPLIERS[floors] || 1;
    const rates = CONSTRUCTION_RATES[quality as keyof typeof CONSTRUCTION_RATES];

    const builtUpArea = Math.round(plotSqft * floorMultiplier * 0.7);
    const minCost = builtUpArea * rates.min;
    const maxCost = builtUpArea * rates.max;
    const avgCost = (minCost + maxCost) / 2;

    setEstimate({
      totalCost: avgCost,
      minCost,
      maxCost,
      builtUpArea,
      costPerSqft: (rates.min + rates.max) / 2
    });
    setShowResult(true);
  };

  const formatCurrency = (amount: number) => {
    if (amount >= 10000000) {
      return `₹${(amount / 10000000).toFixed(2)} Cr`;
    } else if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(2)} Lakhs`;
    }
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  const handleGetQuote = () => {
    if (onGetQuote && estimate) {
      onGetQuote({
        plotSize,
        floors,
        quality,
        estimate: `${formatCurrency(estimate.minCost)} - ${formatCurrency(estimate.maxCost)}`
      });
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-xl border-2 border-[#2d5a4a]/20" data-testid="cost-calculator">
      <CardHeader className="bg-gradient-to-r from-[#2d5a4a] to-[#3d7a6a] text-white rounded-t-lg">
        <CardTitle className="flex items-center gap-3 text-2xl">
          <Calculator className="h-7 w-7" />
          Instant Cost Calculator
        </CardTitle>
        <p className="text-white/80 text-sm mt-1">Get an estimate for your dream home in 30 seconds</p>
      </CardHeader>
      
      <CardContent className="p-6 space-y-6">
        {!showResult ? (
          <>
            <div className="space-y-2">
              <Label htmlFor="plotSize" className="text-base font-medium">Plot Size (sq.ft)</Label>
              <Input
                id="plotSize"
                type="number"
                placeholder="e.g., 1200"
                value={plotSize}
                onChange={(e) => setPlotSize(e.target.value)}
                className="h-12 text-lg"
                data-testid="input-plot-size"
              />
              <p className="text-xs text-muted-foreground">Enter your plot area in square feet</p>
            </div>

            <div className="space-y-2">
              <Label className="text-base font-medium">Number of Floors</Label>
              <Select value={floors} onValueChange={setFloors}>
                <SelectTrigger className="h-12 text-lg" data-testid="select-floors">
                  <SelectValue placeholder="Select floors" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="G">
                    <div className="flex items-center gap-2">
                      <Home className="h-4 w-4" /> Ground Floor Only
                    </div>
                  </SelectItem>
                  <SelectItem value="G+1">
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4" /> G + 1 Floor
                    </div>
                  </SelectItem>
                  <SelectItem value="G+2">
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4" /> G + 2 Floors
                    </div>
                  </SelectItem>
                  <SelectItem value="G+3">
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4" /> G + 3 Floors
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label className="text-base font-medium">Construction Quality</Label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {Object.entries(CONSTRUCTION_RATES).map(([key, value]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setQuality(key)}
                    className={`p-4 rounded-lg border-2 transition-all text-left ${
                      quality === key 
                        ? 'border-[#2d5a4a] bg-[#2d5a4a]/5' 
                        : 'border-gray-200 hover:border-[#2d5a4a]/50'
                    }`}
                    data-testid={`button-quality-${key}`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      {key === 'luxury' && <Sparkles className="h-4 w-4 text-[#d4af37]" />}
                      <span className="font-semibold">{value.label}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{value.description}</p>
                    <p className="text-sm font-medium text-[#2d5a4a] mt-2">
                      ₹{value.min.toLocaleString()} - ₹{value.max.toLocaleString()}/sq.ft
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <Button 
              onClick={calculateCost}
              disabled={!plotSize || !floors || !quality}
              className="w-full h-14 text-lg bg-[#2d5a4a] hover:bg-[#1d4a3a]"
              data-testid="button-calculate"
            >
              <Calculator className="mr-2 h-5 w-5" />
              Calculate Cost
            </Button>
          </>
        ) : estimate && (
          <div className="space-y-6">
            <div className="text-center p-6 bg-gradient-to-br from-[#2d5a4a]/10 to-[#d4af37]/10 rounded-xl">
              <p className="text-sm text-muted-foreground mb-2">Estimated Construction Cost</p>
              <p className="text-4xl font-bold text-[#2d5a4a]" data-testid="text-estimate-range">
                {formatCurrency(estimate.minCost)} - {formatCurrency(estimate.maxCost)}
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                *Approximate range based on current market rates
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 rounded-lg text-center">
                <p className="text-sm text-muted-foreground">Built-up Area</p>
                <p className="text-xl font-bold text-[#2d5a4a]">{estimate.builtUpArea.toLocaleString()} sq.ft</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg text-center">
                <p className="text-sm text-muted-foreground">Rate per sq.ft</p>
                <p className="text-xl font-bold text-[#2d5a4a]">₹{estimate.costPerSqft.toLocaleString()}</p>
              </div>
            </div>

            <div className="p-4 bg-[#d4af37]/10 rounded-lg border border-[#d4af37]/30">
              <p className="font-medium text-[#2d5a4a] mb-2">This estimate includes:</p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>✓ Complete construction with finishing</li>
                <li>✓ Electrical & plumbing work</li>
                <li>✓ Flooring, painting & fixtures</li>
                <li>✓ Doors, windows & grills</li>
              </ul>
            </div>

            <div className="flex gap-3">
              <Button 
                variant="outline" 
                onClick={() => setShowResult(false)}
                className="flex-1 h-12"
                data-testid="button-recalculate"
              >
                Recalculate
              </Button>
              <Button 
                onClick={handleGetQuote}
                className="flex-1 h-12 bg-[#d4af37] hover:bg-[#c4a030] text-black font-semibold"
                data-testid="button-get-quote"
              >
                Get Detailed Quote
              </Button>
            </div>

            <p className="text-xs text-center text-muted-foreground">
              Get a detailed quote with exact pricing from our construction experts
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
