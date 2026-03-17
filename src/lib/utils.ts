export function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(" ");
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getMonthName(month: number): string {
  const names = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  return names[month - 1] || "";
}

export function getVerificationColor(status: string): string {
  switch (status) {
    case "verified":
      return "text-teal-700 bg-teal-50 border-teal-200";
    case "pending":
      return "text-saffron-700 bg-saffron-50 border-saffron-200";
    case "rejected":
      return "text-red-700 bg-red-50 border-red-200";
    default:
      return "text-warm-600 bg-warm-50 border-warm-200";
  }
}

export function getWelfareColor(score: number): string {
  if (score >= 75) return "#2da394";
  if (score >= 50) return "#ff9236";
  return "#ef4444";
}

export function getWelfareLabel(score: number): string {
  if (score >= 75) return "Good";
  if (score >= 50) return "Moderate";
  return "At Risk";
}

export function getSkillIcon(skill: string): string {
  const icons: Record<string, string> = {
    cooking: "🍳",
    cleaning: "🧹",
    childcare: "👶",
    elderly_care: "🧓",
    laundry: "👕",
    dishwashing: "🍽️",
    driving: "🚗",
    security: "🛡️",
  };
  return icons[skill] || "⚡";
}

export function getSkillLabel(skill: string): string {
  const labels: Record<string, string> = {
    cooking: "Cooking",
    cleaning: "Cleaning",
    childcare: "Childcare",
    elderly_care: "Elderly Care",
    laundry: "Laundry",
    dishwashing: "Dishwashing",
    driving: "Driving",
    security: "Security",
  };
  return labels[skill] || skill.charAt(0).toUpperCase() + skill.slice(1);
}

export function calculateAge(dob: string): number {
  const birth = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  if (
    today.getMonth() < birth.getMonth() ||
    (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())
  ) {
    age--;
  }
  return age;
}

export function getRatingStars(rating: number): string {
  return "★".repeat(Math.round(rating)) + "☆".repeat(5 - Math.round(rating));
}
