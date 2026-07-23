import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import Button from "../components/ui/Button.jsx";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      login(form);
      const redirectTo = location.state?.from || "/dashboard";
      navigate(redirectTo, { replace: true });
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

        <div className="relative">
          <p className="max-w-md text-xl leading-9">
            "التوثيق الجيد للإنجاز هو نصف الطريق نحو التقييم العادل والتطوير المستمر."
          </p>
          <p className="mt-4 text-sm text-primary-300">فريق إنجازك</p>
        </div>

        <div className="relative flex gap-6 text-sm text-primary-300">
          <span>© {new Date().getFullYear()} إنجازك</span>
        </div>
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

          <h1 className="text-2xl font-extrabold text-primary-900">مرحبًا بعودتك</h1>
          <p className="mt-1.5 text-sm text-primary-500">سجّل دخولك للوصول إلى لوحة تحكمك</p>

          {error && (
            <div className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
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
            <div>
              <label className="field-label" htmlFor="password">كلمة المرور</label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="field-input"
              />
            </div>
            <Button type="submit" variant="primary" className="w-full" loading={loading}>
              تسجيل الدخول
            </Button>
          </form>

          <p className="mt-7 text-center text-sm text-primary-600">
            ليس لديك حساب؟{" "}
            <Link to="/signup" className="font-bold text-primary-800 hover:text-gold-600">
              أنشئ حسابًا جديدًا
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
