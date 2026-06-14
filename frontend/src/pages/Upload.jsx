import { useState } from 'react';
import api from '../api';

export default function Upload() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    if (!file) return;
    const formData = new FormData();
    formData.append('file', file);
    const { data } = await api.post('/document/upload', formData);
    setMessage(`Uploaded ${data.document.filename} and generated analysis.`);
  };

  return <main className="mx-auto max-w-5xl px-4 py-12 lg:px-8"><h1 className="text-3xl font-bold text-white">Upload Document</h1><form onSubmit={submit} className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6"><input type="file" accept="application/pdf" onChange={(e) => setFile(e.target.files[0])} className="w-full rounded-2xl border border-dashed border-cyan-400/30 bg-slate-900 p-4 text-slate-200" /><button className="mt-6 rounded-full bg-cyan-400 px-5 py-3 font-semibold text-slate-950">Upload and Analyze</button>{message && <p className="mt-4 text-emerald-300">{message}</p>}</form></main>;
}