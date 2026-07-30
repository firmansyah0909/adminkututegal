import { useState, useEffect, useRef } from "react";
import { getResidents } from "../services/residentService";
import {
  Search, Users, Home, LogOut, User, ChevronRight, X,
  Calendar, MapPin, BookOpen, Briefcase, Activity, Baby,
  Heart, Shield, Phone, FileText, Eye, ArrowLeft,
  Building2, UserCheck, Filter, AlertCircle, Loader2,
  CheckSquare, Square
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────

type View = "login" | "dashboard" | "search" | "detail";

interface Resident {
  id: string;
  nama: string;
  nik: string;
  nomorKK: string;
  rt: string;
  jenisKelamin: "Laki-laki" | "Perempuan";
  tempatLahir: string;
  tanggalLahir: string;
  generasi: string;
  pendidikan: string;
  statusKeluarga: string;
  mobilitas: string;
  kelahiran: string;
  kematian: string;
  agama: string;
  pekerjaan: string;
  statusPerkawinan: string;
  fotoKK?: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const MOCK_RESIDENTS: Resident[] = [
  { id: "1", nama: "Supriyanto Wibowo", nik: "3402010101800001", nomorKK: "3402010101800001", rt: "RT 01", jenisKelamin: "Laki-laki", tempatLahir: "Sleman", tanggalLahir: "1980-04-12", generasi: "Gen X", pendidikan: "SMA", statusKeluarga: "Kepala Keluarga", mobilitas: "Menetap", kelahiran: "Lahir di sini", kematian: "-", agama: "Islam", pekerjaan: "Petani", statusPerkawinan: "Kawin" },
  { id: "2", nama: "Siti Rahayu Wibowo", nik: "3402010101820002", nomorKK: "3402010101800001", rt: "RT 01", jenisKelamin: "Perempuan", tempatLahir: "Bantul", tanggalLahir: "1982-07-20", generasi: "Gen X", pendidikan: "SMA", statusKeluarga: "Istri", mobilitas: "Menetap", kelahiran: "Pendatang", kematian: "-", agama: "Islam", pekerjaan: "Ibu Rumah Tangga", statusPerkawinan: "Kawin" },
  { id: "3", nama: "Bagas Wibowo", nik: "3402010101050003", nomorKK: "3402010101800001", rt: "RT 01", jenisKelamin: "Laki-laki", tempatLahir: "Sleman", tanggalLahir: "2005-11-03", generasi: "Gen Z", pendidikan: "SMA", statusKeluarga: "Anak", mobilitas: "Menetap", kelahiran: "Lahir di sini", kematian: "-", agama: "Islam", pekerjaan: "Pelajar", statusPerkawinan: "Belum Kawin" },
  { id: "4", nama: "Jumadi Santoso", nik: "3402010101750004", nomorKK: "3402010101750002", rt: "RT 02", jenisKelamin: "Laki-laki", tempatLahir: "Sleman", tanggalLahir: "1975-02-14", generasi: "Gen X", pendidikan: "SD", statusKeluarga: "Kepala Keluarga", mobilitas: "Menetap", kelahiran: "Lahir di sini", kematian: "-", agama: "Islam", pekerjaan: "Buruh Tani", statusPerkawinan: "Kawin" },
  { id: "5", nama: "Junaidi Prasetyo", nik: "3402010101780005", nomorKK: "3402010101780003", rt: "RT 02", jenisKelamin: "Laki-laki", tempatLahir: "Yogyakarta", tanggalLahir: "1978-09-30", generasi: "Gen X", pendidikan: "D3", statusKeluarga: "Kepala Keluarga", mobilitas: "Perantau", kelahiran: "Pendatang", kematian: "-", agama: "Islam", pekerjaan: "Wiraswasta", statusPerkawinan: "Kawin" },
  { id: "6", nama: "Julianto Kusuma", nik: "3402010101850006", nomorKK: "3402010101780003", rt: "RT 02", jenisKelamin: "Laki-laki", tempatLahir: "Sleman", tanggalLahir: "1985-05-18", generasi: "Milenial", pendidikan: "S1", statusKeluarga: "Anak", mobilitas: "Menetap", kelahiran: "Lahir di sini", kematian: "-", agama: "Islam", pekerjaan: "Pegawai Swasta", statusPerkawinan: "Kawin" },
  { id: "7", nama: "Nurul Hidayah", nik: "3402010101900007", nomorKK: "3402010101900004", rt: "RT 03", jenisKelamin: "Perempuan", tempatLahir: "Sleman", tanggalLahir: "1990-01-25", generasi: "Milenial", pendidikan: "S1", statusKeluarga: "Kepala Keluarga", mobilitas: "Menetap", kelahiran: "Lahir di sini", kematian: "-", agama: "Islam", pekerjaan: "Guru", statusPerkawinan: "Janda" },
  { id: "8", nama: "Rini Astuti", nik: "3402010101880008", nomorKK: "3402010101880005", rt: "RT 03", jenisKelamin: "Perempuan", tempatLahir: "Bantul", tanggalLahir: "1988-12-07", generasi: "Milenial", pendidikan: "SMP", statusKeluarga: "Istri", mobilitas: "Menetap", kelahiran: "Pendatang", kematian: "-", agama: "Islam", pekerjaan: "Pedagang", statusPerkawinan: "Kawin" },
  { id: "9", nama: "Agus Setiawan", nik: "3402010101700009", nomorKK: "3402010101700006", rt: "RT 01", jenisKelamin: "Laki-laki", tempatLahir: "Sleman", tanggalLahir: "1970-08-11", generasi: "Baby Boomer", pendidikan: "SMP", statusKeluarga: "Kepala Keluarga", mobilitas: "Menetap", kelahiran: "Lahir di sini", kematian: "-", agama: "Islam", pekerjaan: "Petani", statusPerkawinan: "Kawin" },
  { id: "10", nama: "Dewi Lestari", nik: "3402010101950010", nomorKK: "3402010101950007", rt: "RT 04", jenisKelamin: "Perempuan", tempatLahir: "Sleman", tanggalLahir: "1995-03-22", generasi: "Milenial", pendidikan: "S1", statusKeluarga: "Kepala Keluarga", mobilitas: "Menetap", kelahiran: "Lahir di sini", kematian: "-", agama: "Islam", pekerjaan: "Perawat", statusPerkawinan: "Kawin" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getInitials(name: string) {
  return name.split(" ").slice(0, 2).map(n => n[0]).join("").toUpperCase();
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

function getAge(dateStr: string) {
  const today = new Date();
  const birth = new Date(dateStr);
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return age;
}

function avatarColor(name: string) {
  const colors = [
    "from-blue-500 to-indigo-600",
    "from-violet-500 to-purple-600",
    "from-emerald-500 to-teal-600",
    "from-rose-500 to-pink-600",
    "from-amber-500 to-orange-600",
    "from-cyan-500 to-blue-600",
  ];
  const idx = name.charCodeAt(0) % colors.length;
  return colors[idx];
}

// ─── Components ───────────────────────────────────────────────────────────────

function Avatar({ name, size = "md" }: { name: string; size?: "sm" | "md" | "lg" | "xl" }) {
  const sizes = { sm: "w-8 h-8 text-xs", md: "w-10 h-10 text-sm", lg: "w-14 h-14 text-lg", xl: "w-20 h-20 text-2xl" };
  return (
    <div className={`${sizes[size]} rounded-2xl bg-gradient-to-br ${avatarColor(name)} flex items-center justify-center font-semibold text-white shrink-0 shadow-sm`}>
      {getInitials(name)}
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm animate-pulse">
      <div className="h-3 bg-muted rounded w-2/3 mb-3" />
      <div className="h-7 bg-muted rounded w-1/2 mb-2" />
      <div className="h-3 bg-muted rounded w-1/3" />
    </div>
  );
}

function SkeletonList() {
  return (
    <div className="space-y-3">
      {[1, 2, 3].map(i => (
        <div key={i} className="bg-white rounded-2xl p-4 flex gap-3 animate-pulse">
          <div className="w-10 h-10 rounded-2xl bg-muted shrink-0" />
          <div className="flex-1 space-y-2 py-1">
            <div className="h-3 bg-muted rounded w-2/3" />
            <div className="h-3 bg-muted rounded w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Login Page ───────────────────────────────────────────────────────────────

function LoginPage({ onLogin }: { onLogin: () => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!username || !password) { setError("Username dan password wajib diisi."); return; }
const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "12345";

setError("");
setLoading(true);

setTimeout(() => {
  if (
    username === ADMIN_USERNAME &&
    password === ADMIN_PASSWORD
  ) {
    setLoading(false);
    onLogin();
  } else {
    setLoading(false);
    setError("Username atau Password salah.");
  }
}, 1200);
  }

  return (
    <div className="min-h-screen w-full relative overflow-hidden flex items-center justify-center"
      style={{ background: "linear-gradient(135deg, #0F1B3D 0%, #1a2f6e 40%, #243B88 70%, #2d4fa8 100%)" }}>

      {/* Background pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="absolute rounded-full opacity-5 bg-white"
            style={{ width: `${80 + i * 30}px`, height: `${80 + i * 30}px`, top: `${(i * 17) % 100}%`, left: `${(i * 23) % 100}%`, animation: `float ${6 + i % 4}s ease-in-out infinite alternate`, animationDelay: `${i * 0.3}s` }} />
        ))}
        <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Card */}
      <div className="relative z-10 w-full max-w-md mx-4">
        <div className="rounded-3xl p-8 md:p-10"
          style={{ background: "rgba(255,255,255,0.08)", backdropFilter: "blur(24px)", border: "1px solid rgba(255,255,255,0.15)", boxShadow: "0 32px 64px rgba(0,0,0,0.3)" }}>

          {/* Logo */}
          <div className="flex justify-center mb-7">
            <div className="w-18 h-18 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center p-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #4F7DFF, #8B5CF6)" }}>
                <Shield className="w-7 h-7 text-white" />
              </div>
            </div>
          </div>

          {/* Title */}
          <div className="text-center mb-8">
            <h1 className="text-white font-bold text-xl leading-tight mb-2" style={{ fontFamily: "Poppins, sans-serif" }}>
              Sistem Informasi Kependudukan
            </h1>
            <p className="font-semibold text-lg text-blue-200" style={{ fontFamily: "Poppins, sans-serif" }}>
              Padukuhan Kutu Tegal
            </p>
            <p className="text-white/50 text-sm mt-2" style={{ fontFamily: "Poppins, sans-serif" }}>
              Sistem Pencarian Data Penduduk Berbasis Google Spreadsheet
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-white/70 text-sm mb-1.5" style={{ fontFamily: "Poppins, sans-serif" }}>Username</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <input
                  type="text" value={username} onChange={e => setUsername(e.target.value)}
                  placeholder="Masukkan username"
                  className="w-full pl-10 pr-4 py-3 rounded-xl text-white placeholder-white/30 outline-none transition-all text-sm"
                  style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", fontFamily: "Poppins, sans-serif" }}
                  onFocus={e => { e.target.style.borderColor = "rgba(79,125,255,0.8)"; e.target.style.background = "rgba(255,255,255,0.12)"; }}
                  onBlur={e => { e.target.style.borderColor = "rgba(255,255,255,0.15)"; e.target.style.background = "rgba(255,255,255,0.08)"; }}
                />
              </div>
            </div>

            <div>
              <label className="block text-white/70 text-sm mb-1.5" style={{ fontFamily: "Poppins, sans-serif" }}>Password</label>
              <div className="relative">
                <Shield className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <input
                  type="password" value={password} onChange={e => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  className="w-full pl-10 pr-4 py-3 rounded-xl text-white placeholder-white/30 outline-none transition-all text-sm"
                  style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", fontFamily: "Poppins, sans-serif" }}
                  onFocus={e => { e.target.style.borderColor = "rgba(79,125,255,0.8)"; e.target.style.background = "rgba(255,255,255,0.12)"; }}
                  onBlur={e => { e.target.style.borderColor = "rgba(255,255,255,0.15)"; e.target.style.background = "rgba(255,255,255,0.08)"; }}
                />
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 text-red-300 text-sm" style={{ fontFamily: "Poppins, sans-serif" }}>
                <AlertCircle className="w-4 h-4 shrink-0" />
                {error}
              </div>
            )}

            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setRemember(!remember)}>
              {remember
                ? <CheckSquare className="w-4 h-4 text-blue-400" />
                : <Square className="w-4 h-4 text-white/40" />}
              <span className="text-white/60 text-sm" style={{ fontFamily: "Poppins, sans-serif" }}>Ingat Saya</span>
            </div>

            <button type="submit" disabled={loading}
              className="w-full py-3.5 rounded-xl font-semibold text-white transition-all flex items-center justify-center gap-2 mt-2 text-sm"
              style={{ background: loading ? "rgba(79,125,255,0.5)" : "linear-gradient(135deg, #4F7DFF, #243B88)", fontFamily: "Poppins, sans-serif", boxShadow: "0 8px 24px rgba(79,125,255,0.3)" }}>
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
              {loading ? "Memverifikasi..." : "Masuk"}
            </button>
          </form>
        </div>
        <p className="text-center text-white/30 text-xs mt-6" style={{ fontFamily: "Poppins, sans-serif" }}>
          Padukuhan Kutu Tegal · Sistem Informasi Kependudukan
        </p>
      </div>

      <style>{`
        @keyframes float { from { transform: translateY(0px); } to { transform: translateY(-20px); } }
      `}</style>
    </div>
  );
}

// ─── Top Nav ──────────────────────────────────────────────────────────────────

function TopNav({ activeView, onNav, onLogout }: { activeView: string; onNav: (v: View) => void; onLogout: () => void }) {
  return (
    <nav className="bg-white border-b border-border sticky top-0 z-50" style={{ boxShadow: "0 1px 3px rgba(36,59,136,0.06)" }}>
      <div className="max-w-6xl mx-auto px-4 md:px-8 h-14 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, #4F7DFF, #243B88)" }}>
            <Shield className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-sm hidden sm:block" style={{ color: "#243B88", fontFamily: "Poppins, sans-serif" }}>
            Kependudukan Kutu Tegal
          </span>
        </div>

        <div className="flex items-center gap-1">
          {(["dashboard", "search"] as View[]).map(v => (
            <button key={v} onClick={() => onNav(v)}
              className="px-4 py-1.5 rounded-lg text-sm font-medium transition-all"
              style={{
                fontFamily: "Poppins, sans-serif",
                background: activeView === v ? "#F0F3FF" : "transparent",
                color: activeView === v ? "#243B88" : "#6B7498",
              }}>
              {v === "dashboard" ? "Dashboard" : "Data Penduduk"}
            </button>
          ))}
          <button onClick={onLogout}
            className="ml-2 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 transition-all"
            style={{ fontFamily: "Poppins, sans-serif" }}>
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
}

// ─── Dashboard ────────────────────────────────────────────────────────────────

function DashboardPage({
  onSearch,
  loading,
  summary,
}: {
  onSearch: () => void;
  loading: boolean;
  summary: {
    totalPenduduk: number;
    totalKK: number;
    jumlahRT: number;
    lakiLaki: number;
    perempuan: number;
  };
}) {
  const cards = [
    { label: "Total Penduduk", value: summary.totalPenduduk, icon: Users, color: "#243B88", bg: "#EEF1FB", unit: "jiwa" },
    { label: "Total Kepala Keluarga", value: summary.totalKK, icon: Home, color: "#4F7DFF", bg: "#EFF4FF", unit: "KK" },
    { label: "Jumlah RT", value: summary.jumlahRT, icon: Building2, color: "#8B5CF6", bg: "#F3F0FF", unit: "RT" },
    { label: "Laki-laki", value: summary.lakiLaki, icon: User, color: "#22C55E", bg: "#F0FDF4", unit: "jiwa" },
    { label: "Perempuan", value: summary.perempuan, icon: Heart, color: "#F59E0B", bg: "#FFFBEB", unit: "jiwa" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-8 space-y-8">
      <div>
        <h1 className="font-bold text-2xl" style={{ color: "#0F1B3D", fontFamily: "Poppins, sans-serif" }}>Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1" style={{ fontFamily: "Poppins, sans-serif" }}>Ringkasan data kependudukan Padukuhan Kutu Tegal</p>
      </div>

      {/* Summary Cards */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {[1,2,3,4,5].map(i => <SkeletonCard key={i} />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {cards.map(card => (
            <div key={card.label}
              className="bg-white rounded-2xl p-5 shadow-sm transition-all cursor-default hover:-translate-y-0.5"
              style={{ border: "1px solid rgba(36,59,136,0.07)", boxShadow: "0 2px 8px rgba(36,59,136,0.06)", transition: "all 0.2s" }}>
              <div className="flex items-start justify-between mb-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: card.bg }}>
                  <card.icon className="w-4.5 h-4.5" style={{ color: card.color }} />
                </div>
              </div>
              <div className="font-bold text-2xl mb-0.5" style={{ color: "#0F1B3D", fontFamily: "Poppins, sans-serif" }}>
                {card.value.toLocaleString("id-ID")}
              </div>
              <div className="text-xs font-medium" style={{ color: "#6B7498", fontFamily: "Poppins, sans-serif" }}>{card.label}</div>
              <div className="text-xs mt-0.5" style={{ color: card.color, fontFamily: "Poppins, sans-serif" }}>{card.unit}</div>
            </div>
          ))}
        </div>
      )}

      {/* Search CTA */}
      <div className="rounded-3xl p-8 md:p-12 text-center"
        style={{ background: "linear-gradient(135deg, #243B88 0%, #4F7DFF 100%)", boxShadow: "0 16px 40px rgba(36,59,136,0.25)" }}>
        <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center mx-auto mb-5">
          <Search className="w-7 h-7 text-white" />
        </div>
        <h2 className="font-bold text-2xl text-white mb-2" style={{ fontFamily: "Poppins, sans-serif" }}>Cari Data Penduduk</h2>
        <p className="text-white/70 text-sm mb-6 max-w-md mx-auto" style={{ fontFamily: "Poppins, sans-serif" }}>
          Temukan data penduduk berdasarkan Nama, NIK, atau Nomor KK secara cepat dan akurat.
        </p>
        <button onClick={onSearch}
          className="px-8 py-3 rounded-xl font-semibold text-sm transition-all hover:shadow-lg"
          style={{ background: "white", color: "#243B88", fontFamily: "Poppins, sans-serif" }}>
          Mulai Pencarian
        </button>
      </div>

      {/* Recent bar chart hint */}

    </div>
  );
}

// ─── Search Page ──────────────────────────────────────────────────────────────

interface FilterState {
  rt: string; jenisKelamin: string; generasi: string;
  pendidikan: string; statusKeluarga: string; mobilitas: string;
}

function SearchPage({
  onSelect,
  residents,
}: {
  onSelect: (r: Resident) => void;
  residents: Resident[];
}) {
const [query, setQuery] = useState("");
const [results, setResults] = useState<Resident[]>([]);
const [loading, setLoading] = useState(false);
const [searched, setSearched] = useState(false);
const [showFilter, setShowFilter] = useState(false);

const [filters, setFilters] = useState<FilterState>({
  rt: "",
  jenisKelamin: "",
  generasi: "",
  pendidikan: "",
  statusKeluarga: "",
  mobilitas: "",
});

const [showAutocomplete, setShowAutocomplete] = useState(false);
const inputRef = useRef<HTMLInputElement>(null);

// =======================
// RT otomatis dari data
// =======================
const rtOptions: string[] = [
  ...new Set(
    residents
      .map((r) => r.rt)
      .filter((rt): rt is string => Boolean(rt))
  ),
].sort((a, b) => {
  const rtA = parseInt(a.replace(/\D/g, ""), 10);
  const rtB = parseInt(b.replace(/\D/g, ""), 10);
  return rtA - rtB;
});

// =======================
// Autocomplete
// =======================
const autocomplete =
  query.length >= 2
    ? residents
        .filter((r) =>
          r.nama.toLowerCase().includes(query.toLowerCase())
        )
        .slice(0, 5)
    : [];

  function doSearch() {
    if (!query.trim()) return;
    setLoading(true);
    setShowAutocomplete(false);
    setTimeout(() => {
      const q = query.toLowerCase();
let res = residents.filter((r) =>
  String(r.nama).toLowerCase().includes(q) ||
  String(r.nik).includes(query) ||
  String(r.nomorKK).includes(query)
);
      if (filters.rt) res = res.filter(r => r.rt === filters.rt);
      if (filters.jenisKelamin) res = res.filter(r => r.jenisKelamin === filters.jenisKelamin);
      if (filters.generasi) res = res.filter(r => r.generasi === filters.generasi);
      if (filters.pendidikan) res = res.filter(r => r.pendidikan === filters.pendidikan);
      if (filters.statusKeluarga) res = res.filter(r => r.statusKeluarga === filters.statusKeluarga);
      if (filters.mobilitas) res = res.filter(r => r.mobilitas === filters.mobilitas);
      setResults(res);
      setSearched(true);
      setLoading(false);
    }, 600);
  }

  const activeFilters = Object.values(filters).filter(Boolean).length;

  return (
    <div className="max-w-3xl mx-auto px-4 md:px-8 py-8 space-y-6">
      <div>
        <h1 className="font-bold text-2xl" style={{ color: "#0F1B3D", fontFamily: "Poppins, sans-serif" }}>Data Penduduk</h1>
        <p className="text-muted-foreground text-sm mt-1" style={{ fontFamily: "Poppins, sans-serif" }}>Cari berdasarkan Nama, NIK, atau Nomor KK</p>
      </div>

      {/* Search box */}
      <div className="relative">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: "#6B7498" }} />
            <input ref={inputRef} value={query}
              onChange={e => { setQuery(e.target.value); setShowAutocomplete(true); }}
              onKeyDown={e => { if (e.key === "Enter") doSearch(); if (e.key === "Escape") setShowAutocomplete(false); }}
              onFocus={() => { if (query.length >= 2) setShowAutocomplete(true); }}
              placeholder="Cari berdasarkan Nama, NIK atau Nomor KK..."
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl outline-none text-sm transition-all"
              style={{ border: "2px solid rgba(36,59,136,0.12)", background: "white", fontFamily: "Poppins, sans-serif", color: "#0F1B3D", boxShadow: "0 2px 8px rgba(36,59,136,0.06)" }}
              onFocusCapture={e => (e.currentTarget as HTMLInputElement).style.borderColor = "#4F7DFF"}
              onBlurCapture={e => { setTimeout(() => setShowAutocomplete(false), 150); (e.currentTarget as HTMLInputElement).style.borderColor = "rgba(36,59,136,0.12)"; }}
            />
            {query && (
              <button onClick={() => { setQuery(""); setResults([]); setSearched(false); }}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-lg hover:bg-muted transition-all">
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            )}
          </div>
          <button onClick={() => setShowFilter(!showFilter)}
            className="flex items-center gap-2 px-4 py-3.5 rounded-2xl font-medium text-sm transition-all relative"
            style={{ background: showFilter || activeFilters > 0 ? "#243B88" : "white", color: showFilter || activeFilters > 0 ? "white" : "#243B88", border: "2px solid rgba(36,59,136,0.12)", fontFamily: "Poppins, sans-serif" }}>
            <Filter className="w-4 h-4" />
            <span className="hidden sm:inline">Filter</span>
            {activeFilters > 0 && (
              <span className="w-5 h-5 rounded-full text-xs flex items-center justify-center font-bold"
                style={{ background: showFilter ? "white" : "#4F7DFF", color: showFilter ? "#243B88" : "white" }}>
                {activeFilters}
              </span>
            )}
          </button>
          <button onClick={doSearch}
            className="px-6 py-3.5 rounded-2xl font-semibold text-sm text-white transition-all"
            style={{ background: "linear-gradient(135deg, #4F7DFF, #243B88)", fontFamily: "Poppins, sans-serif", boxShadow: "0 4px 12px rgba(36,59,136,0.25)" }}>
            Cari
          </button>
        </div>

        {/* Autocomplete */}
        {showAutocomplete && autocomplete.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-border z-50 overflow-hidden"
            style={{ boxShadow: "0 16px 40px rgba(36,59,136,0.15)" }}>
            {autocomplete.map(r => (
              <button key={r.id} onMouseDown={() => { onSelect(r); }}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-muted transition-all text-left">
                <Avatar name={r.nama} size="sm" />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm truncate" style={{ color: "#0F1B3D", fontFamily: "Poppins, sans-serif" }}>{r.nama}</div>
                  <div className="text-xs text-muted-foreground truncate" style={{ fontFamily: "Poppins, sans-serif" }}>
                    NIK: {r.nik} · {r.rt}
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Filter Panel */}
      {showFilter && (
        <div className="bg-white rounded-2xl p-5 space-y-4" style={{ border: "1px solid rgba(36,59,136,0.1)", boxShadow: "0 4px 16px rgba(36,59,136,0.08)" }}>
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-sm" style={{ color: "#0F1B3D", fontFamily: "Poppins, sans-serif" }}>Filter Data</h3>
            {activeFilters > 0 && (
              <button onClick={() => setFilters({ rt: "", jenisKelamin: "", generasi: "", pendidikan: "", statusKeluarga: "", mobilitas: "" })}
                className="text-xs text-red-500 font-medium hover:underline" style={{ fontFamily: "Poppins, sans-serif" }}>
                Reset Filter
              </button>
            )}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
  {
    key: "rt",
    label: "RT",
    options: rtOptions,
  },
  {
    key: "jenisKelamin",
    label: "Jenis Kelamin",
    options: ["Laki-laki", "Perempuan"],
  },
  {
    key: "generasi",
    label: "Generasi",
    options: ["Baby Boomer", "Gen X", "Milenial", "Gen Z"],
  },
  {
    key: "pendidikan",
    label: "Pendidikan",
    options: ["SD", "SMP", "SMA", "D3", "S1"],
  },
  {
    key: "statusKeluarga",
    label: "Status Keluarga",
    options: ["Kepala Keluarga", "Istri", "Anak"],
  },
  {
    key: "mobilitas",
    label: "Mobilitas",
    options: ["Menetap", "Perantau", "Pendatang"],
  },
].map((f) => (
  <div key={f.key}>
    <label
      className="text-xs text-muted-foreground mb-1 block"
      style={{ fontFamily: "Poppins, sans-serif" }}
    >
      {f.label}
    </label>

    <select
      value={filters[f.key as keyof FilterState]}
      onChange={(e) =>
        setFilters((prev) => ({
          ...prev,
          [f.key]: e.target.value,
        }))
      }
      className="w-full px-3 py-2 rounded-xl text-sm outline-none"
      style={{
        border: "1.5px solid rgba(36,59,136,0.12)",
        fontFamily: "Poppins, sans-serif",
        color: "#0F1B3D",
        background: "#F6F8FF",
      }}
    >
      <option value="">Semua</option>

      {f.options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  </div>
))}
          </div>
        </div>
      )}

     {/* Tabel Penduduk */}
<div className="bg-white rounded-2xl overflow-hidden border border-slate-200">
  <div className="overflow-x-auto">
    <table className="w-full text-sm">
      <thead className="bg-slate-100">
        <tr>
          <th className="px-4 py-3 text-left">No</th>
          <th className="px-4 py-3 text-left">Nama</th>
          <th className="px-4 py-3 text-left">NIK</th>
          <th className="px-4 py-3 text-left">Nomor KK</th>
          <th className="px-4 py-3 text-center">RT</th>
          <th className="px-4 py-3 text-center">Aksi</th>
        </tr>
      </thead>

      <tbody>
        {(searched ? results : residents).map((r, index) => (
          <tr
            key={r.id}
            className="border-t hover:bg-slate-50"
          >
            <td className="px-4 py-3">{index + 1}</td>

            <td className="px-4 py-3 font-medium">
              {r.nama}
            </td>

            <td className="px-4 py-3">
              {r.nik}
            </td>

            <td className="px-4 py-3">
              {r.nomorKK}
            </td>

            <td className="px-4 py-3 text-center">
              {r.rt}
            </td>

            <td className="px-4 py-3 text-center">
              <button
                onClick={() => onSelect(r)}
                className="px-3 py-1 rounded-lg text-white text-xs"
                style={{
                  background:
                    "linear-gradient(135deg,#4F7DFF,#243B88)",
                }}
              >
                Detail
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>
    </div>
  );
}

// ─── Detail Page ──────────────────────────────────────────────────────────────

function DetailPage({ resident, onBack }: { resident: Resident; onBack: () => void }) {
  const [showKKModal, setShowKKModal] = useState(false);
  const [showFamily, setShowFamily] = useState(false);
  const family = MOCK_RESIDENTS.filter(r => r.nomorKK === resident.nomorKK);

  const infoFields = [
    { label: "Nama Lengkap", value: resident.nama, icon: User },
    { label: "NIK", value: resident.nik, icon: Shield },
    { label: "Nomor KK", value: resident.nomorKK, icon: FileText },
    { label: "RT", value: resident.rt, icon: Building2 },
    { label: "Jenis Kelamin", value: resident.jenisKelamin, icon: Activity },
    { label: "Tempat Lahir", value: resident.tempatLahir, icon: MapPin },
    { label: "Tanggal Lahir", value: `${formatDate(resident.tanggalLahir)} (${getAge(resident.tanggalLahir)} tahun)`, icon: Calendar },
    { label: "Generasi", value: resident.generasi, icon: Users },
    { label: "Pendidikan", value: resident.pendidikan, icon: BookOpen },
    { label: "Status Dalam Keluarga", value: resident.statusKeluarga, icon: Heart },
    { label: "Pekerjaan", value: resident.pekerjaan, icon: Briefcase },
    { label: "Status Perkawinan", value: resident.statusPerkawinan, icon: UserCheck },
    { label: "Agama", value: resident.agama, icon: Shield },
    { label: "Mobilitas", value: resident.mobilitas, icon: Activity },
    { label: "Status Kelahiran", value: resident.kelahiran, icon: Baby },
    { label: "Status Kematian", value: resident.kematian, icon: AlertCircle },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-8 space-y-6">
      {/* Back */}
      <button onClick={onBack}
        className="flex items-center gap-2 text-sm font-medium transition-all hover:gap-3"
        style={{ color: "#243B88", fontFamily: "Poppins, sans-serif" }}>
        <ArrowLeft className="w-4 h-4" />
        Kembali ke Pencarian
      </button>

      {/* Profile Header */}
      <div className="rounded-3xl overflow-hidden" style={{ background: "linear-gradient(135deg, #243B88, #4F7DFF)", boxShadow: "0 16px 40px rgba(36,59,136,0.22)" }}>
        <div className="p-6 md:p-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="w-20 h-20 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
              <span className="text-3xl font-bold text-white">{getInitials(resident.nama)}</span>
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="font-bold text-2xl text-white mb-1" style={{ fontFamily: "Poppins, sans-serif" }}>{resident.nama}</h1>
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="text-xs px-3 py-1 rounded-full font-medium bg-white/20 text-white" style={{ fontFamily: "Poppins, sans-serif" }}>{resident.rt}</span>
                <span className="text-xs px-3 py-1 rounded-full font-medium bg-white/20 text-white" style={{ fontFamily: "Poppins, sans-serif" }}>{resident.statusKeluarga}</span>
                <span className="text-xs px-3 py-1 rounded-full font-medium bg-white/20 text-white" style={{ fontFamily: "Poppins, sans-serif" }}>{resident.jenisKelamin}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
                {[
                  ["NIK", resident.nik],
                  ["No. KK", resident.nomorKK],
                  ["Tempat/Tgl Lahir", `${resident.tempatLahir}, ${formatDate(resident.tanggalLahir)}`],
                ].map(([k, v]) => (
                  <div key={k} className="text-xs text-white/70" style={{ fontFamily: "Poppins, sans-serif" }}>
                    <span className="text-white/50">{k}:</span> <span className="text-white font-medium">{v}</span>
                  </div>
                ))}
              </div>
            </div>
            <button onClick={() => setShowFamily(!showFamily)}
              className="shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all"
              style={{ background: "white", color: "#243B88", fontFamily: "Poppins, sans-serif" }}>
              <Users className="w-4 h-4" />
              Anggota Keluarga
            </button>
          </div>
        </div>
      </div>

      {/* Family Members Table */}
      {showFamily && (
        <div className="bg-white rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(36,59,136,0.08)", boxShadow: "0 4px 16px rgba(36,59,136,0.07)" }}>
          <div className="px-6 py-4 border-b border-border flex items-center justify-between">
            <h3 className="font-semibold text-base" style={{ color: "#0F1B3D", fontFamily: "Poppins, sans-serif" }}>
              Anggota Keluarga — No. KK {resident.nomorKK}
            </h3>
            <span className="text-sm text-muted-foreground" style={{ fontFamily: "Poppins, sans-serif" }}>{family.length} anggota</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "#F6F8FF" }}>
                  {["Nama", "Hub. Keluarga", "Jenis Kelamin", "Generasi", "Pendidikan", "Mobilitas"].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold" style={{ color: "#6B7498", fontFamily: "Poppins, sans-serif" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {family.map((m, i) => (
                  <tr key={m.id} className="border-t border-border hover:bg-muted/40 transition-colors" style={{ background: m.id === resident.id ? "#EEF1FB" : "transparent" }}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <Avatar name={m.nama} size="sm" />
                        <span className="font-medium text-sm" style={{ color: "#0F1B3D", fontFamily: "Poppins, sans-serif" }}>{m.nama}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm" style={{ color: "#6B7498", fontFamily: "Poppins, sans-serif" }}>{m.statusKeluarga}</td>
                    <td className="px-4 py-3 text-sm" style={{ color: "#6B7498", fontFamily: "Poppins, sans-serif" }}>{m.jenisKelamin}</td>
                    <td className="px-4 py-3 text-sm" style={{ color: "#6B7498", fontFamily: "Poppins, sans-serif" }}>{m.generasi}</td>
                    <td className="px-4 py-3 text-sm" style={{ color: "#6B7498", fontFamily: "Poppins, sans-serif" }}>{m.pendidikan}</td>
                    <td className="px-4 py-3 text-sm" style={{ color: "#6B7498", fontFamily: "Poppins, sans-serif" }}>{m.mobilitas}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Detail Cards */}
      <div className="bg-white rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(36,59,136,0.08)", boxShadow: "0 4px 16px rgba(36,59,136,0.07)" }}>
        <div className="px-6 py-4 border-b border-border">
          <h3 className="font-semibold text-base" style={{ color: "#0F1B3D", fontFamily: "Poppins, sans-serif" }}>Data Lengkap Penduduk</h3>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {infoFields.map(f => (
            <div key={f.label} className="flex items-start gap-3 p-3.5 rounded-xl transition-colors hover:bg-muted/40"
              style={{ border: "1px solid rgba(36,59,136,0.06)" }}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5" style={{ background: "#EEF1FB" }}>
                <f.icon className="w-4 h-4" style={{ color: "#243B88" }} />
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-0.5" style={{ fontFamily: "Poppins, sans-serif" }}>{f.label}</div>
                <div className="text-sm font-semibold" style={{ color: f.value === "-" ? "#94A3B8" : "#0F1B3D", fontFamily: "Poppins, sans-serif" }}>
                  {f.value || "-"}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* KK Document */}
      <div className="bg-white rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(36,59,136,0.08)", boxShadow: "0 4px 16px rgba(36,59,136,0.07)" }}>
        <div className="px-6 py-4 border-b border-border">
          <h3 className="font-semibold text-base" style={{ color: "#0F1B3D", fontFamily: "Poppins, sans-serif" }}>Dokumen Kartu Keluarga</h3>
        </div>
        <div className="p-6">
          {resident.fotoKK ? (
            <div className="space-y-3">
              <img
  src={resident.fotoKK}
  alt="Kartu Keluarga"
  className="w-full max-w-sm rounded-xl border border-border"
  onLoad={() => console.log("IMAGE LOADED")}
  onError={(e) => {
    console.log("IMAGE ERROR");
    console.log((e.target as HTMLImageElement).src);
  }}
/>
              <button onClick={() => setShowKKModal(true)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white transition-all"
                style={{ background: "linear-gradient(135deg, #4F7DFF, #243B88)", fontFamily: "Poppins, sans-serif" }}>
                <Eye className="w-4 h-4" />
                Lihat Kartu Keluarga
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4" style={{ background: "#EEF1FB" }}>
                <FileText className="w-8 h-8" style={{ color: "#243B88" }} />
              </div>
              <p className="font-medium text-sm mb-1" style={{ color: "#0F1B3D", fontFamily: "Poppins, sans-serif" }}>Foto Kartu Keluarga belum tersedia.</p>
              <p className="text-xs text-muted-foreground" style={{ fontFamily: "Poppins, sans-serif" }}>Tambahkan link foto KK pada Google Spreadsheet.</p>
            </div>
          )}
        </div>
      </div>

      {/* KK Modal */}
      {showKKModal && resident.fotoKK && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }}
          onClick={() => setShowKKModal(false)}>
          <div className="bg-white rounded-3xl overflow-hidden max-w-2xl w-full" onClick={e => e.stopPropagation()}>
            <div className="px-6 py-4 border-b border-border flex items-center justify-between">
              <h3 className="font-semibold text-base" style={{ color: "#0F1B3D", fontFamily: "Poppins, sans-serif" }}>Kartu Keluarga</h3>
              <button onClick={() => setShowKKModal(false)} className="p-2 rounded-lg hover:bg-muted transition-all">
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
            <img src={resident.fotoKK} alt="Kartu Keluarga" className="w-full" />
          </div>
        </div>
      )}
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [view, setView] = useState<View>(() => {
  return (localStorage.getItem("view") as View) || "login";
});
  const [activeNav, setActiveNav] = useState<View>("dashboard");
  const [selectedResident, setSelectedResident] = useState<Resident | null>(null);
  const [dashLoading, setDashLoading] = useState(false);
  const [residents, setResidents] = useState<Resident[]>([]);
  const summary = {
  totalPenduduk: residents.length,

  totalKK: new Set(
    residents.map((r) => r.nomorKK).filter(Boolean)
  ).size,

  jumlahRT: new Set(
    residents.map((r) => r.rt).filter(Boolean)
  ).size,

  lakiLaki: residents.filter(
    (r) => r.jenisKelamin === "Laki-laki"
  ).length,

  perempuan: residents.filter(
    (r) => r.jenisKelamin === "Perempuan"
  ).length,
};
  const [loadingData, setLoadingData] = useState(true);

useEffect(() => {
  async function getData() {
    try {
      const data = await getResidents();

      console.log("Residents:", data);

      setResidents(data);
      const daftarRT = [...new Set(data.map((r) => r.rt))];
console.log("Daftar RT:", daftarRT);
console.log("Jumlah RT:", daftarRT.length);
    } catch (err) {
      console.error("Gagal memuat data:", err);
    } finally {
      setLoadingData(false);
    }
  }

  getData();
}, []);

useEffect(() => {
  localStorage.setItem("view", view);
}, [view]);

function handleLogin() {
  localStorage.setItem("isLogin", "true");

  setDashLoading(true);
  setView("dashboard");
  setActiveNav("dashboard");

  setTimeout(() => setDashLoading(false), 1400);
}

function handleLogout() {
  localStorage.removeItem("isLogin");
  localStorage.removeItem("view");

  setView("login");
  setSelectedResident(null);
}
useEffect(() => {
  const isLogin = localStorage.getItem("isLogin");

  if (isLogin === "true") {
    const lastView =
      (localStorage.getItem("view") as View) || "dashboard";

    setView(lastView);
    setActiveNav(lastView === "detail" ? "search" : lastView);
  }
}, []);

  function handleNav(v: View) {
    setActiveNav(v);
    setView(v);
    if (v !== "detail") setSelectedResident(null);
  }

  function handleSelect(r: Resident) {
    setSelectedResident(r);
    setView("detail");
    setActiveNav("search");
  }

  return (
    <div className="min-h-screen bg-background" style={{ fontFamily: "Poppins, sans-serif" }}>
      {view === "login" && <LoginPage onLogin={handleLogin} />}

      {view !== "login" && (
        <>
          <TopNav activeView={activeNav} onNav={handleNav} onLogout={handleLogout} />
          {view === "dashboard" && <DashboardPage
    onSearch={() => handleNav("search")}
    loading={dashLoading}
    summary={summary}
/>}
          {view === "search" && <SearchPage
  onSelect={handleSelect}
  residents={residents}
/>}
          {view === "detail" && selectedResident && (
            <DetailPage resident={selectedResident} onBack={() => { setView("search"); setActiveNav("search"); }} />
          )}
        </>
      )}
    </div>
  );
}
