"use client";

import { useEffect, useState } from "react";
import EmployerLayout from "@/components/employer/EmployerLayout";
import { Card, Button, Modal, Select, Input, Badge } from "@/components/ui";
import { employerAPI } from "@/lib/api";
import { formatCurrency, getMonthName } from "@/lib/utils";
import { DUMMY_WAGE_RECORDS } from "@/data/dummy";
import type { Engagement } from "@/types";

export default function EmployerPaymentsPage() {
  const [engagements, setEngagements] = useState<Engagement[]>([]);
  const [showPayModal, setShowPayModal] = useState(false);
  const [isPaying, setIsPaying] = useState(false);
  const [paySuccess, setPaySuccess] = useState(false);
  const [payForm, setPayForm] = useState({
    engagement_id: "",
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
    amount_paid: "",
    payment_mode: "UPI",
    upi_ref: "",
  });

  useEffect(() => {
    employerAPI.getMyEngagements().then(setEngagements);
  }, []);

  const activeEngagements = engagements.filter((e) => e.status === "active");

  async function handleRecordPayment() {
    setIsPaying(true);
    try {
      /**
       * BACKEND: POST /api/wages
       * Records payment, generates salary slip PDF (ReportLab)
       * UNCOMMENT when backend is ready:
       * await employerAPI.recordPayment(payForm);
       */
      await employerAPI.recordPayment(payForm);
      setPaySuccess(true);
      setTimeout(() => {
        setShowPayModal(false);
        setPaySuccess(false);
      }, 2000);
    } finally {
      setIsPaying(false);
    }
  }

  const months = Array.from({ length: 12 }, (_, i) => ({
    value: String(i + 1),
    label: getMonthName(i + 1),
  }));

  const years = [2025, 2024].map((y) => ({ value: String(y), label: String(y) }));

  return (
    <EmployerLayout>
      <div className="max-w-3xl space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold text-warm-900">Payments</h1>
            <p className="text-warm-500 mt-1">Record wages and download salary slips</p>
          </div>
          <Button onClick={() => setShowPayModal(true)} variant="secondary">
            + Record Payment
          </Button>
        </div>

        {/* Summary cards */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="bg-teal-50 border-teal-100">
            <div className="text-xs text-teal-600 font-medium mb-1">Paid This Month</div>
            <div className="font-display text-2xl font-bold text-teal-800">
              {formatCurrency(DUMMY_WAGE_RECORDS.filter((w) => w.month === 3 && w.year === 2025).reduce((s, w) => s + w.amount_paid, 0))}
            </div>
          </Card>
          <Card>
            <div className="text-xs text-warm-500 font-medium mb-1">Total Workers</div>
            <div className="font-display text-2xl font-bold text-warm-900">{activeEngagements.length}</div>
          </Card>
          <Card className="bg-saffron-50 border-saffron-100">
            <div className="text-xs text-saffron-600 font-medium mb-1">Monthly Commitment</div>
            <div className="font-display text-2xl font-bold text-saffron-800">
              {formatCurrency(activeEngagements.reduce((s, e) => s + e.wage_agreed, 0))}
            </div>
          </Card>
        </div>

        {/* Payment history */}
        <div>
          <h2 className="font-display text-xl font-bold text-warm-900 mb-4">Payment History</h2>
          <div className="space-y-3">
            {DUMMY_WAGE_RECORDS.map((record) => {
              const eng = engagements.find((e) => e._id === record.engagement_id);
              const isPaid = record.amount_paid >= record.amount_due;
              return (
                <Card key={record._id} className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0 ${isPaid ? "bg-teal-50" : "bg-red-50"}`}>
                    {isPaid ? "✅" : "⚠️"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-warm-900 text-sm">
                        {eng?.worker?.name || "Worker"}
                      </span>
                      <span className="text-warm-400 text-xs">—</span>
                      <span className="text-warm-500 text-sm">
                        {getMonthName(record.month)} {record.year}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 mt-1">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${isPaid ? "bg-teal-50 text-teal-700 border-teal-200" : "bg-red-50 text-red-700 border-red-200"}`}>
                        {isPaid ? "✓ Paid" : "⚠ Partial"}
                      </span>
                      {record.days_delayed > 0 && (
                        <span className="text-xs text-saffron-600">{record.days_delayed}d late</span>
                      )}
                      <span className="text-warm-400 text-xs">{record.payment_mode}</span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="font-bold text-warm-900">{formatCurrency(record.amount_paid)}</div>
                    {!isPaid && (
                      <div className="text-red-400 text-xs">of {formatCurrency(record.amount_due)}</div>
                    )}
                    <button
                      onClick={() => alert("DEMO: Salary slip PDF from backend (ReportLab)")}
                      className="text-xs text-teal-600 hover:underline mt-1 font-medium"
                    >
                      📄 Slip
                    </button>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>

      {/* Record Payment Modal */}
      <Modal open={showPayModal} onClose={() => setShowPayModal(false)} title="Record Payment">
        {paySuccess ? (
          <div className="text-center py-8">
            <div className="text-5xl mb-4">✅</div>
            <p className="font-semibold text-teal-700 text-lg">Payment Recorded!</p>
            <p className="text-warm-500 text-sm mt-1">Salary slip generated</p>
          </div>
        ) : (
          <div className="space-y-4">
            <Select
              label="Worker"
              value={payForm.engagement_id}
              onChange={(e) => setPayForm((p) => ({ ...p, engagement_id: e.target.value }))}
              placeholder="Select worker"
              options={activeEngagements.map((e) => ({
                value: e._id,
                label: e.worker?.name || "Worker",
              }))}
            />
            <div className="grid grid-cols-2 gap-3">
              <Select
                label="Month"
                value={String(payForm.month)}
                onChange={(e) => setPayForm((p) => ({ ...p, month: Number(e.target.value) }))}
                options={months}
              />
              <Select
                label="Year"
                value={String(payForm.year)}
                onChange={(e) => setPayForm((p) => ({ ...p, year: Number(e.target.value) }))}
                options={years}
              />
            </div>
            <Input
              label="Amount Paid (₹)"
              type="number"
              value={payForm.amount_paid}
              onChange={(e) => setPayForm((p) => ({ ...p, amount_paid: e.target.value }))}
              placeholder="8000"
            />
            <Select
              label="Payment Mode"
              value={payForm.payment_mode}
              onChange={(e) => setPayForm((p) => ({ ...p, payment_mode: e.target.value }))}
              options={[
                { value: "UPI", label: "UPI" },
                { value: "Cash", label: "Cash" },
                { value: "Bank Transfer", label: "Bank Transfer" },
                { value: "Cheque", label: "Cheque" },
              ]}
            />
            {payForm.payment_mode === "UPI" && (
              <Input
                label="UPI Reference No."
                value={payForm.upi_ref}
                onChange={(e) => setPayForm((p) => ({ ...p, upi_ref: e.target.value }))}
                placeholder="UPI transaction ID"
              />
            )}
            <div className="bg-warm-50 rounded-xl p-3">
              <p className="text-warm-600 text-xs">
                {/* BACKEND NOTE: Salary slip PDF generated by ReportLab on Flask backend */}
                📄 A salary slip PDF will be generated automatically and sent to the worker.
              </p>
            </div>
            <Button
              onClick={handleRecordPayment}
              loading={isPaying}
              variant="secondary"
              className="w-full"
              size="lg"
            >
              Record Payment & Generate Slip
            </Button>
          </div>
        )}
      </Modal>
    </EmployerLayout>
  );
}
