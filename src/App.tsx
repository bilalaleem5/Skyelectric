import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import QuotationPopup from './components/QuotationPopup';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import SystemsPage from './pages/SystemsPage';
import ResidentialPage from './pages/ResidentialPage';
import CommercialPage from './pages/CommercialPage';
import ProjectsPage from './pages/ProjectsPage';
import ReferralPage from './pages/ReferralPage';
import ContactPage from './pages/ContactPage';
import AIQuotronPage from './pages/AIQuotronPage';
import DashboardPage from './pages/DashboardPage';
import type { Page } from './types';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} />;
      case 'about':
        return <AboutPage />;
      case 'systems':
        return <SystemsPage />;
      case 'residential':
        return <ResidentialPage />;
      case 'commercial':
        return <CommercialPage />;
      case 'projects':
        return <ProjectsPage />;
      case 'referral':
        return <ReferralPage />;
      case 'contact':
        return <ContactPage />;
      case 'ai-quotron':
        return <AIQuotronPage />;
      case 'dashboard':
        return <DashboardPage />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-background-navy">
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />
      <main>{renderPage()}</main>
      <Footer onNavigate={setCurrentPage} />
      <QuotationPopup currentPage={currentPage} onNavigate={setCurrentPage} />
    </div>
  );
}

export default App;
