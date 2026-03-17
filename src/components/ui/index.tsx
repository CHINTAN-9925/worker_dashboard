"use client";

import React from "react";
import { cn } from "@/lib/utils";

// ─── Button ───────────────────────────────────────────────────────────────────

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  const variants = {
    primary: "bg-saffron-500 hover:bg-saffron-600 text-white shadow-sm",
    secondary: "bg-teal-500 hover:bg-teal-600 text-white shadow-sm",
    outline: "border border-warm-200 hover:border-warm-300 bg-white hover:bg-warm-50 text-warm-700",
    ghost: "hover:bg-warm-100 text-warm-600 hover:text-warm-800",
    danger: "bg-red-500 hover:bg-red-600 text-white shadow-sm",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm rounded-lg",
    md: "px-5 py-2.5 text-sm rounded-xl",
    lg: "px-7 py-3.5 text-base rounded-xl",
  };

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 font-medium transition-all active:scale-95",
        "disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100",
        variants[variant],
        sizes[size],
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {children}
    </button>
  );
}

// ─── Input ────────────────────────────────────────────────────────────────────

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export function Input({ label, error, icon, className, id, ...props }: InputProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-warm-700 mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-warm-400">{icon}</div>
        )}
        <input
          id={inputId}
          className={cn(
            "w-full px-4 py-3 rounded-xl border bg-white",
            "focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent",
            "placeholder:text-warm-400 text-warm-900 text-sm transition-all",
            error ? "border-red-300 focus:ring-red-400" : "border-warm-200",
            icon ? "pl-10" : "",
            className
          )}
          {...props}
        />
      </div>
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

// ─── Select ───────────────────────────────────────────────────────────────────

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
  placeholder?: string;
}

export function Select({ label, error, options, placeholder, className, id, ...props }: SelectProps) {
  const selectId = id || label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={selectId} className="block text-sm font-medium text-warm-700 mb-1.5">
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={cn(
          "w-full px-4 py-3 rounded-xl border bg-white",
          "focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent",
          "text-warm-900 text-sm transition-all appearance-none cursor-pointer",
          error ? "border-red-300" : "border-warm-200",
          className
        )}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

// ─── Badge ────────────────────────────────────────────────────────────────────

interface BadgeProps {
  status: "verified" | "pending" | "rejected" | "active" | "completed" | "terminated" | "open" | "closed" | "responded" | string;
  className?: string;
}

export function Badge({ status, className }: BadgeProps) {
  const styles: Record<string, string> = {
    verified: "bg-teal-50 text-teal-700 border-teal-200",
    pending: "bg-saffron-50 text-saffron-700 border-saffron-200",
    rejected: "bg-red-50 text-red-700 border-red-200",
    active: "bg-teal-50 text-teal-700 border-teal-200",
    completed: "bg-warm-100 text-warm-600 border-warm-200",
    terminated: "bg-red-50 text-red-600 border-red-200",
    open: "bg-red-50 text-red-700 border-red-200",
    responded: "bg-saffron-50 text-saffron-700 border-saffron-200",
    closed: "bg-warm-100 text-warm-600 border-warm-200",
  };

  const icons: Record<string, string> = {
    verified: "✓",
    pending: "⏳",
    rejected: "✗",
    active: "●",
    completed: "✓",
    terminated: "●",
    open: "!",
    responded: "→",
    closed: "✓",
  };

  const style = styles[status] || "bg-warm-100 text-warm-600 border-warm-200";
  const icon = icons[status] || "●";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border",
        style,
        className
      )}
    >
      <span className="text-xs leading-none">{icon}</span>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

// ─── Card ─────────────────────────────────────────────────────────────────────

export function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("bg-white rounded-2xl shadow-sm border border-warm-100 p-6", className)}>
      {children}
    </div>
  );
}

// ─── Star Rating ──────────────────────────────────────────────────────────────

export function StarRating({
  rating,
  interactive = false,
  onChange,
  size = "md",
}: {
  rating: number;
  interactive?: boolean;
  onChange?: (r: number) => void;
  size?: "sm" | "md" | "lg";
}) {
  const sizeClass = { sm: "text-sm", md: "text-lg", lg: "text-2xl" }[size];

  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => interactive && onChange?.(star)}
          className={cn(
            sizeClass,
            "transition-transform",
            interactive ? "cursor-pointer hover:scale-110" : "cursor-default",
            star <= rating ? "text-saffron-400" : "text-warm-200"
          )}
          disabled={!interactive}
        >
          ★
        </button>
      ))}
    </div>
  );
}

// ─── Welfare Score Gauge ──────────────────────────────────────────────────────

export function WelfareGauge({ score, size = 80 }: { score: number; size?: number }) {
  const radius = (size - 12) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;
  const color = score >= 75 ? "#2da394" : score >= 50 ? "#ff9236" : "#ef4444";
  const label = score >= 75 ? "Good" : score >= 50 ? "Moderate" : "At Risk";

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e5ded5"
          strokeWidth="6"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - progress}
          className="welfare-gauge"
        />
      </svg>
      <div className="absolute text-center">
        <div className="text-lg font-bold text-warm-900" style={{ fontSize: size * 0.2 }}>
          {score}
        </div>
        <div className="text-warm-500" style={{ fontSize: size * 0.12 }}>
          {label}
        </div>
      </div>
    </div>
  );
}

