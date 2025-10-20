import { Building2, TrendingUp, Shield, Clock, CheckCircle, BarChart3, Award, Phone } from 'lucide-react';
import { useState } from 'react';

export default function CommercialPage() {
  const [activeCase, setActiveCase] = useState(0);

  const industries = [
    {
      name: 'Manufacturing',
      icon: Building2,
      benefits: ['Reduce operational costs by 70%', '24/7 uninterrupted production', 'Hedge against tariff increases'],
    },
    {
      name: 'Textile Mills',
      icon: Building2,
      benefits: ['High energy consumption offset', 'Improve profit margins', 'Export compliance ready'],
    },
    {
      name: 'Food Processing',
      icon: Building2,
      benefits: ['Consistent power for refrigeration', 'Reduce carbon footprint', 'Meet sustainability goals'],
    },
    {
      name: 'Corporate Offices',
      icon: Building2,
      benefits: ['Lower overhead costs', 'CSR & ESG compliance', 'Modern workplace appeal'],
    },
  ];

  const caseStudies = [
    {
      company: 'Saif Textile Mills',
      industry: 'Textile Manufacturing',
      capacity: '10MW',
      image: 'https://images.pexels.com/photos/236698/pexels-photo-236698.jpeg?auto=compress&cs=tinysrgb&w=800',
      results: {
        savings: '85%',
        payback: '3.2 years',
        co2Reduction: '12,000 tonnes/year',
        roi: '42%',
      },
      quote: 'SkyElectric transformed our energy economics. The ROI exceeded our expectations.',
      name: 'Muhammad Saif',
      role: 'CEO',
    },
    {
      company: 'Berger Paints Pakistan',
      industry: 'Manufacturing',
      capacity: '604kW',
      image: 'https://images.pexels.com/photos/1647962/pexels-photo-1647962.jpeg?auto=compress&cs=tinysrgb&w=800',
      results: {
        savings: '78%',
        payback: '2.8 years',
        co2Reduction: '720 tonnes/year',
        roi: '38%',
      },
      quote: 'Exceptional service and cutting-edge technology. Our energy costs are now predictable.',
      name: 'Ali Raza',
      role: 'Operations Director',
    },
    {
      company: 'Leathertex Industries',
      industry: 'Leather Manufacturing',
      capacity: '312kW',
      image: 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=800',
      results: {
        savings: '82%',
        payback: '3.0 years',
        co2Reduction: '384 tonnes/year',
        roi: '40%',
      },
      quote: 'The 24/7 monitoring and support gives us complete peace of mind.',
      name: 'Ahmed Khan',
      role: 'Plant Manager',
    },
  ];

  const features = [
    {
      icon: TrendingUp,
      title: 'Maximum ROI',
      description: 'Achieve payback in 2-4 years with our optimized commercial systems',
    },
    {
      icon: Shield,
      title: 'Business Continuity',
      description: 'Never lose productivity with our intelligent backup solutions',
    },
    {
      icon: Clock,
      title: '24/7 NOC Monitoring',
      description: 'Our Network Operations Center monitors your system round the clock',
    },
    {
      icon: BarChart3,
      title: 'Detailed Analytics',
      description: 'Real-time insights into energy production, consumption, and savings',
    },
  ];

  const clients = [
    { name: 'Saif Group', logo: 'saifgroup.png' },
    { name: 'Berger Paints', logo: 'Berger.png' },
    { name: 'Jazz', logo: 'Jazz.png' },
    { name: 'HBL', logo: 'HBL.png' },
    { name: 'Engro', logo: 'Engro.png' },
    { name: 'Packages', logo: 'Packages.png' },
    { name: 'PSO', logo: 'pso.png' },
    { name: 'MCB', logo: 'Mcb.png' },
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="relative py-32 bg-gradient-primary overflow-hidden">
        {/* Hero Image - Industrial Site */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{
            backgroundImage: 'url("https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=1920")',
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
          <Building2 className="h-20 w-20 text-accent mx-auto mb-6 animate-fade-in" />
          <h1 className="text-5xl md:text-7xl font-bold text-text-white mb-6 font-heading animate-fade-in">
            Commercial & <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">Industrial</span> Solar
          </h1>
          <p className="text-xl md:text-2xl text-text-light max-w-4xl mx-auto leading-relaxed animate-fade-up delay-300">
            Power your business with intelligent solar solutions. Reduce costs, increase sustainability, and future-proof your operations.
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
            <h2 className="text-4xl md:text-5xl font-bold text-text-white mb-4 font-heading">Why Choose Commercial Solar?</h2>
            <p className="text-xl text-text-light">Power your business with intelligent energy solutions</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-background-navy rounded-2xl p-8 border border-primary/20 hover:border-accent/50 transition-all duration-500 hover:scale-105 text-center hover-lift card-zoom animate-fade-up group"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="relative inline-block mb-6">
                  <feature.icon className="h-16 w-16 text-accent mx-auto group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute inset-0 blur-2xl bg-accent opacity-30 group-hover:opacity-50 transition-opacity duration-300" />
                </div>
                <h3 className="text-xl font-bold text-text-white mb-3 font-heading">{feature.title}</h3>
                <p className="text-text-light leading-relaxed">{feature.description}</p>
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
              Industries We Serve
            </h2>
            <p className="text-xl text-text-light">Customized solutions for every sector</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="bg-background-graphite rounded-2xl p-8 border border-primary/20 hover:border-accent/50 transition-all duration-500 hover:scale-105 hover-lift card-zoom animate-fade-up group"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <industry.icon className="h-12 w-12 text-accent mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-2xl font-bold text-text-white mb-4 font-heading">{industry.name}</h3>
                <ul className="space-y-3">
                  {industry.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start space-x-2 animate-fade-up" style={{ animationDelay: `${i * 100}ms` }}>
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-text-light text-sm">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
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
              Success Stories
            </h2>
            <p className="text-xl text-text-light">Real results from Pakistan's leading businesses</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
            {caseStudies.map((study, index) => (
              <button
                key={index}
                onClick={() => setActiveCase(index)}
                className={`p-6 rounded-xl transition-all duration-300 text-left hover-lift ${
                  activeCase === index
                    ? 'bg-gradient-to-r from-primary to-primary-dark scale-105 shadow-glow-soft'
                    : 'bg-background-navy hover:bg-background-navy/80 border border-primary/20 hover:border-accent/50'
                }`}
              >
                <h3 className="text-xl font-bold text-text-white mb-2 font-heading">{study.company}</h3>
                <p className="text-text-light text-sm mb-2">{study.industry}</p>
                <p className="text-accent font-bold text-2xl">{study.capacity}</p>
              </button>
            ))}
          </div>

          <div className="bg-background-navy rounded-2xl overflow-hidden border border-primary/20 hover:border-accent/50 transition-all duration-500 animate-fade-up">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="aspect-video lg:aspect-auto">
                <img
                  src={caseStudies[activeCase].image}
                  alt={caseStudies[activeCase].company}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div className="p-12">
                <h3 className="text-3xl font-bold text-text-white mb-2 font-heading">
                  {caseStudies[activeCase].company}
                </h3>
                <p className="text-primary font-semibold mb-6">
                  {caseStudies[activeCase].industry}
                </p>

                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="animate-fade-up" style={{ animationDelay: '100ms' }}>
                    <div className="text-text-light text-sm mb-1">Energy Savings</div>
                    <div className="text-4xl font-bold text-accent">
                      {caseStudies[activeCase].results.savings}
                    </div>
                  </div>
                  <div className="animate-fade-up" style={{ animationDelay: '200ms' }}>
                    <div className="text-text-light text-sm mb-1">Payback Period</div>
                    <div className="text-4xl font-bold text-accent">
                      {caseStudies[activeCase].results.payback}
                    </div>
                  </div>
                  <div className="animate-fade-up" style={{ animationDelay: '300ms' }}>
                    <div className="text-text-light text-sm mb-1">Annual CO₂ Reduction</div>
                    <div className="text-2xl font-bold text-text-white">
                      {caseStudies[activeCase].results.co2Reduction}
                    </div>
                  </div>
                  <div className="animate-fade-up" style={{ animationDelay: '400ms' }}>
                    <div className="text-text-light text-sm mb-1">ROI</div>
                    <div className="text-2xl font-bold text-text-white">
                      {caseStudies[activeCase].results.roi}
                    </div>
                  </div>
                </div>

                <blockquote className="border-l-4 border-accent pl-6 mb-6 animate-fade-up" style={{ animationDelay: '500ms' }}>
                  <p className="text-text-light italic text-lg mb-4">
                    "{caseStudies[activeCase].quote}"
                  </p>
                  <footer>
                    <div className="text-text-white font-bold">{caseStudies[activeCase].name}</div>
                    <div className="text-text-light text-sm">{caseStudies[activeCase].role}</div>
                  </footer>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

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
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-bold text-text-white mb-4 font-heading">
              Trusted by Industry Leaders
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {clients.map((client, index) => (
              <div
                key={index}
                className="bg-background-graphite rounded-xl p-8 border border-primary/20 hover:border-accent/50 transition-all duration-500 hover:scale-105 flex items-center justify-center hover-lift card-zoom animate-fade-up group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center justify-center w-32 h-16 group cursor-pointer">
                  <img 
                    src={`/img/${client.logo}`} 
                    alt={client.name} 
                    className="h-10 w-auto object-contain group-hover:scale-110 transition-transform duration-300 ease-out" 
                  />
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
          <div className="bg-gradient-to-r from-primary to-primary-dark rounded-2xl p-12 text-center animate-fade-up">
            <Clock className="h-20 w-20 text-text-white mx-auto mb-6 animate-gentle-bounce" />
            <h2 className="text-4xl md:text-5xl font-bold text-text-white mb-4 font-heading">
              24/7 Network Operations Center
            </h2>
            <p className="text-xl text-text-light mb-8 max-w-3xl mx-auto">
              Our dedicated NOC team monitors every system in real-time, ensuring maximum uptime and immediate response to any issues.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="bg-text-white/10 backdrop-blur-lg rounded-xl p-6 hover:scale-105 transition-transform duration-300 animate-fade-up" style={{ animationDelay: '100ms' }}>
                <div className="text-4xl font-bold text-accent mb-2">99.9%</div>
                <div className="text-text-white">System Uptime</div>
              </div>
              <div className="bg-text-white/10 backdrop-blur-lg rounded-xl p-6 hover:scale-105 transition-transform duration-300 animate-fade-up" style={{ animationDelay: '200ms' }}>
                <div className="text-4xl font-bold text-accent mb-2">&lt;15min</div>
                <div className="text-text-white">Response Time</div>
              </div>
              <div className="bg-text-white/10 backdrop-blur-lg rounded-xl p-6 hover:scale-105 transition-transform duration-300 animate-fade-up" style={{ animationDelay: '300ms' }}>
                <div className="text-4xl font-bold text-accent mb-2">24/7</div>
                <div className="text-text-white">Expert Support</div>
              </div>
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
          <Phone className="h-20 w-20 text-text-white mx-auto mb-6 animate-gentle-bounce" />
          <h2 className="text-4xl md:text-5xl font-bold text-text-white mb-4 font-heading animate-fade-in">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-text-light mb-8 animate-fade-up delay-300">
            Schedule a free consultation with our commercial solar experts today.
          </p>
          <button className="px-8 py-4 bg-gradient-gold text-background-navy font-bold rounded-full hover:bg-white transition-all duration-300 hover:scale-105 btn-glow-accent btn-ripple animate-slide-up delay-500">
            Schedule Free Consultation
          </button>
        </div>
      </section>
    </div>
  );
}
