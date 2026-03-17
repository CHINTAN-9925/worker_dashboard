"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import WorkerLayout from "@/components/worker/WorkerLayout";
import { Badge, WelfareGauge, Card } from "@/components/ui";
import { workersAPI } from "@/lib/api";
import { getSkillIcon, getSkillLabel, formatDate } from "@/lib/utils";
import type { Worker } from "@/types";

export default function WorkerDashboardPage() {
  const [worker, setWorker] = useState<Worker | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    workersAPI.getMyProfile().then((data) => {
      setWorker(data);
      setLoading(false);
    });
  }, []);

  if (loading) return (
    <WorkerLayout>
      <div className="space-y-4 animate-pulse">
        {[1,2,3].map(i => <div key={i} className="h-24 bg-warm-100 rounded-2xl" />)}
      </div>
    </WorkerLayout>
  );

  if (!worker) return null;

  const completeness = calcCompleteness(worker);

  return (
    <WorkerLayout>
      <div className="space-y-4 animate-fade-in">
        {/* Profile card */}
        <Card className="flex items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={worker.photo_url}
            alt={worker.name}
            className="w-16 h-16 rounded-2xl object-cover bg-warm-100 flex-shrink-0"
          />
          <div className="flex-1 min-w-0">
            <h2 className="font-display text-xl font-bold text-warm-900 truncate">{worker.name}</h2>
            <p className="text-warm-500 text-sm">{worker.locality}, {worker.city}</p>
            <div className="mt-2">
              <Badge status={worker.verification_status} />
            </div>
          </div>
          <WelfareGauge score={worker.welfare_score} size={72} />
        </Card>

        {/* Verification status banner */}
        {worker.verification_status === "pending" && (
          <div className="bg-saffron-50 border border-saffron-200 rounded-2xl p-4 flex items-start gap-3">
            <span className="text-2xl">⏳</span>
            <div>
              <p className="font-semibold text-saffron-800 text-sm">Verification in progress</p>
              <p className="text-saffron-600 text-xs mt-0.5">
                Admin will review your documents within 24 hours.
              </p>
            </div>
          </div>
        )}

        {worker.verification_status === "verified" && (
          <div className="bg-teal-50 border border-teal-200 rounded-2xl p-4 flex items-start gap-3">
            <span className="text-2xl">✅</span>
            <div>
              <p className="font-semibold text-teal-800 text-sm">You are verified!</p>
              <p className="text-teal-600 text-xs mt-0.5">
                Verified on {formatDate(worker.verified_at || "")}. Your ID card is ready.
              </p>
            </div>
          </div>
        )}

        {/* Profile completeness */}
        <Card>
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-warm-700">Profile completeness</span>
            <span className="text-sm font-bold text-saffron-600">{completeness}%</span>
          </div>
          <div className="h-2 bg-warm-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-saffron-500 rounded-full transition-all duration-700"
              style={{ width: `${completeness}%` }}
            />
          </div>
          {completeness < 100 && (
            <p className="text-xs text-warm-400 mt-2">Complete your profile to get more jobs</p>
          )}
        </Card>

        {/* Skills */}
        <Card>
          <h3 className="font-semibold text-warm-800 text-sm mb-3">My Skills</h3>
          <div className="flex flex-wrap gap-2">
            {worker.skills.map((s) => (
              <div
                key={s.skill}
                className="flex items-center gap-2 bg-saffron-50 border border-saffron-100 rounded-xl px-3 py-2"
              >
                <span className="text-lg">{getSkillIcon(s.skill)}</span>
                <div>
                  <div className="text-xs font-semibold text-warm-800">{getSkillLabel(s.skill)}</div>
                  <div className="text-xs text-warm-500">{s.experience_years} yrs</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-warm-900 font-display">{worker.avg_rating.toFixed(1)}</div>
            <div className="text-saffron-400 text-sm">★ Rating</div>
            <div className="text-warm-400 text-xs">{worker.total_reviews} reviews</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-warm-900 font-display">{worker.welfare_score}</div>
            <div className="text-teal-500 text-xs mt-0.5">Welfare Score</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-warm-900 font-display">
              {Math.floor((Date.now() - new Date(worker.registered_at).getTime()) / (1000 * 60 * 60 * 24 * 30))}
            </div>
            <div className="text-warm-400 text-xs mt-0.5">Months on platform</div>
          </Card>
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-2 gap-3">
          <Link href="/worker/id-card" className="card flex flex-col items-center gap-2 py-5 hover:bg-saffron-50 hover:border-saffron-100 transition-colors text-center border border-warm-100">
            <span className="text-3xl">🪪</span>
            <span className="text-sm font-medium text-warm-800">View ID Card</span>
          </Link>
          <Link href="/worker/sos" className="card flex flex-col items-center gap-2 py-5 bg-red-50 hover:bg-red-100 border-red-100 transition-colors text-center">
            <span className="text-3xl">🆘</span>
            <span className="text-sm font-medium text-red-700">SOS Alert</span>
          </Link>
        </div>
      </div>
    </WorkerLayout>
  );
}

function calcCompleteness(w: Worker): number {
  let score = 0;
  if (w.name) score += 20;
  if (w.photo_url) score += 20;
  if (w.skills.length > 0) score += 20;
  if (w.aadhaar_front_url) score += 20;
  if (w.emergency_contacts.length > 0) score += 20;
  return score;
}
