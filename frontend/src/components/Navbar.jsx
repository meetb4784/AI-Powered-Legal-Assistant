import { Link, useNavigate } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';

export default function Navbar({ theme, setTheme }) {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  return (
    <nav className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
        <Link to="/" className="text-xl font-semibold tracking-wide text-white">AI Legal Assistant</Link>
        <div className="flex items-center gap-3 text-sm text-slate-200">
          <Link to="/about" className="hover:text-cyan-300">About</Link>
          <Link to="/contact" className="hover:text-cyan-300">Contact</Link>
          {token ? <Link to="/dashboard" className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 hover:bg-cyan-400/20">Dashboard</Link> : <Link to="/login" className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 hover:bg-cyan-400/20">Login</Link>}
          <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="rounded-full border border-white/10 p-2 hover:bg-white/5">{theme === 'dark' ? <Sun size={16}/> : <Moon size={16}/>}</button>
        </div>
      </div>
    </nav>
  );
}
