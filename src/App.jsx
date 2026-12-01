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
  Eye,
  Calendar,
  FolderOpen,
  Layers
} from 'lucide-react';

// ============================================================================
// PATH MODUL PDF LOKAL TERTANAM DI FOLDER /public APLIKASI (TANPA GOOGLE DRIVE)
// ============================================================================
const EMBEDDED_PDF_PATHS = {
  1: '/modul-al-ishlah-juz-1.pdf',
  2: '/modul-al-ishlah-juz-2.pdf'
};

// ============================================================================
// DATABASE KURIKULUM METODE AL-ISHLAH JUZ 1 (HALAMAN 1–40 • 20 UNIT)
// Standar Program Unggulan: 180 Pertemuan Juz 1 (2 JP × 35 Menit = 70 Menit/Hari)
// ============================================================================
const KURIKULUM_ISHLAH_JUZ_1 = [
  // -------------------- TAHAP 1: HURUF HIJAIYAH BERHARAKAT (HAL. 1–12) --------------------
  {
    id: 101,
    juz: 1,
    tahap: 'Tahap 1 • Huruf Hijaiyah Berharakat',
    pertemuanMulai: 1,
    pertemuanSelesai: 9,
    jumlahPertemuan: 9,
    halaman: 'Hal. 1–2',
    judul: 'Huruf Hijaiyah Fathah Dasar (اَ – ذَ)',
    milestone: false,
    motto: 'BUKA MULUT DENGAN JELAS DAN SUARA LANTANG SAAT MELAFALKAN HARAKAT FATHAH',
    tujuan:
      'Peserta didik mampu mengenali bentuk serta melafalkan huruf اَ sampai ذَ berharakat Fathah secara tepat dan tidak memanjangkan bunyi pendek.',
    ringkasan:
      'Pengenalan huruf dasar اَ بَ تَ ثَ جَ حَ خَ دَ ذَ berharakat Fathah dengan penekanan pada perbedaan jumlah dan letak titik (ب - ت - ث dan ج - ح - خ) serta bacaan pendek 1 ketukan.',
    contohBacaan: 'اَ بَ تَ ثَ • جَ حَ خَ • دَ ذَ • بَ تَ ثَ جَ • دَ ذَ حَ خَ',
    panduanMuallim:
      'Gunakan ketukan 1 jari tegas agar peserta tidak menyeret suara menjadi panjang dan terbiasa membedakan titik satu, dua, dan tiga.'
  },
  {
    id: 102,
    juz: 1,
    tahap: 'Tahap 1 • Huruf Hijaiyah Berharakat',
    pertemuanMulai: 10,
    pertemuanSelesai: 18,
    jumlahPertemuan: 9,
    halaman: 'Hal. 3–4',
    judul: 'Lanjutan Huruf Hijaiyah Fathah (رَ – غَ)',
    milestone: false,
    motto: 'BEDAKAN HURUF TIPIS DAN TEBAL SERTA JAGA KETELITIAN TITIK HURUF',
    tujuan:
      'Peserta didik mampu melafalkan huruf رَ sampai غَ berharakat Fathah serta membedakan pasangan huruf mirip bentuk (ر-ز، س-ش، ص-ض، ط-ظ، ع-غ).',
    ringkasan:
      'Latihan pelafalan rangkaian huruf رَ زَ سَ شَ صَ ضَ طَ ظَ عَ غَ dengan suara lantang dan fokus pada ketebalan huruf Ithbaq (ص ض ط ظ).',
    contohBacaan: 'رَ زَ سَ شَ • صَ ضَ طَ ظَ • عَ غَ • سَ صَ شَ ضَ • طَ ظَ عَ غَ',
    panduanMuallim:
      'Latih pengucapan huruf غَ dan عَ dari tenggorokan secara bersih agar tidak tertukar dengan bunyi "ng" atau "a" biasa.'
  },
  {
    id: 103,
    juz: 1,
    tahap: 'Tahap 1 • Huruf Hijaiyah Berharakat',
    pertemuanMulai: 19,
    pertemuanSelesai: 27,
    jumlahPertemuan: 9,
    halaman: 'Hal. 5–6',
    judul: 'Penyempurnaan Huruf Fathah (فَ – يَ) & Evaluasi Huruf Terpisah',
    milestone: true,
    motto: 'KUASAI SELURUH 29 HURUF HIJAIYAH FATHAH DENGAN CEPAT, TEPAT, DAN LANTANG',
    tujuan:
      'Peserta didik mampu melafalkan huruf فَ sampai يَ serta membaca acak seluruh 29 huruf Hijaiyah berharakat Fathah secara lancar.',
    ringkasan:
      'Penuntasan huruf فَ قَ كَ لَ مَ نَ وَ هـَ ءَ يَ diikuti latihan acak 29 huruf Hijaiyah Fathah sebagai evaluasi penguasaan huruf tunggal.',
    contohBacaan: 'فَ قَ كَ لَ • مَ نَ وَ هـَ • ءَ يَ • قَ كَ فَ وَ • هـَ ءَ يَ',
    panduanMuallim:
      'Uji peserta secara acak dari bawah ke atas dan kanan ke kiri untuk memastikan peserta benar-benar hafal bentuk huruf, bukan urutan hafalan.'
  },
  {
    id: 104,
    juz: 1,
    tahap: 'Tahap 1 • Huruf Hijaiyah Berharakat',
    pertemuanMulai: 28,
    pertemuanSelesai: 36,
    jumlahPertemuan: 9,
    halaman: 'Hal. 7–8',
    judul: 'Harakat Kasrah (اِ – يِ) & Kombinasi Fathah–Kasrah',
    milestone: false,
    motto: 'TURUNKAN RAHANG BAWAH DENGAN JELAS SAAT MELAFALKAN HARAKAT KASRAH (I)',
    tujuan:
      'Peserta didik mampu melafalkan seluruh huruf berharakat Kasrah (بِ تِ ثِ) dan mengombinasikannya dengan harakat Fathah secara lancar.',
    ringkasan:
      'Pengenalan tanda vokal bawah Kasrah (ـِ) yang berbunyi "i" jernih (tidak miring ke "e"), dilanjutkan latihan rangkaian kata 2–3 huruf Fathah dan Kasrah.',
    contohBacaan: 'اِ بِ تِ ثِ • جِ حِ خِ • عَلِمَ • سَمِعَ • شَهِدَ • حَمِدَ',
    panduanMuallim:
      'Pastikan bunyi Kasrah pada huruf tebal seperti صِ، طِ، قِ tetap terjaga ketebalannya tanpa berubah menjadi bunyi "e".'
  },
  {
    id: 105,
    juz: 1,
    tahap: 'Tahap 1 • Huruf Hijaiyah Berharakat',
    pertemuanMulai: 37,
    pertemuanSelesai: 45,
    jumlahPertemuan: 9,
    halaman: 'Hal. 9–10',
    judul: 'Harakat Dhommah (اُ – يُ) & Kombinasi Tiga Harakat Dasar',
    milestone: false,
    motto: 'MONYONGKAN KEDUA BIBIR SEMPURNA SAAT MELAFALKAN HARAKAT DHOMMAH (U)',
    tujuan:
      'Peserta didik mampu melafalkan huruf berharakat Dhommah (بُ تُ ثُ) dengan bunyi "u" jernih serta membaca rangkaian Fathah–Kasrah–Dhommah.',
    ringkasan:
      'Pengenalan tanda Dhommah (ـُ) berbunyi "u" (tidak miring ke "o"), disertai latihan kata 3 huruf berharakat lengkap Fathah, Kasrah, dan Dhommah.',
    contohBacaan: 'اُ بُ تُ ثُ • كُتِبَ • خُلِقَ • رُزِقَ • حُسِنَ • جُمِعَ',
    panduanMuallim:
      'Perhatikan gerak bibir peserta: bibir harus maju membulat saat Dhommah dan kembali rileks saat Fathah atau Kasrah.'
  },
  {
    id: 106,
    juz: 1,
    tahap: 'Tahap 1 • Huruf Hijaiyah Berharakat',
    pertemuanMulai: 46,
    pertemuanSelesai: 54,
    jumlahPertemuan: 9,
    halaman: 'Hal. 11–12',
    judul: 'Huruf Sambung (Awal, Tengah, Akhir) & Evaluasi Tahap 1',
    milestone: true,
    motto: 'KENALI PERUBAHAN BENTUK HURUF SAAT DISAMBUNG DI AWAL, TENGAH, DAN AKHIR',
    tujuan:
      'Peserta didik mampu membaca kata-kata bersambung 3–4 huruf berharakat dasar serta lulus Evaluasi Ketuntasan Tahap 1 Juz 1.',
    ringkasan:
      'Latihan membaca perubahan bentuk huruf sambung serta 6 huruf yang tidak bisa disambung ke kiri (ا د ذ ر ز و), ditutup uji kelancaran Tahap 1.',
    contohBacaan: 'كَتَبَ • جَعَلَ • نَصَرَ • فَتَحَ • يَعْلَمُ • يَكْتُبُ',
    panduanMuallim:
      'Lakukan simakan individual Hal. 11–12 untuk memastikan peserta tidak mengeja per huruf, melainkan langsung membaca sambung.'
  },

  // -------------------- TAHAP 2: HALAMAN TAHQIQ MAKHRAJ & HURUF KHUSUS (HAL. 13–22) --------------------
  {
    id: 107,
    juz: 1,
    tahap: 'Tahap 2 • Halaman Tahqiq Makhraj',
    pertemuanMulai: 55,
    pertemuanSelesai: 63,
    jumlahPertemuan: 9,
    halaman: 'Hal. 13–14',
    judul: 'Halaman Tahqiq 1 — Pembedaan Makhraj (ز-ج، س-ش، ث-ذ-ظ)',
    milestone: false,
    motto: 'LATIH KETELITIAN UJUNG LIDAH AGAR SETIAP HURUF KELUAR DARI MAKHRAJ ASLINYA',
    tujuan:
      'Peserta didik mampu membedakan secara tegas bunyi huruf yang berdekatan makhrajnya: ز dengan ج, س dengan ش, serta ث، ذ، ظ.',
    ringkasan:
      'Latihan khusus Halaman Tahqiq untuk meluruskan kekeliruan umum pelafalan huruf ujung lidah dan desis dalam rangkaian kata berharakat.',
    contohBacaan: 'زَرَعَ - جَعَلَ • سَأَلَ - شَكَرَ • ثَبَتَ - ذَكَرَ - ظَهَرَ',
    panduanMuallim:
      'Arahkan ujung lidah peserta sedikit menyentuh ujung gigi seri atas saat melafalkan huruf ث، ذ، dan ظ.'
  },
  {
    id: 108,
    juz: 1,
    tahap: 'Tahap 2 • Halaman Tahqiq Makhraj',
    pertemuanMulai: 64,
    pertemuanSelesai: 72,
    jumlahPertemuan: 9,
    halaman: 'Hal. 15–16',
    judul: 'Halaman Tahqiq 2 — Huruf Tenggorokan & Pangkal Lidah (ع-أ، خ-غ-ق، ح-ه)',
    milestone: false,
    motto: 'JERNIHKAN SUARA TENGGOROKAN PADA HURUF AIN, HA, KHA, GHAIN, DAN QAF',
    tujuan:
      'Peserta didik mampu membedakan pelafalan ع dengan أ, ح dengan هـ, serta خ، غ، dan ق secara jernih dan tidak tertukar.',
    ringkasan:
      'Latihan pasangan kata berdekatan makhraj tenggorokan (Halq) dan pangkal lidah (Qaf–Kaf) agar tidak mengubah makna ayat Al-Qur\'an.',
    contohBacaan: 'أَلَمَ - عَلِمَ • حَمِدَ - هَدَى • خَلَقَ - غَفَرَ - قَدَرَ',
    panduanMuallim:
      'Latih pengulangan berpasangan (minimal 3 kali per baris) dengan suara lantang agar otot tenggorokan peserta terlatih.'
  },
  {
    id: 109,
    juz: 1,
    tahap: 'Tahap 2 • Halaman Tahqiq Makhraj',
    pertemuanMulai: 73,
    pertemuanSelesai: 81,
    jumlahPertemuan: 9,
    halaman: 'Hal. 17–18',
    judul: 'Halaman Tahqiq 3 — Huruf Tebal Ithbaq (ص-ض-ط-ظ) vs. Tipis',
    milestone: false,
    motto: 'TEBALKAN PANGKAL LIDAH SAAT MELAFALKAN SHAD, DHAD, THA, DAN ZHA',
    tujuan:
      'Peserta didik mampu membedakan pelafalan huruf tebal (ص ض ط ظ) dengan pasangannya yang tipis (س د ت ذ).',
    ringkasan:
      'Perbandingan langsung kata-kata yang mengandung huruf Isti\'la/Ithbaq melawan huruf Istifal dalam rangkaian bacaan berharakat.',
    contohBacaan: 'سَبَرَ - صَبَرَ • دَرَبَ - ضَرَبَ • تَلَبَ - طَلَبَ • ذَلَمَ - ظَلَمَ',
    panduanMuallim:
      'Ingatkan peserta untuk tidak memonyongkan bibir saat menebalkan huruf ص، ض، ط، ظ; ketebalan berasal dari pangkal lidah yang terangkat.'
  },
  {
    id: 110,
    juz: 1,
    tahap: 'Tahap 2 • Halaman Tahqiq Makhraj',
    pertemuanMulai: 82,
    pertemuanSelesai: 90,
    jumlahPertemuan: 9,
    halaman: 'Hal. 19–20',
    judul: 'Ta Marbuthah (ة) & Ha Dhamir (هـ) dalam Rangkaian Kata',
    milestone: false,
    motto: 'BEDAKAN BUNYI TA MARBUTHAH BERHARAKAT DENGAN HA DHAMIR DI AKHIR KATA',
    tujuan:
      'Peserta didik mampu mengenali dan melafalkan Ta Marbuthah (ـة / ة) serta Ha Dhamir (ـه / ه) dalam berbagai posisi harakat.',
    ringkasan:
      'Pengenalan bentuk Ta Marbuthah bertitik dua di atas yang berbunyi "ta/ti/tu" saat berharakat, serta perbedaannya dengan Ha Dhamir tanpa titik.',
    contohBacaan: 'رَحْمَةُ • نِعْمَةُ • جَنَّةُ • لَهُ • بِهِ • كِتَابُهُ • رَسُولُهُ',
    panduanMuallim:
      'Tunjukkan bahwa Ta Marbuthah selalu berada di akhir kata benda dan memiliki dua titik di atasnya.'
  },
  {
    id: 111,
    juz: 1,
    tahap: 'Tahap 2 • Halaman Tahqiq Makhraj',
    pertemuanMulai: 91,
    pertemuanSelesai: 99,
    jumlahPertemuan: 9,
    halaman: 'Hal. 21–22',
    judul: 'Evaluasi Tahqiq Makhraj & Tes Kelulusan Dasar Juz 1',
    milestone: true,
    motto: 'PASTIKAN MAKHRAJ SUDAH BERSIH DAN LANCAR SEBELUM MEMASUKI TANDA TANWIN & SUKUN',
    tujuan:
      'Peserta didik mampu membaca rangkaian kalimat berharakat campuran dengan makhraj fasih serta lulus Evaluasi Tahap 2 Juz 1.',
    ringkasan:
      'Uji komprehensif seluruh huruf berharakat dasar dan Halaman Tahqiq (Hal. 1–22) sebagai syarat kenaikan ke Tahap 3.',
    contohBacaan: 'خَلَقَ الْاِنْسَانَ • وَعَلَّمَهُ الْبَيَانَ • فَبِاَيِّ اٰلَاۤءِ رَبِّكُمَا',
    panduanMuallim:
      'Catat peserta yang masih tertukar huruf pada kartu kontrol untuk diberikan pendampingan khusus sebelum lanjut ke Hal. 23.'
  },

  // -------------------- TAHAP 3: TANWIN, SUKUN, TASYDID & AL-TA'RIF (HAL. 23–30) --------------------
  {
    id: 112,
    juz: 1,
    tahap: 'Tahap 3 • Tanwin, Sukun & Tasydid',
    pertemuanMulai: 100,
    pertemuanSelesai: 108,
    jumlahPertemuan: 9,
    halaman: 'Hal. 23–24',
    judul: 'Harakat Tanwin (ـً ـٍ ـٌ) — Fathatain, Kasratain, Dhommatain',
    milestone: false,
    motto: 'BUNYIKAN AKHIRAN "N" JELAS DAN PENDEK PADA SETIAP TANDA TANWIN',
    tujuan:
      'Peserta didik mampu mengenali dan melafalkan harakat Fathatain (ـً), Kasratain (ـٍ), dan Dhommatain (ـٌ) secara tepat dan tidak memanjangkannya.',
    ringkasan:
      'Pengenalan tiga tanda tanwin di akhir kata benda beserta latihan kata-kata Al-Qur\'an berakhiran tanwin.',
    contohBacaan: 'بَابًا - بَابٍ - بَابٌ • كِتَابًا - كِتَابٍ - كِتَابٌ • عَلِيمًا حَكِيمًا',
    panduanMuallim:
      'Koreksi kebiasaan memanjangkan bunyi sebelum tanwin (misalnya "kitaaabaaan"); pastikan tetap pendek 1 ketukan.'
  },
  {
    id: 113,
    juz: 1,
    tahap: 'Tahap 3 • Tanwin, Sukun & Tasydid',
    pertemuanMulai: 109,
    pertemuanSelesai: 117,
    jumlahPertemuan: 9,
    halaman: 'Hal. 25–26',
    judul: 'Tanda Sukun (ـْ) & Huruf Lin (وْ / يْ)',
    milestone: false,
    motto: 'MATIKAN HURUF BERSUKUN DENGAN TEPAT TANPA MEMANTULKAN HURUF NON-QOLQOLAH',
    tujuan:
      'Peserta didik mampu membaca huruf mati bertanda Sukun (ـْ) serta melafalkan Huruf Lin (وْ dan يْ didahului Fathah) secara lembut.',
    ringkasan:
      'Latihan konsonan mati pada huruf مْ، نْ، لْ، رْ، سْ، حْ، عْ serta pelafalan lembut pada huruf Lin (خَوْفٌ، بَيْتٌ، يَوْمٌ، قُرَيْشٍ).',
    contohBacaan: 'اَلْحَمْدُ • يَعْلَمُونَ • اَنْعَمْتَ • خَوْفٌ • بَيْتٌ • يَوْمَئِذٍ',
    panduanMuallim:
      'Jaga agar huruf sukun selain Qolqolah (seperti لْ، مْ، نْ، سْ) tidak memantul atau menimbulkan suara vokal tambahan.'
  },
  {
    id: 114,
    juz: 1,
    tahap: 'Tahap 3 • Tanwin, Sukun & Tasydid',
    pertemuanMulai: 118,
    pertemuanSelesai: 126,
    jumlahPertemuan: 9,
    halaman: 'Hal. 27–28',
    judul: 'Tanda Tasydid (ـّ), Ghunnah Dasar & Pantulan Qalqalah',
    milestone: false,
    motto: 'TEKAN HURUF BERTASYDID DENGAN MANTAP DAN PANTULKAN HURUF QOLQOLAH (ق ط ب ج د)',
    tujuan:
      'Peserta didik mampu melafalkan penekanan huruf bertasydid (ـّ), mendengungkan نّ/مّ, serta memantulkan 5 huruf Qolqolah saat sukun.',
    ringkasan:
      'Pengenalan tanda kepala huruf Sin kecil (Tasydid) sebagai tanda huruf ganda, dengung Ghunnah awal, serta 5 huruf Qolqolah (قُطْبُ جَدٍّ).',
    contohBacaan: 'رَبَّنَا • إِيَّاكَ • إِنَّ • ثُمَّ • يَقْطَعُونَ • يَدْخُلُونَ • اَبْصَارُهُمْ',
    panduanMuallim:
      'Latih penekanan tasydid secara tegas tanpa memanjangkan harakat huruf sebelumnya.'
  },
  {
    id: 115,
    juz: 1,
    tahap: 'Tahap 3 • Tanwin, Sukun & Tasydid',
    pertemuanMulai: 127,
    pertemuanSelesai: 135,
    jumlahPertemuan: 9,
    halaman: 'Hal. 29–30',
    judul: 'Perbandingan Al-Qamariyah & Al-Syamsiyah (Evaluasi Tahap 3)',
    milestone: true,
    motto: 'BACA JELAS LAM SUKUN PADA AL-QAMARIYAH DAN LEBURKAN PADA AL-SYAMSIYAH',
    tujuan:
      'Peserta didik mampu membedakan bacaan Al-Qamariyah (اَلْقَمَرُ) dan Al-Syamsiyah (اَلشَّمْسُ) serta lulus Evaluasi Tahap 3 Juz 1.',
    ringkasan:
      'Perbandingan langsung kata berawalan ال yang dibaca jelas huruf Lam-nya (14 huruf Qamariyah) dan yang langsung masuk ke huruf bertasydid (14 huruf Syamsiyah).',
    contohBacaan: 'اَلْحَمْدُ - اَلرَّحْمٰنِ • اَلْقَمَرُ - اَلشَّمْسُ • اَلْيَوْمُ - اَلدِّينِ',
    panduanMuallim:
      'Lakukan tes bacaan campuran Al-Qamariyah dan Al-Syamsiyah sebelum peserta masuk ke Tahap 4 (Hukum Mad).'
  },

  // -------------------- TAHAP 4: MAD THABI'I, LAFZUL JALALAH & BACAAN SHOLAT (HAL. 31–40) --------------------
  {
    id: 116,
    juz: 1,
    tahap: 'Tahap 4 • Mad Thabi\'i & Bacaan Sholat',
    pertemuanMulai: 136,
    pertemuanSelesai: 144,
    jumlahPertemuan: 9,
    halaman: 'Hal. 31–32',
    judul: 'Mad Thabi\'i (ا ، وْ ، يْ — 2 Harakat) & Harakat Tegak',
    milestone: false,
    motto: 'AYUNKAN BACAAN MAD THABI\'I PAS 2 HAROKAT — JANGAN KURANG DAN JANGAN LEBIH',
    tujuan:
      'Peserta didik mampu melafalkan Mad Thabi\'i (Alif setelah Fathah, Wau sukun setelah Dhommah, Ya sukun setelah Kasrah) serta Fathah/Kasrah/Dhommah tegak sepanjang 2 harokat.',
    ringkasan:
      'Pengenalan hukum panjang dasar 2 harokat dalam Al-Qur\'an beserta tanda harakat berdiri/terbalik pada mushaf standar.',
    contohBacaan: 'قَالَ - يَقُولُ - قِيلَ • نُوحِيهَا • مٰلِكِ • اٰمَنَ • رَسُولِهِ',
    panduanMuallim:
      'Gunakan ayunan 2 ketukan jari secara konsisten agar peserta bisa membedakan huruf pendek (1 ketukan) dan mad (2 ketukan).'
  },
  {
    id: 117,
    juz: 1,
    tahap: 'Tahap 4 • Mad Thabi\'i & Bacaan Sholat',
    pertemuanMulai: 145,
    pertemuanSelesai: 153,
    jumlahPertemuan: 9,
    halaman: 'Hal. 33–34',
    judul: 'Mad Badal & Pembedaan Hamzah Sukun (أْ) vs. \'Ain Sukun (عْ)',
    milestone: false,
    motto: 'SENTAK HALUS HAMZAH SUKUN DAN ALIRKAN SUARA TENGGOROKAN PADA AIN SUKUN',
    tujuan:
      'Peserta didik mampu membaca Mad Badal (2 harokat) serta membedakan secara tegas bunyi Hamzah sukun (يُؤْمِنُونَ) dengan \'Ain sukun (يَعْمَلُونَ).',
    ringkasan:
      'Latihan khusus meluruskan kekeliruan umum antara Hamzah sukun yang tertutup rapat dengan \'Ain sukun yang mengalir lembut di tenggorokan tengah.',
    contohBacaan: 'اٰمَنُوا - اُوتُوا - اِيمَانًا • يُؤْمِنُونَ - يَعْمَلُونَ • بِئْسَ - بَعْدَ',
    panduanMuallim:
      'Minta peserta mengulang pasangan kata يُؤْمِنُونَ dan يَعْمَلُونَ hingga perbedaan bunyi keduanya terdengar sangat jelas.'
  },
  {
    id: 118,
    juz: 1,
    tahap: 'Tahap 4 • Mad Thabi\'i & Bacaan Sholat',
    pertemuanMulai: 154,
    pertemuanSelesai: 162,
    jumlahPertemuan: 9,
    halaman: 'Hal. 35–36',
    judul: 'Lafzul Jalalah (اللّٰه) Tafkhim (Tebal) & Tarqiq (Tipis)',
    milestone: false,
    motto: 'TEBALKAN LAFZUL JALALAH SETELAH FATHAH/DHOMMAH DAN TIPISKAN SETELAH KASRAH',
    tujuan:
      'Peserta didik mampu membedakan pelafalan lafadz اللّٰه tebal (Tafkhim) dan tipis (Tarqiq) dalam berbagai ayat Al-Qur\'an.',
    ringkasan:
      'Kaidah pelafalan nama Allah: dibaca tebal (Llooh) jika didahului Fathah/Dhommah (مِنَ اللّٰهِ، رَسُولُ اللّٰهِ) dan tipis (Llaah) jika didahului Kasrah (بِسْمِ اللّٰهِ، لِلّٰهِ).',
    contohBacaan: 'قُلْ هُوَ اللّٰهُ • عَبْدُ اللّٰهِ • بِسْمِ اللّٰهِ • اَلْحَمْدُ لِلّٰهِ',
    panduanMuallim:
      'Latih bacaan Basmalah secara khusus agar lafadz اللّٰهِ terdengar tipis dan jernih setelah huruf Mim kasrah.'
  },
  {
    id: 119,
    juz: 1,
    tahap: 'Tahap 4 • Mad Thabi\'i & Bacaan Sholat',
    pertemuanMulai: 163,
    pertemuanSelesai: 171,
    jumlahPertemuan: 9,
    halaman: 'Hal. 37–38',
    judul: 'Praktik Bacaan Sholat Wajib (Takbiratul Ihram, Iftitah, Ruku\' & Sujud)',
    milestone: false,
    motto: 'TERAPKAN SELURUH KAIDAH JUZ 1 DALAM BACAAN SHOLAT SEHARI-HARI',
    tujuan:
      'Peserta didik mampu membaca dan menghafal bacaan Takbiratul Ihram, Doa Iftitah, Ruku\', I\'tidal, Sujud, dan Duduk di Antara Dua Sujud dengan fasih.',
    ringkasan:
      'Aplikasi langsung seluruh materi Juz 1 (makhraj, tasydid, sukun, dan mad thabi\'i) pada bacaan sholat wajib.',
    contohBacaan: 'اَللّٰهُ اَكْبَرُ • سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ • سُبْحَانَ رَبِّيَ الْاَعْلَى',
    panduanMuallim:
      'Simak bacaan sholat setiap peserta secara teliti terutama ketepatan panjang-pendek (mad) pada tiap kalimat.'
  },
  {
    id: 120,
    juz: 1,
    tahap: 'Tahap 4 • Mad Thabi\'i & Bacaan Sholat',
    pertemuanMulai: 172,
    pertemuanSelesai: 180,
    jumlahPertemuan: 9,
    halaman: 'Hal. 39–40',
    judul: 'Tasyahud, Shalawat Ibrahimiyah & Munaqosyah Khatam Juz 1',
    milestone: true,
    motto: 'LULUS JUZ 1 DENGAN BACAAN LANCAR, TARTIL, DAN SIAP MELANGKAH KE JUZ 2',
    tujuan:
      'Peserta didik mampu membaca Tasyahud Akhir, Shalawat Ibrahimiyah, dan Salam dengan fasih serta lulus Munaqosyah Akhir Metode Al-Ishlah Juz 1.',
    ringkasan:
      'Penuntasan bacaan tasyahud akhir dan doa sebelum salam, dilanjutkan evaluasi kelulusan Juz 1 (Hal. 1–40) sebelum naik ke buku Juz 2.',
    contohBacaan: 'اَلتَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلّٰهِ • اَللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ',
    panduanMuallim:
      'Halaman 40 merupakan puncak evaluasi Munaqosyah Juz 1; peserta yang lulus berhak naik ke Al-Ishlah Juz 2 Halaman 1.'
  }
];

