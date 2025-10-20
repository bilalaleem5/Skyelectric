import { Target, Eye, Award, Users, Lightbulb, Heart, Shield, TrendingUp, CheckCircle, Briefcase, Zap, Globe, Building2 } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function AboutPage() {
  const [visibleTimelineItems, setVisibleTimelineItems] = useState<number[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleTimelineItems(prev => [...prev, index]);
          }
        });
      },
      { threshold: 0.5 }
    );

    const timelineElements = document.querySelectorAll('.timeline-item');
    timelineElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const timeline = [
    { year: '2012', event: 'Founded by visionary engineers', milestone: 'Company Established' },
    { year: '2015', event: 'SmartFlow technology launched', milestone: 'Innovation Breakthrough' },
    { year: '2018', event: '5,000+ installations milestone', milestone: 'Market Leadership' },
    { year: '2021', event: 'ISO Certified & NEPRA Approved', milestone: 'Global Recognition' },
    { year: '2024', event: '15,000+ homes & businesses powered', milestone: 'Industry Dominance' },
  ];

  const values = [
    { icon: Shield, title: 'Reliability', description: 'Consistent, dependable energy solutions you can trust' },
    { icon: Lightbulb, title: 'Innovation', description: 'Cutting-edge AI and smart technology integration' },
    { icon: Heart, title: 'Integrity', description: 'Transparent processes and honest communication' },
    { icon: TrendingUp, title: 'Sustainability', description: 'Committed to a cleaner, greener Pakistan' },
    { icon: Users, title: 'Customer Focus', description: '24/7 support and personalized solutions' },
    { icon: Award, title: 'Excellence', description: 'Industry-leading quality and performance' },
  ];

  const leaders = [
    {
          name: 'Ashar Aziz',
          role: 'Executive Chairman',
          image: '/img/ashar.jpg',
          bio: 'Ashar Aziz is the Founder, Executive Chairman of SkyElectric Inc. He is also the creator of the core energy intelligence and management technologies embedded in the SkyElectric Smart Solar System. In 2018, Mr. Aziz received the most prestigious National award, Sitara-e-Imtiaz for his services in IT Industry. Previously, Ashar founded FireEye, Inc., (NASDAQ:FEYE), a global cyber-security company, in 2004. He served as the CEO of FireEye from 2004 until November 2012 and also served as its Board Vice Chairman, CFO and CTO. Prior to FireEye, he founded Terraspring, Inc., and also served as the CTO of Sun Microsystems, Inc. N1 program. Before founding Terraspring, he spent 12 years at Sun Microsystems, Inc. as a Distinguished Engineer. He has over 80 patents in the areas of networking, network security, and data center virtualization. Mr. Aziz also has the honor of receiving the Ernst and Young Entrepreneur of the Year award. Ashar graduated from MIT with a BS in Electrical Engineering and Computer Science. Mr. Aziz later received the University of California Regents fellowship at the University of California at Berkeley where he completed his MS in Electrical Engineering Computer Science.',
        },
        {
          name: 'Sohaib Asif Sipra',
          role: 'Chief Executive Officer',
          image: '/img/Shoaib.jpeg',
          bio: 'Sohaib Asif Sipra is the Chief Executive Officer of SkyElectric Pvt. Ltd., Pakistan\'s leading smart solar and energy storage company. With over two decades of experience in renewable energy, Sohaib has played a pivotal role in building and scaling SkyElectric\'s national operations since its inception. Prior to becoming CEO, Sohaib held key leadership positions within SkyElectric, overseeing sales, operations, and business development across residential, corporate, and industrial segments. He also served in senior roles at Wateen Telecom as Vice President Energy Solutions, and at REON Energy, where he led solar and bioenergy initiatives across corporate, government, and donor-funded projects. In addition to his corporate experience, Sohaib successfully launched four startups, reflecting his entrepreneurial drive and deep understanding of Pakistan\'s energy and technology landscape. He is widely recognized for his ability to lead cross-functional teams, drive strategic growth, and advocate for sustainable energy practices. Sohaib holds a strong vision for accelerating Pakistan\'s transition to clean, reliable, and intelligent energy systems, and is committed to making SkyElectric a key driver of that transformation.',
    },
  ];

  const awards = [
    'Best Solar Company Pakistan 2023',
    'Innovation Excellence Award 2022',
    'Green Energy Leader 2021',
    'Customer Service Excellence 2023',
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section with Interactive Background */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Interactive Background Image - Solar Farm Aerial View */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105 hover:scale-100 transition-transform duration-1000"
          style={{
            backgroundImage: 'url("https://images.pexels.com/photos/433308/pexels-photo-433308.jpeg?auto=compress&cs=tinysrgb&w=1920")',
            backgroundAttachment: 'fixed',
            backgroundPosition: 'center center',
          }}
        />

        {/* Interactive Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-background-navy/80 via-background-navy/60 to-background-navy/90" />

        {/* Interactive Energy Particles */}
        <div className="absolute inset-0 opacity-30">
          {[...Array(25)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-accent rounded-full animate-pulse cursor-pointer hover:scale-150 transition-all duration-500"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>

        {/* Interactive Solar Panel Grid Overlay */}
        <div className="absolute inset-0 opacity-20">
          <div className="grid grid-cols-8 grid-rows-6 h-full w-full">
            {[...Array(48)].map((_, i) => (
              <div
                key={i}
                className="border border-accent/30 hover:border-accent/80 hover:bg-accent/10 transition-all duration-500 cursor-pointer"
                style={{
                  animationDelay: `${i * 50}ms`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Interactive Glow Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse hover:opacity-40 transition-opacity duration-500 cursor-pointer" />
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-700 hover:opacity-40 transition-opacity duration-500 cursor-pointer" />
          <div className="absolute bottom-1/4 left-1/2 w-64 h-64 bg-accent rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-pulse delay-1000 hover:opacity-30 transition-opacity duration-500 cursor-pointer" />
        </div>

        {/* Interactive Data Visualization */}
        <div className="absolute top-20 right-20 opacity-60 hover:opacity-100 transition-opacity duration-500">
          <div className="bg-background-navy/50 backdrop-blur-lg rounded-2xl p-6 border border-accent/30 hover:border-accent/60 transition-all duration-500">
            <div className="text-accent text-2xl font-bold">15,000+</div>
            <div className="text-text-light text-sm">Systems Installed</div>
          </div>
        </div>

        <div className="absolute bottom-20 left-20 opacity-60 hover:opacity-100 transition-opacity duration-500">
          <div className="bg-background-navy/50 backdrop-blur-lg rounded-2xl p-6 border border-primary/30 hover:border-primary/60 transition-all duration-500">
            <div className="text-primary text-2xl font-bold">554 GWh</div>
            <div className="text-text-light text-sm">Energy Produced</div>
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-text-white mb-6 animate-fade-in font-heading hover:text-accent transition-colors duration-500 cursor-pointer">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary hover:from-primary hover:to-accent transition-all duration-500">SkyElectric</span>
          </h1>
          <p className="text-xl md:text-2xl text-text-light max-w-4xl mx-auto leading-relaxed animate-fade-up delay-300 hover:text-accent transition-colors duration-500">
            Pakistan's pioneering smart solar energy company, transforming how the nation powers its future through intelligent, reliable, and sustainable energy solutions.
          </p>
          
          {/* Interactive Stats */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade-up delay-500">
            <div className="group cursor-pointer">
              <div className="text-4xl font-bold text-accent mb-2 group-hover:scale-110 transition-transform duration-300">10+</div>
              <div className="text-text-light group-hover:text-accent transition-colors duration-300">Years of Excellence</div>
            </div>
            <div className="group cursor-pointer">
              <div className="text-4xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform duration-300">24/7</div>
              <div className="text-text-light group-hover:text-primary transition-colors duration-300">Support Available</div>
            </div>
            <div className="group cursor-pointer">
              <div className="text-4xl font-bold text-accent mb-2 group-hover:scale-110 transition-transform duration-300">100%</div>
              <div className="text-text-light group-hover:text-accent transition-colors duration-300">Customer Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background-graphite relative overflow-hidden">
        {/* Particle Overlay */}
        <div className="absolute inset-0 opacity-5">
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

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-text-white mb-4 font-heading animate-fade-in">Our Journey</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto" />
          </div>

          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-accent to-primary transform -translate-x-1/2" />

            {timeline.map((item, index) => (
              <div 
                key={index} 
                className={`timeline-item relative flex items-center mb-16 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                data-index={index}
              >
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-12 text-right' : 'pl-12 text-left'}`}>
                  <div className={`bg-background-navy rounded-2xl p-8 border transition-all duration-1000 ${
                    visibleTimelineItems.includes(index) 
                      ? 'border-accent/50 shadow-glow-soft scale-105' 
                      : 'border-primary/20 hover:border-accent/50'
                  }`}>
                    <div className="text-3xl font-bold text-accent mb-2 animate-fade-up">{item.year}</div>
                    <div className="text-xl font-semibold text-text-white mb-2 animate-fade-up delay-200">{item.milestone}</div>
                    <div className="text-text-light animate-fade-up delay-300">{item.event}</div>
                  </div>
                </div>

                <div className={`absolute left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full border-4 border-background-graphite z-10 transition-all duration-1000 ${
                  visibleTimelineItems.includes(index) 
                    ? 'bg-gradient-to-r from-accent to-primary shadow-glow-accent scale-125' 
                    : 'bg-gradient-to-r from-primary to-accent'
                }`} />
              </div>
            ))}
          </div>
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Vision Card */}
            <div className="group relative bg-background-graphite/50 rounded-3xl p-10 border border-primary/20 hover:border-accent/50 transition-all duration-500 hover:scale-105 card-zoom overflow-hidden">
              {/* Neon Ring Light Effect */}
              <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500 z-0">
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-accent via-primary to-accent p-[2px]">
                  <div className="w-full h-full bg-background-graphite/50 rounded-3xl"></div>
                </div>
              </div>

              <div className="relative z-10">
                <div className="flex items-center space-x-4 mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Eye className="h-8 w-8 text-background-navy" />
                  </div>
                  <h2 className="text-4xl font-bold text-text-white font-heading">Our Vision</h2>
                </div>
                <p className="text-lg text-text-light leading-relaxed mb-8 animate-fade-up">
                To make clean, reliable, and affordable energy accessible to every home, business, and industry across Pakistan, creating a sustainable future powered by intelligent solar technology.
              </p>
              <div className="space-y-4">
                {['Zero carbon footprint nationwide', 'Energy independence for all', 'Affordable clean power'].map((item, i) => (
                    <div key={i} className="flex items-center space-x-3 animate-fade-up" style={{ animationDelay: `${i * 100}ms` }}>
                      <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                        <CheckCircle className="h-4 w-4 text-background-navy" />
                      </div>
                      <span className="text-text-light">{item}</span>
                  </div>
                ))}
                </div>
              </div>
            </div>

            {/* Mission Card */}
            <div className="group relative bg-background-graphite/50 rounded-3xl p-10 border border-primary/20 hover:border-accent/50 transition-all duration-500 hover:scale-105 card-zoom overflow-hidden">
              {/* Neon Ring Light Effect */}
              <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500 z-0">
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-primary via-accent to-primary p-[2px]">
                  <div className="w-full h-full bg-background-graphite/50 rounded-3xl"></div>
                </div>
              </div>

              <div className="relative z-10">
                <div className="flex items-center space-x-4 mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Target className="h-8 w-8 text-background-navy" />
                  </div>
                  <h2 className="text-4xl font-bold text-text-white font-heading">Our Mission</h2>
                </div>
                <p className="text-lg text-text-light leading-relaxed mb-8 animate-fade-up">
                To build Pakistan's largest distributed solar and storage network, managed through cloud-based AI, delivering unmatched reliability, efficiency, and customer value.
              </p>
              <div className="space-y-4">
                {['AI-powered energy optimization', '24/7 monitoring & support', 'Seamless grid integration'].map((item, i) => (
                    <div key={i} className="flex items-center space-x-3 animate-fade-up" style={{ animationDelay: `${i * 100}ms` }}>
                      <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                        <CheckCircle className="h-4 w-4 text-background-navy" />
                      </div>
                      <span className="text-text-light">{item}</span>
                  </div>
                ))}
                </div>
              </div>
            </div>
          </div>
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
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-text-white mb-4 font-heading animate-fade-in">Our Core Values</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="group bg-background-navy rounded-2xl p-8 border border-primary/20 hover:border-accent/50 transition-all duration-500 hover:scale-105 text-center card-zoom animate-fade-up relative overflow-hidden"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Neon Ring Light Effect */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-500 z-0">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-accent via-primary to-accent p-[2px]">
                    <div className="w-full h-full bg-background-navy rounded-2xl"></div>
                  </div>
                </div>

                <div className="relative z-10">
                <div className="relative inline-block mb-6">
                    <value.icon className="h-16 w-16 text-accent mx-auto group-hover:scale-110 transition-transform duration-300" />
                    <div className="absolute inset-0 blur-2xl bg-accent opacity-30 group-hover:opacity-50 transition-opacity" />
                  </div>
                  <h3 className="text-2xl font-bold text-text-white mb-3 font-heading">{value.title}</h3>
                  <p className="text-text-light leading-relaxed">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

          <section className="py-24 bg-background-navy relative overflow-hidden">
            {/* Particle Overlay */}
            <div className="absolute inset-0 opacity-5">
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
                <h2 className="text-4xl md:text-5xl font-bold text-text-white mb-4 font-heading animate-fade-in">Leadership Team</h2>
                <p className="text-xl text-text-light animate-fade-up delay-300">Visionaries driving Pakistan's energy revolution</p>
          </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {leaders.map((leader, index) => (
              <div
                key={index}
                    className="group relative h-[500px] w-full cursor-pointer animate-fade-up"
                    style={{ animationDelay: `${index * 200}ms` }}
                    onMouseEnter={() => setHoveredCard(index)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    {/* Flip Card Container */}
                    <div className={`relative w-full h-full transition-transform duration-700 ${
                      hoveredCard === index ? 'rotate-y-180' : ''
                    }`} style={{ transformStyle: 'preserve-3d' }}>
                      
                      {/* Front of Card - Image, Name, Designation, Catchy Line */}
                      <div 
                        className="absolute inset-0 w-full h-full bg-background-graphite rounded-2xl overflow-hidden border border-primary/20 hover:border-accent/50 transition-all duration-500"
                        style={{ backfaceVisibility: 'hidden' }}
                      >
                        {/* Neon Ring Light Effect */}
                        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-500 z-0">
                          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-accent via-primary to-accent p-[2px]">
                            <div className="w-full h-full bg-background-graphite rounded-2xl"></div>
                          </div>
                        </div>

                        {/* Image Section - Full Width and Height */}
                        <div className="h-3/5 overflow-hidden relative">
                  <img
                    src={leader.image}
                    alt={leader.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            onError={(e) => {
                              // Fallback to placeholder if image not found
                              e.currentTarget.src = 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400';
                            }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-background-graphite via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        </div>

                        {/* Text Section */}
                        <div className="p-6 relative z-10 h-2/5 flex flex-col justify-center">
                          <h3 className="text-2xl font-bold text-text-white mb-2 font-heading text-center">{leader.name}</h3>
                          <p className="text-accent font-semibold mb-3 text-center">{leader.role}</p>
                          <p className="text-text-light text-sm text-center italic">
                            {index === 0 
                              ? "Visionary leader transforming Pakistan's energy future" 
                              : "Driving sustainable energy innovation across Pakistan"
                            }
                          </p>
                          <div className="mt-2 text-center">
                            <p className="text-primary text-xs">Hover to view full bio</p>
                          </div>
                        </div>
                      </div>

                      {/* Back of Card - Full Details */}
                      <div 
                        className="absolute inset-0 w-full h-full bg-background-graphite rounded-2xl overflow-hidden border border-accent/50"
                        style={{ 
                          backfaceVisibility: 'hidden',
                          transform: 'rotateY(180deg)'
                        }}
                      >
                        {/* Neon Ring Light Effect */}
                        <div className="absolute inset-0 rounded-2xl opacity-100 transition-all duration-500 z-0">
                          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-accent via-primary to-accent p-[2px]">
                            <div className="w-full h-full bg-background-graphite rounded-2xl"></div>
                          </div>
                        </div>

                        <div className="p-6 relative z-10 h-full overflow-y-auto">
                          <h3 className="text-2xl font-bold text-text-white mb-2 font-heading">{leader.name}</h3>
                          <p className="text-accent font-semibold mb-4">{leader.role}</p>
                          <p className="text-text-light text-sm leading-relaxed">{leader.bio}</p>
                          <div className="mt-6 text-center">
                            <p className="text-accent text-xs">Move mouse away to flip back</p>
                          </div>
                        </div>
                </div>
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
            <h2 className="text-4xl md:text-5xl font-bold text-text-white mb-4 font-heading animate-fade-in">Awards & Recognition</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {awards.map((award, index) => (
              <div
                key={index}
                className="bg-background-navy rounded-2xl p-8 border border-primary/20 hover:border-accent/50 transition-all duration-500 hover:scale-105 text-center card-zoom animate-fade-up relative overflow-hidden group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Neon Ring Light Effect */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-500 z-0">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-accent via-primary to-accent p-[2px]">
                    <div className="w-full h-full bg-background-navy rounded-2xl"></div>
                  </div>
                </div>

                <div className="relative z-10">
                  <Award className="h-16 w-16 text-accent mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <p className="text-text-white font-semibold">{award}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

          {/* SkyElectric Energy Impact */}
          <section className="py-24 bg-background-graphite relative overflow-hidden">
            {/* Particle Overlay */}
            <div className="absolute inset-0 opacity-5">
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
              <div className="text-center mb-16 animate-fade-up">
                <h2 className="text-4xl md:text-5xl font-bold text-text-white mb-4 font-heading">
                  SkyElectric Energy Impact
                </h2>
                <p className="text-xl text-text-light">Our contribution to Pakistan's clean energy future</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {[
                  { icon: '☀️', value: '444 GWh', label: 'Solar Produced' },
                  { icon: '⚡', value: '309 GWh', label: 'Solar Exported' },
                  { icon: '🏠', value: '134 GWh', label: 'Solar Self Consumed' },
                  { icon: '🔋', value: '55 GWh', label: 'Battery Load' },
                  { icon: '⚡', value: '7509 Years', label: 'Outage Served' },
                  { icon: '🌱', value: '309k Tonnes', label: 'CO₂ Reduced' },
                  { icon: '📊', value: '3kW to 6MW', label: 'System Size' },
                  { icon: '🏠', value: '10,000+', label: 'Live Systems' },
                ].map((impact, index) => (
                  <div
                    key={index}
                    className="bg-background-navy rounded-2xl p-8 border border-primary/20 hover:border-accent/50 transition-all duration-500 hover:scale-105 text-center hover-lift card-zoom animate-fade-up group"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{impact.icon}</div>
                    <div className="text-3xl font-bold text-accent mb-2">{impact.value}</div>
                    <div className="text-text-light font-semibold">{impact.label}</div>
                  </div>
                ))}
              </div>

              <div className="text-center mt-8 animate-fade-up delay-1000">
                <p className="text-text-light text-sm italic">*This data is as of 30th June 2025</p>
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
              <Briefcase className="h-20 w-20 mx-auto mb-6 text-text-white animate-gentle-bounce" />
              <h2 className="text-4xl md:text-5xl font-bold text-text-white mb-4 font-heading animate-fade-in">Join Our Team</h2>
              <p className="text-xl text-text-light mb-8 animate-fade-up delay-300">
            Be part of Pakistan's energy transformation. We're looking for passionate individuals who want to make a difference.
          </p>
              <button className="px-8 py-4 bg-gradient-gold text-background-navy font-bold rounded-full hover:bg-white transition-all duration-300 hover:scale-105 btn-glow-accent btn-ripple animate-slide-up delay-500">
            View Open Positions
          </button>
        </div>
      </section>
    </div>
  );
}
