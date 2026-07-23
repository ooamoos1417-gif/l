import React from "react";
import { Link } from "react-router-dom";
import PublicNavbar from "../components/layout/PublicNavbar.jsx";
import PublicFooter from "../components/layout/PublicFooter.jsx";
import Button from "../components/ui/Button.jsx";
import Card from "../components/ui/Card.jsx";

const features = [
  {
    icon: "📁",
    title: "ملف إنجاز موحّد",
    desc: "اجمع شهاداتك، دوراتك، وأنشطتك الصفية في ملف واحد منظّم يعكس مسيرتك المهنية.",
  },
  {
    icon: "⬆️",
    title: "رفع الشواهد بسهولة",
    desc: "ارفع ملفات PDF وWord وExcel والصور بالسحب والإفلات، وصنّفها كما تشاء.",
  },
  {
    icon: "🎨",
    title: "قوالب احترافية",
    desc: "اختر من بين عدة قوالب عرض أنيقة تناسب الطباعة أو العرض الرقمي.",
  },
  {
    icon: "👁️",
    title: "معاينة فورية",
    desc: "شاهد ملف إنجازك كما سيظهر للجهة المُقيّمة قبل تنزيله أو طباعته.",
  },
  {
    icon: "🔒",
    title: "خصوصية تامة",
    desc: "بياناتك محفوظة في حسابك الخاص، ولا يطّلع عليها أحد سواك.",
  },
  {
    icon: "📱",
    title: "متوافق مع كل الأجهزة",
    desc: "استخدم إنجازك من الجوال أو الحاسوب بتجربة سلسة ومتجاوبة.",
  },
];

const PRICING_TEASER = [
  {
    name: "الأساسي",
    price: "مجانًا",
    period: "للأبد",
    features: ["حتى 10 إنجازات", "حتى 5 ملفات", "قالب معاينة واحد"],
  },
  {
    name: "الاحترافي",
    price: "29 ﷼",
    period: "شهريًا",
    features: ["إنجازات وملفات غير محدودة", "كل القوالب", "PDF بدون علامة مائية"],
    highlighted: true,
  },
  {
    name: "المدرسي",
    price: "مخصص",
    period: "للإدارات",
    features: ["حسابات غير محدودة", "لوحة تحكم للمدير", "تقارير مجمّعة"],
  },
];

