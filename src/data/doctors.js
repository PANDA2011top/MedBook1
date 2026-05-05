// Doktorlar rasmlari uchun UI Avatars xizmatidan foydalanamiz
// Haqiqiy rasmlarni src/assets/doctors/ papkasiga qo'yib, img yo'lini o'zgartirish mumkin
const avatar = (name, bg) =>
  `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=${bg}&color=fff&size=300&font-size=0.35&bold=true`;

export const categories = [
  {
    id: "neurology",
    icon: "🧠",
    svgIcon: `<svg viewBox="0 0 64 64" fill="none" stroke="#1e3a8a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M32 8c-8 0-16 6-16 16 0 4 1.5 8 4 11l-2 10h28l-2-10c2.5-3 4-7 4-11 0-10-8-16-16-16z"/>
      <path d="M24 20c0-3 3-5 6-5M38 26c2 0 4-1.5 4-4M20 28c-2 0-3.5 1.5-3.5 3.5M32 16v6M28 36h8"/>
    </svg>`,
    name: { uz: "Nevrologiya", ru: "Неврология", en: "Neurology" },
  },
  {
    id: "orthopedics",
    icon: "🦴",
    svgIcon: `<svg viewBox="0 0 64 64" fill="none" stroke="#1e3a8a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 12c0-3 2-6 5-6s5 3 5 6v4l-5 4-5-4z"/>
      <path d="M25 20v24M20 44c0 3-2 6-5 6s-5-3-5-6 2-6 5-6h10c3 0 5 3 5 6s-2 6-5 6-5-3-5-6"/>
      <circle cx="44" cy="28" r="8"/>
      <line x1="38" y1="22" x2="50" y2="34"/>
    </svg>`,
    name: { uz: "Ortopediya", ru: "Ортопедия", en: "Orthopedics" },
  },
  {
    id: "pediatrics",
    icon: "👶",
    svgIcon: `<svg viewBox="0 0 64 64" fill="none" stroke="#1e3a8a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="32" cy="20" r="10"/>
      <path d="M18 50c0-8 6-14 14-14s14 6 14 14"/>
      <path d="M26 16c-4-6-12-4-12 2 0 4 4 6 8 4"/>
      <path d="M38 16c4-6 12-4 12 2 0 4-4 6-8 4"/>
    </svg>`,
    name: { uz: "Pediatriya", ru: "Педиатрия", en: "Pediatrics" },
  },
  {
    id: "cardiology",
    icon: "❤️",
    svgIcon: `<svg viewBox="0 0 64 64" fill="none" stroke="#1e3a8a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M32 52S10 38 10 22c0-8 6-14 14-14 4 0 8 2 8 2s4-2 8-2c8 0 14 6 14 14 0 16-22 30-22 30z"/>
      <polyline points="18,30 24,24 28,34 34,20 38,28 46,28"/>
    </svg>`,
    name: { uz: "Kardiologiya", ru: "Кардиология", en: "Cardiology" },
  },
  {
    id: "gynecology",
    icon: "🌸",
    svgIcon: `<svg viewBox="0 0 64 64" fill="none" stroke="#1e3a8a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="32" cy="26" r="14"/>
      <path d="M32 40v16M24 48h16"/>
      <circle cx="32" cy="26" r="6"/>
    </svg>`,
    name: { uz: "Ginekologiya", ru: "Гинекология", en: "Gynecology" },
  },
  {
    id: "dermatology",
    icon: "🔬",
    svgIcon: `<svg viewBox="0 0 64 64" fill="none" stroke="#1e3a8a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="28" cy="28" r="16"/>
      <line x1="40" y1="40" x2="54" y2="54"/>
      <circle cx="28" cy="28" r="8"/>
      <path d="M28 12v4M28 40v4M12 28h4M40 28h4"/>
    </svg>`,
    name: { uz: "Dermatologiya", ru: "Дерматология", en: "Dermatology" },
  },
  {
    id: "urology",
    icon: "🫁",
    svgIcon: `<svg viewBox="0 0 64 64" fill="none" stroke="#1e3a8a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="32" cy="30" rx="16" ry="20"/>
      <path d="M20 20c0-6 4-12 12-12s12 6 12 12"/>
      <path d="M24 34c0 4 3 8 8 8s8-4 8-8"/>
      <line x1="32" y1="12" x2="32" y2="8"/>
    </svg>`,
    name: { uz: "Urologiya", ru: "Урология", en: "Urology" },
  },
  {
    id: "ent",
    icon: "👂",
    svgIcon: `<svg viewBox="0 0 64 64" fill="none" stroke="#1e3a8a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 20c0-8 6-14 14-14s14 6 14 14c0 6-4 10-8 14-3 3-4 6-4 10"/>
      <path d="M30 48c0 4 4 6 6 4"/>
      <circle cx="32" cy="52" r="3"/>
      <path d="M26 26c0-4 3-7 6-7s6 3 6 7c0 3-2 5-4 7"/>
    </svg>`,
    name: { uz: "LOR (Quloq-Burun-Tomoq)", ru: "Отоларингология", en: "ENT" },
  },
  {
    id: "ophthalmology",
    icon: "👁️",
    svgIcon: `<svg viewBox="0 0 64 64" fill="none" stroke="#1e3a8a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 32c0 0 8-16 24-16s24 16 24 16-8 16-24 16S8 32 8 32z"/>
      <circle cx="32" cy="32" r="8"/>
      <circle cx="32" cy="32" r="4" fill="#1e3a8a" stroke="none"/>
    </svg>`,
    name: { uz: "Oftalmologiya", ru: "Офтальмология", en: "Ophthalmology" },
  },
  {
    id: "endocrinology",
    icon: "🧬",
    svgIcon: `<svg viewBox="0 0 64 64" fill="none" stroke="#1e3a8a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M32 8c-6 0-10 4-10 10 0 4 2 8 6 10v8c0 4 2 8 4 8s4-4 4-8v-8c4-2 6-6 6-10 0-6-4-10-10-10z"/>
      <path d="M26 44c-4 2-8 6-8 10h28c0-4-4-8-8-10"/>
    </svg>`,
    name: { uz: "Endokrinologiya", ru: "Эндокринология", en: "Endocrinology" },
  },
  {
    id: "therapy",
    icon: "🏥",
    svgIcon: `<svg viewBox="0 0 64 64" fill="none" stroke="#1e3a8a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="10" y="20" width="44" height="36" rx="3"/>
      <path d="M22 20V14a2 2 0 012-2h16a2 2 0 012 2v6"/>
      <line x1="32" y1="30" x2="32" y2="46"/>
      <line x1="24" y1="38" x2="40" y2="38"/>
    </svg>`,
    name: { uz: "Terapiya", ru: "Терапия", en: "Therapy" },
  },
  {
    id: "cosmetology",
    icon: "✨",
    svgIcon: `<svg viewBox="0 0 64 64" fill="none" stroke="#1e3a8a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="32" cy="24" r="14"/>
      <line x1="20" y1="16" x2="20" y2="10"/>
      <line x1="32" y1="10" x2="32" y2="6"/>
      <line x1="44" y1="16" x2="44" y2="10"/>
      <path d="M22 38c2 4 6 6 10 6s8-2 10-6"/>
      <path d="M26 24h12M32 18v12"/>
    </svg>`,
    name: { uz: "Kosmetologiya", ru: "Косметология", en: "Cosmetology" },
  },
];

