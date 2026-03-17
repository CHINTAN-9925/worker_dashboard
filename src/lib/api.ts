/**
 * API Client for SevakID Backend
 *
 * BACKEND INTEGRATION:
 * When backend is ready, set NEXT_PUBLIC_API_URL in .env.local:
 *   NEXT_PUBLIC_API_URL=http://localhost:5000
 *
 * All functions below have the real API call commented out.
 * Uncomment the fetch calls and remove dummy data returns to connect to Flask.
 */

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

// Helper to get auth token from localStorage
// BACKEND: This will be Firebase ID token
function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("sevakid_token");
}

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getAuthToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${endpoint}`, { ...options, headers });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: "Unknown error" }));
    throw new Error(error.message || `HTTP ${res.status}`);
  }
  return res.json();
}

// ─── Auth API ──────────────────────────────────────────────────────────────────

export const authAPI = {
  /**
   * BACKEND: POST /api/auth/verify-token
   * Verifies Firebase ID token and returns user role + profile
   * Body: { idToken: string }
   */
  verifyToken: async (_idToken: string) => {
    // UNCOMMENT when backend is ready:
    // return apiRequest<{ role: string; profile: unknown }>('/api/auth/verify-token', {
    //   method: 'POST',
    //   body: JSON.stringify({ idToken }),
    // });

    // DUMMY: simulate token verification
    return { role: "worker", profile: null };
  },
};

// ─── Workers API ───────────────────────────────────────────────────────────────

export const workersAPI = {
  /**
   * BACKEND: GET /api/workers/me
   * Returns current worker's profile (requires auth token)
   */
  getMyProfile: async () => {
    // UNCOMMENT when backend is ready:
    // return apiRequest<Worker>('/api/workers/me');

    // DUMMY:
    const { CURRENT_WORKER } = await import("@/data/dummy");
    return CURRENT_WORKER;
  },

  /**
   * BACKEND: POST /api/workers/register
   * Body: { name, dob, gender, phone, skills, locality, city, preferred_language }
   */
  register: async (data: unknown) => {
    // UNCOMMENT when backend is ready:
    // return apiRequest<{ worker_id: string }>('/api/workers/register', {
    //   method: 'POST',
    //   body: JSON.stringify(data),
    // });

    console.log("DUMMY: register worker", data);
    return { worker_id: "w_new_001", success: true };
  },

  /**
   * BACKEND: POST /api/workers/upload-photo
   * Cloudinary direct upload - returns photo_url
   * CLOUDINARY: When service is ready, use Cloudinary upload widget or direct API
   */
  uploadPhoto: async (file: File) => {
    // CLOUDINARY UPLOAD - UNCOMMENT when Cloudinary is configured:
    // const formData = new FormData();
    // formData.append('file', file);
    // formData.append('upload_preset', process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET!);
    // const res = await fetch(
    //   `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
    //   { method: 'POST', body: formData }
    // );
    // const data = await res.json();
    // return data.secure_url;

    // DUMMY: Return a placeholder URL
    console.log("DUMMY: upload photo", file.name);
    return `https://api.dicebear.com/7.x/personas/svg?seed=${file.name}`;
  },

  /**
   * BACKEND: POST /api/workers/upload-aadhaar
   * Cloudinary upload for Aadhaar front/back
   */
  uploadAadhaar: async (file: File, _side: "front" | "back") => {
    // CLOUDINARY UPLOAD - UNCOMMENT when Cloudinary is configured:
    // const formData = new FormData();
    // formData.append('file', file);
    // formData.append('upload_preset', process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET!);
    // const res = await fetch(...);
    // return (await res.json()).secure_url;

    // DUMMY:
    console.log("DUMMY: upload aadhaar", file.name, _side);
    return `https://api.dicebear.com/7.x/shapes/svg?seed=${file.name}`;
  },

  /**
   * BACKEND: POST /api/workers/submit-verification
   * Submits Aadhaar docs for admin review
   */
  submitVerification: async (data: unknown) => {
    // UNCOMMENT when backend is ready:
    // return apiRequest<{ verification_id: string }>('/api/workers/submit-verification', {
    //   method: 'POST',
    //   body: JSON.stringify(data),
    // });
    console.log("DUMMY: submit verification", data);
    return { verification_id: "ver_001", status: "pending" };
  },

  /**
   * BACKEND: GET /api/workers/:id/id-card
   * Returns PDF URL for digital ID card
   */
  getIDCard: async (_workerId: string) => {
    // UNCOMMENT when backend is ready:
    // return apiRequest<{ pdf_url: string }>(`/api/workers/${workerId}/id-card`);
    return { pdf_url: "/id-card-sample.pdf", qr_value: "sevakid:worker:w001" };
  },

  /**
   * BACKEND: GET /api/workers/wages
   * Returns wage records for current worker
   */
  getMyWages: async () => {
    // UNCOMMENT when backend is ready:
    // return apiRequest<WageRecord[]>('/api/workers/wages');
    const { DUMMY_WAGE_RECORDS } = await import("@/data/dummy");
    return DUMMY_WAGE_RECORDS;
  },

  /**
   * BACKEND: GET /api/workers/engagements
   */
  getMyEngagements: async () => {
    // UNCOMMENT when backend is ready:
    // return apiRequest<Engagement[]>('/api/workers/engagements');
    const { DUMMY_ENGAGEMENTS } = await import("@/data/dummy");
    return DUMMY_ENGAGEMENTS.filter((e) => e.worker_id === "w001");
  },

  /**
   * BACKEND: GET /api/workers/reviews
   */
  getMyReviews: async () => {
    // UNCOMMENT when backend is ready:
    // return apiRequest<Review[]>('/api/workers/reviews');
    const { DUMMY_REVIEWS } = await import("@/data/dummy");
    return DUMMY_REVIEWS;
  },
};

