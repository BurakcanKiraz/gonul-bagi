import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import RequestHelp from './pages/RequestHelp';
import Socialize from './pages/Socialize';
import EvaluateVolunteer from './pages/EvaluateVolunteer';
import VolunteerDashboard from './pages/VolunteerDashboard';
import AdminPanel from './pages/AdminPanel';
import Profile from './pages/Profile';
import TrackVolunteer from './pages/TrackVolunteer';
import BottomNav from './components/BottomNav';
import VoiceCommandButton from './components/VoiceCommandButton';
import { Heart, LogOut, User } from 'lucide-react'; // User EKLENDİ

function AppContent() {
  const { currentUser, logout } = useAuth();

  if (!currentUser) {
    return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    );
  }

  const userRole = currentUser.role;

  if (userRole === 'admin') {
    return <AdminPanel />;
  }

  return (
    <BrowserRouter>
      <header>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Heart fill="white" size={28} />
          <h1>Gönül Bağı</h1>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Link to="/profile" className="header-btn" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }} title="Profilim">
            <User size={24} color="white" />
          </Link>
          <button className="header-btn" onClick={logout} title="Çıkış Yap">
            <LogOut size={24} />
          </button>
        </div>
      </header>
      
      <Routes>
        {userRole === 'elderly' && (
          <>
            <Route path="/" element={<Home />} />
            <Route path="/help" element={<RequestHelp />} />
            <Route path="/socialize" element={<Socialize />} />
            <Route path="/evaluate" element={<EvaluateVolunteer />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/track" element={<TrackVolunteer />} />
            <Route path="*" element={<Navigate to="/" />} />
          </>
        )}
        
        {userRole === 'volunteer' && (
          <>
            <Route path="/" element={<VolunteerDashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<Navigate to="/" />} />
          </>
        )}
      </Routes>

      {userRole === 'elderly' && <VoiceCommandButton />}
      {userRole === 'elderly' && <BottomNav />}
    </BrowserRouter>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