const steps = [
  { n: "١", title: "أنشئ حسابك", desc: "سجّل بياناتك الأساسية كمعلم في دقيقة واحدة." },
  { n: "٢", title: "أضف إنجازاتك", desc: "وثّق شهاداتك ودوراتك وأنشطتك أولًا بأول." },
  { n: "٣", title: "اختر قالبك", desc: "حدّد الشكل الذي يعكس أسلوبك المهني." },
  { n: "٤", title: "عاين وشارك", desc: "راجع ملفك النهائي وشاركه مع جهة العمل." },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-primary-900">
        <div className="bg-diagonal-lines absolute inset-0" />
        <div className="container-app relative grid items-center gap-10 py-20 md:grid-cols-2 md:py-28">
          <div>
            <span className="badge-gold mb-5 bg-gold-500/15 text-gold-300">
              ✦ منصة عربية بالكامل
            </span>
            <h1 className="font-display text-4xl font-extrabold leading-tight text-white md:text-5xl">
              ملف إنجازك المهني،
              <span className="text-gold-400"> منظّم واحترافي</span> في مكان واحد
            </h1>
            <p className="mt-5 max-w-lg text-[17px] leading-8 text-primary-100">
              إنجازك منصة إلكترونية تساعدك كمعلم على توثيق شهاداتك ودوراتك وأنشطتك الصفية،
              وتحويلها إلى ملف إنجاز احترافي جاهز للمعاينة أو الطباعة.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button as={Link} to="/signup" variant="gold" className="text-base">
                ابدأ الآن مجانًا
              </Button>
              <Button as={Link} to="/login" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                تسجيل الدخول
              </Button>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute -top-6 right-6 h-full w-full rotate-3 rounded-xl2 bg-gold-500/20" />
            <div className="absolute -top-3 right-3 h-full w-full rotate-1 rounded-xl2 bg-white/10" />
            <Card className="relative border-none p-6">
              <div className="flex items-center gap-3 border-b border-primary-100 pb-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-600 font-display font-extrabold text-white">
                  س
                </span>
                <div>
                  <p className="font-bold text-primary-900">أ. سارة العتيبي</p>
                  <p className="text-xs text-primary-500">معلمة لغة عربية</p>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-primary-50 py-3">
                  <p className="font-display text-xl font-extrabold text-primary-700">12</p>
                  <p className="text-[11px] text-primary-500">شهادة</p>
                </div>
                <div className="rounded-xl bg-gold-50 py-3">
                  <p className="font-display text-xl font-extrabold text-gold-700">8</p>
                  <p className="text-[11px] text-primary-500">دورة</p>
                </div>
                <div className="rounded-xl bg-primary-50 py-3">
                  <p className="font-display text-xl font-extrabold text-primary-700">96%</p>
                  <p className="text-[11px] text-primary-500">التقييم</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container-app py-20">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="badge-primary">لماذا إنجازك؟</span>
          <h2 className="mt-4 text-3xl font-extrabold">كل ما يحتاجه ملف إنجازك في مكان واحد</h2>
          <p className="mt-3 text-primary-600">أدوات مصمّمة خصيصًا لتوثيق مسيرة المعلم المهنية بسهولة واحترافية.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <Card key={f.title} className="p-6 transition-shadow hover:shadow-soft">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-2xl">
                {f.icon}
              </span>
              <h3 className="mt-4 text-lg font-bold">{f.title}</h3>
              <p className="mt-2 text-sm leading-7 text-primary-600">{f.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Steps */}
      <section className="bg-primary-50/60 py-20">
        <div className="container-app">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="badge-gold">آلية العمل</span>
            <h2 className="mt-4 text-3xl font-extrabold">أربع خطوات فقط</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-4">
            {steps.map((s, i) => (
              <div key={s.n} className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-600 font-display text-xl font-extrabold text-gold-300">
                  {s.n}
                </div>
                <h3 className="mt-4 font-bold text-primary-900">{s.title}</h3>
                <p className="mt-1.5 text-sm text-primary-600">{s.desc}</p>
                {i < steps.length - 1 && (
                  <div className="absolute top-7 -left-4 hidden h-px w-8 bg-primary-200 md:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* لمحة عن الأسعار */}
      <section className="container-app py-20">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="badge-primary">خطط الاشتراك</span>
          <h2 className="mt-4 text-3xl font-extrabold">ابدأ مجانًا، وارتقِ متى احتجت</h2>
          <p className="mt-3 text-primary-600">خطة مجانية دائمة، وخطة احترافية بمزايا غير محدودة لمن يريد المزيد.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PRICING_TEASER.map((p) => (
            <Card key={p.name} className={`p-6 ${p.highlighted ? "border-2 border-primary-600" : ""}`}>
              <h3 className="text-lg font-bold text-primary-900">{p.name}</h3>
              <p className="mt-2 font-display text-3xl font-extrabold text-primary-800">{p.price}</p>
              <p className="mt-1 text-xs text-primary-500">{p.period}</p>
              <ul className="mt-4 space-y-1.5 text-sm text-primary-600">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="text-gold-600">✓</span> {f}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Button as={Link} to="/pricing" variant="outline">
            عرض تفاصيل كل الخطط
          </Button>
        </div>
      </section>

      {/* CTA */}
      <section className="container-app py-20">
        <div className="relative overflow-hidden rounded-xl2 bg-primary-700 px-8 py-14 text-center">
          <div className="bg-diagonal-lines absolute inset-0" />
          <div className="relative">
            <h2 className="text-3xl font-extrabold text-white">ابدأ في بناء ملف إنجازك اليوم</h2>
            <p className="mx-auto mt-3 max-w-md text-primary-100">
              انضم إلى المعلمين الذين وثّقوا مسيرتهم المهنية عبر إنجازك، مجانًا بالكامل.
            </p>
            <Button as={Link} to="/signup" variant="gold" className="mt-7 text-base">
              إنشاء حساب جديد
            </Button>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
