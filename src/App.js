import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import Programs from './pages/Programs';
import Coaches from './pages/Coaches';
import Contact from './pages/Contact';
import HybridSchedule from './pages/HybridSchedule';
import Forms from './pages/Forms';
import ClubTeams from './pages/ClubTeams';
import Teams from './pages/Teams';
import TeamDetail from './pages/TeamDetail';
// Academy page source remains in src/pages/Academy.js so it can be restored later.
// Public routes redirect home while the Academy program is halted.

function App() {
  return (
    <Router basename={process.env.PUBLIC_URL}>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/coaches" element={<Coaches />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/hybrid-schedule" element={<HybridSchedule />} />
        <Route path="/forms" element={<Forms />} />
        <Route path="/club-teams" element={<ClubTeams />} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/teams/:slug" element={<TeamDetail />} />
        <Route path="/academy" element={<Navigate to="/" replace />} />
        <Route path="/hybrid-program" element={<HybridSchedule />} />
        <Route path="/academy-program" element={<Navigate to="/" replace />} />
        <Route path="/parent-forms" element={<Forms />} />
        <Route path="/2026-2027-coaching-staff" element={<Coaches />} />
      </Routes>
      <Footer />
    </Router>
  );
}

function Footer() {
  return (
    <footer className="bg-ink text-taupe py-12 px-6">
      <div className="max-w-7xl mx-auto border-t border-white/10 pt-8 flex flex-col items-center gap-4 text-center">
        <img src={`${process.env.PUBLIC_URL}/wordmark.png`} alt="" className="h-10 w-auto opacity-90" width="81" height="40" />
        <p className="text-sm text-white/70">&copy; 2026 Angels of Albuquerque Volleyball Club. A nonprofit organization. All rights reserved.</p>
        <p className="text-xs text-taupe">Member of SURVA, the Sun Country Region of USA Volleyball · Albuquerque, New Mexico</p>
        <p className="text-xs text-taupe">
          <a href="mailto:angelsofalbuquerque@hotmail.com" className="text-maroon-light hover:text-white">angelsofalbuquerque@hotmail.com</a>
          <span className="mx-2">·</span>
          <Link to="/contact" className="text-maroon-light hover:text-white">Leadership contacts</Link>
        </p>
      </div>
    </footer>
  );
}

export default App;
