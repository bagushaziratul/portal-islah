import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  BookOpen,
  FileText,
  Presentation,
  Users,
  LogOut,
  CheckCircle2,
  Clock,
  Play,
  Pause,
  RotateCcw,
  Printer,
  Maximize2,
  Minimize2,
  Copy,
  Check,
  UserPlus,
  LogIn,
  Award,
  Sparkles,
  Volume2,
  ChevronRight,
  ChevronLeft,
  Plus,
  Search,
  ShieldCheck,
  School,
  AlertCircle,
  ExternalLink,
  Trash2,
  Settings,
  Download,
  Upload,
  Building2,
  X,
  RefreshCw,
  UserCheck,
  UserX,
  Lock,
  KeyRound,
  Eye
} from 'lucide-react';

// ============================================================================
// TAUTAN MODUL PDF ASLI METODE AL-ISHLAH JUZ 1 (GOOGLE DRIVE)
// Format wajib: https://drive.google.com/file/d/ID_FILE_ANDA/preview
// Admin dapat mengganti tautan ini langsung dari tab Modul PDF Asli di aplikasi
// ============================================================================
const DEFAULT_PDF_JUZ_1_PREVIEW =
  'https://drive.google.com/file/d/18ywzfYD5X0ZovFkA9XOSVx6jWMY0BWai/preview';

// ============================================================================
// DATABASE KURIKULUM METODE AL-ISHLAH JUZ 1 (KELAS 1–2 SD • HALAMAN 1–40)
// ============================================================================
const KURIKULUM_ISHLAH_JUZ_1 = [
  // -------------------- BAGIAN 1: KELAS 1 SD (HAL. 1–20) --------------------
  {
    id: 1,
    bagian: 'Bagian 1',
    kelas: 'Kelas 1 SD',
    fase: 'Fase A',
    semester: 'Semester 1',
    halaman: 'Hal. 1–2',
    judul: 'Huruf Tunggal Berharokat Fathah (اَ – خَ)',
    milestone: false,
    motto: 'BUKA MULUT SEMPURNA DAN UCAPKAN BUNYI A DENGAN SUARA LANTANG & PENDEK',
    tujuan:
      'Peserta didik mampu mengenali bentuk dan melafalkan huruf hijaiyah tunggal berharokat Fathah dari Alif (اَ) hingga Kho (خَ) secara cepat, pendek (1 harokat), dan tepat makhrojnya.',
    ringkasan:
      'Pengenalan 7 huruf awal berharokat Fathah (اَ، بَ، تَ، ثَ، جَ، حَ، خَ) dengan penekanan posisi makhroj pangkal tenggorokan (اَ), dua bibir (بَ), ujung lidah ke pangkal gigi seri atas (تَ), ujung lidah keluar sedikit (ثَ), tengah lidah (جَ), tengah tenggorokan bersih (حَ), dan ujung tenggorokan (خَ).',
    panduanSD:
      'Latih siswa Kelas 1 SD membedakan dengan tegas bunyi تَ (ta) vs ثَ (tsa) serta حَ (ha bersih) vs خَ (kho) tanpa memanjangkan suara.'
  },
  {
    id: 2,
    bagian: 'Bagian 1',
    kelas: 'Kelas 1 SD',
    fase: 'Fase A',
    semester: 'Semester 1',
    halaman: 'Hal. 3–4',
    judul: 'Huruf Tunggal Berharokat Fathah Lanjutan (دَ – غَ)',
    milestone: false,
    motto: 'BEDAKAN HURUF TIPIS DAN TEBAL DENGAN POSISI LIDAH YANG TEPAT',
    tujuan:
      'Peserta didik mampu mengenali bentuk dan melafalkan huruf hijaiyah berharokat Fathah dari Dal (دَ) hingga Ghain (غَ) secara fasih dan terputus pendek.',
    ringkasan:
      'Pengenalan 12 huruf lanjutan berharokat Fathah (دَ، ذَ، رَ، زَ، سَ، شَ، صَ، ضَ، طَ، ظَ، عَ، غَ) disertai latihan membedakan huruf berdekatan seperti دَ–ذَ، سَ–شَ–صَ، ضَ–ظَ، dan عَ–غَ.',
    panduanSD:
      'Gunakan cermin kecil atau peragaan gerak mulut agar anak mudah membedakan huruf tipis (سَ، تَ، ذَ) dan huruf tebal/isti\'la (صَ، طَ، ظَ، ضَ).'
  },
  {
    id: 3,
    bagian: 'Bagian 1',
    kelas: 'Kelas 1 SD',
    fase: 'Fase A',
    semester: 'Semester 1',
    halaman: 'Hal. 5–6',
    judul: 'Huruf Tunggal Berharokat Fathah Akhir (فَ – يَ)',
    milestone: false,
    motto: 'KUASAI SELURUH 29 HURUF HIJAIYAH FATHAH SECARA ACAK TANPA MENGEJA',
    tujuan:
      'Peserta didik mampu melafalkan huruf Fa (فَ) hingga Ya (يَ) berharokat Fathah serta membaca seluruh huruf hijaiyah secara acak dengan cepat dan tanpa jeda panjang.',
    ringkasan:
      'Pengenalan huruf akhir (فَ، قَ، كَ، لَ، مَ، نَ، وَ، هَ، لَا، ءَ، يَ) dilengkapi latihan bacaan 2–3 huruf terpisah secara acak untuk menguji daya ingat visual bentuk huruf dan titiknya.',
    panduanSD:
      'Tunjuk huruf secara acak dari bawah ke atas atau kanan ke kiri agar siswa benar-benar mengenali bentuk huruf, bukan sekadar menghafal urutan lagu.'
  },
  {
    id: 4,
    bagian: 'Bagian 1',
    kelas: 'Kelas 1 SD',
    fase: 'Fase A',
    semester: 'Semester 1',
    halaman: 'Hal. 7–8',
    judul: 'Latihan Kata Terpisah & Bentuk Huruf Sambung Awal–Tengah–Akhir',
    milestone: false,
    motto: 'KENALI KEPALA HURUF DAN JUMLAH TITIKNYA SAAT HURUF MULAI DISAMBUNG',
    tujuan:
      'Peserta didik mampu mengenali perubahan bentuk huruf hijaiyah ketika berada di awal, tengah, dan akhir kata serta mengetahui 6 huruf yang tidak dapat disambung ke kiri.',
    ringkasan:
      'Tabel perubahan bentuk huruf sambung (awal–tengah–akhir) serta pengenalan 6 huruf pemutus sambungan ke kiri (ا، د، ذ، ر، ز، و) beserta latihan membaca pasangan 2 huruf sambung berharokat Fathah.',
    panduanSD:
      'Ingatkan rumus mudah bagi anak Kelas 1: "Lihat kepala dan titiknya" (misal titik 1 di bawah = Ba, titik 2 di atas = Ta, titik 3 di atas = Tsa).'
  },
  {
    id: 5,
    bagian: 'Bagian 1',
    kelas: 'Kelas 1 SD',
    fase: 'Fase A',
    semester: 'Semester 1',
    halaman: 'Hal. 9–10',
    judul: 'Latihan Huruf Sambung Fathah & Evaluasi Tengah Semester 1',
    milestone: true,
    motto: 'BACALAH LANGSUNG KATA SAMBUNG 3 HURUF DENGAN KETUKAN PENDEK DAN LANCAR',
    tujuan:
      'Peserta didik mampu membaca kata sambung 3 huruf berharokat Fathah secara langsung tanpa mengeja serta menuntaskan evaluasi Semester 1 Kelas 1 SD.',
    ringkasan:
      'Latihan intensif kata sambung 3 huruf berharokat Fathah (seperti كَتَبَ، نَصَرَ، فَتَحَ، جَعَلَ، ذَهَبَ، خَلَقَ) ditutup lembar evaluasi kemampuan membaca langsung (tanpa mengeja) sebagai tolok ukur Semester 1.',
    panduanSD:
      'Pastikan siswa tidak mengeja ("kaf fathah ka, ta fathah ta"), melainkan langsung membunyikan "ka-ta-ba" secara mengalir dan terputus pendek.'
  },
  {
    id: 6,
    bagian: 'Bagian 1',
    kelas: 'Kelas 1 SD',
    fase: 'Fase A',
    semester: 'Semester 2',
    halaman: 'Hal. 11–13',
    judul: 'Pengenalan Harokat Kasroh ( ِ ) & Latihan Kata Sambung',
    milestone: false,
    motto: 'TARIK RAHANG KE BAWAH DENGAN SENYUM RINGAN UNTUK BUNYI I YANG BERSIH',
    tujuan:
      'Peserta didik mampu melafalkan harokat Kasroh (bunyi "i") secara jernih dan membedakannya dengan Fathah dalam rangkaian kata sambung 3 huruf.',
    ringkasan:
      'Pengenalan tanda harokat Kasroh di bawah huruf (اِ – يِ), latihan perbandingan Fathah–Kasroh (بَ – بِ، تَ – تِ، سَ – سِ), serta latihan kata sambung kombinasi Fathah dan Kasroh (seperti عَلِمَ، سَمِعَ، شَهِدَ، حَمِدَ).',
    panduanSD:
      'Koreksi bunyi Kasroh yang miring ke arah "e" (seperti "be" atau "me"); latih anak menarik bibir sedikit tersenyum agar bunyi "i" terdengar jernih.'
  },
  {
    id: 7,
    bagian: 'Bagian 1',
    kelas: 'Kelas 1 SD',
    fase: 'Fase A',
    semester: 'Semester 2',
    halaman: 'Hal. 14–16',
    judul: 'Pengenalan Harokat Dhommah ( ُ ) & Kombinasi Fathah–Kasroh–Dhommah',
    milestone: false,
    motto: 'MONYONGKAN KEDUA BIBIR KE DEPAN DENGAN SEMPURNA UNTUK BUNYI U YANG JELAS',
    tujuan:
      'Peserta didik mampu melafalkan harokat Dhommah (bunyi "u") secara bulat dan memadukan harokat Fathah, Kasroh, dan Dhommah dalam satu kata.',
    ringkasan:
      'Pengenalan tanda harokat Dhommah di atas huruf (اُ – يُ), latihan pola tiga harokat berurutan (بَ بِ بُ، تَ تِ تُ، جَ جِ جُ), serta kata-kata campuran (seperti كُتِبَ، قُرِئَ، خُلِقَ، رُزِقَ).',
    panduanSD:
      'Pastikan kedua bibir siswa benar-benar membulat saat membaca Dhommah lalu kembali rileks saat berpindah ke Fathah atau Kasroh.'
  },
  {
    id: 8,
    bagian: 'Bagian 1',
    kelas: 'Kelas 1 SD',
    fase: 'Fase A',
    semester: 'Semester 2',
    halaman: 'Hal. 17–20',
    judul: 'Bacaan Pendek 3–4 Huruf Sambung & Ujian Kenaikan Kelas 1',
    milestone: true,
    motto: 'JAGA IRAMA PENDEK 1 KETUKAN PADA SEMUA HAROKAT DASAR TANPA TERBURU-BURU',
    tujuan:
      'Peserta didik mampu membaca rangkaian 3–4 huruf sambung berharokat dasar (Fathah, Kasroh, Dhommah) secara lancar dan lulus evaluasi akhir Kelas 1 SD.',
    ringkasan:
      'Latihan penguatan kelancaran membaca kata 3–4 huruf sambung dan dua kata berangkai pendek (seperti وَوَجَدَ، فَجَعَلَ، كَتَبَ وَقَرَأَ) sebagai evaluasi komprehensif kenaikan ke materi Kelas 2 SD.',
    panduanSD:
      'Lakukan tes talaqqi individu halaman 17–20; siswa dinyatakan lulus Bagian 1 jika mampu membaca lancar tanpa tersendat dan tanpa memanjangkan bacaan pendek.'
  },

  // -------------------- BAGIAN 2: KELAS 2 SD (HAL. 21–40) -------------------
  {
    id: 9,
    bagian: 'Bagian 2',
    kelas: 'Kelas 2 SD',
    fase: 'Fase A',
    semester: 'Semester 1',
    halaman: 'Hal. 21–24',
    judul: "Bacaan Panjang (Mad Thobi'i) — Alif, Ya Sukun, dan Wau Sukun",
    milestone: false,
    motto: 'AYUNKAN BACAAN PANJANG TEPAT 2 HAROKAT — JANGAN TERLALU PENDEK ATAU BERLEBIHAN',
    tujuan:
      "Peserta didik mampu membedakan bacaan pendek (1 harokat) dan bacaan panjang Mad Thobi'i (2 harokat) yang ditandai Alif setelah Fathah, Ya sukun setelah Kasroh, dan Wau sukun setelah Dhommah.",
    ringkasan:
      "Pengenalan tiga huruf Mad Thobi'i: Fathah diikuti Alif (بَا), Kasroh diikuti Ya sukun (بِي), dan Dhommah diikuti Wau sukun (بُو), disertai latihan perbandingan pasangan pendek-panjang (قَالَ – قَلَ، قِيلَ – قِلَ، يَقُولُ – يَقُلُ).",
    panduanSD:
      'Gunakan ketukan 2 jari atau ayunan tangan lembut setiap kali siswa bertemu huruf Mad agar anak Kelas 2 terbiasa mengukur panjang 2 harokat secara konsisten.'
  },
  {
    id: 10,
    bagian: 'Bagian 2',
    kelas: 'Kelas 2 SD',
    fase: 'Fase A',
    semester: 'Semester 1',
    halaman: 'Hal. 25–27',
    judul: 'Pengenalan Harokat Tanwin ( ً ٍ ٌ ) — Fathatain, Kasrotain, Dhommatain',
    milestone: false,
    motto: 'BUNYIKAN AKHIRAN AN, IN, UN DENGAN JELAS DAN SINGKAT TANPA DENGUNG PANJANG',
    tujuan:
      'Peserta didik mampu mengenali dan melafalkan harokat Tanwin (Fathatain "an", Kasrotain "in", Dhommatain "un") di akhir kata dengan jelas dan tepat.',
    ringkasan:
      'Pengenalan tiga tanda Tanwin: Fathatain (بًا – يًا), Kasrotain (بٍ – يٍ), dan Dhommatain (بٌ – يٌ), lengkap dengan aturan penulisan Alif penyangga pada Fathatain (kecuali pada Ta Marbuthoh ةً dan Hamzah ءً).',
    panduanSD:
      'Ingatkan siswa agar tidak menahan bunyi "-an/-in/-un" terlalu lama; bunyi tanwin dasar dibaca jelas dan langsung selesai.'
  },
  {
    id: 11,
    bagian: 'Bagian 2',
    kelas: 'Kelas 2 SD',
    fase: 'Fase A',
    semester: 'Semester 1',
    halaman: 'Hal. 28–30',
    judul: "Latihan Mad Thobi'i & Tanwin + Evaluasi Semester 1 Kelas 2",
    milestone: true,
    motto: 'TELITI SETIAP TANDA PANJANG DAN TANWIN DALAM RANGKAIAN KATA AL-QUR\'AN',
    tujuan:
      "Peserta didik mampu menggabungkan bacaan pendek, Mad Thobi'i (2 harokat), dan Tanwin dalam satu kalimat serta menuntaskan evaluasi Semester 1 Kelas 2 SD.",
    ringkasan:
      'Latihan campuran kata-kata Al-Qur\'an yang memuat harokat pendek, Mad Thobi\'i, Fathah/Kasroh/Dhommah berdiri, serta Tanwin di akhir kata (seperti كِتَابًا، عَلِيمٌ، غَفُورٍ، حَكِيمًا) sebagai evaluasi tengah tahun.',
    panduanSD:
      'Minta siswa menunjuk huruf mana yang dibaca panjang 2 ketukan sebelum mulai membaca satu baris penuh.'
  },
  {
    id: 12,
    bagian: 'Bagian 2',
    kelas: 'Kelas 2 SD',
    fase: 'Fase A',
    semester: 'Semester 2',
    halaman: 'Hal. 31–34',
    judul: 'Pengenalan Tanda Sukun ( ْ ) & Pantulan Qolqolah Dasar (ب ج د ط ق)',
    milestone: false,
    motto: 'MATIKAN HURUF SUKUN DENGAN MANTAP DAN PANTULKAN 5 HURUF QOLQOLAH',
    tujuan:
      'Peserta didik mampu melafalkan huruf bertanda Sukun secara bersih tanpa vokal tambahan serta memantulkan 5 huruf Qolqolah (ب، ج، د، ط، ق) dengan jelas.',
    ringkasan:
      'Pengenalan tanda Sukun (huruf mati), latihan membedakan huruf sukun biasa (أَلْ، أَمْ، أَنْ، أَرْ، أَسْ) yang ditahan bersih tanpa memantul dengan 5 huruf Qolqolah (أَبْ، أَجْ، أَدْ، أَطْ، أَقْ — rumus BAJU DI THOQO) yang dibaca memantul.',
    panduanSD:
      'Koreksi kebiasaan anak menambahkan bunyi vokal "e" pada huruf sukun biasa (misal "al-hamdu" terbaca "ale-hamedu"); latih lidah berhenti mantap pada makhrojnya.'
  },
  {
    id: 13,
    bagian: 'Bagian 2',
    kelas: 'Kelas 2 SD',
    fase: 'Fase A',
    semester: 'Semester 2',
    halaman: 'Hal. 35–37',
    judul: 'Pengenalan Tanda Tasydid ( ّ ) & Penekanan Huruf Ganda',
    milestone: false,
    motto: 'TEKAN HURUF BERTASYDID DENGAN MANTAP DAN TAHAN DENGUNG PADA NUN & MIM',
    tujuan:
      'Peserta didik mampu melafalkan huruf bertanda Tasydid dengan penekanan ganda yang tepat serta menahan dengung 2 harokat pada Nun bertasydid (نّ) dan Mim bertasydid (مّ).',
    ringkasan:
      'Pengenalan fungsi Tasydid (penggabungan dua huruf sama: sukun + berharokat), latihan penekanan kata bertasydid (رَبَّنَا، إِيَّاكَ، حَقًّا، كُلَّ، مُحَمَّدٌ), serta pengenalan awal dengung Ghunnah pada إِنَّ dan ثُمَّ.',
    panduanSD:
      'Latih siswa merasakan perbedaan antara bacaan tanpa tasydid (عَلِمَ) dan dengan tasydid (عَلَّمَ) melalui ketukan penekanan suara.'
  },
  {
    id: 14,
    bagian: 'Bagian 2',
    kelas: 'Kelas 2 SD',
    fase: 'Fase A',
    semester: 'Semester 2',
    halaman: 'Hal. 38–40',
    judul: "Latihan Komprehensif Juz 1, Surat Al-Fatihah & Munaqosyah Kelulusan Juz 1",
    milestone: true,
    motto: 'BACALAH SURAT AL-FATIHAH DENGAN TARTIL SEBAGAI KUNCI UTAMA SAHNYA SHOLAT',
    tujuan:
      'Peserta didik mampu membaca ayat-ayat pendek, Surat Al-Fatihah secara utuh dengan tartil, serta lulus Munaqosyah Akhir Metode Al-Ishlah Juz 1 menuju Juz 2.',
    ringkasan:
      'Latihan gabungan seluruh materi Juz 1 (harokat dasar, Mad Thobi\'i, Tanwin, Sukun, Qolqolah, Tasydid) melalui bacaan Surat Al-Fatihah, Surat An-Nas, Al-Falaq, dan Al-Ikhlas sebagai ujian kelulusan Juz 1.',
    panduanSD:
      'Halaman 38–40 merupakan puncak evaluasi kelulusan Metode Al-Ishlah Juz 1 bagi siswa Kelas 2 SD sebelum melangkah ke buku Metode Al-Ishlah Juz 2.'
  }
];

