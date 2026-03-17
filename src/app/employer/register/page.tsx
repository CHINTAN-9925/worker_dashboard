"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button, Input, Select } from "@/components/ui";
import { employerAPI } from "@/lib/api";
import { SURAT_LOCALITIES } from "@/data/dummy";

export default function EmployerRegisterPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "", locality: "", city: "Surat" });

  function set(key: string, val: string) { setForm((p) => ({ ...p, [key]: val })); }

  async function handleSubmit() {
    setIsSubmitting(true);
    await employerAPI.register(form);
    router.push("/employer/dashboard");
  }

  return (
    <div className="min-h-screen employer-bg flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-teal-500 flex items-center justify-center text-3xl mx-auto mb-4 shadow-lg">🏠</div>
          <h1 className="font-display text-2xl font-bold text-warm-900">Register as Employer</h1>
          <p className="text-warm-500 text-sm mt-1">Find trusted, verified workers</p>
        </div>
        <div className="space-y-4">
          <Input label="Full Name" value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Your name" />
          <Input label="Email (optional)" type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="your@email.com" />
          <Input label="Mobile Number" type="tel" value={form.phone} onChange={(e) => set("phone", e.target.value.replace(/\D/g, ""))} placeholder="10-digit number" maxLength={10} />
          <Input label="Address" value={form.address} onChange={(e) => set("address", e.target.value)} placeholder="Your home address" />
          <Select label="Locality" value={form.locality} onChange={(e) => set("locality", e.target.value)} placeholder="Select locality" options={SURAT_LOCALITIES.map((l) => ({ value: l, label: l }))} />
          <Button onClick={handleSubmit} loading={isSubmitting} className="w-full" size="lg" variant="secondary">Create Account →</Button>
          <p className="text-center text-warm-500 text-sm">Already registered? <Link href="/employer/login" className="text-teal-600 font-medium hover:underline">Login</Link></p>
        </div>
      </div>
    </div>
  );
}
