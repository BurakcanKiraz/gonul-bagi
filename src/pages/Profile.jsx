import React, { useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { Camera, Edit2, Save, X, User } from 'lucide-react';

export default function Profile() {
  const { currentUser, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(currentUser);
  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        // Base64 string olarak kaydet
        setFormData({ ...formData, profilePic: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    updateUser(currentUser.id, formData);
    setIsEditing(false);
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="container" style={{ paddingBottom: '80px' }}>
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <div 
          style={{ 
            width: '120px', 
            height: '120px', 
            borderRadius: '50%', 
            backgroundColor: '#eee', 
            margin: '0 auto 16px auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            border: '4px solid white',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            position: 'relative'
          }}
        >
          {formData.profilePic ? (
            <img src={formData.profilePic} alt="Profil" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <User size={64} color="#999" />
          )}
          
          {isEditing && (
            <div 
              onClick={triggerFileInput}
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '100%',
                backgroundColor: 'rgba(0,0,0,0.5)',
                color: 'white',
                padding: '8px 0',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'center'
              }}
              title="Fotoğraf Yükle"
            >
              <Camera size={20} />
            </div>
          )}
        </div>
        
        <input 
          type="file" 
          accept="image/*" 
          ref={fileInputRef} 
          style={{ display: 'none' }} 
          onChange={handleFileChange} 
        />
        
        <h2 style={{ margin: '0 0 8px 0' }}>{formData.fullName}</h2>
        <p style={{ margin: 0, color: 'var(--text-secondary)' }}>@{formData.username}</p>
        <span className="tag" style={{ marginTop: '8px', display: 'inline-block', backgroundColor: currentUser.role === 'elderly' ? '#E3F2FD' : '#E8F5E9', color: currentUser.role === 'elderly' ? '#1976D2' : 'var(--success)' }}>
          {currentUser.role === 'elderly' ? 'Yaşlı Birey' : 'Gönüllü'}
        </span>
      </div>

      <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', borderBottom: '1px solid #eee', paddingBottom: '12px' }}>
          <h3 style={{ margin: 0 }}>Kişisel Bilgiler</h3>
          {!isEditing ? (
            <button onClick={() => setIsEditing(true)} style={{ background: 'none', border: 'none', color: '#1976D2', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 'bold' }}>
              <Edit2 size={16} /> Düzenle
            </button>
          ) : (
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => { setIsEditing(false); setFormData(currentUser); }} style={{ background: 'none', border: 'none', color: 'var(--primary-red)', cursor: 'pointer' }}><X size={20} /></button>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="input-group">
            <label>Ad Soyad</label>
            <input type="text" name="fullName" value={formData.fullName || ''} onChange={handleChange} disabled={!isEditing} />
          </div>
          
          <div style={{ display: 'flex', gap: '16px' }}>
            <div className="input-group" style={{ flex: 1 }}>
              <label>Yaş</label>
              <input type="number" name="age" value={formData.age || ''} onChange={handleChange} disabled={!isEditing} />
            </div>
            <div className="input-group" style={{ flex: 1 }}>
              <label>Cinsiyet</label>
              <select name="gender" value={formData.gender || ''} onChange={handleChange} disabled={!isEditing}>
                <option value="Erkek">Erkek</option>
                <option value="Kadın">Kadın</option>
                <option value="Belirtmek İstemiyorum">Belirtmek İstemiyorum</option>
              </select>
            </div>
          </div>

          <div className="input-group">
            <label>Telefon Numarası</label>
            <input type="tel" name="phone" value={formData.phone || ''} onChange={handleChange} disabled={!isEditing} />
          </div>

          {currentUser.role === 'volunteer' && (
            <div className="input-group">
              <label>E-Posta Adresi</label>
              <input type="email" name="email" value={formData.email || ''} onChange={handleChange} disabled={!isEditing} />
            </div>
          )}

          {currentUser.role === 'elderly' && (
            <>
              <div className="input-group">
                <label>Açık Adresiniz</label>
                <textarea rows="2" name="address" value={formData.address || ''} onChange={handleChange} disabled={!isEditing}></textarea>
              </div>
              <div style={{ backgroundColor: '#FFEBEE', padding: '16px', borderRadius: '12px', border: '1px solid #FFCDD2', marginTop: '8px' }}>
                <h4 style={{ color: 'var(--primary-red)', marginTop: 0, marginBottom: '12px' }}>Sağlık Bilgileriniz</h4>
                <div className="input-group">
                  <label>Hastalıklarınız</label>
                  <input type="text" name="diseases" value={formData.diseases || ''} onChange={handleChange} disabled={!isEditing} />
                </div>
                <div className="input-group">
                  <label>Kullandığınız İlaçlar</label>
                  <input type="text" name="medications" value={formData.medications || ''} onChange={handleChange} disabled={!isEditing} />
                </div>
              </div>
            </>
          )}

          {isEditing && (
            <button onClick={handleSave} className="btn" style={{ marginTop: '16px', backgroundColor: 'var(--success)' }}>
              <Save size={20} /> Değişiklikleri Kaydet
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
