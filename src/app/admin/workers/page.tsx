"use client";

import { useEffect, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, Badge } from "@/components/ui";
import { adminAPI } from "@/lib/api";
import { getSkillIcon, getSkillLabel } from "@/lib/utils";
import type { Worker } from "@/types";

export default function AdminWorkersPage() {
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [filtered, setFiltered] = useState<Worker[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    adminAPI.getAllWorkers().then((data) => {
      setWorkers(data);
      setFiltered(data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    let result = workers;
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (w) =>
          w.name.toLowerCase().includes(q) ||
          w.phone.includes(q) ||
          w.locality.toLowerCase().includes(q)
      );
    }
    if (statusFilter !== "all") {
      result = result.filter((w) => w.verification_status === statusFilter);
    }
    setFiltered(result);
  }, [search, statusFilter, workers]);

  return (
    <AdminLayout>
      <div className="max-w-5xl space-y-6 animate-fade-in">
        <div>
          <h1 className="font-display text-3xl font-bold text-warm-900">All Workers</h1>
          <p className="text-warm-500 mt-1">{workers.length} registered workers on the platform</p>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, phone, or locality…"
            className="flex-1 px-4 py-2.5 rounded-xl border border-warm-200 bg-white focus:outline-none focus:ring-2 focus:ring-teal-400 text-sm placeholder:text-warm-400"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-warm-200 bg-white focus:outline-none focus:ring-2 focus:ring-teal-400 text-sm text-warm-700"
          >
            <option value="all">All Statuses</option>
            <option value="verified">Verified</option>
            <option value="pending">Pending</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        {/* Workers Table */}
        {loading ? (
          <div className="space-y-3">
            {[1,2,3,4,5].map((i) => <div key={i} className="h-16 bg-warm-100 rounded-xl animate-pulse" />)}
          </div>
        ) : (
          <Card className="overflow-hidden p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-warm-100 bg-warm-50">
                    {["Worker", "Phone", "Locality", "Skills", "Status", "Welfare", "Actions"].map((h) => (
                      <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-warm-600 uppercase tracking-wide whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-warm-50">
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center py-10 text-warm-400">No workers found</td>
                    </tr>
                  ) : (
                    filtered.map((worker) => (
                      <tr key={worker._id} className="hover:bg-warm-50 transition-colors">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={worker.photo_url}
                              alt={worker.name}
                              className="w-9 h-9 rounded-lg object-cover bg-warm-100 flex-shrink-0"
                            />
                            <span className="font-medium text-warm-900 text-sm whitespace-nowrap">{worker.name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-warm-600 text-sm font-mono">{worker.phone}</td>
                        <td className="px-4 py-3 text-warm-600 text-sm whitespace-nowrap">{worker.locality}</td>
                        <td className="px-4 py-3">
                          <div className="flex flex-wrap gap-1">
                            {worker.skills.slice(0, 2).map((s) => (
                              <span key={s.skill} className="text-xs bg-warm-100 text-warm-600 px-1.5 py-0.5 rounded-full whitespace-nowrap">
                                {getSkillIcon(s.skill)} {getSkillLabel(s.skill)}
                              </span>
                            ))}
                            {worker.skills.length > 2 && (
                              <span className="text-xs text-warm-400">+{worker.skills.length - 2}</span>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <Badge status={worker.verification_status} />
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-1.5 bg-warm-100 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${worker.welfare_score >= 75 ? "bg-teal-500" : worker.welfare_score >= 50 ? "bg-saffron-500" : "bg-red-500"}`}
                                style={{ width: `${worker.welfare_score}%` }}
                              />
                            </div>
                            <span className={`text-xs font-bold ${worker.welfare_score >= 75 ? "text-teal-600" : worker.welfare_score >= 50 ? "text-saffron-600" : "text-red-600"}`}>
                              {worker.welfare_score}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2">
                            <button className="text-xs text-teal-600 hover:underline font-medium whitespace-nowrap">View</button>
                            <button className="text-xs text-red-400 hover:underline font-medium">Suspend</button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        <p className="text-warm-400 text-xs">
          {/* BACKEND: GET /api/admin/workers — all workers with pagination */}
          Showing {filtered.length} of {workers.length} workers
        </p>
      </div>
    </AdminLayout>
  );
}
