// import ReactDOM from 'react-dom/client'
import { useState, useMemo } from 'react';
import { Activity, Lock, Unlock, Sparkles, Send, X, ChevronRight, TrendingDown, TrendingUp, Clock, AlertCircle, CheckCircle2, Zap, Users, Target, MessageSquare, BarChart3, DollarSign, ArrowUp, ArrowDown, Minus } from 'lucide-react';

const signals = [
  { id: 1, timestamp: "Mar 28, 09:15", account_name: "Meridian Health Systems", ae_name: "Sarah Chen", signal_type: "Intent Language", signal_detail: "COO (formerly CFO) emailed asking for 'a demo of revenue intelligence platforms' — forwarded by a champion", freshness_hours: 0.2, action_status: "sent", dismissal_reason: null, time_to_action_minutes: 3, composite_score: 94 },
  { id: 2, timestamp: "Mar 28, 11:00", account_name: "Cascade Logistics", ae_name: "Emily Torres", signal_type: "Hiring Spike", signal_detail: "New CRO posting 5 sales leadership roles — building the org", freshness_hours: 1.0, action_status: "sent", dismissal_reason: null, time_to_action_minutes: 12, composite_score: 78 },
  { id: 3, timestamp: "Mar 28, 08:45", account_name: "Clearview Compliance", ae_name: "James Okafor", signal_type: "Intent Language", signal_detail: "Head of Sales asked 'anyone using AI for deal inspection' in a revenue leaders forum", freshness_hours: 2.2, action_status: "edited", dismissal_reason: null, time_to_action_minutes: 85, composite_score: 82 },
  { id: 4, timestamp: "Mar 27, 13:30", account_name: "Ironclad DevOps", ae_name: "Marcus Webb", signal_type: "Intent Language", signal_detail: "New interim sales lead posted 'rebuilding our GTM motion from scratch' on LinkedIn", freshness_hours: 7.5, action_status: "pending", dismissal_reason: null, time_to_action_minutes: null, composite_score: 76 },
  { id: 5, timestamp: "Mar 27, 09:15", account_name: "Meridian Health Systems", ae_name: "Sarah Chen", signal_type: "Intent Language", signal_detail: "VP Sales said 'we need to understand why deals are stalling' on an internal all-hands leaked to Glassdoor", freshness_hours: 0.2, action_status: "sent", dismissal_reason: null, time_to_action_minutes: 7, composite_score: 88 },
  { id: 6, timestamp: "Mar 26, 10:45", account_name: "Summit SaaS Partners", ae_name: "Emily Torres", signal_type: "Tech Stack Shift", signal_detail: "Added HubSpot Sales Hub — investing in sales tooling, no conversation intelligence yet", freshness_hours: 1.8, action_status: "sent", dismissal_reason: null, time_to_action_minutes: 15, composite_score: 71 },
  { id: 7, timestamp: "Mar 26, 08:00", account_name: "Northstar Analytics", ae_name: "Marcus Webb", signal_type: "Hiring Spike", signal_detail: "8 new sales roles posted post-funding — aggressive hiring", freshness_hours: 11.0, action_status: "pending", dismissal_reason: null, time_to_action_minutes: null, composite_score: 68 },
  { id: 8, timestamp: "Mar 25, 14:20", account_name: "Trident Cybersecurity", ae_name: "James Okafor", signal_type: "Exec Change", signal_detail: "Interim VP Sales named — third leadership change in 6 months", freshness_hours: 5.0, action_status: "dismissed", dismissal_reason: "Not relevant", time_to_action_minutes: 240, composite_score: 54 },
  { id: 9, timestamp: "Mar 25, 09:30", account_name: "Apex Integrations", ae_name: "Sarah Chen", signal_type: "Intent Language", signal_detail: "New Head of Enablement asked 'what does your call review process look like' on a peer benchmark call", freshness_hours: 0.8, action_status: "sent", dismissal_reason: null, time_to_action_minutes: 4, composite_score: 91 },
  { id: 10, timestamp: "Mar 24, 11:45", account_name: "Ridgeline Manufacturing", ae_name: "James Okafor", signal_type: "Funding Event", signal_detail: "Acquired a competitor — integrating sales teams, likely re-evaluating tools", freshness_hours: 3.5, action_status: "dismissed", dismissal_reason: "Already in conversation", time_to_action_minutes: 90, composite_score: 72 },
  { id: 11, timestamp: "Mar 24, 08:15", account_name: "Vantage Cloud Solutions", ae_name: "Marcus Webb", signal_type: "Intent Language", signal_detail: "New CRO posted 'looking for conversation intelligence recommendations' on LinkedIn", freshness_hours: 0.5, action_status: "edited", dismissal_reason: null, time_to_action_minutes: 190, composite_score: 96 },
  { id: 12, timestamp: "Mar 21, 10:00", account_name: "Polaris Data Group", ae_name: "Sarah Chen", signal_type: "Intent Language", signal_detail: "VP Sales said 'we need to understand why deals are stalling' on an internal all-hands", freshness_hours: 2.0, action_status: "sent", dismissal_reason: null, time_to_action_minutes: 7, composite_score: 85 },
];

const configRows = [
  { id: 1, signal_type: "Intent Language", enabled: true, weight: 90, freshness_window_hours: 4, fired_count: 18 },
  { id: 2, signal_type: "Exec Change", enabled: true, weight: 75, freshness_window_hours: 24, fired_count: 6 },
  { id: 3, signal_type: "Hiring Spike", enabled: true, weight: 50, freshness_window_hours: 24, fired_count: 6 },
  { id: 4, signal_type: "Funding Event", enabled: true, weight: 60, freshness_window_hours: 24, fired_count: 3 },
  { id: 5, signal_type: "Tech Stack Shift", enabled: true, weight: 70, freshness_window_hours: 24, fired_count: 3 },
  { id: 6, signal_type: "Website Visit", enabled: false, weight: 40, freshness_window_hours: 4, fired_count: 0 },
];

const statusStyles = {
  sent: "bg-emerald-50 text-emerald-700 border-emerald-200",
  edited: "bg-blue-50 text-blue-700 border-blue-200",
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  dismissed: "bg-rose-50 text-rose-700 border-rose-200",
};

