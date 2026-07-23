import React, { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);
const STORAGE_KEY = "injazak_auth_user";
const USERS_KEY = "injazak_users";

function readUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}
function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved) setUser(saved);
    } catch {
      /* ignore */
    }
    setLoading(false);
  }, []);

  function persist(nextUser) {
    setUser(nextUser);
    if (nextUser) localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
    else localStorage.removeItem(STORAGE_KEY);
  }

  // تسجيل حساب جديد (محاكاة — تُحفظ البيانات محليًا في المتصفح)
  function signup({ fullName, email, password, subject, school, plan }) {
    const users = readUsers();
    if (users.some((u) => u.email === email)) {
      throw new Error("هذا البريد الإلكتروني مسجّل مسبقًا");
    }
    const newUser = {
      id: crypto.randomUUID(),
      fullName,
      email,
      password, // ملاحظة: هذا تخزين محاكاة فقط لأغراض العرض التجريبي، غير آمن لبيئة إنتاج فعلية
      subject: subject || "",
      school: school || "",
      stage: "",
      plan: plan || "free",
      createdAt: new Date().toISOString(),
    };
    users.push(newUser);
    writeUsers(users);
    const { password: _pw, ...safeUser } = newUser;
    persist(safeUser);
    return safeUser;
  }

  // تسجيل الدخول (محاكاة)
  function login({ email, password }) {
    const users = readUsers();
    const found = users.find((u) => u.email === email && u.password === password);
    if (!found) {
      throw new Error("البريد الإلكتروني أو كلمة المرور غير صحيحة");
    }
    const { password: _pw, ...safeUser } = found;
    persist(safeUser);
    return safeUser;
  }

  function logout() {
    persist(null);
  }

  function updateProfile(patch) {
    const users = readUsers();
    const idx = users.findIndex((u) => u.id === user?.id);
    const nextUser = { ...user, ...patch };
    if (idx !== -1) {
      users[idx] = { ...users[idx], ...patch };
      writeUsers(users);
    }
    persist(nextUser);
    return nextUser;
  }

  // تغيير خطة الاشتراك (محاكاة — بدون بوابة دفع فعلية)
  function upgradePlan(planId) {
    return updateProfile({ plan: planId });
  }

  function changePassword({ currentPassword, newPassword }) {
    const users = readUsers();
    const idx = users.findIndex((u) => u.id === user?.id);
    if (idx === -1) throw new Error("تعذّر العثور على الحساب");
    if (users[idx].password !== currentPassword) {
      throw new Error("كلمة المرور الحالية غير صحيحة");
    }
    users[idx].password = newPassword;
    writeUsers(users);
  }

  const value = {
    user,
    isAuthenticated: !!user,
    loading,
    login,
    signup,
    logout,
    updateProfile,
    changePassword,
    upgradePlan,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth يجب أن يُستخدم داخل AuthProvider");
  return ctx;
}