// ============================================================================
// DATABASE KURIKULUM METODE AL-ISHLAH JUZ 2 (HALAMAN 1–48 • 46 UNIT)
// Standar Program Unggulan: 180 Pertemuan Juz 2 (2 JP × 35 Menit = 70 Menit/Hari)
// ============================================================================
const KURIKULUM_ISHLAH_JUZ_2 = [
  // -------------------- TAHAP 1: KAIDAH NUN & MIM SUKUN (HAL. 1–12) --------------------
  {
    id: 1,
    juz: 2,
    tahap: 'Tahap 1 • Kaidah Nun & Mim Sukun',
    pertemuanMulai: 1,
    pertemuanSelesai: 4,
    jumlahPertemuan: 4,
    halaman: 'Hal. 1',
    judul: 'Ghunnah (الْغُنَّةُ)',
    milestone: false,
    motto: 'TAHAN DENGUNG GHUNNAH 2 HAROKAT DENGAN SUARA MERDU DAN JELAS',
    tujuan:
      'Peserta didik mampu mengenali huruf Nun dan Mim bertasydid (نّ - مّ) seperti pada إِنَّهُ dan وَلَمَّا serta melafalkannya berdengung merdu selama 2 harokat.',
    ringkasan:
      'Huruf Nun dan Mim bertasydid dibaca berdengung merdu selama 2 harokat. Latihan penerapan menggunakan QS. An-Nas, potongan QS. Al-Insan: 3, QS. Ad-Duha: 9–11, dan QS. Al-Fath: 1.',
    contohBacaan: 'إِنَّهُ • وَلَمَّا • قُلْ أَعُوذُ بِرَبِّ النَّاسِ • فَأَمَّا الْيَتِيمَ فَلَا تَقْهَرْ',
    panduanMuallim:
      'Gunakan ketukan 2 jari untuk melatih peserta menahan dengung di pangkal hidung (khoisyum) secara stabil sebelum masuk ke huruf berikutnya.'
  },
  {
    id: 2,
    juz: 2,
    tahap: 'Tahap 1 • Kaidah Nun & Mim Sukun',
    pertemuanMulai: 5,
    pertemuanSelesai: 8,
    jumlahPertemuan: 4,
    halaman: 'Hal. 2',
    judul: 'Peta 4 Hukum Nun Sukun (نْ) dan Tanwin',
    milestone: false,
    motto: 'KENALI HURUF SETELAH NUN SUKUN DAN TANWIN SEBELUM MEMBUNYIKANNYA',
    tujuan:
      'Peserta didik mampu memetakan 4 hukum pertemuan Nun sukun/tanwin dengan 28 huruf hijaiyah: Idzhar (6), Idgham (6), Iqlab (1), dan Ikhfa (15).',
    ringkasan:
      'Penjelasan ringkas: Idzhar (ء ه ع ح غ خ) dibaca jelas tanpa dengung; Idgham (ي ر م ل و ن) dimasukkan ke huruf berikutnya; Iqlab (ب) diganti bunyi Mim; Ikhfa (15 huruf) disamarkan berdengung.',
    contohBacaan: 'مَنْ آمَنَ (Idzhar) • مَنْ يُؤْمِنُ (Idgham) • مِنْ بَعْدِ (Iqlab) • إِنْ أَنْتُمْ (Ikhfa)',
    panduanMuallim:
      'Latih pengelompokan huruf lewat rumus cepat: 6 huruf tenggorokan (Idzhar), YARMALUN (Idgham), huruf Ba (Iqlab), dan 15 huruf sisanya (Ikhfa).'
  },
  {
    id: 3,
    juz: 2,
    tahap: 'Tahap 1 • Kaidah Nun & Mim Sukun',
    pertemuanMulai: 9,
    pertemuanSelesai: 12,
    jumlahPertemuan: 4,
    halaman: 'Hal. 3',
    judul: 'Idzhar (إِظْهَارٌ)',
    milestone: false,
    motto: 'BACALAH JELAS DAN TEGAS TANPA DENGUNG SAAT BERTEMU HURUF TENGGOROKAN',
    tujuan:
      'Peserta didik mampu melafalkan hukum Idzhar secara jelas tanpa memantul dan tanpa dengung saat Nun sukun/tanwin bertemu 6 huruf tenggorokan (ء ه ع ح غ خ).',
    ringkasan:
      'Pendalaman hukum Idzhar yang harus dibaca jelas tanpa dengung saat bertemu 6 huruf tenggorokan, disertai 11 baris latihan ayat.',
    contohBacaan: 'فَمَنْ آمَنَ • إِنْ هُوَ • أَنْعَمْتَ • مِنْ حَوْلِكَ • بِقُرْآنٍ غَيْرِ • وَإِنْ خِفْتُمْ',
    panduanMuallim:
      'Pastikan peserta tidak menahan suara Nun sukun terlalu lama agar bunyi "n" terdengar bersih dan tidak menyerupai dengung ikhfa.'
  },
  {
    id: 4,
    juz: 2,
    tahap: 'Tahap 1 • Kaidah Nun & Mim Sukun',
    pertemuanMulai: 13,
    pertemuanSelesai: 16,
    jumlahPertemuan: 4,
    halaman: 'Hal. 4',
    judul: 'Idgham & Pengecualian (Idzhar Mutlaq)',
    milestone: false,
    motto: 'PERHATIKAN 4 KATA PENGECUALIAN YANG TETAP DIBACA JELAS DALAM SATU KATA',
    tujuan:
      'Peserta didik mampu memasukkan bunyi Nun sukun/tanwin ke huruf Idgham serta mengenali 4 pengecualian Idzhar Mutlaq yang wajib dibaca jelas.',
    ringkasan:
      'Memasukkan bunyi Nun sukun/tanwin ke huruf Idgham dengan hentakan halus ditahan 1–2 harokat (ي ن م و) serta tanpa ghunnah (ل ر). Tercantum 4 pengecualian Idzhar Mutlaq.',
    contohBacaan: 'دُنْيَا • بُنْيَانٌ • صِنْوَانٌ • قِنْوَانٌ (4 Pengecualian Idzhar Mutlaq)',
    panduanMuallim:
      'Tekankan bahwa Idgham hanya terjadi jika Nun sukun dan huruf Idgham berada di dua kata terpisah; jika menyatu dalam satu kata, dibaca jelas.'
  },
  {
    id: 5,
    juz: 2,
    tahap: 'Tahap 1 • Kaidah Nun & Mim Sukun',
    pertemuanMulai: 17,
    pertemuanSelesai: 20,
    jumlahPertemuan: 4,
    halaman: 'Hal. 5',
    judul: 'Idgham Bighunnah vs. Idgham Bilaghunnah',
    milestone: false,
    motto: 'BEDAKAN IDGHAM YANG BERDENGUNG DAN YANG LANGSUNG MASUK TANPA DENGUNG',
    tujuan:
      'Peserta didik mampu membedakan pelafalan Idgham Bighunnah (berdengung pada ي ن م و) dan Idgham Bilaghunnah (tanpa dengung pada ل ر).',
    ringkasan:
      'Perbandingan langsung contoh Idgham dengan dengung dan tanpa dengung, ditutup 7 baris latihan identifikasi.',
    contohBacaan: 'وَمَنْ يَعْمَلْ • مِنْ مَسَدٍ (Bighunnah) | مِنْ رَبِّهِمْ • وَيْلٌ لِكُلِّ (Bilaghunnah)',
    panduanMuallim:
      'Uji peserta secara berpasangan: satu membaca contoh Bighunnah (ditahan 2 ketukan), pasangannya membaca contoh Bilaghunnah (langsung masuk tanpa ditahan).'
  },
  {
    id: 6,
    juz: 2,
    tahap: 'Tahap 1 • Kaidah Nun & Mim Sukun',
    pertemuanMulai: 21,
    pertemuanSelesai: 24,
    jumlahPertemuan: 4,
    halaman: 'Hal. 6',
    judul: 'Iqlab (إِقْلَابٌ) & Evaluasi Hukum Nun Sukun Dasar',
    milestone: true,
    motto: 'UBAH BUNYI NUN MENJADI MIM BERDENGUNG SAAT BERTEMU HURUF BA',
    tujuan:
      'Peserta didik mampu mengubah bunyi Nun sukun/tanwin menjadi bunyi Mim (م) yang mendengung saat bertemu huruf Ba (ب) serta menuntaskan evaluasi Hal. 1–6.',
    ringkasan:
      'Nun sukun/tanwin bertemu huruf Ba (ب) diganti bunyi Mim (م) dan mendengung, disertai 11 baris latihan ayat.',
    contohBacaan: 'مِنْ بَيْنِ • بِذَنْبِهِمْ • يَنْبَغِي • مِنْ بَعْدِ • حَدِيثٍ بَعْدَهُ • لَيُنْبَذَنَّ',
    panduanMuallim:
      'Ingatkan peserta untuk merapatkan kedua bibir secara lembut (tidak ditekan keras) saat melafalkan bunyi Mim Iqlab.'
  },
  {
    id: 7,
    juz: 2,
    tahap: 'Tahap 1 • Kaidah Nun & Mim Sukun',
    pertemuanMulai: 25,
    pertemuanSelesai: 28,
    jumlahPertemuan: 4,
    halaman: 'Hal. 7',
    judul: 'Ikhfa (Bagian 1 — 11 Huruf)',
    milestone: false,
    motto: 'SAMARKAN BUNYI NUN DENGAN DENGUNG MERDU DAN BERSIAP KE HURUF BERIKUTNYA',
    tujuan:
      'Peserta didik mampu menyamarkan bunyi Nun sukun/tanwin dengan dengung merdu saat bertemu 11 huruf Ikhfa pertama (ص، د، ث، ك، ج، س، ق، ش، ذ، ط، ز).',
    ringkasan:
      'Nun sukun/tanwin bertemu huruf Ikhfa dibaca berdengung merdu. Memuat 11 baris contoh untuk huruf ص، د، ث، ك، ج، س، ق، ش، ذ، ط، dan ز.',
    contohBacaan: 'مِنْ صَلْصَالٍ • عِنْدَهُ • مَنْثُورًا • مَنْ كَانَ • أَنْجَيْنَا • مِنْ سُوءٍ',
    panduanMuallim:
      'Arahkan ujung lidah peserta agar tidak menempel ke langit-langit atas, melainkan mengambang mendekati makhroj huruf setelahnya.'
  },
  {
    id: 8,
    juz: 2,
    tahap: 'Tahap 1 • Kaidah Nun & Mim Sukun',
    pertemuanMulai: 29,
    pertemuanSelesai: 32,
    jumlahPertemuan: 4,
    halaman: 'Hal. 8',
    judul: 'Ikhfa (Bagian 2 — 4 Huruf & Latihan Campuran)',
    milestone: false,
    motto: 'KUASAI SELURUH 15 HURUF IKHFA DENGAN KETUKAN DENGUNG YANG STABIL',
    tujuan:
      'Peserta didik mampu melafalkan 4 huruf Ikhfa tersisa (ف، ت، ض، ظ) dan mempraktikkan seluruh 15 huruf Ikhfa dalam latihan campuran ayat.',
    ringkasan:
      'Lanjutan 4 huruf tersisa (ف، ت، ض، ظ) beserta 8 baris latihan campuran hukum Ikhfa dalam potongan ayat.',
    contohBacaan: 'أَنْفُسَهُمْ • كُنْتُمْ • مَنْضُودٍ • يَنْظُرُونَ',
    panduanMuallim:
      'Perhatikan perbedaan Ikhfa tebal (saat bertemu ص، ض، ط، ظ، ق) dan Ikhfa tipis pada huruf lainnya.'
  },
  {
    id: 9,
    juz: 2,
    tahap: 'Tahap 1 • Kaidah Nun & Mim Sukun',
    pertemuanMulai: 33,
    pertemuanSelesai: 36,
    jumlahPertemuan: 4,
    halaman: 'Hal. 9',
    judul: '3 Hukum Bacaan Mim Sukun (مْ)',
    milestone: false,
    motto: 'MIM SUKUN BERDENGUNG HANYA KETIKA BERTEMU MIM DAN BA',
    tujuan:
      'Peserta didik mampu membedakan 3 hukum Mim sukun: Idzhar Syafawi (jelas), Ikhfa Syafawi (bertemu ب), dan Idgham Miimi (bertemu م).',
    ringkasan:
      'Idzhar Syafawi (dibaca jelas), Ikhfa Syafawi (bertemu ب berdengung 2 harokat), Idgham Miimi (bertemu م berdengung 2 harokat), plus 8 baris latihan.',
    contohBacaan: 'أَنْعَمْتَ (Idzhar Syafawi) • هُمْ بِمُؤْمِنِينَ (Ikhfa Syafawi) • لَكُمْ مَا (Idgham Miimi)',
    panduanMuallim:
      'Tekankan agar bibir tertutup rapat dan cepat saat membaca Idzhar Syafawi terutama ketika Mim sukun bertemu huruf Wau (و) dan Fa (ف).'
  },
  {
    id: 10,
    juz: 2,
    tahap: 'Tahap 1 • Kaidah Nun & Mim Sukun',
    pertemuanMulai: 37,
    pertemuanSelesai: 40,
    jumlahPertemuan: 4,
    halaman: 'Hal. 10',
    judul: 'Latihan Perbandingan Mim Sukun',
    milestone: false,
    motto: 'LATIH KETELITIAN MEMBEDAKAN IDZHAR SYAFAWI, IKHFA SYAFAWI, DAN IDGHAM MIIMI',
    tujuan:
      'Peserta didik mampu melafalkan perbandingan berpasangan antara Ikhfa Syafawi dan Idgham Miimi serta contoh tambahan Idzhar Syafawi secara lancar.',
    ringkasan:
      'Berisi 10 contoh tambahan Idzhar Syafawi serta perbandingan berpasangan antara 6 contoh Ikhfa Syafawi dan 6 contoh Idgham Miimi.',
    contohBacaan: 'تَرْمِيهِمْ بِحِجَارَةٍ • عَلَيْهِمْ مُؤْصَدَةٌ • هُمْ فِيهَا خَالِدُونَ',
    panduanMuallim:
      'Minta peserta menandai mana contoh yang bertemu Ba (Ikhfa Syafawi) dan mana yang bertemu Mim (Idgham Miimi) sebelum membacanya.'
  },
  {
    id: 11,
    juz: 2,
    tahap: 'Tahap 1 • Kaidah Nun & Mim Sukun',
    pertemuanMulai: 41,
    pertemuanSelesai: 44,
    jumlahPertemuan: 4,
    halaman: 'Hal. 11',
    judul: 'Idgham Mutamatsilain (إِدْغَامُ الْمُتَمَاثِلَيْنِ)',
    milestone: false,
    motto: 'DUA HURUF SAMA BERTEMU DILEBUR MENJADI SATU BUNYI BERTASYDID',
    tujuan:
      'Peserta didik mampu memasukkan huruf sukun pertama ke huruf kedua yang sama (ب، ت، د، ذ، ع، ف، ك، ل، ه) serta memahami motivasi hadis keutamaan belajar Al-Qur\'an.',
    ringkasan:
      'Pertemuan dua huruf yang sama sehingga huruf pertama dimasukkan ke huruf kedua, disertai hadis HR. Bukhari & Muslim tentang pahala belajar Al-Qur\'an.',
    contohBacaan: 'اِضْرِبْ بِعَصَاكَ • فَمَا رَبِحَتْ تِجَارَتُهُمْ • وَقَدْ دَخَلُوا • قُلْ لَا',
    panduanMuallim:
      'Bacakan terjemahan hadis di bagian bawah halaman 11 untuk memotivasi peserta yang masih berproses melancarkan bacaan saat talaqqi.'
  },
  {
    id: 12,
    juz: 2,
    tahap: 'Tahap 1 • Kaidah Nun & Mim Sukun',
    pertemuanMulai: 45,
    pertemuanSelesai: 48,
    jumlahPertemuan: 4,
    halaman: 'Hal. 12',
    judul: 'Idgham Mutajanisain & Mutaqaribain (Evaluasi Tahap 1)',
    milestone: true,
    motto: 'HURUF PERTAMA DIANGGAP TIDAK ADA DAN LANGSUNG MASUK KE BUNYI HURUF KEDUA',
    tujuan:
      'Peserta didik mampu menerapkan Idgham Mutajanisain dan Idgham Mutaqaribain serta lulus Evaluasi Ketuntasan Tahap 1 (Hal. 1–12).',
    ringkasan:
      'Idgham Mutajanisain (ت→ط، ت→د، ط→ت، د→ت، ث→ذ، ذ→ظ) dan Idgham Mutaqaribain (ق→ك، ب→م، ل→ر) dengan kaidah huruf pertama dilebur ke huruf kedua.',
    contohBacaan: 'قَدْ تَبَيَّنَ • أَثْقَلَتْ دَعَوَا • اِرْكَبْ مَعَنَا • أَلَمْ نَخْلُقْكُمْ • قُلْ رَبِّ',
    panduanMuallim:
      'Lakukan tes simakan komprehensif Tahap 1 (Hal. 1–12) sebelum peserta melangkah ke Tahap 2.'
  },

  // -------------------- TAHAP 2: HUKUM WAQOF, MUQOTHO'AH & TASYDID (HAL. 13–26) --------------------
  {
    id: 13,
    juz: 2,
    tahap: 'Tahap 2 • Waqof, Muqotho\'ah & Tasydid',
    pertemuanMulai: 49,
    pertemuanSelesai: 52,
    jumlahPertemuan: 4,
    halaman: 'Hal. 13',
    judul: "Mad 'Aridh Lissukun",
    milestone: false,
    motto: 'PANJANGKAN MAD DI AKHIR AYAT 6 HAROKAT DENGAN SUARA MANTAP',
    tujuan:
      "Peserta didik mampu melafalkan Mad 'Aridh Lissukun sepanjang 6 harokat ketika berhenti (waqof) di akhir ayat, khususnya pada QS. Al-Fatihah.",
    ringkasan:
      'Penjelasan waqof di akhir ayat saat Mad Thobi\'i bertemu huruf yang disukunkan karena berhenti, dibaca panjang 6 harokat. Latihan menggunakan QS. Al-Fatihah.',
    contohBacaan: 'الْعَالَمِينَ ← الْعَالَمِينْ • الرَّحِيمِ ← الرَّحِيمْ • الْمُفْلِحُونَ ← الْمُفْلِحُونْ',
    panduanMuallim:
      'Gunakan ayunan tangan 6 ketukan teratur pada setiap akhir ayat Surat Al-Fatihah agar bacaan serempak dan stabil.'
  },
  {
    id: 14,
    juz: 2,
    tahap: 'Tahap 2 • Waqof, Muqotho\'ah & Tasydid',
    pertemuanMulai: 53,
    pertemuanSelesai: 56,
    jumlahPertemuan: 4,
    halaman: 'Hal. 14',
    judul: "Mad 'Iwad",
    milestone: false,
    motto: 'TANWIN FATHAH DI AKHIR AYAT BERUBAH MENJADI FATHAH PANJANG 2 HAROKAT',
    tujuan:
      "Peserta didik mampu mengubah bunyi tanwin fathah menjadi fathah panjang 2 harokat saat waqof (Mad 'Iwad) dengan tepat.",
    ringkasan:
      'Tanwin fathah di akhir ayat (waqof) diubah menjadi fathah dan dibaca panjang 2 harokat, dilengkapi 7 contoh perubahan dan latihan QS. Al-Fath: 1–3.',
    contohBacaan: 'تَوَّابًا ← تَوَّابَا • بِنَاءً ← بِنَاءَا • فَتْحًا مُبِينًا ← فَتْحًا مُبِينَا',
    panduanMuallim:
      'Ingatkan peserta: bunyi "-an" hilang saat berhenti dan diganti "-aa" panjang 2 ketukan, kecuali pada huruf Ta Marbuthoh (ة).'
  },
  {
    id: 15,
    juz: 2,
    tahap: 'Tahap 2 • Waqof, Muqotho\'ah & Tasydid',
    pertemuanMulai: 57,
    pertemuanSelesai: 60,
    jumlahPertemuan: 4,
    halaman: 'Hal. 15',
    judul: "Mad Layyin vs. Mad 'Aridh Lissukun",
    milestone: false,
    motto: 'BANDINGKAN BUNYI LEMBUT MAD LAYYIN DAN MAD ARIDH LISSUKUN SAAT WAQOF',
    tujuan:
      "Peserta didik mampu membedakan struktur Mad Layyin (QS. Quraisy) dan Mad 'Aridh Lissukun (QS. Al-'Adiyat: 6–11) serta melafalkannya 6 harokat saat waqof.",
    ringkasan:
      "Mad Layyin (الْبَيْتِ، خَوْفٍ — QS. Quraisy) vs. Mad 'Aridh Lissukun (لَكَنُودٌ، لَشَهِيدٌ — QS. Al-'Adiyat: 6–11), masing-masing dibaca panjang 6 harokat.",
    contohBacaan: 'الْبَيْتِ • خَوْفٍ • وَالصَّيْفِ (Mad Layyin) | لَكَنُودٌ • لَشَهِيدٌ (Mad Aridh)',
    panduanMuallim:
      'Bimbing peserta menjawab latihan perbandingan di bagian bawah halaman 15 agar memahami perbedaan harokat sebelum huruf mad/layyin.'
  },
  {
    id: 16,
    juz: 2,
    tahap: 'Tahap 2 • Waqof, Muqotho\'ah & Tasydid',
    pertemuanMulai: 61,
    pertemuanSelesai: 64,
    jumlahPertemuan: 4,
    halaman: 'Hal. 16',
    judul: 'Doa Qunut (دُعَاءُ الْقُنُوتِ)',
    milestone: false,
    motto: 'PERHATIKAN AKHIR KALIMAT LAYYIN PADA DOA QUNUT AGAR TIDAK TERPANJANGKAN',
    tujuan:
      'Peserta didik mampu membaca dan menghafal Doa Qunut dengan ketepatan panjang-pendek akhir kalimat berpola Layyin (هَدَيْتَ، عَافَيْتَ، قَضَيْتَ).',
    ringkasan:
      'Latihan khusus memperhatikan akhir kalimat yang bukan Mad Thobi\'i (pola bunyi Layyin) dengan anjuran dibaca berulang hingga lancar dan hafal.',
    contohBacaan: 'اَللّٰهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ • وَعَافِنِي فِيمَنْ عَافَيْتَ • وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ',
    panduanMuallim:
      'Latih per penggalan kalimat secara klasikal dan berpasangan hingga peserta hafal di luar kepala dengan makhroj fasih.'
  },
  {
    id: 17,
    juz: 2,
    tahap: 'Tahap 2 • Waqof, Muqotho\'ah & Tasydid',
    pertemuanMulai: 65,
    pertemuanSelesai: 68,
    jumlahPertemuan: 4,
    halaman: 'Hal. 17',
    judul: 'Waqof Pendek & Pantulan Qolqolah',
    milestone: false,
    motto: 'JANGAN MEMANJANGKAN AKHIR AYAT YANG TIDAK ADA HURUF MAD',
    tujuan:
      'Peserta didik mampu menghentikan bacaan secara pendek pada akhir ayat non-mad serta memantulkan huruf Qolqolah (أَحَدٌ، الْفَلَقِ) dengan tegas.',
    ringkasan:
      'Huruf terakhir yang disukunkan dibaca pendek karena tidak didahului huruf mad, disertai pantulan Qolqolah pada QS. Al-Ikhlas dan QS. Al-Falaq.',
    contohBacaan: 'قُلْ هُوَ اللّٰهُ أَحَدْ • اللّٰهُ الصَّمَدْ • بِرَبِّ الْفَلَقْ • إِذَا وَقَبْ',
    panduanMuallim:
      'Koreksi kebiasaan menyeret bunyi "ahaaad" menjadi panjang; pastikan "ha" tetap pendek 1 ketukan lalu langsung memantul pada huruf Dal.'
  },
  {
    id: 18,
    juz: 2,
    tahap: 'Tahap 2 • Waqof, Muqotho\'ah & Tasydid',
    pertemuanMulai: 69,
    pertemuanSelesai: 72,
    jumlahPertemuan: 4,
    halaman: 'Hal. 18',
    judul: 'Waqof Sukun Tipis (Tidak Dihentakkan)',
    milestone: false,
    motto: 'SUKUNKAN AKHIR AYAT NON-QOLQOLAH SECARA TIPIS TANPA PANTULAN',
    tujuan:
      'Peserta didik mampu mewaqofkan huruf-huruf sukun di akhir ayat secara tipis dan bersih tanpa pantulan Qolqolah pada QS. Al-Qadr.',
    ringkasan:
      'Contoh akhir ayat yang disukunkan dan dibaca tipis tanpa hentakan keras, dilanjutkan latihan QS. Al-Qadr.',
    contohBacaan: 'وَالْفَجْرْ • وَلَيَالٍ عَشْرْ • لَيْلَةِ الْقَدْرْ • مَطْلَعِ الْفَجْرْ',
    panduanMuallim:
      'Latih peserta menahan posisi lidah saat berhenti pada huruf Ra, Ain, Ha, dan Lam agar tidak terdengar suara pantulan tambahan.'
  },
  {
    id: 19,
    juz: 2,
    tahap: 'Tahap 2 • Waqof, Muqotho\'ah & Tasydid',
    pertemuanMulai: 73,
    pertemuanSelesai: 76,
    jumlahPertemuan: 4,
    halaman: 'Hal. 19',
    judul: 'Ta Marbuthoh (ة → هْ) & Ro Bertasydid di Akhir Ayat',
    milestone: true,
    motto: 'TA MARBUTHOH BERUBAH MENJADI HA SUKUN SAAT BERHENTI DI AKHIR AYAT',
    tujuan:
      'Peserta didik mampu mengubah bunyi Ta Marbuthoh menjadi Ha sukun saat waqof serta menahan Ro bertasydid 1 harokat pada QS. Al-Qiyamah: 1–12.',
    ringkasan:
      'Penjelasan perubahan Ta Marbuthoh menjadi Ha sukun saat waqof, bacaan waqof pendek tanpa mad, serta Ro bertasydid di akhir ayat.',
    contohBacaan: 'الْقِيَامَةُ ← الْقِيَامَهْ • اللَّوَّامَةِ ← اللَّوَّامَهْ • الْمُسْتَقَرُّ ← الْمُسْتَقَرّْ',
    panduanMuallim:
      'Halaman ini menjadi titik evaluasi penguasaan seluruh kaidah waqof dasar (Hal. 13–19).'
  },
  {
    id: 20,
    juz: 2,
    tahap: 'Tahap 2 • Waqof, Muqotho\'ah & Tasydid',
    pertemuanMulai: 77,
    pertemuanSelesai: 80,
    jumlahPertemuan: 4,
    halaman: 'Hal. 20',
    judul: "14 Huruf Muqotho'ah (Pembuka Surat)",
    milestone: false,
    motto: 'KENALI NAMA HURUF DAN PANJANG HAROKAT PADA SETIAP PEMBUKA SURAT',
    tujuan:
      'Peserta didik mampu mengenali 14 huruf Muqotho\'ah di 29 awal surat beserta rincian ketukan harokat pada setiap polanya.',
    ringkasan:
      'Daftar 14 huruf (ا ح ر س ص ط ع ق ك ل م ن ه ي) di 29 awal surat beserta rincian harokat tiap pola: الم (1-6-6), طه (2-2), يس (2-6), كهيعص (6-2-2-6-6).',
    contohBacaan: 'الٓمٓ • الٓمٓصٓ • الٓر • طٰهٰ • يٰسٓ • كٓهٰيٰعٓصٓ • حٰمٓ عٓسٓقٓ',
    panduanMuallim:
      'Ingatkan peserta bahwa huruf Muqotho\'ah dibaca sesuai nama huruf aslinya (Alif - Laaam - Miiim), bukan dibaca berharakat biasa.'
  },
  {
    id: 21,
    juz: 2,
    tahap: 'Tahap 2 • Waqof, Muqotho\'ah & Tasydid',
    pertemuanMulai: 81,
    pertemuanSelesai: 84,
    jumlahPertemuan: 4,
    halaman: 'Hal. 21',
    judul: "Latihan Huruf Muqotho'ah",
    milestone: false,
    motto: 'BACALAH DENGAN SUARA KERAS TANPA MALU ATAU TAKUT SALAH',
    tujuan:
      'Peserta didik mampu melafalkan rangkaian pembuka surat Yasin, Asy-Syura, An-Naml, Maryam, Qaf, Shad, dan Al-Qalam dengan suara lantang dan durasi mad tepat.',
    ringkasan:
      'Anjuran membaca dengan suara keras tanpa malu atau takut salah, disertai latihan awal surat-surat pembuka Muqotho\'ah.',
    contohBacaan: 'يٰسٓ وَالْقُرْآنِ الْحَكِيمِ • طٰسٓمٓ • قٓ وَالْقُرْآنِ الْمَجِيدِ • نٓ وَالْقَلَمِ',
    panduanMuallim:
      'Berikan contoh pelafalan كهيعص (Kaaaf - Haa - Yaa - \'Aiiin - Shooood) secara bertahap per huruf sebelum digabung.'
  },
  {
    id: 22,
    juz: 2,
    tahap: 'Tahap 2 • Waqof, Muqotho\'ah & Tasydid',
    pertemuanMulai: 85,
    pertemuanSelesai: 88,
    jumlahPertemuan: 4,
    halaman: 'Hal. 22',
    judul: 'Tasydid (Syiddah) & Makhraj (Bagian 1)',
    milestone: false,
    motto: 'TEKAN HURUF BERTASYDID SESUAI SIFAT BUNYINYA: DENGUNG, PANTUL, ATAU HEMBUS',
    tujuan:
      'Peserta didik mampu mempraktikkan penekanan huruf bertasydid berdasarkan kelompok sifat Ghunnah (م، ن), Qolqolah (ق، ط، ب، ج، د), dan berhembus halus (ت، ث، ح).',
    ringkasan:
      'Pengelompokan sifat bunyi huruf bertasydid/sukun: Berdengung merdu (م، ن), Memantul Qolqolah (ق، ط، ب، ج، د), dan Berhembus halus (ت، ث، ح).',
    contohBacaan: 'اِنَّ - ثُمَّ • حَقٌّ - اَطَّلَعَ - تَبَّ • حَتَّى - بَثَّ - شُحَّ',
    panduanMuallim:
      'Minta peserta merasakan aliran udara lembut (hams) saat melafalkan huruf ت، ث، ح bertasydid.'
  },
  {
    id: 23,
    juz: 2,
    tahap: 'Tahap 2 • Waqof, Muqotho\'ah & Tasydid',
    pertemuanMulai: 89,
    pertemuanSelesai: 92,
    jumlahPertemuan: 4,
    halaman: 'Hal. 23',
    judul: 'Tasydid & Makhraj (Bagian 2 — 14 Huruf)',
    milestone: false,
    motto: 'JAGA KEBERSIHAN MAKHRAJ SETIAP HURUF BERTASYDID DENGAN SUARA JELAS',
    tujuan:
      'Peserta didik mampu melafalkan 14 huruf bertasydid berhembus halus (خ، ذ، ر، ز، س، ش، ص، ظ، ع، غ، ف، ك، ل، ه) dengan makhroj yang tepat.',
    ringkasan:
      'Lanjutan latihan kategori 3 untuk 14 huruf: خ، ذ، ر، ز، س، ش، ص، ظ، ع، غ، ف، ك، ل، dan ه.',
    contohBacaan: 'سَخَّرَ • كَذَّبَ • حُرِّمَتْ • نَزَّلَ • مَسَّ • بَشَّرَ • اَللّٰهُ',
    panduanMuallim:
      'Perhatikan huruf Ra bertasydid agar getaran lidah (takrir) terkendali dan tidak berulang secara berlebihan.'
  },
  {
    id: 24,
    juz: 2,
    tahap: 'Tahap 2 • Waqof, Muqotho\'ah & Tasydid',
    pertemuanMulai: 93,
    pertemuanSelesai: 96,
    jumlahPertemuan: 4,
    halaman: 'Hal. 24',
    judul: 'Tasydid & Makhraj (Bagian 3) & Doa Orang Tua',
    milestone: false,
    motto: 'ULANGI BACAAN MINIMAL 3 KALI AGAR LISAN TERBIASA FASIH',
    tujuan:
      'Peserta didik mampu melafalkan huruf tidak berhembus (ء، ض) dan huruf halus Layyin (و، ي) saat bertasydid serta membaca doa untuk kedua orang tua.',
    ringkasan:
      'Kategori 4 tidak berhembus (ء، ض) dan Kategori 5 halus Layyin (و، ي). Ditutup latihan doa untuk kedua orang tua dan anjuran mengulang bacaan minimal 3 kali.',
    contohBacaan: 'رَبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
    panduanMuallim:
      'Ajak peserta membaca doa kedua orang tua bersama-sama dengan penuh penghayatan di akhir sesi.'
  },
  {
    id: 25,
    juz: 2,
    tahap: 'Tahap 2 • Waqof, Muqotho\'ah & Tasydid',
    pertemuanMulai: 97,
    pertemuanSelesai: 100,
    jumlahPertemuan: 4,
    halaman: 'Hal. 25',
    judul: 'Tanda Waqof dalam Al-Qur\'an',
    milestone: false,
    motto: 'PATUHI RAMBU-RAMBU TANDA WAQOF AGAR MAKNA AYAT TETAP TERJAGA',
    tujuan:
      'Peserta didik mampu mengenali dan mematuhi 5 tanda waqof utama (لا، ج، صلے، قلی، م) dalam bacaan QS. At-Tin lengkap.',
    ringkasan:
      'Pengenalan 5 tanda berhenti: لا (tidak boleh berhenti), ج (boleh berhenti/sambung), صلے (disambung lebih utama), قلی (berhenti lebih utama), dan م (harus berhenti).',
    contohBacaan: 'وَالتِّينِ وَالزَّيْتُونِ • وَطُورِ سِينِينَ • وَهٰذَا الْبَلَدِ الْأَمِينِ (QS. At-Tin)',
    panduanMuallim:
      'Latih pengulangan ibtida (memulai kembali bacaan) apabila peserta terpaksa berhenti pada tanda لا karena kehabisan napas.'
  },
  {
    id: 26,
    juz: 2,
    tahap: 'Tahap 2 • Waqof, Muqotho\'ah & Tasydid',
    pertemuanMulai: 101,
    pertemuanSelesai: 104,
    jumlahPertemuan: 4,
    halaman: 'Hal. 26',
    judul: 'Tanda Waqof Muroqobah (Evaluasi Tahap 2)',
    milestone: true,
    motto: 'BERHENTI DI SALAH SATU TANDA TITIK TIGA — JANGAN BERHENTI DI KEDUANYA',
    tujuan:
      'Peserta didik mampu menerapkan kaidah Waqof Muroqobah (titik tiga) serta lulus Evaluasi Ketuntasan Tahap 2 (Hal. 13–26).',
    ringkasan:
      'Kaidah berhenti di salah satu dari dua tanda titik tiga (contoh pada QS. Al-Baqarah: 2). Latihan: QS. Al-Baqarah: 1–5.',
    contohBacaan: 'ذٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِلْمُتَّقِينَ',
    panduanMuallim:
      'Lakukan tes talaqqi evaluasi Tahap 2 (Hal. 13–26) sebelum peserta melanjutkan ke Tahap 3.'
  },

  // -------------------- TAHAP 3: GHORIB, QOLQOLAH, RO & HUKUM MAD (HAL. 27–39) --------------------
  {
    id: 27,
    juz: 2,
    tahap: 'Tahap 3 • Ghorib, Qolqolah, Ro & Mad',
    pertemuanMulai: 105,
    pertemuanSelesai: 108,
    jumlahPertemuan: 4,
    halaman: 'Hal. 27',
    judul: 'Bacaan Ayat-Ayat Ghoribah (6 Bacaan Khusus)',
    milestone: false,
    motto: 'BACAAN GHORIB WAJIB DISIMAK DAN DICONTOHKAN LANGSUNG OLEH MU\'ALLIM',
    tujuan:
      'Peserta didik mampu melafalkan 6 bacaan khusus (Imalah, Isymam, Naql, Tashil, Saktah, dan Badal) sesuai talqin langsung dari Mu\'allim.',
    ringkasan:
      'Pengenalan 6 bacaan khusus: Imalah (مَجْرِيهَا), Isymam (لَا تَأْمَنَّا), Naql (بِئْسَ الِاسْمُ), Tashil (أَأَعْجَمِيٌّ), Saktah (4 tempat), dan Badal (فِي السَّمَاوَاتِ ۖ ائْتُونِي).',
    contohBacaan: 'مَجْرِيهَا (Imalah) • لَا تَأْمَنَّا (Isymam) • بِئْسَ الِاسْمُ (Naql) • أَأَعْجَمِيٌّ (Tashil)',
    panduanMuallim:
      'Demonstrasikan gerak bibir Isymam dan jeda tanpa napas pada Saktah secara jelas dan berulang.'
  },
  {
    id: 28,
    juz: 2,
    tahap: 'Tahap 3 • Ghorib, Qolqolah, Ro & Mad',
    pertemuanMulai: 109,
    pertemuanSelesai: 112,
    jumlahPertemuan: 4,
    halaman: 'Hal. 28',
    judul: 'Badal Shod menjadi Sin & Kata "Ana" (أَنَا)',
    milestone: false,
    motto: 'KENALI 4 TEMPAT KHUSUS HURUF SHOD DAN BACA PENDEK KATA ANA',
    tujuan:
      'Peserta didik mampu membedakan pelafalan huruf Shod pada 4 ayat khusus serta membaca pendek lafadz أَنَا ketika washol.',
    ringkasan:
      '4 tempat khusus huruf Shod: وَيَبْصُطُ (س), بَصْطَةً (س), بِمُصَيْطِرٍ (ص), dan الْمُصَيْطِرُونَ (س/ص). Kata أَنَا dibaca pendek.',
    contohBacaan: 'وَيَبْصُطُ • بَصْطَةً • بِمُصَيْطِرٍ • الْمُصَيْطِرُونَ • أَنَا نَذِيرٌ',
    panduanMuallim:
      'Tunjukkan tanda huruf Sin kecil di atas atau bawah huruf Shod pada mushaf standar Indonesia.'
  },
  {
    id: 29,
    juz: 2,
    tahap: 'Tahap 3 • Ghorib, Qolqolah, Ro & Mad',
    pertemuanMulai: 113,
    pertemuanSelesai: 116,
    jumlahPertemuan: 4,
    halaman: 'Hal. 29',
    judul: 'Nun Wiqoyah (نُونُ الْوِقَايَةِ)',
    milestone: false,
    motto: 'BELAJAR MEMBACA AL-QUR\'AN HARUS BERHADAPAN LANGSUNG DENGAN MU\'ALLIM',
    tujuan:
      'Peserta didik mampu menyambung bacaan tanwin yang bertemu Hamzah Washol dengan mengganti bunyi tanwin menjadi Nun kasrah (نِ).',
    ringkasan:
      'Apabila tanwin disambung dengan Hamzah Washol, bunyi tanwin diganti huruf Nun kasrah (نِ), disertai pengingat wajib talaqqi Mu\'allim.',
    contohBacaan: 'مُحَمَّدٍ الَّذِي ← مُحَمَّدِنِ الَّذِي • أَحَدٌ اللَّهُ ← أَحَدُنِ اللَّهُ',
    panduanMuallim:
      'Latih contoh populer QS. Al-Ikhlas ayat 1–2 jika dibaca washol: Qul huwalloohu ahadunillaahush-shomad.'
  },
  {
    id: 30,
    juz: 2,
    tahap: 'Tahap 3 • Ghorib, Qolqolah, Ro & Mad',
    pertemuanMulai: 117,
    pertemuanSelesai: 120,
    jumlahPertemuan: 4,
    halaman: 'Hal. 30',
    judul: 'Hamzah Washol & Tulisan Panjang Dibaca Pendek',
    milestone: false,
    motto: 'TELITI HURUF BERHAROKAT BULAT KECIL (SHIFIR) YANG TETAP DIBACA PENDEK',
    tujuan:
      'Peserta didik mampu melafalkan Hamzah Washol di awal/tengah kalimat serta membaca pendek kata-kata bertanda shifir.',
    ringkasan:
      'Hamzah Washol di awal kalimat dibaca jelas, di tengah tidak dibaca. Tulisan panjang dibaca pendek: أَنَا، لٰكِنَّا، ثَمُودَا، مِائَةُ، قَوَارِيرَا.',
    contohBacaan: 'اِسْتَغْفِرِ اللَّهَ - وَاسْتَغْفِرِ اللَّهَ • لٰكِنَّا • مِائَةُ • قَوَارِيرَا',
    panduanMuallim:
      'Minta peserta menandai bulat kecil (shifir) di atas Alif/Ya sebagai pengingat bahwa huruf tersebut tidak dipanjangkan.'
  },
  {
    id: 31,
    juz: 2,
    tahap: 'Tahap 3 • Ghorib, Qolqolah, Ro & Mad',
    pertemuanMulai: 121,
    pertemuanSelesai: 124,
    jumlahPertemuan: 4,
    halaman: 'Hal. 31',
    judul: 'Qolqolah Shughro & Qolqolah Kubro',
    milestone: false,
    motto: 'BEDAKAN PANTULAN TIPIS DI TENGAH KATA DAN PANTULAN TEBAL DI AKHIR WAQOF',
    tujuan:
      'Peserta didik mampu membedakan Qolqolah Shughro (sukun asli) dan Qolqolah Kubro (sukun karena waqof) dalam bacaan QS. Al-Insyirah.',
    ringkasan:
      'Pembedaan Qolqolah Shughro (tipis, sukun asli) dengan Qolqolah Kubro (tebal, bukan sukun asli/waqof). Latihan: QS. Al-Insyirah lengkap.',
    contohBacaan: 'أَطْعَمَهُمْ • نَشْرَحْ • يَجْعَلْ (Shughro) | خَلَقْ • أَحَدْ • الْحَطَبْ (Kubro)',
    panduanMuallim:
      'Latih kelancaran aliran bacaan pada Qolqolah Shughro agar langsung menyambung ke huruf berikutnya tanpa jeda berhenti.'
  },
  {
    id: 32,
    juz: 2,
    tahap: 'Tahap 3 • Ghorib, Qolqolah, Ro & Mad',
    pertemuanMulai: 125,
    pertemuanSelesai: 128,
    jumlahPertemuan: 4,
    halaman: 'Hal. 32',
    judul: 'Hukum Huruf Ro (Tafkhim & Tarqiq)',
    milestone: false,
    motto: 'TEBALKAN RO BERHAROKAT FATHAH/DHOMMAH DAN TIPISKAN RO BERHAROKAT KASROH',
    tujuan:
      'Peserta didik mampu membedakan bacaan Ro tebal (Tafkhim) dan Ro tipis (Tarqiq) dalam potongan ayat serta bacaan tartil QS. Saba\': 36–37.',
    ringkasan:
      'Ro dibaca tebal (Tafkhim) saat رَ، رُ atau sukun didahului fathah/dhammah, dan dibaca tipis (Tarqiq) saat رِ atau sukun didahului kasrah.',
    contohBacaan: 'رَبَّنَا • رُزِقْنَا • أَرْسَلْنَا (Tafkhim) | رِزْقًا • فِرْعَوْنَ • مِرْيَةٍ (Tarqiq)',
    panduanMuallim:
      'Arahkan posisi rahang rileks dan sedikit senyum saat melafalkan Ro Tarqiq (رِ / إِرْ) agar bunyinya bersih dan tipis.'
  },
  {
    id: 33,
    juz: 2,
    tahap: 'Tahap 3 • Ghorib, Qolqolah, Ro & Mad',
    pertemuanMulai: 129,
    pertemuanSelesai: 132,
    jumlahPertemuan: 4,
    halaman: 'Hal. 33',
    judul: 'Latihan Tartil & Merdu (Evaluasi Ghorib, Ro & Qolqolah)',
    milestone: true,
    motto: 'BACALAH DENGAN TARTIL, TENANG, DAN PERHATIKAN SETIAP HUKUM TAJWID',
    tujuan:
      'Peserta didik mampu membaca ayat panjang QS. Al-Ahzab: 35 secara tartil dan merdu sebagai evaluasi ketuntasan Hal. 27–33.',
    ringkasan:
      'Teks QS. Al-Ahzab: 35 beserta latihan mengidentifikasi hukum bacaan yang terdapat di dalamnya.',
    contohBacaan: 'إِنَّ الْمُسْلِمِينَ وَالْمُسْلِمَاتِ وَالْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ... (QS. Al-Ahzab: 35)',
    panduanMuallim:
      'Gunakan ayat ini untuk menilai kestabilan napas, tempo tartil, dan ketepatan hukum bacaan yang dipelajari pada Hal. 27–33.'
  },
  {
    id: 34,
    juz: 2,
    tahap: 'Tahap 3 • Ghorib, Qolqolah, Ro & Mad',
    pertemuanMulai: 133,
    pertemuanSelesai: 136,
    jumlahPertemuan: 4,
    halaman: 'Hal. 34',
    judul: 'Mad Wajib Muttashil',
    milestone: false,
    motto: 'MAD BERTEMU HAMZAH DALAM SATU KATA DIBACA PANJANG 6 HAROKAT',
    tujuan:
      'Peserta didik mampu mengidentifikasi dan membaca Mad Wajib Muttashil sepanjang 6 harokat pada 12 contoh ayat.',
    ringkasan:
      'Mad bertemu Hamzah dalam satu lafadz, dalam buku ini dibaca panjang 6 harokat, dilengkapi 12 contoh ayat.',
    contohBacaan: 'جَآءَ • سَوَآءٌ • دُعَآءً • هَنِيٓئًا • لِلْمَلَآئِكَةِ • السَّمَآءِ',
    panduanMuallim:
      'Tekankan bahwa tanda layar (~) di atas huruf mad yang diikuti Hamzah dalam satu kata wajib dipanjangkan 6 ketukan.'
  },
  {
    id: 35,
    juz: 2,
    tahap: 'Tahap 3 • Ghorib, Qolqolah, Ro & Mad',
    pertemuanMulai: 137,
    pertemuanSelesai: 140,
    jumlahPertemuan: 4,
    halaman: 'Hal. 35',
    judul: 'Mad Jaiz Munfashil',
    milestone: false,
    motto: 'MAD BERTEMU HAMZAH DI KATA BERIKUTNYA DIBACA PANJANG 5 HAROKAT',
    tujuan:
      'Peserta didik mampu membedakan Mad Jaiz Munfashil (5 harokat, terpisah dua kata) dengan Mad Wajib Muttashil (6 harokat, satu kata).',
    ringkasan:
      'Mad bertemu Hamzah dalam dua kalimat, dibaca panjang 5 harokat, dilengkapi 11 contoh ayat.',
    contohBacaan: 'وَلَآ أَنْتُمْ • بِمَآ أُنْزِلَ • إِلَّآ أَنْفُسَهُمْ • قَالُوٓا إِنَّمَا',
    panduanMuallim:
      'Latih peserta membedakan posisi Hamzah: jika Hamzah berada di awal kata berikutnya, maka hukumnya Mad Jaiz Munfashil.'
  },
  {
    id: 36,
    juz: 2,
    tahap: 'Tahap 3 • Ghorib, Qolqolah, Ro & Mad',
    pertemuanMulai: 141,
    pertemuanSelesai: 144,
    jumlahPertemuan: 4,
    halaman: 'Hal. 36',
    judul: 'Mad Lazim Mutsaqqol Kilmi',
    milestone: false,
    motto: 'PANJANGKAN 6 HAROKAT LALU HENTAKKAN HALUS PADA HURUF BERTASYDID',
    tujuan:
      'Peserta didik mampu melafalkan Mad Lazim Mutsaqqol Kilmi sepanjang 6 harokat diikuti penekanan tasydid 1 harokat secara tepat.',
    ringkasan:
      'Mad Thobi\'i bertemu tasydid, dibaca panjang 6 harokat lalu huruf bertasydid dihentakkan halus. Membedah kata وَلَا الضَّالِّينَ per segmen.',
    contohBacaan: 'وَلَا الضَّآلِّينَ • أَتُحَآجُّونَنَا • حَآجَّ • بِضَآرِّينَ • الْحَآقَّةُ',
    panduanMuallim:
      'Latih pembedahan kata وَلَا الضَّالِّينَ per potongan sesuai panduan di halaman 36 agar tidak terburu-buru menekan huruf Lam bertasydid.'
  },
  {
    id: 37,
    juz: 2,
    tahap: 'Tahap 3 • Ghorib, Qolqolah, Ro & Mad',
    pertemuanMulai: 145,
    pertemuanSelesai: 147,
    jumlahPertemuan: 3,
    halaman: 'Hal. 37',
    judul: 'Tanda Panjang & Penerapan Mad (QS. An-Nasr & Al-Kafirun)',
    milestone: false,
    motto: 'BEDAKAN MAD THOBI\'I 2 HAROKAT DAN MAD BERTANDA LAYAR LEBIH DARI 2 HAROKAT',
    tujuan:
      'Peserta didik mampu membedakan panjang Mad Thobi\'i, Mad Wajib Muttashil, Mad Jaiz Munfashil, dan Alif pendek أَنَا dalam QS. An-Nasr dan QS. Al-Kafirun.',
    ringkasan:
      'Penjelasan tanda baca layar/bendera dengan bedah tajwid pada QS. An-Nasr dan QS. Al-Kafirun.',
    contohBacaan: 'إِذَا جَآءَ نَصْرُ اللّٰهِ وَالْفَتْحُ • قُلْ يَآ أَيُّهَا الْكَافِرُونَ',
    panduanMuallim:
      'Minta peserta menyebutkan hukum mad pada setiap tanda layar yang muncul di QS. An-Nasr dan QS. Al-Kafirun.'
  },
  {
    id: 38,
    juz: 2,
    tahap: 'Tahap 3 • Ghorib, Qolqolah, Ro & Mad',
    pertemuanMulai: 148,
    pertemuanSelesai: 151,
    jumlahPertemuan: 4,
    halaman: 'Hal. 38',
    judul: 'Mad Shilah Qoshiroh & Shilah Thowilah (Ayat Kursi)',
    milestone: false,
    motto: 'PERHATIKAN KATA GANTI HU/HI SAAT BERTEMU HAMZAH DAN NON-HAMZAH',
    tujuan:
      'Peserta didik mampu membedakan Mad Shilah Qoshiroh (2 harokat) dan Mad Shilah Thowilah (5 harokat) dalam bacaan Ayat Kursi (QS. Al-Baqarah: 255).',
    ringkasan:
      'Penerapan Shilah Qoshiroh (2 harokat) dan Shilah Thowilah (5 harokat) disertai teks lengkap Ayat Kursi (QS. Al-Baqarah: 255).',
    contohBacaan: 'لَهُ مَا فِي السَّمَاوَاتِ (Qoshiroh) | عِنْدَهُ إِلَّا بِإِذْنِهِ (Thowilah)',
    panduanMuallim:
      'Tunjukkan tanda dhommah terbalik/kasroh tegak pada kata ganti (هـ) serta tanda layar di atasnya jika bertemu Hamzah.'
  },
  {
    id: 39,
    juz: 2,
    tahap: 'Tahap 3 • Ghorib, Qolqolah, Ro & Mad',
    pertemuanMulai: 152,
    pertemuanSelesai: 154,
    jumlahPertemuan: 3,
    halaman: 'Hal. 39',
    judul: 'Mad Farqi (Evaluasi Tahap 3)',
    milestone: true,
    motto: 'MAD FARQI HANYA TERDAPAT PADA 4 AYAT KHUSUS DI DALAM AL-QUR\'AN',
    tujuan:
      'Peserta didik mampu melafalkan Mad Farqi (2–6 harokat) pada 4 tempat khusus dalam Al-Qur\'an serta lulus Evaluasi Ketuntasan Tahap 3 (Hal. 27–39).',
    ringkasan:
      'Dibaca panjang 2–6 harokat dan terdapat pada 4 ayat di dalam Al-Qur\'an: الذَّكَرَيْنِ (QS. 6:143 & 144) serta آللَّهُ (QS. 10:59 & 27:59).',
    contohBacaan: 'قُلْ آللّٰهُ أَذِنَ لَكُمْ • قُلْ آلذَّكَرَيْنِ حَرَّمَ أَمِ الْأُنْثَيَيْنِ',
    panduanMuallim:
      'Lakukan evaluasi talaqqi seluruh hukum Mad dan Ghorib (Hal. 27–39) sebelum memasuki Tahap 4.'
  },

  // -------------------- TAHAP 4: APLIKASI TARTIL, DOA & MUNAQOSYAH (HAL. 40–48) --------------------
  {
    id: 40,
    juz: 2,
    tahap: 'Tahap 4 • Aplikasi Tartil & Munaqosyah',
    pertemuanMulai: 155,
    pertemuanSelesai: 157,
    jumlahPertemuan: 3,
    halaman: 'Hal. 40',
    judul: '7 Ayat Penguat Hati (Bagian 1 — 6 Ayat Pertama)',
    milestone: false,
    motto: 'BACALAH AYAT-AYAT PENGUAT TAUHID DENGAN TARTIL DAN PENGHAYATAN',
    tujuan:
      'Peserta didik mampu membaca 6 ayat pertama dari 7 ayat pilihan (QS. At-Taubah: 51, Yunus: 107, Hud: 6, Hud: 56, Al-\'Ankabut: 60, dan Fatir: 2) secara tartil dan fasih.',
    ringkasan:
      'Latihan membaca tartil 6 ayat pertama dari 7 ayat pilihan sebagai penguatan tauhid dan tawakal.',
    contohBacaan: 'قُلْ لَنْ يُصِيبَنَا إِلَّا مَا كَتَبَ اللّٰهُ لَنَا هُوَ مَوْلَانَا... (QS. At-Taubah: 51)',
    panduanMuallim:
      'Fokus pada penerapan gabungan seluruh hukum tajwid (Nun sukun, Mim sukun, Mad, dan Waqof) dalam rangkaian ayat utuh.'
  },
  {
    id: 41,
    juz: 2,
    tahap: 'Tahap 4 • Aplikasi Tartil & Munaqosyah',
    pertemuanMulai: 158,
    pertemuanSelesai: 161,
    jumlahPertemuan: 4,
    halaman: 'Hal. 41',
    judul: '7 Ayat Penguat Hati (Bagian 2) & Sayyidul Istighfar',
    milestone: false,
    motto: 'BIASAKAN MEMBACA SAYYIDUL ISTIGHFAR DI WAKTU PAGI DAN PETANG',
    tujuan:
      'Peserta didik mampu membaca ayat ke-7 (QS. Az-Zumar: 38) serta melafalkan dan menghafal bacaan Sayyidul Istighfar dengan makhroj yang fasih.',
    ringkasan:
      'Lanjutan ayat ke-7 (QS. Az-Zumar: 38) diikuti teks lengkap bacaan Sayyidul Istighfar.',
    contohBacaan: 'اَللّٰهُمَّ أَنْتَ رَبِّي لَا إِلٰهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ...',
    panduanMuallim:
      'Bimbing peserta melafalkan penggalan panjang pada Sayyidul Istighfar dengan tempat waqof dan ibtida yang tepat.'
  },
  {
    id: 42,
    juz: 2,
    tahap: 'Tahap 4 • Aplikasi Tartil & Munaqosyah',
    pertemuanMulai: 162,
    pertemuanSelesai: 164,
    jumlahPertemuan: 3,
    halaman: 'Hal. 42',
    judul: 'Cara Membaca Doa & Adab Berdoa',
    milestone: false,
    motto: 'AWALI DOA DENGAN SHOLAWAT DAN PUJIAN KEPADA ALLAH, SERTA DOAKAN ORANG TUA',
    tujuan:
      'Peserta didik mampu mempraktikkan urutan adab berdoa yang benar dari pembuka hingga penutup serta membiasakan mendoakan kedua orang tua.',
    ringkasan:
      'Panduan urutan berdoa: membaca sholawat, basmalah dan hamdalah, memanjatkan doa hajat, lalu menutup dengan doa sapu jagat dan sholawat.',
    contohBacaan: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    panduanMuallim:
      'Tunjuk peserta secara bergiliran untuk memimpin doa majelis mengikuti urutan adab di halaman 42.'
  },
  {
    id: 43,
    juz: 2,
    tahap: 'Tahap 4 • Aplikasi Tartil & Munaqosyah',
    pertemuanMulai: 165,
    pertemuanSelesai: 168,
    jumlahPertemuan: 4,
    halaman: 'Hal. 43',
    judul: 'Doa Perbaikan Segala Urusan & Doa Keselamatan',
    milestone: false,
    motto: 'PAHAMI MAKNA DOA AGAR HATI LEBIH KHUSYUK SAAT MEMOHON KEPADA ALLAH',
    tujuan:
      'Peserta didik mampu membaca teks Arab doa perbaikan urusan agama, dunia, akhirat serta doa keselamatan dengan tartil dan memahami artinya.',
    ringkasan:
      'Teks Arab dan terjemahan doa perbaikan urusan agama, dunia, akhirat, kehidupan, serta kematian, diikuti doa keselamatan.',
    contohBacaan: 'اَللّٰهُمَّ إِنَّا نَسْأَلُكَ سَلَامَةً فِي الدِّينِ وَعَافِيَةً فِي الْجَسَدِ...',
    panduanMuallim:
      'Ajak peserta membaca teks Arab beserta terjemahannya agar terbiasa memahami isi doa yang dipanjatkan.'
  },
  {
    id: 44,
    juz: 2,
    tahap: 'Tahap 4 • Aplikasi Tartil & Munaqosyah',
    pertemuanMulai: 169,
    pertemuanSelesai: 172,
    jumlahPertemuan: 4,
    halaman: 'Hal. 44',
    judul: 'Evaluasi Tartil Ayat Panjang (QS. Al-Baqarah: 285–286)',
    milestone: true,
    motto: 'ULANGI BACAAN AMANAR-RASULU HINGGA LANCAR, TARTIL, DAN HAFAL',
    tujuan:
      'Peserta didik mampu membaca dan menghafal dua ayat terakhir Surat Al-Baqarah (QS. Al-Baqarah: 285–286) sebagai uji kelancaran ayat panjang.',
    ringkasan:
      'Teks QS. Al-Baqarah: 285–286 untuk dibaca berulang-ulang sampai lancar dan hafal.',
    contohBacaan: 'آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَبِّهِ وَالْمُؤْمِنُونَ...',
    panduanMuallim:
      'Pastikan peserta menguasai tanda-tanda waqof di tengah ayat panjang agar tidak kehabisan napas di tempat yang keliru.'
  },
  {
    id: 45,
    juz: 2,
    tahap: 'Tahap 4 • Aplikasi Tartil & Munaqosyah',
    pertemuanMulai: 173,
    pertemuanSelesai: 176,
    jumlahPertemuan: 4,
    halaman: 'Hal. 45–47',
    judul: 'Latihan Surat Utuh (QS. Al-Mulk — 30 Ayat)',
    milestone: false,
    motto: 'JAGA KONSISTENSI TAJWID, MAD, DAN WAQOF DARI AWAL HINGGA AKHIR SURAT',
    tujuan:
      'Peserta didik mampu membaca satu surat panjang secara utuh (QS. Al-Mulk, 30 Ayat) dengan tartil dan menerapkan seluruh kaidah Juz 1 & Juz 2.',
    ringkasan:
      'Teks lengkap Surat Al-Mulk (Surat ke-67, Juz 29, Makkiyah, 30 Ayat) sebagai praktik membaca surat panjang secara utuh.',
    contohBacaan: 'تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ (QS. Al-Mulk: 1–30)',
    panduanMuallim:
      'Bagi target setoran menjadi 3 tahap (Ayat 1–10 di Hal. 45, Ayat 11–20 di Hal. 46, Ayat 21–30 di Hal. 47) sebelum disimak utuh 30 ayat.'
  },
  {
    id: 46,
    juz: 2,
    tahap: 'Tahap 4 • Aplikasi Tartil & Munaqosyah',
    pertemuanMulai: 177,
    pertemuanSelesai: 180,
    jumlahPertemuan: 4,
    halaman: 'Hal. 48',
    judul: 'Daftar Surat, Doa Khotmil Qur\'an & Munaqosyah Juz 2',
    milestone: true,
    motto: 'NIATKAN KHATAM AL-QUR\'AN MINIMAL SETAHUN SEKALI DAN MULIAKAN MU\'ALLIM',
    tujuan:
      'Peserta didik mengenal urutan surat 101–114, membaca Doa Khotmil Qur\'an dengan fasih, serta lulus Munaqosyah Akhir Metode Al-Ishlah Juz 2.',
    ringkasan:
      'Tabel nama surat ke-101 sampai ke-114, dilanjutkan Doa Khotmil Qur\'an serta pesan penutup memuliakan mu\'allim Al-Qur\'an.',
    contohBacaan: 'اَللّٰهُمَّ ارْحَمْنِي بِالْقُرْآنِ وَاجْعَلْهُ لِي إِمَامًا وَنُورًا وَهُدًى وَرَحْمَةً...',
    panduanMuallim:
      'Halaman 48 merupakan puncak evaluasi Munaqosyah Khatam Metode Al-Ishlah Juz 2 sebelum peserta lulus ke tahap tadarus mushaf 30 juz.'
  }
];

