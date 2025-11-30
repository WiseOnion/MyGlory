import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import LandingPage from './pages/LandingPage';
import HomePage from './pages/client/HomePage';
import SearchResults from './pages/client/SearchResults';
import Messages from './pages/client/Messages';
import StylistDashboard from './pages/stylist/StylistDashboard';
import MyGloryAuth from './pages/auth/MyGloryAuth';

function AppContent() {
  const location = useLocation();
  const isLandingPage = location.pathname === '/';
  const isStylistDashboard = location.pathname === '/stylist-dashboard';

  return (
    <div className="App">
      {!isLandingPage && !isStylistDashboard && <Header />}
      <main>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<HomePage />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/stylist-dashboard" element={<StylistDashboard />} />
          <Route path="/login" element={<MyGloryAuth />} />
          <Route path="/signup" element={<MyGloryAuth />} />
          {/* Add more routes here */}
        </Routes>
      </main>
      {!isLandingPage && !isStylistDashboard && <Footer />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;