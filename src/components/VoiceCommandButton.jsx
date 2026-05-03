import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Loader } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function VoiceCommandButton() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [showOverlay, setShowOverlay] = useState(false);
  const { addRequest } = useAuth();

  const handleListen = () => {
    setIsListening(true);
    setShowOverlay(true);
    setTranscript('Dinleniyor...');

    // Gerçek Web Speech API Entegrasyonu (Tarayıcı destekliyorsa)
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.lang = 'tr-TR';
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onresult = (event) => {
        const text = event.results[0][0].transcript;
        setTranscript(`"${text}"`);
        processCommand(text);
      };

      recognition.onerror = () => {
        setTranscript('Sizi duyamadım, lütfen tekrar deneyin.');
        finishListening();
      };

      recognition.start();
    } else {
      // Desteklenmeyen tarayıcılar için gelişmiş simülasyon
      setTimeout(() => {
        const mockText = "Biraz ekmek ve süt alabilir misin";
        setTranscript(`"${mockText}"`);
        processCommand(mockText);
      }, 3000);
    }
  };

  const processCommand = (text) => {
    // Çok basit bir NLP simülasyonu
    let type = "Genel Yardım";
    if (text.toLowerCase().includes('ekmek') || text.toLowerCase().includes('süt') || text.toLowerCase().includes('market') || text.toLowerCase().includes('alışveriş')) {
      type = "Market Alışverişi";
    } else if (text.toLowerCase().includes('temiz') || text.toLowerCase().includes('süpür')) {
      type = "Ev Temizliği";
    }

    setTimeout(() => {
      addRequest(type, text);
      alert(`Sesli komutunuz anlaşıldı!\n\nKategori: ${type}\nNot: ${text}\n\nEn yakın gönüllüye iletiliyor...`);
      finishListening();
    }, 1500);
  };

  const finishListening = () => {
    setTimeout(() => {
      setIsListening(false);
      setShowOverlay(false);
    }, 2000);
  };

  return (
    <>
      {showOverlay && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          backgroundColor: 'rgba(211, 47, 47, 0.95)', zIndex: 999,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          color: 'white', padding: '24px', textAlign: 'center'
        }}>
          <div className="icon-pulse">
            <Mic size={80} color="white" />
          </div>
          <h2 style={{ fontSize: '36px', marginTop: '32px', marginBottom: '16px' }}>Sizi Dinliyorum</h2>
          <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{transcript}</p>
          {isListening && transcript === 'Dinleniyor...' && <Loader className="spin" size={40} style={{ marginTop: '24px' }} />}
        </div>
      )}

      <style>{`
        .icon-pulse {
          animation: pulse-ring 2s infinite;
          background: rgba(255,255,255,0.2);
          border-radius: 50%;
          padding: 32px;
        }
        @keyframes pulse-ring {
          0% { box-shadow: 0 0 0 0 rgba(255,255,255,0.4); }
          70% { box-shadow: 0 0 0 40px rgba(255,255,255,0); }
          100% { box-shadow: 0 0 0 0 rgba(255,255,255,0); }
        }
        .spin { animation: spin 2s linear infinite; }
        @keyframes spin { 100% { transform: rotate(360deg); } }
      `}</style>

      <div 
        className={`voice-fab ${isListening ? 'listening' : ''}`}
        onClick={handleListen}
        title="Sesli Komut ile Yardım İste"
      >
        <Mic size={36} />
      </div>
    </>
  );
}
