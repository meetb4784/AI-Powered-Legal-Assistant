import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ documents: 0, analyses: 0, chats: 0 });
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return navigate('/login');
    api.get('/document/history').then(r => setStats((s) => ({ ...s, documents: r.data.length }))).catch(() => {});
    api.get('/ai/history').then(r => setStats((s) => ({ ...s, chats: r.data.length }))).catch(() => {});
  }, [navigate]);

  return <main className="mx-auto max-w-7xl px-4 py-12 lg:px-8"><h1 className="text-3xl font-bold text-white">Dashboard</h1><div className="mt-6 grid gap-6 md:grid-cols-3">{['Total Uploaded Documents','Total Analyses','Total Chats'].map((label, i) => <article key={label} className="rounded-3xl border border-white/10 bg-white/5 p-6"><p className="text-slate-300">{label}</p><h2 className="mt-3 text-3xl font-semibold text-white">{[stats.documents, stats.analyses, stats.chats][i]}</h2></article>)}</div><div className="mt-8 grid gap-6 lg:grid-cols-2"><article className="rounded-3xl border border-white/10 bg-white/5 p-6 text-slate-200">Upload legal documents, track important clauses, and review AI insights from this dashboard.</article><article className="rounded-3xl border border-white/10 bg-white/5 p-6 text-slate-200">Use the sidebar to navigate to uploads, history, chatbot, profile, and admin tools.</article></div></main>;
}