// ─── SOS API ───────────────────────────────────────────────────────────────────

export const sosAPI = {
  /**
   * BACKEND: POST /api/sos/trigger
   * Sends SMS alert to emergency contacts via MSG91
   * Body: { lat, lng }
   *
   * MSG91 SMS SERVICE - UNCOMMENT when MSG91 is configured:
   * Backend will call MSG91 API to send SMS to emergency_contacts
   * MSG91_API_KEY and MSG91_SENDER_ID must be set in backend .env
   */
  trigger: async (location?: { lat: number; lng: number }) => {
    // UNCOMMENT when backend is ready:
    // return apiRequest<{ alert_id: string; sms_sent_to: string[] }>('/api/sos/trigger', {
    //   method: 'POST',
    //   body: JSON.stringify({ lat: location?.lat, lng: location?.lng }),
    // });

    // DUMMY: Simulate SOS trigger
    console.log("DUMMY: SOS triggered at", location);
    return {
      alert_id: "sos_new_001",
      sms_sent_to: ["+919876543211"],
      success: true,
    };
  },
};

// ─── Voice API ─────────────────────────────────────────────────────────────────

export const voiceAPI = {
  /**
   * BACKEND: POST /api/voice/transcribe
   * Uses OpenAI Whisper API for Hindi/Gujarati speech-to-text
   * OPENAI WHISPER - Backend handles this with Flask + OpenAI SDK
   *
   * UNCOMMENT when backend is ready:
   */
  transcribe: async (_audioBlob: Blob) => {
    // const formData = new FormData();
    // formData.append('audio', audioBlob, 'recording.webm');
    // const res = await fetch(`${API_BASE}/api/voice/transcribe`, {
    //   method: 'POST',
    //   headers: { Authorization: `Bearer ${getAuthToken()}` },
    //   body: formData,
    // });
    // return (await res.json()) as { name?: string; dob?: string; locality?: string };

    // DUMMY: Return pre-filled form data
    console.log("DUMMY: voice transcribe - returning hardcoded demo data");
    return {
      name: "Kamla Devi",
      dob: "1982-04-15",
      locality: "Adajan",
      gender: "female",
    };
  },
};

// ─── Employer API ──────────────────────────────────────────────────────────────

