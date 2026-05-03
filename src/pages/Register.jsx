import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus } from 'lucide-react';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    username: '',
    password: '',
    role: 'elderly', // varsayılan
    gender: 'Erkek', // varsayılan
    age: '',
    phone: '',
    email: '',
    diseases: '',
    medications: ''
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = register(formData);
    if (success) {
      alert('Kayıt başarılı! Lütfen giriş yapın.');
      navigate('/');
    } else {
      setError('Bu kullanıcı adı zaten alınmış.');
    }
  };

  return (
    <div className="container" style={{ paddingBottom: '60px' }}>
      <h2>Yeni Hesap Oluştur</h2>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="input-group">
          <label>Kullanıcı Rolünüz Nedir?</label>
          <select name="role" value={formData.role} onChange={handleChange} style={{ backgroundColor: '#F5F5F5', fontWeight: 'bold' }}>
            <option value="elderly">Yaşlı Birey</option>
            <option value="volunteer">Gönüllü</option>
          </select>
        </div>

        <h3 style={{ margin: '16px 0 0 0', borderBottom: '1px solid #ddd', paddingBottom: '8px' }}>Temel Bilgiler</h3>

        <div className="input-group">
          <label>Ad Soyad</label>
          <input type="text" name="fullName" required value={formData.fullName} onChange={handleChange} />
        </div>

        <div className="input-group">
          <label>Kullanıcı Adı</label>
          <input type="text" name="username" required value={formData.username} onChange={handleChange} />
        </div>

        <div className="input-group">
          <label>Şifre</label>
          <input type="password" name="password" required value={formData.password} onChange={handleChange} />
        </div>

        <div className="input-group">
          <label>Cinsiyetiniz</label>
          <select name="gender" value={formData.gender} onChange={handleChange}>
            <option value="Erkek">Erkek</option>
            <option value="Kadın">Kadın</option>
            <option value="Belirtmek İstemiyorum">Belirtmek İstemiyorum</option>
          </select>
        </div>

        <div style={{ display: 'flex', gap: '16px' }}>
          <div className="input-group" style={{ flex: 1 }}>
            <label>Yaşınız</label>
            <input type="number" name="age" required value={formData.age} onChange={handleChange} placeholder="Örn: 65" />
          </div>
          <div className="input-group" style={{ flex: 2 }}>
            <label>Telefon Numarası</label>
            <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} placeholder="05XX XXX XX XX" />
          </div>
        </div>

        {/* Sadece Gönüllü seçilirse e-posta istenecek */}
        {formData.role === 'volunteer' && (
          <div className="input-group">
            <label>E-Posta Adresi</label>
            <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="ornek@mail.com" />
          </div>
        )}

        {/* Sadece Yaşlı Birey seçilirse görünen sağlık bilgileri */}
        {formData.role === 'elderly' && (
          <div style={{ backgroundColor: '#FFEBEE', padding: '16px', borderRadius: '12px', border: '1px solid #FFCDD2', marginTop: '8px' }}>
            <h3 style={{ color: 'var(--primary-red)', marginTop: 0 }}>Sağlık Bilgileri</h3>
            <div className="input-group">
              <label>Kronik Hastalıklarınız (Var ise)</label>
              <input type="text" name="diseases" placeholder="Örn: Tansiyon, Şeker..." value={formData.diseases} onChange={handleChange} />
            </div>
            <div className="input-group">
              <label>Kullandığınız İlaçlar</label>
              <textarea name="medications" rows="2" placeholder="Örn: Sabah akşam tansiyon ilacı" value={formData.medications} onChange={handleChange} />
            </div>
          </div>
        )}

        {error && <p style={{ color: 'var(--primary-red)' }}>{error}</p>}

        <button type="submit" className="btn mt-4">
          <UserPlus size={24} />
          Kayıt Ol
        </button>

        <div className="text-center mt-4">
          <Link to="/" className="btn btn-outline">
            Geri Dön
          </Link>
        </div>
      </form>
    </div>
  );
}
