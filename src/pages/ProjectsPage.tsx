import { MapPin, Zap, Building2, Home, Factory, CheckCircle, Download } from 'lucide-react';
import { useState } from 'react';

export default function ProjectsPage() {
  const [filter, setFilter] = useState<'all' | 'residential' | 'commercial' | 'industrial'>('all');

  const projects = [
    {
      id: 1,
      name: 'Saif Textile Mills',
      location: 'Faisalabad',
      capacity: '10MW',
      type: 'industrial',
      category: 'Industrial',
      image: 'https://images.pexels.com/photos/236698/pexels-photo-236698.jpeg?auto=compress&cs=tinysrgb&w=800',
      year: '2023',
      savings: '85%',
    },
    {
      id: 2,
      name: 'Berger Paints Pakistan',
      location: 'Karachi',
      capacity: '604kW',
      type: 'commercial',
      category: 'Commercial',
      image: 'https://images.pexels.com/photos/1647962/pexels-photo-1647962.jpeg?auto=compress&cs=tinysrgb&w=800',
      year: '2023',
      savings: '78%',
    },
    {
      id: 3,
      name: 'Leathertex Industries',
      location: 'Sialkot',
      capacity: '312kW',
      type: 'industrial',
      category: 'Industrial',
      image: 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=800',
      year: '2022',
      savings: '82%',
    },
    {
      id: 4,
      name: 'DHA Phase 5 Residence',
      location: 'Lahore',
      capacity: '15kW',
      type: 'residential',
      category: 'Residential',
      image: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800',
      year: '2023',
      savings: '90%',
    },
    {
      id: 5,
      name: 'Nishat Mills Ltd.',
      location: 'Faisalabad',
      capacity: '8.5MW',
      type: 'industrial',
      category: 'Industrial',
      image: 'https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=800',
      year: '2022',
      savings: '80%',
    },
    {
      id: 6,
      name: 'Bahria Town Office Complex',
      location: 'Islamabad',
      capacity: '250kW',
      type: 'commercial',
      category: 'Commercial',
      image: 'https://images.pexels.com/photos/1098982/pexels-photo-1098982.jpeg?auto=compress&cs=tinysrgb&w=800',
      year: '2023',
      savings: '75%',
    },
    {
      id: 7,
      name: 'Gulberg Luxury Villa',
      location: 'Lahore',
      capacity: '12kW',
      type: 'residential',
      category: 'Residential',
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
      year: '2023',
      savings: '88%',
    },
    {
      id: 8,
      name: 'Al-Karam Textile',
      location: 'Karachi',
      capacity: '5.2MW',
      type: 'industrial',
      category: 'Industrial',
      image: 'https://images.pexels.com/photos/162553/keys-workshop-mechanic-tools-162553.jpeg?auto=compress&cs=tinysrgb&w=800',
      year: '2022',
      savings: '83%',
    },
    {
      id: 9,
      name: 'Emporium Mall',
      location: 'Lahore',
      capacity: '450kW',
      type: 'commercial',
      category: 'Commercial',
      image: 'https://images.pexels.com/photos/264507/pexels-photo-264507.jpeg?auto=compress&cs=tinysrgb&w=800',
      year: '2023',
      savings: '72%',
    },
  ];

  const regions = [
    { name: 'Punjab', count: 156, color: '#0072BC' },
    { name: 'Sindh', count: 89, color: '#FFD100' },
    { name: 'KPK', count: 45, color: '#0072BC' },
    { name: 'Balochistan', count: 18, color: '#FFD100' },
  ];

  const stats = [
    { label: 'Total Projects', value: '308+', icon: CheckCircle },
    { label: 'Total Capacity', value: '45MW+', icon: Zap },
    { label: 'Cities Covered', value: '42', icon: MapPin },
    { label: 'Happy Clients', value: '280+', icon: Building2 },
  ];

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter(p => p.type === filter);

  return (
    <div className="min-h-screen pt-20">
      <section className="relative py-32 bg-gradient-to-br from-[#001B33] via-[#0A0A0A] to-[#001B33] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-[#FFD100] rounded-full animate-pulse"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            />
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD100] to-[#0072BC]">Projects</span>
          </h1>
          <p className="text-xl md:text-2xl text-[#E6E6E6] max-w-4xl mx-auto leading-relaxed">
            Powering Pakistan one installation at a time. Explore our portfolio of successful solar deployments.
          </p>
        </div>
      </section>

      {/* Nationwide Presence and Customer Base */}
      <section className="py-24 bg-background-graphite relative overflow-hidden">
        {/* Background Image - Solar panels with city skyline */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{
            backgroundImage: 'url("https://images.pexels.com/photos/159358/solar-panel-array-power-sun-electricity-159358.jpeg?auto=compress&cs=tinysrgb&w=1920")',
            backgroundAttachment: 'fixed',
            backgroundPosition: 'center center',
          }}
        />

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

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-bold text-text-white mb-4 font-heading">
              Nationwide Presence and Customer Base
            </h2>
            <p className="text-xl text-text-light">SkyElectric Nationwide Customer Base</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Statistics */}
            <div className="grid grid-cols-2 gap-8">
              {[
                { value: '10,000+', label: 'Live Systems', icon: '🏠' },
                { value: '100+', label: 'Cities', icon: '🏙️' },
                { value: '100+', label: 'R&D Team', icon: '🔬' },
                { value: '250+', label: 'Field Engineering Force', icon: '⚙️' },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="bg-background-navy/80 backdrop-blur-lg rounded-2xl p-8 border border-primary/20 hover:border-accent/50 transition-all duration-500 hover:scale-105 text-center hover-lift card-zoom animate-fade-up group"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="text-4xl mb-4">{stat.icon}</div>
                  <div className="text-4xl font-bold text-accent mb-2">{stat.value}</div>
                  <div className="text-text-light font-semibold">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Pakistan Map with Cities */}
            <div className="relative">
              <div className="bg-background-navy/80 backdrop-blur-lg rounded-2xl p-8 border border-primary/20 hover:border-accent/50 transition-all duration-500 animate-fade-up">
                <h3 className="text-2xl font-bold text-text-white mb-6 text-center font-heading">Cities We Serve</h3>
                <div className="relative">
                  {/* Simplified Pakistan Map */}
                  <div className="w-full h-80 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl relative overflow-hidden">
                    {/* Map outline */}
                    <div className="absolute inset-4 border-2 border-accent/30 rounded-lg"></div>
                    
                    {/* City Pins */}
                    {[
                      { city: 'Peshawar', x: '15%', y: '25%' },
                      { city: 'Islamabad', x: '35%', y: '30%' },
                      { city: 'Lahore', x: '45%', y: '40%' },
                      { city: 'Karachi', x: '60%', y: '70%' },
                      { city: 'Quetta', x: '25%', y: '60%' },
                      { city: 'Gilgit', x: '20%', y: '15%' },
                    ].map((pin, index) => (
                      <div
                        key={pin.city}
                        className="absolute animate-pulse"
                        style={{ left: pin.x, top: pin.y }}
                      >
                        <div className="w-4 h-4 bg-accent rounded-full shadow-glow-accent"></div>
                        <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-text-white font-semibold whitespace-nowrap">
                          {pin.city}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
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
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-background-graphite rounded-2xl p-8 border border-primary/20 hover:border-accent/50 transition-all duration-500 hover:scale-105 text-center hover-lift card-zoom animate-fade-up group"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <stat.icon className="h-12 w-12 text-accent mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                <div className="text-4xl font-bold text-text-white mb-2">{stat.value}</div>
                <div className="text-text-light">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#001B33]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Nationwide Coverage
            </h2>
            <p className="text-xl text-[#E6E6E6]">Delivering solar solutions across Pakistan</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {regions.map((region, index) => (
              <div
                key={index}
                className="bg-[#0A0A0A] rounded-2xl p-8 border border-[#0072BC]/20 text-center hover:scale-105 transition-transform duration-500"
              >
                <MapPin className="h-12 w-12 mx-auto mb-4" style={{ color: region.color }} />
                <h3 className="text-2xl font-bold text-white mb-2">{region.name}</h3>
                <p className="text-4xl font-bold text-[#FFD100]">{region.count}</p>
                <p className="text-[#E6E6E6] text-sm mt-2">Installations</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-6 md:mb-0">Featured Installations</h2>
            <div className="flex flex-wrap gap-4">
              {[
                { label: 'All Projects', value: 'all' },
                { label: 'Residential', value: 'residential' },
                { label: 'Commercial', value: 'commercial' },
                { label: 'Industrial', value: 'industrial' },
              ].map((btn) => (
                <button
                  key={btn.value}
                  onClick={() => setFilter(btn.value as any)}
                  className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                    filter === btn.value
                      ? 'bg-gradient-to-r from-[#FFD100] to-[#FFA500] text-[#0A0A0A]'
                      : 'bg-[#001B33] text-[#E6E6E6] hover:bg-[#0072BC] hover:text-white border border-[#0072BC]/20'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group relative bg-[#001B33] rounded-2xl overflow-hidden border border-[#0072BC]/20 hover:border-[#FFD100]/50 transition-all duration-500 hover:scale-105"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>

                <div className="absolute top-4 right-4 px-4 py-2 bg-[#0072BC] rounded-full text-white text-sm font-semibold">
                  {project.category}
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-[#FFD100] transition-colors">
                    {project.name}
                  </h3>
                  <div className="flex items-center space-x-2 text-[#E6E6E6] mb-4">
                    <MapPin className="h-4 w-4" />
                    <span>{project.location}</span>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <div className="text-[#E6E6E6] text-xs mb-1">Capacity</div>
                      <div className="text-[#FFD100] font-bold">{project.capacity}</div>
                    </div>
                    <div>
                      <div className="text-[#E6E6E6] text-xs mb-1">Year</div>
                      <div className="text-white font-bold">{project.year}</div>
                    </div>
                    <div>
                      <div className="text-[#E6E6E6] text-xs mb-1">Savings</div>
                      <div className="text-white font-bold">{project.savings}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="px-8 py-4 bg-gradient-to-r from-[#0072BC] to-[#005A9C] text-white font-bold rounded-full hover:shadow-lg hover:shadow-[#0072BC]/50 transition-all duration-300 hover:scale-105 flex items-center space-x-3 mx-auto">
              <Download className="h-5 w-5" />
              <span>Download Complete Portfolio</span>
            </button>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-r from-[#0072BC] to-[#005A9C]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Your Project Could Be Next
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join hundreds of satisfied customers who've made the switch to smart solar.
          </p>
          <button className="px-8 py-4 bg-[#FFD100] text-[#0A0A0A] font-bold rounded-full hover:bg-white transition-all duration-300 hover:scale-105">
            Start Your Solar Journey
          </button>
        </div>
      </section>
    </div>
  );
}
