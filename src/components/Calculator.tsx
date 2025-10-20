import { useState } from 'react';
import { Calculator as CalcIcon, Zap, TrendingDown, Leaf, ArrowRight } from 'lucide-react';

export default function Calculator() {
  const [inputs, setInputs] = useState({
    monthlyBill: '',
    roofArea: '',
    propertyType: 'residential',
    usage: 'medium',
  });

  const [results, setResults] = useState<{
    systemSize: number;
    estimatedCost: number;
    monthlySavings: number;
    paybackPeriod: number;
    co2Reduction: number;
    treesEquivalent: number;
  } | null>(null);

  const calculateQuote = () => {
    const bill = parseFloat(inputs.monthlyBill);
    if (!bill || bill <= 0) return;

    const unitsPerMonth = bill / 25;
    const dailyUnits = unitsPerMonth / 30;
    const peakHours = 5;
    const systemSize = (dailyUnits / peakHours) * 1.3;

    const costPerKw = inputs.propertyType === 'residential' ? 150000 : 135000;
    const estimatedCost = systemSize * costPerKw;

    const monthlySavings = bill * 0.85;
    const paybackPeriod = estimatedCost / (monthlySavings * 12);

    const co2Reduction = systemSize * 1.2 * 365;
    const treesEquivalent = co2Reduction / 20;

    setResults({
      systemSize: Math.round(systemSize * 10) / 10,
      estimatedCost: Math.round(estimatedCost),
      monthlySavings: Math.round(monthlySavings),
      paybackPeriod: Math.round(paybackPeriod * 10) / 10,
      co2Reduction: Math.round(co2Reduction),
      treesEquivalent: Math.round(treesEquivalent),
    });
  };

  return (
    <div className="bg-[#001B33] rounded-2xl p-8 border border-[#0072BC]/20">
      <div className="flex items-center space-x-4 mb-8">
        <div className="relative">
          <CalcIcon className="h-12 w-12 text-[#FFD100]" />
          <div className="absolute inset-0 blur-xl bg-[#FFD100] opacity-50" />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-white">Smart Solar Calculator</h2>
          <p className="text-[#E6E6E6]">Get instant AI-powered quotation</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div>
          <label className="block text-white font-semibold mb-2">
            Monthly Electricity Bill (PKR)
          </label>
          <input
            type="number"
            value={inputs.monthlyBill}
            onChange={(e) => setInputs({ ...inputs, monthlyBill: e.target.value })}
            placeholder="e.g., 25000"
            className="w-full px-4 py-3 bg-[#0A0A0A] border border-[#0072BC]/30 rounded-lg text-white focus:border-[#FFD100] focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label className="block text-white font-semibold mb-2">
            Available Roof Area (sq ft)
          </label>
          <input
            type="number"
            value={inputs.roofArea}
            onChange={(e) => setInputs({ ...inputs, roofArea: e.target.value })}
            placeholder="e.g., 500"
            className="w-full px-4 py-3 bg-[#0A0A0A] border border-[#0072BC]/30 rounded-lg text-white focus:border-[#FFD100] focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label className="block text-white font-semibold mb-2">
            Property Type
          </label>
          <select
            value={inputs.propertyType}
            onChange={(e) => setInputs({ ...inputs, propertyType: e.target.value })}
            className="w-full px-4 py-3 bg-[#0A0A0A] border border-[#0072BC]/30 rounded-lg text-white focus:border-[#FFD100] focus:outline-none transition-colors"
          >
            <option value="residential">Residential</option>
            <option value="commercial">Commercial</option>
            <option value="industrial">Industrial</option>
          </select>
        </div>

        <div>
          <label className="block text-white font-semibold mb-2">
            Energy Usage Pattern
          </label>
          <select
            value={inputs.usage}
            onChange={(e) => setInputs({ ...inputs, usage: e.target.value })}
            className="w-full px-4 py-3 bg-[#0A0A0A] border border-[#0072BC]/30 rounded-lg text-white focus:border-[#FFD100] focus:outline-none transition-colors"
          >
            <option value="low">Low (Daytime mostly)</option>
            <option value="medium">Medium (Balanced)</option>
            <option value="high">High (24/7 operation)</option>
          </select>
        </div>
      </div>

      <button
        onClick={calculateQuote}
        className="w-full py-4 bg-gradient-to-r from-[#FFD100] to-[#FFA500] text-[#0A0A0A] font-bold text-lg rounded-lg hover:shadow-lg hover:shadow-[#FFD100]/50 transition-all duration-300 flex items-center justify-center space-x-2 group"
      >
        <span>Calculate Your Savings</span>
        <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
      </button>

      {results && (
        <div className="mt-8 space-y-6 animate-fade-in">
          <div className="h-px bg-gradient-to-r from-transparent via-[#0072BC] to-transparent" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#0A0A0A] rounded-xl p-6 border border-[#0072BC]/20">
              <div className="flex items-center space-x-3 mb-2">
                <Zap className="h-6 w-6 text-[#FFD100]" />
                <span className="text-[#E6E6E6]">Recommended System Size</span>
              </div>
              <div className="text-4xl font-bold text-white">{results.systemSize} kW</div>
            </div>

            <div className="bg-[#0A0A0A] rounded-xl p-6 border border-[#0072BC]/20">
              <div className="flex items-center space-x-3 mb-2">
                <span className="text-[#E6E6E6]">Estimated Investment</span>
              </div>
              <div className="text-4xl font-bold text-white">
                PKR {results.estimatedCost.toLocaleString()}
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#0072BC]/20 to-[#FFD100]/20 rounded-xl p-6 border border-[#FFD100]/30">
              <div className="flex items-center space-x-3 mb-2">
                <TrendingDown className="h-6 w-6 text-[#FFD100]" />
                <span className="text-white font-semibold">Monthly Savings</span>
              </div>
              <div className="text-4xl font-bold text-[#FFD100]">
                PKR {results.monthlySavings.toLocaleString()}
              </div>
              <div className="text-sm text-[#E6E6E6] mt-2">
                Payback period: {results.paybackPeriod} years
              </div>
            </div>

            <div className="bg-[#0A0A0A] rounded-xl p-6 border border-[#0072BC]/20">
              <div className="flex items-center space-x-3 mb-2">
                <Leaf className="h-6 w-6 text-green-500" />
                <span className="text-[#E6E6E6]">Environmental Impact</span>
              </div>
              <div className="text-2xl font-bold text-white mb-1">
                {results.co2Reduction.toLocaleString()} kg CO₂
              </div>
              <div className="text-sm text-[#E6E6E6]">
                = {results.treesEquivalent} trees planted annually
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#0072BC] to-[#005A9C] rounded-xl p-6 text-center">
            <p className="text-white text-lg mb-4">
              Ready to start saving? Get a detailed proposal from our experts!
            </p>
            <button className="px-8 py-3 bg-[#FFD100] text-[#0A0A0A] font-bold rounded-full hover:bg-white transition-all duration-300">
              Request Detailed Quote
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
