import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Users, UserPlus, CheckCircle, Shield, LogOut, Activity, Phone, Mail, Calendar, Key, User, ListTodo, Trash2, Edit2, Save, X, Bell, AlertTriangle } from 'lucide-react';

export default function AdminPanel() {
  const { logout, users, requests, deleteRequest, deleteUser, updateUser, sosAlerts, deleteSosAlert } = useAuth();
  const [activeTab, setActiveTab] = useState('elderly'); // elderly, volunteer, tasks, sos

  const elderlyUsers = users.filter(u => u.role === 'elderly');
  const volunteerUsers = users.filter(u => u.role === 'volunteer');

  // Inline Editing State
  const [editingUserId, setEditingUserId] = useState(null);
  const [editFormData, setEditFormData] = useState({});

  const startEditing = (user) => {
    setEditingUserId(user.id);
    setEditFormData(user);
  };

  const cancelEditing = () => {
    setEditingUserId(null);
    setEditFormData({});
  };

  const handleEditChange = (e) => {
    setEditFormData({
      ...editFormData,
      [e.target.name]: e.target.value
    });
  };

  const saveEdit = () => {
    updateUser(editingUserId, editFormData);
    setEditingUserId(null);
  };

  const handleDeleteUser = (user) => {
    if (window.confirm(`DİKKAT: ${user.fullName} kullanıcısını sistemden tamamen silmek istediğinize emin misiniz?`)) {
      deleteUser(user.id);
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return { bg: '#FFEBEE', border: '#FFCDD2', text: 'var(--primary-red)', label: 'Bekliyor' };
      case 'accepted': return { bg: '#FFF8E1', border: '#FFECB3', text: '#FF8F00', label: 'Üstlenildi' };
      case 'completed': return { bg: '#E8F5E9', border: '#C8E6C9', text: 'var(--success)', label: 'Tamamlandı' };
      default: return { bg: '#eee', border: '#ddd', text: '#666', label: 'Bilinmiyor' };
    }
  };

  const renderEditForm = (user) => (
    <div style={{ backgroundColor: '#fff9c4', padding: '16px', borderRadius: '12px', border: '1px solid #fbc02d', display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <h3 style={{ margin: '0 0 8px 0', color: '#f57f17' }}>Bilgileri Düzenle: {user.fullName}</h3>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <div><label>Ad Soyad</label><input type="text" name="fullName" value={editFormData.fullName || ''} onChange={handleEditChange} style={{width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc'}} /></div>
        <div><label>Kullanıcı Adı</label><input type="text" name="username" value={editFormData.username || ''} onChange={handleEditChange} style={{width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc'}} /></div>
        <div><label>Şifre</label><input type="text" name="password" value={editFormData.password || ''} onChange={handleEditChange} style={{width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc'}} /></div>
        <div><label>Yaş</label><input type="number" name="age" value={editFormData.age || ''} onChange={handleEditChange} style={{width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc'}} /></div>
        <div><label>Telefon</label><input type="text" name="phone" value={editFormData.phone || ''} onChange={handleEditChange} style={{width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc'}} /></div>
        <div>
          <label>Cinsiyet</label>
          <select name="gender" value={editFormData.gender || ''} onChange={handleEditChange} style={{width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc'}}>
            <option value="Erkek">Erkek</option>
            <option value="Kadın">Kadın</option>
            <option value="Belirtmek İstemiyorum">Belirtmek İstemiyorum</option>
          </select>
        </div>
      </div>

      {user.role === 'volunteer' && (
        <div><label>E-Posta</label><input type="text" name="email" value={editFormData.email || ''} onChange={handleEditChange} style={{width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc'}} /></div>
      )}

      {user.role === 'elderly' && (
        <>
          <div><label>Hastalık</label><input type="text" name="diseases" value={editFormData.diseases || ''} onChange={handleEditChange} style={{width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc'}} /></div>
          <div><label>İlaçlar</label><input type="text" name="medications" value={editFormData.medications || ''} onChange={handleEditChange} style={{width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc'}} /></div>
        </>
      )}

      <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
        <button onClick={saveEdit} style={{ flex: 1, backgroundColor: 'var(--success)', color: 'white', padding: '12px', border: 'none', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontWeight: 'bold' }}>
          <Save size={18} /> Kaydet
        </button>
        <button onClick={cancelEditing} style={{ flex: 1, backgroundColor: '#f44336', color: 'white', padding: '12px', border: 'none', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontWeight: 'bold' }}>
          <X size={18} /> İptal
        </button>
      </div>
    </div>
  );

  return (
    <div className="container" style={{ padding: 0 }}>
      <header style={{ backgroundColor: '#455A64' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Shield fill="white" size={28} />
            <h1 style={{ fontSize: '20px' }}>Admin Yönetim Paneli</h1>
          </div>
          <button className="header-btn" onClick={logout}>
            <LogOut size={24} />
          </button>
        </div>
      </header>

      <div style={{ display: 'flex', borderBottom: '1px solid #ddd', overflowX: 'auto' }}>
        <button 
          style={{ flex: 1, minWidth: '120px', padding: '16px', background: activeTab === 'elderly' ? '#fff' : '#eee', borderBottom: activeTab === 'elderly' ? '3px solid #455A64' : 'none', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}
          onClick={() => setActiveTab('elderly')}
        >
          <Users size={20} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
          Yaşlılar ({elderlyUsers.length})
        </button>
        <button 
          style={{ flex: 1, minWidth: '120px', padding: '16px', background: activeTab === 'volunteer' ? '#fff' : '#eee', borderBottom: activeTab === 'volunteer' ? '3px solid #455A64' : 'none', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}
          onClick={() => setActiveTab('volunteer')}
        >
          <UserPlus size={20} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
          Gönüllüler ({volunteerUsers.length})
        </button>
        <button 
          style={{ flex: 1, minWidth: '120px', padding: '16px', background: activeTab === 'tasks' ? '#fff' : '#eee', borderBottom: activeTab === 'tasks' ? '3px solid #455A64' : 'none', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}
          onClick={() => setActiveTab('tasks')}
        >
          <ListTodo size={20} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
          Talepler ({requests.length})
        </button>
        {/* YENİ: Acil Uyarılar Sekmesi */}
        <button 
          style={{ flex: 1, minWidth: '130px', padding: '16px', background: activeTab === 'sos' ? '#B71C1C' : '#FFEBEE', borderBottom: activeTab === 'sos' ? '3px solid #fff' : 'none', border: 'none', fontWeight: 'bold', cursor: 'pointer', color: activeTab === 'sos' ? '#fff' : '#B71C1C' }}
          onClick={() => setActiveTab('sos')}
        >
          <Bell size={20} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
          Uyarılar ({sosAlerts.length})
        </button>
      </div>

      <div style={{ padding: '24px' }}>
        {activeTab === 'elderly' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {elderlyUsers.map(user => (
              editingUserId === user.id ? renderEditForm(user) : (
                <div key={user.id} className="list-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                      {user.profilePic ? (
                        <img src={user.profilePic} alt="Profil" style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #ccc' }} />
                      ) : (
                        <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #ccc' }}>
                          <User size={24} color="#999" />
                        </div>
                      )}
                      <h3 style={{ margin: 0 }}>{user.fullName}</h3>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button onClick={() => startEditing(user)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#1976D2' }} title="Düzenle"><Edit2 size={20}/></button>
                      <button onClick={() => handleDeleteUser(user)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary-red)' }} title="Sil"><Trash2 size={20}/></button>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', gap: '16px', fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><strong>Kullanıcı Adı:</strong> @{user.username}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Key size={14} /> <strong>Şifre:</strong> {user.password}</span>
                  </div>
                  
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginTop: '12px', fontSize: '14px' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><User size={16} /> Cinsiyet: {user.gender || 'Belirtilmedi'}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Calendar size={16} /> Yaş: {user.age || 'Belirtilmedi'}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', width: '100%' }}><Phone size={16} /> Telefon: {user.phone || 'Belirtilmedi'}</span>
                  </div>

                  <div style={{ backgroundColor: '#F5F5F5', padding: '12px', borderRadius: '8px', marginTop: '12px' }}>
                    <h4 style={{ margin: '0 0 8px 0', display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--primary-red)' }}>
                      <Activity size={16} /> Sağlık Profili
                    </h4>
                    <p style={{ margin: '0 0 4px 0', fontSize: '14px' }}><strong>Hastalık:</strong> {user.diseases || 'Belirtilmedi'}</p>
                    <p style={{ margin: '0', fontSize: '14px' }}><strong>İlaçlar:</strong> {user.medications || 'Belirtilmedi'}</p>
                  </div>
                </div>
              )
            ))}
          </div>
        )}

        {activeTab === 'volunteer' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {volunteerUsers.map(user => (
              editingUserId === user.id ? renderEditForm(user) : (
                <div key={user.id} className="list-card success">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      {user.profilePic ? (
                        <img src={user.profilePic} alt="Profil" style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--success)' }} />
                      ) : (
                        <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#E8F5E9', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid var(--success)' }}>
                          <User size={24} color="var(--success)" />
                        </div>
                      )}
                      <h3 style={{ margin: 0 }}>{user.fullName}</h3>
                      <CheckCircle color="var(--success)" size={20} />
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button onClick={() => startEditing(user)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#1976D2' }} title="Düzenle"><Edit2 size={20}/></button>
                      <button onClick={() => handleDeleteUser(user)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary-red)' }} title="Sil"><Trash2 size={20}/></button>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', gap: '16px', fontSize: '14px', color: 'var(--text-secondary)', margin: '8px 0' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><strong>Kullanıcı Adı:</strong> @{user.username}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Key size={14} /> <strong>Şifre:</strong> {user.password}</span>
                  </div>
                  
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginTop: '12px', fontSize: '14px', paddingBottom: '12px', borderBottom: '1px solid #E8F5E9' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><User size={16} /> Cinsiyet: {user.gender || 'Belirtilmedi'}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Calendar size={16} /> Yaş: {user.age || 'Belirtilmedi'}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', width: '100%' }}><Phone size={16} /> Telefon: {user.phone || 'Belirtilmedi'}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', width: '100%' }}><Mail size={16} /> E-Posta: {user.email || 'Belirtilmedi'}</span>
                  </div>

                  <p style={{ margin: '8px 0 0 0', fontWeight: 'bold', color: 'var(--success)' }}>Doğrulanmış Gönüllü</p>
                </div>
              )
            ))}
          </div>
        )}

        {activeTab === 'tasks' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {requests.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)' }}>Sistemde kayıtlı görev bulunmuyor.</p>
            ) : (
              requests.map(req => {
                const styleObj = getStatusColor(req.status);
                const assignedVolunteer = users.find(u => u.id === req.assignedVolunteerId);
                return (
                  <div key={req.id} style={{ backgroundColor: styleObj.bg, border: `1px solid ${styleObj.border}`, padding: '16px', borderRadius: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <h3 style={{ margin: '0 0 4px 0', color: '#333' }}>{req.type}</h3>
                        <p style={{ margin: 0, fontWeight: 'bold', color: '#333' }}>Yaşlı: {req.elderlyName}</p>
                      </div>
                      <span style={{ backgroundColor: styleObj.text, color: 'white', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold' }}>
                        {styleObj.label}
                      </span>
                    </div>
                    
                    <p style={{ margin: '12px 0', fontSize: '14px', fontStyle: 'italic', color: '#555' }}>"{req.details}"</p>
                    
                    {assignedVolunteer && (
                      <p style={{ margin: '0 0 12px 0', fontSize: '14px', color: '#333' }}>
                        <strong>Görevli Gönüllü:</strong> {assignedVolunteer.fullName}
                      </p>
                    )}

                    {req.status === 'pending' && (
                      <button 
                        onClick={() => {
                          if(window.confirm('Bu görevi silmek istediğinize emin misiniz?')) {
                            deleteRequest(req.id);
                          }
                        }}
                        style={{ backgroundColor: 'transparent', color: 'var(--primary-red)', border: '1px solid var(--primary-red)', padding: '8px 12px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '14px' }}
                      >
                        <Trash2 size={16} /> Görevi İptal Et / Sil
                      </button>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* YENİ: Acil Uyarılar İçeriği */}
        {activeTab === 'sos' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {sosAlerts.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)' }}>Sistemde aktif bir acil durum uyarısı bulunmuyor. Harika!</p>
            ) : (
              sosAlerts.map(alert => {
                const elderly = users.find(u => u.id === alert.elderlyId);
                return (
                  <div key={alert.id} style={{ backgroundColor: '#B71C1C', color: 'white', padding: '20px', borderRadius: '12px', border: '2px solid #D32F2F', boxShadow: '0 4px 12px rgba(183, 28, 28, 0.4)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', borderBottom: '1px solid #E53935', paddingBottom: '12px' }}>
                      <AlertTriangle size={32} color="#FFEB3B" />
                      <div>
                        <h2 style={{ margin: 0, fontSize: '24px', color: '#FFEB3B' }}>ACİL DURUM ALARMI!</h2>
                        <p style={{ margin: '4px 0 0 0', fontSize: '14px', opacity: 0.9 }}>Bildirim Zamanı: {alert.timestamp}</p>
                      </div>
                    </div>

                    {elderly ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <h3 style={{ margin: 0, fontSize: '20px' }}>Kişi: {elderly.fullName}</h3>
                        <p style={{ margin: 0 }}><strong>Telefon:</strong> <span style={{ fontSize: '18px', fontWeight: 'bold' }}>{elderly.phone}</span></p>
                        <p style={{ margin: 0 }}><strong>Yaş:</strong> {elderly.age} | <strong>Cinsiyet:</strong> {elderly.gender}</p>
                        <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', padding: '12px', borderRadius: '8px', marginTop: '8px' }}>
                          <p style={{ margin: '0 0 4px 0' }}><strong>Adres / Konum:</strong></p>
                          <p style={{ margin: 0, fontStyle: 'italic' }}>{elderly.address}</p>
                        </div>
                        <div style={{ backgroundColor: 'rgba(255,235,59,0.1)', padding: '12px', borderRadius: '8px', marginTop: '8px', borderLeft: '4px solid #FFEB3B' }}>
                          <p style={{ margin: '0 0 4px 0' }}><strong>Sağlık Bilgileri:</strong></p>
                          <p style={{ margin: 0 }}>Hastalık: {elderly.diseases}</p>
                          <p style={{ margin: 0 }}>İlaçlar: {elderly.medications}</p>
                        </div>
                      </div>
                    ) : (
                      <p>Kullanıcı bilgisi bulunamadı.</p>
                    )}

                    <button 
                      onClick={() => deleteSosAlert(alert.id)}
                      style={{ marginTop: '20px', width: '100%', backgroundColor: 'white', color: '#B71C1C', padding: '16px', border: 'none', borderRadius: '8px', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                    >
                      <Trash2 size={24} /> Uyarıyı Sil (Müdahale Edildi)
                    </button>
                  </div>
                );
              })
            )}
          </div>
        )}

      </div>
    </div>
  );
}
