import React from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../components/layout/DashboardLayout.jsx";
import Card from "../components/ui/Card.jsx";
import Button from "../components/ui/Button.jsx";
import { usePortfolio, TEMPLATES } from "../context/PortfolioContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { getPlan } from "../lib/plans.js";

function TemplateThumb({ accent }) {
  const bar = accent === "gold" ? "bg-gold-500" : accent === "mono" ? "bg-primary-300" : "bg-primary-600";
  return (
    <div className="flex h-36 w-full flex-col gap-2 rounded-lg bg-primary-50 p-3">
      <div className={`h-3 w-2/3 rounded ${bar}`} />
      <div className="h-2 w-full rounded bg-white" />
      <div className="h-2 w-5/6 rounded bg-white" />
      <div className="mt-2 grid grid-cols-3 gap-1.5">
        <div className="h-8 rounded bg-white" />
        <div className="h-8 rounded bg-white" />
        <div className="h-8 rounded bg-white" />
      </div>
    </div>
  );
}

export default function Templates() {
  const { templateId, setTemplateId } = usePortfolio();
  const { user } = useAuth();
  const plan = getPlan(user?.plan || "free");

  return (
    <DashboardLayout title="القوالب">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-primary-900">اختر قالب ملف الإنجاز</h2>
          <p className="mt-1 text-sm text-primary-500">سيُطبَّق القالب المختار على صفحة المعاينة والتنزيل.</p>
        </div>
        <Button as={Link} to="/preview" variant="gold">
          👁️ معاينة الملف الحالي
        </Button>
      </div>

      <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {TEMPLATES.map((t) => {
          const active = t.id === templateId;
          const locked = !plan.templates.includes(t.id);
          return (
            <Card
              key={t.id}
              className={`relative flex flex-col gap-4 p-5 transition-all ${
                active ? "border-primary-600 ring-2 ring-primary-600" : "hover:shadow-soft"
              } ${locked ? "opacity-80" : ""}`}
            >
              {locked && (
                <span className="absolute left-5 top-5 flex items-center gap-1 rounded-full bg-gold-50 px-2.5 py-1 text-[11px] font-bold text-gold-700">
                  🔒 الاحترافي
                </span>
              )}
              <TemplateThumb accent={t.accent} />
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-primary-900">{t.name}</h3>
                  {active && <span className="badge-primary">القالب الحالي</span>}
                </div>
                <p className="mt-1.5 text-sm leading-6 text-primary-500">{t.description}</p>
              </div>
              {locked ? (
                <Button as={Link} to="/pricing" variant="gold" className="mt-auto">
                  ✦ ترقّ لاستخدامه
                </Button>
              ) : (
                <Button
                  variant={active ? "outline" : "primary"}
                  disabled={active}
                  onClick={() => setTemplateId(t.id)}
                  className="mt-auto"
                >
                  {active ? "مُفعَّل حاليًا" : "استخدام هذا القالب"}
                </Button>
              )}
            </Card>
          );
        })}
      </div>
    </DashboardLayout>
  );
}
