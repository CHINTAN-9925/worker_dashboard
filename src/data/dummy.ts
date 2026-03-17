import type {
  Worker,
  Employer,
  Engagement,
  WageRecord,
  Review,
  SOSAlert,
  MatchResult,
  LocalityStats,
  GovtDashboardStats,
} from "@/types";

// ─── Workers Dummy Data ────────────────────────────────────────────────────────

export const DUMMY_WORKERS: Worker[] = [
  {
    _id: "w001",
    phone: "9876543210",
    name: "Kamla Devi",
    photo_url: "https://api.dicebear.com/7.x/personas/svg?seed=Kamla&backgroundColor=ffefd4",
    aadhaar_front_url: "https://api.dicebear.com/7.x/shapes/svg?seed=aadhaar1",
    aadhaar_back_url: "https://api.dicebear.com/7.x/shapes/svg?seed=aadhaar2",
    dob: "1982-04-15",
    gender: "female",
    address: "12, Ramnagar Society, Adajan",
    locality: "Adajan",
    city: "Surat",
    lat: 21.2112,
    lng: 72.8234,
    preferred_language: "hi",
    skills: [
      { skill: "cooking", experience_years: 8, certified: false },
      { skill: "cleaning", experience_years: 10, certified: false },
    ],
    emergency_contacts: ["+919876543211"],
    verification_status: "verified",
    verified_at: "2025-03-10",
    digital_id_url: "/id-card-sample.pdf",
    qr_code_value: "sevakid:worker:w001",
    welfare_score: 82,
    avg_rating: 4.6,
    total_reviews: 12,
    is_active: true,
    registered_at: "2025-01-15",
  },
  {
    _id: "w002",
    phone: "9876543220",
    name: "Sunita Patel",
    photo_url: "https://api.dicebear.com/7.x/personas/svg?seed=Sunita&backgroundColor=d7f5ef",
    dob: "1990-08-22",
    gender: "female",
    address: "5, Shantiniketan Apt, Vesu",
    locality: "Vesu",
    city: "Surat",
    preferred_language: "gu",
    skills: [
      { skill: "childcare", experience_years: 5, certified: false },
      { skill: "cooking", experience_years: 3, certified: false },
    ],
    emergency_contacts: ["+919876543222"],
    verification_status: "verified",
    verified_at: "2025-02-18",
    welfare_score: 75,
    avg_rating: 4.8,
    total_reviews: 8,
    is_active: true,
    registered_at: "2025-01-20",
  },
  {
    _id: "w003",
    phone: "9876543230",
    name: "Meena Sharma",
    photo_url: "https://api.dicebear.com/7.x/personas/svg?seed=Meena&backgroundColor=ffd9a8",
    dob: "1978-12-03",
    gender: "female",
    address: "33B, Nana Varachha",
    locality: "Varachha",
    city: "Surat",
    preferred_language: "hi",
    skills: [
      { skill: "elderly_care", experience_years: 12, certified: false },
      { skill: "cleaning", experience_years: 12, certified: false },
    ],
    emergency_contacts: ["+919876543231"],
    verification_status: "pending",
    welfare_score: 61,
    avg_rating: 4.2,
    total_reviews: 6,
    is_active: true,
    registered_at: "2025-03-01",
  },
  {
    _id: "w004",
    phone: "9876543240",
    name: "Lata Desai",
    photo_url: "https://api.dicebear.com/7.x/personas/svg?seed=Lata&backgroundColor=b3ebdf",
    dob: "1995-05-17",
    gender: "female",
    address: "7, Katargam Society",
    locality: "Katargam",
    city: "Surat",
    preferred_language: "gu",
    skills: [
      { skill: "cooking", experience_years: 2, certified: false },
      { skill: "dishwashing", experience_years: 2, certified: false },
    ],
    emergency_contacts: ["+919876543241"],
    verification_status: "pending",
    welfare_score: 38,
    avg_rating: 0,
    total_reviews: 0,
    is_active: true,
    registered_at: "2025-03-15",
  },
  {
    _id: "w005",
    phone: "9876543250",
    name: "Rekha Yadav",
    photo_url: "https://api.dicebear.com/7.x/personas/svg?seed=Rekha&backgroundColor=ffefd4",
    dob: "1985-11-09",
    gender: "female",
    address: "Udhna Main Road, Udhna",
    locality: "Udhna",
    city: "Surat",
    preferred_language: "hi",
    skills: [
      { skill: "cleaning", experience_years: 6, certified: false },
      { skill: "laundry", experience_years: 6, certified: false },
    ],
    emergency_contacts: ["+919876543251"],
    verification_status: "verified",
    welfare_score: 68,
    avg_rating: 4.0,
    total_reviews: 4,
    is_active: true,
    registered_at: "2025-02-05",
  },
];

