import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, MessageCircleHeart } from 'lucide-react';

export default function Socialize() {
  const { addRequest } = useAuth();
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [type, setType] = useState('');
  const [details, setDetails] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (type) {
      addRequest(type, details);
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="container" style={{ alignItems: 'center', justifyContent: 'center' }}>
        <CheckCircle size={80} color="var(--success)" style={{ marginBottom: '24px' }} />
        <h2 className="text-center" style={{ color: 'var(--success)' }}>Talebiniz Alındı!</h2>
        <p className="text-center">Sohbet talebiniz sisteme iletildi. Bir gönüllümüz kısa süre içinde kapınızı çalacak.</p>
        <button className="btn mt-4" onClick={() => navigate('/')}>
          Ana Sayfaya Dön
        </button>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="text-center mb-8">
        <MessageCircleHeart size={64} color="var(--success)" style={{ marginBottom: '16px' }} />
        <h2 style={{ color: 'var(--success)' }}>Sohbet Et</h2>
        <p>Gönüllülerimiz sizinle vakit geçirmek için hazır. Nasıl bir etkinlik istersiniz?</p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="input-group">
          <label>Etkinlik Türü</label>
          <select required value={type} onChange={(e) => setType(e.target.value)}>
            <option value="" disabled>Lütfen seçiniz...</option>
            <option value="Sohbet ve Çay">☕ Sadece Sohbet ve Çay</option>
            <option value="Kitap/Gazete Okuma">📚 Bana Kitap veya Gazete Oku</option>
            <option value="Kısa Bir Yürüyüş">🚶‍♂️ Beraber Yürüyüş</option>
          </select>
        </div>

        <div className="input-group">
          <label>Özel Notunuz (İsteğe bağlı)</label>
          <textarea 
            rows="3" 
            placeholder="Örneğin: Havalar güzel, parkta yürüyebiliriz..."
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          ></textarea>
        </div>

        <button type="submit" className="btn mt-4" style={{ backgroundColor: 'var(--success)' }}>
          Gönüllü Çağır
        </button>
      </form>
    </div>
  );
}