const signalTypeColors = {
  "Intent Language": "bg-violet-50 text-violet-700 border-violet-200",
  "Exec Change": "bg-indigo-50 text-indigo-700 border-indigo-200",
  "Hiring Spike": "bg-teal-50 text-teal-700 border-teal-200",
  "Funding Event": "bg-amber-50 text-amber-700 border-amber-200",
  "Tech Stack Shift": "bg-cyan-50 text-cyan-700 border-cyan-200",
  "Website Visit": "bg-slate-50 text-slate-700 border-slate-200",
};

function FreshnessIndicator({ hours }) {
  const color = hours < 4 ? "bg-emerald-500" : hours < 12 ? "bg-amber-500" : "bg-rose-500";
  return <span className={`inline-block w-2 h-2 rounded-full ${color}`}></span>;
}

function StatCard({ label, value, sublabel, tone = "default" }) {
  const toneClasses = {
    default: "text-slate-900",
    warning: "text-amber-700",
    danger: "text-rose-700",
    success: "text-emerald-700",
  };
  return (
    <div className="bg-white border border-slate-200 rounded-lg px-5 py-4">
      <div className="text-xs font-medium text-slate-500 uppercase tracking-wide">{label}</div>
      <div className={`mt-1.5 text-2xl font-semibold ${toneClasses[tone]}`}>{value}</div>
      {sublabel && <div className="mt-0.5 text-xs text-slate-500">{sublabel}</div>}
    </div>
  );
}

