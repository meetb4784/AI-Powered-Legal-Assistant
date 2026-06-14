import { useEffect, useState } from 'react';
import api from '../api';

export default function Chat() {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([]);
  useEffect(() => { api.get('/ai/history').then(r => setMessages(r.data.map(c => ({ role: 'user', content: c.question }, { role: 'assistant', content: c.answer }))).flat()); }, []);
  const send = async () => {
    if (!question.trim()) return;
    const { data } = await api.post('/ai/chat', { question });
    let answer = data.answer;
    try { answer = JSON.parse(data.answer).summary || JSON.parse(data.answer).simplifiedExplanation || data.answer; } catch {}
    setMessages((m) => [...m, { role: 'user', content: question }, { role: 'assistant', content: answer }]);
    setQuestion('');
  };
  return <main className="mx-auto max-w-6xl px-4 py-12 lg:px-8"><h1 className="text-3xl font-bold text-white">Legal Chatbot</h1><div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6"><div className="space-y-4">{messages.map((m, i) => <div key={i} className={m.role === 'user' ? 'text-right' : 'text-left'}><span className={m.role === 'user' ? 'rounded-2xl bg-cyan-400/20 px-4 py-3 text-cyan-100' : 'rounded-2xl bg-slate-900 px-4 py-3 text-slate-200'}>{m.content}</span></div>)}</div><div className="mt-6 flex gap-3"><input value={question} onChange={(e) => setQuestion(e.target.value)} className="flex-1 rounded-full border border-white/10 bg-slate-900 px-4 py-3 text-slate-100" placeholder="Ask about clauses, rental agreements.." /><button onClick={send} className="rounded-full bg-cyan-400 px-5 py-3 font-semibold text-slate-950">Send</button></div></div></main>;
}