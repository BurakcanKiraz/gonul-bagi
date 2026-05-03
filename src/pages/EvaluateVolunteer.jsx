import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Star, ThumbsUp, Heart, CheckCircle } from 'lucide-react';

export default function EvaluateVolunteer() {
  const { getVolunteers, rateVolunteer } = useAuth();
  const navigate = useNavigate();
  const volunteers = getVolunteers();

  const [selectedVolunteerId, setSelectedVolunteerId] = useState(volunteers.length > 0 ? volunteers[0].id : null);
  const [submitted, setSubmitted] = useState(false);

  const handleEvaluation = (points, badge) => {
    if (selectedVolunteerId) {
      rateVolunteer(Number(selectedVolunteerId), points, badge);
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="container" style={{ alignItems: 'center', justifyContent: 'center' }}>
        <CheckCircle size={80} color="var(--success)" style={{ marginBottom: '24px' }} />
        <h2 className="text-center" style={{ color: 'var(--success)' }}>Değerlendirme Alındı!</h2>
        <p className="text-center">Gönüllümüze puanınız iletildi. Desteğiniz için teşekkürler.</p>
        <button className="btn mt-4" onClick={() => navigate('/')}>
          Ana Sayfaya Dön
        </button>
      </div>
    );
  }

  return (
    <div className="container">
      <h2>Ziyareti Değerlendir</h2>
      <p>Size yardımcı olan gönüllümüzü seçin ve ona puan verin.</p>

      {volunteers.length === 0 ? (
        <p style={{ color: 'var(--primary-red)' }}>Henüz sistemde kayıtlı gönüllü bulunmuyor.</p>
      ) : (
        <>
          <div className="input-group">
            <label>Kiminle Görüştünüz?</label>
            <select 
              value={selectedVolunteerId} 
              onChange={(e) => setSelectedVolunteerId(e.target.value)}
              style={{ fontSize: '20px', padding: '16px' }}
            >
              {volunteers.map(v => (
                <option key={v.id} value={v.id}>{v.fullName}</option>
              ))}
            </select>
          </div>

          <h3 style={{ marginTop: '24px' }}>Nasıl Geçti?</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <button 
              className="btn" 
              style={{ backgroundColor: 'var(--success)', padding: '24px', fontSize: '24px' }}
              onClick={() => handleEvaluation(10, 'Çok Güler Yüzlü')}
            >
              <Heart size={32} />
              Çok İyi Geçti (+10 Puan)
            </button>
            
            <button 
              className="btn" 
              style={{ backgroundColor: '#2196F3', padding: '24px', fontSize: '24px' }}
              onClick={() => handleEvaluation(5, 'Yardımsever')}
            >
              <ThumbsUp size={32} />
              İyi Geçti (+5 Puan)
            </button>
          </div>

          <div className="text-center mt-8">
            <Link to="/" className="btn btn-outline" style={{ padding: '16px', fontSize: '20px' }}>
              İptal Et
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
