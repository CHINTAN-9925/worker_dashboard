"use client";

import { useEffect, useState } from "react";
import WorkerLayout from "@/components/worker/WorkerLayout";
import { Card } from "@/components/ui";
import { workersAPI } from "@/lib/api";
import { formatCurrency, getMonthName } from "@/lib/utils";
import type { WageRecord } from "@/types";

export default function WorkerWagesPage() {
  const [wages, setWages] = useState<WageRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    workersAPI.getMyWages().then((data) => {
      setWages(data);
      setLoading(false);
    });
  }, []);

  const totalEarned = wages.reduce((sum, w) => sum + w.amount_paid, 0);
  const totalPending = wages.reduce((sum, w) => sum + (w.amount_due - w.amount_paid), 0);

  if (loading) return (
    <WorkerLayout>
      <div className="space-y-4">
        {[1, 2, 3].map((i) => <div key={i} className="h-20 bg-warm-100 rounded-2xl animate-pulse" />)}
      </div>
    </WorkerLayout>
  );

  return (
    <WorkerLayout>
      <div className="space-y-4 animate-fade-in">
        <div>
          <h1 className="font-display text-2xl font-bold text-warm-900">My Wages</h1>
          <p className="text-warm-500 text-sm mt-1">Track all your payments</p>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="bg-teal-50 border-teal-100">
            <div className="text-xs text-teal-600 font-medium mb-1">Total Earned</div>
            <div className="font-display text-xl font-bold text-teal-800">
              {formatCurrency(totalEarned)}
            </div>
          </Card>
          <Card className={`${totalPending > 0 ? "bg-red-50 border-red-100" : "bg-warm-50"}`}>
            <div className={`text-xs font-medium mb-1 ${totalPending > 0 ? "text-red-600" : "text-warm-500"}`}>
              Pending
            </div>
            <div className={`font-display text-xl font-bold ${totalPending > 0 ? "text-red-800" : "text-warm-600"}`}>
              {formatCurrency(totalPending)}
            </div>
          </Card>
        </div>

        {/* Wage records */}
        <div className="space-y-3">
          {wages.length === 0 ? (
            <Card className="text-center py-10">
              <div className="text-4xl mb-3">💰</div>
              <p className="text-warm-600 font-medium">No wage records yet</p>
            </Card>
          ) : (
            wages.map((w) => <WageCard key={w._id} wage={w} />)
          )}
        </div>
      </div>
    </WorkerLayout>
  );
}

function WageCard({ wage }: { wage: WageRecord }) {
  const isPaid = wage.amount_paid >= wage.amount_due;
  const isLate = wage.days_delayed > 0;

  async function handleDownloadSlip() {
    /**
     * BACKEND: GET /api/wages/:id/slip
     * Returns salary slip PDF (ReportLab)
     * UNCOMMENT when backend is ready:
     * window.open(wage.slip_url, '_blank');
     */
    alert("DEMO: Salary slip PDF would open from backend");
  }

  return (
    <Card>
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-warm-900">
            {getMonthName(wage.month)} {wage.year}
          </h3>
          {wage.payment_date && (
            <p className="text-warm-400 text-xs mt-0.5">
              Paid on {new Date(wage.payment_date).toLocaleDateString("en-IN")}
            </p>
          )}
        </div>
        <div className="text-right">
          <div className={`text-sm font-bold ${isPaid ? "text-teal-600" : "text-red-600"}`}>
            {formatCurrency(wage.amount_paid)}
          </div>
          {!isPaid && (
            <div className="text-xs text-red-400">
              of {formatCurrency(wage.amount_due)}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
              isPaid
                ? "bg-teal-50 text-teal-700 border border-teal-200"
                : "bg-red-50 text-red-700 border border-red-200"
            }`}
          >
            {isPaid ? "✓ Paid" : "⚠ Partial"}
          </span>
          {isLate && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-saffron-50 text-saffron-700 border border-saffron-200">
              ⏰ {wage.days_delayed}d late
            </span>
          )}
          {wage.payment_mode && (
            <span className="text-warm-400 text-xs">{wage.payment_mode}</span>
          )}
        </div>
        <button
          onClick={handleDownloadSlip}
          className="text-xs text-teal-600 hover:text-teal-800 font-medium flex items-center gap-1 transition-colors"
        >
          📄 Slip
        </button>
      </div>
    </Card>
  );
}
