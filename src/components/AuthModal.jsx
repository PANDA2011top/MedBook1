import React, { useState } from "react";
import { X, User, Phone, Lock, Eye, EyeOff, Stethoscope } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useLang } from "../context/LangContext";

export default function AuthModal({ onClose }) {
  const { login, register } = useAuth();
  const { t } = useLang();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", phone: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setErrors((er) => ({ ...er, [e.target.name]: "", general: "" }));
  };

  const handleSubmit = async () => {
    const errs = {};
    if (mode === "register" && !form.name.trim()) errs.name = t.errName;
    if (!form.phone.trim()) errs.phone = t.errPhone;
    if (form.password.length < 6) errs.password = t.errPassLen;
    if (mode === "register" && form.password !== form.confirm) errs.confirm = t.errPassMatch;
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 500));
    const result = mode === "login" ? login(form.phone, form.password) : register(form.name, form.phone, form.password);
    setLoading(false);

    if (result.success) { onClose(); }
    else { setErrors({ general: t[result.errorKey] }); }
  };

  const switchMode = () => {
    setMode((m) => (m === "login" ? "register" : "login"));
    setErrors({});
    setForm({ name: "", phone: "", password: "", confirm: "" });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl w-full max-w-sm shadow-2xl overflow-hidden animate-scale-in">
        <div className="relative bg-gradient-to-br from-[#1e3a8a] to-[#0369a1] p-7 text-center">
          <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
            <X className="w-4 h-4 text-white" />
          </button>
          <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <Stethoscope className="w-7 h-7 text-white" />
          </div>
          <h2 className="font-display font-bold text-white text-xl">{mode === "login" ? t.loginTitle : t.registerTitle}</h2>
          <p className="text-blue-200 text-sm mt-1">{mode === "login" ? t.loginSubtitle : t.registerSubtitle}</p>
        </div>

        <div className="p-6 space-y-3">
          {errors.general && <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-2.5 text-sm text-red-600">{errors.general}</div>}

          {mode === "register" && (
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">{t.nameLabel}</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input name="name" value={form.name} onChange={handleChange} placeholder={t.namePlaceholder}
                  className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm focus:ring-2 focus:ring-blue-200 transition-all ${errors.name ? "border-red-300 bg-red-50" : "border-gray-200 bg-gray-50"}`} />
              </div>
              {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
            </div>
          )}

          {[{ label: t.phoneLabel, name: "phone", placeholder: t.phonePlaceholder, Icon: Phone },
            { label: t.passwordLabel, name: "password", placeholder: t.passPlaceholder, Icon: Lock, isPass: true }].map(({ label, name, placeholder, Icon, isPass }) => (
            <div key={name}>
              <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">{label}</label>
              <div className="relative">
                <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input name={name} type={isPass ? (showPass ? "text" : "password") : "text"} value={form[name]} onChange={handleChange} placeholder={placeholder}
                  className={`w-full pl-10 pr-10 py-3 rounded-xl border text-sm focus:ring-2 focus:ring-blue-200 transition-all ${errors[name] ? "border-red-300 bg-red-50" : "border-gray-200 bg-gray-50"}`} />
                {isPass && (
                  <button type="button" onClick={() => setShowPass((s) => !s)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                )}
              </div>
              {errors[name] && <p className="text-xs text-red-500 mt-1">{errors[name]}</p>}
            </div>
          ))}

          {mode === "register" && (
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">{t.confirmLabel}</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input name="confirm" type={showPass ? "text" : "password"} value={form.confirm} onChange={handleChange} placeholder={t.passPlaceholder}
                  className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm focus:ring-2 focus:ring-blue-200 transition-all ${errors.confirm ? "border-red-300 bg-red-50" : "border-gray-200 bg-gray-50"}`} />
              </div>
              {errors.confirm && <p className="text-xs text-red-500 mt-1">{errors.confirm}</p>}
            </div>
          )}

          <button onClick={handleSubmit} disabled={loading}
            className="w-full py-3 rounded-2xl text-white font-semibold text-sm hover:opacity-90 active:scale-95 disabled:opacity-70 transition-all"
            style={{ background: "linear-gradient(135deg,#1e3a8a,#0369a1)" }}>
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="40" strokeDashoffset="10" /></svg>
                {t.loading}
              </span>
            ) : mode === "login" ? t.loginBtn : t.registerTitle}
          </button>

          <p className="text-center text-sm text-gray-400">
            {mode === "login" ? t.noAccount : t.hasAccount}{" "}
            <button onClick={switchMode} className="text-blue-700 font-semibold hover:text-blue-900 transition-colors">
              {mode === "login" ? t.switchToRegister : t.switchToLogin}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
