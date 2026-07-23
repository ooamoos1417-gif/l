/* =====================================================================
   خطط الاشتراك — بيانات مشتركة تُستخدم في صفحة الأسعار، الإعدادات،
   والقيود المفروضة على الخطة المجانية داخل التطبيق
   ===================================================================== */

export const PLANS = [
  {
    id: "free",
    name: "الأساسي",
    price: 0,
    period: "مجانًا للأبد",
    tagline: "لتجربة المنصة وبدء توثيق إنجازاتك",
    limits: { achievements: 10, files: 5 },
    templates: ["minimal"],
    features: [
      "حتى 10 إنجازات",
      "حتى 5 ملفات مرفوعة",
      "قالب المعاينة المبسّط فقط",
      "تصدير PDF بعلامة مائية",
    ],
  },
  {
    id: "pro",
    name: "الاحترافي",
    price: 29,
    period: "﷼ / شهريًا",
    tagline: "للمعلم الذي يبني ملف إنجاز متكامل باستمرار",
    limits: { achievements: Infinity, files: Infinity },
    templates: ["classic", "modern", "minimal"],
    features: [
      "إنجازات وملفات غير محدودة",
      "كل القوالب (الكلاسيكي، العصري، المبسّط)",
      "تصدير PDF بدون علامة مائية",
      "دعم فني ذو أولوية",
    ],
    highlighted: true,
  },
  {
    id: "school",
    name: "المدرسي",
    price: null,
    period: "سعر مخصص",
    tagline: "لإدارات المدارس التي تدير ملفات إنجاز عدة معلمين",
    limits: { achievements: Infinity, files: Infinity },
    templates: ["classic", "modern", "minimal"],
    features: [
      "كل مزايا الخطة الاحترافية",
      "حسابات غير محدودة للمعلمين",
      "لوحة تحكم لمدير المدرسة",
      "تقارير أداء مجمّعة",
    ],
  },
];

export function getPlan(planId) {
  return PLANS.find((p) => p.id === planId) || PLANS[0];
}