export const employerAPI = {
  getMyProfile: async () => {
    // UNCOMMENT: return apiRequest<Employer>('/api/employers/me');
    const { CURRENT_EMPLOYER } = await import("@/data/dummy");
    return CURRENT_EMPLOYER;
  },

  register: async (data: unknown) => {
    // UNCOMMENT: return apiRequest('/api/employers/register', { method: 'POST', body: JSON.stringify(data) });
    console.log("DUMMY: register employer", data);
    return { employer_id: "e_new_001", success: true };
  },

  /**
   * BACKEND: POST /api/match
   * Sentence Transformers AI matching engine
   * Body: { skill, locality, city, max_budget, max_distance_km }
   */
  searchWorkers: async (params: {
    skill: string;
    locality: string;
    city: string;
    max_budget?: number;
    max_distance_km?: number;
  }) => {
    // UNCOMMENT when backend is ready:
    // return apiRequest<MatchResult[]>('/api/match', {
    //   method: 'POST',
    //   body: JSON.stringify(params),
    // });

    // DUMMY: Return filtered match results
    const { DUMMY_MATCH_RESULTS } = await import("@/data/dummy");
    console.log("DUMMY: match workers with params", params);
    // Simulate brief loading delay
    await new Promise((r) => setTimeout(r, 1200));
    return DUMMY_MATCH_RESULTS.filter(
      (r) => !params.max_budget || r.worker.skills.length > 0
    );
  },

  getMyEngagements: async () => {
    // UNCOMMENT: return apiRequest<Engagement[]>('/api/employers/engagements');
    const { DUMMY_ENGAGEMENTS } = await import("@/data/dummy");
    return DUMMY_ENGAGEMENTS.filter((e) => e.employer_id === "e001");
  },

  hireWorker: async (data: unknown) => {
    // UNCOMMENT: return apiRequest('/api/engagements', { method: 'POST', body: JSON.stringify(data) });
    console.log("DUMMY: hire worker", data);
    return { engagement_id: "eng_new_001", success: true };
  },

  recordPayment: async (data: unknown) => {
    // UNCOMMENT: return apiRequest('/api/wages', { method: 'POST', body: JSON.stringify(data) });
    console.log("DUMMY: record payment", data);
    return { wage_record_id: "wr_new_001", success: true };
  },
};

// ─── Admin API ─────────────────────────────────────────────────────────────────

export const adminAPI = {
  getDashboardStats: async () => {
    // UNCOMMENT: return apiRequest('/api/admin/stats');
    const { DUMMY_WORKERS, DUMMY_SOS_ALERTS } = await import("@/data/dummy");
    return {
      total_workers: DUMMY_WORKERS.length,
      pending_verifications: DUMMY_WORKERS.filter(
        (w) => w.verification_status === "pending"
      ).length,
      open_sos: DUMMY_SOS_ALERTS.filter((s) => s.status === "open").length,
      registrations_today: 3,
    };
  },

  getPendingVerifications: async () => {
    // UNCOMMENT: return apiRequest('/api/admin/verifications?status=pending');
    const { DUMMY_WORKERS } = await import("@/data/dummy");
    return DUMMY_WORKERS.filter((w) => w.verification_status === "pending");
  },

  getAllWorkers: async () => {
    // UNCOMMENT: return apiRequest('/api/admin/workers');
    const { DUMMY_WORKERS } = await import("@/data/dummy");
    return DUMMY_WORKERS;
  },

  approveWorker: async (workerId: string) => {
    // UNCOMMENT: return apiRequest(`/api/admin/workers/${workerId}/approve`, { method: 'POST' });
    console.log("DUMMY: approve worker", workerId);
    return { success: true };
  },

  rejectWorker: async (workerId: string, reason: string) => {
    // UNCOMMENT: return apiRequest(`/api/admin/workers/${workerId}/reject`, {
    //   method: 'POST', body: JSON.stringify({ reason })
    // });
    console.log("DUMMY: reject worker", workerId, reason);
    return { success: true };
  },

  getSosAlerts: async () => {
    // UNCOMMENT: return apiRequest('/api/admin/sos-alerts');
    const { DUMMY_SOS_ALERTS } = await import("@/data/dummy");
    return DUMMY_SOS_ALERTS;
  },

  updateSosStatus: async (
    sosId: string,
    status: "responded" | "closed",
    notes?: string
  ) => {
    // UNCOMMENT: return apiRequest(`/api/sos/${sosId}/status`, {
    //   method: 'PATCH', body: JSON.stringify({ status, notes })
    // });
    console.log("DUMMY: update SOS status", sosId, status, notes);
    return { success: true };
  },
};

// ─── Government Analytics API ──────────────────────────────────────────────────

export const govtAPI = {
  getDashboardStats: async () => {
    // UNCOMMENT: return apiRequest('/api/analytics/overview');
    const { DUMMY_GOVT_STATS } = await import("@/data/dummy");
    return DUMMY_GOVT_STATS;
  },

  getLocalityStats: async () => {
    // UNCOMMENT: return apiRequest('/api/analytics/localities');
    const { DUMMY_LOCALITY_STATS } = await import("@/data/dummy");
    return DUMMY_LOCALITY_STATS;
  },

  getRegistrationTrend: async () => {
    // UNCOMMENT: return apiRequest('/api/analytics/registration-trend');
    const { DUMMY_REGISTRATION_TREND } = await import("@/data/dummy");
    return DUMMY_REGISTRATION_TREND;
  },
};
