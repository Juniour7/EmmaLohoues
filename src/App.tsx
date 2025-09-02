import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Filmography from './pages/Filmography';
import Biography from './pages/Biography';
import Business from './pages/Business';
import Contact from './pages/Contact';
import WelcomePopup from './components/WelcomePopup';
import ScrollToTop from './components/ScrollToTop';

function App() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const hasVisited = localStorage.getItem('emma-website-visited');
    if (!hasVisited) {
      setTimeout(() => setShowPopup(true), 2000);
    }
  }, []);

  const handleClosePopup = () => {
    setShowPopup(false);
    localStorage.setItem('emma-website-visited', 'true');
  };

  return (
    <Router>
      <div className="min-h-screen bg-black text-white">
        <Header />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/filmographie" element={<Filmography />} />
          <Route path="/biographie" element={<Biography />} />
          <Route path="/entreprise" element={<Business />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        {showPopup && <WelcomePopup onClose={handleClosePopup} />}
      </div>
    </Router>
  );
}

export default App;