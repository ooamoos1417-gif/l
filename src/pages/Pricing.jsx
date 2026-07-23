import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PublicNavbar from "../components/layout/PublicNavbar.jsx";
import PublicFooter from "../components/layout/PublicFooter.jsx";
import Card from "../components/ui/Card.jsx";
import Button from "../components/ui/Button.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { PLANS } from "../lib/plans.js";

export default function Pricing() {
  const { user, isAuthenticated, upgradePlan } = useAuth();
  const navigate = useNavigate();
  const [justSelected, setJustSelected] = useState("");

  function handleSelect(planId) {
    if (planId === "school") {
      window.location.href = "mailto:support@enjazak.example?subject=استفسار عن الخطة المدرسية";
      return;
    }
    if (!isAuthenticated) {
      navigate(`/signup?plan=${planId}`);
      return;
    }
    upgradePlan(planId);
    setJustSelected(planId);
    setTimeout(() => setJustSelected(""), 2500);
  }

  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />

      <section className="container-app py-16 text-center">
        <span className="badge-gold">خطط الاشتراك</span>
        <h1 className="mt-4 text-3xl font-extrabold text-primary-900 md:text-4xl">خطة تناسب كل مرحلة من مسيرتك</h1>
        <p className="mx-auto mt-3 max-w-lg text-primary-600">
          ابدأ مجانًا لتوثيق أول إنجازاتك، وارتقِ إلى الخطة الاحترافية عندما تحتاج مساحة ومزايا أكبر.
        </p>
      </section>

      <section className="container-app pb-20">
        <div className="grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => {
            const isCurrent = isAuthenticated && (user?.plan || "free") === plan.id;
            return (
              <Card
                key={plan.id}
                className={`relative flex flex-col gap-5 p-7 ${
                  plan.highlighted ? "border-2 border-primary-600 shadow-soft" : ""
                }`}
              >
                {plan.highlighted && (
                  <span className="badge-gold absolute -top-3 right-6">الأكثر شيوعًا</span>
                )}
                <div>
                  <h3 className="text-lg font-extrabold text-primary-900">{plan.name}</h3>
                  <p className="mt-1 text-sm text-primary-500">{plan.tagline}</p>
                </div>

                <div className="flex items-baseline gap-1.5">
                  {plan.price === null ? (
                    <span className="font-display text-2xl font-extrabold text-primary-800">سعر مخصص</span>
                  ) : (
                    <>
                      <span className="font-display text-4xl font-extrabold text-primary-800">
                        {plan.price === 0 ? "مجانًا" : plan.price}
                      </span>
                      {plan.price !== 0 && <span className="text-sm text-primary-500">{plan.period}</span>}
                    </>
                  )}
                </div>
                {plan.price === 0 && <p className="-mt-3 text-xs text-primary-400">{plan.period}</p>}

                <ul className="flex flex-1 flex-col gap-2.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-primary-700">
                      <span className="mt-0.5 text-gold-600">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>

                <Button
                  variant={plan.highlighted ? "gold" : "outline"}
                  disabled={isCurrent}
                  onClick={() => handleSelect(plan.id)}
                >
                  {plan.id === "school"
                    ? "تواصل معنا"
                    : isCurrent
                    ? "خطتك الحالية"
                    : justSelected === plan.id
                    ? "تم التفعيل ✓"
                    : isAuthenticated
                    ? "الترقية لهذه الخطة"
                    : "ابدأ بهذه الخطة"}
                </Button>
              </Card>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm text-primary-500">
          لديك حساب بالفعل؟{" "}
          <Link to="/login" className="font-bold text-primary-700 hover:text-gold-600">
            سجّل دخولك
          </Link>{" "}
          لإدارة اشتراكك من الإعدادات.
        </p>
      </section>

      <PublicFooter />
    </div>
  );
}
