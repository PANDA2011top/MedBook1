import React, { useState, useMemo } from "react";
import {
  Search, Stethoscope, LogIn, LogOut, UserCircle,
  Lock, Phone, MapPin, Star, Users, Clock,
  ChevronRight, Globe, Menu, X, Calendar,
  Shield, Heart, Award, CheckCircle, History,
  ChevronDown, ArrowRight
} from "lucide-react";
import { doctors, categories, getAvatarUrl } from "./data/doctors";
import { useAuth } from "./context/AuthContext";
import { useLang } from "./context/LangContext";
import AuthModal from "./components/AuthModal";
import BookingModal from "./components/BookingModal";

const LANGS = [
  { code: "uz", label: "O'zbek", flag: "🇺🇿" },
  { code: "ru", label: "Русский", flag: "🇷🇺" },
  { code: "en", label: "English", flag: "🇬🇧" },
];

// ── Testimonials ──
const TESTIMONIALS = {
  uz: [
    { name: "Aziza K.", text: "Doktor juda yaxshi mutaxassis. Muammomni tezda aniqlab, davolanishni boshladi. Juda mamnunman!", rating: 5, spec: "Kardiologiya" },
    { name: "Bobur T.", text: "Sayt orqali band qilish juda qulay! 5 daqiqada yozildim, doktor vaqtida qabul qildi.", rating: 5, spec: "Nevrologiya" },
    { name: "Malika R.", text: "Klinika toza, doktorlar malakali. Farzandimni pediatrga olib bordim — juda yaxshi munosabat.", rating: 5, spec: "Pediatriya" },
    { name: "Jasur N.", text: "Telegram botga kelgan tasdiqlash xabari qulay. Band qilish tizimi zo'r ishlaydi!", rating: 5, spec: "Ortopediya" },
  ],
  ru: [
    { name: "Азиза К.", text: "Врач — настоящий профессионал. Быстро определил проблему и назначил лечение. Очень довольна!", rating: 5, spec: "Кардиология" },
    { name: "Бобур Т.", text: "Запись через сайт очень удобна! За 5 минут записался, доктор принял вовремя.", rating: 5, spec: "Неврология" },
    { name: "Малика Р.", text: "Клиника чистая, врачи квалифицированные. Повела ребёнка к педиатру — отличное отношение.", rating: 5, spec: "Педиатрия" },
    { name: "Жасур Н.", text: "Подтверждение в Telegram боте — очень удобно. Система бронирования работает отлично!", rating: 5, spec: "Ортопедия" },
  ],
  en: [
    { name: "Aziza K.", text: "The doctor is a true professional. Quickly identified the problem and started treatment. Very satisfied!", rating: 5, spec: "Cardiology" },
    { name: "Bobur T.", text: "Online booking is very convenient! Registered in 5 minutes, doctor received me on time.", rating: 5, spec: "Neurology" },
    { name: "Malika R.", text: "Clean clinic, qualified doctors. Took my child to the pediatrician — excellent attitude.", rating: 5, spec: "Pediatrics" },
    { name: "Jasur N.", text: "Telegram bot confirmation is very handy. The booking system works great!", rating: 5, spec: "Orthopedics" },
  ],
};

const WHY_US = {
  uz: [
    { icon: Shield, title: "Ishonchli", desc: "10+ yillik tajriba va minglab mamnun bemorlar" },
    { icon: Award, title: "Malakali doktorlar", desc: "Har bir mutaxassis sertifikatlangan va tajribali" },
    { icon: Clock, title: "Tez xizmat", desc: "Online band qilish va minimal kutish vaqti" },
    { icon: Heart, title: "Bemor birinchi", desc: "Har bir bemorga individual yondashuv" },
  ],
  ru: [
    { icon: Shield, title: "Надёжно", desc: "10+ лет опыта и тысячи довольных пациентов" },
    { icon: Award, title: "Квалифицированные врачи", desc: "Каждый специалист сертифицирован и опытен" },
    { icon: Clock, title: "Быстрое обслуживание", desc: "Онлайн запись и минимальное время ожидания" },
    { icon: Heart, title: "Пациент на первом месте", desc: "Индивидуальный подход к каждому пациенту" },
  ],
  en: [
    { icon: Shield, title: "Reliable", desc: "10+ years of experience and thousands of satisfied patients" },
    { icon: Award, title: "Qualified Doctors", desc: "Every specialist is certified and experienced" },
    { icon: Clock, title: "Fast Service", desc: "Online booking and minimal waiting time" },
    { icon: Heart, title: "Patient First", desc: "Individual approach to every patient" },
  ],
};