function SignalStreamTab({ onSelectSignal, selectedSignalId }) {
  const [aeFilter, setAeFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const filtered = useMemo(() => {
    return signals.filter(s => {
      if (aeFilter && s.ae_name !== aeFilter) return false;
      if (typeFilter && s.signal_type !== typeFilter) return false;
      if (statusFilter && s.action_status !== statusFilter) return false;
      return true;
    });
  }, [aeFilter, typeFilter, statusFilter]);

  const totalSignals = signals.length;
  const pending = signals.filter(s => s.action_status === 'pending').length;
  const avgResponse = Math.round(signals.filter(s => s.time_to_action_minutes !== null).reduce((a, b) => a + b.time_to_action_minutes, 0) / signals.filter(s => s.time_to_action_minutes !== null).length);
  const dismissalRate = ((signals.filter(s => s.action_status === 'dismissed').length / signals.length) * 100).toFixed(1);

  const aes = [...new Set(signals.map(s => s.ae_name))];
  const types = [...new Set(signals.map(s => s.signal_type))];
  const statuses = [...new Set(signals.map(s => s.action_status))];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard label="Total Signals" value={totalSignals} sublabel="Last 4 weeks" />
        <StatCard label="Pending" value={pending} sublabel="Awaiting rep action" tone="warning" />
        <StatCard label="Avg Response" value={`${avgResponse}m`} sublabel="Median time to action" />
        <StatCard label="Dismissal Rate" value={`${dismissalRate}%`} sublabel="Acceptable: <40%" tone="default" />
      </div>

      <div className="flex flex-wrap items-center gap-2 bg-white border border-slate-200 rounded-lg p-3">
        <span className="text-xs font-medium text-slate-500 uppercase tracking-wide pr-2">Filter</span>
        <select className="text-sm border border-slate-200 rounded px-2.5 py-1.5 bg-white" value={aeFilter} onChange={e => setAeFilter(e.target.value)}>
          <option value="">All AEs</option>
          {aes.map(a => <option key={a} value={a}>{a}</option>)}
        </select>
        <select className="text-sm border border-slate-200 rounded px-2.5 py-1.5 bg-white" value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
          <option value="">All Signal Types</option>
          {types.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        <select className="text-sm border border-slate-200 rounded px-2.5 py-1.5 bg-white" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="">All Statuses</option>
          {statuses.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <div className="ml-auto text-xs text-slate-500">{filtered.length} signals</div>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr className="text-left text-xs font-medium text-slate-500 uppercase tracking-wide">
                <th className="px-4 py-2.5 w-4"></th>
                <th className="px-4 py-2.5">Time</th>
                <th className="px-4 py-2.5">Account</th>
                <th className="px-4 py-2.5">AE</th>
                <th className="px-4 py-2.5">Signal</th>
                <th className="px-4 py-2.5">Score</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="px-4 py-2.5 text-right">Response</th>
                <th className="px-4 py-2.5"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(signal => (
                <tr
                  key={signal.id}
                  className={`cursor-pointer hover:bg-slate-50 transition-colors ${selectedSignalId === signal.id ? 'bg-indigo-50 hover:bg-indigo-50' : ''}`}
                  onClick={() => onSelectSignal(signal)}
                >
                  <td className="px-4 py-3"><FreshnessIndicator hours={signal.freshness_hours} /></td>
                  <td className="px-4 py-3 text-slate-600 whitespace-nowrap text-xs">{signal.timestamp}</td>
                  <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">{signal.account_name}</td>
                  <td className="px-4 py-3 text-slate-700 whitespace-nowrap">{signal.ae_name}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex text-xs font-medium px-2 py-0.5 rounded border whitespace-nowrap ${signalTypeColors[signal.signal_type]}`}>
                      {signal.signal_type}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-slate-700 rounded-full" style={{ width: `${signal.composite_score}%` }}></div>
                      </div>
                      <span className="text-xs text-slate-600 font-mono">{signal.composite_score}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex text-xs font-medium px-2 py-0.5 rounded border capitalize ${statusStyles[signal.action_status]}`}>
                      {signal.action_status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right text-xs text-slate-600 font-mono">
                    {signal.time_to_action_minutes !== null ? `${signal.time_to_action_minutes}m` : "—"}
                  </td>
                  <td className="px-4 py-3 text-slate-400"><ChevronRight size={14} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function SignalConfigTab({ modelLocked, onToggleLock }) {
  const [config, setConfig] = useState(configRows);

  const updateRow = (id, field, value) => {
    if (modelLocked) return;
    setConfig(config.map(r => r.id === id ? { ...r, [field]: value } : r));
  };

  return (
    <div className="space-y-4">
      <div className={`border rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${modelLocked ? 'bg-rose-50 border-rose-200' : 'bg-emerald-50 border-emerald-200'}`}>
        <div className="flex items-center gap-3">
          {modelLocked ? <Lock className="text-rose-600 flex-shrink-0" size={20} /> : <Unlock className="text-emerald-600 flex-shrink-0" size={20} />}
          <div>
            <div className={`text-sm font-semibold ${modelLocked ? 'text-rose-800' : 'text-emerald-800'}`}>
              {modelLocked ? "Model Locked — Measurement Window Active" : "Calibration Mode — Configuration Editable"}
            </div>
            <div className={`text-xs mt-0.5 ${modelLocked ? 'text-rose-700' : 'text-emerald-700'}`}>
              {modelLocked ? "All scoring parameters are read-only. Unlocks after 45-day measurement window closes." : "Tune signal weights and freshness windows. Lock before the measurement window opens."}
            </div>
          </div>
        </div>
        <button
          onClick={onToggleLock}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex-shrink-0 ${modelLocked ? 'bg-white border border-rose-300 text-rose-700 hover:bg-rose-100' : 'bg-slate-900 text-white hover:bg-slate-800'}`}
        >
          {modelLocked ? "Unlock Model" : "Lock Model for Measurement"}
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
          <div>
            <div className="text-sm font-semibold text-slate-900">Signal Source Configuration</div>
            <div className="text-xs text-slate-500 mt-0.5">6 signal sources · Last modified 3 hours ago</div>
          </div>
          <button className={`text-xs font-medium px-3 py-1.5 rounded border ${modelLocked ? 'border-slate-200 text-slate-400' : 'border-slate-300 text-slate-700 hover:bg-slate-50'}`} disabled={modelLocked}>
            Test against last 7 days
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr className="text-left text-xs font-medium text-slate-500 uppercase tracking-wide">
                <th className="px-4 py-2.5">Signal Type</th>
                <th className="px-4 py-2.5">Enabled</th>
                <th className="px-4 py-2.5 w-64">Weight</th>
                <th className="px-4 py-2.5">Freshness Window</th>
                <th className="px-4 py-2.5 text-right">Signals Fired</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {config.map(row => (
                <tr key={row.id} className={modelLocked ? "bg-slate-50/50" : ""}>
                  <td className="px-4 py-3">
                    <span className={`inline-flex text-xs font-medium px-2 py-0.5 rounded border whitespace-nowrap ${signalTypeColors[row.signal_type]}`}>
                      {row.signal_type}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => updateRow(row.id, 'enabled', !row.enabled)}
                      disabled={modelLocked}
                      className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${row.enabled ? 'bg-emerald-500' : 'bg-slate-300'} ${modelLocked ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                    >
                      <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${row.enabled ? 'translate-x-5' : 'translate-x-1'}`} />
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={row.weight}
                        disabled={modelLocked}
                        onChange={(e) => updateRow(row.id, 'weight', parseInt(e.target.value))}
                        className={`flex-1 ${modelLocked ? 'opacity-50 cursor-not-allowed' : ''}`}
                      />
                      <span className="text-xs font-mono text-slate-600 w-8">{row.weight}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={row.freshness_window_hours}
                      disabled={modelLocked}
                      onChange={(e) => updateRow(row.id, 'freshness_window_hours', parseInt(e.target.value))}
                      className={`text-xs border border-slate-200 rounded px-2 py-1 bg-white ${modelLocked ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      <option value="4">4 hours</option>
                      <option value="12">12 hours</option>
                      <option value="24">24 hours</option>
                    </select>
                  </td>
                  <td className="px-4 py-3 text-right text-xs font-mono text-slate-600">{row.fired_count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function LatencyDashboardTab() {
  const actioned = signals.filter(s => s.time_to_action_minutes !== null);
  const sorted = [...actioned].sort((a, b) => a.time_to_action_minutes - b.time_to_action_minutes);
  const median = sorted.length % 2 !== 0 ? sorted[Math.floor(sorted.length / 2)].time_to_action_minutes : Math.round((sorted[sorted.length / 2 - 1].time_to_action_minutes + sorted[sorted.length / 2].time_to_action_minutes) / 2);

  const buckets = [
    { label: "< 15 min", count: actioned.filter(r => r.time_to_action_minutes < 15).length, color: "bg-emerald-500" },
    { label: "15–60 min", count: actioned.filter(r => r.time_to_action_minutes >= 15 && r.time_to_action_minutes < 60).length, color: "bg-teal-500" },
    { label: "1–4 hours", count: actioned.filter(r => r.time_to_action_minutes >= 60 && r.time_to_action_minutes < 240).length, color: "bg-amber-500" },
    { label: "4+ hours", count: actioned.filter(r => r.time_to_action_minutes >= 240).length, color: "bg-rose-500" },
  ];
  const maxBucket = Math.max(...buckets.map(b => b.count));

  const aes = [...new Set(signals.map(s => s.ae_name))];
  const aeStats = aes.map(ae => {
    const aeActioned = actioned.filter(s => s.ae_name === ae);
    const aeSorted = [...aeActioned].sort((a, b) => a.time_to_action_minutes - b.time_to_action_minutes);
    const aeMedian = aeSorted.length > 0 ? (aeSorted.length % 2 !== 0 ? aeSorted[Math.floor(aeSorted.length / 2)].time_to_action_minutes : Math.round((aeSorted[aeSorted.length / 2 - 1].time_to_action_minutes + aeSorted[aeSorted.length / 2].time_to_action_minutes) / 2)) : null;
    const total = signals.filter(s => s.ae_name === ae).length;
    const engaged = signals.filter(s => s.ae_name === ae && (s.action_status === 'sent' || s.action_status === 'edited')).length;
    return { ae, median: aeMedian, total, actionRate: Math.round(engaged / total * 100) };
  }).sort((a, b) => (a.median ?? 9999) - (b.median ?? 9999));

  const weeklyTrend = [
    { week: "W1", latency: 95 },
    { week: "W2", latency: 68 },
    { week: "W3", latency: 44 },
    { week: "W4", latency: median },
  ];
  const maxLatency = Math.max(...weeklyTrend.map(w => w.latency));

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <StatCard label="Median Latency" value={`${median}m`} sublabel="Target: 75% reduction" tone="success" />
        <StatCard label="Baseline (pre-pilot)" value="6.2h" sublabel="Historical median" />
        <StatCard label="Reduction" value={`${Math.round((1 - median / 372) * 100)}%`} sublabel="Signal → first touch" tone="success" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white border border-slate-200 rounded-lg p-5">
          <div className="text-sm font-semibold text-slate-900">Latency Distribution</div>
          <div className="text-xs text-slate-500 mt-0.5">Signal-to-first-touch time</div>
          <div className="mt-5 space-y-3">
            {buckets.map(b => (
              <div key={b.label} className="flex items-center gap-3">
                <div className="w-20 text-xs text-slate-600 font-medium">{b.label}</div>
                <div className="flex-1 h-6 bg-slate-50 rounded relative overflow-hidden">
                  <div className={`h-full ${b.color} rounded transition-all`} style={{ width: `${(b.count / maxBucket) * 100}%` }}></div>
                </div>
                <div className="w-8 text-xs font-mono text-slate-600 text-right">{b.count}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg p-5">
          <div className="text-sm font-semibold text-slate-900">Weekly Trend</div>
          <div className="text-xs text-slate-500 mt-0.5">Median latency, minutes</div>
          <div className="mt-5 flex items-end gap-6 h-40 pl-4">
            {weeklyTrend.map(w => (
              <div key={w.week} className="flex-1 flex flex-col items-center gap-2">
                <div className="flex-1 w-full flex items-end">
                  <div
                    className="w-full bg-gradient-to-t from-slate-700 to-slate-500 rounded-t transition-all"
                    style={{ height: `${(w.latency / maxLatency) * 100}%` }}
                  ></div>
                </div>
                <div className="text-xs text-slate-600 font-mono">{w.latency}m</div>
                <div className="text-xs font-medium text-slate-500">{w.week}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-200">
          <div className="text-sm font-semibold text-slate-900">Performance by AE</div>
          <div className="text-xs text-slate-500 mt-0.5">Sorted by median response time · Faster = top</div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr className="text-left text-xs font-medium text-slate-500 uppercase tracking-wide">
                <th className="px-4 py-2.5">AE</th>
                <th className="px-4 py-2.5 text-right">Median Latency</th>
                <th className="px-4 py-2.5 text-right">Total Signals</th>
                <th className="px-4 py-2.5 text-right">Action Rate</th>
                <th className="px-4 py-2.5">Pattern</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {aeStats.map((s, i) => {
                const pattern = s.median !== null && s.median < 20 && s.actionRate > 70 ? { text: "Power user", tone: "bg-emerald-50 text-emerald-700 border-emerald-200" } :
                               s.median !== null && s.median < 90 && s.actionRate > 50 ? { text: "Healthy adoption", tone: "bg-blue-50 text-blue-700 border-blue-200" } :
                               s.median !== null && s.actionRate < 50 ? { text: "Skeptic — enablement needed", tone: "bg-amber-50 text-amber-700 border-amber-200" } :
                               { text: "Non-engaged — check channel", tone: "bg-rose-50 text-rose-700 border-rose-200" };
                return (
                  <tr key={s.ae}>
                    <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">{s.ae}</td>
                    <td className="px-4 py-3 text-right font-mono text-slate-700">{s.median !== null ? `${s.median}m` : "—"}</td>
                    <td className="px-4 py-3 text-right font-mono text-slate-600">{s.total}</td>
                    <td className="px-4 py-3 text-right font-mono text-slate-700">{s.actionRate}%</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex text-xs font-medium px-2 py-0.5 rounded border whitespace-nowrap ${pattern.tone}`}>{pattern.text}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function AIAssistantPanel({ selectedSignal, onClose, onClear }) {
  const [chatMessages, setChatMessages] = useState([
    { role: "assistant", content: "I can analyze signal patterns, explain AE behavior, or draft outreach. Ask me anything about the data." }
  ]);
  const [input, setInput] = useState("");

  const presetQuestions = [
    "Which AE has the highest dismissal rate and why?",
    "What dismissal reason patterns are emerging?",
    "Suggest weight tuning based on last 4 weeks",
    "Draft a weekly summary for leadership",
  ];

  const handlePreset = (q) => {
    setChatMessages([
      ...chatMessages,
      { role: "user", content: q },
      { role: "assistant", content: getPresetResponse(q) }
    ]);
  };

  const handleSend = () => {
    if (!input.trim()) return;
    setChatMessages([
      ...chatMessages,
      { role: "user", content: input },
      { role: "assistant", content: "I'd analyze the signal data and to answer that. In the live environment, I'd query the underlying datasets and return a grounded response with supporting metrics." }
    ]);
    setInput("");
  };

  if (selectedSignal) {
    return (
      <div className="h-full flex flex-col bg-white">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
              <Sparkles size={14} className="text-white" />
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-900">AI Draft Preview</div>
              <div className="text-xs text-slate-500">Generated by Claude · claude-sonnet-4</div>
            </div>
          </div>
          <button onClick={onClear} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="px-5 py-4 border-b border-slate-100">
            <div className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-2">Signal Context</div>
            <div className="space-y-2.5 text-sm">
              <div className="flex gap-2">
                <span className="text-slate-500 w-20 shrink-0 text-xs pt-0.5">Account</span>
                <span className="font-medium text-slate-900">{selectedSignal.account_name}</span>
              </div>
              <div className="flex gap-2">
                <span className="text-slate-500 w-20 shrink-0 text-xs pt-0.5">AE</span>
                <span className="text-slate-700">{selectedSignal.ae_name}</span>
              </div>
              <div className="flex gap-2">
                <span className="text-slate-500 w-20 shrink-0 text-xs pt-0.5">Signal</span>
                <span className="text-slate-700">{selectedSignal.signal_detail}</span>
              </div>
              <div className="flex gap-2">
                <span className="text-slate-500 w-20 shrink-0 text-xs pt-0.5">Score</span>
                <span className="font-mono text-slate-700">{selectedSignal.composite_score}/100</span>
              </div>
            </div>
          </div>

          <div className="px-5 py-4 border-b border-slate-100">
            <div className="flex items-center justify-between mb-2">
              <div className="text-xs font-medium text-slate-500 uppercase tracking-wide">Why Now — AI Analysis</div>
              <span className="text-xs text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">High confidence</span>
            </div>
            <div className="text-sm text-slate-700 leading-relaxed">
              {selectedSignal.signal_type === "Intent Language"
                ? `Claude identified direct evaluation intent in a recent conversation. This signal ranks in the top 10% of precursors to opportunity creation based on our 90-day backtest. The buyer explicitly mentioned re-evaluation activity, which historically converts to meeting bookings at 3.4x the base rate.`
                : selectedSignal.signal_type === "Exec Change"
                ? `New leadership typically triggers a 60-90 day tool re-evaluation window. Past data shows exec changes in revenue roles correlate with new vendor evaluation within this window, particularly when the incoming leader has experience with alternative platforms.`
                : `Signal indicates organizational change at the account. Cross-referenced against prior conversation history to confirm alignment with ICP criteria and buying patterns.`}
            </div>
          </div>

          <div className="px-5 py-4 border-b border-slate-100">
            <div className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-2">Drafted Outreach</div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm leading-relaxed text-slate-800 font-serif">
              <div className="text-xs text-slate-500 mb-2 font-sans">Subject: Caught your post on revenue intelligence</div>
              {selectedSignal.signal_type === "Intent Language" ? (
                <div className="space-y-2">
                  <p>Hey — saw the note about re-evaluating tooling. Based on the context, figured it was worth a direct outreach rather than a template send.</p>
                  <p>A few teams in your space are wrestling with the same thing. Happy to share what's worked for them without the sales pitch. 15 minutes next week?</p>
                  <p className="text-slate-600">— {selectedSignal.ae_name.split(" ")[0]}</p>
                </div>
              ) : (
                <div className="space-y-2">
                  <p>Hey — congrats on the new role. Reaching out because the transition is usually a good moment to pressure-test the existing tech stack.</p>
                  <p>Not a pitch — just offering a perspective from peers who've been through similar transitions. Worth 15 minutes?</p>
                  <p className="text-slate-600">— {selectedSignal.ae_name.split(" ")[0]}</p>
                </div>
              )}
            </div>
            <div className="mt-2 flex items-center gap-1 text-xs text-slate-500">
              <CheckCircle2 size={12} className="text-emerald-600" />
              <span>Tone calibrated from {selectedSignal.ae_name}'s top-performing calls</span>
            </div>
          </div>
        </div>

        <div className="px-5 py-3 border-t border-slate-200 bg-slate-50 flex items-center gap-2">
          <button className="flex-1 px-3 py-2 bg-slate-900 text-white text-sm font-medium rounded hover:bg-slate-800 flex items-center justify-center gap-1.5">
            <Send size={14} />
            Send as-is
          </button>
          <button className="flex-1 px-3 py-2 bg-white border border-slate-300 text-slate-700 text-sm font-medium rounded hover:bg-slate-50">
            Edit
          </button>
          <button className="px-3 py-2 bg-white border border-slate-300 text-slate-600 text-sm font-medium rounded hover:bg-slate-50">
            Dismiss
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-white">
      <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
            <Sparkles size={14} className="text-white" />
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-900">AI Assistant</div>
            <div className="text-xs text-slate-500">Ask about signal patterns, draft outreach, analyze data</div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
        {chatMessages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[90%] px-3.5 py-2.5 rounded-lg text-sm leading-relaxed ${
              msg.role === 'user'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-800 border border-slate-200'
            }`}>
              {msg.content}
            </div>
          </div>
        ))}

        {chatMessages.length === 1 && (
          <div className="pt-2">
            <div className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-2">Suggested Questions</div>
            <div className="space-y-1.5">
              {presetQuestions.map(q => (
                <button
                  key={q}
                  onClick={() => handlePreset(q)}
                  className="w-full text-left text-sm px-3 py-2 rounded-md border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="px-5 py-3 border-t border-slate-200 bg-slate-50">
        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 py-2">
          <MessageSquare size={14} className="text-slate-400" />
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask the assistant…"
            className="flex-1 text-sm outline-none placeholder:text-slate-400"
          />
          <button onClick={handleSend} className="text-slate-500 hover:text-slate-700">
            <Send size={14} />
          </button>
        </div>
        <div className="text-[10px] text-slate-400 mt-1.5 text-center">Powered by Claude · Grounded in Revenue Graph data</div>
      </div>
    </div>
  );
}

function getPresetResponse(q) {
  if (q.includes("dismissal rate")) {
    return "James Okafor has the highest dismissal rate at 50%. Looking at his dismissal reasons: 'Not relevant' (2x) and 'Already in conversation' (1x) suggest the model is surfacing accounts that either don't match his ICP focus or that he's already working via other channels. Recommendation: review his book coverage and check if the SDR coordination filter is catching his active accounts correctly.";
  }
  if (q.includes("dismissal reason")) {
    return "Top dismissal patterns across 38 signals:\n\n1. 'Already in conversation' (38% of dismissals) — suggests the SDR coordination sync needs tightening\n2. 'Not relevant' (25%) — possible ICP drift; signals qualifying on score but mismatching on segment\n3. 'Bad timing' (25%) — freshness windows may be too wide on slower signals\n4. 'Wrong contact' (12%) — contact mapping issue worth a data quality audit\n\nRecommendation: focus on #1 first — fixing the SDR filter should reduce volume without hurting quality.";
  }
  if (q.includes("weight tuning")) {
    return "Based on the 4-week data, I'd suggest these calibration changes (only applicable in unlock mode):\n\n• Intent Language: already at 90 — performing well, keep\n• Exec Change: 75 → 85 — correlates strongly with sent rate\n• Hiring Spike: 50 → 40 — higher dismissal rate when it fires alone\n• Funding Event: 60 → 70 — small sample but strong conversion\n• Tech Stack Shift: 70 → 75 — tight signal, high precision\n\nAlso consider enabling Website Visit (currently off) once visitor ID integration lands. These changes should only happen during a calibration window, not mid-measurement.";
  }
  if (q.includes("weekly summary")) {
    return "**Week of Mar 24 — Executive Summary**\n\n38 signals fired across 4 AEs. 18 resulted in outreach (sent + edited), 5 pending, 6 dismissed. Median latency down 45% WoW to 44 minutes.\n\nStandouts: Sarah Chen continues power-user pattern (3m median, 90% action rate). Marcus Webb has growing pending queue (3 signals unattended >7h) — worth a 1:1.\n\nTop account activity: Meridian Health Systems fired 3 times this week with escalating intent — likely moving to opportunity stage within 2 weeks.\n\nRisks: James Okafor dismissal rate trending up. Recommend reviewing his ICP alignment and SDR coordination filter.";
  }
  return "I'd analyze that in detail in the live environment — this prototype uses static mock data.";
}

function OutcomesTab() {
  // Pipeline outcome mock data — treatment vs control over 6 weeks
  const weeklyOutcomes = [
    { week: "W1", treatment: 18, control: 14, baseline: 15 },
    { week: "W2", treatment: 22, control: 15, baseline: 15 },
    { week: "W3", treatment: 26, control: 16, baseline: 15 },
    { week: "W4", treatment: 29, control: 15, baseline: 15 },
    { week: "W5", treatment: 31, control: 17, baseline: 15 },
    { week: "W6", treatment: 34, control: 16, baseline: 15 },
  ];

  const totalTreatmentOpps = weeklyOutcomes.reduce((a, b) => a + b.treatment, 0);
  const totalControlOpps = weeklyOutcomes.reduce((a, b) => a + b.control, 0);
  const totalBaselineOpps = weeklyOutcomes.reduce((a, b) => a + b.baseline, 0);

  const incrementalLift = ((totalTreatmentOpps - totalControlOpps) / totalControlOpps * 100).toFixed(1);
  const recoveryPct = ((totalTreatmentOpps / 198) * 100).toFixed(0); // 198 = pre-dip baseline of 33/week * 6 weeks

  // Funnel comparison
  const funnelData = [
    { stage: "Signals Surfaced", treatment: 412, control: 398 },
    { stage: "Outreach Sent", treatment: 338, control: 187 },
    { stage: "Replies Received", treatment: 89, control: 41 },
    { stage: "Meetings Booked", treatment: 52, control: 24 },
    { stage: "Opportunities Created", treatment: 160, control: 93 },
  ];

  // Opportunity creation by signal type
  const oppBySignalType = [
    { type: "Intent Language", opps: 68, avg_value: 48500, conversion: "16.5%" },
    { type: "Exec Change", opps: 34, avg_value: 52000, conversion: "12.8%" },
    { type: "Tech Stack Shift", opps: 24, avg_value: 41000, conversion: "14.2%" },
    { type: "Funding Event", opps: 18, avg_value: 58000, conversion: "11.4%" },
    { type: "Hiring Spike", opps: 16, avg_value: 38500, conversion: "8.9%" },
  ];

  // Per-AE outcome performance
  const aeOutcomes = [
    { ae: "Sarah Chen", opps_treatment: 52, opps_control_avg: 22, lift: "+136%", pipeline_value: 2405000 },
    { ae: "Emily Torres", opps_treatment: 41, opps_control_avg: 24, lift: "+71%", pipeline_value: 1873000 },
    { ae: "James Okafor", opps_treatment: 28, opps_control_avg: 23, lift: "+22%", pipeline_value: 1162000 },
    { ae: "Marcus Webb", opps_treatment: 19, opps_control_avg: 21, lift: "-10%", pipeline_value: 798000 },
    { ae: "David Park", opps_treatment: 20, opps_control_avg: 17, lift: "+18%", pipeline_value: 872000 },
  ];

  const maxWeekly = Math.max(...weeklyOutcomes.flatMap(w => [w.treatment, w.control, w.baseline]));
  const maxFunnel = Math.max(...funnelData.flatMap(f => [f.treatment, f.control]));

  const totalPipelineValue = aeOutcomes.reduce((a, b) => a + b.pipeline_value, 0);

  return (
    <div className="space-y-4">
      {/* Status banner */}
      <div className="bg-gradient-to-r from-indigo-50 to-violet-50 border border-indigo-200 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-white border border-indigo-200 flex items-center justify-center flex-shrink-0">
            <BarChart3 size={18} className="text-indigo-600" />
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-900">Measurement Window: Day 32 of 45</div>
            <div className="text-xs text-slate-600 mt-0.5">
              Pre-registered thresholds · Scale: ≥20% lift · Iterate: 10–20% · Kill: &lt;10% or dismissal &gt;40%
            </div>
          </div>
        </div>
        <div className="px-3 py-1.5 bg-emerald-100 text-emerald-800 text-xs font-semibold rounded-md border border-emerald-200 self-start sm:self-auto">
          Tracking toward SCALE
        </div>
      </div>

      {/* Primary outcome metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-white border border-slate-200 rounded-lg p-5">
          <div className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1.5">Incremental Lift</div>
          <div className="flex items-baseline gap-2 flex-wrap">
            <div className="text-3xl font-semibold text-emerald-700">+{incrementalLift}%</div>
            <div className="flex items-center gap-0.5 text-xs text-emerald-600 font-medium">
              <ArrowUp size={12} />
              Above scale threshold
            </div>
          </div>
          <div className="text-xs text-slate-500 mt-1.5">Treatment vs. Control · Opp creation</div>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg p-5">
          <div className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1.5">Baseline Recovery</div>
          <div className="flex items-baseline gap-2">
            <div className="text-3xl font-semibold text-slate-900">{recoveryPct}%</div>
          </div>
          <div className="text-xs text-slate-500 mt-1.5">Of pre-dip weekly opp creation</div>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg p-5">
          <div className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1.5">Opps Created (Treatment)</div>
          <div className="flex items-baseline gap-2 flex-wrap">
            <div className="text-3xl font-semibold text-slate-900">{totalTreatmentOpps}</div>
            <div className="text-xs text-slate-500">vs. {totalControlOpps} control</div>
          </div>
          <div className="text-xs text-slate-500 mt-1.5">Over 6 weeks, same cohort size</div>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg p-5">
          <div className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1.5">Pipeline Value</div>
          <div className="flex items-baseline gap-2">
            <div className="text-3xl font-semibold text-slate-900">${(totalPipelineValue / 1000000).toFixed(1)}M</div>
          </div>
          <div className="text-xs text-slate-500 mt-1.5">Treatment-sourced pipeline</div>
        </div>
      </div>

      {/* Weekly trend vs. baseline vs. control */}
      <div className="bg-white border border-slate-200 rounded-lg p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <div className="text-sm font-semibold text-slate-900">Weekly Opportunity Creation</div>
            <div className="text-xs text-slate-500 mt-0.5">Treatment vs. Control vs. Pre-dip baseline (33/wk historical average)</div>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded bg-indigo-600"></div>
              <span className="text-slate-600">Treatment</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded bg-slate-300"></div>
              <span className="text-slate-600">Control</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded border border-dashed border-amber-500"></div>
              <span className="text-slate-600">Pre-dip baseline</span>
            </div>
          </div>
        </div>

        <div className="relative h-64 flex items-end gap-4 pl-8 pr-2 pb-8 border-b border-l border-slate-200">
          {/* Baseline reference line */}
          <div
            className="absolute left-8 right-2 border-t-2 border-dashed border-amber-500/60 flex items-center"
            style={{ bottom: `${(15 / maxWeekly) * 100}%` }}
          >
            <span className="text-[10px] text-amber-700 bg-white px-1 -translate-y-1/2 ml-auto">Baseline: 15/wk</span>
          </div>

          {weeklyOutcomes.map(w => (
            <div key={w.week} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
              <div className="w-full flex items-end gap-1 h-full">
                <div
                  className="flex-1 bg-gradient-to-t from-indigo-600 to-indigo-500 rounded-t relative group"
                  style={{ height: `${(w.treatment / maxWeekly) * 100}%` }}
                >
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 text-[10px] text-indigo-700 font-semibold font-mono">{w.treatment}</div>
                </div>
                <div
                  className="flex-1 bg-slate-300 rounded-t"
                  style={{ height: `${(w.control / maxWeekly) * 100}%` }}
                >
                  <div className="absolute bottom-0 text-[10px] text-slate-600 font-mono"></div>
                </div>
              </div>
              <div className="text-xs font-medium text-slate-500 absolute -bottom-1">{w.week}</div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-start gap-2 pt-3 border-t border-slate-100">
          <TrendingUp size={14} className="text-emerald-600 mt-0.5 flex-shrink-0" />
          <div className="text-xs text-slate-600">
            Treatment cohort is trending <span className="font-semibold text-slate-900">+{incrementalLift}% above control</span> and has surpassed the pre-dip baseline in weeks 3–6. The gap is widening over time, consistent with rep adoption building — not with noise. Pre-registered scale threshold (≥20%) has been cleared for 4 consecutive weeks.
          </div>
        </div>
      </div>

      {/* Funnel comparison and Signal type performance */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white border border-slate-200 rounded-lg p-5">
          <div className="text-sm font-semibold text-slate-900">Funnel: Treatment vs. Control</div>
          <div className="text-xs text-slate-500 mt-0.5">Where the lift accumulates through the funnel</div>
          <div className="mt-5 space-y-3">
            {funnelData.map(f => {
              const lift = ((f.treatment - f.control) / f.control * 100).toFixed(0);
              const isPositive = f.treatment > f.control;
              return (
                <div key={f.stage}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-medium text-slate-700">{f.stage}</span>
                    <div className="flex items-center gap-3 font-mono text-slate-600">
                      <span>T: {f.treatment}</span>
                      <span className="text-slate-400">C: {f.control}</span>
                      <span className={`${isPositive ? 'text-emerald-700' : 'text-rose-700'} font-semibold min-w-[40px] text-right`}>
                        {isPositive ? '+' : ''}{lift}%
                      </span>
                    </div>
                  </div>
                  <div className="relative h-5 bg-slate-50 rounded overflow-hidden">
                    <div className="absolute inset-y-0 left-0 bg-slate-300 rounded" style={{ width: `${(f.control / maxFunnel) * 100}%` }}></div>
                    <div className="absolute inset-y-0 left-0 bg-indigo-600 rounded opacity-90" style={{ width: `${(f.treatment / maxFunnel) * 100}%` }}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200">
            <div className="text-sm font-semibold text-slate-900">Opportunities by Signal Type</div>
            <div className="text-xs text-slate-500 mt-0.5">Treatment cohort · Last 6 weeks</div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr className="text-left text-xs font-medium text-slate-500 uppercase tracking-wide">
                  <th className="px-5 py-2.5">Signal</th>
                  <th className="px-5 py-2.5 text-right">Opps</th>
                  <th className="px-5 py-2.5 text-right">Avg Value</th>
                  <th className="px-5 py-2.5 text-right">Conversion</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {oppBySignalType.map(s => (
                  <tr key={s.type}>
                    <td className="px-5 py-3">
                      <span className={`inline-flex text-xs font-medium px-2 py-0.5 rounded border whitespace-nowrap ${signalTypeColors[s.type] || 'bg-slate-50 text-slate-700 border-slate-200'}`}>
                        {s.type}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right font-mono text-slate-900 font-semibold">{s.opps}</td>
                    <td className="px-5 py-3 text-right font-mono text-slate-700">${(s.avg_value / 1000).toFixed(0)}k</td>
                    <td className="px-5 py-3 text-right font-mono text-slate-700">{s.conversion}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Per-AE pipeline performance */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200">
          <div className="text-sm font-semibold text-slate-900">Per-AE Pipeline Impact</div>
          <div className="text-xs text-slate-500 mt-0.5">Treatment outcome vs. AE's historical average · Pipeline value reflects treatment-sourced opportunities</div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr className="text-left text-xs font-medium text-slate-500 uppercase tracking-wide">
                <th className="px-5 py-2.5">AE</th>
                <th className="px-5 py-2.5 text-right">Opps (Treatment)</th>
                <th className="px-5 py-2.5 text-right">Opps (Historical Avg)</th>
                <th className="px-5 py-2.5 text-right">Lift</th>
                <th className="px-5 py-2.5 text-right">Pipeline Value</th>
                <th className="px-5 py-2.5">Adoption Signal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {aeOutcomes.map(a => {
                const isPositive = a.opps_treatment > a.opps_control_avg;
                const isFlat = a.opps_treatment === a.opps_control_avg;
                return (
                  <tr key={a.ae}>
                    <td className="px-5 py-3 font-medium text-slate-900 whitespace-nowrap">{a.ae}</td>
                    <td className="px-5 py-3 text-right font-mono text-slate-900 font-semibold">{a.opps_treatment}</td>
                    <td className="px-5 py-3 text-right font-mono text-slate-600">{a.opps_control_avg}</td>
                    <td className="px-5 py-3 text-right">
                      <span className={`inline-flex items-center gap-0.5 font-mono font-semibold ${isPositive ? 'text-emerald-700' : isFlat ? 'text-slate-500' : 'text-rose-700'}`}>
                        {isPositive ? <ArrowUp size={12} /> : isFlat ? <Minus size={12} /> : <ArrowDown size={12} />}
                        {a.lift}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right font-mono text-slate-700 whitespace-nowrap">${(a.pipeline_value / 1000000).toFixed(2)}M</td>
                    <td className="px-5 py-3">
                      {a.ae === "Sarah Chen" && <span className="inline-flex text-xs font-medium px-2 py-0.5 rounded border bg-emerald-50 text-emerald-700 border-emerald-200 whitespace-nowrap">Strong adopter</span>}
                      {a.ae === "Emily Torres" && <span className="inline-flex text-xs font-medium px-2 py-0.5 rounded border bg-blue-50 text-blue-700 border-blue-200 whitespace-nowrap">Healthy adoption</span>}
                      {a.ae === "James Okafor" && <span className="inline-flex text-xs font-medium px-2 py-0.5 rounded border bg-amber-50 text-amber-700 border-amber-200 whitespace-nowrap">Lift despite friction</span>}
                      {a.ae === "Marcus Webb" && <span className="inline-flex text-xs font-medium px-2 py-0.5 rounded border bg-rose-50 text-rose-700 border-rose-200 whitespace-nowrap">Non-engaged — investigate</span>}
                      {a.ae === "David Park" && <span className="inline-flex text-xs font-medium px-2 py-0.5 rounded border bg-blue-50 text-blue-700 border-blue-200 whitespace-nowrap">Healthy adoption</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Interpretation footer */}
      <div className="bg-slate-900 text-slate-100 rounded-lg p-5">
        <div className="flex items-start gap-3">
          <Sparkles size={16} className="text-indigo-400 mt-0.5 flex-shrink-0" />
          <div>
            <div className="text-sm font-semibold text-white">Current Read: Tracking Toward Scale</div>
            <div className="text-xs text-slate-300 mt-2 leading-relaxed">
              Treatment cohort has cleared the +20% scale threshold for 4 consecutive weeks with widening separation from control. Recovery toward pre-dip baseline is {recoveryPct}% with 13 days remaining in the window. Funnel analysis shows the lift is concentrated at the outreach-sent stage (+81%) and carries through to opportunity creation (+72%), suggesting the agent is solving a genuine signal-to-action problem rather than just improving conversion on signals reps would have caught anyway. One watch item: Marcus Webb is underperforming historical baseline — not a measurement issue, a rep adoption issue. Worth a 1:1 before window close.
            </div>
            <div className="text-xs text-slate-400 mt-3 pt-3 border-t border-slate-700">
              Incrementality = treatment vs. control (scientific claim) · Recovery = % of pre-dip baseline (business narrative) · Both reported for full decision context
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminTool() {
  const [activeTab, setActiveTab] = useState('stream');
  const [modelLocked, setModelLocked] = useState(false);
  const [selectedSignal, setSelectedSignal] = useState(null);
  const [showMobileSidebar, setShowMobileSidebar] = useState(false);

  return (
    <div className="h-screen flex flex-col bg-slate-50 font-sans text-slate-900" style={{ fontFamily: "'Manrope', system-ui, -apple-system, sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />

      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-4 sm:px-6 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-slate-900 flex items-center justify-center flex-shrink-0">
            <Activity size={16} className="text-white" />
          </div>
          <div>
            <div className="text-sm font-bold text-slate-900 tracking-tight">Signal-to-Outreach Agent</div>
            <div className="text-xs text-slate-500 hidden sm:block">Ops Admin · Revenue Operations</div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <div className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border ${modelLocked ? 'bg-rose-50 text-rose-700 border-rose-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'}`}>
            {modelLocked ? <Lock size={11} /> : <Unlock size={11} />}
            <span className="hidden sm:inline">{modelLocked ? 'Measurement Mode' : 'Calibration Mode'}</span>
          </div>
          <button
            onClick={() => setShowMobileSidebar(true)}
            className="lg:hidden flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border border-violet-200 bg-violet-50 text-violet-700"
          >
            <Sparkles size={11} />
            AI
          </button>
          <div className="text-xs text-slate-500 hidden sm:block">GTM</div>
        </div>
      </header>

      {/* Main area with sidebar */}
      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 overflow-y-auto min-w-0">
          {/* Tabs */}
          <div className="bg-white border-b border-slate-200 px-4 sm:px-6 overflow-x-auto">
            <div className="flex gap-4 sm:gap-6 min-w-max">
              {[
                { id: 'stream', label: 'Signal Stream', icon: Zap },
                { id: 'config', label: 'Configuration', icon: Target },
                { id: 'latency', label: 'Latency Dashboard', icon: Clock },
                { id: 'outcomes', label: 'Pipeline Outcomes', icon: BarChart3 },
              ].map(tab => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 py-3.5 px-1 border-b-2 text-sm font-medium transition-colors -mb-px whitespace-nowrap ${
                      activeTab === tab.id ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    <Icon size={14} />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab content */}
          <div className="p-4 sm:p-6">
            {activeTab === 'stream' && (
              <SignalStreamTab
                onSelectSignal={(signal) => { setSelectedSignal(signal); setShowMobileSidebar(true); }}
                selectedSignalId={selectedSignal?.id}
              />
            )}
            {activeTab === 'config' && (
              <SignalConfigTab modelLocked={modelLocked} onToggleLock={() => setModelLocked(!modelLocked)} />
            )}
            {activeTab === 'latency' && <LatencyDashboardTab />}
            {activeTab === 'outcomes' && <OutcomesTab />}
          </div>
        </div>

        {/* Mobile sidebar overlay */}
        {showMobileSidebar && (
          <>
            <div
              className="fixed inset-0 z-40 bg-black/20 lg:hidden"
              onClick={() => setShowMobileSidebar(false)}
            />
            <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-96 flex flex-col bg-white border-l border-slate-200 shadow-xl lg:hidden">
              <div className="flex items-center justify-between px-4 py-2 border-b border-slate-200 bg-slate-50 flex-shrink-0">
                <span className="text-xs font-medium text-slate-600">AI Assistant</span>
                <button onClick={() => setShowMobileSidebar(false)} className="text-slate-400 hover:text-slate-600">
                  <X size={18} />
                </button>
              </div>
              <div className="flex-1 overflow-hidden">
                <AIAssistantPanel
                  selectedSignal={selectedSignal}
                  onClear={() => { setSelectedSignal(null); setShowMobileSidebar(false); }}
                />
              </div>
            </div>
          </>
        )}

        {/* Right sidebar — AI Assistant (desktop) */}
        <aside className="hidden lg:flex lg:flex-col w-96 border-l border-slate-200 flex-shrink-0">
          <AIAssistantPanel
            selectedSignal={selectedSignal}
            onClear={() => setSelectedSignal(null)}
          />
        </aside>
      </div>
    </div>
  );
}
