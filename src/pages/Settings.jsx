import React, { useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../components/layout/DashboardLayout.jsx";
import Card from "../components/ui/Card.jsx";
import Button from "../components/ui/Button.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { usePortfolio } from "../context/PortfolioContext.jsx";
import { getPlan } from "../lib/plans.js";

export default function Settings() {
  const { user, updateProfile, changePassword, logout, upgradePlan } = useAuth();
  const { stats } = usePortfolio();
  const plan = getPlan(user?.plan || "free");

  const [profileForm, setProfileForm] = useState({
    fullName: user?.fullName || "",
    subject: user?.subject || "",
    school: user?.school || "",
    stage: user?.stage || "",
  });
  const [profileMsg, setProfileMsg] = useState("");

  const [pwForm, setPwForm] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [pwMsg, setPwMsg] = useState({ text: "", type: "" });

  function handleProfileChange(e) {
    setProfileForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleProfileSubmit(e) {
    e.preventDefault();
    updateProfile(profileForm);
    setProfileMsg("تم حفظ التغييرات بنجاح");
    setTimeout(() => setProfileMsg(""), 2500);
  }

  function handlePwChange(e) {
    setPwForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handlePwSubmit(e) {
    e.preventDefault();
    setPwMsg({ text: "", type: "" });
    if (pwForm.newPassword.length < 6) {
      setPwMsg({ text: "يجب ألا تقل كلمة المرور الجديدة عن 6 أحرف", type: "error" });
      return;
    }
    if (pwForm.newPassword !== pwForm.confirmPassword) {
      setPwMsg({ text: "كلمتا المرور غير متطابقتين", type: "error" });
      return;
    }
    try {
      changePassword(pwForm);
      setPwMsg({ text: "تم تغيير كلمة المرور بنجاح", type: "success" });
      setPwForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (err) {
      setPwMsg({ text: err.message, type: "error" });
    }
  }

  function handleResetData() {
    if (!confirm("سيتم حذف جميع بيانات ملف الإنجاز (الإنجازات والملفات) نهائيًا. هل أنت متأكد؟")) return;
    const key = `injazak_portfolio_${user.id}`;
    localStorage.removeItem(key);
    window.location.reload();
  }

  return (
    <DashboardLayout title="الإعدادات">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* بيانات الحساب */}
        <Card className="p-6">
          <h3 className="text-lg font-extrabold text-primary-900">بيانات الحساب</h3>
          <p className="mt-1 text-sm text-primary-500">تظهر هذه البيانات في رأس ملف الإنجاز عند المعاينة والتصدير.</p>

          {profileMsg && (
            <div className="mt-4 rounded-xl bg-primary-50 px-4 py-2.5 text-sm font-bold text-primary-700">
              {profileMsg}
            </div>
          )}

          <form onSubmit={handleProfileSubmit} className="mt-5 space-y-4">
            <div>
              <label className="field-label" htmlFor="fullName">الاسم الكامل</label>
              <input id="fullName" name="fullName" className="field-input" value={profileForm.fullName} onChange={handleProfileChange} />
            </div>
            <div>
              <label className="field-label">البريد الإلكتروني</label>
              <input className="field-input bg-primary-50 text-primary-400" value={user?.email || ""} disabled />
              <p className="field-hint">لا يمكن تغيير البريد الإلكتروني حاليًا</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="field-label" htmlFor="subject">المادة الدراسية</label>
                <input id="subject" name="subject" className="field-input" value={profileForm.subject} onChange={handleProfileChange} />
              </div>
              <div>
                <label className="field-label" htmlFor="stage">المرحلة الدراسية</label>
                <input id="stage" name="stage" className="field-input" value={profileForm.stage} onChange={handleProfileChange} placeholder="ابتدائي / متوسط / ثانوي" />
              </div>
            </div>
            <div>
              <label className="field-label" htmlFor="school">المدرسة</label>
              <input id="school" name="school" className="field-input" value={profileForm.school} onChange={handleProfileChange} />
            </div>
            <Button type="submit" variant="primary" className="w-full">حفظ البيانات</Button>
          </form>
        </Card>

        <div className="flex flex-col gap-6">
          {/* تغيير كلمة المرور */}
          <Card className="p-6">
            <h3 className="text-lg font-extrabold text-primary-900">تغيير كلمة المرور</h3>
            <p className="mt-1 text-sm text-primary-500">استخدم كلمة مرور قوية لحماية ملف إنجازك.</p>

            {pwMsg.text && (
              <div className={`mt-4 rounded-xl px-4 py-2.5 text-sm font-bold ${pwMsg.type === "error" ? "bg-red-50 text-red-600" : "bg-primary-50 text-primary-700"}`}>
                {pwMsg.text}
              </div>
            )}

            <form onSubmit={handlePwSubmit} className="mt-5 space-y-4">
              <div>
                <label className="field-label" htmlFor="currentPassword">كلمة المرور الحالية</label>
                <input id="currentPassword" name="currentPassword" type="password" className="field-input" value={pwForm.currentPassword} onChange={handlePwChange} required />
              </div>
              <div>
                <label className="field-label" htmlFor="newPassword">كلمة المرور الجديدة</label>
                <input id="newPassword" name="newPassword" type="password" className="field-input" value={pwForm.newPassword} onChange={handlePwChange} required minLength={6} />
              </div>
              <div>
                <label className="field-label" htmlFor="confirmPassword">تأكيد كلمة المرور</label>
                <input id="confirmPassword" name="confirmPassword" type="password" className="field-input" value={pwForm.confirmPassword} onChange={handlePwChange} required minLength={6} />
              </div>
              <Button type="submit" variant="outline" className="w-full">تحديث كلمة المرور</Button>
            </form>
          </Card>

          {/* الاشتراك والفوترة */}
          <Card className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-extrabold text-primary-900">الاشتراك والفوترة</h3>
                <p className="mt-1 text-sm text-primary-500">خطتك الحالية واستهلاكك من المزايا</p>
              </div>
              <span className="badge-gold">{plan.name}</span>
            </div>

            <div className="mt-5 space-y-3">
              <UsageBar label="الإنجازات" used={stats.totalAchievements} limit={plan.limits.achievements} />
              <UsageBar label="الملفات المرفوعة" used={stats.totalFiles} limit={plan.limits.files} />
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <Button as={Link} to="/pricing" variant="gold">
                {plan.id === "free" ? "الترقية إلى الاحترافي" : "عرض كل الخطط"}
              </Button>
              {plan.id !== "free" && (
                <Button variant="outline" onClick={() => upgradePlan("free")}>
                  الرجوع إلى الخطة المجانية
                </Button>
              )}
            </div>
          </Card>

          {/* منطقة الخطر */}
          <Card className="border-red-100 p-6">
            <h3 className="text-lg font-extrabold text-red-600">منطقة الخطر</h3>
            <p className="mt-1 text-sm text-primary-500">
              هذا الإجراء سيحذف جميع إنجازاتك وملفاتك المرفوعة نهائيًا ولا يمكن التراجع عنه.
            </p>
            <Button variant="danger" className="mt-4 w-full" onClick={handleResetData}>
              حذف بيانات ملف الإنجاز
            </Button>
            <Button variant="ghost" className="mt-2 w-full text-primary-500" onClick={logout}>
              تسجيل الخروج من الحساب
            </Button>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}

function UsageBar({ label, used, limit }) {
  const isUnlimited = !Number.isFinite(limit);
  const pct = isUnlimited ? 100 : Math.min(100, Math.round((used / Math.max(limit, 1)) * 100));
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-xs font-bold text-primary-700">
        <span>{label}</span>
        <span>{isUnlimited ? `${used} · غير محدود` : `${used} / ${limit}`}</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-primary-50">
        <div
          className={`h-full rounded-full ${pct >= 100 && !isUnlimited ? "bg-red-400" : "bg-gold-500"}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
