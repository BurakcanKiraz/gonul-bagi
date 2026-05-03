import React, { useState } from 'react';
import { Heart, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function Login() {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(username, password);
    if (!success) {
      setError('Kullanıcı adı veya şifre hatalı!');
    }
  };

  return (
    <div className="container" style={{ justifyContent: 'center' }}>
      <div className="text-center mb-8">
        <Heart fill="var(--primary-red)" color="var(--primary-red)" size={80} style={{ marginBottom: '16px' }} />
        <h1 style={{ fontSize: '36px' }}>Gönül Bağı</h1>
        <p>Lütfen giriş yapın</p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="input-group">
          <label>Kullanıcı Adı</label>
          <input 
            type="text" 
            required 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="örn: ayse"
          />
        </div>

        <div className="input-group">
          <label>Şifre</label>
          <input 
            type="password" 
            required 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Şifreniz..."
          />
        </div>

        {error && <p style={{ color: 'var(--primary-red)', fontWeight: 'bold' }}>{error}</p>}

        <button type="submit" className="btn" style={{ padding: '24px', fontSize: '24px' }}>
          <LogIn size={32} />
          Giriş Yap
        </button>
        
        <div className="text-center mt-4">
          <p>Hesabınız yok mu?</p>
          <Link to="/register" className="btn btn-outline">
            Yeni Hesap Oluştur
          </Link>
        </div>
      </form>
    </div>
  );
}
