"use client";

import { useState } from "react";
import WorkerLayout from "@/components/worker/WorkerLayout";
import { sosAPI } from "@/lib/api";
import { CURRENT_WORKER } from "@/data/dummy";

type SOSState = "idle" | "confirm" | "sending" | "sent";

export default function WorkerSOSPage() {
  const [sosState, setSOSState] = useState<SOSState>("idle");
  const [alertId, setAlertId] = useState<string>("");
  const [sentTo, setSentTo] = useState<string[]>([]);

  async function handleSOSTrigger() {
    setSOSState("sending");

    // Get location if available
    let location: { lat: number; lng: number } | undefined;
    try {
      const pos = await new Promise<GeolocationPosition>((res, rej) =>
        navigator.geolocation.getCurrentPosition(res, rej, { timeout: 3000 })
      );
      location = { lat: pos.coords.latitude, lng: pos.coords.longitude };
    } catch {
      location = { lat: CURRENT_WORKER.lat!, lng: CURRENT_WORKER.lng! };
    }

    /**
     * BACKEND: POST /api/sos/trigger
     * MSG91 SMS sent to emergency contacts
     * UNCOMMENT when backend is ready:
     * const result = await sosAPI.trigger(location);
     */
    const result = await sosAPI.trigger(location);

    setAlertId(result.alert_id);
    setSentTo(result.sms_sent_to);
    setSOSState("sent");
  }

  function handleReset() {
    setSOSState("idle");
    setAlertId("");
    setSentTo([]);
  }

  return (
    <WorkerLayout>
      <div className="min-h-[calc(100vh-180px)] flex flex-col animate-fade-in">

        {sosState === "idle" && (
          <>
            <div className="text-center mb-8 mt-4">
              <h1 className="font-display text-2xl font-bold text-warm-900 mb-2">
                Emergency SOS
              </h1>
              <p className="text-warm-500 text-sm">
                Instantly alert your emergency contacts
              </p>
            </div>

            {/* Big SOS button */}
            <div className="flex-1 flex flex-col items-center justify-center gap-8">
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-red-400 animate-ping opacity-30" style={{ transform: "scale(1.2)" }} />
                <div className="absolute inset-0 rounded-full bg-red-300 animate-pulse opacity-20" style={{ transform: "scale(1.4)" }} />
                <button
                  onClick={() => setSOSState("confirm")}
                  className="relative w-52 h-52 rounded-full bg-gradient-to-br from-red-500 to-red-600 shadow-2xl flex flex-col items-center justify-center gap-3 text-white active:scale-95 transition-transform hover:shadow-red-300 hover:shadow-xl"
                >
                  <span className="text-6xl">🆘</span>
                  <span className="text-xl font-bold tracking-widest">SOS</span>
                  <span className="text-red-200 text-xs">Tap to alert</span>
                </button>
              </div>

              <div className="text-center space-y-1">
                <p className="text-warm-600 text-sm font-medium">Your emergency contacts:</p>
                {CURRENT_WORKER.emergency_contacts.map((c) => (
                  <p key={c} className="text-warm-400 text-sm font-mono">{c}</p>
                ))}
                <p className="text-warm-400 text-xs mt-2">
                  Add contacts in Settings →
                </p>
              </div>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-2xl p-4 mb-4">
              <p className="text-red-800 text-sm font-medium">What happens when you press SOS:</p>
              <ul className="mt-2 space-y-1">
                {[
                  "Your location is shared with emergency contacts",
                  "SMS alert is sent immediately via MSG91",
                  "Alert is logged for admin review",
                ].map((item) => (
                  <li key={item} className="text-red-600 text-xs flex items-center gap-2">
                    <span>•</span> {item}
                  </li>
                ))}
              </ul>
              {/* MSG91 NOTE: SMS sent via backend /api/sos/trigger → MSG91 API */}
            </div>
          </>
        )}

        {sosState === "confirm" && (
          <div className="flex-1 flex flex-col items-center justify-center gap-6 text-center">
            <div className="w-24 h-24 rounded-full bg-red-100 flex items-center justify-center text-5xl">
              ⚠️
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-red-800 mb-2">
                Send SOS Alert?
              </h2>
              <p className="text-warm-600 text-sm max-w-xs mx-auto">
                This will immediately send an SMS to your emergency contacts with your location.
              </p>
            </div>

            <div className="flex gap-3 w-full max-w-xs">
              <button
                onClick={() => setSOSState("idle")}
                className="flex-1 py-4 rounded-2xl border-2 border-warm-200 bg-white text-warm-700 font-semibold text-lg hover:bg-warm-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSOSTrigger}
                className="flex-1 py-4 rounded-2xl bg-red-500 hover:bg-red-600 text-white font-bold text-lg shadow-lg active:scale-95 transition-all"
              >
                SEND SOS
              </button>
            </div>
          </div>
        )}

        {sosState === "sending" && (
          <div className="flex-1 flex flex-col items-center justify-center gap-6 text-center">
            <div className="w-24 h-24 rounded-full bg-saffron-100 flex items-center justify-center">
              <svg className="w-12 h-12 animate-spin text-saffron-500" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-warm-900 mb-2">Sending alert…</h2>
              <p className="text-warm-500 text-sm">Getting your location and sending SMS</p>
            </div>
          </div>
        )}

        {sosState === "sent" && (
          <div className="flex-1 flex flex-col items-center justify-center gap-6 text-center">
            <div className="w-28 h-28 rounded-full bg-teal-100 flex items-center justify-center text-6xl animate-bounce">
              ✅
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-teal-800 mb-2">Alert Sent!</h2>
              <p className="text-warm-600 text-sm max-w-xs mx-auto mb-4">
                SMS alert has been sent to your emergency contacts.
              </p>
              {/* MSG91 SMS DEMO NOTE */}
              <div className="bg-teal-50 border border-teal-200 rounded-xl p-4 text-left mb-4">
                <p className="text-teal-800 text-xs font-medium mb-1">📱 SMS sent to:</p>
                {sentTo.map((num) => (
                  <p key={num} className="text-teal-600 text-sm font-mono">{num}</p>
                ))}
                <p className="text-teal-500 text-xs mt-2">Alert ID: {alertId}</p>
                {/* DEMO: In production, actual MSG91 SMS would arrive on the registered phone */}
              </div>
            </div>

            <button
              onClick={handleReset}
              className="px-8 py-3 rounded-2xl border-2 border-warm-200 bg-white text-warm-700 font-medium hover:bg-warm-50 transition-colors"
            >
              ← Back
            </button>
          </div>
        )}
      </div>
    </WorkerLayout>
  );
}
