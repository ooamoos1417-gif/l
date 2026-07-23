import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useAuth } from "./AuthContext.jsx";

const PortfolioContext = createContext(null);

export const ACHIEVEMENT_CATEGORIES = [
  "شهادة تقدير",
  "دورة تدريبية",
  "إنجاز طلابي",
  "نشاط صفي",
  "مشاركة مجتمعية",
  "زيارة صفية",
  "تقييم أداء",
];

export const TEMPLATES = [
  {
    id: "classic",
    name: "الكلاسيكي",
    description: "تخطيط رسمي أنيق بحدود ذهبية، مناسب للطباعة الرسمية.",
    accent: "gold",
  },
  {
    id: "modern",
    name: "العصري",
    description: "بطاقات مرتّبة بتدرّجات خضراء، مناسب للعرض الرقمي.",
    accent: "primary",
  },
  {
    id: "minimal",
    name: "المبسّط",
    description: "تصميم نظيف يركّز على المحتوى بأقل عناصر بصرية.",
    accent: "mono",
  },
];

function storageKey(userId) {
  return `injazak_portfolio_${userId}`;
}

const emptyState = {
  achievements: [],
  files: [],
  templateId: "minimal",
};

export function PortfolioProvider({ children }) {
  const { user } = useAuth();
  const [state, setState] = useState(emptyState);

  // تحميل بيانات المستخدم الحالي عند تسجيل الدخول
  useEffect(() => {
    if (!user) {
      setState(emptyState);
      return;
    }
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey(user.id)));
      setState(saved || emptyState);
    } catch {
      setState(emptyState);
    }
  }, [user?.id]);

  // حفظ تلقائي عند أي تغيير
  useEffect(() => {
    if (!user) return;
    localStorage.setItem(storageKey(user.id), JSON.stringify(state));
  }, [state, user?.id]);

  function addAchievement(item) {
    setState((s) => ({
      ...s,
      achievements: [
        { id: crypto.randomUUID(), createdAt: new Date().toISOString(), ...item },
        ...s.achievements,
      ],
    }));
  }

  function deleteAchievement(id) {
    setState((s) => ({ ...s, achievements: s.achievements.filter((a) => a.id !== id) }));
  }

  function addFiles(newFiles) {
    setState((s) => ({
      ...s,
      files: [
        ...newFiles.map((f) => ({ id: crypto.randomUUID(), uploadedAt: new Date().toISOString(), ...f })),
        ...s.files,
      ],
    }));
  }

  function deleteFile(id) {
    setState((s) => ({ ...s, files: s.files.filter((f) => f.id !== id) }));
  }

  function setTemplateId(templateId) {
    setState((s) => ({ ...s, templateId }));
  }

  const stats = useMemo(() => {
    const byCategory = {};
    state.achievements.forEach((a) => {
      byCategory[a.category] = (byCategory[a.category] || 0) + 1;
    });
    return {
      totalAchievements: state.achievements.length,
      totalFiles: state.files.length,
      byCategory,
    };
  }, [state.achievements, state.files]);

  const value = {
    ...state,
    stats,
    addAchievement,
    deleteAchievement,
    addFiles,
    deleteFile,
    setTemplateId,
  };

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error("usePortfolio يجب أن يُستخدم داخل PortfolioProvider");
  return ctx;
}
