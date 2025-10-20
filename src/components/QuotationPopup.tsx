import { useState, useEffect } from 'react';
import { X, Zap, ChevronRight } from 'lucide-react';
import type { Page } from '../types';

interface QuotationPopupProps {
  onNavigate: (page: Page) => void;
  currentPage: Page;
}

export default function QuotationPopup({ onNavigate, currentPage }: QuotationPopupProps) {
  const [showQuotationPopup, setShowQuotationPopup] = useState(false);

  // Show quotation popup after 3 seconds, but not on quotation page
  useEffect(() => {
    if (currentPage === 'ai-quotron') return; // Don't show on quotation page
    
    const timer = setTimeout(() => {
      setShowQuotationPopup(true);
    }, 3000);
    
    return () => clearTimeout(timer);
  }, [currentPage]);

  // Don't render if on quotation page
  if (currentPage === 'ai-quotron') return null;

  return (
    <>
      {/* Quotation Popup */}
      {showQuotationPopup && (
        <div className="fixed bottom-6 right-6 z-40 animate-slide-up">
          <div className="bg-gradient-to-r from-primary to-accent p-1 rounded-2xl shadow-2xl">
            <div className="bg-background-navy rounded-xl p-6 max-w-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-accent to-primary rounded-full flex items-center justify-center">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg">Get Your Free Quote!</h3>
                    <p className="text-text-light text-sm">AI-powered solar estimation</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowQuotationPopup(false)}
                  className="text-text-light hover:text-white transition-colors duration-300"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-text-light text-sm mb-4">
                Discover how much you can save with our intelligent solar solutions. Get your personalized quote in seconds!
              </p>
              <button
                onClick={() => {
                  setShowQuotationPopup(false);
                  onNavigate('ai-quotron');
                }}
                className="w-full bg-gradient-to-r from-accent to-primary text-white font-bold py-3 px-6 rounded-lg hover:scale-105 transition-transform duration-300 flex items-center justify-center space-x-2"
              >
                <span>Get AI Quote</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

