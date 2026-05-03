// ─── User & Auth ────────────────────────────────────────────────────────────
export type UserRole = "super_admin" | "school_admin" | "teacher";

export interface Profile {
  id: string;
  role: UserRole;
  school_id: string | null;
  name: string;
  is_active: boolean;
  created_at: string;
}

// ─── School ──────────────────────────────────────────────────────────────────
export type LicenceStatus = "active" | "expiring_soon" | "expired" | "suspended";

export interface School {
  id: string;
  name: string;
  city: string;
  state: string;
  admin_email: string;
  plan: string;
  licence_start: string;
  licence_end: string;
  status: LicenceStatus;
  created_at: string;
}

// ─── Persona ─────────────────────────────────────────────────────────────────
export type PersonaStatus = "active" | "inactive";

export interface Persona {
  id: string;
  name: string;
  era: string;
  description: string;
  portrait_url: string | null;
  status: PersonaStatus;
  voice_id: string;
  created_at: string;
  updated_at: string;
}

// ─── Session ─────────────────────────────────────────────────────────────────
export type SessionStatus = "active" | "ended";
export type MessageRole = "persona" | "student";

export interface Session {
  id: string;
  school_id: string;
  teacher_id: string;
  persona_id: string;
  brief: string;
  status: SessionStatus;
  started_at: string;
  ended_at: string | null;
  questions_count: number;
}

export interface SessionMessage {
  id: string;
  session_id: string;
  role: MessageRole;
  content: string;
  created_at: string;
}

// ─── Payment ─────────────────────────────────────────────────────────────────
export type PaymentStatus = "captured" | "failed" | "pending";

export interface Payment {
  id: string;
  school_id: string;
  amount: number;
  razorpay_payment_id: string | null;
  status: PaymentStatus;
  created_at: string;
}

// ─── API Response Wrappers ────────────────────────────────────────────────────
export interface ApiSuccess<T> {
  success: true;
  data: T;
}

export interface ApiError {
  success: false;
  error: string;
  code?: string;
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError;