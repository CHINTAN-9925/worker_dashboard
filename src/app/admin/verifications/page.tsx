"use client";

import { useEffect, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, Badge, Button, Modal, Input } from "@/components/ui";
import { adminAPI } from "@/lib/api";
import { formatDate, calculateAge, getSkillIcon, getSkillLabel } from "@/lib/utils";
import type { Worker } from "@/types";

export default function AdminVerificationsPage() {
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedWorker, setSelectedWorker] = useState<Worker | null>(null);
  const [isActioning, setIsActioning] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [showRejectInput, setShowRejectInput] = useState(false);
  const [actionResult, setActionResult] = useState<{ type: "approved" | "rejected"; name: string } | null>(null);

  useEffect(() => {
    adminAPI.getPendingVerifications().then((data) => {
      setWorkers(data);
      setLoading(false);
    });
  }, []);

  async function handleApprove(worker: Worker) {
    setIsActioning(true);
    try {
      /**
       * BACKEND: POST /api/admin/workers/:id/approve
       * - Sets verification_status = 'verified'
       * - Triggers ReportLab PDF ID card generation
       * - Cloudinary stores the PDF
       * UNCOMMENT when backend is ready:
       * await adminAPI.approveWorker(worker._id);
       */
      await adminAPI.approveWorker(worker._id);
      setWorkers((prev) => prev.filter((w) => w._id !== worker._id));
      setActionResult({ type: "approved", name: worker.name });
      setSelectedWorker(null);
      setTimeout(() => setActionResult(null), 4000);
    } finally {
      setIsActioning(false);
    }
  }

  async function handleReject(worker: Worker) {
    if (!rejectReason.trim()) { setShowRejectInput(true); return; }
    setIsActioning(true);
    try {
      await adminAPI.rejectWorker(worker._id, rejectReason);
      setWorkers((prev) => prev.filter((w) => w._id !== worker._id));
      setActionResult({ type: "rejected", name: worker.name });
      setSelectedWorker(null);
      setRejectReason("");
      setShowRejectInput(false);
      setTimeout(() => setActionResult(null), 4000);
    } finally {
      setIsActioning(false);
    }
  }

  return (
    <AdminLayout>
      <div className="max-w-4xl space-y-6 animate-fade-in">
        <div>
          <h1 className="font-display text-3xl font-bold text-warm-900">Verification Queue</h1>
          <p className="text-warm-500 mt-1">Review worker documents and approve or reject</p>
        </div>

        {/* Action result toast */}
        {actionResult && (
          <div className={`flex items-center gap-3 p-4 rounded-2xl text-white font-medium animate-fade-in ${actionResult.type === "approved" ? "bg-teal-500" : "bg-red-500"}`}>
            <span className="text-xl">{actionResult.type === "approved" ? "✅" : "❌"}</span>
            <span>
              {actionResult.name} has been{" "}
              <strong>{actionResult.type}</strong>.
              {actionResult.type === "approved" && " Digital ID card generated!"}
            </span>
          </div>
        )}

        {loading ? (
          <div className="space-y-3">
            {[1, 2].map((i) => <div key={i} className="h-28 bg-warm-100 rounded-2xl animate-pulse" />)}
          </div>
        ) : workers.length === 0 ? (
          <Card className="text-center py-16">
            <div className="text-5xl mb-4">🎉</div>
            <p className="font-display text-xl font-bold text-warm-900">Queue is empty!</p>
            <p className="text-warm-500 mt-1">All pending verifications have been reviewed.</p>
          </Card>
        ) : (
          <div className="space-y-4">
            <p className="text-warm-500 text-sm">{workers.length} pending review</p>
            {workers.map((worker) => (
              <Card
                key={worker._id}
                className="cursor-pointer hover:shadow-md transition-all hover:border-saffron-200"
                onClick={() => setSelectedWorker(worker)}
              >
                <div className="flex items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={worker.photo_url}
                    alt={worker.name}
                    className="w-14 h-14 rounded-xl object-cover bg-warm-100 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold text-warm-900">{worker.name}</h3>
                      <Badge status={worker.verification_status} />
                    </div>
                    <p className="text-warm-500 text-sm">{worker.locality}, {worker.city}</p>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {worker.skills.map((s) => (
                        <span key={s.skill} className="text-xs bg-warm-100 text-warm-600 px-2 py-0.5 rounded-full">
                          {getSkillIcon(s.skill)} {getSkillLabel(s.skill)}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-warm-400 text-xs">Submitted</p>
                    <p className="text-warm-700 text-sm font-medium">{formatDate(worker.registered_at)}</p>
                    <p className="text-saffron-600 text-xs mt-1 font-medium">Click to review →</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Worker Detail Modal */}
      <Modal
        open={!!selectedWorker}
        onClose={() => { setSelectedWorker(null); setShowRejectInput(false); setRejectReason(""); }}
        title="Verify Worker"
      >
        {selectedWorker && (
          <div className="space-y-5">
            {/* Profile */}
            <div className="flex items-start gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedWorker.photo_url}
                alt={selectedWorker.name}
                className="w-20 h-24 rounded-xl object-cover bg-warm-100"
              />
              <div className="flex-1">
                <h3 className="font-display text-xl font-bold text-warm-900">{selectedWorker.name}</h3>
                <p className="text-warm-500 text-sm mt-0.5">
                  {calculateAge(selectedWorker.dob)} yrs • {selectedWorker.gender} • {selectedWorker.locality}
                </p>
                <p className="text-warm-400 text-sm mt-1">📞 +91 {selectedWorker.phone}</p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {selectedWorker.skills.map((s) => (
                    <span key={s.skill} className="text-xs bg-saffron-50 text-saffron-700 px-2 py-0.5 rounded-full">
                      {getSkillIcon(s.skill)} {getSkillLabel(s.skill)} ({s.experience_years}y)
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Aadhaar documents */}
            <div>
              <h4 className="font-semibold text-warm-800 text-sm mb-3">Aadhaar Documents</h4>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-warm-500 mb-1">Front Side</p>
                  {selectedWorker.aadhaar_front_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={selectedWorker.aadhaar_front_url}
                      alt="Aadhaar Front"
                      className="w-full h-28 object-cover rounded-xl border border-warm-200 bg-warm-50"
                    />
                  ) : (
                    <div className="w-full h-28 rounded-xl border-2 border-dashed border-warm-200 bg-warm-50 flex items-center justify-center text-warm-400 text-sm">
                      Not uploaded
                    </div>
                  )}
                </div>
                <div>
                  <p className="text-xs text-warm-500 mb-1">Back Side</p>
                  {selectedWorker.aadhaar_back_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={selectedWorker.aadhaar_back_url}
                      alt="Aadhaar Back"
                      className="w-full h-28 object-cover rounded-xl border border-warm-200 bg-warm-50"
                    />
                  ) : (
                    <div className="w-full h-28 rounded-xl border-2 border-dashed border-warm-200 bg-warm-50 flex items-center justify-center text-warm-400 text-sm">
                      Not uploaded
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Emergency contacts */}
            <div className="bg-warm-50 rounded-xl p-3">
              <p className="text-xs text-warm-500 mb-1">Emergency Contact</p>
              {selectedWorker.emergency_contacts.map((c) => (
                <p key={c} className="text-warm-700 font-mono text-sm">{c}</p>
              ))}
            </div>

            {/* Reject reason input */}
            {showRejectInput && (
              <Input
                label="Rejection Reason"
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="e.g. Aadhaar image is blurry, please resubmit"
              />
            )}

            {/* Action buttons */}
            <div className="flex gap-3 pt-2">
              <Button
                onClick={() => handleReject(selectedWorker)}
                loading={isActioning && !!rejectReason}
                variant="danger"
                className="flex-1"
              >
                {showRejectInput ? "Confirm Reject" : "✕ Reject"}
              </Button>
              <Button
                onClick={() => handleApprove(selectedWorker)}
                loading={isActioning && !rejectReason}
                variant="secondary"
                className="flex-1"
              >
                ✓ Approve & Issue ID
              </Button>
            </div>

            <p className="text-warm-400 text-xs text-center">
              {/* BACKEND NOTE: Approve triggers ReportLab PDF generation + Cloudinary upload */}
              Approving will generate a digital ID card and notify the worker via SMS
            </p>
          </div>
        )}
      </Modal>
    </AdminLayout>
  );
}
