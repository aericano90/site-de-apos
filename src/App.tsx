import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Lobby from './pages/Lobby';
import Games from './pages/Games';
import Profile from './pages/Profile';
import CreateDuel from './pages/CreateDuel';
import PlayGame from './pages/PlayGame';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen font-sans bg-[#0a0a0f] text-white relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,215,0,0.12),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(0,255,136,0.08),_transparent_28%)]" />
        <div className="relative z-10">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/lobby" element={<Lobby />} />
          <Route path="/games" element={<Games />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/create-duel" element={<CreateDuel />} />
          <Route path="/play/:gameId" element={<PlayGame />} />
        </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}
