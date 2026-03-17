"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Input, Select } from "@/components/ui";
import { voiceAPI, workersAPI } from "@/lib/api";
import { SKILL_OPTIONS, SURAT_LOCALITIES } from "@/data/dummy";

type Step = 1 | 2 | 3;

interface FormData {
  name: string;
  dob: string;
  gender: string;
  phone: string;
  locality: string;
  city: string;
  preferred_language: string;
  skills: string[];
  photoFile: File | null;
  photoPreview: string;
  aadhaarFrontFile: File | null;
  aadhaarFrontPreview: string;
  aadhaarBackFile: File | null;
  aadhaarBackPreview: string;
  emergency_contact: string;
}

export default function WorkerRegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>(1);
  const [isRecording, setIsRecording] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [voiceHint, setVoiceHint] = useState("");

  const [form, setForm] = useState<FormData>({
    name: "",
    dob: "",
    gender: "",
    phone: "",
    locality: "",
    city: "Surat",
    preferred_language: "hi",
    skills: [],
    photoFile: null,
    photoPreview: "",
    aadhaarFrontFile: null,
    aadhaarFrontPreview: "",
    aadhaarBackFile: null,
    aadhaarBackPreview: "",
    emergency_contact: "",
  });

  function updateForm(key: keyof FormData, value: unknown) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function toggleSkill(skill: string) {
    setForm((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill],
    }));
  }

  async function handleVoiceInput() {
    /**
     * WHISPER API VOICE RECORDING
     * When backend is ready, this will:
     * 1. Record audio via MediaRecorder API
     * 2. Send blob to /api/voice/transcribe (OpenAI Whisper)
     * 3. Auto-fill form fields from transcription
     *
     * Real implementation:
     * const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
     * const recorder = new MediaRecorder(stream);
     * recorder.start();
     * ... collect chunks ...
     * const audioBlob = new Blob(chunks, { type: 'audio/webm' });
     * const transcribed = await voiceAPI.transcribe(audioBlob);
     */

    setIsRecording(true);
    setVoiceHint("🎙️ Listening... (demo: auto-filling form)");

    // DUMMY: simulate recording + Whisper API delay
    await new Promise((r) => setTimeout(r, 2000));
    const transcribed = await voiceAPI.transcribe(new Blob());

    setForm((prev) => ({
      ...prev,
      name: transcribed.name || prev.name,
      dob: transcribed.dob || prev.dob,
      locality: transcribed.locality || prev.locality,
      gender: transcribed.gender || prev.gender,
    }));

    setIsRecording(false);
    setVoiceHint("✅ Form filled from voice!");
    setTimeout(() => setVoiceHint(""), 3000);
  }

  function handleFileUpload(
    e: React.ChangeEvent<HTMLInputElement>,
    field: "photoFile" | "aadhaarFrontFile" | "aadhaarBackFile",
    previewField: "photoPreview" | "aadhaarFrontPreview" | "aadhaarBackPreview"
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      updateForm(field, file);
      updateForm(previewField, ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  }

  async function handleSubmit() {
    setIsSubmitting(true);
    try {
      // BACKEND: Upload photo and aadhaar to Cloudinary, then register
      // let photoUrl = '';
      // if (form.photoFile) photoUrl = await workersAPI.uploadPhoto(form.photoFile);
      // let aadhaarFrontUrl = '';
      // if (form.aadhaarFrontFile) aadhaarFrontUrl = await workersAPI.uploadAadhaar(form.aadhaarFrontFile, 'front');
      // let aadhaarBackUrl = '';
      // if (form.aadhaarBackFile) aadhaarBackUrl = await workersAPI.uploadAadhaar(form.aadhaarBackFile, 'back');
      // await workersAPI.register({ ...form, photoUrl, aadhaarFrontUrl, aadhaarBackUrl });

      await workersAPI.register(form);
      router.push("/worker/dashboard");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen worker-bg max-w-md mx-auto">
      {/* Header */}
      <div className="px-4 pt-6 pb-4">
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => step > 1 ? setStep((step - 1) as Step) : router.push("/worker/login")}
            className="w-8 h-8 rounded-full bg-white border border-warm-200 flex items-center justify-center text-warm-600 hover:bg-warm-50"
          >
            ←
          </button>
          <div className="flex-1">
            <div className="text-sm text-warm-500 mb-1">Step {step} of 3</div>
            <div className="h-2 bg-warm-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-saffron-500 rounded-full transition-all duration-500"
                style={{ width: `${(step / 3) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <h1 className="font-display text-2xl font-bold text-warm-900">
          {step === 1 && "Personal Details"}
          {step === 2 && "Skills & Photo"}
          {step === 3 && "Upload Documents"}
        </h1>
        <p className="text-warm-500 text-sm mt-1">
          {step === 1 && "Tell us about yourself — or use your voice!"}
          {step === 2 && "What services do you offer?"}
          {step === 3 && "Submit Aadhaar for verification"}
        </p>
      </div>

      <div className="px-4 pb-10">
        {/* STEP 1 */}
        {step === 1 && (
          <div className="space-y-4">
            {/* Voice Input Button */}
            <div className="bg-saffron-50 border-2 border-saffron-200 border-dashed rounded-2xl p-5 text-center">
              <button
                onClick={handleVoiceInput}
                disabled={isRecording}
                className={`w-16 h-16 rounded-full mx-auto flex items-center justify-center text-3xl mb-3 transition-all shadow-md ${
                  isRecording
                    ? "bg-red-500 animate-pulse scale-110"
                    : "bg-saffron-500 hover:bg-saffron-600 active:scale-95"
                }`}
              >
                🎙️
              </button>
              <p className="font-medium text-warm-800 text-sm">
                {isRecording ? "Recording..." : "Tap to fill by voice"}
              </p>
              <p className="text-warm-500 text-xs mt-1">
                {voiceHint || "Speak in Hindi or Gujarati"}
              </p>
              {/* WHISPER NOTE */}
              {/* BACKEND: Uses OpenAI Whisper API via Flask /api/voice/transcribe */}
            </div>

            <Input
              label="Full Name"
              value={form.name}
              onChange={(e) => updateForm("name", e.target.value)}
              placeholder="Your full name"
            />

            <Input
              label="Date of Birth"
              type="date"
              value={form.dob}
              onChange={(e) => updateForm("dob", e.target.value)}
            />

            <Select
              label="Gender"
              value={form.gender}
              onChange={(e) => updateForm("gender", e.target.value)}
              placeholder="Select gender"
              options={[
                { value: "female", label: "Female" },
                { value: "male", label: "Male" },
                { value: "other", label: "Other" },
              ]}
            />

            <Input
              label="Mobile Number"
              type="tel"
              value={form.phone}
              onChange={(e) => updateForm("phone", e.target.value.replace(/\D/g, ""))}
              placeholder="10-digit number"
              maxLength={10}
            />

            <Select
              label="Locality"
              value={form.locality}
              onChange={(e) => updateForm("locality", e.target.value)}
              placeholder="Select locality"
              options={SURAT_LOCALITIES.map((l) => ({ value: l, label: l }))}
            />

            <Select
              label="Preferred Language"
              value={form.preferred_language}
              onChange={(e) => updateForm("preferred_language", e.target.value)}
              options={[
                { value: "hi", label: "Hindi (हिंदी)" },
                { value: "gu", label: "Gujarati (ગુજરાતી)" },
                { value: "en", label: "English" },
              ]}
            />

            <Button onClick={() => setStep(2)} className="w-full" size="lg">
              Continue →
            </Button>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="space-y-6">
            {/* Photo Upload */}
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-3">Your Photo</label>
              <div className="flex items-center gap-4">
                {form.photoPreview ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={form.photoPreview}
                    alt="Preview"
                    className="w-20 h-20 rounded-2xl object-cover border-2 border-saffron-200"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-2xl bg-warm-100 border-2 border-dashed border-warm-200 flex items-center justify-center text-3xl text-warm-300">
                    📷
                  </div>
                )}
                <div>
                  <label className="btn-outline text-sm cursor-pointer">
                    {form.photoPreview ? "Change Photo" : "Upload Photo"}
                    <input
                      type="file"
                      accept="image/*"
                      capture="user"
                      className="hidden"
                      onChange={(e) => handleFileUpload(e, "photoFile", "photoPreview")}
                    />
                  </label>
                  {/* CLOUDINARY: Photo uploaded to Cloudinary when backend is ready */}
                  <p className="text-xs text-warm-400 mt-1">JPG or PNG, max 5MB</p>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-3">
                Skills <span className="text-warm-400 font-normal">(select all that apply)</span>
              </label>
              <div className="grid grid-cols-2 gap-3">
                {SKILL_OPTIONS.map((skill) => {
                  const selected = form.skills.includes(skill.value);
                  return (
                    <button
                      key={skill.value}
                      type="button"
                      onClick={() => toggleSkill(skill.value)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 transition-all text-left ${
                        selected
                          ? "border-saffron-400 bg-saffron-50 text-saffron-800"
                          : "border-warm-200 bg-white text-warm-700 hover:border-warm-300"
                      }`}
                    >
                      <span className="text-2xl">{skill.icon}</span>
                      <span className="text-sm font-medium">{skill.label}</span>
                      {selected && <span className="ml-auto text-saffron-500">✓</span>}
                    </button>
                  );
                })}
              </div>
            </div>

            <Input
              label="Emergency Contact (Mobile)"
              type="tel"
              value={form.emergency_contact}
              onChange={(e) => updateForm("emergency_contact", e.target.value.replace(/\D/g, ""))}
              placeholder="Trusted contact number"
              maxLength={10}
            />

            <Button onClick={() => setStep(3)} className="w-full" size="lg">
              Continue →
            </Button>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <p className="text-blue-800 text-sm font-medium">📋 Why we need Aadhaar</p>
              <p className="text-blue-600 text-xs mt-1">
                Your Aadhaar is only used for identity verification. We never share it with employers.
              </p>
            </div>

            {/* Aadhaar Front */}
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-3">
                Aadhaar Card — Front
              </label>
              <label className={`block w-full rounded-2xl border-2 border-dashed cursor-pointer transition-all ${form.aadhaarFrontPreview ? "border-teal-300 bg-teal-50" : "border-warm-200 bg-warm-50 hover:border-saffron-300 hover:bg-saffron-50"} p-6 text-center`}>
                {form.aadhaarFrontPreview ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={form.aadhaarFrontPreview} alt="Aadhaar Front" className="max-h-32 mx-auto rounded-lg" />
                ) : (
                  <>
                    <div className="text-4xl mb-2">📄</div>
                    <p className="text-warm-600 font-medium text-sm">Tap to upload front side</p>
                    <p className="text-warm-400 text-xs mt-1">Take a clear photo</p>
                  </>
                )}
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  className="hidden"
                  onChange={(e) => handleFileUpload(e, "aadhaarFrontFile", "aadhaarFrontPreview")}
                />
              </label>
              {/* CLOUDINARY: Aadhaar uploaded to Cloudinary when backend is ready */}
            </div>

            {/* Aadhaar Back */}
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-3">
                Aadhaar Card — Back
              </label>
              <label className={`block w-full rounded-2xl border-2 border-dashed cursor-pointer transition-all ${form.aadhaarBackPreview ? "border-teal-300 bg-teal-50" : "border-warm-200 bg-warm-50 hover:border-saffron-300 hover:bg-saffron-50"} p-6 text-center`}>
                {form.aadhaarBackPreview ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={form.aadhaarBackPreview} alt="Aadhaar Back" className="max-h-32 mx-auto rounded-lg" />
                ) : (
                  <>
                    <div className="text-4xl mb-2">📄</div>
                    <p className="text-warm-600 font-medium text-sm">Tap to upload back side</p>
                    <p className="text-warm-400 text-xs mt-1">Take a clear photo</p>
                  </>
                )}
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  className="hidden"
                  onChange={(e) => handleFileUpload(e, "aadhaarBackFile", "aadhaarBackPreview")}
                />
              </label>
            </div>

            <Button
              onClick={handleSubmit}
              loading={isSubmitting}
              className="w-full"
              size="lg"
            >
              Submit for Verification 🚀
            </Button>

            <p className="text-xs text-warm-400 text-center">
              Your documents are encrypted and stored securely.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
