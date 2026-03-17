"use client";

import { useEffect, useState } from "react";
import GovtLayout from "@/components/government/GovtLayout";
import { Card, StatCard } from "@/components/ui";
import { govtAPI } from "@/lib/api";
import { getWelfareColor, formatCurrency } from "@/lib/utils";
import type { GovtDashboardStats, LocalityStats } from "@/types";
import { DUMMY_REGISTRATION_TREND } from "@/data/dummy";

export default function GovtDashboardPage() {
  const [stats, setStats] = useState<GovtDashboardStats | null>(null);
  const [localities, setLocalities] = useState<LocalityStats[]>([]);
  const [trend, setTrend] = useState(DUMMY_REGISTRATION_TREND);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"overview" | "map" | "welfare" | "wages">("overview");

  useEffect(() => {
    Promise.all([
      govtAPI.getDashboardStats(),
      govtAPI.getLocalityStats(),
      govtAPI.getRegistrationTrend(),
    ]).then(([s, l, t]) => {
      setStats(s);
      setLocalities(l);
      setTrend(t);
      setLoading(false);
    });
    // Auto-refresh every 30s
    const interval = setInterval(() => {
      govtAPI.getDashboardStats().then(setStats);
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const maxReg = Math.max(...trend.map((t) => t.registrations));
  const maxWage = Math.max(...localities.map((l) => l.avg_wage));

  return (
    <GovtLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold text-warm-900">Welfare Analytics</h1>
            <p className="text-warm-500 mt-1">
              Surat District • Auto-refreshes every 30s •{" "}
              <span className="text-teal-600 font-medium">Live data</span>
            </p>
          </div>
          <div className="hidden md:flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-xl px-4 py-2">
            <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
            <span className="text-blue-700 text-sm font-medium">Live</span>
          </div>
        </div>

        {/* Hero Stats */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-24 bg-warm-100 rounded-2xl animate-pulse" />)}
          </div>
        ) : stats && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <StatCard label="Registered" value={stats.total_registered.toLocaleString()} icon="👥" color="saffron" />
            <StatCard label="Verified" value={stats.total_verified.toLocaleString()} icon="✅" color="teal" />
            <StatCard label="Active Jobs" value={stats.active_engagements.toLocaleString()} icon="💼" color="blue" />
            <StatCard label="At Risk" value={stats.workers_at_risk.toLocaleString()} icon="⚠️" color="red" sublabel="Welfare < 50" />
            <StatCard label="Open SOS" value={stats.sos_open} icon="🆘" color="red" />
            <StatCard label="Today" value={`+${stats.registrations_today}`} icon="✨" color="teal" sublabel="New registrations" />
          </div>
        )}

        {/* Tab navigation */}
        <div className="flex gap-2 border-b border-warm-100 overflow-x-auto pb-0">
          {[
            { key: "overview", label: "📈 Trends" },
            { key: "map", label: "🗺️ Welfare Map" },
            { key: "welfare", label: "⚠️ Risk Report" },
            { key: "wages", label: "💰 Wage Analytics" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as typeof activeTab)}
              className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-all ${
                activeTab === tab.key
                  ? "border-blue-600 text-blue-700"
                  : "border-transparent text-warm-500 hover:text-warm-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab: Trends */}
        {activeTab === "overview" && (
          <div className="grid md:grid-cols-2 gap-6">
            {/* Registration trend chart */}
            <Card>
              <h2 className="font-display text-lg font-bold text-warm-900 mb-1">Registration Trend</h2>
              <p className="text-warm-400 text-xs mb-5">New registrations per week (last 12 weeks)</p>
              {/* Pure CSS bar chart — no library needed */}
              <div className="flex items-end gap-1 h-40">
                {trend.map((item, idx) => {
                  const height = (item.registrations / maxReg) * 100;
                  const isLast4 = idx >= trend.length - 4;
                  return (
                    <div key={item.week} className="flex-1 flex flex-col items-center gap-1 group relative">
                      <div
                        className={`w-full rounded-t-md transition-all duration-300 ${isLast4 ? "bg-blue-500" : "bg-blue-200"} group-hover:bg-blue-600`}
                        style={{ height: `${height}%` }}
                      />
                      {/* Tooltip */}
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-warm-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                        {item.registrations}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="flex justify-between mt-2 text-xs text-warm-400">
                <span>{trend[0].week}</span>
                <span>{trend[trend.length - 1].week}</span>
              </div>
              {/* BACKEND: GET /api/analytics/registration-trend — MongoDB aggregation */}
            </Card>

            {/* Verification stats */}
            <Card>
              <h2 className="font-display text-lg font-bold text-warm-900 mb-1">Verification Breakdown</h2>
              <p className="text-warm-400 text-xs mb-5">Worker verification status distribution</p>
              <div className="space-y-4">
                {[
                  { label: "Verified", value: stats?.total_verified || 0, total: stats?.total_registered || 1, color: "bg-teal-500", textColor: "text-teal-700" },
                  { label: "Pending", value: (stats?.total_registered || 0) - (stats?.total_verified || 0) - 12, total: stats?.total_registered || 1, color: "bg-saffron-500", textColor: "text-saffron-700" },
                  { label: "Rejected", value: 12, total: stats?.total_registered || 1, color: "bg-red-400", textColor: "text-red-600" },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-warm-700">{item.label}</span>
                      <span className={`font-bold ${item.textColor}`}>
                        {item.value} ({Math.round((item.value / item.total) * 100)}%)
                      </span>
                    </div>
                    <div className="h-2.5 bg-warm-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-1000 ${item.color}`}
                        style={{ width: `${(item.value / item.total) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Skills distribution */}
            <Card className="md:col-span-2">
              <h2 className="font-display text-lg font-bold text-warm-900 mb-5">Skills Distribution</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { skill: "🍳 Cooking", count: 412, pct: 43 },
                  { skill: "🧹 Cleaning", count: 387, pct: 41 },
                  { skill: "👶 Childcare", count: 218, pct: 23 },
                  { skill: "🧓 Elderly Care", count: 156, pct: 16 },
                ].map((item) => (
                  <div key={item.skill} className="bg-warm-50 rounded-xl p-4 text-center">
                    <div className="text-2xl mb-2">{item.skill.split(" ")[0]}</div>
                    <div className="font-display text-xl font-bold text-warm-900">{item.count}</div>
                    <div className="text-warm-400 text-xs mt-0.5">{item.skill.slice(3)} ({item.pct}%)</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* Tab: Welfare Map */}
        {activeTab === "map" && (
          <div className="space-y-4">
            {/* Legend */}
            <div className="flex flex-wrap gap-4 text-sm">
              {[
                { color: "#2da394", label: "Good (>75)" },
                { color: "#ff9236", label: "Moderate (50–75)" },
                { color: "#ef4444", label: "At Risk (<50)" },
              ].map((l) => (
                <div key={l.label} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: l.color }} />
                  <span className="text-warm-600">{l.label}</span>
                </div>
              ))}
            </div>

            {/* Map placeholder + locality grid */}
            <Card>
              <div className="bg-blue-50 border-2 border-dashed border-blue-200 rounded-xl p-8 text-center mb-6">
                <div className="text-4xl mb-3">🗺️</div>
                <p className="font-semibold text-blue-800">Google Maps Welfare Heatmap</p>
                <p className="text-blue-600 text-sm mt-1 max-w-md mx-auto">
                  {/* GOOGLE MAPS NOTE */}
                  When Google Maps API key is configured, a live heatmap of Surat with
                  colored locality markers will render here. Green = good, Amber = moderate, Red = at-risk.
                </p>
                <p className="text-blue-400 text-xs mt-2">
                  {/* BACKEND: GET /api/analytics/localities for marker data */}
                  Add NEXT_PUBLIC_GOOGLE_MAPS_KEY to .env.local to enable
                </p>
              </div>

              {/* Locality grid as fallback */}
              <h3 className="font-semibold text-warm-800 mb-3">Locality Overview (Surat)</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {localities.map((loc) => {
                  const color = getWelfareColor(loc.avg_welfare_score);
                  return (
                    <div
                      key={loc.locality}
                      className="rounded-xl p-3 border-2 transition-all hover:shadow-md cursor-pointer"
                      style={{ borderColor: `${color}40`, backgroundColor: `${color}10` }}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
                        <span className="font-semibold text-warm-900 text-sm">{loc.locality}</span>
                      </div>
                      <div className="text-xs text-warm-500 space-y-0.5">
                        <div>{loc.total_workers} workers</div>
                        <div style={{ color }}>Score: {loc.avg_welfare_score}</div>
                        {loc.workers_at_risk > 0 && (
                          <div className="text-red-500 font-medium">{loc.workers_at_risk} at risk</div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>
        )}

        {/* Tab: Welfare Risk Report */}
        {activeTab === "welfare" && (
          <Card className="overflow-hidden p-0">
            <div className="px-6 py-4 border-b border-warm-100">
              <h2 className="font-display text-lg font-bold text-warm-900">Welfare Risk Report</h2>
              <p className="text-warm-400 text-sm">Localities sorted by risk (worst first)</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-warm-50 border-b border-warm-100">
                    {["Locality", "Total Workers", "At Risk", "Avg Welfare Score", "Avg Wage", "Risk Level"].map((h) => (
                      <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-warm-600 uppercase tracking-wide whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-warm-50">
                  {[...localities].sort((a, b) => a.avg_welfare_score - b.avg_welfare_score).map((loc) => {
                    const isCritical = loc.avg_welfare_score < 50;
                    return (
                      <tr
                        key={loc.locality}
                        className={`transition-colors ${isCritical ? "bg-red-50 hover:bg-red-100" : "hover:bg-warm-50"}`}
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: getWelfareColor(loc.avg_welfare_score) }} />
                            <span className={`font-medium text-sm ${isCritical ? "text-red-800" : "text-warm-900"}`}>
                              {loc.locality}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-warm-700 text-sm">{loc.total_workers}</td>
                        <td className="px-4 py-3">
                          <span className={`text-sm font-bold ${loc.workers_at_risk > 20 ? "text-red-600" : "text-warm-700"}`}>
                            {loc.workers_at_risk}
                          </span>
                          <span className="text-warm-400 text-xs ml-1">
                            ({Math.round((loc.workers_at_risk / loc.total_workers) * 100)}%)
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-2 bg-warm-100 rounded-full overflow-hidden">
                              <div
                                className="h-full rounded-full"
                                style={{
                                  width: `${loc.avg_welfare_score}%`,
                                  backgroundColor: getWelfareColor(loc.avg_welfare_score),
                                }}
                              />
                            </div>
                            <span className="text-sm font-bold" style={{ color: getWelfareColor(loc.avg_welfare_score) }}>
                              {loc.avg_welfare_score}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-warm-700 text-sm">{formatCurrency(loc.avg_wage)}/mo</td>
                        <td className="px-4 py-3">
                          <span
                            className={`text-xs font-medium px-2 py-1 rounded-full border ${
                              loc.avg_welfare_score < 50
                                ? "bg-red-50 text-red-700 border-red-200"
                                : loc.avg_welfare_score < 75
                                ? "bg-saffron-50 text-saffron-700 border-saffron-200"
                                : "bg-teal-50 text-teal-700 border-teal-200"
                            }`}
                          >
                            {loc.avg_welfare_score < 50 ? "🔴 At Risk" : loc.avg_welfare_score < 75 ? "🟡 Moderate" : "🟢 Good"}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {/* BACKEND NOTE */}
            <div className="px-6 py-3 bg-warm-50 border-t border-warm-100">
              <p className="text-warm-400 text-xs">
                {/* BACKEND: MongoDB aggregation pipeline — $group by locality, $avg welfare_score */}
                Welfare scores computed nightly via welfare_score.py • Red rows = immediate intervention needed
              </p>
            </div>
          </Card>
        )}

        {/* Tab: Wage Analytics */}
        {activeTab === "wages" && (
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <h2 className="font-display text-lg font-bold text-warm-900 mb-1">Avg Wage by Locality</h2>
              <p className="text-warm-400 text-xs mb-5">Monthly average wage (₹)</p>
              <div className="space-y-3">
                {[...localities].sort((a, b) => b.avg_wage - a.avg_wage).map((loc) => (
                  <div key={loc.locality}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-warm-700">{loc.locality}</span>
                      <span className="font-bold text-warm-900">{formatCurrency(loc.avg_wage)}</span>
                    </div>
                    <div className="h-2 bg-warm-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-400 rounded-full transition-all duration-700"
                        style={{ width: `${(loc.avg_wage / maxWage) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <h2 className="font-display text-lg font-bold text-warm-900 mb-1">Below Minimum Wage Alert</h2>
              <p className="text-warm-400 text-xs mb-5">Min wage in Gujarat: ₹6,600/month</p>
              <div className="space-y-3">
                {localities
                  .filter((l) => l.avg_wage < 7000)
                  .sort((a, b) => a.avg_wage - b.avg_wage)
                  .map((loc) => (
                    <div key={loc.locality} className="flex items-center gap-3 p-3 bg-red-50 rounded-xl border border-red-100">
                      <span className="text-red-500 text-lg">⚠️</span>
                      <div className="flex-1">
                        <p className="font-medium text-red-800 text-sm">{loc.locality}</p>
                        <p className="text-red-600 text-xs">{loc.total_workers} workers affected</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-red-700">{formatCurrency(loc.avg_wage)}</p>
                        <p className="text-red-400 text-xs">avg/month</p>
                      </div>
                    </div>
                  ))}
                {localities.filter((l) => l.avg_wage < 7000).length === 0 && (
                  <div className="text-center py-6 text-warm-400 text-sm">
                    ✅ All localities above minimum wage
                  </div>
                )}
              </div>

              <div className="mt-4 pt-4 border-t border-warm-100">
                <p className="text-warm-400 text-xs">
                  {/* BACKEND: MongoDB $group + $avg on wage_records collection */}
                  Data from wage_records collection • Updated daily
                </p>
              </div>
            </Card>
          </div>
        )}
      </div>
    </GovtLayout>
  );
}
