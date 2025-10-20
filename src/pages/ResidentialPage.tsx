import { Home, Shield, Zap, TrendingUp, CheckCircle, Star, Clock, ArrowRight } from 'lucide-react';
import Calculator from '../components/Calculator';
import { useState } from 'react';

export default function ResidentialPage() {
  const [hoveredPackage, setHoveredPackage] = useState<number | null>(null);
  const packages = [
    {
      name: 'Basic',
      power: '5kW',
      price: '750,000',
      savings: '15,000',
      ideal: 'Small homes (2-3 bedrooms)',
      features: [
        '5kW Smart Inverter',
        '8 Solar Panels (450W each)',
        'Basic monitoring app',
        '5-year warranty',
        'Standard installation',
        'Email support',
      ],
      popular: false,
    },
    {
      name: 'Smart',
      power: '10kW',
      price: '1,450,000',
      savings: '30,000',
      ideal: 'Medium homes (3-4 bedrooms)',
      features: [
        '10kW AI Smart Inverter',
        '16 Solar Panels (600W each)',
        '10kWh Battery Storage',
        'Advanced SkySmart App',
        '10-year warranty',
        'Premium installation',
        '24/7 phone support',
        'Free annual maintenance',
      ],
      popular: true,
    },
    {
      name: 'Elite',
      power: '15kW',
      price: '2,100,000',
      savings: '45,000',
      ideal: 'Large homes (5+ bedrooms)',
      features: [
        '15kW Premium AI Inverter',
        '24 Solar Panels (600W each)',
        '20kWh Battery Storage',
        'Elite SkySmart App + AI',
        'SkySecure Insurance included',
        '15-year warranty',
        'VIP installation',
        'Dedicated account manager',
        'Priority 24/7 support',
        'Free quarterly maintenance',
      ],
      popular: false,
    },
  ];

  const benefits = [
    {
      icon: TrendingUp,
      title: 'Up to 90% Savings',
      description: 'Dramatically reduce or eliminate your monthly electricity bills',
    },
    {
      icon: Shield,
      title: 'Uninterrupted Power',
      description: 'Never worry about load shedding or power outages again',
    },
    {
      icon: Home,
      title: 'Increase Home Value',
      description: 'Solar systems can increase property value by up to 15%',
    },
    {
      icon: Zap,
      title: 'Smart Control',
      description: 'Monitor and control your energy from anywhere via mobile app',
    },
  ];

  const steps = [
    {
      number: '01',
      title: 'Free Consultation',
      description: 'Our experts visit your home to assess energy needs and roof suitability',
    },
    {
      number: '02',
      title: 'Custom Design',
      description: 'Receive a tailored system design with detailed savings projections',
    },
    {
      number: '03',
      title: 'Professional Installation',
      description: 'Certified technicians install your system in 2-3 days',
    },
    {
      number: '04',
      title: 'Activation & Training',
      description: 'System activation and complete training on SkySmart app',
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="relative py-32 bg-gradient-primary overflow-hidden">
        {/* Hero Image - Solar Home */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{
            backgroundImage: 'url("https://images.pexels.com/photos/159358/solar-panel-array-power-sun-electricity-159358.jpeg?auto=compress&cs=tinysrgb&w=1920")',
            backgroundAttachment: 'fixed',
            backgroundPosition: 'center center',
          }}
        />

        {/* Particle Overlay */}
        <div className="absolute inset-0 opacity-10">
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
          <Home className="h-20 w-20 text-accent mx-auto mb-6 animate-fade-in" />
          <h1 className="text-5xl md:text-7xl font-bold text-text-white mb-6 font-heading animate-fade-in">
            Residential <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">Solar Solutions</span>
          </h1>
          <p className="text-xl md:text-2xl text-text-light max-w-4xl mx-auto leading-relaxed animate-fade-up delay-300">
            Transform your home into a smart, energy-independent powerhouse. Say goodbye to high electricity bills forever.
          </p>
        </div>
      </section>

      <section className="py-24 bg-background-graphite relative overflow-hidden">
        {/* Particle Overlay */}
        <div className="absolute inset-0 opacity-5">
          {[...Array(8)].map((_, i) => (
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

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-bold text-text-white mb-4 font-heading">Why Choose Residential Solar?</h2>
            <p className="text-xl text-text-light">Transform your home into an energy powerhouse</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-background-navy rounded-2xl p-8 border border-primary/20 hover:border-accent/50 transition-all duration-500 hover:scale-105 text-center hover-lift card-zoom animate-fade-up group"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="relative inline-block mb-6">
                  <benefit.icon className="h-16 w-16 text-accent mx-auto group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute inset-0 blur-2xl bg-accent opacity-30 group-hover:opacity-50 transition-opacity duration-300" />
                </div>
                <h3 className="text-xl font-bold text-text-white mb-3 font-heading">{benefit.title}</h3>
                <p className="text-text-light leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-background-navy relative overflow-hidden">
        {/* Particle Overlay */}
        <div className="absolute inset-0 opacity-5">
          {[...Array(6)].map((_, i) => (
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

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-bold text-text-white mb-4 font-heading">
              Choose Your Perfect Package
            </h2>
            <p className="text-xl text-text-light">Customized solutions for every home size and budget</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <div
                key={index}
                className={`relative rounded-2xl p-8 transition-all duration-500 hover:scale-105 hover-lift card-zoom group ${
                  pkg.popular
                    ? 'bg-gradient-to-br from-primary to-primary-dark border-2 border-accent shadow-glow-accent'
                    : 'bg-background-graphite border border-primary/20 hover:border-accent/50'
                }`}
                onMouseEnter={() => setHoveredPackage(index)}
                onMouseLeave={() => setHoveredPackage(null)}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-6 py-2 bg-accent text-background-navy font-bold rounded-full flex items-center space-x-2 animate-gentle-bounce">
                    <Star className="h-4 w-4" fill="currentColor" />
                    <span>MOST POPULAR</span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-3xl font-bold text-text-white mb-2 font-heading">{pkg.name}</h3>
                  <div className="text-5xl font-bold text-accent mb-2">{pkg.power}</div>
                  <div className="text-2xl text-text-white mb-1">
                    PKR {pkg.price}
                  </div>
                  <div className="text-sm text-text-light">{pkg.ideal}</div>
                </div>

                <div className="bg-background-navy/50 rounded-xl p-4 mb-6 text-center">
                  <div className="text-sm text-text-light mb-1">Monthly Savings</div>
                  <div className="text-2xl font-bold text-accent">PKR {pkg.savings}+</div>
                </div>

                <div className="space-y-3 mb-8">
                  {pkg.features.map((feature, i) => (
                    <div key={i} className="flex items-start space-x-3 animate-fade-up" style={{ animationDelay: `${i * 100}ms` }}>
                      <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-text-light text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <button className={`w-full py-4 font-bold rounded-full transition-all duration-300 flex items-center justify-center space-x-2 group btn-ripple ${
                  pkg.popular
                    ? 'bg-accent text-background-navy hover:bg-white btn-glow-accent'
                    : 'bg-primary text-text-white hover:bg-accent hover:text-background-navy btn-glow'
                }`}>
                  <span>Get This Package</span>
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>

          <div className="text-center mt-12 animate-fade-up delay-500">
            <p className="text-text-light mb-4">
              Need a custom solution? Our experts will design the perfect system for your needs.
            </p>
            <button className="px-8 py-4 border-2 border-primary text-text-white font-bold rounded-full hover:bg-primary transition-all duration-300 btn-glow btn-ripple">
              Request Custom Design
            </button>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background-graphite relative overflow-hidden">
        {/* Particle Overlay */}
        <div className="absolute inset-0 opacity-5">
          {[...Array(4)].map((_, i) => (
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

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-bold text-text-white mb-4 font-heading">
              Calculate Your Savings
            </h2>
            <p className="text-xl text-text-light">Get an instant estimate based on your current electricity bill</p>
          </div>

          <Calculator />
        </div>
      </section>

      <section className="py-24 bg-background-navy relative overflow-hidden">
        {/* Particle Overlay */}
        <div className="absolute inset-0 opacity-5">
          {[...Array(10)].map((_, i) => (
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

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-bold text-text-white mb-4 font-heading">
              Simple Installation Process
            </h2>
            <p className="text-xl text-text-light">From consultation to activation in just 4 easy steps</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative animate-fade-up" style={{ animationDelay: `${index * 200}ms` }}>
                <div className="bg-background-graphite rounded-2xl p-8 border border-primary/20 hover:border-accent/50 transition-all duration-500 hover:scale-105 hover-lift card-zoom group">
                  <div className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold text-text-white mb-3 font-heading">{step.title}</h3>
                  <p className="text-text-light leading-relaxed">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight className="h-8 w-8 text-primary" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-primary relative overflow-hidden">
        {/* Particle Overlay */}
        <div className="absolute inset-0 opacity-10">
          {[...Array(15)].map((_, i) => (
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

        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-text-white mb-4 font-heading animate-fade-in">
            Refer & Earn Rewards
          </h2>
          <p className="text-xl text-text-light mb-8 animate-fade-up delay-300">
            Know someone who needs solar? Earn up to PKR 50,000 for every successful referral!
          </p>
          <button className="px-8 py-4 bg-gradient-gold text-background-navy font-bold rounded-full hover:bg-white transition-all duration-300 hover:scale-105 btn-glow-accent btn-ripple animate-slide-up delay-500">
            Learn About Referral Program
          </button>
        </div>
      </section>
    </div>
  );
}
