import { useEffect, useState } from 'react';
import api from '../api';

export default function Admin() {
  const [stats, setStats] = useState({ users: 0, documents: 0, analyses: 0, chats: 0 });
  useEffect(() => { api.get('/admin/stats').then(r => setStats(r.data)); }, []);
  return <main className="mx-auto max-w-7xl px-4 py-12 lg:px-8"><h1 className="text-3xl font-bold text-white">Admin Dashboard</h1><div className="mt-6 grid gap-6 md:grid-cols-4">{Object.entries(stats).map(([k, v]) => <article key={k} className="rounded-3xl border border-white/10 bg-white/5 p-6"><p className="text-slate-300 capitalize">{k}</p><h2 className="mt-3 text-3xl font-semibold text-white">{v}</h2></article>)}</div></main>;
}