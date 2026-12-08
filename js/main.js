document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  /* 1. LOCALIZATION DATA (8 LANGUAGES: ID, EN, RU, FR, MS, ZH, JA, AR) */
  const LANGUAGES = [
    { code: "id", label: "Bahasa Indonesia", dir: "ltr" },
    { code: "en", label: "English", dir: "ltr" },
    { code: "ru", label: "Русский", dir: "ltr" },
    { code: "fr", label: "Français", dir: "ltr" },
    { code: "ms", label: "Bahasa Melayu", dir: "ltr" },
    { code: "zh", label: "中文", dir: "ltr" },
    { code: "ja", label: "日本語", dir: "ltr" },
    { code: "ar", label: "العربية", dir: "rtl" },
  ];

  const I18N = {
    id: {
      pageTitle:
        "My Worksheet - Aplikasi Akuntansi Online untuk Bisnis Indonesia",
      "nav.home": "Beranda",
      "nav.features": "Fitur",
      "nav.tutorial": "Tutorial",
      "nav.solutions": "Solusi",
      "nav.pricing": "Harga",
      "nav.help": "Bantuan",
      "nav.login": "Masuk",
      "nav.tryFree": "Coba Gratis",
      "nav.langLabel": "Bahasa",
      "nav.themeLabel": "Mode Gelap",
      "hero.badge": "Aplikasi Akuntansi Online Indonesia",
      "hero.title":
        'Keuangan Bisnis,<br />Lebih Jelas dalam<br /><span class="text-[#6D5AE6]">Satu Workspace.</span>',
      "hero.desc":
        "Catat transaksi, pantau arus kas, dan lihat laporan keuangan otomatis dalam satu sistem yang sederhana. Untuk bisnis jasa, dagang, manufaktur, dan restoran.",
      "hero.ctaPrimary": "Mulai Gratis",
      "hero.ctaSecondary": "Lihat Produk",
      "hero.check1": "Jurnal otomatis, selalu seimbang",
      "hero.check2": "Laporan keuangan real-time",
      "hero.check3": "Stok, PO, dan penjualan terhubung",
      "hero.check4": "AI Employee: catat melalui chat",
      "hero.meta": "Multi-Cabang · Multi-Mata Uang · Multi-Perusahaan",
      "hero.floatGrowth": "Pertumbuhan Penjualan",
      "hero.floatReadyTitle": "Laporan Keuangan Siap",
      "hero.floatReadySub": "Real-time & Otomatis Seimbang",
      "hero.mockAutoReport": "Laporan Otomatis",
      "hero.mockPayReceived": "Pembayaran diterima",
      "hero.mockPayFrom": "Dari CV Maju Jaya",
      "hero.sideTx": "Transaksi",
      "hero.sideSales": "Penjualan",
      "hero.sideBuy": "Pembelian",
      "hero.sideStock": "Persediaan",
      "hero.sideReports": "Laporan",
      "hero.sideSettings": "Pengaturan",
      "hero.mockWelcome": "Selamat datang, PT Maju Bersama",
      "hero.mockCashBank": "Kas & Bank",
      "hero.mockExpense": "Pengeluaran",
      "hero.mockNetProfit": "Laba Bersih",
      "hero.mockCashFlow": "Arus Kas",
      "hero.mockRecentReports": "Laporan Terbaru",
      "hero.mockRep1": "Laporan Laba Rugi",
      "hero.mockRep1Sub": "Otomatis",
      "hero.mockRep2": "Neraca",
      "hero.mockRep2Sub": "Seimbang",
      "hero.mockRep3": "Arus Kas",
      "hero.mockRep3Sub": "Real-time",
      "hero.mockRep4": "Buku Besar",
      "hero.mockRep4Sub": "Per Akun",
      "hero.bar1Title": "Pembukuan Lengkap",
      "hero.bar1Desc":
        "Semua transaksi bisnis tercatat secara otomatis dan akurat.",
      "hero.bar2Title": "Laporan Keuangan",
      "hero.bar2Desc":
        "5 jenis laporan utama untuk analisis bisnis yang lebih baik.",
      "hero.bar3Title": "Perpajakan Terintegrasi",
      "hero.bar3Desc": "Hitung dan laporkan pajak dengan lebih mudah.",
      "hero.bar4Title": "Manajemen Persediaan",
      "hero.bar4Desc": "Pantau stok barang secara real-time.",
      "hero.bar5Title": "Akses Multi-User",
      "hero.bar5Desc": "Kolaborasi tim dengan hak akses yang aman.",
      "mitra.badge": "Mitra & Kolaborasi",
      "mitra.title": "Mitra yang sudah bekerja sama dengan My Worksheet",
      partners_subtitle: "MITRA KAMI",
      partners_title: "Kami bekerja sama dengan mitra terbaik",
      "sec.heading": "DIBANGUN DENGAN KEAMANAN DATA SEBAGAI DASAR",
      "sec.c1Title": "Data terpisah per perusahaan",
      "sec.c1Desc": "Setiap perusahaan hanya dapat membuka datanya sendiri.",
      "sec.c2Title": "Koneksi terenkripsi",
      "sec.c2Desc":
        "Seluruh akses melalui HTTPS dengan perlindungan header modern.",
      "sec.c3Title": "Cadangan harian",
      "sec.c3Desc": "Database dicadangkan otomatis setiap hari di cloud.",
      "sec.c4Title": "Kurs resmi Bank Indonesia",
      "sec.c4Desc":
        "Konversi mata uang memakai kurs referensi BI secara akurat.",
      "s1.badge": "1 • PEMBUKUAN, DIBERESKAN",
      "s1.title":
        'Tutup buku tanpa <span class="text-[#6D5AE6]">cari-cari selisih.</span>',
      "s1.desc":
        "My Worksheet menyusun jurnal umum, neraca saldo, laporan laba rugi, dan laporan arus kas secara otomatis. Keseimbangan debit dan kredit diverifikasi pada setiap entri, sehingga Anda tidak perlu lagi menelusuri selisih secara manual saat tutup buku.",
      "s1.cta1": "Mulai Gratis",
      "s1.cta2": "Lihat Produk",
      "s1.tag1": "• Jurnal Umum",
      "s1.tag2": "• Neraca Saldo",
      "s1.tag3": "• Laba Rugi",
      "s1.tag4": "• Arus Kas",
      "s1.cardHeader": "VERIFIKASI KESEIMBANGAN OTOMATIS",
      "s1.taxReady": "Pajak siap",
      "s1.tbTitle": "NERACA SALDO · MARET 2026",
      "s1.tbAmount": "JUMLAH (IDR)",
      "s1.tbCash": "Kas",
      "s1.tbAr": "Piutang Usaha",
      "s1.tbInv": "Persediaan",
      "s1.tbEq": "Peralatan",
      "s1.cardFooter":
        "Jurnal cocok • My Worksheet menyeimbangkannya secara otomatis.",
      "s2.badge": "2 • ALURNYA TERSUSUN",
      "s2.title": "Satu kali catat, semua laporan ikut tersusun.",
      "s2.desc":
        "Setiap transaksi melewati alur yang sama pada setiap periode. Anda cukup mencatatnya satu kali, kemudian seluruh laporan di atasnya tersusun secara otomatis.",
      "s2.step1T": "Transaksi dan nota masuk",
      "s2.step1D":
        "Penjualan, pengeluaran, atau faktur dicatat melalui aplikasi maupun chat AI Employee.",
      "s2.step2T": "Jurnal umum tersusun secara otomatis",
      "s2.step2D":
        "Sistem membentuk pasangan debit dan kredit yang langsung seimbang.",
      "s2.step3T": "Buku besar terisi per akun",
      "s2.step3D":
        "Saldo berjalan tiap akun diperbarui tanpa perlu pemindahan manual.",
      "s2.step4T": "Neraca saldo diverifikasi keseimbangannya",
      "s2.step4D":
        "Pemeriksaan otomatis memastikan total debit selalu sama dengan total kredit.",
      "s2.step5T": "Laporan keuangan siap digunakan",
      "s2.step5D":
        "Laba rugi, neraca, dan arus kas siap dibaca maupun diekspor kapan saja.",
      "s2.cardTopT": "Laporan Keuangan",
      "s2.cardTopD": "Laba Rugi, Neraca & Arus Kas Real-time",
      "s2.cardMidT": "Buku Besar & Neraca Saldo",
      "s2.cardMidD": "Mutasi otomatis dari setiap jurnal transaksi",
      "s2.cardBotT": "Transaksi & Nota Masuk",
      "s2.cardBotD": "Validasi keseimbangan sejak saat dicatat",
      "s3.badge": "3 • DASARNYA",
      "s3.title": "Angkanya cocok karena dijaga sejak dicatat.",
      "s3.desc":
        "Pembukuan jadi melelahkan ketika selisih baru ketahuan di akhir bulan. My Worksheet memindahkan pemeriksaannya ke saat Anda mencatat.",
      "s3.c1T": "Debit dan kredit diperiksa di setiap entri",
      "s3.c1D":
        "Selisih diketahui saat transaksi dicatat, bukan saat tutup buku. Neraca saldo di akhir periode cukup dibaca.",
      "s3.c2T": "Satu catatan, semua laporan",
      "s3.c2D":
        "Jurnal, buku besar, dan seluruh laporan keuangan bersumber dari transaksi yang sama. Koreksi satu transaksi, laporannya ikut berubah.",
      "s3.c3T": "Muat untuk usaha yang terus bertambah",
      "s3.c3D":
        "Satu akun dapat memegang beberapa perusahaan, banyak cabang, dan beberapa mata uang, dengan tampilan dalam delapan bahasa.",
      "s4.badge": "DARI DALAM APLIKASI",
      "s4.title":
        'Beginilah layar yang Anda<br class="hidden sm:inline" /> gunakan setiap hari.',
      "s4.tab1": "Dashboard",
      "s4.tab2": "Laba Rugi",
      "s4.tab3": "Neraca",
      "s4.tab4": "Arus Kas",
      "s4.tab5": "Hutang & Piutang",
      "s4.tab6": "Purchase Order",
      "s4.tab7": "Status PO dan SO",
      "s4.tab8": "Kendali Biaya",
      "s4.sampleData": "Data contoh",
      "tut.title": "Lihat cara kerja My Worksheet.",
      "tut.tab1": "Setup",
      "tut.tab2": "Transaksi",
      "tut.tab3": "Laporan",
      "tut.tab4": "AI Chat",
      "tut.status1": "Menyiapkan workspace...",
      "tut.status2": "Mencatat jurnal otomatis...",
      "tut.status3": "Menyusun neraca & laba rugi...",
      "tut.status4": "Mencatat lewat chat AI...",
      "tut.unmute": "Suara",
      "tut.mute": "Bisukan",
      "tut.warnTitle": "Pemutar video memerlukan server lokal (HTTP/HTTPS)",
      "tut.warnBtn": "Buka di YouTube",
      "s5.badge": "5 • UNTUK USAHA SEPERTI ANDA",
      "s5.title":
        "Alurnya berbeda untuk setiap jenis usaha. Bukunya tetap satu.",
      "s5.jasaT": "Jasa",
      "s5.jasa1": "Transaksi",
      "s5.jasa2": "Piutang",
      "s5.jasa3": "Pelunasan",
      "s5.jasa4": "Laba rugi",
      "s5.jasaSub": "Konsultan, agensi, klinik, biro.",
      "s5.dagangT": "Dagang",
      "s5.dagang1": "Purchase Order",
      "s5.dagang2": "Terima barang",
      "s5.dagang3": "Stok per cabang",
      "s5.dagang4": "Penjualan",
      "s5.dagangSub": "Toko, distributor, reseller, toko online.",
      "s5.manufT": "Manufaktur",
      "s5.manuf1": "Bahan baku",
      "s5.manuf2": "BOM",
      "s5.manuf3": "Produksi",
      "s5.manuf4": "Harga pokok",
      "s5.manufSub": "Pabrik kecil dan menengah, usaha olahan.",
      "s5.restoT": "Restoran",
      "s5.resto1": "Penjualan harian",
      "s5.resto2": "Resep",
      "s5.resto3": "Produksi",
      "s5.resto4": "Food cost",
      "s5.restoSub": "Restoran, kafe, katering.",
      "s5.note":
        "Jenis usaha yang tersedia mengikuti paket. Lihat tabel harga di bawah.",
      "s6.badge": "6 • HARGA YANG JELAS, TANPA KEJUTAN",
      "s6.title": "Mulai gratis, naik paket saat usaha Anda membutuhkannya.",
      "s6.billMonthly": "Bulanan",
      "s6.bill3m": "3 Bulan",
      "s6.bill6m": "6 Bulan",
      "s6.billYearly": "Tahunan",
      "s6.saveBadge": "Hemat ~25%",
      "s6.freeDesc": "Untuk mencoba dan usaha jasa yang masih sederhana.",
      "s6.freeF1": "Jumlah Perusahaan: 1",
      "s6.freeF2": "Anggota Tim: Maks 1 (pemilik akun)",
      "s6.freeF3": "Jenis Usaha: Jasa saja",
      "s6.freeF4":
        "Laporan Keuangan: Hanya dapat dilihat (tidak dapat diekspor)",
      "s6.freeCta": "Mulai Gratis",
      "s6.basicDesc": "Untuk usaha jasa dan dagang yang mulai berkembang.",
      "s6.basicF1": "Jumlah Perusahaan: 1",
      "s6.basicF2": "Anggota Tim: Maks 2 anggota tim",
      "s6.basicF3": "Jenis Usaha: Jasa + Dagang",
      "s6.basicF4": "Laporan Keuangan: Lengkap + export PDF/Excel/CSV",
      "s6.basicCta": "Mulai Basic",
      "s6.popularBadge": "PALING DIPILIH",
      "s6.proDesc": "Untuk bisnis bertumbuh dengan banyak cabang dan manufaktur.",
      "s6.proF1": "Jumlah Perusahaan: 5",
      "s6.proF2": "Anggota Tim: Tanpa batas",
      "s6.proF3": "Jenis Usaha: Jasa + Dagang + Manufaktur + Restoran",
      "s6.proF4": "Laporan Keuangan: Lengkap + export PDF/Excel/CSV",
      "s6.proCta": "Coba Pro",
      "s6.corpDesc": "Untuk organisasi besar dengan kebutuhan khusus.",
      "s6.corpPrice": "Hubungi Kami",
      "s6.corpF1": "Jumlah Perusahaan: Tanpa batas",
      "s6.corpF2": "Anggota Tim: Tanpa batas",
      "s6.corpF3": "Jenis Usaha: Jasa + Dagang + Manufaktur + Restoran",
      "s6.corpF4": "Laporan Keuangan: Lengkap + export PDF/Excel/CSV",
      "s6.corpCta": "Hubungi Kami",
      "s6.detailLink": "Lihat Detail Harga",
      "s7.title": "Pertanyaan yang<br />sering diajukan",
      "s7.q1": "Apa itu My Worksheet?",
      "s7.a1":
        "My Worksheet adalah aplikasi akuntansi online untuk bisnis di Indonesia. Anda mencatat transaksi, lalu jurnal dan laporan keuangan (neraca, laba rugi, arus kas) tersusun otomatis. Dapat diakses dari browser, tanpa instalasi.",
      "s7.q2": "Apakah saya harus paham akuntansi untuk memakainya?",
      "s7.a2":
        "Tidak. Anda cukup mencatat transaksi harian seperti penjualan, pembelian, dan biaya operasional, lalu sistem menyusun jurnal secara otomatis. Tersedia juga menu Tutorial / Panduan sesuai jenis usaha Anda.",
      "s7.q3": "Bisakah dicoba gratis terlebih dahulu?",
      "s7.a3":
        "Bisa. Anda dapat memulai dengan paket Free atau memanfaatkan masa coba satu bulan tanpa memerlukan kartu kredit.",
      "s7.q4": "Jenis usaha apa saja yang didukung?",
      "s7.a4":
        "My Worksheet mendukung usaha Jasa, Dagang, Manufaktur, serta Restoran, kafe, dan katering.",
      "s7.q5": "Bisakah mengelola lebih dari satu perusahaan atau cabang?",
      "s7.a5":
        "Bisa. Satu akun dapat mengelola banyak cabang serta hingga 5 perusahaan pada paket Pro atau tanpa batas pada paket Corporate.",
      "s7.q6": "Apakah data saya aman?",
      "s7.a6":
        "Ya. Data dipisahkan per perusahaan, dilindungi koneksi terenkripsi HTTPS, dan dicadangkan secara otomatis setiap hari.",
      "s7.q7": "Apakah ada kontrak jangka panjang? Apakah paket dapat diganti?",
      "s7.a7":
        "Tidak ada kontrak mengikat. Anda dapat menaikkan atau mengganti paket langganan kapan saja sesuai perkembangan bisnis.",
      "s7.q8": "Bagaimana cara menghubungi tim My Worksheet?",
      "s7.a8":
        "Anda dapat menghubungi kami melalui email info@myworksheet.co.id atau melalui Pusat Bantuan resmi kami.",
      "s7.bottomPrompt": "Belum menemukan jawabannya?",
      "s7.bottomLink": "Kunjungi Pusat Bantuan",
      "s8.badge": "Lebih Mudah dengan #1 Ekosistem",
      "s8.title": "Ekosistem Terbaik yang Tumbuh Bersama Bisnis",
      "s8.desc":
        "Dari urusan pembukuan hingga pelanggan, semua terhubung dalam satu ekosistem yang bekerja otomatis.",
      "s8.c1T": "Lebih Mudah dengan Ekosistem Integrasi",
      "s8.c1D":
        "Setiap transaksi dan aktivitas bisnis tercatat dalam satu sistem yang saling sinkron tanpa perlu input berulang.",
      "s8.c2T": "Fitur-fitur Terlengkap",
      "s8.c2D":
        "Tersedia fitur akuntansi, pengelolaan stok, dan laporan keuangan otomatis untuk memaksimalkan bisnis Anda.",
      "s8.c3T": "Cukup Satu Pembayaran",
      "s8.c3D":
        "Dengan berlangganan, Anda bisa menggunakan berbagai modul My Worksheet sesuai kebutuhan.",
      "s8.float1": "Akuntansi",
      "s8.float2": "Stok & PO",
      "s8.float3": "AI Employee",
      "cta.badge1": "Gratis 30 Hari",
      "cta.badge2": "Tanpa Syarat",
      "cta.badge3": "Tanpa Batasan Fitur",
      "cta.title": "Tutup buku bulan ini tanpa mencari selisih.",
      "cta.desc":
        "Mulai dengan paket Free, masa coba satu bulan. Nikmati kemudahan mengelola pembukuan dan laporan keuangan bisnis Anda dalam satu workspace.",
      "cta.btn1": "Mulai Gratis",
      "cta.btn2": "Hubungi Kami",
      "footer.desc":
        "Solusi sederhana untuk pengelolaan keuangan bisnis di Indonesia. Mendukung multi-perusahaan, multi-cabang, dan multi-mata uang.",
      "footer.col1": "PRODUK",
      "footer.f1": "Fitur",
      "footer.f2": "Harga",
      "footer.f3": "Dashboard",
      "footer.f4": "Video Tutorial",
      "footer.col2": "BANTUAN",
      "footer.b1": "Tentang Kami",
      "footer.b2": "Pusat Bantuan",
      "footer.b3": "FAQ",
      "footer.col3": "LEGAL",
      "footer.l1": "Kebijakan Privasi",
      "footer.l2": "Syarat & Ketentuan",
      "footer.copy": "© 2026 My Worksheet. Semua hak dilindungi.",
    },
    en: {
      pageTitle:
        "My Worksheet - Online Accounting App for Indonesian Businesses",
      "nav.home": "Home",
      "nav.features": "Features",
      "nav.tutorial": "Tutorial",
      "nav.solutions": "Solutions",
      "nav.pricing": "Pricing",
      "nav.help": "Help",
      "nav.login": "Log In",
      "nav.tryFree": "Try Free",
      "nav.langLabel": "Language",
      "nav.themeLabel": "Dark Mode",
      "hero.badge": "Online Accounting App for Indonesian Businesses",
      "hero.title":
        'Business Finances,<br />Clearer in<br /><span class="text-[#6D5AE6]">One Workspace.</span>',
      "hero.desc":
        "Record transactions, track cash flow, and view automated financial reports in one simple system. Built for service, trading, manufacturing, and restaurant businesses.",
      "hero.ctaPrimary": "Start Free",
      "hero.ctaSecondary": "See the Product",
      "hero.check1": "Automatic journals, always balanced",
      "hero.check2": "Real-time financial reports",
      "hero.check3": "Stock, PO, and sales connected",
      "hero.check4": "AI Employee: record via chat",
      "hero.meta": "Multi-Branch · Multi-Currency · Multi-Company",
      "hero.floatGrowth": "Sales Growth",
      "hero.floatReadyTitle": "Financial Reports Ready",
      "hero.floatReadySub": "Real-time & Auto-Balanced",
      "hero.mockAutoReport": "Automatic Reports",
      "hero.mockPayReceived": "Payment received",
      "hero.mockPayFrom": "From CV Maju Jaya",
      "hero.sideTx": "Transactions",
      "hero.sideSales": "Sales",
      "hero.sideBuy": "Purchases",
      "hero.sideStock": "Inventory",
      "hero.sideReports": "Reports",
      "hero.sideSettings": "Settings",
      "hero.mockWelcome": "Welcome back, PT Maju Bersama",
      "hero.mockCashBank": "Cash & Bank",
      "hero.mockExpense": "Spending",
      "hero.mockNetProfit": "Net Profit",
      "hero.mockCashFlow": "Cash Flow",
      "hero.mockRecentReports": "Recent Reports",
      "hero.mockRep1": "Profit & Loss",
      "hero.mockRep1Sub": "Automated",
      "hero.mockRep2": "Balance Sheet",
      "hero.mockRep2Sub": "Balanced",
      "hero.mockRep3": "Cash Flow",
      "hero.mockRep3Sub": "Real-time",
      "hero.mockRep4": "General Ledger",
      "hero.mockRep4Sub": "By Account",
      "hero.bar1Title": "Complete Bookkeeping",
      "hero.bar1Desc":
        "All business transactions recorded automatically and accurately.",
      "hero.bar2Title": "Financial Reports",
      "hero.bar2Desc":
        "5 core financial report types for sharper business analysis.",
      "hero.bar3Title": "Integrated Tax",
      "hero.bar3Desc": "Calculate and prepare tax reports effortlessly.",
      "hero.bar4Title": "Inventory Management",
      "hero.bar4Desc": "Monitor stock levels across locations in real-time.",
      "hero.bar5Title": "Multi-User Access",
      "hero.bar5Desc": "Team collaboration with granular role permissions.",
      "mitra.badge": "Partners & Collaborations",
      "mitra.title": "Trusted partners collaborating with My Worksheet",
      partners_subtitle: "OUR PARTNERS",
      partners_title: "We work with the best partners",
      "sec.heading": "BUILT WITH DATA SECURITY AS THE FOUNDATION",
      "sec.c1Title": "Data isolated per company",
      "sec.c1Desc":
        "Each company can only access its own isolated workspace data.",
      "sec.c2Title": "Encrypted connection",
      "sec.c2Desc":
        "All access secured via HTTPS with modern security headers.",
      "sec.c3Title": "Daily backups",
      "sec.c3Desc": "Databases are automatically backed up daily in the cloud.",
      "sec.c4Title": "Official Bank Indonesia rates",
      "sec.c4Desc":
        "Currency conversions use official Bank Indonesia reference rates.",
      "s1.badge": "1 • BOOKKEEPING, SORTED",
      "s1.title":
        'Close the books without <span class="text-[#6D5AE6]">hunting for discrepancies.</span>',
      "s1.desc":
        "My Worksheet prepares your general journal, trial balance, income statement, and cash flow statement automatically. Debit and credit balances are verified on every entry, so you never trace discrepancies by hand at closing.",
      "s1.cta1": "Start Free",
      "s1.cta2": "See the Product",
      "s1.tag1": "• General Journal",
      "s1.tag2": "• Trial Balance",
      "s1.tag3": "• Income Statement",
      "s1.tag4": "• Cash Flow",
      "s1.cardHeader": "AUTOMATIC BALANCE VERIFICATION",
      "s1.taxReady": "Tax ready",
      "s1.tbTitle": "TRIAL BALANCE · MARCH 2026",
      "s1.tbAmount": "AMOUNT (IDR)",
      "s1.tbCash": "Cash",
      "s1.tbAr": "Accounts Receivable",
      "s1.tbInv": "Inventory",
      "s1.tbEq": "Equipment",
      "s1.cardFooter":
        "Journal matched • My Worksheet balances every entry automatically.",
      "s2.badge": "2 • A STRUCTURED FLOW",
      "s2.title": "Record once, every report follows.",
      "s2.desc":
        "Every transaction moves through the same structured flow each period. Record it once, and every financial report above it builds automatically.",
      "s2.step1T": "Transactions and receipts come in",
      "s2.step1D":
        "Sales, expenses, or invoices recorded via the web app or AI Employee chat.",
      "s2.step2T": "General journal is built automatically",
      "s2.step2D":
        "The system generates balanced double-entry debit and credit pairs instantly.",
      "s2.step3T": "General ledger fills in per account",
      "s2.step3D": "Running balances per account update without manual posting.",
      "s2.step4T": "Trial balance is verified automatically",
      "s2.step4D":
        "Automated checks guarantee total debits equal total credits at all times.",
      "s2.step5T": "Financial statements are ready to use",
      "s2.step5D":
        "Profit & loss, balance sheet, and cash flow ready to view or export anytime.",
      "s2.cardTopT": "Financial Statements",
      "s2.cardTopD": "Real-time Profit & Loss, Balance Sheet & Cash Flow",
      "s2.cardMidT": "General Ledger & Trial Balance",
      "s2.cardMidD": "Automated postings from every journal entry",
      "s2.cardBotT": "Transactions & Incoming Receipts",
      "s2.cardBotD": "Balance validation right from the moment of entry",
      "s3.badge": "3 • THE BASICS",
      "s3.title":
        "The numbers match because they are checked as they are entered.",
      "s3.desc":
        "Bookkeeping becomes exhausting when discrepancies only appear at month-end. My Worksheet moves verification to the moment you record.",
      "s3.c1T": "Debits and credits are checked on every entry",
      "s3.c1D":
        "Any mismatch is caught as the transaction is entered, not at closing. The period-end trial balance is simply ready to read.",
      "s3.c2T": "One record, every report",
      "s3.c2D":
        "The journal, ledger, and every financial statement originate from the same transaction. Edit once, and all reports update.",
      "s3.c3T": "Room to grow with your business",
      "s3.c3D":
        "One account can manage multiple companies, branches, and currencies, with an interface available in eight languages.",
      "s4.badge": "INSIDE THE APP",
      "s4.title":
        'This is the screen you<br class="hidden sm:inline" /> will use every day.',
      "s4.tab1": "Dashboard",
      "s4.tab2": "Profit & Loss",
      "s4.tab3": "Balance Sheet",
      "s4.tab4": "Cash Flow",
      "s4.tab5": "Payables & Receivables",
      "s4.tab6": "Purchase Order",
      "s4.tab7": "PO and SO Status",
      "s4.tab8": "Cost Control",
      "s4.sampleData": "Sample data",
      "tut.title": "See My Worksheet in action.",
      "tut.tab1": "Setup",
      "tut.tab2": "Transactions",
      "tut.tab3": "Reports",
      "tut.tab4": "AI Chat",
      "tut.status1": "Setting up workspace...",
      "tut.status2": "Auto-balancing journal...",
      "tut.status3": "Generating financial reports...",
      "tut.status4": "Recording via AI chat...",
      "tut.unmute": "Unmute",
      "tut.mute": "Mute",
      "tut.warnTitle": "Video player requires a local server (HTTP/HTTPS)",
      "tut.warnBtn": "Open on YouTube",
      "s5.badge": "5 • FOR BUSINESSES LIKE YOURS",
      "s5.title": "The workflow differs by business type. The books stay one.",
      "s5.jasaT": "Services",
      "s5.jasa1": "Transactions",
      "s5.jasa2": "Receivables",
      "s5.jasa3": "Payments",
      "s5.jasa4": "Profit & loss",
      "s5.jasaSub": "Consultants, agencies, clinics, bureaus.",
      "s5.dagangT": "Trading",
      "s5.dagang1": "Purchase Orders",
      "s5.dagang2": "Receive goods",
      "s5.dagang3": "Stock per branch",
      "s5.dagang4": "Sales",
      "s5.dagangSub": "Shops, distributors, resellers, online stores.",
      "s5.manufT": "Manufacturing",
      "s5.manuf1": "Raw materials",
      "s5.manuf2": "Bill of Materials",
      "s5.manuf3": "Production",
      "s5.manuf4": "Cost of goods",
      "s5.manufSub": "Small and medium factories, food & goods processors.",
      "s5.restoT": "Restaurant",
      "s5.resto1": "Daily sales",
      "s5.resto2": "Recipes",
      "s5.resto3": "Production",
      "s5.resto4": "Food cost",
      "s5.restoSub": "Restaurants, cafes, caterers.",
      "s5.note":
        "Available business types depend on your selected plan. See the pricing table below.",
      "s6.badge": "6 • CLEAR PRICING, NO SURPRISES",
      "s6.title": "Start free, upgrade as your business grows.",
      "s6.billMonthly": "Monthly",
      "s6.bill3m": "3 Months",
      "s6.bill6m": "6 Months",
      "s6.billYearly": "Yearly",
      "s6.saveBadge": "Save ~25%",
      "s6.freeDesc": "To try it out and run a simple service business.",
      "s6.freeF1": "Number of Companies: 1",
      "s6.freeF2": "Team Members: Max 1 (account owner)",
      "s6.freeF3": "Business Type: Services only",
      "s6.freeF4": "Financial Reports: View only (no export)",
      "s6.freeCta": "Start Free",
      "s6.basicDesc": "For service and trading businesses starting to grow.",
      "s6.basicF1": "Number of Companies: 1",
      "s6.basicF2": "Team Members: Max 2 team members",
      "s6.basicF3": "Business Type: Services + Trading",
      "s6.basicF4": "Financial Reports: Full + PDF/Excel/CSV export",
      "s6.basicCta": "Start Basic",
      "s6.popularBadge": "MOST POPULAR",
      "s6.proDesc":
        "For growing businesses with many branches and manufacturing.",
      "s6.proF1": "Number of Companies: 5",
      "s6.proF2": "Team Members: Unlimited",
      "s6.proF3": "Business Type: Services + Trading + Manufacturing + Restaurant",
      "s6.proF4": "Financial Reports: Full + PDF/Excel/CSV export",
      "s6.proCta": "Try Pro",
      "s6.corpDesc": "For large organizations with special needs.",
      "s6.corpPrice": "Contact Us",
      "s6.corpF1": "Number of Companies: Unlimited",
      "s6.corpF2": "Team Members: Unlimited",
      "s6.corpF3":
        "Business Type: Services + Trading + Manufacturing + Restaurant",
      "s6.corpF4": "Financial Reports: Full + PDF/Excel/CSV export",
      "s6.corpCta": "Contact Us",
      "s6.detailLink": "See Full Pricing",
      "s7.title": "Frequently<br />asked questions",
      "s7.q1": "What is My Worksheet?",
      "s7.a1":
        "My Worksheet is an online accounting application for businesses in Indonesia. You record transactions, and journals and financial reports (balance sheet, profit and loss, cash flow) are prepared automatically. It runs in your browser with nothing to install.",
      "s7.q2": "Do I need to know accounting to use it?",
      "s7.a2":
        "No. You just record everyday transactions such as sales, purchases, and expenses, and the system creates the journals for you. The app also has a step-by-step Tutorial / Guide menu matched to your type of business.",
      "s7.q3": "Can I try it for free first?",
      "s7.a3":
        "Yes! You can start using the Free plan or take advantage of the one-month trial with no credit card required.",
      "s7.q4": "Which types of business are supported?",
      "s7.a4":
        "My Worksheet supports Services, Trading, Manufacturing, as well as Restaurants, cafes, and catering businesses.",
      "s7.q5": "Can I manage more than one company or branch?",
      "s7.a5":
        "Yes. One account can manage multiple branches and up to 5 companies on Pro or unlimited entities on Corporate.",
      "s7.q6": "Is my data safe?",
      "s7.a6":
        "Yes. Data is strictly isolated per company, protected by encrypted HTTPS connections, and backed up automatically every day.",
      "s7.q7": "Is there a long-term contract? Can I change plans?",
      "s7.a7":
        "No long-term lock-in contracts. You can upgrade or switch plans anytime as your business evolves.",
      "s7.q8": "How do I contact the My Worksheet team?",
      "s7.a8":
        "You can reach our team via email at info@myworksheet.co.id or through our official Help Center.",
      "s7.bottomPrompt": "Can't find your answer?",
      "s7.bottomLink": "Visit the Help Center",
      "s8.badge": "Easier with the #1 Ecosystem",
      "s8.title": "The Best Ecosystem That Grows With Your Business",
      "s8.desc":
        "From bookkeeping to customer operations, everything connects in one automated ecosystem.",
      "s8.c1T": "Simpler with an Integrated Ecosystem",
      "s8.c1D":
        "Every transaction and business activity is recorded in one synchronized system without repetitive data entry.",
      "s8.c2T": "Complete All-in-One Features",
      "s8.c2D":
        "Includes accounting, inventory control, and real-time financial reporting to scale your business.",
      "s8.c3T": "One Unified Subscription",
      "s8.c3D":
        "With a single subscription, access every My Worksheet module tailored to your operational needs.",
      "s8.float1": "Accounting",
      "s8.float2": "Stock & PO",
      "s8.float3": "AI Employee",
      "cta.badge1": "30-Day Free Trial",
      "cta.badge2": "No Strings Attached",
      "cta.badge3": "Full Feature Access",
      "cta.title": "Close this month's books without hunting for differences.",
      "cta.desc":
        "Start with the Free plan and a one-month trial. Experience effortless bookkeeping and financial reporting in one unified workspace.",
      "cta.btn1": "Start Free",
      "cta.btn2": "Contact Us",
      "footer.desc":
        "A simple solution for business financial management in Indonesia. Supporting multi-company, multi-branch, and multi-currency operations.",
      "footer.col1": "PRODUCT",
      "footer.f1": "Features",
      "footer.f2": "Pricing",
      "footer.f3": "Dashboard",
      "footer.f4": "Video Tutorials",
      "footer.col2": "SUPPORT",
      "footer.b1": "About Us",
      "footer.b2": "Help Center",
      "footer.b3": "FAQ",
      "footer.col3": "LEGAL",
      "footer.l1": "Privacy Policy",
      "footer.l2": "Terms & Conditions",
      "footer.copy": "© 2026 My Worksheet. All rights reserved.",
    },
    ru: {
      pageTitle:
        "My Worksheet — Онлайн-бухгалтерия для бизнеса",
      "nav.home": "Главная",
      "nav.features": "Функции",
      "nav.tutorial": "Обучение",
      "nav.solutions": "Решения",
      "nav.pricing": "Тарифы",
      "nav.help": "Помощь",
      "nav.login": "Войти",
      "nav.tryFree": "Попробовать бесплатно",
      "nav.langLabel": "Язык",
      "nav.themeLabel": "Тёмная тема",
      "hero.badge": "Облачная бухгалтерия для бизнеса",
      "hero.title":
        'Финансы бизнеса,<br />яснее в <br /><span class="text-[#6D5AE6]">одном окне.</span>',
      "hero.desc":
        "Ведите учёт операций, контролируйте денежный поток и получайте автоматическую отчётность в одной простой системе. Для услуг, торговли, производства и ресторанов.",
      "hero.ctaPrimary": "Начать бесплатно",
      "hero.ctaSecondary": "Смотреть продукт",
      "hero.check1": "Автопроводки, всегда в балансе",
      "hero.check2": "Финансовые отчёты в реальном времени",
      "hero.check3": "Склад, закупки и продажи связаны",
      "hero.check4": "ИИ-сотрудник: учёт через чат",
      "hero.meta": "Мультифилиальность · Мультивалютность · Несколько компаний",
      "hero.floatGrowth": "Рост продаж",
      "hero.floatReadyTitle": "Отчёты готовы",
      "hero.floatReadySub": "В реальном времени и в балансе",
      "hero.bar1Title": "Полный бухучёт",
      "hero.bar1Desc":
        "Все бизнес-операции фиксируются автоматически и без ошибок.",
      "hero.bar2Title": "Финансовые отчёты",
      "hero.bar2Desc":
        "5 ключевых отчётов для глубокого анализа эффективности бизнеса.",
      "hero.bar3Title": "Встроенные налоги",
      "hero.bar3Desc":
        "Простой расчёт и подготовка налоговой отчётности.",
      "hero.bar4Title": "Управление складом",
      "hero.bar4Desc":
        "Контроль остатков товаров по филиалам в реальном времени.",
      "hero.bar5Title": "Многопользовательский доступ",
      "hero.bar5Desc":
        "Совместная работа команды с гибкими правами доступа.",
      partners_subtitle: "НАШИ ПАРТНЁРЫ",
      partners_title: "Мы работаем с лучшими партнёрами",
      "sec.heading": "БЕЗОПАСНОСТЬ ДАННЫХ В ОСНОВЕ СИСТЕМЫ",
      "sec.c1Title": "Изоляция данных по компаниям",
      "sec.c1Desc":
        "Каждая компания имеет доступ только к своим изолированным данным.",
      "sec.c2Title": "Шифрованное соединение",
      "sec.c2Desc":
        "Доступ защищён протоколом HTTPS и современными заголовками безопасности.",
      "sec.c3Title": "Ежедневное резервирование",
      "sec.c3Desc":
        "База данных автоматически копируется в облако каждый день.",
      "sec.c4Title": "Официальные курсы Bank Indonesia",
      "sec.c4Desc":
        "Конвертация валют по актуальным справочным курсам ЦБ.",
      "s1.title":
        'Закрывайте месяц без <span class="text-[#6D5AE6]">поиска расхождений.</span>',
      "s1.desc":
        "My Worksheet автоматически формирует журнал проводок, оборотно-сальдовую ведомость, отчёт о прибылях и убытках и движение денежных средств. Дебет и кредит сверяются при каждой записи.",
      "s1.cta1": "Начать бесплатно",
      "s1.cta2": "Смотреть продукт",
      "s1.tag1": "• Журнал операций",
      "s1.tag2": "• Оборотно-сальдовая",
      "s1.tag3": "• Прибыли и убытки",
      "s1.tag4": "• Денежный поток",
      "s2.title": "Одна запись — и все отчёты готовы.",
      "s2.desc":
        "Каждая операция проходит единый цикл учёта. Достаточно внести данные один раз, чтобы система автоматически обновила всю финансовую отчётность.",
      "s2.step1T": "Поступают операции и чеки",
      "s2.step1D":
        "Продажи, расходы и счета вносятся через веб-приложение или чат с ИИ-сотрудником.",
      "s2.step2T": "Автоматически формируются проводки",
      "s2.step2D":
        "Система мгновенно создаёт сбалансированные пары дебета и кредита.",
      "s2.step3T": "Заполняется главная книга по счетам",
      "s2.step3D":
        "Текущие остатки по каждому счёту обновляются без ручного переноса.",
      "s2.step4T": "Проверяется оборотно-сальдовый баланс",
      "s2.step4D":
        "Автопроверка гарантирует равенство итогового дебета и кредита.",
      "s2.step5T": "Финансовые отчёты готовы к работе",
      "s2.step5D":
        "ОПиУ, баланс и движение средств доступны для просмотра и экспорта в любой момент.",
      "s3.title": "Цифры сходятся, потому что проверяются сразу при вводе.",
      "s3.desc":
        "Бухгалтерия утомляет, когда ошибки всплывают в конце месяца. My Worksheet переносит проверку на момент создания записи.",
      "s3.c1T": "Сверка дебета и кредита в каждой проводке",
      "s3.c1D":
        "Расхождение выявляется сразу при вводе операции, а не при закрытии периода.",
      "s3.c2T": "Одна запись — все отчёты",
      "s3.c2D":
        "Журнал, главная книга и отчёты строятся из одних данных. Исправьте операцию — обновятся все отчёты.",
      "s3.c3T": "Запас роста для вашего бизнеса",
      "s3.c3D":
        "Один аккаунт управляет несколькими компаниями, филиалами и валютами на восьми языках.",
      "s4.title":
        'Вот экран, которым вы<br class="hidden sm:inline" /> пользуетесь каждый день.',
      "s4.tab1": "Дашборд",
      "s4.tab2": "Прибыли и убытки",
      "s4.tab3": "Баланс",
      "s4.tab4": "Денежный поток",
      "s4.tab5": "Долги и расчёты",
      "s4.tab6": "Заказ поставщику",
      "s4.tab7": "Статус PO и SO",
      "s4.tab8": "Контроль затрат",
      "s4.sampleData": "Демо-данные",
      "tut.title": "Посмотрите My Worksheet в деле.",
      "tut.tab1": "Настройка",
      "tut.tab2": "Операции",
      "tut.tab3": "Отчёты",
      "tut.tab4": "ИИ-чат",
      "tut.unmute": "Звук",
      "tut.mute": "Без звука",
      "tut.warnTitle": "Видеоплееру требуется локальный сервер (HTTP/HTTPS)",
      "tut.warnBtn": "Открыть на YouTube",
      "s5.title": "Процессы разные для каждой отрасли. Бухгалтерия — едина.",
      "s5.jasaT": "Услуги",
      "s5.jasa1": "Операции",
      "s5.jasa2": "Дебиторка",
      "s5.jasa3": "Оплаты",
      "s5.jasa4": "Прибыли и убытки",
      "s5.jasaSub": "Консультанты, агентства, клиники, бюро.",
      "s5.dagangT": "Торговля",
      "s5.dagang1": "Заказы на закупку",
      "s5.dagang2": "Приёмка товаров",
      "s5.dagang3": "Склад по филиалам",
      "s5.dagang4": "Продажи",
      "s5.dagangSub": "Магазины, дистрибьюторы, ритейл, онлайн-торговля.",
      "s5.manufT": "Производство",
      "s5.manuf1": "Сырьё",
      "s5.manuf2": "Спецификации (BOM)",
      "s5.manuf3": "Выпуск продукции",
      "s5.manuf4": "Себестоимость",
      "s5.manufSub": "Малые и средние цеха, переработка.",
      "s5.restoT": "Рестораны",
      "s5.resto1": "Ежедневные продажи",
      "s5.resto2": "Техкарты",
      "s5.resto3": "Производство",
      "s5.resto4": "Фуд-кост",
      "s5.restoSub": "Рестораны, кафе, кейтеринг.",
      "s5.note":
        "Доступные типы бизнеса зависят от тарифа. Смотрите таблицу ниже.",
      "s6.title": "Начните бесплатно и переходите выше по мере роста.",
      "s6.billMonthly": "Месяц",
      "s6.bill3m": "3 месяца",
      "s6.bill6m": "6 месяцев",
      "s6.billYearly": "Год",
      "s6.saveBadge": "Скидка ~25%",
      "s6.freeDesc": "Для знакомства и небольшого бизнеса в сфере услуг.",
      "s6.freeF1": "Компаний: 1",
      "s6.freeF2": "Пользователей: до 1 (владелец)",
      "s6.freeF3": "Тип бизнеса: Только услуги",
      "s6.freeF4": "Отчёты: только просмотр (без экспорта)",
      "s6.freeCta": "Начать бесплатно",
      "s6.basicDesc": "Для растущих компаний сферы услуг и торговли.",
      "s6.basicF1": "Компаний: 1",
      "s6.basicF2": "Пользователей: до 2 участников",
      "s6.basicF3": "Тип бизнеса: Услуги + Торговля",
      "s6.basicF4": "Отчёты: полные + экспорт PDF/Excel/CSV",
      "s6.basicCta": "Выбрать Basic",
      "s6.popularBadge": "ПОПУЛЯРНЫЙ",
      "s6.proDesc": "Для растущего бизнеса с филиалами и производством.",
      "s6.proF1": "Компаний: 5",
      "s6.proF2": "Пользователей: без ограничений",
      "s6.proF3": "Тип бизнеса: Услуги + Торговля + Производство + Ресторан",
      "s6.proF4": "Отчёты: полные + экспорт PDF/Excel/CSV",
      "s6.proCta": "Попробовать Pro",
      "s6.corpDesc": "Для крупных организаций с особыми требованиями.",
      "s6.corpPrice": "Связаться с нами",
      "s6.corpF1": "Компаний: без ограничений",
      "s6.corpF2": "Пользователей: без ограничений",
      "s6.corpF3": "Тип бизнеса: Услуги + Торговля + Производство + Ресторан",
      "s6.corpF4": "Отчёты: полные + экспорт PDF/Excel/CSV",
      "s6.corpCta": "Связаться с нами",
      "s6.detailLink": "Подробнее о тарифах",
      "s7.title": "Часто задаваемые<br />вопросы",
      "s7.q1": "Что такое My Worksheet?",
      "s7.a1":
        "My Worksheet — облачная бухгалтерская система для бизнеса. Вы вносите операции, а проводки и отчёты (баланс, ОПиУ, движение денежных средств) формируются автоматически прямо в браузере.",
      "s7.q2": "Нужно ли знать бухучёт для работы?",
      "s7.a2":
        "Нет. Просто фиксируйте повседневные продажи, закупки и расходы — система сама построит проводки. Внутри также есть пошаговые руководства для вашей отрасли.",
      "s7.q3": "Можно ли попробовать бесплатно?",
      "s7.a3":
        "Да. Вы можете начать с тарифа Free или использовать пробный период один месяц без привязки карты.",
      "s7.q4": "Какие виды бизнеса поддерживаются?",
      "s7.a4":
        "My Worksheet поддерживает компании сферы услуг, торговли, производства, а также рестораны, кафе и кейтеринг.",
      "s7.q5": "Можно ли вести несколько компаний или филиалов?",
      "s7.a5":
        "Да. Один аккаунт поддерживает несколько филиалов и до 5 компаний на тарифе Pro или неограниченно на Corporate.",
      "s7.q6": "Насколько безопасны мои данные?",
      "s7.a6":
        "Данные каждой компании изолированы, защищены HTTPS-шифрованием и ежедневно копируются в облако.",
      "s7.q7": "Есть ли долгосрочный контракт и можно ли сменить тариф?",
      "s7.a7":
        "Долгосрочных обязательств нет. Вы можете повысить или сменить тариф в любой момент по мере роста бизнеса.",
      "s7.q8": "Как связаться с командой My Worksheet?",
      "s7.a8":
        "Напишите нам на info@myworksheet.co.id или обратитесь в официальный Центр поддержки.",
      "s7.bottomPrompt": "Не нашли ответ на свой вопрос?",
      "s7.bottomLink": "Перейти в Центр поддержки",
      "s8.title": "Лучшая экосистема, которая растёт вместе с вашим бизнесом",
      "s8.desc":
        "От бухгалтерии до работы с клиентами — всё связано в единой автоматизированной экосистеме.",
      "s8.c1T": "Проще с интегрированной экосистемой",
      "s8.c1D":
        "Каждая операция синхронизируется в единой системе без повторного ручного ввода.",
      "s8.c2T": "Полный набор функций",
      "s8.c2D":
        "Бухучёт, управление складом и автоматическая финансовая отчётность для масштабирования бизнеса.",
      "s8.c3T": "Одна единая подписка",
      "s8.c3D":
        "По одной подписке открывается доступ к модулям My Worksheet под ваши задачи.",
      "s8.float1": "Бухгалтерия",
      "s8.float2": "Склад и заказы",
      "s8.float3": "ИИ-сотрудник",
      "cta.badge1": "30 дней бесплатно",
      "cta.badge2": "Без условий",
      "cta.badge3": "Полный доступ",
      "cta.title": "Закройте этот месяц без поиска расхождений.",
      "cta.desc":
        "Начните с тарифа Free и пробного месяца. Управляйте бухгалтерией и финансовыми отчётами в одном удобном пространстве.",
      "cta.btn1": "Начать бесплатно",
      "cta.btn2": "Связаться с нами",
      "footer.desc":
        "Простое решение для финансового управления бизнесом. Поддержка нескольких компаний, филиалов и валют.",
      "footer.col1": "ПРОДУКТ",
      "footer.f1": "Функции",
      "footer.f2": "Тарифы",
      "footer.f3": "Дашборд",
      "footer.f4": "Видеоуроки",
      "footer.col2": "ПОДДЕРЖКА",
      "footer.b1": "О нас",
      "footer.b2": "Центр поддержки",
      "footer.b3": "FAQ",
      "footer.col3": "ПРАВО",
      "footer.l1": "Политика конфиденциальности",
      "footer.l2": "Условия использования",
      "footer.copy": "© 2026 My Worksheet. Все права защищены.",
    },
    fr: {
      pageTitle:
        "My Worksheet - Logiciel de comptabilité en ligne pour entreprises",
      "nav.home": "Accueil",
      "nav.features": "Fonctionnalités",
      "nav.tutorial": "Tutoriel",
      "nav.solutions": "Solutions",
      "nav.pricing": "Tarifs",
      "nav.help": "Aide",
      "nav.login": "Connexion",
      "nav.tryFree": "Essai gratuit",
      "nav.langLabel": "Langue",
      "nav.themeLabel": "Mode sombre",
      "hero.badge": "Comptabilité en ligne pour entreprises",
      "hero.title":
        'Finances d’entreprise,<br />plus claires dans<br /><span class="text-[#6D5AE6]">un seul espace.</span>',
      "hero.desc":
        "Enregistrez vos opérations, suivez votre trésorerie et consultez vos états financiers automatisés dans un système simple. Conçu pour les services, le commerce, l’industrie et la restauration.",
      "hero.ctaPrimary": "Commencer gratuitement",
      "hero.ctaSecondary": "Voir le produit",
      "hero.check1": "Écritures automatiques et équilibrées",
      "hero.check2": "Rapports financiers en temps réel",
      "hero.check3": "Stocks, commandes et ventes reliés",
      "hero.check4": "Employé IA : saisie par chat",
      "hero.meta": "Multi-Succursales · Multi-Devises · Multi-Sociétés",
      "hero.floatGrowth": "Croissance des ventes",
      "hero.floatReadyTitle": "Rapports financiers prêts",
      "hero.floatReadySub": "Temps réel & Équilibre automatique",
      "hero.bar1Title": "Comptabilité complète",
      "hero.bar1Desc":
        "Toutes les opérations sont enregistrées automatiquement avec précision.",
      "hero.bar2Title": "États financiers",
      "hero.bar2Desc":
        "5 rapports financiers essentiels pour piloter votre activité.",
      "hero.bar3Title": "Fiscalité intégrée",
      "hero.bar3Desc":
        "Calculez et préparez vos déclarations fiscales facilement.",
      "hero.bar4Title": "Gestion des stocks",
      "hero.bar4Desc":
        "Suivez vos niveaux de stock par site en temps réel.",
      "hero.bar5Title": "Accès multi-utilisateurs",
      "hero.bar5Desc":
        "Collaboration d’équipe avec autorisations par rôle sécurisées.",
      partners_subtitle: "NOS PARTENAIRES",
      partners_title: "Nous travaillons avec les meilleurs partenaires",
      "sec.heading": "CONÇU AVEC LA SÉCURITÉ DES DONNÉES COMME SOCLE",
      "sec.c1Title": "Données isolées par société",
      "sec.c1Desc":
        "Chaque entreprise accède uniquement à son propre espace isolé.",
      "sec.c2Title": "Connexion chiffrée",
      "sec.c2Desc":
        "Accès sécurisés via HTTPS avec en-têtes de protection modernes.",
      "sec.c3Title": "Sauvegardes quotidiennes",
      "sec.c3Desc":
        "Bases de données sauvegardées automatiquement chaque jour dans le cloud.",
      "sec.c4Title": "Taux officiels Bank Indonesia",
      "sec.c4Desc":
        "Conversions de devises basées sur les taux officiels de référence BI.",
      "s1.title":
        'Clôturez vos comptes sans <span class="text-[#6D5AE6]">chercher d’écarts.</span>',
      "s1.desc":
        "My Worksheet génère automatiquement votre journal général, balance de vérification, compte de résultat et tableau des flux de trésorerie. L’équilibre débit/crédit est vérifié à chaque écriture.",
      "s1.cta1": "Commencer gratuitement",
      "s1.cta2": "Voir le produit",
      "s1.tag1": "• Journal général",
      "s1.tag2": "• Balance comptable",
      "s1.tag3": "• Compte de résultat",
      "s1.tag4": "• Flux de trésorerie",
      "s2.title": "Une saisie unique, tous les rapports suivent.",
      "s2.desc":
        "Chaque transaction suit le même flux structuré à chaque période. Saisissez une seule fois et tous les états financiers se construisent automatiquement.",
      "s2.step1T": "Saisie des transactions et justificatifs",
      "s2.step1D":
        "Ventes, dépenses ou factures saisies via l’application web ou le chat Employé IA.",
      "s2.step2T": "Construction automatique du journal",
      "s2.step2D":
        "Le système crée instantanément des écritures équilibrées en partie double.",
      "s2.step3T": "Mise à jour du grand livre par compte",
      "s2.step3D":
        "Les soldes progressifs de chaque compte s’actualisent sans report manuel.",
      "s2.step4T": "Vérification de la balance comptable",
      "s2.step4D":
        "Des contrôles automatiques garantissent que le total des débits égale les crédits.",
      "s2.step5T": "États financiers prêts à l’emploi",
      "s2.step5D":
        "Compte de résultat, bilan et trésorerie prêts à consulter ou exporter à tout moment.",
      "s3.title":
        "Les chiffres correspondent car ils sont vérifiés dès la saisie.",
      "s3.desc":
        "La comptabilité devient pénible lorsque les écarts n’apparaissent qu’en fin de mois. My Worksheet place le contrôle au moment même de la saisie.",
      "s3.c1T": "Débits et crédits vérifiés à chaque entrée",
      "s3.c1D":
        "Toute anomalie est détectée à la saisie, pas lors de la clôture. La balance de fin de période est prête à lire.",
      "s3.c2T": "Un seul enregistrement, tous les rapports",
      "s3.c2D":
        "Journal, grand livre et rapports proviennent de la même transaction. Modifiez une fois, tout se met à jour.",
      "s3.c3T": "Conçu pour accompagner votre croissance",
      "s3.c3D":
        "Un compte peut gérer plusieurs sociétés, succursales et devises dans une interface en huit langues.",
      "s4.title":
        'Voici l’écran que vous<br class="hidden sm:inline" /> utiliserez chaque jour.',
      "s4.tab1": "Tableau de bord",
      "s4.tab2": "Compte de résultat",
      "s4.tab3": "Bilan",
      "s4.tab4": "Flux de trésorerie",
      "s4.tab5": "Dettes & Créances",
      "s4.tab6": "Bon de commande",
      "s4.tab7": "Statut PO et SO",
      "s4.tab8": "Contrôle des coûts",
      "s4.sampleData": "Données d’exemple",
      "tut.title": "Découvrez My Worksheet en action.",
      "tut.tab1": "Configuration",
      "tut.tab2": "Transactions",
      "tut.tab3": "Rapports",
      "tut.tab4": "Chat IA",
      "tut.unmute": "Son",
      "tut.mute": "Muet",
      "tut.warnTitle": "Le lecteur vidéo nécessite un serveur local (HTTP/HTTPS)",
      "tut.warnBtn": "Ouvrir sur YouTube",
      "s5.title": "Le flux s’adapte au métier. La comptabilité reste unifiée.",
      "s5.jasaT": "Services",
      "s5.jasa1": "Transactions",
      "s5.jasa2": "Créances",
      "s5.jasa3": "Règlements",
      "s5.jasa4": "Résultat net",
      "s5.jasaSub": "Consultants, agences, cliniques, cabinets.",
      "s5.dagangT": "Commerce",
      "s5.dagang1": "Bons de commande",
      "s5.dagang2": "Réception marchandises",
      "s5.dagang3": "Stock par succursale",
      "s5.dagang4": "Ventes",
      "s5.dagangSub": "Boutiques, distributeurs, revendeurs, e-commerce.",
      "s5.manufT": "Industrie",
      "s5.manuf1": "Matières premières",
      "s5.manuf2": "Nomenclature (BOM)",
      "s5.manuf3": "Production",
      "s5.manuf4": "Coût de revient",
      "s5.manufSub": "PME industrielles et ateliers de transformation.",
      "s5.restoT": "Restauration",
      "s5.resto1": "Ventes quotidiennes",
      "s5.resto2": "Recettes",
      "s5.resto3": "Production",
      "s5.resto4": "Coût matière (Food cost)",
      "s5.restoSub": "Restaurants, cafés, traiteurs.",
      "s5.note":
        "Les types d’activités disponibles dépendent de l’offre choisie.",
      "s6.title":
        "Commencez gratuitement, évoluez selon vos besoins.",
      "s6.billMonthly": "Mensuel",
      "s6.bill3m": "3 mois",
      "s6.bill6m": "6 mois",
      "s6.billYearly": "Annuel",
      "s6.saveBadge": "Économisez ~25%",
      "s6.freeDesc": "Pour découvrir la solution et gérer une activité simple.",
      "s6.freeF1": "Nombre de sociétés : 1",
      "s6.freeF2": "Membres d’équipe : Max 1 (titulaire)",
      "s6.freeF3": "Activité : Services uniquement",
      "s6.freeF4": "Rapports financiers : consultation seule (sans export)",
      "s6.freeCta": "Commencer gratuitement",
      "s6.basicDesc": "Pour les entreprises de services et commerce en essor.",
      "s6.basicF1": "Nombre de sociétés : 1",
      "s6.basicF2": "Membres d’équipe : Max 2 membres",
      "s6.basicF3": "Activité : Services + Commerce",
      "s6.basicF4": "Rapports : complets + export PDF/Excel/CSV",
      "s6.basicCta": "Choisir Basic",
      "s6.popularBadge": "LE PLUS CHOISI",
      "s6.proDesc":
        "Pour les entreprises multi-sites et activités industrielles.",
      "s6.proF1": "Nombre de sociétés : 5",
      "s6.proF2": "Membres d’équipe : Illimité",
      "s6.proF3": "Activité : Services + Commerce + Industrie + Restauration",
      "s6.proF4": "Rapports : complets + export PDF/Excel/CSV",
      "s6.proCta": "Essayer Pro",
      "s6.corpDesc": "Pour les grandes organisations aux besoins spécifiques.",
      "s6.corpPrice": "Nous contacter",
      "s6.corpF1": "Nombre de sociétés : Illimité",
      "s6.corpF2": "Membres d’équipe : Illimité",
      "s6.corpF3": "Activité : Services + Commerce + Industrie + Restauration",
      "s6.corpF4": "Rapports : complets + export PDF/Excel/CSV",
      "s6.corpCta": "Nous contacter",
      "s6.detailLink": "Voir le détail des tarifs",
      "s7.title": "Questions<br />fréquentes",
      "s7.q1": "Qu’est-ce que My Worksheet ?",
      "s7.a1":
        "My Worksheet est une application de comptabilité en ligne. Saisissez vos opérations : vos journaux et états financiers (bilan, compte de résultat, trésorerie) sont générés automatiquement dans votre navigateur.",
      "s7.q2": "Faut-il maîtriser la comptabilité pour l’utiliser ?",
      "s7.a2":
        "Non. Saisissez simplement vos ventes, achats et dépenses du quotidien et le système génère les écritures pour vous, avec des guides adaptés à votre secteur.",
      "s7.q3": "Puis-je l’essayer gratuitement d’abord ?",
      "s7.a3":
        "Oui. Démarrez avec le plan Free ou profitez d’un essai d’un mois sans carte bancaire.",
      "s7.q4": "Quels secteurs d’activité sont pris en charge ?",
      "s7.a4":
        "My Worksheet prend en charge les Services, le Commerce, l’Industrie ainsi que les Restaurants, cafés et traiteurs.",
      "s7.q5": "Puis-je gérer plusieurs sociétés ou succursales ?",
      "s7.a5":
        "Oui. Un seul compte gère plusieurs succursales et jusqu’à 5 sociétés en Pro, ou un nombre illimité en Corporate.",
      "s7.q6": "Mes données sont-elles en sécurité ?",
      "s7.a6":
        "Oui. Les données sont strictement isolées par société, chiffrées par HTTPS et sauvegardées automatiquement chaque jour.",
      "s7.q7": "Y a-t-il un engagement de durée ? Puis-je changer d’offre ?",
      "s7.a7":
        "Aucun engagement à long terme. Changez de forfait à tout moment selon l’évolution de votre entreprise.",
      "s7.q8": "Comment contacter l’équipe My Worksheet ?",
      "s7.a8":
        "Contactez-nous par e-mail à info@myworksheet.co.id ou via notre Centre d’aide officiel.",
      "s7.bottomPrompt": "Vous n’avez pas trouvé votre réponse ?",
      "s7.bottomLink": "Visiter le Centre d’aide",
      "s8.title": "Le meilleur écosystème qui grandit avec votre entreprise",
      "s8.desc":
        "De la comptabilité à la gestion commerciale, tout est connecté dans un écosystème automatisé.",
      "s8.c1T": "Plus simple avec un écosystème intégré",
      "s8.c1D":
        "Chaque transaction est enregistrée dans un système synchronisé sans ressaisie.",
      "s8.c2T": "Fonctionnalités tout-en-un complètes",
      "s8.c2D":
        "Comptabilité, gestion des stocks et rapports en temps réel pour développer votre activité.",
      "s8.c3T": "Un abonnement unique",
      "s8.c3D":
        "Accédez à tous les modules My Worksheet adaptés à vos besoins avec un seul abonnement.",
      "s8.float1": "Comptabilité",
      "s8.float2": "Stock & Achats",
      "s8.float3": "Employé IA",
      "cta.badge1": "Essai gratuit 30 jours",
      "cta.badge2": "Sans engagement",
      "cta.badge3": "Accès complet",
      "cta.title": "Clôturez ce mois sans chercher d’écarts.",
      "cta.desc":
        "Commencez avec le plan Free et un mois d’essai. Gérez votre comptabilité et vos états financiers dans un seul espace.",
      "cta.btn1": "Commencer gratuitement",
      "cta.btn2": "Nous contacter",
      "footer.desc":
        "Une solution simple pour la gestion financière d’entreprise. Compatible multi-sociétés, multi-succursales et multi-devises.",
      "footer.col1": "PRODUIT",
      "footer.f1": "Fonctionnalités",
      "footer.f2": "Tarifs",
      "footer.f3": "Tableau de bord",
      "footer.f4": "Tutoriels vidéo",
      "footer.col2": "SUPPORT",
      "footer.b1": "À propos",
      "footer.b2": "Centre d’aide",
      "footer.b3": "FAQ",
      "footer.col3": "LÉGAL",
      "footer.l1": "Confidentialité",
      "footer.l2": "Conditions générales",
      "footer.copy": "© 2026 My Worksheet. Tous droits réservés.",
    },
    ms: {
      pageTitle:
        "My Worksheet - Aplikasi Perakaunan Dalam Talian untuk Perniagaan",
      "nav.home": "Utama",
      "nav.features": "Ciri",
      "nav.tutorial": "Tutorial",
      "nav.solutions": "Penyelesaian",
      "nav.pricing": "Harga",
      "nav.help": "Bantuan",
      "nav.login": "Log Masuk",
      "nav.tryFree": "Cuba Percuma",
      "nav.langLabel": "Bahasa",
      "nav.themeLabel": "Mod Gelap",
      "hero.badge": "Aplikasi Perakaunan Dalam Talian",
      "hero.title":
        'Kewangan Perniagaan,<br />Lebih Jelas dalam<br /><span class="text-[#6D5AE6]">Satu Workspace.</span>',
      "hero.desc":
        "Rekod transaksi, pantau aliran tunai dan lihat laporan kewangan automatik dalam satu sistem yang ringkas. Sesuai untuk perniagaan perkhidmatan, perdagangan, pembuatan dan restoran.",
      "hero.ctaPrimary": "Mula Percuma",
      "hero.ctaSecondary": "Lihat Produk",
      "hero.check1": "Jurnal automatik, sentiasa seimbang",
      "hero.check2": "Laporan kewangan masa nyata",
      "hero.check3": "Stok, PO dan jualan berhubung",
      "hero.check4": "Pekerja AI: rekod melalui sembang",
      "hero.meta": "Pelbagai Cawangan · Pelbagai Mata Wang · Pelbagai Syarikat",
      "hero.floatGrowth": "Pertumbuhan Jualan",
      "hero.floatReadyTitle": "Laporan Kewangan Sedia",
      "hero.floatReadySub": "Masa Nyata & Seimbang Automatik",
      "hero.bar1Title": "Perakaunan Lengkap",
      "hero.bar1Desc":
        "Semua transaksi perniagaan direkod secara automatik dan tepat.",
      "hero.bar2Title": "Laporan Kewangan",
      "hero.bar2Desc":
        "5 jenis laporan utama untuk analisis perniagaan yang lebih baik.",
      "hero.bar3Title": "Percukaian Bersepadu",
      "hero.bar3Desc": "Kira dan sediakan laporan cukai dengan lebih mudah.",
      "hero.bar4Title": "Pengurusan Inventori",
      "hero.bar4Desc": "Pantau tahap stok barang secara masa nyata.",
      "hero.bar5Title": "Akses Pelbagai Pengguna",
      "hero.bar5Desc": "Kerjasama pasukan dengan kebenaran akses yang selamat.",
      partners_subtitle: "RAKAN KONGSI KAMI",
      partners_title: "Kami bekerjasama dengan rakan kongsi terbaik",
      "sec.heading": "DIBINA DENGAN KESELAMATAN DATA SEBAGAI ASAS",
      "sec.c1Title": "Data terasing mengikut syarikat",
      "sec.c1Desc":
        "Setiap syarikat hanya boleh membuka data ruang kerjanya sendiri.",
      "sec.c2Title": "Sambungan disulitkan",
      "sec.c2Desc":
        "Semua akses dilindungi melalui HTTPS dengan pengepala keselamatan moden.",
      "sec.c3Title": "Sandaran harian",
      "sec.c3Desc": "Pangkalan data disandarkan secara automatik setiap hari di awan.",
      "sec.c4Title": "Kadar rasmi Bank Indonesia",
      "sec.c4Desc":
        "Penukaran mata wang menggunakan kadar rujukan rasmi BI yang tepat.",
      "s1.title":
        'Tutup akaun tanpa <span class="text-[#6D5AE6]">mencari selisih.</span>',
      "s1.desc":
        "My Worksheet menyediakan jurnal am, imbangan duga, penyata untung rugi dan penyata aliran tunai secara automatik. Keseimbangan debit dan kredit disemak pada setiap catatan.",
      "s1.cta1": "Mula Percuma",
      "s1.cta2": "Lihat Produk",
      "s1.tag1": "• Jurnal Am",
      "s1.tag2": "• Imbangan Duga",
      "s1.tag3": "• Untung Rugi",
      "s1.tag4": "• Aliran Tunai",
      "s2.title": "Sekali rekod, semua laporan terus tersusun.",
      "s2.desc":
        "Setiap transaksi melalui aliran yang sama pada setiap tempoh. Anda hanya perlu mencatat sekali, kemudian semua laporan terhasil secara automatik.",
      "s2.step1T": "Transaksi dan resit masuk",
      "s2.step1D":
        "Jualan, perbelanjaan atau invois direkod melalui aplikasi atau sembang Pekerja AI.",
      "s2.step2T": "Jurnal am dibina secara automatik",
      "s2.step2D":
        "Sistem menjana pasangan debit dan kredit yang seimbang dengan serta-merta.",
      "s2.step3T": "Lejar am diisi mengikut akaun",
      "s2.step3D":
        "Baki semasa bagi setiap akaun dikemas kini tanpa pemindahan manual.",
      "s2.step4T": "Imbangan duga disahkan secara automatik",
      "s2.step4D":
        "Semakan automatik memastikan jumlah debit sentiasa sama dengan jumlah kredit.",
      "s2.step5T": "Penyata kewangan sedia digunakan",
      "s2.step5D":
        "Untung rugi, kunci kira-kira dan aliran tunai sedia dibaca atau dieksport bila-bila masa.",
      "s3.title": "Angka sentiasa tepat kerana dijaga sejak mula direkod.",
      "s3.desc":
        "Perakaunan menjadi meletihkan apabila selisih hanya dikesan pada hujung bulan. My Worksheet memindahkan semakan ke saat anda merekod.",
      "s3.c1T": "Debit dan kredit disemak pada setiap entri",
      "s3.c1D":
        "Sebarang perbezaan dikesan semasa transaksi direkod, bukan ketika penutupan akaun.",
      "s3.c2T": "Satu rekod, semua laporan",
      "s3.c2D":
        "Jurnal, lejar dan setiap penyata kewangan berpunca daripada transaksi yang sama.",
      "s3.c3T": "Ruang untuk perniagaan yang terus berkembang",
      "s3.c3D":
        "Satu akaun boleh mengurus pelbagai syarikat, cawangan dan mata wang dalam lapan bahasa.",
      "s4.title":
        'Inilah paparan yang anda<br class="hidden sm:inline" /> gunakan setiap hari.',
      "s4.tab1": "Papan Pemuka",
      "s4.tab2": "Untung Rugi",
      "s4.tab3": "Kunci Kira-Kira",
      "s4.tab4": "Aliran Tunai",
      "s4.tab5": "Hutang & Belum Terima",
      "s4.tab6": "Pesanan Belian",
      "s4.tab7": "Status PO dan SO",
      "s4.tab8": "Kawalan Kos",
      "s4.sampleData": "Data contoh",
      "tut.title": "Lihat cara My Worksheet berfungsi.",
      "tut.tab1": "Persediaan",
      "tut.tab2": "Transaksi",
      "tut.tab3": "Laporan",
      "tut.tab4": "Sembang AI",
      "tut.unmute": "Suara",
      "tut.mute": "Bisukan",
      "tut.warnTitle": "Pemain video memerlukan pelayan tempatan (HTTP/HTTPS)",
      "tut.warnBtn": "Buka di YouTube",
      "s5.title":
        "Aliran berbeza mengikut jenis perniagaan. Bukunya tetap satu.",
      "s5.jasaT": "Perkhidmatan",
      "s5.jasa1": "Transaksi",
      "s5.jasa2": "Akaun belum terima",
      "s5.jasa3": "Bayaran",
      "s5.jasa4": "Untung rugi",
      "s5.jasaSub": "Perunding, agensi, klinik, biro.",
      "s5.dagangT": "Perdagangan",
      "s5.dagang1": "Pesanan Belian",
      "s5.dagang2": "Terima barang",
      "s5.dagang3": "Stok mengikut cawangan",
      "s5.dagang4": "Jualan",
      "s5.dagangSub": "Kedai, pengedar, penjual semula, kedai dalam talian.",
      "s5.manufT": "Pembuatan",
      "s5.manuf1": "Bahan mentah",
      "s5.manuf2": "Senarai Bahan (BOM)",
      "s5.manuf3": "Pengeluaran",
      "s5.manuf4": "Kos barangan",
      "s5.manufSub": "Kilang kecil dan sederhana, pemproses makanan & barangan.",
      "s5.restoT": "Restoran",
      "s5.resto1": "Jualan harian",
      "s5.resto2": "Resipi",
      "s5.resto3": "Pengeluaran",
      "s5.resto4": "Kos makanan",
      "s5.restoSub": "Restoran, kafe, katering.",
      "s5.note":
        "Jenis perniagaan yang tersedia bergantung pada pelan pilihan anda.",
      "s6.title":
        "Mula percuma, naik taraf apabila perniagaan anda memerlukannya.",
      "s6.billMonthly": "Bulanan",
      "s6.bill3m": "3 Bulan",
      "s6.bill6m": "6 Bulan",
      "s6.billYearly": "Tahunan",
      "s6.saveBadge": "Jimat ~25%",
      "s6.freeDesc": "Untuk mencuba dan mengurus perniagaan perkhidmatan ringkas.",
      "s6.freeF1": "Bilangan Syarikat: 1",
      "s6.freeF2": "Ahli Pasukan: Maks 1 (pemilik akaun)",
      "s6.freeF3": "Jenis Perniagaan: Perkhidmatan sahaja",
      "s6.freeF4": "Laporan Kewangan: Lihat sahaja (tiada eksport)",
      "s6.freeCta": "Mula Percuma",
      "s6.basicDesc":
        "Untuk perniagaan perkhidmatan dan perdagangan yang mula berkembang.",
      "s6.basicF1": "Bilangan Syarikat: 1",
      "s6.basicF2": "Ahli Pasukan: Maks 2 ahli pasukan",
      "s6.basicF3": "Jenis Perniagaan: Perkhidmatan + Perdagangan",
      "s6.basicF4": "Laporan Kewangan: Lengkap + eksport PDF/Excel/CSV",
      "s6.basicCta": "Mula Basic",
      "s6.popularBadge": "PALING POPULAR",
      "s6.proDesc":
        "Untuk perniagaan berkembang dengan banyak cawangan dan pembuatan.",
      "s6.proF1": "Bilangan Syarikat: 5",
      "s6.proF2": "Ahli Pasukan: Tanpa had",
      "s6.proF3": "Jenis Perniagaan: Perkhidmatan + Perdagangan + Pembuatan + Restoran",
      "s6.proF4": "Laporan Kewangan: Lengkap + eksport PDF/Excel/CSV",
      "s6.proCta": "Cuba Pro",
      "s6.corpDesc": "Untuk organisasi besar dengan keperluan khusus.",
      "s6.corpPrice": "Hubungi Kami",
      "s6.corpF1": "Bilangan Syarikat: Tanpa had",
      "s6.corpF2": "Ahli Pasukan: Tanpa had",
      "s6.corpF3": "Jenis Perniagaan: Perkhidmatan + Perdagangan + Pembuatan + Restoran",
      "s6.corpF4": "Laporan Kewangan: Lengkap + eksport PDF/Excel/CSV",
      "s6.corpCta": "Hubungi Kami",
      "s6.detailLink": "Lihat Butiran Harga",
      "s7.title": "Soalan yang<br />sering ditanya",
      "s7.q1": "Apakah itu My Worksheet?",
      "s7.a1":
        "My Worksheet ialah aplikasi perakaunan dalam talian. Anda merekod transaksi, lalu jurnal dan laporan kewangan tersusun secara automatik terus di pelayar anda.",
      "s7.q2": "Perlukah saya mahir perakaunan untuk menggunakannya?",
      "s7.a2":
        "Tidak. Anda hanya perlu merekod transaksi harian seperti jualan, belian dan perbelanjaan, dan sistem akan menjana jurnal secara automatik dengan panduan langkah demi langkah.",
      "s7.q3": "Bolehkah saya mencuba secara percuma dahulu?",
      "s7.a3":
        "Boleh. Anda boleh bermula dengan pelan Free atau menggunakan tempoh percubaan sebulan tanpa kad kredit.",
      "s7.q4": "Apakah jenis perniagaan yang disokong?",
      "s7.a4":
        "My Worksheet menyokong Perkhidmatan, Perdagangan, Pembuatan serta Restoran, kafe dan katering.",
      "s7.q5": "Bolehkah saya mengurus lebih daripada satu syarikat atau cawangan?",
      "s7.a5":
        "Boleh. Satu akaun boleh mengurus berbilang cawangan dan sehingga 5 syarikat pada pelan Pro atau tanpa had pada pelan Corporate.",
      "s7.q6": "Adakah data saya selamat?",
      "s7.a6":
        "Ya. Data diasingkan mengikut syarikat, dilindungi sambungan HTTPS dan disandarkan secara automatik setiap hari.",
      "s7.q7": "Adakah terdapat kontrak jangka panjang? Bolehkah saya tukar pelan?",
      "s7.a7":
        "Tiada kontrak mengikat. Anda boleh menaik taraf atau menukar pelan pada bila-bila masa.",
      "s7.q8": "Bagaimana cara menghubungi pasukan My Worksheet?",
      "s7.a8":
        "Hubungi kami melalui e-mel di info@myworksheet.co.id atau melalui Pusat Bantuan rasmi kami.",
      "s7.bottomPrompt": "Belum menemui jawapan?",
      "s7.bottomLink": "Lawati Pusat Bantuan",
      "s8.title": "Ekosistem Terbaik yang Berkembang Bersama Perniagaan",
      "s8.desc":
        "Daripada urusan perakaunan hingga pelanggan, semuanya berhubung dalam satu ekosistem automatik.",
      "s8.c1T": "Lebih Mudah dengan Ekosistem Bersepadu",
      "s8.c1D":
        "Setiap transaksi direkod dalam satu sistem yang segerak tanpa kemasukan berulang.",
      "s8.c2T": "Ciri Serba Lengkap",
      "s8.c2D":
        "Merangkumi perakaunan, kawalan inventori dan laporan kewangan masa nyata.",
      "s8.c3T": "Satu Langganan Bersepadu",
      "s8.c3D":
        "Dengan satu langganan, akses semua modul My Worksheet mengikut keperluan operasi anda.",
      "s8.float1": "Perakaunan",
      "s8.float2": "Stok & PO",
      "s8.float3": "Pekerja AI",
      "cta.badge1": "Percubaan Percuma 30 Hari",
      "cta.badge2": "Tiada Syarat",
      "cta.badge3": "Akses Penuh",
      "cta.title": "Tutup akaun bulan ini tanpa mencari selisih.",
      "cta.desc":
        "Bermula dengan pelan Free dan percubaan sebulan. Urus perakaunan serta laporan kewangan perniagaan dalam satu ruang kerja.",
      "cta.btn1": "Mula Percuma",
      "cta.btn2": "Hubungi Kami",
      "footer.desc":
        "Penyelesaian mudah untuk pengurusan kewangan perniagaan. Menyokong pelbagai syarikat, cawangan dan mata wang.",
      "footer.col1": "PRODUK",
      "footer.f1": "Ciri",
      "footer.f2": "Harga",
      "footer.f3": "Papan Pemuka",
      "footer.f4": "Tutorial Video",
      "footer.col2": "BANTUAN",
      "footer.b1": "Tentang Kami",
      "footer.b2": "Pusat Bantuan",
      "footer.b3": "FAQ",
      "footer.col3": "UNDANG-UNDANG",
      "footer.l1": "Dasar Privasi",
      "footer.l2": "Terma & Syarat",
      "footer.copy": "© 2026 My Worksheet. Hak cipta terpelihara.",
    },
    zh: {
      pageTitle: "My Worksheet - 面向企业的在线智能会计应用",
      "nav.home": "首页",
      "nav.features": "功能",
      "nav.tutorial": "教程",
      "nav.solutions": "解决方案",
      "nav.pricing": "价格",
      "nav.help": "帮助",
      "nav.login": "登录",
      "nav.tryFree": "免费试用",
      "nav.langLabel": "语言",
      "nav.themeLabel": "深色模式",
      "hero.badge": "在线云端企业会计系统",
      "hero.title":
        '企业财务管理，<br />汇聚于<br /><span class="text-[#6D5AE6]">同一工作区。</span>',
      "hero.desc":
        "在一个简洁的系统中记录交易、监控现金流并实时生成自动化财务报表。专为服务业、商贸、制造业和餐饮业打造。",
      "hero.ctaPrimary": "免费开始",
      "hero.ctaSecondary": "查看产品",
      "hero.check1": "自动生成分录，借贷恒平",
      "hero.check2": "实时生成全套财务报表",
      "hero.check3": "库存、采购订单与销售全打通",
      "hero.check4": "AI 员工：通过对话轻松记账",
      "hero.meta": "多分店 · 多币种 · 多公司",
      "hero.floatGrowth": "销售增长",
      "hero.floatReadyTitle": "财务报表已就绪",
      "hero.floatReadySub": "实时更新 · 自动平账",
      "hero.bar1Title": "完整账务处理",
      "hero.bar1Desc": "自动精准记录所有企业日常业务往来。",
      "hero.bar2Title": "财务报表中心",
      "hero.bar2Desc": "5 大核心财务报表助您洞察企业经营状况。",
      "hero.bar3Title": "一体化税务支持",
      "hero.bar3Desc": "更轻松地完成税务计算与申报准备。",
      "hero.bar4Title": "库存实时管理",
      "hero.bar4Desc": "跨仓库、多门店实时掌控商品库存变动。",
      "hero.bar5Title": "多用户协同",
      "hero.bar5Desc": "精细化角色权限控制，团队协作安全高效。",
      partners_subtitle: "合作伙伴",
      partners_title: "我们与优秀合作伙伴同行",
      "sec.heading": "以数据安全为系统基石",
      "sec.c1Title": "按公司严格隔离数据",
      "sec.c1Desc": "每家公司仅可访问其独立工作区的专属财务数据。",
      "sec.c2Title": "全程加密传输",
      "sec.c2Desc": "所有访问均通过 HTTPS 及现代安全标头严格保护。",
      "sec.c3Title": "每日自动备份",
      "sec.c3Desc": "云端数据库每天自动执行完整安全备份。",
      "sec.c4Title": "对接央行官方汇率",
      "sec.c4Desc": "外币换算精准采用印度尼西亚央行官方参考汇率。",
      "s1.title":
        '轻松完成月结，不再<span class="text-[#6D5AE6]">四处核对差额。</span>',
      "s1.desc":
        "My Worksheet 自动编制普通日记账、试算平衡表、利润表与现金流量表。每笔分录录入时即刻校验借贷平衡，月底结账无需再逐笔查错。",
      "s1.cta1": "免费开始",
      "s1.cta2": "查看产品",
      "s1.tag1": "• 日记账",
      "s1.tag2": "• 试算平衡表",
      "s1.tag3": "• 利润表",
      "s1.tag4": "• 现金流量表",
      "s2.title": "一次记录，所有报表自动生成。",
      "s2.desc":
        "每笔业务在每个会计期间均遵循标准化流程。只需录入一次，其上的所有账簿与财务报表即自动生成并更新。",
      "s2.step1T": "录入业务单据与票据",
      "s2.step1D": "通过网页端应用或 AI 员工对话轻松记录销售、费用和发票。",
      "s2.step2T": "系统自动生成记账凭证",
      "s2.step2D": "即时生成借贷完全平衡的复式记账分录。",
      "s2.step3T": "按科目自动过账至总账",
      "s2.step3D": "各科目实时余额自动更新，免去手工过账步骤。",
      "s2.step4T": "自动核验试算平衡",
      "s2.step4D": "系统自动校验确保所有科目的借方总额始终等于贷方总额。",
      "s2.step5T": "财务报表随时可用",
      "s2.step5D": "利润表、资产负债表和现金流量表随时可供查看或导出。",
      "s3.title": "从记账那一刻起把关，数字自然准确无误。",
      "s3.desc":
        "如果等到月底才发现账目不平，记账就会变得无比繁琐。My Worksheet 将核验前移至录入当下。",
      "s3.c1T": "每笔录入即时校验借贷平衡",
      "s3.c1D": "差额在记账瞬间即可发现，无需等到月末结账。",
      "s3.c2T": "一次记录，全盘联动",
      "s3.c2D": "日记账、总账和各类财务报表同源联动，一处修改全局同步。",
      "s3.c3T": "伴随业务扩张从容成长",
      "s3.c3D": "单个账号即可管理多公司、多分店及多币种业务，支持八种界面语言。",
      "s4.title":
        '这就是您每天都会<br class="hidden sm:inline" />使用的操作界面。',
      "s4.tab1": "仪表盘",
      "s4.tab2": "利润表",
      "s4.tab3": "资产负债表",
      "s4.tab4": "现金流量表",
      "s4.tab5": "应付及应收账款",
      "s4.tab6": "采购订单",
      "s4.tab7": "采购与销售状态",
      "s4.tab8": "成本控制",
      "s4.sampleData": "示例数据",
      "tut.title": "了解 My Worksheet 的实际运作方式。",
      "tut.tab1": "初始设置",
      "tut.tab2": "业务记账",
      "tut.tab3": "财务报表",
      "tut.tab4": "AI 对话",
      "tut.unmute": "开启声音",
      "tut.mute": "静音",
      "tut.warnTitle": "视频播放器需要本地服务器环境 (HTTP/HTTPS)",
      "tut.warnBtn": "在 YouTube 打开",
      "s5.title": "不同行业各有流程，但财务账簿始终统一。",
      "s5.jasaT": "服务业",
      "s5.jasa1": "业务流水",
      "s5.jasa2": "应收账款",
      "s5.jasa3": "收款核销",
      "s5.jasa4": "经营损益",
      "s5.jasaSub": "咨询公司、代理机构、诊所、事务所。",
      "s5.dagangT": "商贸业",
      "s5.dagang1": "采购订单 (PO)",
      "s5.dagang2": "验收入库",
      "s5.dagang3": "分店库存",
      "s5.dagang4": "商品销售",
      "s5.dagangSub": "零售门店、分销商、经销商、网店。",
      "s5.manufT": "制造业",
      "s5.manuf1": "原材料管理",
      "s5.manuf2": "物料清单 (BOM)",
      "s5.manuf3": "生产加工",
      "s5.manuf4": "产品成本核算",
      "s5.manufSub": "中小型工厂、食品及制品加工企业。",
      "s5.restoT": "餐饮业",
      "s5.resto1": "每日营业额",
      "s5.resto2": "菜品配方",
      "s5.resto3": "备料生产",
      "s5.resto4": "食材成本率",
      "s5.restoSub": "餐厅、咖啡馆、餐饮配餐企业。",
      "s5.note": "可用行业模块随所选套餐而定，详情请查看下方价格表。",
      "s6.title": "免费起步，随业务成长灵活升级。",
      "s6.billMonthly": "按月",
      "s6.bill3m": "3 个月",
      "s6.bill6m": "6 个月",
      "s6.billYearly": "按年",
      "s6.saveBadge": "省 ~25%",
      "s6.freeDesc": "适合体验系统及小型基础服务型企业。",
      "s6.freeF1": "公司数量：1 家",
      "s6.freeF2": "团队成员：最多 1 人（账户所有者）",
      "s6.freeF3": "适用行业：仅限服务业",
      "s6.freeF4": "财务报表：仅限在线查看（不支持导出）",
      "s6.freeCta": "免费开始",
      "s6.basicDesc": "适合处于成长期的服务与商贸企业。",
      "s6.basicF1": "公司数量：1 家",
      "s6.basicF2": "团队成员：最多 2 名成员",
      "s6.basicF3": "适用行业：服务业 + 商贸业",
      "s6.basicF4": "财务报表：完整报表 + 导出 PDF/Excel/CSV",
      "s6.basicCta": "选择 Basic",
      "s6.popularBadge": "最受欢迎",
      "s6.proDesc": "适合拥有多家分店及制造业务的发展中企业。",
      "s6.proF1": "公司数量：5 家",
      "s6.proF2": "团队成员：不限人数",
      "s6.proF3": "适用行业：服务业 + 商贸业 + 制造业 + 餐饮业",
      "s6.proF4": "财务报表：完整报表 + 导出 PDF/Excel/CSV",
      "s6.proCta": "试用 Pro",
      "s6.corpDesc": "适合有定制化需求的大型组织与集团。",
      "s6.corpPrice": "联系我们",
      "s6.corpF1": "公司数量：无限制",
      "s6.corpF2": "团队成员：不限人数",
      "s6.corpF3": "适用行业：服务业 + 商贸业 + 制造业 + 餐饮业",
      "s6.corpF4": "财务报表：完整报表 + 导出 PDF/Excel/CSV",
      "s6.corpCta": "联系我们",
      "s6.detailLink": "查看详细价格",
      "s7.title": "常见<br />问题解答",
      "s7.q1": "什么是 My Worksheet？",
      "s7.a1":
        "My Worksheet 是一款在线企业会计软件。您只需录入业务交易，系统即可在浏览器中自动生成会计分录及全套财务报表，无需安装任何客户端。",
      "s7.q2": "不懂会计知识也能使用吗？",
      "s7.a2":
        "完全可以。您只需记录销售、采购和日常费用，系统会自动编制专业会计分录，并提供对应行业的分步指引。",
      "s7.q3": "可以先免费试用吗？",
      "s7.a3":
        "可以。您可以直接从免费版开始，或享受无需信用卡的一个月试用体验。",
      "s7.q4": "支持哪些类型的企业？",
      "s7.a4": "支持服务业、商贸业、制造业以及餐厅、咖啡店和餐饮服务企业。",
      "s7.q5": "可以管理多家公司或分店吗？",
      "s7.a5":
        "可以。单个账号即可管理多个分店，Pro 版支持多达 5 家公司，Corporate 版不限数量。",
      "s7.q6": "我的财务数据安全吗？",
      "s7.a6":
        "非常安全。数据按公司严格隔离，采用 HTTPS 加密传输，并每日在云端自动备份。",
      "s7.q7": "是否有长期合约限制？能否随时更换套餐？",
      "s7.a7": "无长期绑定合约，您可根据业务发展随时升级或切换订阅套餐。",
      "s7.q8": "如何联系 My Worksheet 团队？",
      "s7.a8":
        "您可以通过邮箱 info@myworksheet.co.id 或官方帮助中心与我们取得联系。",
      "s7.bottomPrompt": "还没找到您想要的答案？",
      "s7.bottomLink": "访问帮助中心",
      "s8.title": "随企业共同成长的一体化财务生态",
      "s8.desc": "从日常记账到客户运营，一切都在自动化生态系统中无缝互联。",
      "s8.c1T": "集成化生态，办公更轻松",
      "s8.c1D": "所有交易与业务活动同步记录于同一系统，彻底告别重复录入。",
      "s8.c2T": "功能全面一站搞定",
      "s8.c2D": "整合会计核算、库存控制与实时财务报表，助力企业稳健增长。",
      "s8.c3T": "一份订阅全面覆盖",
      "s8.c3D": "只需一次订阅，即可按需启用 My Worksheet 各项业务模块。",
      "s8.float1": "会计核算",
      "s8.float2": "库存与采购",
      "s8.float3": "AI 员工",
      "cta.badge1": "30 天免费试用",
      "cta.badge2": "无附加条件",
      "cta.badge3": "全功能体验",
      "cta.title": "本月轻松结账，告别反复对账。",
      "cta.desc":
        "立即从免费版及一个月试用开始，在统一工作区轻松掌控企业账务与财务报表。",
      "cta.btn1": "免费开始",
      "cta.btn2": "联系我们",
      "footer.desc":
        "简洁高效的企业财务管理解决方案。全面支持多公司、多分店与多币种核算。",
      "footer.col1": "产品",
      "footer.f1": "功能",
      "footer.f2": "价格",
      "footer.f3": "仪表盘",
      "footer.f4": "视频教程",
      "footer.col2": "支持",
      "footer.b1": "关于我们",
      "footer.b2": "帮助中心",
      "footer.b3": "常见问题",
      "footer.col3": "法律条款",
      "footer.l1": "隐私政策",
      "footer.l2": "服务条款",
      "footer.copy": "© 2026 My Worksheet. 保留所有权利。",
    },
    ja: {
      pageTitle: "My Worksheet - 企業向けオンライン会計アプリ",
      "nav.home": "ホーム",
      "nav.features": "機能",
      "nav.tutorial": "チュートリアル",
      "nav.solutions": "ソリューション",
      "nav.pricing": "料金プラン",
      "nav.help": "ヘルプ",
      "nav.login": "ログイン",
      "nav.tryFree": "無料で試す",
      "nav.langLabel": "言語",
      "nav.themeLabel": "ダークモード",
      "hero.badge": "ビジネス向けオンライン会計システム",
      "hero.title":
        'ビジネスの財務を、<br />ひとつの場所で<br /><span class="text-[#6D5AE6]">もっと明確に。</span>',
      "hero.desc":
        "取引の記録、キャッシュフローの把握、財務諸表の自動作成をひとつのシンプルなシステムで。サービス業、卸・小売業、製造業、飲食業に最適です。",
      "hero.ctaPrimary": "無料で始める",
      "hero.ctaSecondary": "製品を見る",
      "hero.check1": "自動仕訳で常に貸借一致",
      "hero.check2": "リアルタイム財務レポート",
      "hero.check3": "在庫・発注・販売を連携",
      "hero.check4": "AI社員：チャットでかんたん記帳",
      "hero.meta": "複数拠点 · 多通貨 · 複数法人対応",
      "hero.floatGrowth": "売上成長率",
      "hero.floatReadyTitle": "財務レポート準備完了",
      "hero.floatReadySub": "リアルタイム＆自動バランス",
      "hero.bar1Title": "包括的な帳簿管理",
      "hero.bar1Desc": "すべての取引を正確かつ自動的に記録します。",
      "hero.bar2Title": "財務レポート",
      "hero.bar2Desc": "的確な経営分析のための主要5レポートを完備。",
      "hero.bar3Title": "税務連携",
      "hero.bar3Desc": "税額計算や申告準備をスムーズに効率化。",
      "hero.bar4Title": "在庫管理",
      "hero.bar4Desc": "拠点ごとの在庫状況をリアルタイムで監視。",
      "hero.bar5Title": "マルチユーザーアクセス",
      "hero.bar5Desc": "安全な権限設定でチーム全体での共同作業を実現。",
      partners_subtitle: "パートナー",
      partners_title: "優れたパートナー企業との連携",
      "sec.heading": "データセキュリティを基盤に設計",
      "sec.c1Title": "法人ごとの完全なデータ分離",
      "sec.c1Desc": "各法人は自社専用ワークスペースのデータのみ閲覧可能です。",
      "sec.c2Title": "暗号化された通信",
      "sec.c2Desc": "最新のセキュリティヘッダーとHTTPSにより全通信を保護。",
      "sec.c3Title": "毎日の自動バックアップ",
      "sec.c3Desc": "クラウド上で毎日自動的にデータベースをバックアップ。",
      "sec.c4Title": "インドネシア中央銀行公式レート",
      "sec.c4Desc": "外貨換算はBI公式基準レートに基づき正確に算出されます。",
      "s1.title":
        '月末の差異探しなしで、<span class="text-[#6D5AE6]">スムーズに月次決算。</span>',
      "s1.desc":
        "My Worksheetは仕訳帳、試算表、損益計算書、キャッシュフロー計算書を自動生成します。入力時に借方・貸方のバランスが即座に検証されるため、締め作業時の手動確認が不要になります。",
      "s1.cta1": "無料で始める",
      "s1.cta2": "製品を見る",
      "s1.tag1": "• 仕訳帳",
      "s1.tag2": "• 試算表",
      "s1.tag3": "• 損益計算書",
      "s1.tag4": "• キャッシュフロー",
      "s2.title": "一度の入力で、すべての帳票が整う。",
      "s2.desc":
        "すべての取引が各期間で統一されたフローを通過します。一度記録するだけで、上位の財務レポートが自動的に構築されます。",
      "s2.step1T": "取引と領収書を取り込む",
      "s2.step1D": "売上、経費、請求書をWebアプリまたはAI社員チャットから記録。",
      "s2.step2T": "仕訳帳を自動生成",
      "s2.step2D": "借方と貸方が一致する複式仕訳をシステムが即座に作成。",
      "s2.step3T": "勘定科目別の総勘定元帳へ転記",
      "s2.step3D": "手動転記なしで各勘定科目の残高をリアルタイム更新。",
      "s2.step4T": "試算表の貸借バランスを検証",
      "s2.step4D": "自動チェックにより借方合計と貸方合計の一致を常に保証。",
      "s2.step5T": "財務諸表をすぐに活用可能",
      "s2.step5D": "損益・貸借・キャッシュフローをいつでも閲覧・エクスポート可能。",
      "s3.title": "入力時に確認するから、数字が確実に一致する。",
      "s3.desc":
        "月末になって初めてズレに気づく記帳作業は大変です。My Worksheetは入力の瞬間にチェックを行います。",
      "s3.c1T": "すべての仕訳で借方・貸方を検証",
      "s3.c1D": "不一致は取引登録時に即座に検知。期末試算表は読むだけです。",
      "s3.c2T": "ひとつの記録から、あらゆるレポートへ",
      "s3.c2D": "仕訳帳・元帳・全財務諸表が同一データに連動。修正も一括反映されます。",
      "s3.c3T": "成長するビジネスに合わせた拡張性",
      "s3.c3D": "1アカウントで複数法人・複数支店・多通貨を管理でき、8言語に対応しています。",
      "s4.title":
        '毎日使うことになる<br class="hidden sm:inline" />画面をご覧ください。',
      "s4.tab1": "ダッシュボード",
      "s4.tab2": "損益計算書",
      "s4.tab3": "貸借対照表",
      "s4.tab4": "キャッシュフロー",
      "s4.tab5": "買掛金・売掛金",
      "s4.tab6": "発注書 (PO)",
      "s4.tab7": "PO・SO ステータス",
      "s4.tab8": "コスト管理",
      "s4.sampleData": "サンプルデータ",
      "tut.title": "My Worksheetの動作をご覧ください。",
      "tut.tab1": "初期設定",
      "tut.tab2": "取引入力",
      "tut.tab3": "レポート",
      "tut.tab4": "AI チャット",
      "tut.unmute": "音声オン",
      "tut.mute": "ミュート",
      "tut.warnTitle": "動画の再生にはローカルサーバー (HTTP/HTTPS) が必要です",
      "tut.warnBtn": "YouTubeで開く",
      "s5.title": "業種ごとに業務は異なっても、帳簿はひとつに。",
      "s5.jasaT": "サービス業",
      "s5.jasa1": "取引管理",
      "s5.jasa2": "売掛金管理",
      "s5.jasa3": "入金消込",
      "s5.jasa4": "損益計算",
      "s5.jasaSub": "コンサルタント、代理店、クリニック、事務所向け。",
      "s5.dagangT": "卸売・小売業",
      "s5.dagang1": "発注書 (PO)",
      "s5.dagang2": "仕入検収",
      "s5.dagang3": "支店別在庫",
      "s5.dagang4": "販売管理",
      "s5.dagangSub": "店舗、卸売業者、販売代理店、ECストア向け。",
      "s5.manufT": "製造業",
      "s5.manuf1": "原材料管理",
      "s5.manuf2": "部品表 (BOM)",
      "s5.manuf3": "製造実績",
      "s5.manuf4": "製造原価",
      "s5.manufSub": "中小工場、食品・各種加工事業者向け。",
      "s5.restoT": "飲食業",
      "s5.resto1": "日次売上",
      "s5.resto2": "レシピ管理",
      "s5.resto3": "仕込み・製造",
      "s5.resto4": "原価率管理",
      "s5.restoSub": "レストラン、カフェ、ケータリング向け。",
      "s5.note": "利用可能な業種モジュールは選択プランに準じます。",
      "s6.title": "無料でスタートし、事業成長に合わせてアップグレード。",
      "s6.billMonthly": "月払い",
      "s6.bill3m": "3ヶ月",
      "s6.bill6m": "6ヶ月",
      "s6.billYearly": "年払い",
      "s6.saveBadge": "約25%お得",
      "s6.freeDesc": "お試し利用や小規模なサービス事業者向け。",
      "s6.freeF1": "法人数：1社",
      "s6.freeF2": "チームメンバー：最大1名（オーナー）",
      "s6.freeF3": "対応業種：サービス業のみ",
      "s6.freeF4": "財務レポート：閲覧のみ（出力不可）",
      "s6.freeCta": "無料で始める",
      "s6.basicDesc": "成長段階のサービス業・小売事業者に最適。",
      "s6.basicF1": "法人数：1社",
      "s6.basicF2": "チームメンバー：最大2名",
      "s6.basicF3": "対応業種：サービス + 小売・卸",
      "s6.basicF4": "財務レポート：全帳票 + PDF/Excel/CSV出力",
      "s6.basicCta": "Basicを始める",
      "s6.popularBadge": "一番人気",
      "s6.proDesc": "複数拠点や製造業を展開する成長企業向け。",
      "s6.proF1": "法人数：5社",
      "s6.proF2": "チームメンバー：無制限",
      "s6.proF3": "対応業種：サービス + 小売 + 製造 + 飲食",
      "s6.proF4": "財務レポート：全帳票 + PDF/Excel/CSV出力",
      "s6.proCta": "Proを試す",
      "s6.corpDesc": "特別な要件を持つ大規模組織向け。",
      "s6.corpPrice": "お問い合わせ",
      "s6.corpF1": "法人数：無制限",
      "s6.corpF2": "チームメンバー：無制限",
      "s6.corpF3": "対応業種：サービス + 小売 + 製造 + 飲食",
      "s6.corpF4": "財務レポート：全帳票 + PDF/Excel/CSV出力",
      "s6.corpCta": "お問い合わせ",
      "s6.detailLink": "料金詳細を見る",
      "s7.title": "よくある<br />ご質問",
      "s7.q1": "My Worksheetとは何ですか？",
      "s7.a1":
        "My Worksheetは企業向けのオンライン会計アプリケーションです。取引を記録すると、仕訳や財務諸表（貸借対照表・損益計算書・キャッシュフロー）がブラウザ上で自動作成されます。",
      "s7.q2": "会計の専門知識がなくても使えますか？",
      "s7.a2":
        "はい。売上・仕入・経費などの日常取引を入力するだけで、システムが自動的に仕訳を作成します。業種別のガイドも用意されています。",
      "s7.q3": "最初に無料で試すことはできますか？",
      "s7.a3":
        "はい。クレジットカード登録なしでFreeプランまたは1ヶ月間の無料トライアルをご利用いただけます。",
      "s7.q4": "どの業種に対応していますか？",
      "s7.a4":
        "サービス業、小売・卸売業、製造業、およびレストラン・カフェ・ケータリングに対応しています。",
      "s7.q5": "複数の会社や支店を管理できますか？",
      "s7.a5":
        "はい。1つのアカウントで複数支店に加え、Proでは最大5社、Corporateでは無制限の法人を管理できます。",
      "s7.q6": "データの安全性は確保されていますか？",
      "s7.a6":
        "はい。データは法人単位で厳格に分離され、HTTPS暗号化通信および毎日の自動バックアップにより保護されています。",
      "s7.q7": "長期契約の縛りはありますか？プラン変更は可能ですか？",
      "s7.a7":
        "長期契約の制約はありません。ビジネスの成長に合わせていつでもプランを変更できます。",
      "s7.q8": "My Worksheetチームへの連絡方法は？",
      "s7.a8":
        "info@myworksheet.co.id宛のメール、または公式ヘルプセンターよりお問い合わせください。",
      "s7.bottomPrompt": "お探しの回答が見つかりませんか？",
      "s7.bottomLink": "ヘルプセンターへ",
      "s8.title": "ビジネスとともに成長する最適なエコシステム",
      "s8.desc":
        "会計処理から顧客対応まで、すべてがひとつの自動化されたエコシステムで連携します。",
      "s8.c1T": "統合エコシステムでさらに簡単に",
      "s8.c1D":
        "すべての取引と業務活動が単一システムに同期記録され、二重入力が不要になります。",
      "s8.c2T": "充実したオールインワン機能",
      "s8.c2D":
        "会計管理、在庫管理、リアルタイム財務レポートにより事業拡大を力強く支えます。",
      "s8.c3T": "ひとつの統一サブスクリプション",
      "s8.c3D":
        "ひとつの契約だけで、業務ニーズに合わせたMy Worksheetの各種モジュールをご利用いただけます。",
      "s8.float1": "会計処理",
      "s8.float2": "在庫・発注",
      "s8.float3": "AI社員",
      "cta.badge1": "30日間無料トライアル",
      "cta.badge2": "条件なし",
      "cta.badge3": "全機能アクセス",
      "cta.title": "今月の決算を、差異探しなしで完了しましょう。",
      "cta.desc":
        "Freeプランと1ヶ月の無料トライアルから始めましょう。ひとつのワークスペースで帳簿と財務レポートを快適に管理できます。",
      "cta.btn1": "無料で始める",
      "cta.btn2": "お問い合わせ",
      "footer.desc":
        "シンプルで強力なビジネス財務管理ソリューション。複数法人・多拠点・多通貨運用に対応。",
      "footer.col1": "製品",
      "footer.f1": "機能",
      "footer.f2": "料金プラン",
      "footer.f3": "ダッシュボード",
      "footer.f4": "動画チュートリアル",
      "footer.col2": "サポート",
      "footer.b1": "会社概要",
      "footer.b2": "ヘルプセンター",
      "footer.b3": "よくある質問",
      "footer.col3": "規約",
      "footer.l1": "プライバシーポリシー",
      "footer.l2": "利用規約",
      "footer.copy": "© 2026 My Worksheet. All rights reserved.",
    },
    ar: {
      pageTitle: "My Worksheet - تطبيق محاسبة سحابي للشركات",
      "nav.home": "الرئيسية",
      "nav.features": "المميزات",
      "nav.tutorial": "الشرح",
      "nav.solutions": "الحلول",
      "nav.pricing": "الأسعار",
      "nav.help": "المساعدة",
      "nav.login": "تسجيل الدخول",
      "nav.tryFree": "جرّب مجاناً",
      "nav.langLabel": "اللغة",
      "nav.themeLabel": "الوضع الداكن",
      "hero.badge": "تطبيق محاسبة إلكتروني للأعمال",
      "hero.title":
        'مالية أعمالك،<br />أكثر وضوحاً في<br /><span class="text-[#6D5AE6]">مساحة عمل واحدة.</span>',
      "hero.desc":
        "سجّل المعاملات، وتابع التدفق النقدي، واستعرض التقارير المالية المؤتمتة ضمن نظام واحد بسيط. مصمم لشركات الخدمات والتجارة والتصنيع والمطاعم.",
      "hero.ctaPrimary": "ابدأ مجاناً",
      "hero.ctaSecondary": "استعرض المنتج",
      "hero.check1": "قيود يومية آلية ومتوازنة دائماً",
      "hero.check2": "تقارير مالية في الوقت الفعلي",
      "hero.check3": "ربط كامل للمخزون وأوامر الشراء والمبيعات",
      "hero.check4": "الموظف الذكي: سجّل عبر المحادثة",
      "hero.meta": "متعدد الفروع · متعدد العملات · متعدد الشركات",
      "hero.floatGrowth": "نمو المبيعات",
      "hero.floatReadyTitle": "التقارير المالية جاهزة",
      "hero.floatReadySub": "في الوقت الفعلي ومتوازنة تلقائياً",
      "hero.bar1Title": "مسك دفاتر متكامل",
      "hero.bar1Desc": "تسجيل كافة العمليات المالية تلقائياً وبأعلى دقة.",
      "hero.bar2Title": "التقارير المالية",
      "hero.bar2Desc": "5 تقارير مالية أساسية لتحليل أداء أعمالك بوضوح.",
      "hero.bar3Title": "ضرائب مدمجة",
      "hero.bar3Desc": "احتساب وإعداد التقارير الضريبية بسهولة تامة.",
      "hero.bar4Title": "إدارة المخزون",
      "hero.bar4Desc": "راقب مستويات المخزون عبر المواقع في الوقت الفعلي.",
      "hero.bar5Title": "صلاحيات متعددة للمستخدمين",
      "hero.bar5Desc": "تعاون الفريق بصلاحيات وصول دقيقة وآمنة.",
      partners_subtitle: "شركاؤنا",
      partners_title: "نعمل مع نخبة من أفضل الشركاء",
      "sec.heading": "مصمم بأعلى معايير أمان البيانات كأساس",
      "sec.c1Title": "عزل البيانات لكل شركة",
      "sec.c1Desc": "كل شركة تصل فقط إلى بيانات مساحة العمل المعزولة الخاصة بها.",
      "sec.c2Title": "اتصال مشفّر",
      "sec.c2Desc": "جميع عمليات الوصول محمية عبر HTTPS وترويسات الأمان الحديثة.",
      "sec.c3Title": "نسخ احتياطي يومي",
      "sec.c3Desc": "يتم نسخ قواعد البيانات احتياطياً تلقائياً كل يوم في السحابة.",
      "sec.c4Title": "أسعار الصرف الرسمية للبنك المركزي",
      "sec.c4Desc": "تحويل العملات يعتمد بدقة على الأسعار المرجعية الرسمية لبنك إندونيسيا.",
      "s1.title":
        'أغلق حساباتك دون <span class="text-[#6D5AE6]">البحث عن الفروقات.</span>',
      "s1.desc":
        "يعدّ My Worksheet دفتر اليومية العام، وميزان المراجعة، وقائمة الدخل، وقائمة التدفقات النقدية تلقائياً. يتم التحقق من توازن المدين والدائن عند كل قيد.",
      "s1.cta1": "ابدأ مجاناً",
      "s1.cta2": "استعرض المنتج",
      "s1.tag1": "• اليومية العامة",
      "s1.tag2": "• ميزان المراجعة",
      "s1.tag3": "• قائمة الدخل",
      "s1.tag4": "• التدفقات النقدية",
      "s2.title": "سجّل مرة واحدة، وستتبعها جميع التقارير.",
      "s2.desc":
        "تمر كل معاملة بنفس المسار المنظم في كل فترة مالية. أدخل البيانات مرة واحدة لتُبنى جميع التقارير المالية تلقائياً.",
      "s2.step1T": "دخول المعاملات والإيصالات",
      "s2.step1D": "تسجيل المبيعات والمصروفات والفواتير عبر التطبيق أو محادثة الموظف الذكي.",
      "s2.step2T": "إنشاء قيود اليومية تلقائياً",
      "s2.step2D": "يكوّن النظام قيود القيد المزدوج المتوازنة فورياً.",
      "s2.step3T": "ترحيل الأستاذ العام لكل حساب",
      "s2.step3D": "تتحدث أرصدة كل حساب تلقائياً دون ترحيل يدوي.",
      "s2.step4T": "التحقق الآلي من ميزان المراجعة",
      "s2.step4D": "فحوصات تلقائية تضمن تساوي إجمالي المدين والدائن دائماً.",
      "s2.step5T": "القوائم المالية جاهزة للاستخدام",
      "s2.step5D": "الأرباح والخسائر والميزانية العمومية والتدفقات النقدية جاهزة للعرض والتصدير.",
      "s3.title": "الأرقام تتطابق لأنها تخضع للتدقيق لحظة تسجيلها.",
      "s3.desc":
        "تصبح المحاسبة مرهقة عندما تظهر الفروقات فقط في نهاية الشهر. ينقل My Worksheet التحقق إلى لحظة الإدخال.",
      "s3.c1T": "فحص المدين والدائن في كل قيد",
      "s3.c1D": "يُكتشف أي خطأ أثناء إدخال المعاملة، وليس عند الإغلاق الشهري.",
      "s3.c2T": "سجل واحد، وجميع التقارير",
      "s3.c2D": "اليومية والأستاذ وجميع القوائم المالية تنبع من نفس المعاملة وتتحدث معاً.",
      "s3.c3T": "مساحة للنمو مع توسع أعمالك",
      "s3.c3D": "حساب واحد يدير عدة شركات وفروع وعملات بواجهة تدعم ثماني لغات.",
      "s4.title":
        'هذه هي الشاشة التي<br class="hidden sm:inline" /> ستستخدمها كل يوم.',
      "s4.tab1": "لوحة التحكم",
      "s4.tab2": "الأرباح والخسائر",
      "s4.tab3": "الميزانية العمومية",
      "s4.tab4": "التدفقات النقدية",
      "s4.tab5": "الدائنين والمدينين",
      "s4.tab6": "أمر الشراء",
      "s4.tab7": "حالة PO و SO",
      "s4.tab8": "التحكم بالتكاليف",
      "s4.sampleData": "بيانات تجريبية",
      "tut.title": "شاهد آلية عمل My Worksheet.",
      "tut.tab1": "الإعداد",
      "tut.tab2": "المعاملات",
      "tut.tab3": "التقارير",
      "tut.tab4": "محادثة AI",
      "tut.unmute": "الصوت",
      "tut.mute": "كتم",
      "tut.warnTitle": "يتطلب مشغل الفيديو خادماً محلياً (HTTP/HTTPS)",
      "tut.warnBtn": "افتح على YouTube",
      "s5.title": "تختلف الإجراءات حسب نوع النشاط، والدفاتر تبقى موحدة.",
      "s5.jasaT": "الخدمات",
      "s5.jasa1": "المعاملات",
      "s5.jasa2": "الذمم المدينة",
      "s5.jasa3": "المدفوعات",
      "s5.jasa4": "الأرباح والخسائر",
      "s5.jasaSub": "المستشارون، الوكالات، العيادات، المكاتب.",
      "s5.dagangT": "التجارة",
      "s5.dagang1": "أوامر الشراء",
      "s5.dagang2": "استلام البضائع",
      "s5.dagang3": "المخزون لكل فرع",
      "s5.dagang4": "المبيعات",
      "s5.dagangSub": "المتاجر، الموزعون، التجار، المتاجر الإلكترونية.",
      "s5.manufT": "التصنيع",
      "s5.manuf1": "المواد الخام",
      "s5.manuf2": "قوائم المواد (BOM)",
      "s5.manuf3": "الإنتاج",
      "s5.manuf4": "تكلفة البضاعة",
      "s5.manufSub": "المصانع الصغيرة والمتوسطة وورش المعالجة.",
      "s5.restoT": "المطاعم",
      "s5.resto1": "المبيعات اليومية",
      "s5.resto2": "الوصفات",
      "s5.resto3": "الإنتاج",
      "s5.resto4": "تكلفة الطعام",
      "s5.restoSub": "المطاعم، المقاهي، خدمات التموين.",
      "s5.note": "الأنشطة المتاحة تعتمد على الباقة المختارة. راجع جدول الأسعار أدناه.",
      "s6.title": "ابدأ مجاناً، وقم بالترقية عندما ينمو عملك.",
      "s6.billMonthly": "شهرياً",
      "s6.bill3m": "3 أشهر",
      "s6.bill6m": "6 أشهر",
      "s6.billYearly": "سنوياً",
      "s6.saveBadge": "وفّر ~25%",
      "s6.freeDesc": "للتجربة وإدارة مشاريع الخدمات البسيطة.",
      "s6.freeF1": "عدد الشركات: 1",
      "s6.freeF2": "أعضاء الفريق: 1 كحد أقصى (المالك)",
      "s6.freeF3": "نوع النشاط: الخدمات فقط",
      "s6.freeF4": "التقارير المالية: للعرض فقط (بدون تصدير)",
      "s6.freeCta": "ابدأ مجاناً",
      "s6.basicDesc": "للأنشطة الخدمية والتجارية في مرحلة النمو.",
      "s6.basicF1": "عدد الشركات: 1",
      "s6.basicF2": "أعضاء الفريق: حتى 2 أعضاء",
      "s6.basicF3": "نوع النشاط: الخدمات + التجارة",
      "s6.basicF4": "التقارير المالية: كاملة + تصدير PDF/Excel/CSV",
      "s6.basicCta": "ابدأ Basic",
      "s6.popularBadge": "الأكثر اختياراً",
      "s6.proDesc": "للشركات النامية ذات الفروع المتعددة والتصنيع.",
      "s6.proF1": "عدد الشركات: 5",
      "s6.proF2": "أعضاء الفريق: غير محدود",
      "s6.proF3": "نوع النشاط: الخدمات + التجارة + التصنيع + المطاعم",
      "s6.proF4": "التقارير المالية: كاملة + تصدير PDF/Excel/CSV",
      "s6.proCta": "جرّب Pro",
      "s6.corpDesc": "للمؤسسات الكبرى ذات المتطلبات الخاصة.",
      "s6.corpPrice": "تواصل معنا",
      "s6.corpF1": "عدد الشركات: غير محدود",
      "s6.corpF2": "أعضاء الفريق: غير محدود",
      "s6.corpF3": "نوع النشاط: الخدمات + التجارة + التصنيع + المطاعم",
      "s6.corpF4": "التقارير المالية: كاملة + تصدير PDF/Excel/CSV",
      "s6.corpCta": "تواصل معنا",
      "s6.detailLink": "عرض تفاصيل الأسعار",
      "s7.title": "الأسئلة<br />الشائعة",
      "s7.q1": "ما هو My Worksheet؟",
      "s7.a1":
        "My Worksheet تطبيق محاسبة إلكتروني للأعمال. تسجّل المعاملات فتتكون القيود والتقارير المالية (الميزانية، الدخل، التدفقات النقدية) تلقائياً في المتصفح دون تثبيت.",
      "s7.q2": "هل أحتاج إلى معرفة محاسبية لاستخدامه؟",
      "s7.a2":
        "لا. يكفي تسجيل المبيعات والمشتريات والمصروفات اليومية، ويتولى النظام إعداد القيود تلقائياً مع أدلة إرشادية لنشاطك.",
      "s7.q3": "هل يمكنني تجربته مجاناً أولاً؟",
      "s7.a3":
        "نعم. يمكنك البدء بالباقة المجانية أو الاستفادة من فترة تجريبية لمدة شهر دون بطاقة ائتمان.",
      "s7.q4": "ما هي أنواع الأنشطة المدعومة؟",
      "s7.a4":
        "يدعم My Worksheet أنشطة الخدمات والتجارة والتصنيع، إضافةً إلى المطاعم والمقاهي وخدمات التموين.",
      "s7.q5": "هل يمكن إدارة أكثر من شركة أو فرع؟",
      "s7.a5":
        "نعم. يدير الحساب الواحد عدة فروع، وحتى 5 شركات في باقة Pro أو عدداً غير محدود في باقة Corporate.",
      "s7.q6": "هل بياناتي آمنة؟",
      "s7.a6":
        "نعم. تُفصل البيانات لكل شركة بدقة، وتُحمى باتصال HTTPS مشفّر مع نسخ احتياطي يومي تلقائي.",
      "s7.q7": "هل هناك التزام بعقد طويل الأمد؟ وهل يمكن تغيير الباقة؟",
      "s7.a7":
        "لا توجد عقود طويلة الأمد. يمكنك ترقية أو تغيير الباقة في أي وقت.",
      "s7.q8": "كيف يمكنني التواصل مع فريق My Worksheet؟",
      "s7.a8":
        "راسلنا عبر البريد الإلكتروني info@myworksheet.co.id أو عبر مركز المساعدة الرسمي.",
      "s7.bottomPrompt": "لم تجد إجابة لسؤالك؟",
      "s7.bottomLink": "زيارة مركز المساعدة",
      "s8.title": "أفضل منظومة متكاملة تنمو مع أعمالك",
      "s8.desc": "من المحاسبة إلى خدمة العملاء، كل شيء متصل في منظومة واحدة تعمل تلقائياً.",
      "s8.c1T": "أسهل مع منظومة متكاملة",
      "s8.c1D": "تُسجَّل كل معاملة في نظام متزامن دون تكرار الإدخال.",
      "s8.c2T": "مزايا شاملة ومتكاملة",
      "s8.c2D": "تشمل المحاسبة وإدارة المخزون والتقارير المالية الفورية لتنمية أعمالك.",
      "s8.c3T": "اشتراك واحد شامل",
      "s8.c3D": "باشتراك واحد، تحصل على مختلف وحدات My Worksheet حسب احتياجك.",
      "s8.float1": "المحاسبة",
      "s8.float2": "المخزون والطلبات",
      "s8.float3": "الموظف الذكي",
      "cta.badge1": "تجربة مجانية 30 يوماً",
      "cta.badge2": "دون شروط",
      "cta.badge3": "كامل المميزات",
      "cta.title": "أغلق حسابات هذا الشهر دون البحث عن الفروقات.",
      "cta.desc":
        "ابدأ بالباقة المجانية مع تجربة شهر كامل. استمتع بإدارة الدفاتر والتقارير المالية في مساحة عمل واحدة.",
      "cta.btn1": "ابدأ مجاناً",
      "cta.btn2": "تواصل معنا",
      "footer.desc":
        "حل بسيط للإدارة المالية للأعمال. يدعم تعدد الشركات والفروع والعملات.",
      "footer.col1": "المنتج",
      "footer.f1": "المميزات",
      "footer.f2": "الأسعار",
      "footer.f3": "لوحة التحكم",
      "footer.f4": "دروس الفيديو",
      "footer.col2": "الدعم",
      "footer.b1": "من نحن",
      "footer.b2": "مركز المساعدة",
      "footer.b3": "الأسئلة الشائعة",
      "footer.col3": "قانوني",
      "footer.l1": "سياسة الخصوصية",
      "footer.l2": "الشروط والأحكام",
      "footer.copy": "© 2026 My Worksheet. جميع الحقوق محفوظة.",
    },
  };

  /* 2. APP PREVIEW TABS DATA (8 LANGUAGES) */
  const appTabsData = [
    {
      id: "01",
      url: "myworksheet.co.id/dashboard",
      iconSvg: `<i class="ri-dashboard-3-line text-xl"></i>`,
      translations: {
        id: {
          title: "Dashboard",
          desc: "Kondisi bisnis sekilas: kas, pendapatan, pengeluaran, dan laba bulan ini.",
          bullets: [
            "Pendapatan, pengeluaran, dan laba bersih bulan ini, masing-masing dengan persentase perubahan dari bulan lalu.",
            "Grafik batang pendapatan melawan pengeluaran dengan garis laba, untuk 3 bulan, 6 bulan, tahun ini, atau semua.",
            "Saldo kas bersih tampil di atas grafik, dihitung dari seluruh akun kas dan bank.",
          ],
        },
        en: {
          title: "Dashboard",
          desc: "Your business at a glance: cash, revenue, spending, and this month's profit.",
          bullets: [
            "Revenue, spending, and net profit for the month, each with its percentage change from last month.",
            "A bar chart of revenue against spending with a profit line, over 3 months, 6 months, this year, or all time.",
            "Net cash balance shown on top, calculated automatically from all cash and bank accounts.",
          ],
        },
        ru: {
          title: "Дашборд",
          desc: "Состояние бизнеса с первого взгляда: касса, выручка, расходы и прибыль за месяц.",
          bullets: [
            "Выручка, расходы и чистая прибыль за месяц с процентом изменения к прошлому месяцу.",
            "Столбчатая диаграмма доходов и расходов с линией прибыли за 3, 6 месяцев, год или весь период.",
            "Чистый остаток средств отображается сверху и считается по всем счетам кассы и банка.",
          ],
        },
        fr: {
          title: "Tableau de bord",
          desc: "Votre activité en un coup d’œil : trésorerie, revenus, dépenses et bénéfice du mois.",
          bullets: [
            "Revenus, dépenses et résultat net du mois avec l’évolution en pourcentage par rapport au mois précédent.",
            "Graphique des revenus face aux dépenses avec courbe de bénéfice sur 3 mois, 6 mois, l’année ou tout l’historique.",
            "Solde net de trésorerie affiché en haut, calculé depuis tous vos comptes bancaires et caisses.",
          ],
        },
        ms: {
          title: "Papan Pemuka",
          desc: "Keadaan perniagaan sepintas lalu: tunai, hasil, perbelanjaan dan untung bulan ini.",
          bullets: [
            "Pendapatan, perbelanjaan dan untung bersih bulan ini berserta peratus perubahan berbanding bulan lalu.",
            "Graf bar pendapatan berbanding perbelanjaan dengan garisan untung untuk 3 bulan, 6 bulan, tahun ini atau semua.",
            "Baki tunai bersih dipaparkan di atas graf, dikira secara automatik daripada semua akaun tunai dan bank.",
          ],
        },
        zh: {
          title: "仪表盘",
          desc: "企业经营状况一目了然：本月现金、收入、支出及净利润。",
          bullets: [
            "展示本月收入、支出与净利润，并附带较上月的环比变化百分比。",
            "收支对比柱状图叠加利润曲线，支持查看 3 个月、6 个月、本年或全部期间。",
            "图表上方实时显示净现金余额，由所有现金与银行账户自动汇总计算。",
          ],
        },
        ja: {
          title: "ダッシュボード",
          desc: "ビジネスの状況を一目で把握：今月の現預金、売上、支出、純利益。",
          bullets: [
            "今月の売上・支出・純利益を前月比の増減率とともに表示。",
            "売上と支出の棒グラフおよび利益推移ラインを3ヶ月・6ヶ月・今年・全期間で切り替え可能。",
            "すべての現金・銀行口座から算出された純現金残高をグラフ上部に表示。",
          ],
        },
        ar: {
          title: "لوحة التحكم",
          desc: "لمحة سريعة عن وضع عملك: النقد، الإيرادات، المصروفات، وصافي ربح هذا الشهر.",
          bullets: [
            "الإيرادات والمصروفات وصافي الربح لهذا الشهر مع نسبة التغير مقارنة بالشهر الماضي.",
            "رسم بياني بالأعمدة للإيرادات مقابل المصروفات مع خط الربح لفترة 3 أشهر أو 6 أشهر أو هذا العام أو الكل.",
            "عرض صافي الرصيد النقدي في الأعلى محسوباً تلقائياً من جميع حسابات النقد والبنوك.",
          ],
        },
      },
    },
    {
      id: "02",
      url: "myworksheet.co.id/laporan/laba-rugi",
      iconSvg: `<i class="ri-line-chart-line text-xl"></i>`,
      translations: {
        id: {
          title: "Laba Rugi",
          desc: "Perhitungan real-time pendapatan usaha, HPP, beban operasional, dan margin laba bersih.",
          bullets: [
            "Perhitungan otomatis Harga Pokok Penjualan (HPP) dari transaksi dan produksi.",
            "Rincian beban operasional tersusun rapi per akun.",
            "Perbandingan kinerja langsung dengan periode sebelumnya.",
          ],
        },
        en: {
          title: "Profit & Loss",
          desc: "Real-time calculation of operating revenue, COGS, operating expenses, and net profit margin.",
          bullets: [
            "Automatic calculation of Cost of Goods Sold (COGS) from sales and production.",
            "Detailed breakdown of operating overhead expenses per account.",
            "Instant performance comparison against previous fiscal periods.",
          ],
        },
        ru: {
          title: "Прибыли и убытки",
          desc: "Расчёт выручки, себестоимости, операционных расходов и чистой маржи в реальном времени.",
          bullets: [
            "Автоматический расчёт себестоимости (COGS) по продажам и производству.",
            "Детализация операционных расходов по каждому счёту.",
            "Мгновенное сравнение показателей с предыдущими периодами.",
          ],
        },
        fr: {
          title: "Compte de résultat",
          desc: "Calcul en temps réel du chiffre d’affaires, coût des ventes, charges et marge nette.",
          bullets: [
            "Calcul automatique du coût des marchandises vendues issu des ventes et de la production.",
            "Ventilation détaillée des charges opérationnelles par compte comptable.",
            "Comparaison instantanée des performances avec les exercices précédents.",
          ],
        },
        ms: {
          title: "Untung Rugi",
          desc: "Pengiraan masa nyata pendapatan, kos barang dijual, perbelanjaan operasi dan margin untung bersih.",
          bullets: [
            "Pengiraan automatik Kos Barang Dijual (HPP) daripada transaksi jualan dan pengeluaran.",
            "Perincian perbelanjaan operasi tersusun kemas mengikut akaun.",
            "Perbandingan prestasi terus dengan tempoh perakaunan sebelumnya.",
          ],
        },
        zh: {
          title: "利润表",
          desc: "实时核算营业收入、主营业务成本、运营费用及净利润率。",
          bullets: [
            "根据销售与生产记录自动计算销货成本 (COGS)。",
            "按会计科目清晰分类展示各项运营费用明细。",
            "支持与过往会计期间的经营表现即时对比分析。",
          ],
        },
        ja: {
          title: "損益計算書",
          desc: "営業収益、売上原価、営業費用、純利益率をリアルタイムで算出。",
          bullets: [
            "販売および製造取引から売上原価 (COGS) を自動計算。",
            "勘定科目ごとに整理された営業費用の詳細内訳。",
            "前期の業績指標とワンクリックで即時比較可能。",
          ],
        },
        ar: {
          title: "الأرباح والخسائر",
          desc: "حساب فوري لإيرادات التشغيل وتكلفة المبيعات والمصروفات التشغيلية وهامش صافي الربح.",
          bullets: [
            "حساب تلقائي لتكلفة البضاعة المباعة من معاملات المبيعات والإنتاج.",
            "تفصيل دقيق للمصروفات التشغيلية مصنفاً حسب كل حساب.",
            "مقارنة فورية للأداء المالي مع الفترات السابقة.",
          ],
        },
      },
    },
    {
      id: "03",
      url: "myworksheet.co.id/laporan/neraca",
      iconSvg: `<i class="ri-scales-3-line text-xl"></i>`,
      translations: {
        id: {
          title: "Neraca",
          desc: "Gambaran lengkap posisi aset, kewajiban, dan ekuitas yang selalu seimbang otomatis.",
          bullets: [
            "Akumulasi saldo kas dan rekening bank secara real-time.",
            "Pelacakan piutang usaha, persediaan, dan utang usaha akurat.",
            "Keseimbangan aktiva dan pasiva diverifikasi pada setiap transaksi.",
          ],
        },
        en: {
          title: "Balance Sheet",
          desc: "Complete overview of assets, liabilities, and equity balanced automatically at all times.",
          bullets: [
            "Real-time cash and bank balance aggregation across accounts.",
            "Accurate accounts receivable, inventory, and accounts payable tracking.",
            "Assets = Liabilities + Equity verified automatically on every entry.",
          ],
        },
        ru: {
          title: "Бухгалтерский баланс",
          desc: "Полная картина активов, обязательств и капитала с постоянным автоматическим балансом.",
          bullets: [
            "Сводный остаток по кассам и банковским счетам в реальном времени.",
            "Точный учёт дебиторской задолженности, запасов и кредиторки.",
            "Равенство активов и пассивов проверяется при каждой операции.",
          ],
        },
        fr: {
          title: "Bilan",
          desc: "Vue complète des actifs, passifs et capitaux propres équilibrés automatiquement en continu.",
          bullets: [
            "Agrégation en temps réel des soldes de trésorerie et comptes bancaires.",
            "Suivi précis des créances clients, stocks et dettes fournisseurs.",
            "Équilibre Actif = Passif + Capitaux propres vérifié à chaque écriture.",
          ],
        },
        ms: {
          title: "Kunci Kira-Kira",
          desc: "Gambaran penuh kedudukan aset, liabiliti dan ekuiti yang sentiasa seimbang automatik.",
          bullets: [
            "Pengumpulan baki tunai dan akaun bank secara masa nyata.",
            "Penjejakan akaun belum terima, inventori dan akaun belum bayar dengan tepat.",
            "Keseimbangan aset dan liabiliti + ekuiti disahkan pada setiap transaksi.",
          ],
        },
        zh: {
          title: "资产负债表",
          desc: "全面反映资产、负债与所有者权益状况，始终自动保持平衡。",
          bullets: [
            "实时汇总全公司现金与各银行账户资金余额。",
            "精确追踪应收账款、存货以及应付账款变动。",
            "每笔分录录入即自动验证资产等于负债加所有者权益。",
          ],
        },
        ja: {
          title: "貸借対照表",
          desc: "資産・負債・純資産の状況を常に自動バランスで包括的に把握。",
          bullets: [
            "全口座の現金および銀行預金残高をリアルタイム集計。",
            "売掛金・棚卸資産・買掛金を正確にトラッキング。",
            "すべての仕訳で「資産＝負債＋純資産」の一致を自動検証。",
          ],
        },
        ar: {
          title: "الميزانية العمومية",
          desc: "نظرة شاملة على الأصول والالتزامات وحقوق الملكية متوازنة تلقائياً في كل وقت.",
          bullets: [
            "تجميع فوري لأرصدة النقد والحسابات البنكية عبر جميع الحسابات.",
            "تتبع دقيق للذمم المدينة والمخزون والذمم الدائنة.",
            "التحقق التلقائي من معادلة الأصول = الالتزامات + حقوق الملكية عند كل قيد.",
          ],
        },
      },
    },
    {
      id: "04",
      url: "myworksheet.co.id/laporan/arus-kas",
      iconSvg: `<i class="ri-exchange-dollar-line text-xl"></i>`,
      translations: {
        id: {
          title: "Arus Kas",
          desc: "Pantau kas masuk dan kas keluar dari aktivitas operasi, investasi, dan pendanaan.",
          bullets: [
            "Penerimaan kas operasional langsung dari pelunasan pelanggan.",
            "Pembayaran pemasok dan pengeluaran rutin tercatat terstruktur.",
            "Saldo akhir kas cocok dengan mutasi rekening bank.",
          ],
        },
        en: {
          title: "Cash Flow",
          desc: "Track cash inflows and outflows across operating, investing, and financing activities.",
          bullets: [
            "Operating cash receipts directly linked from customer payments.",
            "Supplier disbursements and routine expenses structured clearly.",
            "Ending cash balance reconciles seamlessly with bank statements.",
          ],
        },
        ru: {
          title: "Денежный поток",
          desc: "Контролируйте поступления и выбытия средств по операционной, инвестиционной и финансовой деятельности.",
          bullets: [
            "Операционные поступления напрямую связаны с оплатами от клиентов.",
            "Выплаты поставщикам и регулярные расходы чётко структурированы.",
            "Конечный остаток средств точно совпадает с банковскими выписками.",
          ],
        },
        fr: {
          title: "Flux de trésorerie",
          desc: "Suivez les entrées et sorties de trésorerie d’exploitation, d’investissement et de financement.",
          bullets: [
            "Encaissements d’exploitation directement liés aux règlements clients.",
            "Décaissements fournisseurs et charges courantes clairement structurés.",
            "Solde final de trésorerie rapproché sans effort des relevés bancaires.",
          ],
        },
        ms: {
          title: "Aliran Tunai",
          desc: "Pantau aliran tunai masuk dan keluar daripada aktiviti operasi, pelaburan serta pembiayaan.",
          bullets: [
            "Penerimaan tunai operasi dipautkan terus daripada bayaran pelanggan.",
            "Bayaran kepada pembekal dan perbelanjaan rutin tersusun dengan jelas.",
            "Baki akhir tunai sepadan dengan penyata akaun bank anda.",
          ],
        },
        zh: {
          title: "现金流量表",
          desc: "全面追踪经营、投资和筹资活动产生的现金流入与流出。",
          bullets: [
            "经营性现金收款直接关联客户回款单据。",
            "供应商付款与日常运营支出分类清晰规范。",
            "期末现金余额与银行账户流水无缝对账。",
          ],
        },
        ja: {
          title: "キャッシュフロー",
          desc: "営業・投資・財務活動における現金の流入と流出を正確に追跡。",
          bullets: [
            "顧客からの入金消込と営業キャッシュインを直接連動。",
            "仕入先への支払いや経常経費を体系的に整理。",
            "期末現金残高が銀行明細とスムーズに突合できます。",
          ],
        },
        ar: {
          title: "التدفقات النقدية",
          desc: "راقب التدفقات النقدية الداخلة والخارجة عبر الأنشطة التشغيلية والاستثمارية والتمويلية.",
          bullets: [
            "المتحصلات النقدية التشغيلية مرتبطة مباشرة بسداد العملاء.",
            "تنظيم مدفوعات الموردين والمصروفات الدورية بوضوح تام.",
            "تطابق الرصيد النقدي الختامي بسلاسة مع كشوف الحسابات البنكية.",
          ],
        },
      },
    },
    {
      id: "05",
      url: "myworksheet.co.id/hutang-piutang",
      iconSvg: `<i class="ri-bank-card-line text-xl"></i>`,
      translations: {
        id: {
          title: "Hutang & Piutang",
          desc: "Awasi jatuh tempo tagihan pemasok dan invoice pelanggan dalam satu tempat.",
          bullets: [
            "Daftar sisa hutang usaha dan piutang pelanggan yang belum lunas.",
            "Status pembayaran otomatis terbarui saat pelunasan dicatat.",
            "Membantu menjaga arus kas tetap sehat dan terencana.",
          ],
        },
        en: {
          title: "Payables & Receivables",
          desc: "Monitor supplier bill due dates and customer invoices in one unified view.",
          bullets: [
            "Complete list of unpaid vendor bills and open customer invoices.",
            "Payment statuses update automatically when settlements are recorded.",
            "Helps maintain healthy liquidity and predictable cash planning.",
          ],
        },
        ru: {
          title: "Долги и расчёты",
          desc: "Отслеживайте сроки оплаты счетов поставщиков и инвойсов клиентов в одном месте.",
          bullets: [
            "Полный список неоплаченных счетов поставщикам и открытых клиентских счетов.",
            "Статусы оплаты обновляются автоматически при внесении платежей.",
            "Помогает поддерживать здоровую ликвидность и прогнозировать денежный поток.",
          ],
        },
        fr: {
          title: "Dettes & Créances",
          desc: "Surveillez les échéances fournisseurs et les factures clients depuis une vue unifiée.",
          bullets: [
            "Liste complète des factures fournisseurs impayées et créances clients ouvertes.",
            "Statuts de paiement mis à jour automatiquement dès l’enregistrement du règlement.",
            "Aide à préserver une trésorerie saine et une planification prévisible.",
          ],
        },
        ms: {
          title: "Hutang & Belum Terima",
          desc: "Awasi tarikh matang bil pembekal dan invois pelanggan dalam satu paparan.",
          bullets: [
            "Senarai lengkap baki hutang pembekal dan invois pelanggan belum lunas.",
            "Status bayaran dikemas kini automatik apabila pelunasan direkod.",
            "Membantu mengekalkan kecairan dan perancangan aliran tunai yang sihat.",
          ],
        },
        zh: {
          title: "应付及应收账款",
          desc: "集中监控供应商账单到期日与客户未结发票款项。",
          bullets: [
            "清晰列出所有未付供应商账单与未收客户发票清单。",
            "记录收付款核销后，单据支付状态自动实时更新。",
            "助力维持健康现金流并提前规划资金回笼。",
          ],
        },
        ja: {
          title: "買掛金・売掛金",
          desc: "仕入先請求書の支払期日と顧客への請求書を一元管理。",
          bullets: [
            "未払いの仕入先請求書と未回収の売掛インボイスを一覧表示。",
            "消込登録と同時に支払いステータスが自動更新。",
            "健全な資金繰りと予測可能なキャッシュプランニングを支援。",
          ],
        },
        ar: {
          title: "الدائنين والمدينين",
          desc: "راقب تواريخ استحقاق فواتير الموردين ومطالبات العملاء في شاشة موحدة.",
          bullets: [
            "قائمة كاملة بفواتير الموردين غير المسددة وفواتير العملاء المفتوحة.",
            "تحديث حالات الدفع تلقائياً فور تسجيل التحصيل أو السداد.",
            "يساعد في الحفاظ على سيولة صحية وتخطيط نقدي موثوق.",
          ],
        },
      },
    },
    {
      id: "06",
      url: "myworksheet.co.id/purchase-order",
      iconSvg: `<i class="ri-shopping-cart-line text-xl"></i>`,
      translations: {
        id: {
          title: "Purchase Order",
          desc: "Kelola pemesanan barang ke supplier, harga beli, dan penerimaan stok gudang.",
          bullets: [
            "Konversi PO yang disetujui menjadi penerimaan barang tanpa input ulang.",
            "Pantau pengiriman sebagian maupun penuh secara akurat.",
            "Otomatis membentuk catatan hutang usaha saat barang diterima.",
          ],
        },
        en: {
          title: "Purchase Order",
          desc: "Streamline supplier procurement, purchase pricing, and warehouse goods receiving.",
          bullets: [
            "Convert approved POs into goods receipts without re-typing.",
            "Track partial and full deliveries accurately per branch.",
            "Automatically generates accounts payable entries upon receipt.",
          ],
        },
        ru: {
          title: "Заказ поставщику",
          desc: "Управляйте закупками у поставщиков, закупочными ценами и приёмкой товаров на склад.",
          bullets: [
            "Преобразуйте утверждённые заказы в поступления товаров без повторного ввода.",
            "Точно отслеживайте частичные и полные поставки по филиалам.",
            "Автоматическое формирование кредиторской задолженности при приёмке.",
          ],
        },
        fr: {
          title: "Bon de commande",
          desc: "Optimisez les achats fournisseurs, les tarifs d’achat et la réception en entrepôt.",
          bullets: [
            "Convertissez les commandes approuvées en réceptions sans ressaisie.",
            "Suivez avec précision les livraisons partielles ou complètes par site.",
            "Génère automatiquement les écritures de dettes fournisseurs à réception.",
          ],
        },
        ms: {
          title: "Pesanan Belian",
          desc: "Urus tempahan barang kepada pembekal, harga belian dan penerimaan stok gudang.",
          bullets: [
            "Tukar PO yang diluluskan kepada penerimaan barang tanpa menaip semula.",
            "Pantau penghantaran separa mahupun penuh mengikut cawangan dengan tepat.",
            "Menjana catatan akaun belum bayar secara automatik apabila barang diterima.",
          ],
        },
        zh: {
          title: "采购订单",
          desc: "高效管理供应商订货、采购定价及仓库收货入库流程。",
          bullets: [
            "已审批的采购订单一键转为入库单，免去重复录入。",
            "按分店精准追踪分批到货及全额交付状态。",
            "货物验收入库时系统自动生成应付账款凭证。",
          ],
        },
        ja: {
          title: "発注書 (PO)",
          desc: "仕入先への発注、仕入価格、倉庫での入荷検収をシームレスに管理。",
          bullets: [
            "承認済みPOを再入力なしで入荷伝票へ変換。",
            "拠点ごとの分納・完納状況を正確にトラッキング。",
            "入荷確認と同時に買掛金仕訳を自動生成。",
          ],
        },
        ar: {
          title: "أمر الشراء",
          desc: "نظّم طلبات الشراء من الموردين وأسعار التوريد واستلام البضائع بالمستودع.",
          bullets: [
            "تحويل أوامر الشراء المعتمدة إلى سندات استلام بضائع دون إعادة إدخال.",
            "متابعة الشحنات الجزئية والكاملة بدقة لكل فرع.",
            "إنشاء قيود الذمم الدائنة تلقائياً بمجرد استلام البضاعة.",
          ],
        },
      },
    },
    {
      id: "07",
      url: "myworksheet.co.id/status-po-so",
      iconSvg: `<i class="ri-file-list-3-line text-xl"></i>`,
      translations: {
        id: {
          title: "Status PO dan SO",
          desc: "Keterhubungan menyeluruh antara pesanan penjualan (SO) dan pesanan pembelian (PO).",
          bullets: [
            "Jejak audit lengkap dari pemesanan hingga pengiriman barang.",
            "Pemotongan stok persediaan otomatis saat pengiriman dilakukan.",
            "Pelacakan status pesanan lintas cabang secara real-time.",
          ],
        },
        en: {
          title: "PO and SO Status",
          desc: "End-to-end linkage between customer Sales Orders (SO) and supplier Purchase Orders (PO).",
          bullets: [
            "Complete audit trail from order placement through fulfillment.",
            "Automatic inventory deduction upon shipment confirmation.",
            "Real-time order progress tracking across all branches.",
          ],
        },
        ru: {
          title: "Статус PO и SO",
          desc: "Сквозная связь между заказами клиентов (SO) и заказами поставщикам (PO).",
          bullets: [
            "Полный аудиторский след от оформления заказа до отгрузки.",
            "Автоматическое списание запасов при подтверждении отправки.",
            "Отслеживание прогресса выполнения заказов по всем филиалам в реальном времени.",
          ],
        },
        fr: {
          title: "Statut PO et SO",
          desc: "Liaison de bout en bout entre les commandes clients (SO) et les commandes fournisseurs (PO).",
          bullets: [
            "Piste d’audit complète de la prise de commande à l’expédition.",
            "Déduction automatique des stocks lors de la confirmation d’envoi.",
            "Suivi en temps réel de l’avancement des commandes multi-sites.",
          ],
        },
        ms: {
          title: "Status PO dan SO",
          desc: "Hubungan menyeluruh antara pesanan jualan pelanggan (SO) dan pesanan belian (PO).",
          bullets: [
            "Jejak audit lengkap daripada pesanan dibuat hingga penghantaran barang.",
            "Penolakan stok inventori secara automatik apabila penghantaran disahkan.",
            "Penjejakan status pesanan merentas semua cawangan secara masa nyata.",
          ],
        },
        zh: {
          title: "采购与销售状态",
          desc: "端到端关联客户销售订单 (SO) 与供应商采购订单 (PO)。",
          bullets: [
            "保留从下单到发货履约的完整审计追踪记录。",
            "确认发货后自动扣减对应仓库的商品库存。",
            "跨分店实时跟踪每笔订单的执行进度。",
          ],
        },
        ja: {
          title: "PO・SO ステータス",
          desc: "顧客からの受注 (SO) と仕入先への発注 (PO) をエンドツーエンドで連携。",
          bullets: [
            "発注・受注から出荷完了までの完全な監査証跡を保持。",
            "出荷確定時に在庫数量を自動で引き落とし。",
            "全支店の注文進捗状況をリアルタイムで追跡。",
          ],
        },
        ar: {
          title: "حالة PO و SO",
          desc: "ربط متكامل من البداية للنهاية بين طلبات مبيعات العملاء (SO) وأوامر الشراء (PO).",
          bullets: [
            "سجل تدقيق كامل من لحظة إنشاء الطلب وحتى تسليم البضاعة.",
            "خصم المخزون تلقائياً فور تأكيد الشحن.",
            "متابعة فورية لتقدم الطلبات عبر جميع الفروع.",
          ],
        },
      },
    },
    {
      id: "08",
      url: "myworksheet.co.id/kendali-biaya",
      iconSvg: `<i class="ri-pie-chart-2-line text-xl"></i>`,
      translations: {
        id: {
          title: "Kendali Biaya",
          desc: "Pemantauan anggaran dan analisis pengeluaran per kategori maupun cabang.",
          bullets: [
            "Pantau pos biaya operasional terbesar di setiap periode.",
            "Deteksi kenaikan biaya lebih awal sebelum tutup buku.",
            "Mendukung efisiensi anggaran berbasis data aktual.",
          ],
        },
        en: {
          title: "Cost Control",
          desc: "Budget monitoring and expense variance analysis across categories and branches.",
          bullets: [
            "Identify top operational cost drivers in every accounting period.",
            "Spot spending spikes early before month-end closing.",
            "Support data-driven cost efficiency across business units.",
          ],
        },
        ru: {
          title: "Контроль затрат",
          desc: "Мониторинг бюджета и анализ отклонений расходов по категориям и филиалам.",
          bullets: [
            "Выявление основных статей операционных затрат в каждом периоде.",
            "Раннее обнаружение роста расходов до закрытия месяца.",
            "Повышение эффективности бюджета на основе актуальных данных.",
          ],
        },
        fr: {
          title: "Contrôle des coûts",
          desc: "Suivi budgétaire et analyse des écarts de dépenses par catégorie et succursale.",
          bullets: [
            "Identifiez les principaux postes de coûts opérationnels sur chaque période.",
            "Repérez tôt les hausses de dépenses avant la clôture mensuelle.",
            "Appuyez la maîtrise des coûts sur des données réelles par unité.",
          ],
        },
        ms: {
          title: "Kawalan Kos",
          desc: "Pemantauan bajet dan analisis varian perbelanjaan mengikut kategori serta cawangan.",
          bullets: [
            "Kenal pasti pemacu kos operasi terbesar pada setiap tempoh perakaunan.",
            "Kesan lonjakan kos lebih awal sebelum penutupan akaun bulanan.",
            "Menyokong kecekapan kos berasaskan data sebenar di setiap unit perniagaan.",
          ],
        },
        zh: {
          title: "成本控制",
          desc: "按费用类别与分支机构进行预算监控及支出差异分析。",
          bullets: [
            "清晰识别每个会计期间的主要运营成本构成。",
            "在月末结账前提前预警各项异常支出增长。",
            "基于真实业务数据提升各部门预算使用效率。",
          ],
        },
        ja: {
          title: "コスト管理",
          desc: "カテゴリ別・拠点別の予算管理および支出差異の分析。",
          bullets: [
            "各会計期間における主要な営業コスト要因を特定。",
            "月次決算前に支出の急増を早期に検知。",
            "実績データに基づいた事業部ごとのコスト効率化を支援。",
          ],
        },
        ar: {
          title: "التحكم بالتكاليف",
          desc: "مراقبة الميزانيات وتحليل تباين المصروفات حسب الفئات والفروع.",
          bullets: [
            "تحديد أبرز بنود التكاليف التشغيلية في كل فترة محاسبية.",
            "رصد الارتفاع المفاجئ في النفقات مبكراً قبل الإقفال الشهري.",
            "دعم كفاءة الميزانية استناداً إلى البيانات الفعلية لكل وحدة عمل.",
          ],
        },
      },
    },
  ];

  /* 3. THEME & NAVBAR CONTROLS */
  const navbar = document.getElementById("navbar");
  const navbarShell = document.getElementById("navbar-shell");
  const navbarInner = document.getElementById("navbar-inner");
  const navbarRow = document.getElementById("navbar-row");

  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const hamburgerSvg = document.getElementById("hamburger-svg");
  const closeSvg = document.getElementById("close-svg");

  const updateNavHeight = () => {
    if (navbar) {
      document.documentElement.style.setProperty(
        "--nav-h",
        navbar.offsetHeight + "px",
      );
    }
  };

  const syncNavbarScrollState = () => {
    if (!navbar || !navbarShell || !navbarInner || !navbarRow) return;
    const isScrolled = window.scrollY > 24;
    const isDrawerOpen =
      mobileMenuToggle &&
      mobileMenuToggle.getAttribute("aria-expanded") === "true";

    if (isScrolled) {
      navbar.className =
        "fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 transition-all duration-300";
      navbarShell.className = `w-full max-w-6xl mx-auto glass-nav-floating border border-slate-200/90 ${
        isDrawerOpen ? "rounded-3xl" : "rounded-2xl md:rounded-full"
      } shadow-[0_14px_34px_-10px_rgba(20,21,43,0.14)] dark:shadow-[0_14px_34px_-10px_rgba(0,0,0,0.65)] transition-all duration-300`;
      navbarInner.className =
        "px-4 sm:px-6 lg:px-7 transition-all duration-300";
      navbarRow.className =
        "flex items-center justify-between h-16 transition-all duration-300";
    } else {
      navbar.className =
        "fixed top-0 left-0 right-0 z-50 px-0 pt-0 transition-all duration-300";
      navbarShell.className = `w-full max-w-full mx-auto glass-nav border-b border-slate-200/80 ${
        isDrawerOpen ? "rounded-b-3xl shadow-lg" : "rounded-none"
      } transition-all duration-300`;
      navbarInner.className =
        "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-300";
      navbarRow.className =
        "flex items-center justify-between h-20 transition-all duration-300";
    }

    updateNavHeight();
  };

  syncNavbarScrollState();
  window.addEventListener("scroll", syncNavbarScrollState, { passive: true });
  window.addEventListener("resize", syncNavbarScrollState);

  function setMobileMenu(open) {
    if (!mobileDrawer || !mobileMenuToggle) return;
    mobileMenuToggle.setAttribute("aria-expanded", String(open));
    mobileDrawer.classList.toggle("hidden", !open);
    if (hamburgerSvg && closeSvg) {
      hamburgerSvg.classList.toggle("hidden", open);
      closeSvg.classList.toggle("hidden", !open);
    }
    syncNavbarScrollState();
  }

  if (mobileMenuToggle && mobileDrawer) {
    mobileMenuToggle.addEventListener("click", () => {
      const isOpen =
        mobileMenuToggle.getAttribute("aria-expanded") === "true";
      setMobileMenu(!isOpen);
    });

    document.querySelectorAll(".mobile-nav-item").forEach((link) => {
      link.addEventListener("click", () => setMobileMenu(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setMobileMenu(false);
    });

    document.addEventListener("click", (e) => {
      if (
        !mobileDrawer.contains(e.target) &&
        !mobileMenuToggle.contains(e.target)
      ) {
        setMobileMenu(false);
      }
    });
  }

  const darkBtns = document.querySelectorAll(".dark-switcher-btn");
  const moonIcons = document.querySelectorAll(".moon-icon");
  const sunIcons = document.querySelectorAll(".sun-icon");

  function applyTheme(isDark) {
    document.documentElement.classList.toggle("dark", isDark);
    moonIcons.forEach((el) => el.classList.toggle("hidden", isDark));
    sunIcons.forEach((el) => el.classList.toggle("hidden", !isDark));
    darkBtns.forEach((btn) =>
      btn.setAttribute("aria-pressed", String(isDark)),
    );
    try {
      localStorage.setItem("mw_theme", isDark ? "dark" : "light");
    } catch (e) {}
  }

  let initialDark = false;
  try {
    const savedTheme = localStorage.getItem("mw_theme");
    if (savedTheme === "dark") initialDark = true;
    else if (
      !savedTheme &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
      initialDark = false;
    }
  } catch (e) {}
  applyTheme(initialDark);

  darkBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextDark = !document.documentElement.classList.contains("dark");
      applyTheme(nextDark);
    });
  });

  /* 4. I18N ENGINE & 8-LANGUAGE DROPDOWN */
  const supportedCodes = LANGUAGES.map((l) => l.code);
  let currentLang = "id";
  try {
    const savedLang = localStorage.getItem("mw_lang");
    if (savedLang && supportedCodes.includes(savedLang)) {
      currentLang = savedLang;
    }
  } catch (e) {}

  let activeTabIndex = 0;
  let activeBillingKey = "yearly";
  let ytIsMuted = true;

  const langDropdownConfigs = [
    {
      wrapper: document.getElementById("lang-dropdown-wrapper"),
      trigger: document.getElementById("lang-toggle-btn"),
      menu: document.getElementById("lang-dropdown-menu"),
    },
    {
      wrapper: document.getElementById("mobile-lang-dropdown-wrapper"),
      trigger: document.getElementById("mobile-lang-toggle-btn"),
      menu: document.getElementById("mobile-lang-dropdown-menu"),
    },
  ].filter((cfg) => cfg.trigger && cfg.menu);

  function closeAllLangDropdowns() {
    langDropdownConfigs.forEach(({ trigger, menu }) => {
      menu.classList.add("hidden");
      trigger.setAttribute("aria-expanded", "false");
      const chevron = trigger.querySelector(".lang-chevron");
      if (chevron) chevron.classList.remove("rotate-180");
    });
  }

  function renderLangDropdownOptions() {
    langDropdownConfigs.forEach(({ menu }) => {
      menu.innerHTML = LANGUAGES.map((langObj) => {
        const isActive = langObj.code === currentLang;
        return `
          <button
            type="button"
            role="option"
            data-lang-option="${langObj.code}"
            aria-selected="${String(isActive)}"
            class="w-full flex items-center justify-between gap-2.5 px-3 py-2 rounded-xl text-left text-xs transition-colors cursor-pointer ${
              isActive
                ? "bg-[#6D5AE6]/10 text-[#6D5AE6] dark:text-[#9C8FF0] font-bold"
                : "text-[#14152B] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1e2242] font-medium"
            }"
          >
            <span class="flex items-center gap-2.5 min-w-0">
              <span class="inline-flex items-center justify-center w-7 h-5 rounded-md text-[10px] font-bold tracking-wider uppercase shrink-0 ${
                isActive
                  ? "bg-[#6D5AE6] text-white"
                  : "bg-slate-100 dark:bg-[#202446] text-[#6b6f7d] dark:text-slate-300"
              }">${langObj.code.toUpperCase()}</span>
              <span class="truncate">${langObj.label}</span>
            </span>
            ${
              isActive
                ? '<i class="ri-check-line text-sm shrink-0 text-[#6D5AE6] dark:text-[#9C8FF0]"></i>'
                : ""
            }
          </button>
        `;
      }).join("");

      menu.querySelectorAll("[data-lang-option]").forEach((optionBtn) => {
        optionBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const chosen = optionBtn.getAttribute("data-lang-option");
          if (chosen && supportedCodes.includes(chosen)) {
            applyLanguage(chosen);
          }
          closeAllLangDropdowns();
        });
      });
    });
  }

  langDropdownConfigs.forEach(({ trigger, menu }) => {
    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = menu.classList.contains("hidden");
      closeAllLangDropdowns();
      if (willOpen) {
        menu.classList.remove("hidden");
        trigger.setAttribute("aria-expanded", "true");
        const chevron = trigger.querySelector(".lang-chevron");
        if (chevron) chevron.classList.add("rotate-180");
      }
    });
  });

  document.addEventListener("click", (e) => {
    const clickedInside = langDropdownConfigs.some(({ wrapper, trigger, menu }) => {
      if (wrapper && wrapper.contains(e.target)) return true;
      return trigger.contains(e.target) || menu.contains(e.target);
    });
    if (!clickedInside) {
      closeAllLangDropdowns();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllLangDropdowns();
    }
  });

  /* 5. INTERACTIVE APP PREVIEW, VIDEO TUTORIAL & PRICING SWITCHER */
  const appTabBtns = document.querySelectorAll(".app-tab-btn");
  const appTabIconBox = document.getElementById("app-tab-icon-box");
  const appTabTitle = document.getElementById("app-tab-title");
  const appTabDesc = document.getElementById("app-tab-desc");
  const appTabBullets = document.getElementById("app-tab-bullets");
  const appPaginationText = document.getElementById("app-pagination-text");
  const screenUrlText = document.getElementById("screen-url-text");
  const prevBtn = document.getElementById("app-prev-btn");
  const nextBtn = document.getElementById("app-next-btn");

  function updateScreenImage(tabIndex, totalTabs) {
    const images = document.querySelectorAll(
      "#screen-mock-display [data-screen-img]",
    );
    images.forEach((img) => img.classList.add("hidden"));

    if (totalTabs === 8) {
      if (tabIndex === 4) {
        document
          .querySelector('[data-screen-img="4"]')
          ?.classList.remove("hidden");
        document
          .querySelector('[data-screen-img="5"]')
          ?.classList.remove("hidden");
      } else {
        const mappedIndex = tabIndex > 4 ? tabIndex + 1 : tabIndex;
        document
          .querySelector(`[data-screen-img="${mappedIndex}"]`)
          ?.classList.remove("hidden");
      }
    } else {
      document
        .querySelector(`[data-screen-img="${tabIndex}"]`)
        ?.classList.remove("hidden");
    }
  }

  function renderAppTab(index) {
    activeTabIndex = (index + appTabsData.length) % appTabsData.length;
    const tab = appTabsData[activeTabIndex];
    if (!tab) return;

    const copy =
      tab.translations[currentLang] ??
      tab.translations.en ??
      tab.translations.id;

    appTabBtns.forEach((btn, i) => {
      const isSelected = i === activeTabIndex;
      btn.setAttribute("aria-selected", String(isSelected));
      if (isSelected) {
        btn.className =
          "app-tab-btn active px-4 py-2.5 rounded-full text-xs font-bold transition-all bg-[#6D5AE6] text-white shadow-md shadow-[#6D5AE6]/20 flex items-center gap-2 cursor-pointer";
      } else {
        btn.className =
          "app-tab-btn px-4 py-2.5 rounded-full text-xs font-bold transition-all bg-white text-[#14152B] border border-slate-200/90 hover:bg-slate-100 flex items-center gap-2 cursor-pointer";
      }
    });

    if (appTabIconBox) appTabIconBox.innerHTML = tab.iconSvg;
    if (appTabTitle) appTabTitle.textContent = copy.title;
    if (appTabDesc) appTabDesc.textContent = copy.desc;

    if (appTabBullets) {
      appTabBullets.innerHTML = copy.bullets
        .map(
          (item) => `
        <li class="flex items-start gap-3">
          <span class="w-5 h-5 rounded-full bg-[#6D5AE6]/15 text-[#6D5AE6] flex items-center justify-center font-extrabold text-xs shrink-0 mt-0.5">
            <i class="ri-check-line"></i>
          </span>
          <span>${item}</span>
        </li>`,
        )
        .join("");
    }

    if (appPaginationText) {
      const totalStr = String(appTabsData.length).padStart(2, "0");
      appPaginationText.innerHTML = `${tab.id} <span class="text-slate-400 font-medium">/ ${totalStr}</span>`;
    }

    if (screenUrlText) {
      screenUrlText.textContent = tab.url;
    }

    updateScreenImage(activeTabIndex, appTabsData.length);
  }

  appTabBtns.forEach((btn, idx) => {
    btn.addEventListener("click", () => renderAppTab(idx));
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", () => renderAppTab(activeTabIndex - 1));
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => renderAppTab(activeTabIndex + 1));
  }

  // Video Tutorial Controls (YouTube Embed API)
  const iframe = document.getElementById("tutorial-yt-iframe");
  const fileWarning = document.getElementById("tutorial-file-warning");
  const pills = document.querySelectorAll("#tutorial .tut-pill-btn");
  const muteBtn = document.getElementById("tutorial-mute-btn");
  const muteIcon = document.getElementById("tutorial-mute-icon");
  const muteLabel = document.getElementById("tutorial-mute-label");
  const playPauseBtn = document.getElementById("tutorial-playpause-btn");
  const playPauseIcon = document.getElementById("tutorial-playpause-icon");

  const isHttp = window.location.protocol.startsWith("http");

  if (!isHttp && fileWarning) {
    fileWarning.classList.remove("hidden");
    fileWarning.classList.add("flex");
  } else if (iframe && isHttp) {
    const origin = encodeURIComponent(window.location.origin);
    iframe.src = `https://www.youtube.com/embed/m8PT8kdml0Q?enablejsapi=1&origin=${origin}&rel=0&playsinline=1`;
  }

  let isPlaying = false;

  const sendYTCommand = (func, args = []) => {
    if (!iframe || !iframe.contentWindow) return;
    iframe.contentWindow.postMessage(
      JSON.stringify({ event: "command", func, args }),
      "*",
    );
  };

  function syncVideoAudioUI() {
    if (muteIcon) {
      muteIcon.className = ytIsMuted
        ? "ri-volume-mute-line text-sm text-[#6D5AE6] dark:text-[#9C8FF0]"
        : "ri-volume-up-line text-sm text-[#0EBBA8]";
    }
    if (muteLabel) {
      const key = ytIsMuted ? "tut.unmute" : "tut.mute";
      muteLabel.setAttribute("data-i18n", key);
      const text = I18N[currentLang]?.[key] ?? I18N.en?.[key] ?? I18N.id?.[key];
      if (text !== undefined) muteLabel.textContent = text;
    }
  }

  pills.forEach((btn) => {
    btn.addEventListener("click", () => {
      pills.forEach((p) => {
        p.setAttribute("aria-selected", "false");
        p.classList.remove("font-bold", "text-[#14152B]", "dark:text-white");
        p.classList.add("font-semibold", "text-[#6b6f7d]", "dark:text-slate-400");
      });

      btn.setAttribute("aria-selected", "true");
      btn.classList.remove(
        "font-semibold",
        "text-[#6b6f7d]",
        "dark:text-slate-400",
      );
      btn.classList.add("font-bold", "text-[#14152B]", "dark:text-white");

      const startSec = Number(btn.dataset.tutStart || 0);
      sendYTCommand("seekTo", [startSec, true]);
      sendYTCommand("playVideo");
      isPlaying = true;
      if (playPauseIcon) playPauseIcon.className = "ri-pause-line text-base";
    });
  });

  muteBtn?.addEventListener("click", () => {
    ytIsMuted = !ytIsMuted;
    sendYTCommand(ytIsMuted ? "mute" : "unMute");
    syncVideoAudioUI();
  });

  playPauseBtn?.addEventListener("click", () => {
    isPlaying = !isPlaying;
    sendYTCommand(isPlaying ? "playVideo" : "pauseVideo");
    if (playPauseIcon) {
      playPauseIcon.className = isPlaying
        ? "ri-pause-line text-base"
        : "ri-play-fill text-base";
    }
  });

  // Pricing Billing Switcher (Bulanan, 3 Bulan, 6 Bulan, Tahunan - 8 Languages)
  const billMonthlyBtn = document.getElementById("bill-monthly");
  const bill3MonthsBtn = document.getElementById("bill-3months");
  const bill6MonthsBtn = document.getElementById("bill-6months");
  const billYearlyBtn = document.getElementById("bill-yearly");

  const priceBasicVal = document.getElementById("price-basic-val");
  const priceBasicPeriod = document.getElementById("price-basic-period");
  const priceProVal = document.getElementById("price-pro-val");
  const priceProPeriod = document.getElementById("price-pro-period");

  const pricingMap = {
    monthly: {
      basic: "Rp149.000",
      pro: "Rp229.000",
      periods: {
        id: "/bulan",
        en: "/month",
        ru: "/месяц",
        fr: "/mois",
        ms: "/bulan",
        zh: "/月",
        ja: "/月",
        ar: "/شهر",
      },
    },
    "3months": {
      basic: "Rp419.000",
      pro: "Rp639.000",
      periods: {
        id: "/3 bulan",
        en: "/3 months",
        ru: "/3 месяца",
        fr: "/3 mois",
        ms: "/3 bulan",
        zh: "/3个月",
        ja: "/3ヶ月",
        ar: "/3 أشهر",
      },
    },
    "6months": {
      basic: "Rp789.000",
      pro: "Rp1.199.000",
      periods: {
        id: "/6 bulan",
        en: "/6 months",
        ru: "/6 месяцев",
        fr: "/6 mois",
        ms: "/6 bulan",
        zh: "/6个月",
        ja: "/6ヶ月",
        ar: "/6 أشهر",
      },
    },
    yearly: {
      basic: "Rp1.389.000",
      pro: "Rp2.089.000",
      periods: {
        id: "/tahun",
        en: "/year",
        ru: "/год",
        fr: "/an",
        ms: "/tahun",
        zh: "/年",
        ja: "/年",
        ar: "/سنة",
      },
    },
  };

  function updatePricingUI(planKey, activeBtn) {
    activeBillingKey = planKey;
    [
      billMonthlyBtn,
      bill3MonthsBtn,
      bill6MonthsBtn,
      billYearlyBtn,
    ].forEach((btn) => {
      if (btn) {
        btn.className =
          "px-4 py-2 rounded-xl text-xs font-bold text-[#6b6f7d] transition-colors cursor-pointer";
      }
    });

    if (activeBtn) {
      activeBtn.className =
        "px-4 py-2 rounded-xl text-xs font-bold bg-[#6D5AE6] text-white shadow-sm transition-colors flex items-center gap-1.5 cursor-pointer";
    }

    const data = pricingMap[planKey];
    if (!data) return;
    const periodText =
      data.periods[currentLang] ?? data.periods.en ?? data.periods.id;
    if (priceBasicVal) priceBasicVal.textContent = data.basic;
    if (priceBasicPeriod) priceBasicPeriod.textContent = periodText;
    if (priceProVal) priceProVal.textContent = data.pro;
    if (priceProPeriod) priceProPeriod.textContent = periodText;
  }

  if (billMonthlyBtn)
    billMonthlyBtn.addEventListener("click", () =>
      updatePricingUI("monthly", billMonthlyBtn),
    );
  if (bill3MonthsBtn)
    bill3MonthsBtn.addEventListener("click", () =>
      updatePricingUI("3months", bill3MonthsBtn),
    );
  if (bill6MonthsBtn)
    bill6MonthsBtn.addEventListener("click", () =>
      updatePricingUI("6months", bill6MonthsBtn),
    );
  if (billYearlyBtn)
    billYearlyBtn.addEventListener("click", () =>
      updatePricingUI("yearly", billYearlyBtn),
    );

  // Master Language Sync Function
  const langLabels = document.querySelectorAll(".current-lang-label");

  function applyLanguage(lang) {
    if (!supportedCodes.includes(lang)) lang = "id";
    currentLang = lang;
    const langMeta = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

    document.documentElement.lang = lang;
    document.documentElement.dir = langMeta.dir;

    const pageTitleText =
      I18N[lang]?.pageTitle ?? I18N.en?.pageTitle ?? I18N.id?.pageTitle;
    if (pageTitleText) document.title = pageTitleText;

    langLabels.forEach((lbl) => (lbl.textContent = lang.toUpperCase()));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      const text = I18N[lang]?.[key] ?? I18N.en?.[key] ?? I18N.id?.[key];
      if (text !== undefined) {
        el.textContent = text;
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (!key) return;
      const text = I18N[lang]?.[key] ?? I18N.en?.[key] ?? I18N.id?.[key];
      if (text !== undefined) {
        el.innerHTML = text;
      }
    });

    renderLangDropdownOptions();
    renderAppTab(activeTabIndex);
    syncVideoAudioUI();

    const activeBillBtnMap = {
      monthly: billMonthlyBtn,
      "3months": bill3MonthsBtn,
      "6months": bill6MonthsBtn,
      yearly: billYearlyBtn,
    };
    updatePricingUI(activeBillingKey, activeBillBtnMap[activeBillingKey]);

    try {
      localStorage.setItem("mw_lang", lang);
    } catch (e) {}
  }

  // Initialize page with saved/default language
  applyLanguage(currentLang);

  /* 6. FAQ ACCORDION, PARTNERS SPRING REVEAL & STRUCTURED FLOW PARALLAX */
  const faqToggles = document.querySelectorAll(".faq-accordion-toggle");

  faqToggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const card = toggle.closest(".faq-card");
      const content = card.querySelector(".accordion-content");
      const iconBox = toggle.querySelector(".faq-icon-box");
      const isExpanded = content.classList.contains("expanded");

      document
        .querySelectorAll(".accordion-content")
        .forEach((c) => c.classList.remove("expanded"));
      document
        .querySelectorAll(".faq-accordion-toggle")
        .forEach((btn) => btn.setAttribute("aria-expanded", "false"));
      document.querySelectorAll(".faq-card").forEach((c) => {
        c.classList.remove("border-2", "border-[#9C8FF0]");
        c.classList.add("border", "border-slate-200/90");
      });
      document.querySelectorAll(".faq-icon-box").forEach((box) => {
        box.innerHTML = '<i class="ri-add-line"></i>';
      });

      if (!isExpanded) {
        content.classList.add("expanded");
        toggle.setAttribute("aria-expanded", "true");
        card.classList.remove("border", "border-slate-200/90");
        card.classList.add("border-2", "border-[#9C8FF0]");
        if (iconBox) iconBox.innerHTML = '<i class="ri-close-line"></i>';
      }
    });
  });

  // Partners Staggered Elastic Spring Pop-Up Reveal
  const partnerSection = document.getElementById("partners");
  if (partnerSection && "IntersectionObserver" in window) {
    const partnerObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.22 },
    );
    partnerObserver.observe(partnerSection);
  } else if (partnerSection) {
    partnerSection.classList.add("is-visible");
  }

  // Structured Flow Multi-Depth Lerp Parallax
  const flowSection = document.getElementById("structured-flow");
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (flowSection && !prefersReducedMotion) {
    const layers = Array.from(
      flowSection.querySelectorAll("[data-parallax]"),
    ).map((el) => ({
      el,
      speed: parseFloat(el.dataset.parallax || "0"),
      currentY: 0,
      targetY: 0,
    }));

    const updateTargets = () => {
      const rect = flowSection.getBoundingClientRect();
      const viewH =
        window.innerHeight || document.documentElement.clientHeight;

      if (rect.top < viewH * 1.25 && rect.bottom > -viewH * 0.25) {
        const sectionCenter = rect.top + rect.height * 0.5;
        const viewportCenter = viewH * 0.5;
        const delta = sectionCenter - viewportCenter;

        layers.forEach((layer) => {
          layer.targetY = delta * layer.speed;
        });
      }
    };

    const animate = () => {
      layers.forEach((layer) => {
        layer.currentY += (layer.targetY - layer.currentY) * 0.085;
        if (Math.abs(layer.targetY - layer.currentY) > 0.05) {
          layer.el.style.transform = `translate3d(0, ${layer.currentY.toFixed(2)}px, 0)`;
        }
      });
      requestAnimationFrame(animate);
    };

    window.addEventListener("scroll", updateTargets, { passive: true });
    window.addEventListener("resize", updateTargets, { passive: true });

    updateTargets();
    requestAnimationFrame(animate);
  }

  // Reveal on Scroll (IntersectionObserver + Stagger)
  document.querySelectorAll("[data-stagger]").forEach((group) => {
    [...group.children].forEach((child, index) => {
      child.classList.add("reveal");
      child.style.setProperty(
        "--reveal-delay",
        `${Math.min(index * 70, 350)}ms`,
      );
    });
  });

  const revealElements = document.querySelectorAll(".reveal");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      },
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }
});