// ─── Loading Spinner ──────────────────────────────────────────────────────────

export function Spinner({ className }: { className?: string }) {
  return (
    <svg
      className={cn("animate-spin text-teal-500", className)}
      viewBox="0 0 24 24"
      fill="none"
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  );
}

// ─── OTP Input ────────────────────────────────────────────────────────────────

export function OTPInput({
  value,
  onChange,
}: {
  value: string;
  onChange: (val: string) => void;
}) {
  const digits = value.split("").concat(Array(4).fill("")).slice(0, 4);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>, idx: number) {
    const char = e.target.value.replace(/\D/g, "").slice(-1);
    const newVal = digits.map((d, i) => (i === idx ? char : d)).join("");
    onChange(newVal);
    if (char && idx < 3) {
      const next = document.getElementById(`otp-${idx + 1}`);
      if (next) (next as HTMLInputElement).focus();
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>, idx: number) {
    if (e.key === "Backspace" && !digits[idx] && idx > 0) {
      const prev = document.getElementById(`otp-${idx - 1}`);
      if (prev) (prev as HTMLInputElement).focus();
    }
  }

  return (
    <div className="flex gap-3 justify-center">
      {digits.map((d, i) => (
        <input
          key={i}
          id={`otp-${i}`}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={d}
          onChange={(e) => handleChange(e, i)}
          onKeyDown={(e) => handleKeyDown(e, i)}
          className={cn(
            "w-14 h-14 text-center text-2xl font-bold rounded-xl border-2 bg-white",
            "focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent",
            "transition-all",
            d ? "border-teal-400 bg-teal-50" : "border-warm-200"
          )}
        />
      ))}
    </div>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="text-5xl mb-4">{icon}</div>
      <h3 className="font-semibold text-warm-800 mb-2">{title}</h3>
      {description && <p className="text-warm-500 text-sm max-w-sm">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

// ─── Stat Card ────────────────────────────────────────────────────────────────

export function StatCard({
  label,
  value,
  icon,
  color = "saffron",
  sublabel,
}: {
  label: string;
  value: string | number;
  icon: string;
  color?: "saffron" | "teal" | "red" | "blue";
  sublabel?: string;
}) {
  const colors = {
    saffron: "bg-saffron-50 text-saffron-600",
    teal: "bg-teal-50 text-teal-600",
    red: "bg-red-50 text-red-600",
    blue: "bg-blue-50 text-blue-600",
  };

  return (
    <Card className="flex items-center gap-4">
      <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0", colors[color])}>
        {icon}
      </div>
      <div className="min-w-0">
        <div className="text-2xl font-bold text-warm-900 font-display">{value}</div>
        <div className="text-warm-500 text-sm truncate">{label}</div>
        {sublabel && <div className="text-warm-400 text-xs">{sublabel}</div>}
      </div>
    </Card>
  );
}

// ─── Page Header ──────────────────────────────────────────────────────────────

export function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between mb-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-warm-900">{title}</h1>
        {subtitle && <p className="text-warm-500 mt-1 text-sm">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

// ─── Avatar ───────────────────────────────────────────────────────────────────

export function Avatar({
  src,
  name,
  size = "md",
}: {
  src?: string;
  name: string;
  size?: "sm" | "md" | "lg" | "xl";
}) {
  const sizes = { sm: "w-8 h-8 text-xs", md: "w-10 h-10 text-sm", lg: "w-14 h-14 text-lg", xl: "w-20 h-20 text-2xl" };
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={name}
        className={cn("rounded-full object-cover bg-warm-100 flex-shrink-0", sizes[size])}
      />
    );
  }

  return (
    <div
      className={cn(
        "rounded-full bg-saffron-100 text-saffron-700 font-semibold flex items-center justify-center flex-shrink-0",
        sizes[size]
      )}
    >
      {initials}
    </div>
  );
}

// ─── Modal ────────────────────────────────────────────────────────────────────

export function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 animate-fade-in">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-lg font-bold text-warm-900">{title}</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-warm-100 flex items-center justify-center text-warm-500 transition-colors"
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

// ─── Toast (simple notification) ─────────────────────────────────────────────

export function Toast({
  message,
  type = "success",
  onClose,
}: {
  message: string;
  type?: "success" | "error" | "info";
  onClose: () => void;
}) {
  const styles = {
    success: "bg-teal-500",
    error: "bg-red-500",
    info: "bg-saffron-500",
  };
  const icons = { success: "✓", error: "✕", info: "ℹ" };

  React.useEffect(() => {
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div className={cn("fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-5 py-3 rounded-2xl text-white shadow-lg animate-slide-up", styles[type])}>
      <span>{icons[type]}</span>
      <span className="text-sm font-medium">{message}</span>
      <button onClick={onClose} className="ml-1 opacity-70 hover:opacity-100">✕</button>
    </div>
  );
}
