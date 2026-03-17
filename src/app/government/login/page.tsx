"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { Button, Input } from "@/components/ui";

export default function GovtLoginPage() {
  const router = useRouter();
  const { loginWithEmail, isLoading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleLogin() {
    if (!email || !password) { setError("Please enter credentials"); return; }
    setError("");
    const success = await loginWithEmail(email, password, "government");
    if (success) router.push("/government/dashboard");
    else setError("Invalid credentials. Please try again.");
  }

  return (
    <div className="min-h-screen govt-bg flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center text-3xl mx-auto mb-4 shadow-lg">🏛️</div>
          <h1 className="font-display text-2xl font-bold text-warm-900">Government Portal</h1>
          <p className="text-warm-500 text-sm mt-1">Labour Ministry — Welfare Analytics</p>
        </div>

        <div className="space-y-4">
          <Input label="Official Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@gov.in" />
          <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <Button onClick={handleLogin} loading={isLoading} className="w-full bg-blue-600 hover:bg-blue-700" size="lg">
            Access Analytics Dashboard
          </Button>
        </div>

        <div className="mt-5 p-3 bg-blue-50 border border-blue-200 rounded-xl">
          <p className="text-blue-700 text-xs font-medium mb-1">Demo Credentials:</p>
          <p className="text-blue-600 text-xs font-mono">Email: govt@sevakid.in</p>
          <p className="text-blue-600 text-xs font-mono">Password: govt123</p>
        </div>

        <div className="mt-5 bg-warm-50 rounded-xl p-3">
          <p className="text-warm-600 text-xs">
            🔒 Read-only access. No PII is exposed in this portal. All data is aggregated.
          </p>
        </div>

        <div className="mt-6 text-center">
          <Link href="/" className="text-warm-400 text-sm hover:text-warm-600">← Portal selection</Link>
        </div>
      </div>
    </div>
  );
}
