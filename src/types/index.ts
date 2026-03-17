// ─── Worker Types ─────────────────────────────────────────────────────────────

export interface Skill {
  skill: string;
  experience_years: number;
  certified: boolean;
}

export interface Worker {
  _id: string;
  phone: string;
  name: string;
  photo_url: string;
  aadhaar_front_url?: string;
  aadhaar_back_url?: string;
  dob: string;
  gender: string;
  address: string;
  locality: string;
  city: string;
  lat?: number;
  lng?: number;
  preferred_language: string;
  skills: Skill[];
  emergency_contacts: string[];
  verification_status: "pending" | "verified" | "rejected";
  verified_at?: string;
  digital_id_url?: string;
  qr_code_value?: string;
  welfare_score: number;
  avg_rating: number;
  total_reviews: number;
  is_active: boolean;
  registered_at: string;
}

// ─── Employer Types ────────────────────────────────────────────────────────────

export interface Employer {
  _id: string;
  phone: string;
  name: string;
  email?: string;
  address: string;
  locality: string;
  city: string;
  lat?: number;
  lng?: number;
  verification_status: "basic" | "verified" | "unverified";
  registered_at: string;
}

// ─── Engagement Types ──────────────────────────────────────────────────────────

export interface Engagement {
  _id: string;
  worker_id: string;
  employer_id: string;
  worker?: Worker;
  employer?: Employer;
  role: string;
  start_date: string;
  end_date?: string | null;
  wage_agreed: number;
  wage_type: "monthly" | "daily" | "hourly";
  work_days: string;
  work_hours: string;
  status: "active" | "completed" | "terminated";
  termination_reason?: string | null;
  created_at: string;
}

// ─── Wage Record Types ─────────────────────────────────────────────────────────

export interface WageRecord {
  _id: string;
  engagement_id: string;
  worker_id: string;
  employer_id: string;
  month: number;
  year: number;
  amount_due: number;
  amount_paid: number;
  payment_date?: string;
  days_delayed: number;
  payment_mode: string;
  upi_ref?: string;
  slip_url?: string;
  created_at: string;
}

// ─── Review Types ──────────────────────────────────────────────────────────────

export interface Review {
  _id: string;
  engagement_id: string;
  worker_id: string;
  employer_id: string;
  employer_name?: string;
  employer_locality?: string;
  rating: number;
  comment: string;
  is_public: boolean;
  created_at: string;
}

// ─── SOS Alert Types ───────────────────────────────────────────────────────────

export interface SOSAlert {
  _id: string;
  worker_id: string;
  worker_name?: string;
  worker_phone?: string;
  triggered_at: string;
  location?: { lat: number; lng: number };
  status: "open" | "responded" | "closed";
  sms_sent_to: string[];
  response_notes?: string;
  resolved_at?: string | null;
}

// ─── Auth Types ────────────────────────────────────────────────────────────────

export interface AuthUser {
  uid: string;
  phone?: string;
  email?: string;
  role: "worker" | "employer" | "admin" | "government";
}

// ─── Match Result Types ────────────────────────────────────────────────────────

export interface MatchResult {
  worker: Worker;
  match_score: number;
  distance_km?: number;
}

// ─── Analytics Types ───────────────────────────────────────────────────────────

export interface LocalityStats {
  locality: string;
  total_workers: number;
  workers_at_risk: number;
  avg_welfare_score: number;
  avg_wage: number;
  lat: number;
  lng: number;
}

export interface GovtDashboardStats {
  total_registered: number;
  total_verified: number;
  active_engagements: number;
  workers_at_risk: number;
  sos_open: number;
  registrations_today: number;
}
