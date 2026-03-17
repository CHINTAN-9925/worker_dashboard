"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import EmployerLayout from "@/components/employer/EmployerLayout";
import { Card, Badge, Button } from "@/components/ui";
import { employerAPI } from "@/lib/api";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Engagement } from "@/types";

export default function EmployerWorkersPage() {
  const [engagements, setEngagements] = useState<Engagement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    employerAPI.getMyEngagements().then((data) => {
      setEngagements(data);
      setLoading(false);
    });
  }, []);

  const active = engagements.filter((e) => e.status === "active");
  const past = engagements.filter((e) => e.status !== "active");

  return (
    <EmployerLayout>
      <div className="max-w-3xl space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold text-warm-900">My Workers</h1>
            <p className="text-warm-500 mt-1">All your current and past engagements</p>
          </div>
          <Link href="/employer/search">
            <Button variant="secondary" size="sm">+ Find Worker</Button>
          </Link>
        </div>

        {loading ? (
          <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="h-28 bg-warm-100 rounded-2xl animate-pulse" />)}</div>
        ) : (
          <>
            {/* Active */}
            <div>
              <h2 className="text-sm font-semibold text-warm-600 uppercase tracking-wider mb-3">
                Active ({active.length})
              </h2>
              {active.length === 0 ? (
                <Card className="text-center py-8">
                  <p className="text-warm-500">No active workers. <Link href="/employer/search" className="text-teal-600 hover:underline">Find one →</Link></p>
                </Card>
              ) : (
                <div className="space-y-3">
                  {active.map((eng) => <EngagementRow key={eng._id} eng={eng} />)}
                </div>
              )}
            </div>

            {/* Past */}
            {past.length > 0 && (
              <div>
                <h2 className="text-sm font-semibold text-warm-600 uppercase tracking-wider mb-3">Past ({past.length})</h2>
                <div className="space-y-3">
                  {past.map((eng) => <EngagementRow key={eng._id} eng={eng} />)}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </EmployerLayout>
  );
}

function EngagementRow({ eng }: { eng: Engagement }) {
  return (
    <Card className="flex items-center gap-4">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={eng.worker?.photo_url} alt={eng.worker?.name} className="w-14 h-14 rounded-xl object-cover bg-warm-100 flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-semibold text-warm-900">{eng.worker?.name}</span>
          <Badge status={eng.status} />
        </div>
        <p className="text-warm-500 text-sm">{eng.role}</p>
        <p className="text-warm-400 text-xs mt-0.5">
          {formatDate(eng.start_date)} {eng.end_date ? `→ ${formatDate(eng.end_date)}` : "→ Present"}
        </p>
      </div>
      <div className="text-right flex-shrink-0">
        <p className="font-semibold text-warm-900">{formatCurrency(eng.wage_agreed)}</p>
        <p className="text-warm-400 text-xs">/{eng.wage_type}</p>
        <Link href={`/employer/worker/${eng.worker_id}`}>
          <button className="text-xs text-teal-600 hover:underline mt-1 font-medium">View →</button>
        </Link>
      </div>
    </Card>
  );
}
