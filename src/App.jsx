import React, { useState, useEffect, useMemo } from 'react';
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
  ExternalLink
} from 'lucide-react';

// ============================================================================
// TAUTAN MODUL PDF ASLI METODE AL-ISHLAH JUZ 1 (GOOGLE DRIVE)
// ============================================================================
const PDF_JUZ_1_PREVIEW = 'https://drive.google.com/file/d/18ywzfYD5X0ZovFkA9XOSVx6jWMY0BWai/preview';
const PDF_JUZ_1_VIEW = 'https://drive.google.com/file/d/18ywzfYD5X0ZovFkA9XOSVx6jWMY0BWai/view';

// ============================================================================
// DATABASE KURIKULUM METODE AL-ISHLAH JUZ 1 (HALAMAN 1 - 40)
// ============================================================================
const KURIKULUM_ISHLAH_JUZ_1 = [
  {
    id: 1,
    kelas: 'Kelas 1',
    semester: 'Semester 1',
    unit: 'Unit 1',
    judul: 'Pengenalan Huruf Hijaiyah & Harokat Fathah',
    halaman: 'Hal. 1–4',
    halStart: 1,
    halEnd: 4,
    alokasi: '5 Pekan (10 JP)',
    milestone: false,
    motto: 'KUATKAN NIAT UNTUK BISA MEMBACA AL-QUR\'AN DAN MENGAJARKAN KEPADA ORANG LAIN',
    tujuan: 'Peserta didik mampu mengenali bentuk huruf hijaiyah tunggal serta melafalkannya dengan harokat Fathah (ـَ) secara pendek, tegas, dan tidak memanjang.',
    panduanSD: 'Gunakan gerakan tangan cepat ke bawah saat mengucapkan vokal "a" agar anak Kelas 1 tidak menyeret suara menjadi panjang. Tekankan membuka mulut dengan jelas.'
  },
  {
    id: 2,
    kelas: 'Kelas 1',
    semester: 'Semester 1',
    unit: 'Unit 2',
    judul: 'Harokat Kasroh & Huruf Desis / Tebal Awal',
    halaman: 'Hal. 5–8',
    halStart: 5,
    halEnd: 8,
    alokasi: '5 Pekan (10 JP)',
    milestone: false,
    motto: 'PERHATIKAN PERBEDAAN TITIKNYA DAN KERASKAN SUARANYA, JANGAN TAKUT SALAH',
    tujuan: 'Peserta didik mampu melafalkan harokat Kasroh (ـِ) dengan posisi bibir tersenyum/menarik rahang bawah dan merangkai huruf ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن.',
    panduanSD: 'Ajak siswa tersenyum lebar saat mengucapkan bunyi Kasroh ("i") agar bunyinya tidak miring menjadi "e".'
  },
  {
    id: 3,
    kelas: 'Kelas 1',
    semester: 'Semester 1',
    unit: 'Unit 3',
    judul: 'Harokat Dhommah & Kombinasi 3 Harokat Dasar',
    halaman: 'Hal. 9–12',
    halStart: 9,
    halEnd: 12,
    alokasi: '6 Pekan (12 JP)',
    milestone: false,
    motto: 'MEMBACA ITU KETERAMPILAN, LATIHLAH TERUS DENGAN SUARA YANG LANTANG',
    tujuan: 'Peserta didik mampu melafalkan harokat Dhommah (ـُ) dengan memonyongkan kedua bibir sempurna serta membaca kata 3–4 huruf kombinasi Fathah–Kasroh–Dhommah secara lancar.',
    panduanSD: 'Cek fisik bibir anak saat melafalkan Dhommah ("u"). Jika bibir tidak membulat maju, suara "u" akan terdengar seperti "o".'
  },
  {
    id: 4,
    kelas: 'Kelas 1',
    semester: 'Semester 2',
    unit: 'Unit 4',
    judul: 'Halaman Tahqiq & Pemantapan Makhroj Suara Keras',
    halaman: 'Hal. 13–16',
    halStart: 13,
    halEnd: 16,
    alokasi: '6 Pekan (12 JP)',
    milestone: false,
    motto: 'DENGAN SUARA KERAS MAKHROJNYA MENJADI JELAS — YAKIN BISA, PASTI BISA!',
    tujuan: 'Peserta didik mampu melafalkan huruf-huruf yang berdekatan makhroj dan sifatnya dengan metode Tahqiq (suara keras, mantap, dan tidak ragu-ragu).',
    panduanSD: 'Buat suasana kelas ceria seperti lomba ketepatan suara. Pujian langsung saat anak berani bersuara lantang sangat efektif menghilangkan rasa malu.'
  },
  {
    id: 5,
    kelas: 'Kelas 1',
    semester: 'Semester 2',
    unit: 'Unit 5',
    judul: 'Pengenalan Ta Marbuthoh & Perbedaan Huruf Ha',
    halaman: 'Hal. 17–20',
    halStart: 17,
    halEnd: 20,
    alokasi: '5 Pekan (10 JP)',
    milestone: false,
    motto: 'BELAJAR AL-QUR\'AN ADALAH IBADAH, BERSEMANGATLAH DAN KERASKAN SUARANYA',
    tujuan: 'Peserta didik mampu mengenali bentuk Ta Marbuthoh (ة / ـة) dan membacanya seperti Ta berharokat saat berlanjut, serta membedakan Ha besar (ه) dan Ha pedas (ح).',
    panduanSD: 'Tunjukkan bahwa Ta Marbuthoh (ة) adalah huruf Ta (ت) yang "diikat" menjadi bulat di akhir kata dan tetap berbunyi "ta/ti/tu" selama berharokat.'
  },
  {
    id: 6,
    kelas: 'Kelas 1',
    semester: 'Semester 2',
    unit: 'Unit 6',
    judul: 'Pemantapan & Tes Kelulusan Dasar Juz 1',
    halaman: 'Hal. 21–22',
    halStart: 21,
    halEnd: 22,
    alokasi: '5 Pekan (10 JP)',
    milestone: true,
    motto: 'TES KELULUSAN DASAR — BUKTIKAN KELANCARAN DAN KETEPATAN MAKHROJMU',
    tujuan: 'Peserta didik lulus evaluasi seluruh materi dasar huruf berharokat tunggal dan bersambung (Hal. 1–22) sebagai syarat melanjutkan materi Kelas 2.',
    panduanSD: 'Lakukan tes secara privat satu per satu di meja guru. Berikan stiker bintang atau stempel lulus pada buku prestasi siswa yang tuntas.'
  },
  {
    id: 7,
    kelas: 'Kelas 2',
    semester: 'Semester 1',
    unit: 'Unit 7',
    judul: 'Bacaan Tanwin (Fathatain, Kasrotain, Dhommatain)',
    halaman: 'Hal. 23–25',
    halStart: 23,
    halEnd: 25,
    alokasi: '5 Pekan (10 JP)',
    milestone: false,
    motto: 'KENALI TANDA BACA TANWIN DENGAN SUARA JELAS DAN PENDEK',
    tujuan: 'Peserta didik mampu melafalkan bunyi Tanwin (ـً = an, ـٍ = in, ـٌ = un) secara jelas dan pendek pada akhir kata maupun pada Ta Marbuthoh.',
    panduanSD: 'Ingatkan anak bahwa Fathatain (ـً) biasanya ditemani huruf Alif di belakangnya, tetapi tetap dibaca pendek 1 ketukan ("ban", bukan "baan").'
  },
  {
    id: 8,
    kelas: 'Kelas 2',
    semester: 'Semester 1',
    unit: 'Unit 8',
    judul: 'Bacaan Sukun, Tasydid, dan Dengung Ghunnah',
    halaman: 'Hal. 26',
    halStart: 26,
    halEnd: 26,
    alokasi: '5 Pekan (10 JP)',
    milestone: false,
    motto: 'TAHAN DENGUNG GHUNNAH 2 HAROKAT DENGAN MERDU DAN JELAS',
    tujuan: 'Peserta didik mampu mematikan huruf bersukun, menekan huruf bertasydid dengan tepat, serta mendengungkan huruf Nun dan Mim bertasydid (Ghunnah) selama 2 harokat.',
    panduanSD: 'Gunakan ketukan 2 jari untuk menahan dengung di hidung saat bertemu نّ dan مّ.'
  },
  {
    id: 9,
    kelas: 'Kelas 2',
    semester: 'Semester 1',
    unit: 'Unit 9',
    judul: 'Huruf Qolqolah, Layyin, Al-Qomariyah & Al-Syamsiyah',
    halaman: 'Hal. 27–29',
    halStart: 27,
    halEnd: 29,
    alokasi: '6 Pekan (12 JP)',
    milestone: false,
    motto: 'BACALAH DENGAN SUARA KERAS DAN JELAS, JANGAN MALU DAN JANGAN TAKUT SALAH',
    tujuan: 'Peserta didik mampu memantulkan 5 huruf Qolqolah sukun, membaca lembut bunyi Layyin, serta membedakan bacaan Al-Qomariyah dan Al-Syamsiyah.',
    panduanSD: 'Gunakan jembatan keledai "BA-JU-DI-TO-KO" (ب ج د ط ق) untuk memudahkan anak menghafal 5 huruf pantul Qolqolah.'
  },
  {
    id: 10,
    kelas: 'Kelas 2',
    semester: 'Semester 2',
    unit: 'Unit 10',
    judul: 'Mad Thobi\'i (Alif, Ya Sukun, Wau Sukun & Maddah)',
    halaman: 'Hal. 30–37',
    halStart: 30,
    halEnd: 37,
    alokasi: '7 Pekan (14 JP)',
    milestone: false,
    motto: 'JAGA KESTABILAN PANJANG MAD THOBI\'I TEPAT 2 HAROKAT (KETUKAN)',
    tujuan: 'Peserta didik mampu memanjangkan bacaan tepat 2 harokat pada Mad Thobi\'i (Fathah+Alif, Kasroh+Ya sukun, Dhommah+Wau sukun, dan harokat berdiri) serta membedakannya dari bunyi Layyin.',
    panduanSD: 'Latih anak mengayunkan telunjuk 2 ketukan teratur. Pastikan bacaan Layyin (Baina / Qou) tetap dibaca pendek, bukan dipanjangkan.'
  },
  {
    id: 11,
    kelas: 'Kelas 2',
    semester: 'Semester 2',
    unit: 'Unit 11',
    judul: 'Beda Hamzah Sukun vs \'Ain Sukun & Hukum Lafdzul Jalalah',
    halaman: 'Hal. 38–39',
    halStart: 38,
    halEnd: 39,
    alokasi: '4 Pekan (8 JP)',
    milestone: false,
    motto: 'BEDAKAN TEBAL DAN TIPIS LAFDZUL JALALAH SERTA HENTAKAN HAMZAH SUKUN',
    tujuan: 'Peserta didik mampu membedakan bunyi Hamzah sukun (تَأْكُلُوْنَ) dan \'Ain sukun (يَعْلَمُوْنَ), serta membaca lafadz Allah (الله) tebal (Tafkhim) atau tipis (Tarqiq).',
    panduanSD: 'Ajarkan rumus mudah: Jika sebelum "Allah" berbunyi "a" atau "u", baca tebal ("Allooh"). Jika berbunyi "i", baca tipis ("Allaah").'
  },
  {
    id: 12,
    kelas: 'Kelas 2',
    semester: 'Semester 2',
    unit: 'Unit 12',
    judul: 'Tasyahud Akhir & Munaqosyah Kelulusan Juz 1',
    halaman: 'Hal. 40',
    halStart: 40,
    halEnd: 40,
    alokasi: '5 Pekan (10 JP)',
    milestone: true,
    motto: 'HENTAKKAN DENGAN SUARA HALUS PADA SETIAP HURUF YANG BERTASYDID',
    tujuan: 'Peserta didik mampu membaca dan menghafal bacaan Tasyahud Akhir, Sholawat Ibrahimiyah, doa berlindung dari 4 fitnah, serta lulus Munaqosyah Juz 1.',
    panduanSD: 'Bimbing anak mengulang potongan Tasyahud per baris secara klasikal setiap pembukaan kelas selama 2 pekan sebelum ujian munaqosyah.'
  }
];