const clinic = {
  uz: "MedBook Klinika, Toshkent",
  ru: "Клиника MedBook, Ташкент",
  en: "MedBook Clinic, Tashkent",
};
const addr = {
  uz: "Yunusobod tumani, Amir Temur 108",
  ru: "Юнусабадский р-н, Амира Темура 108",
  en: "Yunusabad, Amir Temur 108",
};

export const doctors = [
  // ── NEVROLOGIYA ──
  {
    id: 1, categoryId: "neurology",
    name: "Abdurashidova Nargiza Habibullayevna",
    initials: "AN", avatarBg: "1e3a8a",
    specialty: { uz: "Nevropatolog", ru: "Невропатолог", en: "Neurologist" },
    phone: "+998 71 120 11 22",
    experience: 14, rating: 4.9, patients: 1840,
    clinic: clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:00","09:30","10:00","10:30","11:00","14:00","14:30","15:00"],
    about: {
      uz: "Bosh og'rig'i, migren, insult va asab tizimi kasalliklarini davolashda 14 yillik tajribaga ega yuqori malakali mutaxassis.",
      ru: "Высококвалифицированный специалист с 14-летним опытом лечения головных болей, мигреней, инсультов и заболеваний нервной системы.",
      en: "Highly qualified specialist with 14 years of experience treating headaches, migraines, strokes and nervous system disorders.",
    },
  },
  {
    id: 2, categoryId: "neurology",
    name: "Kamolov Sherzod Ilhomovich",
    initials: "KS", avatarBg: "1e40af",
    specialty: { uz: "Nevropatolog", ru: "Невропатолог", en: "Neurologist" },
    phone: "+998 71 120 11 23",
    experience: 10, rating: 4.7, patients: 1200,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:30","10:00","11:00","14:00","15:00","15:30"],
    about: {
      uz: "Epilepsiya, uyqu buzilishlari va periferik asab kasalliklarini davolashda ixtisoslashgan.",
      ru: "Специализируется на лечении эпилепсии, нарушений сна и заболеваний периферической нервной системы.",
      en: "Specializes in treatment of epilepsy, sleep disorders and peripheral nerve diseases.",
    },
  },
  {
    id: 3, categoryId: "neurology",
    name: "Toshpo'latova Dilnoza Mirzo'g'li",
    initials: "TD", avatarBg: "3730a3",
    specialty: { uz: "Nevropatolog", ru: "Невропатолог", en: "Neurologist" },
    phone: "+998 71 120 11 24",
    experience: 8, rating: 4.8, patients: 950,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["10:00","10:30","11:00","11:30","14:30","15:00"],
    about: {
      uz: "Bolalar nevrologiyasi va psixosomatik kasalliklarni davolashda tajribali mutaxassis.",
      ru: "Опытный специалист в детской неврологии и лечении психосоматических заболеваний.",
      en: "Experienced specialist in pediatric neurology and psychosomatic disease treatment.",
    },
  },
  {
    id: 4, categoryId: "neurology",
    name: "Yusupov Bahodir Salimovich",
    initials: "YB", avatarBg: "4f46e5",
    specialty: { uz: "Nevropatolog", ru: "Невропатолог", en: "Neurologist" },
    phone: "+998 71 120 11 25",
    experience: 18, rating: 4.9, patients: 2300,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:00","10:00","11:00","14:00","15:00","16:00"],
    about: {
      uz: "18 yillik tajribali nevropatolog. Umurtqa pog'onasi kasalliklari va bosh miya travmalarini davolaydi.",
      ru: "Невропатолог с 18-летним опытом. Лечит заболевания позвоночника и черепно-мозговые травмы.",
      en: "18-year experienced neurologist. Treats spinal diseases and traumatic brain injuries.",
    },
  },

  // ── ORTOPEDIYA ──
  {
    id: 5, categoryId: "orthopedics",
    name: "Hamidov Jasur Alisher o'g'li",
    initials: "HJ", avatarBg: "0f766e",
    specialty: { uz: "Ortoped-travmatolog", ru: "Ортопед-травматолог", en: "Orthopedic Surgeon" },
    phone: "+998 71 120 22 11",
    experience: 12, rating: 4.8, patients: 1560,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:00","09:30","10:00","11:00","14:00","15:00"],
    about: {
      uz: "Bo'g'im va suyak kasalliklarini davolash, artroplastika bo'yicha tajribali jarroh.",
      ru: "Опытный хирург по лечению заболеваний суставов и костей, артропластике.",
      en: "Experienced surgeon in joint and bone disease treatment and arthroplasty.",
    },
  },
  {
    id: 6, categoryId: "orthopedics",
    name: "Mirzayev Otabek Nurbek o'g'li",
    initials: "MO", avatarBg: "065f46",
    specialty: { uz: "Ortoped", ru: "Ортопед", en: "Orthopedist" },
    phone: "+998 71 120 22 12",
    experience: 9, rating: 4.6, patients: 870,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:30","10:00","10:30","14:00","14:30","16:00"],
    about: {
      uz: "Bolalar ortopediyasi va oyoq kaftining buzilishlarini davolashda ixtisoslashgan.",
      ru: "Специализируется на детской ортопедии и лечении деформаций стопы.",
      en: "Specializes in pediatric orthopedics and foot deformity treatment.",
    },
  },
  {
    id: 7, categoryId: "orthopedics",
    name: "Razzaqova Sarvinoz Bekzod qizi",
    initials: "RS", avatarBg: "047857",
    specialty: { uz: "Ortoped-travmatolog", ru: "Ортопед-травматолог", en: "Orthopedic Surgeon" },
    phone: "+998 71 120 22 13",
    experience: 15, rating: 4.9, patients: 2100,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:00","10:00","11:00","11:30","14:00","15:00","16:00"],
    about: {
      uz: "Sport travmalarini davolash va reabilitatsiya bo'yicha yetakchi mutaxassis.",
      ru: "Ведущий специалист по лечению спортивных травм и реабилитации.",
      en: "Leading specialist in sports injury treatment and rehabilitation.",
    },
  },
  {
    id: 8, categoryId: "orthopedics",
    name: "Sodiqov Ulug'bek Mansur o'g'li",
    initials: "SU", avatarBg: "059669",
    specialty: { uz: "Ortoped", ru: "Ортопед", en: "Orthopedist" },
    phone: "+998 71 120 22 14",
    experience: 7, rating: 4.7, patients: 680,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["10:00","10:30","11:00","14:30","15:00","15:30"],
    about: {
      uz: "Endoprotezlash va artroskopik jarrohlik bo'yicha ixtisoslashgan yosh mutaxassis.",
      ru: "Молодой специалист, специализирующийся на эндопротезировании и артроскопической хирургии.",
      en: "Young specialist specializing in joint replacement and arthroscopic surgery.",
    },
  },

  // ── PEDIATRIYA ──
  {
    id: 9, categoryId: "pediatrics",
    name: "Abdullayeva Lola Shuhratullayevna",
    initials: "AL", avatarBg: "be185d",
    specialty: { uz: "Pediatr", ru: "Педиатр", en: "Pediatrician" },
    phone: "+998 71 120 33 11",
    experience: 16, rating: 4.9, patients: 3200,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:00","09:30","10:00","10:30","11:00","14:00","14:30"],
    about: {
      uz: "Bolalar salomatligi bo'yicha 16 yillik tajribali pediatr. Erta yoshdagi rivojlanish buzilishlarini aniqlashda mutaxassis.",
      ru: "Педиатр с 16-летним опытом в области здоровья детей. Специалист по выявлению нарушений развития в раннем возрасте.",
      en: "Pediatrician with 16 years of experience in child health. Specialist in identifying early developmental disorders.",
    },
  },
  {
    id: 10, categoryId: "pediatrics",
    name: "Nazarova Feruza Temirovna",
    initials: "NF", avatarBg: "9d174d",
    specialty: { uz: "Pediatr-neonatolog", ru: "Педиатр-неонатолог", en: "Pediatric Neonatologist" },
    phone: "+998 71 120 33 12",
    experience: 11, rating: 4.8, patients: 1900,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:00","10:00","11:00","14:00","15:00"],
    about: {
      uz: "Chaqaloqlar va yangi tug'ilgan bolalar salomatligi bo'yicha mutaxassis neonatolog.",
      ru: "Специалист-неонатолог по здоровью младенцев и новорождённых детей.",
      en: "Specialist neonatologist in infant and newborn health.",
    },
  },
  {
    id: 11, categoryId: "pediatrics",
    name: "Xoliqov Alisher Ravshan o'g'li",
    initials: "XA", avatarBg: "831843",
    specialty: { uz: "Pediatr", ru: "Педиатр", en: "Pediatrician" },
    phone: "+998 71 120 33 13",
    experience: 8, rating: 4.7, patients: 1100,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:30","10:30","11:00","14:30","15:00","16:00"],
    about: {
      uz: "Bolalar yuqori nafas yo'llari kasalliklari va allergologiya bo'yicha mutaxassis.",
      ru: "Специалист по заболеваниям верхних дыхательных путей у детей и аллергологии.",
      en: "Specialist in pediatric upper respiratory diseases and allergology.",
    },
  },
  {
    id: 12, categoryId: "pediatrics",
    name: "Tursunova Mohlaroyim Ilhom qizi",
    initials: "TM", avatarBg: "701a75",
    specialty: { uz: "Pediatr-gastroenterolog", ru: "Педиатр-гастроэнтеролог", en: "Pediatric Gastroenterologist" },
    phone: "+998 71 120 33 14",
    experience: 13, rating: 4.9, patients: 2400,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:00","10:00","11:30","14:00","15:00"],
    about: {
      uz: "Bolalar oshqozon-ichak trakti kasalliklarini davolashda yuqori malakali mutaxassis.",
      ru: "Высококвалифицированный специалист по лечению желудочно-кишечных заболеваний у детей.",
      en: "Highly qualified specialist in treating gastrointestinal diseases in children.",
    },
  },

  // ── KARDIOLOGIYA ──
  {
    id: 13, categoryId: "cardiology",
    name: "Rahimova Malika Anvar qizi",
    initials: "RM", avatarBg: "b91c1c",
    specialty: { uz: "Kardiolog", ru: "Кардиолог", en: "Cardiologist" },
    phone: "+998 71 120 44 11",
    experience: 17, rating: 4.9, patients: 2800,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:00","09:30","10:00","11:00","14:00","15:00","16:00"],
    about: {
      uz: "Yurak-qon tomir kasalliklari, aritmiya va yurak yetishmovchiligini davolashda 17 yillik tajriba.",
      ru: "17 лет опыта в лечении сердечно-сосудистых заболеваний, аритмии и сердечной недостаточности.",
      en: "17 years of experience treating cardiovascular diseases, arrhythmia and heart failure.",
    },
  },
  {
    id: 14, categoryId: "cardiology",
    name: "Yunusov Sanjar Hayot o'g'li",
    initials: "YS", avatarBg: "991b1b",
    specialty: { uz: "Kardiolog-interventionist", ru: "Кардиолог-интервенционист", en: "Interventional Cardiologist" },
    phone: "+998 71 120 44 12",
    experience: 14, rating: 4.8, patients: 1650,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:00","10:00","11:00","14:00","15:00"],
    about: {
      uz: "Koronar arteriyalar kasalligi va stentlash bo'yicha tajribali kardiolog-interventionist.",
      ru: "Опытный кардиолог-интервенционист по коронарной болезни и стентированию.",
      en: "Experienced interventional cardiologist in coronary artery disease and stenting.",
    },
  },
  {
    id: 15, categoryId: "cardiology",
    name: "Qosimova Gulnora Saidovna",
    initials: "QG", avatarBg: "7f1d1d",
    specialty: { uz: "Kardiolog", ru: "Кардиолог", en: "Cardiologist" },
    phone: "+998 71 120 44 13",
    experience: 9, rating: 4.7, patients: 1100,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:30","10:30","11:00","14:00","14:30","16:00"],
    about: {
      uz: "Profilaktik kardiologiya va yurak ultratovush diagnostikasi bo'yicha mutaxassis.",
      ru: "Специалист по профилактической кардиологии и ультразвуковой диагностике сердца.",
      en: "Specialist in preventive cardiology and cardiac ultrasound diagnostics.",
    },
  },
  {
    id: 16, categoryId: "cardiology",
    name: "Ergashev Murod Behzod o'g'li",
    initials: "EM", avatarBg: "dc2626",
    specialty: { uz: "Kardiolog", ru: "Кардиолог", en: "Cardiologist" },
    phone: "+998 71 120 44 14",
    experience: 20, rating: 5.0, patients: 3500,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:00","10:00","11:00","14:00","15:00","16:00"],
    about: {
      uz: "20 yillik tajribali bosh kardiolog. Murakkab yurak kasalliklarini davolash bo'yicha respublika bo'yicha yetakchi mutaxassis.",
      ru: "Главный кардиолог с 20-летним опытом. Ведущий специалист республики по лечению сложных сердечных заболеваний.",
      en: "Chief cardiologist with 20 years of experience. Leading specialist in complex cardiac disease treatment.",
    },
  },

  // ── GINEKOLOGIYA ──
  {
    id: 17, categoryId: "gynecology",
    name: "Abdurасулова Нарgiza Habibullayevna",
    initials: "AN", avatarBg: "7c3aed",
    specialty: { uz: "Akusher-ginekolog", ru: "Акушер-гинеколог", en: "Obstetrician-Gynecologist" },
    phone: "+998 71 120 55 11",
    experience: 15, rating: 4.9, patients: 2600,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:00","09:30","10:00","10:30","14:00","14:30","15:00"],
    about: {
      uz: "Homiladorlik, tug'ruq va ginekologik kasalliklarni davolashda 15 yillik tajribali akusher-ginekolog.",
      ru: "Акушер-гинеколог с 15-летним опытом в ведении беременности, родов и лечении гинекологических заболеваний.",
      en: "Obstetrician-gynecologist with 15 years of experience in pregnancy, childbirth and gynecological disease treatment.",
    },
  },
  {
    id: 18, categoryId: "gynecology",
    name: "Holmatova Shahnoza Dilshod qizi",
    initials: "HS", avatarBg: "6d28d9",
    specialty: { uz: "Ginekolog-endokrinolog", ru: "Гинеколог-эндокринолог", en: "Gynecologist-Endocrinologist" },
    phone: "+998 71 120 55 12",
    experience: 11, rating: 4.8, patients: 1450,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:00","10:00","11:00","14:00","15:00"],
    about: {
      uz: "Reproduktiv tibbiyot va bezovta bichimovchilik kasalliklari bo'yicha mutaxassis.",
      ru: "Специалист по репродуктивной медицине и заболеваниям нарушения менструального цикла.",
      en: "Specialist in reproductive medicine and menstrual cycle disorders.",
    },
  },
  {
    id: 19, categoryId: "gynecology",
    name: "Mirzayeva Dilorom Bahtiyorovna",
    initials: "MD", avatarBg: "5b21b6",
    specialty: { uz: "Akusher-ginekolog", ru: "Акушер-гинеколог", en: "Obstetrician-Gynecologist" },
    phone: "+998 71 120 55 13",
    experience: 13, rating: 4.7, patients: 1900,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:30","10:30","11:30","14:30","15:30"],
    about: {
      uz: "Kistalar, mioma va boshqa ginekologik o'smalarni laparoskopik davolash bo'yicha mutaxassis.",
      ru: "Специалист по лапароскопическому лечению кист, миомы и других гинекологических образований.",
      en: "Specialist in laparoscopic treatment of cysts, fibroids and other gynecological formations.",
    },
  },
  {
    id: 20, categoryId: "gynecology",
    name: "Yusupova Mahfuza Alimovna",
    initials: "YM", avatarBg: "4c1d95",
    specialty: { uz: "Ginekolog", ru: "Гинеколог", en: "Gynecologist" },
    phone: "+998 71 120 55 14",
    experience: 8, rating: 4.8, patients: 980,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:00","10:00","11:00","14:00","15:00","16:00"],
    about: {
      uz: "Onkologik ginekologiya va kolposkopiya bo'yicha ixtisoslashgan yosh mutaxassis.",
      ru: "Молодой специалист, специализирующийся на онкологической гинекологии и кольпоскопии.",
      en: "Young specialist specializing in oncological gynecology and colposcopy.",
    },
  },

  // ── DERMATOLOGIYA ──
  {
    id: 21, categoryId: "dermatology",
    name: "Karimova Dilnoza Saidakbarovna",
    initials: "KD", avatarBg: "d97706",
    specialty: { uz: "Dermatolog", ru: "Дерматолог", en: "Dermatologist" },
    phone: "+998 71 120 66 11",
    experience: 10, rating: 4.8, patients: 1650,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:00","10:00","11:00","14:00","15:00","16:00"],
    about: {
      uz: "Teri kasalliklari, psoriaz, ekzema va allergik dermatozlarni davolashda tajribali dermatolog.",
      ru: "Опытный дерматолог по лечению кожных заболеваний, псориаза, экземы и аллергических дерматозов.",
      en: "Experienced dermatologist in treating skin diseases, psoriasis, eczema and allergic dermatoses.",
    },
  },
  {
    id: 22, categoryId: "dermatology",
    name: "Sobirov Nodir Jahongirovich",
    initials: "SN", avatarBg: "b45309",
    specialty: { uz: "Dermatolog-venerolog", ru: "Дерматолог-венеролог", en: "Dermatologist-Venereologist" },
    phone: "+998 71 120 66 12",
    experience: 12, rating: 4.7, patients: 1200,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:30","10:00","11:00","14:00","15:00"],
    about: {
      uz: "Teri va jinsiy kasalliklarni davolash bo'yicha 12 yillik tajribali mutaxassis.",
      ru: "Специалист с 12-летним опытом лечения кожных и венерических заболеваний.",
      en: "Specialist with 12 years of experience in treating skin and venereal diseases.",
    },
  },
  {
    id: 23, categoryId: "dermatology",
    name: "Hasanova Sarvar Toshpulatovna",
    initials: "HS", avatarBg: "92400e",
    specialty: { uz: "Dermatolog-kosmetolog", ru: "Дерматолог-косметолог", en: "Dermatologist-Cosmetologist" },
    phone: "+998 71 120 66 13",
    experience: 9, rating: 4.9, patients: 2000,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:00","09:30","10:00","11:00","14:00","15:00","16:00"],
    about: {
      uz: "Akne, qoʻngʻir dog'lar va teri yosharishini davolash bo'yicha ixtisoslashgan kosmetolog-dermatolog.",
      ru: "Специализирующийся косметолог-дерматолог по лечению акне, пигментации и омоложению кожи.",
      en: "Specialized cosmetologist-dermatologist in acne, pigmentation and skin rejuvenation treatment.",
    },
  },
  {
    id: 24, categoryId: "dermatology",
    name: "Raximov Otabek Behruz o'g'li",
    initials: "RO", avatarBg: "78350f",
    specialty: { uz: "Dermatolog", ru: "Дерматолог", en: "Dermatologist" },
    phone: "+998 71 120 66 14",
    experience: 6, rating: 4.6, patients: 750,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["10:00","10:30","11:30","14:00","15:00"],
    about: {
      uz: "Bolalar dermatologiyasi va atopik dermatit bo'yicha ixtisoslashgan yosh mutaxassis.",
      ru: "Молодой специалист, специализирующийся на детской дерматологии и атопическом дерматите.",
      en: "Young specialist specializing in pediatric dermatology and atopic dermatitis.",
    },
  },

  // ── LOR ──
  {
    id: 25, categoryId: "ent",
    name: "Abdullayeva Lola Shuhratullayevna",
    initials: "AL", avatarBg: "0369a1",
    specialty: { uz: "Otorinolaringolog (LOR)", ru: "Оториноларинголог (ЛОР)", en: "ENT Specialist" },
    phone: "+998 71 120 77 11",
    experience: 14, rating: 4.9, patients: 2100,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:00","09:30","10:00","10:30","11:00","14:00","15:00"],
    about: {
      uz: "Quloq, burun va tomoq kasalliklarini davolashda 14 yillik tajribali LOR mutaxassis.",
      ru: "ЛОР-специалист с 14-летним опытом лечения заболеваний уха, носа и горла.",
      en: "ENT specialist with 14 years of experience treating ear, nose and throat diseases.",
    },
  },
  {
    id: 26, categoryId: "ent",
    name: "Ibragimov Sanjar Nortoji o'g'li",
    initials: "IS", avatarBg: "075985",
    specialty: { uz: "LOR-jarroh", ru: "ЛОР-хирург", en: "ENT Surgeon" },
    phone: "+998 71 120 77 12",
    experience: 11, rating: 4.7, patients: 1300,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:00","10:00","11:00","14:00","15:00"],
    about: {
      uz: "Burun to'sig'i qiyshiqligini tuzatish va endoskopik sinüs jarrohligi bo'yicha mutaxassis.",
      ru: "Специалист по исправлению искривления носовой перегородки и эндоскопической синус-хирургии.",
      en: "Specialist in nasal septum correction and endoscopic sinus surgery.",
    },
  },
  {
    id: 27, categoryId: "ent",
    name: "Qodirov Zafar Hamidovich",
    initials: "QZ", avatarBg: "0c4a6e",
    specialty: { uz: "Otorinolaringolog", ru: "Оториноларинголог", en: "Otorhinolaryngologist" },
    phone: "+998 71 120 77 13",
    experience: 9, rating: 4.8, patients: 950,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:30","10:30","11:30","14:30","15:30"],
    about: {
      uz: "Eshitish buzilishi va quloq kasalliklarini davolash bo'yicha audiolog-mutaxassis.",
      ru: "Аудиолог-специалист по лечению нарушений слуха и заболеваний уха.",
      en: "Audiologist-specialist in treating hearing impairments and ear diseases.",
    },
  },
  {
    id: 28, categoryId: "ent",
    name: "Umarova Dilorom Hasan qizi",
    initials: "UD", avatarBg: "0284c7",
    specialty: { uz: "Bolalar LOR mutaxassisi", ru: "Детский ЛОР-специалист", en: "Pediatric ENT" },
    phone: "+998 71 120 77 14",
    experience: 7, rating: 4.7, patients: 850,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:00","10:00","11:00","14:00","15:00","16:00"],
    about: {
      uz: "Bolalar LOR kasalliklari, adenoid va mandalalar bo'yicha ixtisoslashgan mutaxassis.",
      ru: "Специалист по детским ЛОР-заболеваниям, аденоидам и миндалинам.",
      en: "Specialist in pediatric ENT diseases, adenoids and tonsils.",
    },
  },

  // ── OFTALMOLOGIYA ──
  {
    id: 29, categoryId: "ophthalmology",
    name: "Nazarov Alisher Bekmurod o'g'li",
    initials: "NA", avatarBg: "166534",
    specialty: { uz: "Okulist", ru: "Окулист", en: "Ophthalmologist" },
    phone: "+998 71 120 88 11",
    experience: 16, rating: 4.9, patients: 2400,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:00","09:30","10:00","10:30","14:00","14:30","15:00"],
    about: {
      uz: "Ko'rish buzilishi, katarakta va glaukoma davolashda 16 yillik tajribali okulist.",
      ru: "Окулист с 16-летним опытом лечения нарушений зрения, катаракты и глаукомы.",
      en: "Ophthalmologist with 16 years of experience treating vision disorders, cataracts and glaucoma.",
    },
  },
  {
    id: 30, categoryId: "ophthalmology",
    name: "Isoqova Kamola Farrux qizi",
    initials: "IK", avatarBg: "14532d",
    specialty: { uz: "Oftalmo-jarroh", ru: "Офтальмо-хирург", en: "Ophthalmic Surgeon" },
    phone: "+998 71 120 88 12",
    experience: 12, rating: 4.8, patients: 1700,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:00","10:00","11:00","14:00","15:00"],
    about: {
      uz: "Lazer ko'rish tuzatish va katarakta jarrohligi bo'yicha ixtisoslashgan oftalmo-jarroh.",
      ru: "Офтальмо-хирург, специализирующийся на лазерной коррекции зрения и хирургии катаракты.",
      en: "Ophthalmic surgeon specializing in laser vision correction and cataract surgery.",
    },
  },
  {
    id: 31, categoryId: "ophthalmology",
    name: "Tursunov Hamza Dilshod o'g'li",
    initials: "TH", avatarBg: "15803d",
    specialty: { uz: "Bolalar okulist", ru: "Детский окулист", en: "Pediatric Ophthalmologist" },
    phone: "+998 71 120 88 13",
    experience: 9, rating: 4.7, patients: 1100,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:30","10:30","11:00","14:30","15:00","16:00"],
    about: {
      uz: "Bolalar ko'z kasalliklari, ko'z qiyshiqligini davolash bo'yicha mutaxassis.",
      ru: "Специалист по детским глазным болезням и лечению косоглазия.",
      en: "Specialist in pediatric eye diseases and strabismus treatment.",
    },
  },

  // ── ENDOKRINOLOGIYA ──
  {
    id: 33, categoryId: "endocrinology",
    name: "Xasanova Zulfiya Nurbek qizi",
    initials: "XZ", avatarBg: "7e22ce",
    specialty: { uz: "Endokrinolog", ru: "Эндокринолог", en: "Endocrinologist" },
    phone: "+998 71 120 99 11",
    experience: 15, rating: 4.9, patients: 2200,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:00","09:30","10:00","10:30","14:00","15:00"],
    about: {
      uz: "Qand diabeti, qalqonsimon bez kasalliklari va gormonal buzilishlarni davolashda 15 yillik tajriba.",
      ru: "15 лет опыта в лечении сахарного диабета, заболеваний щитовидной железы и гормональных нарушений.",
      en: "15 years of experience treating diabetes mellitus, thyroid diseases and hormonal disorders.",
    },
  },
  {
    id: 34, categoryId: "endocrinology",
    name: "Toshmatov Jasur Saidakbar o'g'li",
    initials: "TJ", avatarBg: "6b21a8",
    specialty: { uz: "Endokrinolog-diabetolog", ru: "Эндокринолог-диабетолог", en: "Endocrinologist-Diabetologist" },
    phone: "+998 71 120 99 12",
    experience: 10, rating: 4.7, patients: 1350,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:00","10:00","11:00","14:00","15:00"],
    about: {
      uz: "Qand diabeti va insulin terapiyasini boshqarish bo'yicha ixtisoslashgan diabetolog.",
      ru: "Диабетолог, специализирующийся на управлении сахарным диабетом и инсулинотерапии.",
      en: "Diabetologist specializing in diabetes management and insulin therapy.",
    },
  },
  {
    id: 35, categoryId: "endocrinology",
    name: "Norqo'ziyeva Umida Mansur qizi",
    initials: "NU", avatarBg: "581c87",
    specialty: { uz: "Endokrinolog", ru: "Эндокринолог", en: "Endocrinologist" },
    phone: "+998 71 120 99 13",
    experience: 8, rating: 4.8, patients: 980,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:30","10:30","11:30","14:30","15:30"],
    about: {
      uz: "Buyrak usti bezi va gipofiz kasalliklari bo'yicha ixtisoslashgan endokrinolog.",
      ru: "Эндокринолог, специализирующийся на заболеваниях надпочечников и гипофиза.",
      en: "Endocrinologist specializing in adrenal gland and pituitary diseases.",
    },
  },

  // ── TERAPIYA ──
  {
    id: 37, categoryId: "therapy",
    name: "Yusupov Sardor Hamid o'g'li",
    initials: "YS", avatarBg: "115e59",
    specialty: { uz: "Terapevt", ru: "Терапевт", en: "General Practitioner" },
    phone: "+998 71 120 10 11",
    experience: 14, rating: 4.8, patients: 3100,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["08:30","09:00","09:30","10:00","14:00","14:30","15:00","15:30"],
    about: {
      uz: "Ichki kasalliklarni davolash va surunkali kasalliklarni boshqarish bo'yicha 14 yillik tajribali terapevt.",
      ru: "Терапевт с 14-летним опытом лечения внутренних болезней и ведения хронических заболеваний.",
      en: "GP with 14 years of experience treating internal diseases and managing chronic conditions.",
    },
  },
  {
    id: 38, categoryId: "therapy",
    name: "Xoliqova Barno Ravshan qizi",
    initials: "XB", avatarBg: "134e4a",
    specialty: { uz: "Terapevt-pulmunolog", ru: "Терапевт-пульмонолог", en: "Pulmonologist" },
    phone: "+998 71 120 10 12",
    experience: 11, rating: 4.7, patients: 1600,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:00","10:00","11:00","14:00","15:00","16:00"],
    about: {
      uz: "O'pka kasalliklari, bronxial astma va surunkali bronxit davolashda ixtisoslashgan.",
      ru: "Специализируется на лечении лёгочных заболеваний, бронхиальной астмы и хронического бронхита.",
      en: "Specializes in lung diseases, bronchial asthma and chronic bronchitis treatment.",
    },
  },
  {
    id: 39, categoryId: "therapy",
    name: "Qodirov Firdavs Erkin o'g'li",
    initials: "QF", avatarBg: "0f3460",
    specialty: { uz: "Terapevt-gastroenterolog", ru: "Терапевт-гастроэнтеролог", en: "Gastroenterologist" },
    phone: "+998 71 120 10 13",
    experience: 13, rating: 4.9, patients: 2200,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:30","10:00","11:00","14:30","15:00"],
    about: {
      uz: "Oshqozon-ichak trakti kasalliklari, jigar va o't pufagi muammolarini davolash mutaxassisi.",
      ru: "Специалист по лечению заболеваний ЖКТ, печени и желчного пузыря.",
      en: "Specialist in treating GI tract, liver and gallbladder diseases.",
    },
  },
  {
    id: 40, categoryId: "therapy",
    name: "Mirzayeva Gulbahor Anvar qizi",
    initials: "MG", avatarBg: "1e3a5f",
    specialty: { uz: "Terapevt", ru: "Терапевт", en: "General Practitioner" },
    phone: "+998 71 120 10 14",
    experience: 7, rating: 4.6, patients: 1100,
    clinic, address: addr,
    mapUrl: "https://maps.google.com/?q=41.299496,69.240073",
    schedule: ["09:00","10:00","11:00","14:00","15:00","16:00"],
    about: {
      uz: "Keng profilli terapevt. Profilaktik ko'riklar va kasalliklarning dastlabki bosqichida davolash.",
      ru: "Врач широкого профиля. Профилактические осмотры и лечение на ранних стадиях заболеваний.",
      en: "General practitioner. Preventive checkups and early-stage disease treatment.",
    },
  },
];

export function getAvatarUrl(doctor) {
  return avatar(doctor.initials, doctor.avatarBg);
}
