import React, { useState, useRef } from "react";
import {
  X, Phone, Star, Clock, Users, CheckCircle,
  ChevronLeft, Send, MapPin, Copy, Check
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useLang } from "../context/LangContext";
import { sendTelegramNotification, generateBookingId } from "../utils/telegram";
import { getAvatarUrl } from "../data/doctors";

function getTodayStr() { return new Date().toISOString().split("T")[0]; }
function formatDate(str, locale) {
  if (!str) return "";
  const l = locale === "uz" ? "uz-UZ" : locale === "ru" ? "ru-RU" : "en-US";
  return new Date(str).toLocaleDateString(l, { year: "numeric", month: "long", day: "numeric" });
}

export default function BookingModal({ doctor, onClose }) {
  const { user } = useAuth();
  const { t, lang } = useLang();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: user?.name || "", phone: user?.phone || "",
    date: "", time: "", complaint: "",
  });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [bookingId, setBookingId] = useState("");
  const [copied, setCopied] = useState(false);
  const bookingIdRef = useRef("");

  const spec = doctor.specialty[lang] || doctor.specialty.uz;
  const addr = doctor.address[lang] || doctor.address.uz;
  const clinicName = doctor.clinic[lang] || doctor.clinic.uz;
  const aboutText = doctor.about[lang] || doctor.about.uz;

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setErrors((er) => ({ ...er, [e.target.name]: "" }));
  };

  const handleSubmit = async () => {
    const errs = {};
    if (!form.name.trim()) errs.name = t.errName;
    if (!form.phone.trim()) errs.phone = t.errPhone;
    if (!form.date) errs.date = t.errDate;
    if (!form.time) errs.time = t.errTime;
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setSending(true);
    const id = generateBookingId();
    bookingIdRef.current = id;
    setBookingId(id);

    await sendTelegramNotification({
      doctor: { name: doctor.name, specialty: spec, phone: doctor.phone, clinic: clinicName },
      user: { name: form.name, phone: form.phone },
      date: form.date,
      time: form.time,
      complaint: form.complaint,
      lang,
      bookingId: id,
    });

    // Save to localStorage history
    const history = JSON.parse(localStorage.getItem("medbook_bookings") || "[]");
    history.unshift({
      id, doctorName: doctor.name, specialty: spec,
      date: form.date, time: form.time, patientName: form.name,
      phone: form.phone, createdAt: new Date().toISOString(),
    });
    localStorage.setItem("medbook_bookings", JSON.stringify(history.slice(0, 50)));

    setSending(false);
    setStep(3);
  };

  const copyId = () => {
    navigator.clipboard.writeText(bookingIdRef.current || bookingId).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl animate-scale-in">

        {/* Top bar */}
        <div className="flex items-center justify-between p-5 pb-0">
          {step === 2 ? (
            <button onClick={() => setStep(1)} className="flex items-center gap-1 text-gray-400 hover:text-gray-700 text-sm font-medium transition-colors">
              <ChevronLeft className="w-4 h-4" /> {t.back}
            </button>
          ) : <div />}
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
            <X className="w-4 h-4 text-gray-600" />
          </button>
        </div>

        {/* ── STEP 1: Doctor Details ── */}
        {step === 1 && (
          <div className="p-5 animate-slide-up">
            <div className="flex items-start gap-4 mb-5">
              <img src={getAvatarUrl(doctor)} alt={doctor.name}
                className="w-20 h-20 rounded-2xl object-cover bg-gray-100 flex-shrink-0 border-2 border-white shadow-md" />
              <div className="flex-1 min-w-0">
                <h2 className="font-display font-bold text-gray-900 text-lg leading-tight mb-1">{doctor.name}</h2>
                <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-blue-50 text-blue-700 mb-2">{spec}</span>
                <div className="flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span className="text-sm font-bold text-gray-800">{doctor.rating}</span>
                  <span className="text-xs text-gray-400">/ 5.0</span>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100/50 rounded-2xl p-3.5">
                <div className="flex items-center gap-1.5 mb-1 text-blue-400"><Users className="w-3.5 h-3.5" /><span className="text-xs">{t.patients}</span></div>
                <p className="text-xl font-bold text-blue-800">{doctor.patients.toLocaleString()}</p>
              </div>
              <div className="bg-gradient-to-br from-teal-50 to-teal-100/50 rounded-2xl p-3.5">
                <div className="flex items-center gap-1.5 mb-1 text-teal-400"><Clock className="w-3.5 h-3.5" /><span className="text-xs">{t.experience}</span></div>
                <p className="text-xl font-bold text-teal-800">{doctor.experience}</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-blue-50 border border-blue-100 mb-3">
              <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium">{t.phone}</p>
                <p className="font-bold text-blue-800">{doctor.phone}</p>
              </div>
            </div>

            {/* Location */}
            <a href={doctor.mapUrl} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-3 p-3.5 rounded-2xl bg-green-50 border border-green-100 mb-4 hover:bg-green-100 transition-colors group">
              <div className="w-9 h-9 bg-green-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-400 font-medium">{t.location}</p>
                <p className="font-semibold text-green-800 text-sm truncate">{addr}</p>
              </div>
              <span className="text-xs text-green-600 font-bold flex-shrink-0 group-hover:underline">{t.clinicMap} →</span>
            </a>

            {/* About */}
            <div className="bg-gray-50 rounded-2xl p-4 mb-4">
              <h4 className="text-sm font-bold text-gray-700 mb-2">{t.about}</h4>
              <p className="text-sm text-gray-500 leading-relaxed">{aboutText}</p>
            </div>

            {/* Schedule */}
            <div className="mb-5">
              <h4 className="text-sm font-bold text-gray-700 mb-2.5">{t.schedule}</h4>
              <div className="flex flex-wrap gap-2">
                {doctor.schedule.map((time) => (
                  <span key={time} className="text-xs px-3 py-1.5 rounded-xl bg-blue-50 text-blue-700 border border-blue-100 font-bold">{time}</span>
                ))}
              </div>
            </div>

            <button onClick={() => setStep(2)}
              className="w-full py-4 rounded-2xl text-white font-bold text-base hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-blue-200"
              style={{ background: "linear-gradient(135deg,#1e3a8a,#0369a1)" }}>
              {t.bookBtn} →
            </button>
          </div>
        )}

        {/* ── STEP 2: Booking Form ── */}
        {step === 2 && (
          <div className="p-5 animate-slide-up">
            {/* Doctor mini header */}
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl mb-5">
              <img src={getAvatarUrl(doctor)} alt={doctor.name} className="w-12 h-12 rounded-xl object-cover" />
              <div>
                <h2 className="font-bold text-gray-900 text-sm">{t.bookTitle}</h2>
                <p className="text-xs text-gray-400">{doctor.name} · {spec}</p>
              </div>
            </div>

            <div className="space-y-4">
              {/* Name & Phone */}
              {[
                { label: t.nameLabel, name: "name", placeholder: t.namePlaceholder },
                { label: t.phoneLabel, name: "phone", placeholder: t.phonePlaceholder },
              ].map(({ label, name, placeholder }) => (
                <div key={name}>
                  <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">{label}</label>
                  <input name={name} value={form[name]} onChange={handleChange} placeholder={placeholder}
                    className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:ring-2 focus:ring-blue-200 ${errors[name] ? "border-red-300 bg-red-50" : "border-gray-200 bg-gray-50 focus:bg-white"}`} />
                  {errors[name] && <p className="text-xs text-red-500 mt-1 font-medium">{errors[name]}</p>}
                </div>
              ))}

              {/* Date */}
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">{t.dateLabel}</label>
                <input type="date" name="date" value={form.date} min={getTodayStr()} onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:ring-2 focus:ring-blue-200 ${errors.date ? "border-red-300 bg-red-50" : "border-gray-200 bg-gray-50 focus:bg-white"}`} />
                {errors.date && <p className="text-xs text-red-500 mt-1 font-medium">{errors.date}</p>}
              </div>

              {/* Time slots */}
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide">{t.timeLabel}</label>
                <div className="grid grid-cols-4 gap-2">
                  {doctor.schedule.map((time) => (
                    <button key={time} onClick={() => { setForm((f) => ({ ...f, time })); setErrors((e) => ({ ...e, time: "" })); }}
                      className={`py-2.5 rounded-xl text-sm font-bold border transition-all ${
                        form.time === time
                          ? "text-white border-transparent shadow-md"
                          : "border-gray-200 text-gray-600 bg-white hover:border-blue-300 hover:text-blue-600"
                      }`}
                      style={form.time === time ? { background: "linear-gradient(135deg,#1e3a8a,#0369a1)" } : {}}>
                      {time}
                    </button>
                  ))}
                </div>
                {errors.time && <p className="text-xs text-red-500 mt-1 font-medium">{errors.time}</p>}
              </div>

              {/* Complaint */}
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">{t.complaintLabel}</label>
                <textarea name="complaint" value={form.complaint} onChange={handleChange}
                  placeholder={t.complaintPlaceholder} rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white text-sm focus:ring-2 focus:ring-blue-200 transition-all resize-none" />
              </div>
            </div>

            {/* Telegram info */}
            <div className="flex items-center gap-3 bg-sky-50 border border-sky-200 rounded-2xl px-4 py-3 mt-4">
              <div className="w-8 h-8 bg-sky-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <Send className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-xs font-bold text-sky-800">@brondoktorbot</p>
                <p className="text-xs text-sky-600">{t.bookInfo}</p>
              </div>
            </div>

            <button onClick={handleSubmit} disabled={sending}
              className="w-full mt-4 py-4 rounded-2xl text-white font-bold text-base hover:opacity-90 active:scale-95 disabled:opacity-60 transition-all shadow-lg shadow-blue-200"
              style={{ background: "linear-gradient(135deg,#1e3a8a,#0369a1)" }}>
              {sending ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="40" strokeDashoffset="10" />
                  </svg>
                  {t.sending}
                </span>
              ) : `${t.confirmBtn} ✓`}
            </button>
          </div>
        )}

        {/* ── STEP 3: Success ── */}
        {step === 3 && (
          <div className="p-6 text-center animate-scale-in">
            {/* Success icon */}
            <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-200">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
            <h2 className="font-display font-bold text-gray-900 text-2xl mb-1">{t.successTitle}</h2>
            <p className="text-gray-400 text-sm mb-4">{t.successMsg}</p>

            {/* Telegram badge */}
            <div className="inline-flex items-center gap-2 bg-sky-50 border border-sky-200 rounded-full px-4 py-2 mb-5">
              <Send className="w-3.5 h-3.5 text-sky-500" />
              <span className="text-sm text-sky-700 font-bold">@brondoktorbot {t.tgSent} ✓</span>
            </div>

            {/* Booking ID */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-4 mb-4">
              <p className="text-xs text-gray-400 font-medium mb-1">Buyurtma raqami</p>
              <div className="flex items-center justify-center gap-3">
                <span className="font-display font-bold text-blue-800 text-xl tracking-wider">{bookingId}</span>
                <button onClick={copyId} className={`p-2 rounded-xl transition-all ${copied ? "bg-green-100 text-green-600" : "bg-blue-100 text-blue-600 hover:bg-blue-200"}`}>
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-xs text-gray-400 mt-1">Ushbu raqamni saqlang</p>
            </div>

            {/* Summary */}
            <div className="bg-gray-50 rounded-2xl p-4 text-left space-y-2.5 mb-4">
              {[
                [t.summaryDoctor, doctor.name],
                [t.summarySpec, spec],
                [t.summaryPatient, form.name],
                [t.phone, form.phone],
                [t.summaryDate, formatDate(form.date, lang)],
                [t.summaryTime, `${form.time}`],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-2 items-start">
                  <span className="text-xs text-gray-400 font-medium flex-shrink-0">{k}</span>
                  <span className="text-xs font-bold text-gray-800 text-right leading-tight">{v}</span>
                </div>
              ))}
            </div>

            {/* Doctor phone */}
            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-blue-50 border border-blue-100 mb-4">
              <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone className="w-4 h-4 text-white" />
              </div>
              <div className="text-left">
                <p className="text-xs text-gray-400">{t.doctorPhone}</p>
                <p className="font-bold text-blue-800">{doctor.phone}</p>
              </div>
            </div>

            <button onClick={onClose}
              className="w-full py-3.5 rounded-2xl bg-gray-100 text-gray-700 font-bold text-sm hover:bg-gray-200 transition-colors">
              {t.close}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