// ============================================================================
// DATA AWAL AKUN GURU (MULTI-MU'ALLIM)
// ============================================================================
const INITIAL_TEACHERS = [
  {
    id: 'g-1',
    name: 'Ust. Muhammad Usman',
    code: 'MLM-001',
    email: 'muhammad@ishlah.sch.id',
    password: '123',
    defaultClass: 'Kelas 1A',
    role: 'Guru Utama'
  },
  {
    id: 'g-2',
    name: 'Ustzh. Fatimah Az-Zahra, S.Ag',
    code: 'MLM-002',
    email: 'fatimah@ishlah.sch.id',
    password: '123',
    defaultClass: 'Kelas 1A',
    role: 'Guru Pengganti / Tim'
  },
  {
    id: 'g-3',
    name: 'Ust. Husen, M.Pd',
    code: 'MLM-003',
    email: 'husen@ishlah.sch.id',
    password: '123',
    defaultClass: 'Kelas 2A',
    role: 'Koordinator Al-Qur\'an'
  }
];

// ============================================================================
// DATA AWAL SISWA PER KELAS
// ============================================================================
const INITIAL_STUDENTS = [
  { id: 's-1', nama: 'Muhammad Al-Fatih', kelas: 'Kelas 1A', halaman: 14, status: 'Lancar / Naik', catatan: 'Suara lantang, huruf ح dan هـ sudah jelas', penyimak: 'Ust. Hasan Basri, S.Pd.I', tanggal: '01 Des 2026' },
  { id: 's-2', nama: 'Aisyah Humaira', kelas: 'Kelas 1A', halaman: 15, status: 'Lancar / Naik', catatan: 'Sangat lancar, siap masuk halaman evaluasi', penyimak: 'Ust. Hasan Basri, S.Pd.I', tanggal: '01 Des 2026' },
  { id: 's-3', nama: 'Zaidan Ar-Rasyid', kelas: 'Kelas 1A', halaman: 13, status: 'Mengulang', catatan: 'Masih tertukar bunyi ذ (Dzal) dan ز (Zay)', penyimak: 'Ustzh. Fatimah Az-Zahra, S.Ag', tanggal: '01 Des 2026' },
  { id: 's-4', nama: 'Khadijah Nurul Ilmi', kelas: 'Kelas 1A', halaman: 14, status: 'Lancar / Naik', catatan: 'Makhroj huruf tenggorokan tepat', penyimak: 'Ust. Hasan Basri, S.Pd.I', tanggal: '01 Des 2026' },
  { id: 's-5', nama: 'Bilal Hamzah', kelas: 'Kelas 1B', halaman: 11, status: 'Lancar / Naik', catatan: 'Bibir membulat baik saat Dhommah', penyimak: 'Ust. Hasan Basri, S.Pd.I', tanggal: '30 Nov 2026' },
  { id: 's-6', nama: 'Safiyya Putri', kelas: 'Kelas 1B', halaman: 10, status: 'Mengulang', catatan: 'Perlu latihan tidak memanjangkan harokat fathah', penyimak: 'Ustzh. Fatimah Az-Zahra, S.Ag', tanggal: '30 Nov 2026' },
  { id: 's-7', nama: 'Umar Abdurrahman', kelas: 'Kelas 2A', halaman: 33, status: 'Lancar / Naik', catatan: 'Sudah bisa membedakan عَيْنٌ pendek dan عِيْنٌ panjang', penyimak: 'Ust. Ahmad Fauzi, M.Pd', tanggal: '01 Des 2026' },
  { id: 's-8', nama: 'Maryam Az-Zahra', kelas: 'Kelas 2A', halaman: 35, status: 'Lancar / Naik', catatan: 'Ayunan Mad Thobi\'i 2 ketukan stabil', penyimak: 'Ust. Ahmad Fauzi, M.Pd', tanggal: '01 Des 2026' },
  { id: 's-9', nama: 'Ibrahim Khalil', kelas: 'Kelas 2B', halaman: 27, status: 'Mengulang', catatan: 'Perlu memantulkan huruf ق sukun pada Qolqolah', penyimak: 'Ust. Ahmad Fauzi, M.Pd', tanggal: '29 Nov 2026' }
];