// ============================================================================
// DATA SANDBOX SIMULASI SEMENTARA (TIDAK PERNAH TERSIMPAN PERMANEN KE DATABASE)
// ============================================================================
const SANDBOX_TEACHERS = [
  {
    id: 'demo-admin',
    name: 'Ust. Ahmad Fauzi, M.Pd (Simulasi)',
    code: 'DEMO-ADM',
    email: 'admin.demo@contoh.sch.id',
    password: '123',
    defaultClass: 'Kelas 1A',
    role: 'admin',
    isPrimaryAdmin: true,
    status: 'approved'
  },
  {
    id: 'demo-guru',
    name: 'Ustzh. Siti Aminah, S.Pd.I (Simulasi)',
    code: 'DEMO-001',
    email: 'guru.demo@contoh.sch.id',
    password: '123',
    defaultClass: 'Kelas 1A',
    role: 'guru',
    isPrimaryAdmin: false,
    status: 'approved'
  }
];

const SANDBOX_STUDENTS = [
  {
    id: 'ds-1',
    nama: 'Ibrahim Al-Ghifari (Contoh)',
    kelas: 'Kelas 1A',
    halaman: 8,
    status: 'Lancar / Naik',
    catatan: 'Sudah mengenal bentuk huruf sambung awal-tengah-akhir dengan baik',
    penyimak: 'Ustzh. Siti Aminah (Simulasi)',
    tanggal: '01 Des 2026'
  },
  {
    id: 'ds-2',
    nama: 'Fatimah Az-Zahra (Contoh)',
    kelas: 'Kelas 1A',
    halaman: 12,
    status: 'Lancar / Naik',
    catatan: 'Pelafalan harokat Fathah dan Kasroh jernih tanpa mengeja',
    penyimak: 'Ustzh. Siti Aminah (Simulasi)',
    tanggal: '01 Des 2026'
  },
  {
    id: 'ds-3',
    nama: 'Umar Al-Faruq (Contoh)',
    kelas: 'Kelas 1A',
    halaman: 5,
    status: 'Mengulang',
    catatan: 'Perlu latihan membedakan huruf حَ dan خَ secara acak',
    penyimak: 'Ustzh. Siti Aminah (Simulasi)',
    tanggal: '01 Des 2026'
  },
  {
    id: 'ds-4',
    nama: 'Maryam Al-Batul (Contoh)',
    kelas: 'Kelas 2A',
    halaman: 24,
    status: 'Lancar / Naik',
    catatan: "Panjang Mad Thobi'i konsisten 2 harokat",
    penyimak: 'Ust. Ahmad Fauzi (Simulasi)',
    tanggal: '01 Des 2026'
  }
];

const SANDBOX_PROGRESS = {
  'Kelas 1A': {
    1: { status: 'Tuntas', updatedBy: 'Ustzh. Siti Aminah (Simulasi)', updatedAt: '15 Okt 2026' },
    2: { status: 'Sedang Berjalan', updatedBy: 'Ustzh. Siti Aminah (Simulasi)', updatedAt: '01 Des 2026' }
  }
};

const DAFTAR_KELAS = [
  'Kelas 1A',
  'Kelas 1B',
  'Kelas 2A',
  'Kelas 2B'
];

