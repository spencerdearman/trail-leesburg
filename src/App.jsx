import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Design from './pages/Design';
import Neighborhood from './pages/Neighborhood';
import Amenities from './pages/Amenities';
import Gallery from './pages/Gallery';
import Floorplans from './pages/Floorplans';
import Contact from './pages/Contact';
import Footer from './components/Footer';
import './App.css';

function RouteChromeSync() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    // Keep html/body warm linen so iOS Safari's floating bottom bar never paints a harsh dark block over light page content
    const isLightHeader = ['/gallery', '/neighborhood'].includes(pathname);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isLightHeader ? '#f4f1eb' : '#2f3435');
    }
  }, [pathname]);

  return null;
}

function App() {
  return (
    <div className="app-container bg-linen">
      <RouteChromeSync />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/design" element={<Design />} />
          <Route path="/neighborhood" element={<Neighborhood />} />
          <Route path="/amenities" element={<Amenities />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/floorplans" element={<Floorplans />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
