import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, HandHeart, MessageCircleHeart } from 'lucide-react';

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      <NavLink to="/" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
        <Home size={28} />
        <span>Ana Sayfa</span>
      </NavLink>
      <NavLink to="/help" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
        <HandHeart size={28} />
        <span>Yardım</span>
      </NavLink>
      <NavLink to="/socialize" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
        <MessageCircleHeart size={28} />
        <span>Sohbet</span>
      </NavLink>
    </nav>
  );
}
