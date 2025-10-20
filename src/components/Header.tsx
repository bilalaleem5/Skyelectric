import { Menu, X, Zap } from 'lucide-react';
import { useState } from 'react';
import type { Page, NavigationItem } from '../types';

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const navigation: NavigationItem[] = [
  { name: 'Home', href: 'home' },
  { name: 'About', href: 'about' },
  { name: 'System Components', href: 'systems' },
  { name: 'Residential', href: 'residential' },
  { name: 'Commercial', href: 'commercial' },
  { name: 'Projects', href: 'projects' },
  { name: 'Dashboard', href: 'dashboard' },
  { name: 'Contact Us', href: 'contact' },
];

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed w-full top-0 z-50 bg-background-navy/95 backdrop-blur-lg border-b border-primary/20 shadow-glow-soft">
      <nav className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center cursor-pointer group" onClick={() => onNavigate('home')}>
            <div className="relative">
              <img 
                src="/forblack.png" 
                alt="SkyElectric Logo" 
                className="h-12 w-auto group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>

          <div className="hidden lg:flex lg:gap-x-8">
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={() => onNavigate(item.href)}
                className={`text-sm font-medium transition-all duration-300 relative group ${
                  currentPage === item.href
                    ? 'text-accent'
                    : 'text-text-light hover:text-primary'
                }`}
              >
                {item.name}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-primary to-accent transition-all duration-300 ${
                    currentPage === item.href ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </button>
            ))}
          </div>

          <button 
            onClick={() => onNavigate('ai-quotron')}
            className="hidden lg:block px-6 py-3 bg-gradient-gold text-background-navy font-semibold rounded-full hover:shadow-glow-accent transition-all duration-300 hover:scale-105"
          >
            Get Quote
          </button>

          <button
            className="lg:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-background-graphite border-t border-primary/20 animate-fade-in">
          <div className="space-y-1 px-6 pb-6 pt-4">
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={() => {
                  onNavigate(item.href);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-3 rounded-lg transition-all ${
                  currentPage === item.href
                    ? 'bg-primary text-text-white'
                    : 'text-text-light hover:bg-background-navy'
                }`}
              >
                {item.name}
              </button>
            ))}
            <button 
              onClick={() => {
                onNavigate('ai-quotron');
                setMobileMenuOpen(false);
              }}
              className="w-full mt-4 px-6 py-3 bg-gradient-gold text-background-navy font-semibold rounded-full"
            >
              Get Quote
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
