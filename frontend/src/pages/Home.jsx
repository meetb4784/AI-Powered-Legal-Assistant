import { motion } from 'framer-motion';
import { ShieldCheck, FileText, Bot, Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <main className="mx-auto flex max-w-7xl flex-col gap-16 px-4 py-12 lg:px-8">
      <section className="grid items-center gap-8 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <p className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-100">AI-powered legal document intelligence</p>
          <h1 className="text-5xl font-bold tracking-tight text-white lg:text-6xl">Understand legal documents in minutes.</h1>
          <p className="max-w-xl text-lg text-slate-300">Upload PDFs, get AI summaries, detect clauses and risks, ask a legal chatbot, and manage your legal document history in one secure workspace.</p>
          <div className="flex flex-wrap gap-4"><a href="/register" className="rounded-full bg-cyan-400 px-5 py-3 font-semibold text-slate-950">Start free</a><a href="/about" className="rounded-full border border-white/10 px-5 py-3 font-semibold text-white">Learn more</a></div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-cyan-950/30">
          <div className="grid gap-4">
            {['Document Summary', 'Clause Detection', 'Risk Analysis', 'Hindi & Hinglish Help'].map((item, idx) => <div key={item} className="rounded-2xl border border-white/10 bg-slate-900/80 p-4">{item}</div>)}
          </div>
        </motion.div>
      </section>
      <section className="grid gap-6 md:grid-cols-3">
        {[
          { icon: FileText, title: 'Smart Summaries', text: 'Get concise plain-language summaries from your legal PDFs.' },
          { icon: ShieldCheck, title: 'Risk Detection', text: 'Spot obligations, risks, and hidden clauses quickly.' },
          { icon: Bot, title: 'Legal AI Chat', text: 'Ask questions and get answers in simple language.' },
        ].map((item) => (
          <article key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20">
            <item.icon className="mb-3 h-8 w-8 text-cyan-300" />
            <h3 className="text-lg font-semibold text-white">{item.title}</h3>
            <p className="text-slate-300">{item.text}</p>
          </article>
        ))}
      </section>
      <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <h2 className="mb-4 text-2xl font-semibold text-white">How it works</h2>
        <ol className="grid gap-4 md:grid-cols-3 text-slate-200">
          {['Upload a PDF', 'AI analyzes clauses and risks', 'Review insights in your dashboard'].map((step, i) => <li key={step} className="rounded-2xl border border-white/10 bg-slate-900/80 p-4">{i + 1}. {step}</li>)}
        </ol>
      </section>
      <section className="rounded-3xl border border-white/10 bg-gradient-to-r from-cyan-500/10 to-fuchsia-500/10 p-6 text-slate-200">Built for legal teams, startups, and professionals who need quick understanding of legal language.</section>
    </main>
  );
}
