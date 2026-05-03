import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { MapPin, Phone, User, Clock, CheckCircle, Navigation, ChevronLeft } from 'lucide-react';
import { Link, Navigate } from 'react-router-dom';

export default function TrackVolunteer() {
  const { currentUser, requests, users } = useAuth();
  
  // 15 dakikalık (900 saniye) örnek geri sayım
  const [timeLeft, setTimeLeft] = useState(900); 

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  // Yaşlının aktif (kabul edilmiş) görevini bul
  const activeRequest = requests.find(r => r.elderlyId === currentUser.id && r.status === 'accepted');

  if (!activeRequest) {
    return <Navigate to="/" />; // Aktif görev yoksa ana sayfaya dön
  }

  const volunteer = users.find(u => u.id === activeRequest.assignedVolunteerId);

  if (!volunteer) {
    return <Navigate to="/" />;
  }

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m} dk ${s} sn`;
  };

  return (
    <div className="container" style={{ padding: 0, paddingBottom: '120px', backgroundColor: '#F5F5F5', minHeight: '100vh' }}>
      
      <header style={{ backgroundColor: 'var(--success)', padding: '16px', color: 'white', display: 'flex', alignItems: 'center', gap: '16px' }}>
        <Link to="/" style={{ color: 'white', display: 'flex', alignItems: 'center' }}>
          <ChevronLeft size={28} />
        </Link>
        <h2 style={{ margin: 0, fontSize: '20px' }}>Canlı Takip</h2>
      </header>

      {/* Harita Alanı */}
      <div style={{ width: '100%', height: '35vh', backgroundColor: '#e0e0e0', position: 'relative' }}>
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3008.972238466606!2d28.9957018!3d41.074744!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cab6138676a0d3%3A0x6b4fb6c5a0db82eb!2sG%C3%BCltepe%2C%20%C5%9Ei%C5%9Fli%2F%C4%B0stanbul!5e0!3m2!1str!2str!4v1700000000000!5m2!1str!2str" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Canlı Harita"
        ></iframe>
        
        <div style={{ position: 'absolute', top: '16px', left: '50%', transform: 'translateX(-50%)', backgroundColor: 'white', padding: '8px 16px', borderRadius: '100px', boxShadow: '0 4px 12px rgba(0,0,0,0.15)', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold', color: 'var(--success)' }}>
          <Navigation size={20} className="pulse-animation" />
          Gönüllü Yolda
        </div>
      </div>

      <div style={{ padding: '24px', marginTop: '-20px', position: 'relative', zIndex: 2 }}>
        
        {/* Kalan Süre Kartı */}
        <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '20px', boxShadow: '0 8px 24px rgba(0,0,0,0.08)', textAlign: 'center', marginBottom: '24px' }}>
          <h3 style={{ margin: '0 0 8px 0', color: 'var(--text-secondary)' }}>Tahmini Varış Süresi</h3>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', fontSize: '36px', fontWeight: '900', color: 'var(--primary-red)' }}>
            <Clock size={36} />
            {formatTime(timeLeft)}
          </div>
          <p style={{ margin: '12px 0 0 0', color: '#666', fontSize: '14px' }}>
            {volunteer.fullName} adresinize doğru hareket halinde.
          </p>
        </div>

        {/* Gönüllü Bilgi Kartı */}
        <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '20px', boxShadow: '0 8px 24px rgba(0,0,0,0.08)' }}>
          <h4 style={{ margin: '0 0 16px 0', color: 'var(--text-primary)', borderBottom: '1px solid #eee', paddingBottom: '12px' }}>Gönüllü Bilgileri</h4>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
            {volunteer.profilePic ? (
              <img src={volunteer.profilePic} alt="Profil" style={{ width: '64px', height: '64px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--success)' }} />
            ) : (
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: '#E8F5E9', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '3px solid var(--success)' }}>
                <User size={32} color="var(--success)" />
              </div>
            )}
            
            <div>
              <h3 style={{ margin: '0 0 4px 0' }}>{volunteer.fullName}</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--success)', fontSize: '14px', fontWeight: 'bold' }}>
                <CheckCircle size={16} /> Doğrulanmış Profil
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <a 
              href={`tel:${volunteer.phone || '0000000000'}`} 
              style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', backgroundColor: '#2196F3', color: 'white', textDecoration: 'none', padding: '16px', borderRadius: '12px', fontSize: '18px', fontWeight: 'bold', boxShadow: '0 4px 12px rgba(33, 150, 243, 0.3)' }}
            >
              <Phone size={24} /> Gönüllüyü Ara
            </a>
          </div>
        </div>

      </div>
      
      {/* CSS Animasyonu (Pulse) */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.2); opacity: 0.7; }
          100% { transform: scale(1); opacity: 1; }
        }
        .pulse-animation {
          animation: pulse 1.5s infinite;
        }
      `}} />
    </div>
  );
}
