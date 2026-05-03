import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HandHeart, MessageCircleHeart, ShieldCheck, AlertTriangle, Star, LogOut, Navigation } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { logout, currentUser, addSosAlert, requests, users } = useAuth();
  const [sosActive, setSosActive] = useState(false);

  // Yaşlının kabul edilmiş (yolda olan) bir görevi var mı?
  const activeRequest = requests.find(r => r.elderlyId === currentUser.id && r.status === 'accepted');
  let volunteerName = '';
  if (activeRequest) {
    const vol = users.find(u => u.id === activeRequest.assignedVolunteerId);
    if (vol) volunteerName = vol.fullName;
  }

  const handleSos = () => {
    setSosActive(true);
    addSosAlert(currentUser); // Alarmı veritabanına yaz
    setTimeout(() => {
      alert("ACİL DURUM ÇAĞRISI SİSTEME VE YÖNETİCİLERE İLETİLDİ.");
      setSosActive(false);
    }, 1000);
  };

  return (
    <div className="container" style={{ position: 'relative', paddingBottom: '120px' }}>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '8px' }}>
        <button onClick={logout} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'none', border: 'none', color: 'var(--primary-red)', fontWeight: 'bold', cursor: 'pointer', padding: '8px' }}>
          <LogOut size={20} /> Çıkış Yap
        </button>
      </div>
      <div className="text-center mb-4">
        <h2>Hoş Geldiniz</h2>
        <p>Size nasıl yardımcı olabiliriz? Seçiminizi yapın veya sesli asistanı kullanın.</p>
      </div>

      {activeRequest && (
        <Link to="/track" style={{ display: 'block', backgroundColor: 'var(--success)', color: 'white', padding: '20px', borderRadius: '16px', textDecoration: 'none', marginBottom: '24px', boxShadow: '0 4px 12px rgba(76, 175, 80, 0.3)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Navigation size={32} className="pulse-animation" />
            <div>
              <h3 style={{ margin: 0, fontSize: '18px' }}>Müjde! Gönüllünüz Yolda</h3>
              <p style={{ margin: '4px 0 0 0', fontSize: '14px', opacity: 0.9 }}>{volunteerName} size doğru geliyor. Takip etmek için dokunun.</p>
            </div>
          </div>
        </Link>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* YENİ: Değerlendirme Butonu */}
        <Link to="/evaluate" className="btn" style={{ backgroundColor: '#FFB300', color: 'white', padding: '24px', fontSize: '24px' }}>
          <Star fill="white" size={32} />
          Son Ziyaretimi Değerlendir
        </Link>

        <Link to="/help" className="action-card">
          <div className="icon-wrapper">
            <HandHeart size={48} />
          </div>
          <h3>Yardım İste</h3>
          <p className="text-center" style={{margin: 0, fontSize: '16px'}}>Temizlik, alışveriş veya fatura ödeme gibi fiziksel ihtiyaçlar için</p>
        </Link>

        <Link to="/socialize" className="action-card">
          <div className="icon-wrapper" style={{ backgroundColor: 'var(--success)' }}>
            <MessageCircleHeart size={48} />
          </div>
          <h3 style={{ color: 'var(--success)' }}>Sohbet Et</h3>
          <p className="text-center" style={{margin: 0, fontSize: '16px'}}>Gönüllülerimizle sohbet etmek veya kitap dinlemek için</p>
        </Link>
      </div>
      
      <div className="text-center mt-4 mb-4" style={{ backgroundColor: '#E8F5E9', padding: '16px', borderRadius: '12px', border: '1px solid var(--success)' }}>
        <ShieldCheck size={32} color="var(--success)" style={{ marginBottom: '8px' }} />
        <h4 style={{ color: 'var(--success)' }}>Güvenli Alan</h4>
        <p style={{ margin: 0, fontSize: '14px', color: 'var(--success)' }}>Tüm gönüllülerimiz resmi kimlik doğrulaması sürecinden geçmiştir.</p>
      </div>

      {/* Sabit Acil SOS Butonu (Low Cognitive Load) */}
      <div style={{ 
        position: 'fixed', 
        bottom: '80px', // BottomNav'ın üstünde
        left: '50%',
        transform: 'translateX(-50%)',
        width: 'calc(100% - 48px)',
        maxWidth: '432px',
        zIndex: 100 
      }}>
        <button 
          onClick={handleSos}
          style={{
            width: '100%',
            backgroundColor: 'var(--primary-red)',
            color: 'white',
            border: 'none',
            borderRadius: '100px',
            padding: '24px',
            fontSize: '28px',
            fontWeight: '900',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            boxShadow: '0 8px 32px rgba(211,47,47,0.4)',
            cursor: 'pointer',
            opacity: sosActive ? 0.7 : 1
          }}
        >
          <AlertTriangle size={36} />
          ACİL ÇAĞRI
        </button>
      </div>
      
      {/* CSS Animasyonu (Pulse) */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.1); opacity: 0.8; }
          100% { transform: scale(1); opacity: 1; }
        }
        .pulse-animation {
          animation: pulse 1.5s infinite;
        }
      `}} />
    </div>
  );
}
