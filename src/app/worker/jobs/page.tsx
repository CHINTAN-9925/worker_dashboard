"use client";

import { useEffect, useState } from "react";
import WorkerLayout from "@/components/worker/WorkerLayout";
import { Badge, Card } from "@/components/ui";
import { workersAPI } from "@/lib/api";
import { formatDate, formatCurrency } from "@/lib/utils";
import type { Engagement } from "@/types";

export default function WorkerJobsPage() {
  const [engagements, setEngagements] = useState<Engagement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    workersAPI.getMyEngagements().then((data) => {
      setEngagements(data);
      setLoading(false);
    });
  }, []);

  const active = engagements.filter((e) => e.status === "active");
  const past = engagements.filter((e) => e.status !== "active");

  if (loading) return (
    <WorkerLayout>
      <div className="space-y-4">
        {[1, 2].map((i) => <div key={i} className="h-32 bg-warm-100 rounded-2xl animate-pulse" />)}
      </div>
    </WorkerLayout>
  );

  return (
    <WorkerLayout>
      <div className="space-y-5 animate-fade-in">
        <div>
          <h1 className="font-display text-2xl font-bold text-warm-900">My Jobs</h1>
          <p className="text-warm-500 text-sm mt-1">Your work history and current engagements</p>
        </div>

        {/* Current Job */}
        <div>
          <h2 className="text-sm font-semibold text-warm-600 uppercase tracking-wide mb-3">Current</h2>
          {active.length === 0 ? (
            <Card className="text-center py-10">
              <div className="text-4xl mb-3">💼</div>
              <p className="text-warm-600 font-medium">No active job yet</p>
              <p className="text-warm-400 text-sm mt-1">Employers find you through the platform</p>
            </Card>
          ) : (
            active.map((eng) => (
              <EngagementCard key={eng._id} engagement={eng} isCurrent />
            ))
          )}
        </div>

        {/* Past Jobs */}
        {past.length > 0 && (
          <div>
            <h2 className="text-sm font-semibold text-warm-600 uppercase tracking-wide mb-3">Past Jobs</h2>
            <div className="space-y-3">
              {past.map((eng) => (
                <EngagementCard key={eng._id} engagement={eng} />
              ))}
            </div>
          </div>
        )}
      </div>
    </WorkerLayout>
  );
}

function EngagementCard({ engagement: eng, isCurrent = false }: { engagement: Engagement; isCurrent?: boolean }) {
  return (
    <Card className={`${isCurrent ? "border-2 border-teal-200 bg-teal-50/30" : ""}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center text-xl">
            🏠
          </div>
          <div>
            <p className="font-semibold text-warm-900">{eng.employer?.name || "Employer"}</p>
            <p className="text-warm-500 text-xs">{eng.employer?.locality}, {eng.employer?.city}</p>
          </div>
        </div>
        <Badge status={eng.status} />
      </div>

      <div className="bg-warm-50 rounded-xl p-3 space-y-2">
        <InfoRow label="Role" value={eng.role} />
        <InfoRow label="Wage" value={`${formatCurrency(eng.wage_agreed)} / ${eng.wage_type}`} />
        <InfoRow label="Working days" value={eng.work_days} />
        <InfoRow label="Timing" value={eng.work_hours} />
        <InfoRow label="Started" value={formatDate(eng.start_date)} />
        {eng.end_date && <InfoRow label="Ended" value={formatDate(eng.end_date)} />}
      </div>
    </Card>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-warm-500 text-xs">{label}</span>
      <span className="text-warm-800 text-sm font-medium">{value}</span>
    </div>
  );
}
