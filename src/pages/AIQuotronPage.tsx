import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Home, Zap, DollarSign, Leaf, TrendingUp, Calendar, CheckCircle } from 'lucide-react';

interface FormData {
  monthlyBill: number;
  homeSize: number;
  inverterType: string;
  budget: number;
  city: string;
}

interface AIResult {
  systemSize: string;
  estimatedPrice: number;
  expectedSavings: number;
  co2Reduction: number;
  roiDuration: number;
}

export default function AIQuotronPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    monthlyBill: 0,
    homeSize: 0,
    inverterType: '',
    budget: 0,
    city: ''
  });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [aiResult, setAiResult] = useState<AIResult | null>(null);

  // Solar potential by city (hours of sun per day)
  const citySolarPotential: { [key: string]: number } = {
    'Karachi': 5.2,
    'Lahore': 4.8,
    'Islamabad': 4.5,
    'Rawalpindi': 4.5,
    'Faisalabad': 4.7,
    'Multan': 5.0,
    'Peshawar': 4.3,
    'Quetta': 5.5,
    'Gujranwala': 4.6,
    'Sialkot': 4.4
  };

  const steps = [
    { id: 1, title: 'Monthly Electricity Bill', icon: DollarSign },
    { id: 2, title: 'Home Size', icon: Home },
    { id: 3, title: 'Inverter Selection', icon: Zap },
    { id: 4, title: 'Budget Slider', icon: TrendingUp },
    { id: 5, title: 'City / Region', icon: Calendar },
    { id: 6, title: 'Submit to AI', icon: CheckCircle }
  ];

  const inverterOptions = [
    { value: 'on-grid', label: 'On-Grid (Grid-Tied)', description: 'Connected to utility grid' },
    { value: 'off-grid', label: 'Off-Grid (Standalone)', description: 'Independent power system' },
    { value: 'hybrid', label: 'Hybrid', description: 'Best of both worlds' }
  ];

  const cities = [
    'Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad', 
    'Multan', 'Peshawar', 'Quetta', 'Gujranwala', 'Sialkot'
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const calculateSolarQuotation = (data: FormData): AIResult => {
    
    // Calculate system size based on monthly bill and solar potential
    const billPerKwh = 25; // Average cost per kWh in Pakistan
    const monthlyKwh = data.monthlyBill / billPerKwh;
    const dailyKwh = monthlyKwh / 30;
    const sunHours = citySolarPotential[data.city] || 4.5;
    const systemSizeKw = Math.ceil(dailyKwh / sunHours);
    
    // Calculate price based on system size and inverter type
    let pricePerKw = 150000; // Base price per kW
    if (data.inverterType === 'off-grid') pricePerKw = 200000;
    else if (data.inverterType === 'hybrid') pricePerKw = 180000;
    
    // Add city-based pricing adjustments
    const cityMultiplier = data.city === 'Karachi' || data.city === 'Lahore' ? 1.1 : 1.0;
    const estimatedPrice = Math.round(systemSizeKw * pricePerKw * cityMultiplier);
    
    // Calculate savings based on system efficiency and city
    const efficiency = sunHours > 5 ? 0.85 : 0.80; // Higher efficiency in sunnier cities
    const expectedSavings = Math.round(data.monthlyBill * 12 * efficiency);
    
    // Calculate CO2 reduction (0.5 tons per kW per year, adjusted for city)
    const co2PerKw = sunHours > 5 ? 0.6 : 0.5;
    const co2Reduction = Math.round(systemSizeKw * co2PerKw * 10) / 10;
    
    // Calculate ROI (price / annual savings)
    const roiDuration = Math.round((estimatedPrice / expectedSavings) * 10) / 10;
    
    return {
      systemSize: `${systemSizeKw} kW`,
      estimatedPrice: estimatedPrice,
      expectedSavings: expectedSavings,
      co2Reduction: co2Reduction,
      roiDuration: roiDuration
    };
  };

  const handleSubmit = async () => {
    setIsAnalyzing(true);
    
    // Simulate AI analysis with actual calculation
    setTimeout(() => {
      const result = calculateSolarQuotation(formData);
      setAiResult(result);
      setIsAnalyzing(false);
      setShowResult(true);
    }, 3000);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-text-white mb-4">What's your monthly electricity bill?</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <input
                  type="range"
                  min="5000"
                  max="50000"
                  step="1000"
                  value={formData.monthlyBill}
                  onChange={(e) => setFormData({...formData, monthlyBill: parseInt(e.target.value)})}
                  className="flex-1 h-2 bg-primary/20 rounded-lg appearance-none cursor-pointer"
                />
                <span className="text-accent font-bold text-xl min-w-[100px]">
                  ₨{formData.monthlyBill.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-sm text-text-light">
                <span>₨5,000</span>
                <span>₨50,000</span>
              </div>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-text-white mb-4">What's your home size?</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <input
                  type="range"
                  min="1000"
                  max="10000"
                  step="100"
                  value={formData.homeSize}
                  onChange={(e) => setFormData({...formData, homeSize: parseInt(e.target.value)})}
                  className="flex-1 h-2 bg-primary/20 rounded-lg appearance-none cursor-pointer"
                />
                <span className="text-accent font-bold text-xl min-w-[100px]">
                  {formData.homeSize} sq ft
                </span>
              </div>
              <div className="flex justify-between text-sm text-text-light">
                <span>1,000 sq ft</span>
                <span>10,000 sq ft</span>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-text-white mb-4">Choose your inverter type</h3>
            <div className="grid gap-4">
              {inverterOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setFormData({...formData, inverterType: option.value})}
                  className={`p-4 rounded-xl border-2 transition-all duration-300 text-left ${
                    formData.inverterType === option.value
                      ? 'border-accent bg-accent/10'
                      : 'border-primary/30 hover:border-primary/60'
                  }`}
                >
                  <h4 className="font-semibold text-text-white mb-1">{option.label}</h4>
                  <p className="text-text-light text-sm">{option.description}</p>
                </button>
              ))}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-text-white mb-4">What's your budget range?</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <input
                  type="range"
                  min="500000"
                  max="5000000"
                  step="50000"
                  value={formData.budget}
                  onChange={(e) => setFormData({...formData, budget: parseInt(e.target.value)})}
                  className="flex-1 h-2 bg-primary/20 rounded-lg appearance-none cursor-pointer"
                />
                <span className="text-accent font-bold text-xl min-w-[120px]">
                  ₨{(formData.budget / 100000).toFixed(1)}L
                </span>
              </div>
              <div className="flex justify-between text-sm text-text-light">
                <span>₨5L</span>
                <span>₨50L</span>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-text-white mb-4">Select your city</h3>
            <div className="grid grid-cols-2 gap-3">
              {cities.map((city) => (
                <button
                  key={city}
                  onClick={() => setFormData({...formData, city})}
                  className={`p-3 rounded-lg border transition-all duration-300 ${
                    formData.city === city
                      ? 'border-accent bg-accent/10 text-accent'
                      : 'border-primary/30 text-text-light hover:border-primary/60'
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6 text-center">
            <h3 className="text-2xl font-bold text-text-white mb-4">Ready for AI Analysis?</h3>
            <p className="text-text-light mb-6">Our AI will analyze your requirements and provide a customized solar solution.</p>
            <button
              onClick={handleSubmit}
              disabled={!formData.monthlyBill || !formData.homeSize || !formData.inverterType || !formData.budget || !formData.city}
              className="px-8 py-4 bg-gradient-gold text-background-navy font-bold text-lg rounded-full btn-glow-accent btn-ripple disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Analyze with AI
            </button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-primary overflow-hidden">
        {/* Energy Particles Background */}
        <div className="absolute inset-0 opacity-5">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-accent rounded-full animate-pulse"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            />
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-text-white mb-6 font-heading">
            Your Intelligent <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">Solar Advisor</span>
          </h1>
          <p className="text-xl md:text-2xl text-text-light max-w-4xl mx-auto leading-relaxed">
            AI-powered solar quotation — customized for your home or business.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-24 bg-background-graphite">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          {/* Progress Bar */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-4">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                    index <= currentStep 
                      ? 'bg-accent text-background-navy' 
                      : 'bg-primary/20 text-text-light'
                  }`}>
                    {index < currentStep ? <CheckCircle className="h-5 w-5" /> : step.id}
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-16 h-1 mx-2 transition-all duration-300 ${
                      index < currentStep ? 'bg-accent' : 'bg-primary/20'
                    }`} />
                  )}
                </div>
              ))}
            </div>
            <div className="text-center">
              <h2 className="text-2xl font-bold text-text-white mb-2">{steps[currentStep].title}</h2>
              <p className="text-text-light">Step {currentStep + 1} of {steps.length}</p>
            </div>
          </div>

          {/* Form Content */}
          <div className="bg-background-navy rounded-2xl p-8 border border-primary/20 min-h-[400px] flex items-center">
            <div className="w-full">
              {renderStepContent()}
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            <button
              onClick={handlePrev}
              disabled={currentStep === 0}
              className="flex items-center space-x-2 px-6 py-3 border border-primary text-primary font-semibold rounded-full hover:bg-primary hover:text-background-navy transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-5 w-5" />
              <span>Previous</span>
            </button>

            {currentStep < steps.length - 1 ? (
              <button
                onClick={handleNext}
                disabled={
                  (currentStep === 0 && formData.monthlyBill === 0) ||
                  (currentStep === 1 && formData.homeSize === 0) ||
                  (currentStep === 2 && !formData.inverterType) ||
                  (currentStep === 3 && formData.budget === 0) ||
                  (currentStep === 4 && !formData.city)
                }
                className="flex items-center space-x-2 px-6 py-3 bg-gradient-gold text-background-navy font-semibold rounded-full btn-glow-accent btn-ripple disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>Next</span>
                <ChevronRight className="h-5 w-5" />
              </button>
            ) : null}
          </div>
        </div>
      </section>

      {/* Analysis Animation */}
      {isAnalyzing && (
        <section className="py-24 bg-background-navy">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <div className="bg-background-graphite rounded-2xl p-12 border border-primary/20">
              <div className="animate-spin w-16 h-16 border-4 border-primary border-t-accent rounded-full mx-auto mb-6"></div>
              <h3 className="text-2xl font-bold text-text-white mb-4">AI is analyzing your requirements...</h3>
              <p className="text-text-light">This may take a few moments</p>
              
              {/* Progress Bar */}
              <div className="mt-8">
                <div className="w-full bg-primary/20 rounded-full h-2">
                  <div className="bg-gradient-to-r from-primary to-accent h-2 rounded-full animate-pulse" style={{width: '75%'}}></div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Result Section */}
      {showResult && aiResult && (
        <section className={`py-24 transition-all duration-1000 ${showResult ? 'bg-gradient-to-r from-accent via-primary to-accent' : 'bg-gradient-primary'}`}>
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-text-white mb-4 font-heading">Your AI-Powered Solar Solution</h2>
              <p className="text-xl text-text-light">Customized recommendations based on your requirements</p>
              
              {/* User Input Summary */}
              <div className="mt-8 bg-background-navy/50 rounded-xl p-6 border border-accent/20">
                <h3 className="text-lg font-semibold text-accent mb-4">Analysis Summary</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="text-center">
                    <p className="text-text-light">Monthly Bill</p>
                    <p className="text-accent font-bold">₨{formData.monthlyBill.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-text-light">Home Size</p>
                    <p className="text-accent font-bold">{formData.homeSize} sq ft</p>
                  </div>
                  <div className="text-center">
                    <p className="text-text-light">System Type</p>
                    <p className="text-accent font-bold capitalize">{formData.inverterType.replace('-', ' ')}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-text-light">Budget</p>
                    <p className="text-accent font-bold">₨{(formData.budget / 100000).toFixed(1)}L</p>
                  </div>
                  <div className="text-center">
                    <p className="text-text-light">Location</p>
                    <p className="text-accent font-bold">{formData.city}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-text-light">Analysis Date</p>
                    <p className="text-accent font-bold">{new Date().toLocaleDateString()}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* System Recommended */}
              <div className="bg-background-navy rounded-2xl p-8 border border-primary/20 hover:border-accent/50 transition-all duration-500 hover:scale-105 card-zoom relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-primary/5 animate-pulse" />
                <div className="text-center relative z-10">
                  <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4 relative">
                    <div className="absolute inset-0 rounded-full border-2 border-accent animate-ping opacity-75" />
                    <Zap className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold text-text-white mb-2">System Size</h3>
                  <p className="text-3xl font-bold text-accent mb-2 animate-gentle-bounce">{aiResult.systemSize}</p>
                  <p className="text-text-light">Recommended capacity</p>
                </div>
              </div>

              {/* Estimated Price */}
              <div className="bg-background-navy rounded-2xl p-8 border border-primary/20 hover:border-accent/50 transition-all duration-500 hover:scale-105 card-zoom relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 animate-pulse" />
                <div className="text-center relative z-10">
                  <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 relative">
                    <div className="absolute inset-0 rounded-full border-2 border-primary animate-ping opacity-75" />
                    <DollarSign className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-text-white mb-2">Estimated Price</h3>
                  <p className="text-3xl font-bold text-accent mb-2 animate-gentle-bounce">₨{(aiResult.estimatedPrice / 100000).toFixed(1)}L</p>
                  <p className="text-text-light">Complete installation</p>
                </div>
              </div>

              {/* Expected Savings */}
              <div className="bg-background-navy rounded-2xl p-8 border border-primary/20 hover:border-accent/50 transition-all duration-500 hover:scale-105 card-zoom">
                <div className="text-center">
                  <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold text-text-white mb-2">Annual Savings</h3>
                  <p className="text-3xl font-bold text-accent mb-2">₨{aiResult.expectedSavings.toLocaleString()}</p>
                  <p className="text-text-light">Per year</p>
                </div>
              </div>

              {/* CO2 Reduction */}
              <div className="bg-background-navy rounded-2xl p-8 border border-primary/20 hover:border-accent/50 transition-all duration-500 hover:scale-105 card-zoom">
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Leaf className="h-8 w-8 text-green-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-text-white mb-2">CO₂ Reduction</h3>
                  <p className="text-3xl font-bold text-green-400 mb-2">{aiResult.co2Reduction} tons</p>
                  <p className="text-text-light">Per year</p>
                </div>
              </div>

              {/* ROI Duration */}
              <div className="bg-background-navy rounded-2xl p-8 border border-primary/20 hover:border-accent/50 transition-all duration-500 hover:scale-105 card-zoom">
                <div className="text-center">
                  <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calendar className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold text-text-white mb-2">ROI Duration</h3>
                  <p className="text-3xl font-bold text-accent mb-2">{aiResult.roiDuration} years</p>
                  <p className="text-text-light">Payback period</p>
                </div>
              </div>

              {/* CTA Button */}
              <div className="bg-background-navy rounded-2xl p-8 border border-accent/50 hover:border-accent transition-all duration-500 hover:scale-105 card-zoom flex items-center justify-center">
                <div className="text-center">
                  <button className="px-8 py-4 bg-gradient-gold text-background-navy font-bold text-lg rounded-full btn-glow-accent btn-ripple">
                    Book My System
                  </button>
                </div>
              </div>
            </div>

            {/* Detailed Calculation Breakdown */}
            <div className="mt-12 bg-background-navy/30 rounded-2xl p-8 border border-primary/20">
              <h3 className="text-2xl font-bold text-text-white mb-6 text-center">AI Calculation Breakdown</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-primary/20">
                    <span className="text-text-light">Monthly Electricity Bill:</span>
                    <span className="text-accent font-bold">₨{formData.monthlyBill.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-primary/20">
                    <span className="text-text-light">Daily Energy Consumption:</span>
                    <span className="text-accent font-bold">{Math.round((formData.monthlyBill / 25) / 30)} kWh</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-primary/20">
                    <span className="text-text-light">Solar Hours in {formData.city}:</span>
                    <span className="text-accent font-bold">{citySolarPotential[formData.city] || 4.5} hours/day</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-primary/20">
                    <span className="text-text-light">System Type:</span>
                    <span className="text-accent font-bold capitalize">{formData.inverterType.replace('-', ' ')}</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-primary/20">
                    <span className="text-text-light">Price per kW:</span>
                    <span className="text-accent font-bold">₨{formData.inverterType === 'off-grid' ? '200,000' : formData.inverterType === 'hybrid' ? '180,000' : '150,000'}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-primary/20">
                    <span className="text-text-light">System Efficiency:</span>
                    <span className="text-accent font-bold">{(citySolarPotential[formData.city] || 4.5) > 5 ? '85%' : '80%'}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-primary/20">
                    <span className="text-text-light">Annual CO₂ Reduction:</span>
                    <span className="text-accent font-bold">{aiResult.co2Reduction} tons</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-primary/20">
                    <span className="text-text-light">Payback Period:</span>
                    <span className="text-accent font-bold">{aiResult.roiDuration} years</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
