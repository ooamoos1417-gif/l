import React, { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import Button from "../components/ui/Button.jsx";
import { getPlan } from "../lib/plans.js";

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const selectedPlanId = searchParams.get("plan") || "free";
  const selectedPlan = getPlan(selectedPlanId);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    subject: "",
    school: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (form.password.length < 6) {
      setError("يجب ألا تقل كلمة المرور عن 6 أحرف");
      return;
    }
    setLoading(true);
    try {
      signup({ ...form, plan: selectedPlanId });
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* اللوحة المرئية */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-primary-900 p-12 text-white lg:flex">
        <div className="bg-diagonal-lines absolute inset-0" />
        <Link to="/" className="relative flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-500 font-display text-lg font-extrabold text-primary-900">
            إ
          </span>
          <span className="font-display text-xl font-extrabold">إنجازك</span>
        </Link>

        <div className="relative space-y-6">
          {[
            "وثّق شهاداتك ودوراتك التدريبية بسهولة",
            "اختر قالبًا احترافيًا يعكس أسلوبك",
            "عاين ملفك النهائي وشاركه في أي وقت",
          ].map((t) => (
            <div key={t} className="flex items-center gap-3">
              <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gold-500 text-primary-900">✓</span>
              <p className="text-primary-100">{t}</p>
            </div>
          ))}
        </div>

        <div className="relative text-sm text-primary-300">© {new Date().getFullYear()} إنجازك</div>
      </div>

      {/* النموذج */}
      <div className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <Link to="/" className="mb-8 flex items-center gap-2.5 lg:hidden">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600 font-display text-lg font-extrabold text-gold-300">
              إ
            </span>
            <span className="font-display text-xl font-extrabold text-primary-800">إنجازك</span>
          </Link>

          <h1 className="text-2xl font-extrabold text-primary-900">إنشاء حساب معلم جديد</h1>
          <p className="mt-1.5 text-sm text-primary-500">ابدأ ببناء ملف إنجازك في دقائق</p>

          {selectedPlanId !== "free" && (
            <div className="mt-4 flex items-center justify-between rounded-xl bg-gold-50 px-4 py-2.5 text-sm">
              <span className="font-bold text-gold-700">سيُنشأ حسابك على خطة {selectedPlan.name}</span>
              <Link to="/pricing" className="text-xs font-bold text-primary-600 underline">تغيير</Link>
            </div>
          )}

          {error && (
            <div className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div>
              <label className="field-label" htmlFor="fullName">الاسم الكامل</label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                value={form.fullName}
                onChange={handleChange}
                placeholder="أ. اسم المعلم"
                className="field-input"
              />
            </div>
            <div>
              <label className="field-label" htmlFor="email">البريد الإلكتروني</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="name@school.edu.sa"
                className="field-input"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="field-label" htmlFor="subject">المادة</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="الرياضيات"
                  className="field-input"
                />
              </div>
              <div>
                <label className="field-label" htmlFor="school">المدرسة</label>
                <input
                  id="school"
                  name="school"
                  type="text"
                  value={form.school}
                  onChange={handleChange}
                  placeholder="اسم المدرسة"
                  className="field-input"
                />
              </div>
            </div>
            <div>
              <label className="field-label" htmlFor="password">كلمة المرور</label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={form.password}
                onChange={handleChange}
                placeholder="8 أحرف على الأقل"
                minLength={6}
                className="field-input"
              />
            </div>
            <Button type="submit" variant="gold" className="w-full" loading={loading}>
              إنشاء الحساب
            </Button>
          </form>

          <p className="mt-7 text-center text-sm text-primary-600">
            لديك حساب بالفعل؟{" "}
            <Link to="/login" className="font-bold text-primary-800 hover:text-gold-600">
              سجّل دخولك
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
