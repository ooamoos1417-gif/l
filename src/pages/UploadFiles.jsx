import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../components/layout/DashboardLayout.jsx";
import Card from "../components/ui/Card.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import Button from "../components/ui/Button.jsx";
import { usePortfolio } from "../context/PortfolioContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { getPlan } from "../lib/plans.js";

const FILE_CATEGORIES = ["عام", "خطط دروس", "إنجاز طلابي", "أنشطة صفية", "مشاركات مجتمعية", "تطوير مهني"];
const MAX_SIZE_MB = 20;

function iconFor(type = "", name = "") {
  const t = `${type} ${name}`.toLowerCase();
  if (t.includes("pdf")) return "📕";
  if (t.includes("word") || t.includes(".doc")) return "📘";
  if (t.includes("sheet") || t.includes(".xls") || t.includes("excel")) return "📗";
  if (t.includes("image") || /\.(png|jpe?g|gif|webp)$/i.test(t)) return "🖼️";
  return "📄";
}

function formatSize(bytes) {
  if (!bytes) return "";
  const units = ["بايت", "كيلوبايت", "ميجابايت"];
  let i = 0;
  let size = bytes;
  while (size >= 1024 && i < units.length - 1) {
    size /= 1024;
    i++;
  }
  return `${size.toFixed(1)} ${units[i]}`;
}

export default function UploadFiles() {
  const { files, addFiles, deleteFile } = usePortfolio();
  const { user } = useAuth();
  const plan = getPlan(user?.plan || "free");
  const limitReached = files.length >= plan.limits.files;
  const [category, setCategory] = useState(FILE_CATEGORIES[0]);
  const [dragging, setDragging] = useState(false);
  const [filterCategory, setFilterCategory] = useState("الكل");
  const inputRef = useRef(null);

  function processFiles(fileList) {
    const list = Array.from(fileList);
    if (!list.length) return;
    const accepted = [];
    let remaining = plan.limits.files - files.length;
    for (const file of list) {
      if (remaining <= 0) {
        alert(`وصلت للحد الأقصى (${plan.limits.files}) لعدد الملفات في الخطة ${plan.name}. ترقّ لرفع المزيد.`);
        break;
      }
      if (file.size > MAX_SIZE_MB * 1024 * 1024) {
        alert(`الملف "${file.name}" أكبر من ${MAX_SIZE_MB} ميجابايت`);
        continue;
      }
      accepted.push({
        name: file.name,
        size: file.size,
        type: file.type,
        category,
      });
      remaining--;
    }
    if (accepted.length) addFiles(accepted);
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragging(false);
    processFiles(e.dataTransfer.files);
  }

  const categories = ["الكل", ...new Set(files.map((f) => f.category || "عام"))];
  const visibleFiles = filterCategory === "الكل" ? files : files.filter((f) => f.category === filterCategory);

  return (
    <DashboardLayout title="رفع الملفات">
      <div className="grid gap-6 lg:grid-cols-3">
        {/* منطقة الرفع */}
        <Card className="p-6 lg:col-span-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-bold text-primary-900">رفع شواهد جديدة</h3>
            <span className="badge-primary">{files.length}/{Number.isFinite(plan.limits.files) ? plan.limits.files : "∞"}</span>
          </div>
          <p className="mt-1 text-sm text-primary-500">PDF، Word، Excel، أو صور — حتى {MAX_SIZE_MB} ميجابايت للملف</p>

          {limitReached && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-gold-50 px-3 py-2.5 text-xs">
              <span className="font-bold text-gold-700">وصلت للحد الأقصى للخطة {plan.name}</span>
              <Button as={Link} to="/pricing" variant="gold" className="!px-3 !py-1.5 !text-xs">ترقية</Button>
            </div>
          )}

          <div className="mt-5">
            <label className="field-label" htmlFor="fileCategory">تصنيف الملف</label>
            <select
              id="fileCategory"
              className="field-input"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {FILE_CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div
            onDragOver={(e) => { if (!limitReached) { e.preventDefault(); setDragging(true); } }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => { if (!limitReached) handleDrop(e); else e.preventDefault(); }}
            onClick={() => !limitReached && inputRef.current?.click()}
            className={`mt-5 flex flex-col items-center gap-2 rounded-xl2 border-2 border-dashed px-4 py-10 text-center transition-colors ${
              limitReached
                ? "cursor-not-allowed border-primary-100 bg-primary-50/20 opacity-60"
                : `cursor-pointer ${dragging ? "border-primary-500 bg-primary-50" : "border-primary-200 bg-primary-50/40"}`
            }`}
          >
            <span className="text-3xl">⬆️</span>
            <p className="text-sm font-bold text-primary-700">
              {limitReached ? (
                "الحد الأقصى للرفع مكتمل"
              ) : (
                <>اسحب الملفات هنا أو <span className="text-gold-600 underline">اختر من جهازك</span></>
              )}
            </p>
            <p className="text-xs text-primary-400">يمكنك اختيار أكثر من ملف دفعة واحدة</p>
            <input
              ref={inputRef}
              type="file"
              multiple
              hidden
              disabled={limitReached}
              accept=".pdf,.doc,.docx,.xls,.xlsx,image/*"
              onChange={(e) => {
                processFiles(e.target.files);
                e.target.value = "";
              }}
            />
          </div>
        </Card>

        {/* قائمة الملفات */}
        <Card className="p-6 lg:col-span-2">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-bold text-primary-900">الملفات المرفوعة ({files.length})</h3>
            <select
              className="rounded-lg border-2 border-primary-100 px-3 py-1.5 text-xs font-bold text-primary-700"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {visibleFiles.length === 0 ? (
            <EmptyState icon="📂" title="لا توجد ملفات بعد" description="ابدأ برفع أول شاهد من اللوحة المجاورة." />
          ) : (
            <ul className="space-y-3">
              {visibleFiles.map((f) => (
                <li key={f.id} className="flex items-center gap-3 rounded-xl border border-primary-100 p-3">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary-50 text-lg">
                    {iconFor(f.type, f.name)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-primary-900">{f.name}</p>
                    <p className="text-xs text-primary-500">
                      {f.category} · {formatSize(f.size)} ·{" "}
                      {new Date(f.uploadedAt).toLocaleDateString("ar-EG")}
                    </p>
                  </div>
                  <button
                    onClick={() => deleteFile(f.id)}
                    className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg text-red-500 hover:bg-red-50"
                    title="حذف"
                  >
                    🗑️
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </DashboardLayout>
  );
}
