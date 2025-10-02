import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import NavBar from './components/NavBar';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Services from './pages/Services';
import Contact from './pages/Contact';

const BORDER_COLOR = '#D3D3D3';
const BG_GRADIENT = 'linear-gradient(to right, #FDF5E6, #FFEFD5)';

function App() {
  return (
    <Router>
      <div style={{ 
        minHeight: '100vh',
        width: '100%',          
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'Inter, sans-serif',
        background: BG_GRADIENT,
        color: '#333',
      }}>
        <NavBar activeColor="#B8860B" />

        <main style={{ flexGrow: 1, width: '100%' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <footer style={{ 
          textAlign: 'center', 
          padding: '20px', 
          fontSize: '0.9em', 
          color: '#777',
          backgroundColor: 'white', 
          borderTop: `1px solid ${BORDER_COLOR}`,
          width: '100%',
        }}>
          © {new Date().getFullYear()} Fatima Dabbous. All Rights Reserved.
        </footer>
      </div>
    </Router>
  );
}

export default App;
