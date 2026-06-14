import { useEffect, useState } from 'react';
import api from '../api';

export default function History() {
  const [docs, setDocs] = useState([]);
  useEffect(() => { api.get('/document/history').then(r => setDocs(r.data)); }, []);
  return <main className="mx-auto max-w-7xl px-4 py-12 lg:px-8"><h1 className="text-3xl font-bold text-white">Document History</h1><div className="mt-6 space-y-4">{docs.map(doc => <article key={doc._id} className="rounded-3xl border border-white/10 bg-white/5 p-6 text-slate-200"><div className="flex justify-between"><div><h2 className="text-xl font-semibold text-white">{doc.filename}</h2><p className="text-slate-400">Uploaded on {new Date(doc.uploadDate).toLocaleString()}</p></div><a href={doc.fileUrl} target="_blank" className="rounded-full bg-cyan-400 px-4 py-2 text-slate-950">View</a></div></article>)}</div></main>;
}