// ── Doctor Card ──
function DoctorCard({ doctor, lang, t, isLoggedIn, onSelect }) {
  const spec = doctor.specialty[lang] || doctor.specialty.uz;
  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer" onClick={() => onSelect(doctor)}>
      <div className="relative h-52 bg-gray-100 overflow-hidden">
        <img src={getAvatarUrl(doctor)} alt={doctor.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/95 backdrop-blur-sm rounded-full px-2.5 py-1 shadow-sm">
          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
          <span className="text-xs font-bold text-gray-800">{doctor.rating}</span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-display font-bold text-[#cc2222] text-base leading-tight mb-1 line-clamp-2">{doctor.name}</h3>
        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-3">{spec}</p>
        <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{doctor.experience} {t.experience}</span>
          <span className="flex items-center gap-1"><Users className="w-3 h-3" />{doctor.patients.toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-1.5 mb-4 text-xs text-gray-500">
          <Phone className="w-3 h-3" /><span>{doctor.phone}</span>
        </div>
        <button
          className={`w-full py-2.5 rounded-xl text-sm font-bold transition-all duration-200 flex items-center justify-center gap-1.5 ${isLoggedIn ? "text-white hover:opacity-90 shadow-md" : "bg-gray-100 text-gray-500 hover:bg-gray-200"}`}
          style={isLoggedIn ? { background: "linear-gradient(135deg,#0db8a0,#0369a1)" } : {}}>
          {!isLoggedIn && <Lock className="w-3.5 h-3.5" />}
          {isLoggedIn ? t.detailBtn : t.loginBtn}
        </button>
      </div>
    </div>
  );
}

// ── Booking History Modal ──
function BookingHistory({ onClose, t, lang }) {
  const bookings = JSON.parse(localStorage.getItem("medbook_bookings") || "[]");
  const formatD = (str) => {
    if (!str) return "";
    return new Date(str).toLocaleDateString(lang === "uz" ? "uz-UZ" : lang === "ru" ? "ru-RU" : "en-US", { year: "numeric", month: "short", day: "numeric" });
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-md max-h-[80vh] overflow-hidden shadow-2xl flex flex-col">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-blue-600" />
            <h2 className="font-bold text-gray-900">
              {lang === "uz" ? "Buyurtmalar tarixi" : lang === "ru" ? "История записей" : "Booking History"}
            </h2>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center">
            <X className="w-4 h-4 text-gray-600" />
          </button>
        </div>
        <div className="overflow-y-auto flex-1 p-4 space-y-3">
          {bookings.length === 0 ? (
            <div className="text-center py-10">
              <Calendar className="w-10 h-10 text-gray-200 mx-auto mb-3" />
              <p className="text-gray-400 text-sm font-medium">
                {lang === "uz" ? "Hali buyurtma yo'q" : lang === "ru" ? "Нет записей" : "No bookings yet"}
              </p>
            </div>
          ) : bookings.map((b) => (
            <div key={b.id} className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <p className="font-bold text-gray-900 text-sm">{b.doctorName}</p>
                  <p className="text-xs text-blue-600 font-medium">{b.specialty}</p>
                </div>
                <span className="text-xs bg-emerald-100 text-emerald-700 font-bold px-2.5 py-1 rounded-full flex-shrink-0">✓</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-500">
                <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{formatD(b.date)}</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{b.time}</span>
              </div>
              <div className="mt-2 pt-2 border-t border-gray-200">
                <p className="text-xs text-gray-400 font-mono">{b.id}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════
//  MAIN APP
// ═══════════════════════════════════════════
export default function App() {
  const { user, logout } = useAuth();
  const { t, lang, switchLang } = useLang();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState(null);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [showAuth, setShowAuth] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [view, setView] = useState("home");

  const filteredDoctors = useMemo(() => {
    return doctors.filter((d) => {
      const matchCat = !activeCategory || d.categoryId === activeCategory;
      const spec = (d.specialty[lang] || d.specialty.uz).toLowerCase();
      const matchSearch = !search || d.name.toLowerCase().includes(search.toLowerCase()) || spec.includes(search.toLowerCase()) || d.phone.includes(search);
      return matchCat && matchSearch;
    });
  }, [activeCategory, search, lang]);

  const handleSelectDoctor = (doc) => {
    if (!user) { setShowAuth(true); return; }
    setSelectedDoctor(doc);
  };

  const handleViewDoctors = (catId) => {
    setActiveCategory(catId || null);
    setView("doctors");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const testimonials = TESTIMONIALS[lang] || TESTIMONIALS.uz;
  const whyUs = WHY_US[lang] || WHY_US.uz;

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ══ NAVBAR ══ */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button onClick={() => { setView("home"); window.scrollTo({ top: 0 }); }} className="flex items-center gap-2.5 flex-shrink-0">
              <div className="w-10 h-10 rounded-2xl flex items-center justify-center shadow-md" style={{ background: "linear-gradient(135deg,#1e3a8a,#0369a1)" }}>
                <Stethoscope className="w-5 h-5 text-white" />
              </div>
              <div className="leading-none hidden sm:block">
                <span className="font-display font-bold text-[#1e3a8a] text-xl block">MedBook</span>
                <span className="text-[10px] text-gray-400 font-medium">@brondoktorbot</span>
              </div>
            </button>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-1">
              {[
                { label: t.nav.home, action: () => setView("home") },
                { label: t.nav.doctors, action: () => handleViewDoctors(null) },
                { label: t.nav.categories, action: () => { setView("home"); setTimeout(() => document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" }), 100); } },
                { label: t.nav.about, action: () => { setView("home"); setTimeout(() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }), 100); } },
                { label: t.nav.contact, action: () => { setView("home"); setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 100); } },
              ].map(({ label, action }) => (
                <button key={label} onClick={action} className="px-4 py-2 rounded-xl text-sm font-semibold text-gray-600 hover:text-blue-800 hover:bg-blue-50 transition-all">{label}</button>
              ))}
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              {/* Lang switcher */}
              <div className="relative">
                <button onClick={() => setShowLangMenu((s) => !s)}
                  className="flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors">
                  <Globe className="w-3.5 h-3.5 text-gray-500" />
                  <span>{LANGS.find((l) => l.code === lang)?.flag}</span>
                  <span className="hidden sm:inline text-gray-600">{LANGS.find((l) => l.code === lang)?.label}</span>
                  <ChevronDown className="w-3 h-3 text-gray-400" />
                </button>
                {showLangMenu && (
                  <div className="absolute right-0 top-full mt-2 bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden z-50 min-w-[150px]">
                    {LANGS.map((l) => (
                      <button key={l.code} onClick={() => { switchLang(l.code); setShowLangMenu(false); }}
                        className={`w-full flex items-center gap-3 px-4 py-3 text-sm hover:bg-gray-50 transition-colors ${lang === l.code ? "bg-blue-50 text-blue-700 font-bold" : "text-gray-700 font-medium"}`}>
                        <span className="text-base">{l.flag}</span><span>{l.label}</span>
                        {lang === l.code && <CheckCircle className="w-4 h-4 ml-auto text-blue-500" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Auth */}
              {user ? (
                <div className="flex items-center gap-2">
                  <button onClick={() => setShowHistory(true)} className="hidden sm:flex items-center gap-1.5 text-xs text-gray-500 hover:text-blue-600 border border-gray-200 rounded-xl px-3 py-2 transition-colors font-semibold">
                    <History className="w-3.5 h-3.5" />
                    <span className="hidden md:inline">
                      {lang === "uz" ? "Tarix" : lang === "ru" ? "История" : "History"}
                    </span>
                  </button>
                  <div className="hidden md:flex items-center gap-2 bg-blue-50 rounded-xl px-3 py-2">
                    <UserCircle className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-bold text-blue-700">{user.name}</span>
                  </div>
                  <button onClick={logout} className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-red-500 border border-gray-200 rounded-xl px-3 py-2 transition-colors font-semibold">
                    <LogOut className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{t.logoutBtn}</span>
                  </button>
                </div>
              ) : (
                <button onClick={() => setShowAuth(true)}
                  className="flex items-center gap-2 text-white text-sm font-bold px-4 py-2 rounded-xl hover:opacity-90 transition-opacity shadow-md"
                  style={{ background: "linear-gradient(135deg,#1e3a8a,#0369a1)" }}>
                  <LogIn className="w-4 h-4" />
                  {t.loginBtn}
                </button>
              )}

              {/* Mobile menu toggle */}
              <button onClick={() => setMobileMenu((s) => !s)} className="lg:hidden w-9 h-9 flex items-center justify-center rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors">
                {mobileMenu ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Mobile nav */}
          {mobileMenu && (
            <div className="lg:hidden border-t border-gray-100 py-3 space-y-1">
              {[
                { label: t.nav.home, action: () => { setView("home"); setMobileMenu(false); } },
                { label: t.nav.doctors, action: () => { handleViewDoctors(null); setMobileMenu(false); } },
                { label: lang === "uz" ? "Tarix" : lang === "ru" ? "История" : "History", action: () => { setShowHistory(true); setMobileMenu(false); }, show: !!user },
              ].filter(i => i.show !== false).map(({ label, action }) => (
                <button key={label} onClick={action} className="w-full text-left px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 rounded-xl transition-colors">{label}</button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* ══════════════════════════════ HOME ══════════════════════════════ */}
      {view === "home" && (
        <>
          {/* ── HERO ── */}
          <section className="relative overflow-hidden" style={{ background: "linear-gradient(135deg,#0f2460 0%,#1e3a8a 40%,#0369a1 75%,#0db8a0 100%)" }}>
            {/* Decorative circles */}
            <div className="absolute inset-0 overflow-hidden">
              {[120, 200, 80, 160, 240].map((size, i) => (
                <div key={i} className="absolute rounded-full bg-white/5"
                  style={{ width: size, height: size, left: `${[10, 70, 40, 85, 20][i]}%`, top: `${[10, 5, 60, 70, 80][i]}%`, transform: "translate(-50%,-50%)" }} />
              ))}
            </div>
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                <div>
                  <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-2 mb-5">
                    <div className="w-2 h-2 bg-[#0db8a0] rounded-full animate-pulse" />
                    <span className="text-white text-xs font-semibold">@brondoktorbot — online band qilish</span>
                  </div>
                  <h1 className="font-display font-bold text-white text-4xl sm:text-6xl leading-[1.1] mb-5">
                    {t.hero.title}<br />
                    <span className="text-[#7dd3fc]">{t.hero.titleBold}</span>
                  </h1>
                  <p className="text-blue-100 text-lg mb-8 leading-relaxed max-w-lg">{t.hero.subtitle}</p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button onClick={() => handleViewDoctors(null)}
                      className="flex items-center justify-center gap-2 bg-white text-blue-800 font-bold px-8 py-4 rounded-2xl hover:bg-blue-50 transition-colors shadow-xl text-base">
                      {t.hero.btn1} <ArrowRight className="w-4 h-4" />
                    </button>
                    <a href="#about" className="flex items-center justify-center gap-2 border-2 border-white/30 text-white font-semibold px-8 py-4 rounded-2xl hover:bg-white/10 transition-colors text-base">
                      {t.hero.btn2}
                    </a>
                  </div>
                </div>

                {/* Stats cards */}
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { value: "40+", label: t.stats.doctors, icon: "🩺", color: "from-blue-500/30 to-blue-600/20" },
                    { value: "12K+", label: t.stats.patients, icon: "👥", color: "from-teal-500/30 to-teal-600/20" },
                    { value: "15+", label: t.stats.experience, icon: "⭐", color: "from-amber-500/30 to-amber-600/20" },
                    { value: `${categories.length}`, label: t.stats.categories, icon: "🏥", color: "from-purple-500/30 to-purple-600/20" },
                  ].map(({ value, label, icon, color }) => (
                    <div key={label} className={`bg-gradient-to-br ${color} backdrop-blur-sm rounded-3xl p-5 border border-white/20`}>
                      <div className="text-3xl mb-2">{icon}</div>
                      <p className="font-display font-bold text-white text-3xl leading-none mb-1">{value}</p>
                      <p className="text-blue-100 text-sm font-medium">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ── WHY US ── */}
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {whyUs.map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="text-center p-6 rounded-3xl bg-gray-50 hover:bg-blue-50 transition-colors group">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform"
                      style={{ background: "linear-gradient(135deg,#1e3a8a,#0369a1)" }}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="font-bold text-gray-900 text-sm mb-1">{title}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ── CATEGORIES ── like screenshot 1 */}
          <section id="categories" className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-12">
                <h2 className="font-display font-bold text-[#1e3a8a] text-3xl sm:text-4xl mb-3">{t.catTitle}</h2>
                <p className="text-gray-400 max-w-xl mx-auto">{t.catSubtitle}</p>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 sm:gap-8">
                {categories.map((cat) => (
                  <button key={cat.id} onClick={() => handleViewDoctors(cat.id)}
                    className="flex flex-col items-center gap-3 p-4 sm:p-5 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300 group">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center transition-transform group-hover:scale-110"
                      dangerouslySetInnerHTML={{ __html: cat.svgIcon }} />
                    <span className="text-xs sm:text-sm font-semibold text-gray-700 text-center leading-tight group-hover:text-[#1e3a8a] transition-colors">
                      {cat.name[lang] || cat.name.uz}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* ── FEATURED DOCTORS ── like screenshot 2 */}
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="flex items-end justify-between mb-10">
                <div>
                  <h2 className="font-display font-bold text-[#1e3a8a] text-3xl sm:text-4xl mb-2">{t.doctorsTitle}</h2>
                  <p className="text-gray-400">{t.doctorsSubtitle}</p>
                </div>
                <button onClick={() => handleViewDoctors(null)}
                  className="hidden sm:flex items-center gap-1.5 text-blue-700 font-bold text-sm hover:text-blue-900 transition-colors">
                  {lang === "uz" ? "Barchasi" : lang === "ru" ? "Все" : "View all"} <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {doctors.slice(0, 6).map((doc) => (
                  <DoctorCard key={doc.id} doctor={doc} lang={lang} t={t} isLoggedIn={!!user} onSelect={handleSelectDoctor} />
                ))}
              </div>
              <div className="text-center mt-10">
                <button onClick={() => handleViewDoctors(null)}
                  className="inline-flex items-center gap-2 font-bold px-10 py-4 rounded-2xl text-white hover:opacity-90 transition-all shadow-lg shadow-blue-200 text-base"
                  style={{ background: "linear-gradient(135deg,#1e3a8a,#0369a1)" }}>
                  {t.nav.doctors} <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </section>

          {/* ── HOW IT WORKS ── */}
          <section className="py-16 bg-gradient-to-br from-[#1e3a8a] to-[#0369a1]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-12">
                <h2 className="font-display font-bold text-white text-3xl sm:text-4xl mb-3">
                  {lang === "uz" ? "Qanday ishlaydi?" : lang === "ru" ? "Как это работает?" : "How it works?"}
                </h2>
                <p className="text-blue-200">
                  {lang === "uz" ? "Qabulga yozilish 3 ta oson qadam" : lang === "ru" ? "Запись за 3 простых шага" : "Book in 3 easy steps"}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                  { step: "1", icon: "🔍", title: lang === "uz" ? "Doktor tanlang" : lang === "ru" ? "Выберите врача" : "Choose Doctor", desc: lang === "uz" ? "Bo'lim yoki ismni qidiring" : lang === "ru" ? "Найдите по отделению или имени" : "Search by department or name" },
                  { step: "2", icon: "📅", title: lang === "uz" ? "Vaqt belgilang" : lang === "ru" ? "Выберите время" : "Select Time", desc: lang === "uz" ? "Qulay sana va vaqtni tanlang" : lang === "ru" ? "Выберите удобную дату и время" : "Pick a convenient date and time" },
                  { step: "3", icon: "✅", title: lang === "uz" ? "Tasdiq oling" : lang === "ru" ? "Получите подтверждение" : "Get Confirmation", desc: lang === "uz" ? "@brondoktorbot ga xabar keladi" : lang === "ru" ? "Уведомление придёт в @brondoktorbot" : "Notification sent to @brondoktorbot" },
                ].map(({ step, icon, title, desc }) => (
                  <div key={step} className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-7 border border-white/20 text-center">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 font-display font-bold text-white text-lg">{step}</div>
                    <div className="text-4xl mb-4">{icon}</div>
                    <h3 className="font-bold text-white text-base mb-2">{title}</h3>
                    <p className="text-blue-200 text-sm leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ── TESTIMONIALS ── */}
          <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-10">
                <h2 className="font-display font-bold text-[#1e3a8a] text-3xl sm:text-4xl mb-2">
                  {lang === "uz" ? "Bemorlar fikri" : lang === "ru" ? "Отзывы пациентов" : "Patient Reviews"}
                </h2>
                <p className="text-gray-400">
                  {lang === "uz" ? "Mijozlarimiz nima deydi" : lang === "ru" ? "Что говорят наши пациенты" : "What our patients say"}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {testimonials.map((item, i) => (
                  <div key={i} className="bg-white rounded-3xl p-6 border border-gray-100 hover:shadow-lg transition-shadow">
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(item.rating)].map((_, j) => (
                        <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4 italic">"{item.text}"</p>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-white text-sm flex-shrink-0"
                        style={{ background: "linear-gradient(135deg,#1e3a8a,#0369a1)" }}>
                        {item.name[0]}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 text-sm">{item.name}</p>
                        <p className="text-xs text-blue-600">{item.spec}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ── ABOUT & LOCATION ── */}
          <section id="about" className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="font-display font-bold text-[#1e3a8a] text-3xl sm:text-4xl mb-5">
                    {lang === "uz" ? "Biz haqimizda" : lang === "ru" ? "О нас" : "About Us"}
                  </h2>
                  <p className="text-gray-500 leading-relaxed mb-6 text-base">
                    {lang === "ru"
                      ? "Клиника MedBook — современный многопрофильный медицинский центр в Ташкенте. За 10+ лет работы мы помогли более 12 000 пациентам. Наши врачи — сертифицированные специалисты с богатым опытом."
                      : lang === "en"
                      ? "MedBook Clinic is a modern multi-specialty medical center in Tashkent. Over 10+ years, we've helped more than 12,000 patients. Our doctors are certified specialists with extensive experience."
                      : "MedBook Klinika — Toshkentdagi zamonaviy ko'p tarmoqli tibbiyot markazi. 10+ yil davomida 12 000 dan ortiq bemorga yordam berdik. Doktorlarimiz sertifikatlangan va tajribali mutaxassislar."}
                  </p>
                  <div className="space-y-3 mb-6">
                    {[
                      lang === "uz" ? "40+ tajribali mutaxassis" : lang === "ru" ? "40+ опытных специалистов" : "40+ experienced specialists",
                      lang === "uz" ? "12 ta tibbiyot yo'nalishi" : lang === "ru" ? "12 медицинских направлений" : "12 medical departments",
                      lang === "uz" ? "Zamonaviy diagnostika uskunalari" : lang === "ru" ? "Современное диагностическое оборудование" : "Modern diagnostic equipment",
                      lang === "uz" ? "Online band qilish 24/7" : lang === "ru" ? "Онлайн запись 24/7" : "Online booking 24/7",
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-3">
                        <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                        </div>
                        <span className="text-gray-700 text-sm font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-2xl mb-3">
                    <MapPin className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div><p className="font-bold text-gray-800 text-sm mb-0.5">{t.location}</p><p className="text-gray-500 text-sm">{t.clinicAddr}</p></div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-green-50 rounded-2xl">
                    <Phone className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <div><p className="font-bold text-gray-800 text-sm mb-0.5">{t.phone}</p><p className="text-gray-500 text-sm">+998 71 120 00 00</p></div>
                  </div>
                </div>
                <div className="bg-gray-100 rounded-3xl overflow-hidden h-80 lg:h-96 shadow-lg">
                  <iframe
                    src="https://maps.google.com/maps?q=41.299496,69.240073&z=15&output=embed"
                    className="w-full h-full border-0" title="Klinika" loading="lazy" />
                </div>
              </div>
            </div>
          </section>

          {/* ── CTA ── */}
          <section id="contact" className="py-16 bg-gradient-to-br from-[#0db8a0] to-[#0369a1]">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
              <h2 className="font-display font-bold text-white text-3xl sm:text-4xl mb-4">
                {lang === "uz" ? "Bugun qabulga yoziling!" : lang === "ru" ? "Запишитесь сегодня!" : "Book your appointment today!"}
              </h2>
              <p className="text-white/80 text-lg mb-8">
                {lang === "uz" ? "Sog'ligingizni kechiktirmang. @brondoktorbot orqali tezkor xabar oling." : lang === "ru" ? "Не откладывайте здоровье. Получите уведомление через @brondoktorbot." : "Don't delay your health. Get instant notification via @brondoktorbot."}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button onClick={() => handleViewDoctors(null)}
                  className="bg-white text-blue-800 font-bold px-10 py-4 rounded-2xl hover:bg-blue-50 transition-colors shadow-xl text-base">
                  {t.hero.btn1} →
                </button>
                <a href="https://t.me/brondoktorbot" target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 border-2 border-white/50 text-white font-bold px-8 py-4 rounded-2xl hover:bg-white/10 transition-colors text-base">
                  <span>📱</span> @brondoktorbot
                </a>
              </div>
            </div>
          </section>
        </>
      )}

      {/* ══════════════════════════════ DOCTORS PAGE ══════════════════════════════ */}
      {view === "doctors" && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="mb-8">
            <h1 className="font-display font-bold text-[#1e3a8a] text-3xl mb-1">{t.doctorsTitle}</h1>
            <p className="text-gray-400">{filteredDoctors.length} {lang === "uz" ? "ta mutaxassis" : lang === "ru" ? "специалистов" : "specialists"}</p>
          </div>

          {/* Search */}
          <div className="relative max-w-lg mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={t.searchPlaceholder}
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-gray-200 bg-white shadow-sm text-sm focus:ring-2 focus:ring-blue-200 transition-all" />
          </div>

          {/* Category pills */}
          <div className="flex gap-2 overflow-x-auto pb-3 mb-6 scrollbar-hide">
            <button onClick={() => setActiveCategory(null)}
              className={`flex-shrink-0 px-5 py-2.5 rounded-2xl text-xs font-bold transition-all whitespace-nowrap ${!activeCategory ? "text-white shadow-md shadow-blue-200" : "bg-white text-gray-500 border border-gray-200 hover:border-blue-200"}`}
              style={!activeCategory ? { background: "linear-gradient(135deg,#1e3a8a,#0369a1)" } : {}}>
              {t.filterAll} ({doctors.length})
            </button>
            {categories.map((cat) => {
              const count = doctors.filter(d => d.categoryId === cat.id).length;
              return (
                <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
                  className={`flex-shrink-0 px-5 py-2.5 rounded-2xl text-xs font-bold transition-all whitespace-nowrap ${activeCategory === cat.id ? "text-white shadow-md shadow-blue-200" : "bg-white text-gray-500 border border-gray-200 hover:border-blue-200"}`}
                  style={activeCategory === cat.id ? { background: "linear-gradient(135deg,#1e3a8a,#0369a1)" } : {}}>
                  {cat.name[lang] || cat.name.uz} ({count})
                </button>
              );
            })}
          </div>

          {/* Login notice */}
          {!user && (
            <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-2xl px-5 py-3.5 mb-6">
              <Lock className="w-4 h-4 text-amber-500 flex-shrink-0" />
              <span className="text-sm text-amber-700 font-medium">{t.needLogin}</span>
              <button onClick={() => setShowAuth(true)} className="ml-auto text-sm font-bold text-amber-700 underline hover:text-amber-900">{t.loginBtn}</button>
            </div>
          )}

          {filteredDoctors.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredDoctors.map((doc) => (
                <DoctorCard key={doc.id} doctor={doc} lang={lang} t={t} isLoggedIn={!!user} onSelect={handleSelectDoctor} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24">
              <Search className="w-12 h-12 text-gray-200 mx-auto mb-4" />
              <p className="text-gray-400 font-semibold text-lg">
                {lang === "uz" ? "Doktor topilmadi" : lang === "ru" ? "Врач не найден" : "No doctor found"}
              </p>
              <button onClick={() => { setSearch(""); setActiveCategory(null); }} className="mt-4 text-sm text-blue-600 font-semibold underline">
                {lang === "uz" ? "Tozalash" : lang === "ru" ? "Сбросить" : "Clear filters"}
              </button>
            </div>
          )}
        </div>
      )}

      {/* ── FOOTER ── */}
      <footer className="text-white py-10 mt-10" style={{ background: "linear-gradient(135deg,#0f2460,#1e3a8a)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
                  <Stethoscope className="w-5 h-5 text-white" />
                </div>
                <span className="font-display font-bold text-xl">MedBook</span>
              </div>
              <p className="text-blue-200 text-sm leading-relaxed">{t.tagline}</p>
              <a href="https://t.me/brondoktorbot" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-3 bg-white/10 hover:bg-white/20 transition-colors rounded-xl px-3 py-2">
                <span>📱</span>
                <span className="text-sm font-bold text-white">@brondoktorbot</span>
              </a>
            </div>
            <div>
              <h4 className="font-bold text-white mb-3 text-sm uppercase tracking-wide">
                {lang === "uz" ? "Xizmatlar" : lang === "ru" ? "Услуги" : "Services"}
              </h4>
              <div className="space-y-2">
                {categories.slice(0, 5).map((cat) => (
                  <button key={cat.id} onClick={() => handleViewDoctors(cat.id)}
                    className="block text-blue-200 text-sm hover:text-white transition-colors text-left">
                    {cat.name[lang] || cat.name.uz}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-bold text-white mb-3 text-sm uppercase tracking-wide">{t.nav.contact}</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-blue-200 text-sm"><MapPin className="w-4 h-4 flex-shrink-0" /><span>{t.clinicAddr}</span></div>
                <div className="flex items-center gap-2 text-blue-200 text-sm"><Phone className="w-4 h-4 flex-shrink-0" /><span>+998 71 120 00 00</span></div>
              </div>
            </div>
          </div>
          <div className="border-t border-white/20 pt-5 text-center">
            <p className="text-blue-300 text-xs">© 2025 MedBook Klinika. {t.footer}</p>
          </div>
        </div>
      </footer>

      {/* ── MODALS ── */}
      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
      {selectedDoctor && <BookingModal doctor={selectedDoctor} onClose={() => setSelectedDoctor(null)} />}
      {showHistory && <BookingHistory onClose={() => setShowHistory(false)} t={t} lang={lang} />}
      {showLangMenu && <div className="fixed inset-0 z-30" onClick={() => setShowLangMenu(false)} />}
    </div>
  );
}
