import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

export default function RequestHelp() {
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
        <p className="text-center">Talebiniz sisteme iletildi. En kısa sürede bir gönüllümüz üstlenecektir.</p>
        <button className="btn mt-4" onClick={() => navigate('/')}>
          Ana Sayfaya Dön
        </button>
      </div>
    );
  }

  return (
    <div className="container">
      <h2>İhtiyacınızı Seçin</h2>
      <p>Hangi konuda yardıma ihtiyacınız var?</p>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="input-group">
          <label>Yardım Türü</label>
          <select required value={type} onChange={(e) => setType(e.target.value)}>
            <option value="" disabled>Lütfen seçiniz...</option>
            <option value="Market Alışverişi">🛒 Market Alışverişi</option>
            <option value="Ev Temizliği">🧹 Ev Temizliği</option>
            <option value="Fatura Ödeme">🧾 Fatura Ödeme</option>
            <option value="Diğer İhtiyaçlar">❓ Diğer</option>
          </select>
        </div>

        <div className="input-group">
          <label>Özel Notunuz (İsteğe bağlı)</label>
          <textarea 
            rows="3" 
            placeholder="Örneğin: 2 ekmek ve süt alınacak..."
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          ></textarea>
        </div>

        <button type="submit" className="btn mt-4">
          Talebi Gönder
        </button>
      </form>
    </div>
  );
}
