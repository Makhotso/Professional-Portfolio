import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Terminal from './pages/Terminal';
import AIChat from './components/AIChat';
import NanoLightEffect from './components/NanoLightEffect';
import ClickSparkEffect from './components/ClickSparkEffect';

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash.replace('#', ''));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else if (!hash && pathname === '/') {
       window.scrollTo(0, 0);
    } else if (pathname !== '/') {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
};

const AppLayout: React.FC = () => {
  const location = useLocation();
  const isTerminal = location.pathname === '/terminal';

  return (
    <div className={`flex flex-col min-h-screen ${isTerminal ? 'bg-black' : 'bg-[#fdfaff]'} text-brand-text font-sans selection:bg-brand-primary selection:text-white relative overflow-hidden`}>
        
        {!isTerminal && (
          <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
            <div className="absolute top-[-10%] right-[-10%] w-[800px] h-[800px] bg-purple-200 rounded-full mix-blend-multiply filter blur-[80px] opacity-40 animate-blob"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-teal-100 rounded-full mix-blend-multiply filter blur-[80px] opacity-50 animate-blob animation-delay-2000"></div>
            <div className="absolute top-[15%] left-[5%] w-[300px] h-[300px] bg-rose-200 rounded-full mix-blend-multiply filter blur-[60px] opacity-40 animate-blob animation-delay-4000"></div>
            <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-20"></div>
          </div>
        )}

        <div className="relative z-10 flex flex-col min-h-screen">
          {!isTerminal && <NanoLightEffect />}
          {!isTerminal && <ClickSparkEffect />}
          {!isTerminal && <Navbar />}
          
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects/:id" element={<ProjectDetail />} />
              <Route path="/terminal" element={<Terminal />} />
            </Routes>
          </main>
          
          {!isTerminal && <AIChat />}
          {!isTerminal && <Footer />}
        </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <AppLayout />
    </Router>
  );
};

export default App;