"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import EmployerLayout from "@/components/employer/EmployerLayout";
import { Card, StatCard, Badge, Button } from "@/components/ui";
import { employerAPI } from "@/lib/api";
import { formatCurrency, getSkillIcon, getSkillLabel } from "@/lib/utils";
import { DUMMY_MATCH_RESULTS } from "@/data/dummy";
import type { Engagement } from "@/types";

export default function EmployerDashboardPage() {
  const [engagements, setEngagements] = useState<Engagement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    employerAPI.getMyEngagements().then((data) => {
      setEngagements(data);
      setLoading(false);
    });
  }, []);

  const activeCount = engagements.filter((e) => e.status === "active").length;

  return (
    <EmployerLayout>
      <div className="max-w-4xl space-y-8 animate-fade-in">
        {/* Welcome */}
        <div>
          <h1 className="font-display text-3xl font-bold text-warm-900">Good morning, Ankit 👋</h1>
          <p className="text-warm-500 mt-1">Manage your domestic workers and payments.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard label="Active Workers" value={activeCount} icon="👥" color="teal" />
          <StatCard label="Total Engagements" value={engagements.length} icon="📋" color="saffron" />
          <StatCard label="Payments Due" value="₹8,000" icon="💳" color="red" sublabel="March 2025" />
          <StatCard label="Avg Worker Rating" value="4.6★" icon="⭐" color="saffron" />
        </div>

        {/* Current Workers */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-xl font-bold text-warm-900">Current Workers</h2>
            <Link href="/employer/workers">
              <Button variant="ghost" size="sm">View all →</Button>
            </Link>
          </div>

          {loading ? (
            <div className="space-y-3">
              {[1, 2].map((i) => <div key={i} className="h-24 bg-warm-100 rounded-2xl animate-pulse" />)}
            </div>
          ) : engagements.filter((e) => e.status === "active").length === 0 ? (
            <Card className="text-center py-10">
              <div className="text-4xl mb-3">👥</div>
              <p className="text-warm-600 font-medium">No active workers</p>
              <Link href="/employer/search">
                <Button variant="secondary" className="mt-4" size="sm">Find Workers</Button>
              </Link>
            </Card>
          ) : (
            <div className="space-y-3">
              {engagements.filter((e) => e.status === "active").map((eng) => (
                <Card key={eng._id} className="flex items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={eng.worker?.photo_url} alt={eng.worker?.name} className="w-12 h-12 rounded-xl object-cover bg-warm-100" />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-warm-900">{eng.worker?.name}</p>
                    <p className="text-warm-500 text-xs">{eng.role}</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {eng.worker?.skills.map((s) => (
                        <span key={s.skill} className="text-xs bg-teal-50 text-teal-700 px-2 py-0.5 rounded-full">
                          {getSkillIcon(s.skill)} {getSkillLabel(s.skill)}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="font-semibold text-warm-900">{formatCurrency(eng.wage_agreed)}</div>
                    <div className="text-warm-400 text-xs">/{eng.wage_type}</div>
                    <Badge status={eng.status} className="mt-1" />
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* AI Recommendations */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-display text-xl font-bold text-warm-900">AI Recommendations</h2>
              <p className="text-warm-500 text-xs mt-0.5">Workers matched to your area & needs</p>
            </div>
            <Link href="/employer/search">
              <Button variant="ghost" size="sm">Search more →</Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-3">
            {DUMMY_MATCH_RESULTS.slice(0, 2).map(({ worker, match_score }) => (
              <Card key={worker._id} className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={worker.photo_url} alt={worker.name} className="w-12 h-12 rounded-xl object-cover bg-warm-100 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-warm-900 text-sm">{worker.name}</p>
                  <p className="text-warm-500 text-xs">{worker.locality}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-saffron-400 text-xs">★ {worker.avg_rating}</span>
                    <Badge status={worker.verification_status} />
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-lg font-bold text-teal-600">{match_score}%</div>
                  <div className="text-warm-400 text-xs">match</div>
                  <Link href={`/employer/worker/${worker._id}`}>
                    <button className="text-xs text-teal-600 hover:underline mt-1 font-medium">View →</button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </EmployerLayout>
  );
}