// ============================================================================
// KONFIGURASI JALUR PROGRAM UNGGULAN (1 TAHUN, 2 TAHUN, MAKSIMAL 3 TAHUN)
// ============================================================================
const JALUR_PROGRAM = {
  standar2Tahun: {
    id: 'standar2Tahun',
    label: 'Standar 2 Tahun',
    judulLengkap: 'Standar 2 Tahun (Program Unggulan)',
    ringkas: '360 Pertemuan Total (180 Juz 1 + 180 Juz 2) • 2 JP/Hari (70 Menit)',
    faktor: 1
  },
  akselerasi1Tahun: {
    id: 'akselerasi1Tahun',
    label: 'Akselerasi 1 Tahun',
    judulLengkap: 'Akselerasi 1 Tahun (Intensif)',
    ringkas: '180 Pertemuan Total (90 Juz 1 + 90 Juz 2) • 2 JP/Hari (70 Menit)',
    faktor: 0.5
  },
  pendalaman3Tahun: {
    id: 'pendalaman3Tahun',
    label: 'Pendalaman 3 Tahun',
    judulLengkap: 'Pendalaman 3 Tahun (+ Tahfidz)',
    ringkas: '540 Pertemuan Total (270 Juz 1 + 270 Juz 2) • 2 JP/Hari (70 Menit)',
    faktor: 1.5
  }
};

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
    defaultClass: 'Halaqah 1 (Juz 1 • Dasar)',
    role: 'admin',
    isPrimaryAdmin: true,
    status: 'approved'
  },
  {
    id: 'demo-guru',
    name: 'Ust. Hasan Basri, S.Pd.I (Simulasi)',
    code: 'DEMO-001',
    email: 'guru.demo@contoh.sch.id',
    password: '123',
    defaultClass: 'Halaqah 3 (Juz 2 • Lanjutan)',
    role: 'guru',
    isPrimaryAdmin: false,
    status: 'approved'
  }
];

