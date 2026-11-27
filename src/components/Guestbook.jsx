import React, { useState, useEffect } from 'react';
import { MessageSquareHeart, Send, Heart, Sparkles, User, MessageCircle, AlertCircle, Bot, Code2, Terminal, Smile } from 'lucide-react';
import confetti from 'canvas-confetti';
import { initialGuestbook, cuteAvatars } from '../data/portfolioData';
import Reveal from './Reveal';

export default function Guestbook() {
  const [messages, setMessages] = useState([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('cat');
  const [error, setError] = useState('');
  const [likedMap, setLikedMap] = useState({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem('tasya_portfolio_guestbook');
      if (saved) {
        const parsed = JSON.parse(saved);
        const realComments = Array.isArray(parsed) 
          ? parsed.filter(m => !['gb-1', 'gb-2', 'gb-3'].includes(m.id)) 
          : [];
        setMessages(realComments);
        localStorage.setItem('tasya_portfolio_guestbook', JSON.stringify(realComments));
      } else {
        setMessages([]);
      }
    } catch (e) {
      setMessages([]);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Mohon isi nama dan pesan kamu ya');
      return;
    }

    const newMessage = {
      id: `gb-${Date.now()}`,
      name: name.trim(),
      avatar: selectedAvatar,
      message: message.trim(),
      date: new Date().toISOString().split('T')[0],
      likes: 1
    };

    const updated = [newMessage, ...messages];
    setMessages(updated);
    try {
      localStorage.setItem('tasya_portfolio_guestbook', JSON.stringify(updated));
    } catch (err) {
      console.error(err);
    }

    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#F9A8D4', '#C4B5FD', '#6EE7B7', '#FEF08A']
      });
    } catch (e) {}

    setName('');
    setMessage('');
    setError('');
  };

  const handleLike = (id) => {
    if (likedMap[id]) return;

    const updated = messages.map((m) => {
      if (m.id === id) {
        return { ...m, likes: m.likes + 1 };
      }
      return m;
    });

    setMessages(updated);
    setLikedMap((prev) => ({ ...prev, [id]: true }));
    try {
      localStorage.setItem('tasya_portfolio_guestbook', JSON.stringify(updated));
    } catch (e) {}
  };

  const renderAvatarIcon = (iconType, className = "w-5 h-5") => {
    switch (iconType) {
      case 'code': return <Code2 className={`${className} text-purple-600`} />;
      case 'sparkles': return <Sparkles className={`${className} text-amber-500`} />;
      case 'bot': return <Bot className={`${className} text-cyan-600`} />;
      case 'heart': return <Heart className={`${className} text-rose-500 fill-rose-100`} />;
      case 'terminal': return <Terminal className={`${className} text-emerald-600`} />;
      default: return <Smile className={`${className} text-pink-500`} />;
    }
  };

  const getAvatarItem = (avatarId) => {
    return cuteAvatars.find((a) => a.id === avatarId) || cuteAvatars[0];
  };

  return (
    <section id="guestbook" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <Reveal delay={0} y={24}>
          <div className="text-center max-w-xl mx-auto mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-100/80 text-pink-700 text-xs font-bold tracking-wide uppercase mb-3">
              <MessageSquareHeart className="w-3.5 h-3.5 text-pink-600" />
              <span>Interactive Corner</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-charcoal tracking-tight">
              Guestbook & Tinggalkan Pesan
            </h2>
            <p className="mt-2 text-sm text-charcoal-muted">
              Punya saran, sapaan hangat, atau peluang kolaborasi magang? Tinggalkan pesan di sini!
            </p>
          </div>
        </Reveal>

        {/* Form Container */}
        <Reveal delay={100} y={28}>
          <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white shadow-soft-lg mb-12">
            <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Avatar Selector with Clean SVG Icons */}
            <div>
              <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-2.5">
                Pilih Karakter Avatar:
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                {cuteAvatars.map((ava) => {
                  const isSelected = selectedAvatar === ava.id;
                  return (
                    <button
                      type="button"
                      key={ava.id}
                      onClick={() => setSelectedAvatar(ava.id)}
                      className={`flex flex-col items-center justify-center p-2.5 rounded-2xl transition-all cursor-pointer border-2 ${
                        isSelected
                          ? 'border-pink-400 bg-pink-50/80 scale-105 shadow-sm'
                          : 'border-transparent bg-cream-100/80 hover:bg-cream-200/60'
                      }`}
                    >
                      <div className="w-7 h-7 mb-1 flex items-center justify-center">
                        {renderAvatarIcon(ava.icon, "w-5 h-5")}
                      </div>
                      <span className="text-[10px] font-semibold text-charcoal truncate">{ava.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Name Input */}
            <div>
              <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5">
                Nama / Panggilan:
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Misal: Dinda (Polinela) atau Kak Budi"
                  maxLength={50}
                  className="w-full px-4 py-3 rounded-2xl bg-cream-50 border border-cream-200 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-pink-300 focus:bg-white transition-all"
                />
              </div>
            </div>

            {/* Message Input */}
            <div>
              <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5">
                Pesan atau Ucapan:
              </label>
              <textarea
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (error) setError('');
                }}
                rows={3}
                placeholder="Tulis pesanmu di sini..."
                maxLength={300}
                className="w-full px-4 py-3 rounded-2xl bg-cream-50 border border-cream-200 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-pink-300 focus:bg-white transition-all resize-none"
              />
            </div>

            {error && (
              <div className="flex items-center gap-1.5 text-xs text-rose-600 bg-rose-50 px-3 py-2 rounded-xl border border-rose-200">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Submit Button */}
            <div className="flex justify-end">
              <button
                type="submit"
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-soft-colored hover:scale-102 active:scale-98 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Kirim Pesan Guestbook</span>
              </button>
            </div>
          </form>
        </div>
      </Reveal>

      {/* Message Feed */}
      <Reveal delay={150} y={24}>
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-cream-200">
            <h3 className="text-sm font-bold uppercase tracking-wider text-charcoal-muted flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-purple-500" />
              Komentar & Catatan Pengunjung ({messages.length})
            </h3>
            <span className="text-xs text-charcoal-muted font-medium">Tersimpan di Browser</span>
          </div>

          <div className="grid grid-cols-1 gap-3.5">
            {messages.length === 0 ? (
              <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 border border-cream-200 text-center flex flex-col items-center justify-center shadow-soft-sm">
                <div className="w-12 h-12 rounded-2xl bg-cream-100 flex items-center justify-center text-charcoal-muted mb-3 border border-cream-200">
                  <MessageSquareHeart className="w-6 h-6 text-pink-400" />
                </div>
                <h4 className="text-sm font-bold text-charcoal">Belum Ada Komentar Pengunjung</h4>
                <p className="text-xs text-charcoal-muted mt-1 max-w-sm">
                  Jadilah orang pertama yang meninggalkan pesan atau salam di buku tamu Tasya!
                </p>
              </div>
            ) : (
              messages.map((item) => {
              const ava = getAvatarItem(item.avatar);
              const isLiked = likedMap[item.id];
              return (
                <div
                  key={item.id}
                  className="bg-white/85 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-cream-200 shadow-soft-sm hover:shadow-soft transition-all flex items-start gap-4"
                >
                  {/* Clean Vector Avatar */}
                  <div className={`w-11 h-11 rounded-2xl ${ava.bg} border ${ava.border} flex items-center justify-center shrink-0 shadow-xs`}>
                    {renderAvatarIcon(ava.icon, "w-6 h-6")}
                  </div>

                  {/* Comment Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-charcoal truncate">
                          {item.name}
                        </h4>
                        <span className="text-[10px] text-charcoal-muted font-medium hidden sm:inline">
                          • {ava.label}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-charcoal-muted shrink-0">
                        {item.date}
                      </span>
                    </div>

                    <p className="mt-1.5 text-xs sm:text-sm text-charcoal-soft leading-relaxed break-words">
                      {item.message}
                    </p>

                    {/* Like Reaction */}
                    <div className="mt-3 flex items-center gap-2">
                      <button
                        onClick={() => handleLike(item.id)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                          isLiked
                            ? 'bg-pink-100 text-pink-600'
                            : 'bg-cream-100 text-charcoal-muted hover:text-pink-600 hover:bg-pink-50'
                        }`}
                      >
                        <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-pink-500 text-pink-500' : ''}`} />
                        <span>{item.likes}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
          </div>
        </div>
      </Reveal>

      </div>
    </section>
  );
}
