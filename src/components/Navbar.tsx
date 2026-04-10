import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Swords, Trophy, User, LayoutGrid, Plus, Menu, X, Bell } from 'lucide-react';
import { currentUser } from '../data/mockData';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const links = [
    { to: '/', label: 'Início', icon: <LayoutGrid size={16} /> },
    { to: '/lobby', label: 'Lobby', icon: <Swords size={16} /> },
    { to: '/games', label: 'Jogos', icon: <Trophy size={16} /> },
    { to: '/profile', label: 'Perfil', icon: <User size={16} /> },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0f]/85 backdrop-blur-xl border-b border-white/10">
      <div className="h-px bg-gradient-to-r from-transparent via-[#FFD700]/60 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FFD700] via-[#ffcc33] to-[#ff8c00] flex items-center justify-center shadow-lg shadow-yellow-500/30 group-hover:shadow-yellow-500/50 transition-all">
            <Swords size={20} className="text-black" />
          </div>
          <div className="leading-tight">
            <span className="font-rajdhani text-xl font-bold text-white tracking-[0.18em] block">
              DUEL<span className="text-[#FFD700]">BET</span>
            </span>
            <span className="text-[10px] uppercase tracking-[0.35em] text-gray-500 hidden sm:block">
              Arena de habilidade
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                location.pathname === link.to
                  ? 'bg-[#FFD700]/10 text-[#FFD700] border border-[#FFD700]/30'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {link.icon}
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right Side */}
        <div className="hidden md:flex items-center gap-3">
          <div className="hidden xl:flex items-center gap-2 px-3 py-2 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300">
            <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
            Plataforma ativa
          </div>
          <button className="relative p-2 text-gray-400 hover:text-white transition-colors" aria-label="Notificações">
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-[#00ff88] rounded-full"></span>
          </button>
          <Link
            to="/create-duel"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[#FFD700] to-[#ff8c00] text-black font-bold text-sm hover:shadow-lg hover:shadow-yellow-500/30 transition-all hover:scale-105"
          >
            <Plus size={16} />
            Criar Duelo
          </Link>
          <div className="flex items-center gap-2 pl-3 border-l border-white/10">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#00ff88]/20 to-[#FFD700]/20 flex items-center justify-center text-sm border border-[#00ff88]/30">
              {currentUser.avatar}
            </div>
            <div className="text-xs">
              <div className="text-white font-medium">{currentUser.name}</div>
              <div className="text-[#00ff88]">⭐ {currentUser.rating}</div>
            </div>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-400 hover:text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#0d0d15] border-t border-white/10 px-4 py-4 space-y-2">
          <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/5 border border-white/10 mb-2">
            <div>
              <div className="text-white text-sm font-semibold">{currentUser.name}</div>
              <div className="text-[#00ff88] text-xs">⭐ {currentUser.rating} • {currentUser.reputation}% rep</div>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00ff88]/20 to-[#FFD700]/20 flex items-center justify-center text-xl border border-white/10">
              {currentUser.avatar}
            </div>
          </div>
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                location.pathname === link.to
                  ? 'bg-[#FFD700]/10 text-[#FFD700] border border-[#FFD700]/30'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {link.icon}
              {link.label}
            </Link>
          ))}
          <Link
            to="/create-duel"
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-gradient-to-r from-[#FFD700] to-[#ff8c00] text-black font-bold text-sm mt-2"
          >
            <Plus size={16} />
            Criar Duelo
          </Link>
        </div>
      )}
    </nav>
  );
}