const DAFTAR_KELAS = ['Kelas 1A', 'Kelas 1B', 'Kelas 2A', 'Kelas 2B'];

// ============================================================================
// KOMPONEN UTAMA APLIKASI
// ============================================================================
export default function App() {
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }, []);

  const [teachers, setTeachers] = useState(() => {
    try {
      const saved = localStorage.getItem('ishlah_teachers_v1');
      return saved ? JSON.parse(saved) : INITIAL_TEACHERS;
    } catch {
      return INITIAL_TEACHERS;
    }
  });

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('ishlah_current_user_v1');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [activeClass, setActiveClass] = useState(() => {
    return localStorage.getItem('ishlah_active_class_v1') || 'Kelas 1A';
  });

  const [authTab, setAuthTab] = useState('login');
  const [loginEmail, setLoginEmail] = useState('hasan@ishlah.sch.id');
  const [loginPassword, setLoginPassword] = useState('123');
  const [loginClass, setLoginClass] = useState('Kelas 1A');
  const [authError, setAuthError] = useState('');

  const [regName, setRegName] = useState('');
  const [regCode, setRegCode] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regClass, setRegClass] = useState('Kelas 1A');

  const [activeStep, setActiveStep] = useState('silabus');
  const [selectedUnitId, setSelectedUnitId] = useState(4);
  const [kelasFilter, setKelasFilter] = useState('Semua');

  const [unitProgress, setUnitProgress] = useState(() => {
    try {
      const saved = localStorage.getItem('ishlah_unit_progress_v1');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return {
      'Kelas 1A': {
        1: { status: 'Tuntas', updatedBy: 'Ust. Hasan Basri, S.Pd.I', updatedAt: '15 Okt 2026' },
        2: { status: 'Tuntas', updatedBy: 'Ust. Hasan Basri, S.Pd.I', updatedAt: '12 Nov 2026' },
        3: { status: 'Tuntas', updatedBy: 'Ustzh. Fatimah Az-Zahra, S.Ag', updatedAt: '25 Nov 2026' },
        4: { status: 'Sedang Berjalan', updatedBy: 'Ust. Hasan Basri, S.Pd.I', updatedAt: '01 Des 2026' }
      },
      'Kelas 2A': {
        7: { status: 'Tuntas', updatedBy: 'Ust. Ahmad Fauzi, M.Pd', updatedAt: '10 Okt 2026' },
        8: { status: 'Tuntas', updatedBy: 'Ust. Ahmad Fauzi, M.Pd', updatedAt: '02 Nov 2026' },
        9: { status: 'Tuntas', updatedBy: 'Ust. Ahmad Fauzi, M.Pd', updatedAt: '24 Nov 2026' },
        10: { status: 'Sedang Berjalan', updatedBy: 'Ust. Ahmad Fauzi, M.Pd', updatedAt: '01 Des 2026' }
      }
    };
  });

  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem('ishlah_students_v1');
      return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
    } catch {
      return INITIAL_STUDENTS;
    }
  });
  const [newStudentName, setNewStudentName] = useState('');
  const [searchStudent, setSearchStudent] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const [secondsLeft, setSecondsLeft] = useState(70 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  const [projectorMode, setProjectorMode] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    localStorage.setItem('ishlah_teachers_v1', JSON.stringify(teachers));
  }, [teachers]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('ishlah_current_user_v1', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('ishlah_current_user_v1');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('ishlah_active_class_v1', activeClass);
  }, [activeClass]);

  useEffect(() => {
    localStorage.setItem('ishlah_unit_progress_v1', JSON.stringify(unitProgress));
  }, [unitProgress]);

  useEffect(() => {
    localStorage.setItem('ishlah_students_v1', JSON.stringify(students));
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
    setTimeout(() => setToastMsg(''), 3200);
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
    return KURIKULUM_ISHLAH_JUZ_1.find((u) => u.id === selectedUnitId) || KURIKULUM_ISHLAH_JUZ_1[0];
  }, [selectedUnitId]);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setAuthError('');
    const found = teachers.find(
      (t) => t.email.toLowerCase() === loginEmail.trim().toLowerCase() && t.password === loginPassword
    );
    if (!found) {
      setAuthError('Email atau kata sandi Mu\'allim tidak cocok. Silakan periksa kembali atau gunakan tombol simulasi.');
      return;
    }
    setCurrentUser(found);
    setActiveClass(loginClass);
    if (loginClass.startsWith('Kelas 2') && selectedUnitId < 7) {
      setSelectedUnitId(10);
    } else if (loginClass.startsWith('Kelas 1') && selectedUnitId >= 7) {
      setSelectedUnitId(4);
    }
    showToast(`Ahlan wa Sahlan, ${found.name} (${loginClass})`);
  };

  const handleQuickLogin = (teacherId, targetClass) => {
    const found = teachers.find((t) => t.id === teacherId);
    if (found) {
      setCurrentUser(found);
      setActiveClass(targetClass);
      setAuthError('');
      showToast(`Masuk sebagai ${found.name} — Mengampu ${targetClass}`);
    }
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setAuthError('');
    if (!regName.trim() || !regCode.trim() || !regEmail.trim() || !regPassword.trim()) {
      setAuthError('Harap lengkapi seluruh data pendaftaran Mu\'allim.');
      return;
    }
    const exists = teachers.some((t) => t.email.toLowerCase() === regEmail.trim().toLowerCase());
    if (exists) {
      setAuthError('Email sudah terdaftar. Silakan masuk melalui tab Masuk Akun Guru.');
      return;
    }
    const newTeacher = {
      id: `g-${Date.now()}`,
      name: regName.trim(),
      code: regCode.trim().toUpperCase(),
      email: regEmail.trim(),
      password: regPassword,
      defaultClass: regClass,
      role: 'Mu\'allim Al-Ishlah'
    };
    setTeachers((prev) => [...prev, newTeacher]);
    setCurrentUser(newTeacher);
    setActiveClass(regClass);
    showToast(`Akun Mu'allim ${newTeacher.name} berhasil didaftarkan!`);
  };

  const handleStatusChange = (unitId, newStatus) => {
    setUnitProgress((prev) => ({
      ...prev,
      [activeClass]: {
        ...(prev[activeClass] || {}),
        [unitId]: {
          status: newStatus,
          updatedBy: currentUser.name,
          updatedAt: shortDate
        }
      }
    }));
    showToast(`Status Unit ${unitId} (${activeClass}) diubah menjadi "${newStatus}"`);
  };

  const classStats = useMemo(() => {
    const classMap = unitProgress[activeClass] || {};
    let tuntas = 0;
    let berjalan = 0;
    KURIKULUM_ISHLAH_JUZ_1.forEach((u) => {
      const st = classMap[u.id]?.status || 'Belum Mulai';
      if (st === 'Tuntas') tuntas += 1;
      if (st === 'Sedang Berjalan') berjalan += 1;
    });
    const percent = Math.round((tuntas / KURIKULUM_ISHLAH_JUZ_1.length) * 100);
    return { tuntas, berjalan, total: KURIKULUM_ISHLAH_JUZ_1.length, percent };
  }, [unitProgress, activeClass]);

  const filteredUnits = useMemo(() => {
    if (kelasFilter === 'Semua') return KURIKULUM_ISHLAH_JUZ_1;
    return KURIKULUM_ISHLAH_JUZ_1.filter((u) => u.kelas === kelasFilter);
  }, [kelasFilter]);

  const classStudents = useMemo(() => {
    return students
      .filter((s) => s.kelas === activeClass)
      .filter((s) => s.nama.toLowerCase().includes(searchStudent.toLowerCase()));
  }, [students, activeClass, searchStudent]);

  const handleAddStudent = (e) => {
    e.preventDefault();
    if (!newStudentName.trim()) return;
    const defaultHal = activeClass.startsWith('Kelas 2') ? 23 : 1;
    const newStudent = {
      id: `s-${Date.now()}`,
      nama: newStudentName.trim(),
      kelas: activeClass,
      halaman: defaultHal,
      status: 'Lancar / Naik',
      catatan: 'Mulai bimbingan bersama Mu\'allim',
      penyimak: currentUser.name,
      tanggal: shortDate
    };
    setStudents((prev) => [newStudent, ...prev]);
    setNewStudentName('');
    showToast(`Siswa "${newStudent.nama}" ditambahkan ke ${activeClass}`);
  };

  const handleUpdateStudent = (studentId, field, value) => {
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id !== studentId) return s;
        return {
          ...s,
          [field]: value,
          penyimak: currentUser.name,
          tanggal: shortDate
        };
      })
    );
  };

  const handleCopyWA = (student) => {
    const textWA = `*LAPORAN TALAQQI AL-QUR'AN (METODE AL-ISHLAH)*\nAssalamu'alaikum Wr. Wb. Ayah/Bunda dari ananda *${student.nama}* (${student.kelas}).\n\nBerikut catatan capaian belajar mengaji hari ini (${student.tanggal}):\n• *Capaian Buku:* Juz 1 Halaman ${student.halaman}\n• *Hasil Simakan:* ${student.status}\n• *Catatan Mu'allim:* ${student.catatan || 'Alhamdulillah lancar, pertahankan suara lantang dan jelas.'}\n• *Guru Penyimak:* ${student.penyimak}\n\nMohon pendampingan muroja'ah di rumah selama 5–10 menit agar bacaan semakin lancar. Jazakumullahu Khairan.`;

    try {
      navigator.clipboard.writeText(textWA);
      setCopiedId(student.id);
      showToast(`Laporan WA ananda ${student.nama} berhasil disalin!`);
      setTimeout(() => setCopiedId(null), 2500);
    } catch {
      showToast('Gagal menyalin otomatis. Silakan ulangi.');
    }
  };

  const formatTimer = (totalSec) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const activeTimerPhase = useMemo(() => {
    const elapsedMin = Math.floor((70 * 60 - secondsLeft) / 60);
    if (elapsedMin < 10) return { label: 'Tahap 1: Pembukaan & Muroja\'ah (Menit 0–10)', color: 'text-amber-700 bg-amber-100' };
    if (elapsedMin < 25) return { label: 'Tahap 2: Klasikal Suara Keras / Tahqiq (Menit 10–25)', color: 'text-emerald-700 bg-emerald-100' };
    if (elapsedMin < 60) return { label: 'Tahap 3: Talaqqi Privat Satu per Satu (Menit 25–60)', color: 'text-teal-700 bg-teal-100' };
    return { label: 'Tahap 4: Evaluasi & Penutup (Menit 60–70)', color: 'text-indigo-700 bg-indigo-100' };
  }, [secondsLeft]);

  // ==========================================================================
  // TAMPILAN 1: HALAMAN LOGIN & REGISTRASI MULTI-MU'ALLIM
  // ==========================================================================
  if (!currentUser) {
    return (
      <div
        className="min-h-screen bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-900 flex flex-col justify-between p-4 sm:p-6 lg:p-10"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        <div className="max-w-6xl w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-white/90">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-500 text-emerald-950 flex items-center justify-center shadow-lg shadow-amber-500/20 font-extrabold text-xl">
              اِ
            </div>
            <div>
              <span className="text-xs uppercase tracking-widest text-amber-300 font-bold block">
                LPQQ Indonesia • Jenjang SD Fase A
              </span>
              <h1 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
                Portal Mengajar Metode Al-Ishlah
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs bg-white/10 backdrop-blur-md px-3.5 py-2 rounded-full border border-white/15">
            <ShieldCheck className="w-4 h-4 text-amber-300" />
            <span>Sistem Multi-Mu'allim • Silabus – RPP – Modul</span>
          </div>
        </div>

        <div className="max-w-6xl w-full mx-auto my-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 text-white space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Kurikulum Al-Qur'an SD Kelas 1 & Kelas 2 (Juz 1)</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
              Kendali Mengajar Terpadu untuk Setiap <span className="text-amber-300">Mu'allim Al-Qur'an</span>
            </h2>

            <p className="text-emerald-100/85 text-sm sm:text-base leading-relaxed">
              Dirancang agar guru utama maupun guru pengganti dapat langsung melanjutkan pembelajaran di kelas mana pun dengan alur terstruktur: <strong>Silabus → RPP → Modul PDF Asli → Kontrol Talaqqi Siswa</strong>.
            </p>

            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  Uji Cepat Perpindahan Antar Guru (Simulasi Kelas 1A)
                </span>
                <span className="text-[11px] text-emerald-200">1-Klik Masuk</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleQuickLogin('g-1', 'Kelas 1A')}
                  className="text-left p-3.5 rounded-xl bg-emerald-800/80 hover:bg-emerald-700 border border-emerald-500/40 transition-all group cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-400 text-emerald-950">
                      Guru Utama
                    </span>
                    <ChevronRight className="w-4 h-4 text-amber-300 group-hover:translate-x-1 transition-transform" />
                  </div>
                  <div className="font-bold text-sm text-white">Ust. Hasan Basri</div>
                  <div className="text-xs text-emerald-200 mt-0.5">Pengampu Kelas 1A</div>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickLogin('g-2', 'Kelas 1A')}
                  className="text-left p-3.5 rounded-xl bg-teal-800/80 hover:bg-teal-700 border border-teal-500/40 transition-all group cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-200 text-emerald-950">
                      Guru Pengganti
                    </span>
                    <ChevronRight className="w-4 h-4 text-amber-300 group-hover:translate-x-1 transition-transform" />
                  </div>
                  <div className="font-bold text-sm text-white">Ustzh. Fatimah</div>
                  <div className="text-xs text-emerald-200 mt-0.5">Tim Pengajar Kelas 1A</div>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-emerald-100">
              <div className="grid grid-cols-2 bg-slate-100 p-1.5 m-4 rounded-2xl">
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab('login');
                    setAuthError('');
                  }}
                  className={`flex items-center justify-center gap-2 py-2.5 text-sm font-bold rounded-xl transition-all cursor-pointer ${
                    authTab === 'login'
                      ? 'bg-emerald-700 text-white shadow-md'
                      : 'text-slate-600 hover:text-emerald-800'
                  }`}
                >
                  <LogIn className="w-4 h-4" />
                  <span>Masuk Akun Guru</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setAuthTab('register');
                    setAuthError('');
                  }}
                  className={`flex items-center justify-center gap-2 py-2.5 text-sm font-bold rounded-xl transition-all cursor-pointer ${
                    authTab === 'register'
                      ? 'bg-emerald-700 text-white shadow-md'
                      : 'text-slate-600 hover:text-emerald-800'
                  }`}
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Daftar Guru Baru</span>
                </button>
              </div>

              {authError && (
                <div className="mx-6 mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{authError}</span>
                </div>
              )}

              {authTab === 'login' ? (
                <form onSubmit={handleLoginSubmit} className="px-6 pb-7 pt-2 space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Email Mu'allim
                    </label>
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="contoh: hasan@ishlah.sch.id"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Kata Sandi
                    </label>
                    <input
                      type="password"
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Masukkan kata sandi"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent"
                    />
                    <span className="text-[11px] text-slate-400 mt-1 block">
                      Sandi default akun simulasi: <strong>123</strong>
                    </span>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Pilih Kelas yang Akan Diajar Hari Ini
                    </label>
                    <select
                      value={loginClass}
                      onChange={(e) => setLoginClass(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-emerald-900 bg-emerald-50/50 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    >
                      {DAFTAR_KELAS.map((k) => (
                        <option key={k} value={k}>
                          {k} — {k.startsWith('Kelas 1') ? 'SD Fase A (Hal. 1–22)' : 'SD Fase A (Hal. 23–40)'}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-700 to-emerald-600 hover:from-emerald-800 hover:to-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-700/25 transition-all cursor-pointer mt-2"
                  >
                    Masuk ke Ruang Mengajar
                  </button>
                </form>
              ) : (
                <form onSubmit={handleRegisterSubmit} className="px-6 pb-7 pt-2 space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Nama Lengkap & Gelar Mu'allim
                      </label>
                      <input
                        type="text"
                        required
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                        placeholder="Ust. Abdullah, S.Pd"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Kode Guru
                      </label>
                      <input
                        type="text"
                        required
                        value={regCode}
                        onChange={(e) => setRegCode(e.target.value)}
                        placeholder="MLM-004"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm uppercase focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Email Guru
                      </label>
                      <input
                        type="email"
                        required
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                        placeholder="nama@sekolah.sch.id"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Kata Sandi
                      </label>
                      <input
                        type="password"
                        required
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        placeholder="Buat sandi"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Kelas Ampuan Utama
                    </label>
                    <select
                      value={regClass}
                      onChange={(e) => setRegClass(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-semibold text-emerald-900 bg-emerald-50/50 focus:outline-none focus:ring-2 focus:ring-emerald-600"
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
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-emerald-950 font-extrabold text-sm shadow-lg shadow-amber-500/25 transition-all cursor-pointer mt-2"
                  >
                    Daftarkan Mu'allim & Mulai Mengajar
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="max-w-6xl w-full mx-auto text-center text-xs text-emerald-200/70">
          Metode Al-Ishlah Juz 1 • Pengentasan Buta Aksara Al-Qur'an & Pembiasaan Ibadah Sholat SD Fase A
        </div>
      </div>
    );
  }

  // ==========================================================================
  // MODE PROYEKTOR KELAS LAYAR PENUH (MENAMPILKAN PDF ASLI AL-ISHLAH JUZ 1)
  // ==========================================================================
  if (projectorMode) {
    return (
      <div
        className="fixed inset-0 z-50 bg-slate-950 text-white flex flex-col"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-slate-900 border-b border-slate-800">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 rounded-lg bg-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm">
              {activeClass} • {currentUnit.unit} ({currentUnit.halaman})
            </span>
            <div>
              <h2 className="font-bold text-sm sm:text-base text-white">
                Buku Asli Al-Ishlah Juz 1 — {currentUnit.judul}
              </h2>
              <p className="text-[11px] text-slate-400">
                Mu'allim: {currentUser.name} • Gulir PDF ke <strong className="text-amber-300">{currentUnit.halaman}</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={PDF_JUZ_1_VIEW}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 font-bold text-xs transition-all"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Buka di Google Drive</span>
            </a>

            <button
              type="button"
              onClick={() => setProjectorMode(false)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs sm:text-sm transition-all cursor-pointer"
            >
              <Minimize2 className="w-4 h-4" />
              <span>Keluar Layar Penuh</span>
            </button>
          </div>
        </div>

        <div className="flex-1 w-full bg-slate-900 p-2 sm:p-3">
          <iframe
            src={PDF_JUZ_1_PREVIEW}
            className="w-full h-full rounded-xl bg-white"
            allow="autoplay"
            title="Proyektor Buku Asli Al-Ishlah Juz 1"
          />
        </div>
      </div>
    );
  }

  // ==========================================================================
  // TAMPILAN UTAMA PORTAL MENGAJAR (SETELAH LOGIN)
  // ==========================================================================
  return (
    <div
      className="min-h-screen bg-slate-50 text-slate-800 flex flex-col"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <style>{`
        @media print {
          .no-print { display: none !important; }
          .print-only { display: block !important; }
          body { background: white !important; }
          .print-container { box-shadow: none !important; border: none !important; padding: 0 !important; }
        }
      `}</style>

      {toastMsg && (
        <div className="no-print fixed bottom-5 right-5 z-50 bg-emerald-900 text-white px-4 py-3 rounded-2xl shadow-xl border border-amber-400/50 flex items-center gap-2.5 text-xs sm:text-sm font-semibold animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      <header className="no-print bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-white shadow-lg sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-emerald-950 flex items-center justify-center font-extrabold text-xl shadow">
              اِ
            </div>
            <div>
              <h1 className="font-extrabold text-base sm:text-lg leading-tight tracking-tight">
                Portal Mengajar Metode Al-Ishlah
              </h1>
              <p className="text-[11px] sm:text-xs text-emerald-200">
                Kurikulum Al-Qur'an SD Fase A (Juz 1 • Hal. 1–40)
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <div className="flex items-center gap-2 bg-emerald-950/60 border border-emerald-600/50 px-3 py-1.5 rounded-xl">
              <School className="w-4 h-4 text-amber-300" />
              <span className="text-xs text-emerald-200 hidden sm:inline">Kelas Aktif:</span>
              <select
                value={activeClass}
                onChange={(e) => setActiveClass(e.target.value)}
                className="bg-transparent text-xs sm:text-sm font-extrabold text-amber-300 focus:outline-none cursor-pointer"
              >
                {DAFTAR_KELAS.map((k) => (
                  <option key={k} value={k} className="text-slate-900">
                    {k}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2.5 bg-white/10 px-3 py-1.5 rounded-xl border border-white/15">
              <div className="w-7 h-7 rounded-full bg-amber-400/20 border border-amber-300 text-amber-300 flex items-center justify-center text-xs font-bold">
                {currentUser.name.charAt(0)}
              </div>
              <div className="text-left">
                <div className="text-xs font-bold leading-none text-white">{currentUser.name}</div>
                <div className="text-[10px] text-emerald-200 mt-0.5">
                  {currentUser.code} • {currentUser.role}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setCurrentUser(null);
                setIsTimerRunning(false);
              }}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-500/20 hover:bg-red-500/30 border border-red-400/30 text-red-100 text-xs font-bold transition-all cursor-pointer"
              title="Ganti Akun Mu'allim"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Ganti Guru</span>
            </button>
          </div>
        </div>

        <div className="bg-emerald-950/50 border-t border-emerald-700/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 overflow-x-auto">
            <nav className="flex items-center justify-between min-w-[600px] gap-2">
              {[
                { id: 'silabus', step: '1', label: 'Silabus Juz 1', sub: 'Peta 12 Unit', icon: BookOpen },
                { id: 'rpp', step: '2', label: 'RPP & Mengajar', sub: `${currentUnit.unit} (${currentUnit.halaman})`, icon: FileText },
                { id: 'modul', step: '3', label: 'Modul PDF Asli', sub: `Buku Juz 1 (${currentUnit.halaman})`, icon: Presentation },
                { id: 'kontrol', step: '4', label: 'Kontrol Talaqqi', sub: `Siswa ${activeClass}`, icon: Users }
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
                          ? 'bg-amber-400 text-emerald-950 shadow-md'
                          : 'bg-white/5 hover:bg-white/10 text-emerald-100'
                      }`}
                    >
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center font-extrabold text-xs shrink-0 ${
                          isActive ? 'bg-emerald-950 text-amber-300' : 'bg-emerald-800 text-emerald-200'
                        }`}
                      >
                        {nav.step}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-extrabold truncate flex items-center gap-1.5">
                          <Icon className="w-3.5 h-3.5 shrink-0" />
                          <span>{nav.label}</span>
                        </div>
                        <div className={`text-[10px] truncate ${isActive ? 'text-emerald-900 font-semibold' : 'text-emerald-300/80'}`}>
                          {nav.sub}
                        </div>
                      </div>
                    </button>
                    {idx < arr.length - 1 && (
                      <ChevronRight className="w-4 h-4 text-emerald-500 shrink-0" />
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
            <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-xs font-extrabold">
                    {activeClass}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">{todayFormatted}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Silabus Terpadu Metode Al-Ishlah (Juz 1)
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Pantau ketuntasan unit belajar lintas guru. Klik <strong>Buka RPP</strong> atau <strong>Buka Modul</strong> pada unit yang akan diajarkan.
                </p>
              </div>

              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 min-w-[260px]">
                <div className="flex items-center justify-between text-xs font-bold text-emerald-900 mb-1.5">
                  <span>Progres Silabus {activeClass}</span>
                  <span className="text-base font-extrabold text-emerald-700">{classStats.percent}%</span>
                </div>
                <div className="w-full h-2.5 bg-emerald-200 rounded-full overflow-hidden mb-2">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-600 to-amber-500 transition-all duration-500"
                    style={{ width: `${classStats.percent}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] text-emerald-800">
                  <span>Tuntas: <strong>{classStats.tuntas}/{classStats.total}</strong> Unit</span>
                  <span>Berjalan: <strong>{classStats.berjalan}</strong> Unit</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 bg-white p-1.5 rounded-xl border border-slate-200 shadow-sm">
                {['Semua', 'Kelas 1', 'Kelas 2'].map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setKelasFilter(filter)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      kelasFilter === filter
                        ? 'bg-emerald-700 text-white shadow-sm'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {filter === 'Semua' ? 'Semua Jenjang (12 Unit)' : `${filter} SD`}
                  </button>
                ))}
              </div>

              <div className="text-xs text-slate-500 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-500" />
                <span>Unit 6 & Unit 12 merupakan titik <strong>Milestone Ujian</strong></span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredUnits.map((unit) => {
                const prog = unitProgress[activeClass]?.[unit.id] || {
                  status: 'Belum Mulai',
                  updatedBy: '-',
                  updatedAt: '-'
                };

                const statusStyles = {
                  'Tuntas': 'bg-emerald-100 text-emerald-800 border-emerald-300',
                  'Sedang Berjalan': 'bg-amber-100 text-amber-900 border-amber-300',
                  'Belum Mulai': 'bg-slate-100 text-slate-600 border-slate-200'
                };

                return (
                  <div
                    key={unit.id}
                    className={`bg-white rounded-2xl border transition-all flex flex-col justify-between p-5 shadow-sm hover:shadow-md ${
                      unit.milestone
                        ? 'border-amber-400 ring-2 ring-amber-400/20'
                        : 'border-slate-200'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="px-2.5 py-0.5 rounded-md bg-emerald-800 text-white text-[11px] font-bold">
                            {unit.unit}
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-semibold">
                            {unit.kelas} • {unit.semester}
                          </span>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-md bg-amber-50 border border-amber-200 text-amber-800 text-xs font-extrabold shrink-0">
                          {unit.halaman}
                        </span>
                      </div>

                      {unit.milestone && (
                        <div className="mb-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-gradient-to-r from-amber-500 to-amber-400 text-emerald-950 text-[11px] font-extrabold">
                          <Award className="w-3.5 h-3.5" />
                          <span>
                            {unit.id === 6
                              ? 'MILESTONE: Tes Kelulusan Dasar (Hal. 22)'
                              : 'MILESTONE: Munaqosyah Juz 1 & Sholat (Hal. 40)'}
                          </span>
                        </div>
                      )}

                      <h3 className="font-extrabold text-base text-slate-900 mb-2 leading-snug">
                        {unit.judul}
                      </h3>

                      <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-4">
                        {unit.tujuan}
                      </p>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-slate-100">
                      <div className="flex items-center justify-between gap-2">
                        <label className="text-[11px] font-bold text-slate-500">Status:</label>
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

                      <div className="text-[11px] text-slate-500 bg-slate-50 px-3 py-1.5 rounded-lg flex items-center justify-between">
                        <span className="truncate">
                          Update: <strong className="text-slate-700">{prog.updatedBy}</strong>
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
                          className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-all cursor-pointer"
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
                          className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-300 text-xs font-bold transition-all cursor-pointer"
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
            <div className="no-print bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveStep('silabus')}
                  className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Silabus</span>
                </button>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-400">
                    Pilih Unit RPP
                  </label>
                  <select
                    value={selectedUnitId}
                    onChange={(e) => setSelectedUnitId(Number(e.target.value))}
                    className="text-sm font-extrabold text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-1.5 focus:outline-none cursor-pointer"
                  >
                    {KURIKULUM_ISHLAH_JUZ_1.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.unit}: {u.judul} ({u.halaman})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 bg-slate-900 text-white px-4 py-2.5 rounded-2xl">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-400" />
                  <div>
                    <div className="text-[10px] text-slate-400 uppercase font-bold">Timer Mengajar (2 JP)</div>
                    <div className="text-lg font-mono font-extrabold text-amber-300 leading-none">
                      {formatTimer(secondsLeft)}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 ml-2">
                  <button
                    type="button"
                    onClick={() => setIsTimerRunning(!isTimerRunning)}
                    className={`p-2 rounded-lg font-bold text-xs flex items-center gap-1 cursor-pointer ${
                      isTimerRunning ? 'bg-amber-500 text-slate-950' : 'bg-emerald-600 text-white'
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
                    className="p-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-200 cursor-pointer"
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
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold transition-all cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-amber-300" />
                  <span>Cetak / PDF RPP</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveStep('modul')}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-emerald-950 text-xs font-extrabold transition-all cursor-pointer"
                >
                  <span>Buka Modul PDF</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className={`no-print px-4 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between ${activeTimerPhase.color}`}>
              <span>{activeTimerPhase.label}</span>
              <span>Alokasi Standar: 70 Menit (2 × 35 Menit)</span>
            </div>

            <div className="print-container bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-slate-200 space-y-6">
              <div className="border-b-2 border-emerald-800 pb-4 text-center space-y-1">
                <div className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
                  Rencana Pelaksanaan Pembelajaran (RPP) Al-Qur'an
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  METODE AL-ISHLAH — JUZ 1 ({currentUnit.unit.toUpperCase()})
                </h2>
                <p className="text-xs text-slate-500">
                  Gerakan Nasional Pengentasan Buta Aksara Al-Qur'an (LPQQ Indonesia) • Jenjang SD Fase A
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs sm:text-sm">
                <div className="space-y-1.5">
                  <div className="flex justify-between border-b border-slate-200 pb-1">
                    <span className="text-slate-500">Nama Mu'allim:</span>
                    <span className="font-bold text-slate-900">{currentUser.name} ({currentUser.code})</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200 pb-1">
                    <span className="text-slate-500">Kelas / Jenjang:</span>
                    <span className="font-bold text-emerald-800">{activeClass} ({currentUnit.kelas} • {currentUnit.semester})</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Hari / Tanggal:</span>
                    <span className="font-semibold text-slate-800">{todayFormatted}</span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between border-b border-slate-200 pb-1">
                    <span className="text-slate-500">Materi Pokok:</span>
                    <span className="font-bold text-slate-900">{currentUnit.judul}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200 pb-1">
                    <span className="text-slate-500">Acuan Buku:</span>
                    <span className="font-bold text-amber-700">Buku Ishlah Juz 1 ({currentUnit.halaman})</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Alokasi Pertemuan:</span>
                    <span className="font-semibold text-slate-800">2 JP × 35 Menit (70 Menit)</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50/50">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 mb-1.5">
                    A. Tujuan Pembelajaran
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {currentUnit.tujuan}
                  </p>
                </div>

                <div className="p-4 rounded-2xl border border-amber-200 bg-amber-50/60">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-800 mb-1.5">
                    B. Motto Penguat Motivasi Kelas
                  </h3>
                  <p className="text-xs sm:text-sm font-bold text-slate-800 italic leading-relaxed">
                    "{currentUnit.motto}"
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 mb-3">
                  C. Langkah-Langkah Pembelajaran Talaqqi & Klasikal (70 Menit)
                </h3>
                <div className="overflow-x-auto border border-slate-200 rounded-2xl">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-emerald-800 text-white">
                      <tr>
                        <th className="py-3 px-4 font-bold w-36">Tahap & Durasi</th>
                        <th className="py-3 px-4 font-bold">Aktivitas Mu'allim & Peserta Didik</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      <tr>
                        <td className="py-3.5 px-4 font-bold text-amber-800 bg-amber-50/40 align-top">
                          1. Pembukaan & Muroja'ah
                          <span className="block text-xs font-normal text-slate-500 mt-0.5">10 Menit</span>
                        </td>
                        <td className="py-3.5 px-4 text-slate-700 space-y-1">
                          <p>• Mu'allim membuka kelas dengan salam, doa belajar, dan yel-yel semangat Metode Al-Ishlah.</p>
                          <p>• Muroja'ah klasikal halaman sebelumnya dengan suara lantang untuk memanaskan artikulasi lidah dan tenggorokan.</p>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3.5 px-4 font-bold text-emerald-800 bg-emerald-50/40 align-top">
                          2. Klasikal Suara Keras (Tahqiq)
                          <span className="block text-xs font-normal text-slate-500 mt-0.5">15 Menit</span>
                        </td>
                        <td className="py-3.5 px-4 text-slate-700 space-y-1">
                          <p>• Mu'allim menampilkan materi <strong>{currentUnit.halaman}</strong> dari Buku PDF Asli Al-Ishlah Juz 1 di papan tulis / layar proyektor.</p>
                          <p>• Mu'allim mencontohkan pelafalan tiap baris secara <em>tahqiq</em> (jelas dan bertenaga), lalu siswa menirukan secara serempak minimal 3 kali pengulangan tanpa rasa malu.</p>
                          <p className="text-xs text-emerald-700 font-semibold">• Tips SD: {currentUnit.panduanSD}</p>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3.5 px-4 font-bold text-teal-800 bg-teal-50/40 align-top">
                          3. Talaqqi Privat (Satu per Satu)
                          <span className="block text-xs font-normal text-slate-500 mt-0.5">35 Menit</span>
                        </td>
                        <td className="py-3.5 px-4 text-slate-700 space-y-1">
                          <p>• Sesuai prinsip wajib Metode Al-Ishlah, setiap siswa maju berhadapan langsung dengan Mu'allim untuk menyetorkan bacaan <strong>{currentUnit.halaman}</strong>.</p>
                          <p>• Siswa yang menunggu giliran berlatih baca simak berpasangan dengan teman sebangku sambil menunjuk tulisan.</p>
                          <p>• Mu'allim mencatat capaian halaman (<em>Lancar/Naik</em> atau <em>Mengulang</em>) di Buku Kontrol Talaqqi.</p>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3.5 px-4 font-bold text-indigo-800 bg-indigo-50/40 align-top">
                          4. Evaluasi & Penutup
                          <span className="block text-xs font-normal text-slate-500 mt-0.5">10 Menit</span>
                        </td>
                        <td className="py-3.5 px-4 text-slate-700 space-y-1">
                          <p>• Mu'allim mengulas makhroj huruf yang paling sering tertukar selama sesi talaqqi.</p>
                          <p>• Pemberian motivasi, pengisian catatan untuk orang tua, dan doa penutup majelis.</p>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="pt-8 grid grid-cols-2 gap-8 text-center text-xs sm:text-sm">
                <div className="space-y-16">
                  <div>
                    <p className="text-slate-500">Mengetahui,</p>
                    <p className="font-bold text-slate-800">Kepala Sekolah / Koordinator Al-Qur'an</p>
                  </div>
                  <div>
                    <p className="font-bold underline text-slate-900">_____________________________</p>
                    <p className="text-xs text-slate-500">NIP / NUPTK.</p>
                  </div>
                </div>

                <div className="space-y-16">
                  <div>
                    <p className="text-slate-500">{todayFormatted}</p>
                    <p className="font-bold text-slate-800">Mu'allim Pengajar {activeClass}</p>
                  </div>
                  <div>
                    <p className="font-bold underline text-slate-900">{currentUser.name}</p>
                    <p className="text-xs text-slate-500">Kode Mu'allim: {currentUser.code}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* LANGKAH 3: MODUL PDF ASLI METODE AL-ISHLAH JUZ 1 */}
        {activeStep === 'modul' && (
          <div className="space-y-5">
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveStep('rpp')}
                  className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Kembali ke RPP</span>
                </button>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-400">
                    Unit Acuan Halaman
                  </label>
                  <select
                    value={selectedUnitId}
                    onChange={(e) => setSelectedUnitId(Number(e.target.value))}
                    className="text-xs sm:text-sm font-extrabold text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-1.5 focus:outline-none cursor-pointer"
                  >
                    {KURIKULUM_ISHLAH_JUZ_1.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.unit} ({u.halaman}): {u.judul}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveStep('kontrol')}
                className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-all cursor-pointer"
              >
                <span>Lanjut ke Kontrol Talaqqi</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-gradient-to-r from-emerald-900 to-teal-800 text-white rounded-3xl p-5 sm:p-6 shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-lg bg-amber-400 text-emerald-950 text-xs font-extrabold">
                    Acuan Buku: {currentUnit.halaman}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-white/15 text-emerald-100 text-xs font-bold">
                    {currentUnit.unit} • {currentUnit.kelas} ({currentUnit.semester})
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold">{currentUnit.judul}</h2>
                <div className="flex items-start gap-2 text-xs sm:text-sm text-amber-200 bg-black/20 p-3 rounded-xl border border-amber-400/20">
                  <Volume2 className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <span className="font-semibold">"{currentUnit.motto}"</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setProjectorMode(true)}
                  className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-sm shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                  <span>Mode Proyektor PDF</span>
                </button>

                <a
                  href={PDF_JUZ_1_VIEW}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs transition-all"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Buka Layar Penuh (Google Drive)</span>
                </a>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 sm:p-5 flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-amber-400/30 text-amber-800 flex items-center justify-center shrink-0 font-bold">
                💡
              </div>
              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-900 mb-1">
                  Panduan Mengajar Anak SD Fase A ({currentUnit.kelas})
                </h3>
                <p className="text-xs sm:text-sm text-amber-950/90 leading-relaxed">
                  {currentUnit.panduanSD}
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="bg-slate-50 border-b border-slate-200 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-emerald-700" />
                    <h3 className="font-extrabold text-sm sm:text-base text-slate-900">
                      Buku Asli Metode Al-Ishlah — Juz 1 (Utuh)
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600">
                    Gulir halaman buku di bawah ini ke <strong className="text-emerald-800 bg-emerald-100 px-1.5 py-0.5 rounded">{currentUnit.halaman}</strong> sesuai materi <strong>{currentUnit.unit}</strong>.
                  </p>
                </div>

                <a
                  href={PDF_JUZ_1_VIEW}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-all"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Buka di Tab Baru</span>
                </a>
              </div>

              <div className="w-full h-[72vh] min-h-[540px] sm:h-[760px] bg-slate-100">
                <iframe
                  src={PDF_JUZ_1_PREVIEW}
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
            <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-md bg-emerald-700 text-white text-xs font-extrabold">
                    {activeClass}
                  </span>
                  <span className="text-xs text-slate-500">
                    Mu'allim Penyimak: <strong>{currentUser.name}</strong>
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Buku Kontrol Talaqqi & Laporan Orang Tua
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  Catat capaian halaman Juz 1 (1–40) setiap siswa. Semua guru pengajar kelas ini dapat melihat riwayat penyimak terakhir.
                </p>
              </div>

              <form onSubmit={handleAddStudent} className="flex items-center gap-2">
                <input
                  type="text"
                  value={newStudentName}
                  onChange={(e) => setNewStudentName(e.target.value)}
                  placeholder={`Nama siswa baru ${activeClass}...`}
                  className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 w-48 sm:w-60"
                />
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-bold transition-all cursor-pointer shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Siswa</span>
                </button>
              </form>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchStudent}
                  onChange={(e) => setSearchStudent(e.target.value)}
                  placeholder="Cari nama siswa..."
                  className="w-full pl-9 pr-4 py-2 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <div className="text-xs text-slate-600">
                Total Santri/Siswa di <strong>{activeClass}</strong>: <strong>{classStudents.length} Anak</strong>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-emerald-900 text-white">
                    <tr>
                      <th className="py-3.5 px-4 font-bold">Nama Siswa</th>
                      <th className="py-3.5 px-4 font-bold w-28 text-center">Juz 1 Hal.</th>
                      <th className="py-3.5 px-4 font-bold w-44">Hasil Simakan</th>
                      <th className="py-3.5 px-4 font-bold">Catatan Makhroj / Huruf</th>
                      <th className="py-3.5 px-4 font-bold">Penyimak Terakhir</th>
                      <th className="py-3.5 px-4 font-bold text-center w-32">Laporan Ortu</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {classStudents.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-8 text-center text-slate-500">
                          Belum ada data siswa di {activeClass}. Silakan tambahkan nama siswa di atas.
                        </td>
                      </tr>
                    ) : (
                      classStudents.map((student) => {
                        const isLancar = student.status === 'Lancar / Naik';
                        return (
                          <tr key={student.id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="py-3.5 px-4 font-bold text-slate-900">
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
                                className="w-16 text-center font-extrabold text-emerald-900 bg-emerald-50 border border-emerald-300 rounded-lg py-1.5 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                              />
                            </td>

                            <td className="py-3.5 px-4">
                              <select
                                value={student.status}
                                onChange={(e) => handleUpdateStudent(student.id, 'status', e.target.value)}
                                className={`w-full font-bold text-xs px-2.5 py-1.5 rounded-lg border cursor-pointer focus:outline-none ${
                                  isLancar
                                    ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                                    : 'bg-amber-100 text-amber-900 border-amber-300'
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
                                onChange={(e) => handleUpdateStudent(student.id, 'catatan', e.target.value)}
                                placeholder="Catatan makhroj..."
                                className="w-full min-w-[200px] px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                              />
                            </td>

                            <td className="py-3.5 px-4 text-xs">
                              <div className="font-semibold text-slate-800">{student.penyimak}</div>
                              <div className="text-[11px] text-slate-400">{student.tanggal}</div>
                            </td>

                            <td className="py-3.5 px-4 text-center">
                              <button
                                type="button"
                                onClick={() => handleCopyWA(student)}
                                className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                  copiedId === student.id
                                    ? 'bg-emerald-600 text-white'
                                    : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300'
                                }`}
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