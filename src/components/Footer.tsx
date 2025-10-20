import { Zap, Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import type { Page } from '../types';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative bg-background-navy overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-primary to-transparent animate-pulse" />
        <div className="absolute top-0 left-2/4 w-px h-full bg-gradient-to-b from-transparent via-accent to-transparent animate-pulse delay-300" />
        <div className="absolute top-0 left-3/4 w-px h-full bg-gradient-to-b from-transparent via-primary to-transparent animate-pulse delay-700" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-4">
            <div className="flex items-center group cursor-pointer">
              <div className="relative">
                <img 
                  src="/forblack.png" 
                  alt="SkyElectric Logo" 
                  className="h-10 w-auto group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
            <p className="text-text-light text-sm leading-relaxed">
              Pakistan's No.1 Smart Solar Energy Company. Delivering intelligent, reliable, and affordable clean energy solutions.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, index) => (
                <button
                  key={index}
                  className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary hover:bg-primary hover:text-text-white transition-all duration-300 hover:scale-110"
                >
                  <Icon className="h-5 w-5" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-text-white font-semibold mb-4 text-lg font-heading">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: 'Dashboard', page: 'dashboard' as Page },
                { name: 'Careers', page: '#' },
                { name: 'Support', page: '#' },
                { name: 'Privacy Policy', page: '#' },
                { name: 'Terms of Service', page: '#' }
              ].map((item) => (
                <li key={item.name}>
                  {typeof item.page === 'string' && item.page.startsWith('#') ? (
                    <a href={item.page} className="text-text-light hover:text-accent transition-colors duration-300 text-sm flex items-center group">
                      <span className="w-0 group-hover:w-2 h-px bg-accent transition-all duration-300 mr-0 group-hover:mr-2" />
                      {item.name}
                    </a>
                  ) : (
                    <button
                      onClick={() => onNavigate(item.page as Page)}
                      className="text-text-light hover:text-accent transition-colors duration-300 text-sm flex items-center group"
                    >
                      <span className="w-0 group-hover:w-2 h-px bg-accent transition-all duration-300 mr-0 group-hover:mr-2" />
                      {item.name}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-text-white font-semibold mb-4 text-lg font-heading">Solutions</h4>
            <ul className="space-y-3">
              {[
                { name: 'Residential', page: 'residential' as Page },
                { name: 'Commercial', page: 'commercial' as Page },
                { name: 'System Components', page: 'systems' as Page },
                { name: 'Projects', page: 'projects' as Page },
                { name: 'Referral Program', page: 'referral' as Page },
              ].map((item) => (
                <li key={item.name}>
                  <button
                    onClick={() => onNavigate(item.page)}
                    className="text-text-light hover:text-accent transition-colors duration-300 text-sm flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-px bg-accent transition-all duration-300 mr-0 group-hover:mr-2" />
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-text-white font-semibold mb-4 text-lg font-heading">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-text-light text-sm">
                <Phone className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-text-white">Hotline</p>
                  <p>0800 77 759</p>
                </div>
              </li>
              <li className="flex items-start space-x-3 text-text-light text-sm">
                <Mail className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-text-white">Email</p>
                  <p>sales@skyelectric.com</p>
                </div>
              </li>
              <li className="flex items-start space-x-3 text-text-light text-sm">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-text-white">Offices</p>
                  <p>Islamabad, Lahore, Karachi, Quetta</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary/20 relative">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent animate-pulse" />
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-text-light text-sm">
              © 2024 SkyElectric. All rights reserved.
            </p>
            <p className="text-text-light text-sm">
              Certified by NEPRA & ISO | 24/7 Network Operations Center
            </p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary opacity-50" />
    </footer>
  );
}