const SANDBOX_STUDENTS = [
  {
    id: 'ds-1',
    nama: 'Muhammad Al-Fatih (Contoh)',
    kelas: 'Halaqah 1 (Juz 1 • Dasar)',
    juz: 1,
    halaman: 14,
    status: 'Lancar / Naik',
    catatan: 'Sudah lancar membedakan makhraj ز-ج dan س-ش pada Halaman Tahqiq',
    penyimak: 'Ust. Ahmad Fauzi (Simulasi)',
    tanggal: '02 Des 2026'
  },
  {
    id: 'ds-2',
    nama: 'Aisyah Humaira (Contoh)',
    kelas: 'Halaqah 1 (Juz 1 • Dasar)',
    juz: 1,
    halaman: 26,
    status: 'Lancar / Naik',
    catatan: 'Huruf Lin dan Sukun sudah bersih tanpa memantul',
    penyimak: 'Ust. Ahmad Fauzi (Simulasi)',
    tanggal: '02 Des 2026'
  },
  {
    id: 'ds-3',
    nama: 'Zaidan Ar-Rasyid (Contoh)',
    kelas: 'Halaqah 3 (Juz 2 • Lanjutan)',
    juz: 2,
    halaman: 6,
    status: 'Lancar / Naik',
    catatan: 'Dengung Iqlab dan 4 pengecualian Idzhar Mutlaq sudah dikuasai',
    penyimak: 'Ust. Hasan Basri (Simulasi)',
    tanggal: '02 Des 2026'
  },
  {
    id: 'ds-4',
    nama: 'Khadijah Nurul Ilmi (Contoh)',
    kelas: 'Halaqah 3 (Juz 2 • Lanjutan)',
    juz: 2,
    halaman: 15,
    status: 'Mengulang',
    catatan: 'Perlu memperjelas perbedaan Mad Layyin dan Mad Aridh Lissukun',
    penyimak: 'Ust. Hasan Basri (Simulasi)',
    tanggal: '02 Des 2026'
  }
];

