import ahmed from "@/assets/trainer-ahmed.jpg";
import sara from "@/assets/trainer-sara.jpg";
import khalid from "@/assets/trainer-khalid.jpg";
import noura from "@/assets/trainer-noura.jpg";
import type { BookingSessionMode } from "@/lib/booking-contracts";

export type CategoryId = "sports" | "management" | "self" | "tech" | "languages";
export type SessionMode = BookingSessionMode;

export const categories: { id: CategoryId; title: string; desc: string }[] = [
  { id: "sports", title: "التدريب الرياضي", desc: "لياقة، تخسيس، وبرامج أداء فردية وجماعية." },
  { id: "management", title: "الاستشارات الإدارية", desc: "تخطيط استراتيجي وتأسيس المشاريع وتطويرها." },
  { id: "self", title: "تطوير الذات", desc: "كوتشينج شخصي وإدارة الوقت وتحديد الأهداف." },
  { id: "tech", title: "التدريب التقني", desc: "برمجة، تحليل بيانات، ومراجعة المشاريع." },
  { id: "languages", title: "اللغات", desc: "محادثة وتأسيس لغوي بأسلوب عملي ومرن." },
];

export const modeLabel: Record<SessionMode, string> = { "in-person": "حضوري", online: "عن بُعد" };

export type Trainer = {
  id: string;
  name: string;
  category: CategoryId;
  specialty: string;
  city: string;
  rating: number;
  reviews: number;
  price: number;
  duration: number;
  modes: SessionMode[];
  verifiedDemo: boolean;
  /** أقرب موعد: 0 = اليوم، 1 = غداً ... */
  nextDay: number;
  nextTime: string;
  image: string;
  services: string[];
};

/** بيانات تجريبية وهمية لأغراض العرض فقط — لا تمثل أشخاصاً حقيقيين */
export const trainers: Trainer[] = [
  { id: "ahmed", name: "أحمد العتيبي", category: "sports", specialty: "التدريب الرياضي", city: "الرياض", rating: 4.9, reviews: 128, price: 180, duration: 60, modes: ["in-person", "online"], verifiedDemo: true, nextDay: 0, nextTime: "6:30 مساءً", image: ahmed, services: ["جلسة لياقة فردية", "برنامج تخسيس", "تدريب جماعي"] },
  { id: "sara", name: "سارة القحطاني", category: "self", specialty: "تطوير الذات", city: "جدة", rating: 4.8, reviews: 96, price: 220, duration: 45, modes: ["online"], verifiedDemo: true, nextDay: 0, nextTime: "8:00 مساءً", image: sara, services: ["جلسة كوتشينج فردية", "ورشة إدارة الوقت", "جلسة تحديد الأهداف"] },
  { id: "khalid", name: "خالد الشهري", category: "management", specialty: "الاستشارات الإدارية", city: "الدمام", rating: 4.9, reviews: 74, price: 300, duration: 60, modes: ["in-person", "online"], verifiedDemo: false, nextDay: 1, nextTime: "10:00 صباحاً", image: khalid, services: ["استشارة تأسيس مشروع", "تقييم الأداء المؤسسي", "جلسة تخطيط استراتيجي"] },
  { id: "noura", name: "نورة الحربي", category: "tech", specialty: "التدريب التقني", city: "مكة المكرمة", rating: 4.7, reviews: 112, price: 200, duration: 90, modes: ["online", "in-person"], verifiedDemo: true, nextDay: 2, nextTime: "4:00 مساءً", image: noura, services: ["أساسيات البرمجة", "تحليل البيانات", "مراجعة مشروع تقني"] },
];

export const cities = [...new Set(trainers.map((t) => t.city))];

export const timeSlots = ["10:00 صباحاً", "12:00 ظهراً", "4:00 مساءً", "6:30 مساءً", "8:00 مساءً", "9:30 مساءً"];

export function dayLabel(n: number) {
  return n === 0 ? "اليوم" : n === 1 ? "غداً" : `بعد ${n} أيام`;
}

/** حجز سابق تجريبي لعرض فكرة إعادة الحجز */
export const pastBooking = { trainerId: "sara", service: "جلسة كوتشينج فردية", date: "قبل أسبوعين", mode: "online" as SessionMode };
