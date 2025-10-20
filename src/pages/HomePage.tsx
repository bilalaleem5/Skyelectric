import { Battery, Sun, Shield, Smartphone, Award, ChevronRight, Play, Zap, Phone, Activity, Leaf, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import SolarPanelAnimation from '../components/animation/SolarPanelAnimation';
import type { Page } from '../types';

interface HomePageProps {
  onNavigate: (page: Page) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const [counters, setCounters] = useState({
    systems: 0,
    energy: 0,
    co2: 0,
  });
  const [showVideoPopup, setShowVideoPopup] = useState(false);

  // Show video popup when component mounts
  useEffect(() => {
    setShowVideoPopup(true);
  }, []);

  const AnimatedCounter = ({ end, duration = 6000, prefix = '', suffix = '' }: { end: number; duration?: number; prefix?: string; suffix?: string }) => {
    const [count, setCount] = useState(0);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !isVisible) {
            setIsVisible(true);
          }
        },
        { threshold: 0.2 }
      );

      const element = document.getElementById('why-skyelectric-section');
      if (element) {
        observer.observe(element);
      }

      return () => {
        if (element) {
          observer.unobserve(element);
        }
      };
    }, [isVisible]);

    useEffect(() => {
      if (!isVisible) return;

      let startTime: number;
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(easeOutQuart * end));
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      requestAnimationFrame(animate);
    }, [end, duration, isVisible]);

    return <span>{prefix}{count.toLocaleString()}{suffix}</span>;
  };

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const systemsTarget = 15000;
    const energyTarget = 554;
    const co2Target = 386;

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;

      setCounters({
        systems: Math.floor(systemsTarget * progress),
        energy: Math.floor(energyTarget * progress),
        co2: Math.floor(co2Target * progress),
      });

      if (currentStep >= steps) {
        clearInterval(interval);
        setCounters({
          systems: systemsTarget,
          energy: energyTarget,
          co2: co2Target,
        });
      }
    }, duration / steps);

    return () => clearInterval(interval);
  }, []);

  const products = [
    {
      icon: Sun,
      title: 'Smart Solar System',
      description: 'Harness the sun with integrated inverter + AI control.',
      color: 'from-[#FFD100] to-[#FFA500]',
    },
    {
      icon: Battery,
      title: 'Battery Storage (BESS)',
      description: 'High-voltage lithium backup with 10-year lifespan.',
      color: 'from-[#0072BC] to-[#005A9C]',
    },
    {
      icon: Shield,
      title: 'SkySecure Insurance',
      description: 'Protect your entire solar investment.',
      color: 'from-[#FFD100] to-[#0072BC]',
    },
    {
      icon: Smartphone,
      title: 'Smart Monitoring App',
      description: 'Real-time performance and usage monitoring.',
      color: 'from-[#0072BC] to-[#FFD100]',
    },
  ];

  const achievements = [
    { label: '10+ Years', sublabel: 'of Excellence' },
    { label: '15,000+', sublabel: 'Systems Installed' },
    { label: 'NEPRA & ISO', sublabel: 'Certified' },
    { label: '24/7', sublabel: 'Network Operations' },
  ];

  const testimonials = [
    {
      name: 'Ahmed Khan',
      role: 'Homeowner',
      company: 'Islamabad',
      quote: 'SkyElectric transformed our home. Zero electricity bills and the monitoring app is incredible!',
      systemType: '10kW Residential',
      image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
    },
    {
      name: 'Fatima Malik',
      role: 'Business Owner',
      company: 'Lahore',
      quote: 'Best investment for our factory. The ROI is phenomenal and backup is seamless.',
      systemType: '50kW Commercial',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
    },
    {
      name: 'Imran Siddiqui',
      role: 'Factory Manager',
      company: 'Karachi',
      quote: 'Professional service, cutting-edge technology, and exceptional support. Highly recommended!',
      systemType: '100kW Industrial',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150',
    },
  ];

  const projects = [
    {
      name: 'Saif Textile',
      capacity: '10MW Solar Plant',
      image: '/Website Images/Bess Posts & RAW/BESS Futuristic.png',
    },
    {
      name: 'Berger Paints',
      capacity: '604kW Smart System',
      image: '/Website Images/Bess Posts & RAW/BESS (1).png',
    },
    {
      name: 'Leathertex',
      capacity: '312kW Industrial Solution',
      image: '/Website Images/Bess Posts & RAW/BESS (3).png',
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background image from Website Images/Bess Posts & RAW */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url("/Website Images/Bess Posts & RAW/Bess Raw.png")',
            filter: 'brightness(0.75) saturate(0.85)'
          }}
        />
        {/* Subtle dark overlay for readability */}
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-24 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text content (left-aligned) */}
            <div className="text-left">
              {/* Moved badge into animation area; leaving text clean */}

              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-fade-in font-heading">
                <span className="text-gradient-animated">Power Your Future with Solar Intelligence</span>
          </h1>
              <p className="text-xl md:text-2xl mb-12 max-w-2xl animate-fade-up delay-300">
                <span className="text-gradient-animated-soft">Pakistan\'s #1 Smart Solar Intelligence Platform</span>
          </p>
              <div className="flex flex-col sm:flex-row gap-6 animate-slide-up delay-500">
            <button 
              onClick={() => onNavigate('ai-quotron')}
                  className="group px-8 py-4 bg-gradient-gold text-black font-bold text-lg rounded-full btn-glow-accent btn-ripple flex items-center justify-center space-x-2"
            >
              <span>Get AI Quote</span>
              <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="group px-8 py-4 border-2 border-primary text-text-white font-bold text-lg rounded-full btn-glow btn-ripple flex items-center justify-center space-x-2">
              <Play className="h-5 w-5" fill="currentColor" />
              <span>Watch Demo</span>
            </button>
          </div>
        </div>

            {/* Right: Solar Panel Animation */}
            <div className="relative">
              {/* eslint-disable-next-line @typescript-eslint/ban-ts-comment */}
              {/* @ts-ignore - imported dynamically below */}
              <SolarPanelAnimation />
            </div>
          </div>
        </div>

        {/* Bottom scroll cue */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-gentle-bounce">
          <ChevronRight className="h-8 w-8 text-accent rotate-90" />
        </div>
      </section>

      

      {/* Trusted by Industry Leaders Section */}
      <section className="py-16 bg-background-navy relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-text-white mb-4 font-heading animate-fade-in">
            Trusted by Pakistan's Leading Brands
          </h2>
          <p className="text-lg text-text-light mb-12 animate-fade-up delay-300">
            Powering the nation's most trusted institutions
          </p>
          
          {/* Moving Logo Row */}
          <div className="relative overflow-hidden">
            <div className="flex animate-scroll-left">
              {/* First set of logos */}
              <div className="flex items-center space-x-20 min-w-max">
                <div className="flex items-center justify-center w-48 h-24 group cursor-pointer">
                  <img src="/img/saifgroup.png" alt="Saif Group" className="h-20 w-auto object-contain group-hover:scale-110 transition-transform duration-300 ease-out" />
                </div>
                <div className="flex items-center justify-center w-48 h-24 group cursor-pointer">
                  <img src="/img/Jazz.png" alt="Jazz" className="h-20 w-auto object-contain group-hover:scale-110 transition-transform duration-300 ease-out" />
                </div>
                <div className="flex items-center justify-center w-48 h-24 group cursor-pointer">
                  <img src="/img/HBL.png" alt="HBL" className="h-20 w-auto object-contain group-hover:scale-110 transition-transform duration-300 ease-out" />
                </div>
                <div className="flex items-center justify-center w-48 h-24 group cursor-pointer">
                  <img src="/img/Engro.png" alt="Engro" className="h-20 w-auto object-contain group-hover:scale-110 transition-transform duration-300 ease-out" />
                </div>
                <div className="flex items-center justify-center w-48 h-24 group cursor-pointer">
                  <img src="/img/Berger.png" alt="Berger Paints" className="h-20 w-auto object-contain group-hover:scale-110 transition-transform duration-300 ease-out" />
                </div>
                <div className="flex items-center justify-center w-48 h-24 group cursor-pointer">
                  <img src="/img/Packages.png" alt="Packages" className="h-20 w-auto object-contain group-hover:scale-110 transition-transform duration-300 ease-out" />
                </div>
                <div className="flex items-center justify-center w-48 h-24 group cursor-pointer">
                  <img src="/img/pso.png" alt="PSO" className="h-20 w-auto object-contain group-hover:scale-110 transition-transform duration-300 ease-out" />
                </div>
                <div className="flex items-center justify-center w-48 h-24 group cursor-pointer">
                  <img src="/img/Mcb.png" alt="MCB" className="h-20 w-auto object-contain group-hover:scale-110 transition-transform duration-300 ease-out" />
                </div>
              </div>
              
              {/* Duplicate set for seamless loop */}
              <div className="flex items-center space-x-20 min-w-max ml-20">
                <div className="flex items-center justify-center w-48 h-24 group cursor-pointer">
                  <img src="/img/saifgroup.png" alt="Saif Group" className="h-20 w-auto object-contain group-hover:scale-110 transition-transform duration-300 ease-out" />
                </div>
                <div className="flex items-center justify-center w-48 h-24 group cursor-pointer">
                  <img src="/img/Jazz.png" alt="Jazz" className="h-20 w-auto object-contain group-hover:scale-110 transition-transform duration-300 ease-out" />
                </div>
                <div className="flex items-center justify-center w-48 h-24 group cursor-pointer">
                  <img src="/img/HBL.png" alt="HBL" className="h-20 w-auto object-contain group-hover:scale-110 transition-transform duration-300 ease-out" />
                </div>
                <div className="flex items-center justify-center w-48 h-24 group cursor-pointer">
                  <img src="/img/Engro.png" alt="Engro" className="h-20 w-auto object-contain group-hover:scale-110 transition-transform duration-300 ease-out" />
                </div>
                <div className="flex items-center justify-center w-48 h-24 group cursor-pointer">
                  <img src="/img/Berger.png" alt="Berger Paints" className="h-20 w-auto object-contain group-hover:scale-110 transition-transform duration-300 ease-out" />
                </div>
                <div className="flex items-center justify-center w-48 h-24 group cursor-pointer">
                  <img src="/img/Packages.png" alt="Packages" className="h-20 w-auto object-contain group-hover:scale-110 transition-transform duration-300 ease-out" />
                </div>
                <div className="flex items-center justify-center w-48 h-24 group cursor-pointer">
                  <img src="/img/pso.png" alt="PSO" className="h-20 w-auto object-contain group-hover:scale-110 transition-transform duration-300 ease-out" />
                </div>
                <div className="flex items-center justify-center w-48 h-24 group cursor-pointer">
                  <img src="/img/Mcb.png" alt="MCB" className="h-20 w-auto object-contain group-hover:scale-110 transition-transform duration-300 ease-out" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background-graphite relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, var(--tw-color-primary) 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-text-white mb-4 font-heading">
              Our Product Range
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <div
                key={index}
                className="group relative rounded-2xl card-zoom hover-lift cursor-pointer overflow-hidden animate-fade-up neon-border-moving"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="bg-background-navy rounded-2xl p-8 h-full">
                  {/* Neon Ring Light Effect */}
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-500 z-0">
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary via-accent to-primary p-[2px]">
                      <div className="w-full h-full bg-background-navy rounded-2xl"></div>
                    </div>
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500 z-0" style={{
                  backgroundImage: `linear-gradient(to bottom right, var(--tw-gradient-stops))`,
                }} />

                  <div className="relative z-10">
                <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${product.color} p-0.5 mb-6 relative`}>
                      <div className="w-full h-full bg-background-navy rounded-full flex items-center justify-center">
                        <product.icon className="h-8 w-8 text-accent" />
                  </div>
                  <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${product.color} blur-xl opacity-50 group-hover:opacity-75 transition-opacity`} />
                </div>

                    <h3 className="text-xl font-bold text-text-white mb-3 group-hover:text-accent transition-colors font-heading">
                  {product.title}
                </h3>
                    <p className="text-text-light leading-relaxed">
                  {product.description}
                </p>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 z-10" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

        <section id="why-skyelectric-section" className="py-24 bg-background-navy relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-text-white mb-6 font-heading animate-fade-in">
                Why SkyElectric?
            </h2>
              <p className="text-xl text-text-light max-w-3xl mx-auto animate-fade-up delay-300">
              We've redefined reliability through research, innovation, and 24/7 intelligent power management.
            </p>
          </div>

            {/* First Row - 4 Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
              {achievements.map((achievement, index) => {
                const icons = [Award, Zap, Shield, Activity];
                const IconComponent = icons[index] || Award;
                const iconColors = [
                  'from-primary-500 to-accent-500',
                  'from-accent-500 to-primary-500', 
                  'from-green-500 to-emerald-500',
                  'from-blue-500 to-cyan-500'
                ];
                const iconColor = iconColors[index] || 'from-primary-500 to-accent-500';
                
                return (
              <div
                key={index}
                    className="text-center rounded-2xl hover-lift card-zoom group animate-fade-up relative overflow-hidden neon-border-moving"
                    style={{ animationDelay: `${index * 150}ms` }}
                  >
                    <div className="bg-background-graphite border border-primary/20 hover:border-accent/50 rounded-2xl p-8 h-full">
                      <div className="relative z-10">
                        {/* Icon */}
                        <div className={`w-16 h-16 bg-gradient-to-r ${iconColor} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                          <IconComponent className="w-8 h-8 text-white" />
                        </div>
                        
                        <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary mb-2">
                  {achievement.label}
                        </div>
                        <div className="text-text-light font-medium">{achievement.sublabel}</div>
                      </div>
                      <div className="mt-4 h-1 bg-gradient-to-r from-transparent via-primary to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 relative z-10" />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Second Row - 3 Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-center">
              <div className="rounded-2xl card-zoom hover-lift animate-fade-up delay-200 group relative overflow-hidden neon-border-moving">
                <div className="bg-background-graphite rounded-2xl p-8 h-full">
                  {/* Icon */}
                  <div className="w-16 h-16 bg-gradient-to-r from-accent-500 to-primary-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Zap className="w-8 h-8 text-white" />
                  </div>
                  
                  <div className="text-5xl font-bold text-accent mb-2 counter-animate">{counters.systems.toLocaleString()}+</div>
                  <div className="text-text-light">Systems Installed</div>
                </div>
              </div>
              
              <div className="rounded-2xl card-zoom hover-lift animate-fade-up delay-400 group relative overflow-hidden neon-border-moving">
                <div className="bg-background-graphite rounded-2xl p-8 h-full">
                  {/* Icon */}
                  <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Sun className="w-8 h-8 text-white" />
                  </div>
                  
                  <div className="text-5xl font-bold text-accent mb-2 counter-animate">{counters.energy} GWh</div>
                  <div className="text-text-light">Solar Energy Produced</div>
                </div>
          </div>

              <div className="rounded-2xl col-span-2 md:col-span-1 card-zoom hover-lift animate-fade-up delay-600 group relative overflow-hidden neon-border-moving">
                <div className="bg-background-graphite rounded-2xl p-8 h-full">
                  {/* Icon */}
                  <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Leaf className="w-8 h-8 text-white" />
            </div>
                  
                  <div className="text-5xl font-bold text-accent mb-2 counter-animate">{counters.co2}K</div>
                  <div className="text-text-light">Tonnes CO₂ Reduced</div>
            </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background-graphite relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-text-white mb-4 font-heading">
              What Our Customers Say
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="rounded-2xl card-zoom hover-lift animate-fade-up group relative overflow-hidden neon-border-moving"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="bg-background-navy rounded-2xl p-8 border border-primary/20 hover:border-accent/50 h-full">
                <div className="flex items-center space-x-4 mb-6">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                      className="w-16 h-16 rounded-full border-2 border-primary"
                  />
                  <div>
                      <h4 className="text-text-white font-bold font-heading">{testimonial.name}</h4>
                      <p className="text-text-light text-sm">{testimonial.role}</p>
                      <p className="text-primary text-sm">{testimonial.company}</p>
                    </div>
                  </div>
                  <p className="text-text-light mb-4 leading-relaxed italic">"{testimonial.quote}"</p>
                  <div className="inline-block px-4 py-2 bg-primary/20 rounded-full text-accent text-sm font-semibold">
                    {testimonial.systemType}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-background-navy relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-text-white mb-4 font-heading">
              Featured Projects
            </h2>
            <p className="text-xl text-text-light">
              Powering Pakistan's leading industries
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group relative rounded-2xl overflow-hidden cursor-pointer card-zoom hover-lift animate-fade-up neon-border-moving"
                style={{ animationDelay: `${index * 250}ms` }}
              >

                <div className="aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background-graphite via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500 relative z-20">
                  <h3 className="text-2xl font-bold text-text-white mb-2 font-heading">{project.name}</h3>
                  <p className="text-accent font-semibold">{project.capacity}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="px-8 py-4 bg-gradient-accent text-text-white font-bold rounded-full btn-glow btn-ripple">
              View All Projects
            </button>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-gold relative overflow-hidden">
        {/* Background Image with Parallax Effect */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-15"
          style={{
            backgroundImage: 'url("https://images.pexels.com/photos/2800832/pexels-photo-2800832.jpeg?auto=compress&cs=tinysrgb&w=1920")',
            backgroundAttachment: 'fixed',
            backgroundPosition: 'center center',
          }}
        />
        
        {/* Subtle Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-accent/5" />

        <div className="relative max-w-5xl mx-auto px-6 lg:px-8 text-center">
          {/* Main Content */}
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-background-navy font-heading leading-tight">
            Earn Rewards for Every Referral
          </h2>
            <p className="text-xl text-background-navy/90 max-w-3xl mx-auto leading-relaxed">
              Refer SkyElectric to your Family or Friends & earn cash reward with SkyElectric Referral App
            </p>
            <p className="text-lg text-background-navy/80 max-w-2xl mx-auto">
              Share the benefit of switching to clean energy and help change the world
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12">
            <button className="group px-8 py-4 bg-background-navy text-accent font-bold rounded-full btn-glow-accent btn-ripple flex items-center space-x-2 shadow-lg">
            <span>Join Referral Program</span>
              <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-6 py-3 border-2 border-background-navy text-background-navy font-semibold rounded-full btn-glow btn-ripple">
              Learn More
          </button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 pt-8 border-t border-background-navy/20">
            <p className="text-background-navy/70 text-sm mb-4">Trusted by thousands of satisfied customers</p>
            <div className="flex justify-center items-center space-x-8 opacity-70">
              <div className="text-background-navy font-semibold">NEPRA Certified</div>
              <div className="w-1 h-1 bg-background-navy rounded-full" />
              <div className="text-background-navy font-semibold">ISO 9001</div>
              <div className="w-1 h-1 bg-background-navy rounded-full" />
              <div className="text-background-navy font-semibold">24/7 Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Preview Section */}
      <section className="py-24 bg-background-navy relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-text-white mb-6 font-heading animate-fade-in">
              Solar Intelligence Dashboard
            </h2>
            <p className="text-xl text-text-light max-w-3xl mx-auto animate-fade-up delay-300">
              Real-time analytics and insights from Pakistan's leading smart solar platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {/* Total Installations Card */}
            <div className="rounded-2xl hover-lift card-zoom animate-fade-up neon-border-moving">
              <div className="bg-background-graphite rounded-2xl p-8 h-full">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center mr-4">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-text-white">Total Installations</h3>
                </div>
                <div className="text-4xl font-bold text-primary-500 mb-2">
                  <AnimatedCounter end={15000} />
                </div>
                <p className="text-text-light text-sm">Solar systems across Pakistan</p>
                <div className="mt-4 w-full bg-background-navy rounded-full h-2">
                  <div className="bg-gradient-to-r from-primary-500 to-accent-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>
            </div>

            {/* Energy Production Card */}
            <div className="rounded-2xl hover-lift card-zoom animate-fade-up delay-200 neon-border-moving">
              <div className="bg-background-graphite rounded-2xl p-8 h-full">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-primary-500 rounded-full flex items-center justify-center mr-4">
                    <Sun className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-text-white">Energy Produced</h3>
                </div>
                <div className="text-4xl font-bold text-accent-500 mb-2">
                  <AnimatedCounter end={554} suffix=" MW" />
                </div>
                <p className="text-text-light text-sm">Total solar capacity</p>
                <div className="mt-4 w-full bg-background-navy rounded-full h-2">
                  <div className="bg-gradient-to-r from-accent-500 to-primary-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                </div>
              </div>
            </div>

            {/* CO2 Saved Card */}
            <div className="rounded-2xl hover-lift card-zoom animate-fade-up delay-400 neon-border-moving">
              <div className="bg-background-graphite rounded-2xl p-8 h-full">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mr-4">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-text-white">CO₂ Saved</h3>
                </div>
                <div className="text-4xl font-bold text-green-500 mb-2">
                  <AnimatedCounter end={386} suffix=" tons" />
                </div>
                <p className="text-text-light text-sm">Environmental impact</p>
                <div className="mt-4 w-full bg-background-navy rounded-full h-2">
                  <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full" style={{ width: '78%' }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <button 
              onClick={() => onNavigate('dashboard')}
              className="px-8 py-4 bg-gradient-gold text-background-navy font-bold text-lg rounded-full btn-glow-accent btn-ripple hover:scale-105 transition-all duration-300"
            >
              View Full Dashboard
            </button>
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="py-24 bg-background-graphite relative overflow-hidden">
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
              Value Proposition
            </h2>
            <p className="text-xl text-text-light">Why choose SkyElectric for your solar needs</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: '⭐',
                title: 'Unique Features and Benefits',
                description: 'Advanced technology, reliability, energy efficiency and long term cost saving',
                color: 'from-primary to-primary-light'
              },
              {
                icon: '🏆',
                title: 'Quality Assurance',
                description: 'Highest quality and durability of SkyElectric solar solutions using tier 1 material only',
                color: 'from-accent to-accent-light'
              },
              {
                icon: '⚙️',
                title: 'Customized Solutions',
                description: 'Tailored solutions for residential, commercial, or industrial applications',
                color: 'from-primary to-accent'
              },
              {
                icon: '💡',
                title: 'Continuous Innovation',
                description: 'Regularly introducing new features, updates, and product improvements',
                color: 'from-accent to-primary'
              },
              {
                icon: '🌟',
                title: 'Seamless Customer Experience',
                description: 'Exceptional customer service and 24/7 after sales support with quick installation',
                color: 'from-primary to-primary-dark'
              },
              {
                icon: '🛡️',
                title: 'Long-Term Warranty',
                description: 'Reliable warranty and after sales services for complete peace of mind',
                color: 'from-accent to-accent-dark'
              },
            ].map((value, index) => (
              <div
                key={index}
                className="rounded-2xl transition-all duration-500 hover:scale-105 hover-lift card-zoom animate-fade-up group neon-border-moving"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="bg-background-navy rounded-2xl p-8 border border-primary/20 hover:border-accent/50 h-full">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${value.color} p-1 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <div className="w-full h-full bg-background-navy rounded-xl flex items-center justify-center">
                      <span className="text-2xl">{value.icon}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-text-white mb-3 font-heading">{value.title}</h3>
                  <p className="text-text-light leading-relaxed">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ready to Go Solar Section */}
      <section className="py-24 bg-gradient-primary relative overflow-hidden">
        {/* Particle Overlay */}
        <div className="absolute inset-0 opacity-10">
          {[...Array(12)].map((_, i) => (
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
            <h2 className="text-4xl md:text-5xl font-bold text-text-white mb-8 font-heading animate-fade-in">
            Ready to Go Solar?
          </h2>
            <p className="text-xl text-text-light mb-12 max-w-2xl mx-auto animate-fade-up delay-300">
            Talk to our experts today and start your journey to clean, reliable energy.
          </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center animate-slide-up delay-500">
            <button className="px-10 py-5 bg-gradient-gold text-background-navy font-bold text-xl rounded-full btn-glow-accent btn-ripple hover:scale-105 transition-all duration-300 flex items-center group">
              <Zap className="w-6 h-6 mr-3 group-hover:rotate-12 transition-transform duration-300" />
              Get Free Consultation
            </button>
            <button className="px-10 py-5 border-2 border-text-white text-text-white font-bold text-xl rounded-full btn-glow btn-ripple hover:scale-105 transition-all duration-300 flex items-center group">
              <Phone className="w-6 h-6 mr-3 group-hover:scale-110 transition-transform duration-300" />
              Call 0800 77 759
            </button>
          </div>
        </div>
      </section>

      {/* SkySecure App Section (moved above footer, after Ready to Go Solar) */}
      <section className="py-24 bg-background-graphite relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left: App image (larger) */}
            <div className="w-full flex justify-center md:justify-start">
              <img
                src="/img/solar.png"
                alt="SkySecure Mobile App"
                className="w-full max-w-md md:max-w-lg object-contain drop-shadow-2xl"
              />
            </div>

            {/* Right: Content */}
            <div className="text-left">
              <h2 className="text-3xl md:text-4xl font-bold text-text-white mb-4 font-heading">SkySecure App</h2>
              <p className="text-lg text-text-light mb-6 max-w-xl">
                Monitor your system in real-time, track savings, and get alerts with SkySecure.
                Stay in control anywhere, anytime.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3 bg-gradient-gold text-black font-semibold rounded-full btn-glow-accent btn-ripple"
                >
                  Explore SkySecure App
                </button>
                <a
                  href="#why-skyelectric-section"
                  className="px-6 py-3 border-2 border-primary text-text-white font-semibold rounded-full btn-glow"
                >
                  Learn More
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Popup Modal */}
      {showVideoPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 animate-fade-in">
          <div className="relative max-w-4xl w-full mx-4">
            <button
              onClick={() => setShowVideoPopup(false)}
              className="absolute -top-12 right-0 text-white hover:text-accent transition-colors duration-300 z-10"
            >
              <X className="w-8 h-8" />
            </button>
            <div className="relative w-full h-0 pb-[56.25%] bg-black rounded-lg overflow-hidden">
              <video
                className="absolute top-0 left-0 w-full h-full"
                controls
                autoPlay
                muted
                loop
              >
                <source src="/Website Images/Shaan Offshoot.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
