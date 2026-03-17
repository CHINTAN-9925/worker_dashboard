"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { Button, Input, OTPInput } from "@/components/ui";

export default function EmployerLoginPage() {
  const router = useRouter();
  const { sendOTP, verifyOTP, isLoading } = useAuth();
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");

  async function handleSendOTP() {
    if (phone.length !== 10) { setError("Enter a valid 10-digit number"); return; }
    setError("");
    await sendOTP(phone);
    setStep("otp");
  }

  async function handleVerifyOTP() {
    if (otp.length !== 4) { setError("Enter the 4-digit OTP"); return; }
    setError("");
    const success = await verifyOTP(otp);
    if (success) router.push("/employer/dashboard");
    else { setError("Incorrect OTP. Try again."); setOtp(""); }
  }

  return (
    <div className="min-h-screen employer-bg flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-md p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-teal-500 flex items-center justify-center text-3xl mx-auto mb-4 shadow-lg">
            🏠
          </div>
          <h1 className="font-display text-2xl font-bold text-warm-900">Employer Login</h1>
          <p className="text-warm-500 text-sm mt-1">Find verified domestic workers</p>
        </div>

        {step === "phone" ? (
          <div className="space-y-4">
            <Input
              label="Mobile Number"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
              placeholder="10-digit number"
              maxLength={10}
            />
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <Button onClick={handleSendOTP} loading={isLoading} className="w-full" size="lg" variant="secondary">
              Send OTP →
            </Button>
            <p className="text-center text-warm-500 text-sm">
              New employer?{" "}
              <Link href="/employer/register" className="text-teal-600 font-medium hover:underline">Register here</Link>
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="text-center">
              <p className="text-warm-600 text-sm">OTP sent to <span className="font-semibold">+91 {phone}</span></p>
            </div>
            <OTPInput value={otp} onChange={setOtp} />
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            <Button onClick={handleVerifyOTP} loading={isLoading} className="w-full" size="lg" variant="secondary">
              Verify & Login
            </Button>
            <button onClick={() => { setStep("phone"); setOtp(""); setError(""); }} className="w-full text-warm-400 text-sm hover:text-warm-600">
              ← Change number
            </button>
          </div>
        )}

        <div className="mt-6 p-3 bg-teal-50 border border-teal-200 rounded-xl text-center">
          <p className="text-teal-700 text-xs">💡 Demo OTP: <span className="font-bold">1234</span></p>
        </div>

        <div className="mt-6 text-center">
          <Link href="/" className="text-warm-400 text-sm hover:text-warm-600">← Portal selection</Link>
        </div>
      </div>
    </div>
  );
}
