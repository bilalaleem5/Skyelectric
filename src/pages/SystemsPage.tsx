import { Sun, Battery, Smartphone, Shield, Zap, TrendingUp, Clock, Award, CheckCircle, X } from 'lucide-react';
import { useState } from 'react';

export default function SystemsPage() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const systems = [
    {
      icon: Sun,
      title: 'Smart Solar Inverter',
      description: 'AI-powered inverter with integrated MPPT technology for maximum energy harvest',
      features: [
        '99.5% conversion efficiency',
        'Real-time load management',
        'Grid-tie & off-grid modes',
        'Remote monitoring & control',
        'Weather-adaptive optimization',
        '25-year performance warranty',
      ],
      color: 'from-[#FFD100] to-[#FFA500]',
      specs: {
        'Power Range': '3kW - 100kW',
        'Efficiency': '99.5%',
        'Warranty': '25 Years',
        'Smart Features': 'AI Load Balancing',
      },
    },
    {
      icon: Battery,
      title: 'Battery Storage (BESS)',
      description: 'High-voltage lithium-ion energy storage with intelligent charge management',
      features: [
        '10+ year lifespan',
        'Deep discharge protection',
        'Fast charging capability',
        'Modular & scalable design',
        'Temperature-controlled',
        '95% round-trip efficiency',
      ],
      color: 'from-[#0072BC] to-[#005A9C]',
      specs: {
        'Capacity': '5kWh - 500kWh',
        'Cycles': '6000+ cycles',
        'Warranty': '10 Years',
        'Chemistry': 'LiFePO4',
      },
    },
    {
      icon: Smartphone,
      title: 'SkySmart App',
      description: 'Advanced mobile app for complete system monitoring and control from anywhere',
      features: [
        'Real-time energy generation',
        'Consumption analytics',
        'Battery status monitoring',
        'Predictive maintenance alerts',
        'Energy cost savings tracker',
        'Remote system control',
      ],
      color: 'from-[#0072BC] to-[#FFD100]',
      specs: {
        'Platforms': 'iOS & Android',
        'Updates': 'Real-time',
        'Access': '24/7',
        'Languages': 'English, Urdu',
      },
    },
    {
      icon: Shield,
      title: 'SkySecure Insurance',
      description: 'Comprehensive protection for your entire solar investment',
      features: [
        'Equipment damage coverage',
        'Natural disaster protection',
        'Theft & vandalism coverage',
        'Performance guarantee',
        'Free annual inspections',
        'Zero depreciation claims',
      ],
      color: 'from-[#FFD100] to-[#0072BC]',
      specs: {
        'Coverage': 'Up to PKR 50M',
        'Duration': '1-10 Years',
        'Claims': '24-48 Hours',
        'Network': 'Pakistan-wide',
      },
    },
  ];

  const comparison = [
    {
      feature: 'Smart AI Control',
      traditional: false,
      skyelectric: true,
    },
    {
      feature: 'Real-time Monitoring',
      traditional: false,
      skyelectric: true,
    },
    {
      feature: 'Predictive Maintenance',
      traditional: false,
      skyelectric: true,
    },
    {
      feature: 'Load Optimization',
      traditional: false,
      skyelectric: true,
    },
    {
      feature: 'Remote Troubleshooting',
      traditional: false,
      skyelectric: true,
    },
    {
      feature: 'Weather Adaptation',
      traditional: false,
      skyelectric: true,
    },
    {
      feature: 'Energy Storage',
      traditional: true,
      skyelectric: true,
    },
    {
      feature: 'Grid Integration',
      traditional: true,
      skyelectric: true,
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="relative py-32 bg-gradient-primary overflow-hidden">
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
          <h1 className="text-5xl md:text-7xl font-bold text-text-white mb-6 font-heading animate-fade-in">
            System <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">Components</span>
          </h1>
          <p className="text-xl md:text-2xl text-text-light max-w-4xl mx-auto leading-relaxed animate-fade-up delay-300">
            Advanced technology designed for maximum efficiency, reliability, and intelligent energy management.
          </p>
        </div>
      </section>

      {/* Systems Cards with Alternating Backgrounds */}
          {systems.map((system, index) => (
        <section 
          key={index} 
          className={`py-24 relative overflow-hidden ${
            index % 2 === 0 ? 'bg-background-graphite' : 'bg-background-navy'
          }`}
        >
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
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Icon and Title Section */}
              <div className={`${index % 2 === 1 ? 'lg:order-2' : ''} animate-fade-up`} style={{ animationDelay: `${index * 200}ms` }}>
                <div 
                  className="group relative bg-background-navy rounded-3xl p-8 hover-lift card-zoom cursor-pointer transition-all duration-500"
                  onMouseEnter={() => setHoveredCard(index)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  {/* Soft Glowing Outline */}
                  <div className={`absolute inset-0 rounded-3xl transition-all duration-500 ${
                    hoveredCard === index 
                      ? 'shadow-glow-soft' 
                      : 'shadow-none'
                  }`} />

                  <div className="relative z-10">
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${system.color} p-1 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <div className="w-full h-full bg-background-navy rounded-2xl flex items-center justify-center">
                        <system.icon className="h-10 w-10 text-accent" />
                  </div>
                </div>

                    <h2 className="text-3xl font-bold text-text-white mb-4 font-heading">{system.title}</h2>
                    <p className="text-lg text-text-light mb-6 leading-relaxed">{system.description}</p>

                    <div className="grid grid-cols-2 gap-4">
                  {Object.entries(system.specs).map(([key, value]) => (
                        <div key={key} className="bg-background-graphite/50 rounded-xl p-4 border border-primary/20 hover:border-accent/50 transition-all duration-300">
                          <div className="text-primary text-sm mb-1">{key}</div>
                          <div className="text-text-white font-semibold">{value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Features Section */}
              <div className={`${index % 2 === 1 ? 'lg:order-1' : ''} animate-fade-up`} style={{ animationDelay: `${index * 200 + 100}ms` }}>
                <div className="bg-background-graphite/50 rounded-2xl p-8 border border-primary/20 hover:border-accent/50 transition-all duration-500 hover-lift">
                  <h3 className="text-2xl font-bold text-text-white mb-6 flex items-center font-heading">
                    <CheckCircle className="h-6 w-6 text-accent mr-3" />
                    Key Features
                  </h3>
                  <div className="space-y-4">
                    {system.features.map((feature, i) => (
                      <div key={i} className="flex items-start space-x-3 group animate-fade-up" style={{ animationDelay: `${i * 100}ms` }}>
                        <div className="mt-1">
                          <div className="w-2 h-2 rounded-full bg-accent group-hover:scale-150 transition-transform duration-300" />
                        </div>
                        <p className="text-text-light group-hover:text-text-white transition-colors duration-300">{feature}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="py-24 bg-background-navy relative overflow-hidden">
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
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-text-white mb-4 font-heading animate-fade-in">
              Traditional vs SkyElectric
            </h2>
            <p className="text-xl text-text-light animate-fade-up delay-300">See why smart technology makes all the difference</p>
          </div>

          <div className="bg-background-graphite rounded-2xl overflow-hidden border border-primary/20 hover:border-accent/50 transition-all duration-500">
            <div className="grid grid-cols-3 bg-background-navy border-b border-primary/20">
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-text-white font-heading">Feature</h3>
              </div>
              <div className="p-6 text-center border-x border-primary/20">
                <h3 className="text-xl font-bold text-text-light">Traditional Solar</h3>
              </div>
              <div className="p-6 text-center bg-gradient-to-r from-primary/20 to-accent/20">
                <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary font-heading">
                  SkyElectric
                </h3>
              </div>
            </div>

            {comparison.map((item, index) => (
              <div key={index} className={`grid grid-cols-3 hover:bg-background-navy/30 transition-colors duration-300 ${
                index % 2 === 0 ? 'bg-background-graphite' : 'bg-background-navy/50'
              }`}>
                <div className="p-6">
                  <p className="text-text-white font-medium">{item.feature}</p>
                </div>
                <div className="p-6 flex items-center justify-center border-x border-primary/20">
                  {item.traditional ? (
                    <CheckCircle className="h-6 w-6 text-text-light" />
                  ) : (
                    <X className="h-6 w-6 text-red-500" />
                  )}
                </div>
                <div className="p-6 flex items-center justify-center">
                  {item.skyelectric ? (
                    <CheckCircle className="h-6 w-6 text-accent" />
                  ) : (
                    <X className="h-6 w-6 text-red-500" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-background-graphite relative overflow-hidden">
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
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-text-white mb-4 font-heading animate-fade-in">
              How It All Works Together
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto" />
          </div>

          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { icon: Sun, label: 'Solar Panels', desc: 'Capture sunlight' },
                { icon: Zap, label: 'Smart Inverter', desc: 'Convert & optimize' },
                { icon: Battery, label: 'Battery Storage', desc: 'Store excess energy' },
                { icon: Smartphone, label: 'SkySmart App', desc: 'Monitor & control' },
              ].map((step, index) => (
                <div key={index} className="relative animate-fade-up" style={{ animationDelay: `${index * 150}ms` }}>
                  <div className="bg-background-navy rounded-2xl p-8 text-center border border-primary/20 hover:border-accent/50 transition-all duration-500 hover:scale-105 hover-lift card-zoom group">
                    <div className="relative inline-block mb-6">
                      <step.icon className="h-16 w-16 text-accent mx-auto group-hover:scale-110 transition-transform duration-300" />
                      <div className="absolute inset-0 blur-2xl bg-accent opacity-30 group-hover:opacity-50 transition-opacity duration-300" />
                    </div>
                    <h3 className="text-xl font-bold text-text-white mb-2 font-heading">{step.label}</h3>
                    <p className="text-text-light">{step.desc}</p>
                  </div>
                  {index < 3 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                      <div className="w-8 h-px bg-gradient-to-r from-primary to-accent" />
                    </div>
                  )}
                </div>
              ))}
            </div>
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
            Ready to Experience Smart Solar?
          </h2>
          <p className="text-xl text-text-light mb-8 animate-fade-up delay-300">
            Get a customized system design tailored to your energy needs.
          </p>
          <button className="px-8 py-4 bg-gradient-gold text-background-navy font-bold rounded-full hover:bg-white transition-all duration-300 hover:scale-105 btn-glow-accent btn-ripple animate-slide-up delay-500">
            Get Free System Design
          </button>
        </div>
      </section>
    </div>
  );
}
