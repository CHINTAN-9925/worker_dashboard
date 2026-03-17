"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { Button, Input, OTPInput } from "@/components/ui";

export default function WorkerLoginPage() {
  const router = useRouter();
  const { sendOTP, verifyOTP, isLoading } = useAuth();
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [language, setLanguage] = useState("en");

  async function handleSendOTP() {
    if (phone.length !== 10) {
      setError("Please enter a valid 10-digit mobile number");
      return;
    }
    setError("");
    await sendOTP(phone);
    setStep("otp");
  }

  async function handleVerifyOTP() {
    if (otp.length !== 4) {
      setError("Please enter the 4-digit OTP");
      return;
    }
    setError("");
    const success = await verifyOTP(otp);
    if (success) {
      router.push("/worker/dashboard");
    } else {
      setError("Incorrect OTP. Please try again.");
      setOtp("");
    }
  }

  const labels = {
    en: {
      title: "Welcome back",
      sub: "Login to your SevakID account",
      phonePlaceholder: "Your 10-digit mobile number",
      sendOtp: "Send OTP",
      otpTitle: "Enter OTP",
      otpSub: "We sent a code to",
      verify: "Verify & Login",
      newUser: "New user?",
      register: "Register here",
      change: "Change number",
      hint: "Demo: use OTP 1234",
    },
    hi: {
      title: "वापस स्वागत है",
      sub: "अपने SevakID खाते में लॉगिन करें",
      phonePlaceholder: "आपका 10 अंक का मोबाइल नंबर",
      sendOtp: "OTP भेजें",
      otpTitle: "OTP दर्ज करें",
      otpSub: "हमने कोड भेजा",
      verify: "सत्यापित करें और लॉगिन करें",
      newUser: "नए उपयोगकर्ता?",
      register: "यहाँ पंजीकरण करें",
      change: "नंबर बदलें",
      hint: "डेमो: OTP 1234 उपयोग करें",
    },
    gu: {
      title: "પાછા આવ્યા",
      sub: "તમારા SevakID ખાતામાં લૉગિન કરો",
      phonePlaceholder: "તમારો 10 અંકનો મોબાઇલ નંબર",
      sendOtp: "OTP મોકલો",
      otpTitle: "OTP દાખલ કરો",
      otpSub: "અમે કોડ મોકલ્યો",
      verify: "ચકાસો અને લૉગિન કરો",
      newUser: "નવા વપરાશકર્તા?",
      register: "અહીં નોંધણી કરો",
      change: "નંબર બદલો",
      hint: "ડેમો: OTP 1234 વાપરો",
    },
  };
  const t = labels[language as keyof typeof labels];

  return (
    <div className="min-h-screen worker-bg flex flex-col max-w-md mx-auto">
      {/* Language selector */}
      <div className="flex justify-end gap-2 p-4">
        {[
          { code: "en", label: "EN" },
          { code: "hi", label: "हि" },
          { code: "gu", label: "ગુ" },
        ].map((lang) => (
          <button
            key={lang.code}
            onClick={() => setLanguage(lang.code)}
            className={`w-10 h-10 rounded-full text-sm font-medium transition-all ${
              language === lang.code
                ? "bg-saffron-500 text-white shadow"
                : "bg-white text-warm-600 border border-warm-200 hover:border-saffron-300"
            }`}
          >
            {lang.label}
          </button>
        ))}
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-8">
        {/* Logo */}
        <div className="w-20 h-20 rounded-3xl bg-saffron-500 flex items-center justify-center shadow-xl mb-6">
          <span className="text-white text-4xl">👩‍🍳</span>
        </div>

        <h1 className="font-display text-3xl font-bold text-warm-900 text-center mb-2">
          {t.title}
        </h1>
        <p className="text-warm-500 text-center mb-10">{t.sub}</p>

        {step === "phone" ? (
          <div className="w-full space-y-4">
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-warm-400 font-medium text-sm">
                +91
              </div>
              <input
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                placeholder={t.phonePlaceholder}
                className="w-full pl-14 pr-4 py-4 rounded-2xl border-2 border-warm-200 bg-white focus:outline-none focus:border-saffron-400 text-warm-900 text-lg placeholder:text-warm-300"
              />
            </div>

            {error && <p className="text-red-500 text-sm text-center">{error}</p>}

            <Button
              onClick={handleSendOTP}
              loading={isLoading}
              size="lg"
              className="w-full text-base py-4 rounded-2xl"
            >
              {t.sendOtp} →
            </Button>

            <p className="text-center text-warm-400 text-sm">
              {t.newUser}{" "}
              <Link href="/worker/register" className="text-saffron-500 font-medium hover:underline">
                {t.register}
              </Link>
            </p>

            {/* Demo hint */}
            <div className="bg-saffron-50 border border-saffron-200 rounded-xl p-3 text-center">
              <p className="text-saffron-700 text-xs">💡 {t.hint}</p>
              <p className="text-warm-400 text-xs mt-0.5">Enter any 10-digit number</p>
            </div>
          </div>
        ) : (
          <div className="w-full space-y-6">
            <div className="text-center">
              <p className="text-warm-600">
                {t.otpSub} <span className="font-semibold text-warm-900">+91 {phone}</span>
              </p>
            </div>

            <OTPInput value={otp} onChange={setOtp} />

            {error && <p className="text-red-500 text-sm text-center">{error}</p>}

            <Button
              onClick={handleVerifyOTP}
              loading={isLoading}
              size="lg"
              className="w-full text-base py-4 rounded-2xl"
            >
              {t.verify}
            </Button>

            <button
              onClick={() => { setStep("phone"); setOtp(""); setError(""); }}
              className="w-full text-warm-500 text-sm hover:text-warm-700 transition-colors"
            >
              ← {t.change}
            </button>

            <div className="bg-saffron-50 border border-saffron-200 rounded-xl p-3 text-center">
              <p className="text-saffron-700 text-xs font-medium">💡 {t.hint}</p>
            </div>
          </div>
        )}

        <div className="mt-8 pt-6 border-t border-warm-100 w-full text-center">
          <Link href="/" className="text-warm-400 text-sm hover:text-warm-600 transition-colors">
            ← Back to portal selection
          </Link>
        </div>
      </div>
    </div>
  );
}
