"use client";

import { useEffect, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, Badge, Button, Modal, Input } from "@/components/ui";
import { adminAPI } from "@/lib/api";
import type { SOSAlert } from "@/types";

export default function AdminSOSPage() {
  const [alerts, setAlerts] = useState<SOSAlert[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedAlert, setSelectedAlert] = useState<SOSAlert | null>(null);
  const [notes, setNotes] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    adminAPI.getSosAlerts().then((data) => {
      setAlerts(data);
      setLoading(false);
    });
    // Poll every 15 seconds for new SOS alerts
    const interval = setInterval(() => {
      adminAPI.getSosAlerts().then(setAlerts);
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  async function handleUpdateStatus(alertId: string, status: "responded" | "closed") {
    setIsUpdating(true);
    try {
      await adminAPI.updateSosStatus(alertId, status, notes);
      setAlerts((prev) =>
        prev.map((a) =>
          a._id === alertId
            ? { ...a, status, response_notes: notes, ...(status === "closed" ? { resolved_at: new Date().toISOString() } : {}) }
            : a
        )
      );
      setSelectedAlert(null);
      setNotes("");
    } finally {
      setIsUpdating(false);
    }
  }

  const openAlerts = alerts.filter((a) => a.status === "open");
  const closedAlerts = alerts.filter((a) => a.status !== "open");

  return (
    <AdminLayout>
      <div className="max-w-3xl space-y-6 animate-fade-in">
        <div>
          <h1 className="font-display text-3xl font-bold text-warm-900">SOS Alert Monitor</h1>
          <p className="text-warm-500 mt-1">Live SOS alerts • Auto-refreshes every 15s</p>
        </div>

        {/* Open alerts banner */}
        {openAlerts.length > 0 && (
          <div className="bg-red-50 border-2 border-red-300 rounded-2xl p-4 flex items-center gap-3">
            <span className="text-3xl animate-pulse">🆘</span>
            <div>
              <p className="font-bold text-red-800">{openAlerts.length} OPEN SOS ALERT{openAlerts.length > 1 ? "S" : ""}</p>
              <p className="text-red-600 text-sm">Requires immediate attention</p>
            </div>
          </div>
        )}

        {loading ? (
          <div className="space-y-3">{[1,2].map(i => <div key={i} className="h-28 bg-warm-100 rounded-2xl animate-pulse" />)}</div>
        ) : (
          <>
            {/* Open */}
            <div>
              <h2 className="text-sm font-semibold text-warm-600 uppercase tracking-wider mb-3">
                Open ({openAlerts.length})
              </h2>
              {openAlerts.length === 0 ? (
                <Card className="text-center py-8">
                  <div className="text-3xl mb-2">✅</div>
                  <p className="text-warm-600 font-medium text-sm">No open alerts</p>
                </Card>
              ) : (
                <div className="space-y-3">
                  {openAlerts.map((alert) => (
                    <AlertCard key={alert._id} alert={alert} onAction={() => setSelectedAlert(alert)} />
                  ))}
                </div>
              )}
            </div>

            {/* Closed */}
            {closedAlerts.length > 0 && (
              <div>
                <h2 className="text-sm font-semibold text-warm-600 uppercase tracking-wider mb-3">
                  Resolved ({closedAlerts.length})
                </h2>
                <div className="space-y-3">
                  {closedAlerts.map((alert) => (
                    <AlertCard key={alert._id} alert={alert} onAction={() => setSelectedAlert(alert)} />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Alert Action Modal */}
      <Modal
        open={!!selectedAlert}
        onClose={() => { setSelectedAlert(null); setNotes(""); }}
        title="Manage SOS Alert"
      >
        {selectedAlert && (
          <div className="space-y-4">
            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">🆘</span>
                <div>
                  <p className="font-bold text-red-800">{selectedAlert.worker_name}</p>
                  <p className="text-red-600 text-sm font-mono">{selectedAlert.worker_phone}</p>
                </div>
              </div>
              <div className="space-y-1 text-sm">
                <div className="flex gap-2">
                  <span className="text-red-400">Triggered:</span>
                  <span className="text-red-700 font-medium">
                    {new Date(selectedAlert.triggered_at).toLocaleString("en-IN")}
                  </span>
                </div>
                {selectedAlert.location && (
                  <div className="flex gap-2">
                    <span className="text-red-400">Location:</span>
                    <a
                      href={`https://maps.google.com/?q=${selectedAlert.location.lat},${selectedAlert.location.lng}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-teal-600 hover:underline font-medium"
                    >
                      View on Maps →
                    </a>
                  </div>
                )}
                <div className="flex gap-2">
                  <span className="text-red-400">SMS sent to:</span>
                  <span className="text-red-700">{selectedAlert.sms_sent_to.join(", ")}</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-red-400">Status:</span>
                  <Badge status={selectedAlert.status} />
                </div>
              </div>
            </div>

            <Input
              label="Response Notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Contacted worker, confirmed safe"
            />

            <div className="flex gap-3">
              {selectedAlert.status === "open" && (
                <Button
                  onClick={() => handleUpdateStatus(selectedAlert._id, "responded")}
                  loading={isUpdating}
                  variant="outline"
                  className="flex-1"
                >
                  Mark Responded
                </Button>
              )}
              {selectedAlert.status !== "closed" && (
                <Button
                  onClick={() => handleUpdateStatus(selectedAlert._id, "closed")}
                  loading={isUpdating}
                  variant="secondary"
                  className="flex-1"
                >
                  Close Alert
                </Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </AdminLayout>
  );
}

function AlertCard({ alert, onAction }: { alert: SOSAlert; onAction: () => void }) {
  const isOpen = alert.status === "open";
  return (
    <Card className={`cursor-pointer hover:shadow-md transition-all ${isOpen ? "border-2 border-red-200 bg-red-50/30" : ""}`} onClick={onAction}>
      <div className="flex items-start gap-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0 ${isOpen ? "bg-red-100 animate-pulse" : "bg-warm-100"}`}>
          🆘
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-warm-900">{alert.worker_name}</span>
            <Badge status={alert.status} />
          </div>
          <p className="text-warm-500 text-xs font-mono mt-0.5">{alert.worker_phone}</p>
          <p className="text-warm-400 text-xs mt-1">
            {new Date(alert.triggered_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}
          </p>
          {alert.response_notes && (
            <p className="text-warm-500 text-xs mt-1 italic">{alert.response_notes}</p>
          )}
        </div>
        <div className="text-right flex-shrink-0">
          <p className="text-teal-600 text-xs font-medium hover:underline">
            {isOpen ? "Take Action →" : "View Details →"}
          </p>
        </div>
      </div>
    </Card>
  );
}
