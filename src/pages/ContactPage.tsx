import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from 'lucide-react';
import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    propertyType: 'residential',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const offices = [
    {
      city: 'Islamabad',
      address: 'Plot 23, Street 5, I-9/3, Islamabad Capital Territory',
      phone: '+92 51 111 759 759',
      email: 'islamabad@skyelectric.com',
      hours: 'Mon-Sat: 9:00 AM - 6:00 PM',
      image: '/img/islamabad.jpg',
    },
    {
      city: 'Lahore',
      address: '456 Main Boulevard, Gulberg III, Lahore, Punjab',
      phone: '+92 42 111 759 759',
      email: 'lahore@skyelectric.com',
      hours: 'Mon-Sat: 9:00 AM - 6:00 PM',
      image: '/img/lahore.jpg',
    },
    {
      city: 'Karachi',
      address: 'Suite 301, Business Plaza, Shahrah-e-Faisal, Karachi, Sindh',
      phone: '+92 21 111 759 759',
      email: 'karachi@skyelectric.com',
      hours: 'Mon-Sat: 9:00 AM - 6:00 PM',
      image: '/img/karachi.jpg',
    },
    {
      city: 'Quetta',
      address: 'Shop 12, Jinnah Road, Satellite Town, Quetta, Balochistan',
      phone: '+92 81 111 759 759',
      email: 'quetta@skyelectric.com',
      hours: 'Mon-Sat: 9:00 AM - 6:00 PM',
      image: '/img/quetta.jpeg',
    },
  ];

  const contactMethods = [
    {
      icon: Phone,
      title: 'Call Us',
      detail: '0800 77 759',
      subdDetail: 'Toll-Free Hotline',
      color: 'from-[#0072BC] to-[#005A9C]',
    },
    {
      icon: Mail,
      title: 'Email Us',
      detail: 'sales@skyelectric.com',
      subdDetail: 'Quick Response',
      color: 'from-[#FFD100] to-[#FFA500]',
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      detail: '+92 300 1234567',
      subdDetail: 'Instant Support',
      color: 'from-[#25D366] to-[#128C7E]',
    },
    {
      icon: Clock,
      title: 'Working Hours',
      detail: 'Mon-Sat: 9 AM - 6 PM',
      subdDetail: 'Sunday Closed',
      color: 'from-[#0072BC] to-[#FFD100]',
    },
  ];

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
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD100] to-[#0072BC]">Touch</span>
          </h1>
          <p className="text-xl md:text-2xl text-[#E6E6E6] max-w-4xl mx-auto leading-relaxed">
            Ready to transform your energy future? Our solar experts are here to help you every step of the way.
          </p>
        </div>
      </section>

      <section className="py-24 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method, index) => (
              <div
                key={index}
                className="bg-[#001B33] rounded-2xl p-8 border border-[#0072BC]/20 hover:border-[#FFD100]/50 transition-all duration-500 hover:scale-105 text-center"
              >
                <div className={`inline-block p-4 rounded-full bg-gradient-to-r ${method.color} mb-6`}>
                  <method.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{method.title}</h3>
                <p className="text-[#FFD100] font-semibold mb-1">{method.detail}</p>
                <p className="text-[#E6E6E6] text-sm">{method.subdDetail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#001B33]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">Send Us a Message</h2>
              <p className="text-[#E6E6E6] mb-8 leading-relaxed">
                Fill out the form and our team will get back to you within 24 hours. For urgent inquiries, please call our hotline.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white font-semibold mb-2">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-[#0A0A0A] border border-[#0072BC]/30 rounded-lg text-white focus:border-[#FFD100] focus:outline-none transition-colors"
                      placeholder="Ahmed Khan"
                    />
                  </div>

                  <div>
                    <label className="block text-white font-semibold mb-2">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 bg-[#0A0A0A] border border-[#0072BC]/30 rounded-lg text-white focus:border-[#FFD100] focus:outline-none transition-colors"
                      placeholder="ahmed@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-white font-semibold mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-[#0A0A0A] border border-[#0072BC]/30 rounded-lg text-white focus:border-[#FFD100] focus:outline-none transition-colors"
                      placeholder="+92 300 1234567"
                    />
                  </div>

                  <div>
                    <label className="block text-white font-semibold mb-2">City *</label>
                    <select
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-4 py-3 bg-[#0A0A0A] border border-[#0072BC]/30 rounded-lg text-white focus:border-[#FFD100] focus:outline-none transition-colors"
                    >
                      <option value="">Select City</option>
                      <option value="islamabad">Islamabad</option>
                      <option value="lahore">Lahore</option>
                      <option value="karachi">Karachi</option>
                      <option value="quetta">Quetta</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">Property Type *</label>
                  <select
                    required
                    value={formData.propertyType}
                    onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0A0A0A] border border-[#0072BC]/30 rounded-lg text-white focus:border-[#FFD100] focus:outline-none transition-colors"
                  >
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="industrial">Industrial</option>
                  </select>
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">Message</label>
                  <textarea
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0A0A0A] border border-[#0072BC]/30 rounded-lg text-white focus:border-[#FFD100] focus:outline-none transition-colors resize-none"
                    placeholder="Tell us about your energy needs..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-[#FFD100] to-[#FFA500] text-[#0A0A0A] font-bold text-lg rounded-lg hover:shadow-lg hover:shadow-[#FFD100]/50 transition-all duration-300 flex items-center justify-center space-x-2 group"
                >
                  <span>Send Message</span>
                  <Send className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>

            <div className="bg-[#0A0A0A] rounded-2xl p-8 border border-[#0072BC]/20">
              <h3 className="text-2xl font-bold text-white mb-6">Why Choose SkyElectric?</h3>
              <div className="space-y-6">
                {[
                  {
                    title: 'Free Consultation',
                    description: 'Expert assessment of your energy needs at no cost',
                  },
                  {
                    title: 'Custom Solutions',
                    description: 'Tailored system design for maximum savings',
                  },
                  {
                    title: 'Professional Installation',
                    description: 'Certified technicians with 10+ years experience',
                  },
                  {
                    title: '24/7 Support',
                    description: 'Always available when you need assistance',
                  },
                  {
                    title: 'Competitive Pricing',
                    description: 'Best value for money with flexible payment plans',
                  },
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="mt-1">
                      <div className="w-3 h-3 rounded-full bg-[#FFD100]" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">{item.title}</h4>
                      <p className="text-[#E6E6E6] text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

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
              Our Offices
            </h2>
            <p className="text-xl text-text-light">Visit us at any of our locations across Pakistan</p>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {offices.map((office, index) => (
              <div
                key={index}
                className="group bg-background-navy rounded-2xl overflow-hidden border border-primary/20 hover:border-accent/50 transition-all duration-500 hover:scale-105 hover-lift card-zoom animate-fade-up relative"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Neon Ring Light Effect */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-500 z-0">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-accent via-primary to-accent p-[2px]">
                    <div className="w-full h-full bg-background-navy rounded-2xl"></div>
                  </div>
                </div>

                <div className="aspect-video overflow-hidden relative">
                  <img
                    src={office.image}
                    alt={office.city}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background-navy via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* City Name Overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-bold text-text-white font-heading group-hover:text-accent transition-colors duration-300">
                      {office.city}
                    </h3>
                  </div>
                </div>

                <div className="p-6 relative z-10">
                  <div className="space-y-4 text-sm">
                    <div className="flex items-start space-x-3">
                      <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5 group-hover:text-accent transition-colors duration-300" />
                      <p className="text-text-light leading-relaxed">{office.address}</p>
                    </div>

                    <div className="flex items-center space-x-3">
                      <Phone className="h-5 w-5 text-primary flex-shrink-0 group-hover:text-accent transition-colors duration-300" />
                      <p className="text-text-light">{office.phone}</p>
                    </div>

                    <div className="flex items-center space-x-3">
                      <Mail className="h-5 w-5 text-primary flex-shrink-0 group-hover:text-accent transition-colors duration-300" />
                      <p className="text-text-light text-xs break-all">{office.email}</p>
                    </div>

                    <div className="flex items-center space-x-3">
                      <Clock className="h-5 w-5 text-primary flex-shrink-0 group-hover:text-accent transition-colors duration-300" />
                      <p className="text-text-light">{office.hours}</p>
                    </div>
                  </div>

                  {/* Visit Button */}
                  <div className="mt-6 pt-4 border-t border-primary/20">
                    <button className="w-full py-2 px-4 bg-primary/20 text-primary font-semibold rounded-lg hover:bg-accent/20 hover:text-accent transition-all duration-300 text-sm">
                      Visit Office
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#001B33]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="bg-gradient-to-r from-[#0072BC] to-[#005A9C] rounded-2xl p-12 text-center">
            <MessageCircle className="h-20 w-20 text-white mx-auto mb-6" />
            <h2 className="text-4xl font-bold text-white mb-4">
              Need Immediate Assistance?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Call our 24/7 hotline or chat with us on WhatsApp for instant support
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-[#FFD100] text-[#0A0A0A] font-bold rounded-full hover:bg-white transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2">
                <Phone className="h-5 w-5" />
                <span>Call 0800 77 759</span>
              </button>
              <button className="px-8 py-4 bg-[#25D366] text-white font-bold rounded-full hover:bg-[#128C7E] transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2">
                <MessageCircle className="h-5 w-5" />
                <span>WhatsApp Chat</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
