import ahmed from "@/assets/trainer-ahmed.jpg";
import sara from "@/assets/trainer-sara.jpg";
import khalid from "@/assets/trainer-khalid.jpg";
import noura from "@/assets/trainer-noura.jpg";

export type CategoryId = "sports" | "management" | "self" | "tech" | "languages";

export const categories: { id: CategoryId; title: string }[] = [
  { id: "sports", title: "التدريب الرياضي" },
  { id: "management", title: "الاستشارات الإدارية" },
  { id: "self", title: "تطوير الذات" },
  { id: "tech", title: "التدريب التقني" },
  { id: "languages", title: "اللغات" },
];

export type Trainer = {
  id: string;
  name: string;
  category: CategoryId;
  specialty: string;
  city: string;
  rating: number;
  reviews: number;
  price: number;
  image: string;
  services: string[];
};

/** بيانات تجريبية وهمية لأغراض العرض فقط */
export const trainers: Trainer[] = [
  { id: "ahmed", name: "أحمد العتيبي", category: "sports", specialty: "التدريب الرياضي", city: "الرياض", rating: 4.9, reviews: 128, price: 250, image: ahmed, services: ["جلسة لياقة فردية", "برنامج تخسيس شهري", "تدريب جماعي"] },
  { id: "sara", name: "سارة القحطاني", category: "self", specialty: "تطوير الذات", city: "جدة", rating: 4.8, reviews: 96, price: 300, image: sara, services: ["جلسة كوتشينج فردية", "ورشة إدارة الوقت", "جلسة تحديد الأهداف"] },
  { id: "khalid", name: "خالد الشهري", category: "management", specialty: "الاستشارات الإدارية", city: "الدمام", rating: 4.7, reviews: 74, price: 450, image: khalid, services: ["استشارة تأسيس مشروع", "تقييم الأداء المؤسسي", "جلسة تخطيط استراتيجي"] },
  { id: "noura", name: "نورة الحربي", category: "tech", specialty: "التدريب التقني", city: "مكة", rating: 4.9, reviews: 112, price: 350, image: noura, services: ["أساسيات البرمجة", "تحليل البيانات", "مراجعة مشروع تقني"] },
];

export const timeSlots = ["09:00 ص", "10:30 ص", "12:00 م", "04:00 م", "06:00 م", "08:30 م"];

export function matchesQuery(t: Trainer, q: string) {
  const s = q.trim();
  if (!s) return true;
  return [t.name, t.specialty, t.city].some((f) => f.includes(s));
}
