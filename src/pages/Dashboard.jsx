import React from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../components/layout/DashboardLayout.jsx";
import Card from "../components/ui/Card.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { usePortfolio, ACHIEVEMENT_CATEGORIES } from "../context/PortfolioContext.jsx";

const quickLinks = [
  { to: "/portfolio", icon: "📁", label: "ملف إنجازي", desc: "أضف وأدر إنجازاتك" },
  { to: "/upload", icon: "⬆️", label: "رفع الملفات", desc: "ارفع شواهدك بسهولة" },
  { to: "/templates", icon: "🎨", label: "القوالب", desc: "اختر تصميم ملفك" },
  { to: "/preview", icon: "👁️", label: "المعاينة", desc: "شاهد الملف النهائي" },
];

export default function Dashboard() {
  const { user } = useAuth();
  const { achievements, files, stats } = usePortfolio();

  const recent = achievements.slice(0, 5);

  return (
    <DashboardLayout title="لوحة التحكم">
      {/* بطاقة الترحيب */}
      <div className="relative overflow-hidden rounded-xl2 bg-primary-700 p-8 text-white">
        <div className="bg-diagonal-lines absolute inset-0" />
        <div className="relative">
          <h2 className="font-display text-2xl font-extrabold">
            مرحبًا بك، {user?.fullName || "أستاذ/ة"} 👋
          </h2>
          <p className="mt-2 max-w-xl text-primary-100">
            هذه لمحة سريعة عن ملف إنجازك. تابع إضافة شواهدك أولًا بأول لتحصل على ملف متكامل.
          </p>
          <div className="mt-6 flex flex-wrap gap-8">
            <Stat label="إجمالي الإنجازات" value={stats.totalAchievements} />
            <Stat label="الملفات المرفوعة" value={stats.totalFiles} />
            <Stat label="التصنيفات المستخدمة" value={Object.keys(stats.byCategory).length} />
          </div>
        </div>
      </div>

      {/* الروابط السريعة */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {quickLinks.map((q) => (
          <Link key={q.to} to={q.to}>
            <Card className="h-full p-5 transition-all hover:-translate-y-0.5 hover:shadow-soft">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-50 text-xl">
                {q.icon}
              </span>
              <h3 className="mt-4 font-bold text-primary-900">{q.label}</h3>
              <p className="mt-1 text-sm text-primary-500">{q.desc}</p>
            </Card>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* آخر الإنجازات */}
        <Card className="p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-extrabold">آخر الإنجازات المضافة</h3>
            <Link to="/portfolio" className="text-sm font-bold text-primary-700 hover:text-gold-600">
              عرض الكل ←
            </Link>
          </div>
          {recent.length === 0 ? (
            <p className="rounded-xl bg-primary-50 px-4 py-8 text-center text-sm text-primary-500">
              لم تُضِف أي إنجاز بعد. ابدأ من صفحة{" "}
              <Link to="/portfolio" className="font-bold text-primary-700 underline">
                ملف إنجازي
              </Link>
              .
            </p>
          ) : (
            <ul className="divide-y divide-primary-100">
              {recent.map((a) => (
                <li key={a.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate font-bold text-primary-900">{a.title}</p>
                    <p className="text-xs text-primary-500">{a.category}</p>
                  </div>
                  <span className="badge-primary flex-shrink-0">{new Date(a.createdAt).toLocaleDateString("ar-EG")}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* توزيع التصنيفات */}
        <Card className="p-6">
          <h3 className="mb-4 text-lg font-extrabold">توزيع الإنجازات</h3>
          {Object.keys(stats.byCategory).length === 0 ? (
            <p className="text-sm text-primary-500">لا توجد بيانات كافية بعد</p>
          ) : (
            <ul className="space-y-3">
              {ACHIEVEMENT_CATEGORIES.filter((c) => stats.byCategory[c]).map((c) => {
                const count = stats.byCategory[c];
                const pct = Math.round((count / stats.totalAchievements) * 100);
                return (
                  <li key={c}>
                    <div className="mb-1 flex items-center justify-between text-xs font-bold text-primary-700">
                      <span>{c}</span>
                      <span>{count}</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-primary-50">
                      <div className="h-full rounded-full bg-gold-500" style={{ width: `${pct}%` }} />
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>
      </div>
    </DashboardLayout>
  );
}

function Stat({ label, value }) {
  return (
    <div>
      <p className="font-display text-3xl font-extrabold text-gold-300">{value}</p>
      <p className="text-sm text-primary-100">{label}</p>
    </div>
  );
}