// Worker currently logged in (for Worker Portal)
export const CURRENT_WORKER = DUMMY_WORKERS[0];

// ─── Employers Dummy Data ──────────────────────────────────────────────────────

export const DUMMY_EMPLOYERS: Employer[] = [
  {
    _id: "e001",
    phone: "9898989898",
    name: "Ankit Shah",
    email: "ankit@example.com",
    address: "45, Palm Avenue, Vesu",
    locality: "Vesu",
    city: "Surat",
    lat: 21.16,
    lng: 72.78,
    verification_status: "verified",
    registered_at: "2025-02-01",
  },
  {
    _id: "e002",
    phone: "9876501234",
    name: "Priya Mehta",
    email: "priya.mehta@gmail.com",
    address: "12, Piplod Residency, Piplod",
    locality: "Piplod",
    city: "Surat",
    verification_status: "basic",
    registered_at: "2025-02-20",
  },
];

export const CURRENT_EMPLOYER = DUMMY_EMPLOYERS[0];

// ─── Engagements Dummy Data ────────────────────────────────────────────────────

export const DUMMY_ENGAGEMENTS: Engagement[] = [
  {
    _id: "eng001",
    worker_id: "w001",
    employer_id: "e001",
    worker: DUMMY_WORKERS[0],
    employer: DUMMY_EMPLOYERS[0],
    role: "Cook and House Help",
    start_date: "2025-01-20",
    end_date: null,
    wage_agreed: 8000,
    wage_type: "monthly",
    work_days: "Mon-Sat",
    work_hours: "9am-1pm",
    status: "active",
    created_at: "2025-01-20",
  },
  {
    _id: "eng002",
    worker_id: "w002",
    employer_id: "e001",
    worker: DUMMY_WORKERS[1],
    employer: DUMMY_EMPLOYERS[0],
    role: "Babysitter",
    start_date: "2024-08-01",
    end_date: "2025-01-01",
    wage_agreed: 7000,
    wage_type: "monthly",
    work_days: "Mon-Fri",
    work_hours: "8am-6pm",
    status: "completed",
    created_at: "2024-08-01",
  },
];

// ─── Wage Records Dummy Data ───────────────────────────────────────────────────

export const DUMMY_WAGE_RECORDS: WageRecord[] = [
  {
    _id: "wr001",
    engagement_id: "eng001",
    worker_id: "w001",
    employer_id: "e001",
    month: 3,
    year: 2025,
    amount_due: 8000,
    amount_paid: 8000,
    payment_date: "2025-03-05",
    days_delayed: 0,
    payment_mode: "UPI",
    upi_ref: "UPI123456",
    created_at: "2025-03-05",
  },
  {
    _id: "wr002",
    engagement_id: "eng001",
    worker_id: "w001",
    employer_id: "e001",
    month: 2,
    year: 2025,
    amount_due: 8000,
    amount_paid: 8000,
    payment_date: "2025-02-07",
    days_delayed: 2,
    payment_mode: "UPI",
    upi_ref: "UPI100234",
    created_at: "2025-02-07",
  },
  {
    _id: "wr003",
    engagement_id: "eng001",
    worker_id: "w001",
    employer_id: "e001",
    month: 1,
    year: 2025,
    amount_due: 8000,
    amount_paid: 7500,
    payment_date: "2025-01-12",
    days_delayed: 7,
    payment_mode: "Cash",
    created_at: "2025-01-12",
  },
];

// ─── Reviews Dummy Data ────────────────────────────────────────────────────────

export const DUMMY_REVIEWS: Review[] = [
  {
    _id: "rev001",
    engagement_id: "eng001",
    worker_id: "w001",
    employer_id: "e001",
    employer_name: "Ankit Shah",
    employer_locality: "Vesu",
    rating: 5,
    comment: "Very reliable and hardworking, excellent cooking. Never missed a day.",
    is_public: true,
    created_at: "2025-03-10",
  },
  {
    _id: "rev002",
    engagement_id: "eng002",
    worker_id: "w001",
    employer_id: "e002",
    employer_name: "Priya Mehta",
    employer_locality: "Piplod",
    rating: 4,
    comment: "Good worker, always on time. Would recommend.",
    is_public: true,
    created_at: "2024-12-15",
  },
];

// ─── SOS Alerts Dummy Data ─────────────────────────────────────────────────────