const SANDBOX_PROGRESS = {
  'Halaqah 1 (Juz 1 • Dasar)': {
    101: { status: 'Tuntas', updatedBy: 'Ust. Ahmad Fauzi (Simulasi)', updatedAt: '15 Okt 2026' },
    102: { status: 'Sedang Berjalan', updatedBy: 'Ust. Ahmad Fauzi (Simulasi)', updatedAt: '02 Des 2026' }
  },
  'Halaqah 3 (Juz 2 • Lanjutan)': {
    1: { status: 'Tuntas', updatedBy: 'Ust. Hasan Basri (Simulasi)', updatedAt: '20 Okt 2026' },
    2: { status: 'Sedang Berjalan', updatedBy: 'Ust. Hasan Basri (Simulasi)', updatedAt: '02 Des 2026' }
  }
};

// Daftar Rombel / Halaqah Universal (Mencakup Juz 1 & Juz 2)
const DAFTAR_HALAQAH = [
  'Halaqah 1 (Juz 1 • Dasar)',
  'Halaqah 2 (Juz 1 • Tahqiq & Mad)',
  'Halaqah 3 (Juz 2 • Tajwid Dasar)',
  'Halaqah 4 (Juz 2 • Ghorib & Tartil)',
  'Rombel Unggulan A',
  'Rombel Unggulan B',
  'Rombel Unggulan C',
  'Kelas Umum / Privat'
];

