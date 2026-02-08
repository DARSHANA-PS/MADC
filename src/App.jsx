// src/App.jsx
import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Navbar from './components/Navbar';      // .jsx extension is optional in imports
import Hero from './components/Hero';
import Faculty from './components/Faculty';
// import Members from './components/Members';
import Events from './components/Events';
import Gallery from './components/Gallery';
import ODSheet from './components/ODSheet';
import Footer from './components/Footer';
import './App.css';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic'
    });
  }, []);

  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Faculty />
      {/* <Members /> - Consolidated into Faculty */}
      <Events />
      <Gallery />
      <ODSheet />
      <Footer />
    </div>
  );
}

export default App;