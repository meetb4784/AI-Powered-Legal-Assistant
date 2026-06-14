import { useEffect, useState } from 'react';
import api from '../api';

export default function Profile() {
  const [profile, setProfile] = useState({ name: '', email: '' });
  useEffect(() => { api.get('/user/profile').then(r => setProfile(r.data)); }, []);
  return <main className="mx-auto max-w-5xl px-4 py-12 lg:px-8"><h1 className="text-3xl font-bold text-white">Profile</h1><div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6 text-slate-200"><p>Name: {profile.name}</p><p>Email: {profile.email}</p></div></main>;
}