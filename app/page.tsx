"use client";

import { useState } from "react";
import { Send, Edit3, CheckCircle, UserPlus } from "lucide-react";

interface EmailDraft {
  id: string;
  leadName: string;
  company: string;
  subject: string;
  body: string;
  status: 'pending' | 'sent';
}

const initialLeads: EmailDraft[] = [
  {
    id: "1",
    leadName: "Sarah Connor",
    company: "Cyberdyne Systems",
    subject: "Enhancing your security protocols",
    body: "Hi Sarah,\n\nI noticed Cyberdyne is scaling up its network infrastructure. Our AI-driven security tools can help prevent unauthorized access.\n\nWould you be open to a quick chat next week?",
    status: "pending",
  }
];

export default function Dashboard() {
  const [drafts, setDrafts] = useState<EmailDraft[]>(initialLeads);
  const [selectedDraft, setSelectedDraft] = useState<EmailDraft | null>(null);
  const [isSimulatingLead, setIsSimulatingLead] = useState(false);

  const simulateNewLead = async () => {
    setIsSimulatingLead(true);
    try {
      const res = await fetch("/api/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadName: "Oliver Queen",
          company: "Queen Industries",
          painPoint: "Inventory management tracking discrepancies",
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setDrafts(prev => [...prev, data.draft]);
        setSelectedDraft(data.draft);
      }
    } catch (err) {
      console.error(err);
    }
    setIsSimulatingLead(false);
  };

  const handleApprove = async () => {
    if (!selectedDraft) return;
    
    const res = await fetch("/api/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        id: selectedDraft.id, 
        subject: selectedDraft.subject, 
        body: selectedDraft.body 
      }),
    });

    if (res.ok) {
      setDrafts(prev => prev.map(d => d.id === selectedDraft.id ? { ...d, status: 'sent' as const, subject: selectedDraft.subject, body: selectedDraft.body } : d));
      setSelectedDraft(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-8 border-b border-slate-200 pb-5">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">AI Email Assistant</h1>
            <p className="text-sm text-slate-500">Human-in-the-Loop Sales Control Panel</p>
          </div>
          <button 
            onClick={simulateNewLead}
            disabled={isSimulatingLead}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50 text-sm font-medium transition-colors"
          >
            <UserPlus size={16} />
            {isSimulatingLead ? "Processing AI Run..." : "Simulate CRM Webhook"}
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h2 className="font-semibold text-slate-800 mb-4 flex items-center gap-2 text-sm uppercase tracking-wider">
              <Edit3 size={16} className="text-indigo-500" /> Queue Manager
            </h2>
            <div className="space-y-3">
              {drafts.filter(d => d.status === 'pending').map(draft => (
                <div 
                  key={draft.id} 
                  onClick={() => setSelectedDraft(draft)}
                  className={`p-4 border rounded-lg cursor-pointer transition-all ${selectedDraft?.id === draft.id ? 'border-indigo-500 bg-indigo-50/50' : 'hover:border-slate-300 border-slate-200 bg-slate-50/30'}`}
                >
                  <p className="font-medium text-slate-900 text-sm">{draft.leadName}</p>
                  <p className="text-xs text-slate-500">{draft.company}</p>
                </div>
              ))}
              {drafts.filter(d => d.status === 'pending').length === 0 && (
                <p className="text-sm text-slate-400 italic text-center py-4">All clear! No drafts awaiting verification.</p>
              )}
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm md:col-span-2">
            {selectedDraft ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Recipient</label>
                  <input type="text" readOnly value={`${selectedDraft.leadName} @ ${selectedDraft.company}`} className="w-full border border-slate-200 rounded-lg p-2.5 bg-slate-50 text-slate-600 text-sm outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Subject Header</label>
                  <input 
                    type="text" 
                    value={selectedDraft.subject} 
                    onChange={(e) => setSelectedDraft({...selectedDraft, subject: e.target.value})}
                    className="w-full border border-slate-200 rounded-lg p-2.5 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">AI Generated Template Context</label>
                  <textarea 
                    rows={8}
                    value={selectedDraft.body}
                    onChange={(e) => setSelectedDraft({...selectedDraft, body: e.target.value})}
                    className="w-full border border-slate-200 rounded-lg p-2.5 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all font-mono"
                  />
                </div>
                <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                  <button onClick={() => setSelectedDraft(null)} className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg font-medium transition-colors">Dismiss</button>
                  <button onClick={handleApprove} className="flex items-center gap-2 bg-emerald-600 text-white px-5 py-2 rounded-lg hover:bg-emerald-700 text-sm font-medium transition-colors">
                    <Send size={16} /> Verify & Dispatch
                  </button>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 min-h-[350px]">
                <CheckCircle size={40} className="mb-3 text-slate-300" />
                <p className="text-sm">Select an active task pipeline card to execute verification modifications.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}