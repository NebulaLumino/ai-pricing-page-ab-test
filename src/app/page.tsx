'use client';
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';

export default function PricingABTestPage() {
  const [form, setForm] = useState({ currentLayout: '', tiers: '', strategy: '', traffic: '' });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: `Generate A/B test hypotheses for a pricing page:

**Current Pricing Page Layout:** ${form.currentLayout}
**Number of Pricing Tiers:** ${form.tiers}
**Pricing Strategy:** ${form.strategy}
**Monthly Traffic Volume:** ${form.traffic}

For each of 5 test hypotheses provide:
1. Test hypothesis (control vs. variant)
2. Element being tested
3. Expected impact (conversion lift estimate)
4. Statistical significance requirements
5. Recommended test duration
6. Implementation complexity (Low/Medium/High)
7. Risk assessment`,
      }),
    });
    const data = await res.json();
    setOutput(data.result || 'Error generating A/B test ideas.');
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-950 via-slate-900 to-emerald-950 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent mb-2">AI Pricing Page A/B Test Generator</h1>
        <p className="text-slate-400 mb-8">Generate 5 actionable A/B test hypotheses with expected impact and complexity</p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-slate-800/60 backdrop-blur rounded-xl p-6 border border-slate-700">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-slate-300 mb-1">Current Pricing Page Layout</label>
                <textarea className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm resize-y h-16" placeholder="e.g., 3-tier cards, monthly/annual toggle, feature comparison table" value={form.currentLayout} onChange={e => setForm({ ...form, currentLayout: e.target.value })} required />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Number of Pricing Tiers</label>
                <input className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm" placeholder="e.g., 3 (Starter, Pro, Enterprise)" value={form.tiers} onChange={e => setForm({ ...form, tiers: e.target.value })} required />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Pricing Strategy</label>
                <input className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm" placeholder="e.g., Value-based, competition-based, cost-plus" value={form.strategy} onChange={e => setForm({ ...form, strategy: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Monthly Traffic Volume</label>
                <input className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm" placeholder="e.g., 50,000 visitors/month" value={form.traffic} onChange={e => setForm({ ...form, traffic: e.target.value })} />
              </div>
              <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 disabled:opacity-50 text-white font-semibold py-3 rounded-lg transition-all">
                {loading ? 'Generating Tests...' : 'Generate A/B Test Hypotheses'}
              </button>
            </form>
          </div>
          <div className="bg-slate-800/60 backdrop-blur rounded-xl p-6 border border-slate-700">
            <h2 className="text-lg font-semibold mb-4 text-green-300">Test Hypotheses</h2>
            <div className="h-[500px] overflow-y-auto">
              {output ? <div className="text-slate-200 leading-relaxed"><ReactMarkdown>{output}</ReactMarkdown></div> : <p className="text-slate-500 italic">Your A/B test hypotheses will appear here...</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
