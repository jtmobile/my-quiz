function LoadSoalD(){
    const soalPumumSMK = [
        // ==========================================
        // BAGIAN 1: KEBIJAKAN PEMERINTAH & REGULASI PENDIDIKAN (1-38)
        // ==========================================
        {
            type: "BINARY",
            q: "Berdasarkan UU No. 14 Tahun 2005 tentang Guru dan Dosen, kualifikasi akademik minimum yang harus dipenuhi oleh seorang guru SMK/MAK untuk memperoleh sertifikat pendidik adalah...",
            ans: "Sarjana (S1) atau Diploma IV (D-IV) yang relevan dari program studi terakreditasi",
            opts: cleanAndValidateOptions([
                { text: "Sarjana (S1) atau Diploma IV (D-IV) yang relevan dari program studi terakreditasi", score: 1 },
                { text: "Magister (S2) bidang kejuruan yang linier", score: 0 },
                { text: "Diploma III (D-III) kejuruan ditambah pengalaman kerja industri minimal 3 tahun", score: 0 },
                { text: "Sertifikat Uji Kompetensi Keahlian (UKK) dari Lembaga Sertifikasi Profesi (LSP)", score: 0 },
                { text: "Sarjana Muda atau Diploma II kejuruan yang berpengalaman mengajar", score: 0 }
            ]),
            exp: "Menurut Pasal 9 UU No. 14 Tahun 2005 tentang Guru dan Dosen, kualifikasi akademik guru (termasuk guru SMK/MAK) diperoleh melalui pendidikan tinggi program sarjana (S1) atau program diploma empat (D-IV) yang sesuai dengan mata pelajaran yang diampu.",
            cat: "SKB Umum - Regulasi Pendidikan"
        },
        {
            type: "BINARY",
            q: "Instruksi Presiden (Inpres) No. 9 Tahun 2016 secara khusus mengamanatkan langkah strategis pemerintah dalam rangka...",
            ans: "Revitalisasi Sekolah Menengah Kejuruan (SMK) dalam rangka Peningkatan Kualitas dan Daya Saing SDM Indonesia",
            opts: cleanAndValidateOptions([
                { text: "Revitalisasi Sekolah Menengah Kejuruan (SMK) dalam rangka Peningkatan Kualitas dan Daya Saing SDM Indonesia", score: 1 },
                { text: "Penerapan Pembelajaran Jarak Jauh pada jenjang Sekolah Menengah Kejuruan", score: 0 },
                { text: "Pengalihan pengelolaan SMK dari Pemerintah Daerah Kabupaten/Kota ke Pemerintah Provinsi", score: 0 },
                { text: "Pemberian bantuan operasional sekolah khusus berbasis industri digital", score: 0 },
                { text: "Pembentukan Badan Nasional Sertifikasi Profesi di setiap Satuan Pendidikan Kejuruan", score: 0 }
            ]),
            exp: "Inpres No. 9 Tahun 2016 berfokus pada Revitalisasi SMK untuk meningkatkan kualitas dan daya saing Sumber Daya Manusia (SDM) Indonesia melalui penyempurnaan kurikulum, penyediaan guru kejuruan, kerja sama industri, dan standarisasi sarana.",
            cat: "SKB Umum - Kebijakan Pemerintah"
        },
        {
            type: "BINARY",
            q: "Dalam struktur Kurikulum Merdeka pada jenjang SMK/MAK, pengalokasian jam pelajaran dibagi menjadi dua kegiatan utama, yaitu...",
            ans: "Pembelajaran intrakulikuler dan Proyek Penguatan Profil Pelajar Pancasila (P5) serta Budaya Kerja",
            opts: cleanAndValidateOptions([
                { text: "Pembelajaran intrakulikuler dan Proyek Penguatan Profil Pelajar Pancasila (P5) serta Budaya Kerja", score: 1 },
                { text: "Pembelajaran teori tatap muka dan Praktik Kerja Lapangan (PKL) wajib full 3 tahun", score: 0 },
                { text: "Kegiatan kurikuler wajib dan kegiatan ekstrakurikuler pilihan berbasis bakat", score: 0 },
                { text: "Pendidikan vokasi dasar dan pendidikan Kewirausahaan berbasis Unit Produksi", score: 0 },
                { text: "Pembelajaran muatan nasional dan pembelajaran muatan lokal daerah", score: 0 }
            ]),
            exp: "Pada Kurikulum Merdeka SMK/MAK, struktur kurikulum memuat pembelajaran intrakulikuler serta Proyek Penguatan Profil Pelajar Pancasila (P5) yang mengintegrasikan aspek Budaya Kerja untuk menyiapkan lulusan yang berkarakter industri.",
            cat: "SKB Umum - Kebijakan Pendidikan"
        },
        {
            type: "BINARY",
            q: "Peraturan Menteri Pendidikan, Kebudayaan, Riset, dan Teknologi (Permendikbudristek) No. 50 Tahun 2020 dan pembaruannya menetapkan pelaksanaan Praktik Kerja Lapangan (PKL) pada SMK Kurikulum Merdeka berstatus sebagai...",
            ans: "Mata pelajaran wajib yang dilaksanakan selama minimal 1 semester (sekitar 6 bulan) di kelas XII (atau XIII pada SMK 4 tahun)",
            opts: cleanAndValidateOptions([
                { text: "Mata pelajaran wajib yang dilaksanakan selama minimal 1 semester (sekitar 6 bulan) di kelas XII (atau XIII pada SMK 4 tahun)", score: 1 },
                { text: "Kegiatan ekstrakurikuler opsional yang nilainya tidak mempengaruhi kelulusan", score: 0 },
                { text: "Kegiatan pengganti tugas akhir yang sifatnya tentatif sesuai kesiapan industri", score: 0 },
                { text: "Program sertifikasi eksternal di luar struktur kurikulum resmi sekolah", score: 0 },
                { text: "Mata pelajaran pilihan yang hanya wajib bagi peserta didik jenjang 4 tahun", score: 0 }
            ]),
            exp: "Dalam Kurikulum Merdeka untuk SMK/MAK, PKL ditetapkan sebagai salah satu mata pelajaran wajib (intrakulikuler) dengan durasi minimal 1 semester (setara 792 JP) pada kelas XII (SMK 3 tahun) atau kelas XIII (SMK 4 tahun).",
            cat: "SKB Umum - Regulasi SMK"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Permendikbudristek No. 21 Tahun 2022 tentang Standar Penilaian Pendidikan, penilaian hasil belajar peserta didik pada jenjang pendidikan dasar dan menengah meliputi...",
            ans: "Penilaian formatif dan penilaian sumatif",
            opts: cleanAndValidateOptions([
                { text: "Penilaian formatif dan penilaian sumatif", score: 1 },
                { text: "Penilaian kognitif, afektif, dan psikomotorik secara terpisah", score: 0 },
                { text: "Ujian Akhir Semester dan Ujian Sekolah Berstandar Nasional", score: 0 },
                { text: "Penilaian harian, penilaian tengah semester, dan penilaian akhir tahun", score: 0 },
                { text: "Penilaian portofolio dan Uji Kompetensi Keahlian (UKK) saja", score: 0 }
            ]),
            exp: "Permendikbudristek No. 21 Tahun 2022 menegaskan bahwa penilaian hasil belajar peserta didik terdiri atas Penilaian Formatif (untuk perbaikan proses pembelajaran) dan Penilaian Sumatif (untuk menentukan pencapaian hasil belajar).",
            cat: "SKB Umum - Regulasi Pendidikan"
        },
        {
            type: "BINARY",
            q: "Fungsi utama Lembaga Sertifikasi Profesi Pihak Pertama (LSP-P1) yang didirikan di satuan pendidikan SMK adalah...",
            ans: "Melaksanakan uji kompetensi dan menerbitkan sertifikat kompetensi bagi peserta didik di sekolah yang bersangkutan sesuai skema sertifikasi KKNI",
            opts: cleanAndValidateOptions([
                { text: "Melaksanakan uji kompetensi dan menerbitkan sertifikat kompetensi bagi peserta didik di sekolah yang bersangkutan sesuai skema sertifikasi KKNI", score: 1 },
                { text: "Menerbitkan lisensi mengajar bagi guru-guru kejuruan SMK di wilayah kabupaten/kota", score: 0 },
                { text: "Menentukan kelulusan akreditasi Satuan Pendidikan Kejuruan secara nasional", score: 0 },
                { text: "Mengelola pendataan Bantuan Operasional Sekolah (BOS) afirmasi SMK Pusat Keunggulan", score: 0 },
                { text: "Menyelenggarakan sertifikasi kompetensi guru pendamping praktikum industri", score: 0 }
            ]),
            exp: "LSP-P1 SMK berjejaring dengan BNSP untuk menguji kompetensi siswa SMK sesuai Kerangka Kualifikasi Nasional Indonesia (KKNI) dan menerbitkan sertifikat kompetensi yang diakui secara industri.",
            cat: "SKB Umum - Kebijakan SMK"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Peraturan Pemerintah (PP) No. 57 Tahun 2021 tentang Standar Nasional Pendidikan (sebagaimana diubah dengan PP No. 4 Tahun 2022), Standar Nasional Pendidikan terdiri dari 8 standar. Standar yang mengatur kriteria minimal tentang ruang belajar, tempat berolahraga, tempat beribadah, perpustakaan, laboratorium, dan bengkel kerja di SMK adalah...",
            ans: "Standar Sarana dan Prasarana",
            opts: cleanAndValidateOptions([
                { text: "Standar Sarana dan Prasarana", score: 1 },
                { text: "Standar Proses", score: 0 },
                { text: "Standar Pengelolaan", score: 0 },
                { text: "Standar Pembiayaan", score: 0 },
                { text: "Standar Kompetensi Lulusan", score: 0 }
            ]),
            exp: "Standar Sarana dan Prasarana merupakan kriteria minimal tentang ruang belajar, tempat berolahraga, tempat beribadah, perpustakaan, laboratorium, bengkel kerja, tempat berkreasi, dan sumber belajar lain.",
            cat: "SKB Umum - Standar Nasional Pendidikan"
        },
        {
            type: "BINARY",
            q: "Menurut UU No. 20 Tahun 2003 tentang Sistem Pendidikan Nasional, tujuan utama Pendidikan Kejuruan adalah...",
            ans: "Menyiapkan peserta didik terutama untuk bekerja dalam bidang tertentu",
            opts: cleanAndValidateOptions([
                { text: "Menyiapkan peserta didik terutama untuk bekerja dalam bidang tertentu", score: 1 },
                { text: "Menyiapkan peserta didik untuk melanjutkan ke jenjang pendidikan tinggi bergelar akademik", score: 0 },
                { text: "Mengembangkan penguasaan ilmu pengetahuan murni secara teoritis dan kontekstual", score: 0 },
                { text: "Membentuk tenaga manajerial tingkat atas pada lembaga pemerintah", score: 0 },
                { text: "Menghasilkan peneliti muda di bidang teknologi dasar", score: 0 }
            ]),
            exp: "Pasal 15 UU Sisdiknas No. 20/2003 menyatakan bahwa pendidikan kejuruan merupakan pendidikan menengah yang menyiapkan peserta didik terutama untuk bekerja dalam bidang tertentu.",
            cat: "SKB Umum - Undang-Undang Pendidikan"
        },
        {
            type: "BINARY",
            q: "Program 'SMK Pusat Keunggulan' (SMK PK) yang diluncurkan Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi bertujuan utama untuk...",
            ans: "Menghasilkan lulusan yang terserap di dunia kerja atau berwirausaha melalui keselarasan mendalam (deep match) dengan DUDIKA",
            opts: cleanAndValidateOptions([
                { text: "Menghasilkan lulusan yang terserap di dunia kerja atau berwirausaha melalui keselarasan mendalam (deep match) dengan DUDIKA", score: 1 },
                { text: "Mengubah seluruh SMK swasta menjadi SMK negeri di seluruh Indonesia", score: 0 },
                { text: "Menghapuskan mata pelajaran muatan umum dan berfokus 100% pada praktikum", score: 0 },
                { text: "Mewajibkan semua guru SMK mengambil studi lanjut S2 di luar negeri", score: 0 },
                { text: "Menyarankan peserta didik SMK untuk langsung melanjutkan kuliah di Perguruan Tinggi Negeri", score: 0 }
            ]),
            exp: "Program SMK Pusat Keunggulan bertujuan mengakselerasi transformasi SMK agar menghasilkan lulusan dengan keahlian yang relevan dan terserap di Dunia Usaha, Dunia Industri, dan Dunia Kerja (DUDIKA) atau menjadi wirausahawan.",
            cat: "SKB Umum - Kebijakan SMK"
        },
        {
            type: "BINARY",
            q: "Berdasarkan UU No. 14 Tahun 2005, beban kerja guru mencakup kegiatan pokok berikut, *kecuali*...",
            ans: "Mengelola pendataan keuangan operasional dan administrasi perpajakan sekolah",
            opts: cleanAndValidateOptions([
                { text: "Mengelola pendataan keuangan operasional dan administrasi perpajakan sekolah", score: 1 },
                { text: "Merencanakan pembelajaran atau pembimbingan", score: 0 },
                { text: "Melaksanakan pembelajaran atau pembimbingan", score: 0 },
                { text: "Menilai hasil pembelajaran atau pembimbingan", score: 0 },
                { text: "Membimbing dan melatih peserta didik serta melaksanakan tugas tambahan", score: 0 }
            ]),
            exp: "Beban kerja utama guru menurut UU Guru dan Dosen (Pasal 35) adalah merencanakan, melaksanakan, menilai hasil pembelajaran, membimbing/melatih, serta melaksanakan tugas tambahan. Administrasi keuangan/pajak sekolah bukan beban kerja pokok guru.",
            cat: "SKB Umum - Tugas Guru"
        },
        {
            type: "BINARY",
            q: "Konsep *Link and Match* 8+i dalam pengembangan SMK berfokus pada kemitraan mendalam antara SMK dengan DUDIKA. Elemen 'i' dalam kualifikasi *Link and Match* tersebut melambangkan...",
            ans: "Inovasi bersama, komitmen investasi, serta penyerapan tenaga kerja oleh dunia kerja",
            opts: cleanAndValidateOptions([
                { text: "Inovasi bersama, komitmen investasi, serta penyerapan tenaga kerja oleh dunia kerja", score: 1 },
                { text: "Internasionalisasi kurikulum sekolah menengah kejuruan", score: 0 },
                { text: "Integritas moral dan etika kerja pendidik di bengkel", score: 0 },
                { text: "Insentif finansial bagi guru magang di pabrik", score: 0 },
                { text: "Izin operasional pendirian LSP-P1 mandiri", score: 0 }
            ]),
            exp: "Dalam rumus *Link and Match* 8+i, angka 8 mewakili aspek penyelarasan kurikulum hingga penyerapan lulusan, sedangkan '+i' (plus i) mencakup berbagai dukungan inovasi bersama, riset terapan, komitmen serapan, dan investasi industri.",
            cat: "SKB Umum - Kebijakan SMK"
        },
        {
            type: "BINARY",
            q: "Peraturan Aparatur Sipil Negara (UU No. 20 Tahun 2023 tentang Aparatur Sipil Negara) menetapkan nilai-nilai dasar (Core Values) ASN yang harus diimplementasikan oleh Guru ASN, yaitu...",
            ans: "BerAKHLAK (Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif)",
            opts: cleanAndValidateOptions([
                { text: "BerAKHLAK (Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif)", score: 1 },
                { text: "PASTI (Profesional, Akuntabel, Sinergi, Transparan, Inovatif)", score: 0 },
                { text: "BEDELAU (Berani, Efektif, Disiplin, Empati, Loyal, Adil, Unggul)", score: 0 },
                { text: "SEJAHTERA (Setia, Empati, Jujur, Adil, Handal, Terbuka, Ramah, Aktif)", score: 0 },
                { text: "AMANAH (Akuntabel, Mandiri, Andal, Nalar, Adaptif, Harmonis)", score: 0 }
            ]),
            exp: "UU No. 20 Tahun 2023 tentang ASN menguatkan nilai-nilai dasar (Core Values) ASN BerAKHLAK: Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, dan Kolaboratif.",
            cat: "SKB Umum - Regulasi ASN"
        },
        {
            type: "BINARY",
            q: "Sesuai ketentuan Permendikbudristek No. 16 Tahun 2022 tentang Standar Proses pada Satuan Pendidikan, prinsip utama pelaksanaan pembelajaran Kurikulum Merdeka di SMK adalah...",
            ans: "Berpusat pada peserta didik, interaktif, menginspirasi, menyenangkan, menantang, dan memotivasi peserta didik untuk berpartisipasi aktif",
            opts: cleanAndValidateOptions([
                { text: "Berpusat pada peserta didik, interaktif, menginspirasi, menyenangkan, menantang, dan memotivasi peserta didik untuk berpartisipasi aktif", score: 1 },
                { text: "Berpusat pada guru sebagai penyampai materi tunggal di dalam kelas", score: 0 },
                { text: "Berorientasi pada penyelesaian target pencapaian hafalan materi ujian", score: 0 },
                { text: "Berfokus penuh pada pemberian hukuman disiplin ketat standar militer", score: 0 },
                { text: "Berbasis pada metode ceramah satu arah agar materi teoritis cepat selesai", score: 0 }
            ]),
            exp: "Standar Proses (Permendikbudristek No. 16/2022) menegaskan bahwa proses pembelajaran diselenggarakan secara interaktif, menginspirasi, menyenangkan, menantang, memotivasi peserta didik, serta memberikan ruang yang cukup bagi prakarsa dan kemandirian.",
            cat: "SKB Umum - Standar Proses"
        },
        {
            type: "BINARY",
            q: "Hak guru ASN SMK untuk memperoleh tunjangan profesi diatur dalam regulasi perundang-undangan dengan syarat utama yaitu...",
            ans: "Memiliki sertifikat pendidik, memenuhi beban kerja yang ditetapkan, dan terdata aktif pada Dapodik",
            opts: cleanAndValidateOptions([
                { text: "Memiliki sertifikat pendidik, memenuhi beban kerja yang ditetapkan, dan terdata aktif pada Dapodik", score: 1 },
                { text: "Memiliki masa kerja minimum 15 tahun tanpa cacat pelanggaran disiplin", score: 0 },
                { text: "Menjabat sebagai Kepala Bengkel atau Kepala Program Keahlian", score: 0 },
                { text: "Memiliki gelar doktor (S3) di bidang pendidikan vokasi kejuruan", score: 0 },
                { text: "Menerbitkan minimal satu buku teks kejuruan bertaraf nasional setiap tahun", score: 0 }
            ]),
            exp: "Tunjangan profesi diberikan kepada guru yang memiliki sertifikat pendidik, memenuhi beban kerja minimal 24 jam tatap muka/minggu (atau Ekuivalensi tugas utama), dan terdaftar secara valid pada sistem Data Pokok Pendidikan (Dapodik).",
            cat: "SKB Umum - Hak & Kewajiban Guru"
        },
        {
            type: "BINARY",
            q: "Dalam penyelenggaraan SMK 4 Tahun, penambahan masa studi 1 tahun di tingkat akhir bertujuan untuk...",
            ans: "Peningkatan penguatan kompetensi teknis lanjutan, magang industri mendalam, dan pemantapan kesiapan kerja level teknisi senior",
            opts: cleanAndValidateOptions([
                { text: "Peningkatan penguatan kompetensi teknis lanjutan, magang industri mendalam, dan pemantapan kesiapan kerja level teknisi senior", score: 1 },
                { text: "Pengulangan materi umum jenjang SMA untuk persiapan tes ujian masuk perguruan tinggi", score: 0 },
                { text: "Pemberian waktu remedial bagi siswa yang belum tuntas pada kelas X hingga XII", score: 0 },
                { text: "Memfasilitasi siswa yang ingin berpindah konsentrasi keahlian di akhir masa sekolah", score: 0 },
                { text: "Pengganti wajib militer atau kegiatan pengabdian masyarakat desa", score: 0 }
            ]),
            exp: "SMK program 4 tahun dirancang untuk menghasilkan lulusan setara jenjang kualifikasi KKNI Level 3/4 dengan pembekalan teknis yang lebih komprehensif dan praktik industri yang lebih panjang (biasanya 1 tahun full PKL/magang).",
            cat: "SKB Umum - Kebijakan SMK"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Permendikbudristek No. 12 Tahun 2024 tentang Kurikulum pada Pendidikan Anak Dini, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah, dokumen perencanaan pembelajaran yang disusun oleh guru SMK dinamakan...",
            ans: "Alur Tujuan Pembelajaran (ATP) dan Modul Ajar / Rencana Pelaksanaan Pembelajaran (RPP)",
            opts: cleanAndValidateOptions([
                { text: "Alur Tujuan Pembelajaran (ATP) dan Modul Ajar / Rencana Pelaksanaan Pembelajaran (RPP)", score: 1 },
                { text: "Garismaterikurikulum (GBPP) dan Analisis Pokok Bahasan (APB)", score: 0 },
                { text: "Capaian Pembelajaran (CP) dan Matriks Uji Kompetensi Keahlian (MUKK)", score: 0 },
                { text: "Standar Kompetensi Kerja Nasional Indonesia (SKKNI) Lembar Kerja", score: 0 },
                { text: "Silabus Rencana Pengajaran Mingguan dan Satuan Acara Perkuliahan", score: 0 }
            ]),
            exp: "Dalam Kurikulum Merdeka (Permendikbudristek No. 12/2024), pendidik menurunkan Capaian Pembelajaran (CP) menjadi Alur Tujuan Pembelajaran (ATP) dan mengembangkannya ke dalam Modul Ajar (atau RPP yang disesuaikan).",
            cat: "SKB Umum - Kurikulum Merdeka"
        },
        {
            type: "BINARY",
            q: "Asesmen Nasional (AN) yang diselenggarakan oleh Pemerintah sebagai pengganti Ujian Nasional terdiri dari tiga komponen utama, yaitu...",
            ans: "Asesmen Kompetensi Minimum (AKM), Survei Karakter, dan Survei Lingkungan Belajar",
            opts: cleanAndValidateOptions([
                { text: "Asesmen Kompetensi Minimum (AKM), Survei Karakter, dan Survei Lingkungan Belajar", score: 1 },
                { text: "Uji Kompetensi Keahlian, Tes Bakat Minat, dan Psikotes", score: 0 },
                { text: "Tes Potensi Akademik, Ujian Sekolah Berstandar, dan Portofolio Siswa", score: 0 },
                { text: "AKM Penalaran, Tes Keterampilan Industri, dan Evaluasi Diri Guru", score: 0 },
                { text: "Uji Kualifikasi Mandiri, Asesmen Kognitif, dan Asesmen Psikomotorik", score: 0 }
            ]),
            exp: "Asesmen Nasional terdiri dari AKM (mengukur literasi membaca dan numerasi), Survei Karakter (mengukur sikap, nilai, keyakinan), dan Survei Lingkungan Belajar (mengukur kualitas iklim belajar di sekolah).",
            cat: "SKB Umum - Kebijakan Evaluasi"
        },
        {
            type: "BINARY",
            q: "Prinsip utama penyusunan Capaian Pembelajaran (CP) mata pelajaran keahlian pada SMK Kurikulum Merdeka disesuaikan dengan standar...",
            ans: "Standar Kompetensi Kerja Nasional Indonesia (SKKNI) dan/atau tuntutan spesifikasi Standar Industri (DUDIKA)",
            opts: cleanAndValidateOptions([
                { text: "Standar Kompetensi Kerja Nasional Indonesia (SKKNI) dan/atau tuntutan spesifikasi Standar Industri (DUDIKA)", score: 1 },
                { text: "Standar Kurikulum SMA Akademik Murni", score: 0 },
                { text: "Standar Pengujian Akademik Internasional PISA", score: 0 },
                { text: "Rekomendasi Dinas Tenaga Kerja Kabupaten/Kota setempat saja", score: 0 },
                { text: "Kebutuhan internal guru mata pelajaran kejuruan tanpa kriteria eksternal", score: 0 }
            ]),
            exp: "Capaian Pembelajaran (CP) kejuruan pada SMK dirancang berdasarkan analisis deskripsi kualifikasi SKKNI, KKNI, atau standar okupasi industri agar relevan dengan tuntutan dunia kerja.",
            cat: "SKB Umum - Kurikulum SMK"
        },
        {
            type: "BINARY",
            q: "Penyelenggaraan Unit Produksi / *Teaching Factory* (TeFa) di SMK diatur sebagai model pembelajaran berbasis produk (barang/jasa) berstandar industri. Dasar hukum utama penerapan kewirausahaan/TeFa di SMK didorong melalui penetapan status tata kelola keuangan berupa...",
            ans: "Badan Layanan Umum Daerah (BLUD)",
            opts: cleanAndValidateOptions([
                { text: "Badan Layanan Umum Daerah (BLUD)", score: 1 },
                { text: "Perseroan Terbatas (PT) Kedinasan", score: 0 },
                { text: "Koperasi Pegawai Negeri (KPN)", score: 0 },
                { text: "Yayasan Usaha Pendidikan Kejuruan", score: 0 },
                { text: "Lembaga Swadaya Masyarakat (LSM) Edukasi", score: 0 }
            ]),
            exp: "Penerapan Flexible Financial Management melalui status Perda BLUD (Badan Layanan Umum Daerah) memungkinkan SMK mengelola pendapatan dari Teaching Factory secara langsung untuk efisiensi operasional dan pengembangan sarana sekolah.",
            cat: "SKB Umum - Kebijakan SMK"
        },
        {
            type: "BINARY",
            q: "Menurut PP No. 19 Tahun 2017 tentang Perubahan atas PP No. 74 Tahun 2008 tentang Guru, cuti bagi guru yang dilaksanakan sesuai ketentuan perundang-undangan tidak menghilangkan hak guru atas...",
            ans: "Tunjangan profesi, sepanjang memenuhi ketentuan perundang-undangan mengenai cuti ASN",
            opts: cleanAndValidateOptions([
                { text: "Tunjangan profesi, sepanjang memenuhi ketentuan perundang-undangan mengenai cuti ASN", score: 1 },
                { text: "Kenaikan pangkat otomatis tanpa perlu menyusun angka kredit", score: 0 },
                { text: "Pembebasan kewajiban pembuatan Modul Ajar selamanya", score: 0 },
                { text: "Pemberian jam mengajar ganda di sekolah lain", score: 0 },
                { text: "Insentif kompensasi lembur praktikum akhir pekan", score: 0 }
            ]),
            exp: "Dalam PP No. 19 Tahun 2017, guru yang melaksanakan cuti bersalin, cuti sakit, atau cuti alasan penting yang sah sesuai aturan hukum tetap berhak menerima tunjangan profesi sesuai regulasi yang berlaku.",
            cat: "SKB Umum - Regulasi Guru"
        },
        {
            type: "BINARY",
            q: "Setiap satuan pendidikan menengah kejuruan wajib memberikan jaminan perlindungan keselamatan dan kesehatan kerja (K3) selama pelaksanaan pembelajaran praktikum di bengkel/laboratorium. Hal ini sejalan dengan regulasi perundang-undangan keselamatan kerja, yaitu...",
            ans: "UU No. 1 Tahun 1970 tentang Keselamatan Kerja",
            opts: cleanAndValidateOptions([
                { text: "UU No. 1 Tahun 1970 tentang Keselamatan Kerja", score: 1 },
                { text: "UU No. 13 Tahun 2003 tentang Ketenagakerjaan", score: 0 },
                { text: "UU No. 36 Tahun 2009 tentang Kesehatan", score: 0 },
                { text: "Permendikbud No. 82 Tahun 2015", score: 0 },
                { text: "PP No. 48 Tahun 2008 tentang Pendanaan Pendidikan", score: 0 }
            ]),
            exp: "UU No. 1 Tahun 1970 merupakan regulasi induk Keselamatan Kerja yang mencakup ruang lingkup tempat kerja, termasuk bengkel praktikum, laboratorium, dan tempat latihan kerja di satuan pendidikan vokasi/SMK.",
            cat: "SKB Umum - K3 & Regulasi"
        },
        {
            type: "BINARY",
            q: "Perhatikan hierarki landasan hukum pendidikan nasional berikut:<div style='margin: 12px 0; text-align: center;'><svg width='320' height='120' viewBox='0 0 320 120' xmlns='http://www.w3.org/2000/svg'><polygon points='160,10 310,110 10,110' fill='#EEF2FF' stroke='#4F46E5' stroke-width='2'/><line x1='60' y1='76' x2='260' y2='76' stroke='#4F46E5' stroke-width='1.5'/><line x1='110' y1='43' x2='210' y2='43' stroke='#4F46E5' stroke-width='1.5'/><text x='160' y='33' fill='#1E1B4B' font-size='9' font-weight='bold' text-anchor='middle'>UUD 1945 (Pasal 31)</text><text x='160' y='63' fill='#1E1B4B' font-size='9' font-weight='bold' text-anchor='middle'>UU No. 20 Tahun 2003 (Sisdiknas)</text><text x='160' y='96' fill='#1E1B4B' font-size='9' font-weight='bold' text-anchor='middle'>PP No. 57 / 2021 jo PP No. 4 / 2022 (SNP)</text></svg></div>Berdasarkan bagan piramida hierarki hukum di atas, Peraturan Pemerintah (PP) tentang Standar Nasional Pendidikan berfungsi sebagai...",
            ans: "Aturan pelaksana yang menjabarkan ketentuan umum UU Sisdiknas ke dalam kriteria teknis operasional penyelenggaraan pendidikan",
            opts: cleanAndValidateOptions([
                { text: "Aturan pelaksana yang menjabarkan ketentuan umum UU Sisdiknas ke dalam kriteria teknis operasional penyelenggaraan pendidikan", score: 1 },
                { text: "Aturan tertinggi yang membatalkan ketentuan dalam Undang-Undang", score: 0 },
                { text: "Pedoman khusus yang hanya berlaku di instansi swasta kejuruan", score: 0 },
                { text: "Pengganti UUD 1945 khusus untuk bidang pendidikan teknis vokasi", score: 0 },
                { text: "Dokumen teknis yang disusun langsung oleh satuan pendidikan SMK", score: 0 }
            ]),
            exp: "Peraturan Pemerintah (PP) berada di bawah UUD 1945 dan Undang-Undang (UU). PP tentang SNP berfungsi sebagai regulasi turunan pelaksana teknis untuk menjalankan amanat UU No. 20 Tahun 2003.",
            cat: "SKB Umum - Regulasi Pendidikan"
        },
        {
            type: "BINARY",
            q: "Sesuai regulasi Perlindungan Anak (UU No. 35 Tahun 2014) dan regulasi pencegahan kekerasan di satuan pendidikan (Permendikbudristek No. 46 Tahun 2023), tugas utama Tim Pencegahan dan Penanganan Kekerasan (TPPK) di SMK adalah...",
            ans: "Mengkoordinasikan upaya pencegahan, penanganan, dan penyelesaian laporan dugaan kekerasan (perundungan, kekerasan seksual, intoleransi) di lingkungan sekolah",
            opts: cleanAndValidateOptions([
                { text: "Mengkoordinasikan upaya pencegahan, penanganan, dan penyelesaian laporan dugaan kekerasan (perundungan, kekerasan seksual, intoleransi) di lingkungan sekolah", score: 1 },
                { text: "Memberikan sanksi pidana penjara secara langsung kepada pelaku kekerasan", score: 0 },
                { text: "Mengatur pembagian jam mengajar guru bimbingan konseling", score: 0 },
                { text: "Mengawasi pelaksanaan Uji Kompetensi Keahlian di bengkel kejuruan", score: 0 },
                { text: "Menilai kinerja harian kepala sekolah dan guru kedinasan", score: 0 }
            ]),
            exp: "TPPK dibentuk di tingkat satuan pendidikan untuk merespons, memproses laporan, dan merancang program pencegahan kekerasan (fisik, psikis, perundungan, kekerasan seksual, serta intoleransi) guna menciptakan lingkungan sekolah yang aman.",
            cat: "SKB Umum - Kebijakan Pendidikan"
        },
        {
            type: "BINARY",
            q: "Dokumen *Kerangka Kualifikasi Nasional Indonesia* (KKNI) yang diatur dalam Perpres No. 8 Tahun 2012 menempatkan lulusan SMK (program 3 tahun) pada jenjang kualifikasi...",
            ans: "Level 2",
            opts: cleanAndValidateOptions([
                { text: "Level 2", score: 1 },
                { text: "Level 1", score: 0 },
                { text: "Level 3", score: 0 },
                { text: "Level 5", score: 0 },
                { text: "Level 6", score: 0 }
            ]),
            exp: "Berdasarkan penjenjangan KKNI: Lulusan SMK Program 3 Tahun berada pada Level 2 (Operator/Pelaksana), sedangkan lulusan SMK 4 Tahun berada pada Level 3 (Teknisi/Analis).",
            cat: "SKB Umum - Kualifikasi Profesi"
        },
        {
            type: "BINARY",
            q: "Penguatan Profil Pelajar Pancasila dalam Kurikulum Merdeka mengusung 6 dimensi utama. Manakah dari pilihan berikut yang *bukan* merupakan dimensi Profil Pelajar Pancasila?",
            ans: "Kecerdasan Kognitif Tinggi",
            opts: cleanAndValidateOptions([
                { text: "Kecerdasan Kognitif Tinggi", score: 1 },
                { text: "Beriman, bertakwa kepada Tuhan YME, dan berakhlak mulia", score: 0 },
                { text: "Berkebinekaan global dan Gotong royong", score: 0 },
                { text: "Mandiri", score: 0 },
                { text: "Bernalar kritis dan Kreatif", score: 0 }
            ]),
            exp: "Enam dimensi Profil Pelajar Pancasila adalah: (1) Beriman, bertakwa kepada Tuhan YME & berakhlak mulia, (2) Berkebinekaan global, (3) Gotong royong, (4) Mandiri, (5) Bernalar kritis, dan (6) Kreatif. 'Kecerdasan Kognitif Tinggi' bukan nama dimensi P5.",
            cat: "SKB Umum - Kurikulum Merdeka"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Permendikbudristek No. 56/M/2022 (dan pembaruannya), alokasi jam pembelajaran untuk mata pelajaran Praktik Kerja Lapangan (PKL) di kelas XII SMK 3 tahun adalah sebesar...",
            ans: "44 JP per minggu (dilaksanakan terblok selama 1 semester atau setara 792 JP)",
            opts: cleanAndValidateOptions([
                { text: "44 JP per minggu (dilaksanakan terblok selama 1 semester atau setara 792 JP)", score: 1 },
                { text: "2 JP per minggu sepanjang tahun ajaran kelas X hingga XII", score: 0 },
                { text: "10 JP per minggu yang diselingi dengan tatap muka teori di kelas", score: 0 },
                { text: "80 JP per bulan tanpa pendampingan dari guru pembimbing", score: 0 },
                { text: "100 JP total selama 3 tahun masa studi kejuruan", score: 0 }
            ]),
            exp: "Mata pelajaran PKL pada Kurikulum Merdeka SMK diatur dengan beban 44 JP per minggu yang dilaksanakan secara terstruktur/blok selama 1 semester (sekitar 18 minggu x 44 JP = 792 JP) di kelas XII.",
            cat: "SKB Umum - Regulasi SMK"
        },
        {
            type: "BINARY",
            q: "Dalam Peraturan Pemerintah No. 19 Tahun 2017, kewajiban guru untuk melaksanakan kegiatan penunjang seperti menjadi pembimbing ekstrakurikuler atau wali kelas diakui sebagai...",
            ans: "Ekuivalensi jam beban kerja guru (jam tatap muka)",
            opts: cleanAndValidateOptions([
                { text: "Ekuivalensi jam beban kerja guru (jam tatap muka)", score: 1 },
                { text: "Pengganti ijazah S2 bagi guru yang belum magister", score: 0 },
                { text: "Syarat wajib penerbitan lisensi LSP-P1", score: 0 },
                { text: "Komponen pembebasan pajak penghasilan guru ASN", score: 0 },
                { text: "Kegiatan pengayaan di luar perhitungan linieritas mengajar", score: 0 }
            ]),
            exp: "Tugas tambahan guru seperti Wali Kelas (diakui setara 2 JP), Pembina Ekstrakurikuler (2 JP), Kepala Bengkel/Laboratorium (12 JP) diperhitungkan sebagai ekuivalensi beban kerja tatap muka 24 jam/minggu.",
            cat: "SKB Umum - Regulasi Guru"
        },
        {
            type: "BINARY",
            q: "Badan Nasional Sertifikasi Profesi (BNSP) memegang peranan penting dalam pendidikan kejuruan SMK, yaitu dalam hal...",
            ans: "Memberikan lisensi kepada LSP SMK dan mengawasi pelaksanaan sistem sertifikasi kompetensi kerja nasional",
            opts: cleanAndValidateOptions([
                { text: "Memberikan lisensi kepada LSP SMK dan mengawasi pelaksanaan sistem sertifikasi kompetensi kerja nasional", score: 1 },
                { text: "Menyusun kurikulum mata pelajaran umum sejarah dan bahasa Indonesia", score: 0 },
                { text: "Menentukan besaran Gaji dan Tunjangan Kinerja guru ASN", score: 0 },
                { text: "Menilai kelayakan bangunan fisik kelas dan lapangan olahraga", score: 0 },
                { text: "Menyelenggarakan Seleksi Pengadaan CPNS Guru Kejuruan", score: 0 }
            ]),
            exp: "BNSP merupakan lembaga independen yang bertugas menjamin mutu kompetensi tenaga kerja melalui pemberian lisensi kepada Lembaga Sertifikasi Profesi (termasuk LSP-P1 SMK) dan sertifikasi kompetensi.",
            cat: "SKB Umum - Kebijakan Sertifikasi"
        },
        {
            type: "BINARY",
            q: "Salah satu pilar utama dalam pembenahan pendidikan kejuruan sesuai konsep *Link and Match* adalah penyusunan kurikulum bersama antara SMK dan Industri. Proses ini biasa dinamakan...",
            ans: "Penyelarasan Kurikulum (Curriculum Alignment / Harmonization)",
            opts: cleanAndValidateOptions([
                { text: "Penyelarasan Kurikulum (Curriculum Alignment / Harmonization)", score: 1 },
                { text: "Standardisasi Akademik Tunggal", score: 0 },
                { text: "Rekomendasi Ujian Nasional Kejuruan", score: 0 },
                { text: "Pengesahan Kurikulum Teoretis Kemendikbud", score: 0 },
                { text: "Akreditasi Mandiri Satuan Pendidikan", score: 0 }
            ]),
            exp: "Penyelarasan kurikulum adalah proses menyesuaikan dan mengintegrasikan kompetensi kebutuhan DUDIKA ke dalam Alur Tujuan Pembelajaran (ATP) dan Modul Ajar SMK.",
            cat: "SKB Umum - Kebijakan SMK"
        },
        {
            type: "BINARY",
            q: "UU Sisdiknas No. 20 Tahun 2003 menegaskan bahwa Hak Peserta Didik di setiap satuan pendidikan mencakup hal berikut, *kecuali*...",
            ans: "Mendapatkan jaminan lulus otomatis tanpa mengikuti proses penilaian dan evaluasi",
            opts: cleanAndValidateOptions([
                { text: "Mendapatkan jaminan lulus otomatis tanpa mengikuti proses penilaian dan evaluasi", score: 1 },
                { text: "Mendapatkan pelayanan pendidikan sesuai dengan bakat, minat, dan kemampuannya", score: 0 },
                { text: "Mendapatkan pendidikan agama sesuai dengan agama yang dianutnya dan diajarkan oleh pendidik yang seagama", score: 0 },
                { text: "Mendapatkan beasiswa bagi yang berprestasi atau kurang mampu secara ekonomi", score: 0 },
                { text: "Pindah ke program pendidikan pada jalur dan satuan pendidikan lain yang setara", score: 0 }
            ]),
            exp: "Sesuai Pasal 12 UU No. 20/2003, siswa berhak atas pelayanan pendidikan, beasiswa, dan pindah jalur, namun TIDAK ADA hak untuk lulus otomatis tanpa memenuhi kriteria kelulusan dan penilaian.",
            cat: "SKB Umum - UU Sisdiknas"
        },
        {
            type: "BINARY",
            q: "Prinsip utama Aksesibilitas bagi Peserta Didik Berkebutuhan Khusus di SMK Inklusi diatur untuk menjamin...",
            ans: "Kesempatan belajar yang setara melalui penyesuaian kurikulum (akomodasi yang layak) dan sarana prasarana yang ramah disabilitas",
            opts: cleanAndValidateOptions([
                { text: "Kesempatan belajar yang setara melalui penyesuaian kurikulum (akomodasi yang layak) dan sarana prasarana yang ramah disabilitas", score: 1 },
                { text: "Pembebasan total dari semua kegiatan praktikum kejuruan di bengkel", score: 0 },
                { text: "Pemberian nilai ijazah maksimal secara otomatis tanpa ujian", score: 0 },
                { text: "Pemisahan fisik total seluruh kelas antara siswa disabilitas dan non-disabilitas", score: 0 },
                { text: "Pengalihan peserta didik disabilitas ke sekolah non-formal secara sepihak", score: 0 }
            ]),
            exp: "Pendidikan inklusif menjamin penyediaan akomodasi yang layak bagi anak berkebutuhan khusus (ABK) melalui modifikasi kurikulum, metode mengajar, dan sarana yang dapat diakses.",
            cat: "SKB Umum - Kebijakan Inklusi"
        },
        {
            type: "BINARY",
            q: "Berdasarkan regulasi manajemen ASN, skema pengangkatan Guru Pegawai Pemerintah dengan Perjanjian Kerja (PPPK) bertujuan untuk...",
            ans: "Memenuhi kebutuhan tenaga pendidik profesional secara cepat serta memberikan kepastian status hukum dan kesejahteraan bagi guru non-ASN",
            opts: cleanAndValidateOptions([
                { text: "Memenuhi kebutuhan tenaga pendidik profesional secara cepat serta memberikan kepastian status hukum dan kesejahteraan bagi guru non-ASN", score: 1 },
                { text: "Menggantikan seluruh posisi Guru PNS secara permanen dalam waktu 1 tahun", score: 0 },
                { text: "Menghapus kewajiban guru untuk memiliki Sertifikat Pendidik (Serdik)", score: 0 },
                { text: "Mengurangi alokasi anggaran pendidikan 20% dalam APBN", score: 0 },
                { text: "Membatasi guru dalam mengembangkan kompetensi dan kualifikasi akademik", score: 0 }
            ]),
            exp: "Pengadaan Guru PPPK merupakan kebijakan strategis pemerintah untuk menyelesaikan penataan guru non-ASN, memenuhi kekurangan guru profesional, dan memberikan perlindungan serta kesejahteraan.",
            cat: "SKB Umum - Kebijakan ASN"
        },
        {
            type: "BINARY",
            q: "Sistem Rapor Pendidikan yang dikembangkan oleh Kemendikbudristek bersumber dari data utama yaitu...",
            ans: "Hasil Asesmen Nasional (AN), Data Pokok Pendidikan (Dapodik), Tracer Study SMK, dan Platform Digital Guru",
            opts: cleanAndValidateOptions([
                { text: "Hasil Asesmen Nasional (AN), Data Pokok Pendidikan (Dapodik), Tracer Study SMK, dan Platform Digital Guru", score: 1 },
                { text: "Nilai ujian akhir semester cetak dari masing-masing guru mata pelajaran saja", score: 0 },
                { text: "Laporan bulanan absensi fisik peserta didik dan staf TU", score: 0 },
                { text: "Hasil akreditasi organisasi masyarakat di luar Kementerian", score: 0 },
                { text: "Data perolehan beasiswa instansi swasta lokal", score: 0 }
            ]),
            exp: "Rapor Pendidikan mengintegrasikan data dari Asesmen Nasional, Dapodik, Tracer Study (khusus SMK), serta data kementerian terkait untuk menyajikan profil mutu sekolah yang objektif.",
            cat: "SKB Umum - Kebijakan Evaluasi"
        },
        {
            type: "BINARY",
            q: "Tujuan utama penyelenggaraan *Tracer Study* (Studi Penelusuran Lulusan) di SMK adalah...",
            ans: "Memetakan daya serap lulusan (bekerja, melanjutkan studi, wirausaha) serta mengukur relevansi pembelajaran SMK dengan kebutuhan DUDIKA",
            opts: cleanAndValidateOptions([
                { text: "Memetakan daya serap lulusan (bekerja, melanjutkan studi, wirausaha) serta mengukur relevansi pembelajaran SMK dengan kebutuhan DUDIKA", score: 1 },
                { text: "Menagih iuran alumni untuk kas pembangunan gedung baru sekolah", score: 0 },
                { text: "Membatalkan ijazah lulusan yang belum bekerja setelah 6 bulan", score: 0 },
                { text: "Menentukan daftar urutan ranking kelulusan siswa terbaik secara nasional", score: 0 },
                { text: "Menyeleksi calon guru baru yang diambil langsung dari alumni unggulan", score: 0 }
            ]),
            exp: "Tracer Study SMK berguna sebagai umpan balik evaluasi mutu, mengevaluasi angka BMW (Bekerja, Melanjutkan studi, Wirausaha), dan menjadi acuan perencanaan kurikulum serta intervensi kebijakan.",
            cat: "SKB Umum - Kebijakan SMK"
        },
        {
            type: "BINARY",
            q: "Dalam regulasi Standar Pengelolaan Pendidikan, peran dunia industri (DUDIKA) pada SMK diwujudkan melalui lembaga kerja sama formal yang disebut...",
            ans: "Komite Sekolah dan Majelis Sekolah / Dewan Komite Industri",
            opts: cleanAndValidateOptions([
                { text: "Komite Sekolah dan Majelis Sekolah / Dewan Komite Industri", score: 1 },
                { text: "Serikat Buruh Satuan Pendidikan", score: 0 },
                { text: "Lembaga Swadaya Pengawas Perdagangan", score: 0 },
                { text: "Dewan Kehormatan Etika Kepegawaian Daerah", score: 0 },
                { text: "Badan Pemeriksa Keuangan Sekolah", score: 0 }
            ]),
            exp: "Komite Sekolah di SMK melibatkan tokoh masyarakat dan perwakilan DUDIKA untuk memperkuat kemitraan, pengawasan, serta dukungan terhadap sarana praktikum dan magang siswa.",
            cat: "SKB Umum - Kebijakan SMK"
        },
        {
            type: "BINARY",
            q: "Regulasi mengenai Perlindungan Hukum bagi Guru dalam menjalankan tugas profesinya diatur dalam PP No. 74 Tahun 2008 / PP No. 19 Tahun 2017. Perlindungan tersebut meliputi...",
            ans: "Perhitungan perlindungan hukum, perlindungan profesi, perlindungan keselamatan dan kesehatan kerja, serta perlindungan hak kekayaan intelektual",
            opts: cleanAndValidateOptions([
                { text: "Perhitungan perlindungan hukum, perlindungan profesi, perlindungan keselamatan dan kesehatan kerja, serta perlindungan hak kekayaan intelektual", score: 1 },
                { text: "Jaminan kebebasan mutlak dari segala tindak pidana di luar sekolah", score: 0 },
                { text: "Pemberian imunitas hukum sehingga guru tidak dapat dituntut oleh hukum perdata sama sekali", score: 0 },
                { text: "Perlindungan atas usaha sampingan pribadi guru di luar jam dinas", score: 0 },
                { text: "Fasilitas pembebasan biaya bea cukai impor barang alat industri pribadi", score: 0 }
            ]),
            exp: "Perlindungan guru mencakup 4 aspek: Perlindungan Hukum (tindak kekerasan/ancaman dari pihak luar), Perlindungan Profesi, Perlindungan K3, dan Perlindungan Hak Kekayaan Intelektual (HKI).",
            cat: "SKB Umum - Regulasi Guru"
        },
        {
            type: "BINARY",
            q: "Mata Pelajaran 'Projek Kreatif dan Kewirausahaan' (PKK) di SMK Kurikulum Merdeka dirancang untuk...",
            ans: "Mendorong peserta didik menghasilkan produk (barang/jasa) riil yang bernilai ekonomi serta menumbuhkan jiwa wirausaha",
            opts: cleanAndValidateOptions([
                { text: "Mendorong peserta didik menghasilkan produk (barang/jasa) riil yang bernilai ekonomi serta menumbuhkan jiwa wirausaha", score: 1 },
                { text: "Menghafal rumus-rumus akuntansi dan teori ekonomi mikro secara konseptual saja", score: 0 },
                { text: "Menggantikan seluruh mata pelajaran keahlian teknik dasar", score: 0 },
                { text: "Melatih siswa menjadi pegawai administratif kantor pemerintahan daerah", score: 0 },
                { text: "Membatasi siswa agar tidak membuat bisnis berbasis teknologi modern", score: 0 }
            ]),
            exp: "Mata pelajaran PKK bertujuan memberikan pengalaman langsung bagi siswa dalam membuat prototype hingga memasarkan produk kreatif berbasis keahlian kejuruan mereka.",
            cat: "SKB Umum - Kurikulum Merdeka"
        },
        {
            type: "BINARY",
            q: "Konsep *Skema Sertifikasi Okupasi* pada Uji Kompetensi Keahlian (UKK) di SMK berorientasi pada...",
            ans: "Pengakuan kompetensi peserta didik terhadap posisi jabatan/pekerjaan spesifik sesuai standar SKKNI / Dunia Kerja",
            opts: cleanAndValidateOptions([
                { text: "Pengakuan kompetensi peserta didik terhadap posisi jabatan/pekerjaan spesifik sesuai standar SKKNI / Dunia Kerja", score: 1 },
                { text: "Pengukuran tingkat hafalan teori sejarah kejuruan secara tertulis", score: 0 },
                { text: "Penilaian kemampuan akademik dasar untuk seleksi Perguruan Tinggi Tinggi", score: 0 },
                { text: "Kelulusan mata pelajaran muatan lokal khas daerah", score: 0 },
                { text: "Penetapan ijazah kesetaraan paket C bagi siswa berprestasi", score: 0 }
            ]),
            exp: "Sertifikasi Okupasi mengukur kelompok unit kompetensi yang menyatu dalam suatu unit kerja/jabatan tertentu (misal: Welder Subsea, Junior Web Developer) sesuai tuntutan dunia industri.",
            cat: "SKB Umum - Kebijakan SMK"
        },

        // ==========================================
        // BAGIAN 2: PRINSIP DASAR ILMU PENDIDIKAN & PEDAGOGIK (39-76)
        // ==========================================
        {
            type: "BINARY",
            q: "Model pembelajaran *Project-Based Learning* (PjBL) sangat direkomendasikan pada SMK. Sintaks PjBL yang benar secara berurutan adalah...",
            ans: "Pertanyaan Mendasar -> Desain Perencanaan Projek -> Menyusun Jadwal -> Memonitor Kemajuan Projek -> Menguji Hasil -> Evaluasi Pengalaman",
            opts: cleanAndValidateOptions([
                { text: "Pertanyaan Mendasar -> Desain Perencanaan Projek -> Menyusun Jadwal -> Memonitor Kemajuan Projek -> Menguji Hasil -> Evaluasi Pengalaman", score: 1 },
                { text: "Menyusun Jadwal -> Pertanyaan Mendasar -> Menguji Hasil -> Desain Projek -> Memonitor -> Evaluasi", score: 0 },
                { text: "Orientasi Masalah -> Organisasi Belajar -> Penyelidikan -> Menyajikan Karya -> Analisis Evaluasi", score: 0 },
                { text: "Stimulasi -> Identifikasi Masalah -> Pengumpulan Data -> Pengolahan Data -> Pembuktian -> Menarik Kesimpulan", score: 0 },
                { text: "Penjelasan Teori -> Praktik Pengoperasian -> Penilaian Ujian -> Pengulangan Praktik -> Remedial", score: 0 }
            ]),
            exp: "Sintaks PjBL (Lucas, 2007) terdiri dari: 1. Start with Essential Question, 2. Design Project Plan, 3. Create Schedule, 4. Monitor Students & Project Progress, 5. Assess the Outcome, 6. Evaluate the Experience.",
            cat: "SKB Umum - Model Pembelajaran"
        },
        {
            type: "BINARY",
            q: "Teori belajar Konstruktivisme yang dipelopori oleh Jean Piaget dan Lev Vygotsky menegaskan bahwa pengetahuan akan terbentuk secara efektif apabila...",
            ans: "Peserta didik secara aktif mengonstruksi pemahamannya sendiri melalui interaksi dengan pengalaman empiris dan lingkungan sosialnya",
            opts: cleanAndValidateOptions([
                { text: "Peserta didik secara aktif mengonstruksi pemahamannya sendiri melalui interaksi dengan pengalaman empiris dan lingkungan sosialnya", score: 1 },
                { text: "Guru mentransfer ilmu secara verbal melalui metode ceramah terstruktur", score: 0 },
                { text: "Siswa diberikan stimulus berupa hadiah (*reward*) dan hukuman (*punishment*) secara intensif", score: 0 },
                { text: "Siswa menghafal teks buku ajar secara berulang-ulang hingga terbiasa", score: 0 },
                { text: "Proses pemrosesan informasi disimpan dalam otak tanpa perlu tindakan nyata", score: 0 }
            ]),
            exp: "Konstruktivisme memandang bahwa belajar adalah proses aktif di mana pebelajar mengonstruksi gagasan baru atau konsep berdasarkan pengetahuan awal dan pengalaman langsung.",
            cat: "SKB Umum - Teori Belajar"
        },
        {
            type: "BINARY",
            q: "Perhatikan gambar rubrik asesmen kinerja praktikum berikut:<div style='margin: 12px 0; text-align: center;'><svg width='300' height='110' viewBox='0 0 300 110' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='10' width='280' height='90' rx='6' fill='#F8FAFC' stroke='#94A3B8' stroke-width='1.5'/><line x1='10' y1='38' x2='290' y2='38' stroke='#94A3B8' stroke-width='1.5'/><line x1='110' y1='10' x2='110' y2='100' stroke='#94A3B8' stroke-width='1.5'/><line x1='200' y1='10' x2='200' y2='100' stroke='#94A3B8' stroke-width='1.5'/><text x='60' y='28' fill='#0F172A' font-size='10' font-weight='bold' text-anchor='middle'>Kriteria</text><text x='155' y='28' fill='#0F172A' font-size='10' font-weight='bold' text-anchor='middle'>Skor 1-3</text><text x='245' y='28' fill='#0F172A' font-size='10' font-weight='bold' text-anchor='middle'>Skor 4-5</text><text x='60' y='60' fill='#334155' font-size='9' text-anchor='middle'>Prosedur K3</text><text x='155' y='60' fill='#64748B' font-size='8' text-anchor='middle'>Tidak pakai APD</text><text x='245' y='60' fill='#166534' font-size='8' text-anchor='middle'>APD Lengkap & Taat</text><text x='60' y='88' fill='#334155' font-size='9' text-anchor='middle'>Presisi Produk</text><text x='155' y='88' fill='#64748B' font-size='8' text-anchor='middle'>Toleransi > 1mm</text><text x='245' y='88' fill='#166534' font-size='8' text-anchor='middle'>Toleransi ≤ 0.05mm</text></svg></div>Penggunaan rubrik analitik seperti pada gambar di atas dalam penilaian praktikum SMK bertujuan untuk...",
            ans: "Menyediakan kriteria penilaian yang transparan, terukur, dan objektif terhadap proses serta hasil karya peserta didik",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan kriteria penilaian yang transparan, terukur, dan objektif terhadap proses serta hasil karya peserta didik", score: 1 },
                { text: "Mempermudah guru dalam memberikan nilai maksimal tanpa perlu observasi", score: 0 },
                { text: "Menggantikan peran penguji dari pihak industri eksternal", score: 0 },
                { text: "Menghapuskan kewajiban ujian tertulis pada mata pelajaran umum", score: 0 },
                { text: "Membatasi daya kreatif siswa dalam memodifikasi alat keselamatan", score: 0 }
            ]),
            exp: "Rubrik penilaian analitik merinci kriteria performa ke dalam beberapa deskriptor tingkatan skor, sehingga penilaian praktikum kejuruan bersifat transparan, objektif, dan dapat menjadi acuan umpan balik.",
            cat: "SKB Umum - Asesmen Pembelajaran"
        },
        {
            type: "BINARY",
            q: "Teori Belajar Behavioristik (Skinner, Pavlov, Thorndike) mengasumsikan bahwa perubahan perilaku belajar siswa terjadi sebagai hasil dari...",
            ans: "Hubungan Stimulus-Respon (S-R) yang diperkuat melalui penguatan (*reinforcement*) positif atau negatif",
            opts: cleanAndValidateOptions([
                { text: "Hubungan Stimulus-Respon (S-R) yang diperkuat melalui penguatan (*reinforcement*) positif atau negatif", score: 1 },
                { text: "Proses pemetaaan skema kognitif di dalam memori jangka panjang", score: 0 },
                { text: "Internalisasi nilai moral dan kebudayaan setempat secara langsung", score: 0 },
                { text: "Refleksi metakognitif terhadap kesalahan pembuktian teori", score: 0 },
                { text: "Pencapaian aktualisasi diri secara mandiri tanpa dorongan eksternal", score: 0 }
            ]),
            exp: "Behaviorisme berfokus pada perilaku yang dapat diamati sebagai hasil dari asosiasi antara stimulus dan respons, yang diperkuat melalui penguatan (reinforcement).",
            cat: "SKB Umum - Teori Belajar"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMK menyusun *Pembelajaran Berdiferensiasi* untuk memfasilitasi keragaman siswa di bengkel. Guru membagi kelompok praktikum berdasarkan tingkat kesiapan belajar (*readiness*) siswa. Strategi berdiferensiasi ini tergolong pada diferensiasi...",
            ans: "Diferensiasi Proses",
            opts: cleanAndValidateOptions([
                { text: "Diferensiasi Proses", score: 1 },
                { text: "Diferensiasi Konten", score: 0 },
                { text: "Diferensiasi Produk", score: 0 },
                { text: "Diferensiasi Lingkungan Belajar", score: 0 },
                { text: "Diferensiasi Evaluasi Akhir", score: 0 }
            ]),
            exp: "Diferensiasi proses berkaitan dengan bagaimana siswa memahami atau memproses informasi/keterampilan (misalnya dengan skenario pendampingan bertingkat/scaffolding sesuai kesiapan belajar).",
            cat: "SKB Umum - Pembelajaran Berdiferensiasi"
        },
        {
            type: "BINARY",
            q: "Dalam Taxonomy Bloom (revisi Krathwohl & Anderson), ranah kognitif tingkat tinggi (*Higher Order Thinking Skills* / HOTS) mencakup jenjang...",
            ans: "Menganalisis (C4), Evaluasi (C5), dan Mencipta (C6)",
            opts: cleanAndValidateOptions([
                { text: "Menganalisis (C4), Evaluasi (C5), dan Mencipta (C6)", score: 1 },
                { text: "Mengingat (C1), Memahami (C2), dan Menerapkan (C3)", score: 0 },
                { text: "Menirukan (P1), Memanipulasi (P2), dan Presisi (P3)", score: 0 },
                { text: "Menerima (A1), Merespons (A2), dan Menghargai (A3)", score: 0 },
                { text: "Memahami (C2), Menerapkan (C3), dan Menganalisis (C4)", score: 0 }
            ]),
            exp: "HOTS pada dimensi kognitif Bloom Revisi mencakup tingkatan C4 (Analyzing), C5 (Evaluating), dan C6 (Creating).",
            cat: "SKB Umum - Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam pembelajaran kejuruan di SMK, pendekatan *Problem-Based Learning* (PBL) sangat cocok diterapkan untuk...",
            ans: "Melatih siswa memecahkan masalah praktis/teknis yang kompleks dan tidak terstruktur (*ill-structured problem*) sesuai kondisi lapangan",
            opts: cleanAndValidateOptions([
                { text: "Melatih siswa memecahkan masalah praktis/teknis yang kompleks dan tidak terstruktur (*ill-structured problem*) sesuai kondisi lapangan", score: 1 },
                { text: "Menghafal nama-nama komponen mesin tanpa perlu bongkar pasang", score: 0 },
                { text: "Menggantikan kegiatan praktik dengan diskusi teori di dalam kelas", score: 0 },
                { text: "Mempercepat durasi jam pelajaran agar kelas selesai lebih awal", score: 0 },
                { text: "Menilai kemampuan menulis indah pada lembar jawaban siswa", score: 0 }
            ]),
            exp: "PBL berfokus pada masalah otentik dunia nyata yang bersifat open-ended / ill-structured sehingga melatih keterampilan bernalar kritis, investigasi, dan pemecahan masalah.",
            cat: "SKB Umum - Model Pembelajaran"
        },
        {
            type: "BINARY",
            q: "Prinsip utama Zone of Proximal Development (ZPD) yang dikemukakan Vygotsky dalam pembelajaran praktikum di SMK adalah...",
            ans: "Jarak antara tingkat perkembangan aktual siswa saat memecahkan masalah mandiri dengan tingkat perkembangan potensial di bawah bimbingan guru/bantuan teman sebaya (*scaffolding*)",
            opts: cleanAndValidateOptions([
                { text: "Jarak antara tingkat perkembangan aktual siswa saat memecahkan masalah mandiri dengan tingkat perkembangan potensial di bawah bimbingan guru/bantuan teman sebaya (*scaffolding*)", score: 1 },
                { text: "Jarak fisik ideal antara area kerja siswa satu dengan siswa lainnya di laboratorium", score: 0 },
                { text: "Batas kemampuan maksimal intelegensi siswa yang tidak dapat ditingkatkan lagi", score: 0 },
                { text: "Waktu yang dibutuhkan siswa untuk menyelesaikan tes ujian teori", score: 0 },
                { text: "Perbedaan nilai rerata kelas dengan standar Kriteria Ketuntasan Minimal", score: 0 }
            ]),
            exp: "ZPD merupakan rentang kemampuan yang sedang berkembang. Bantuan yang tepat (scaffolding) dari guru atau peer-tutor memungkinkan siswa mencapai tingkat kemampuan potensialnya.",
            cat: "SKB Umum - Teori Belajar"
        },
        {
            type: "BINARY",
            q: "Fungsi utama dari *Diagnostic Assessment* (Asesmen Diagnostik) yang dilakukan guru di awal tahun ajaran atau awal bab baru adalah...",
            ans: "Mengidentifikasi kompetensi awal, kekuatan, kelemahan, serta gaya belajar dan latar belakang siswa sebagai dasar merancang pembelajaran",
            opts: cleanAndValidateOptions([
                { text: "Mengidentifikasi kompetensi awal, kekuatan, kelemahan, serta gaya belajar dan latar belakang siswa sebagai dasar merancang pembelajaran", score: 1 },
                { text: "Determinan utama menentukan kelulusan siswa pada akhir semester", score: 0 },
                { text: "Memberikan sanksi akademik kepada siswa yang nilainya paling rendah", score: 0 },
                { text: "Menghitung besaran tunjangan profesi guru pengampu", score: 0 },
                { text: "Menyeleksi siswa yang berhak mendapatkan seragam sekolah gratis", score: 0 }
            ]),
            exp: "Asesmen diagnostik (baik kognitif maupun non-kognitif) bertujuan untuk memetakan kondisi awal siswa agar guru dapat menyesuaikan strategi pembelajaran berdiferensiasi.",
            cat: "SKB Umum - Asesmen Pembelajaran"
        },
        {
            type: "BINARY",
            q: "Dalam pembelajaran vokasi SMK, ranah Psikomotorik menjadi perhatian utama. Berdasarkan taksonomi Dave, urutan tingkatan kemampuan psikomotorik dari dasar hingga mahir adalah...",
            ans: "Imitasi -> Manipulasi -> Presisi -> Artikulasi -> Naturalisasi",
            opts: cleanAndValidateOptions([
                { text: "Imitasi -> Manipulasi -> Presisi -> Artikulasi -> Naturalisasi", score: 1 },
                { text: "Naturalisasi -> Artikulasi -> Presisi -> Manipulasi -> Imitasi", score: 0 },
                { text: "Persepsi -> Kesiapan -> Respon Terpimpin -> Mekanisme -> Adaptasi", score: 0 },
                { text: "Mengamati -> Menanya -> Mencoba -> Menalar -> Mengomunikasikan", score: 0 },
                { text: "Menerima -> Merespons -> Menilai -> Mengorganisasi -> Karakterisasi", score: 0 }
            ]),
            exp: "Taksonomi Dave untuk ranah psikomotorik terdiri dari: 1. Imitasi (menirukan), 2. Manipulasi (melakukan dengan panduan), 3. Presisi (melakukan dengan akurat), 4. Artikulasi (mengoordinasikan beberapa gerakan), 5. Naturalisasi (gerakan otomatis/mahir).",
            cat: "SKB Umum - Pedagogik"
        },
        {
            type: "BINARY",
            q: "Guru SMK memanfaatkan media pembelajaran berbasis Virtual Reality (VR) atau Simulator Interaktif pada pembelajaran praktikum berrisiko tinggi. Manfaat utama pedagogis penggunaan media tersebut adalah...",
            ans: "Memberikan pengalaman belajar realistis yang aman dari bahaya kecelakaan kerja (*zero risk*) serta efisiensi bahan praktikum",
            opts: cleanAndValidateOptions([
                { text: "Memberikan pengalaman belajar realistis yang aman dari bahaya kecelakaan kerja (*zero risk*) serta efisiensi bahan praktikum", score: 1 },
                { text: "Menghapuskan total kebutuhan tempat bengkel praktikum secara permanen", score: 0 },
                { text: "Memastikan seluruh siswa lulus uji kompetensi sertifikasi tanpa perlu diuji kembali", score: 0 },
                { text: "Menggantikan peran guru sepenuhnya dalam mendampingi belajar siswa", score: 0 },
                { text: "Mengurangi interaksi sosial antar siswa selama kegiatan sekolah", score: 0 }
            ]),
            exp: "Penggunaan media simulasi VR/AR pada praktikum kejuruan (seperti pengelasan bawah air, kelistrikan tegangan tinggi) menjamin keselamatan siswa dari potensi bahaya sekaligus menghemat biaya bahan mentah.",
            cat: "SKB Umum - Media Pembelajaran"
        },
        {
            type: "BINARY",
            q: "Metode *Discovery Learning* memiliki sintaks yang khas. Langkah di mana siswa melakukan eksperimen, membaca literatur, dan mengumpulkan informasi untuk membuktikan hipotesis dinamakan...",
            ans: "Data Collection (Pengumpulan Data)",
            opts: cleanAndValidateOptions([
                { text: "Data Collection (Pengumpulan Data)", score: 1 },
                { text: "Stimulation (Pemberian Rangsangan)", score: 0 },
                { text: "Problem Statement (Identifikasi Masalah)", score: 0 },
                { text: "Verification (Pembuktian)", score: 0 },
                { text: "Generalization (Menarik Kesimpulan)", score: 0 }
            ]),
            exp: "Tahap Data Collection pada Discovery Learning adalah saat peserta didik mengumpulkan berbagai informasi yang relevan melalui membaca, mengamati objek, atau melakukan uji coba/eksperimen.",
            cat: "SKB Umum - Model Pembelajaran"
        },
        {
            type: "BINARY",
            q: "Istilah *Scaffolding* dalam teori pembelajaran konstruktivisme Vygotsky mengacu pada...",
            ans: "Pemberian dukungan atau bantuan belajar secara bertahap oleh guru/teman sebaya dan dikurangi sedikit demi sedikit saat siswa mulai mandiri",
            opts: cleanAndValidateOptions([
                { text: "Pemberian dukungan atau bantuan belajar secara bertahap oleh guru/teman sebaya dan dikurangi sedikit demi sedikit saat siswa mulai mandiri", score: 1 },
                { text: "Pembuatan kerangka besi perancah untuk praktikum teknik sipil bangunan", score: 0 },
                { text: "Pemberian hukuman fisik bagi siswa yang mengalami keterlambatan tugas", score: 0 },
                { text: "Penyusunan urutan nomor meja praktikum di bengkel kejuruan", score: 0 },
                { text: "Pemberian nilai bonus cuma-cuma pada setiap akhir pekan", score: 0 }
            ]),
            exp: "Scaffolding adalah teknik bantuan sementara yang diberikan pendidik kepada siswa selama tahap awal pembelajaran, dan dilepas secara bertahap ketika siswa makin menguasai konsep/keterampilan tersebut.",
            cat: "SKB Umum - Teori Belajar"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMK menerapkan *Penilaian Autentik* (*Authentic Assessment*) pada akhir bab pembelajaran keahlian. Ciri utama dari asesmen autentik adalah...",
            ans: "Tugas penilaian mencerminkan dunia nyata (real-world tasks) dan menuntut siswa menampilkan performa langsung secara bermakna",
            opts: cleanAndValidateOptions([
                { text: "Tugas penilaian mencerminkan dunia nyata (real-world tasks) dan menuntut siswa menampilkan performa langsung secara bermakna", score: 1 },
                { text: "Penilaian yang hanya menggunakan soal pilihan ganda berbasis komputer", score: 0 },
                { text: "Ujian tertulis hafalan definisi dan rumus-rumus teoritis", score: 0 },
                { text: "Penilaian yang dilakukan oleh lembaga sertifikasi asing di luar negeri", score: 0 },
                { text: "Pemberian kuis singkat 5 menit di awal setiap tatap muka", score: 0 }
            ]),
            exp: "Asesmen autentik mengukur kemampuan siswa pada konteks nyata kehidupan/dunia kerja (misalnya membuat produk, memperbaiki kerusakan mesin riil, mempresentasikan proposal bisnis).",
            cat: "SKB Umum - Asesmen Pembelajaran"
        },
        {
            type: "BINARY",
            q: "Teori Humanistik dalam pendidikan (Carl Rogers, Abraham Maslow) menekankan bahwa tujuan utama proses pembelajaran adalah...",
            ans: "Memanusiakan manusia (self-actualization) dan membantu peserta didik mengenali serta mengaktualisasikan potensi dirinya secara optimal",
            opts: cleanAndValidateOptions([
                { text: "Memanusiakan manusia (self-actualization) dan membantu peserta didik mengenali serta mengaktualisasikan potensi dirinya secara optimal", score: 1 },
                { text: "Membentuk kebiasaan siswa melalui pemberian penguatan refleks kondisikebal", score: 0 },
                { text: "Mengisi otak siswa dengan fakta sains mutakhir sebanyak-banyaknya", score: 0 },
                { text: "Menjadikan siswa sebagai tenaga kerja murah bagi korporasi besar", score: 0 },
                { text: "Melatih kepatuhan siswa terhadap otoritas tanpa pembangkangan", score: 0 }
            ]),
            exp: "Teori Humanistik melihat siswa sebagai individu yang memiliki potensi bebas untuk berkembang. Pembelajaran bertujuan memanusiakan manusia dan mencapai aktualisasi diri (self-actualization).",
            cat: "SKB Umum - Teori Belajar"
        },
        {
            type: "BINARY",
            q: "Umpan balik (*feedback*) yang efektif dan konstruktif dari guru kepada siswa setelah melakukan praktikum harus memenuhi prinsip berikut, *kecuali*...",
            ans: "Fokus mencela kelemahan kepribadian pribadi siswa di depan umum",
            opts: cleanAndValidateOptions([
                { text: "Fokus mencela kelemahan kepribadian pribadi siswa di depan umum", score: 1 },
                { text: "Spesifik dan deskriptif mengenai tugas yang dikerjakan", score: 0 },
                { text: "Tepat waktu (*timely*) agar segera dapat ditindaklanjuti siswa", score: 0 },
                { text: "Orientasi pada perbaikan (*actionable / future-oriented*)", score: 0 },
                { text: "Disampaikan dengan bahasa yang membangun dan menghargai usaha siswa", score: 0 }
            ]),
            exp: "Umpan balik yang baik bersifat spesifik, berfokus pada performa/tugas (bukan menyerang pribadi/karakter), tepat waktu, dan memberikan petunjuk cara perbaikan.",
            cat: "SKB Umum - Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam rancangan *Teaching Factory* (TeFa), pola pembelajaran memadukan antara kurikulum sekolah dengan...",
            ans: "Standar alur kerja (*SOP*) dan kualitas mutu produk industri nyata",
            opts: cleanAndValidateOptions([
                { text: "Standar alur kerja (*SOP*) dan kualitas mutu produk industri nyata", score: 1 },
                { text: "Jadwal kegiatan lomba olahraga antarkelas", score: 0 },
                { text: "Sistem penilaian hafalan naskah pidato umum", score: 0 },
                { text: "Buku panduan riset teori dasar fisika murni", score: 0 },
                { text: "Tata tertib keanggotaan organisasi ekstrakurikuler", score: 0 }
            ]),
            exp: "TeFa menyelaraskan proses pembelajaran berbasis produksi (pabrik/bengkel sekolah) dengan SOP, jadwal pengiriman, dan kontrol kualitas (Quality Control) industri sesungguhnya.",
            cat: "SKB Umum - Model Pembelajaran SMK"
        },
        {
            type: "BINARY",
            q: "Prinsip *Apersepsi* dalam tahap pendahuluan pembelajaran bertujuan untuk...",
            ans: "Menghubungkan materi pelajaran yang akan dipelajari dengan pengetahuan awal atau pengalaman yang sudah dimiliki siswa sebelumnya",
            opts: cleanAndValidateOptions([
                { text: "Menghubungkan materi pelajaran yang akan dipelajari dengan pengetahuan awal atau pengalaman yang sudah dimiliki siswa sebelumnya", score: 1 },
                { text: "Menguji keterampilan motorik halus siswa dengan tes fisik cepat", score: 0 },
                { text: "Memberikan soal ujian akhir semester secara mendadak", score: 0 },
                { text: "Membaca tata tertib kedisiplinan sekolah selama 30 menit", score: 0 },
                { text: "Membagikan lembar jawaban ujian minggu lalu tanpa penjelasan", score: 0 }
            ]),
            exp: "Apersepsi adalah kegiatan awal guru untuk mengaitkan materi baru dengan pengalaman/pengetahuan awal yang telah dikuasai siswa (*prior knowledge*) agar proses asimilasi pengetahuan berjalan efektif.",
            cat: "SKB Umum - Pedagogik"
        },
        {
            type: "BINARY",
            q: "Gaya belajar peserta didik dibagi menjadi beberapa tipe utama (Visual, Auditori, Kinestetik). Strategi guru SMK yang paling tepat untuk memfasilitasi siswa dengan gaya belajar *Kinestetik* pada materi perakitan alat adalah...",
            ans: "Menyediakan modul praktikum langsung (*hands-on practice*), bongkar-pasang komponen, dan simulasi fisik",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan modul praktikum langsung (*hands-on practice*), bongkar-pasang komponen, dan simulasi fisik", score: 1 },
                { text: "Wajib mendengarkan ceramah tulisan teori selama 4 jam penuh", score: 0 },
                { text: "Menyajikan rekaman audio ceramah tanpa gambar atau alat peraga", score: 0 },
                { text: "Menugaskan siswa membaca buku teks tanpa menyentuh peralatan bengkel", score: 0 },
                { text: "Meminta siswa menggambar bagan di atas kertas karton tanpa praktik", score: 0 }
            ]),
            exp: "Pebelajar Kinestetik belajar paling efektif melalui gerakan, sentuhan fisik, dan manipulasi alat secara langsung (*learning by doing*).",
            cat: "SKB Umum - Pembelajaran Berdiferensiasi"
        },
        {
            type: "BINARY",
            q: "Dalam pembuatan instrumen soal pilihan ganda yang memenuhi standar HOTS, stimulus yang disajikan hendaknya bersifat...",
            ans: "Kontekstual, berbasis kasus/data riil, menarik, dan menuntut pemrosesan informasi tingkat tinggi",
            opts: cleanAndValidateOptions([
                { text: "Kontekstual, berbasis kasus/data riil, menarik, dan menuntut pemrosesan informasi tingkat tinggi", score: 1 },
                { text: "Abstrak, tanpa data pendukung, dan hanya menanyakan definisi istilah", score: 0 },
                { text: "Sangat singkat dan secara langsung menanyakan rumus matematika baku", score: 0 },
                { text: "Mengutip kalimat utuh dari buku ajar tanpa ada pengolahan data", score: 0 },
                { text: "Rumit secara kebahasaan namun sebenarnya hanya mengingat fakta sejarah", score: 0 }
            ]),
            exp: "Soal HOTS memerlukan stimulus kontekstual (tabel, grafik, wacana kasus, diagram) yang memicu kemampuan berpikir kritis untuk memecahkan masalah.",
            cat: "SKB Umum - Asesmen Pembelajaran"
        },
        {
            type: "BINARY",
            q: "Tahapan *Remedial Teaching* (Pembelajaran Remedial) diberikan kepada peserta didik yang...",
            ans: "Belum mencapai kriteria ketercapaian tujuan pembelajaran (KKTP) setelah dilakukan asesmen sumatif/formatif",
            opts: cleanAndValidateOptions([
                { text: "Belum mencapai kriteria ketercapaian tujuan pembelajaran (KKTP) setelah dilakukan asesmen sumatif/formatif", score: 1 },
                { text: "Telah mencapai nilai sempurna pada ujian awal bab", score: 0 },
                { text: "Ingin mendapatkan nilai ekstra di atas standar rata-rata kelas", score: 0 },
                { text: "Memiliki keahlian teknis lebih tinggi dari teman sekelasnya", score: 0 },
                { text: "Memenangkan kompetensi LKS (Lomba Kompetensi Siswa)", score: 0 }
            ]),
            exp: "Remedial merupakan bentuk intervensi pembelajaran khusus yang diberikan kepada siswa yang mengalami kesulitan belajar dan belum mencapai Kriteria Ketercapaian Tujuan Pembelajaran (KKTP).",
            cat: "SKB Umum - Remedial & Pengayaan"
        },
        {
            type: "BINARY",
            q: "Kegiatan *Pengayaan* (*Enrichment*) ditujukan kepada peserta didik yang...",
            ans: "Telah menguasai CP/TP lebih cepat dari waktu yang ditentukan untuk memperluas dan memperdalam wawasannya",
            opts: cleanAndValidateOptions([
                { text: "Telah menguasai CP/TP lebih cepat dari waktu yang ditentukan untuk memperluas dan memperdalam wawasannya", score: 1 },
                { text: "Mengalami kesulitan dalam memahami konsep dasar kejuruan", score: 0 },
                { text: "Sering tidak hadir dalam kegiatan pembelajaran praktikum", score: 0 },
                { text: "Belum memenuhi kriteria minimum ketuntasan asesmen", score: 0 },
                { text: "Mengalami gangguan konsentrasi belajar ringan di kelas", score: 0 }
            ]),
            exp: "Program Pengayaan diberikan kepada siswa yang belajar lebih cepat/memiliki kemampuan tinggi agar potensi mereka berkembang maksimal melalui tugas-tugas pendalaman.",
            cat: "SKB Umum - Remedial & Pengayaan"
        },
        {
            type: "BINARY",
            q: "Pendekatan *STEM* (Science, Technology, Engineering, and Mathematics) atau *STEAM* (tambah Arts) dalam pendidikan vokasi SMK menekankan pada...",
            ans: "Integrasi lintas disiplin ilmu untuk memecahkan masalah teknis dunia nyata secara kreatif dan inovatif",
            opts: cleanAndValidateOptions([
                { text: "Integrasi lintas disiplin ilmu untuk memecahkan masalah teknis dunia nyata secara kreatif dan inovatif", score: 1 },
                { text: "Pemisahan materi sains dan matematika agar tidak dicampur dengan praktikum kejuruan", score: 0 },
                { text: "Penghapusan materi seni dan budaya dari sekolah menengah kejuruan", score: 0 },
                { text: "Penggunaan komputer hanya untuk mengetik laporan praktikum", score: 0 },
                { text: "Pembelajaran teori fisika kuantum tanpa aplikasi teknis", score: 0 }
            ]),
            exp: "STEM/STEAM menghubungkan Sains, Teknologi, Rekayasa, Seni, dan Matematika dalam konteks pemecahan masalah (problem-solving) dan pembuatan desain produk inovatif.",
            cat: "SKB Umum - Model Pembelajaran"
        },
        {
            type: "BINARY",
            q: "Karakteristik utama pembelajaran *Self-Directed Learning* (SDL) pada siswa SMK adalah...",
            ans: "Siswa memiliki inisiatif mandiri dalam mengidentifikasi kebutuhan belajar, merumuskan tujuan, mengelola sumber daya, dan menilai hasil belajarnya sendiri",
            opts: cleanAndValidateOptions([
                { text: "Siswa memiliki inisiatif mandiri dalam mengidentifikasi kebutuhan belajar, merumuskan tujuan, mengelola sumber daya, dan menilai hasil belajarnya sendiri", score: 1 },
                { text: "Siswa secara total bergantung pada petunjuk mendetail dari guru di setiap langkah", score: 0 },
                { text: "Siswa tidak diizinkan menggunakan sumber belajar internet", score: 0 },
                { text: "Proses belajar yang sepenuhnya ditentukan oleh orang tua siswa di rumah", score: 0 },
                { text: "Pembelajaran tanpa target pencapaian kompetensi yang jelas", score: 0 }
            ]),
            exp: "Self-Directed Learning (Belajar Mandiri) melatih kemandirian dan kesadaran pebelajar untuk mengambil kendali penuh atas proses belajarnya, sebuah soft skill kunci di dunia kerja modern.",
            cat: "SKB Umum - Teori Belajar"
        },
        {
            type: "BINARY",
            q: "Dalam evaluasi proses praktikum kejuruan, guru melakukan pengamatan menggunakan *Checklist Observasi Unjuk Kerja*. Keunggulan instrumen ini adalah...",
            ans: "Memastikan setiap langkah kerja kritis (safety & prosedur) dapat terdokumentasi secara rinci (ya/tidak atau hadir/absen)",
            opts: cleanAndValidateOptions([
                { text: "Memastikan setiap langkah kerja kritis (safety & prosedur) dapat terdokumentasi secara rinci (ya/tidak atau hadir/absen)", score: 1 },
                { text: "Dapat menilai pemahaman perasaan batin siswa secara abstrak", score: 0 },
                { text: "Menggantikan peran pengujian kualitas produk akhir", score: 0 },
                { text: "Menilai kecepatan hafalan rumus teori matematika siswa", score: 0 },
                { text: "Memungkinkan penilaian tanpa harus mendatangi ruang praktikum", score: 0 }
            ]),
            exp: "Checklist unjuk kerja memudahkan penilai mengecek kepatuhan terhadap urutan prosedur operasional standar (SOP) dan aspek keselamatan secara lugas dan terstandardisasi.",
            cat: "SKB Umum - Asesmen Pembelajaran"
        },
        {
            type: "BINARY",
            q: "Teori Pemrosesan Informasi (Atkinson & Shiffrin) membagi memori manusia menjadi tiga tahapan. Informasi sensorik yang diberi perhatian (*attention*) akan diteruskan ke dalam...",
            ans: "Short-Term Memory (Memori Jangka Pendek / Working Memory)",
            opts: cleanAndValidateOptions([
                { text: "Short-Term Memory (Memori Jangka Pendek / Working Memory)", score: 1 },
                { text: "Long-Term Memory (Memori Jangka Panjang) secara permanen", score: 0 },
                { text: "Sensory Register yang tidak terbatas", score: 0 },
                { text: "Alam bawah sadar tanpa pengolahan", score: 0 },
                { text: "Memori Motorik Efektor Refleks", score: 0 }
            ]),
            exp: "Informasi dari indera masuk ke Sensory Memory. Jika diberi atensi/perhatian, informasi tersebut pindah ke Short-Term Memory (Working Memory) untuk diolah sebelum disimbolkan ke Long-Term Memory.",
            cat: "SKB Umum - Teori Belajar"
        },
        {
            type: "BINARY",
            q: "Fungsi *Refleksi Pembelajaran* yang dilakukan guru bersama siswa di akhir kegiatan tatap muka adalah...",
            ans: "Mengevaluasi kesesuaian proses belajar, mengidentifikasi kendala yang dihadapi, serta merencanakan perbaikan pada pertemuan selanjutnya",
            opts: cleanAndValidateOptions([
                { text: "Mengevaluasi kesesuaian proses belajar, mengidentifikasi kendala yang dihadapi, serta merencanakan perbaikan pada pertemuan selanjutnya", score: 1 },
                { text: "Mengisi waktu luang sebelum bel pulang sekolah berbunyi", score: 0 },
                { text: "Menghukum siswa yang tidak memperhatikan penjelasan guru", score: 0 },
                { text: "Menyampaikan pengumuman pembagian tugas kebersihan kelas", score: 0 },
                { text: "Menghitung jumlah siswa yang tidak membayar iuran kas", score: 0 }
            ]),
            exp: "Refleksi pembelajaran adalah kegiatan metacognitive di mana guru dan siswa meninjau kembali apa yang telah dipelajari, bagaimana prosesnya, serta poin-poin peningkatan untuk perbaikan pembelajaran.",
            cat: "SKB Umum - Pedagogik"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMK mendapati siswa yang sangat mahir secara teknis namun kesulitan berkomunikasi dan bekerja dalam tim (*soft skills*). Tindakan pedagogis yang tepat adalah...",
            ans: "Menerapkan pembelajaran kooperatif (*Collaborative Learning*) dengan penugasan peran kelompok yang mendorong komunikasi dan kepemimpinan",
            opts: cleanAndValidateOptions([
                { text: "Menerapkan pembelajaran kooperatif (*Collaborative Learning*) dengan penugasan peran kelompok yang mendorong komunikasi dan kepemimpinan", score: 1 },
                { text: "Membiarkan siswa bekerja sendirian selamanya karena hasil teknisnya bagus", score: 0 },
                { text: "Mengeluarkan siswa dari kelas praktikum sampai ia mau berbicara", score: 0 },
                { text: "Memberikan hukuman pengurangan nilai teknis sebesar 50%", score: 0 },
                { text: "Meminta siswa berpindah ke jurusan non-kejuruan", score: 0 }
            ]),
            exp: "Pembelajaran vokasi seimbang antara *hard skills* dan *soft skills*. Pembelajaran kolaboratif melatih *communication*, *teamwork*, dan *problem solving* interpesonal.",
            cat: "SKB Umum - Strategi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "Konsep *Flipped Classroom* dalam pembelajaran Blended Learning di SMK dilaksanakan dengan cara...",
            ans: "Siswa mempelajari materi teori/pengetahuan dasar secara mandiri di rumah melalui media digital sebelum kelas, lalu waktu tatap muka di sekolah difokuskan untuk praktikum dan diskusi mendalam",
            opts: cleanAndValidateOptions([
                { text: "Siswa mempelajari materi teori/pengetahuan dasar secara mandiri di rumah melalui media digital sebelum kelas, lalu waktu tatap muka di sekolah difokuskan untuk praktikum dan diskusi mendalam", score: 1 },
                { text: "Guru mengajar penuh di kelas dan memberikan tugas praktikum berat untuk dikerjakan di rumah tanpa pengawasan", score: 0 },
                { text: "Pembelajaran 100% online tanpa ada tatap muka praktikum di bengkel", score: 0 },
                { text: "Siswa mengajar guru di dalam kelas menggunakan presentasi slides", score: 0 },
                { text: "Proses pembelajaran yang dibalik yaitu ujian dilakukan di awal dan materi diberikan di akhir semester", score: 0 }
            ]),
            exp: "Flipped Classroom membalik tradisi: penyampaian materi teoritis dilakukan sebelum kelas (via LMS/video), sehingga jam tatap muka di kelas/bengkel dimaksimalkan untuk praktikum, latihan HOTS, dan pendampingan aktif.",
            cat: "SKB Umum - Model Pembelajaran"
        },
        {
            type: "BINARY",
            q: "Penggunaan *Asesmen Portofolio* dalam menilai perkembangan kompetensi siswa SMK bermanfaat untuk...",
            ans: "Merekam jejak perkembangan karya, hasil projek, dan pencapaian kompetensi siswa secara berkelanjutan dari waktu ke waktu",
            opts: cleanAndValidateOptions([
                { text: "Merekam jejak perkembangan karya, hasil projek, dan pencapaian kompetensi siswa secara berkelanjutan dari waktu ke waktu", score: 1 },
                { text: "Mengukur kecepatan siswa dalam menjawab soal tes objektif cepat", score: 0 },
                { text: "Menilai kelengkapan buku catatan teori hasil menyalin papan tulis", score: 0 },
                { text: "Menggantikan peran kehadiran fisik siswa di sekolah", score: 0 },
                { text: "Menyimpan berkas administratif pembayaran SPP bulanan", score: 0 }
            ]),
            exp: "Asesmen portofolio mengumpulkan sampel karya terbaik siswa secara terstruktur yang menunjukkan bukti riil autentik atas perkembangan penguasaan kompetensi (*longitudinal evidence*).",
            cat: "SKB Umum - Asesmen Pembelajaran"
        },
        {
            type: "BINARY",
            q: "Prinsip *Validity* (Validitas) dalam instrumen asesmen pembelajaran kejuruan berarti...",
            ans: "Instrumen penilaian benar-benar mengukur apa yang seharusnya diukur sesuai dengan tujuan pembelajaran/kompetensi yang ditetapkan",
            opts: cleanAndValidateOptions([
                { text: "Instrumen penilaian benar-benar mengukur apa yang seharusnya diukur sesuai dengan tujuan pembelajaran/kompetensi yang ditetapkan", score: 1 },
                { text: "Hasil penilaian selalu memberikan skor yang konsisten walau diuji berkali-kali", score: 0 },
                { text: "Soal ujian mudah digandakan dan dicetak dengan biaya murah", score: 0 },
                { text: "Soal dibuat sangat rumit sehingga hanya sedikit siswa yang bisa menjawab", score: 0 },
                { text: "Penilaian yang bebas dari pengawasan guru penguji", score: 0 }
            ]),
            exp: "Validitas mengacu pada ketepatan dan kecermatan alat ukur dalam melakukan fungsi ukurnya (misal: mengukur keterampilan mengelas dengan tes praktik mengelas, bukan tes pilihan ganda sejarah las).",
            cat: "SKB Umum - Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "Prinsip *Reliability* (Reliabilitas) dalam instrumen evaluasi pendidikan berarti...",
            ans: "Instrumen penilaian menghasilkan hasil ukur yang konsisten/dapat dipercaya apabila diujikan pada subjek dan kondisi yang relatif sama",
            opts: cleanAndValidateOptions([
                { text: "Instrumen penilaian menghasilkan hasil ukur yang konsisten/dapat dipercaya apabila diujikan pada subjek dan kondisi yang relatif sama", score: 1 },
                { text: "Instrumen dapat menilai ranah sikap dan keterampilan secara bersamaan", score: 0 },
                { text: "Soal memiliki tingkat kesukaran yang sangat tinggi di atas standar", score: 0 },
                { text: "Ujian dapat diselesaikan dalam waktu yang sesingkat-singkatnya", score: 0 },
                { text: "Tingkat kesesuaian soal dengan kurikulum nasional", score: 0 }
            ]),
            exp: "Reliabilitas menunjukkan keajegan/konsistensi skor hasil pengukuran bilamana alat evaluasi tersebut digunakan secara berulang.",
            cat: "SKB Umum - Evaluasi Pembelajaran"
        },

        // ==========================================
        // BAGIAN 3: TEORI DASAR KEILMUAN, LITERASI, NUMERASI & METODE ILMIAH (77-114)
        // ==========================================
        {
            type: "BINARY",
            q: "Seorang guru SMK melakukan *Penelitian Tindakan Kelas* (PTK) untuk mengatasi rendahnya keterampilan pemecahan masalah siswa di bengkel. Tahapan siklus PTK menurut model Kemmis & McTaggart terdiri dari...",
            ans: "Perencanaan (Planning) -> Tindakan (Acting) -> Pengamatan (Observing) -> Refleksi (Reflecting)",
            opts: cleanAndValidateOptions([
                { text: "Perencanaan (Planning) -> Tindakan (Acting) -> Pengamatan (Observing) -> Refleksi (Reflecting)", score: 1 },
                { text: "Pengumpulan Data -> Analisis Statis -> Pembuatan Laporan -> Seminar", score: 0 },
                { text: "Identifikasi Masalah -> Pengujian Laboratorium -> Penarikan Kesimpulan -> Publikasi", score: 0 },
                { text: "Pre-test -> Pemberian Materi -> Post-test -> Evaluasi Nilai", score: 0 },
                { text: "Observasi -> Uji Hipotesis -> Revisi Produk -> Sosialisasi", score: 0 }
            ]),
            exp: "Siklus standar PTK (Kemmis & McTaggart) terdiri atas empat tahap berkesinambungan: Perencanaan (Planning), Pelaksanaan Tindakan (Acting), Pengamatan (Observing), dan Refleksi (Reflecting).",
            cat: "SKB Umum - Metode Ilmiah & Penelitian"
        },
        {
            type: "BINARY",
            q: "Dalam metode ilmiah, variabel yang sengaja diubah-ubah atau dimanipulasi oleh peneliti untuk melihat pengaruhnya terhadap hasil eksperimen dinamakan...",
            ans: "Variabel Bebas (Independent Variable)",
            opts: cleanAndValidateOptions([
                { text: "Variabel Bebas (Independent Variable)", score: 1 },
                { text: "Variabel Terikat (Dependent Variable)", score: 0 },
                { text: "Variabel Kontrol (Control Variable)", score: 0 },
                { text: "Variabel Pengganggu (Confounding Variable)", score: 0 },
                { text: "Variabel Modator (Moderating Variable)", score: 0 }
            ]),
            exp: "Variabel bebas adalah variabel yang dimanipulasi/diatur oleh peneliti untuk mengamati dampaknya terhadap variabel terikat (respon/hasil).",
            cat: "SKB Umum - Metode Ilmiah"
        },
        {
            type: "BINARY",
            q: "Seorang siswa SMK menghitung tegangan listrik (\\(V\\)) pada rangkaian serangkaian resistor. Hukum Ohm menyatakan persamaan: \\[ V = I \\times R \\] Jika arus listrik \\( I = 2.5 \\text{ Ampere} \\) dan hambatan total \\( R = 12 \\text{ Ohm} \\), maka besar tegangan \\( V \\) adalah...",
            ans: "\\( 30.0 \\text{ Volt} \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 30.0 \\text{ Volt} \\)", score: 1 },
                { text: "\\( 14.5 \\text{ Volt} \\)", score: 0 },
                { text: "\\( 4.8 \\text{ Volt} \\)", score: 0 },
                { text: "\\( 24.0 \\text{ Volt} \\)", score: 0 },
                { text: "\\( 300.0 \\text{ Volt} \\)", score: 0 }
            ]),
            exp: "Menggunakan rumus Hukum Ohm: \\( V = I \\times R = 2.5 \\times 12 = 30 \\text{ Volt} \\).",
            cat: "SKB Umum - Numerasi & Teori Keilmuan"
        },
        {
            type: "BINARY",
            q: "Proses penalaran yang ditarik dari pengamatan terhadap sejumlah kasus/data khusus menuju pada suatu kesimpulan umum dinamakan penalaran...",
            ans: "Induktif",
            opts: cleanAndValidateOptions([
                { text: "Induktif", score: 1 },
                { text: "Deduktif", score: 0 },
                { text: "Abduktif", score: 0 },
                { text: "Silogistis Implikatif", score: 0 },
                { text: "Tautologi", score: 0 }
            ]),
            exp: "Penalaran induktif berawal dari pengamatan terhadap fakta-fakta/peristiwa spesifik untuk membangun generalisasi atau hukum umum.",
            cat: "SKB Umum - Logika Keilmuan"
        },
        {
            type: "BINARY",
            q: "Perhatikan grafik efisiensi daya mesin terhadap suhu operasi berikut:<div style='margin: 12px 0; text-align: center;'><svg width='280' height='130' viewBox='0 0 280 130' xmlns='http://www.w3.org/2000/svg'><line x1='35' y1='105' x2='260' y2='105' stroke='#334155' stroke-width='2'/><line x1='35' y1='15' x2='35' y2='105' stroke='#334155' stroke-width='2'/><path d='M 40 95 Q 130 15 250 90' fill='none' stroke='#2563EB' stroke-width='3'/><text x='140' y='122' fill='#0F172A' font-size='9' font-weight='bold' text-anchor='middle'>Suhu Operasi (°C)</text><text x='15' y='65' fill='#0F172A' font-size='9' font-weight='bold' text-anchor='middle' transform='rotate(-90 15 65)'>Efisiensi (%)</text></svg></div>Berdasarkan pola kurva parabola terbuka ke bawah pada grafik di atas, simpulan yang paling tepat mengenai efisiensi mesin adalah...",
            ans: "Efisiensi mesin meningkat seiring kenaikan suhu hingga mencapai titik optimal tertentu, lalu menurun jika suhu terus meningkat",
            opts: cleanAndValidateOptions([
                { text: "Efisiensi mesin meningkat seiring kenaikan suhu hingga mencapai titik optimal tertentu, lalu menurun jika suhu terus meningkat", score: 1 },
                { text: "Efisiensi mesin berbanding lurus secara linier dengan peningkatan suhu operasi", score: 0 },
                { text: "Suhu operasi tidak memberikan pengaruh sama sekali terhadap efisiensi mesin", score: 0 },
                { text: "Efisiensi mesin selalu konstan pada setiap tingkatan suhu operasi", score: 0 },
                { text: "Mesin bekerja paling efisien pada suhu operasi terendah mendekati nol", score: 0 }
            ]),
            exp: "Kurva berbentuk parabola terbalik menunjukkan adanya titik puncak (efisiensi maksimum/optimal). Di bawah atau di atas suhu puncak tersebut, efisiensi mesin mengalami penurunan.",
            cat: "SKB Umum - Literasi Sains & Data"
        },
        {
            type: "BINARY",
            q: "Dalam pengujian hipotesis ilmiah, kesalahan tipe I (*Type I Error* atau \\( \\alpha \\)) terjadi apabila peneliti...",
            ans: "Menolak hipotesis nol (\\( H_0 \\)) padahal hipotesis nol tersebut sebenarnya benar",
            opts: cleanAndValidateOptions([
                { text: "Menolak hipotesis nol (\\( H_0 \\)) padahal hipotesis nol tersebut sebenarnya benar", score: 1 },
                { text: "Menerima hipotesis nol (\\( H_0 \\)) padahal hipotesis nol tersebut salah", score: 0 },
                { text: "Menerima hipotesis alternatif (\\( H_1 \\)) yang sudah terbukti salah", score: 0 },
                { text: "Gagal mengumpulkan data sampel eksperimen", score: 0 },
                { text: "Menggunakan rumus perhitungan statistik yang salah", score: 0 }
            ]),
            exp: "Type I Error (False Positive) terjadi ketika Peneliti menolak \\( H_0 \\) padahal \\( H_0 \\) benar. Sebaliknya, Type II Error adalah menerima \\( H_0 \\) padahal \\( H_0 \\) salah.",
            cat: "SKB Umum - Metode Ilmiah & Statistik"
        },
        {
            type: "BINARY",
            q: "Di sebuah workshop SMK, rasio campuran bahan resin dan pengeras (*hardener*) untuk pembuatan komposit ditentukan 4 : 1 berdasarkan berat. Jika seorang siswa membutuhkan total 500 gram campuran komposit, maka berat pengeras (*hardener*) yang harus ditimbang adalah...",
            ans: "100 gram",
            opts: cleanAndValidateOptions([
                { text: "100 gram", score: 1 },
                { text: "125 gram", score: 0 },
                { text: "400 gram", score: 0 },
                { text: "80 gram", score: 0 },
                { text: "250 gram", score: 0 }
            ]),
            exp: "Total bagian rasio = 4 + 1 = 5 bagian. Berat hardener (1 bagian) = \\( \\frac{1}{5} \\times 500 \\text{ gram} = 100 \\text{ gram} \\).",
            cat: "SKB Umum - Numerasi Terapan"
        },
        {
            type: "BINARY",
            q: "Kemampuan *Literasi Membaca* yang diukur dalam standar internasional (seperti PISA) mencakup tiga tingkatan kompetensi utama, yaitu...",
            ans: "Menemukan informasi (Retrieve), Memahami (Interpret & Integrate), serta Evaluasi dan Refleksi (Evaluate & Reflect)",
            opts: cleanAndValidateOptions([
                { text: "Menemukan informasi (Retrieve), Memahami (Interpret & Integrate), serta Evaluasi dan Refleksi (Evaluate & Reflect)", score: 1 },
                { text: "Membaca cepat, Menghafal bait, dan Menulis ulang", score: 0 },
                { text: "Menerjemahkan bahasa, Menyunting ejaan, dan Membaca puisi", score: 0 },
                { text: "Mengingat kata dasar, Menghitung jumlah huruf, dan Membuat ringkasan", score: 0 },
                { text: "Membaca nyaring, Mendikte kalimat, dan Menggambar ilustrasi", score: 0 }
            ]),
            exp: "Literasi membaca mencakup level proses kognitif: Access & Retrieve (Menemukan informasi), Integrate & Interpret (Memahami makna tersirat/tersurat), serta Reflect & Evaluate (Mengevaluasi isi dan bentuk teks).",
            cat: "SKB Umum - Literasi & Numerasi"
        },
        {
            type: "BINARY",
            q: "Sebuah unit produksi mesin bubut SMK mampu menghasilkan 15 komponen presisi dalam waktu 3 jam menggunakan 2 unit mesin. Jika produksi ingin ditingkatkan menjadi 60 komponen dalam waktu 4 jam, maka jumlah mesin bubut identik yang harus dioperasikan adalah...",
            ans: "6 unit mesin",
            opts: cleanAndValidateOptions([
                { text: "6 unit mesin", score: 1 },
                { text: "4 unit mesin", score: 0 },
                { text: "8 unit mesin", score: 0 },
                { text: "5 unit mesin", score: 0 },
                { text: "10 unit mesin", score: 0 }
            ]),
            exp: "Laju per mesin = \\( \\frac{15 \\text{ komponen}}{3 \\text{ jam} \\times 2 \\text{ mesin}} = 2.5 \\text{ komponen/mesin-jam} \\).\nTotal mesin-jam yang dibutuhkan untuk 60 komponen = \\( \\frac{60}{2.5} = 24 \\text{ mesin-jam} \\).\nJika waktu tersedia 4 jam, maka jumlah mesin = \\( \\frac{24 \\text{ mesin-jam}}{4 \\text{ jam}} = 6 \\text{ mesin} \\).",
            cat: "SKB Umum - Numerasi Terapan"
        },
        {
            type: "BINARY",
            q: "Dalam penulisan karya ilmiah guru (seperti Laporan PTK atau Jurnal), prinsip *Harta Kekayaan Intelektual* (HKI) mengharuskan penulis menghindari plagiarisme. Salah satu teknik menghindari plagiarisme adalah Paraphrasing, yaitu...",
            ans: "Restrukturisasi ide/gagasan orang lain menggunakan kata-kata dan gaya bahasa sendiri tanpa mengubah makna aslinya serta tetap mencantumkan sumber rujukan",
            opts: cleanAndValidateOptions([
                { text: "Restrukturisasi ide/gagasan orang lain menggunakan kata-kata dan gaya bahasa sendiri tanpa mengubah makna aslinya serta tetap mencantumkan sumber rujukan", score: 1 },
                { text: "Menyalin secara utuh kalimat dari jurnal ilmiah lain tanpa menggunakan tanda petik", score: 0 },
                { text: "Mengubah nama pengarang asli dengan nama sendiri agar terlihat orisinal", score: 0 },
                { text: "Menerjemahkan artikel bahasa asing menggunakan mesin penerjemah lalu langsung mengklaimnya", score: 0 },
                { text: "Menghapus nama-nama variabel dalam laporan orang lain", score: 0 }
            ]),
            exp: "Parafrase yang benar melibatkan penulisan ulang ide orang lain dengan sintaksis dan diksi sendiri secara substansial, disertai pengutipan sumber yang akurat (sitasi).",
            cat: "SKB Umum - Publikasi Ilmiah"
        },
        {
            type: "BINARY",
            q: "Prinsip dasar *K3 (Keselamatan dan Kesehatan Kerja)* di bengkel kejuruan menganut piramida Pengendalian Risiko (*Hierarchy of Controls*). Urutan hierarki pengendalian risiko dari yang paling efektif hingga kurang efektif adalah...",
            ans: "Eliminasi -> Substitusi -> Rekayasa Teknik (Engineering Control) -> Pengendalian Administratif -> Alat Pelindung Diri (APD)",
            opts: cleanAndValidateOptions([
                { text: "Eliminasi -> Substitusi -> Rekayasa Teknik (Engineering Control) -> Pengendalian Administratif -> Alat Pelindung Diri (APD)", score: 1 },
                { text: "APD -> Pengendalian Administratif -> Rekayasa Teknik -> Substitusi -> Eliminasi", score: 0 },
                { text: "Substitusi -> Eliminasi -> APD -> Rekayasa Teknik -> Pengendalian Administratif", score: 0 },
                { text: "Pengendalian Administratif -> APD -> Eliminasi -> Rekayasa Teknik -> Substitusi", score: 0 },
                { text: "Rekayasa Teknik -> APD -> Substitusi -> Eliminasi -> Pengendalian Administratif", score: 0 }
            ]),
            exp: "Hierarki K3 menetapkan Eliminasi (menghilangkan bahaya) sebagai tindakan paling efektif, diikuti Substitusi, Rekayasa Teknik, Pengendalian Administratif, dan APD sebagai pertahanan terakhir.",
            cat: "SKB Umum - K3 Keselamatan Kerja"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMK menghitung efisiensi daya termal dari sebuah panel surya. Jika energi matahari yang masuk ke permukaan panel sebesar \\( 1000 \\text{ Watt} \\) dan daya listrik yang dihasilkan sebesar \\( 180 \\text{ Watt} \\), maka efisiensi konversi energi panel surya tersebut adalah...",
            ans: "\\( 18.0\\% \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 18.0\\% \\)", score: 1 },
                { text: "\\( 82.0\\% \\)", score: 0 },
                { text: "\\( 1.8\\% \\)", score: 0 },
                { text: "\\( 25.0\\% \\)", score: 0 },
                { text: "\\( 5.5\\% \\)", score: 0 }
            ]),
            exp: "Efisiensi \\( = \\left( \\frac{P_{\\text{out}}}{P_{\\text{in}}} \\right) \\times 100\\% = \\left( \\frac{180}{1000} \\right) \\times 100\\% = 18\\% \\).",
            cat: "SKB Umum - Numerasi Terapan"
        },
        {
            type: "BINARY",
            q: "Logika matematika: Jika implikasi \\( p \\rightarrow q \\) bernilai BENAR, maka pernyataan kontraposisinya yang juga pasti bernilai BENAR adalah...",
            ans: "\\( \\neg q \\rightarrow \\neg p \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( \\neg q \\rightarrow \\neg p \\)", score: 1 },
                { text: "\\( q \\rightarrow p \\)", score: 0 },
                { text: "\\( \\neg p \\rightarrow \\neg q \\)", score: 0 },
                { text: "\\( p \\land \\neg q \\)", score: 0 },
                { text: "\\( \\neg p \\lor q \\)", score: 0 }
            ]),
            exp: "Secara hukum ekuivalensi logika formal, suatu implikasi (\\( p \\rightarrow q \\)) selalu bernilai ekuivalen logis dengan kontraposisinya (\\( \\neg q \\rightarrow \\neg p \\)).",
            cat: "SKB Umum - Logika Keilmuan"
        },
        {
            type: "BINARY",
            q: "Seorang peneliti pendidikan vokasi ingin mengambil sampel dari populasi siswa SMK yang terbagi dalam 5 program keahlian berbeda secara proporsional. Teknik sampling yang paling tepat digunakan adalah...",
            ans: "Stratified Random Sampling (Sampling Acak Berstrata)",
            opts: cleanAndValidateOptions([
                { text: "Stratified Random Sampling (Sampling Acak Berstrata)", score: 1 },
                { text: "Simple Random Sampling (Sampling Acak Sederhana)", score: 0 },
                { text: "Convenience Sampling (Sampling Kemudahan)", score: 0 },
                { text: "Snowball Sampling", score: 0 },
                { text: "Purposive Sampling Ekstrem", score: 0 }
            ]),
            exp: "Stratified Random Sampling digunakan apabila populasi memiliki heterogenitas yang terbagi dalam strata/kelompok (seperti program keahlian) agar setiap kelompok terwakili secara proporsional.",
            cat: "SKB Umum - Metode Penelitian"
        },
        {
            type: "BINARY",
            q: "Fungsi utama dari *Hipotetis Penelitian* dalam metode eksperimen ilmiah adalah...",
            ans: "Memberikan jawaban sementara yang teruji secara empiris terhadap rumusan masalah penelitian",
            opts: cleanAndValidateOptions([
                { text: "Memberikan jawaban sementara yang teruji secara empiris terhadap rumusan masalah penelitian", score: 1 },
                { text: "Menjadi bukti akhir kesimpulan mutlak penelitian", score: 0 },
                { text: "Menggantikan pengumpulan data lapangan", score: 0 },
                { text: "Menjamin bahwa hasil penelitian pasti terbukti sukses", score: 0 },
                { text: "Menentukan syarat tarif publikasi jurnal ilmiah", score: 0 }
            ]),
            exp: "Hipotesis adalah dugaan/jawaban sementara yang dirumuskan berdasarkan teori dan harus diuji kebenarannya melalui pengumpulan dan analisis data empiris.",
            cat: "SKB Umum - Metode Ilmiah"
        },
        {
            type: "BINARY",
            q: "Siswa jurusan Agribisnis mengukur pertumbuhan tinggi tanaman hidroponik selama 4 minggu: Minggu 1 = 4 cm, Minggu 2 = 8 cm, Minggu 3 = 16 cm, Minggu 4 = 32 cm. Pola pertumbuhan tanaman tersebut mengikuti deret...",
            ans: "Geometri dengan rasio \\( r = 2 \\)",
            opts: cleanAndValidateOptions([
                { text: "Geometri dengan rasio \\( r = 2 \\)", score: 1 },
                { text: "Aritmatika dengan beda \\( b = 4 \\)", score: 0 },
                { text: "Fibonacci konstan", score: 0 },
                { text: "Harmonis acak", score: 0 },
                { text: "Kuadratik linier murni", score: 0 }
            ]),
            exp: "Pola angka: 4, 8, 16, 32. Setiap suku berikutnya diperoleh dari suku sebelumnya dikali 2 (\\( 4 \\times 2 = 8, 8 \\times 2 = 16 \\)). Ini merupakan Barisan/Deret Geometri dengan rasio \\( r = 2 \\).",
            cat: "SKB Umum - Numerasi Terapan"
        },
        {
            type: "BINARY",
            q: "Di sebuah perpustakaan SMK, dilakukan pengatalogan digital. Sistem menggunakan pengkodean logika Boolean untuk pencarian buku. Jika seorang pencari memasukkan kata kunci *(Mesin OR Otomotif) AND NOT Listrik*, maka hasil yang keluar adalah...",
            ans: "Buku yang memuat topik Mesin atau Otomotif tetapi tidak mengandung kata Listrik",
            opts: cleanAndValidateOptions([
                { text: "Buku yang memuat topik Mesin atau Otomotif tetapi tidak mengandung kata Listrik", score: 1 },
                { text: "Semua buku tentang listrik yang berkaitan dengan mesin otomotif", score: 0 },
                { text: "Buku yang memuat ketiga topik mesin, otomotif, dan listrik sekaligus", score: 0 },
                { text: "Hanya buku yang berjudul 'Mesin Listrik Otomotif'", score: 0 },
                { text: "Buku yang tidak memuat topik mesin maupun otomotif", score: 0 }
            ]),
            exp: "Operator `OR` menggabungkan hasil (Mesin/Otomotif), sedangkan `NOT` mengeksklusi buku yang mengandung kata setelahnya (Listrik).",
            cat: "SKB Umum - Literasi Digital & Logika"
        },

        // ==========================================
        // BAGIAN 4: KODE ETIK & ETIKA PROFESI GURU (115-150)
        // ==========================================
        {
            type: "BINARY",
            q: "Berdasarkan Kode Etik Guru Indonesia, hubungan profesional antara guru dengan peserta didik hendaknya didasarkan pada prinsip...",
            ans: "Membimbing peserta didik untuk membentuk manusia Indonesia seutuhnya yang berjiwa Pancasila dengan asas kasih sayang dan keadilan",
            opts: cleanAndValidateOptions([
                { text: "Membimbing peserta didik untuk membentuk manusia Indonesia seutuhnya yang berjiwa Pancasila dengan asas kasih sayang dan keadilan", score: 1 },
                { text: "Transaksi jual beli nilai akademik berdasarkan besaran imbalan materi", score: 0 },
                { text: "Hubungan kekuasaan mutlak di mana guru tidak boleh dikritik sama sekali", score: 0 },
                { text: "Sikap acuh tak acuh terhadap masalah pribadi dan perkembangan siswa", score: 0 },
                { text: "Mementingkan kelompok siswa berprestasi tinggi dan mengabaikan siswa berkesulitan", score: 0 }
            ]),
            exp: "Kode Etik Guru Indonesia menegaskan bahwa guru berbakti membimbing peserta didik untuk membentuk manusia Indonesia seutuhnya yang berjiwa Pancasila dengan prinsip kewibawaan dan kasih sayang.",
            cat: "SKB Umum - Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMK menerima penawaran imbalan uang dari orang tua murid agar anaknya diberikan nilai praktik tinggi dan diluluskan dalam Uji Kompetensi Keahlian (UKK). Sikap guru yang mencerminkan etika profesi dan integritas ASN BerAKHLAK adalah...",
            ans: "Menolak penawaran imbalan tersebut secara tegas dan sopan, serta menilai kompetensi siswa secara objektif sesuai kemampuan aslinya",
            opts: cleanAndValidateOptions([
                { text: "Menolak penawaran imbalan tersebut secara tegas dan sopan, serta menilai kompetensi siswa secara objektif sesuai kemampuan aslinya", score: 1 },
                { text: "Menerima uang tersebut dengan syarat tidak memberitahukan kepada siswa lain", score: 0 },
                { text: "Meminta imbalan ditambah dua kali lipat sebagai biaya perbaikan sarana bengkel", score: 0 },
                { text: "Meluluskan siswa tersebut tanpa perlu mengikuti proses ujian di bengkel", score: 0 },
                { text: "Pura-pura menolak di sekolah tetapi menerima pemberian tersebut di luar area sekolah", score: 0 }
            ]),
            exp: "Nilai Akuntabel dan Kode Etik Profesi menuntut guru menjaga integritas tinggi, menolak gratifikasi/suap, dan melakukan penilaian secara objektif dan jujur.",
            cat: "SKB Umum - Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Prinsip etika profesi guru dalam menjalin hubungan dengan sesama rekan sejawat di sekolah adalah...",
            ans: "Memelihara hubungan seprofesi, semangat kekeluargaan, dan kesetiakawanan sosial serta saling mendukung dalam pengembangan kompetensi",
            opts: cleanAndValidateOptions([
                { text: "Memelihara hubungan seprofesi, semangat kekeluargaan, dan kesetiakawanan sosial serta saling mendukung dalam pengembangan kompetensi", score: 1 },
                { text: "Saling bersaing tidak sehat untuk menjatuhkan reputasi rekan guru lain di depan kepala sekolah", score: 0 },
                { text: "Membocorkan kelemahan pribadi teman sejawat kepada para peserta didik", score: 0 },
                { text: "Acuh tak acuh terhadap kesulitan mengajar yang dihadapi guru pemula", score: 0 },
                { text: "Membuat kelompok fraksi politik di lingkungan satuan pendidikan", score: 0 }
            ]),
            exp: "Kode Etik Guru Indonesia menyatakan bahwa guru secara pribadi dan bersama-sama memelihara dan meningkatkan mutu organisasi PGRI/organisasi profesi serta membina hubungan kekeluargaan dan kesetiakawanan antar sesama rekan seprofesi.",
            cat: "SKB Umum - Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Seorang guru kejuruan SMK yang bertugas sebagai pembimbing magang industri mengetahui adanya bahaya kebocoran bahan kimia berbahaya di area kerja praktikum siswa. Tindakan etis dan profesional yang harus segera dilakukan guru adalah...",
            ans: "Menghentikan sementara aktivitas kerja siswa, mengevakuasi ke area aman, serta berkoordinasi dengan pengawas K3 industri",
            opts: cleanAndValidateOptions([
                { text: "Menghentikan sementara aktivitas kerja siswa, mengevakuasi ke area aman, serta berkoordinasi dengan pengawas K3 industri", score: 1 },
                { text: "Meminta siswa tetap melanjutkan kerja praktikum agar target produksi selesai", score: 0 },
                { text: "Meninggalkan lokasi magang sendirian tanpa memberitahu siswa", score: 0 },
                { text: "Menyalahkan siswa atas terjadinya kebocoran bahan kimia tersebut", score: 0 },
                { text: "Pura-pura tidak melihat kebocoran tersebut karena bukan tanggung jawab sekolah", score: 0 }
            ]),
            exp: "Tanggung jawab etis dan keselamatan kerja (K3) mengharuskan guru memprioritaskan keselamatan jiwa peserta didik di atas target produksi atau jadwal magang.",
            cat: "SKB Umum - Etika Profesi & K3"
        },
        {
            type: "BINARY",
            q: "Salah satu sikap etis guru terhadap Wali Murid/Masyarakat menurut Kode Etik Guru adalah...",
            ans: "Bercakap dan berkomunikasi terbuka serta membina hubungan kerja sama yang harmonis dengan orang tua/wali murid demi kepentingan pendidikan peserta didik",
            opts: cleanAndValidateOptions([
                { text: "Bercakap dan berkomunikasi terbuka serta membina hubungan kerja sama yang harmonis dengan orang tua/wali murid demi kepentingan pendidikan peserta didik", score: 1 },
                { text: "Mengkritik kebiasaan buruk keluarga murid di media sosial pribadi", score: 0 },
                { text: "Meminta sumbangan dana pribadi kepada orang tua murid yang kaya", score: 0 },
                { text: "Menolak bertemu dengan wali murid yang ingin berkonsultasi tentang kendala belajar anak", score: 0 },
                { text: "Membeda-bedakan pelayanan pendidikan berdasarkan status sosial ekonomi orang tua", score: 0 }
            ]),
            exp: "Guru membina hubungan baik dengan orang tua murid dan masyarakat untuk menggalang kerja sama dan partisipasi bersama dalam meningkatkan mutu pendidikan.",
            cat: "SKB Umum - Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Dalam melaksanakan tugas ASN, prinsip *Loyal* pada Core Values BerAKHLAK berarti...",
            ans: "Memegang teguh ideologi Pancasila, UUD 1945, setia kepada NKRI serta pemerintahan yang sah, dan menjaga nama baik ASN, pimpinan, instansi, dan negara",
            opts: cleanAndValidateOptions([
                { text: "Memegang teguh ideologi Pancasila, UUD 1945, setia kepada NKRI serta pemerintahan yang sah, dan menjaga nama baik ASN, pimpinan, instansi, dan negara", score: 1 },
                { text: "Setia secara buta kepada oknum atasan meskipun diperintah melanggar aturan hukum", score: 0 },
                { text: "Menolak tugas mengajar di daerah terpencil demi kenyamanan pribadi", score: 0 },
                { text: "Mendukung gerakan ekstremisme politik tertentu di dalam lingkungan sekolah", score: 0 },
                { text: "Mengutamakan kepentingan golongan atau partai di atas kepentingan pelayanan publik", score: 0 }
            ]),
            exp: "Nilai 'Loyal' dalam ASN BerAKHLAK menuntut komitmen dedikasi penuh terhadap Pancasila, UUD 1945, Negara Kesetiaan NKRI, serta menjaga martabat bangsa dan instansi.",
            cat: "SKB Umum - Etika ASN BerAKHLAK"
        },
        {
            type: "BINARY",
            q: "Sikap etis profesional guru SMK saat memanfaatkan karya buatan orang lain (seperti gambar teknis, kode program, atau desain) untuk bahan ajar adalah...",
            ans: "Mencantumkan sumber rujukan/pencipta asli serta mematuhi ketentuan lisensi penggunaan karya tersebut",
            opts: cleanAndValidateOptions([
                { text: "Mencantumkan sumber rujukan/pencipta asli serta mematuhi ketentuan lisensi penggunaan karya tersebut", score: 1 },
                { text: "Menghapus *watermark* atau nama pencipta asli lalu mengklaimnya sebagai karya pribadi guru", score: 0 },
                { text: "Menggunakannya untuk kepentingan komersial pribadi tanpa izin pemilik hak cipta", score: 0 },
                { text: "Menjual kembali materi tersebut kepada siswa dengan harga tinggi", score: 0 },
                { text: "Mengabaikan hak cipta karena karya digital di internet bebas dipakai tanpa aturan", score: 0 }
            ]),
            exp: "Menghormati Hak Kekayaan Intelektual (HKI) merupakan wujud etika akademik dan profesionalisme guru dengan mencantumkan sumber sitasi secara jujur.",
            cat: "SKB Umum - Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Jika seorang guru SMK menemukan indikasi adanya kasus *Perundungan Cyber* (*Cyberbullying*) di antara sesama siswa dalam grup media sosial kelas, sikap profesional yang harus diambil guru adalah...",
            ans: "Merespons cepat, mengumpulkan bukti, melakukan pendampingan psikologis bagi korban, serta memanggil para pihak bersama guru BK dan TPPK sekolah",
            opts: cleanAndValidateOptions([
                { text: "Merespons cepat, mengumpulkan bukti, melakukan pendampingan psikologis bagi korban, serta memanggil para pihak bersama guru BK dan TPPK sekolah", score: 1 },
                { text: "Membiarkan hal tersebut karena merupakan urusan pribadi siswa di luar jam sekolah", score: 0 },
                { text: "Ikut membalas komentar kasar kepada pelaku perundungan di media sosial", score: 0 },
                { text: "Langsung mengeluarkan siswa pelaku dari sekolah tanpa proses konfirmasi dan klarifikasi", score: 0 },
                { text: "Menghapus grup media sosial kelas dan menganggap kasus selesai", score: 0 }
            ]),
            exp: "Sesuai Permendikbudristek TPPK, guru berkewajiban melindungi siswa dari kekerasan fisik maupun siber melalui prosedur penanganan dan pendampingan yang objektif dan empati.",
            cat: "SKB Umum - Etika Profesi & TPPK"
        },
        {
            type: "BINARY",
            q: "Prinsip *Akuntabel* pada nilai dasar ASN BerAKHLAK dalam pengoperasian alat bengkel kejuruan SMK tecermin pada perilaku...",
            ans: "Melaksanakan tugas dengan jujur, bertanggung jawab, cermat, disiplin, serta menggunakan sarana dan prasarana sekolah secara efisien dan efektif",
            opts: cleanAndValidateOptions([
                { text: "Melaksanakan tugas dengan jujur, bertanggung jawab, cermat, disiplin, serta menggunakan sarana dan prasarana sekolah secara efisien dan efektif", score: 1 },
                { text: "Membawa pulang alat bengkel sekolah untuk keperluan proyek bisnis pribadi tanpa izin", score: 0 },
                { text: "Membiarkan mesin industri sekolah beroperasi tanpa perawatan berkala", score: 0 },
                { text: "Mengabaikan pemborosan energi listrik di bengkel setelah kegiatan selesai", score: 0 },
                { text: "Menggunakan fasilitas internet sekolah untuk mengunduh film hiburan pribadi", score: 0 }
            ]),
            exp: "Akuntabilitas mencakup penggunaan kekayaan dan barang milik negara secara bertanggung jawab, efektif, dan efisien serta melaksanakan tugas dengan kejujuran tinggi.",
            cat: "SKB Umum - Etika ASN BerAKHLAK"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMK wajib menjaga rahasia jabatan. Dalam konteks evaluasi pembelajaran, kerahasiaan jabatan yang wajib dijaga oleh guru adalah...",
            ans: "Naskah soal ujian yang belum diujikan dan dokumen data pribadi/rekam psikologis sensitif milik siswa",
            opts: cleanAndValidateOptions([
                { text: "Naskah soal ujian yang belum diujikan dan dokumen data pribadi/rekam psikologis sensitif milik siswa", score: 1 },
                { text: "Jadwal pelajaran harian dan alur tujuan pembelajaran yang sudah disahkan", score: 0 },
                { text: "Judul modul ajar yang sudah diunggah di Platform Merdeka Mengajar", score: 0 },
                { text: "Struktur organisasi Komite Sekolah", score: 0 },
                { text: "Daftar inventaris sarana alat praktikum di bengkel", score: 0 }
            ]),
            exp: "Etika kerahasiaan guru mencakup perlindungan terhadap kerahasiaan soal ujian berstandar sebelum diujikan serta privasi data perorangan/masalah keluarga siswa.",
            cat: "SKB Umum - Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Prinsip *Adaptif* dalam Core Values ASN mengharuskan guru SMK untuk...",
            ans: "Cepat menyesuaikan diri menghadapi perubahan teknologi industri, terus berinovasi, dan bertindak proaktif dalam mengembangkan metode pembelajaran mutakhir",
            opts: cleanAndValidateOptions([
                { text: "Cepat menyesuaikan diri menghadapi perubahan teknologi industri, terus berinovasi, dan bertindak proaktif dalam mengembangkan metode pembelajaran mutakhir", score: 1 },
                { text: "Menolak penggunaan teknologi digital dan tetap memakai cara mengajar kuno", score: 0 },
                { text: "Menunggu perintah dari atasan sebelum melakukan perbaikan materi ajar", score: 0 },
                { text: "Pasrah terhadap keterbatasan fasilitas tanpa mencari solusi kreatif", score: 0 },
                { text: "Mengikuti tren media sosial yang bertentangan dengan etika pendidikan", score: 0 }
            ]),
            exp: "Adaptif berarti inovatif, lincah menghadapi perubahan tren industri/teknologi (Industrial Revolution 4.0/5.0), dan berinisiatif mengembangkan keahlian kejuruan.",
            cat: "SKB Umum - Etika ASN BerAKHLAK"
        },
        {
            type: "BINARY",
            q: "Perilaku guru SMK yang mencerminkan etika profesi dalam mengembangkan *Pengembangan Keprofesian Berkelanjutan* (PKB) adalah...",
            ans: "Secara mandiri dan aktif mengikuti pelatihan teknis industri, webinar pedagogik, serta melakukan riset PTK untuk meningkatkan mutu pembelajaran",
            opts: cleanAndValidateOptions([
                { text: "Secara mandiri dan aktif mengikuti pelatihan teknis industri, webinar pedagogik, serta melakukan riset PTK untuk meningkatkan mutu pembelajaran", score: 1 },
                { text: "Mengabaikan kesempatan magang industri karena merasa sudah senior", score: 0 },
                { text: "Membeli sertifikat pelatihan palsu untuk syarat kenaikan pangkat", score: 0 },
                { text: "Menyerahkan tugas pembuatan laporan sertifikasi kepada guru honorer pemula", score: 0 },
                { text: "Hanya belajar jika mendapatkan imbalan uang saku dari dinas", score: 0 }
            ]),
            exp: "Guru profesional wajib memelihara dan meningkatkan kompetensinya secara terus-menerus melalui kegiatan PKB (Pengembangan Keprofesian Berkelanjutan) secara jujur dan sungguh-sungguh.",
            cat: "SKB Umum - Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Organisasi Profesi Guru (seperti PGRI atau Asosiasi Guru Kejuruan) memiliki peranan penting dalam menegakkan Kode Etik Guru, salah satunya melalui pembentukan...",
            ans: "Dewan Kehormatan Guru Indonesia (DKGI)",
            opts: cleanAndValidateOptions([
                { text: "Dewan Kehormatan Guru Indonesia (DKGI)", score: 1 },
                { text: "Majelis Pengawas Pertanahan Daerah", score: 0 },
                { text: "Komisi Pemberantasan Korupsi Sekolah", score: 0 },
                { text: "Badan Akreditasi Kejaksaan Negeri", score: 0 },
                { text: "Lembaga Ombudsman Keuangan Pegawai", score: 0 }
            ]),
            exp: "Dewan Kehormatan Guru Indonesia (DKGI) dibentuk oleh organisasi profesi guru untuk mengawasi pelaksanaan kode etik dan memberikan rekomendasi sanksi atas pelanggaran etika profesi guru.",
            cat: "SKB Umum - Kode Etik Guru"
        },
        {
            type: "BINARY",
            q: "Tindakan guru SMK yang membedakan perlakuan atau memberikan penilaian yang tidak adil kepada siswa berdasarkan perbedaan suku, agama, ras, atau status sosial dinamakan pelanggaran terhadap prinsip etika...",
            ans: "Nondiskriminasi dan Keadilan (Harmonis)",
            opts: cleanAndValidateOptions([
                { text: "Nondiskriminasi dan Keadilan (Harmonis)", score: 1 },
                { text: "Kemandirian Ekosistem", score: 0 },
                { text: "Otonomi Khusus Kebijakan", score: 0 },
                { text: "Efisiensi Transaksional", score: 0 },
                { text: "Keterbukaan Anggaran Operational", score: 0 }
            ]),
            exp: "Prinsip Harmonis & Kode Etik Guru mewajibkan pendidik memberikan pelayanan pendidikan yang adil, menghargai setiap orang tanpa memandang latar belakang SARA dan status sosial ekonomi.",
            cat: "SKB Umum - Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMK bertindak sebagai penanggung jawab ruang penyimpanan alat-alat praktikum mahal. Rekan sesama guru meminta untuk meminjam alat tersebut untuk kepentingan proyek renovasi rumah pribadinya. Sikap etis yang benar adalah...",
            ans: "Menolak permintaan tersebut dengan sopan karena alat dan aset sekolah hanya diperuntukkan untuk kegiatan pendidikan/operasional resmi sekolah",
            opts: cleanAndValidateOptions([
                { text: "Menolak permintaan tersebut dengan sopan karena alat dan aset sekolah hanya diperuntukkan untuk kegiatan pendidikan/operasional resmi sekolah", score: 1 },
                { text: "Meminjamkan alat tersebut dengan syarat membagi sebagian keuntungan proyek", score: 0 },
                { text: "Pura-pura alat tersebut hilang agar bisa dibawa pulang oleh rekan kerja", score: 0 },
                { text: "Langsung meminjamkan tanpa mencatat di buku inventaris karena merasa segan", score: 0 },
                { text: "Menjual alat tersebut dan menyepakati hasilnya dibagi dua", score: 0 }
            ]),
            exp: "Pemanfaatan barang/aset milik negara untuk kepentingan pribadi merupakan bentuk penyalahgunaan wewenang dan pelanggaran integritas etika ASN (Akuntabel).",
            cat: "SKB Umum - Etika ASN BerAKHLAK"
        },
        {
            type: "BINARY",
            q: "Prinsip *Kolaboratif* dalam nilai dasar ASN BerAKHLAK di lingkungan SMK diwujudkan dalam kegiatan...",
            ans: "Membangun kerja sama yang sinergis dengan institusi DUDIKA, sesama guru lintas disiplin, dan orang tua murid demi kemajuan sekolah",
            opts: cleanAndValidateOptions([
                { text: "Membangun kerja sama yang sinergis dengan institusi DUDIKA, sesama guru lintas disiplin, dan orang tua murid demi kemajuan sekolah", score: 1 },
                { text: "Bekerja sama menyembunyikan laporan keuangan dana bantuan sekolah yang bermasalah", score: 0 },
                { text: "Membuat kesepakatan rahasia untuk menaikkan nilai siswa tanpa proses pengujian", score: 0 },
                { text: "Menyerahkan semua beban kerja pengajaran kepada guru P3K yang baru diangkat", score: 0 },
                { text: "Mengisolasi diri dari kegiatan musyawarah guru mata pelajaran (MGMP)", score: 0 }
            ]),
            exp: "Kolaboratif berarti memberi kesempatan kepada berbagai pihak untuk berkontribusi dan terbuka dalam bekerja sama untuk menghasilkan nilai tambah bagi kualitas pendidikan.",
            cat: "SKB Umum - Etika ASN BerAKHLAK"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMK menyadari adanya kesalahan penulisan kunci jawaban pada soal tes evaluasi sumatif yang telah diujikan kepada seluruh siswa. Tindakan etis dan jujur yang sebaiknya dilakukan guru adalah...",
            ans: "Mengakui kekeliruan secara terbuka kepada siswa, merevisi kunci jawaban, dan melakukan penghitungan ulang skor secara transparan",
            opts: cleanAndValidateOptions([
                { text: "Mengakui kekeliruan secara terbuka kepada siswa, merevisi kunci jawaban, dan melakukan penghitungan ulang skor secara transparan", score: 1 },
                { text: "Menyembunyikan kesalahan tersebut dan tetap menyalahkan siswa yang menjawab benar", score: 0 },
                { text: "Salang melempar kesalahan kepada staf tata usaha yang mencetak soal", score: 0 },
                { text: "Menolak memberikan penjelasan dan marah saat siswa melakukan konfirmasi", score: 0 },
                { text: "Membatalkan seluruh nilai ujian satu kelas tanpa opsi solusi", score: 0 }
            ]),
            exp: "Kejujuran intelektual dan akuntabilitas profesional guru tecermin dari keberanian mengakui dan memperbaiki kekeliruan secara transparan serta objektif.",
            cat: "SKB Umum - Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Berdasarkan peraturan perundangan disiplin PNS/ASN (PP No. 94 Tahun 2021), hukuman disiplin berat dapat dijatuhkan kepada ASN yang...",
            ans: "Melakukan pelanggaran penyalahgunaan wewenang, menjadi anggota/pengurus partai politik tanpa izin, atau tidak masuk kerja tanpa alasan sah secara kumulatif selama 28 hari kerja atau lebih dalam 1 tahun",
            opts: cleanAndValidateOptions([
                { text: "Melakukan pelanggaran penyalahgunaan wewenang, menjadi anggota/pengurus partai politik tanpa izin, atau tidak masuk kerja tanpa alasan sah secara kumulatif selama 28 hari kerja atau lebih dalam 1 tahun", score: 1 },
                { text: "Lupa membawa modul ajar pada satu tatap muka di kelas", score: 0 },
                { text: "Mengkritik kebijakan kurikulum secara konstruktif dalam rapat internal sekolah", score: 0 },
                { text: "Mengajukan izin cuti sakit selama 2 hari dengan surat dokter resmi", score: 0 },
                { text: "Mengikuti seminar ilmiah tanpa menggunakan dana sponsor sekolah", score: 0 }
            ]),
            exp: "PP No. 94 Tahun 2021 mengatur jenis hukuman disiplin berat bagi ASN yang melanggar kewajiban dan larangan tingkat berat, seperti keterlibatan partai politik atau ketidakhadiran tanpa keterangan sah \\( \\ge 28 \\) hari kerja.",
            cat: "SKB Umum - Regulasi Disiplin ASN"
        }
    ];

    // Memasukkan soal ke dalam bank soal global apabila belum terdaftar
    soalPumumSMK.forEach((item) => {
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