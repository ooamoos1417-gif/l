import React from "react";
import { Link } from "react-router-dom";
import Button from "../components/ui/Button.jsx";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-primary-50 px-6 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-600 font-display text-2xl font-extrabold text-gold-300">
        إ
      </span>
      <h1 className="font-display text-4xl font-extrabold text-primary-900">404</h1>
      <p className="text-primary-600">عذرًا، الصفحة التي تبحث عنها غير موجودة.</p>
      <Button as={Link} to="/" variant="primary">
        العودة للرئيسية
      </Button>
    </div>
  );
}