// ============================================================================
// KOMPONEN UTAMA APLIKASI (PORTAL TERPADU JUZ 1 & JUZ 2 • TEMA HIJAU)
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
  // STATE DATA ASLI (TERSIMPAN DI LOCALSTORAGE v10)
  // --------------------------------------------------------------------------
  const [usageMode, setUsageMode] = useState(() => {
    return localStorage.getItem('ishlah_terpadu_mode_v10') || 'lembaga';
  });

  const [institutionName, setInstitutionName] = useState(() => {
    return localStorage.getItem('ishlah_terpadu_institution_v10') || 'LPQQ INDONESIA';
  });
  const [institutionSubtitle, setInstitutionSubtitle] = useState(() => {
    return (
      localStorage.getItem('ishlah_terpadu_inst_sub_v10') ||
      'PROGRAM UNGGULAN AL-QUR\'AN • 2 JP/HARI (35 MENIT × 2)'
    );
  });

  const [programTrack, setProgramTrack] = useState(() => {
    return localStorage.getItem('ishlah_terpadu_track_v10') || 'standar2Tahun';
  });

  const [activeJuz, setActiveJuz] = useState(() => {
    const saved = Number(localStorage.getItem('ishlah_terpadu_juz_v10'));
    return saved === 2 ? 2 : 1;
  });

  const [teachers, setTeachers] = useState(() => {
    try {
      const saved = localStorage.getItem('ishlah_terpadu_teachers_v10');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('ishlah_terpadu_user_v10');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [unitProgress, setUnitProgress] = useState(() => {
    try {
      const saved = localStorage.getItem('ishlah_terpadu_progress_v10');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem('ishlah_terpadu_students_v10');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // --------------------------------------------------------------------------
  // STATE MODE SIMULASI / TUTORIAL SEMENTARA (SANDBOX MEMORI)
  // --------------------------------------------------------------------------
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [demoRole, setDemoRole] = useState('admin');
  const [demoInstName, setDemoInstName] = useState('LPQQ INDONESIA (Mode Simulasi)');
  const [demoInstSub, setDemoInstSub] = useState(
    'PROGRAM UNGGULAN AL-QUR\'AN • 2 JP/HARI (35 MENIT × 2)'
  );
  const [demoTeachers, setDemoTeachers] = useState(SANDBOX_TEACHERS);
  const [demoStudents, setDemoStudents] = useState(SANDBOX_STUDENTS);
  const [demoProgress, setDemoProgress] = useState(SANDBOX_PROGRESS);

  // --------------------------------------------------------------------------
  // STATE NAVIGASI, MODUL PDF LOKAL & FORMULIR
  // --------------------------------------------------------------------------
  const [activeClass, setActiveClass] = useState(() => {
    return localStorage.getItem('ishlah_terpadu_class_v10') || 'Halaqah 1 (Juz 1 • Dasar)';
  });

  const hasAdmin = useMemo(() => {
    return teachers.some((t) => t.role === 'admin' && t.status === 'approved');
  }, [teachers]);

  const [authTab, setAuthTab] = useState(() => (hasAdmin ? 'login' : 'register'));
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginClass, setLoginClass] = useState('Halaqah 1 (Juz 1 • Dasar)');
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');

  const [regModeChoice, setRegModeChoice] = useState('lembaga');
  const [regInstName, setRegInstName] = useState('');
  const [regName, setRegName] = useState('');
  const [regCode, setRegCode] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regClass, setRegClass] = useState('Halaqah 1 (Juz 1 • Dasar)');

  const [activeStep, setActiveStep] = useState('silabus');
  const [selectedUnitId, setSelectedUnitId] = useState(101);
  const [tahapFilter, setTahapFilter] = useState('Semua');

  // State Path/Blob PDF Tertanam untuk Juz 1 & Juz 2 (Tanpa Google Drive)
  const [localPdfSources, setLocalPdfSources] = useState({
    1: EMBEDDED_PDF_PATHS[1],
    2: EMBEDDED_PDF_PATHS[2]
  });
  const localPdfPickerRef = useRef(null);

  const [newStudentName, setNewStudentName] = useState('');
  const [searchStudent, setSearchStudent] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const [showAdminModal, setShowAdminModal] = useState(false);
  const [modalNewName, setModalNewName] = useState('');
  const [modalNewCode, setModalNewCode] = useState('');
  const [modalNewEmail, setModalNewEmail] = useState('');
  const [modalNewPass, setModalNewPass] = useState('123');
  const [modalNewClass, setModalNewClass] = useState('Halaqah 1 (Juz 1 • Dasar)');
  const [modalNewRole, setModalNewRole] = useState('guru');
  const fileImportRef = useRef(null);

  // Timer Default: 70 Menit (2 JP × 35 Menit)
  const [secondsLeft, setSecondsLeft] = useState(70 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [projectorMode, setProjectorMode] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  // --------------------------------------------------------------------------
  // HELPER KURIKULUM AKTIF (JUZ 1 ATAU JUZ 2) & HITUNG PERTEMUAN
  // --------------------------------------------------------------------------
  const activeCurriculum = useMemo(() => {
    return activeJuz === 1 ? KURIKULUM_ISHLAH_JUZ_1 : KURIKULUM_ISHLAH_JUZ_2;
  }, [activeJuz]);

  const activeTrackInfo = JALUR_PROGRAM[programTrack] || JALUR_PROGRAM.standar2Tahun;

  const formatPertemuanRange = (unit) => {
    const faktor = activeTrackInfo.faktor;
    const start = Math.max(1, Math.round((unit.pertemuanMulai - 1) * faktor) + 1);
    const end = Math.max(start, Math.round(unit.pertemuanSelesai * faktor));
    const count = end - start + 1;
    return {
      label: start === end ? `Pertemuan ke-${start}` : `Pertemuan ${start}–${end}`,
      jumlah: `${count} Pertemuan (${count * 2} JP)`
    };
  };

  const handleSwitchJuz = (targetJuz) => {
    setActiveJuz(targetJuz);
    setTahapFilter('Semua');
    setSelectedUnitId(targetJuz === 1 ? 101 : 1);
  };

  const handleSelectLocalPdfFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setLocalPdfSources((prev) => ({
      ...prev,
      [activeJuz]: objectUrl
    }));
    showToast(`File PDF lokal "${file.name}" berhasil dimuat untuk Juz ${activeJuz}!`);
    e.target.value = '';
  };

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
    localStorage.setItem('ishlah_terpadu_mode_v10', usageMode);
  }, [usageMode]);

  useEffect(() => {
    localStorage.setItem('ishlah_terpadu_institution_v10', institutionName);
  }, [institutionName]);

  useEffect(() => {
    localStorage.setItem('ishlah_terpadu_inst_sub_v10', institutionSubtitle);
  }, [institutionSubtitle]);

  useEffect(() => {
    localStorage.setItem('ishlah_terpadu_track_v10', programTrack);
  }, [programTrack]);

  useEffect(() => {
    localStorage.setItem('ishlah_terpadu_juz_v10', String(activeJuz));
  }, [activeJuz]);

  useEffect(() => {
    localStorage.setItem('ishlah_terpadu_teachers_v10', JSON.stringify(teachers));
  }, [teachers]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('ishlah_terpadu_user_v10', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('ishlah_terpadu_user_v10');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('ishlah_terpadu_class_v10', activeClass);
  }, [activeClass]);

  useEffect(() => {
    localStorage.setItem('ishlah_terpadu_progress_v10', JSON.stringify(unitProgress));
  }, [unitProgress]);

  useEffect(() => {
    localStorage.setItem('ishlah_terpadu_students_v10', JSON.stringify(students));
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
      return 'Rabu, 2 Desember 2026';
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
      return '02 Des 2026';
    }
  }, []);

  const currentUnit = useMemo(() => {
    return (
      activeCurriculum.find((u) => u.id === selectedUnitId) || activeCurriculum[0]
    );
  }, [activeCurriculum, selectedUnitId]);

  const syncDefaultByHalaqah = (targetHalaqah) => {
    if (targetHalaqah.includes('Juz 1')) {
      setActiveJuz(1);
      setSelectedUnitId(targetHalaqah.includes('Tahqiq') ? 107 : 101);
      setTahapFilter('Semua');
    } else if (targetHalaqah.includes('Juz 2')) {
      setActiveJuz(2);
      setSelectedUnitId(targetHalaqah.includes('Ghorib') ? 27 : 1);
      setTahapFilter('Semua');
    } else {
      setTahapFilter('Semua');
    }
  };

  // Masuk ke Mode Simulasi / Tutorial (Tanpa Mendaftar Admin)
  const handleStartDemoTutorial = () => {
    setDemoRole('admin');
    setDemoInstName('LPQQ INDONESIA (Mode Simulasi)');
    setDemoInstSub('PROGRAM UNGGULAN AL-QUR\'AN • 2 JP/HARI (35 MENIT × 2)');
    setDemoTeachers(SANDBOX_TEACHERS);
    setDemoStudents(SANDBOX_STUDENTS);
    setDemoProgress(SANDBOX_PROGRESS);
    setActiveClass('Halaqah 1 (Juz 1 • Dasar)');
    setActiveJuz(1);
    setSelectedUnitId(101);
    setTahapFilter('Semua');
    setActiveStep('silabus');
    setIsDemoMode(true);
    showToast(
      'Mode Simulasi aktif! Anda bebas mencoba seluruh fitur Juz 1 & Juz 2 tanpa mengunci pendaftaran Admin.'
    );
  };

  const handleExitDemoToRegister = () => {
    setIsDemoMode(false);
    setIsTimerRunning(false);
    setShowAdminModal(false);
    setAuthError('');
    if (!hasAdmin) {
      setAuthTab('register');
      setAuthSuccess(
        'Simulasi selesai. Silakan daftarkan diri Anda sebagai Admin Utama untuk mulai menggunakan portal secara resmi.'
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
    syncDefaultByHalaqah(loginClass);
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
          : 'SDIT / LPQQ INDONESIA');
      const finalSub =
        regModeChoice === 'perorangan'
          ? 'Bimbingan Perorangan / Privat • 2 JP/Hari (35 Menit × 2)'
          : 'PROGRAM UNGGULAN AL-QUR\'AN • 2 JP/HARI (35 MENIT × 2)';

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
      syncDefaultByHalaqah(regClass);
      showToast(`Selamat! ${primaryAdmin.name} terdaftar sebagai Admin Utama.`);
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
        `Pendaftaran Guru atas nama ${newGuruPending.name} berhasil dikirim! Akun menunggu persetujuan Admin Utama.`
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
    showToast(`Status Materi (${activeClass}) diubah menjadi "${newStatus}"`);
  };

  // Statistik Ketuntasan Juz Aktif pada Halaqah / Rombel Aktif
  const halaqahStats = useMemo(() => {
    const classMap = activeProgress[activeClass] || {};
    let tuntas = 0;
    let berjalan = 0;
    activeCurriculum.forEach((u) => {
      const st = classMap[u.id]?.status || 'Belum Mulai';
      if (st === 'Tuntas') tuntas += 1;
      if (st === 'Sedang Berjalan') berjalan += 1;
    });
    const total = activeCurriculum.length;
    const percent = total ? Math.round((tuntas / total) * 100) : 0;
    return { tuntas, berjalan, total, percent };
  }, [activeProgress, activeClass, activeCurriculum]);

  // Daftar Tahap Unik pada Juz Aktif
  const availableTahapList = useMemo(() => {
    return Array.from(new Set(activeCurriculum.map((u) => u.tahap)));
  }, [activeCurriculum]);

  const filteredUnits = useMemo(() => {
    if (tahapFilter === 'Semua') return activeCurriculum;
    return activeCurriculum.filter((u) => u.tahap === tahapFilter);
  }, [activeCurriculum, tahapFilter]);

  const classStudents = useMemo(() => {
    return activeStudents
      .filter((s) => s.kelas === activeClass)
      .filter((s) => s.nama.toLowerCase().includes(searchStudent.toLowerCase()));
  }, [activeStudents, activeClass, searchStudent]);

  const handleAddStudent = (e) => {
    e.preventDefault();
    if (!isAdmin) return;
    if (!newStudentName.trim()) return;
    const defaultJuz = activeClass.includes('Juz 2') ? 2 : activeJuz;
    const newStudent = {
      id: `s-${Date.now()}`,
      nama: newStudentName.trim(),
      kelas: activeClass,
      juz: defaultJuz,
      halaman: 1,
      status: 'Lancar / Naik',
      catatan: "Mulai bimbingan intensif 2 JP/hari bersama Mu'allim",
      penyimak: activeUser.name,
      tanggal: shortDate
    };
    if (isDemoMode) setDemoStudents((prev) => [newStudent, ...prev]);
    else setStudents((prev) => [newStudent, ...prev]);
    setNewStudentName('');
    showToast(`Peserta "${newStudent.nama}" ditambahkan ke ${activeClass}`);
  };

  const handleDeleteStudent = (studentId, studentName) => {
    if (!isAdmin) return;
    if (window.confirm(`Hapus peserta "${studentName}" dari daftar ${activeClass}?`)) {
      const updater = (prev) => prev.filter((s) => s.id !== studentId);
      if (isDemoMode) setDemoStudents(updater);
      else setStudents(updater);
      showToast(`Peserta "${studentName}" telah dihapus.`);
    }
  };

  const handleUpdateStudent = (studentId, field, value) => {
    const updater = (prev) =>
      prev.map((s) => {
        if (s.id !== studentId) return s;
        const updated = {
          ...s,
          [field]: value,
          penyimak: activeUser.name,
          tanggal: shortDate
        };
        if (field === 'juz') {
          const maxPage = value === 1 ? 40 : 48;
          if (updated.halaman > maxPage) updated.halaman = maxPage;
        }
        return updated;
      });
    if (isDemoMode) setDemoStudents(updater);
    else setStudents(updater);
  };

  const handleCopyWA = (student) => {
    const juzNum = student.juz || 1;
    const textWA = `*LAPORAN TALAQQI AL-QUR'AN (${activeInstName.toUpperCase()})*\nAssalamu'alaikum Wr. Wb. Wali dari ananda/peserta *${student.nama}* (${student.kelas}).\n\nBerikut catatan capaian belajar mengaji hari ini (${student.tanggal}):\n• *Capaian Buku:* Al-Ishlah Juz ${juzNum} Halaman ${student.halaman}\n• *Hasil Simakan:* ${student.status}\n• *Catatan Mu'allim:* ${student.catatan || 'Alhamdulillah lancar, pertahankan ketepatan tajwid, makhraj, dan kelantangan suara.'}\n• *Guru Penyimak:* ${student.penyimak}\n\nMohon pendampingan muroja'ah di rumah selama 10–15 menit agar bacaan semakin fasih. Jazakumullahu Khairan.`;

    try {
      navigator.clipboard.writeText(textWA);
      setCopiedId(student.id);
      showToast(`Laporan WA ${student.nama} berhasil disalin!`);
      setTimeout(() => setCopiedId(null), 2500);
    } catch {
      showToast('Gagal menyalin otomatis. Silakan ulangi.');
    }
  };

  const handleExportBackup = () => {
    const payload = {
      app: 'Portal Terpadu Metode Al-Ishlah Juz 1 & Juz 2',
      exportedAt: new Date().toISOString(),
      usageMode,
      programTrack,
      institutionName: activeInstName,
      institutionSubtitle: activeInstSub,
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
    a.download = `backup-ishlah-juz1-2-${activeInstName.toLowerCase().replace(/\s+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('File cadangan data (.json) berhasil diunduh!');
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
        if (data.programTrack) setProgramTrack(data.programTrack);
        if (data.institutionName) setInstitutionName(data.institutionName);
        if (data.institutionSubtitle) setInstitutionSubtitle(data.institutionSubtitle);
        if (Array.isArray(data.teachers) && data.teachers.length > 0) {
          setTeachers(data.teachers);
        }
        if (Array.isArray(data.students)) {
          setStudents(data.students);
        }
        if (data.unitProgress && typeof data.unitProgress === 'object') {
          setUnitProgress(data.unitProgress);
        }
        showToast('Data berhasil dipulihkan dari file JSON!');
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
        'Reset sistem ke kondisi awal (menghapus seluruh akun Admin, Guru, dan Peserta sehingga pendaftaran Admin Pertama dibuka kembali)?'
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

  // 5 Fase Waktu Otomatis untuk Sesi 2 JP × 35 Menit (70 Menit)
  const activeTimerPhase = useMemo(() => {
    const elapsedMin = Math.floor((70 * 60 - secondsLeft) / 60);
    if (elapsedMin < 10)
      return {
        label: "Tahap 1: Pembukaan, Doa & Muroja'ah Klasikal (Menit 0–10 • 10 Menit)",
        color: 'text-[#063B29] bg-[#DCFCE7]'
      };
    if (elapsedMin < 25)
      return {
        label: 'Tahap 2: Talqin & Klasikal Tahqiq Suara Lantang (Menit 10–25 • 15 Menit)',
        color: 'text-[#FFFDF9] bg-[#0A5C40]'
      };
    if (elapsedMin < 55)
      return {
        label: 'Tahap 3: Talaqqi Privat Satu per Satu & Peer-Drill (Menit 25–55 • 30 Menit)',
        color: 'text-[#042F21] bg-[#D1FAE5]'
      };
    if (elapsedMin < 65)
      return {
        label: 'Tahap 4: Pendalaman Makhroj, Tajwid & Hafalan Doa (Menit 55–65 • 10 Menit)',
        color: 'text-[#063B29] bg-[#DCFCE7]'
      };
    return {
      label: 'Tahap 5: Evaluasi Harian, Kartu Kontrol & Penutup (Menit 65–70 • 5 Menit)',
      color: 'text-[#FFFDF9] bg-[#063B29]'
    };
  }, [secondsLeft]);

  const activePdfSrc = localPdfSources[activeJuz];

  // ==========================================================================
  // TAMPILAN 1: HALAMAN LOGIN, PENDAFTARAN & TOMBOL SIMULASI TUTORIAL (HIJAU)
  // ==========================================================================
  if (!activeUser) {
    const primaryAdminInfo = teachers.find(
      (t) => t.role === 'admin' && t.status === 'approved'
    );

    return (
      <div
        className="min-h-screen bg-gradient-to-br from-[#03261A] via-[#084732] to-[#053525] flex flex-col justify-between p-4 sm:p-6 lg:p-10"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        <div className="max-w-6xl w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-white/90">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#ECF5F0] text-[#053525] flex items-center justify-center shadow-lg font-extrabold text-xl border border-[#A7F3D0]/60">
              اِ
            </div>
            <div>
              <span className="text-xs uppercase tracking-widest text-[#A7F3D0] font-bold block">
                {institutionName} . {institutionSubtitle}
              </span>
              <h1 className="text-lg sm:text-xl font-extrabold text-[#FFFDF9] tracking-tight">
                Portal Terpadu Metode Al-Ishlah — Juz 1 & Juz 2
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs bg-white/10 backdrop-blur-md px-3.5 py-2 rounded-full border border-white/15 text-[#ECF5F0]">
            {hasAdmin ? (
              <>
                <Lock className="w-4 h-4 text-[#FDE68A]" />
                <span>Admin Utama Terdaftar • Pendaftaran Admin Terkunci</span>
              </>
            ) : (
              <>
                <KeyRound className="w-4 h-4 text-[#FDE68A]" />
                <span>Instalasi Baru • Belum Ada Admin Terdaftar</span>
              </>
            )}
          </div>
        </div>

        <div className="max-w-6xl w-full mx-auto my-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 text-[#FFFDF9] space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#ECF5F0]/15 border border-[#A7F3D0]/35 text-[#A7F3D0] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Kurikulum Terpadu Juz 1 (Hal. 1–40) & Juz 2 (Hal. 1–48)</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
              Program Unggulan Al-Qur'an{' '}
              <span className="text-[#FDE68A]">2 JP / Hari (35 Menit × 2)</span>
            </h2>

            <p className="text-[#D1FAE5] text-sm sm:text-base leading-relaxed">
              Satu portal mengajar lengkap untuk menuntaskan{' '}
              <strong className="text-[#FFFDF9]">Metode Al-Ishlah Juz 1 & Juz 2</strong> secara{' '}
              <strong className="text-[#FFFDF9]">lancar dan fasih</strong> dalam{' '}
              <strong className="text-[#FFFDF9]">1–2 tahun (maksimal 3 tahun)</strong>. Modul
              buku tertanam langsung di aplikasi tanpa bergantung tautan cloud eksternal.
            </p>

            <div className="bg-white/10 backdrop-blur-md border border-[#A7F3D0]/40 rounded-2xl p-5 space-y-3.5">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#FDE68A]">
                <Eye className="w-4 h-4" />
                <span>Ingin Mencoba Silabus Juz 1 & 2 Serta RPP 70 Menit Lebih Dulu?</span>
              </div>
              <p className="text-xs text-[#D1FAE5] leading-relaxed">
                Klik tombol di bawah untuk langsung masuk ke ruang tutorial dengan data contoh.
                Mode ini <strong className="text-[#FFFDF9]">tidak mendaftarkan Admin</strong>{' '}
                sehingga hak pendaftaran Admin Utama tetap aman milik Anda.
              </p>
              <button
                type="button"
                onClick={handleStartDemoTutorial}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#ECF5F0] hover:bg-[#D1FAE5] text-[#053525] font-extrabold text-xs sm:text-sm shadow-lg transition-all cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Coba Simulasi / Tutorial Aplikasi (Gratis Tanpa Daftar)</span>
              </button>
            </div>

            {hasAdmin && (
              <div className="bg-black/25 border border-white/15 rounded-2xl p-4 text-xs text-[#D1FAE5] space-y-2">
                <div className="font-bold text-[#FDE68A]">
                  Status Portal Resmi: Admin Utama Sudah Aktif
                </div>
                <p>
                  • <strong className="text-[#FFFDF9]">Admin Utama:</strong>{' '}
                  {primaryAdminInfo?.name}
                </p>
                <p>
                  • Calon guru baru dapat mendaftar lewat tab <em>Daftar Guru Baru</em> untuk
                  disetujui Admin.
                </p>
              </div>
            )}
          </div>

          <div className="lg:col-span-6">
            <div className="bg-[#FFFDF9] rounded-3xl shadow-2xl overflow-hidden border border-[#C6DFD2]">
              <div className="grid grid-cols-2 bg-[#E6F4EC] p-1.5 m-4 rounded-2xl">
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab('login');
                    setAuthError('');
                  }}
                  className={`flex items-center justify-center gap-2 py-2.5 text-sm font-bold rounded-xl transition-all cursor-pointer ${
                    authTab === 'login'
                      ? 'bg-[#0A5C40] text-[#FFFDF9] shadow-md'
                      : 'text-[#134E3A] hover:text-[#042F21]'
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
                      ? 'bg-[#0A5C40] text-[#FFFDF9] shadow-md'
                      : 'text-[#134E3A] hover:text-[#042F21]'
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
                    <label className="block text-xs font-bold text-[#062E20] mb-1.5">
                      Email Admin / Guru
                    </label>
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="Masukkan email terdaftar"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#A7CEBA] bg-white text-sm text-[#062E20] focus:outline-none focus:ring-2 focus:ring-[#0A5C40]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#062E20] mb-1.5">
                      Kata Sandi
                    </label>
                    <input
                      type="password"
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Masukkan kata sandi"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#A7CEBA] bg-white text-sm text-[#062E20] focus:outline-none focus:ring-2 focus:ring-[#0A5C40]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#062E20] mb-1.5">
                      Pilih Halaqah / Rombel Mengajar Hari Ini
                    </label>
                    <select
                      value={loginClass}
                      onChange={(e) => setLoginClass(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#A7CEBA] text-sm font-semibold text-[#053525] bg-[#F4FAF6] focus:outline-none focus:ring-2 focus:ring-[#0A5C40]"
                    >
                      {DAFTAR_HALAQAH.map((h) => (
                        <option key={h} value={h}>
                          {h}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-[#0A5C40] to-[#053525] hover:from-[#07442F] hover:to-[#03261A] text-[#FFFDF9] font-bold text-sm shadow-lg shadow-[#053525]/25 transition-all cursor-pointer mt-2"
                  >
                    Masuk ke Ruang Mengajar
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
                              ? 'bg-[#0A5C40] text-[#FFFDF9] border-[#0A5C40]'
                              : 'bg-[#F4FAF6] text-[#062E20] border-[#A7CEBA]'
                          }`}
                        >
                          <div className="font-bold text-xs">Admin Sekolah / Lembaga</div>
                          <div
                            className={`text-[10px] mt-0.5 ${
                              regModeChoice === 'lembaga'
                                ? 'text-[#D1FAE5]'
                                : 'text-[#134E3A]'
                            }`}
                          >
                            SDIT / TPQ / Madrasah dengan banyak guru
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => setRegModeChoice('perorangan')}
                          className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                            regModeChoice === 'perorangan'
                              ? 'bg-[#0A5C40] text-[#FFFDF9] border-[#0A5C40]'
                              : 'bg-[#F4FAF6] text-[#062E20] border-[#A7CEBA]'
                          }`}
                        >
                          <div className="font-bold text-xs">Perorangan / Umum</div>
                          <div
                            className={`text-[10px] mt-0.5 ${
                              regModeChoice === 'perorangan'
                                ? 'text-[#D1FAE5]'
                                : 'text-[#134E3A]'
                            }`}
                          >
                            Bimbingan privat / kelas umum dewasa
                          </div>
                        </button>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#062E20] mb-1">
                          {regModeChoice === 'lembaga'
                            ? 'Nama Sekolah SDIT / Lembaga / TPQ'
                            : 'Nama Majelis / Bimbingan Privat'}
                        </label>
                        <input
                          type="text"
                          required
                          value={regInstName}
                          onChange={(e) => setRegInstName(e.target.value)}
                          placeholder={
                            regModeChoice === 'lembaga'
                              ? 'Contoh: SDIT Al-Ishlah Unggulan'
                              : 'Contoh: Majelis Ngaji Ust. Abdullah'
                          }
                          className="w-full px-3.5 py-2 rounded-xl border border-[#A7CEBA] bg-white text-sm text-[#062E20] focus:outline-none focus:ring-2 focus:ring-[#0A5C40]"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="p-3 rounded-xl bg-[#E6F4EC] border border-[#A7CEBA] text-[#053525] text-xs flex items-start gap-2">
                      <Lock className="w-4 h-4 text-[#0A5C40] shrink-0 mt-0.5" />
                      <span>
                        <strong>Pendaftaran Admin Terkunci:</strong> Admin Utama sudah terdaftar.
                        Formulir ini untuk pendaftaran <strong>Guru Baru</strong> (menunggu ACC
                        Admin).
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-[#062E20] mb-1">
                        Nama Lengkap & Gelar
                      </label>
                      <input
                        type="text"
                        required
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                        placeholder="Ust. Abdullah, S.Pd"
                        className="w-full px-3.5 py-2 rounded-xl border border-[#A7CEBA] bg-white text-sm text-[#062E20] focus:outline-none focus:ring-2 focus:ring-[#0A5C40]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#062E20] mb-1">
                        Kode Pengajar
                      </label>
                      <input
                        type="text"
                        value={regCode}
                        onChange={(e) => setRegCode(e.target.value)}
                        placeholder={!hasAdmin ? 'ADM-001' : 'MLM-002'}
                        className="w-full px-3.5 py-2 rounded-xl border border-[#A7CEBA] bg-white text-sm uppercase text-[#062E20] focus:outline-none focus:ring-2 focus:ring-[#0A5C40]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#062E20] mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                        placeholder="nama@email.com"
                        className="w-full px-3.5 py-2 rounded-xl border border-[#A7CEBA] bg-white text-sm text-[#062E20] focus:outline-none focus:ring-2 focus:ring-[#0A5C40]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#062E20] mb-1">
                        Kata Sandi
                      </label>
                      <input
                        type="password"
                        required
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        placeholder="Buat sandi"
                        className="w-full px-3.5 py-2 rounded-xl border border-[#A7CEBA] bg-white text-sm text-[#062E20] focus:outline-none focus:ring-2 focus:ring-[#0A5C40]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#062E20] mb-1">
                      Halaqah / Rombel Ampuan Utama
                    </label>
                    <select
                      value={regClass}
                      onChange={(e) => setRegClass(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-[#A7CEBA] text-sm font-semibold text-[#053525] bg-[#F4FAF6] focus:outline-none focus:ring-2 focus:ring-[#0A5C40]"
                    >
                      {DAFTAR_HALAQAH.map((h) => (
                        <option key={h} value={h}>
                          {h}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-[#0A5C40] to-[#053525] hover:from-[#07442F] hover:to-[#03261A] text-[#FFFDF9] font-extrabold text-sm shadow-lg transition-all cursor-pointer mt-2"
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

        <div className="max-w-6xl w-full mx-auto text-center text-xs text-[#D1FAE5]/80">
          Metode Al-Ishlah Juz 1 (Hal. 1–40) & Juz 2 (Hal. 1–48) • Program Unggulan 2 JP / Hari (35 Menit × 2)
        </div>
      </div>
    );
  }

  // ==========================================================================
  // MODE PROYEKTOR KELAS LAYAR PENUH
  // ==========================================================================
  if (projectorMode) {
    const pInfo = formatPertemuanRange(currentUnit);
    return (
      <div
        className="fixed inset-0 z-50 bg-[#031F15] text-[#FFFDF9] flex flex-col"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#053525] border-b border-[#A7F3D0]/30">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 rounded-lg bg-[#ECF5F0] text-[#053525] font-extrabold text-xs sm:text-sm">
              JUZ {activeJuz} • {activeClass} • {pInfo.label} ({currentUnit.halaman})
            </span>
            <div>
              <h2 className="font-bold text-sm sm:text-base text-[#FFFDF9]">
                Buku Al-Ishlah Juz {activeJuz} — {currentUnit.judul}
              </h2>
              <p className="text-[11px] text-[#D1FAE5]">
                Mu'allim: {activeUser.name} • Acuan Halaman:{' '}
                <strong className="text-[#FDE68A]">{currentUnit.halaman}</strong>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setProjectorMode(false)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FFFDF9] hover:bg-[#D1FAE5] text-[#053525] font-bold text-xs sm:text-sm transition-all cursor-pointer"
          >
            <Minimize2 className="w-4 h-4" />
            <span>Keluar Layar Penuh</span>
          </button>
        </div>

        {/* Kartu Peraga Cepat di Atas Layar Proyektor */}
        <div className="bg-[#084732] px-6 py-3 border-b border-[#A7F3D0]/20 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="text-xs text-[#FDE68A] font-bold">
            Motto: "{currentUnit.motto}"
          </div>
          <div
            dir="rtl"
            className="text-lg sm:text-xl font-bold text-[#FFFDF9] tracking-wide bg-black/25 px-4 py-1.5 rounded-xl border border-white/15"
          >
            {currentUnit.contohBacaan}
          </div>
        </div>

        <div className="flex-1 w-full bg-[#021710] p-2 sm:p-3">
          <iframe
            src={activePdfSrc}
            className="w-full h-full rounded-xl bg-white"
            title={`Proyektor Buku Al-Ishlah Juz ${activeJuz}`}
          />
        </div>
      </div>
    );
  }

  // ==========================================================================
  // TAMPILAN UTAMA PORTAL MENGAJAR TERPADU (JUZ 1 & JUZ 2 • TEMA HIJAU)
  // ==========================================================================
  const currentPertemuanInfo = formatPertemuanRange(currentUnit);

  return (
    <div
      className="min-h-screen bg-[#ECF5F0] text-[#062E20] flex flex-col"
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
        <div className="no-print fixed bottom-5 right-5 z-50 bg-[#053525] text-[#FFFDF9] px-4 py-3 rounded-2xl shadow-xl border border-[#A7F3D0]/50 flex items-center gap-2.5 text-xs sm:text-sm font-semibold">
          <CheckCircle2 className="w-4 h-4 text-[#FDE68A] shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* BILAH KHUSUS MODE SIMULASI / TUTORIAL */}
      {isDemoMode && (
        <div className="no-print bg-amber-300 text-amber-950 px-4 sm:px-6 py-2.5 border-b border-amber-400">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2.5 text-xs">
            <div className="flex items-center gap-2 font-bold">
              <Eye className="w-4 h-4 shrink-0" />
              <span>
                MODE SIMULASI / TUTORIAL — Data contoh sementara & tidak mengunci pendaftaran Admin.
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
                      ? 'bg-[#053525] text-[#FFFDF9]'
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
                      ? 'bg-[#053525] text-[#FFFDF9]'
                      : 'text-amber-950 hover:bg-amber-950/10'
                  }`}
                >
                  Simulasi: Guru
                </button>
              </div>

              <button
                type="button"
                onClick={handleExitDemoToRegister}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#053525] hover:bg-[#03261A] text-[#FFFDF9] font-extrabold text-[11px] shadow-sm cursor-pointer"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>
                  {!hasAdmin ? 'Selesai Demo & Daftar Admin Utama' : 'Keluar Mode Simulasi'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL PANEL ADMIN */}
      {showAdminModal && isAdmin && (
        <div className="no-print fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#FFFDF9] text-[#062E20] w-full max-w-3xl rounded-3xl shadow-2xl border border-[#C6DFD2] overflow-hidden my-8">
            <div className="bg-[#053525] text-[#FFFDF9] px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Settings className="w-5 h-5 text-[#FDE68A]" />
                <div>
                  <h2 className="font-extrabold text-base">
                    Panel Kendali Penuh Admin {isDemoMode ? '(Simulasi)' : ''}
                  </h2>
                  <p className="text-[11px] text-[#D1FAE5]">
                    Kelola identitas lembaga, persetujuan guru, dan cadangan data program.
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
              <div className="bg-[#F4FAF6] border border-[#C6DFD2] rounded-2xl p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0A5C40]">
                    <Building2 className="w-4 h-4" />
                    <span>1. Identitas Sekolah SDIT / Lembaga / Majelis Umum</span>
                  </div>

                  <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-[#A7CEBA] text-[11px]">
                    <button
                      type="button"
                      onClick={() => setUsageMode('lembaga')}
                      className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                        usageMode === 'lembaga'
                          ? 'bg-[#0A5C40] text-[#FFFDF9]'
                          : 'text-[#053525]'
                      }`}
                    >
                      Sekolah / Lembaga
                    </button>
                    <button
                      type="button"
                      onClick={() => setUsageMode('perorangan')}
                      className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                        usageMode === 'perorangan'
                          ? 'bg-[#0A5C40] text-[#FFFDF9]'
                          : 'text-[#053525]'
                      }`}
                    >
                      Umum / Privat
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#062E20] mb-1">
                      Nama Lembaga / SDIT / Majelis
                    </label>
                    <input
                      type="text"
                      value={activeInstName}
                      onChange={(e) =>
                        isDemoMode
                          ? setDemoInstName(e.target.value)
                          : setInstitutionName(e.target.value)
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-[#A7CEBA] bg-white text-xs sm:text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#062E20] mb-1">
                      Keterangan Program Unggulan
                    </label>
                    <input
                      type="text"
                      value={activeInstSub}
                      onChange={(e) =>
                        isDemoMode
                          ? setDemoInstSub(e.target.value)
                          : setInstitutionSubtitle(e.target.value)
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-[#A7CEBA] bg-white text-xs sm:text-sm"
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
                          <div className="font-bold text-[#062E20]">{pt.name}</div>
                          <div className="text-[11px] text-[#134E3A]">
                            {pt.email} • Kode: {pt.code} • Halaqah: {pt.defaultClass}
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

              <div className="bg-[#F4FAF6] border border-[#C6DFD2] rounded-2xl p-4 space-y-4">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0A5C40]">
                  <Users className="w-4 h-4" />
                  <span>
                    2. Manajemen Guru & Admin ({activeTeachers.filter((t) => t.status === 'approved').length} Aktif)
                  </span>
                </div>

                <form
                  onSubmit={handleAdminAddAccount}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 bg-white p-3 rounded-xl border border-[#C6DFD2]"
                >
                  <input
                    type="text"
                    required
                    value={modalNewName}
                    onChange={(e) => setModalNewName(e.target.value)}
                    placeholder="Nama Lengkap (Ust. ...)"
                    className="sm:col-span-3 px-3 py-1.5 rounded-lg border border-[#A7CEBA] text-xs"
                  />
                  <input
                    type="email"
                    required
                    value={modalNewEmail}
                    onChange={(e) => setModalNewEmail(e.target.value)}
                    placeholder="Email login"
                    className="sm:col-span-3 px-3 py-1.5 rounded-lg border border-[#A7CEBA] text-xs"
                  />
                  <select
                    value={modalNewRole}
                    onChange={(e) => setModalNewRole(e.target.value)}
                    className="sm:col-span-3 px-2 py-1.5 rounded-lg border border-[#A7CEBA] text-xs font-bold text-[#053525] bg-[#F4FAF6]"
                  >
                    <option value="guru">Peran: Guru (Mengajar)</option>
                    <option value="admin">Peran: Admin (Akses Penuh)</option>
                  </select>
                  <select
                    value={modalNewClass}
                    onChange={(e) => setModalNewClass(e.target.value)}
                    className="sm:col-span-2 px-2 py-1.5 rounded-lg border border-[#A7CEBA] text-xs font-semibold"
                  >
                    {DAFTAR_HALAQAH.map((h) => (
                      <option key={h} value={h}>
                        {h}
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    className="sm:col-span-1 py-1.5 px-2 rounded-lg bg-[#0A5C40] hover:bg-[#053525] text-[#FFFDF9] text-xs font-bold flex items-center justify-center cursor-pointer"
                    title="Tambahkan Akun"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </form>

                <div className="divide-y divide-[#C6DFD2] bg-white rounded-xl border border-[#C6DFD2]">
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
                            <div className="font-bold text-[#062E20] flex flex-wrap items-center gap-1.5">
                              <span>{t.name}</span>
                              <span
                                className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                  t.role === 'admin'
                                    ? 'bg-[#053525] text-[#FDE68A]'
                                    : 'bg-[#E6F4EC] text-[#053525]'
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
                            <div className="text-[11px] text-[#134E3A]">
                              {t.email} • Sandi: <strong>{t.password}</strong> • Halaqah:{' '}
                              {t.defaultClass}
                            </div>
                          </div>

                          {!t.isPrimaryAdmin && !isMe && (
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleToggleRole(t)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#E6F4EC] hover:bg-[#D1FAE5] text-[#053525] border border-[#A7CEBA] font-bold text-[11px] cursor-pointer"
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

              <div className="bg-[#F4FAF6] border border-[#C6DFD2] rounded-2xl p-4 space-y-3">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#0A5C40]">
                  3. Duplikasi Data & Reset Sistem
                </div>
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleExportBackup}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0A5C40] hover:bg-[#053525] text-[#FFFDF9] text-xs font-bold cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Ekspor Data (.json)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => fileImportRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-[#E6F4EC] text-[#053525] border border-[#A7CEBA] text-xs font-bold cursor-pointer"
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

      {/* HEADER PORTAL UTAMA (HIJAU ZAMRUD) */}
      <header className="no-print bg-gradient-to-r from-[#03261A] via-[#084732] to-[#053525] text-[#FFFDF9] shadow-lg sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#ECF5F0] text-[#053525] flex items-center justify-center font-extrabold text-xl shadow">
              اِ
            </div>
            <div>
              <h1 className="font-extrabold text-base sm:text-lg leading-tight tracking-tight">
                Portal Terpadu Metode Al-Ishlah (Juz 1 & Juz 2)
              </h1>
              <p className="text-[11px] sm:text-xs text-[#D1FAE5]">
                {activeInstName} • {activeInstSub}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            {/* Pengalih Cepat Buku Juz 1 & Juz 2 */}
            <div className="flex items-center bg-black/30 p-1 rounded-xl border border-[#A7F3D0]/35">
              <button
                type="button"
                onClick={() => handleSwitchJuz(1)}
                className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeJuz === 1
                    ? 'bg-[#ECF5F0] text-[#053525] shadow-sm'
                    : 'text-[#D1FAE5] hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Juz 1 (Hal. 1–40)</span>
              </button>
              <button
                type="button"
                onClick={() => handleSwitchJuz(2)}
                className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeJuz === 2
                    ? 'bg-[#ECF5F0] text-[#053525] shadow-sm'
                    : 'text-[#D1FAE5] hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Juz 2 (Hal. 1–48)</span>
              </button>
            </div>

            <div className="flex items-center gap-2 bg-black/25 border border-[#A7F3D0]/35 px-3 py-1.5 rounded-xl">
              <School className="w-4 h-4 text-[#FDE68A]" />
              <select
                value={activeClass}
                onChange={(e) => {
                  setActiveClass(e.target.value);
                  syncDefaultByHalaqah(e.target.value);
                }}
                className="bg-transparent text-xs sm:text-sm font-extrabold text-[#FDE68A] focus:outline-none cursor-pointer"
              >
                {DAFTAR_HALAQAH.map((h) => (
                  <option key={h} value={h} className="text-[#062E20] bg-[#FFFDF9]">
                    {h}
                  </option>
                ))}
              </select>
            </div>

            {isAdmin && (
              <button
                type="button"
                onClick={() => setShowAdminModal(true)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#ECF5F0] hover:bg-[#D1FAE5] text-[#053525] text-xs font-extrabold transition-all cursor-pointer shadow-sm"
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
              <div className="w-7 h-7 rounded-full bg-[#ECF5F0]/20 border border-[#A7F3D0] text-[#FDE68A] flex items-center justify-center text-xs font-bold">
                {activeUser.name.charAt(0)}
              </div>
              <div className="text-left">
                <div className="text-xs font-bold leading-none text-[#FFFDF9]">
                  {activeUser.name}
                </div>
                <div className="text-[10px] text-[#FDE68A] mt-0.5 font-semibold">
                  {isDemoMode
                    ? `Simulasi (${isAdmin ? 'Admin' : 'Guru'})`
                    : activeUser.isPrimaryAdmin
                    ? 'Admin Utama'
                    : isAdmin
                    ? 'Admin'
                    : 'Guru'}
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
        <div className="bg-black/25 border-t border-[#A7F3D0]/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 overflow-x-auto">
            <nav className="flex items-center justify-between min-w-[640px] gap-2">
              {[
                {
                  id: 'silabus',
                  step: '1',
                  label: `Silabus Pertemuan Juz ${activeJuz}`,
                  sub: activeJuz === 1 ? '4 Tahap (Hal. 1–40)' : '4 Tahap (Hal. 1–48)',
                  icon: BookOpen
                },
                {
                  id: 'rpp',
                  step: '2',
                  label: 'RPP 2 JP / Hari (70 Menit)',
                  sub: `Juz ${activeJuz} • ${currentPertemuanInfo.label} (${currentUnit.halaman})`,
                  icon: FileText
                },
                {
                  id: 'modul',
                  step: '3',
                  label: `Modul Tertanam Juz ${activeJuz}`,
                  sub: `PDF Lokal & Peraga (${currentUnit.halaman})`,
                  icon: Presentation
                },
                {
                  id: 'kontrol',
                  step: '4',
                  label: 'Kontrol Talaqqi',
                  sub: `Peserta ${activeClass}`,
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
                          ? 'bg-[#FFFDF9] text-[#053525] shadow-md'
                          : 'bg-white/5 hover:bg-white/10 text-[#D1FAE5]'
                      }`}
                    >
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center font-extrabold text-xs shrink-0 ${
                          isActive
                            ? 'bg-[#0A5C40] text-[#FFFDF9]'
                            : 'bg-[#053525] text-[#FDE68A]'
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
                              ? 'text-[#134E3A] font-semibold'
                              : 'text-[#D1FAE5]/75'
                          }`}
                        >
                          {nav.sub}
                        </div>
                      </div>
                    </button>
                    {idx < arr.length - 1 && (
                      <ChevronRight className="w-4 h-4 text-[#A7F3D0]/50 shrink-0" />
                    )}
                  </React.Fragment>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {/* LANGKAH 1: SILABUS INTERAKTIF BERBASIS PERTEMUAN & PEMILIH JALUR PROGRAM */}
        {activeStep === 'silabus' && (
          <div className="space-y-6">
            <div className="bg-[#FFFDF9] rounded-2xl p-5 sm:p-6 shadow-sm border border-[#C6DFD2] space-y-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-[#0A5C40] text-[#FFFDF9] text-xs font-extrabold">
                      BUKU AL-ISHLAH JUZ {activeJuz} ({activeJuz === 1 ? 'HAL. 1–40' : 'HAL. 1–48'})
                    </span>
                    <span className="px-2.5 py-0.5 rounded-md bg-[#E6F4EC] text-[#053525] text-xs font-bold">
                      {activeClass}
                    </span>
                    <span className="text-xs text-[#134E3A] font-medium">
                      {todayFormatted}
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#062E20]">
                    Silabus Program Unggulan — Al-Ishlah Juz {activeJuz}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#134E3A]">
                    Alokasi harian <strong>2 JP × 35 Menit (70 Menit/Hari)</strong>. Pilih jalur
                    target khatam di bawah ini untuk menghitung otomatis jumlah pertemuan tiap unit.
                  </p>
                </div>

                <div className="bg-[#F4FAF6] border border-[#C6DFD2] rounded-2xl p-4 min-w-[270px]">
                  <div className="flex items-center justify-between text-xs font-bold text-[#053525] mb-1.5">
                    <span>Ketuntasan Juz {activeJuz} ({activeClass})</span>
                    <span className="text-base font-extrabold text-[#0A5C40]">
                      {halaqahStats.percent}%
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-[#D1FAE5] rounded-full overflow-hidden mb-2">
                    <div
                      className="h-full bg-[#0A5C40] transition-all duration-500"
                      style={{ width: `${halaqahStats.percent}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-[#134E3A]">
                    <span>
                      Tuntas: <strong>{halaqahStats.tuntas}/{halaqahStats.total}</strong> Unit
                    </span>
                    <span>
                      Berjalan: <strong>{halaqahStats.berjalan}</strong> Unit
                    </span>
                  </div>
                </div>
              </div>

              {/* PEMILIHAN JALUR PROGRAM LANGSUNG DI HALAMAN SILABUS */}
              <div className="pt-3 border-t border-[#E6F4EC] space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#053525]">
                  <Calendar className="w-4 h-4 text-[#0A5C40]" />
                  <span>Pilih Jalur Target Khatam (Otomatis Menghitung Pertemuan Tiap Unit):</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {Object.values(JALUR_PROGRAM).map((track) => {
                    const isSelected = programTrack === track.id;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        onClick={() => {
                          setProgramTrack(track.id);
                          showToast(`Jalur Program diubah ke: ${track.judulLengkap}`);
                        }}
                        className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#053525] text-[#FFFDF9] border-[#053525] shadow-md'
                            : 'bg-[#F4FAF6] hover:bg-[#E6F4EC] text-[#062E20] border-[#A7CEBA]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-extrabold text-xs sm:text-sm">
                            {track.judulLengkap}
                          </span>
                          {isSelected && (
                            <CheckCircle2 className="w-4 h-4 text-[#FDE68A] shrink-0" />
                          )}
                        </div>
                        <p
                          className={`text-[11px] mt-1 ${
                            isSelected ? 'text-[#D1FAE5]' : 'text-[#134E3A]'
                          }`}
                        >
                          {track.ringkas}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Filter Tahap & Switcher Juz */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5 bg-[#FFFDF9] p-1.5 rounded-xl border border-[#C6DFD2] shadow-sm">
                <button
                  type="button"
                  onClick={() => setTahapFilter('Semua')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    tahapFilter === 'Semua'
                      ? 'bg-[#0A5C40] text-[#FFFDF9] shadow-sm'
                      : 'text-[#053525] hover:bg-[#E6F4EC]'
                  }`}
                >
                  Semua Tahap Juz {activeJuz} ({activeJuz === 1 ? 'Hal. 1–40' : 'Hal. 1–48'})
                </button>
                {availableTahapList.map((tName) => (
                  <button
                    key={tName}
                    type="button"
                    onClick={() => setTahapFilter(tName)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      tahapFilter === tName
                        ? 'bg-[#0A5C40] text-[#FFFDF9] shadow-sm'
                        : 'text-[#053525] hover:bg-[#E6F4EC]'
                    }`}
                  >
                    {tName.split('•')[0].trim()}
                  </button>
                ))}
              </div>

              <div className="text-xs text-[#134E3A] flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#0A5C40]" />
                <span>
                  Kartu berbingkai tegas menandakan{' '}
                  <strong>Titik Evaluasi / Munaqosyah Tahap</strong>
                </span>
              </div>
            </div>

            {/* Grid Kartu Unit Silabus */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredUnits.map((unit) => {
                const pInfo = formatPertemuanRange(unit);
                const prog = activeProgress[activeClass]?.[unit.id] || {
                  status: 'Belum Mulai',
                  updatedBy: '-',
                  updatedAt: '-'
                };

                const statusStyles = {
                  Tuntas: 'bg-emerald-100 text-emerald-950 border-emerald-400',
                  'Sedang Berjalan': 'bg-amber-50 text-amber-950 border-amber-300',
                  'Belum Mulai': 'bg-slate-100 text-slate-600 border-slate-200'
                };

                return (
                  <div
                    key={unit.id}
                    className={`bg-[#FFFDF9] rounded-2xl border transition-all flex flex-col justify-between p-5 shadow-sm hover:shadow-md ${
                      unit.milestone
                        ? 'border-[#0A5C40] ring-2 ring-[#0A5C40]/15'
                        : 'border-[#C6DFD2]'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="px-2.5 py-0.5 rounded-md bg-[#0A5C40] text-[#FFFDF9] text-[11px] font-bold">
                            {pInfo.label}
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-[#E6F4EC] text-[#053525] text-[11px] font-semibold">
                            {pInfo.jumlah}
                          </span>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-md bg-[#F4FAF6] border border-[#A7CEBA] text-[#053525] text-xs font-extrabold shrink-0">
                          {unit.halaman}
                        </span>
                      </div>

                      <div className="text-[11px] font-bold text-[#134E3A] mb-1.5">
                        Juz {unit.juz} • {unit.tahap}
                      </div>

                      {unit.milestone && (
                        <div className="mb-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#053525] text-[#FDE68A] text-[11px] font-extrabold">
                          <Award className="w-3.5 h-3.5" />
                          <span>EVALUASI KETUNTASAN TAHAP</span>
                        </div>
                      )}

                      <h3 className="font-extrabold text-base text-[#062E20] mb-2 leading-snug">
                        {unit.judul}
                      </h3>

                      <p className="text-xs text-[#134E3A] line-clamp-3 leading-relaxed mb-4">
                        {unit.ringkasan}
                      </p>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-[#E6F4EC]">
                      <div className="flex items-center justify-between gap-2">
                        <label className="text-[11px] font-bold text-[#134E3A]">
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

                      <div className="text-[11px] text-[#134E3A] bg-[#F4FAF6] px-3 py-1.5 rounded-lg flex items-center justify-between">
                        <span className="truncate">
                          Update: <strong className="text-[#062E20]">{prog.updatedBy}</strong>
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
                          className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#0A5C40] hover:bg-[#053525] text-[#FFFDF9] text-xs font-bold transition-all cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>Buka RPP 2 JP</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setSelectedUnitId(unit.id);
                            setActiveStep('modul');
                          }}
                          className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#E6F4EC] hover:bg-[#D1FAE5] text-[#053525] border border-[#A7CEBA] text-xs font-bold transition-all cursor-pointer"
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

        {/* LANGKAH 2: RPP DIGITAL DURASI 2 JP (35 MENIT × 2 = 70 MENIT) & LIVE TIMER */}
        {activeStep === 'rpp' && (
          <div className="space-y-6">
            <div className="no-print bg-[#FFFDF9] rounded-2xl p-4 sm:p-5 shadow-sm border border-[#C6DFD2] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveStep('silabus')}
                  className="px-3 py-2 rounded-xl bg-[#E6F4EC] hover:bg-[#D1FAE5] text-[#053525] text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Silabus</span>
                </button>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-[#134E3A]">
                    Pilih Unit Pertemuan Juz {activeJuz}
                  </label>
                  <select
                    value={selectedUnitId}
                    onChange={(e) => setSelectedUnitId(Number(e.target.value))}
                    className="text-xs sm:text-sm font-extrabold text-[#053525] bg-[#F4FAF6] border border-[#A7CEBA] rounded-xl px-3 py-1.5 focus:outline-none cursor-pointer max-w-md"
                  >
                    {activeCurriculum.map((u) => {
                      const pInfo = formatPertemuanRange(u);
                      return (
                        <option key={u.id} value={u.id}>
                          [Juz {u.juz} • {pInfo.label}] {u.halaman}: {u.judul}
                        </option>
                      );
                    })}
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 bg-[#03261A] text-[#FFFDF9] px-4 py-2.5 rounded-2xl">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#FDE68A]" />
                  <div>
                    <div className="text-[10px] text-[#D1FAE5] uppercase font-bold">
                      Timer Mengajar (2 JP × 35m)
                    </div>
                    <div className="text-lg font-mono font-extrabold text-[#FDE68A] leading-none">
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
                        ? 'bg-[#ECF5F0] text-[#053525]'
                        : 'bg-[#0A5C40] text-[#FFFDF9] border border-[#A7F3D0]/40'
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
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-[#D1FAE5] cursor-pointer"
                    title="Reset Timer 70:00 (2 JP × 35 Menit)"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#E6F4EC] hover:bg-[#D1FAE5] text-[#053525] border border-[#A7CEBA] text-xs font-bold transition-all cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Cetak / PDF RPP</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveStep('modul')}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0A5C40] hover:bg-[#053525] text-[#FFFDF9] text-xs font-extrabold transition-all cursor-pointer"
                >
                  <span>Buka Modul</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              className={`no-print px-4 py-2.5 rounded-xl text-xs font-bold flex flex-wrap items-center justify-between gap-2 border border-[#A7CEBA] ${activeTimerPhase.color}`}
            >
              <span>{activeTimerPhase.label}</span>
              <span>Alokasi Harian: 70 Menit (2 JP × 35 Menit)</span>
            </div>

            <div className="print-container bg-[#FFFDF9] rounded-3xl p-6 sm:p-10 shadow-sm border border-[#C6DFD2] space-y-6">
              <div className="border-b-2 border-[#0A5C40] pb-4 text-center space-y-1">
                <div className="text-xs font-extrabold uppercase tracking-widest text-[#134E3A]">
                  Rencana Pelaksanaan Pembelajaran (RPP) Harian — Program Unggulan Al-Qur'an
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#062E20]">
                  METODE AL-ISHLAH — JUZ {activeJuz} ({currentUnit.halaman.toUpperCase()})
                </h2>
                <p className="text-xs text-[#134E3A]">
                  {activeInstName} • {currentUnit.tahap} ({currentPertemuanInfo.label})
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F4FAF6] p-4 rounded-2xl border border-[#C6DFD2] text-xs sm:text-sm">
                <div className="space-y-1.5">
                  <div className="flex justify-between border-b border-[#C6DFD2] pb-1">
                    <span className="text-[#134E3A]">Nama Mu'allim:</span>
                    <span className="font-bold text-[#062E20]">
                      {activeUser.name} ({activeUser.code})
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-[#C6DFD2] pb-1">
                    <span className="text-[#134E3A]">Tahap / Pertemuan:</span>
                    <span className="font-bold text-[#0A5C40]">
                      {currentPertemuanInfo.label} ({currentPertemuanInfo.jumlah})
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#134E3A]">Rombel / Halaqah:</span>
                    <span className="font-semibold text-[#062E20]">
                      {activeClass} • {todayFormatted}
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between border-b border-[#C6DFD2] pb-1">
                    <span className="text-[#134E3A]">Materi Pokok:</span>
                    <span className="font-bold text-[#062E20]">{currentUnit.judul}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#C6DFD2] pb-1">
                    <span className="text-[#134E3A]">Acuan Buku:</span>
                    <span className="font-bold text-[#0A5C40]">
                      Buku Al-Ishlah Juz {activeJuz} ({currentUnit.halaman})
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#134E3A]">Alokasi Pertemuan:</span>
                    <span className="font-semibold text-[#062E20]">
                      2 JP / Hari (35 Menit × 2 = 70 Menit)
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl border border-[#C6DFD2] bg-[#F4FAF6]">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0A5C40] mb-1.5">
                    A. Tujuan Pembelajaran (TP)
                  </h3>
                  <p className="text-xs sm:text-sm text-[#062E20] leading-relaxed">
                    {currentUnit.tujuan}
                  </p>
                </div>

                <div className="p-4 rounded-2xl border border-[#A7CEBA] bg-[#E6F4EC]/70">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#053525] mb-1.5">
                    B. Motto Penguat Kefasihan Kelas
                  </h3>
                  <p className="text-xs sm:text-sm font-bold text-[#062E20] italic leading-relaxed">
                    "{currentUnit.motto}"
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#053525] mb-3">
                  C. Langkah-Langkah Pembelajaran Harian 2 JP (35 Menit × 2 = 70 Menit)
                </h3>
                <div className="overflow-x-auto border border-[#C6DFD2] rounded-2xl">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-[#0A5C40] text-[#FFFDF9]">
                      <tr>
                        <th className="py-3 px-4 font-bold w-52">Tahap & Alokasi Waktu</th>
                        <th className="py-3 px-4 font-bold">
                          Aktivitas Mu'allim & Peserta Didik
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#C6DFD2]">
                      <tr>
                        <td className="py-3.5 px-4 font-bold text-[#053525] bg-[#F4FAF6] align-top">
                          1. Pembukaan & Muroja'ah Klasikal
                          <span className="block text-xs font-normal text-[#134E3A] mt-0.5">
                            10 Menit (Menit 0–10)
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-[#062E20] space-y-1">
                          <p>
                            • Mu'allim membuka majelis dengan salam, doa pembuka belajar Al-Qur'an,
                            ikrar niat, dan <em>muroja'ah</em> halaman sebelumnya secara serempak.
                          </p>
                          <p>• Ringkasan Materi: {currentUnit.ringkasan}</p>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3.5 px-4 font-bold text-[#053525] bg-[#ECF5F0]/70 align-top">
                          2. Talqin & Klasikal Tahqiq
                          <span className="block text-xs font-normal text-[#134E3A] mt-0.5">
                            15 Menit (Menit 10–25)
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-[#062E20] space-y-1">
                          <p>
                            • Mu'allim menampilkan materi <strong>{currentUnit.halaman}</strong>{' '}
                            dari Modul Tertanam Juz {activeJuz} di proyektor.
                          </p>
                          <p>
                            • Mu'allim mencontohkan pelafalan tiap baris secara <em>tahqiq</em>{' '}
                            dengan suara lantang, lalu peserta menirukan bersama minimal 3 kali pengulangan.
                          </p>
                          <p className="text-xs text-[#0A5C40] font-semibold">
                            • Panduan Kefasihan Mu'allim: {currentUnit.panduanMuallim}
                          </p>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3.5 px-4 font-bold text-[#053525] bg-[#F4FAF6] align-top">
                          3. Talaqqi Privat (Satu per Satu)
                          <span className="block text-xs font-normal text-[#134E3A] mt-0.5">
                            30 Menit (Menit 25–55)
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-[#062E20] space-y-1">
                          <p>
                            • Setiap peserta maju berhadapan langsung dengan Mu'allim untuk
                            menyetorkan bacaan <strong>{currentUnit.halaman}</strong> secara teliti.
                          </p>
                          <p>
                            • Peserta yang menunggu giliran melakukan baca-simak berpasangan
                            (<em>peer-drill</em>) agar lisan aktif berlatih sepanjang sesi.
                          </p>
                          <p>
                            • Mu'allim mencatat capaian (<em>Lancar/Naik</em> atau{' '}
                            <em>Mengulang</em>) di tab Kontrol Talaqqi.
                          </p>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3.5 px-4 font-bold text-[#053525] bg-[#ECF5F0]/70 align-top">
                          4. Pendalaman Makhroj & Doa
                          <span className="block text-xs font-normal text-[#134E3A] mt-0.5">
                            10 Menit (Menit 55–65)
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-[#062E20] space-y-1">
                          <p>
                            • Latihan identifikasi hukum bacaan secara acak di kartu peraga/proyektor
                            untuk memastikan pemahaman kaidah tajwid & makhraj.
                          </p>
                          <p>
                            • Pembiasaan hafalan doa harian atau ayat pilihan pada modul.
                          </p>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3.5 px-4 font-bold text-[#053525] bg-[#F4FAF6] align-top">
                          5. Evaluasi & Penutup Majelis
                          <span className="block text-xs font-normal text-[#134E3A] mt-0.5">
                            5 Menit (Menit 65–70)
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-[#062E20] space-y-1">
                          <p>
                            • Mu'allim mengulas makhroj atau kaidah yang paling sering keliru selama
                            sesi talaqqi.
                          </p>
                          <p>
                            • Pengiriman laporan WhatsApp kepada wali peserta dan doa penutup majelis.
                          </p>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="pt-8 grid grid-cols-2 gap-8 text-center text-xs sm:text-sm">
                <div className="space-y-16">
                  <div>
                    <p className="text-[#134E3A]">Mengetahui,</p>
                    <p className="font-bold text-[#062E20]">
                      Kepala {activeInstName} / Koordinator Al-Qur'an
                    </p>
                  </div>
                  <div>
                    <p className="font-bold underline text-[#062E20]">
                      _____________________________
                    </p>
                    <p className="text-xs text-[#134E3A]">NIP / NUPTK / Kode Lembaga.</p>
                  </div>
                </div>

                <div className="space-y-16">
                  <div>
                    <p className="text-[#134E3A]">{todayFormatted}</p>
                    <p className="font-bold text-[#062E20]">
                      Mu'allim Pengampu {activeClass}
                    </p>
                  </div>
                  <div>
                    <p className="font-bold underline text-[#062E20]">{activeUser.name}</p>
                    <p className="text-xs text-[#134E3A]">
                      Kode Mu'allim: {activeUser.code}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* LANGKAH 3: MODUL TERTANAM DI APLIKASI (PDF LOKAL & KARTU PERAGA DIGITAL) */}
        {activeStep === 'modul' && (
          <div className="space-y-5">
            <div className="bg-[#FFFDF9] rounded-2xl p-4 shadow-sm border border-[#C6DFD2] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveStep('rpp')}
                  className="px-3 py-2 rounded-xl bg-[#E6F4EC] hover:bg-[#D1FAE5] text-[#053525] text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Kembali ke RPP</span>
                </button>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-[#134E3A]">
                    Unit Pertemuan Juz {activeJuz} & Acuan Halaman
                  </label>
                  <select
                    value={selectedUnitId}
                    onChange={(e) => setSelectedUnitId(Number(e.target.value))}
                    className="text-xs sm:text-sm font-extrabold text-[#053525] bg-[#F4FAF6] border border-[#A7CEBA] rounded-xl px-3 py-1.5 focus:outline-none cursor-pointer max-w-md"
                  >
                    {activeCurriculum.map((u) => {
                      const pInfo = formatPertemuanRange(u);
                      return (
                        <option key={u.id} value={u.id}>
                          [Juz {u.juz} • {pInfo.label}] {u.halaman}: {u.judul}
                        </option>
                      );
                    })}
                  </select>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveStep('kontrol')}
                className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0A5C40] hover:bg-[#053525] text-[#FFFDF9] text-xs font-bold transition-all cursor-pointer"
              >
                <span>Lanjut ke Kontrol Talaqqi</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Banner Kartu Peraga Digital Tertanam */}
            <div className="bg-gradient-to-r from-[#053525] to-[#0A5C40] text-[#FFFDF9] rounded-3xl p-5 sm:p-6 shadow-md space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-lg bg-[#ECF5F0] text-[#053525] text-xs font-extrabold">
                      Juz {activeJuz} • Acuan Buku: {currentUnit.halaman}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-white/15 text-[#D1FAE5] text-xs font-bold">
                      {currentPertemuanInfo.label} • {currentPertemuanInfo.jumlah}
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold">{currentUnit.judul}</h2>
                  <div className="flex items-start gap-2 text-xs sm:text-sm text-[#FDE68A] bg-black/20 p-3 rounded-xl border border-[#A7F3D0]/25">
                    <Volume2 className="w-4 h-4 text-[#FDE68A] shrink-0 mt-0.5" />
                    <span className="font-semibold">"{currentUnit.motto}"</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setProjectorMode(true)}
                    className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#FFFDF9] hover:bg-[#D1FAE5] text-[#053525] font-extrabold text-sm shadow-lg transition-all cursor-pointer"
                  >
                    <Maximize2 className="w-4 h-4" />
                    <span>Mode Proyektor Layar Penuh</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => localPdfPickerRef.current?.click()}
                    className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 text-[#FFFDF9] border border-white/25 font-bold text-xs transition-all cursor-pointer"
                  >
                    <FolderOpen className="w-4 h-4 text-[#FDE68A]" />
                    <span>Pilih File PDF Lokal (.pdf)</span>
                  </button>
                  <input
                    ref={localPdfPickerRef}
                    type="file"
                    accept="application/pdf"
                    onChange={handleSelectLocalPdfFile}
                    className="hidden"
                  />
                </div>
              </div>

              {/* Kotak Contoh Lafadz Arab Tertanam untuk Latihan Klasikal */}
              <div className="bg-black/25 border border-[#A7F3D0]/30 rounded-2xl p-4 space-y-1.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#A7F3D0]">
                  Peraga Contoh Bacaan & Latihan Klasikal ({currentUnit.halaman}):
                </div>
                <div
                  dir="rtl"
                  className="text-xl sm:text-2xl font-bold text-[#FFFDF9] leading-loose tracking-wide pt-1"
                >
                  {currentUnit.contohBacaan}
                </div>
              </div>
            </div>

            {/* Frame Buku PDF Lokal Tertanam (Folder /public) */}
            <div className="bg-[#FFFDF9] rounded-3xl border border-[#C6DFD2] shadow-sm overflow-hidden">
              <div className="bg-[#F4FAF6] border-b border-[#C6DFD2] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#0A5C40]" />
                    <h3 className="font-extrabold text-sm sm:text-base text-[#062E20]">
                      Modul PDF Tertanam — Metode Al-Ishlah Juz {activeJuz} (
                      {activeJuz === 1 ? 'Hal. 1–40' : 'Hal. 1–48'})
                    </h3>
                  </div>
                  <p className="text-xs text-[#134E3A]">
                    Sumber file tertanam:{' '}
                    <code className="bg-[#E6F4EC] text-[#053525] px-1.5 py-0.5 rounded font-bold">
                      public/modul-al-ishlah-juz-{activeJuz}.pdf
                    </code>{' '}
                    • Gulir ke{' '}
                    <strong className="text-[#053525] bg-[#D1FAE5] px-1.5 py-0.5 rounded">
                      {currentUnit.halaman}
                    </strong>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleSwitchJuz(activeJuz === 1 ? 2 : 1)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0A5C40] hover:bg-[#053525] text-[#FFFDF9] text-xs font-bold transition-all cursor-pointer"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Pindah ke Juz {activeJuz === 1 ? 2 : 1}</span>
                  </button>
                </div>
              </div>

              <div className="w-full h-[72vh] min-h-[540px] sm:h-[760px] bg-[#E6F4EC]">
                <iframe
                  src={activePdfSrc}
                  className="w-full h-full border-0"
                  title={`Modul PDF Tertanam Metode Al-Ishlah Juz ${activeJuz}`}
                />
              </div>
            </div>
          </div>
        )}

        {/* LANGKAH 4: BUKU KONTROL TALAQQI PESERTA (MENDUKUNG JUZ 1 & JUZ 2) */}
        {activeStep === 'kontrol' && (
          <div className="space-y-6">
            <div className="bg-[#FFFDF9] rounded-2xl p-5 sm:p-6 shadow-sm border border-[#C6DFD2] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-md bg-[#0A5C40] text-[#FFFDF9] text-xs font-extrabold">
                    {activeClass}
                  </span>
                  <span className="text-xs text-[#134E3A]">
                    Penyimak: <strong>{activeUser.name}</strong>
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#062E20]">
                  Buku Kontrol Talaqqi & Laporan Wali Peserta (Juz 1 & Juz 2)
                </h2>
                <p className="text-xs sm:text-sm text-[#134E3A] mt-0.5">
                  Catat jenjang buku (<strong>Juz 1 Hal. 1–40</strong> atau{' '}
                  <strong>Juz 2 Hal. 1–48</strong>) dan hasil simakan harian pada{' '}
                  <strong>{activeClass}</strong>.
                </p>
              </div>

              {isAdmin ? (
                <form onSubmit={handleAddStudent} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={newStudentName}
                    onChange={(e) => setNewStudentName(e.target.value)}
                    placeholder={`Nama peserta baru ${activeClass}...`}
                    className="px-3.5 py-2.5 rounded-xl border border-[#A7CEBA] bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0A5C40] w-48 sm:w-60"
                  />
                  <button
                    type="submit"
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0A5C40] hover:bg-[#053525] text-[#FFFDF9] text-xs sm:text-sm font-bold transition-all cursor-pointer shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Tambah Peserta</span>
                  </button>
                </form>
              ) : (
                <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#E6F4EC] border border-[#A7CEBA] text-[#053525] text-xs font-semibold">
                  <Lock className="w-4 h-4 text-[#0A5C40] shrink-0" />
                  <span>
                    Mode Guru: Anda dapat menilai talaqqi peserta (penambahan/penghapusan peserta oleh Admin).
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-[#134E3A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchStudent}
                  onChange={(e) => setSearchStudent(e.target.value)}
                  placeholder="Cari nama peserta..."
                  className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#FFFDF9] border border-[#C6DFD2] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0A5C40]"
                />
              </div>

              <div className="text-xs text-[#134E3A]">
                Total Peserta di <strong>{activeClass}</strong>:{' '}
                <strong>{classStudents.length} Orang</strong>
              </div>
            </div>

            <div className="bg-[#FFFDF9] rounded-3xl border border-[#C6DFD2] shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-[#0A5C40] text-[#FFFDF9]">
                    <tr>
                      <th className="py-3.5 px-4 font-bold">Nama Peserta / Siswa</th>
                      <th className="py-3.5 px-4 font-bold w-28 text-center">Buku Juz</th>
                      <th className="py-3.5 px-4 font-bold w-24 text-center">Halaman</th>
                      <th className="py-3.5 px-4 font-bold w-40">Hasil Simakan</th>
                      <th className="py-3.5 px-4 font-bold">
                        Catatan Tajwid / Makhroj
                      </th>
                      <th className="py-3.5 px-4 font-bold">Penyimak Terakhir</th>
                      <th className="py-3.5 px-4 font-bold text-center w-36">
                        {isAdmin ? 'Aksi & Laporan' : 'Laporan WA'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#C6DFD2]">
                    {classStudents.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-8 text-center text-[#134E3A]">
                          Belum ada data peserta di {activeClass}.{' '}
                          {isAdmin
                            ? 'Silakan tambahkan nama peserta di atas.'
                            : 'Hubungi Admin Utama untuk menambahkan daftar peserta rombel ini.'}
                        </td>
                      </tr>
                    ) : (
                      classStudents.map((student) => {
                        const isLancar = student.status === 'Lancar / Naik';
                        const studentJuz = student.juz || 1;
                        const maxHal = studentJuz === 1 ? 40 : 48;
                        return (
                          <tr
                            key={student.id}
                            className="hover:bg-[#F4FAF6] transition-colors"
                          >
                            <td className="py-3.5 px-4 font-bold text-[#062E20]">
                              {student.nama}
                            </td>

                            <td className="py-3.5 px-4 text-center">
                              <select
                                value={studentJuz}
                                onChange={(e) =>
                                  handleUpdateStudent(
                                    student.id,
                                    'juz',
                                    Number(e.target.value)
                                  )
                                }
                                className="font-extrabold text-xs text-[#053525] bg-[#E6F4EC] border border-[#A7CEBA] rounded-lg px-2 py-1.5 cursor-pointer focus:outline-none"
                              >
                                <option value={1}>Juz 1</option>
                                <option value={2}>Juz 2</option>
                              </select>
                            </td>

                            <td className="py-3.5 px-4 text-center">
                              <input
                                type="number"
                                min={1}
                                max={maxHal}
                                value={student.halaman}
                                onChange={(e) =>
                                  handleUpdateStudent(
                                    student.id,
                                    'halaman',
                                    Math.min(maxHal, Math.max(1, Number(e.target.value)))
                                  )
                                }
                                className="w-16 text-center font-extrabold text-[#053525] bg-[#F4FAF6] border border-[#A7CEBA] rounded-lg py-1.5 focus:outline-none focus:ring-2 focus:ring-[#0A5C40]"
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
                                    ? 'bg-emerald-100 text-emerald-950 border-emerald-400'
                                    : 'bg-amber-50 text-amber-950 border-amber-300'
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
                                placeholder="Catatan tajwid / makhroj..."
                                className="w-full min-w-[180px] px-3 py-1.5 rounded-lg border border-[#A7CEBA] bg-white text-xs text-[#062E20] focus:outline-none focus:ring-2 focus:ring-[#0A5C40]"
                              />
                            </td>

                            <td className="py-3.5 px-4 text-xs">
                              <div className="font-semibold text-[#062E20]">
                                {student.penyimak}
                              </div>
                              <div className="text-[11px] text-[#134E3A]">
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
                                      ? 'bg-[#0A5C40] text-[#FFFDF9]'
                                      : 'bg-[#E6F4EC] hover:bg-[#D1FAE5] text-[#053525] border border-[#A7CEBA]'
                                  }`}
                                  title="Salin Laporan WhatsApp Wali Peserta"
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