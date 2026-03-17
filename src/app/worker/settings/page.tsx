"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import WorkerLayout from "@/components/worker/WorkerLayout";
import { Card, Button, Input } from "@/components/ui";
import { useAuth } from "@/lib/auth-context";
import { CURRENT_WORKER } from "@/data/dummy";

export default function WorkerSettingsPage() {
  const router = useRouter();
  const { logout } = useAuth();
  const [language, setLanguage] = useState("hi");
  const [emergencyContact, setEmergencyContact] = useState(CURRENT_WORKER.emergency_contacts[0] || "");
  const [saved, setSaved] = useState(false);

  function handleSave() {
    // BACKEND: PATCH /api/workers/me { preferred_language, emergency_contacts }
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function handleLogout() {
    logout();
    router.push("/worker/login");
  }

  return (
    <WorkerLayout>
      <div className="space-y-4 animate-fade-in">
        <div>
          <h1 className="font-display text-2xl font-bold text-warm-900">Settings</h1>
          <p className="text-warm-500 text-sm mt-1">Manage your preferences</p>
        </div>

        {/* Language */}
        <Card>
          <h3 className="font-semibold text-warm-800 mb-4">Language</h3>
          <div className="grid grid-cols-3 gap-2">
            {[
              { code: "en", label: "English" },
              { code: "hi", label: "हिंदी" },
              { code: "gu", label: "ગુજરાતી" },
            ].map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className={`py-3 rounded-xl text-sm font-medium border-2 transition-all ${
                  language === lang.code
                    ? "border-saffron-400 bg-saffron-50 text-saffron-800"
                    : "border-warm-200 text-warm-600 hover:border-warm-300"
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </Card>

        {/* Emergency Contact */}
        <Card>
          <h3 className="font-semibold text-warm-800 mb-4">Emergency Contact</h3>
          <Input
            label="Mobile Number"
            type="tel"
            value={emergencyContact}
            onChange={(e) => setEmergencyContact(e.target.value.replace(/\D/g, ""))}
            placeholder="+91 XXXXXXXXXX"
            maxLength={10}
          />
          <p className="text-warm-400 text-xs mt-2">This person will be alerted if you press SOS</p>
        </Card>

        <Button onClick={handleSave} className="w-full" variant={saved ? "secondary" : "primary"}>
          {saved ? "✓ Saved!" : "Save Changes"}
        </Button>

        {/* Account info */}
        <Card>
          <h3 className="font-semibold text-warm-800 mb-3">Account</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-warm-500">Name</span>
              <span className="text-warm-800 font-medium">{CURRENT_WORKER.name}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-warm-500">Phone</span>
              <span className="text-warm-800 font-mono">+91 {CURRENT_WORKER.phone}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-warm-500">Worker ID</span>
              <span className="text-warm-800 font-mono text-xs">SID-{CURRENT_WORKER._id.toUpperCase()}</span>
            </div>
          </div>
        </Card>

        {/* Privacy */}
        <Card>
          <h3 className="font-semibold text-warm-800 mb-3">Privacy & Data</h3>
          <p className="text-warm-500 text-sm">
            Your Aadhaar number is never shared with employers. Only your name, skills, and rating are visible.
          </p>
        </Card>

        <Button onClick={handleLogout} variant="outline" className="w-full text-red-500 border-red-200 hover:bg-red-50">
          🚪 Logout
        </Button>
      </div>
    </WorkerLayout>
  );
}
