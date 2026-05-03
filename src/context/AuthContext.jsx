import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

const initialMockUsers = [
  {
    id: 1,
    username: 'admin',
    password: '123',
    role: 'admin',
    fullName: 'Sistem Yöneticisi'
  },
  {
    id: 2,
    username: 'ayse',
    password: '123',
    role: 'elderly',
    fullName: 'Ayşe Teyze',
    gender: 'Kadın',
    age: 72,
    phone: '0532 111 22 33',
    diseases: 'Tansiyon, Şeker',
    medications: 'Günde 2 kez insülin',
    address: 'Gültepe Mah. Lale Sok. No: 12, Şişli/İstanbul',
    location: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3008.972238466606!2d28.9957018!3d41.074744!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cab6138676a0d3%3A0x6b4fb6c5a0db82eb!2sG%C3%BCltepe%2C%20%C5%9Ei%C5%9Fli%2F%C4%B0stanbul!5e0!3m2!1str!2str!4v1700000000000!5m2!1str!2str'
  },
  {
    id: 3,
    username: 'mehmet',
    password: '123',
    role: 'volunteer',
    fullName: 'Mehmet Yılmaz',
    gender: 'Erkek',
    age: 24,
    phone: '0544 999 88 77',
    email: 'mehmet.yilmaz@gmail.com',
    points: 25,
    badges: ['İlk Adım', 'Bronz Gönül Dostu']
  }
];

const initialMockRequests = [
  {
    id: 101,
    elderlyId: 2,
    elderlyName: 'Ayşe Teyze',
    type: 'İlaç Alışverişi',
    details: 'Eczaneden tansiyon ilaçları alınacak.',
    status: 'pending', 
    assignedVolunteerId: null,
    time: '10 dk önce',
    distance: '0.5 km'
  }
];

export const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem('gb_users');
    return savedUsers ? JSON.parse(savedUsers) : initialMockUsers;
  });

  const [requests, setRequests] = useState(() => {
    const savedRequests = localStorage.getItem('gb_requests');
    return savedRequests ? JSON.parse(savedRequests) : initialMockRequests;
  });

  const [sosAlerts, setSosAlerts] = useState(() => {
    const savedSos = localStorage.getItem('gb_sos_alerts');
    return savedSos ? JSON.parse(savedSos) : [];
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem('gb_currentUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    localStorage.setItem('gb_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('gb_requests', JSON.stringify(requests));
  }, [requests]);

  useEffect(() => {
    localStorage.setItem('gb_sos_alerts', JSON.stringify(sosAlerts));
  }, [sosAlerts]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('gb_currentUser', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('gb_currentUser');
    }
  }, [currentUser]);

  const login = (username, password) => {
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  };

  const register = (userData) => {
    if (users.find(u => u.username === userData.username)) return false;
    
    const newUser = {
      ...userData,
      id: Date.now(),
      points: userData.role === 'volunteer' ? 0 : undefined,
      badges: userData.role === 'volunteer' ? [] : undefined,
      address: userData.role === 'elderly' ? 'Yeni Kayıt Mah. Örnek Sok. No: 1' : undefined,
      location: userData.role === 'elderly' ? 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3008.972238466606!2d28.9957018!3d41.074744!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDA0JzI5LjEiTiAyOMKwNTknNDQuNSJF!5e0!3m2!1str!2str!4v1700000000000!5m2!1str!2str' : undefined
    };
    setUsers([...users, newUser]);
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const deleteUser = (userId) => {
    setUsers(prev => prev.filter(u => u.id !== userId));
  };

  const updateUser = (userId, updatedData) => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        const newData = { ...u, ...updatedData };
        if (currentUser && currentUser.id === userId) {
          setCurrentUser(newData);
        }
        return newData;
      }
      return u;
    }));
  };

  const addRequest = (type, details) => {
    if (!currentUser || currentUser.role !== 'elderly') return;
    
    const newReq = {
      id: Date.now(),
      elderlyId: currentUser.id,
      elderlyName: currentUser.fullName,
      type: type,
      details: details,
      status: 'pending',
      assignedVolunteerId: null,
      time: 'Şimdi',
      distance: 'Yakında'
    };
    setRequests([newReq, ...requests]);
  };

  const acceptRequest = (requestId) => {
    if (!currentUser || currentUser.role !== 'volunteer') return;
    setRequests(prev => prev.map(r => 
      r.id === requestId ? { ...r, status: 'accepted', assignedVolunteerId: currentUser.id } : r
    ));
  };

  const rateVolunteer = (volunteerId, newPoints, newBadge) => {
    setUsers(prevUsers => prevUsers.map(u => {
      if (u.id === volunteerId && u.role === 'volunteer') {
        const updatedBadges = [...u.badges];
        if (newBadge && !updatedBadges.includes(newBadge)) {
          updatedBadges.push(newBadge);
        }
        
        const updatedPoints = (u.points || 0) + newPoints;
        
        if (updatedPoints >= 10 && updatedPoints < 30 && !updatedBadges.includes('Bronz Gönül Dostu')) {
          updatedBadges.push('Bronz Gönül Dostu');
        } else if (updatedPoints >= 30 && updatedPoints < 50 && !updatedBadges.includes('Gümüş Gönül Dostu')) {
          updatedBadges.push('Gümüş Gönül Dostu');
        } else if (updatedPoints >= 50 && !updatedBadges.includes('Altın Süper Gönüllü')) {
          updatedBadges.push('Altın Süper Gönüllü');
        }

        if (currentUser && currentUser.id === u.id) {
          setCurrentUser({ ...u, points: updatedPoints, badges: updatedBadges });
        }

        return {
          ...u,
          points: updatedPoints,
          badges: updatedBadges
        };
      }
      return u;
    }));
  };

  const completeRequest = (requestId) => {
    const targetRequest = requests.find(r => r.id === requestId);
    
    setRequests(prev => prev.map(r => 
      r.id === requestId ? { ...r, status: 'completed' } : r
    ));

    if (targetRequest && targetRequest.assignedVolunteerId) {
      rateVolunteer(targetRequest.assignedVolunteerId, 5, 'Görev Tamamlandı');
    }
  };

  const deleteRequest = (requestId) => {
    setRequests(prev => prev.filter(r => r.id !== requestId));
  };

  const getVolunteers = () => users.filter(u => u.role === 'volunteer');

  // --- SOS Alert Functions ---
  const addSosAlert = (elderlyUser) => {
    const newAlert = {
      id: Date.now(),
      elderlyId: elderlyUser.id,
      timestamp: new Date().toLocaleString(),
    };
    setSosAlerts(prev => [newAlert, ...prev]);
  };

  const deleteSosAlert = (alertId) => {
    setSosAlerts(prev => prev.filter(alert => alert.id !== alertId));
  };

  return (
    <AuthContext.Provider value={{ 
      currentUser, users, requests, sosAlerts,
      login, register, logout, 
      deleteUser, updateUser, 
      rateVolunteer, getVolunteers, 
      addRequest, acceptRequest, completeRequest, deleteRequest,
      addSosAlert, deleteSosAlert
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
