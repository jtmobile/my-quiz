function LoadSoalB(){
    const soalPumumSMP = [
        // ==========================================
        // SEKSI 1: Kebijakan Pemerintah, Perundang-undangan & Regulasi Pendidikan Nasional (Soal 1 - 40)
        // ==========================================
        {
            type: "BINARY",
            q: "Berdasarkan Undang-Undang Nomor 20 Tahun 2003 tentang Sistem Pendidikan Nasional, jenjang Sekolah Menengah Pertama (SMP) dikategorikan ke dalam tingkatan...",
            ans: "Pendidikan Dasar sebagai penuntasan program Wajib Belajar 9 tahun",
            opts: cleanAndValidateOptions([
                { text: "Pendidikan Dasar sebagai penuntasan program Wajib Belajar 9 tahun", score: 1 },
                { text: "Pendidikan Menengah bersama dengan SMA dan SMK", score: 0 },
                { text: "Pendidikan Pra-Menengah berorientasi vokasional dasar", score: 0 },
                { text: "Pendidikan Tinggi tingkat pertama (Matrikulasi)", score: 0 },
                { text: "Pendidikan Nonformal berbasis Komunitas Terpadu", score: 0 }
            ]),
            exp: "Menurut UU No. 20 Tahun 2003 Pasal 17, Pendidikan Dasar berbentuk Sekolah Dasar (SD) dan Madrasah Ibtidaiyah (MI) serta Sekolah Menengah Pertama (SMP) dan Madrasah Tsanawiyah (MTs) sebagai bagian dari program wajib belajar 9 tahun.",
            cat: "Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Sesuai Permendikbudristek No. 12 Tahun 2024, struktur Kurikulum Merdeka pada jenjang SMP (Fase D) membagi alokasi waktu kegiatan belajar mengajar menjadi dua kelompok utama, yaitu...",
            ans: "Intrakurikuler dan Kokurikuler melalui Projek Penguatan Profil Pelajar Pancasila (P5)",
            opts: cleanAndValidateOptions([
                { text: "Intrakurikuler dan Kokurikuler melalui Projek Penguatan Profil Pelajar Pancasila (P5)", score: 1 },
                { text: "Tatap Muka Teori dan Praktikum Laboratorium Terpisah", score: 0 },
                { text: "Kegiatan Akademik Wajib dan Ekstrakurikuler Pilihan Remaja", score: 0 },
                { text: "Kurikulum Inti Nasional dan Muatan Lokal Daerah Istimewa", score: 0 },
                { text: "Studi Literasi Digital dan Program Magang Lapangan", score: 0 }
            ]),
            exp: "Struktur Kurikulum Merdeka untuk jenjang SMP (Fase D) terdiri dari dua kegiatan utama: pembelajaran intrakurikuler dan pembelajaran kokurikuler berbasis P5.",
            cat: "Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Peraturan Pemerintah No. 57 Tahun 2021 jo PP No. 4 Tahun 2022 tentang Standar Nasional Pendidikan, standar yang mengatur kriteria minimal tentang kualifikasi dan kompetensi guru mata pelajaran di SMP adalah...",
            ans: "Standar Pendidik dan Tenaga Kependidikan",
            opts: cleanAndValidateOptions([
                { text: "Standar Pendidik dan Tenaga Kependidikan", score: 1 },
                { text: "Standar Kompetensi Lulusan", score: 0 },
                { text: "Standar Isi Kurikulum", score: 0 },
                { text: "Standar Proses Pembelajaran", score: 0 },
                { text: "Standar Penilaian Pendidikan", score: 0 }
            ]),
            exp: "Standar Pendidik dan Tenaga Kependidikan mengatur kriteria minimal mengenai kualifikasi akademik S1/D-IV dan kompetensi pendidik (pedagogik, kepribadian, sosial, profesional).",
            cat: "Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "UU No. 14 Tahun 2005 tentang Guru dan Dosen menegaskan bahwa untuk memperoleh Tunjangan Profesi, seorang Guru SMP wajib memiliki kualifikasi akademik minimal S1/D-IV serta...",
            ans: "Sertifikat Pendidik yang diperoleh melalui Program Pendidikan Profesi Guru (PPG)",
            opts: cleanAndValidateOptions([
                { text: "Sertifikat Pendidik yang diperoleh melalui Program Pendidikan Profesi Guru (PPG)", score: 1 },
                { text: "Masa kerja minimal 10 tahun berturut-turut di sekolah negeri", score: 0 },
                { text: "Surat Keputusan Pengangkatan sebagai Kepala Sekolah oleh Bupati/Walikota", score: 0 },
                { text: "Gelar Magister Pendidikan (S2) yang linier dengan mata pelajaran", score: 0 },
                { text: "Karya ilmiah nasional yang dipublikasikan di jurnal terindeks Scopus", score: 0 }
            ]),
            exp: "Pasal 8 dan 16 UU No. 14 Tahun 2005 menyebutkan bahwa guru yang telah memiliki kualifikasi akademik, kompetensi, dan Sertifikat Pendidik berhak memperoleh tunjangan profesi.",
            cat: "Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Permenpan RB Nomor 1 Tahun 2023, perolehan Angka Kredit (AK) tahunan bagi Jabatan Fungsional Guru SMP didasarkan pada...",
            ans: "Konversi langsung dari Predikat Hasil Evaluasi Kinerja (SKP) Pegawai",
            opts: cleanAndValidateOptions([
                { text: "Konversi langsung dari Predikat Hasil Evaluasi Kinerja (SKP) Pegawai", score: 1 },
                { text: "Pengumpulan berkas bukti fisik Dupak secara manual setiap semester", score: 0 },
                { text: "Jumlah modul ajar yang diunggah ke Platform Merdeka Mengajar", score: 0 },
                { text: "Nilai Uji Kompetensi Guru (UKG) secara periodic", score: 0 },
                { text: "Penilaian langsung dari Asosiasi Musyawarah Guru Mata Pelajaran (MGMP)", score: 0 }
            ]),
            exp: "Permenpan RB No. 1 Tahun 2023 menyederhanakan pengelolaan Jabatan Fungsional, di mana Angka Kredit ditarik dari konversi predikat predikat kinerja tahunan pada SKP.",
            cat: "Kebijakan Pemerintah"
        },
        {
            type: "BINARY",
            q: "Dalam Pembelajaran Terdiferensiasi Kurikulum Merdeka jenjang SMP, pemetaan tingkat pencapaian siswa dilakukan melalui instrumen awal yang disebut...",
            ans: "Asesmen Diagnostik Kognitif dan Non-Kognitif",
            opts: cleanAndValidateOptions([
                { text: "Asesmen Diagnostik Kognitif dan Non-Kognitif", score: 1 },
                { text: "Ujian Akhir Semester (UAS) Berbasis Komputer", score: 0 },
                { text: "Tes Potensi Akademik Mandiri oleh Lembaga Luar", score: 0 },
                { text: "Asesmen Sumatif Akhir Jenjang Sekolah", score: 0 },
                { text: "Survei Karakter Berbasis Pemeringkatan", score: 0 }
            ]),
            exp: "Asesmen diagnostik dilaksanakan di awal pembelajaran untuk memetakan kemampuan awal (kognitif) serta profil gaya belajar/psikologis (non-kognitif) peserta didik.",
            cat: "Kebijakan Pemerintah"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Permendikbudristek No. 46 Tahun 2023 tentang PPKSP, pembentukan Tim Pencegahan dan Penanganan Kekerasan (TPPK) di jenjang SMP bertujuan untuk...",
            ans: "Mencegah dan menangani tindakan perundungan, kekerasan fisik, psikis, dan kejahatan seksual di sekolah",
            opts: cleanAndValidateOptions([
                { text: "Mencegah dan menangani tindakan perundungan, kekerasan fisik, psikis, dan kejahatan seksual di sekolah", score: 1 },
                { text: "Menghukum siswa yang terlambat datang sekolah dengan sanksi fisik", score: 0 },
                { text: "Mengawasi penggunaan dana operasional sekolah oleh Komite Sekolah", score: 0 },
                { text: "Menilai kelayakan media ajar yang disusun oleh guru mata pelajaran", score: 0 },
                { text: "Menyelenggarakan sidang disiplin untuk pemberhentian guru honorer", score: 0 }
            ]),
            exp: "TPPK dibentuk di setiap satuan pendidikan untuk mengupayakan lingkungan belajar yang aman, nyaman, dan inklusif dari segalanya bentuk kekerasan dan bullying.",
            cat: "Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "UU ASN No. 20 Tahun 2023 pasal 5 menegaskan bahwa Pegawai Aparatur Sipil Negara terdiri atas dua kelompok pegawai resmi, yaitu...",
            ans: "Pegawai Negeri Sipil (PNS) dan Pegawai Pemerintah dengan Perjanjian Kerja (PPPK)",
            opts: cleanAndValidateOptions([
                { text: "Pegawai Negeri Sipil (PNS) dan Pegawai Pemerintah dengan Perjanjian Kerja (PPPK)", score: 1 },
                { text: "Pegawai Tetap Daerah dan Pegawai Kontrak Swasta", score: 0 },
                { text: "ASN Pusat dan ASN Daerah Khusus", score: 0 },
                { text: "Guru Sertifikasi dan Guru Non-Sertifikasi", score: 0 },
                { text: "Tenaga Edukatif dan Tenaga Administratif Umum", score: 0 }
            ]),
            exp: "Pasal 5 UU No. 20 Tahun 2023 tentang ASN menyatakan secara tegas bahwa Pegawai ASN terdiri dari PNS dan PPPK.",
            cat: "Kebijakan Pemerintah"
        },
        {
            type: "BINARY",
            q: "Dalam Kurikulum Merdeka, rentang usia peserta didik jenjang SMP (Kelas VII, VIII, IX) berada pada kelompok kualifikasi fase...",
            ans: "Fase D",
            opts: cleanAndValidateOptions([
                { text: "Fase D", score: 1 },
                { text: "Fase C", score: 0 },
                { text: "Fase E", score: 0 },
                { text: "Fase F", score: 0 },
                { text: "Fase B", score: 0 }
            ]),
            exp: "Pembagian fase dalam Kurikulum Merdeka: Fase A (SD Kls 1-2), Fase B (SD Kls 3-4), Fase C (SD Kls 5-6), Fase D (SMP Kls 7-9), Fase E (SMA Kls 10), Fase F (SMA Kls 11-12).",
            cat: "Kebijakan Pemerintah"
        },
        {
            type: "BINARY",
            q: "Fungsi utama dari Rapor Pendidikan Indonesia bagi Satuan Pendidikan SMP adalah sebagai dasar...",
            ans: "Perencanaan Berbasis Data (PBD) untuk peningkatan mutu sekolah secara terarah",
            opts: cleanAndValidateOptions([
                { text: "Perencanaan Berbasis Data (PBD) untuk peningkatan mutu sekolah secara terarah", score: 1 },
                { text: "Pemeringkatan sekolah terbaik dan terburuk tingkat nasional", score: 0 },
                { text: "Penentuan besaran tarif sumbangan pembangunan oleh orang tua murid", score: 0 },
                { text: "Syarat penutupan sekolah yang nilai asesmen nasionalnya rendah", score: 0 },
                { text: "Kriteria pengangkatan Kepala Sekolah secara otomatis oleh dinas", score: 0 }
            ]),
            exp: "Rapor Pendidikan merupakan sarana identifikasi, refleksi, dan pembenahan (IRB) untuk menyusun Perencanaan Berbasis Data (PBD) guna meningkatkan mutu pendidikan.",
            cat: "Kebijakan Pemerintah"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Permendikbudristek No. 21 Tahun 2022 tentang Standar Penilaian, Asesmen Formatif pada jenjang SMP bertujuan utama untuk...",
            ans: "Memberikan umpan balik bagi guru dan siswa untuk memperbaiki proses pembelajaran yang sedang berjalan",
            opts: cleanAndValidateOptions([
                { text: "Memberikan umpan balik bagi guru dan siswa untuk memperbaiki proses pembelajaran yang sedang berjalan", score: 1 },
                { text: "Menentukan angka kelulusan siswa dari satuan pendidikan pada akhir jenjang", score: 0 },
                { text: "Mengisi skor nilai prestasi pada ijazah resmi siswa", score: 0 },
                { text: "Membandingkan prestasi belajar antarsekolah dalam satu wilayah rayon", score: 0 },
                { text: "Menentukan kuota penerimaan siswa baru pada SMA favorit", score: 0 }
            ]),
            exp: "Asesmen formatif bertujuan memantau perbaikan proses pembelajaran (*assessment for & as learning*), tidak digunakan untuk menentukan kelulusan atau kenaikan kelas.",
            cat: "Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Sesuai regulasi Petunjuk Teknis Penggunaan Dana BOSP Reguler di SMP, alokasi penggunaan dana tersebut dilarang untuk kegiatan...",
            ans: "Membiayai kegiatan yang telah dibiayai penuh oleh sumber dana lain yang sah (double funding)",
            opts: cleanAndValidateOptions([
                { text: "Membiayai kegiatan yang telah dibiayai penuh oleh sumber dana lain yang sah (double funding)", score: 1 },
                { text: "Pembelian bahan habis pakai untuk praktikum laboratorium IPA", score: 0 },
                { text: "Pemeliharaan ringan sarana dan prasarana gedung sekolah", score: 0 },
                { text: "Penyelenggaraan asesmen formatif dan asesmen sumatif sekolah", score: 0 },
                { text: "Pembayaran honorarium guru non-ASN yang terdaftar di Dapodik", score: 0 }
            ]),
            exp: "Prinsip akuntabilitas BOSP melarang tumpang tindih anggaran (*double funding*) dengan dana APBD maupun sumber bantuan lain yang sah.",
            cat: "Kebijakan Pemerintah"
        },
        {
            type: "BINARY",
            q: "Asesmen Nasional (AN) untuk jenjang SMP dievaluasi melalui tiga instrumen utama, yaitu...",
            ans: "Asesmen Kompetensi Minimum (AKM), Survei Karakter, dan Survei Lingkungan Belajar",
            opts: cleanAndValidateOptions([
                { text: "Asesmen Kompetensi Minimum (AKM), Survei Karakter, dan Survei Lingkungan Belajar", score: 1 },
                { text: "Tes Inteligensi Umum, Tes Potensi Skolastik, dan Uji Praktik Mengajar", score: 0 },
                { text: "Ujian Nasional Berbasis Komputer, Tes Psikologi, dan Tes Kebugaran", score: 0 },
                { text: "AKM Literasi-Numerasi, Tes Bakat Minat, dan Portofolio Prestasi", score: 0 },
                { text: "Uji Kompetensi Guru, Survei Kepuasan Siswa, dan Akreditasi Sekolah", score: 0 }
            ]),
            exp: "AN mengukur mutu pendidikan menggunakan 3 komponen: AKM (Literasi & Numerasi), Survei Karakter (Profil Pelajar Pancasila), dan Survei Lingkungan Belajar (Kondisi iklim sekolah).",
            cat: "Kebijakan Pemerintah"
        },
        {
            type: "BINARY",
            q: "Menurut Permendikbudristek No. 16 Tahun 2022 tentang Standar Proses, kegiatan pembelajaran di kelas SMP harus memenuhi prinsip fleksibilitas yang mengacu pada...",
            ans: "Kebutuhan, karakteristik, dan tahap perkembangan peserta didik",
            opts: cleanAndValidateOptions([
                { text: "Kebutuhan, karakteristik, dan tahap perkembangan peserta didik", score: 1 },
                { text: "Ketersediaan anggaran operasional yang disetujui komite", score: 0 },
                { text: "Jadwal mengajar guru yang padat di luar sekolah", score: 0 },
                { text: "Keinginan penerbit buku teks yang memenangkan tender", score: 0 },
                { text: "Ketentuan kaku silabus daerah tanpa toleransi modifikasi", score: 0 }
            ]),
            exp: "Standar Proses menekankan bahwa perancangan dan pelaksanaan pembelajaran diwajibkan menyesuaikan kebutuhan individual dan perkembangan murid.",
            cat: "Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Salah satu Dimensi Profil Pelajar Pancasila yang dilatihkan pada siswa SMP melalui tema P5 'Demokrasi Pancasila' adalah...",
            ans: "Bernalar Kritis dan Berkebinekaan Global",
            opts: cleanAndValidateOptions([
                { text: "Bernalar Kritis dan Berkebinekaan Global", score: 1 },
                { text: "Keunggulan Fiskal dan Literasi Keuangan", score: 0 },
                { text: "Keterampilan Berbahasa Asing Tingkat Tinggi", score: 0 },
                { text: "Keahlian Manipulasi Komputasi Digital", score: 0 },
                { text: "Ketahanan Fisik dan Olahraga Prestasi", score: 0 }
            ]),
            exp: "Tema Demokrasi Pancasila melatih siswa mengevaluasi gagasan, menyampaikan pendapat rasional, serta menghargai perbedaan pandangan dalam masyarakat (Bernalar Kritis & Berkebinekaan Global).",
            cat: "Kebijakan Pemerintah"
        },
        {
            type: "BINARY",
            q: "Surat Edaran Menpan RB Nomor 20 Tahun 2021 mengamanatkan Core Values ASN BerAKHLAK. Akronim huruf 'A' pertama pada kata BerAKHLAK berarti...",
            ans: "Akuntabel",
            opts: cleanAndValidateOptions([
                { text: "Akuntabel", score: 1 },
                { text: "Adaptif", score: 0 },
                { text: "Aktif", score: 0 },
                { text: "Amanah", score: 0 },
                { text: "Andal", score: 0 }
            ]),
            exp: "BerAKHLAK: Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif.",
            cat: "Kebijakan Pemerintah"
        },
        {
            type: "BINARY",
            q: "Berdasarkan PP No. 19 Tahun 2017 tentang Perubahan atas PP No. 74 Tahun 2008 tentang Guru, beban kerja minimal guru tatap muka per minggu adalah...",
            ans: "24 jam tatap muka",
            opts: cleanAndValidateOptions([
                { text: "24 jam tatap muka", score: 1 },
                { text: "18 jam tatap muka", score: 0 },
                { text: "30 jam tatap muka", score: 0 },
                { text: "40 jam tatap muka", score: 0 },
                { text: "12 jam tatap muka", score: 0 }
            ]),
            exp: "Pasal 52 PP 19/2017 menetapkan pemenuhan beban kerja guru paling sedikit 24 jam tatap muka dan paling banyak 40 jam tatap muka dalam 1 minggu.",
            cat: "Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam UU No. 35 Tahun 2014 tentang Perlindungan Anak, sekolah berasrama atau sekolah menengah pertama wajib menjamin anak dari perlakukan diskriminasi dan...",
            ans: "Perlakuan salah, kekerasan, eksploitasi, dan penelantaran",
            opts: cleanAndValidateOptions([
                { text: "Perlakuan salah, kekerasan, eksploitasi, dan penelantaran", score: 1 },
                { text: "Kegiatan belajar mandiri tanpa pengawasan", score: 0 },
                { text: "Partisipasi dalam forum kompetisi debat ilmiah", score: 0 },
                { text: "Penggunaan fasilitas teknologi internet sekolah", score: 0 },
                { text: "Pemberian tugas kliping bacaan jurnalistik", score: 0 }
            ]),
            exp: "Pasal 54 UU Perlindungan Anak mewajibkan lembaga pendidikan memberikan perlindungan menyeluruh dari kekerasan, kejahatan seksual, eksploitasi, dan penelantaran.",
            cat: "Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Hak Guru SMP untuk memperoleh perlindungan hukum dalam menjalankan tugas profesional diatur dalam PP No. 74 Tahun 2008 mencakup perlindungan dari...",
            ans: "Tindak kekerasan, ancaman, perlakuan diskriminatif, intimidasi, atau perlakuan tidak adil dari pihak manapun",
            opts: cleanAndValidateOptions([
                { text: "Tindak kekerasan, ancaman, perlakuan diskriminatif, intimidasi, atau perlakuan tidak adil dari pihak manapun", score: 1 },
                { text: "Tuntutan kenaikan standar kelulusan minimal oleh kepala dinas", score: 0 },
                { text: "Kewajiban mengikuti pelatihan profesionalisme di luar jam mengajar", score: 0 },
                { text: "Segala bentuk pemotongan iuran organisasi profesi yang disepakati", score: 0 },
                { text: "Penilaian kinerja yang objektif oleh tim pengawas sekolah", score: 0 }
            ]),
            exp: "Pasal 39 PP No. 74/2008 menegaskan hak guru atas perlindungan hukum dari berbagai ancaman dan kekerasan saat melaksanakan tugas mengajar.",
            cat: "Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Permendikbud No. 75 Tahun 2016 melarang Komite Sekolah melakukan kegiatan...",
            ans: "Melakukan pungutan wajib kepada peserta didik atau orang tua/walinya",
            opts: cleanAndValidateOptions([
                { text: "Melakukan pungutan wajib kepada peserta didik atau orang tua/walinya", score: 1 },
                { text: "Penggalangan dana berupa sumbangan sukarela dan bantuan masyarakat", score: 0 },
                { text: "Memberikan masukan perencanaan pengembangan sarana sekolah", score: 0 },
                { text: "Mendampingi sekolah dalam menjalin kemitraan dengan dunia industri", score: 0 },
                { text: "Mengawasi penggunaan sarana prasarana sekolah demi keselamatan siswa", score: 0 }
            ]),
            exp: "Permendikbud 75/2016 melarang keras Komite Sekolah melakukan pungutan yang bersifat mengikat dan wajib, namun diperbolehkan menerima sumbangan/bantuan sukarela.",
            cat: "Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Manakah yang merupakan salah satu Tema Spesifik P5 yang diperuntukkan bagi jenjang SMP?",
            ans: "Suara Demokrasi",
            opts: cleanAndValidateOptions([
                { text: "Suara Demokrasi", score: 1 },
                { text: "Imunologi Manusia dan Kesehatan", score: 0 },
                { text: "Eksplorasi Antariksa Dasar", score: 0 },
                { text: "Manajemen Pasar Saham Publik", score: 0 },
                { text: "Kewirausahaan Makro Modern", score: 0 }
            ]),
            exp: "Tema P5 untuk jenjang SMP antara lain: Suara Demokrasi, Gaya Hidup Berkelanjutan, Kearifan Lokal, Bhinneka Tunggal Ika, Bangunlah Jiwa dan Raganya, Rekayasa dan Teknologi, serta Kewirausahaan.",
            cat: "Kebijakan Pemerintah"
        },
        {
            type: "BINARY",
            q: "Kriteria Kelulusan peserta didik jenjang SMP dari satuan pendidikan pada Kurikulum Merdeka ditetapkan oleh...",
            ans: "Rapat Dewan Pendidik Satuan Pendidikan yang bersangkutan",
            opts: cleanAndValidateOptions([
                { text: "Rapat Dewan Pendidik Satuan Pendidikan yang bersangkutan", score: 1 },
                { text: "Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi secara terpusat", score: 0 },
                { text: "Dinas Pendidikan Kabupaten/Kota melalui standar nilai Ujian Daerah", score: 0 },
                { text: "Badan Akreditasi Nasional Sekolah/Madrasah (BAN-SM)", score: 0 },
                { text: "Gubernur atas usulan dari Musyawarah Kerja Kepala Sekolah (MKKS)", score: 0 }
            ]),
            exp: "Sesuai Panduan Pembelajaran dan Asesmen, penentuan kelulusan siswa merupakan wewenang otonom satuan pendidikan yang diputuskan melalui Rapat Dewan Pendidik.",
            cat: "Kebijakan Pemerintah"
        },
        {
            type: "BINARY",
            q: "Dalam konsep Kurikulum Operasional Satuan Pendidikan (KOSP) SMP, pengorganisasian pembelajaran dengan pendekatan 'Terintegrasi' berarti...",
            ans: "Mata pelajaran dikonsepkan saling berkaitan dan dilebur dalam satu tema pembelajaran tanpa sekat mata pelajaran kaku",
            opts: cleanAndValidateOptions([
                { text: "Mata pelajaran dikonsepkan saling berkaitan dan dilebur dalam satu tema pembelajaran tanpa sekat mata pelajaran kaku", score: 1 },
                { text: "Setiap mata pelajaran diajarkan secara terpisah sesuai alokasi waktu kaku per minggu", score: 0 },
                { text: "Siswa belajar di dua sekolah berbeda dalam satu semester yang sama", score: 0 },
                { text: "Materi pelajaran IPA dan IPS dihapuskan total dari struktur kurikulum", score: 0 },
                { text: "Penggabungan jam istirahat dengan jam pelajaran olahraga", score: 0 }
            ]),
            exp: "Pendekatan terintegrasi melenyapkan sekat kaku antar mata pelajaran dan mengikat kompetensi dalam tema atau masalah multidisiplin.",
            cat: "Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Pengembangan Keprofesian Berkelanjutan (PKB) Guru SMP yang wajib dilaksanakan mencakup tiga unsur utama, yaitu...",
            ans: "Pengembangan Diri, Publikasi Ilmiah, dan Karya Inovatif",
            opts: cleanAndValidateOptions([
                { text: "Pengembangan Diri, Publikasi Ilmiah, dan Karya Inovatif", score: 1 },
                { text: "Mengajar di Luar Kelas, Penelitian Laboratorium, dan Pengabdian", score: 0 },
                { text: "Studi Lanjut S3, Pembuatan Buku Teks Tiga Bahasa, dan Bisnis Edukasi", score: 0 },
                { text: "Uji Kinerja Per Semester, Sertifikasi Internasional, dan Magang Industri", score: 0 },
                { text: "Penyusunan Modul Ajar, Mengikuti Seminar, dan Menjadi Pembina OSIS", score: 0 }
            ]),
            exp: "Unsur utama PKB guru sesuai pedoman pengembangan profesi meliputi: 1) Pengembangan Diri, 2) Publikasi Ilmiah, dan 3) Karya Inovatif.",
            cat: "Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Prinsip utama Kebijakan Kurikulum Merdeka yang memberikan keleluasaan bagi Guru SMP adalah...",
            ans: "Merancang pembelajaran yang fleksibel dan merujuk pada capaian serta karakteristik murid",
            opts: cleanAndValidateOptions([
                { text: "Merancang pembelajaran yang fleksibel dan merujuk pada capaian serta karakteristik murid", score: 1 },
                { text: "Menyelesaikan seluruh halaman buku teks tepat pada minggu ke-16", score: 0 },
                { text: "Menggunakan satu-satunya instrumen tes tertulis buatan dinas daerah", score: 0 },
                { text: "Menyerahkan pembuatan RPP/Modul Ajar sepenuhnya kepada kecerdasan buatan", score: 0 },
                { text: "Menolak kehadiran siswa yang belum menuntaskan tugas prasyarat", score: 0 }
            ]),
            exp: "Kurikulum Merdeka menekankan fleksibilitas bagi pendidik untuk memodifikasi materi dan alur belajar sesuai readiness level siswa.",
            cat: "Kebijakan Pemerintah"
        },
        {
            type: "BINARY",
            q: "Sesuai Kebijakan Sistem PPDB untuk jenjang SMP, empat jalur penerimaan peserta didik baru yang berlaku meliputi...",
            ans: "Zonasi, Afirmasi, Perpindahan Tugas Orang Tua/Wali, dan Prestasi",
            opts: cleanAndValidateOptions([
                { text: "Zonasi, Afirmasi, Perpindahan Tugas Orang Tua/Wali, dan Prestasi", score: 1 },
                { text: "Tes Akademik, Bakat Seni, Olahraga, dan Rekomendasi Sekolah", score: 0 },
                { text: "Nilai Rapor, Ranking Paralel, Portofolio, dan Wawancara Khusus", score: 0 },
                { text: "Zonasi Lingkungan, Sumbangan Sekolah, Undangan, dan Tes Tulis", score: 0 },
                { text: "Jalur Cepat Akselerasi, Anak Alumni, Kemampuan Bahasa, dan Prestasi", score: 0 }
            ]),
            exp: "PPDB Permendikbud No. 1 Tahun 2021 membagi 4 jalur penerimaan: Zonasi, Afirmasi, Perpindahan Tugas Orang Tua/Wali, dan Prestasi.",
            cat: "Kebijakan Pemerintah"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Permendikbudristek No. 21 Tahun 2022, penentuan Kenaikan Kelas murid SMP dipertimbangkan berdasarkan...",
            ans: "Laporan kemajuan belajar yang mencerminkan pencapaian murid pada semua mata pelajaran secara holistik",
            opts: cleanAndValidateOptions([
                { text: "Laporan kemajuan belajar yang mencerminkan pencapaian murid pada semua mata pelajaran secara holistik", score: 1 },
                { text: "Pencapaian angka KKM tunggal pada ujian akhir semester dua", score: 0 },
                { text: "Hasil tes IQ dan asesmen psikologi akademik tingkat lanjut", score: 0 },
                { text: "Peringkat sepuluh besar pada klasemen akademik paralel", score: 0 },
                { text: "Kelulusan pada ujian simulasi Asesmen Nasional tingkat kota", score: 0 }
            ]),
            exp: "Penetapan kenaikan kelas pada Kurikulum Merdeka didasarkan pada laporan pencapaian pembelajaran murid secara komprehensif, bukan sekadar patokan KKM tunggal yang kaku.",
            cat: "Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Platform Merdeka Mengajar (PMM) menyediakan fitur 'Perangkat Ajar' yang diperuntukkan bagi Guru SMP sebagai...",
            ans: "Referensi bahan ajar, modul ajar, dan buku teks untuk mendampingi proses mengajar",
            opts: cleanAndValidateOptions([
                { text: "Referensi bahan ajar, modul ajar, dan buku teks untuk mendampingi proses mengajar", score: 1 },
                { text: "Media pengajuan kredit pinjaman perbankan ASN", score: 0 },
                { text: "Alat pengawasan jam kerja hadir harian secara otomatis via sistem GPS", score: 0 },
                { text: "Sistem pencetakan ijazah dan kelulusan siswa otomatis", score: 0 },
                { text: "Sarana transaksi jual-beli buku pelajaran antarguru", score: 0 }
            ]),
            exp: "Fitur Perangkat Ajar di PMM berisi ribuan modul ajar, bahan ajar, dan modul proyek yang dapat diakses guru untuk menginspirasi pembelajaran.",
            cat: "Kebijakan Pemerintah"
        },
        {
            type: "BINARY",
            q: "Di dalam Kurikulum Merdeka jenjang SMP, mata pelajaran IPA dan IPS diajarkan secara...",
            ans: "Terpadu (Integrated) atau Berbasis Isu/Substansi Keilmuan yang Saling Berkaitan",
            opts: cleanAndValidateOptions([
                { text: "Terpadu (Integrated) atau Berbasis Isu/Substansi Keilmuan yang Saling Berkaitan", score: 1 },
                { text: "Terpisah kaku menjadi Fisika, Biologi, Kimia, Ekonomi, Geografi sejak awal", score: 0 },
                { text: "Pilihan bebas di mana siswa hanya memilih 1 cabang ilmu saja", score: 0 },
                { text: "Ekstrakurikuler Opsional di luar jam efektif kelas", score: 0 },
                { text: "Teori hafalan tanpa ada kegiatan praktikum lapangan", score: 0 }
            ]),
            exp: "Di jenjang SMP (Fase D), IPA dan IPS dikembangkan sebagai mata pelajaran terpadu untuk memberikan pemahaman holistik sebelum dikaji secara spesifik di SMA.",
            cat: "Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Program Guru Penggerak yang dicanangkan Kemendikbudristek bertujuan membentuk pemimpin pembelajaran yang memiliki peran utama sebagai...",
            ans: "Penggerak komunitas belajar dan agen transformasi ekosistem pendidikan",
            opts: cleanAndValidateOptions([
                { text: "Penggerak komunitas belajar dan agen transformasi ekosistem pendidikan", score: 1 },
                { text: "Pemeriksa administrasi keabsahan ijazah di dinas pendidikan", score: 0 },
                { text: "Penanggung jawab tunggal pengadaan barang prasarana sekolah", score: 0 },
                { text: "Juri tetap dalam ajang perlombaan sains nasional", score: 0 },
                { text: "Pengawas penguji keuangan dana BOSP wilayah kecamatan", score: 0 }
            ]),
            exp: "Guru Penggerak didorong menjadi pemimpin pembelajaran yang berpusat pada murid dan mampu menggerakkan komunitas praktisi guru.",
            cat: "Kebijakan Pemerintah"
        },
        {
            type: "BINARY",
            q: "Capaian Pembelajaran (CP) pada Kurikulum Merdeka dirumuskan dalam bentuk narasi paragraf dengan tujuan untuk...",
            ans: "Mengintegrasikan kompetensi pengetahuan, keterampilan, dan sikap secara utuh berkesinambungan",
            opts: cleanAndValidateOptions([
                { text: "Mengintegrasikan kompetensi pengetahuan, keterampilan, dan sikap secara utuh berkesinambungan", score: 1 },
                { text: "Memisahkan angka capaian kognitif dan psikomotor secara ketat", score: 0 },
                { text: "Memudahkan pembuatan soal tes pilihan ganda tingkat rendah", score: 0 },
                { text: "Menghapuskan kewajiban guru menyusun alur tujuan pembelajaran", score: 0 },
                { text: "Menyamaratakan seluruh kemampuan siswa tanpa memperhatikan fase", score: 0 }
            ]),
            exp: "Narasi paragraf pada CP dirancang agar domain sikap, pengetahuan, dan keterampilan terjalin utuh dalam membentuk kemampuan komprehensif murid.",
            cat: "Kebijakan Pemerintah"
        },
        {
            type: "BINARY",
            q: "Penguatan Literasi dan Numerasi dalam Asesmen Kompetensi Minimum (AKM) di SMP berfokus pada penguasaan...",
            ans: "Kemampuan bernalar menggunakan konsep dan menganalisis informasi dalam berbagai konteks",
            opts: cleanAndValidateOptions([
                { text: "Kemampuan bernalar menggunakan konsep dan menganalisis informasi dalam berbagai konteks", score: 1 },
                { text: "Kecakapan menghafal istilah tata bahasa dan rumus matematika secara cepat", score: 0 },
                { text: "Keahlian mengetik cepat pada papan ketik komputer", score: 0 },
                { text: "Keterampilan membaca teks klasik sastra tanpa pemahaman makna", score: 0 },
                { text: "Kemampuan menyelesaikan hitungan angka ribuan tanpa alat bantu", score: 0 }
            ]),
            exp: "AKM tidak menguji hafalan materi, melainkan mengukur kemampuan berpikir logis-kritis siswa dalam mengolah informasi (literasi) dan menggunakan konsep matematika (numerasi).",
            cat: "Kebijakan Pemerintah"
        },
        {
            type: "BINARY",
            q: "Sesuai UU Sisdiknas No. 20 Tahun 2003 Pasal 5, setiap warga negara mempunyai hak yang sama untuk memperoleh...",
            ans: "Pendidikan yang bermutu",
            opts: cleanAndValidateOptions([
                { text: "Pendidikan yang bermutu", score: 1 },
                { text: "Beasiswa penuh hingga jenjang Doktoral", score: 0 },
                { text: "Pekerjaan sebagai pegawai negeri sipil", score: 0 },
                { text: "Fasilitas teknologi komputer pribadi dari pemerintah", score: 0 },
                { text: "Kelulusan gratis tanpa mengikuti asesmen evaluasi", score: 0 }
            ]),
            exp: "Pasal 5 Ayat (1) UU Sisdiknas secara lugas menjamin bahwa 'Setiap warga negara mempunyai hak yang sama untuk memperoleh pendidikan yang bermutu.'",
            cat: "Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Standar Isi Pendidikan Dasar dan Menengah diatur dalam Permendikbudristek No. 8 Tahun 2024. Dokumen ini memuat...",
            ans: "Ruang lingkup materi minimal untuk mencapai kompetensi lulusan pada jenjang pendidikan tertentu",
            opts: cleanAndValidateOptions([
                { text: "Ruang lingkup materi minimal untuk mencapai kompetensi lulusan pada jenjang pendidikan tertentu", score: 1 },
                { text: "Daftar rinci judul buku pegangan wajib yang diterbitkan pemerintah", score: 0 },
                { text: "Jadwal harian pembagian jam mengajar guru di sekolah", score: 0 },
                { text: "Pedoman pencairan dan pembuatan laporan keuangan BOSP", score: 0 },
                { text: "Format penulisan sertifikat hasil ujian nasional", score: 0 }
            ]),
            exp: "Standar Isi merupakan kriteria yang mencakup ruang lingkup materi minimal untuk mencapai kompetensi lulusan pada jalur, jenjang, dan jenis pendidikan tertentu.",
            cat: "Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Pengembangan Kurikulum Operasional Sekolah (KOSP) di jenjang SMP wajib mengacu pada prinsip berpusat pada peserta didik, artinya...",
            ans: "Pembelajaran harus memenuhi tahapan belajar, kebutuhan, serta kepentingan peserta didik",
            opts: cleanAndValidateOptions([
                { text: "Pembelajaran harus memenuhi tahapan belajar, kebutuhan, serta kepentingan peserta didik", score: 1 },
                { text: "Siswa menentukan seluruh jadwal kegiatan mengajar pendidik", score: 0 },
                { text: "Kurikulum dibuat sepenuhnya oleh perwakilan siswa pengurus OSIS", score: 0 },
                { text: "Guru tidak perlu memberikan penilaian atau koreksi pada tugas murid", score: 0 },
                { text: "Materi pelajaran disesuaikan dengan keinginan orang tua murid terbaik", score: 0 }
            ]),
            exp: "Prinsip Berpusat pada Peserta Didik meniscayakan perancangan KOSP berpatokan pada profil, potensi, kebutuhan perkembangan, dan tahapan belajar siswa.",
            cat: "Kebijakan Pemerintah"
        },
        {
            type: "BINARY",
            q: "Instrumen 'Survei Lingkungan Belajar' dalam Asesmen Nasional mengukur...",
            ans: "Kualitas iklim belajar, iklim keamanan, kebhinekaan, dan kepemimpinan instruksional di sekolah",
            opts: cleanAndValidateOptions([
                { text: "Kualitas iklim belajar, iklim keamanan, kebhinekaan, dan kepemimpinan instruksional di sekolah", score: 1 },
                { text: "Kebersihan fisik toilet dan luas halaman olahraga sekolah", score: 0 },
                { text: "Jumlah pepohonan dan tanaman hijau di area lingkungan sekolah", score: 0 },
                { text: "Jarak tempuh rumah siswa menuju lokasi gedung sekolah", score: 0 },
                { text: "Tingkat pendapatan bulanan orang tua murid di kawasan sekolah", score: 0 }
            ]),
            exp: "Survei Lingkungan Belajar mengukur kualitas proses pembelajaran dan iklim sekolah yang menunjang pembelajaran kondusif dan aman.",
            cat: "Kebijakan Pemerintah"
        },
        {
            type: "BINARY",
            q: "Penyusunan Modul Ajar oleh Guru SMP sebagai dokumen perencanaan pembelajaran sekurang-kurangnya memuat komponen utama berupa...",
            ans: "Tujuan pembelajaran, langkah-langkah pembelajaran, dan rencana asesmen",
            opts: cleanAndValidateOptions([
                { text: "Tujuan pembelajaran, langkah-langkah pembelajaran, dan rencana asesmen", score: 1 },
                { text: "Nama kepala sekolah, denah lokasi kelas, dan daftar inventaris alat", score: 0 },
                { text: "Soal tes pilihan ganda 50 nomor beserta kunci jawaban lengkap", score: 0 },
                { text: "Rincian anggaran BOSP dan tanda tangan persetujuan komite", score: 0 },
                { text: "Biografi ringkas penulis dan sejarah berdirinya satuan pendidikan", score: 0 }
            ]),
            exp: "Komponen minimum Modul Ajar/RPP yang disederhanakan mencakup: 1) Tujuan Pembelajaran, 2) Langkah Kegiatan Pembelajaran, dan 3) Asesmen Pembelajaran.",
            cat: "Kebijakan Pemerintah"
        },
        {
            type: "BINARY",
            q: "Hak Tenaga Kependidikan dan Guru untuk membentuk Organisasi Profesi dijamin dalam UU No. 14 Tahun 2005. Peran utama organisasi profesi guru tersebut adalah...",
            ans: "Memajukan profesi, meningkatkan kompetensi, karier, perlindungan hukum, dan kesejahteraan guru",
            opts: cleanAndValidateOptions([
                { text: "Memajukan profesi, meningkatkan kompetensi, karier, perlindungan hukum, dan kesejahteraan guru", score: 1 },
                { text: "Menentukan tarif besaran pajak tunjangan profesi guru daerah", score: 0 },
                { text: "Mengatur rotasi mutasi guru antar kabupaten/kota", score: 0 },
                { text: "Menyelenggarakan bisnis penjualan perangkat lunak pembelajaran berbayar", score: 0 },
                { text: "Menjadi wadah pengumpulan dukungan politik dalam pemilihan kepala daerah", score: 0 }
            ]),
            exp: "Organisasi profesi guru merupakan wadah aspirasi mandiri yang bertujuan meningkatkan martabat, kompetensi, hak perlindungan, dan kesejahteraan anggotanya.",
            cat: "Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Program Pendidikan Inklusif di SMP mewajibkan sekolah untuk memfasilitasi murid berkebutuhan khusus dengan cara...",
            ans: "Menyesuaikan kurikulum, sarana prasarana, dan metode mengajar sesuai kebutuhan unik peserta didik",
            opts: cleanAndValidateOptions([
                { text: "Menyesuaikan kurikulum, sarana prasarana, dan metode mengajar sesuai kebutuhan unik peserta didik", score: 1 },
                { text: "Mengisolasi siswa berkebutuhan khusus di ruang kelas terpisah secara permanen", score: 0 },
                { text: "Menurunkan target kelulusan siswa lain agar setara dengan anak inklusif", score: 0 },
                { text: "Menolak siswa inklusif jika sekolah tidak memiliki gedung laboratorium khusus", score: 0 },
                { text: "Membebankan seluruh biaya pendampingan kepada orang tua murid yang bersangkutan", score: 0 }
            ]),
            exp: "Prinsip Pendidikan Inklusif menekankan adaptasi atau modifikasi sistem pendidikan (kurikulum, asesmen, lingkungan) untuk mengakomodasi keberagaman semua murid.",
            cat: "Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Kombinasi penggunaan Platform Digital (seperti LMS/Google Classroom) dengan Pembelajaran Tatap Muka di kelas SMP dikenal dengan istilah...",
            ans: "Blended Learning (Pembelajaran Bauran)",
            opts: cleanAndValidateOptions([
                { text: "Blended Learning (Pembelajaran Bauran)", score: 1 },
                { text: "Distance Learning Murni", score: 0 },
                { text: "Conventional Direct Learning", score: 0 },
                { text: "Outdoor Experiential Learning", score: 0 },
                { text: "Self-Directed Mastery Learning", score: 0 }
            ]),
            exp: "Blended learning adalah pendekatan yang menyatukan instruksi tatap muka langsung di kelas (*face-to-face*) dengan aktivitas berbasis teknologi digital secara terintegrasi.",
            cat: "Kebijakan Pemerintah"
        },

        // ==========================================
        // SEKSI 2: Prinsip Dasar Ilmu Pendidikan & Pedagogik (Soal 41 - 80)
        // ==========================================
        {
            type: "BINARY",
            q: "Siswa jenjang SMP (usia 12–15 tahun) menurut Jean Piaget mulai memasuki tahap perkembangan kognitif...",
            ans: "Operasional Formal",
            opts: cleanAndValidateOptions([
                { text: "Operasional Formal", score: 1 },
                { text: "Operasional Konkret", score: 0 },
                { text: "Pra-operasional", score: 0 },
                { text: "Sensorimotor", score: 0 },
                { text: "Post-Formal Intuitif", score: 0 }
            ]),
            exp: "Tahap Operasional Formal (11+ tahun) ditandai dengan kemampuan berpikir abstrak, bernalar hipotesis-deduktif, serta memikirkan pemecahan masalah secara sistematis.",
            cat: "Pedagogik & Ilmu Pendidikan"
        },
        {
            type: "BINARY",
            q: "Teori belajar Konstruktivisme (Piaget, Vygotsky) menyatakan bahwa pengetahuan dibentuk oleh siswa melalui...",
            ans: "Proses aktif mengonstruksi makna berdasarkan pengalaman dan interaksi sosial",
            opts: cleanAndValidateOptions([
                { text: "Proses aktif mengonstruksi makna berdasarkan pengalaman dan interaksi sosial", score: 1 },
                { text: "Penerimaan pasif informasi yang disampaikan oleh guru di depan kelas", score: 0 },
                { text: "Pengulangan hafalan rumus secara terus-menerus (drill)", score: 0 },
                { text: "Pemberian stimulus dan respon berupa penguatan hukuman positif", score: 0 },
                { text: "Proses imbas genetik tanpa dipengaruhi oleh lingkungan belajar", score: 0 }
            ]),
            exp: "Konstruktivisme memandang murid sebagai pembangun pengetahuan yang aktif (*active learner*) dengan menghubungkan informasi baru pada pengetahuan awal (*schema*).",
            cat: "Pedagogik & Ilmu Pendidikan"
        },
        {
            type: "BINARY",
            q: "Dalam Taksonomi Bloom revisi (Anderson & Krathwohl), tindakan siswa SMP 'membandingkan dua teori keilmuan dan menentukan mana argumen yang paling valid' tergolong tingkat kognitif...",
            ans: "Mengevaluasi (C5)",
            opts: cleanAndValidateOptions([
                { text: "Mengevaluasi (C5)", score: 1 },
                { text: "Menganalisis (C4)", score: 0 },
                { text: "Mencipta (C6)", score: 0 },
                { text: "Menerapkan (C3)", score: 0 },
                { text: "Memahami (C2)", score: 0 }
            ]),
            exp: "Mengevaluasi (C5) melibatkan kegiatan membuat pertimbangan/keputusan berdasarkan kriteria dan standar tertentu, seperti menilai validitas argumen.",
            cat: "Pedagogik & Ilmu Pendidikan"
        },
        {
            type: "BINARY",
            q: "Model pembelajaran Project-Based Learning (PjBL) di SMP diawali dengan langkah sintaks utama berupa...",
            ans: "Penentuan Pertanyaan Mendasar (Essential Question)",
            opts: cleanAndValidateOptions([
                { text: "Penentuan Pertanyaan Mendasar (Essential Question)", score: 1 },
                { text: "Penyusunan Jadwal Pembuatan Produk", score: 0 },
                { text: "Mendesain Perencanaan Proyek", score: 0 },
                { text: "Memonitor Keaktifan dan Kemajuan Proyek", score: 0 },
                { text: "Pengujian Hasil dan Evaluasi Pengalaman", score: 0 }
            ]),
            exp: "Sintaks PjBL: 1) Pertanyaan Mendasar, 2) Perencanaan Proyek, 3) Menyusun Jadwal, 4) Memonitor Kemajuan, 5) Menguji Hasil, 6) Evaluasi Pengalaman.",
            cat: "Pedagogik & Ilmu Pendidikan"
        },
        {
            type: "BINARY",
            q: "Konsep 'Scaffolding' dalam pandangan Vygotsky diimplementasikan oleh Guru SMP melalui tindakan...",
            ans: "Memberikan bantuan dan petunjuk secukupnya di awal yang dikurangi secara bertahap seiring meningkatnya kemandirian siswa",
            opts: cleanAndValidateOptions([
                { text: "Memberikan bantuan dan petunjuk secukupnya di awal yang dikurangi secara bertahap seiring meningkatnya kemandirian siswa", score: 1 },
                { text: "Membiarkan siswa menemukan jawaban sendiri tanpa bimbingan sejak awal", score: 0 },
                { text: "Mengerjakan tugas siswa yang kesulitan agar nilai kelas menjadi bagus", score: 0 },
                { text: "Memberikan latihan soal yang sama persis sebanyak sepuluh kali ulangan", score: 0 },
                { text: "Mengelompokkan siswa berdasarkan nilai rapor paling tinggi saja", score: 0 }
            ]),
            exp: "Scaffolding adalah dukungan instruksional berkala yang memungkinkan siswa menyelesaikan tugas dalam Zone of Proximal Development (ZPD) hingga ia mandiri.",
            cat: "Pedagogik & Ilmu Pendidikan"
        },
        {
            type: "BINARY",
            q: "Pembelajaran Terdiferensiasi pada aspek 'Diferensiasi Konten' di kelas SMP dapat diwujudkan melalui...",
            ans: "Menyediakan bahan bacaan dengan tingkat kesulitan teks beragam atau format media berbeda (teks, audio, video)",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan bahan bacaan dengan tingkat kesulitan teks beragam atau format media berbeda (teks, audio, video)", score: 1 },
                { text: "Membebaskan siswa memilih apakah ingin membuat poster, drama, atau esai", score: 0 },
                { text: "Mengatur tata letak meja belajar membentuk pola lingkaran atau huruf U", score: 0 },
                { text: "Memberikan durasi waktu ujian yang berbeda antar siswa di kelas", score: 0 },
                { text: "Memisahkan kelas siswa laki-laki dan perempuan saat praktikum", score: 0 }
            ]),
            exp: "Diferensiasi Konten berfokus pada variasi penyesuaian materi/akses materi (buku, modul, video, infografis) sesuai taraf kesiapan (*readiness*) atau gaya belajar siswa.",
            cat: "Pedagogik & Ilmu Pendidikan"
        },
        {
            type: "BINARY",
            q: "Sintaks model pembelajaran Problem-Based Learning (PBL) pada fase ke-3 adalah...",
            ans: "Membimbing penyelidikan individu maupun kelompok",
            opts: cleanAndValidateOptions([
                { text: "Membimbing penyelidikan individu maupun kelompok", score: 1 },
                { text: "Orientasi peserta didik pada masalah", score: 0 },
                { text: "Mengorganisasikan peserta didik untuk belajar", score: 0 },
                { text: "Mengembangkan dan menyajikan hasil karya", score: 0 },
                { text: "Menganalisis dan mengevaluasi proses pemecahan masalah", score: 0 }
            ]),
            exp: "Sintaks PBL: 1) Orientasi Masalah, 2) Organisasi Belajar, 3) Membimbing Penyelidikan, 4) Mengembangkan & Menyajikan Karya, 5) Analisis & Evaluasi.",
            cat: "Pedagogik & Ilmu Pendidikan"
        },
        {
            type: "BINARY",
            q: "Strategi Pengelolaan Kelas yang responsif terhadap keberagaman gaya belajar siswa SMP kinestetik adalah...",
            ans: "Mengintegrasikan aktivitas praktik langsung, simulasi role-play, atau eksperimen fisik dalam pembelajaran",
            opts: cleanAndValidateOptions([
                { text: "Mengintegrasikan aktivitas praktik langsung, simulasi role-play, atau eksperimen fisik dalam pembelajaran", score: 1 },
                { text: "Mengharuskan siswa duduk diam mendengarkan ceramah selama 90 menit", score: 0 },
                { text: "Memberikan rekaman podcast audio untuk didengarkan dengan earphone", score: 0 },
                { text: "Meminta siswa membaca buku teks secara hening tanpa pergerakan", score: 0 },
                { text: "Menyajikan diagram tabel data angka berwarna-warni di papan tulis", score: 0 }
            ]),
            exp: "Pembelajar Kinestetik mengolah informasi secara optimal melalui gerakan tubuh, manipulasi benda konkret, dan pengalaman keterlibatan fisik.",
            cat: "Pedagogik & Ilmu Pendidikan"
        },
        {
            type: "BINARY",
            q: "Teori belajar Sibernetik menekankan bahwa proses belajar sangat ditentukan oleh...",
            ans: "Sistem informasi yang diproses dan dipelajari oleh siswa",
            opts: cleanAndValidateOptions([
                { text: "Sistem informasi yang diproses dan dipelajari oleh siswa", score: 1 },
                { text: "Pemberian ganjaran dan sanksi dari lingkungan luar", score: 0 },
                { text: "Tingkat kematangan fisik biologis peserta didik", score: 0 },
                { text: "Hasrat dorongan tak sadar dari dalam diri anak", score: 0 },
                { text: "Jumlah kosa kata yang dihafal murid per hari", score: 0 }
            ]),
            exp: "Teori Sibernetik memandang belajar sebagai pemrosesan informasi (information processing model) di mana alur pengolahan informasi menentukan hasil belajar.",
            cat: "Pedagogik & Ilmu Pendidikan"
        },
        {
            type: "BINARY",
            q: "Perhatikan diagram sintaks pembelajaran berikut:<div style='margin: 12px 0; text-align: center;'><svg width='320' height='100' viewBox='0 0 320 100' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='28' width='80' height='44' rx='6' fill='#4F46E5'/><text x='50' y='48' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Stimulasi &amp;</text><text x='50' y='60' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Identifikasi</text><path d='M 93 50 L 115 50' stroke='#1E293B' stroke-width='2'/><rect x='118' y='28' width='84' height='44' rx='6' fill='#EC4899'/><text x='160' y='48' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Pengumpulan &amp;</text><text x='160' y='60' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Pengolahan Data</text><path d='M 205 50 L 227 50' stroke='#1E293B' stroke-width='2'/><rect x='230' y='28' width='80' height='44' rx='6' fill='#059669'/><text x='270' y='48' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Pembuktian &amp;</text><text x='270' y='60' fill='#FDE047' font-size='9' font-weight='bold' text-anchor='middle'>Generalisasi</text></svg></div>Alur alur kegiatan di atas menunjukkan alur Sintaks Pembelajaran untuk model...",
            ans: "Discovery Learning (Pembelajaran Penemuan)",
            opts: cleanAndValidateOptions([
                { text: "Discovery Learning (Pembelajaran Penemuan)", score: 1 },
                { text: "Direct Instruction (Pengajaran Langsung)", score: 0 },
                { text: "Project-Based Learning (PjBL)", score: 0 },
                { text: "Cooperative Learning Tipe Jigsaw", score: 0 },
                { text: "Role Playing Model", score: 0 }
            ]),
            exp: "Alur tahapan Stimulation -> Data Collection/Processing -> Verification (Pembuktian) -> Generalization (Penarikan Kesimpulan) merupakan Sintaks Discovery Learning.",
            cat: "Pedagogik & Ilmu Pendidikan"
        },
        {
            type: "BINARY",
            q: "Asesmen Formatif berupa 'Exit Ticket' di akhir pelajaran SMP dilakukan dengan cara...",
            ans: "Siswa menjawab 1–2 pertanyaan reflektif singkat pada selembar kertas sebelum meninggalkan kelas",
            opts: cleanAndValidateOptions([
                { text: "Siswa menjawab 1–2 pertanyaan reflektif singkat pada selembar kertas sebelum meninggalkan kelas", score: 1 },
                { text: "Siswa membeli tiket masuk laboratorium IPA untuk pertemuan berikutnya", score: 0 },
                { text: "Guru mengumumkan daftar peringkat nilai tertinggi di depan pintu kelas", score: 0 },
                { text: "Siswa melakukan tes fisik di lapangan olahraga sekolah", score: 0 },
                { text: "Pemeriksaan kartu identitas siswa oleh petugas keamanan sekolah", score: 0 }
            ]),
            exp: "Exit Ticket merupakan teknik asesmen formatif cepat untuk mengecek pemahaman utama dan hambatan belajar siswa pada akhir jam pelajaran.",
            cat: "Pedagogik & Ilmu Pendidikan"
        },
        {
            type: "BINARY",
            q: "Salah satu indikator keberhasilan penerapan pembelajaran berbasis HOTS (Higher Order Thinking Skills) di SMP adalah kemampuan siswa untuk...",
            ans: "Menganalisis argumen, mengevaluasi fakta, serta mengkreasi gagasan pemecahan masalah baru",
            opts: cleanAndValidateOptions([
                { text: "Menganalisis argumen, mengevaluasi fakta, serta mengkreasi gagasan pemecahan masalah baru", score: 1 },
                { text: "Menghafal definisi istilah-istilah sulit dalam kamus tanpa salah", score: 0 },
                { text: "Menulis ulang paragraf dari buku teks persis sama dengan aslinya", score: 0 },
                { text: "Menjawab pertanyaan tes pilihan ganda beraras mengingat (C1) dengan cepat", score: 0 },
                { text: "Mengikuti instruksi praktikum tanpa mempertanyakan alasannya", score: 0 }
            ]),
            exp: "HOTS melibatkan ranah C4 (Analisis), C5 (Evaluasi), dan C6 (Kreasi) di mana siswa berpikir kritis, analitis, dan solutif.",
            cat: "Pedagogik & Ilmu Pendidikan"
        },
        {
            type: "BINARY",
            q: "Seorang Guru SMP menerapkan model pembelajaran Kooperatif Tipe Jigsaw. Ciri khas utama dari model ini adalah...",
            ans: "Adanya Kelompok Asal dan Kelompok Ahli yang saling berbagi informasi dan mengajari sesama anggota",
            opts: cleanAndValidateOptions([
                { text: "Adanya Kelompok Asal dan Kelompok Ahli yang saling berbagi informasi dan mengajari sesama anggota", score: 1 },
                { text: "Siswa berlomba secara individu untuk mengumpulkan poin tertinggi di papan skor", score: 0 },
                { text: "Guru melakukan pembacaan materi cerita di depan kelas dari awal sampai akhir", score: 0 },
                { text: "Siswa bekerja secara mandiri di rumah tanpa ada interaksi dengan teman", score: 0 },
                { text: "Pemberian hukuman bagi kelompok yang terlambat menuntaskan tugas", score: 0 }
            ]),
            exp: "Cooperative Learning tipe Jigsaw membagi siswa ke dalam Kelompok Asal dan mendistribusikan tiap anggota ke Kelompok Ahli untuk mendalami materi sebelum kembali mengajari temannya.",
            cat: "Pedagogik & Ilmu Pendidikan"
        },
        {
            type: "BINARY",
            q: "Prinsip dasar 'Teaching at the Right Level' (TaRL) menghendaki guru SMP untuk merancang intervensi pembelajaran berdasarkan...",
            ans: "Capaian tingkat kemampuan aktual murid (readiness level), bukan semata-mata usia atau tingkatan kelasnya",
            opts: cleanAndValidateOptions([
                { text: "Capaian tingkat kemampuan aktual murid (readiness level), bukan semata-mata usia atau tingkatan kelasnya", score: 1 },
                { text: "Target ketuntasan kurikulum yang wajib selesai serentak se-kabupaten", score: 0 },
                { text: "Status ekonomi dan latar belakang pekerjaan orang tua murid", score: 0 },
                { text: "Peringkat akreditasi sekolah pengirim pada jenjang SD sebelumnya", score: 0 },
                { text: "Hasil voting suara terbanyak dari pengurus organisasi OSIS", score: 0 }
            ]),
            exp: "TaRL berpusat pada penyesuaian tingkatan pengajaran dengan kemampuan riil siswa saat ini (Teaching at the right level) agar terhindar dari akumulasi ketertinggalan belajar.",
            cat: "Pedagogik & Ilmu Pendidikan"
        },
        {
            type: "BINARY",
            q: "Prinsip dasar Penilaian Portofolio dalam pembelajaran di SMP adalah...",
            ans: "Kumpulan karya siswa yang terpilih dan terstruktur untuk menunjukkan perkembangan belajar dari waktu ke waktu",
            opts: cleanAndValidateOptions([
                { text: "Kumpulan karya siswa yang terpilih dan terstruktur untuk menunjukkan perkembangan belajar dari waktu ke waktu", score: 1 },
                { text: "Kertas ulasan nilai ujian akhir semester yang diberi stempel dinas", score: 0 },
                { text: "Catatan pelanggaran disiplin siswa yang diarsip oleh Guru BK", score: 0 },
                { text: "Kumpulan soal ujian pilihan ganda tahun-tahun sebelumnya", score: 0 },
                { text: "Buku presensi kehadiran harian siswa di kelas", score: 0 }
            ]),
            exp: "Portofolio adalah kumpulan bukti autentik karya murid yang disusun sistematis untuk merefleksikan pertumbuhan pengetahuan, keterampilan, dan sikap.",
            cat: "Pedagogik & Ilmu Pendidikan"
        },
        {
            type: "BINARY",
            q: "Ketika menyusun Rubrik Asesmen Kinerja (Performance Assessment) praktikum sains SMP, deskriptor rubrik harus memenuhi kriteria...",
            ans: "Jelas, terukur, objektif, dan menggambarkan tingkatan kualitas tingkah laku yang dapat diamati",
            opts: cleanAndValidateOptions([
                { text: "Jelas, terukur, objektif, dan menggambarkan tingkatan kualitas tingkah laku yang dapat diamati", score: 1 },
                { text: "Abstrak dan bergantung pada suasana hati (mood) penilai saat itu", score: 0 },
                { text: "Hanya berisi angka 1 sampai 100 tanpa petunjuk penjelasan indikator", score: 0 },
                { text: "Rumit dan menggunakan istilah yang tidak dipahami oleh peserta didik", score: 0 },
                { text: "Disamakan untuk seluruh jenis tugas teori dan praktikum tanpa beda", score: 0 }
            ]),
            exp: "Rubrik kinerja yang berkualitas memuat dimensi terukur disertai kriteria deskriptor konkret yang memperjelas ekspektasi pencapaian bagi siswa.",
            cat: "Pedagogik & Ilmu Pendidikan"
        },
        {
            type: "BINARY",
            q: "Dalam teori Perkembangan Psikososial Erik Erikson, remaja usia SMP (12–15 tahun) berada pada krisis perkembangan...",
            ans: "Identitas vs Kebingungan Peran (Identity vs Role Confusion)",
            opts: cleanAndValidateOptions([
                { text: "Identitas vs Kebingungan Peran (Identity vs Role Confusion)", score: 1 },
                { text: "Inisiatif vs Rasa Bersalah (Initiative vs Guilt)", score: 0 },
                { text: "Tekun vs Rasa Rendah Diri (Industry vs Inferiority)", score: 0 },
                { text: "Keakraban vs Keterasingan (Intimacy vs Isolation)", score: 0 },
                { text: "Kepercayaan vs Ketidakpercayaan (Trust vs Mistrust)", score: 0 }
            ]),
            exp: "Masa remaja (12-18 thn) menurut Erikson berfokus pada pencarian jati diri (Identity) versus kebingungan peran (Role Confusion) dalam konteks sosial.",
            cat: "Pedagogik & Ilmu Pendidikan"
        },
        {
            type: "BINARY",
            q: "Seorang Guru SMP merancang pembelajaran dengan memadukan unsur Science, Technology, Engineering, and Mathematics. Pendekatan ini dikenal sebagai...",
            ans: "Pendekatan STEM",
            opts: cleanAndValidateOptions([
                { text: "Pendekatan STEM", score: 1 },
                { text: "Pendekatan TPACK", score: 0 },
                { text: "Pendekatan Somatis-Auditori", score: 0 },
                { text: "Pendekatan Behavioural-Modelling", score: 0 },
                { text: "Pendekatan Metakognitif Tunggal", score: 0 }
            ]),
            exp: "STEM (Science, Technology, Engineering, and Math) mengintegrasikan 4 disiplin ilmu tersebut secara interdisipliner untuk pemecahan masalah konteks nyata.",
            cat: "Pedagogik & Ilmu Pendidikan"
        },
        {
            type: "BINARY",
            q: "Manakah tindakan pedagogis guru SMP yang paling tepat untuk memfasilitasi siswa yang memiliki kecerdasan 'Interpersonal' tinggi?",
            ans: "Memberikan kesempatan memimpin diskusi kelompok, berkolaborasi, dan kegiatan tutor sebaya",
            opts: cleanAndValidateOptions([
                { text: "Memberikan kesempatan memimpin diskusi kelompok, berkolaborasi, dan kegiatan tutor sebaya", score: 1 },
                { text: "Menugaskan membaca buku mandiri di pojok perpustakaan yang tenang", score: 0 },
                { text: "Meminta membuat refleksi jurnal pribadi yang tidak boleh dibaca orang lain", score: 0 },
                { text: "Memberikan soal hitungan angka rumit secara individu", score: 0 },
                { text: "Meminta siswa menggambar diagram alur secara mandiri", score: 0 }
            ]),
            exp: "Kecerdasan Interpersonal (Multiple Intelligences Gardner) ditunjukkan oleh kemampuan memahami, berkomunikasi, dan bekerja sama dengan orang lain secara efektif.",
            cat: "Pedagogik & Ilmu Pendidikan"
        },
        {
            type: "BINARY",
            q: "Strategi pemberian 'Umpan Balik Konstruktif' (Constructive Feedback) yang efektif bagi siswa SMP adalah...",
            ans: "Disampaikan secara spesifik, tepat waktu, berfokus pada proses/tugas (bukan pribadi), serta memberikan arahan perbaikan",
            opts: cleanAndValidateOptions([
                { text: "Disampaikan secara spesifik, tepat waktu, berfokus pada proses/tugas (bukan pribadi), serta memberikan arahan perbaikan", score: 1 },
                { text: "Memberikan kritikan umum di depan seluruh siswa kelas agar siswa merasa malu", score: 0 },
                { text: "Menunda pembagian hasil ujian hingga akhir tahun ajaran", score: 0 },
                { text: "Hanya memberikan pujian setinggi langit tanpa menunjukkan kekeliruan konsep", score: 0 },
                { text: "Mengembalikan berkas tugas tanpa ada coretan atau komentar apapun", score: 0 }
            ]),
            exp: "Umpan balik yang efektif harus informative dan deskriptif (*feedback for learning*), memandu murid memperbaiki strategi belajar tanpa menjatuhkan harga diri.",
            cat: "Pedagogik & Ilmu Pendidikan"
        },
        {
            type: "BINARY",
            q: "Teknik Pembelajaran 'Flipped Classroom' (Kelas Terbalik) diterapkan oleh Guru SMP dengan cara...",
            ans: "Siswa mempelajari materi dasar di rumah melalui video/bacaan sebelum kelas, lalu waktu kelas digunakan untuk diskusi dan eksplorasi mendalam",
            opts: cleanAndValidateOptions([
                { text: "Siswa mempelajari materi dasar di rumah melalui video/bacaan sebelum kelas, lalu waktu kelas digunakan untuk diskusi dan eksplorasi mendalam", score: 1 },
                { text: "Guru mengajar dari rumah dan siswa tetap berada di ruang kelas sekolah", score: 0 },
                { text: "Siswa mengerjakan ujian di sekolah dan mempelajari kunci jawaban saat libur", score: 0 },
                { text: "Seluruh kegiatan mengajar digantikan oleh penayangan film dokumenter di kelas", score: 0 },
                { text: "Siswa membalik urutan bab dari bab terakhir menuju bab pertama", score: 0 }
            ]),
            exp: "Flipped Classroom membalik tradisi: transfer pengetahuan (ceramah/bacaan) dilakukan mandiri di rumah, sementara kelas dioptimalkan untuk aktivitas interaktif (HOTS/diskusi).",
            cat: "Pedagogik & Ilmu Pendidikan"
        },
        {
            type: "BINARY",
            q: "Kemampuan guru SMP dalam memformulasikan Pertanyaan Pemantik (Essential Questions) bertujuan untuk...",
            ans: "Memantik rasa ingin tahu, memicu pemikiran kritis, dan mengarahkan siswa pada pemahaman esensial",
            opts: cleanAndValidateOptions([
                { text: "Memantik rasa ingin tahu, memicu pemikiran kritis, dan mengarahkan siswa pada pemahaman esensial", score: 1 },
                { text: "Menguji daya ingat siswa terhadap angka-angka tahun sejarah secara mendadak", score: 0 },
                { text: "Menjelaskan seluruh materi pelajaran tanpa memberi kesempatan siswa menjawab", score: 0 },
                { text: "Memilih siswa pintar untuk diberi hadiah di depan kelas", score: 0 },
                { text: "Menyulitkan siswa sehingga tidak ada yang bisa menjawab pertanyaan", score: 0 }
            ]),
            exp: "Pertanyaan Pemantik bersifat open-ended, menggugah rasa ingin tahu (*inquiry*), dan memandu inquiry kontekstual peserta didik.",
            cat: "Pedagogik & Ilmu Pendidikan"
        },
        {
            type: "BINARY",
            q: "Dalam mengelola dinamika konflik antar kelompok siswa SMP di kelas, pendekatan yang paling beretika dan edukatif adalah...",
            ans: "Memfasilitasi dialog mediasi yang membimbing siswa mengidentifikasi masalah dan menemukan solusi bersama (restoratif)",
            opts: cleanAndValidateOptions([
                { text: "Memfasilitasi dialog mediasi yang membimbing siswa mengidentifikasi masalah dan menemukan solusi bersama (restoratif)", score: 1 },
                { text: "Memberikan skorsing langsung kepada seluruh anggota kelompok tanpa konfirmasi", score: 0 },
                { text: "Memihak pada kelompok siswa yang memiliki nilai akademik lebih tinggi", score: 0 },
                { text: "Mengabaikan konflik dan menganggap hal itu wajar dalam kenakalan remaja", score: 0 },
                { text: "Mempermalukan kedua kelompok saat upacara bendera hari Senin", score: 0 }
            ]),
            exp: "Pendekatan Disiplin Restoratif (*Restorative Justice*) mendidik siswa bertanggung jawab atas tindakannya dan memulihkan hubungan melalui dialog bermakna.",
            cat: "Pedagogik & Ilmu Pendidikan"
        },
        {
            type: "BINARY",
            q: "Teori Humanisme dalam pendidikan (Abraham Maslow, Carl Rogers) menekankan pentingnya pemenuhan kebutuhan dasar siswa sebelum pembelajaran efektif dapat terjadi. Kebutuhan dasar paling awal menurut Maslow adalah...",
            ans: "Kebutuhan Fisiologis (makan, minum, rasa aman dasar)",
            opts: cleanAndValidateOptions([
                { text: "Kebutuhan Fisiologis (makan, minum, rasa aman dasar)", score: 1 },
                { text: "Kebutuhan Aktualisasi Diri", score: 0 },
                { text: "Kebutuhan Penghargaan (Esteem Needs)", score: 0 },
                { text: "Kebutuhan Rasa Memiliki dan Kasih Sayang", score: 0 },
                { text: "Kebutuhan Estetika dan Keindahan", score: 0 }
            ]),
            exp: "Hirarki Maslow menempatkan Kebutuhan Fisiologis (makan, istirahat, fisik) di dasar piramida, diikuti rasa aman, kasih sayang, penghargaan, dan puncak aktualisasi diri.",
            cat: "Pedagogik & Ilmu Pendidikan"
        },
        {
            type: "BINARY",
            q: "Prinsip Aksesibilitas dalam Pembelajaran Inklusif di SMP mewajibkan guru untuk...",
            ans: "Menghilangkan hambatan fisik dan non-fisik agar semua siswa dapat mengakses bahan dan pengalaman belajar",
            opts: cleanAndValidateOptions([
                { text: "Menghilangkan hambatan fisik dan non-fisik agar semua siswa dapat mengakses bahan dan pengalaman belajar", score: 1 },
                { text: "Menyediakan satu bentuk tes tertulis yang dicetak dengan ukuran huruf sangat kecil", score: 0 },
                { text: "Membatasi penggunaan alat bantu pendengaran di ruang laboratorium", score: 0 },
                { text: "Melarang siswa disabilitas mengikuti kegiatan ekstrakurikuler sekolah", score: 0 },
                { text: "Menyarankan siswa berkebutuhan khusus untuk belajar di rumah saja", score: 0 }
            ]),
            exp: "Aksesibilitas berarti menjamin lingkungan fisik, media, materi, dan metode belajar dapat diakses dan dimanfaatkan oleh seluruh siswa tanpa terkecuali.",
            cat: "Pedagogik & Ilmu Pendidikan"
        },
        {
            type: "BINARY",
            q: "Instrumen 'Lembar Observasi Perilaku' dalam asesmen pedagogis tepat digunakan oleh guru SMP untuk mengukur domain...",
            ans: "Sikap Afektif dan Keterampilan Sosial",
            opts: cleanAndValidateOptions([
                { text: "Sikap Afektif dan Keterampilan Sosial", score: 1 },
                { text: "Tingkat Penguasaan Rumus Matematika", score: 0 },
                { text: "Kecepatan Membaca Teks Bahasa Asing", score: 0 },
                { text: "Kapasitas Memori Daya Ingat Siswa", score: 0 },
                { text: "Tingkat Akurasi Hasil Perhitungan Fisika", score: 0 }
            ]),
            exp: "Observasi merupakan teknik penilaian non-tes yang sangat efektif untuk merekam perkembangan domain afektif (sikap, karakter, sosial).",
            cat: "Pedagogik & Ilmu Pendidikan"
        },
        {
            type: "BINARY",
            q: "Konsep 'Metakognisi' pada siswa SMP dapat ditingkatkan melalui pembiasaan...",
            ans: "Meminta siswa melakukan self-reflection (refleksi diri) tentang strategi belajar mana yang paling efektif bagi mereka",
            opts: cleanAndValidateOptions([
                { text: "Meminta siswa melakukan self-reflection (refleksi diri) tentang strategi belajar mana yang paling efektif bagi mereka", score: 1 },
                { text: "Mengharuskan siswa menghafal isi buku teks tanpa bertanya", score: 0 },
                { text: "Memberikan soal-soal ulangan yang sama persis setiap minggu", score: 0 },
                { text: "Melarang siswa berdiskusi dengan teman sekelas", score: 0 },
                { text: "Mewajibkan siswa menyalin catatan papan tulis ke dalam buku", score: 0 }
            ]),
            exp: "Metakognisi mencakup kesadaran dan kontrol atas proses berpikir sendiri. Refleksi diri melatih murid mengevaluasi cara belajarnya.",
            cat: "Pedagogik & Ilmu Pendidikan"
        },
        {
            type: "BINARY",
            q: "Dalam menyusun Modul Ajar, penetapan 'Tujuan Pembelajaran' (TP) yang baik harus memenuhi kriteria kognitif yang memuat unsur...",
            ans: "Audience, Behavior, Condition, dan Degree (ABCD)",
            opts: cleanAndValidateOptions([
                { text: "Audience, Behavior, Condition, dan Degree (ABCD)", score: 1 },
                { text: "Action, Budget, Control, dan Development", score: 0 },
                { text: "Analysis, Brainstorming, Concept, dan Design", score: 0 },
                { text: "Assessment, Behavior, Class, dan Duration", score: 0 },
                { text: "Attitude, Basic, Communication, dan Data", score: 0 }
            ]),
            exp: "Rumusan TP yang ideal mencakup ABCD: Audience (peserta didik), Behavior (perilaku/kompetensi), Condition (kondisi/aktivitas), Degree (tingkat keberhasilan).",
            cat: "Pedagogik & Ilmu Pendidikan"
        },
        {
            type: "BINARY",
            q: "Seorang Guru SMP yang menerapkan 'Pembelajaran Berbasis Riset' (Inquiry-Based Learning) berperan sebagai...",
            ans: "Fasilitator dan pembimbing yang mengarahkan proses investigasi mandiri siswa",
            opts: cleanAndValidateOptions([
                { text: "Fasilitator dan pembimbing yang mengarahkan proses investigasi mandiri siswa", score: 1 },
                { text: "Sumber tunggal kebenaran yang mendiktekan semua jawaban", score: 0 },
                { text: "Penonton pasif yang tidak terlibat dalam aktivitas kelas", score: 0 },
                { text: "Penguji yang hanya bertugas memberikan sanksi atas kesalahan", score: 0 },
                { text: "Penyedia kunci jawaban langsung di awal praktikum", score: 0 }
            ]),
            exp: "Inquiry Learning berpusat pada penemuan siswa melalui pertanyaan dan investigasi, di mana guru bertindak sebagai perancang dan fasilitator.",
            cat: "Pedagogik & Ilmu Pendidikan"
        },
        {
            type: "BINARY",
            q: "Indikator tercapainya suasana kelas yang 'Psikologis Aman' (Psychological Safety) di SMP adalah...",
            ans: "Siswa berani mengajukan pertanyaan, mengakui ketidakpahaman, dan berpendapat tanpa takut dimarah atau diejek",
            opts: cleanAndValidateOptions([
                { text: "Siswa berani mengajukan pertanyaan, mengakui ketidakpahaman, dan berpendapat tanpa takut dimarah atau diejek", score: 1 },
                { text: "Seluruh siswa hening total karena takut pada ketegasan guru", score: 0 },
                { text: "Siswa hanya menjawab jika namanya dipanggil oleh guru", score: 0 },
                { text: "Tidak pernah ada perbedaan pendapat di antara anggota kelas", score: 0 },
                { text: "Siswa selalu mengiyakan penjelasan guru walau belum paham", score: 0 }
            ]),
            exp: "Keamanan Psikologis mendorong iklim belajar terbuka di mana risiko intelektual (bertanya, salah, mencoba) diterima sebagai bagian dari proses belajar.",
            cat: "Pedagogik & Ilmu Pendidikan"
        },

        // ==========================================
        // SEKSI 3: Teori Dasar Keilmuan SMP (Bahasa, Matematika, IPA, IPS, PPKn) (Soal 81 - 120)
        // ==========================================
        {
            type: "BINARY",
            q: "<strong>KEILMUAN BAHASA INDONESIA:</strong><br>Perhatikan teks berikut:<br><em>'Pemanasan global memicu pencairan es di kutub secara masif. Akibatnya, volume air laut meningkat dan mengancam tenggelamnya wilayah pesisir rendah.'</em><br>Teks di atas tergolong dalam jenis teks...",
            ans: "Eksplanasi Kebencanaan/Alam",
            opts: cleanAndValidateOptions([
                { text: "Eksplanasi Kebencanaan/Alam", score: 1 },
                { text: "Narasi Rekon Sejarah", score: 0 },
                { text: "Deskripsi Tempat Wisata", score: 0 },
                { text: "Prosedur Kompleks", score: 0 },
                { text: "Negosiasi Bisnis", score: 0 }
            ]),
            exp: "Teks Eksplanasi menjelaskan proses terjadinya suatu fenomena alam/sosial berdasarkan kausalitas (sebab-akibat).",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN MATEMATIKA:</strong><br>Penyelesaian dari persamaan linear satu variabel \\( 3(x - 2) = 2x + 9 \\) adalah...",
            ans: "\\( x = 15 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( x = 15 \\)", score: 1 },
                { text: "\\( x = 3 \\)", score: 0 },
                { text: "\\( x = 7 \\)", score: 0 },
                { text: "\\( x = 11 \\)", score: 0 },
                { text: "\\( x = 5 \\)", score: 0 }
            ]),
            exp: "\\( 3(x - 2) = 2x + 9 \\rightarrow 3x - 6 = 2x + 9 \\rightarrow 3x - 2x = 9 + 6 \\rightarrow x = 15 \\).",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN IPA (FISIKA):</strong><br>Sebuah benda bermassa \\( 4 \\text{ kg} \\) ditarik dengan gaya \\( 20 \\text{ N} \\) di atas lantai licin. Percepatan yang dialami benda tersebut sesuai Hukum II Newton adalah...",
            ans: "\\( 5 \\text{ m/s}^2 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 5 \\text{ m/s}^2 \\)", score: 1 },
                { text: "\\( 80 \\text{ m/s}^2 \\)", score: 0 },
                { text: "\\( 0,2 \\text{ m/s}^2 \\)", score: 0 },
                { text: "\\( 16 \\text{ m/s}^2 \\)", score: 0 },
                { text: "\\( 24 \\text{ m/s}^2 \\)", score: 0 }
            ]),
            exp: "Hukum II Newton: \\( F = m \\cdot a \\rightarrow a = \\frac{F}{m} = \\frac{20}{4} = 5 \\text{ m/s}^2 \\).",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN IPA (BIOLOGI):</strong><br>Organel sel yang berfungsi sebagai tempat terjadinya respirasi seluler untuk menghasilkan energi (ATP) adalah...",
            ans: "Mitokondria",
            opts: cleanAndValidateOptions([
                { text: "Mitokondria", score: 1 },
                { text: "Ribosom", score: 0 },
                { text: "Lisosom", score: 0 },
                { text: "Badan Golgi", score: 0 },
                { text: "Retikulum Endoplasma", score: 0 }
            ]),
            exp: "Mitokondria dijuluki 'powerhouse of cell' karena berperan memproduksi ATP melalui respirasi aerobik.",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN IPS (EKONOMI):</strong><br>Hukum Penawaran menyatakan bahwa apabila harga suatu barang naik, maka...",
            ans: "Jumlah barang yang ditawarkan oleh produsen akan bertambah",
            opts: cleanAndValidateOptions([
                { text: "Jumlah barang yang ditawarkan oleh produsen akan bertambah", score: 1 },
                { text: "Jumlah barang yang diminta oleh konsumen akan bertambah", score: 0 },
                { text: "Jumlah barang yang ditawarkan oleh produsen akan berkurang", score: 0 },
                { text: "Penawaran barang tetap tidak berubah", score: 0 },
                { text: "Harga keseimbangan pasar akan langsung turun", score: 0 }
            ]),
            exp: "Hukum Penawaran (ceteris paribus): Hubungan berbanding lurus antara harga dan kuantitas barang yang ditawarkan (jika harga naik, penawaran naik).",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN PPKN:</strong><br>Tata urutan Peraturan Perundang-undangan di Indonesia menurut UU No. 12 Tahun 2011 (jo UU No. 13 Tahun 2022) menempatkan posisi tertinggi pada...",
            ans: "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945",
            opts: cleanAndValidateOptions([
                { text: "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945", score: 1 },
                { text: "Ketetapan Majelis Permusyawaratan Rakyat (TAP MPR)", score: 0 },
                { text: "Peraturan Pemerintah (PP)", score: 0 },
                { text: "Peraturan Presiden (Perpres)", score: 0 },
                { text: "Undang-Undang / Peraturan Pemerintah Pengganti UU", score: 0 }
            ]),
            exp: "Hierarki hukum Indonesia: 1) UUD 1945, 2) TAP MPR, 3) UU/Perppu, 4) PP, 5) Perpres, 6) Perda Provinsi, 7) Perda Kabupaten/Kota.",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN BAHASA INDONESIA:</strong><br>Kalimat yang memuat konjungsi kausalitas yang benar di bawah ini adalah...",
            ans: "Banjir menggenangi pemukiman karena saluran air tersumbat sampah.",
            opts: cleanAndValidateOptions([
                { text: "Banjir menggenangi pemukiman karena saluran air tersumbat sampah.", score: 1 },
                { text: "Adik belajar membaca lalu menggambar bunga di buku.", score: 0 },
                { text: "Meskipun hujan deras, ibu tetap berangkat ke pasar.", score: 0 },
                { text: "Ayah membaca koran sedangkan ibu memasak di dapur.", score: 0 },
                { text: "Siswa berbaris rapi sebelum masuk ke dalam laboratorium.", score: 0 }
            ]),
            exp: "Konjungsi kausalitas menyatakan hubungan sebab-akibat (contoh: *karena, sebab, oleh karena itu*).",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN MATEMATIKA:</strong><br>Diketahui rumus fungsi \\( f(x) = 4x - 7 \\). Nilai dari \\( f(-3) \\) adalah...",
            ans: "-19",
            opts: cleanAndValidateOptions([
                { text: "-19", score: 1 },
                { text: "-5", score: 0 },
                { text: "5", score: 0 },
                { text: "19", score: 0 },
                { text: "-12", score: 0 }
            ]),
            exp: "\\( f(-3) = 4(-3) - 7 = -12 - 7 = -19 \\).",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN IPA (KIMIA):</strong><br>Zat dengan derajat keasaman (pH) bernilai 2 tergolong ke dalam larutan...",
            ans: "Asam Kuat",
            opts: cleanAndValidateOptions([
                { text: "Asam Kuat", score: 1 },
                { text: "Basa Lemah", score: 0 },
                { text: "Netral", score: 0 },
                { text: "Basa Kuat", score: 0 },
                { text: "Garam Netral", score: 0 }
            ]),
            exp: "Skala pH < 7 adalah asam. Semakin mendekati 0 (pH 1-3), larutan bersifat Asam Kuat.",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN IPA (BIOLOGI):</strong><br>Proses pembelahan sel yang menghasilkan 4 sel anakan dengan jumlah kromosom separuh dari sel induk (haploid) dinamakan...",
            ans: "Meiosis",
            opts: cleanAndValidateOptions([
                { text: "Meiosis", score: 1 },
                { text: "Mitosis", score: 0 },
                { text: "Amitosis", score: 0 },
                { text: "Interfase", score: 0 },
                { text: "Cytokinesis", score: 0 }
            ]),
            exp: "Meiosis terjadi pada sel kelamin (gamet) menghasilkan 4 sel anak haploid (n), sedangkan Mitosis menghasilkan 2 sel anak diploid (2n).",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN IPS (SEJARAH):</strong><br>Peristiwa Rengasdengklok yang terjadi pada tanggal 16 Agustus 1945 dipicu oleh ikhtiar pemuda untuk...",
            ans: "Desakan agar Soekarno-Hatta segera memproklamasikan kemerdekaan tanpa pengaruh Jepang",
            opts: cleanAndValidateOptions([
                { text: "Desakan agar Soekarno-Hatta segera memproklamasikan kemerdekaan tanpa pengaruh Jepang", score: 1 },
                { text: "Mengamankan dokumen naskah teks Pancasila dari serbuan sekutu", score: 0 },
                { text: "Menghindari pertempuran fisik melawan tentara NICA di Jakarta", score: 0 },
                { text: "Membentuk kabinet kementerian pertama Republik Indonesia", score: 0 },
                { text: "Menunggu keputusan resmi dari Panitia Persiapan Kemerdekaan", score: 0 }
            ]),
            exp: "Peristiwa Rengasdengklok bertujuan menjauhkan Soekarno dan Hatta dari tekanan Jepang agar kemerdekaan murni diproklamasikan atas kekuatan bangsa sendiri.",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN PPKN:</strong><br>Sistem Pembagian Kekuasaan Negara menurut Trias Politica yang diterapkan di Indonesia menempatkan Dewan Perwakilan Rakyat (DPR) pada ranah...",
            ans: "Legislatif",
            opts: cleanAndValidateOptions([
                { text: "Legislatif", score: 1 },
                { text: "Eksekutif", score: 0 },
                { text: "Yudikatif", score: 0 },
                { text: "Inspektif", score: 0 },
                { text: "Konstitutif", score: 0 }
            ]),
            exp: "DPR memegang kekuasaan Legislatif (membuat undang-undang), Presiden memegang Eksekutif, dan MA/MK memegang Yudikatif.",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN BAHASA INDONESIA:</strong><br>Istilah 'Resensi' dalam karya literasi merujuk pada...",
            ans: "Timbangan atau ulasan kritis mengenai kelebihan dan kekurangan suatu buku/karya",
            opts: cleanAndValidateOptions([
                { text: "Timbangan atau ulasan kritis mengenai kelebihan dan kekurangan suatu buku/karya", score: 1 },
                { text: "Naskah drama panggung yang siap dipentaskan", score: 0 },
                { text: "Rangkuman bab yang disalin ulang secara harfiah", score: 0 },
                { text: "Karangan fiksi pendek berdasarkan pengalaman pribadi", score: 0 },
                { text: "Kumpulan puisi kuno yang bersajak a-b-a-b", score: 0 }
            ]),
            exp: "Resensi adalah tulisan evaluatif yang mengulas identitas, ringkasan, serta analisis kelebihan/kekurangan sebuah karya.",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN MATEMATIKA:</strong><br>Sebuah segitiga siku-siku memiliki panjang alas \\( 9 \\text{ cm} \\) dan sisi miring (hipotenusa) \\( 15 \\text{ cm} \\). Tinggi segitiga tersebut berdasarkan Teorema Pythagoras adalah...",
            ans: "\\( 12 \\text{ cm} \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 12 \\text{ cm} \\)", score: 1 },
                { text: "\\( 6 \\text{ cm} \\)", score: 0 },
                { text: "\\( 10 \\text{ cm} \\)", score: 0 },
                { text: "\\( 18 \\text{ cm} \\)", score: 0 },
                { text: "\\( 14 \\text{ cm} \\)", score: 0 }
            ]),
            exp: "Pythagoras: \\( c^2 = a^2 + b^2 \\rightarrow b = \\sqrt{15^2 - 9^2} = \\sqrt{225 - 81} = \\sqrt{144} = 12 \\text{ cm} \\).",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN IPA (FISIKA):</strong><br>Peristiwa perubahan gelombang bunyi yang terdengar semakin tinggi frekuensinya ketika sumber bunyi bergerak mendekati pengamat dinamakan...",
            ans: "Efek Doppler",
            opts: cleanAndValidateOptions([
                { text: "Efek Doppler", score: 1 },
                { text: "Efek Fotolistrik", score: 0 },
                { text: "Resonansi Bunyi", score: 0 },
                { text: "Interferensi Gelombang", score: 0 },
                { text: "Diffraksi Cahaya", score: 0 }
            ]),
            exp: "Efek Doppler menjelaskan perubahan frekuensi gelombang yang diterima pendengar akibat gerak relatif antara sumber bunyi dan pendengar.",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN IPA (BIOLOGI):</strong><br>Hormon tumbuhan yang berperan merangsang pemanjangan sel di ujung pucuk batang dan memicu dominansi apikal adalah...",
            ans: "Auksin",
            opts: cleanAndValidateOptions([
                { text: "Auksin", score: 1 },
                { text: "Sitokinin", score: 0 },
                { text: "Giberelin", score: 0 },
                { text: "Gas Etilen", score: 0 },
                { text: "Asam Absisat", score: 0 }
            ]),
            exp: "Auksin diproduksi di meristem apikal (ujung tunas) memicu pemanjangan sel dan menghambat pertumbuhan tunas samping (dominansi apikal).",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN IPS (GEOGRAFI):</strong><br>Batasi zona laut teritorial suatu negara berjarak...",
            ans: "12 mil laut ditarik dari garis pangkal pulau terluar",
            opts: cleanAndValidateOptions([
                { text: "12 mil laut ditarik dari garis pangkal pulau terluar", score: 1 },
                { text: "200 mil laut (Zona Ekonomi Eksklusif)", score: 0 },
                { text: "24 mil laut (Zona Tambahan)", score: 0 },
                { text: "350 mil laut (Landas Kontinen)", score: 0 },
                { text: "50 mil laut dari garis pantai pasang surut", score: 0 }
            ]),
            exp: "Laut Teritorial adalah wilayah kedaulatan laut sejauh 12 mil laut dari garis pangkal lurus daratan pulau terluar.",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN PPKN:</strong><br>Prinsip otonomi daerah yang seluas-luasnya di Indonesia diamanatkan untuk...",
            ans: "Meningkatkan kesejahteraan masyarakat, pelayanan publik, dan daya saing daerah",
            opts: cleanAndValidateOptions([
                { text: "Meningkatkan kesejahteraan masyarakat, pelayanan publik, dan daya saing daerah", score: 1 },
                { text: "Membentuk negara-negara bagian terpisah dari NKRI", score: 0 },
                { text: "Menghapuskan kewenangan pemerintah pusat dalam urusan pertahanan", score: 0 },
                { text: "Menghentikan seluruh setoran pajak daerah ke kas pusat", score: 0 },
                { text: "Mewajibkan kepala daerah membuat mata uang sendiri", score: 0 }
            ]),
            exp: "Otonomi daerah bertujuan mendekatkan pelayanan publik serta mengoptimalkan potensi daerah demi kesejahteraan warga dalam bingkai NKRI.",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN BAHASA INDONESIA:</strong><br>Perhatikan kutipan teks puisi berikut:<br><em>'Aku ini binatang jalang<br>Dari kumpulannya yang terbuang'</em><br>Penggunaan kata 'binatang jalang' dalam puisi karya Chairil Anwar tersebut mengandung makna...",
            ans: "Kiasan/Konotatif tentang semangat kebebasan dan pemberontakan",
            opts: cleanAndValidateOptions([
                { text: "Kiasan/Konotatif tentang semangat kebebasan dan pemberontakan", score: 1 },
                { text: "Denotatif tentang hewan liar di hutan belantara", score: 0 },
                { text: "Leksikal mengenai taksonomi fauna terbuang", score: 0 },
                { text: "Sinonim langsung dari hewan ternak", score: 0 },
                { text: "Penyakit kulit yang menular pada manusia", score: 0 }
            ]),
            exp: "Makna konotatif adalah makna kiasan/tambahan yang tidak merujuk pada arti harfiah kamus.",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN MATEMATIKA:</strong><br>Diberikan data nilai matematika siswa: 6, 7, 8, 5, 9, 7, 8, 8, 6. Median dari data tersebut adalah...",
            ans: "7",
            opts: cleanAndValidateOptions([
                { text: "7", score: 1 },
                { text: "6,5", score: 0 },
                { text: "8", score: 0 },
                { text: "7,5", score: 0 },
                { text: "6", score: 0 }
            ]),
            exp: "Data diurutkan: 5, 6, 6, 7, 7, 8, 8, 8, 9. Banyak data \\( n = 9 \\) (ganjil). Median adalah data ke-5 yaitu 7.",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN IPA (KIMIA):</strong><br>Contoh perubahan kimia yang ditandai dengan terbentuknya zat baru adalah...",
            ans: "Besi berkarat akibat bereaksi dengan oksigen dan air",
            opts: cleanAndValidateOptions([
                { text: "Besi berkarat akibat bereaksi dengan oksigen dan air", score: 1 },
                { text: "Es batu mencair menjadi air cair", score: 0 },
                { text: "Gula dilarutkan ke dalam cangkir teh panas", score: 0 },
                { text: "Kain dipotong-potong menjadi seragam sekolah", score: 0 },
                { text: "Lilin meleleh saat dipanaskan", score: 0 }
            ]),
            exp: "Perubahan kimia menghasilkan materi zat baru yang irreversible (korosi besi menghasilkan \\( \\text{Fe}_2\\text{O}_3\\cdot x\\text{H}_2\\text{O} \\)).",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN IPA (BIOLOGI):</strong><br>Enzim ptialin (amilase) yang terdapat dalam ludah di rongga mulut berfungsi memecah...",
            ans: "Amilum (karbohidrat kompleks) menjadi maltosa (disakarida)",
            opts: cleanAndValidateOptions([
                { text: "Amilum (karbohidrat kompleks) menjadi maltosa (disakarida)", score: 1 },
                { text: "Protein menjadi asam amino bebas", score: 0 },
                { text: "Lemak menjadi asam lemak dan gliserol", score: 0 },
                { text: "Maltosa menjadi glukosa murni", score: 0 },
                { text: "Vitamin menjadi mineral mikro", score: 0 }
            ]),
            exp: "Enzim amilase/ptialin menghidrolisis ikatan pati/amilum menjadi gula yang lebih sederhana (maltosa) di mulut.",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN IPS (SOSIOLOGI):</strong><br>Proses peleburan dua budaya atau lebih yang menghasilkan kebudayaan baru dengan menghilangkan ciri khas budaya asli dinamakan...",
            ans: "Asimilasi",
            opts: cleanAndValidateOptions([
                { text: "Asimilasi", score: 1 },
                { text: "Akulturasi", score: 0 },
                { text: "Amalgamasi", score: 0 },
                { text: "Difusi Budaya", score: 0 },
                { text: "Segregasi Sosial", score: 0 }
            ]),
            exp: "Asimilasi = peleburan budaya yang menghasilkan kebudayaan baru tanpa menyisakan budaya asal. Akulturasi = pembauran budaya tanpa menghilangkan ciri budaya lama.",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN PPKN:</strong><br>Hubungan antar instansi dalam menegakkan Keadilan Hukum menurut UUD 1945 menempatkan lembaga yang independen untuk mengawasi perilaku hakim yaitu...",
            ans: "Komisi Yudisial (KY)",
            opts: cleanAndValidateOptions([
                { text: "Komisi Yudisial (KY)", score: 1 },
                { text: "Mahkamah Konstitusi (MK)", score: 0 },
                { text: "Kejaksaan Agung", score: 0 },
                { text: "Kepolisian Negara Republik Indonesia", score: 0 },
                { text: "Komisi Pemberantasan Korupsi (KPK)", score: 0 }
            ]),
            exp: "Komisi Yudisial bersifat mandiri yang berwenang mengusulkan pengangkatan hakim agung dan menjaga kehormatan serta perilaku hakim.",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN BAHASA INDONESIA:</strong><br>Penggunaan tanda baca koma (,) yang tepat terdapat pada kalimat...",
            ans: "Oleh karena itu, kita harus menjaga kelestarian lingkungan sekolah.",
            opts: cleanAndValidateOptions([
                { text: "Oleh karena itu, kita harus menjaga kelestarian lingkungan sekolah.", score: 1 },
                { text: "Saya ingin membeli buku, dan pensil di toko.", score: 0 },
                { text: "Siswa yang rajin belajar, akan lulus ujian.", score: 0 },
                { text: "Ibu membeli: apel, jeruk, dan anggur.", score: 0 },
                { text: "Meskipun hujan deras tetapi, Rudi tetap pergi mengaji.", score: 0 }
            ]),
            exp: "Tanda koma digunakan di belakang kata/ungkapan penghubung antar paragraf/kalimat yang terletak di awal kalimat (seperti *oleh karena itu, jadi, meskipun demikian*).",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN MATEMATIKA:</strong><br>Sebuah himpunan \\( A = \\{x \\mid 2 < x \\le 10, x \\in \\text{bilangan prima}\\} \\). Anggota dari himpunan \\( A \\) adalah...",
            ans: "\\( \\{3, 5, 7\\} \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( \\{3, 5, 7\\} \\)", score: 1 },
                { text: "\\( \\{2, 3, 5, 7, 9\\} \\)", score: 0 },
                { text: "\\( \\{3, 5, 7, 9\\} \\)", score: 0 },
                { text: "\\( \\{2, 3, 5, 7\\} \\)", score: 0 },
                { text: "\\( \\{4, 6, 8, 10\\} \\)", score: 0 }
            ]),
            exp: "Bilangan prima antara 2 dan 10 (2 tidak termasuk karena \\( x > 2 \\), 10 tidak termasuk karena 10 bukan prima): 3, 5, 7.",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN IPA (FISIKA):</strong><br>Transformator step-up berfungsi untuk...",
            ans: "Menaikkan tegangan listrik bolak-balik (AC)",
            opts: cleanAndValidateOptions([
                { text: "Menaikkan tegangan listrik bolak-balik (AC)", score: 1 },
                { text: "Menurunkan tegangan listrik searah (DC)", score: 0 },
                { text: "Mengubah arus AC menjadi arus DC", score: 0 },
                { text: "Menyimpan daya listrik dalam kapasitas besar", score: 0 },
                { text: "Menghilangkan hambatan listrik pada kawat konduktor", score: 0 }
            ]),
            exp: "Trafo Step-Up memiliki jumlah lilitan sekunder lebih banyak daripada primer sehingga berfungsi menaikkan tegangan AC.",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN IPA (BIOLOGI):</strong><br>Penyakit Diabetes Mellitus terjadi akibat gangguan produksi hormon insulin oleh organ...",
            ans: "Pankreas",
            opts: cleanAndValidateOptions([
                { text: "Pankreas", score: 1 },
                { text: "Hati (Hepar)", score: 0 },
                { text: "Ginjal", score: 0 },
                { text: "Kelenjar Tiroid", score: 0 },
                { text: "Kelenjar Adrenal", score: 0 }
            ]),
            exp: "Insulin dihasilkan oleh sel-sel beta pulau Langerhans pada Pankreas untuk menurunkan kadar gula darah.",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN IPS (GEOGRAFI):</strong><br>Fenomena angin Fohn (angin jatuh panas dan kering) di Indonesia contohnya adalah...",
            ans: "Angin Bahorok di Deli Serdang",
            opts: cleanAndValidateOptions([
                { text: "Angin Bahorok di Deli Serdang", score: 1 },
                { text: "Angin Laut di pesisir pantai", score: 0 },
                { text: "Angin Muson Barat", score: 0 },
                { text: "Angin Topan Badai", score: 0 },
                { text: "Angin Lembah pagi hari", score: 0 }
            ]),
            exp: "Angin Fohn terjadi ketika udara menaiki pegunungan, mengembunkan uap air, dan turun di sisi lereng berlawanan menjadi kering dan panas (contoh: Angin Bahorok, Gending, Kumbang).",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN PPKN:</strong><br>Bentuk Pengawasan Masyarakat terhadap Penyelenggaraan Negara yang bebas dari korupsi dijamin dalam prinsip...",
            ans: "Keterbukaan Informasi Publik dan Akuntabilitas",
            opts: cleanAndValidateOptions([
                { text: "Keterbukaan Informasi Publik dan Akuntabilitas", score: 1 },
                { text: "Kerahasiaan Dokumen Anggaran Negara", score: 0 },
                { text: "Sentralisasi Sistem Birokrasi Pusat", score: 0 },
                { text: "Pembatasan Kebebasan Pers Nasional", score: 0 },
                { text: "Penutupan Akses Sidang Pengadilan", score: 0 }
            ]),
            exp: "Transparansi dan Keterbukaan Informasi Publik memungkinkan partisipasi masyarakat mengawasi jalannya pemerintahan (Good Governance).",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN BAHASA INDONESIA:</strong><br>Gaya bahasa yang berlebih-lebihan untuk menekankan suatu kesan dinamakan majas...",
            ans: "Hiperbola",
            opts: cleanAndValidateOptions([
                { text: "Hiperbola", score: 1 },
                { text: "Litotes", score: 0 },
                { text: "Metonimia", score: 0 },
                { text: "Paradoks", score: 0 },
                { text: "Alusio", score: 0 }
            ]),
            exp: "Majas Hiperbola memuat ungkapan membesarkan/berlebihan (contoh: 'Suaranya menggelegar membelah angkasa').",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN MATEMATIKA:</strong><br>Gradien garis yang melalui titik \\( A(2, 3) \\) dan \\( B(6, 11) \\) adalah...",
            ans: "2",
            opts: cleanAndValidateOptions([
                { text: "2", score: 1 },
                { text: "4", score: 0 },
                { text: "½", score: 0 },
                { text: "-2", score: 0 },
                { text: "3", score: 0 }
            ]),
            exp: "Gradien \\( m = \\frac{y_2 - y_1}{x_2 - x_1} = \\frac{11 - 3}{6 - 2} = \\frac{8}{4} = 2 \\).",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN IPA (FISIKA):</strong><br>Hukum Archimedes menyatakan bahwa benda yang dicelupkan sebagian atau seluruhnya ke dalam zat cair akan mengalami...",
            ans: "Gaya ke atas yang besarnya sama dengan berat zat cair yang dipindahkan",
            opts: cleanAndValidateOptions([
                { text: "Gaya ke atas yang besarnya sama dengan berat zat cair yang dipindahkan", score: 1 },
                { text: "Gaya tekan ke bawah yang besarnya sama dengan volume benda", score: 0 },
                { text: "Penurunan massa benda secara drastis sebesar massa jenis air", score: 0 },
                { text: "Peningkatan gravitasi bumi pada zat cair", score: 0 },
                { text: "Perubahan wujud padat menjadi cair seketika", score: 0 }
            ]),
            exp: "Hukum Archimedes: \\( F_a = \\rho \\cdot g \\cdot V_{tercelup} \\), besarnya gaya apung sama dengan berat fluida yang dipindahkan.",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN IPA (BIOLOGI):</strong><br>Komponen ekosistem yang berperan menguraikan bahan organik sisa organisme menjadi anorganik adalah...",
            ans: "Dekomposer (Pengurai)",
            opts: cleanAndValidateOptions([
                { text: "Dekomposer (Pengurai)", score: 1 },
                { text: "Produsen Primer", score: 0 },
                { text: "Konsumen Puncak", score: 0 },
                { text: "Herbivora", score: 0 },
                { text: "Predator Utama", score: 0 }
            ]),
            exp: "Dekomposer (bakteri dan jamur) menguraikan senyawa organik kompleks organisme mati menjadi nutrisi anorganik bagi tanah.",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN IPS (EKONOMI):</strong><br>Bank Sentral di Indonesia yang memiliki wewenang tunggal untuk mencetak dan mengedarkan uang kartal adalah...",
            ans: "Bank Indonesia",
            opts: cleanAndValidateOptions([
                { text: "Bank Indonesia", score: 1 },
                { text: "Bank Mandiri", score: 0 },
                { text: "Bank Rakyat Indonesia (BRI)", score: 0 },
                { text: "Otoritas Jasa Keuangan (OJK)", score: 0 },
                { text: "Lembaga Penjamin Simpanan (LPS)", score: 0 }
            ]),
            exp: "Bank Indonesia sebagai bank sentral memegang hak tunggal (oktroi) untuk mengedarkan Rupiah.",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN PPKN:</strong><br>Jaminan Kebebasan Beragama di Indonesia diatur secara tegas dalam UUD 1945 Pasal...",
            ans: "Pasal 29 Ayat (2)",
            opts: cleanAndValidateOptions([
                { text: "Pasal 29 Ayat (2)", score: 1 },
                { text: "Pasal 30 Ayat (1)", score: 0 },
                { text: "Pasal 31 Ayat (1)", score: 0 },
                { text: "Pasal 27 Ayat (3)", score: 0 },
                { text: "Pasal 33 Ayat (3)", score: 0 }
            ]),
            exp: "Pasal 29 Ayat (2) menyatakan bahwa 'Negara menjamin kemerdekaan tiap-tiap penduduk untuk memeluk agamanya masing-masing dan untuk beribadat menurut agamanya dan meyakininya itu.'",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN BAHASA INDONESIA:</strong><br>Ciri utama Paragraf Induktif adalah...",
            ans: "Kalimat utama (ide pokok) terletak di akhir paragraf",
            opts: cleanAndValidateOptions([
                { text: "Kalimat utama (ide pokok) terletak di akhir paragraf", score: 1 },
                { text: "Kalimat utama terletak di awal paragraf", score: 0 },
                { text: "Kalimat utama menyebar di seluruh paragraf secara implisit", score: 0 },
                { text: "Tidak memiliki gagasan penjelas sama sekali", score: 0 },
                { text: "Seluruh kalimat berstatus sebagai gagasan utama", score: 0 }
            ]),
            exp: "Paragraf Induktif diawali dengan penjelas-penjelas khusus dan diakhiri dengan kesimpulan umum (kalimat utama).",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN MATEMATIKA:</strong><br>Luas permukaan bola yang memiliki jari-jari \\( 7 \\text{ cm} \\) adalah... (gunakan \\( \\pi = \\frac{22}{7} \\))",
            ans: "\\( 616 \\text{ cm}^2 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 616 \\text{ cm}^2 \\)", score: 1 },
                { text: "\\( 154 \\text{ cm}^2 \\)", score: 0 },
                { text: "\\( 1.232 \\text{ cm}^2 \\)", score: 0 },
                { text: "\\( 308 \\text{ cm}^2 \\)", score: 0 },
                { text: "\\( 88 \text{ cm}^2 \\)", score: 0 }
            ]),
            exp: "Luas Permukaan Bola = \\( 4 \\pi r^2 = 4 \\times \\frac{22}{7} \\times 7 \\times 7 = 616 \\text{ cm}^2 \\).",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN IPA (FISIKA):</strong><br>Perhatikan gambar bayangan cermin cekung berikut:<div style='margin: 12px 0; text-align: center;'><svg width='260' height='100' viewBox='0 0 260 100' xmlns='http://www.w3.org/2000/svg'><line x1='10' y1='50' x2='250' y2='50' stroke='#1E293B' stroke-width='2'/><path d='M 210 10 Q 190 50 210 90' fill='none' stroke='#4F46E5' stroke-width='3'/><circle cx='80' cy='50' r='3' fill='#DB2777'/><text x='80' y='65' fill='#831843' font-size='10' font-weight='bold' text-anchor='middle'>R (2F)</text><circle cx='140' cy='50' r='3' fill='#059669'/><text x='140' y='65' fill='#065F46' font-size='10' font-weight='bold' text-anchor='middle'>F</text><line x1='110' y1='50' x2='110' y2='25' stroke='#D97706' stroke-width='3' marker-end='url(#arrow)'/><text x='110' y='20' fill='#78350F' font-size='9' font-weight='bold' text-anchor='middle'>Benda</text></svg></div>Jika benda diletakkan di antara titik fokus (\\( F \\)) dan pusat kelengkapan (\\( R \\)), bayangan yang terbentuk bersifat...",
            ans: "Nyata, terbalik, dan diperbesar",
            opts: cleanAndValidateOptions([
                { text: "Nyata, terbalik, dan diperbesar", score: 1 },
                { text: "Maya, tegak, dan diperbesar", score: 0 },
                { text: "Nyata, terbalik, dan diperkecil", score: 0 },
                { text: "Maya, tegak, dan diperkecil", score: 0 },
                { text: "Nyata, tegak, dan sama besar", score: 0 }
            ]),
            exp: "Benda di Ruang II (antara F dan R/2F) pada cermin cekung menghasilkan bayangan di Ruang III (di belakang R) yang bersifat Nyata, Terbalik, dan Diperbesar.",
            cat: "Teori Dasar Keilmuan SMP"
        },
        {
            type: "BINARY",
            q: "<strong>KEILMUAN PPKN:</strong><br>Sifat Hukum Kodrat yang melandasi Hak Asasi Manusia mengandung arti bahwa HAM bersifat...",
            ans: "Universal dan berlaku tanpa memandang batas suku, bangsa, dan negara",
            opts: cleanAndValidateOptions([
                { text: "Universal dan berlaku tanpa memandang batas suku, bangsa, dan negara", score: 1 },
                { text: "Dapat diperjualbelikan kepada siapapun yang membutuhkan", score: 0 },
                { text: "Hanya berlaku bagi warga negara berpendidikan tinggi", score: 0 },
                { text: "Dapat dicabut sepihak oleh otoritas penguasa lokal", score: 0 },
                { text: "Berlaku khusus untuk jenis kelamin tertentu", score: 0 }
            ]),
            exp: "Prinsip Universalitas HAM berarti hak tersebut melekat pada setiap manusia sejak lahir di manapun ia berada tanpa diskriminasi.",
            cat: "Teori Dasar Keilmuan SMP"
        },

        // ==========================================
        // SEKSI 4: Kode Etik & Etika Profesi Guru (Soal 121 - 150)
        // ==========================================
        {
            type: "BINARY",
            q: "Prinsip Kode Etik Guru Indonesia terkait Hubungan Guru dengan Peserta Didik mewajibkan guru untuk...",
            ans: "Bersikap adil, membimbing, serta menghormati hak dan martabat anak tanpa diskriminasi",
            opts: cleanAndValidateOptions([
                { text: "Bersikap adil, membimbing, serta menghormati hak dan martabat anak tanpa diskriminasi", score: 1 },
                { text: "Memperlakukan murid sebagai konsumen komersial jasa sekolah", score: 0 },
                { text: "Menjalin ikatan bisnis komersial pribadi dengan orang tua murid", score: 0 },
                { text: "Mengutamakan bantuan belajar hanya bagi murid berprestasi tinggi", score: 0 },
                { text: "Mengabaikan masalah emosional murid agar fokus pada nilai tes", score: 0 }
            ]),
            exp: "Kode Etik Guru menegaskan bahwa guru berbakti membimbing peserta didik untuk membentuk manusia Indonesia seutuhnya berjiwa Pancasila.",
            cat: "Kode Etik & Etika Profesi"
        },
        {
            type: "BINARY",
            q: "Sikap etis yang wajib ditunjukkan Guru SMP ketika menerima hadiah berharga dari orang tua murid saat pembagian rapor adalah...",
            ans: "Menolak secara santun dan memberikan pemahaman bahwa pelayanan evaluasi dilakukan secara profesional gratis",
            opts: cleanAndValidateOptions([
                { text: "Menolak secara santun dan memberikan pemahaman bahwa pelayanan evaluasi dilakukan secara profesional gratis", score: 1 },
                { text: "Menerima hadiah tersebut dan langsung memberikan bonus nilai pada rapor", score: 0 },
                { text: "Menerima hadiah tetapi merahasiakannya dari guru lain", score: 0 },
                { text: "Meminta hadiah yang lebih mahal untuk kenaikan kelas berikutnya", score: 0 },
                { text: "Mempermalukan orang tua murid di depan majelis guru", score: 0 }
            ]),
            exp: "Pendidik wajib menjaga integritas dari gratifikasi dan konflik kepentingan guna mempertahankan obyektifitas profesi.",
            cat: "Kode Etik & Etika Profesi"
        },
        {
            type: "BINARY",
            q: "Hubungan Etis Guru dengan Rekan Sejawat di SMP diwujudkan dalam bentuk...",
            ans: "Saling menghormati, bekerja sama, serta saling memotivasi dalam peningkatan kompetensi profesi",
            opts: cleanAndValidateOptions([
                { text: "Saling menghormati, bekerja sama, serta saling memotivasi dalam peningkatan kompetensi profesi", score: 1 },
                { text: "Membocorkan kelemahan mengajar rekan sejawat kepada peserta didik", score: 0 },
                { text: "Saling bersaing tidak sehat untuk perebutan jam mengajar", score: 0 },
                { text: "Mengisolasi guru baru agar tidak berkembang di sekolah", score: 0 },
                { text: "Saling menyalahkan apabila sekolah mendapat predikat akreditasi rendah", score: 0 }
            ]),
            exp: "Guru memelihara hubungan seprofesi, semangat kekeluargaan, dan kesetiakawanan sosial sesama pendidik.",
            cat: "Kode Etik & Etika Profesi"
        },
        {
            type: "BINARY",
            q: "Apabila Guru SMP mengetahui terjadinya indikasi perundungan (bullying) fisik atau psikis di lingkungan sekolah, sikap profesional yang harus dilakukan adalah...",
            ans: "Melaporkan dan berkoordinasi dengan TPPK serta Kepala Sekolah untuk penanganan sesuai prosedur penanganan kekerasan",
            opts: cleanAndValidateOptions([
                { text: "Melaporkan dan berkoordinasi dengan TPPK serta Kepala Sekolah untuk penanganan sesuai prosedur penanganan kekerasan", score: 1 },
                { text: "Mengabaikannya karena menganggap sebagai gurauan biasa khas remaja", score: 0 },
                { text: "Merekam kejadian dan mengunggahnya ke akun sosial media pribadi demi konten", score: 0 },
                { text: "Menyuruh kedua belah pihak bertengkar sampai selesai tanpa melerai", score: 0 },
                { text: "Mengeluarkaan pelaku perundungan secara sepihak tanpa klarifikasi", score: 0 }
            ]),
            exp: "Sesuai regulasi PPKSP dan Kode Etik, guru berkewajiban aktif melindungi peserta didik dari tindak kekerasan melalui mekanisme resmi TPPK sekolah.",
            cat: "Kode Etik & Etika Profesi"
        },
        {
            type: "BINARY",
            q: "Sikap Etis Pendidik dalam memanfaatkan media sosial adalah...",
            ans: "Menjaga keadaban digital, privasi murid, serta nama baik korps dan profesi guru",
            opts: cleanAndValidateOptions([
                { text: "Menjaga keadaban digital, privasi murid, serta nama baik korps dan profesi guru", score: 1 },
                { text: "Bebas mengunggah foto nilai jelek murid untuk lelucon di internet", score: 0 },
                { text: "Menggunakan grup percakapan sekolah untuk kampanye politik praktis", score: 0 },
                { text: "Menyebarkan informasi yang belum terverifikasi keasliannya (hoaks)", score: 0 },
                { text: "Mengritik rekan kerja secara pribadi menggunakan kata-kata kasar di ruang publik", score: 0 }
            ]),
            exp: "Etika bermedia sosial mengharuskan guru menjadi contoh teladan (*role model*) keadaban digital dan menjaga privasi data peserta didik.",
            cat: "Kode Etik & Etika Profesi"
        },
        {
            type: "BINARY",
            q: "Prinsip 'Kerahasiaan Data Murid' wajib dipegang teguh oleh Guru SMP, kecuali untuk keperluan...",
            ans: "Proses hukum perlindungan anak atau penanganan medis/psikologis resmi",
            opts: cleanAndValidateOptions([
                { text: "Proses hukum perlindungan anak atau penanganan medis/psikologis resmi", score: 1 },
                { text: "Bahan obrolan santai di warung kopi luar sekolah", score: 0 },
                { text: "Promosi produk les bimbingan belajar swasta", score: 0 },
                { text: "Menjawab pertanyaan warga umum tanpa izin", score: 0 },
                { text: "Konten hiburan video pendek di akun pribadi guru", score: 0 }
            ]),
            exp: "Kerahasiaan latar belakang dan rekaman murid merupakan amanat etis yang hanya boleh dibuka untuk kepentingan hukum dan perlindungan terbaik bagi anak.",
            cat: "Kode Etik & Etika Profesi"
        },
        {
            type: "BINARY",
            q: "Tindakan Guru SMP yang mencerminkan Kepatuhan Etis terhadap Tugas Jabatan saat berhalangan hadir mengajar adalah...",
            ans: "Mengonfirmasi kepada Kepala Sekolah dan menyiapkan lembar tugas/modul ajar untuk guru piket",
            opts: cleanAndValidateOptions([
                { text: "Mengonfirmasi kepada Kepala Sekolah dan menyiapkan lembar tugas/modul ajar untuk guru piket", score: 1 },
                { text: "Membiarkan kelas kosong tanpa ada tugas atau pemberitahuan", score: 0 },
                { text: "Menyuruh siswa pulang lebih awal tanpa izin piket", score: 0 },
                { text: "Meminta ketua kelas mengajarkan materi baru di depan kelas", score: 0 },
                { text: "Memalsukan tanda tangan daftar hadir pengajar", score: 0 }
            ]),
            exp: "Tanggung jawab profesional menuntut guru memastikan hak belajar peserta didik tetap terpenuhi meskipun guru bersangkutan berhalangan hadir.",
            cat: "Kode Etik & Etika Profesi"
        },
        {
            type: "BINARY",
            q: "Manakah tindakan di bawah ini yang tergolong pelanggaran berat Etika Profesi Guru?",
            ans: "Melakukan kekerasan seksual, pelecehan, atau eksploitasi terhadap peserta didik",
            opts: cleanAndValidateOptions([
                { text: "Melakukan kekerasan seksual, pelecehan, atau eksploitasi terhadap peserta didik", score: 1 },
                { text: "Melakukan perbaikan RPP berdasarkan umpan balik pengawas", score: 0 },
                { text: "Mengikuti seminar pengembangan metode pembelajaran inovatif", score: 0 },
                { text: "Menyampaikan perbedaan pendapat dalam rapat dewan guru secara santun", score: 0 },
                { text: "Menggunakan media pembelajaran buatan sendiri dari bahan bekas", score: 0 }
            ]),
            exp: "Segala bentuk kejahatan seksual, kekerasan fisik/psikis terhadap anak didik merupakan kejahatan berat dan pelanggaran fatal kode etik profesi.",
            cat: "Kode Etik & Etika Profesi"
        },
        {
            type: "BINARY",
            q: "Tanggung Jawab Etis Guru SMP dalam berhubungan dengan Orang Tua/Wali Murid dicerminkan melalui...",
            ans: "Komunikasi dua arah yang transparan dan kolaboratif demi kemajuan peserta didik",
            opts: cleanAndValidateOptions([
                { text: "Komunikasi dua arah yang transparan dan kolaboratif demi kemajuan peserta didik", score: 1 },
                { text: "Menimpakan seluruh kesalahan kegagalan murid kepada orang tua", score: 0 },
                { text: "Menolak bertemu orang tua murid yang ingin berkonsultasi", score: 0 },
                { text: "Membatasi komunikasi hanya jika ada tagihan biaya pembayaran", score: 0 },
                { text: "Mengkritik kepribadian orang tua murid di depan umum", score: 0 }
            ]),
            exp: "Hubungan guru dengan orang tua didasari kemitraan yang saling menghormati untuk memantau dan memfasilitasi tumbuh kembang murid.",
            cat: "Kode Etik & Etika Profesi"
        },
        {
            type: "BINARY",
            q: "Sikap etis yang harus ditunjukkan Guru SMP ketika ada siswa yang memiliki kebiasaan belajar lambat (slow learner) adalah...",
            ans: "Sabar memberikan pendampingan dengan pendekatan berdiferensiasi tanpa melabeli secara negatif",
            opts: cleanAndValidateOptions([
                { text: "Sabar memberikan pendampingan dengan pendekatan berdiferensiasi tanpa melabeli secara negatif", score: 1 },
                { text: "Menyuruh siswa tersebut pindah sekolah karena menurunkan rata-rata kelas", score: 0 },
                { text: "Mengabaikan siswa tersebut dan hanya mengajari siswa yang pintar", score: 0 },
                { text: "Memberikan julukan mengejek kepada siswa tersebut di depan kelas", score: 0 },
                { text: "Menyerahkan pembuatan tugas siswa sepenuhnya kepada orang tua", score: 0 }
            ]),
            exp: "Setiap murid berhak atas perlakuan yang bermartabat. Melabeli atau mendiskriminasi siswa lambat belajar melanggar kode etik pendidik.",
            cat: "Kode Etik & Etika Profesi"
        },
        {
            type: "BINARY",
            q: "Kompetensi Kepribadian seorang Guru SMP ditunjukkan oleh perilaku...",
            ans: "Bertindak sesuai norma hukum, agama, jujur, berwibawa, dan menjadi teladan bagi siswa",
            opts: cleanAndValidateOptions([
                { text: "Bertindak sesuai norma hukum, agama, jujur, berwibawa, dan menjadi teladan bagi siswa", score: 1 },
                { text: "Menguasai teori rumus fisika kuantum secara abstrak", score: 0 },
                { text: "Mampu menyusun laporan keuangan BOSP sesuai standar akuntansi", score: 0 },
                { text: "Keahlian memperbaiki perangkat keras komputer sekolah yang rusak", score: 0 },
                { text: "Kemampuan memenangi perlombaan olahraga tingkat nasional", score: 0 }
            ]),
            exp: "Kompetensi Kepribadian adalah kemampuan personal yang mencerminkan kepribadian yang mantap, stabil, dewasa, arif, dan berwibawa serta menjadi teladan.",
            cat: "Kode Etik & Etika Profesi"
        },
        {
            type: "BINARY",
            q: "Ketika menyusul perbedaan gagasan dalam forum rapat Musyawarah Guru Mata Pelajaran (MGMP), sikap profesional yang tepat adalah...",
            ans: "Menyampaikan pandangan berbasis argumen ilmiah secara santun dan menerima keputusan mufakat",
            opts: cleanAndValidateOptions([
                { text: "Menyampaikan pandangan berbasis argumen ilmiah secara santun dan menerima keputusan mufakat", score: 1 },
                { text: "Memotong pembicaraan orang lain dengan emosional", score: 0 },
                { text: "Menolak menjalankan keputusan rapat jika gagasannya tidak diterima", score: 0 },
                { text: "Meninggalkan ruangan rapat tanpa izin pimpinan sidang", score: 0 },
                { text: "Mengkritik kepribadian rekan sejawat di luar forum resmi", score: 0 }
            ]),
            exp: "Etika profesi dalam organisasi mewajibkan komunikasi yang santun, saling menghargai perbedaan pandangan, serta tunduk pada keputusan bersama.",
            cat: "Kode Etik & Etika Profesi"
        },
        {
            type: "BINARY",
            q: "Semboyan pendidikan 'Ing Madya Mangun Karsa' yang dicetuskan Ki Hajar Dewantara berarti...",
            ans: "Di tengah-tengah mampu membangun semangat, gagasan, dan kemauan murid",
            opts: cleanAndValidateOptions([
                { text: "Di tengah-tengah mampu membangun semangat, gagasan, dan kemauan murid", score: 1 },
                { text: "Di depan selalu memberikan contoh dan teladan utama", score: 0 },
                { text: "Di belakang senantiasa memberikan dorongan dan kepercayaan", score: 0 },
                { text: "Di atas melakukan pengawasan dan kontrol administrasi ketat", score: 0 },
                { text: "Di samping mendampingi proses penilaian ujian akhir", score: 0 }
            ]),
            exp: "Ing Ngarsa Sung Tulada (depan memberi contoh), Ing Madya Mangun Karsa (tengah membangun semangat), Tut Wuri Handayani (belakang memberi dorongan).",
            cat: "Kode Etik & Etika Profesi"
        },
        {
            type: "BINARY",
            q: "Sikap Transparansi Akademik oleh Guru SMP diwujudkan melalui tindakan...",
            ans: "Menjelaskan kriteria rubrik penilaian secara terbuka kepada siswa sebelum tugas dikerjakan",
            opts: cleanAndValidateOptions([
                { text: "Menjelaskan kriteria rubrik penilaian secara terbuka kepada siswa sebelum tugas dikerjakan", score: 1 },
                { text: "Merahasiakan cara pemberian nilai agar siswa merasa sungkan", score: 0 },
                { text: "Memberikan nilai rapor secara acak tanpa dasar bukti karya", score: 0 },
                { text: "Mengubah skor ujian siswa secara sepihak di akhir semester", score: 0 },
                { text: "Menjual kisi-kisi soal ujian utama kepada siswa tertentu", score: 0 }
            ]),
            exp: "Prinsip transparansi asesmen menuntut keterbukaan informasi kriteria penilaian agar murid memahami standar ekspektasi pembelajaran.",
            cat: "Kode Etik & Etika Profesi"
        },
        {
            type: "BINARY",
            q: "Upaya Komitmen Profesionalisme Guru SMP untuk meningkatkan kualitas mengajar secara mandiri adalah...",
            ans: "Melakukan Penelitian Tindakan Kelas (PTK) dan aktif dalam kegiatan pengembangan profesi",
            opts: cleanAndValidateOptions([
                { text: "Melakukan Penelitian Tindakan Kelas (PTK) dan aktif dalam kegiatan pengembangan profesi", score: 1 },
                { text: "Menggunakan perangkat ajar sepuluh tahun lalu tanpa pembaruan", score: 0 },
                { text: "Menolak mengoperasikan media teknologi dalam pengajaran", score: 0 },
                { text: "Mengandalkan hasil pekerjaan guru lain untuk diakui sebagai karyanya", score: 0 },
                { text: "Mengurangi jam tatap muka kelas demi kegiatan pribadi", score: 0 }
            ]),
            exp: "Guru profesional secara reflektif dan berkesinambungan meng-update kompetensi diri melalui riset tindakan kelas dan diklat keprofesian.",
            cat: "Kode Etik & Etika Profesi"
        },
        {
            type: "BINARY",
            q: "Apabila Guru SMP menyadari bahwa dirinya keliru menyampaikan penjelasan konsep sains di kelas, langkah beretika yang wajib diambil adalah...",
            ans: "Klarifikasi kekeliruan dengan jujur dan menyampaikan perbaikan konsep yang benar pada pertemuan berikutnya",
            opts: cleanAndValidateOptions([
                { text: "Klarifikasi kekeliruan dengan jujur dan menyampaikan perbaikan konsep yang benar pada pertemuan berikutnya", score: 1 },
                { text: "Pura-pura tidak tahu dan Marah bila ada murid yang mengoreksi", score: 0 },
                { text: "Menyalahkan buku teks cetak di depan siswa demi membela diri", score: 0 },
                { text: "Melarang siswa membaca sumber keilmuan referensi lain", score: 0 },
                { text: "Mengancam akan menurunkan nilai murid yang menyampaikan koreksi", score: 0 }
            ]),
            exp: "Kejujuran intelektual (intellectual honesty) merupakan pilar etika profesi yang menjunjung tinggi kebenaran ilmiah dan keteladanan sikap.",
            cat: "Kode Etik & Etika Profesi"
        },
        {
            type: "BINARY",
            q: "Landasan Kewarganegaraan yang mewajibkan Guru ASN untuk setia pada Pancasila, UUD 1945, dan NKRI ditegaskan dalam...",
            ans: "Sumpah/Janji Pegawai Negeri Sipil dan Kode Etik Profesi Guru",
            opts: cleanAndValidateOptions([
                { text: "Sumpah/Janji Pegawai Negeri Sipil dan Kode Etik Profesi Guru", score: 1 },
                { text: "Buku Tata Tertib Internal Pengurus Sekolah", score: 0 },
                { text: "Akta Pendirian Yayasan Pendidikan Lokal", score: 0 },
                { text: "Surat Izin Usaha Perdagangan Perangkat Ajar", score: 0 },
                { text: "Nota Kesepahaman Kemitraan Koperasi Sekolah", score: 0 }
            ]),
            exp: "Setiap ASN dan Pendidik terikat oleh Sumpah/Janji Jabatan untuk menjaga integritas nasional dan kesetiaan pada Ideologi Negara Pancasila dan UUD 1945.",
            cat: "Kode Etik & Etika Profesi"
        },
        {
            type: "BINARY",
            q: "Sikap etis seorang Guru SMP ketika menghadapi komplain kritis dari orang tua murid mengenai hasil penilaian anaknya adalah...",
            ans: "Menerima dengan ikhlas, menunjukkan bukti lembar kerja/rubrik secara objektif, dan mencari solusi kekeluargaan",
            opts: cleanAndValidateOptions([
                { text: "Menerima dengan ikhlas, menunjukkan bukti lembar kerja/rubrik secara objektif, dan mencari solusi kekeluargaan", score: 1 },
                { text: "Menolak melayani komplain dan mengusir orang tua dari sekolah", score: 0 },
                { text: "Langsung menaikkan nilai siswa tersebut tanpa memeriksa berkas ulang", score: 0 },
                { text: "Mengancam tidak akan meluluskan anak yang orang tuanya berkonsultasi", score: 0 },
                { text: "Membawa komplain tersebut ke meja hijau pengadilan perdata", score: 0 }
            ]),
            exp: "Pelayanan publik yang beretika mengedepankan keterbukaan, objektif berbasis data, dan kesantunan dalam menyikapi masukan orang tua.",
            cat: "Kode Etik & Etika Profesi"
        },
        {
            type: "BINARY",
            q: "Etika Profesi melarang keras guru SMP menggunakan jabatannya di sekolah untuk kepentingan...",
            ans: "Komersial pribadi seperti memaksa siswa membeli perlengkapan dari toko pribadi guru",
            opts: cleanAndValidateOptions([
                { text: "Komersial pribadi seperti memaksa siswa membeli perlengkapan dari toko pribadi guru", score: 1 },
                { text: "Membimbing kelompok ilmiah remaja tanpa dipungut biaya", score: 0 },
                { text: "Mengadakan remidi tambahan bagi murid yang belum tuntas", score: 0 },
                { text: "Membantu siswa kurang mampu mengakses bantuan Program Indonesia Pintar", score: 0 },
                { text: "Mengajak siswa aktif menggunakan perpustakaan sekolah", score: 0 }
            ]),
            exp: "Menyalahgunakan posisi wewenang guru untuk mengambil keuntungan finansial pribadi dari siswa merupakan penyimpangan etik profesi.",
            cat: "Kode Etik & Etika Profesi"
        },
        {
            type: "BINARY",
            q: "Kompetensi Sosial Guru SMP ditunjukkan oleh kemampuan...",
            ans: "Berkomunikasi dan bergaul secara efektif, inklusif, dan empatik dengan warga sekolah dan masyarakat",
            opts: cleanAndValidateOptions([
                { text: "Berkomunikasi dan bergaul secara efektif, inklusif, dan empatik dengan warga sekolah dan masyarakat", score: 1 },
                { text: "Menyelesaikan persamaan diferensial matematika rumit", score: 0 },
                { text: "Memahami struktur jaringan histologi hewan secara detail", score: 0 },
                { text: "Mengoperasikan mesin laboratorium sains tanpa bantuan teknisi", score: 0 },
                { text: "Merancang anggaran dana bantuan operasional sekolah", score: 0 }
            ]),
            exp: "Kompetensi Sosial adalah kemampuan pendidik untuk berkomunikasi, berinteraksi, dan membangun hubungan harmonis dengan siswa, rekan, orang tua, serta masyarakat.",
            cat: "Kode Etik & Etika Profesi"
        },
        {
            type: "BINARY",
            q: "Membocorkan Naskah Soal Ujian Sekolah beserta kunci jawabannya kepada murid bimbingan belajar pribadi merupakan bentuk...",
            ans: "Pelanggaran Integritas dan Kejujuran Akademik Profesi Pendidik",
            opts: cleanAndValidateOptions([
                { text: "Pelanggaran Integritas dan Kejujuran Akademik Profesi Pendidik", score: 1 },
                { text: "Bentuk kepedulian guru agar murid mendapat nilai tinggi", score: 0 },
                { text: "Penerapan strategi pengayaan berbasis data", score: 0 },
                { text: "Pelaksanaan pembelajaran terdiferensiasi yang ideal", score: 0 },
                { text: "Metode pemberian perancah (scaffolding) yang disarankan", score: 0 }
            ]),
            exp: "Membocorkan rahasia negara/soal ujian menghancurkan prinsip keadilan asesmen dan tergolong tindakan tidak jujur secara akademik.",
            cat: "Kode Etik & Etika Profesi"
        },
        {
            type: "BINARY",
            q: "Tindakan Guru SMP yang beretika dalam memotivasi budaya membaca siswa di perpustakaan adalah...",
            ans: "Memberikan teladan nyata membaca buku dan merekomendasikan bahan bacaan yang mendidik",
            opts: cleanAndValidateOptions([
                { text: "Memberikan teladan nyata membaca buku dan merekomendasikan bahan bacaan yang mendidik", score: 1 },
                { text: "Menyuruh murid membaca sementara guru bermain game di HP", score: 0 },
                { text: "Melarang murid membaca buku fiksi populer yang bermanfaat", score: 0 },
                { text: "Memberikan denda uang tunai bagi siswa yang tidak membaca buku", score: 0 },
                { text: "Menghapus jam kunjungan perpustakaan dari jadwal sekolah", score: 0 }
            ]),
            exp: "Keteladanan (*Ing Ngarsa Sung Tulada*) merupakan strategi beretika yang paling efektif dalam menanamkan pembiasaan positif pada murid.",
            cat: "Kode Etik & Etika Profesi"
        },
        {
            type: "BINARY",
            q: "Organisasi Dewan Kehormatan Guru Indonesia (DKGI) memiliki fungsi utama untuk...",
            ans: "Mengawasi pelaksanaan kode etik profesi guru dan memberikan rekomendasi sanksi atas pelanggaran etik",
            opts: cleanAndValidateOptions([
                { text: "Mengawasi pelaksanaan kode etik profesi guru dan memberikan rekomendasi sanksi atas pelanggaran etik", score: 1 },
                { text: "Mengatur penyaluran gaji pokok pegawai negeri daerah", score: 0 },
                { text: "Menyelenggarakan ujian penerimaan CPNS serentak", score: 0 },
                { text: "Menentukan harga buku pelajaran di pasar publik", score: 0 },
                { text: "Mengurusi pendaftaran siswa baru jalur zonasi", score: 0 }
            ]),
            exp: "DKGI dibentuk oleh organisasi profesi guru untuk memantau, menegakkan, dan merekomendasikan tindakan atas dugaan pelanggaran kode etik guru.",
            cat: "Kode Etik & Etika Profesi"
        },
        {
            type: "BINARY",
            q: "Dalam menyajikan Laporan Hasil Belajar (Rapor) SMP, etika profesi menuntut guru untuk menyusun komentar deskriptif yang...",
            ans: "Jujur, objektif, membangun, serta memberi motivasi pengembangan potensi murid",
            opts: cleanAndValidateOptions([
                { text: "Jujur, objektif, membangun, serta memberi motivasi pengembangan potensi murid", score: 1 },
                { text: "Menggunakan kata-kata vonis pedas yang membuat siswa putus asa", score: 0 },
                { text: "Menyamaratakan naskah narasi secara seragam untuk seluruh kelas", score: 0 },
                { text: "Hanya memberikan catatan bagus bagi anak dari pejabat daerah", score: 0 },
                { text: "Merahasiakan catatan kelemahan murid dari orang tua", score: 0 }
            ]),
            exp: "Laporan perkembangan murid harus memuat evaluasi objektif dan apresiasi membangun yang memacu motivasi pertumbuhan (*growth mindset*).",
            cat: "Kode Etik & Etika Profesi"
        },
        {
            type: "BINARY",
            q: "Prinsip 'Tut Wuri Handayani' diterapkan oleh Guru SMP ketika...",
            ans: "Memberikan dorongan, arahan, dan kepercayaan di belakang agar siswa tumbuh mandiri",
            opts: cleanAndValidateOptions([
                { text: "Memberikan dorongan, arahan, dan kepercayaan di belakang agar siswa tumbuh mandiri", score: 1 },
                { text: "Memaksa siswa memilih jurusan sesuai keinginan pribadi guru", score: 0 },
                { text: "Mendominasi seluruh keputusan kegiatan organisasi siswa", score: 0 },
                { text: "Membiarkan siswa tanpa pengawasan saat menghadapi bahaya", score: 0 },
                { text: "Menghukum siswa di depan kawan-kawannya", score: 0 }
            ]),
            exp: "Tut Wuri Handayani menekankan peran guru sebagai pendorong kemandirian anak dari belakang dengan memberikan kepercayaan yang bertanggung jawab.",
            cat: "Kode Etik & Etika Profesi"
        },
        {
            type: "BINARY",
            q: "Perilaku Etis Guru SMP dalam mendukung iklim sekolah berwawasan lingkungan adalah...",
            ans: "Menjadi contoh teladan dalam memilah sampah dan mengintegrasikan pendidikan lingkungan hidup",
            opts: cleanAndValidateOptions([
                { text: "Menjadi contoh teladan dalam memilah sampah dan mengintegrasikan pendidikan lingkungan hidup", score: 1 },
                { text: "Membiarkan sisa kertas praktikum berserakan di laboratorium", score: 0 },
                { text: "Menyerahkan seluruh kebersihan kelas hanya kepada petugas kebersihan", score: 0 },
                { text: "Menyuruh siswa membersihkan selokan tanpa guru ikut mendampingi", score: 0 },
                { text: "Membakar sampah plastik di area tempat bermain siswa", score: 0 }
            ]),
            exp: "Eco-pedagogy yang beretika dilakukan melalui integrasi kurikuler dan pembiasaan keteladanan menjaga kelestarian lingkungan sekolah.",
            cat: "Kode Etik & Etika Profesi"
        },
        {
            type: "BINARY",
            q: "Manfaat utama kegiatan Refleksi Diri setelah mengajar bagi Guru SMP adalah...",
            ans: "Mengevaluasi kelebihan dan kelemahan strategi mengajar untuk perbaikan mutu di kelas berikutnya",
            opts: cleanAndValidateOptions([
                { text: "Mengevaluasi kelebihan dan kelemahan strategi mengajar untuk perbaikan mutu di kelas berikutnya", score: 1 },
                { text: "Mencari alasan untuk menyalahkan ketidakpaham murid", score: 0 },
                { text: "Memenuhi prasyarat administratif laporan tanpa ada tindak lanjut", score: 0 },
                { text: "Menghitung sisa jam mengajar bulanan untuk tunjangan", score: 0 },
                { text: "Membandingkan kelemahan mengajar sesama rekan kerja", score: 0 }
            ]),
            exp: "Refleksi pembelajaran merupakan ciri pendidik profesional yang responsif (*reflective practitioner*) untuk perbaikan kualitas secara berkelanjutan.",
            cat: "Kode Etik & Etika Profesi"
        },
        {
            type: "BINARY",
            q: "Komitmen Tertinggi Profesi Pendidik sesuai Etika Guru Indonesia berorientasi pada...",
            ans: "Kepentingan terbaik bagi keselamatan, perlindungan, dan tumbuh kembang peserta didik",
            opts: cleanAndValidateOptions([
                { text: "Kepentingan terbaik bagi keselamatan, perlindungan, dan tumbuh kembang peserta didik", score: 1 },
                { text: "Mengejar akumulasi tunjangan finansial semata", score: 0 },
                { text: "Memastikan semua keinginan pribadi guru dituruti siswa", score: 0 },
                { text: "Meninggalkan jam mengajar kelas demi urusan bisnis pribadi", score: 0 },
                { text: "Mencari popularitas pribadi di jaringan media sosial", score: 0 }
            ]),
            exp: "Nilai luhur profesi guru menempatkan keselamatan dan tumbuh kembang peserta didik (*best interests of the child*) sebagai prioritas tertinggi.",
            cat: "Kode Etik & Etika Profesi"
        }
    ];

    soalPumumSMP.forEach((item) => {
        if (!questionTracker.has(item.q)) {
            questionTracker.add(item.q);
            bank.push({
                id: idCounter++,
                type: item.type,
                q: item.q,
                ans: item.ans,
                opts: item.opts,
                exp: item.exp,
                cat: item.cat,
                maxScore: 1
            });
        }
    });
}