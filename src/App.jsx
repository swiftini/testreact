import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Nav from './Nav';
import About from './About';
import Contact from './Contact';
import FooterNav from './FooterNav';
import Topic1 from './Topic1';
import Topic2 from './Topic2';
import Topic3 from './Topic3';
import Topic4 from './Topic4';
import Topic5 from './Topic5';
import Topic6 from './Topic6';
import Topic7 from './Topic7';
import Topic8 from './Topic8';
import Topic9 from './Topic9';
import Topic10 from './Topic10';

function Home() {
  return (
    <div className="App">
      <h1>Leif's Website</h1>
      <p>
        Welcome to Leif's personal website, built with React and Vite. This site is a starting point for projects, experiments, and sharing ideas.
      </p>
      <section style={{ marginTop: '2rem' }}>
        <h2>About This Site</h2>
        <p>
          This is a modern, fast, and minimal React app. Feel free to explore, customize, and make it your own!
        </p>
      </section>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/topic1" element={<Topic1 />} />
        <Route path="/topic2" element={<Topic2 />} />
        <Route path="/topic3" element={<Topic3 />} />
        <Route path="/topic4" element={<Topic4 />} />
        <Route path="/topic5" element={<Topic5 />} />
        <Route path="/topic6" element={<Topic6 />} />
        <Route path="/topic7" element={<Topic7 />} />
        <Route path="/topic8" element={<Topic8 />} />
        <Route path="/topic9" element={<Topic9 />} />
        <Route path="/topic10" element={<Topic10 />} />
      </Routes>
      <FooterNav />
    </Router>
  );
}

export default App;
