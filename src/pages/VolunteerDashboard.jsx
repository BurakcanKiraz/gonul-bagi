import React, { useState } from 'react';
import { MapPin, Clock, Star, Zap, Award, Target, Navigation, CheckCircle, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function VolunteerDashboard() {
  const { currentUser, users, requests, acceptRequest, completeRequest, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('tasks'); // 'tasks', 'gamification'

  const currentVolunteerData = users.find(u => u.id === currentUser.id) || currentUser;
  const points = currentVolunteerData.points || 0;
  const badges = currentVolunteerData.badges || [];

  // Görevleri filtrele (Bekleyenler ve Benim Üstlendiklerim)
  const availableRequests = requests.filter(r => r.status === 'pending');
  const myActiveRequests = requests.filter(r => r.status === 'accepted' && r.assignedVolunteerId === currentUser.id);

  // Yaşlı kullanıcının adresini bulma fonksiyonu
  const getElderlyLocation = (elderlyId) => {
    const elderly = users.find(u => u.id === elderlyId);
    return elderly ? { address: elderly.address, location: elderly.location } : { address: 'Adres gizli', location: '' };
  };

  return (
    <div className="container" style={{ padding: 0, paddingBottom: '60px' }}>
      <div style={{ display: 'flex', borderBottom: '1px solid #ddd', backgroundColor: 'white', position: 'sticky', top: 0, zIndex: 10 }}>
        <button 
          style={{ flex: 1, padding: '16px', background: 'none', borderBottom: activeTab === 'tasks' ? '3px solid var(--primary-red)' : 'none', borderTop: 'none', borderLeft: 'none', borderRight: 'none', fontWeight: 'bold', cursor: 'pointer', color: activeTab === 'tasks' ? 'var(--primary-red)' : 'var(--text-secondary)' }}
          onClick={() => setActiveTab('tasks')}
        >
          <Target size={20} style={{ verticalAlign: 'middle', marginRight: '8px' }} />
          Görevler
        </button>
        <button 
          style={{ flex: 1, padding: '16px', background: 'none', borderBottom: activeTab === 'gamification' ? '3px solid var(--primary-red)' : 'none', borderTop: 'none', borderLeft: 'none', borderRight: 'none', fontWeight: 'bold', cursor: 'pointer', color: activeTab === 'gamification' ? 'var(--primary-red)' : 'var(--text-secondary)' }}
          onClick={() => setActiveTab('gamification')}
        >
          <Award size={20} style={{ verticalAlign: 'middle', marginRight: '8px' }} />
          Etki & Rozetler
        </button>
        <button 
          style={{ padding: '16px', background: 'none', border: 'none', fontWeight: 'bold', cursor: 'pointer', color: 'var(--primary-red)' }}
          onClick={logout}
          title="Çıkış Yap"
        >
          <LogOut size={20} />
        </button>
      </div>

      <div style={{ padding: '24px' }}>
        {activeTab === 'tasks' && (
          <>
            {/* Benim Aktif Görevlerim (Harita ve Navigasyon ile) */}
            {myActiveRequests.length > 0 && (
              <div style={{ marginBottom: '32px' }}>
                <h2 style={{ color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Navigation size={28} /> Üstlendiğim Görev
                </h2>
                {myActiveRequests.map(req => {
                  const loc = getElderlyLocation(req.elderlyId);
                  return (
                    <div key={req.id} className="list-card" style={{ borderLeftColor: 'var(--success)', backgroundColor: '#F1F8E9' }}>
                      <h3>{req.type}</h3>
                      <p style={{ fontWeight: 'bold', fontSize: '18px', color: 'var(--text-primary)' }}>{req.elderlyName}</p>
                      <p style={{ margin: '8px 0', fontStyle: 'italic' }}>"{req.details}"</p>
                      
                      <div style={{ backgroundColor: 'white', padding: '16px', borderRadius: '12px', marginTop: '12px', border: '1px solid #C8E6C9' }}>
                        <h4 style={{ margin: '0 0 8px 0', color: 'var(--text-secondary)' }}>Adres & Konum</h4>
                        <p style={{ margin: '0 0 16px 0', fontSize: '14px', fontWeight: 'bold' }}><MapPin size={16} /> {loc.address}</p>
                        
                        {/* Harita İframe (Mock) */}
                        {loc.location && (
                          <iframe 
                            src={loc.location} 
                            width="100%" 
                            height="200" 
                            style={{ border: 0, borderRadius: '8px', marginBottom: '16px' }} 
                            allowFullScreen="" 
                            loading="lazy" 
                            referrerPolicy="no-referrer-when-downgrade"
                          ></iframe>
                        )}

                        <div style={{ display: 'flex', gap: '12px' }}>
                          <button 
                            className="btn" 
                            style={{ flex: 1, padding: '12px', fontSize: '16px', backgroundColor: '#2196F3' }}
                            onClick={() => alert("Navigasyon başlatılıyor...")}
                          >
                            <Navigation size={20} /> Navigasyon
                          </button>
                          <button 
                            className="btn" 
                            style={{ flex: 1, padding: '12px', fontSize: '16px', backgroundColor: 'var(--success)' }}
                            onClick={() => completeRequest(req.id)}
                          >
                            <CheckCircle size={20} /> Tamamla
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Yakındaki Bekleyen Görevler */}
            <h2>Yakındaki Yeni Görevler</h2>
            {availableRequests.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)' }}>Şu an çevrenizde bekleyen bir yardım talebi bulunmuyor.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '16px' }}>
                {availableRequests.map(req => (
                  <div key={req.id} className="list-card warning">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <h3 style={{ margin: '0 0 8px 0', fontSize: '20px' }}>{req.type}</h3>
                        <p style={{ margin: '0 0 12px 0', fontSize: '16px', fontWeight: 'bold' }}>{req.elderlyName}</p>
                      </div>
                      <span className="tag warning">Acil</span>
                    </div>
                    
                    <p style={{ margin: '0 0 12px 0', fontSize: '14px', fontStyle: 'italic', color: 'var(--text-secondary)' }}>"{req.details}"</p>

                    <div style={{ display: 'flex', gap: '16px', color: 'var(--text-secondary)', fontSize: '14px' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <MapPin size={16} /> {req.distance}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Clock size={16} /> {req.time}
                      </span>
                    </div>

                    <button 
                      className="btn btn-outline" 
                      style={{ marginTop: '12px', padding: '12px', fontSize: '16px' }}
                      onClick={() => acceptRequest(req.id)}
                    >
                      Görevi Üstlen
                    </button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === 'gamification' && (
          <div style={{ textAlign: 'center' }}>
            <h2>Sosyal Etki Skorun</h2>
            
            <div style={{ display: 'flex', justifyContent: 'space-around', margin: '32px 0' }}>
              <div>
                <Star size={48} color="var(--primary-red)" />
                <h3 style={{ fontSize: '36px', color: 'var(--primary-red)', margin: '8px 0' }}>{points}</h3>
                <p>Puan</p>
              </div>
            </div>

            {points < 10 && (
              <div style={{ backgroundColor: '#FFF3E0', padding: '24px', borderRadius: '16px', marginBottom: '32px', border: '1px solid #FFE0B2' }}>
                <Zap size={32} color="#F57C00" style={{ marginBottom: '12px' }} />
                <h3 style={{ color: '#F57C00', margin: '0 0 8px 0' }}>Bronz Seviyesi</h3>
                <p style={{ margin: 0, color: '#E65100' }}>"Bronz Gönül Dostu" olmak için {10 - points} puan daha!</p>
              </div>
            )}
            {points >= 10 && points < 30 && (
              <div style={{ backgroundColor: '#ECEFF1', padding: '24px', borderRadius: '16px', marginBottom: '32px', border: '1px solid #CFD8DC' }}>
                <Zap size={32} color="#607D8B" style={{ marginBottom: '12px' }} />
                <h3 style={{ color: '#607D8B', margin: '0 0 8px 0' }}>Gümüş Seviyesi</h3>
                <p style={{ margin: 0, color: '#455A64' }}>"Gümüş Gönül Dostu" olmak için {30 - points} puan daha!</p>
              </div>
            )}
            {points >= 30 && points < 50 && (
              <div style={{ backgroundColor: '#FFF8E1', padding: '24px', borderRadius: '16px', marginBottom: '32px', border: '1px solid #FFECB3' }}>
                <Zap size={32} color="#FF8F00" style={{ marginBottom: '12px' }} />
                <h3 style={{ color: '#FF8F00', margin: '0 0 8px 0' }}>Altın Seviyesi</h3>
                <p style={{ margin: 0, color: '#FF6F00' }}>"Altın Süper Gönüllü" olmak için {50 - points} puan daha!</p>
              </div>
            )}

            <h3 style={{ textAlign: 'left', marginBottom: '16px' }}>Rozet Koleksiyonu</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              {badges.map((badge, index) => {
                let badgeColor = "#8E24AA";
                let bgColor = "#F3E5F5";
                let borderColor = "#E1BEE7";
                
                if (badge.includes("Bronz")) { badgeColor = "#8D6E63"; bgColor = "#EFEBE9"; borderColor = "#D7CCC8"; }
                if (badge.includes("Gümüş")) { badgeColor = "#607D8B"; bgColor = "#ECEFF1"; borderColor = "#CFD8DC"; }
                if (badge.includes("Altın")) { badgeColor = "#F57F17"; bgColor = "#FFFDE7"; borderColor = "#FFF59D"; }

                return (
                  <div key={index} style={{ backgroundColor: bgColor, padding: '16px', borderRadius: '12px', border: `1px solid ${borderColor}` }}>
                    <Award size={32} color={badgeColor} />
                    <h4 style={{ margin: '8px 0 0 0', color: badgeColor, fontSize: '14px' }}>{badge}</h4>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