export const DUMMY_SOS_ALERTS: SOSAlert[] = [
  {
    _id: "sos001",
    worker_id: "w003",
    worker_name: "Meena Sharma",
    worker_phone: "9876543230",
    triggered_at: "2025-03-17T08:30:00Z",
    location: { lat: 21.213, lng: 72.831 },
    status: "open",
    sms_sent_to: ["+919876543231"],
    response_notes: "",
  },
  {
    _id: "sos002",
    worker_id: "w004",
    worker_name: "Lata Desai",
    worker_phone: "9876543240",
    triggered_at: "2025-03-15T14:10:00Z",
    location: { lat: 21.224, lng: 72.844 },
    status: "closed",
    sms_sent_to: ["+919876543241"],
    response_notes: "Worker confirmed safe, false alarm.",
    resolved_at: "2025-03-15T16:30:00Z",
  },
];

// ─── AI Match Results (for Employer Search) ────────────────────────────────────

export const DUMMY_MATCH_RESULTS: MatchResult[] = [
  { worker: DUMMY_WORKERS[0], match_score: 94, distance_km: 2.1 },
  { worker: DUMMY_WORKERS[1], match_score: 89, distance_km: 0.8 },
  { worker: DUMMY_WORKERS[4], match_score: 82, distance_km: 5.3 },
  { worker: DUMMY_WORKERS[2], match_score: 71, distance_km: 3.7 },
];

// ─── Locality Stats (Government Analytics) ────────────────────────────────────

export const DUMMY_LOCALITY_STATS: LocalityStats[] = [
  { locality: "Adajan", total_workers: 142, workers_at_risk: 8, avg_welfare_score: 78, avg_wage: 8200, lat: 21.212, lng: 72.823 },
  { locality: "Vesu", total_workers: 98, workers_at_risk: 4, avg_welfare_score: 81, avg_wage: 9100, lat: 21.16, lng: 72.78 },
  { locality: "Varachha", total_workers: 215, workers_at_risk: 31, avg_welfare_score: 52, avg_wage: 6800, lat: 21.225, lng: 72.862 },
  { locality: "Katargam", total_workers: 178, workers_at_risk: 42, avg_welfare_score: 44, avg_wage: 6200, lat: 21.224, lng: 72.844 },
  { locality: "Udhna", total_workers: 134, workers_at_risk: 23, avg_welfare_score: 58, avg_wage: 7000, lat: 21.183, lng: 72.848 },
  { locality: "Piplod", total_workers: 76, workers_at_risk: 3, avg_welfare_score: 85, avg_wage: 9500, lat: 21.146, lng: 72.781 },
  { locality: "Athwa", total_workers: 110, workers_at_risk: 12, avg_welfare_score: 69, avg_wage: 8000, lat: 21.19, lng: 72.832 },
];

// ─── Government Dashboard Stats ────────────────────────────────────────────────

export const DUMMY_GOVT_STATS: GovtDashboardStats = {
  total_registered: 953,
  total_verified: 721,
  active_engagements: 489,
  workers_at_risk: 123,
  sos_open: 2,
  registrations_today: 14,
};

// ─── Registration Trend (last 12 weeks) ───────────────────────────────────────

export const DUMMY_REGISTRATION_TREND = [
  { week: "Dec W1", registrations: 28 },
  { week: "Dec W2", registrations: 34 },
  { week: "Dec W3", registrations: 41 },
  { week: "Dec W4", registrations: 39 },
  { week: "Jan W1", registrations: 52 },
  { week: "Jan W2", registrations: 61 },
  { week: "Jan W3", registrations: 58 },
  { week: "Jan W4", registrations: 67 },
  { week: "Feb W1", registrations: 74 },
  { week: "Feb W2", registrations: 81 },
  { week: "Feb W3", registrations: 79 },
  { week: "Feb W4", registrations: 91 },
];

export const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export const SKILL_OPTIONS = [
  { value: "cooking", label: "Cooking", icon: "🍳" },
  { value: "cleaning", label: "Cleaning", icon: "🧹" },
  { value: "childcare", label: "Childcare", icon: "👶" },
  { value: "elderly_care", label: "Elderly Care", icon: "🧓" },
  { value: "laundry", label: "Laundry", icon: "👕" },
  { value: "dishwashing", label: "Dishwashing", icon: "🍽️" },
  { value: "driving", label: "Driving", icon: "🚗" },
  { value: "security", label: "Security", icon: "🛡️" },
];

export const SURAT_LOCALITIES = [
  "Adajan", "Vesu", "Varachha", "Katargam", "Udhna",
  "Piplod", "Athwa", "Sarthana", "Rander", "Althan",
  "Palanpur", "City Light", "Pal", "Uttran",
];
