"use client";

import { useEffect, useState } from "react";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import EmployerLayout from "@/components/employer/EmployerLayout";
import { Card, Badge, Button, StarRating, Modal, Input, Select } from "@/components/ui";
import { employerAPI } from "@/lib/api";
import { DUMMY_WORKERS, DUMMY_REVIEWS } from "@/data/dummy";
import { getSkillIcon, getSkillLabel, calculateAge, formatDate, formatCurrency } from "@/lib/utils";
import type { Worker } from "@/types";

export default function WorkerProfilePage() {
  const params = useParams();
  const searchParamsObj = useSearchParams();
  const router = useRouter();
  const workerId = params.id as string;

  const [worker, setWorker] = useState<Worker | null>(null);
  const [showHireModal, setShowHireModal] = useState(searchParamsObj.get("hire") === "true");
  const [isHiring, setIsHiring] = useState(false);
  const [hireForm, setHireForm] = useState({
    role: "", start_date: "", wage_agreed: "", wage_type: "monthly", work_days: "Mon-Sat", work_hours: "9am-1pm",
  });

  useEffect(() => {
    // BACKEND: GET /api/workers/:id (public profile)
    const found = DUMMY_WORKERS.find((w) => w._id === workerId);
    setWorker(found || DUMMY_WORKERS[0]);
  }, [workerId]);

  async function handleHire() {
    setIsHiring(true);
    try {
      await employerAPI.hireWorker({ ...hireForm, worker_id: workerId, wage_agreed: Number(hireForm.wage_agreed) });
      setShowHireModal(false);
      router.push("/employer/workers");
    } finally {
      setIsHiring(false);
    }
  }

  if (!worker) return <EmployerLayout><div className="animate-pulse h-64 bg-warm-100 rounded-2xl" /></EmployerLayout>;

  const reviews = DUMMY_REVIEWS.filter((r) => r.worker_id === worker._id);

  return (
    <EmployerLayout>
      <div className="max-w-2xl space-y-6 animate-fade-in">
        {/* Header */}
        <button onClick={() => router.back()} className="flex items-center gap-2 text-warm-500 hover:text-warm-800 transition-colors text-sm">
          ← Back to results
        </button>

        {/* Profile card */}
        <Card>
          <div className="flex items-start gap-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={worker.photo_url} alt={worker.name} className="w-24 h-28 rounded-2xl object-cover bg-warm-100 flex-shrink-0" />
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="font-display text-2xl font-bold text-warm-900">{worker.name}</h1>
                  <p className="text-warm-500">{worker.locality}, {worker.city}</p>
                </div>
                <Badge status={worker.verification_status} />
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                <span className="text-warm-500 text-sm">Age {calculateAge(worker.dob)}</span>
                <span className="text-warm-300">•</span>
                <span className="text-warm-500 text-sm capitalize">{worker.gender}</span>
                <span className="text-warm-300">•</span>
                <div className="flex items-center gap-1">
                  <StarRating rating={worker.avg_rating} size="sm" />
                  <span className="text-warm-500 text-xs">({worker.total_reviews})</span>
                </div>
              </div>
              {worker.verified_at && (
                <p className="text-teal-600 text-xs mt-2">✓ Verified on {formatDate(worker.verified_at)}</p>
              )}
            </div>
          </div>
        </Card>

        {/* Welfare score */}
        <Card className="flex items-center gap-4">
          <div className="flex-1">
            <p className="font-semibold text-warm-800 mb-1">Welfare Score</p>
            <div className="h-3 bg-warm-100 rounded-full overflow-hidden">
              <div className="h-full bg-teal-500 rounded-full" style={{ width: `${worker.welfare_score}%` }} />
            </div>
            <p className="text-warm-400 text-xs mt-1">Based on wages, employment history, and safety</p>
          </div>
          <div className="text-center">
            <div className="font-display text-3xl font-bold text-teal-600">{worker.welfare_score}</div>
            <div className="text-warm-400 text-xs">out of 100</div>
          </div>
        </Card>

        {/* Skills */}
        <Card>
          <h2 className="font-semibold text-warm-800 mb-4">Skills & Experience</h2>
          <div className="space-y-3">
            {worker.skills.map((s) => (
              <div key={s.skill} className="flex items-center justify-between p-3 bg-warm-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{getSkillIcon(s.skill)}</span>
                  <span className="font-medium text-warm-800">{getSkillLabel(s.skill)}</span>
                </div>
                <div className="text-right">
                  <span className="text-warm-600 text-sm font-semibold">{s.experience_years} years</span>
                  {s.certified && <span className="ml-2 text-xs bg-teal-50 text-teal-700 px-2 py-0.5 rounded-full">Certified</span>}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Reviews */}
        <Card>
          <h2 className="font-semibold text-warm-800 mb-4">Reviews from Employers</h2>
          {reviews.length === 0 ? (
            <p className="text-warm-400 text-sm">No reviews yet</p>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review._id} className="border-b border-warm-100 last:border-0 pb-4 last:pb-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-medium text-warm-800 text-sm">{review.employer_name}</p>
                      <p className="text-warm-400 text-xs">{review.employer_locality}</p>
                    </div>
                    <StarRating rating={review.rating} size="sm" />
                  </div>
                  <p className="text-warm-600 text-sm italic">&ldquo;{review.comment}&rdquo;</p>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Hire CTA */}
        {worker.verification_status === "verified" && (
          <Button onClick={() => setShowHireModal(true)} variant="secondary" size="lg" className="w-full">
            ✅ Hire {worker.name.split(" ")[0]}
          </Button>
        )}
      </div>

      {/* Hire Modal */}
      <Modal open={showHireModal} onClose={() => setShowHireModal(false)} title={`Hire ${worker.name.split(" ")[0]}`}>
        <div className="space-y-4">
          <Input
            label="Role / Job Title"
            value={hireForm.role}
            onChange={(e) => setHireForm((p) => ({ ...p, role: e.target.value }))}
            placeholder="e.g. Cook and House Help"
          />
          <Input
            label="Start Date"
            type="date"
            value={hireForm.start_date}
            onChange={(e) => setHireForm((p) => ({ ...p, start_date: e.target.value }))}
          />
          <Input
            label="Monthly Wage (₹)"
            type="number"
            value={hireForm.wage_agreed}
            onChange={(e) => setHireForm((p) => ({ ...p, wage_agreed: e.target.value }))}
            placeholder="8000"
          />
          <Select
            label="Wage Type"
            value={hireForm.wage_type}
            onChange={(e) => setHireForm((p) => ({ ...p, wage_type: e.target.value }))}
            options={[
              { value: "monthly", label: "Monthly" },
              { value: "daily", label: "Daily" },
              { value: "hourly", label: "Hourly" },
            ]}
          />
          <Input
            label="Working Days"
            value={hireForm.work_days}
            onChange={(e) => setHireForm((p) => ({ ...p, work_days: e.target.value }))}
            placeholder="Mon-Sat"
          />
          <Input
            label="Working Hours"
            value={hireForm.work_hours}
            onChange={(e) => setHireForm((p) => ({ ...p, work_hours: e.target.value }))}
            placeholder="9am-1pm"
          />
          <Button onClick={handleHire} loading={isHiring} variant="secondary" className="w-full" size="lg">
            Confirm Hire →
          </Button>
        </div>
      </Modal>
    </EmployerLayout>
  );
}
