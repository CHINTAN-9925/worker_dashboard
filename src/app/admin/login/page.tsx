"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { Button, Input } from "@/components/ui";

export default function AdminLoginPage() {
  const router = useRouter();
  const { loginWithEmail, isLoading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleLogin() {
    if (!email || !password) { setError("Please enter email and password"); return; }
    setError("");
    const success = await loginWithEmail(email, password, "admin");
    if (success) router.push("/admin/dashboard");
    else setError("Invalid credentials. Please try again.");
  }

  return (
    <div className="min-h-screen admin-bg flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-warm-900 flex items-center justify-center text-3xl mx-auto mb-4 shadow-lg">
            ⚙️
          </div>
          <h1 className="font-display text-2xl font-bold text-warm-900">Admin Login</h1>
          <p className="text-warm-500 text-sm mt-1">Platform administration portal</p>
        </div>

        <div className="space-y-4">
          <Input
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@sevakid.in"
          />
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <Button
            onClick={handleLogin}
            loading={isLoading}
            className="w-full bg-warm-900 hover:bg-warm-800"
            size="lg"
          >
            Login to Admin
          </Button>
        </div>

        {/* Demo credentials hint */}
        <div className="mt-5 p-3 bg-warm-50 border border-warm-200 rounded-xl">
          <p className="text-warm-600 text-xs font-medium mb-1">Demo Credentials:</p>
          <p className="text-warm-500 text-xs font-mono">Email: admin@sevakid.in</p>
          <p className="text-warm-500 text-xs font-mono">Password: admin123</p>
        </div>

        <div className="mt-6 text-center">
          <Link href="/" className="text-warm-400 text-sm hover:text-warm-600">← Portal selection</Link>
        </div>
      </div>
    </div>
  );
}