// ============================================================================
// KOMPONEN UTAMA APLIKASI (LPQQ INDONESIA . JENJANG DASAR TINGKAT 1 — JUZ 1)
// ============================================================================
export default function App() {
  useEffect(() => {
    const link = document.createElement('link');
    link.href =
      'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }, []);

  // --------------------------------------------------------------------------
  // STATE DATA ASLI (TERSIMPAN DI LOCALSTORAGE v8 KHUSUS JUZ 1)
  // --------------------------------------------------------------------------
  const [usageMode, setUsageMode] = useState(() => {
    return localStorage.getItem('ishlah_juz1_mode_v8') || 'lembaga';
  });

  const [institutionName, setInstitutionName] = useState(() => {
    return localStorage.getItem('ishlah_juz1_institution_v8') || 'LPQQ INDONESIA';
  });
  const [institutionSubtitle, setInstitutionSubtitle] = useState(() => {
    return (
      localStorage.getItem('ishlah_juz1_inst_sub_v8') ||
      'JENJANG DASAR TINGKAT 1 (KELAS 1–2 SD)'
    );
  });

  const [teachers, setTeachers] = useState(() => {
    try {
      const saved = localStorage.getItem('ishlah_juz1_teachers_v8');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('ishlah_juz1_user_v8');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [unitProgress, setUnitProgress] = useState(() => {
    try {
      const saved = localStorage.getItem('ishlah_juz1_progress_v8');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem('ishlah_juz1_students_v8');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // --------------------------------------------------------------------------
  // STATE MODE SIMULASI / TUTORIAL SEMENTARA (SANDBOX MEMORI — TIDAK DISIMPAN)
  // --------------------------------------------------------------------------
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [demoRole, setDemoRole] = useState('admin');
  const [demoInstName, setDemoInstName] = useState('LPQQ INDONESIA (Mode Simulasi)');
  const [demoInstSub, setDemoInstSub] = useState('JENJANG DASAR TINGKAT 1 (KELAS 1–2 SD)');
  const [demoTeachers, setDemoTeachers] = useState(SANDBOX_TEACHERS);
  const [demoStudents, setDemoStudents] = useState(SANDBOX_STUDENTS);
  const [demoProgress, setDemoProgress] = useState(SANDBOX_PROGRESS);

  // --------------------------------------------------------------------------
  // STATE NAVIGASI & FORMULIR
  // --------------------------------------------------------------------------
  const [activeClass, setActiveClass] = useState(() => {
    return localStorage.getItem('ishlah_juz1_class_v8') || 'Kelas 1A';
  });

  const hasAdmin = useMemo(() => {
    return teachers.some((t) => t.role === 'admin' && t.status === 'approved');
  }, [teachers]);

  const [authTab, setAuthTab] = useState(() => (hasAdmin ? 'login' : 'register'));
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginClass, setLoginClass] = useState('Kelas 1A');
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');

  const [regModeChoice, setRegModeChoice] = useState('lembaga');
  const [regInstName, setRegInstName] = useState('');
  const [regName, setRegName] = useState('');
  const [regCode, setRegCode] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regClass, setRegClass] = useState('Kelas 1A');

  const [activeStep, setActiveStep] = useState('silabus');
  const [selectedUnitId, setSelectedUnitId] = useState(1);
  const [kelasFilter, setKelasFilter] = useState('Semua');

  const [pdfUrl, setPdfUrl] = useState(() => {
    return (
      localStorage.getItem('ishlah_juz1_pdf_url_v8') ||
      DEFAULT_PDF_JUZ_1_PREVIEW
    );
  });
  const [pdfInput, setPdfInput] = useState(pdfUrl);

  const [newStudentName, setNewStudentName] = useState('');
  const [searchStudent, setSearchStudent] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const [showAdminModal, setShowAdminModal] = useState(false);
  const [modalNewName, setModalNewName] = useState('');
  const [modalNewCode, setModalNewCode] = useState('');
  const [modalNewEmail, setModalNewEmail] = useState('');
  const [modalNewPass, setModalNewPass] = useState('123');
  const [modalNewClass, setModalNewClass] = useState('Kelas 1A');
  const [modalNewRole, setModalNewRole] = useState('guru');
  const fileImportRef = useRef(null);

  const [secondsLeft, setSecondsLeft] = useState(70 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [projectorMode, setProjectorMode] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  // --------------------------------------------------------------------------
  // RESOLVER DATA AKTIF
  // --------------------------------------------------------------------------
  const activeUser = useMemo(() => {
    if (isDemoMode) {
      return demoRole === 'admin' ? SANDBOX_TEACHERS[0] : SANDBOX_TEACHERS[1];
    }
    return currentUser;
  }, [isDemoMode, demoRole, currentUser]);

  const activeInstName = isDemoMode ? demoInstName : institutionName;
  const activeInstSub = isDemoMode ? demoInstSub : institutionSubtitle;
  const activeTeachers = isDemoMode ? demoTeachers : teachers;
  const activeStudents = isDemoMode ? demoStudents : students;
  const activeProgress = isDemoMode ? demoProgress : unitProgress;

  const isAdmin = useMemo(() => {
    if (!activeUser) return false;
    return activeUser.role === 'admin';
  }, [activeUser]);

  const pendingTeachers = useMemo(() => {
    return activeTeachers.filter((t) => t.status === 'pending');
  }, [activeTeachers]);

  useEffect(() => {
    localStorage.setItem('ishlah_juz1_mode_v8', usageMode);
  }, [usageMode]);

  useEffect(() => {
    localStorage.setItem('ishlah_juz1_institution_v8', institutionName);
  }, [institutionName]);

  useEffect(() => {
    localStorage.setItem('ishlah_juz1_inst_sub_v8', institutionSubtitle);
  }, [institutionSubtitle]);

  useEffect(() => {
    localStorage.setItem('ishlah_juz1_teachers_v8', JSON.stringify(teachers));
  }, [teachers]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('ishlah_juz1_user_v8', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('ishlah_juz1_user_v8');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('ishlah_juz1_class_v8', activeClass);
  }, [activeClass]);

  useEffect(() => {
    localStorage.setItem('ishlah_juz1_progress_v8', JSON.stringify(unitProgress));
  }, [unitProgress]);

  useEffect(() => {
    localStorage.setItem('ishlah_juz1_students_v8', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    if (!isTimerRunning) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3500);
  };

  const todayFormatted = useMemo(() => {
    try {
      return new Intl.DateTimeFormat('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }).format(new Date());
    } catch {
      return 'Selasa, 1 Desember 2026';
    }
  }, []);

  const shortDate = useMemo(() => {
    try {
      return new Intl.DateTimeFormat('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }).format(new Date());
    } catch {
      return '01 Des 2026';
    }
  }, []);

  const currentUnit = useMemo(() => {
    return (
      KURIKULUM_ISHLAH_JUZ_1.find((u) => u.id === selectedUnitId) ||
      KURIKULUM_ISHLAH_JUZ_1[0]
    );
  }, [selectedUnitId]);

  const syncDefaultUnitByClass = (targetClass) => {
    if (targetClass.startsWith('Kelas 1')) {
      setSelectedUnitId(1);
      setKelasFilter('Kelas 1 SD');
    } else if (targetClass.startsWith('Kelas 2')) {
      setSelectedUnitId(9);
      setKelasFilter('Kelas 2 SD');
    }
  };

  // Masuk ke Mode Simulasi / Tutorial (Tanpa Mendaftar Admin)
  const handleStartDemoTutorial = () => {
    setDemoRole('admin');
    setDemoInstName('LPQQ INDONESIA (Mode Simulasi)');
    setDemoInstSub('JENJANG DASAR TINGKAT 1 (KELAS 1–2 SD)');
    setDemoTeachers(SANDBOX_TEACHERS);
    setDemoStudents(SANDBOX_STUDENTS);
    setDemoProgress(SANDBOX_PROGRESS);
    setActiveClass('Kelas 1A');
    syncDefaultUnitByClass('Kelas 1A');
    setActiveStep('silabus');
    setIsDemoMode(true);
    showToast(
      'Mode Simulasi aktif! Anda bebas mencoba semua fitur Juz 1 tanpa mendaftar sebagai Admin.'
    );
  };

  // Keluar dari Mode Simulasi & Arahkan ke Pendaftaran Admin Utama
  const handleExitDemoToRegister = () => {
    setIsDemoMode(false);
    setIsTimerRunning(false);
    setShowAdminModal(false);
    setAuthError('');
    if (!hasAdmin) {
      setAuthTab('register');
      setAuthSuccess(
        'Simulasi selesai. Silakan daftarkan diri Anda sebagai Admin Utama untuk mulai menggunakan aplikasi Juz 1 secara resmi.'
      );
    } else {
      setAuthTab('login');
    }
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');
    const found = teachers.find(
      (t) =>
        t.email.toLowerCase() === loginEmail.trim().toLowerCase() &&
        t.password === loginPassword
    );
    if (!found) {
      setAuthError('Email atau kata sandi tidak cocok. Silakan periksa kembali.');
      return;
    }
    if (found.status === 'pending') {
      setAuthError(
        `Akun atas nama ${found.name} masih MENUNGGU PERSETUJUAN (ACC) Admin. Silakan hubungi Admin Utama.`
      );
      return;
    }
    setIsDemoMode(false);
    setCurrentUser(found);
    setActiveClass(loginClass);
    syncDefaultUnitByClass(loginClass);
    showToast(
      `Ahlan wa Sahlan, ${found.name} (${
        found.role === 'admin' ? 'Admin — Akses Penuh' : 'Guru — Mengajar'
      })`
    );
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    if (!regName.trim() || !regEmail.trim() || !regPassword.trim()) {
      setAuthError('Harap lengkapi Nama Lengkap, Email, dan Kata Sandi.');
      return;
    }

    const exists = teachers.some(
      (t) => t.email.toLowerCase() === regEmail.trim().toLowerCase()
    );
    if (exists) {
      setAuthError('Email tersebut sudah terdaftar. Silakan masuk melalui tab Masuk Akun.');
      return;
    }

    if (!hasAdmin) {
      const finalInstName =
        regInstName.trim() ||
        (regModeChoice === 'perorangan'
          ? `Majelis Al-Qur'an ${regName.trim()}`
          : 'LPQQ INDONESIA');
      const finalSub =
        regModeChoice === 'perorangan'
          ? 'Bimbingan Perorangan / Privat (Juz 1)'
          : 'JENJANG DASAR TINGKAT 1 (KELAS 1–2 SD)';

      const primaryAdmin = {
        id: `g-admin-${Date.now()}`,
        name: regName.trim(),
        code: regCode.trim().toUpperCase() || 'ADM-001',
        email: regEmail.trim(),
        password: regPassword,
        defaultClass: regClass,
        role: 'admin',
        isPrimaryAdmin: true,
        status: 'approved'
      };

      setIsDemoMode(false);
      setUsageMode(regModeChoice);
      setInstitutionName(finalInstName);
      setInstitutionSubtitle(finalSub);
      setTeachers([primaryAdmin]);
      setCurrentUser(primaryAdmin);
      setActiveClass(regClass);
      syncDefaultUnitByClass(regClass);
      showToast(
        `Selamat! ${primaryAdmin.name} terdaftar sebagai Admin Utama. Pendaftaran Admin baru kini otomatis terkunci.`
      );
    } else {
      const newGuruPending = {
        id: `g-${Date.now()}`,
        name: regName.trim(),
        code: regCode.trim().toUpperCase() || `MLM-00${teachers.length + 1}`,
        email: regEmail.trim(),
        password: regPassword,
        defaultClass: regClass,
        role: 'guru',
        isPrimaryAdmin: false,
        status: 'pending'
      };

      setTeachers((prev) => [...prev, newGuruPending]);
      setRegName('');
      setRegCode('');
      setRegEmail('');
      setRegPassword('');
      setAuthTab('login');
      setLoginEmail(newGuruPending.email);
      setAuthSuccess(
        `Pendaftaran Guru atas nama ${newGuruPending.name} berhasil dikirim! Akun Anda menunggu persetujuan (ACC) dari Admin Utama sebelum dapat digunakan masuk.`
      );
    }
  };

  const handleAdminAddAccount = (e) => {
    e.preventDefault();
    if (!isAdmin) return;
    if (!modalNewName.trim() || !modalNewEmail.trim()) return;
    const exists = activeTeachers.some(
      (t) => t.email.toLowerCase() === modalNewEmail.trim().toLowerCase()
    );
    if (exists) {
      showToast('Email tersebut sudah terdaftar.');
      return;
    }
    const createdAcc = {
      id: `g-${Date.now()}`,
      name: modalNewName.trim(),
      code:
        modalNewCode.trim().toUpperCase() ||
        (modalNewRole === 'admin'
          ? `ADM-00${activeTeachers.length + 1}`
          : `MLM-00${activeTeachers.length + 1}`),
      email: modalNewEmail.trim(),
      password: modalNewPass.trim() || '123',
      defaultClass: modalNewClass,
      role: modalNewRole,
      isPrimaryAdmin: false,
      status: 'approved'
    };

    if (isDemoMode) {
      setDemoTeachers((prev) => [...prev, createdAcc]);
    } else {
      setTeachers((prev) => [...prev, createdAcc]);
    }

    setModalNewName('');
    setModalNewCode('');
    setModalNewEmail('');
    setModalNewPass('123');
    setModalNewRole('guru');
    showToast(
      `${createdAcc.name} ditambahkan sebagai ${
        createdAcc.role === 'admin' ? 'Admin (Akses Penuh)' : 'Guru Terdaftar'
      }${isDemoMode ? ' (Simulasi)' : ''}.`
    );
  };

  const handleApproveTeacher = (teacherId, teacherName) => {
    if (!isAdmin) return;
    const updater = (prev) =>
      prev.map((t) => (t.id === teacherId ? { ...t, status: 'approved' } : t));
    if (isDemoMode) setDemoTeachers(updater);
    else setTeachers(updater);
    showToast(`Pendaftaran ${teacherName} DISETUJUI (status: Guru).`);
  };

  const handleToggleRole = (targetTeacher) => {
    if (!isAdmin) return;
    if (targetTeacher.isPrimaryAdmin) {
      showToast('Admin Utama pertama tidak dapat diturunkan hak aksesnya.');
      return;
    }
    const nextRole = targetTeacher.role === 'admin' ? 'guru' : 'admin';
    const confirmMsg =
      nextRole === 'admin'
        ? `Angkat "${targetTeacher.name}" menjadi ADMIN (mendapatkan akses penuh mengelola guru & siswa)?`
        : `Turunkan "${targetTeacher.name}" menjadi GURU BIASA (hanya akses mengajar)?`;
    if (window.confirm(confirmMsg)) {
      const updater = (prev) =>
        prev.map((t) =>
          t.id === targetTeacher.id ? { ...t, role: nextRole } : t
        );
      if (isDemoMode) setDemoTeachers(updater);
      else setTeachers(updater);
      showToast(
        `Peran ${targetTeacher.name} diubah menjadi ${
          nextRole === 'admin' ? 'Admin' : 'Guru'
        }.`
      );
    }
  };

  const handleRejectOrDeleteTeacher = (targetTeacher, isPending = false) => {
    if (!isAdmin) return;
    if (targetTeacher.isPrimaryAdmin) {
      showToast('Admin Utama pertama tidak dapat dihapus.');
      return;
    }
    if (activeUser && targetTeacher.id === activeUser.id) {
      showToast('Tidak dapat menghapus akun yang sedang aktif.');
      return;
    }
    const msg = isPending
      ? `Tolak permohonan pendaftaran "${targetTeacher.name}"?`
      : `Hapus akun "${targetTeacher.name}" dari sistem?`;
    if (window.confirm(msg)) {
      const updater = (prev) => prev.filter((t) => t.id !== targetTeacher.id);
      if (isDemoMode) setDemoTeachers(updater);
      else setTeachers(updater);
      showToast(
        isPending
          ? `Permohonan ${targetTeacher.name} ditolak.`
          : `Akun ${targetTeacher.name} telah dihapus.`
      );
    }
  };

  const handleStatusChange = (unitId, newStatus) => {
    const updater = (prev) => ({
      ...prev,
      [activeClass]: {
        ...(prev[activeClass] || {}),
        [unitId]: {
          status: newStatus,
          updatedBy: activeUser.name,
          updatedAt: shortDate
        }
      }
    });
    if (isDemoMode) setDemoProgress(updater);
    else setUnitProgress(updater);
    showToast(`Status Materi ${unitId} (${activeClass}) diubah menjadi "${newStatus}"`);
  };

  const handleSavePdfUrl = (e) => {
    e.preventDefault();
    if (!isAdmin) return;
    let cleanUrl = pdfInput.trim();
    if (cleanUrl.includes('/view')) {
      cleanUrl = cleanUrl.replace('/view', '/preview');
    }
    setPdfUrl(cleanUrl);
    setPdfInput(cleanUrl);
    if (!isDemoMode) {
      localStorage.setItem('ishlah_juz1_pdf_url_v8', cleanUrl);
    }
    showToast(
      `Tautan Modul PDF Juz 1 berhasil dimuat${isDemoMode ? ' (Simulasi)' : ' dan disimpan'}!`
    );
  };

  const classStats = useMemo(() => {
    const gradeTarget = activeClass.startsWith('Kelas 1')
      ? 'Kelas 1 SD'
      : 'Kelas 2 SD';

    const relevantUnits = KURIKULUM_ISHLAH_JUZ_1.filter((u) => u.kelas === gradeTarget);
    const classMap = activeProgress[activeClass] || {};
    let tuntas = 0;
    let berjalan = 0;
    relevantUnits.forEach((u) => {
      const st = classMap[u.id]?.status || 'Belum Mulai';
      if (st === 'Tuntas') tuntas += 1;
      if (st === 'Sedang Berjalan') berjalan += 1;
    });
    const percent = relevantUnits.length
      ? Math.round((tuntas / relevantUnits.length) * 100)
      : 0;
    return { tuntas, berjalan, total: relevantUnits.length, percent, gradeTarget };
  }, [activeProgress, activeClass]);

  const filteredUnits = useMemo(() => {
    if (kelasFilter === 'Semua') return KURIKULUM_ISHLAH_JUZ_1;
    return KURIKULUM_ISHLAH_JUZ_1.filter((u) => u.kelas === kelasFilter);
  }, [kelasFilter]);

  const classStudents = useMemo(() => {
    return activeStudents
      .filter((s) => s.kelas === activeClass)
      .filter((s) => s.nama.toLowerCase().includes(searchStudent.toLowerCase()));
  }, [activeStudents, activeClass, searchStudent]);

  const handleAddStudent = (e) => {
    e.preventDefault();
    if (!isAdmin) return;
    if (!newStudentName.trim()) return;
    const defaultHal = activeClass.startsWith('Kelas 1') ? 1 : 21;
    const newStudent = {
      id: `s-${Date.now()}`,
      nama: newStudentName.trim(),
      kelas: activeClass,
      halaman: defaultHal,
      status: 'Lancar / Naik',
      catatan: "Mulai bimbingan dasar bersama Mu'allim",
      penyimak: activeUser.name,
      tanggal: shortDate
    };
    if (isDemoMode) setDemoStudents((prev) => [newStudent, ...prev]);
    else setStudents((prev) => [newStudent, ...prev]);
    setNewStudentName('');
    showToast(`Siswa "${newStudent.nama}" ditambahkan ke ${activeClass}`);
  };

  const handleDeleteStudent = (studentId, studentName) => {
    if (!isAdmin) return;
    if (window.confirm(`Hapus siswa "${studentName}" dari daftar ${activeClass}?`)) {
      const updater = (prev) => prev.filter((s) => s.id !== studentId);
      if (isDemoMode) setDemoStudents(updater);
      else setStudents(updater);
      showToast(`Siswa "${studentName}" telah dihapus.`);
    }
  };

  const handleUpdateStudent = (studentId, field, value) => {
    const updater = (prev) =>
      prev.map((s) => {
        if (s.id !== studentId) return s;
        return {
          ...s,
          [field]: value,
          penyimak: activeUser.name,
          tanggal: shortDate
        };
      });
    if (isDemoMode) setDemoStudents(updater);
    else setStudents(updater);
  };

  const handleCopyWA = (student) => {
    const textWA = `*LAPORAN TALAQQI AL-QUR'AN (${activeInstName.toUpperCase()} — JUZ 1)*\nAssalamu'alaikum Wr. Wb. Ayah/Bunda dari ananda *${student.nama}* (${student.kelas}).\n\nBerikut catatan capaian belajar mengaji hari ini (${student.tanggal}):\n• *Capaian Buku:* Juz 1 Halaman ${student.halaman}\n• *Hasil Simakan:* ${student.status}\n• *Catatan Mu'allim:* ${student.catatan || 'Alhamdulillah lancar, pertahankan ketepatan makhroj dan harokat pendek/panjang.'}\n• *Guru Penyimak:* ${student.penyimak}\n\nMohon pendampingan muroja'ah di rumah selama 10 menit agar bacaan semakin fasih. Jazakumullahu Khairan.`;

    try {
      navigator.clipboard.writeText(textWA);
      setCopiedId(student.id);
      showToast(`Laporan WA ananda ${student.nama} berhasil disalin!`);
      setTimeout(() => setCopiedId(null), 2500);
    } catch {
      showToast('Gagal menyalin otomatis. Silakan ulangi.');
    }
  };

  const handleExportBackup = () => {
    const payload = {
      app: 'Portal Metode Al-Ishlah Juz 1',
      exportedAt: new Date().toISOString(),
      usageMode,
      institutionName: activeInstName,
      institutionSubtitle: activeInstSub,
      pdfUrl,
      teachers: activeTeachers,
      students: activeStudents,
      unitProgress: activeProgress
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup-ishlah-juz1-${activeInstName.toLowerCase().replace(/\s+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('File cadangan data Juz 1 (.json) berhasil diunduh!');
  };

  const handleImportBackup = (e) => {
    if (isDemoMode) {
      showToast('Impor data hanya berlaku pada akun Admin resmi (di luar Mode Simulasi).');
      e.target.value = '';
      return;
    }
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);
        if (data.usageMode) setUsageMode(data.usageMode);
        if (data.institutionName) setInstitutionName(data.institutionName);
        if (data.institutionSubtitle) setInstitutionSubtitle(data.institutionSubtitle);
        if (data.pdfUrl) {
          setPdfUrl(data.pdfUrl);
          setPdfInput(data.pdfUrl);
          localStorage.setItem('ishlah_juz1_pdf_url_v8', data.pdfUrl);
        }
        if (Array.isArray(data.teachers) && data.teachers.length > 0) {
          setTeachers(data.teachers);
        }
        if (Array.isArray(data.students)) {
          setStudents(data.students);
        }
        if (data.unitProgress && typeof data.unitProgress === 'object') {
          setUnitProgress(data.unitProgress);
        }
        showToast('Data Juz 1 berhasil dipulihkan dari file JSON!');
      } catch {
        showToast('Format file JSON tidak valid.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleFactoryReset = () => {
    if (isDemoMode) {
      handleStartDemoTutorial();
      showToast('Data simulasi dikembalikan ke awal.');
      return;
    }
    if (
      window.confirm(
        'Reset sistem Juz 1 ke kondisi awal (menghapus seluruh akun Admin, Guru, dan Siswa sehingga pendaftaran Admin Pertama dibuka kembali)?'
      )
    ) {
      setTeachers([]);
      setStudents([]);
      setUnitProgress({});
      setCurrentUser(null);
      setAuthTab('register');
      setShowAdminModal(false);
    }
  };

  const formatTimer = (totalSec) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const activeTimerPhase = useMemo(() => {
    const elapsedMin = Math.floor((70 * 60 - secondsLeft) / 60);
    if (elapsedMin < 10)
      return {
        label: "Tahap 1: Pembukaan & Muroja'ah (Menit 0–10)",
        color: 'text-[#0B3D2C] bg-[#F3E9DA]'
      };
    if (elapsedMin < 25)
      return {
        label: 'Tahap 2: Klasikal Suara Keras / Tahqiq (Menit 10–25)',
        color: 'text-[#FFFDF9] bg-[#135D43]'
      };
    if (elapsedMin < 60)
      return {
        label: 'Tahap 3: Talaqqi Privat Satu per Satu (Menit 25–60)',
        color: 'text-[#092E21] bg-[#E8D8C2]'
      };
    return {
      label: 'Tahap 4: Evaluasi & Penutup (Menit 60–70)',
      color: 'text-[#0B3D2C] bg-[#EFE3D0]'
    };
  }, [secondsLeft]);

  // ==========================================================================
  // TAMPILAN 1: HALAMAN LOGIN, PENDAFTARAN & TOMBOL SIMULASI TUTORIAL
  // ==========================================================================
  if (!activeUser) {
    const primaryAdminInfo = teachers.find(
      (t) => t.role === 'admin' && t.status === 'approved'
    );

    return (
      <div
        className="min-h-screen bg-gradient-to-br from-[#062C1E] via-[#0E4D37] to-[#0B3D2C] flex flex-col justify-between p-4 sm:p-6 lg:p-10"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        {/* Header Atas */}
        <div className="max-w-6xl w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-white/90">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#F7EFE2] text-[#0B3D2C] flex items-center justify-center shadow-lg font-extrabold text-xl border border-[#D4AF7A]/50">
              اِ
            </div>
            <div>
              <span className="text-xs uppercase tracking-widest text-[#E6CFA8] font-bold block">
                {institutionName} . {institutionSubtitle}
              </span>
              <h1 className="text-lg sm:text-xl font-extrabold text-[#FFFDF9] tracking-tight">
                Portal Mengajar Metode Al-Ishlah — Juz 1
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs bg-white/10 backdrop-blur-md px-3.5 py-2 rounded-full border border-white/15 text-[#F7EFE2]">
            {hasAdmin ? (
              <>
                <Lock className="w-4 h-4 text-[#F3D8A8]" />
                <span>Admin Utama Terdaftar • Pendaftaran Admin Terkunci</span>
              </>
            ) : (
              <>
                <KeyRound className="w-4 h-4 text-[#F3D8A8]" />
                <span>Instalasi Baru • Belum Ada Admin Terdaftar</span>
              </>
            )}
          </div>
        </div>

        {/* Konten Utama 2 Kolom */}
        <div className="max-w-6xl w-full mx-auto my-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Kolom Kiri: Info & Tombol Coba Simulasi / Tutorial */}
          <div className="lg:col-span-6 text-[#FFFDF9] space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F7EFE2]/15 border border-[#E6CFA8]/35 text-[#F3D8A8] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Kurikulum Dasar Al-Qur'an SD Kelas 1 & 2 (Juz 1 • Hal. 1–40)</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
              Kendali Mengajar Terpadu untuk{' '}
              <span className="text-[#F3D8A8]">Lembaga & Perorangan</span>
            </h2>

            <p className="text-[#EADBC8] text-sm sm:text-base leading-relaxed">
              Baru pertama kali membuka portal Juz 1 ini? Silakan coba{' '}
              <strong className="text-[#FFFDF9]">Mode Simulasi / Tutorial</strong> terlebih
              dahulu tanpa mendaftar. Jika sudah cocok, Anda dapat mendaftarkan diri sebagai{' '}
              <strong className="text-[#FFFDF9]">Admin Utama</strong>.
            </p>

            {/* Kartu Uji Coba / Simulasi Tutorial */}
            <div className="bg-white/10 backdrop-blur-md border border-[#F3D8A8]/40 rounded-2xl p-5 space-y-3.5">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#F3D8A8]">
                <Eye className="w-4 h-4" />
                <span>Ingin Melihat-lihat & Mencoba Fitur Lebih Dulu?</span>
              </div>
              <p className="text-xs text-[#EADBC8] leading-relaxed">
                Gunakan tombol di bawah untuk langsung masuk ke ruang tutorial dengan data contoh.
                Mode ini <strong className="text-[#FFFDF9]">tidak mendaftarkan Admin</strong>{' '}
                sehingga hak pendaftaran Admin Utama tetap aman milik Anda.
              </p>
              <button
                type="button"
                onClick={handleStartDemoTutorial}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F7EFE2] hover:bg-[#EFE3D0] text-[#0B3D2C] font-extrabold text-xs sm:text-sm shadow-lg transition-all cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Coba Simulasi / Tutorial Aplikasi (Gratis Tanpa Daftar)</span>
              </button>
            </div>

            {hasAdmin && (
              <div className="bg-black/25 border border-white/15 rounded-2xl p-4 text-xs text-[#EADBC8] space-y-2">
                <div className="font-bold text-[#F3D8A8]">
                  Status Portal Resmi: Admin Utama Sudah Aktif
                </div>
                <p>
                  • <strong className="text-[#FFFDF9]">Admin Utama:</strong>{' '}
                  {primaryAdminInfo?.name}
                </p>
                <p>
                  • Pendaftaran Admin baru dari halaman depan sudah dikunci. Calon guru baru dapat
                  mendaftar lewat tab <em>Daftar Guru Baru</em> untuk disetujui Admin.
                </p>
              </div>
            )}
          </div>

          {/* Kolom Kanan: Kartu Masuk & Daftar */}
          <div className="lg:col-span-6">
            <div className="bg-[#FFFDF9] rounded-3xl shadow-2xl overflow-hidden border border-[#E5D5BE]">
              <div className="grid grid-cols-2 bg-[#F3E9DA] p-1.5 m-4 rounded-2xl">
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab('login');
                    setAuthError('');
                  }}
                  className={`flex items-center justify-center gap-2 py-2.5 text-sm font-bold rounded-xl transition-all cursor-pointer ${
                    authTab === 'login'
                      ? 'bg-[#135D43] text-[#FFFDF9] shadow-md'
                      : 'text-[#1E4D3B] hover:text-[#062C1E]'
                  }`}
                >
                  <LogIn className="w-4 h-4" />
                  <span>Masuk Akun</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setAuthTab('register');
                    setAuthError('');
                    setAuthSuccess('');
                  }}
                  className={`flex items-center justify-center gap-2 py-2.5 text-sm font-bold rounded-xl transition-all cursor-pointer ${
                    authTab === 'register'
                      ? 'bg-[#135D43] text-[#FFFDF9] shadow-md'
                      : 'text-[#1E4D3B] hover:text-[#062C1E]'
                  }`}
                >
                  <UserPlus className="w-4 h-4" />
                  <span>{!hasAdmin ? 'Daftar Admin Utama' : 'Daftar Guru Baru'}</span>
                </button>
              </div>

              {authError && (
                <div className="mx-6 mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{authError}</span>
                </div>
              )}

              {authSuccess && (
                <div className="mx-6 mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{authSuccess}</span>
                </div>
              )}

              {authTab === 'login' ? (
                <form onSubmit={handleLoginSubmit} className="px-6 pb-7 pt-2 space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#092E21] mb-1.5">
                      Email Admin / Guru
                    </label>
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="Masukkan email terdaftar"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#D8C3A5] bg-white text-sm text-[#092E21] focus:outline-none focus:ring-2 focus:ring-[#135D43]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#092E21] mb-1.5">
                      Kata Sandi
                    </label>
                    <input
                      type="password"
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Masukkan kata sandi"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#D8C3A5] bg-white text-sm text-[#092E21] focus:outline-none focus:ring-2 focus:ring-[#135D43]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#092E21] mb-1.5">
                      Pilih Kelas yang Akan Diajar Hari Ini
                    </label>
                    <select
                      value={loginClass}
                      onChange={(e) => setLoginClass(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#D8C3A5] text-sm font-semibold text-[#0B3D2C] bg-[#FBF7F0] focus:outline-none focus:ring-2 focus:ring-[#135D43]"
                    >
                      {DAFTAR_KELAS.map((k) => {
                        const info = k.startsWith('Kelas 1')
                          ? 'SD Fase A (Juz 1 • Hal. 1–20)'
                          : 'SD Fase A (Juz 1 • Hal. 21–40)';
                        return (
                          <option key={k} value={k}>
                            {k} — {info}
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-[#135D43] to-[#0B3D2C] hover:from-[#0B3D2C] hover:to-[#062C1E] text-[#FFFDF9] font-bold text-sm shadow-lg shadow-[#0B3D2C]/25 transition-all cursor-pointer mt-2"
                  >
                    Masuk ke Ruang Mengajar Juz 1
                  </button>
                </form>
              ) : (
                <form onSubmit={handleRegisterSubmit} className="px-6 pb-7 pt-2 space-y-3.5">
                  {!hasAdmin ? (
                    <div className="space-y-2.5">
                      <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-xs font-semibold flex items-center gap-2">
                        <KeyRound className="w-4 h-4 text-amber-700 shrink-0" />
                        <span>
                          Pendaftar pertama otomatis menjadi <strong>Admin Utama</strong> (pemegang
                          kendali penuh).
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setRegModeChoice('lembaga')}
                          className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                            regModeChoice === 'lembaga'
                              ? 'bg-[#135D43] text-[#FFFDF9] border-[#135D43]'
                              : 'bg-[#FBF7F0] text-[#092E21] border-[#D8C3A5]'
                          }`}
                        >
                          <div className="font-bold text-xs">Admin Lembaga</div>
                          <div
                            className={`text-[10px] mt-0.5 ${
                              regModeChoice === 'lembaga'
                                ? 'text-[#EADBC8]'
                                : 'text-[#2B634E]'
                            }`}
                          >
                            Sekolah / TPQ dengan beberapa guru
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => setRegModeChoice('perorangan')}
                          className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                            regModeChoice === 'perorangan'
                              ? 'bg-[#135D43] text-[#FFFDF9] border-[#135D43]'
                              : 'bg-[#FBF7F0] text-[#092E21] border-[#D8C3A5]'
                          }`}
                        >
                          <div className="font-bold text-xs">Perorangan / Privat</div>
                          <div
                            className={`text-[10px] mt-0.5 ${
                              regModeChoice === 'perorangan'
                                ? 'text-[#EADBC8]'
                                : 'text-[#2B634E]'
                            }`}
                          >
                            Guru ngaji privat (Admin + Ustadz)
                          </div>
                        </button>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#092E21] mb-1">
                          {regModeChoice === 'lembaga'
                            ? 'Nama Sekolah / Lembaga / TPQ'
                            : 'Nama Majelis / Bimbingan Privat'}
                        </label>
                        <input
                          type="text"
                          required
                          value={regInstName}
                          onChange={(e) => setRegInstName(e.target.value)}
                          placeholder={
                            regModeChoice === 'lembaga'
                              ? 'Contoh: LPQQ INDONESIA'
                              : 'Contoh: Majelis Ngaji Ust. Abdullah'
                          }
                          className="w-full px-3.5 py-2 rounded-xl border border-[#D8C3A5] bg-white text-sm text-[#092E21] focus:outline-none focus:ring-2 focus:ring-[#135D43]"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="p-3 rounded-xl bg-[#F3E9DA] border border-[#D8C3A5] text-[#0B3D2C] text-xs flex items-start gap-2">
                      <Lock className="w-4 h-4 text-[#135D43] shrink-0 mt-0.5" />
                      <span>
                        <strong>Pendaftaran Admin Terkunci:</strong> Admin Utama sudah terdaftar.
                        Formulir ini hanya untuk pendaftaran <strong>Guru Baru</strong> (menunggu
                        persetujuan Admin).
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-[#092E21] mb-1">
                        Nama Lengkap & Gelar
                      </label>
                      <input
                        type="text"
                        required
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                        placeholder="Ust. Abdullah, S.Pd"
                        className="w-full px-3.5 py-2 rounded-xl border border-[#D8C3A5] bg-white text-sm text-[#092E21] focus:outline-none focus:ring-2 focus:ring-[#135D43]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#092E21] mb-1">
                        Kode Pengajar
                      </label>
                      <input
                        type="text"
                        value={regCode}
                        onChange={(e) => setRegCode(e.target.value)}
                        placeholder={!hasAdmin ? 'ADM-001' : 'MLM-002'}
                        className="w-full px-3.5 py-2 rounded-xl border border-[#D8C3A5] bg-white text-sm uppercase text-[#092E21] focus:outline-none focus:ring-2 focus:ring-[#135D43]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#092E21] mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                        placeholder="nama@email.com"
                        className="w-full px-3.5 py-2 rounded-xl border border-[#D8C3A5] bg-white text-sm text-[#092E21] focus:outline-none focus:ring-2 focus:ring-[#135D43]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#092E21] mb-1">
                        Kata Sandi
                      </label>
                      <input
                        type="password"
                        required
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        placeholder="Buat sandi"
                        className="w-full px-3.5 py-2 rounded-xl border border-[#D8C3A5] bg-white text-sm text-[#092E21] focus:outline-none focus:ring-2 focus:ring-[#135D43]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#092E21] mb-1">
                      Kelas Ampuan Utama
                    </label>
                    <select
                      value={regClass}
                      onChange={(e) => setRegClass(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-[#D8C3A5] text-sm font-semibold text-[#0B3D2C] bg-[#FBF7F0] focus:outline-none focus:ring-2 focus:ring-[#135D43]"
                    >
                      {DAFTAR_KELAS.map((k) => (
                        <option key={k} value={k}>
                          {k}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-[#135D43] to-[#0B3D2C] hover:from-[#0B3D2C] hover:to-[#062C1E] text-[#FFFDF9] font-extrabold text-sm shadow-lg transition-all cursor-pointer mt-2"
                  >
                    {!hasAdmin
                      ? 'Daftarkan Admin Utama & Mulai Mengajar'
                      : 'Kirim Pendaftaran Guru ke Admin'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Footer Bawah */}
        <div className="max-w-6xl w-full mx-auto text-center text-xs text-[#EADBC8]/80">
          LPQQ INDONESIA • Metode Al-Ishlah Juz 1 • Jenjang Dasar Tingkat 1 (Kelas 1–2 SD)
        </div>
      </div>
    );
  }

  // ==========================================================================
  // MODE PROYEKTOR KELAS LAYAR PENUH
  // ==========================================================================
  if (projectorMode) {
    return (
      <div
        className="fixed inset-0 z-50 bg-[#041F15] text-[#FFFDF9] flex flex-col"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#062C1E] border-b border-[#D4AF7A]/30">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 rounded-lg bg-[#F7EFE2] text-[#0B3D2C] font-extrabold text-xs sm:text-sm">
              {activeClass} • {currentUnit.kelas} ({currentUnit.halaman})
            </span>
            <div>
              <h2 className="font-bold text-sm sm:text-base text-[#FFFDF9]">
                Buku Asli Al-Ishlah Juz 1 — {currentUnit.judul}
              </h2>
              <p className="text-[11px] text-[#EADBC8]">
                Mu'allim: {activeUser.name} • Gulir PDF ke{' '}
                <strong className="text-[#F3D8A8]">{currentUnit.halaman}</strong>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setProjectorMode(false)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FFFDF9] hover:bg-[#F3E9DA] text-[#0B3D2C] font-bold text-xs sm:text-sm transition-all cursor-pointer"
          >
            <Minimize2 className="w-4 h-4" />
            <span>Keluar Layar Penuh</span>
          </button>
        </div>

        <div className="flex-1 w-full bg-[#03170F] p-2 sm:p-3">
          <iframe
            src={pdfUrl}
            className="w-full h-full rounded-xl bg-white"
            allow="autoplay"
            title="Proyektor Buku Asli Al-Ishlah Juz 1"
          />
        </div>
      </div>
    );
  }

  // ==========================================================================
  // TAMPILAN UTAMA PORTAL MENGAJAR JUZ 1
  // ==========================================================================
  return (
    <div
      className="min-h-screen bg-[#F7EFE2] text-[#092E21] flex flex-col"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; }
          .print-container { box-shadow: none !important; border: none !important; padding: 0 !important; }
        }
      `}</style>

      {toastMsg && (
        <div className="no-print fixed bottom-5 right-5 z-50 bg-[#0B3D2C] text-[#FFFDF9] px-4 py-3 rounded-2xl shadow-xl border border-[#D4AF7A]/50 flex items-center gap-2.5 text-xs sm:text-sm font-semibold">
          <CheckCircle2 className="w-4 h-4 text-[#F3D8A8] shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* BILAH KHUSUS MODE SIMULASI / TUTORIAL */}
      {isDemoMode && (
        <div className="no-print bg-amber-400 text-amber-950 px-4 sm:px-6 py-2.5 border-b border-amber-500">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2.5 text-xs">
            <div className="flex items-center gap-2 font-bold">
              <Eye className="w-4 h-4 shrink-0" />
              <span>
                MODE SIMULASI / TUTORIAL JUZ 1 — Data ini hanya contoh sementara & tidak mengunci
                pendaftaran Admin.
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center bg-amber-950/15 p-0.5 rounded-lg border border-amber-950/20">
                <button
                  type="button"
                  onClick={() => {
                    setDemoRole('admin');
                    showToast('Beralih ke Simulasi Tampilan ADMIN (Akses Penuh)');
                  }}
                  className={`px-2.5 py-1 rounded-md font-extrabold text-[11px] cursor-pointer transition-all ${
                    demoRole === 'admin'
                      ? 'bg-[#0B3D2C] text-[#FFFDF9]'
                      : 'text-amber-950 hover:bg-amber-950/10'
                  }`}
                >
                  Simulasi: Admin
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDemoRole('guru');
                    setShowAdminModal(false);
                    showToast('Beralih ke Simulasi Tampilan GURU (Fokus Mengajar)');
                  }}
                  className={`px-2.5 py-1 rounded-md font-extrabold text-[11px] cursor-pointer transition-all ${
                    demoRole === 'guru'
                      ? 'bg-[#0B3D2C] text-[#FFFDF9]'
                      : 'text-amber-950 hover:bg-amber-950/10'
                  }`}
                >
                  Simulasi: Guru
                </button>
              </div>

              <button
                type="button"
                onClick={handleExitDemoToRegister}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0B3D2C] hover:bg-[#062C1E] text-[#FFFDF9] font-extrabold text-[11px] shadow-sm cursor-pointer"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>
                  {!hasAdmin
                    ? 'Selesai Demo & Daftar Admin Utama'
                    : 'Keluar Mode Simulasi'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL PANEL ADMIN */}
      {showAdminModal && isAdmin && (
        <div className="no-print fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#FFFDF9] text-[#092E21] w-full max-w-3xl rounded-3xl shadow-2xl border border-[#E5D5BE] overflow-hidden my-8">
            <div className="bg-[#0B3D2C] text-[#FFFDF9] px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Settings className="w-5 h-5 text-[#F3D8A8]" />
                <div>
                  <h2 className="font-extrabold text-base">
                    Panel Kendali Penuh Admin Juz 1 {isDemoMode ? '(Simulasi)' : ''}
                  </h2>
                  <p className="text-[11px] text-[#EADBC8]">
                    Hanya Admin yang dapat menerima guru, menambah Admin baru, dan mengelola data lembaga.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowAdminModal(false)}
                className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-[#FFFDF9] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
              <div className="bg-[#FBF7F0] border border-[#E5D5BE] rounded-2xl p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#135D43]">
                    <Building2 className="w-4 h-4" />
                    <span>1. Identitas Lembaga / Majelis Privat</span>
                  </div>

                  <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-[#D8C3A5] text-[11px]">
                    <button
                      type="button"
                      onClick={() => setUsageMode('lembaga')}
                      className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                        usageMode === 'lembaga'
                          ? 'bg-[#135D43] text-[#FFFDF9]'
                          : 'text-[#0B3D2C]'
                      }`}
                    >
                      Lembaga
                    </button>
                    <button
                      type="button"
                      onClick={() => setUsageMode('perorangan')}
                      className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                        usageMode === 'perorangan'
                          ? 'bg-[#135D43] text-[#FFFDF9]'
                          : 'text-[#0B3D2C]'
                      }`}
                    >
                      Perorangan
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#092E21] mb-1">
                      Nama Lembaga / Sekolah / Majelis
                    </label>
                    <input
                      type="text"
                      value={activeInstName}
                      onChange={(e) =>
                        isDemoMode
                          ? setDemoInstName(e.target.value)
                          : setInstitutionName(e.target.value)
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-[#D8C3A5] bg-white text-xs sm:text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#092E21] mb-1">
                      Keterangan Jenjang / Tingkat
                    </label>
                    <input
                      type="text"
                      value={activeInstSub}
                      onChange={(e) =>
                        isDemoMode
                          ? setDemoInstSub(e.target.value)
                          : setInstitutionSubtitle(e.target.value)
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-[#D8C3A5] bg-white text-xs sm:text-sm"
                    />
                  </div>
                </div>
              </div>

              {pendingTeachers.length > 0 && (
                <div className="bg-amber-50 border border-amber-300 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-900">
                    <AlertCircle className="w-4 h-4" />
                    <span>
                      Permohonan Guru Baru Menunggu Persetujuan ({pendingTeachers.length})
                    </span>
                  </div>
                  <div className="divide-y divide-amber-200 bg-white rounded-xl border border-amber-200">
                    {pendingTeachers.map((pt) => (
                      <div
                        key={pt.id}
                        className="p-3 flex flex-wrap items-center justify-between gap-2 text-xs"
                      >
                        <div>
                          <div className="font-bold text-[#092E21]">{pt.name}</div>
                          <div className="text-[11px] text-[#2B634E]">
                            {pt.email} • Kode: {pt.code} • Kelas: {pt.defaultClass}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleApproveTeacher(pt.id, pt.name)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs cursor-pointer"
                          >
                            <UserCheck className="w-3.5 h-3.5" />
                            <span>Terima (ACC)</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRejectOrDeleteTeacher(pt, true)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 font-bold text-xs cursor-pointer"
                          >
                            <UserX className="w-3.5 h-3.5" />
                            <span>Tolak</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-[#FBF7F0] border border-[#E5D5BE] rounded-2xl p-4 space-y-4">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#135D43]">
                  <Users className="w-4 h-4" />
                  <span>
                    2. Manajemen Guru & Admin ({activeTeachers.filter((t) => t.status === 'approved').length} Aktif)
                  </span>
                </div>

                <form
                  onSubmit={handleAdminAddAccount}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 bg-white p-3 rounded-xl border border-[#E5D5BE]"
                >
                  <input
                    type="text"
                    required
                    value={modalNewName}
                    onChange={(e) => setModalNewName(e.target.value)}
                    placeholder="Nama Lengkap (Ust. ...)"
                    className="sm:col-span-3 px-3 py-1.5 rounded-lg border border-[#D8C3A5] text-xs"
                  />
                  <input
                    type="email"
                    required
                    value={modalNewEmail}
                    onChange={(e) => setModalNewEmail(e.target.value)}
                    placeholder="Email login"
                    className="sm:col-span-3 px-3 py-1.5 rounded-lg border border-[#D8C3A5] text-xs"
                  />
                  <select
                    value={modalNewRole}
                    onChange={(e) => setModalNewRole(e.target.value)}
                    className="sm:col-span-3 px-2 py-1.5 rounded-lg border border-[#D8C3A5] text-xs font-bold text-[#0B3D2C] bg-[#FBF7F0]"
                  >
                    <option value="guru">Peran: Guru (Mengajar)</option>
                    <option value="admin">Peran: Admin (Akses Penuh)</option>
                  </select>
                  <select
                    value={modalNewClass}
                    onChange={(e) => setModalNewClass(e.target.value)}
                    className="sm:col-span-2 px-2 py-1.5 rounded-lg border border-[#D8C3A5] text-xs font-semibold"
                  >
                    {DAFTAR_KELAS.map((k) => (
                      <option key={k} value={k}>
                        {k}
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    className="sm:col-span-1 py-1.5 px-2 rounded-lg bg-[#135D43] hover:bg-[#0B3D2C] text-[#FFFDF9] text-xs font-bold flex items-center justify-center cursor-pointer"
                    title="Tambahkan Akun"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </form>

                <div className="divide-y divide-[#E5D5BE] bg-white rounded-xl border border-[#E5D5BE]">
                  {activeTeachers
                    .filter((t) => t.status === 'approved')
                    .map((t) => {
                      const isMe = t.id === activeUser.id;
                      return (
                        <div
                          key={t.id}
                          className="px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
                        >
                          <div>
                            <div className="font-bold text-[#092E21] flex flex-wrap items-center gap-1.5">
                              <span>{t.name}</span>
                              <span
                                className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                  t.role === 'admin'
                                    ? 'bg-[#0B3D2C] text-[#F3D8A8]'
                                    : 'bg-[#F3E9DA] text-[#0B3D2C]'
                                }`}
                              >
                                {t.isPrimaryAdmin
                                  ? 'Admin Utama'
                                  : t.role === 'admin'
                                  ? 'Admin Tambahan'
                                  : 'Guru (Mengajar)'}
                              </span>
                              {isMe && (
                                <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px]">
                                  Aktif
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-[#2B634E]">
                              {t.email} • Sandi: <strong>{t.password}</strong> • Kelas:{' '}
                              {t.defaultClass}
                            </div>
                          </div>

                          {!t.isPrimaryAdmin && !isMe && (
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleToggleRole(t)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#F3E9DA] hover:bg-[#E8D8C2] text-[#0B3D2C] border border-[#D8C3A5] font-bold text-[11px] cursor-pointer"
                              >
                                <ShieldCheck className="w-3.5 h-3.5" />
                                <span>
                                  {t.role === 'admin' ? 'Turunkan ke Guru' : 'Jadikan Admin'}
                                </span>
                              </button>

                              <button
                                type="button"
                                onClick={() => handleRejectOrDeleteTeacher(t, false)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 font-bold text-[11px] cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Hapus</span>
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                </div>
              </div>

              <div className="bg-[#FBF7F0] border border-[#E5D5BE] rounded-2xl p-4 space-y-3">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#135D43]">
                  3. Duplikasi Data & Reset Sistem
                </div>
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleExportBackup}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#135D43] hover:bg-[#0B3D2C] text-[#FFFDF9] text-xs font-bold cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Ekspor Data (.json)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => fileImportRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-[#F3E9DA] text-[#0B3D2C] border border-[#D8C3A5] text-xs font-bold cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Impor Data (.json)</span>
                  </button>
                  <input
                    ref={fileImportRef}
                    type="file"
                    accept=".json"
                    onChange={handleImportBackup}
                    className="hidden"
                  />

                  <button
                    type="button"
                    onClick={handleFactoryReset}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-bold cursor-pointer ml-auto"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{isDemoMode ? 'Reset Data Simulasi' : 'Reset Sistem ke Awal'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header Portal Utama */}
      <header className="no-print bg-gradient-to-r from-[#062C1E] via-[#0E4D37] to-[#0B3D2C] text-[#FFFDF9] shadow-lg sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F7EFE2] text-[#0B3D2C] flex items-center justify-center font-extrabold text-xl shadow">
              اِ
            </div>
            <div>
              <h1 className="font-extrabold text-base sm:text-lg leading-tight tracking-tight">
                Portal Mengajar Metode Al-Ishlah — Juz 1
              </h1>
              <p className="text-[11px] sm:text-xs text-[#EADBC8]">
                {activeInstName} . {activeInstSub} • Kurikulum Juz 1 (Hal. 1–40)
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            <div className="flex items-center gap-2 bg-black/25 border border-[#E6CFA8]/35 px-3 py-1.5 rounded-xl">
              <School className="w-4 h-4 text-[#F3D8A8]" />
              <span className="text-xs text-[#EADBC8] hidden sm:inline">Kelas Aktif:</span>
              <select
                value={activeClass}
                onChange={(e) => {
                  setActiveClass(e.target.value);
                  syncDefaultUnitByClass(e.target.value);
                }}
                className="bg-transparent text-xs sm:text-sm font-extrabold text-[#F3D8A8] focus:outline-none cursor-pointer"
              >
                {DAFTAR_KELAS.map((k) => (
                  <option key={k} value={k} className="text-[#092E21] bg-[#FFFDF9]">
                    {k}
                  </option>
                ))}
              </select>
            </div>

            {isAdmin && (
              <button
                type="button"
                onClick={() => setShowAdminModal(true)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F7EFE2] hover:bg-[#EFE3D0] text-[#0B3D2C] text-xs font-extrabold transition-all cursor-pointer shadow-sm"
                title="Kelola Guru, Admin & Cadangan Data"
              >
                <Settings className="w-3.5 h-3.5" />
                <span>Panel Admin</span>
                {pendingTeachers.length > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-extrabold">
                    {pendingTeachers.length}
                  </span>
                )}
              </button>
            )}

            <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-xl border border-white/15">
              <div className="w-7 h-7 rounded-full bg-[#F7EFE2]/20 border border-[#E6CFA8] text-[#F3D8A8] flex items-center justify-center text-xs font-bold">
                {activeUser.name.charAt(0)}
              </div>
              <div className="text-left">
                <div className="text-xs font-bold leading-none text-[#FFFDF9]">
                  {activeUser.name}
                </div>
                <div className="text-[10px] text-[#F3D8A8] mt-0.5 font-semibold">
                  {isDemoMode
                    ? `Simulasi (${isAdmin ? 'Admin' : 'Guru'})`
                    : activeUser.isPrimaryAdmin
                    ? 'Admin Utama (Akses Penuh)'
                    : isAdmin
                    ? 'Admin (Akses Penuh)'
                    : 'Guru Terdaftar (Mengajar)'}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                if (isDemoMode) {
                  handleExitDemoToRegister();
                } else {
                  setCurrentUser(null);
                  setIsTimerRunning(false);
                  setAuthTab('login');
                }
              }}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-[#FFFDF9] text-xs font-bold transition-all cursor-pointer"
              title={isDemoMode ? 'Keluar dari Mode Simulasi' : 'Keluar / Ganti Akun'}
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{isDemoMode ? 'Tutup Demo' : 'Keluar'}</span>
            </button>
          </div>
        </div>

        {/* Bilah Navigasi 4 Tahap */}
        <div className="bg-black/25 border-t border-[#E6CFA8]/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 overflow-x-auto">
            <nav className="flex items-center justify-between min-w-[640px] gap-2">
              {[
                {
                  id: 'silabus',
                  step: '1',
                  label: 'Silabus Juz 1',
                  sub: 'Peta Kelas 1–2 SD',
                  icon: BookOpen
                },
                {
                  id: 'rpp',
                  step: '2',
                  label: 'RPP & Mengajar',
                  sub: `${currentUnit.kelas} (${currentUnit.halaman})`,
                  icon: FileText
                },
                {
                  id: 'modul',
                  step: '3',
                  label: 'Modul PDF Asli',
                  sub: `Buku Juz 1 (${currentUnit.halaman})`,
                  icon: Presentation
                },
                {
                  id: 'kontrol',
                  step: '4',
                  label: 'Kontrol Talaqqi',
                  sub: `Siswa ${activeClass}`,
                  icon: Users
                }
              ].map((nav, idx, arr) => {
                const Icon = nav.icon;
                const isActive = activeStep === nav.id;
                return (
                  <React.Fragment key={nav.id}>
                    <button
                      type="button"
                      onClick={() => setActiveStep(nav.id)}
                      className={`flex-1 flex items-center gap-3 px-3.5 py-2 rounded-xl text-left transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#FFFDF9] text-[#0B3D2C] shadow-md'
                          : 'bg-white/5 hover:bg-white/10 text-[#EADBC8]'
                      }`}
                    >
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center font-extrabold text-xs shrink-0 ${
                          isActive
                            ? 'bg-[#135D43] text-[#FFFDF9]'
                            : 'bg-[#0B3D2C] text-[#F3D8A8]'
                        }`}
                      >
                        {nav.step}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-extrabold truncate flex items-center gap-1.5">
                          <Icon className="w-3.5 h-3.5 shrink-0" />
                          <span>{nav.label}</span>
                        </div>
                        <div
                          className={`text-[10px] truncate ${
                            isActive
                              ? 'text-[#2B634E] font-semibold'
                              : 'text-[#EADBC8]/75'
                          }`}
                        >
                          {nav.sub}
                        </div>
                      </div>
                    </button>
                    {idx < arr.length - 1 && (
                      <ChevronRight className="w-4 h-4 text-[#E6CFA8]/50 shrink-0" />
                    )}
                  </React.Fragment>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {/* LANGKAH 1: SILABUS INTERAKTIF */}
        {activeStep === 'silabus' && (
          <div className="space-y-6">
            <div className="bg-[#FFFDF9] rounded-2xl p-5 sm:p-6 shadow-sm border border-[#E5D5BE] flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-[#135D43] text-[#FFFDF9] text-xs font-extrabold">
                    {activeClass} ({classStats.gradeTarget})
                  </span>
                  <span className="text-xs text-[#2B634E] font-medium">
                    {todayFormatted}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#092E21]">
                  Silabus Terpadu Metode Al-Ishlah — Juz 1 (Kelas 1–2 SD)
                </h2>
                <p className="text-xs sm:text-sm text-[#1E4D3B]">
                  Pemetaan 14 Unit dasar dibagi untuk <strong>Kelas 1 SD</strong> (Hal. 1–20:
                  Huruf Tunggal, Sambung, Harokat Dasar) dan <strong>Kelas 2 SD</strong> (Hal.
                  21–40: Mad Thobi'i, Tanwin, Sukun, Qolqolah, Tasydid & Al-Fatihah).
                </p>
              </div>

              <div className="bg-[#FBF7F0] border border-[#E5D5BE] rounded-2xl p-4 min-w-[270px]">
                <div className="flex items-center justify-between text-xs font-bold text-[#0B3D2C] mb-1.5">
                  <span>Progres {classStats.gradeTarget}</span>
                  <span className="text-base font-extrabold text-[#135D43]">
                    {classStats.percent}%
                  </span>
                </div>
                <div className="w-full h-2.5 bg-[#E8D8C2] rounded-full overflow-hidden mb-2">
                  <div
                    className="h-full bg-[#135D43] transition-all duration-500"
                    style={{ width: `${classStats.percent}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] text-[#1E4D3B]">
                  <span>
                    Tuntas: <strong>{classStats.tuntas}/{classStats.total}</strong> Unit
                  </span>
                  <span>
                    Berjalan: <strong>{classStats.berjalan}</strong> Unit
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5 bg-[#FFFDF9] p-1.5 rounded-xl border border-[#E5D5BE] shadow-sm">
                {[
                  { id: 'Semua', label: 'Semua Jenjang (14 Unit • 40 Hal.)' },
                  { id: 'Kelas 1 SD', label: 'Kelas 1 SD (Unit 1–8 • Hal. 1–20)' },
                  { id: 'Kelas 2 SD', label: 'Kelas 2 SD (Unit 9–14 • Hal. 21–40)' }
                ].map((filter) => (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setKelasFilter(filter.id)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      kelasFilter === filter.id
                        ? 'bg-[#135D43] text-[#FFFDF9] shadow-sm'
                        : 'text-[#0B3D2C] hover:bg-[#F3E9DA]'
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>

              <div className="text-xs text-[#1E4D3B] flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#135D43]" />
                <span>
                  Kartu berbingkai tegas menandakan{' '}
                  <strong>Milestone Evaluasi Semester / Kenaikan</strong>
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredUnits.map((unit) => {
                const prog = activeProgress[activeClass]?.[unit.id] || {
                  status: 'Belum Mulai',
                  updatedBy: '-',
                  updatedAt: '-'
                };

                const statusStyles = {
                  Tuntas: 'bg-emerald-50 text-emerald-900 border-emerald-300',
                  'Sedang Berjalan': 'bg-[#F3E9DA] text-[#0B3D2C] border-[#D4AF7A]',
                  'Belum Mulai': 'bg-slate-100 text-slate-600 border-slate-200'
                };

                return (
                  <div
                    key={unit.id}
                    className={`bg-[#FFFDF9] rounded-2xl border transition-all flex flex-col justify-between p-5 shadow-sm hover:shadow-md ${
                      unit.milestone
                        ? 'border-[#135D43] ring-2 ring-[#135D43]/15'
                        : 'border-[#E5D5BE]'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="px-2.5 py-0.5 rounded-md bg-[#135D43] text-[#FFFDF9] text-[11px] font-bold">
                            Unit {unit.id} • {unit.kelas}
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-[#F3E9DA] text-[#0B3D2C] text-[11px] font-semibold">
                            {unit.fase} • {unit.semester}
                          </span>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-md bg-[#FBF7F0] border border-[#D8C3A5] text-[#0B3D2C] text-xs font-extrabold shrink-0">
                          {unit.halaman}
                        </span>
                      </div>

                      {unit.milestone && (
                        <div className="mb-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0B3D2C] text-[#F3D8A8] text-[11px] font-extrabold">
                          <Award className="w-3.5 h-3.5" />
                          <span>MILESTONE EVALUASI ({unit.semester})</span>
                        </div>
                      )}

                      <h3 className="font-extrabold text-base text-[#092E21] mb-2 leading-snug">
                        {unit.judul}
                      </h3>

                      <p className="text-xs text-[#1E4D3B] line-clamp-3 leading-relaxed mb-4">
                        {unit.ringkasan}
                      </p>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-[#EFE3D0]">
                      <div className="flex items-center justify-between gap-2">
                        <label className="text-[11px] font-bold text-[#2B634E]">
                          Status ({activeClass}):
                        </label>
                        <select
                          value={prog.status}
                          onChange={(e) => handleStatusChange(unit.id, e.target.value)}
                          className={`text-xs font-bold px-2.5 py-1 rounded-lg border cursor-pointer focus:outline-none ${
                            statusStyles[prog.status]
                          }`}
                        >
                          <option value="Belum Mulai">Belum Mulai</option>
                          <option value="Sedang Berjalan">Sedang Berjalan</option>
                          <option value="Tuntas">Tuntas</option>
                        </select>
                      </div>

                      <div className="text-[11px] text-[#2B634E] bg-[#FBF7F0] px-3 py-1.5 rounded-lg flex items-center justify-between">
                        <span className="truncate">
                          Update: <strong className="text-[#092E21]">{prog.updatedBy}</strong>
                        </span>
                        <span className="shrink-0 ml-2">{prog.updatedAt}</span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedUnitId(unit.id);
                            setActiveStep('rpp');
                          }}
                          className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#135D43] hover:bg-[#0B3D2C] text-[#FFFDF9] text-xs font-bold transition-all cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>Buka RPP</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setSelectedUnitId(unit.id);
                            setActiveStep('modul');
                          }}
                          className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#F3E9DA] hover:bg-[#E8D8C2] text-[#0B3D2C] border border-[#D8C3A5] text-xs font-bold transition-all cursor-pointer"
                        >
                          <Presentation className="w-3.5 h-3.5" />
                          <span>Buka Modul</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* LANGKAH 2: RPP DIGITAL & LIVE TEACHING TIMER */}
        {activeStep === 'rpp' && (
          <div className="space-y-6">
            <div className="no-print bg-[#FFFDF9] rounded-2xl p-4 sm:p-5 shadow-sm border border-[#E5D5BE] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveStep('silabus')}
                  className="px-3 py-2 rounded-xl bg-[#F3E9DA] hover:bg-[#E8D8C2] text-[#0B3D2C] text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Silabus</span>
                </button>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-[#2B634E]">
                    Pilih Unit & Halaman RPP
                  </label>
                  <select
                    value={selectedUnitId}
                    onChange={(e) => setSelectedUnitId(Number(e.target.value))}
                    className="text-xs sm:text-sm font-extrabold text-[#0B3D2C] bg-[#FBF7F0] border border-[#D8C3A5] rounded-xl px-3 py-1.5 focus:outline-none cursor-pointer max-w-md"
                  >
                    {KURIKULUM_ISHLAH_JUZ_1.map((u) => (
                      <option key={u.id} value={u.id}>
                        [Unit {u.id} • {u.kelas}] {u.halaman}: {u.judul}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 bg-[#062C1E] text-[#FFFDF9] px-4 py-2.5 rounded-2xl">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#F3D8A8]" />
                  <div>
                    <div className="text-[10px] text-[#EADBC8] uppercase font-bold">
                      Timer Mengajar (2 JP)
                    </div>
                    <div className="text-lg font-mono font-extrabold text-[#F3D8A8] leading-none">
                      {formatTimer(secondsLeft)}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 ml-2">
                  <button
                    type="button"
                    onClick={() => setIsTimerRunning(!isTimerRunning)}
                    className={`p-2 rounded-lg font-bold text-xs flex items-center gap-1 cursor-pointer ${
                      isTimerRunning
                        ? 'bg-[#F7EFE2] text-[#0B3D2C]'
                        : 'bg-[#186E50] text-[#FFFDF9] border border-[#E6CFA8]/40'
                    }`}
                  >
                    {isTimerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    <span>{isTimerRunning ? 'Jeda' : 'Mulai'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsTimerRunning(false);
                      setSecondsLeft(70 * 60);
                    }}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-[#EADBC8] cursor-pointer"
                    title="Reset Timer 70:00"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F3E9DA] hover:bg-[#E8D8C2] text-[#0B3D2C] border border-[#D8C3A5] text-xs font-bold transition-all cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Cetak / PDF RPP</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveStep('modul')}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#135D43] hover:bg-[#0B3D2C] text-[#FFFDF9] text-xs font-extrabold transition-all cursor-pointer"
                >
                  <span>Buka Modul PDF</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              className={`no-print px-4 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between border border-[#D8C3A5] ${activeTimerPhase.color}`}
            >
              <span>{activeTimerPhase.label}</span>
              <span>Alokasi Standar: 70 Menit (2 × 35 Menit)</span>
            </div>

            <div className="print-container bg-[#FFFDF9] rounded-3xl p-6 sm:p-10 shadow-sm border border-[#E5D5BE] space-y-6">
              <div className="border-b-2 border-[#135D43] pb-4 text-center space-y-1">
                <div className="text-xs font-extrabold uppercase tracking-widest text-[#2B634E]">
                  Rencana Pelaksanaan Pembelajaran (RPP) Al-Qur'an
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#092E21]">
                  METODE AL-ISHLAH — JUZ 1 (UNIT {currentUnit.id} • {currentUnit.halaman.toUpperCase()})
                </h2>
                <p className="text-xs text-[#2B634E]">
                  {activeInstName} . {activeInstSub} • {currentUnit.kelas} ({currentUnit.fase})
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#FBF7F0] p-4 rounded-2xl border border-[#E5D5BE] text-xs sm:text-sm">
                <div className="space-y-1.5">
                  <div className="flex justify-between border-b border-[#E5D5BE] pb-1">
                    <span className="text-[#2B634E]">Nama Mu'allim:</span>
                    <span className="font-bold text-[#092E21]">
                      {activeUser.name} ({activeUser.code})
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-[#E5D5BE] pb-1">
                    <span className="text-[#2B634E]">Jenjang / Fase:</span>
                    <span className="font-bold text-[#135D43]">
                      {currentUnit.kelas} ({currentUnit.fase} • {currentUnit.semester})
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#2B634E]">Kelas Mengajar / Tanggal:</span>
                    <span className="font-semibold text-[#092E21]">
                      {activeClass} • {todayFormatted}
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between border-b border-[#E5D5BE] pb-1">
                    <span className="text-[#2B634E]">Materi Pokok:</span>
                    <span className="font-bold text-[#092E21]">{currentUnit.judul}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#E5D5BE] pb-1">
                    <span className="text-[#2B634E]">Acuan Buku:</span>
                    <span className="font-bold text-[#135D43]">
                      Buku Ishlah Juz 1 ({currentUnit.halaman})
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#2B634E]">Alokasi Pertemuan:</span>
                    <span className="font-semibold text-[#092E21]">
                      2 JP × 35 Menit (70 Menit)
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl border border-[#E5D5BE] bg-[#FBF7F0]">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#135D43] mb-1.5">
                    A. Tujuan Pembelajaran (TP)
                  </h3>
                  <p className="text-xs sm:text-sm text-[#092E21] leading-relaxed">
                    {currentUnit.tujuan}
                  </p>
                </div>

                <div className="p-4 rounded-2xl border border-[#D8C3A5] bg-[#F3E9DA]/70">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0B3D2C] mb-1.5">
                    B. Motto Penguat Kelas
                  </h3>
                  <p className="text-xs sm:text-sm font-bold text-[#092E21] italic leading-relaxed">
                    "{currentUnit.motto}"
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0B3D2C] mb-3">
                  C. Langkah-Langkah Pembelajaran Talaqqi & Klasikal (70 Menit)
                </h3>
                <div className="overflow-x-auto border border-[#E5D5BE] rounded-2xl">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-[#135D43] text-[#FFFDF9]">
                      <tr>
                        <th className="py-3 px-4 font-bold w-40">Tahap & Durasi</th>
                        <th className="py-3 px-4 font-bold">
                          Aktivitas Mu'allim & Peserta Didik
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5D5BE]">
                      <tr>
                        <td className="py-3.5 px-4 font-bold text-[#0B3D2C] bg-[#FBF7F0] align-top">
                          1. Pembukaan & Muroja'ah
                          <span className="block text-xs font-normal text-[#2B634E] mt-0.5">
                            10 Menit
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-[#092E21] space-y-1">
                          <p>
                            • Mu'allim membuka kelas dengan salam, doa pembuka majelis, dan
                            muroja'ah halaman sebelumnya secara klasikal.
                          </p>
                          <p>• Ringkasan Materi: {currentUnit.ringkasan}</p>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3.5 px-4 font-bold text-[#0B3D2C] bg-[#F7EFE2]/60 align-top">
                          2. Talqin & Klasikal Tahqiq
                          <span className="block text-xs font-normal text-[#2B634E] mt-0.5">
                            15 Menit
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-[#092E21] space-y-1">
                          <p>
                            • Mu'allim menampilkan materi <strong>{currentUnit.halaman}</strong>{' '}
                            dari Buku PDF Asli Al-Ishlah Juz 1 di proyektor.
                          </p>
                          <p>
                            • Mu'allim mencontohkan pelafalan tiap baris secara <em>tahqiq</em>{' '}
                            dan jelas, lalu siswa menirukan secara serempak minimal 3 kali pengulangan.
                          </p>
                          <p className="text-xs text-[#135D43] font-semibold">
                            • Panduan Guru Mapel: {currentUnit.panduanSD}
                          </p>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3.5 px-4 font-bold text-[#0B3D2C] bg-[#FBF7F0] align-top">
                          3. Talaqqi Privat (Satu per Satu)
                          <span className="block text-xs font-normal text-[#2B634E] mt-0.5">
                            35 Menit
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-[#092E21] space-y-1">
                          <p>
                            • Setiap siswa maju berhadapan langsung dengan Mu'allim untuk
                            menyetorkan bacaan <strong>{currentUnit.halaman}</strong>.
                          </p>
                          <p>
                            • Siswa yang menunggu giliran berlatih baca-simak berpasangan
                            dengan teman sebangku.
                          </p>
                          <p>
                            • Mu'allim mencatat capaian (<em>Lancar/Naik</em> atau{' '}
                            <em>Mengulang</em>) di tab Kontrol Talaqqi.
                          </p>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3.5 px-4 font-bold text-[#0B3D2C] bg-[#F7EFE2]/60 align-top">
                          4. Evaluasi & Penutup
                          <span className="block text-xs font-normal text-[#2B634E] mt-0.5">
                            10 Menit
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-[#092E21] space-y-1">
                          <p>
                            • Mu'allim mengulas makhroj atau panjang-pendek harokat yang paling
                            sering keliru selama sesi talaqqi.
                          </p>
                          <p>• Pengisian laporan orang tua dan doa penutup majelis.</p>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="pt-8 grid grid-cols-2 gap-8 text-center text-xs sm:text-sm">
                <div className="space-y-16">
                  <div>
                    <p className="text-[#2B634E]">Mengetahui,</p>
                    <p className="font-bold text-[#092E21]">
                      Kepala {activeInstName} / Koordinator
                    </p>
                  </div>
                  <div>
                    <p className="font-bold underline text-[#092E21]">
                      _____________________________
                    </p>
                    <p className="text-xs text-[#2B634E]">NIP / NUPTK.</p>
                  </div>
                </div>

                <div className="space-y-16">
                  <div>
                    <p className="text-[#2B634E]">{todayFormatted}</p>
                    <p className="font-bold text-[#092E21]">
                      Mu'allim Pengajar {activeClass}
                    </p>
                  </div>
                  <div>
                    <p className="font-bold underline text-[#092E21]">{activeUser.name}</p>
                    <p className="text-xs text-[#2B634E]">
                      Kode Mu'allim: {activeUser.code}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* LANGKAH 3: MODUL PDF ASLI METODE AL-ISHLAH JUZ 1 */}
        {activeStep === 'modul' && (
          <div className="space-y-5">
            <div className="bg-[#FFFDF9] rounded-2xl p-4 shadow-sm border border-[#E5D5BE] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveStep('rpp')}
                  className="px-3 py-2 rounded-xl bg-[#F3E9DA] hover:bg-[#E8D8C2] text-[#0B3D2C] text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Kembali ke RPP</span>
                </button>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-[#2B634E]">
                    Unit & Acuan Halaman
                  </label>
                  <select
                    value={selectedUnitId}
                    onChange={(e) => setSelectedUnitId(Number(e.target.value))}
                    className="text-xs sm:text-sm font-extrabold text-[#0B3D2C] bg-[#FBF7F0] border border-[#D8C3A5] rounded-xl px-3 py-1.5 focus:outline-none cursor-pointer max-w-md"
                  >
                    {KURIKULUM_ISHLAH_JUZ_1.map((u) => (
                      <option key={u.id} value={u.id}>
                        [Unit {u.id} • {u.kelas}] {u.halaman}: {u.judul}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveStep('kontrol')}
                className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#135D43] hover:bg-[#0B3D2C] text-[#FFFDF9] text-xs font-bold transition-all cursor-pointer"
              >
                <span>Lanjut ke Kontrol Talaqqi</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-gradient-to-r from-[#0B3D2C] to-[#135D43] text-[#FFFDF9] rounded-3xl p-5 sm:p-6 shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-lg bg-[#F7EFE2] text-[#0B3D2C] text-xs font-extrabold">
                    Acuan Buku: {currentUnit.halaman}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-white/15 text-[#EADBC8] text-xs font-bold">
                    Unit {currentUnit.id} • {currentUnit.kelas} • {currentUnit.semester}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold">{currentUnit.judul}</h2>
                <div className="flex items-start gap-2 text-xs sm:text-sm text-[#F3D8A8] bg-black/20 p-3 rounded-xl border border-[#E6CFA8]/25">
                  <Volume2 className="w-4 h-4 text-[#F3D8A8] shrink-0 mt-0.5" />
                  <span className="font-semibold">"{currentUnit.motto}"</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setProjectorMode(true)}
                  className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#FFFDF9] hover:bg-[#F3E9DA] text-[#0B3D2C] font-extrabold text-sm shadow-lg transition-all cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                  <span>Mode Proyektor PDF</span>
                </button>
              </div>
            </div>

            {isAdmin && (
              <div className="bg-[#FFFDF9] border border-[#E5D5BE] rounded-2xl p-4 sm:p-5 space-y-3">
                <div>
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0B3D2C]">
                    Tautan Modul PDF Juz 1 (Khusus Pengaturan Admin)
                  </h3>
                  <p className="text-xs text-[#2B634E] mt-0.5">
                    Tempel link berbagi file PDF Juz 1 dari Google Drive (pastikan akses{' '}
                    <em>Siapa saja yang memiliki link</em>), lalu klik Simpan.
                  </p>
                </div>
                <form onSubmit={handleSavePdfUrl} className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="url"
                    value={pdfInput}
                    onChange={(e) => setPdfInput(e.target.value)}
                    placeholder="https://drive.google.com/file/d/18ywzfYD5X0ZovFkA9XOSVx6jWMY0BWai/preview"
                    className="flex-1 px-3.5 py-2 rounded-xl border border-[#D8C3A5] bg-[#FBF7F0] text-xs text-[#092E21] focus:outline-none focus:ring-2 focus:ring-[#135D43]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#135D43] hover:bg-[#0B3D2C] text-[#FFFDF9] text-xs font-bold cursor-pointer shrink-0"
                  >
                    Simpan & Muat PDF
                  </button>
                </form>
              </div>
            )}

            <div className="bg-[#FFFDF9] rounded-3xl border border-[#E5D5BE] shadow-sm overflow-hidden">
              <div className="bg-[#FBF7F0] border-b border-[#E5D5BE] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#135D43]" />
                    <h3 className="font-extrabold text-sm sm:text-base text-[#092E21]">
                      Buku Asli Metode Al-Ishlah — Juz 1 (Hal. 1–40)
                    </h3>
                  </div>
                  <p className="text-xs text-[#1E4D3B]">
                    Gulir halaman buku di bawah ini ke{' '}
                    <strong className="text-[#0B3D2C] bg-[#EFE3D0] px-1.5 py-0.5 rounded">
                      {currentUnit.halaman}
                    </strong>{' '}
                    sesuai materi <strong>{currentUnit.kelas}</strong>.
                  </p>
                </div>

                {pdfUrl.startsWith('http') && !pdfUrl.includes('GANTI_DENGAN') && (
                  <a
                    href={pdfUrl.replace('/preview', '/view')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#135D43] hover:bg-[#0B3D2C] text-[#FFFDF9] text-xs font-bold transition-all"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Buka di Tab Baru</span>
                  </a>
                )}
              </div>

              <div className="w-full h-[72vh] min-h-[540px] sm:h-[760px] bg-[#F3E9DA]">
                <iframe
                  src={pdfUrl}
                  className="w-full h-full border-0"
                  allow="autoplay"
                  title="Modul PDF Asli Metode Al-Ishlah Juz 1"
                />
              </div>
            </div>
          </div>
        )}

        {/* LANGKAH 4: BUKU KONTROL TALAQQI SISWA */}
        {activeStep === 'kontrol' && (
          <div className="space-y-6">
            <div className="bg-[#FFFDF9] rounded-2xl p-5 sm:p-6 shadow-sm border border-[#E5D5BE] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-md bg-[#135D43] text-[#FFFDF9] text-xs font-extrabold">
                    {activeClass}
                  </span>
                  <span className="text-xs text-[#2B634E]">
                    Penyimak: <strong>{activeUser.name}</strong>
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#092E21]">
                  Buku Kontrol Talaqqi & Laporan Orang Tua
                </h2>
                <p className="text-xs sm:text-sm text-[#1E4D3B] mt-0.5">
                  Catat capaian halaman Juz 1 (1–40) dan hasil simakan setiap siswa pada rombel{' '}
                  <strong>{activeClass}</strong>.
                </p>
              </div>

              {isAdmin ? (
                <form onSubmit={handleAddStudent} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={newStudentName}
                    onChange={(e) => setNewStudentName(e.target.value)}
                    placeholder={`Nama siswa baru ${activeClass}...`}
                    className="px-3.5 py-2.5 rounded-xl border border-[#D8C3A5] bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#135D43] w-48 sm:w-60"
                  />
                  <button
                    type="submit"
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#135D43] hover:bg-[#0B3D2C] text-[#FFFDF9] text-xs sm:text-sm font-bold transition-all cursor-pointer shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Tambah Siswa</span>
                  </button>
                </form>
              ) : (
                <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#F3E9DA] border border-[#D8C3A5] text-[#0B3D2C] text-xs font-semibold">
                  <Lock className="w-4 h-4 text-[#135D43] shrink-0" />
                  <span>
                    Mode Guru: Anda dapat menilai talaqqi siswa (penambahan/penghapusan siswa oleh Admin).
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-[#2B634E] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchStudent}
                  onChange={(e) => setSearchStudent(e.target.value)}
                  placeholder="Cari nama siswa..."
                  className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#FFFDF9] border border-[#E5D5BE] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#135D43]"
                />
              </div>

              <div className="text-xs text-[#1E4D3B]">
                Total Santri/Siswa di <strong>{activeClass}</strong>:{' '}
                <strong>{classStudents.length} Anak</strong>
              </div>
            </div>

            <div className="bg-[#FFFDF9] rounded-3xl border border-[#E5D5BE] shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-[#135D43] text-[#FFFDF9]">
                    <tr>
                      <th className="py-3.5 px-4 font-bold">Nama Siswa</th>
                      <th className="py-3.5 px-4 font-bold w-24 text-center">
                        Juz 1 Hal.
                      </th>
                      <th className="py-3.5 px-4 font-bold w-40">Hasil Simakan</th>
                      <th className="py-3.5 px-4 font-bold">
                        Catatan Makhroj / Harokat
                      </th>
                      <th className="py-3.5 px-4 font-bold">Penyimak Terakhir</th>
                      <th className="py-3.5 px-4 font-bold text-center w-36">
                        {isAdmin ? 'Aksi & Laporan' : 'Laporan Ortu'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5D5BE]">
                    {classStudents.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-8 text-center text-[#2B634E]">
                          Belum ada data siswa di {activeClass}.{' '}
                          {isAdmin
                            ? 'Silakan tambahkan nama siswa di atas.'
                            : 'Hubungi Admin Utama untuk menambahkan daftar siswa kelas ini.'}
                        </td>
                      </tr>
                    ) : (
                      classStudents.map((student) => {
                        const isLancar = student.status === 'Lancar / Naik';
                        return (
                          <tr
                            key={student.id}
                            className="hover:bg-[#FBF7F0] transition-colors"
                          >
                            <td className="py-3.5 px-4 font-bold text-[#092E21]">
                              {student.nama}
                            </td>

                            <td className="py-3.5 px-4 text-center">
                              <input
                                type="number"
                                min={1}
                                max={40}
                                value={student.halaman}
                                onChange={(e) =>
                                  handleUpdateStudent(
                                    student.id,
                                    'halaman',
                                    Math.min(40, Math.max(1, Number(e.target.value)))
                                  )
                                }
                                className="w-16 text-center font-extrabold text-[#0B3D2C] bg-[#FBF7F0] border border-[#D8C3A5] rounded-lg py-1.5 focus:outline-none focus:ring-2 focus:ring-[#135D43]"
                              />
                            </td>

                            <td className="py-3.5 px-4">
                              <select
                                value={student.status}
                                onChange={(e) =>
                                  handleUpdateStudent(student.id, 'status', e.target.value)
                                }
                                className={`w-full font-bold text-xs px-2.5 py-1.5 rounded-lg border cursor-pointer focus:outline-none ${
                                  isLancar
                                    ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                                    : 'bg-[#F3E9DA] text-[#0B3D2C] border-[#D4AF7A]'
                                }`}
                              >
                                <option value="Lancar / Naik">Lancar / Naik</option>
                                <option value="Mengulang">Mengulang</option>
                              </select>
                            </td>

                            <td className="py-3.5 px-4">
                              <input
                                type="text"
                                value={student.catatan}
                                onChange={(e) =>
                                  handleUpdateStudent(student.id, 'catatan', e.target.value)
                                }
                                placeholder="Catatan makhroj / harokat..."
                                className="w-full min-w-[180px] px-3 py-1.5 rounded-lg border border-[#D8C3A5] bg-white text-xs text-[#092E21] focus:outline-none focus:ring-2 focus:ring-[#135D43]"
                              />
                            </td>

                            <td className="py-3.5 px-4 text-xs">
                              <div className="font-semibold text-[#092E21]">
                                {student.penyimak}
                              </div>
                              <div className="text-[11px] text-[#2B634E]">
                                {student.tanggal}
                              </div>
                            </td>

                            <td className="py-3.5 px-4">
                              <div className="flex items-center justify-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => handleCopyWA(student)}
                                  className={`inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                    copiedId === student.id
                                      ? 'bg-[#135D43] text-[#FFFDF9]'
                                      : 'bg-[#F3E9DA] hover:bg-[#E8D8C2] text-[#0B3D2C] border border-[#D8C3A5]'
                                  }`}
                                  title="Salin Laporan WhatsApp Orang Tua"
                                >
                                  {copiedId === student.id ? (
                                    <>
                                      <Check className="w-3.5 h-3.5" />
                                      <span>Tersalin</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3.5 h-3.5" />
                                      <span>Salin WA</span>
                                    </>
                                  )}
                                </button>

                                {isAdmin && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleDeleteStudent(student.id, student.nama)
                                    }
                                    className="p-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 transition-all cursor-pointer"
                                    title={`Hapus ${student.nama}`}
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
