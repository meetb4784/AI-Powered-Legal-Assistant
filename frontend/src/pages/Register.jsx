import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/register', form);
      navigate('/login');
    } catch (err) { setError(err.response?.data?.message || 'Registration failed'); }
  };

  return <main className="mx-auto flex min-h-[calc(100vh-80px)] max-w-6xl items-center px-4 py-12 lg:px-8"><section className="grid w-full gap-8 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-cyan-950/30 lg:grid-cols-2"><div className="space-y-4"><h1 className="text-4xl font-bold text-white">Create account</h1><p className="text-slate-300">Register to start using AI legal summaries and document analysis.</p></div><form onSubmit={submit} className="rounded-3xl border border-white/10 bg-slate-950/90 p-6"><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mb-4 w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3" placeholder="Full name" /><input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mb-4 w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3" placeholder="Email" /><input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="mb-4 w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3" placeholder="Password" /><input type="password" value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} className="mb-4 w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3" placeholder="Confirm password" /><button className="w-full rounded-full bg-cyan-400 px-5 py-3 font-semibold text-slate-950">Register</button>{error && <p className="mt-4 text-sm text-rose-300">{error}</p>}</form></section></main>;
}