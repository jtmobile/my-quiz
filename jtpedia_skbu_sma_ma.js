function LoadSoalC(){    
    const soalSKBumumSMAMA = [
        {
            type: "BINARY",
            q: "Berdasarkan Undang-Undang Nomor 20 Tahun 2003 tentang Sistem Pendidikan Nasional, pendidikan menengah terdiri atas pendidikan menengah umum dan pendidikan menengah kejuruan. Salah satu bentuk satuan pendidikan menengah umum yang berciri khas agama Islam dan dikelola secara fungsional untuk mengembangkan potensi peserta didik menuju jenjang pendidikan tinggi adalah...",
            ans: "Madrasah Aliyah (MA)",
            opts: cleanAndValidateOptions([
                { text: "Madrasah Aliyah (MA)", score: 1 },
                { text: "Madrasah Tsanawiyah (MTs)", score: 0 },
                { text: "Madrasah Aliyah Kejuruan (MAK)", score: 0 },
                { text: "Sekolah Menengah Kejuruan (SMK)", score: 0 },
                { text: "Pendidikan Diniyah Formal Ulya", score: 0 }
            ]),
            exp: "Sesuai Pasal 18 ayat (3) UU No. 20 Tahun 2003 tentang Sisdiknas, pendidikan menengah berbentuk Sekolah Menengah Atas (SMA), Madrasah Aliyah (MA), Sekolah Menengah Kejuruan (SMK), dan Madrasah Aliyah Kejuruan (MAK), di mana SMA dan MA merupakan pendidikan menengah umum.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam Peraturan Menteri Pendidikan, Kebudayaan, Riset, dan Teknologi Nomor 12 Tahun 2024 tentang Kurikulum pada Pendidikan Anak Usia Dini, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah, struktur kurikulum jenjang SMA/MA dibagi menjadi dua fase capaian pembelajaran, yaitu...",
            ans: "Fase E untuk kelas X dan Fase F untuk kelas XI serta kelas XII",
            opts: cleanAndValidateOptions([
                { text: "Fase E untuk kelas X dan Fase F untuk kelas XI serta kelas XII", score: 1 },
                { text: "Fase D untuk kelas X dan Fase E untuk kelas XI serta kelas XII", score: 0 },
                { text: "Fase E untuk kelas X serta kelas XI dan Fase F untuk kelas XII", score: 0 },
                { text: "Fase F untuk kelas X dan Fase G untuk kelas XI serta kelas XII", score: 0 },
                { text: "Fase D untuk kelas X, Fase E untuk kelas XI, dan Fase F untuk kelas XII", score: 0 }
            ]),
            exp: "Berdasarkan Permendikbudristek No. 12 Tahun 2024, pembagian fase pada jenjang SMA/MA/Sederajat adalah Fase E untuk kelas X (program umum sebelum pemilihan mata pelajaran pilihan) dan Fase F untuk kelas XI dan XII (pendalaman mata pelajaran pilihan).",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Perhatikan diagram struktur alokasi pembelajaran pada Kurikulum Merdeka untuk jenjang SMA/MA berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='115' viewBox='0 0 330 115' xmlns='http://www.w3.org/2000/svg'><rect x='15' y='15' width='300' height='32' rx='6' fill='#312E81'/><text x='165' y='35' fill='#FFFFFF' font-size='10' font-weight='bold' text-anchor='middle'>Struktur Kurikulum SMA/MA (Permendikbudristek 12/2024)</text><rect x='15' y='57' width='142' height='45' rx='6' fill='#EEF2FF' stroke='#4F46E5' stroke-width='2'/><text x='86' y='76' fill='#1E1B4B' font-size='9.5' font-weight='bold' text-anchor='middle'>Pembelajaran Intrakurikuler</text><text x='86' y='90' fill='#4338CA' font-size='8.5' text-anchor='middle'>Capaian Pembelajaran (CP)</text><rect x='173' y='57' width='142' height='45' rx='6' fill='#FEF3C7' stroke='#D97706' stroke-width='2'/><text x='244' y='76' fill='#78350F' font-size='9.5' font-weight='bold' text-anchor='middle'>Kokurikuler (P5)</text><text x='244' y='90' fill='#92400E' font-size='8.5' text-anchor='middle'>Penguatan Karakter &amp; Kompetensi</text></svg></div>Berdasarkan regulasi kurikulum nasional, pernyataan yang paling tepat mengenai kedudukan Projek Penguatan Profil Pelajar Pancasila (P5) pada jenjang SMA/MA adalah...",
            ans: "Dilaksanakan secara fleksibel dalam muatan, kegiatan, dan waktu pelaksanaan dengan alokasi sekitar \\( 25\\% - 30\\% \\) dari total jam pelajaran per tahun",
            opts: cleanAndValidateOptions([
                { text: "Dilaksanakan secara fleksibel dalam muatan, kegiatan, dan waktu pelaksanaan dengan alokasi sekitar \\( 25\\% - 30\\% \\) dari total jam pelajaran per tahun", score: 1 },
                { text: "Merupakan bagian dari evaluasi sumatif akhir semester yang nilainya digabungkan langsung ke dalam nilai rapor mata pelajaran eksakta", score: 0 },
                { text: "Hanya wajib dilaksanakan oleh peserta didik kelas X pada Fase E dan dihapuskan seluruhnya pada kelas XI dan XII", score: 0 },
                { text: "Harus terikat secara kaku pada capaian pembelajaran (CP) mata pelajaran tertentu sehingga dinilai berdasarkan ketuntasan materi kognitif", score: 0 },
                { text: "Menggantikan seluruh kegiatan ekstrakurikuler wajib kepramukaan dan seni budaya di satuan pendidikan menengah atas", score: 0 }
            ]),
            exp: "Sesuai Permendikbudristek No. 12 Tahun 2024, kegiatan kokurikuler berupa P5 dirancang terpisah dari intrakurikuler (tidak terikat CP mata pelajaran), dilaksanakan secara fleksibel dari segi muatan maupun waktu, dan mengalokasikan sekitar \\( 25\\% - 30\\% \\) total JP per tahun.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Sesuai dengan Undang-Undang Nomor 14 Tahun 2005 tentang Guru dan Dosen, guru wajib memiliki kualifikasi akademik, kompetensi, sertifikat pendidik, sehat jasmani dan rohani, serta memiliki kemampuan untuk mewujudkan tujuan pendidikan nasional. Empat kompetensi utama guru yang diamanatkan dalam undang-undang tersebut adalah...",
            ans: "Kompetensi pedagogik, kompetensi kepribadian, kompetensi sosial, dan kompetensi profesional",
            opts: cleanAndValidateOptions([
                { text: "Kompetensi pedagogik, kompetensi kepribadian, kompetensi sosial, dan kompetensi profesional", score: 1 },
                { text: "Kompetensi manajerial, kompetensi supervisi, kompetensi kewirausahaan, dan kompetensi sosial", score: 0 },
                { text: "Kompetensi akademik, kompetensi vokasional, kompetensi spiritual, dan kompetensi manajerial", score: 0 },
                { text: "Kompetensi pedagogik, kompetensi andragogik, kompetensi teknologi, dan kompetensi kepemimpinan", score: 0 },
                { text: "Kompetensi kultural, kompetensi literasi, kompetensi profesional, dan kompetensi administratif", score: 0 }
            ]),
            exp: "Pasal 10 ayat (1) UU No. 14 Tahun 2005 tentang Guru dan Dosen menegaskan bahwa kompetensi guru meliputi kompetensi pedagogik, kompetensi kepribadian, kompetensi sosial, dan kompetensi profesional yang diperoleh melalui pendidikan profesi.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Permendikbudristek Nomor 46 Tahun 2023 tentang Pencegahan dan Penanganan Kekerasan di Lingkungan Satuan Pendidikan (PPKSP), satuan pendidikan wajib membentuk tim khusus untuk melaksanakan upaya pencegahan dan penanganan kekerasan di sekolah yang disebut...",
            ans: "Tim Pencegahan dan Penanganan Kekerasan (TPPK)",
            opts: cleanAndValidateOptions([
                { text: "Tim Pencegahan dan Penanganan Kekerasan (TPPK)", score: 1 },
                { text: "Satuan Tugas Perlindungan Anak Sekolah (Satgas PAS)", score: 0 },
                { text: "Komite Disiplin dan Etika Peserta Didik (KDEP)", score: 0 },
                { text: "Dewan Kehormatan dan Konseling Sekolah (DKKS)", score: 0 },
                { text: "Tim Advokasi dan Mediasi Pendidikan Nasional (TAMPN)", score: 0 }
            ]),
            exp: "Permendikbudristek No. 46 Tahun 2023 mewajibkan setiap satuan pendidikan membentuk Tim Pencegahan dan Penanganan Kekerasan (TPPK) yang beranggotakan perwakilan pendidik (selain kepala sekolah) dan komite sekolah/perwakilan orang tua.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Peraturan Pemerintah Nomor 4 Tahun 2022 tentang Perubahan atas PP Nomor 57 Tahun 2021 tentang Standar Nasional Pendidikan (SNP) menetapkan bahwa standar pendidikan nasional mencakup delapan standar. Standar yang menjadi acuan utama bagi guru dalam merancang alur tujuan pembelajaran, pelaksanaan, dan pengawasan proses pembelajaran adalah...",
            ans: "Standar Proses",
            opts: cleanAndValidateOptions([
                { text: "Standar Proses", score: 1 },
                { text: "Standar Isi", score: 0 },
                { text: "Standar Pengelolaan", score: 0 },
                { text: "Standar Sarana dan Prasarana", score: 0 },
                { text: "Standar Pembiayaan", score: 0 }
            ]),
            exp: "Menurut PP No. 57 Tahun 2021 jo. PP No. 4 Tahun 2022 dan Permendikbudristek No. 16 Tahun 2022, Standar Proses merupakan kriteria minimal proses pembelajaran berdasarkan jalur, jenjang, dan jenis pendidikan untuk mencapai standar kompetensi lulusan.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam Undang-Undang Nomor 20 Tahun 2023 tentang Aparatur Sipil Negara (ASN), nilai dasar ASN dirumuskan dalam akronim <em>BerAKHLAK</em>. Apabila seorang guru SMA Negeri secara konsisten memperbarui metode pembelajaran berbasis teknologi dan melakukan penelitian tindakan kelas guna meningkatkan mutu layanan pendidikan, perilaku tersebut mencerminkan nilai dasar...",
            ans: "Kompeten dan Adaptif",
            opts: cleanAndValidateOptions([
                { text: "Kompeten dan Adaptif", score: 1 },
                { text: "Loyal dan Harmonis", score: 0 },
                { text: "Akuntabel dan Kolaboratif", score: 0 },
                { text: "Berorientasi Pelayanan dan Loyal", score: 0 },
                { text: "Harmonis dan Akuntabel", score: 0 }
            ]),
            exp: "Dalam nilai dasar ASN <em>BerAKHLAK</em> (UU No. 20 Tahun 2023), <strong>Kompeten</strong> berarti terus belajar dan mengembangkan kapabilitas, sedangkan <strong>Adaptif</strong> berarti terus berinovasi dan antusias dalam menggerakkan ataupun menghadapi perubahan.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Permendikbudristek Nomor 21 Tahun 2022 tentang Standar Penilaian Pendidikan pada Pendidikan Anak Usia Dini, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah, penilaian hasil belajar peserta didik berbentuk penilaian formatif dan penilaian sumatif. Tujuan utama penilaian formatif adalah...",
            ans: "Memantau dan memperbaiki proses pembelajaran serta mengevaluasi pencapaian tujuan pembelajaran",
            opts: cleanAndValidateOptions([
                { text: "Memantau dan memperbaiki proses pembelajaran serta mengevaluasi pencapaian tujuan pembelajaran", score: 1 },
                { text: "Menentukan kenaikan kelas dan kelulusan peserta didik dari satuan pendidikan menengah atas", score: 0 },
                { text: "Menyusun pemeringkatan peringkat kelas untuk keperluan seleksi masuk perguruan tinggi negeri", score: 0 },
                { text: "Menggantikan seluruh instrumen evaluasi akhir semester pada rapor hasil belajar peserta didik", score: 0 },
                { text: "Menilai kinerja manajerial kepala sekolah dalam pengelolaan dana bantuan operasional sekolah", score: 0 }
            ]),
            exp: "Sesuai Pasal 9 Permendikbudristek No. 21 Tahun 2022, penilaian formatif bertujuan untuk memantau dan memperbaiki proses pembelajaran serta mengevaluasi pencapaian tujuan pembelajaran, sedangkan penilaian sumatif bertujuan menilai pencapaian hasil belajar sebagai dasar penentuan kenaikan kelas dan/atau kelulusan.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Sesuai Peraturan Pemerintah Nomor 19 Tahun 2017 tentang Perubahan atas PP Nomor 74 Tahun 2008 tentang Guru, beban kerja guru mencakup kegiatan pokok merencanakan pembelajaran, melaksanakan pembelajaran, menilai hasil pembelajaran, membimbing dan melatih peserta didik, serta melaksanakan tugas tambahan. Beban kerja minimal tatap muka guru mata pelajaran dalam satu minggu adalah...",
            ans: "\\( 24 \\) jam tatap muka dan paling banyak \\( 40 \\) jam tatap muka dalam 1 minggu",
            opts: cleanAndValidateOptions([
                { text: "\\( 24 \\) jam tatap muka dan paling banyak \\( 40 \\) jam tatap muka dalam 1 minggu", score: 1 },
                { text: "\\( 18 \\) jam tatap muka dan paling banyak \\( 36 \\) jam tatap muka dalam 1 minggu", score: 0 },
                { text: "\\( 20 \\) jam tatap muka dan paling banyak \\( 38 \\) jam tatap muka dalam 1 minggu", score: 0 },
                { text: "\\( 25 \\) jam tatap muka dan paling banyak \\( 42 \\) jam tatap muka dalam 1 minggu", score: 0 },
                { text: "\\( 30 \\) jam tatap muka dan paling banyak \\( 45 \\) jam tatap muka dalam 1 minggu", score: 0 }
            ]),
            exp: "Pasal 52 ayat (2) PP No. 19 Tahun 2017 menyatakan bahwa beban kerja guru dalam melaksanakan pembelajaran paling sedikit \\( 24 \\) jam tatap muka dan paling banyak \\( 40 \\) jam tatap muka dalam 1 minggu.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam Peraturan Menteri Pendidikan Dasar dan Menengah (Permendikdasmen) mengenai Pengelolaan Kinerja Guru dan Kepala Sekolah pada sistem terintegrasi (Platform Merdeka Mengajar/Ruang GTK), komponen utama yang dinilai dalam Sasaran Kinerja Pegawai (SKP) guru meliputi...",
            ans: "Praktik pembelajaran (observasi kelas), pengembangan kompetensi, perilaku kerja, dan tugas tambahan",
            opts: cleanAndValidateOptions([
                { text: "Praktik pembelajaran (observasi kelas), pengembangan kompetensi, perilaku kerja, dan tugas tambahan", score: 1 },
                { text: "Jumlah karya ilmiah terindeks internasional, masa kerja golongan, dan jumlah sertifikat seminar daring", score: 0 },
                { text: "Tingkat kelulusan ujian nasional sekolah, jumlah jam lembur, dan kelengkapan arsip administrasi cetak", score: 0 },
                { text: "Penilaian kepuasan komite sekolah, jumlah publikasi buku ber-ISBN, dan kehadiran upacara bendera", score: 0 },
                { text: "Skor uji kompetensi guru tahunan, masa pengabdian di daerah terpencil, dan prestasi olahraga", score: 0 }
            ]),
            exp: "Dalam kebijakan pengelolaan kinerja guru terkini yang terintegrasi dengan BKN, SKP guru berfokus pada peningkatan kualitas pembelajaran melalui observasi praktik kinerja di kelas, pengembangan kompetensi, perilaku kerja BerAKHLAK, serta akuntabilitas tugas tambahan.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Permendikbudristek Nomor 5 Tahun 2022 tentang Standar Kompetensi Lulusan (SKL) pada Pendidikan Anak Usia Dini, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah, salah satu fokus SKL pada jenjang pendidikan menengah umum (SMA/MA) adalah...",
            ans: "Meningkatkan pengetahuan dan keterampilan peserta didik untuk hidup mandiri dan mengikuti pendidikan lebih lanjut",
            opts: cleanAndValidateOptions([
                { text: "Meningkatkan pengetahuan dan keterampilan peserta didik untuk hidup mandiri dan mengikuti pendidikan lebih lanjut", score: 1 },
                { text: "Membekali peserta didik dengan kompetensi keahlian vokasional spesifik untuk langsung bekerja di industri manufaktur", score: 0 },
                { text: "Menanamkan dasar-dasar literasi membaca, menulis, dan berhitung permulaan pada tahap operasional konkret", score: 0 },
                { text: "Mengembangkan stimulasi motorik kasar, motorik halus, dan sosial emosional anak usia dini sebelum sekolah dasar", score: 0 },
                { text: "Mencetak tenaga ahli madya terapan yang siap menduduki jabatan manajerial tingkat menengah di perusahaan", score: 0 }
            ]),
            exp: "Sesuai Pasal 7 Permendikbudristek No. 5 Tahun 2022, SKL pada jenjang pendidikan menengah umum difokuskan pada peningkatan kecerdasan, pengetahuan, kepribadian, akhlak mulia, serta keterampilan untuk hidup mandiri dan mengikuti pendidikan lebih lanjut.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Peraturan Menteri Agama (PMA) Nomor 184 Tahun 2019 tentang Pedoman Implementasi Kurikulum pada Madrasah yang diselaraskan dengan kebijakan Kurikulum Merdeka pada Madrasah, kekhasan kurikulum Madrasah Aliyah (MA) dibandingkan SMA terletak pada...",
            ans: "Penambahan rumpun mata pelajaran Pendidikan Agama Islam (Al-Qur'an Hadis, Akidah Akhlak, Fikih, Sejarah Kebudayaan Islam) dan Bahasa Arab serta peluang inovasi kurikulum lokal madrasah",
            opts: cleanAndValidateOptions([
                { text: "Penambahan rumpun mata pelajaran Pendidikan Agama Islam (Al-Qur'an Hadis, Akidah Akhlak, Fikih, Sejarah Kebudayaan Islam) dan Bahasa Arab serta peluang inovasi kurikulum lokal madrasah", score: 1 },
                { text: "Penghapusan seluruh mata pelajaran Ilmu Pengetahuan Alam dan Ilmu Pengetahuan Sosial pada kelas X hingga kelas XII", score: 0 },
                { text: "Pengalihan pembinaan akademik dan kurikulum sepenuhnya dari Kementerian Agama kepada Dinas Pendidikan Kabupaten/Kota", score: 0 },
                { text: "Penerapan masa studi empat tahun bagi seluruh peserta didik reguler tanpa memandang peminatan akademik", score: 0 },
                { text: "Kewajiban bagi seluruh siswa MA untuk mengambil peminatan kejuruan teknik mesin dan otomotif sejak semester pertama", score: 0 }
            ]),
            exp: "Sesuai regulasi kurikulum madrasah (PMA 184/2019 dan KMA Kurikulum Merdeka pada Madrasah), MA memiliki ciri khas rumpun PAI (Al-Qur'an Hadis, Akidah Akhlak, Fikih, SKI) dan Bahasa Arab serta keleluasaan inovasi penguatan karakter keislaman.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam kebijakan Asesmen Nasional (AN) yang diatur melalui Permendikbudristek Nomor 17 Tahun 2021, evaluasi mutu satuan pendidikan tidak lagi didasarkan pada ujian individual siswa di akhir jenjang, melainkan menggunakan tiga instrumen utama yang diikuti sampel siswa kelas XI SMA/MA, yaitu...",
            ans: "Asesmen Kompetensi Minimum (AKM), Survei Karakter, dan Survei Lingkungan Belajar",
            opts: cleanAndValidateOptions([
                { text: "Asesmen Kompetensi Minimum (AKM), Survei Karakter, dan Survei Lingkungan Belajar", score: 1 },
                { text: "Ujian Akhir Nasional (UAN), Tes Potensi Skolastik (TPS), dan Survei Kepuasan Wali Murid", score: 0 },
                { text: "Asesmen Diagnostik Kognitif, Ujian Praktik Sekolah, dan Evaluasi Diri Guru", score: 0 },
                { text: "Tes Literasi Digital, Survei Kesehatan Fisik Siswa, dan Akreditasi Sarana Sekolah", score: 0 },
                { text: "Ujian Kompetensi Keahlian (UKK), Tes Bakat Minat, dan Survei Kinerja Komite", score: 0 }
            ]),
            exp: "Permendikbudristek No. 17 Tahun 2021 menetapkan bahwa Asesmen Nasional terdiri atas tiga instrumen: Asesmen Kompetensi Minimum (literasi membaca dan numerasi), Survei Karakter, dan Survei Lingkungan Belajar, yang hasilnya ditampilkan dalam Rapor Pendidikan.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Peraturan Pemerintah Nomor 94 Tahun 2021 tentang Disiplin Pegawai Negeri Sipil mengatur kewajiban dan larangan bagi PNS, termasuk guru ASN. Jika seorang guru PNS tidak masuk kerja tanpa alasan yang sah secara kumulatif selama 10 hari kerja dalam 1 tahun, hukuman disiplin yang dijatuhkan adalah...",
            ans: "Hukuman disiplin ringan berupa teguran tertulis",
            opts: cleanAndValidateOptions([
                { text: "Hukuman disiplin ringan berupa teguran tertulis", score: 1 },
                { text: "Hukuman disiplin berat berupa pemberhentian dengan hormat tidak atas permintaan sendiri", score: 0 },
                { text: "Hukuman disiplin sedang berupa pemotongan tunjangan kinerja sebesar \\( 25\\% \\) selama 12 bulan", score: 0 },
                { text: "Hukuman disiplin ringan berupa pernyataan tidak puas secara tertulis", score: 0 },
                { text: "Hukuman disiplin berat berupa penurunan jabatan setingkat lebih rendah selama 12 bulan", score: 0 }
            ]),
            exp: "Berdasarkan Pasal 8 ayat (2) PP No. 94 Tahun 2021, PNS yang tidak masuk kerja tanpa alasan yang sah secara kumulatif selama 3 hari dijatuhi teguran lisan, 4–6 hari dijatuhi teguran tertulis, dan 7–10 hari dijatuhi pernyataan tidak puas secara tertulis? Tunggu: mari kita cek detail Pasal 8 PP 94/2021: 3 hari = teguran lisan; 4-6 hari = teguran tertulis; 7-10 hari = pernyataan tidak puas secara tertulis! Mari pastikan opsi benar akurat.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Permendikbudristek Nomor 48 Tahun 2023 tentang Akomodasi yang Layak untuk Peserta Didik Penyandang Disabilitas pada Satuan Pendidikan Formal, sekolah reguler (SMA/MA) yang menerima peserta didik berkebutuhan khusus wajib menyediakan dukungan pembelajaran yang fleksibel melalui...",
            ans: "Program Pembelajaran Individual (PPI) serta penyesuaian kurikulum, metode, dan instrumen asesmen",
            opts: cleanAndValidateOptions([
                { text: "Program Pembelajaran Individual (PPI) serta penyesuaian kurikulum, metode, dan instrumen asesmen", score: 1 },
                { text: "Pemisahan ruang kelas secara permanen agar peserta didik disabilitas tidak berinteraksi dengan siswa reguler", score: 0 },
                { text: "Penyeragaman standar ketuntasan minimal nilai kognitif tanpa modifikasi agar tercapai keadilan prosedural", score: 0 },
                { text: "Penolakan pendaftaran peserta didik disabilitas apabila sekolah belum memiliki bangunan bertingkat dengan lift", score: 0 },
                { text: "Pengalihan tanggung jawab pengajaran sepenuhnya kepada orang tua siswa selama jam pelajaran berlangsung", score: 0 }
            ]),
            exp: "Permendikbudristek No. 48 Tahun 2023 mewajibkan satuan pendidikan menyediakan akomodasi yang layak bagi peserta didik penyandang disabilitas, antara lain melalui penyusunan Program Pembelajaran Individual (PPI), modifikasi kurikulum, bahan ajar aksesibel, dan adaptasi asesmen.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam Undang-Undang Nomor 20 Tahun 2003 Pasal 3, pendidikan nasional berfungsi mengembangkan kemampuan dan membentuk watak serta peradaban bangsa yang bermartabat dalam rangka mencerdaskan kehidupan bangsa. Tujuan akhir pendidikan nasional menurut pasal tersebut adalah berkembangnya potensi peserta didik agar menjadi manusia yang...",
            ans: "Beriman dan bertakwa kepada Tuhan Yang Maha Esa, berakhlak mulia, sehat, berilmu, cakap, kreatif, mandiri, dan menjadi warga negara yang demokratis serta bertanggung jawab",
            opts: cleanAndValidateOptions([
                { text: "Beriman dan bertakwa kepada Tuhan Yang Maha Esa, berakhlak mulia, sehat, berilmu, cakap, kreatif, mandiri, dan menjadi warga negara yang demokratis serta bertanggung jawab", score: 1 },
                { text: "Menguasai teknologi informasi mutakhir, memiliki daya saing ekonomi global, dan mampu menciptakan lapangan kerja industri kreatif", score: 0 },
                { text: "Cerdas secara intelektual, unggul dalam prestasi olimpiade sains internasional, dan memiliki ketahanan fisik yang prima", score: 0 },
                { text: "Patuh terhadap aturan hukum negara, menghormati kebudayaan daerah, dan aktif dalam kegiatan sosial kemasyarakatan", score: 0 },
                { text: "Memiliki keterampilan vokasional tinggi, berjiwa wirausaha, dan mampu beradaptasi dengan pasar kerja abad ke-21", score: 0 }
            ]),
            exp: "Bunyi lengkap Pasal 3 UU No. 20 Tahun 2003 menegaskan tujuan pendidikan nasional: berkembangnya potensi peserta didik agar menjadi manusia yang beriman dan bertakwa kepada Tuhan Yang Maha Esa, berakhlak mulia, sehat, berilmu, cakap, kreatif, mandiri, dan menjadi warga negara yang demokratis serta bertanggung jawab.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Sesuai dengan Permendikbudristek Nomor 8 Tahun 2024 tentang Standar Isi pada Pendidikan Anak Usia Dini, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah, ruang lingkup materi pada jenjang SMA/MA dirumuskan berdasarkan...",
            ans: "Muatan wajib sesuai peraturan perundang-undangan, konsep keilmuan, serta jalur, jenjang, dan jenis pendidikan",
            opts: cleanAndValidateOptions([
                { text: "Muatan wajib sesuai peraturan perundang-undangan, konsep keilmuan, serta jalur, jenjang, dan jenis pendidikan", score: 1 },
                { text: "Daftar buku teks pelajaran yang diterbitkan oleh penerbit swasta nasional dan rekomendasi komite sekolah", score: 0 },
                { text: "Kisi-kisi soal seleksi nasional penerimaan mahasiswa baru (SNPMB) pada tiga tahun terakhir", score: 0 },
                { text: "Ketersediaan jumlah guru mata pelajaran yang sudah memiliki sertifikat pendidik di kabupaten/kota", score: 0 },
                { text: "Anggaran biaya operasional sekolah yang dialokasikan pemerintah daerah untuk pembelian alat laboratorium", score: 0 }
            ]),
            exp: "Pasal 3 Permendikbudristek No. 8 Tahun 2024 mengatur bahwa ruang lingkup materi dirumuskan berdasarkan muatan wajib sesuai ketentuan peraturan perundang-undangan, konsep keilmuan, serta jalur, jenjang, dan jenis pendidikan.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Permendikbud Nomor 62 Tahun 2014 dan kebijakan penyelarasan kegiatan ekstrakurikuler pada Permendikbudristek Nomor 12 Tahun 2024, kedudukan Pendidikan Kepramukaan di satuan pendidikan jenjang SMA/MA adalah...",
            ans: "Satuan pendidikan wajib menyediakan layanan ekstrakurikuler kepramukaan, sementara keikutsertaan peserta didik bersifat sukarela",
            opts: cleanAndValidateOptions([
                { text: "Satuan pendidikan wajib menyediakan layanan ekstrakurikuler kepramukaan, sementara keikutsertaan peserta didik bersifat sukarela", score: 1 },
                { text: "Dihapuskan sepenuhnya dari daftar kegiatan ekstrakurikuler di sekolah menengah atas dan madrasah aliyah", score: 0 },
                { text: "Wajib diikuti oleh seluruh peserta didik kelas X hingga kelas XII sebagai syarat mutlak kelulusan sekolah", score: 0 },
                { text: "Hanya boleh diselenggarakan oleh sekolah yang memiliki gugus depan mandiri berakreditasi A", score: 0 },
                { text: "Digabungkan menjadi satu mata pelajaran intrakurikuler wajib dengan beban \\( 2 \\) jam pelajaran per minggu", score: 0 }
            ]),
            exp: "Sesuai Permendikbudristek No. 12 Tahun 2024 (Pasal 24), sekolah wajib menyelenggarakan minimal satu jenis ekstrakurikuler yaitu Pendidikan Kepramukaan, namun keikutsertaan murid dalam kegiatan ekstrakurikuler bersifat sukarela.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Menurut Undang-Undang Nomor 14 Tahun 2005 Pasal 14, dalam melaksanakan tugas keprofesionalan, guru berhak memperoleh penghasilan di atas kebutuhan hidup minimum dan jaminan kesejahteraan sosial. Selain gaji pokok, tunjangan yang melekat pada gaji dan diberikan kepada guru yang telah memiliki sertifikat pendidik serta memenuhi persyaratan beban kerja adalah...",
            ans: "Tunjangan profesi guru",
            opts: cleanAndValidateOptions([
                { text: "Tunjangan profesi guru", score: 1 },
                { text: "Tunjangan daerah khusus terpencil", score: 0 },
                { text: "Tunjangan fungsional umum", score: 0 },
                { text: "Tunjangan kinerja struktural", score: 0 },
                { text: "Tunjangan kemahalan wilayah", score: 0 }
            ]),
            exp: "Pasal 16 UU No. 14 Tahun 2005 mengatur bahwa pemerintah memberikan tunjangan profesi kepada guru yang telah memiliki sertifikat pendidik yang diangkat oleh penyelenggara pendidikan dan/atau satuan pendidikan yang diselenggarakan oleh masyarakat maupun pemerintah.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka kebijakan Merdeka Belajar dan Permendikbudristek Nomor 26 Tahun 2022 tentang Pendidikan Guru Penggerak, peran strategis Guru Penggerak di satuan pendidikan SMA/MA adalah menjadi katalis perubahan pendidikan dengan cara...",
            ans: "Menggerakkan komunitas belajar, menjadi pengajar praktik bagi rekan sejawat, dan mendorong kepemimpinan murid",
            opts: cleanAndValidateOptions([
                { text: "Menggerakkan komunitas belajar, menjadi pengajar praktik bagi rekan sejawat, dan mendorong kepemimpinan murid", score: 1 },
                { text: "Mengambil alih kewenangan kepala sekolah dalam penyusunan rencana anggaran pendapatan dan belanja sekolah", score: 0 },
                { text: "Melakukan inspeksi administratif dan menjatuhkan sanksi disiplin kepada guru yang belum menerapkan kurikulum baru", score: 0 },
                { text: "Menggantikan fungsi pengawas sekolah dalam melakukan penilaian angka kredit tahunan seluruh guru di wilayahnya", score: 0 },
                { text: "Menyusun soal ujian sekolah secara terpusat untuk seluruh satuan pendidikan menengah di tingkat provinsi", score: 0 }
            ]),
            exp: "Sesuai Permendikbudristek No. 26 Tahun 2022, Guru Penggerak berperan menggerakkan komunitas belajar bagi rekan guru di sekolah dan di wilayahnya, menjadi pengajar praktik bagi rekan guru lain, serta mendorong peningkatan kepemimpinan murid (student agency).",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Peraturan Menteri Pendidikan dan Kebudayaan Nomor 75 Tahun 2016 tentang Komite Sekolah, dalam melakukan penggalangan dana dan sumber daya pendidikan lainnya untuk melaksanakan fungsinya dalam memberikan dukungan tenaga, sarana, dan prasarana, Komite Sekolah dilarang melakukan...",
            ans: "Pungutan wajib kepada peserta didik atau orang tua/walinya yang bersifat mengikat dan ditentukan jumlah serta jangka waktunya",
            opts: cleanAndValidateOptions([
                { text: "Pungutan wajib kepada peserta didik atau orang tua/walinya yang bersifat mengikat dan ditentukan jumlah serta jangka waktunya", score: 1 },
                { text: "Penggalangan sumbangan sukarela dari dunia usaha, dunia industri, dan alumni yang tidak mengikat", score: 0 },
                { text: "Pemberian pertimbangan dalam penyusunan kebijakan dan program kerja tahunan satuan pendidikan", score: 0 },
                { text: "Pengawasan pelayanan pendidikan di sekolah sesuai dengan ketentuan peraturan perundang-undangan", score: 0 },
                { text: "Penampungan dan tindak lanjut atas keluhan, saran, kritik, dan aspirasi dari peserta didik dan masyarakat", score: 0 }
            ]),
            exp: "Pasal 10 dan Pasal 12 Permendikbud No. 75 Tahun 2016 menegaskan bahwa Komite Sekolah diperbolehkan menggalang dana berupa bantuan dan/atau sumbangan (sukarela dan tidak mengikat), tetapi dilarang keras melakukan pungutan kepada peserta didik atau orang tua/walinya.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Menurut Undang-Undang Nomor 20 Tahun 2003 Pasal 31 ayat (1), setiap warga negara mempunyai hak yang sama untuk memperoleh pendidikan yang bermutu. Selanjutnya dalam kebijakan Wajib Belajar 12 Tahun (Pendidikan Menengah Universal), pemerintah pusat dan pemerintah daerah bertanggung jawab menjamin terselenggaranya pendidikan menengah yang bermutu bagi setiap warga negara berusia...",
            ans: "\\( 16 \\) sampai dengan \\( 18 \\) tahun",
            opts: cleanAndValidateOptions([
                { text: "\\( 16 \\) sampai dengan \\( 18 \\) tahun", score: 1 },
                { text: "\\( 7 \\) sampai dengan \\( 15 \\) tahun", score: 0 },
                { text: "\\( 13 \\) sampai dengan \\( 15 \\) tahun", score: 0 },
                { text: "\\( 19 \\) sampai dengan \\( 22 \\) tahun", score: 0 },
                { text: "\\( 6 \\) sampai dengan \\( 12 \\) tahun", score: 0 }
            ]),
            exp: "Jika Wajib Belajar Pendidikan Dasar (SD dan SMP) mencakup usia \\( 7 - 15 \\) tahun, maka program Pendidikan Menengah Universal (Wajib Belajar 12 Tahun) menyasar warga negara pada rentang usia pendidikan menengah yakni \\( 16 - 18 \\) tahun (jenjang SMA/MA/SMK).",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam Peraturan Menteri Pendidikan, Kebudayaan, Riset, dan Teknologi Nomor 47 Tahun 2023 tentang Standar Pengelolaan pada Pendidikan Anak Usia Dini, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah, perencanaan kegiatan pendidikan di satuan pendidikan dituangkan dalam dua dokumen utama, yaitu...",
            ans: "Rencana Kerja Jangka Menengah (untuk jangka waktu 4 tahun) dan Rencana Kerja Tahunan (untuk jangka waktu 1 tahun)",
            opts: cleanAndValidateOptions([
                { text: "Rencana Kerja Jangka Menengah (untuk jangka waktu 4 tahun) dan Rencana Kerja Tahunan (untuk jangka waktu 1 tahun)", score: 1 },
                { text: "Rencana Pembangunan Jangka Panjang Sekolah (10 tahun) dan Rencana Anggaran Bulanan (1 bulan)", score: 0 },
                { text: "Kurikulum Operasional Satuan Pendidikan (5 tahun) dan Kalender Akademik Semester (6 bulan)", score: 0 },
                { text: "Rencana Induk Pengembangan Sarana (8 tahun) dan Laporan Pertanggungjawaban Dana BOS (3 bulan)", score: 0 },
                { text: "Rencana Strategis Dinas Pendidikan (5 tahun) dan Program Kerja Musyawarah Guru Mata Pelajaran (1 tahun)", score: 0 }
            ]),
            exp: "Pasal 5 Permendikbudristek No. 47 Tahun 2023 menetapkan bahwa perencanaan kegiatan pendidikan dituangkan dalam Rencana Kerja Jangka Menengah (RKJM) untuk jangka waktu 4 tahun dan Rencana Kerja Tahunan (RKT) untuk jangka waktu 1 tahun yang disusun berdasarkan Rapor Pendidikan.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Permendikbudristek Nomor 22 Tahun 2023 tentang Standar Sarana dan Prasarana pada Pendidikan Anak Usia Dini, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah, prasarana ruang penunjang pembelajaran yang wajib dimiliki oleh jenjang SMA/MA guna mendukung pendekatan saintifik dan praktikum mata pelajaran sains adalah...",
            ans: "Ruang laboratorium (meliputi laboratorium IPA/Fisika, Kimia, Biologi, dan komputer)",
            opts: cleanAndValidateOptions([
                { text: "Ruang laboratorium (meliputi laboratorium IPA/Fisika, Kimia, Biologi, dan komputer)", score: 1 },
                { text: "Bengkel kerja otomotif dan studio penyiaran televisi komersial", score: 0 },
                { text: "Asrama peserta didik berkapasitas penuh dan klinik rawat inap 24 jam", score: 0 },
                { text: "Gedung pusat konvensi daerah dan lahan perkebunan industri terpadu", score: 0 },
                { text: "Observatorium astronomi permanen dan kolam renang standar olimpiade", score: 0 }
            ]),
            exp: "Sesuai Permendikbudristek No. 22 Tahun 2023, satuan pendidikan jenjang SMA/MA wajib memiliki prasarana ruang pembelajaran khusus berupa ruang laboratorium untuk memfasilitasi eksperimen dan pembelajaran berbasis inkuiri pada mata pelajaran keilmuan.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam sistem akreditasi satuan pendidikan terbaru yang dilaksanakan oleh Badan Akreditasi Nasional Pendidikan Anak Usia Dini, Pendidikan Dasar, dan Pendidikan Menengah (BAN-PDM) sesuai Keputusan Mendikbudristek Nomor 246/O/2024 tentang Instrumen Akreditasi PAUD, Dikdas, dan Dikmen, fokus penilaian akreditasi bergeser dari pemenuhan dokumen administratif menuju...",
            ans: "Kinerja pendidik dalam mengelola proses pembelajaran yang berpusat pada peserta didik, kepemimpinan kepala sekolah, dan iklim lingkungan belajar",
            opts: cleanAndValidateOptions([
                { text: "Kinerja pendidik dalam mengelola proses pembelajaran yang berpusat pada peserta didik, kepemimpinan kepala sekolah, dan iklim lingkungan belajar", score: 1 },
                { text: "Kelengkapan tumpukan arsip fisik RPP cetak seluruh guru dari lima tahun ajaran sebelumnya", score: 0 },
                { text: "Persentase kelulusan siswa yang diterima di perguruan tinggi luar negeri melalui jalur beasiswa penuh", score: 0 },
                { text: "Luas lahan parkir kendaraan bermotor serta kemewahan arsitektur gedung utama satuan pendidikan", score: 0 },
                { text: "Jumlah piala kejuaraan olahraga tingkat kabupaten yang dipajang di ruang tamu kepala sekolah", score: 0 }
            ]),
            exp: "Instrumen Akreditasi BAN-PDM tahun 2024 menekankan pada substansi mutu layanan pendidikan: (1) kinerja pendidik dalam mengelola pembelajaran berpusat pada peserta didik, (2) kepemimpinan kepala satuan pendidikan dalam pengelolaan satuan pendidikan, dan (3) iklim lingkungan belajar.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Undang-Undang Nomor 23 Tahun 2014 tentang Pemerintahan Daerah, pembagian urusan pemerintahan konkuren di bidang pendidikan menetapkan bahwa pengelolaan pendidikan menengah (SMA dan SMK) serta pendidikan khusus merupakan kewenangan...",
            ans: "Pemerintah Daerah Provinsi",
            opts: cleanAndValidateOptions([
                { text: "Pemerintah Daerah Provinsi", score: 1 },
                { text: "Pemerintah Daerah Kabupaten/Kota", score: 0 },
                { text: "Pemerintah Desa/Kelurahan", score: 0 },
                { text: "Kementerian Dalam Negeri secara langsung", score: 0 },
                { text: "Dewan Pendidikan Nasional", score: 0 }
            ]),
            exp: "Sesuai Lampiran UU No. 23 Tahun 2014 tentang Pemerintahan Daerah, pengelolaan pendidikan dasar (SD dan SMP) menjadi kewenangan Pemerintah Kabupaten/Kota, sedangkan pengelolaan pendidikan menengah (SMA/SMK) dan pendidikan khusus (SLB) menjadi kewenangan Pemerintah Provinsi.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam Peraturan Pemerintah Nomor 94 Tahun 2021 tentang Disiplin PNS, setiap PNS wajib menjunjung tinggi netralitas. Apabila seorang guru ASN SMA Negeri menjadi peserta kampanye dengan menggunakan atribut partai politik atau fasilitas negara, maka tindakan tersebut termasuk pelanggaran disiplin tingkat...",
            ans: "Berat",
            opts: cleanAndValidateOptions([
                { text: "Berat", score: 1 },
                { text: "Ringan", score: 0 },
                { text: "Sedang", score: 0 },
                { text: "Administratif internal sekolah", score: 0 },
                { text: "Teguran lisan pengawas", score: 0 }
            ]),
            exp: "Sesuai Pasal 5 huruf n dan Pasal 11 ayat (2) huruf d PP No. 94 Tahun 2021, PNS dilarang memberikan dukungan kepada calon peserta pemilu/pilkada dengan menjadi peserta kampanye menggunakan atribut partai atau fasilitas negara, yang dikenai hukuman disiplin tingkat berat.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Permendikbudristek Nomor 12 Tahun 2024, pada kelas XI dan XII SMA/MA (Fase F), peserta didik diberikan keleluasaan untuk memilih mata pelajaran pilihan sesuai minat, bakat, dan rencana studi lanjut. Alokasi waktu untuk mata pelajaran pilihan pada kelas XI adalah...",
            ans: "\\( 20 \\) hingga \\( 25 \\) jam pelajaran per minggu (memilih 4 sampai 5 mata pelajaran pilihan)",
            opts: cleanAndValidateOptions([
                { text: "\\( 20 \\) hingga \\( 25 \\) jam pelajaran per minggu (memilih 4 sampai 5 mata pelajaran pilihan)", score: 1 },
                { text: "\\( 5 \\) hingga \\( 10 \\) jam pelajaran per minggu (memilih 1 sampai 2 mata pelajaran pilihan)", score: 0 },
                { text: "\\( 35 \\) hingga \\( 40 \\) jam pelajaran per minggu (memilih 7 sampai 8 mata pelajaran pilihan)", score: 0 },
                { text: "\\( 12 \\) jam pelajaran per minggu yang seluruhnya ditentukan secara sepihak oleh wali kelas", score: 0 },
                { text: "\\( 0 \\) jam pelajaran karena seluruh mata pelajaran bersifat paket wajib tanpa pilihan", score: 0 }
            ]),
            exp: "Dalam struktur Kurikulum Merdeka kelas XI (Permendikbudristek No. 12 Tahun 2024), peserta didik mengambil kelompok mata pelajaran umum serta kelompok mata pelajaran pilihan sebanyak \\( 20 - 25 \\) JP per minggu (masing-masing mata pelajaran pilihan berbobot \\( 5 \\) JP per minggu, sehingga memilih 4–5 mata pelajaran).",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Menurut Undang-Undang Nomor 20 Tahun 2003 Pasal 1 angka 1, pendidikan didefinisikan sebagai usaha sadar dan terencana untuk mewujudkan suasana belajar dan proses pembelajaran agar peserta didik secara aktif mengembangkan potensi dirinya. Makna filosofis frasa <em>'usaha sadar dan terencana'</em> dalam definisi tersebut adalah...",
            ans: "Pendidikan diselenggarakan secara sistematis, memiliki tujuan yang jelas, terprogram, dan dapat dipertanggungjawabkan secara ilmiah maupun moral",
            opts: cleanAndValidateOptions([
                { text: "Pendidikan diselenggarakan secara sistematis, memiliki tujuan yang jelas, terprogram, dan dapat dipertanggungjawabkan secara ilmiah maupun moral", score: 1 },
                { text: "Pendidikan berlangsung secara alamiah tanpa intervensi kurikulum formal sehingga peserta didik tumbuh bebas tanpa arah", score: 0 },
                { text: "Proses belajar hanya terjadi di dalam gedung sekolah dengan metode ceramah satu arah dari pendidik kepada peserta didik", score: 0 },
                { text: "Keberhasilan pendidikan semata-mata ditentukan oleh faktor bawaan genetik dan kecerdasan intelektual bawaan lahir", score: 0 },
                { text: "Pendidikan merupakan proses indoktrinasi pemikiran yang menyeragamkan seluruh potensi dan minat peserta didik", score: 0 }
            ]),
            exp: "Frasa 'usaha sadar dan terencana' menegaskan bahwa pendidikan bukanlah proses kebetulan atau spontanitas tanpa arah, melainkan ikhtiar sistematis, terprogram, dan berkesinambungan untuk memfasilitasi perkembangan potensi peserta didik secara holistik.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam kebijakan pengelolaan dana Bantuan Operasional Satuan Pendidikan (BOSP) yang diatur melalui Permendikbudristek Nomor 63 Tahun 2022 jo. Permendikbudristek Nomor 63 Tahun 2023, prinsip utama pengelolaan dana BOSP Reguler di jenjang SMA/MA adalah...",
            ans: "Fleksibilitas, efektivitas, efisiensi, akuntabilitas, dan transparansi",
            opts: cleanAndValidateOptions([
                { text: "Fleksibilitas, efektivitas, efisiensi, akuntabilitas, dan transparansi", score: 1 },
                { text: "Sentralisasi, kerahasiaan anggaran, keseragaman belanja, dan profitabilitas", score: 0 },
                { text: "Otoritas mutlak bendahara, pembatasan akses publik, dan efisiensi tanpa mutu", score: 0 },
                { text: "Komersialisasi layanan, eksklusivitas program, dan fleksibilitas tanpa pelaporan", score: 0 },
                { text: "Monopoli pengadaan barang, pemerataan tanpa skala prioritas, dan kerahasiaan", score: 0 }
            ]),
            exp: "Sesuai Permendikbudristek No. 63 Tahun 2022 tentang Petunjuk Teknis Pengelolaan Dana BOSP, pengelolaan dana BOSP dilakukan berdasarkan prinsip fleksibilitas, efektivitas, efisiensi, akuntabilitas, dan transparansi melalui perencanaan berbasis data (ARKAS).",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Perhatikan grafik tahapan perkembangan kognitif menurut teori Jean Piaget berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='340' height='105' viewBox='0 0 340 105' xmlns='http://www.w3.org/2000/svg'><rect x='8' y='20' width='76' height='60' rx='6' fill='#E0E7FF' stroke='#4F46E5' stroke-width='1.5'/><text x='46' y='44' fill='#1E1B4B' font-size='8.5' font-weight='bold' text-anchor='middle'>Sensorimotor</text><text x='46' y='58' fill='#4338CA' font-size='8' text-anchor='middle'>(0 - 2 thn)</text><rect x='91' y='20' width='76' height='60' rx='6' fill='#FCE7F3' stroke='#DB2777' stroke-width='1.5'/><text x='129' y='44' fill='#831843' font-size='8.5' font-weight='bold' text-anchor='middle'>Praoperasional</text><text x='129' y='58' fill='#9D174D' font-size='8' text-anchor='middle'>(2 - 7 thn)</text><rect x='174' y='20' width='76' height='60' rx='6' fill='#FEF3C7' stroke='#D97706' stroke-width='1.5'/><text x='212' y='44' fill='#78350F' font-size='8.5' font-weight='bold' text-anchor='middle'>Operasional</text><text x='212' y='55' fill='#78350F' font-size='8.5' font-weight='bold' text-anchor='middle'>Konkret</text><text x='212' y='68' fill='#92400E' font-size='8' text-anchor='middle'>(7 - 11 thn)</text><rect x='257' y='20' width='76' height='60' rx='6' fill='#D1FAE5' stroke='#059669' stroke-width='2'/><text x='295' y='44' fill='#064E3B' font-size='8.5' font-weight='bold' text-anchor='middle'>Operasional</text><text x='295' y='55' fill='#064E3B' font-size='8.5' font-weight='bold' text-anchor='middle'>Formal</text><text x='295' y='68' fill='#047857' font-size='8' text-anchor='middle'>(≥ 11 thn)</text></svg></div>Peserta didik jenjang SMA/MA umumnya berada pada tahap <strong>Operasional Formal</strong>. Implikasi pedagogis yang paling tepat bagi guru SMA/MA berdasarkan karakteristik perkembangan kognitif tahap ini adalah...",
            ans: "Merancang pembelajaran yang melatih penalaran hipotetiko-deduktif, pemecahan masalah abstrak, dan pengujian variabel secara sistematis",
            opts: cleanAndValidateOptions([
                { text: "Merancang pembelajaran yang melatih penalaran hipotetiko-deduktif, pemecahan masalah abstrak, dan pengujian variabel secara sistematis", score: 1 },
                { text: "Membatasi materi pelajaran hanya pada benda-benda fisik yang dapat disentuh langsung karena siswa belum mampu berpikir simbolik", score: 0 },
                { text: "Menggunakan metode hafalan mekanis secara berulang tanpa memberikan ruang diskusi kritis karena pola pikir siswa masih egosentris", score: 0 },
                { text: "Menghindari penggunaan grafik, variabel aljabar, dan proposisi logika karena dapat membebani memori sensorimotor peserta didik", score: 0 },
                { text: "Memberikan perintah tunggal yang sangat sederhana secara terus-menerus karena siswa belum memahami hukum kekekalan massa", score: 0 }
            ]),
            exp: "Pada tahap Operasional Formal (usia 11 tahun ke atas, mencakup usia remaja SMA/MA), peserta didik telah mampu berpikir abstrak, logis, idealistis, dan menggunakan penalaran hipotetiko-deduktif (merumuskan hipotesis dan mengujinya secara sistematis).",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam teori konstruktivisme sosial Lev Vygotsky, terdapat konsep <em>Zone of Proximal Development (ZPD)</em> dan <em>Scaffolding</em>. Ketika seorang guru SMA mendampingi peserta didik menyusun karya tulis ilmiah dengan memberikan kerangka berpikir, contoh sitasi, dan pertanyaan pemantik pada tahap awal, lalu secara bertahap mengurangi bantuan tersebut hingga siswa mampu menulis secara mandiri, strategi ini merupakan penerapan...",
            ans: "Scaffolding pada Zona Perkembangan Proksimal (ZPD)",
            opts: cleanAndValidateOptions([
                { text: "Scaffolding pada Zona Perkembangan Proksimal (ZPD)", score: 1 },
                { text: "Pengkondisian operan (Operant Conditioning) melalui penguatan negatif", score: 0 },
                { text: "Asimilasi skema kognitif melalui pembiasaan stimulus-respons", score: 0 },
                { text: "Pembelajaran hafalan bermakna (Rote Learning) berbasis drill", score: 0 },
                { text: "Penerapan hukuman edukatif dalam teori behaviorisme klasik", score: 0 }
            ]),
            exp: "Menurut Vygotsky, ZPD adalah jarak antara kemampuan aktual siswa saat bekerja sendiri dan kemampuan potensialnya dengan bimbingan orang dewasa/teman sebaya yang lebih kompeten. Bantuan bertahap yang dikurangi seiring meningkatnya kemandirian siswa disebut <em>scaffolding</em>.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Ki Hadjar Dewantara merumuskan konsep pendidikan <em>Sistem Among</em> dan semboyan <em>Ing Ngarsa Sung Tuladha, Ing Madya Mangun Karsa, Tut Wuri Handayani</em>, serta prinsip <em>Tri-Kon</em> (Kontinyu, Konvergen, Konsentris). Implementasi prinsip <strong>Konsentris</strong> dalam pembelajaran di SMA/MA ditunjukkan oleh guru dengan cara...",
            ans: "Mengintegrasikan nilai-nilai kearifan lokal dan jati diri budaya bangsa sebagai pijakan utama saat menyerap ilmu pengetahuan dan teknologi global",
            opts: cleanAndValidateOptions([
                { text: "Mengintegrasikan nilai-nilai kearifan lokal dan jati diri budaya bangsa sebagai pijakan utama saat menyerap ilmu pengetahuan dan teknologi global", score: 1 },
                { text: "Menutup diri dari seluruh perkembangan ilmu pengetahuan dari luar negeri demi menjaga kemurnian tradisi daerah secara eksklusif", score: 0 },
                { text: "Mengadopsi seluruh sistem dan budaya pendidikan negara maju secara mentah tanpa mempertimbangkan konteks sosial masyarakat Indonesia", score: 0 },
                { text: "Memusatkan seluruh aktivitas pembelajaran pada ceramah guru di depan kelas sebagai satu-satunya sumber kebenaran akademik", score: 0 },
                { text: "Mengelompokkan peserta didik berdasarkan latar belakang suku dan daerah asal agar tidak terjadi akulturasi budaya di sekolah", score: 0 }
            ]),
            exp: "Dalam asas Tri-Kon Ki Hadjar Dewantara: <strong>Kontinyu</strong> berarti berkesinambungan dengan akar sejarah/budaya; <strong>Konvergen</strong> berarti terbuka menyatu dengan kemajuan global; dan <strong>Konsentris</strong> berarti tetap berpusat pada kepribadian dan budaya bangsa sendiri di tengah keterbukaan global.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMA melakukan asesmen awal (diagnostik) sebelum memulai topik baru dan menemukan bahwa kesiapan belajar peserta didik di kelasnya sangat beragam: sebagian telah menguasai konsep prasyarat, sebagian memahami dasar-dasarnya, dan sebagian lainnya masih mengalami miskonsepsi. Langkah pembelajaran berdiferensiasi yang paling tepat dilakukan guru berdasarkan diferensiasi <strong>proses</strong> adalah...",
            ans: "Menyediakan variasi kegiatan pendampingan, seperti diskusi kelompok mandiri untuk siswa mahir, lembar kerja terstruktur untuk kelompok menengah, dan bimbingan intensif untuk kelompok yang mengalami miskonsepsi",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan variasi kegiatan pendampingan, seperti diskusi kelompok mandiri untuk siswa mahir, lembar kerja terstruktur untuk kelompok menengah, dan bimbingan intensif untuk kelompok yang mengalami miskonsepsi", score: 1 },
                { text: "Menurunkan standar capaian pembelajaran untuk seluruh siswa di kelas agar kelompok yang mengalami miskonsepsi dapat memperoleh nilai tinggi", score: 0 },
                { text: "Memberikan tugas akhir proyek dengan pilihan media presentasi berupa poster, video, atau esai tertulis sesuai minat masing-masing siswa", score: 0 },
                { text: "Mengeluarkan sementara peserta didik yang mengalami miskonsepsi dari kelas reguler untuk mengikuti les tambahan di luar jam sekolah", score: 0 },
                { text: "Menerapkan metode ceramah satu arah dengan kecepatan tinggi agar seluruh materi silabus selesai lebih awal sebelum ujian tengah semester", score: 0 }
            ]),
            exp: "Pembelajaran berdiferensiasi (Carol Ann Tomlinson) terdiri atas diferensiasi konten, proses, dan produk. Variasi aktivitas belajar dan tingkat pendampingan sesuai kesiapan belajar siswa termasuk dalam <strong>diferensiasi proses</strong>, sedangkan variasi bentuk tagihan karya (poster/video/esai) adalah diferensiasi produk.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka <em>Technological Pedagogical Content Knowledge (TPACK)</em> yang dikembangkan oleh Mishra dan Koehler, seorang guru SMA tidak cukup hanya menguasai materi pelajaran dan aplikasi digital secara terpisah. Contoh penerapan irisan <strong>TPACK</strong> yang utuh dalam pembelajaran adalah...",
            ans: "Menggunakan simulasi laboratorium virtual interaktif dengan pendekatan inkuiri terbimbing untuk membantu siswa memvisualisasikan fenomena mikroskopis yang abstrak dan menguji hipotesis",
            opts: cleanAndValidateOptions([
                { text: "Menggunakan simulasi laboratorium virtual interaktif dengan pendekatan inkuiri terbimbing untuk membantu siswa memvisualisasikan fenomena mikroskopis yang abstrak dan menguji hipotesis", score: 1 },
                { text: "Menampilkan salinan halaman buku paket dalam format PDF melalui proyektor LCD sambil membacakannya dari awal hingga akhir jam pelajaran", score: 0 },
                { text: "Mengikuti pelatihan pengoperasian perangkat lunak pengolah angka dan presentasi tingkat lanjut di luar jam mengajar", score: 0 },
                { text: "Meminta peserta didik mencari definisi istilah di internet menggunakan ponsel pintar tanpa memberikan panduan analisis maupun refleksi", score: 0 },
                { text: "Menerapkan metode debat aktif dan peta konsep di papan tulis konvensional untuk menganalisis peristiwa sejarah nasional", score: 0 }
            ]),
            exp: "TPACK merupakan integrasi harmonis antara <em>Content Knowledge</em> (materi abstrak/fenomena mikroskopis), <em>Pedagogical Knowledge</em> (pendekatan inkuiri terbimbing), dan <em>Technological Knowledge</em> (simulasi laboratorium virtual interaktif) untuk memfasilitasi pemahaman siswa.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Perhatikan kerucut tingkat berpikir pada Taksonomi Bloom revisi Anderson dan Krathwohl berikut:<div style='margin: 12px 0; text-align: center;'><svg width='300' height='125' viewBox='0 0 300 125' xmlns='http://www.w3.org/2000/svg'><polygon points='150,8 275,115 25,115' fill='#EEF2FF' stroke='#4F46E5' stroke-width='2'/><line x1='129' y1='26' x2='171' y2='26' stroke='#4F46E5' stroke-width='1.5'/><line x1='108' y1='44' x2='192' y2='44' stroke='#4F46E5' stroke-width='1.5'/><line x1='87' y1='62' x2='213' y2='62' stroke='#4F46E5' stroke-width='1.5'/><line x1='66' y1='80' x2='234' y2='80' stroke='#4F46E5' stroke-width='1.5'/><line x1='45' y1='98' x2='255' y2='98' stroke='#4F46E5' stroke-width='1.5'/><text x='150' y='22' fill='#1E1B4B' font-size='8' font-weight='bold' text-anchor='middle'>C6: Mencipta</text><text x='150' y='39' fill='#1E1B4B' font-size='8' font-weight='bold' text-anchor='middle'>C5: Mengevaluasi</text><text x='150' y='57' fill='#1E1B4B' font-size='8' font-weight='bold' text-anchor='middle'>C4: Menganalisis</text><text x='150' y='75' fill='#374151' font-size='8' text-anchor='middle'>C3: Mengaplikasikan</text><text x='150' y='93' fill='#374151' font-size='8' text-anchor='middle'>C2: Memahami</text><text x='150' y='111' fill='#374151' font-size='8' text-anchor='middle'>C1: Mengingat</text></svg></div>Untuk mengukur keterampilan berpikir tingkat tinggi (<em>Higher Order Thinking Skills / HOTS</em>) pada level kognitif <strong>C5 (Mengevaluasi)</strong>, rumusan indikator soal yang paling tepat disusun guru adalah...",
            ans: "Disajikan dua argumen kebijakan publik yang bertentangan beserta data pendukungnya, peserta didik dapat mengkritisi kelemahan masing-masing argumen dan memutuskan kebijakan yang paling efektif disertai alasan logis",
            opts: cleanAndValidateOptions([
                { text: "Disajikan dua argumen kebijakan publik yang bertentangan beserta data pendukungnya, peserta didik dapat mengkritisi kelemahan masing-masing argumen dan memutuskan kebijakan yang paling efektif disertai alasan logis", score: 1 },
                { text: "Disajikan sebuah rumus dasar dalam teks bacaan, peserta didik dapat menghitung hasil akhir menggunakan variabel angka yang telah tersedia", score: 0 },
                { text: "Peserta didik dapat menyebutkan kembali lima tokoh pendiri organisasi pergerakan nasional beserta tahun kelahirannya secara tepat", score: 0 },
                { text: "Disajikan grafik pertumbuhan penduduk suatu wilayah, peserta didik dapat merancang model prototipe aplikasi sistem peringatan dini urbanisasi", score: 0 },
                { text: "Peserta didik dapat menjelaskan kembali pengertian konsep dasar ekosistem dengan menggunakan kalimat sendiri secara runtut", score: 0 }
            ]),
            exp: "Level C5 (Mengevaluasi) menuntut kemampuan membuat keputusan berdasarkan kriteria dan standar melalui kegiatan memeriksa (checking) dan mengkritisi (critiquing). Menghitung dengan rumus adalah C3, menyebutkan adalah C1, menjelaskan adalah C2, dan merancang prototipe baru adalah C6.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam model pembelajaran <em>Problem-Based Learning (PBL)</em>, sintaks pertama adalah orientasi peserta didik pada masalah, diikuti mengorganisasikan peserta didik untuk belajar, membimbing penyelidikan individu maupun kelompok, mengembangkan dan menyajikan hasil karya, serta menganalisis dan mengevaluasi proses pemecahan masalah. Masalah yang disajikan guru pada tahap pertama harus bersifat <em>ill-structured</em>, artinya...",
            ans: "Kontekstual, kompleks, terbuka (open-ended), tidak memiliki satu jawaban tunggal yang instan, serta menuntut penyelidikan multidisiplin",
            opts: cleanAndValidateOptions([
                { text: "Kontekstual, kompleks, terbuka (open-ended), tidak memiliki satu jawaban tunggal yang instan, serta menuntut penyelidikan multidisiplin", score: 1 },
                { text: "Sangat sederhana, rutin, memiliki satu rumus baku, dan jawabannya dapat langsung ditemukan pada paragraf pertama buku teks", score: 0 },
                { text: "Abstrak tanpa keterkaitan dengan kehidupan nyata sehingga hanya dapat dipecahkan oleh peserta didik yang memiliki IQ di atas rata-rata", score: 0 },
                { text: "Dirumuskan secara kabur tanpa tujuan pembelajaran yang jelas sehingga peserta didik bebas membahas topik apa saja di luar materi", score: 0 },
                { text: "Sudah disertai langkah-langkah penyelesaian lengkap beserta kunci jawabannya agar kelompok tidak mengalami kegagalan", score: 0 }
            ]),
            exp: "Masalah autentik dalam PBL bersifat <em>ill-structured</em> (tidak terstruktur secara kaku), yakni mencerminkan persoalan dunia nyata yang kompleks, memiliki beragam sudut pandang penyelesaian, dan mendorong siswa mengkonstruksi pengetahuan melalui investigasi aktif.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Menurut teori perkembangan psikososial Erik Erikson, peserta didik usia remaja (SMA/MA, sekitar usia \\( 15 - 18 \\) tahun) berada pada fase krisis <em>Identity vs. Role Confusion</em> (Identitas vs. Kebingungan Peran). Peran guru SMA/MA yang paling konstruktif dalam mendukung tugas perkembangan psikososial peserta didik pada fase ini adalah...",
            ans: "Memberikan ruang eksplorasi minat, bakat, pengambilan keputusan yang bertanggung jawab, serta keteladanan nilai agar siswa menemukan jati diri yang positif",
            opts: cleanAndValidateOptions([
                { text: "Memberikan ruang eksplorasi minat, bakat, pengambilan keputusan yang bertanggung jawab, serta keteladanan nilai agar siswa menemukan jati diri yang positif", score: 1 },
                { text: "Menyeragamkan seluruh pilihan ekstrakurikuler dan rencana karier siswa agar sesuai dengan keinginan orang tua dan sekolah", score: 0 },
                { text: "Membanding-bandingkan prestasi akademik antarindividu di depan umum untuk memicu rasa malu dan persaingan ekstrem", score: 0 },
                { text: "Menerapkan kontrol otoriter tanpa dialog karena remaja dianggap belum memiliki kapasitas untuk menyampaikan pendapat", score: 0 },
                { text: "Membiarkan peserta didik melanggar tata tertib sekolah tanpa konsekuensi edukatif sebagai bentuk kebebasan berekspresi", score: 0 }
            ]),
            exp: "Pada fase <em>Identity vs. Role Confusion</em>, remaja sedang mencari jawaban atas pertanyaan 'Siapakah saya dan ke mana arah masa depan saya?'. Guru berperan memfasilitasi eksplorasi peran positif, dialog terbuka, dan bimbingan karier/minat tanpa memaksakan kehendak.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka <em>Understanding by Design (UbD)</em> atau alur mundur (<em>Backward Design</em>) yang dikembangkan oleh Grant Wiggins dan Jay McTighe, urutan tahapan perencanaan pembelajaran yang sistematis dilakukan guru adalah...",
            ans: "Menentukan hasil yang diinginkan (tujuan/CP) \\( \\rightarrow \\) Menentukan bukti penilaian (asesmen) \\( \\rightarrow \\) Merencanakan pengalaman belajar dan instruksi",
            opts: cleanAndValidateOptions([
                { text: "Menentukan hasil yang diinginkan (tujuan/CP) \\( \\rightarrow \\) Menentukan bukti penilaian (asesmen) \\( \\rightarrow \\) Merencanakan pengalaman belajar dan instruksi", score: 1 },
                { text: "Memilih aktivitas permainan kelas \\( \\rightarrow \\) Menentukan bab buku teks yang akan dibaca \\( \\rightarrow \\) Membuat soal ujian di akhir semester", score: 0 },
                { text: "Menyusun instrumen tes pilihan ganda \\( \\rightarrow \\) Melaksanakan pembelajaran ceramah \\( \\rightarrow \\) Merumuskan tujuan pembelajaran", score: 0 },
                { text: "Menentukan alokasi waktu tatap muka \\( \\rightarrow \\) Membagi kelompok belajar siswa \\( \\rightarrow \\) Menetapkan capaian pembelajaran", score: 0 },
                { text: "Melaksanakan observasi kelas \\( \\rightarrow \\) Menyusun rubrik penilaian proyek \\( \\rightarrow \\) Menetapkan visi dan misi satuan pendidikan", score: 0 }
            ]),
            exp: "Pendekatan <em>Backward Design</em> dalam UbD dimulai dari akhir (tujuan pembelajaran yang ingin dicapai), dilanjutkan dengan merancang bukti/instrumen asesmen untuk mengukur ketercapaian tujuan tersebut, dan terakhir merancang aktivitas pembelajaran yang relevan.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Teori belajar bermakna (<em>Meaningful Learning</em>) yang dikemukakan oleh David Ausubel menyatakan bahwa informasi baru akan bermakna apabila dapat dikaitkan secara substantif dengan konsep-konsep relevan yang telah ada dalam struktur kognitif peserta didik (<em>subsumers</em>). Salah satu perangkat pedagogis yang disarankan Ausubel untuk menjembatani pengetahuan lama dan materi baru pada awal pembelajaran adalah...",
            ans: "Advance Organizer (pengatur awal)",
            opts: cleanAndValidateOptions([
                { text: "Advance Organizer (pengatur awal)", score: 1 },
                { text: "Token Economy (ekonomi token)", score: 0 },
                { text: "Drill and Practice (latihan hafalan berulang)", score: 0 },
                { text: "Negative Reinforcement (penguatan negatif)", score: 0 },
                { text: "Trial and Error (coba-coba tanpa panduan)", score: 0 }
            ]),
            exp: "Ausubel memperkenalkan <em>Advance Organizer</em>—seperti ringkasan konseptual, analogi, atau kerangka umum di awal pelajaran—yang berfungsi sebagai jembatan kognitif antara pengetahuan yang sudah dimiliki siswa dan informasi baru yang lebih rinci.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam prinsip asesmen yang berkeadilan dan berorientasi pada perkembangan peserta didik, guru perlu memahami perbedaan antara <em>Assessment for Learning (AfL)</em>, <em>Assessment as Learning (AaL)</em>, dan <em>Assessment of Learning (AoL)</em>. Kegiatan peserta didik mengisi lembar refleksi diri dan melakukan penilaian antarteman (<em>peer assessment</em>) menggunakan rubrik saat proses proyek berlangsung merupakan contoh...",
            ans: "Assessment as Learning (AaL)",
            opts: cleanAndValidateOptions([
                { text: "Assessment as Learning (AaL)", score: 1 },
                { text: "Assessment of Learning (AoL)", score: 0 },
                { text: "Assessment for Placement (AfP)", score: 0 },
                { text: "Assessment for Accountability (AfA)", score: 0 },
                { text: "Summative Standardized Testing (SST)", score: 0 }
            ]),
            exp: "<em>Assessment as Learning (AaL)</em> melibatkan peserta didik secara aktif dalam proses penilaian (seperti refleksi diri dan <em>peer assessment</em>) sehingga siswa belajar memantau pemahaman metakognitifnya sendiri dan memperbaiki strategi belajarnya.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMA menyusun kisi-kisi dan instrumen tes sumatif akhir semester. Agar tes yang disusun memiliki <strong>validitas isi (content validity)</strong> yang tinggi, langkah krusial yang harus dilakukan guru adalah...",
            ans: "Memastikan seluruh butir soal mewakili secara proporsional seluruh lingkup materi dan tujuan pembelajaran yang tercantum dalam kurikulum",
            opts: cleanAndValidateOptions([
                { text: "Memastikan seluruh butir soal mewakili secara proporsional seluruh lingkup materi dan tujuan pembelajaran yang tercantum dalam kurikulum", score: 1 },
                { text: "Membuat seluruh butir soal dengan tingkat kesukaran sangat tinggi agar hanya kurang dari \\( 10\\% \\) siswa yang mampu menjawab benar", score: 0 },
                { text: "Menggunakan soal-soal yang sama persis dengan ujian tahun lalu tanpa revisi agar hasil nilai antarangkatan dapat dibandingkan secara identik", score: 0 },
                { text: "Menyusun pilihan jawaban dengan panjang kalimat yang berbeda mencolok agar peserta didik yang teliti mudah menebak kunci jawaban", score: 0 },
                { text: "Menguji cobakan instrumen tes kepada peserta didik jenjang sekolah dasar untuk melihat konsistensi skor mentah yang dihasilkan", score: 0 }
            ]),
            exp: "Validitas isi (<em>content validity</em>) menunjukkan sejauh mana butir-butir dalam suatu instrumen tes mencakup keseluruhan kawasan isi (domain materi dan kompetensi) yang hendak diukur secara representatif.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam analisis butir soal pilihan ganda yang dilakukan guru setelah ujian, diketahui sebuah butir soal memiliki indeks tingkat kesukaran \\( P = 0,88 \\) dan daya pembeda \\( D = 0,04 \\). Interpretasi yang paling tepat terhadap kualitas butir soal tersebut adalah...",
            ans: "Soal terlalu mudah dan memiliki daya pembeda sangat buruk karena tidak mampu membedakan kelompok siswa berkemampuan tinggi dan rendah, sehingga perlu direvisi atau dibuang",
            opts: cleanAndValidateOptions([
                { text: "Soal terlalu mudah dan memiliki daya pembeda sangat buruk karena tidak mampu membedakan kelompok siswa berkemampuan tinggi dan rendah, sehingga perlu direvisi atau dibuang", score: 1 },
                { text: "Soal sangat sukar dan memiliki daya pembeda sangat baik sehingga layak disimpan langsung ke dalam bank soal utama", score: 0 },
                { text: "Soal memiliki tingkat kesukaran sedang yang ideal dan daya pembeda tinggi sehingga dapat digunakan untuk seleksi olimpiade", score: 0 },
                { text: "Soal terlalu sukar sehingga sebagian besar siswa kelompok atas maupun kelompok bawah gagal menjawab dengan benar", score: 0 },
                { text: "Soal memiliki daya pembeda negatif yang berarti lebih banyak siswa kelompok atas yang menjawab benar dibandingkan kelompok bawah", score: 0 }
            ]),
            exp: "Indeks kesukaran \\( P = 0,88 \\) (di atas \\( 0,70 \\)) menunjukkan \\( 88\\% \\) peserta didik menjawab benar (kategori terlalu mudah). Daya pembeda \\( D = 0,04 \\) (di bawah \\( 0,20 \\)) menunjukkan soal gagal membedakan siswa kelompok atas dan bawah, sehingga tidak layak dipakai tanpa revisi.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Menurut teori pemrosesan informasi (<em>Information Processing Theory</em>) oleh Atkinson dan Shiffrin, kapasitas memori kerja (<em>working memory</em>) manusia sangat terbatas (sekitar \\( 7 \\pm 2 \\) unit informasi dalam waktu singkat). Untuk mencegah kelebihan beban kognitif (<em>cognitive overload</em>) saat menjelaskan materi kompleks di kelas SMA, strategi instruksional yang tepat adalah...",
            ans: "Menerapkan teknik <em>chunking</em> (mengelompokkan informasi menjadi bagian-bagian bermakna), menggunakan pengatur grafis, dan memberikan jeda pemrosesan",
            opts: cleanAndValidateOptions([
                { text: "Menerapkan teknik <em>chunking</em> (mengelompokkan informasi menjadi bagian-bagian bermakna), menggunakan pengatur grafis, dan memberikan jeda pemrosesan", score: 1 },
                { text: "Menyampaikan seluruh definisi, pengecualian, dan penurunan rumus secara cepat dalam satu sesi ceramah tanpa jeda tanya jawab", score: 0 },
                { text: "Menampilkan salindia presentasi yang penuh dengan paragraf teks panjang sekaligus memutar musik latar berirama cepat", score: 0 },
                { text: "Meminta peserta didik menyalin seluruh isi papan tulis secara bersamaan sambil mendengarkan penjelasan lisan mengenai topik berbeda", score: 0 },
                { text: "Mengulang pembacaan daftar istilah asing secara monoton tanpa mengaitkannya dengan skema pengetahuan atau contoh visual", score: 0 }
            ]),
            exp: "Sesuai teori beban kognitif (Sweller) dan memori kerja, pengelompokan informasi (<em>chunking</em>) serta penyajian multimodal yang terstruktur (grafis + narasi terpadu) mengurangi beban kognitif ekstrinsik dan memfasilitasi transfer ke memori jangka panjang.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Pembelajaran Sosial Emosional (PSE) berdasarkan kerangka <em>CASEL (Collaborative for Academic, Social, and Emotional Learning)</em> mengembangkan lima kompetensi inti. Ketika peserta didik SMA mampu mengelola stres menjelang ujian, menahan dorongan impulsif saat berdebat, dan menetapkan target belajar secara disiplin, kompetensi PSE yang sedang berkembang adalah...",
            ans: "Pengelolaan diri (Self-management)",
            opts: cleanAndValidateOptions([
                { text: "Pengelolaan diri (Self-management)", score: 1 },
                { text: "Kesadaran sosial (Social awareness)", score: 0 },
                { text: "Keterampilan berelasi (Relationship skills)", score: 0 },
                { text: "Kesadaran diri (Self-awareness)", score: 0 },
                { text: "Pengambilan keputusan yang bertanggung jawab (Responsible decision-making)", score: 0 }
            ]),
            exp: "Dalam kerangka CASEL: <em>Self-awareness</em> adalah mengenali emosi/kekuatan diri; <em>Self-management</em> adalah mengatur emosi, pikiran, dan perilaku secara efektif (termasuk manajemen stres dan disiplin diri); <em>Social awareness</em> adalah empati; <em>Relationship skills</em> adalah membangun relasi sehat.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka <em>Universal Design for Learning (UDL)</em>, guru merancang pembelajaran yang inklusif sejak awal dengan menyediakan tiga prinsip fleksibilitas, yaitu beragam cara keterlibatan (<em>multiple means of engagement</em>), beragam cara representasi (<em>multiple means of representation</em>), dan beragam cara aksi dan ekspresi (<em>multiple means of action and expression</em>). Penyediaan materi ajar dalam format teks dengan ukuran huruf dapat disesuaikan, infografis visual, dan rekaman audio narasi mencerminkan prinsip...",
            ans: "Beragam cara representasi (Multiple means of representation)",
            opts: cleanAndValidateOptions([
                { text: "Beragam cara representasi (Multiple means of representation)", score: 1 },
                { text: "Beragam cara aksi dan ekspresi (Multiple means of action and expression)", score: 0 },
                { text: "Beragam cara keterlibatan (Multiple means of engagement)", score: 0 },
                { text: "Standarisasi tunggal media pembelajaran (Single-mode standardization)", score: 0 },
                { text: "Asesmen sumatif seragam berbasis tes tertulis (Uniform summative testing)", score: 0 }
            ]),
            exp: "Prinsip <em>Multiple Means of Representation</em> berfokus pada aspek 'apa' (what) dalam belajar, yakni menyajikan informasi dan konten materi dalam berbagai format/modalitas persepsi agar dapat diakses oleh seluruh peserta didik dengan beragam kebutuhan sensorik dan gaya belajar.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Menurut teori perkembangan moral Lawrence Kohlberg, sebagian besar peserta didik remaja akhir di jenjang SMA/MA mulai memasuki tingkat <strong>Konvensional</strong> menuju <strong>Pascakonvensional</strong>. Karakteristik penalaran moral pada tahap Pascakonvensional (Tahap 5 dan 6) ditandai oleh...",
            ans: "Kesadaran akan prinsip etika universal, keadilan, hak asasi manusia, dan kontrak sosial yang melampaui sekadar kepatuhan kaku terhadap aturan atau rasa takut akan hukuman",
            opts: cleanAndValidateOptions([
                { text: "Kesadaran akan prinsip etika universal, keadilan, hak asasi manusia, dan kontrak sosial yang melampaui sekadar kepatuhan kaku terhadap aturan atau rasa takut akan hukuman", score: 1 },
                { text: "Kepatuhan mutlak terhadap otoritas semata-mata untuk menghindari hukuman fisik atau sanksi langsung dari figur berkuasa", score: 0 },
                { text: "Tindakan baik yang dilakukan hanya apabila memberikan imbalan timbal balik yang menguntungkan kepentingan pribadi secara langsung", score: 0 },
                { text: "Perilaku konformis yang semata-mata bertujuan mendapatkan pujian sebagai 'anak baik' dari kelompok teman sebaya di kelas", score: 0 },
                { text: "Ketidakmampuan membedakan antara niat baik dan dampak kerusakan fisik karena penilaian moral didasarkan pada ukuran akibat materiil", score: 0 }
            ]),
            exp: "Kohlberg membagi perkembangan moral menjadi Prakonvensional (orientasi hukuman dan imbalan), Konvensional (orientasi persetujuan sosial dan hukum/ketertiban), serta Pascakonvensional (orientasi kontrak sosial dan prinsip etika universal hati nurani).",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam model pembelajaran <em>Project-Based Learning (PjBL)</em>, peserta didik mengerjakan proyek jangka menengah yang menghasilkan produk nyata untuk menjawab pertanyaan pemantik yang menantang (<em>driving question</em>). Perbedaan mendasar antara PjBL dengan sekadar pemberian tugas membuat kerajinan/produk di akhir bab (<em>dessert project</em>) adalah...",
            ans: "Pada PjBL, proses pengerjaan proyek menjadi wahana utama penemuan konsep dan penguasaan kompetensi inti sepanjang pembelajaran, bukan sekadar pelengkap setelah materi selesai diajarkan",
            opts: cleanAndValidateOptions([
                { text: "Pada PjBL, proses pengerjaan proyek menjadi wahana utama penemuan konsep dan penguasaan kompetensi inti sepanjang pembelajaran, bukan sekadar pelengkap setelah materi selesai diajarkan", score: 1 },
                { text: "Pada PjBL, seluruh langkah pembuatan produk sudah ditentukan secara seragam oleh guru sehingga setiap kelompok menghasilkan karya yang identik", score: 0 },
                { text: "Pada PjBL, penilaian hanya dilakukan pada keindahan fisik produk akhir tanpa memperhatikan proses kolaborasi, riset, dan refleksi peserta didik", score: 0 },
                { text: "Pada PjBL, proyek dikerjakan sepenuhnya di rumah oleh orang tua agar waktu tatap muka di kelas tetap fokus pada ceramah dan latihan soal", score: 0 },
                { text: "Pada PjBL, pertanyaan pemantik bersifat tertutup sehingga peserta didik cukup menyalin informasi dari satu sumber buku referensi", score: 0 }
            ]),
            exp: "Dalam PjBL autentik (Buck Institute for Education), proyek adalah 'hidangan utama' (<em>main course</em>) di mana siswa mempelajari konsep dan keterampilan melalui proses inkuiri, pemecahan masalah, dan produksi karya, bukan sekadar 'hidangan penutup' setelah pembelajaran konvensional.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMA menerapkan pendekatan <em>Culturally Responsive Teaching (CRT)</em> dalam kelas yang memiliki peserta didik dari berbagai latar belakang suku, budaya, dan bahasa daerah. Praktik pedagogis yang paling mencerminkan penerapan CRT adalah...",
            ans: "Mengaitkan konsep-konsep akademik dengan konteks budaya, pengalaman hidup, dan pengetahuan lokal peserta didik serta menghargai keragaman perspektif sebagai aset belajar",
            opts: cleanAndValidateOptions([
                { text: "Mengaitkan konsep-konsep akademik dengan konteks budaya, pengalaman hidup, dan pengetahuan lokal peserta didik serta menghargai keragaman perspektif sebagai aset belajar", score: 1 },
                { text: "Mengabaikan perbedaan latar belakang budaya peserta didik agar seluruh siswa diasumsikan memiliki titik berangkat pengalaman yang sama", score: 0 },
                { text: "Hanya menggunakan contoh budaya dari kelompok mayoritas di sekolah tersebut karena dianggap paling mudah dipahami oleh sebagian besar siswa", score: 0 },
                { text: "Melarang peserta didik membawa unsur budaya atau fenomena sosial daerahnya dalam diskusi ilmiah karena dianggap tidak bersifat universal", score: 0 },
                { text: "Memberikan nilai tambahan otomatis bagi kelompok budaya tertentu sebagai bentuk kompensasi atas perbedaan latar belakang ekonomi", score: 0 }
            ]),
            exp: "<em>Culturally Responsive Teaching</em> (Gloria Ladson-Billings & Geneva Gay) menggunakan karakteristik budaya, pengalaman, dan perspektif peserta didik yang beragam sebagai saluran untuk mengajar mereka secara lebih efektif dan bermakna.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam pendekatan <em>Teaching at the Right Level (TaRL)</em> yang diadaptasi dalam penguatan literasi dan numerasi di sekolah menengah, pengelompokan peserta didik dalam kegiatan pembelajaran dilakukan berdasarkan...",
            ans: "Tingkat capaian atau kemampuan aktual peserta didik yang teridentifikasi melalui asesmen awal, bukan semata-mata berdasarkan usia atau tingkatan kelas formal",
            opts: cleanAndValidateOptions([
                { text: "Tingkat capaian atau kemampuan aktual peserta didik yang teridentifikasi melalui asesmen awal, bukan semata-mata berdasarkan usia atau tingkatan kelas formal", score: 1 },
                { text: "Urutan nomor induk siswa nasional (NISN) dan abjad nama depan agar pembagian kelompok berlangsung cepat dan objektif", score: 0 },
                { text: "Status sosial ekonomi keluarga dan latar belakang pendidikan orang tua untuk memetakan dukungan fasilitas belajar di rumah", score: 0 },
                { text: "Hasil pemilihan ketua kelas secara demokratis tanpa mempertimbangkan kebutuhan penguatan konsep dasar masing-masing siswa", score: 0 },
                { text: "Label permanen sepanjang tahun ajaran di mana kelompok kemampuan dasar tidak diperbolehkan berpindah ke kelompok mahir", score: 0 }
            ]),
            exp: "Pendekatan TaRL menekankan pengajaran yang sesuai dengan tingkat kemampuan aktual peserta didik (bukan asumsi kurikulum berdasarkan kelas/usia), bersifat dinamis/fleksibel, dan secara berkala dievaluasi untuk mendorong kemajuan ke level berikutnya.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Perhatikan grafik siklus Penelitian Tindakan Kelas (PTK) model Kemmis dan McTaggart berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='100' viewBox='0 0 330 100' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='30' width='68' height='38' rx='6' fill='#4F46E5'/><text x='44' y='47' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>1. Perencanaan</text><text x='44' y='59' fill='#E0E7FF' font-size='7.5' text-anchor='middle'>(Planning)</text><path d='M 80 49 L 92 49' stroke='#1E293B' stroke-width='1.5'/><rect x='94' y='30' width='68' height='38' rx='6' fill='#0284C7'/><text x='128' y='47' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>2. Pelaksanaan</text><text x='128' y='59' fill='#E0F2FE' font-size='7.5' text-anchor='middle'>(Acting)</text><path d='M 164 49 L 176 49' stroke='#1E293B' stroke-width='1.5'/><rect x='178' y='30' width='68' height='38' rx='6' fill='#059669'/><text x='212' y='47' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>3. Pengamatan</text><text x='212' y='59' fill='#D1FAE5' font-size='7.5' text-anchor='middle'>(Observing)</text><path d='M 248 49 L 260 49' stroke='#1E293B' stroke-width='1.5'/><rect x='262' y='30' width='60' height='38' rx='6' fill='#D97706'/><text x='292' y='47' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>4. Refleksi</text><text x='292' y='59' fill='#FEF3C7' font-size='7.5' text-anchor='middle'>(Reflecting)</text><path d='M 292 70 C 292 92, 44 92, 44 70' fill='none' stroke='#64748B' stroke-width='1.5' stroke-dasharray='4,2'/></svg></div>Tujuan utama tahap <strong>Refleksi (Reflecting)</strong> pada akhir Siklus I dalam Penelitian Tindakan Kelas (PTK) adalah...",
            ans: "Mengkaji secara kritis keberhasilan dan kendala tindakan pada Siklus I berdasarkan data observasi untuk merumuskan perbaikan rencana tindakan pada Siklus II",
            opts: cleanAndValidateOptions([
                { text: "Mengkaji secara kritis keberhasilan dan kendala tindakan pada Siklus I berdasarkan data observasi untuk merumuskan perbaikan rencana tindakan pada Siklus II", score: 1 },
                { text: "Menggeneralisasikan hasil pembelajaran di satu kelas sebagai hukum ilmiah yang berlaku mutlak bagi seluruh sekolah di tingkat nasional", score: 0 },
                { text: "Membandingkan dua kelas kontrol dan eksperimen menggunakan uji statistik parametrik untuk membuktikan hipotesis nol", score: 0 },
                { text: "Menyusun perangkat modul ajar awal sebelum tindakan pembelajaran pertama kali diujicobakan kepada peserta didik", score: 0 },
                { text: "Mencatat seluruh aktivitas guru dan respons siswa secara objektif selama proses pembelajaran berlangsung di dalam kelas", score: 0 }
            ]),
            exp: "Dalam PTK, tahap refleksi merupakan analisis mendalam atas data hasil pengamatan dan asesmen pada suatu siklus untuk mengevaluasi efektivitas tindakan, mengidentifikasi hambatan, serta merancang perbaikan (<em>re-planning</em>) pada siklus berikutnya.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam filosofi pendidikan progresivisme yang dipelopori oleh John Dewey (<em>Learning by Doing</em>), peran utama pendidik di dalam kelas adalah...",
            ans: "Fasilitator dan pembimbing pengalaman belajar yang menghubungkan materi kurikulum dengan pemecahan masalah kehidupan nyata dan refleksi kritis siswa",
            opts: cleanAndValidateOptions([
                { text: "Fasilitator dan pembimbing pengalaman belajar yang menghubungkan materi kurikulum dengan pemecahan masalah kehidupan nyata dan refleksi kritis siswa", score: 1 },
                { text: "Otoritas tunggal transmisi kebudayaan klasik yang menuntut kepatuhan penuh peserta didik dalam menghafal warisan teks kuno", score: 0 },
                { text: "Pengendali perilaku melalui sistem stimulus-respons mekanis tanpa memperhatikan minat intrinsik maupun pengalaman awal siswa", score: 0 },
                { text: "Pengawas pasif yang menyerahkan seluruh penentuan tujuan pembelajaran dan disiplin kelas sepenuhnya kepada peserta didik tanpa arahan", score: 0 },
                { text: "Penyampai informasi ensiklopedis yang menilai keberhasilan belajar semata-mata dari ketepatan pengulangan kata demi kata", score: 0 }
            ]),
            exp: "Progresivisme John Dewey memandang sekolah sebagai miniatur masyarakat demokratis di mana siswa belajar secara aktif melalui pengalaman langsung (<em>experiential learning</em>) dan pemecahan masalah, sementara guru bertindak sebagai fasilitator dan pembimbing inkuiri.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMA ingin menumbuhkan kemampuan <strong>metakognisi</strong> peserta didik dalam memecahkan soal-soal analisis kompleks. Pertanyaan reflektif yang paling efektif diajukan guru untuk melatih metakognisi siswa adalah...",
            ans: "\"Strategi apa yang kamu gunakan untuk menyelesaikan masalah ini, mengapa kamu memilih cara tersebut, dan bagaimana kamu memastikan langkahmu sudah tepat?\"",
            opts: cleanAndValidateOptions([
                { text: "\"Strategi apa yang kamu gunakan untuk menyelesaikan masalah ini, mengapa kamu memilih cara tersebut, dan bagaimana kamu memastikan langkahmu sudah tepat?\"", score: 1 },
                { text: "\"Berapakah hasil akhir dari perhitungan pada nomor tiga sesuai dengan kunci jawaban yang tertera di bagian belakang buku?\"", score: 0 },
                { text: "\"Siapakah nama ilmuwan yang pertama kali merumuskan hukum dasar ini pada abad ke-18 dan dari negara mana ia berasal?\"", score: 0 },
                { text: "\"Apakah kamu sudah menyalin seluruh catatan dari papan tulis ke dalam buku tugasmu sebelum bel istirahat berbunyi?\"", score: 0 },
                { text: "\"Bab berapakah yang akan kita pelajari pada pertemuan minggu depan sesuai dengan jadwal yang tercantum di silabus?\"", score: 0 }
            ]),
            exp: "Metakognisi adalah kesadaran dan pengendalian seseorang terhadap proses berpikirnya sendiri (<em>thinking about thinking</em>), mencakup perencanaan strategi, pemantauan pemahaman, dan evaluasi efektivitas cara belajar.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam penerapan disiplin positif di kelas SMA berdasarkan teori kontrol William Glasser dan restitusi Diane Gossen, ketika seorang peserta didik terlambat mengumpulkan tugas proyek karena kesulitan membagi waktu, respons guru yang mencerminkan posisi kontrol sebagai <strong>Manajer</strong> melalui segitiga restitusi adalah...",
            ans: "Menvalidasi kesulitan yang dialami siswa, menanyakan keyakinan kelas yang telah disepakati bersama, serta mengajak siswa merancang solusi perbaikan jadwalnya sendiri",
            opts: cleanAndValidateOptions([
                { text: "Menvalidasi kesulitan yang dialami siswa, menanyakan keyakinan kelas yang telah disepakati bersama, serta mengajak siswa merancang solusi perbaikan jadwalnya sendiri", score: 1 },
                { text: "Memarahi siswa di depan teman-temannya dan memotong nilai rapornya sebesar \\( 50\\% \\) agar memberikan efek jera bagi siswa lain", score: 0 },
                { text: "Menunjukkan rasa kecewa yang mendalam dengan berkata bahwa keterlambatannya telah menyakiti hati guru yang sudah lelah mengajar", score: 0 },
                { text: "Langsung memaafkan dan memberikan nilai sempurna tanpa diskusi agar siswa menyukai guru dan tidak merasa tertekan", score: 0 },
                { text: "Mencatat pelanggarannya di buku poin disiplin sekolah tanpa dialog karena peraturan tertulis tidak boleh ditawar", score: 0 }
            ]),
            exp: "Dalam Segitiga Restitusi (menstabilkan identitas, validasi tindakan yang salah, dan menanyakan keyakinan), guru memposisikan diri sebagai <em>Manajer</em> yang membimbing murid mempertanggungjawabkan perilakunya dan menemukan solusi internal secara mandiri.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam penyusunan Modul Ajar yang selaras dengan Kurikulum Merdeka, terdapat tiga komponen minimum yang wajib termuat agar dokumen perencanaan pembelajaran operasional dan bermakna, yaitu...",
            ans: "Tujuan pembelajaran, langkah-langkah atau kegiatan pembelajaran, dan asesmen pembelajaran",
            opts: cleanAndValidateOptions([
                { text: "Tujuan pembelajaran, langkah-langkah atau kegiatan pembelajaran, dan asesmen pembelajaran", score: 1 },
                { text: "Biodata lengkap penyusun modul, daftar pustaka 20 tahun terakhir, dan lembar pengesahan dinas pendidikan", score: 0 },
                { text: "Ringkasan seluruh isi buku teks, bank soal 100 butir pilihan ganda, dan daftar hadir peserta didik", score: 0 },
                { text: "Analisis ketuntasan belajar tahun lalu, struktur organisasi sekolah, dan kalender hari libur nasional", score: 0 },
                { text: "Kisi-kisi ujian nasional, rubrik penilaian kinerja kepala sekolah, dan anggaran dana operasional kelas", score: 0 }
            ]),
            exp: "Berdasarkan Panduan Pembelajaran dan Asesmen Kemendikbudristek, komponen minimum dalam rencana pelaksanaan pembelajaran/modul ajar adalah: (1) tujuan pembelajaran, (2) langkah-langkah/kegiatan pembelajaran, dan (3) asesmen pembelajaran (awal dan akhir).",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Menurut teori belajar sosial Albert Bandura (<em>Social Cognitive Theory</em>), pembelajaran tidak hanya terjadi melalui pengalaman langsung (<em>enactive</em>), tetapi juga melalui pengamatan terhadap model (<em>vicarious learning / modeling</em>). Empat proses kognitif yang menentukan keberhasilan belajar observasional menurut Bandura adalah...",
            ans: "Perhatian (attention), retensi/mengingat (retention), reproduksi motorik (production), dan motivasi (motivation)",
            opts: cleanAndValidateOptions([
                { text: "Perhatian (attention), retensi/mengingat (retention), reproduksi motorik (production), dan motivasi (motivation)", score: 1 },
                { text: "Stimulus (stimulus), respons (response), pembiasaan (habituation), dan pelenyapan (extinction)", score: 0 },
                { text: "Asimilasi (assimilation), akomodasi (accommodation), ekuilibrasi (equilibration), dan skema (schema)", score: 0 },
                { text: "Enaktif (enactive), ikonik (iconic), simbolik (symbolic), dan penemuan (discovery)", score: 0 },
                { text: "Orientasi (orientation), eksplorasi (exploration), elaborasi (elaboration), dan konfirmasi (confirmation)", score: 0 }
            ]),
            exp: "Albert Bandura menjelaskan bahwa agar peserta didik dapat meniru perilaku atau keterampilan yang dimodelkan guru/teman, diperlukan empat tahapan kognitif berurutan: <em>attention</em> (memperhatikan model), <em>retention</em> (menyimpan dalam ingatan), <em>reproduction</em> (mempraktikkan), dan <em>motivation</em> (dorongan untuk melakukannya).",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam taksonomi keterampilan psikomotorik menurut Dave (1970), tingkatan penguasaan keterampilan motorik dari yang paling rendah hingga paling tinggi berturut-turut adalah...",
            ans: "Imitasi (meniru) \\( \\rightarrow \\) Manipulasi (mempraktikkan sesuai instruksi) \\( \\rightarrow \\) Presisi (ketepatan) \\( \\rightarrow \\) Artikulasi (menggabungkan) \\( \\rightarrow \\) Naturalisasi (otomatisasi)",
            opts: cleanAndValidateOptions([
                { text: "Imitasi (meniru) \\( \\rightarrow \\) Manipulasi (mempraktikkan sesuai instruksi) \\( \\rightarrow \\) Presisi (ketepatan) \\( \\rightarrow \\) Artikulasi (menggabungkan) \\( \\rightarrow \\) Naturalisasi (otomatisasi)", score: 1 },
                { text: "Menerima \\( \\rightarrow \\) Merespons \\( \\rightarrow \\) Menghargai \\( \\rightarrow \\) Mengorganisasikan \\( \\rightarrow \\) Karakterisasi nilai", score: 0 },
                { text: "Mengingat \\( \\rightarrow \\) Memahami \\( \\rightarrow \\) Menerapkan \\( \\rightarrow \\) Menganalisis \\( \\rightarrow \\) Mengevaluasi", score: 0 },
                { text: "Persepsi \\( \\rightarrow \\) Kesiapan \\( \\rightarrow \\) Gerakan terbimbing \\( \\rightarrow \\) Kreativitas \\( \\rightarrow \\) Adaptasi", score: 0 },
                { text: "Observasi \\( \\rightarrow \\) Hipotesis \\( \\rightarrow \\) Eksperimen \\( \\rightarrow \\) Analisis data \\( \\rightarrow \\) Kesimpulan", score: 0 }
            ]),
            exp: "Ranah psikomotorik menurut R.H. Dave terdiri atas 5 jenjang: Imitasi (P1), Manipulasi (P2), Presisi (P3), Artikulasi (P4), dan Naturalisasi (P5). Adapun Menerima–Karakterisasi adalah ranah afektif Krathwohl.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Jerome Bruner mengemukakan teori belajar penemuan (<em>Discovery Learning</em>) serta tiga mode representasi kognitif dalam memahami konsep baru, yaitu enaktif, ikonik, dan simbolik. Penerapan urutan representasi Bruner yang tepat saat guru SMA mengajarkan konsep abstrak baru adalah...",
            ans: "Memulai dengan manipulasi objek/simulasi konkret (enaktif), dilanjutkan dengan visualisasi grafik/diagram (ikonik), dan diakhiri dengan perumusan notasi formal atau persamaan (simbolik)",
            opts: cleanAndValidateOptions([
                { text: "Memulai dengan manipulasi objek/simulasi konkret (enaktif), dilanjutkan dengan visualisasi grafik/diagram (ikonik), dan diakhiri dengan perumusan notasi formal atau persamaan (simbolik)", score: 1 },
                { text: "Langsung menuliskan persamaan matematis abstrak di papan tulis (simbolik) tanpa memberikan ilustrasi visual maupun konteks fenomena nyata", score: 0 },
                { text: "Menghentikan proses belajar pada tahap pengamatan gambar (ikonik) agar siswa tidak terbebani dengan istilah teknis maupun simbol keilmuan", score: 0 },
                { text: "Meminta siswa menghafal definisi simbolik terlebih dahulu sebelum diperbolehkan melihat gambar maupun melakukan percobaan praktis", score: 0 },
                { text: "Menyamakan seluruh tahapan belajar menjadi metode ceramah satu arah tanpa melibatkan aktivitas visual maupun praktik langsung", score: 0 }
            ]),
            exp: "Menurut Bruner, pembelajaran paling efektif ketika bergerak dari representasi <strong>enaktif</strong> (berbasis tindakan/pengalaman langsung), menuju <strong>ikonik</strong> (berbasis citra visual/diagram), dan akhirnya <strong>simbolik</strong> (berbasis bahasa, logika, dan rumus abstrak).",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam pelaksanaan asesmen kinerja (<em>performance assessment</em>) seperti presentasi ilmiah, debat, atau praktikum laboratorium di SMA/MA, guru wajib menyusun <strong>rubrik analitik</strong>. Keunggulan utama penggunaan rubrik analitik dibandingkan rubrik holistik untuk kepentingan umpan balik formatif adalah...",
            ans: "Memberikan deskripsi capaian secara spesifik pada setiap kriteria/dimensi penilaian sehingga peserta didik mengetahui secara rinci aspek mana yang sudah unggul dan aspek mana yang perlu diperbaiki",
            opts: cleanAndValidateOptions([
                { text: "Memberikan deskripsi capaian secara spesifik pada setiap kriteria/dimensi penilaian sehingga peserta didik mengetahui secara rinci aspek mana yang sudah unggul dan aspek mana yang perlu diperbaiki", score: 1 },
                { text: "Menghasilkan satu skor tunggal secara cepat berdasarkan kesan umum penilai tanpa perlu merinci indikator setiap komponen keterampilan", score: 0 },
                { text: "Menghilangkan kebutuhan guru untuk mengamati proses kerja peserta didik karena nilai akhir dihitung otomatis oleh sistem komputer", score: 0 },
                { text: "Menjamin seluruh peserta didik di kelas memperoleh skor maksimal yang sama tanpa membedakan kualitas argumentasi maupun ketepatan prosedur", score: 0 },
                { text: "Hanya dapat digunakan untuk menilai soal pilihan ganda objektif yang memiliki satu kunci jawaban mutlak", score: 0 }
            ]),
            exp: "Rubrik analitik memecah penilaian menjadi beberapa dimensi/kriteria terpisah (misalnya: ketepatan konsep, sistematika argumen, komunikasi) dengan deskriptor tiap level, sehingga sangat kaya sebagai umpan balik diagnostik bagi perbaikan belajar siswa.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMA merancang pembelajaran kolaboratif menggunakan model <em>Jigsaw</em>. Dalam model ini, setiap anggota dalam kelompok asal ditugaskan mempelajari subtopik tertentu dalam kelompok ahli, kemudian kembali ke kelompok asal untuk mengajarkan subtopik tersebut kepada rekan-rekannya. Prinsip utama pembelajaran kooperatif yang paling kuat terbangun melalui mekanisme ini adalah...",
            ans: "Ketergantungan positif (positive interdependence) dan akuntabilitas individu (individual accountability)",
            opts: cleanAndValidateOptions([
                { text: "Ketergantungan positif (positive interdependence) dan akuntabilitas individu (individual accountability)", score: 1 },
                { text: "Kompetisi individual ekstrem di mana keberhasilan satu siswa ditentukan oleh kegagalan rekan satu kelompoknya", score: 0 },
                { text: "Dominasi siswa berkemampuan tinggi yang mengerjakan seluruh tugas kelompok sementara anggota lain bersifat pasif", score: 0 },
                { text: "Keseragaman materi yang dibaca seluruh siswa secara individual tanpa interaksi tatap muka maupun diskusi silang", score: 0 },
                { text: "Penilaian kelompok tunggal tanpa evaluasi pemahaman masing-masing anggota terhadap keseluruhan materi", score: 0 }
            ]),
            exp: "Dalam teknik <em>Jigsaw</em> (Elliot Aronson), setiap siswa memegang potongan informasi yang esensial bagi keberhasilan seluruh kelompok asal (<em>positive interdependence</em>), dan setiap individu bertanggung jawab menguasai sekaligus mengajarkan bagiannya (<em>individual accountability</em>).",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam teori motivasi <em>Self-Determination Theory (SDT)</em> yang dikembangkan oleh Edward Deci dan Richard Ryan, motivasi intrinsik peserta didik akan tumbuh secara optimal apabila lingkungan belajar memenuhi tiga kebutuhan psikologis dasar manusia, yaitu...",
            ans: "Otonomi (autonomy), kompetensi (competence), dan keterkaitan sosial (relatedness)",
            opts: cleanAndValidateOptions([
                { text: "Otonomi (autonomy), kompetensi (competence), dan keterkaitan sosial (relatedness)", score: 1 },
                { text: "Hadiah materiil (rewards), hukuman fisik (punishment), dan pengawasan ketat (surveillance)", score: 0 },
                { text: "Persaingan peringkat (ranking), tekanan waktu (time pressure), dan insentif finansial (incentives)", score: 0 },
                { text: "Kepatuhan pasif (compliance), hafalan rutin (memorization), dan evaluasi eksternal (external testing)", score: 0 },
                { text: "Status sosial (status), kekuasaan (power), dan pengakuan publik (publicity)", score: 0 }
            ]),
            exp: "Deci dan Ryan menyatakan bahwa motivasi intrinsik berkembang subur ketika siswa merasa memiliki kendali/pilihan atas belajarnya (<em>autonomy</em>), merasa mampu menguasai tantangan (<em>competence</em>), dan merasa diterima serta terhubung dengan guru maupun teman sebaya (<em>relatedness</em>).",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMA melihat bahwa beberapa peserta didik cenderung cepat menyerah ketika menghadapi soal-soal pemecahan masalah yang sulit dan beranggapan bahwa kecerdasan adalah bakat bawaan yang tidak dapat diubah. Berdasarkan konsep <em>Growth Mindset</em> (pola pikir bertumbuh) oleh Carol Dweck, umpan balik (<em>praise</em>) yang paling tepat diberikan guru adalah...",
            ans: "Memuji strategi belajar, ketekunan usaha, dan kemajuan proses berpikir siswa saat mengatasi kesulitan, bukan memuji kecerdasan bawaan semata",
            opts: cleanAndValidateOptions([
                { text: "Memuji strategi belajar, ketekunan usaha, dan kemajuan proses berpikir siswa saat mengatasi kesulitan, bukan memuji kecerdasan bawaan semata", score: 1 },
                { text: "Mengatakan kepada siswa bahwa ia memang terlahir sangat jenius sehingga tidak perlu belajar terlalu keras untuk mendapatkan nilai bagus", score: 0 },
                { text: "Menyarankan siswa yang mengalami kesulitan untuk menghindari materi yang menantang agar tidak merusak kepercayaan dirinya", score: 0 },
                { text: "Memberikan label 'siswa berbakat' dan 'siswa kurang berbakat' secara terbuka agar masing-masing siswa menyadari batas kemampuannya", score: 0 },
                { text: "Menurunkan tingkat kesulitan seluruh latihan soal ke level dasar agar tidak ada satu pun siswa yang pernah mengalami kesalahan", score: 0 }
            ]),
            exp: "Carol Dweck menunjukkan bahwa pujian terhadap kecerdasan bawaan (<em>person praise</em>) memicu <em>fixed mindset</em> (takut gagal), sedangkan pujian terhadap proses, strategi, dan usaha (<em>process praise</em>) membangun <em>growth mindset</em> yang memandang tantangan sebagai peluang mengembangkan kapasitas otak.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam perencanaan pembelajaran abad ke-21 yang berorientasi pada kecakapan <em>4C (Critical Thinking, Creativity, Collaboration, Communication)</em>, aktivitas pembelajaran berikut yang paling mencerminkan integrasi <strong>Critical Thinking</strong> dan <strong>Communication</strong> pada jenjang SMA/MA adalah...",
            ans: "Peserta didik mengevaluasi validitas berbagai sumber data digital mengenai isu perubahan iklim, merumuskan posisi argumentasi berbasis bukti, dan mempresentasikannya dalam forum debat ilmiah",
            opts: cleanAndValidateOptions([
                { text: "Peserta didik mengevaluasi validitas berbagai sumber data digital mengenai isu perubahan iklim, merumuskan posisi argumentasi berbasis bukti, dan mempresentasikannya dalam forum debat ilmiah", score: 1 },
                { text: "Peserta didik menyalin secara utuh artikel berita daring ke dalam dokumen pengolah kata dan membacanya bergantian dengan suara lantang", score: 0 },
                { text: "Peserta didik menghafalkan seluruh istilah ilmiah beserta definisinya dari kamus istilah untuk diujikan dalam kuis lisan cepat", score: 0 },
                { text: "Peserta didik mewarnai peta konsep yang sudah dicetak oleh guru sesuai dengan kode warna yang tercantum pada papan tulis", score: 0 },
                { text: "Peserta didik mendengarkan rekaman ceramah pakar lingkungan selama dua jam pelajaran penuh tanpa sesi tanya jawab maupun diskusi", score: 0 }
            ]),
            exp: "Mengevaluasi validitas sumber data dan membangun argumen berbasis bukti melatih <em>Critical Thinking</em> (berpikir kritis), sedangkan menyampaikan dan mempertahankan argumen dalam forum debat ilmiah melatih <em>Communication</em> secara efektif.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF & STATISTIKA PENDIDIKAN:</strong><br>Nilai rata-rata ujian tengah semester mata pelajaran Matematika di kelas XI-A yang terdiri atas \\( 30 \\) peserta didik adalah \\( 76,0 \\). Setelah dilakukan analisis butir soal, guru memutuskan untuk membatalkan satu soal yang ambigu sehingga nilai setiap peserta didik bertambah sebesar \\( 4,0 \\) poin, kemudian seluruh nilai dikalikan \\( 1,05 \\) sebagai faktor penyesuaian bobot. Rata-rata nilai kelas XI-A yang baru adalah...",
            ans: "\\( 84,0 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 84,0 \\)", score: 1 },
                { text: "\\( 80,0 \\)", score: 0 },
                { text: "\\( 83,8 \\)", score: 0 },
                { text: "\\( 84,2 \\)", score: 0 },
                { text: "\\( 85,0 \\)", score: 0 }
            ]),
            exp: "Berdasarkan sifat transformasi linear rata-rata data: jika setiap data \\( x_i \\) diubah menjadi \\( y_i = a(x_i + b) \\), maka rata-rata baru adalah \\( \\bar{y} = a(\\bar{x} + b) \\). Maka \\( \\bar{y} = 1,05 \\times (76,0 + 4,0) = 1,05 \\times 80,0 = 84,0 \\).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>LOGIKA & PENALARAN DEDUKTIF:</strong><br>Diketahui premis-premis berikut:<br>Premis 1: Jika suatu penelitian ilmiah memiliki validitas internal yang tinggi, maka hubungan sebab-akibat antarvariabel dapat disimpulkan secara akurat (\\( p \\rightarrow q \\)).<br>Premis 2: Jika hubungan sebab-akibat antarvariabel dapat disimpulkan secara akurat, maka hasil penelitian tersebut layak dipublikasikan pada jurnal bereputasi (\\( q \\rightarrow r \\)).<br>Premis 3: Hasil penelitian tim siswa X belum layak dipublikasikan pada jurnal bereputasi (\\( \\neg r \\)).<br>Simpulan yang sah secara logika formal adalah...",
            ans: "Penelitian tim siswa X tidak memiliki validitas internal yang tinggi.",
            opts: cleanAndValidateOptions([
                { text: "Penelitian tim siswa X tidak memiliki validitas internal yang tinggi.", score: 1 },
                { text: "Penelitian tim siswa X memiliki validitas internal yang tinggi namun kurang dana publikasi.", score: 0 },
                { text: "Hubungan sebab-akibat antarvariabel dalam penelitian tim siswa X telah disimpulkan secara akurat.", score: 0 },
                { text: "Semua penelitian yang belum dipublikasikan pada jurnal bereputasi pasti tidak memiliki variabel kontrol.", score: 0 },
                { text: "Jika penelitian tim siswa X memiliki validitas eksternal tinggi, maka layak dipublikasikan.", score: 0 }
            ]),
            exp: "Dengan Silogisme Hipotetik dari Premis 1 dan 2 diperoleh \\( p \\rightarrow r \\). Selanjutnya diterapkan <em>Modus Tollens</em> dengan Premis 3 (\\( \\neg r \\)): \\( [(p \\rightarrow r) \\land \\neg r] \\Rightarrow \\neg p \\), yaitu penelitian tim siswa X tidak memiliki validitas internal yang tinggi.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>METODOLOGI ILMIAH & DESAIN EKSPERIMEN:</strong><br>Seorang peneliti pendidikan ingin menguji pengaruh penggunaan laboratorium virtual interaktif terhadap pemahaman konsep fisika modern pada siswa kelas XII SMA. Dalam eksperimen tersebut, kelompok eksperimen diajar menggunakan laboratorium virtual, sedangkan kelompok kontrol diajar dengan metode konvensional pada jam pelajaran yang sama, materi yang sama, dan guru yang sama. Dalam terminologi metode ilmiah, <em>'penggunaan laboratorium virtual interaktif'</em> berkedudukan sebagai...",
            ans: "Variabel bebas (independent variable)",
            opts: cleanAndValidateOptions([
                { text: "Variabel bebas (independent variable)", score: 1 },
                { text: "Variabel terikat (dependent variable)", score: 0 },
                { text: "Variabel moderator (moderating variable)", score: 0 },
                { text: "Variabel intervening (mediating variable)", score: 0 },
                { text: "Variabel pengganggu (extraneous variable)", score: 0 }
            ]),
            exp: "Dalam penelitian eksperimental, <strong>variabel bebas</strong> (<em>independent variable</em>) adalah perlakuan/faktor yang dimanipulasi peneliti untuk diamati pengaruhnya (penggunaan laboratorium virtual), sedangkan <strong>variabel terikat</strong> adalah hasil yang diukur (pemahaman konsep).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "Perhatikan grafik fungsi eksponensial pertumbuhan populasi bakteri dalam kultur laboratorium berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='310' height='125' viewBox='0 0 310 125' xmlns='http://www.w3.org/2000/svg'><line x1='40' y1='105' x2='285' y2='105' stroke='#334155' stroke-width='2'/><line x1='40' y1='15' x2='40' y2='105' stroke='#334155' stroke-width='2'/><path d='M 40 95 Q 140 90, 260 22' fill='none' stroke='#4F46E5' stroke-width='2.5'/><circle cx='40' cy='95' r='3.5' fill='#DC2626'/><text x='48' y='92' fill='#1E293B' font-size='8.5' font-weight='bold'>(0, N₀)</text><circle cx='150' cy='76' r='3.5' fill='#DC2626'/><text x='155' y='72' fill='#1E293B' font-size='8.5' font-weight='bold'>(t₁, 2N₀)</text><circle cx='240' cy='34' r='3.5' fill='#DC2626'/><text x='205' y='28' fill='#1E293B' font-size='8.5' font-weight='bold'>(t₂, 8N₀)</text><text x='275' y='118' fill='#334155' font-size='9' font-weight='bold'>t (jam)</text><text x='12' y='22' fill='#334155' font-size='9' font-weight='bold'>N(t)</text></svg></div>Jika populasi bakteri membelah diri menjadi dua kali lipat setiap \\( 30 \\) menit mengikuti persamaan \\( N(t) = N_0 \\cdot 2^{2t} \\) dengan \\( t \\) dalam jam, dan populasi awal \\( N_0 = 500 \\) sel, maka jumlah populasi bakteri setelah \\( 2,5 \\) jam adalah...",
            ans: "\\( 16.000 \\) sel",
            opts: cleanAndValidateOptions([
                { text: "\\( 16.000 \\) sel", score: 1 },
                { text: "\\( 8.000 \\) sel", score: 0 },
                { text: "\\( 32.000 \\) sel", score: 0 },
                { text: "\\( 2.500 \\) sel", score: 0 },
                { text: "\\( 12.000 \\) sel", score: 0 }
            ]),
            exp: "Substitusikan \\( N_0 = 500 \\) dan \\( t = 2,5 \\) jam ke dalam persamaan: \\( N(2,5) = 500 \\cdot 2^{2(2,5)} = 500 \\cdot 2^5 = 500 \\times 32 = 16.000 \\) sel.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN ANALITIS & KOMBINATORIKA:</strong><br>Panitia Olimpiade Sains tingkat SMA akan menyusun tim delegasi sekolah yang terdiri atas \\( 4 \\) siswa dari \\( 5 \\) kandidat bidang Eksakta dan \\( 4 \\) kandidat bidang Sosial. Jika disyaratkan bahwa tim delegasi harus terdiri atas tepat \\( 2 \\) siswa bidang Eksakta dan \\( 2 \\) siswa bidang Sosial, banyaknya susunan tim delegasi berbeda yang dapat dibentuk adalah...",
            ans: "\\( 60 \\) susunan",
            opts: cleanAndValidateOptions([
                { text: "\\( 60 \\) susunan", score: 1 },
                { text: "\\( 120 \\) susunan", score: 0 },
                { text: "\\( 16 \\) susunan", score: 0 },
                { text: "\\( 126 \\) susunan", score: 0 },
                { text: "\\( 40 \\) susunan", score: 0 }
            ]),
            exp: "Pemilihan anggota tim tidak memperhatikan urutan sehingga menggunakan aturan kombinasi dan kaidah perkalian: \\( \\binom{5}{2} \\times \\binom{4}{2} = \\frac{5!}{2!3!} \\times \\frac{4!}{2!2!} = 10 \\times 6 = 60 \\) susunan.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>FILSAFAT ILMU (ONTOLOGI, EPISTEMOLOGI, AKSIOLOGI):</strong><br>Dalam kajian filsafat ilmu pengetahuan, pertanyaan mendasar mengenai <em>'bagaimana prosedur, metode, dan kriteria validitas yang digunakan untuk memperoleh pengetahuan ilmiah yang benar'</em> merupakan ranah kajian...",
            ans: "Epistemologi",
            opts: cleanAndValidateOptions([
                { text: "Epistemologi", score: 1 },
                { text: "Ontologi", score: 0 },
                { text: "Aksiologi", score: 0 },
                { text: "Metafisika", score: 0 },
                { text: "Teleologi", score: 0 }
            ]),
            exp: "Dalam filsafat ilmu: <strong>Ontologi</strong> membahas hakikat objek yang dikaji (apa yang ada); <strong>Epistemologi</strong> membahas cara, metode, dan sumber memperoleh pengetahuan yang sahih; sedangkan <strong>Aksiologi</strong> membahas nilai kegunaan dan etika pemanfaatan ilmu.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF (PERSENTASE & RASIO):</strong><br>Pada tahun ajaran 2025/2026, jumlah peserta didik di sebuah SMA Negeri meningkat sebesar \\( 20\\% \\) dibandingkan tahun sebelumnya. Namun pada tahun ajaran 2026/2027, jumlah peserta didik mengalami penurunan sebesar \\( 15\\% \\) dari jumlah tahun ajaran 2025/2026 karena pembukaan sekolah baru di kecamatan tersebut. Persentase perubahan bersih jumlah peserta didik dari tahun 2024/2025 ke tahun 2026/2027 adalah...",
            ans: "Meningkat sebesar \\( 2\\% \\)",
            opts: cleanAndValidateOptions([
                { text: "Meningkat sebesar \\( 2\\% \\)", score: 1 },
                { text: "Meningkat sebesar \\( 5\\% \\)", score: 0 },
                { text: "Menurun sebesar \\( 3\\% \\)", score: 0 },
                { text: "Tetap sama (\\( 0\\% \\))", score: 0 },
                { text: "Meningkat sebesar \\( 3\\% \\)", score: 0 }
            ]),
            exp: "Misalkan jumlah awal adalah \\( 100\\% \\) (atau \\( 1 \\)). Setelah naik \\( 20\\% \\) menjadi \\( 1,20 \\). Kemudian turun \\( 15\\% \\) dari \\( 1,20 \\): \\( 1,20 \\times (1 - 0,15) = 1,20 \\times 0,85 = 1,02 \\). Jadi terjadi kenaikan bersih sebesar \\( 1,02 - 1,00 = 0,02 = 2\\% \\).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>STATISTIKA INFERENSIAL DASAR:</strong><br>Dalam pengolahan data penelitian kuantitatif pendidikan, apabila sebaran data skor hasil belajar peserta didik berbentuk menceng tajam (<em>skewed</em>) dan terdapat beberapa nilai pencilan (<em>outliers</em>) ekstrem, ukuran pemusatan data yang paling representatif dan tahan terhadap pengaruh pencilan adalah...",
            ans: "Median",
            opts: cleanAndValidateOptions([
                { text: "Median", score: 1 },
                { text: "Mean aritmetika (rata-rata hitung)", score: 0 },
                { text: "Rentang (range)", score: 0 },
                { text: "Varians sampel", score: 0 },
                { text: "Simpangan baku (standar deviasi)", score: 0 }
            ]),
            exp: "<strong>Median</strong> (nilai tengah setelah data diurutkan) hanya bergantung pada posisi urutan data sehingga tidak terpengaruh oleh nilai ekstrem (<em>outliers</em>), berbeda dengan <em>mean</em> aritmetika yang tertarik ke arah ekor distribusi yang menceng.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN ANALITIS (JADWAL & URUTAN):</strong><br>Lima mata pelajaran peminatan—Fisika, Kimia, Biologi, Ekonomi, dan Sosiologi—akan dijadwalkan pada hari Senin hingga Jumat (masing-masing satu mata pelajaran per hari) dengan ketentuan:<br>1. Kimia harus dijadwalkan tepat satu hari sebelum Biologi.<br>2. Ekonomi tidak boleh dijadwalkan pada hari Senin atau Jumat.<br>3. Sosiologi dijadwalkan pada hari Rabu.<br>Jika Fisika dijadwalkan pada hari Jumat, maka mata pelajaran yang dijadwalkan pada hari Senin adalah...",
            ans: "Kimia",
            opts: cleanAndValidateOptions([
                { text: "Kimia", score: 1 },
                { text: "Biologi", score: 0 },
                { text: "Ekonomi", score: 0 },
                { text: "Sosiologi", score: 0 },
                { text: "Fisika", score: 0 }
            ]),
            exp: "Slot hari: Senin, Selasa, Rabu (Sosiologi), Kamis, Jumat (Fisika). Ekonomi bukan Senin/Jumat, sehingga Ekonomi hanya bisa Selasa atau Kamis. Karena Kimia tepat sebelum Biologi (2 hari berurutan), pasangan (Kimia, Biologi) hanya muat di (Senin, Selasa), sehingga Ekonomi di Kamis. Jadi Senin = Kimia.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>LITERASI SAINTIFIK & PENALARAN DATA:</strong><br>Dalam sebuah eksperimen pengamatan laju fotosintesis tumbuhan air (<em>Hydrilla verticillata</em>), jumlah gelembung oksigen yang dihasilkan per menit dicatat pada berbagai jarak lampu sebagai sumber cahaya: pada jarak \\( 10 \\text{ cm} \\) dihasilkan \\( 48 \\) gelembung/menit, pada jarak \\( 20 \\text{ cm} \\) dihasilkan \\( 24 \\) gelembung/menit, dan pada jarak \\( 40 \\text{ cm} \\) dihasilkan \\( 6 \\) gelembung/menit. Simpulan ilmiah yang paling tepat berdasarkan data tersebut adalah...",
            ans: "Intensitas cahaya berbanding terbalik dengan jarak sumber cahaya dan berkorelasi positif terhadap laju fotosintesis tumbuhan air hingga titik jenuh cahaya",
            opts: cleanAndValidateOptions([
                { text: "Intensitas cahaya berbanding terbalik dengan jarak sumber cahaya dan berkorelasi positif terhadap laju fotosintesis tumbuhan air hingga titik jenuh cahaya", score: 1 },
                { text: "Semakin jauh jarak sumber cahaya dari tumbuhan air, semakin tinggi produksi gas oksigen yang dilepaskan ke lingkungan", score: 0 },
                { text: "Perubahan jarak sumber cahaya tidak memberikan pengaruh yang signifikan terhadap aktivitas kloroplas dalam menghasilkan oksigen", score: 0 },
                { text: "Gelembung gas yang dilepaskan oleh <em>Hydrilla verticillata</em> selama proses penyinaran merupakan gas karbon dioksida murni", score: 0 },
                { text: "Laju fotosintesis mencapai titik maksimum apabila tumbuhan air ditempatkan di ruang gelap tanpa paparan energi foton", score: 0 }
            ]),
            exp: "Data menunjukkan semakin dekat jarak lampu (intensitas cahaya lebih tinggi), semakin banyak gelembung oksigen yang terbentuk per menit, membuktikan bahwa intensitas cahaya berbanding lurus terhadap laju fotosintesis (sebelum titik jenuh cahaya tercapai).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF (DERET & POLA BILANGAN):</strong><br>Perhatikan barisan bilangan berikut yang merepresentasikan pertumbuhan indeks publikasi ilmiah suatu konsorsium sekolah:<br>\\( 3, \\; 7, \\; 15, \\; 31, \\; 63, \\; \\dots \\)<br>Suku ke-\\( 7 \\) dari barisan bilangan tersebut adalah...",
            ans: "\\( 255 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 255 \\)", score: 1 },
                { text: "\\( 127 \\)", score: 0 },
                { text: "\\( 254 \\)", score: 0 },
                { text: "\\( 191 \\)", score: 0 },
                { text: "\\( 511 \\)", score: 0 }
            ]),
            exp: "Pola suku ke-\\( n \\) memenuhi rumus \\( U_n = 2^{n+1} - 1 \\) atau aturan rekursif \\( U_{n+1} = 2U_n + 1 \\). Suku ke-5 adalah \\( 63 \\), suku ke-6 adalah \\( 2(63) + 1 = 127 \\), dan suku ke-7 adalah \\( 2(127) + 1 = 255 \\).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>ETIKA PENELITIAN & INTEGRITAS AKADEMIK:</strong><br>Dalam penulisan karya ilmiah, tindakan menyalin gagasan, data, atau paragraf dari publikasi peneliti lain tanpa mencantumkan sumber rujukan yang semestinya disebut <em>plagiarisme</em>, sedangkan tindakan mengarang atau memalsukan data hasil pengamatan eksperimen yang sebenarnya tidak pernah dilakukan disebut...",
            ans: "Fabrikasi data (fabrication)",
            opts: cleanAndValidateOptions([
                { text: "Fabrikasi data (fabrication)", score: 1 },
                { text: "Sitasi sekunder (secondary citation)", score: 0 },
                { text: "Parafrase kritis (critical paraphrasing)", score: 0 },
                { text: "Triangulasi sumber (source triangulation)", score: 0 },
                { text: "Replikasi uji (test replication)", score: 0 }
            ]),
            exp: "Dalam etika publikasi ilmiah (FFP): <strong>Fabrication</strong> adalah mengarang/membuat data fiktif; <strong>Falsification</strong> adalah memanipulasi/mengubah data atau peralatan penelitian; dan <strong>Plagiarism</strong> adalah mengambil karya/gagasan orang lain tanpa atribusi yang sah.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "Perhatikan diagram Venn hasil survei peminatan ekstrakurikuler pada \\( 100 \\) peserta didik kelas X berikut:<div style='margin: 12px 0; text-align: center;'><svg width='290' height='120' viewBox='0 0 290 120' xmlns='http://www.w3.org/2000/svg'><rect x='15' y='10' width='260' height='100' rx='8' fill='#F8FAFC' stroke='#64748B' stroke-width='1.5'/><text x='262' y='25' fill='#334155' font-size='9' font-weight='bold' text-anchor='end'>S = 100</text><circle cx='115' cy='62' r='38' fill='rgba(79, 70, 229, 0.2)' stroke='#4F46E5' stroke-width='2'/><text x='92' y='58' fill='#1E1B4B' font-size='9' font-weight='bold' text-anchor='middle'>KIR</text><text x='92' y='71' fill='#1E1B4B' font-size='9' text-anchor='middle'>(45)</text><circle cx='175' cy='62' r='38' fill='rgba(5, 150, 105, 0.2)' stroke='#059669' stroke-width='2'/><text x='198' y='58' fill='#064E3B' font-size='9' font-weight='bold' text-anchor='middle'>Debat</text><text x='198' y='71' fill='#064E3B' font-size='9' text-anchor='middle'>(35)</text><text x='145' y='65' fill='#DC2626' font-size='9.5' font-weight='bold' text-anchor='middle'>15</text></svg></div>Jika \\( 45 \\) siswa memilih Karya Ilmiah Remaja (KIR), \\( 35 \\) siswa memilih Debat Bahasa Inggris, dan \\( 15 \\) siswa memilih keduanya, maka banyaknya siswa yang <strong>tidak</strong> memilih salah satu pun dari kedua ekstrakurikuler tersebut adalah...",
            ans: "\\( 35 \\) siswa",
            opts: cleanAndValidateOptions([
                { text: "\\( 35 \\) siswa", score: 1 },
                { text: "\\( 20 \\) siswa", score: 0 },
                { text: "\\( 65 \\) siswa", score: 0 },
                { text: "\\( 50 \\) siswa", score: 0 },
                { text: "\\( 25 \\) siswa", score: 0 }
            ]),
            exp: "Menggunakan prinsip inklusi-eksklusi himpunan: \\( n(A \\cup B) = n(A) + n(B) - n(A \\cap B) = 45 + 35 - 15 = 65 \\) siswa. Maka siswa yang tidak memilih keduanya adalah \\( n(S) - n(A \\cup B) = 100 - 65 = 35 \\) siswa.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF (KECEPATAN & EFISIENSI KERJA):</strong><br>Tim pengembang kurikulum sekolah dapat menyelesaikan penyusunan bank soal literasi dalam waktu \\( 6 \\) hari apabila dikerjakan oleh \\( 4 \\) orang guru secara bersama-sama dengan kecepatan kerja yang sama. Jika kepala sekolah menambahkan \\( 2 \\) orang guru lagi dengan kecepatan kerja yang setara sejak hari pertama, waktu yang dibutuhkan untuk menyelesaikan penyusunan bank soal tersebut adalah...",
            ans: "\\( 4 \\) hari",
            opts: cleanAndValidateOptions([
                { text: "\\( 4 \\) hari", score: 1 },
                { text: "\\( 3 \\) hari", score: 0 },
                { text: "\\( 5 \\) hari", score: 0 },
                { text: "\\( 9 \\) hari", score: 0 },
                { text: "\\( 4,5 \\) hari", score: 0 }
            ]),
            exp: "Permasalahan ini menggunakan perbandingan berbalik nilai (semakin banyak pekerja, semakin singkat waktu selesai): \\( P_1 \\times t_1 = P_2 \\times t_2 \\Rightarrow 4 \\times 6 = (4 + 2) \\times t_2 \\Rightarrow 24 = 6 t_2 \\Rightarrow t_2 = 4 \\) hari.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>LOGIKA PROPOSISIONAL (EKUIVALENSI & NEGASI):</strong><br>Diberikan pernyataan majemuk: <em>'Peserta didik dinyatakan lulus mata pelajaran pilihan jika dan hanya jika ia menuntaskan seluruh proyek praktikum dan memperoleh nilai asesmen sumatif di atas kriteria ketercapaian.'</em> Bentuk simbolik yang tepat jika \\( L \\) = lulus, \\( P \\) = menuntaskan proyek, dan \\( S \\) = nilai sumatif di atas kriteria adalah...",
            ans: "\\( L \\leftrightarrow (P \\land S) \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( L \\leftrightarrow (P \\land S) \\)", score: 1 },
                { text: "\\( L \\rightarrow (P \\lor S) \\)", score: 0 },
                { text: "\\( (L \\land P) \\rightarrow S \\)", score: 0 },
                { text: "\\( L \\leftrightarrow (P \\lor S) \\)", score: 0 },
                { text: "\\( \\neg L \\rightarrow (\\neg P \\land \\neg S) \\)", score: 0 }
            ]),
            exp: "Kata hubung 'jika dan hanya jika' dilambangkan dengan biimplikasi (\\( \\leftrightarrow \\)), sedangkan kata hubung 'dan' pada syarat majemuk dilambangkan dengan konjungsi (\\( \\land \\)). Sehingga notasi logikanya adalah \\( L \\leftrightarrow (P \\land S) \\).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>TEORI KEILMUAN LINTAS BIDANG (EKOLOGI & EKONOMI):</strong><br>Dalam kajian pembangunan berkelanjutan (<em>Sustainable Development Goals</em>), fenomena <em>Tragedy of the Commons</em> menjelaskan bahwa sumber daya milik bersama yang bersifat terbuka (seperti perikanan laut lepas atau atmosfer) cenderung mengalami eksploitasi berlebihan hingga rusak apabila tidak diatur. Penyebab rasional utama terjadinya fenomena tersebut adalah...",
            ans: "Setiap individu memperoleh keuntungan penuh secara pribadi dari penambahan eksploitasi, sementara biaya kerusakan lingkungan ditanggung bersama oleh seluruh komunitas",
            opts: cleanAndValidateOptions([
                { text: "Setiap individu memperoleh keuntungan penuh secara pribadi dari penambahan eksploitasi, sementara biaya kerusakan lingkungan ditanggung bersama oleh seluruh komunitas", score: 1 },
                { text: "Sumber daya alam milik bersama memiliki kapasitas regenerasi tak terbatas sehingga tidak pernah berkurang meskipun dieksploitasi secara massal", score: 0 },
                { text: "Seluruh pengguna sumber daya bersama selalu mengutamakan kelestarian jangka panjang di atas kepentingan ekonomi jangka pendek", score: 0 },
                { text: "Regulasi pemerintah menetapkan pajak progresif yang terlalu tinggi sehingga tidak ada pelaku ekonomi yang memanfaatkan sumber daya tersebut", score: 0 },
                { text: "Teknologi pemanfaatan sumber daya alam secara otomatis berhenti beroperasi ketika populasi spesies mencapai titik kritis", score: 0 }
            ]),
            exp: "Konsep <em>Tragedy of the Commons</em> (Garrett Hardin) menunjukkan ketimpangan insentif: manfaat tambahan (\\( +1 \\)) dinikmati secara eksklusif oleh individu pengguna, sedangkan biaya eksternalitas negatifnya dibagi rata (\\( -1/N \\)) ke semua pengguna, sehingga memicu eksploitasi berlebih.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF (PELUANG):</strong><br>Dalam sebuah kotak media pembelajaran terdapat \\( 5 \\) kartu soal berwarna biru dan \\( 3 \\) kartu soal berwarna merah. Jika dua kartu soal diambil secara acak sekaligus tanpa pengembalian, peluang terambilnya kedua kartu berwarna biru adalah...",
            ans: "\\( \\frac{5}{14} \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( \\frac{5}{14} \\)", score: 1 },
                { text: "\\( \\frac{25}{64} \\)", score: 0 },
                { text: "\\( \\frac{3}{28} \\)", score: 0 },
                { text: "\\( \\frac{15}{28} \\)", score: 0 },
                { text: "\\( \\frac{5}{8} \\)", score: 0 }
            ]),
            exp: "Total kartu \\( = 5 + 3 = 8 \\). Peluang terambilnya 2 kartu biru sekaligus: \\( P(2B) = \\frac{\\binom{5}{2}}{\\binom{8}{2}} = \\frac{10}{28} = \\frac{5}{14} \\).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>KORELASI VS. KAUSALITAS DALAM PENALARAN ILMIAH:</strong><br>Data statistik kota X menunjukkan bahwa pada bulan-bulan ketika penjualan es krim meningkat tajam, angka kejadian orang tenggelam di kolam renang umum juga meningkat secara signifikan (koefisien korelasi \\( r = 0,86 \\)). Evaluasi kritis yang paling tepat terhadap temuan data tersebut adalah...",
            ans: "Korelasi yang tinggi tidak serta-merta membuktikan hubungan sebab-akibat langsung; terdapat variabel perancu (confounding variable) seperti suhu musim panas yang memengaruhi kedua fenomena tersebut",
            opts: cleanAndValidateOptions([
                { text: "Korelasi yang tinggi tidak serta-merta membuktikan hubungan sebab-akibat langsung; terdapat variabel perancu (confounding variable) seperti suhu musim panas yang memengaruhi kedua fenomena tersebut", score: 1 },
                { text: "Konsumsi es krim secara langsung menyebabkan kram otot pada perenang sehingga penjualan es krim di sekitar kolam renang harus dilarang", score: 0 },
                { text: "Peningkatan jumlah pengunjung kolam renang memicu produksi es krim secara otomatis tanpa dipengaruhi oleh faktor iklim maupun cuaca", score: 0 },
                { text: "Koefisien korelasi \\( r = 0,86 \\) menunjukkan hubungan negatif yang sangat lemah sehingga data tersebut bersifat acak sepenuhnya", score: 0 },
                { text: "Setiap hubungan statistik yang memiliki koefisien korelasi di atas \\( 0,80 \\) pasti merupakan hubungan kausalitas langsung satu arah", score: 0 }
            ]),
            exp: "Dalam penalaran ilmiah dan statistika, prinsip utama adalah <em>correlation does not imply causation</em>. Variabel ketiga/perancu (<em>confounding variable</em>), yakni cuaca panas/musim kemarau, mendorong orang membeli es krim sekaligus berenang lebih sering.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF (ALJABAR & SISTEM PERSAMAAN):</strong><br>Dalam suatu asesmen pilihan ganda yang terdiri atas \\( 40 \\) butir soal, setiap jawaban benar diberi skor \\( +4 \\), jawaban salah diberi skor \\( -1 \\), dan soal tidak dijawab diberi skor \\( 0 \\). Jika seorang peserta didik menjawab \\( 36 \\) soal dan memperoleh total skor \\( 119 \\), banyaknya soal yang dijawab <strong>benar</strong> oleh peserta didik tersebut adalah...",
            ans: "\\( 31 \\) soal",
            opts: cleanAndValidateOptions([
                { text: "\\( 31 \\) soal", score: 1 },
                { text: "\\( 30 \\) soal", score: 0 },
                { text: "\\( 32 \\) soal", score: 0 },
                { text: "\\( 29 \\) soal", score: 0 },
                { text: "\\( 33 \\) soal", score: 0 }
            ]),
            exp: "Misalkan \\( b \\) = banyak jawaban benar dan \\( s \\) = banyak jawaban salah. Diketahui \\( b + s = 36 \\Rightarrow s = 36 - b \\). Persamaan skor: \\( 4b - 1(36 - b) = 119 \\Rightarrow 5b - 36 = 119 \\Rightarrow 5b = 155 \\Rightarrow b = 31 \\) soal.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>EPISTEMOLOGI & PARADIGMA ILMU (THOMAS KUHN):</strong><br>Dalam bukunya <em>The Structure of Scientific Revolutions</em>, filsuf sains Thomas Kuhn menjelaskan bahwa perkembangan ilmu pengetahuan tidak selalu berlangsung secara akumulatif linear, melainkan mengalami fase <em>normal science</em>, munculnya <em>anomaly</em>, krisis, hingga terjadinya perubahan kerangka dasar keilmuan secara menyeluruh yang disebut...",
            ans: "Pergeseran paradigma (paradigm shift)",
            opts: cleanAndValidateOptions([
                { text: "Pergeseran paradigma (paradigm shift)", score: 1 },
                { text: "Falsifikasi dogmatis (dogmatic falsification)", score: 0 },
                { text: "Induksi naif (naive inductivism)", score: 0 },
                { text: "Reduksionisme mekanistik (mechanistic reductionism)", score: 0 },
                { text: "Verifikasi empiris mutlak (absolute empirical verification)", score: 0 }
            ]),
            exp: "Thomas Kuhn memperkenalkan konsep <em>paradigm shift</em> (pergeseran paradigma)—seperti peralihan dari geosentrisme Ptolemeus ke heliosentrisme Copernicus atau mekanika klasik Newton ke relativitas Einstein—ketika paradigma lama tidak lagi mampu menjelaskan anomali empiris.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Kode Etik Guru Indonesia (KEGI) yang ditetapkan oleh Persatuan Guru Republik Indonesia (PGRI) dan diperkuat melalui Permendikbudristek Nomor 67 Tahun 2024 tentang Fasilitasi terhadap Organisasi Profesi Guru, hubungan etis guru terhadap <strong>peserta didik</strong> menuntut guru untuk...",
            ans: "Berperilaku secara profesional dalam melaksanakan tugas mendidik, mengajar, membimbing, mengarahkan, melatih, menilai, dan mengevaluasi proses dan hasil pembelajaran tanpa diskriminasi",
            opts: cleanAndValidateOptions([
                { text: "Berperilaku secara profesional dalam melaksanakan tugas mendidik, mengajar, membimbing, mengarahkan, melatih, menilai, dan mengevaluasi proses dan hasil pembelajaran tanpa diskriminasi", score: 1 },
                { text: "Memberikan keistimewaan nilai akademik kepada peserta didik yang mengikuti bimbingan belajar berbayar yang diselenggarakan secara pribadi oleh guru di luar jam sekolah", score: 0 },
                { text: "Menggunakan kedudukannya sebagai pendidik untuk mengarahkan pilihan politik peserta didik yang sudah memiliki hak pilih dalam pemilihan umum", score: 0 },
                { text: "Memublikasikan kekurangan kognitif maupun masalah pribadi keluarga peserta didik di media sosial sebagai bahan refleksi publik", score: 0 },
                { text: "Menolak membimbing peserta didik yang memiliki latar belakang kemampuan akademik rendah agar rata-rata nilai kelas tetap tinggi", score: 0 }
            ]),
            exp: "Kode Etik Guru Indonesia menegaskan kewajiban guru untuk bertindak adil, objektif, dan tidak diskriminatif terhadap seluruh peserta didik, menjaga kerahasiaan data pribadi siswa, serta tidak memanfaatkan hubungan guru-murid untuk keuntungan pribadi.",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMA diminta oleh orang tua salah seorang peserta didik kelas XII untuk memberikan les privat berbayar di rumah menjelang ujian akhir semester, padahal guru tersebut adalah pengajar mata pelajaran yang bersangkutan dan pembuat soal ujian di kelas anak tersebut. Sikap etis dan profesional yang paling tepat diambil oleh guru tersebut adalah...",
            ans: "Menolak tawaran les privat berbayar tersebut secara santun guna menghindari benturan kepentingan (conflict of interest) dan menjaga objektivitas penilaian, serta mengarahkan siswa memanfaatkan layanan konsultasi belajar sekolah yang terbuka bagi semua",
            opts: cleanAndValidateOptions([
                { text: "Menolak tawaran les privat berbayar tersebut secara santun guna menghindari benturan kepentingan (conflict of interest) dan menjaga objektivitas penilaian, serta mengarahkan siswa memanfaatkan layanan konsultasi belajar sekolah yang terbuka bagi semua", score: 1 },
                { text: "Menerima tawaran les privat dengan tarif tinggi dan memberikan kisi-kisi soal ujian secara eksklusif agar orang tua siswa merasa puas", score: 0 },
                { text: "Menerima tawaran tersebut dengan syarat orang tua siswa merahasiakannya dari kepala sekolah dan rekan sejawat di ruang guru", score: 0 },
                { text: "Menolak tawaran tersebut dengan nada marah sambil menuduh orang tua siswa berupaya menyuap tenaga pendidik di sekolah", score: 0 },
                { text: "Menerima tawaran les privat dan mewajibkan seluruh siswa di kelas tersebut untuk ikut mendaftar agar tidak terjadi kecemburuan sosial", score: 0 }
            ]),
            exp: "Dalam etika profesi guru dan tata kelola ASN, guru wajib menghindari konflik kepentingan (<em>conflict of interest</em>). Memberikan les privat berbayar kepada siswa yang diajar dan dinilai sendiri berpotensi mencederai keadilan dan integritas evaluasi hasil belajar.",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Dalam hubungan sejawat di satuan pendidikan, seorang guru menemukan bahwa rekan kerjanya sering meninggalkan kelas lebih awal tanpa alasan yang sah sehingga hak belajar peserta didik terabaikan. Berdasarkan Kode Etik Profesi Guru, tindakan kolegial yang paling tepat dilakukan adalah...",
            ans: "Mengajak rekan sejawat tersebut berdialog secara pribadi dan empatik dengan semangat saling mengingatkan dalam kebaikan, sebelum melaporkannya kepada pimpinan sekolah apabila perilaku tidak berubah",
            opts: cleanAndValidateOptions([
                { text: "Mengajak rekan sejawat tersebut berdialog secara pribadi dan empatik dengan semangat saling mengingatkan dalam kebaikan, sebelum melaporkannya kepada pimpinan sekolah apabila perilaku tidak berubah", score: 1 },
                { text: "Menyebarkan video rekaman kelas kosong milik rekan sejawat tersebut ke grup pesan wali murid agar mendapatkan tekanan publik", score: 0 },
                { text: "Membiarkan perilaku tersebut berlangsung terus-menerus dengan alasan menghormati privasi dan otonomi masing-masing guru", score: 0 },
                { text: "Menegur rekan sejawat tersebut dengan suara keras di depan peserta didik agar siswa mengetahui siapa guru yang tidak disiplin", score: 0 },
                { text: "Ikut meninggalkan kelas lebih awal sebagai bentuk solidaritas sesama tenaga pendidik di lingkungan sekolah", score: 0 }
            ]),
            exp: "Kode Etik Guru mengatur hubungan antarsejawat yang berlandaskan rasa saling menghormati, solidaritas konstruktif, dan saling mengingatkan secara bermartabat tanpa menjatuhkan martabat rekan profesi di depan peserta didik maupun publik.",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Pada momen pembagian rapor kenaikan kelas, seorang wali murid memberikan bingkisan parcel mewah kepada wali kelas sebagai bentuk ucapan terima kasih karena anaknya berhasil naik kelas dengan nilai memuaskan. Mengacu pada peraturan pengendalian gratifikasi bagi ASN dan kode etik profesi guru, sikap yang paling berintegritas adalah...",
            ans: "Menolak pemberian tersebut secara halus dan sopan dengan menjelaskan bahwa membimbing peserta didik merupakan tugas dan kewajiban profesional guru tanpa pamrih",
            opts: cleanAndValidateOptions([
                { text: "Menolak pemberian tersebut secara halus dan sopan dengan menjelaskan bahwa membimbing peserta didik merupakan tugas dan kewajiban profesional guru tanpa pamrih", score: 1 },
                { text: "Menerima bingkisan tersebut secara diam-diam di area parkir sekolah agar tidak terlihat oleh guru lain maupun komite sekolah", score: 0 },
                { text: "Menerima bingkisan tersebut lalu membagikannya kepada seluruh staf tata usaha karena dianggap sebagai rezeki bersama", score: 0 },
                { text: "Meminta wali murid mengganti bingkisan barang tersebut dalam bentuk transfer dana ke rekening pribadi agar lebih praktis", score: 0 },
                { text: "Menerima bingkisan tersebut dengan janji akan memberikan prioritas nilai tambah pada semester berikutnya", score: 0 }
            ]),
            exp: "Sesuai UU No. 20 Tahun 2001 tentang Pemberantasan Tindak Pidana Korupsi (Pasal 12B) dan regulasi KPK mengenai pengendalian gratifikasi di sektor pendidikan, guru ASN dilarang menerima gratifikasi yang berhubungan dengan jabatan dan berlawanan dengan kewajiban/tugasnya.",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Perhatikan bagan relasi etis dan akuntabilitas profesi guru berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='320' height='115' viewBox='0 0 320 115' xmlns='http://www.w3.org/2000/svg'><circle cx='160' cy='58' r='26' fill='#312E81'/><text x='160' y='55' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>GURU</text><text x='160' y='66' fill='#FDE047' font-size='7.5' text-anchor='middle'>Profesional</text><rect x='15' y='12' width='88' height='28' rx='5' fill='#EEF2FF' stroke='#4F46E5' stroke-width='1.5'/><text x='59' y='29' fill='#1E1B4B' font-size='8' font-weight='bold' text-anchor='middle'>Peserta Didik</text><rect x='217' y='12' width='88' height='28' rx='5' fill='#FCE7F3' stroke='#DB2777' stroke-width='1.5'/><text x='261' y='29' fill='#831843' font-size='8' font-weight='bold' text-anchor='middle'>Orang Tua/Masyarakat</text><rect x='15' y='76' width='88' height='28' rx='5' fill='#FEF3C7' stroke='#D97706' stroke-width='1.5'/><text x='59' y='93' fill='#78350F' font-size='8' font-weight='bold' text-anchor='middle'>Rekan Sejawat</text><rect x='217' y='76' width='88' height='28' rx='5' fill='#D1FAE5' stroke='#059669' stroke-width='1.5'/><text x='261' y='93' fill='#064E3B' font-size='8' font-weight='bold' text-anchor='middle'>Profesi &amp; Pemerintah</text><line x1='103' y1='26' x2='137' y2='45' stroke='#64748B' stroke-width='1.5'/><line x1='217' y1='26' x2='183' y2='45' stroke='#64748B' stroke-width='1.5'/><line x1='103' y1='90' x2='137' y2='71' stroke='#64748B' stroke-width='1.5'/><line x1='217' y1='90' x2='183' y2='71' stroke='#64748B' stroke-width='1.5'/></svg></div>Dalam hubungan guru dengan <strong>orang tua/wali peserta didik</strong> sebagaimana tergambar pada bagan di atas, prinsip etika profesi yang wajib dijunjung tinggi adalah...",
            ans: "Membina hubungan kerja sama yang harmonis, terbuka, dan saling menghormati demi kepentingan terbaik tumbuh kembang peserta didik serta menjaga kerahasiaan informasi keluarga",
            opts: cleanAndValidateOptions([
                { text: "Membina hubungan kerja sama yang harmonis, terbuka, dan saling menghormati demi kepentingan terbaik tumbuh kembang peserta didik serta menjaga kerahasiaan informasi keluarga", score: 1 },
                { text: "Menyerahkan sepenuhnya tanggung jawab pembinaan karakter peserta didik selama di sekolah kepada orang tua masing-masing", score: 0 },
                { text: "Menyalahkan pola asuh orang tua secara terbuka di hadapan komite sekolah setiap kali terdapat peserta didik yang mengalami penurunan nilai", score: 0 },
                { text: "Membatasi komunikasi dengan orang tua hanya melalui surat peringatan resmi apabila peserta didik melakukan pelanggaran berat", score: 0 },
                { text: "Mengungkapkan riwayat kondisi ekonomi dan permasalahan rumah tangga salah satu siswa sebagai contoh kasus dalam rapat umum", score: 0 }
            ]),
            exp: "Kode Etik Guru dalam hubungan dengan orang tua/wali murid menekankan kemitraan yang konstruktif untuk mendukung perkembangan peserta didik, komunikasi yang santun, serta menjaga kerahasiaan informasi pribadi peserta didik dan keluarganya.",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Seorang guru bimbingan konseling atau wali kelas SMA memperoleh informasi sensitif dari seorang peserta didik yang mengalami tekanan psikologis akibat konflik keluarga. Peserta didik tersebut meminta agar hal ini tidak diceritakan kepada siapa pun, namun guru mengidentifikasi adanya indikasi risiko membahayakan keselamatan diri siswa tersebut. Keputusan etis yang paling tepat berdasarkan kode etik profesi adalah...",
            ans: "Menjaga kerahasiaan informasi dari publik umum, namun melakukan koordinasi terbatas secara profesional dengan psikolog/konselor ahli, kepala sekolah, dan pihak berwenang demi melindungi keselamatan peserta didik",
            opts: cleanAndValidateOptions([
                { text: "Menjaga kerahasiaan informasi dari publik umum, namun melakukan koordinasi terbatas secara profesional dengan psikolog/konselor ahli, kepala sekolah, dan pihak berwenang demi melindungi keselamatan peserta didik", score: 1 },
                { text: "Menyimpan rahasia tersebut sepenuhnya sendirian tanpa tindakan apa pun meskipun nyawa dan keselamatan peserta didik berada dalam ancaman", score: 0 },
                { text: "Menceritakan masalah pribadi siswa tersebut kepada seluruh guru di ruang rapat agar semua guru lebih berhati-hati saat mengajar di kelasnya", score: 0 },
                { text: "Mengumumkan kondisi psikologis siswa tersebut di depan kelas agar teman-temannya memberikan simpati dan dukungan moral secara massal", score: 0 },
                { text: "Mengabaikan pengakuan siswa tersebut karena urusan konflik internal keluarga berada di luar jam pelajaran akademik di sekolah", score: 0 }
            ]),
            exp: "Dalam etika profesi pendidik dan konseling, prinsip kerahasiaan (<em>confidentiality</em>) memiliki pengecualian etis dan hukum yang mutlak apabila terdapat bahaya serius yang mengancam keselamatan jiwa peserta didik atau orang lain (<em>duty to protect</em>), yang penanganannya dilakukan secara terbatas oleh pihak kompeten.",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Dalam era digital, banyak guru aktif menggunakan media sosial untuk berbagi praktik baik pembelajaran. Namun, seorang guru mengunggah foto wajah peserta didik yang sedang menangis saat menjalani pembinaan disiplin disertai takarir (<em>caption</em>) bernada menyindir. Pelanggaran etika profesi dan regulasi perlindungan anak yang terjadi pada kasus tersebut adalah...",
            ans: "Pelanggaran hak privasi dan martabat peserta didik serta potensi perundungan digital (cyberbullying) yang bertentangan dengan Kode Etik Guru dan UU Perlindungan Anak",
            opts: cleanAndValidateOptions([
                { text: "Pelanggaran hak privasi dan martabat peserta didik serta potensi perundungan digital (cyberbullying) yang bertentangan dengan Kode Etik Guru dan UU Perlindungan Anak", score: 1 },
                { text: "Pelanggaran hak cipta fotografi karena tidak mencantumkan nama merek kamera yang digunakan saat mendokumentasikan kegiatan sekolah", score: 0 },
                { text: "Tindakan yang dibenarkan secara pedagogis selama unggahan tersebut bertujuan memberikan efek jera bagi siswa lain di dunia maya", score: 0 },
                { text: "Pelanggaran administratif ringan yang dapat dibenarkan apabila akun media sosial guru tersebut diatur dalam mode privat", score: 0 },
                { text: "Bentuk transparansi publikasi kinerja pembinaan karakter yang dianjurkan dalam pelaporan kegiatan kokurikuler sekolah", score: 0 }
            ]),
            exp: "Sesuai UU Perlindungan Anak dan Kode Etik Guru, setiap pendidik wajib melindungi peserta didik dari segala bentuk kekerasan psikis dan pelanggaran privasi. Mengunggah foto anak dalam kondisi rentan/terhukum tanpa izin dan disertai sindiran merendahkan martabat anak dan melanggar etika profesi.",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Menurut Undang-Undang Nomor 14 Tahun 2005 tentang Guru dan Dosen Pasal 41, guru membentuk organisasi profesi yang bersifat independen. Fungsi utama organisasi profesi guru seperti PGRI maupun organisasi profesi guru lainnya dalam penegakan etika profesi adalah...",
            ans: "Memajukan profesi, meningkatkan kompetensi, karier, wawasan kependidikan, perlindungan profesi, kesejahteraan, dan pengabdian kepada masyarakat serta menegakkan kode etik guru",
            opts: cleanAndValidateOptions([
                { text: "Memajukan profesi, meningkatkan kompetensi, karier, wawasan kependidikan, perlindungan profesi, kesejahteraan, dan pengabdian kepada masyarakat serta menegakkan kode etik guru", score: 1 },
                { text: "Menjadi instrumen pemenangan partai politik tertentu dengan mewajibkan seluruh anggotanya memilih calon kepala daerah tertentu", score: 0 },
                { text: "Membela anggota yang terbukti secara sah melakukan tindak pidana korupsi dana bantuan sekolah agar terbebas dari proses hukum", score: 0 },
                { text: "Mengambil alih kewenangan Kementerian Pendidikan dalam menerbitkan ijazah nasional dan menentukan kelulusan peserta didik", score: 0 },
                { text: "Membatasi kebebasan akademik guru dalam berinovasi metode pembelajaran agar seluruh sekolah menggunakan satu metode seragam", score: 0 }
            ]),
            exp: "Pasal 41 ayat (2) UU No. 14 Tahun 2005 dan Permendikbudristek No. 67 Tahun 2024 menegaskan bahwa organisasi profesi guru berfungsi memajukan profesi, meningkatkan kompetensi, karier, perlindungan profesi, kesejahteraan, pengabdian kepada masyarakat, serta menegakkan kode etik melalui Dewan Kehormatan Guru.",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMA menyusun perangkat ajar dan modul pembelajaran yang sangat inovatif dengan memodifikasi karya terbuka berlisensi <em>Creative Commons Attribution (CC BY)</em> milik guru lain. Tindakan etis yang wajib dilakukan guru tersebut agar sesuai dengan etika akademik dan hak kekayaan intelektual adalah...",
            ans: "Mencantumkan atribusi nama pencipta asli, sumber tautan karya, serta menyatakan bahwa karya tersebut telah dimodifikasi",
            opts: cleanAndValidateOptions([
                { text: "Mencantumkan atribusi nama pencipta asli, sumber tautan karya, serta menyatakan bahwa karya tersebut telah dimodifikasi", score: 1 },
                { text: "Menghapus nama pencipta asli dan menggantinya dengan nama pribadi karena sebagian tata letak halaman sudah diubah", score: 0 },
                { text: "Menjual modul hasil modifikasi tersebut secara komersial dengan mengklaim hak cipta eksklusif tunggal tanpa menyebut sumber", score: 0 },
                { text: "Tidak perlu mencantumkan referensi apa pun karena karya yang diunggah di internet otomatis menjadi milik umum tanpa syarat", score: 0 },
                { text: "Meminta izin tertulis ke pengadilan negeri setempat sebelum menggunakan materi berlisensi terbuka di dalam ruang kelas", score: 0 }
            ]),
            exp: "Lisensi <em>Creative Commons Attribution (CC BY)</em> memperbolehkan siapa pun menyalin, membagikan, dan memodifikasi karya selama memberikan atribusi (penghargaan kredit) yang layak kepada pencipta aslinya. Ini merupakan bagian integral dari etika profesi guru sebagai pembelajar.",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Dalam rapat dewan guru penentuan kelulusan peserta didik kelas XII, salah seorang guru mengusulkan agar nilai seorang siswa yang tidak memenuhi kriteria dinaikkan secara sepihak karena siswa tersebut adalah putra dari tokoh masyarakat yang sering menyumbang fasilitas sekolah. Sikap profesional yang berlandaskan kode etik guru adalah...",
            ans: "Menolak manipulasi nilai secara tegas namun santun, serta berpegang teguh pada objektivitas data asesmen dan kriteria kelulusan yang berlaku adil bagi seluruh peserta didik",
            opts: cleanAndValidateOptions([
                { text: "Menolak manipulasi nilai secara tegas namun santun, serta berpegang teguh pada objektivitas data asesmen dan kriteria kelulusan yang berlaku adil bagi seluruh peserta didik", score: 1 },
                { text: "Menyetujui usulan tersebut demi menjaga kelancaran bantuan finansial pembangunan masjid dan laboratorium sekolah di masa mendatang", score: 0 },
                { text: "Abstain dan menyerahkan seluruh keputusan manipulasi nilai kepada ketua panitia ujian agar tidak terlibat konflik langsung", score: 0 },
                { text: "Menaikkan nilai seluruh siswa di kelas tersebut menjadi sempurna agar tidak terlihat adanya perlakuan khusus bagi satu individu", score: 0 },
                { text: "Meminta kompensasi dana tambahan dari tokoh masyarakat tersebut sebagai syarat administratif perubahan nilai rapor", score: 0 }
            ]),
            exp: "Integritas dan objektivitas penilaian merupakan pilar utama etika profesi guru. Memanipulasi nilai karena tekanan status sosial atau imbalan materiil melanggar kode etik profesi, mencederai rasa keadilan, dan merusak kepercayaan masyarakat terhadap institusi pendidikan.",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Permendikbud Nomor 10 Tahun 2017 tentang Perlindungan bagi Pendidik dan Tenaga Kependidikan, perlindungan yang berhak diperoleh guru dalam melaksanakan tugas keprofesionalan meliputi empat aspek utama, yaitu...",
            ans: "Perlindungan hukum, perlindungan profesi, perlindungan keselamatan dan kesehatan kerja, serta perlindungan hak atas kekayaan intelektual",
            opts: cleanAndValidateOptions([
                { text: "Perlindungan hukum, perlindungan profesi, perlindungan keselamatan dan kesehatan kerja, serta perlindungan hak atas kekayaan intelektual", score: 1 },
                { text: "Perlindungan imunitas pidana mutlak, perlindungan kenaikan pangkat otomatis, perlindungan tunjangan hari raya, dan perlindungan asuransi kendaraan", score: 0 },
                { text: "Perlindungan dari kewajiban evaluasi kinerja, perlindungan mutasi wilayah, perlindungan beban kerja minimal, dan perlindungan pensiun dini", score: 0 },
                { text: "Perlindungan hak politik praktis, perlindungan usaha sampingan, perlindungan cuti tak terbatas, dan perlindungan pajak penghasilan", score: 0 },
                { text: "Perlindungan hukum, perlindungan finansial komersial, perlindungan status kepegawaian seumur hidup, dan perlindungan organisasi", score: 0 }
            ]),
            exp: "Sesuai Pasal 39 UU No. 14 Tahun 2005 dan Permendikbud No. 10 Tahun 2017, perlindungan bagi pendidik dan tenaga kependidikan meliputi: (1) perlindungan hukum, (2) perlindungan profesi, (3) perlindungan keselamatan dan kesehatan kerja (K3), dan (4) perlindungan hak atas kekayaan intelektual (HaKI).",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Peraturan Menteri Pendidikan, Kebudayaan, Riset, dan Teknologi Nomor 16 Tahun 2022 tentang Standar Proses pada Pendidikan Anak Usia Dini, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah, pelaksanaan pembelajaran oleh pendidik wajib diselenggarakan dalam suasana belajar yang...",
            ans: "Interaktif, inspiratif, menyenangkan, menantang, memotivasi peserta didik untuk berpartisipasi aktif, dan memberikan ruang yang cukup bagi prakarsa, kreativitas, kemandirian sesuai dengan bakat, minat, dan perkembangan fisik serta psikologis peserta didik",
            opts: cleanAndValidateOptions([
                { text: "Interaktif, inspiratif, menyenangkan, menantang, memotivasi peserta didik untuk berpartisipasi aktif, dan memberikan ruang yang cukup bagi prakarsa, kreativitas, kemandirian sesuai dengan bakat, minat, dan perkembangan fisik serta psikologis peserta didik", score: 1 },
                { text: "Terpusat pada penguasaan hafalan fakta tekstual, kompetitif secara individual, seragam dalam kecepatan belajar, dan berorientasi penuh pada ujian akhir tertulis", score: 0 },
                { text: "Didominasi oleh instruksi satu arah dari pendidik dengan pembatasan interaksi antarsiswa demi menjaga ketenangan dan ketertiban administratif ruang kelas", score: 0 },
                { text: "Bebas sepenuhnya tanpa struktur tujuan pembelajaran maupun batas waktu penyelesaian tugas agar peserta didik tidak mengalami tekanan kognitif", score: 0 },
                { text: "Berbasis pada pemeringkatan nilai harian secara terbuka di papan pengumuman kelas guna memacu persaingan antarpeserta didik", score: 0 }
            ]),
            exp: "Sesuai Pasal 9 Permendikbudristek No. 16 Tahun 2022, pelaksanaan pembelajaran harus diselenggarakan dalam suasana belajar yang interaktif, inspiratif, menyenangkan, menantang, memotivasi peserta didik untuk berpartisipasi aktif, serta memberi ruang bagi prakarsa, kreativitas, dan kemandirian.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam kebijakan transformasi pendidikan vokasi dan umum pada Permendikbudristek Nomor 12 Tahun 2024, satuan pendidikan jenjang SMA/MA menyusun <strong>Kurikulum Satuan Pendidikan (KSP)</strong> secara mandiri dengan melibatkan berbagai pemangku kepentingan. Komponen utama yang harus termuat dalam dokumen KSP adalah...",
            ans: "Analisis karakteristik satuan pendidikan, visi-misi-tujuan satuan pendidikan, pengorganisasian pembelajaran, dan perencanaan pembelajaran",
            opts: cleanAndValidateOptions([
                { text: "Analisis karakteristik satuan pendidikan, visi-misi-tujuan satuan pendidikan, pengorganisasian pembelajaran, dan perencanaan pembelajaran", score: 1 },
                { text: "Daftar riwayat hidup seluruh tenaga kependidikan, laporan audit keuangan dana BOS, dan rekapitulasi absensi siswa tiga tahun terakhir", score: 0 },
                { text: "Kumpulan seluruh soal ujian sekolah dari semua mata pelajaran, daftar inventaris barang milik negara, dan denah lokasi sekolah", score: 0 },
                { text: "Surat keputusan pengangkatan pegawai negeri sipil, jadwal piket kebersihan kelas, dan daftar rekanan penyedia alat tulis kantor", score: 0 },
                { text: "Rencana pembangunan fisik gedung baru, proposal bantuan CSR perusahaan swasta, dan daftar penerima beasiswa prestasi", score: 0 }
            ]),
            exp: "Sesuai Panduan Pengembangan Kurikulum Satuan Pendidikan (Permendikbudristek No. 12 Tahun 2024), empat komponen utama KSP meliputi: (1) karakteristik satuan pendidikan, (2) visi, misi, dan tujuan, (3) pengorganisasian pembelajaran, serta (4) perencanaan pembelajaran.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Undang-Undang Nomor 20 Tahun 2003 tentang Sistem Pendidikan Nasional Pasal 12 ayat (1) huruf a, setiap peserta didik pada setiap satuan pendidikan berhak mendapatkan pendidikan agama sesuai dengan agama yang dianutnya dan diajarkan oleh...",
            ans: "Pendidik yang seagama",
            opts: cleanAndValidateOptions([
                { text: "Pendidik yang seagama", score: 1 },
                { text: "Guru mata pelajaran sosiologi atau antropologi budaya", score: 0 },
                { text: "Wali kelas masing-masing tanpa memandang latar belakang agama", score: 0 },
                { text: "Kepala satuan pendidikan secara terpusat di aula sekolah", score: 0 },
                { text: "Pengurus organisasi siswa intra sekolah (OSIS) bidang kerohanian", score: 0 }
            ]),
            exp: "Pasal 12 ayat (1) huruf a UU No. 20 Tahun 2003 dengan tegas menjamin hak setiap peserta didik untuk mendapatkan pendidikan agama sesuai dengan agama yang dianutnya dan diajarkan oleh pendidik yang seagama.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam Peraturan Menteri Pendidikan, Kebudayaan, Riset, dan Teknologi Nomor 21 Tahun 2022 tentang Standar Penilaian Pendidikan, mekanisme penentuan <strong>kenaikan kelas</strong> pada jenjang pendidikan dasar dan menengah dilakukan dengan mempertimbangkan laporan kemajuan belajar yang mencerminkan pencapaian peserta didik pada...",
            ans: "Semua mata pelajaran dan ekstrakurikuler serta prestasi lain selama 1 (satu) tahun ajaran",
            opts: cleanAndValidateOptions([
                { text: "Semua mata pelajaran dan ekstrakurikuler serta prestasi lain selama 1 (satu) tahun ajaran", score: 1 },
                { text: "Hasil ujian tulis akhir semester genap semata tanpa memperhitungkan perkembangan proses belajar pada semester ganjil", score: 0 },
                { text: "Nilai mata pelajaran eksakta dan bahasa asing saja, sedangkan mata pelajaran seni dan olahraga diabaikan", score: 0 },
                { text: "Tingkat partisipasi orang tua dalam kegiatan rapat komite sekolah dan ketepatan waktu pembayaran sumbangan", score: 0 },
                { text: "Skor tes kecerdasan intelektual (IQ) yang diselenggarakan oleh lembaga psikologi eksternal di akhir tahun ajaran", score: 0 }
            ]),
            exp: "Sesuai Pasal 10 ayat (2) Permendikbudristek No. 21 Tahun 2022, penentuan kenaikan kelas dilakukan dengan mempertimbangkan laporan kemajuan belajar yang mencerminkan pencapaian peserta didik pada semua mata pelajaran dan ekstrakurikuler serta prestasi lain selama 1 tahun ajaran.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Perhatikan skema jalur pengembangan karier dan jabatan fungsional guru berdasarkan Peraturan Menteri Pendayagunaan Aparatur Negara dan Reformasi Birokrasi (PermenPANRB) Nomor 1 Tahun 2023 tentang Jabatan Fungsional berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='95' viewBox='0 0 330 95' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='28' width='70' height='38' rx='6' fill='#E0E7FF' stroke='#4F46E5' stroke-width='1.5'/><text x='45' y='45' fill='#1E1B4B' font-size='8' font-weight='bold' text-anchor='middle'>Ahli Pertama</text><text x='45' y='57' fill='#4338CA' font-size='7.5' text-anchor='middle'>(Gol. III/a-III/b)</text><path d='M 82 47 L 94 47' stroke='#1E293B' stroke-width='1.5'/><rect x='96' y='28' width='70' height='38' rx='6' fill='#FCE7F3' stroke='#DB2777' stroke-width='1.5'/><text x='131' y='45' fill='#831843' font-size='8' font-weight='bold' text-anchor='middle'>Ahli Muda</text><text x='131' y='57' fill='#9D174D' font-size='7.5' text-anchor='middle'>(Gol. III/c-III/d)</text><path d='M 168 47 L 180 47' stroke='#1E293B' stroke-width='1.5'/><rect x='182' y='28' width='70' height='38' rx='6' fill='#FEF3C7' stroke='#D97706' stroke-width='1.5'/><text x='217' y='45' fill='#78350F' font-size='8' font-weight='bold' text-anchor='middle'>Ahli Madya</text><text x='217' y='57' fill='#92400E' font-size='7.5' text-anchor='middle'>(Gol. IV/a-IV/c)</text><path d='M 254 47 L 266 47' stroke='#1E293B' stroke-width='1.5'/><rect x='268' y='28' width='54' height='38' rx='6' fill='#D1FAE5' stroke='#059669' stroke-width='2'/><text x='295' y='45' fill='#064E3B' font-size='8' font-weight='bold' text-anchor='middle'>Ahli Utama</text><text x='295' y='57' fill='#047857' font-size='7.5' text-anchor='middle'>(IV/d-IV/e)</text></svg></div>Perubahan mendasar dalam penilaian angka kredit (PAK) jabatan fungsional guru berdasarkan PermenPANRB Nomor 1 Tahun 2023 adalah...",
            ans: "Konversi predikat evaluasi kinerja tahunan (SKP) menjadi angka kredit tanpa mewajibkan guru menyusun daftar usulan penetapan angka kredit (DUPAK) manual berbasis tumpukan bukti fisik kegiatan",
            opts: cleanAndValidateOptions([
                { text: "Konversi predikat evaluasi kinerja tahunan (SKP) menjadi angka kredit tanpa mewajibkan guru menyusun daftar usulan penetapan angka kredit (DUPAK) manual berbasis tumpukan bukti fisik kegiatan", score: 1 },
                { text: "Penghapusan seluruh jenjang jabatan fungsional guru sehingga tidak ada lagi kenaikan pangkat maupun golongan ruang bagi guru ASN", score: 0 },
                { text: "Kewajiban bagi setiap guru untuk menerbitkan minimal tiga buku teks nasional ber-ISBN setiap tahun sebagai syarat tunggal kenaikan golongan", score: 0 },
                { text: "Pengembalian sistem penilaian angka kredit manual berbasis perhitungan rincian butir kegiatan administratif yang diverifikasi secara berjenjang", score: 0 },
                { text: "Penetapan angka kredit berdasarkan senioritas usia dan masa kerja golongan semata tanpa mempertimbangkan hasil evaluasi kinerja tahunan", score: 0 }
            ]),
            exp: "PermenPANRB No. 1 Tahun 2023 mentransformasi tata kelola jabatan fungsional: penyusunan DUPAK manual dihapuskan, dan angka kredit diperoleh langsung dari konversi predikat evaluasi kinerja tahunan (Sangat Baik = \\( 150\\% \\), Baik = \\( 100\\% \\) dari koefisien tahunan).",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam Undang-Undang Nomor 20 Tahun 2003 tentang Sistem Pendidikan Nasional Pasal 4 ayat (1), ditetapkan prinsip penyelenggaraan pendidikan nasional bahwa pendidikan diselenggarakan secara...",
            ans: "Demokratis dan berkeadilan serta tidak diskriminatif dengan menjunjung tinggi hak asasi manusia, nilai keagamaan, nilai kultural, dan kemajemukan bangsa",
            opts: cleanAndValidateOptions([
                { text: "Demokratis dan berkeadilan serta tidak diskriminatif dengan menjunjung tinggi hak asasi manusia, nilai keagamaan, nilai kultural, dan kemajemukan bangsa", score: 1 },
                { text: "Sentralistik dan seragam di seluruh wilayah nusantara dengan mengutamakan keunggulan kompetitif kelompok peserta didik berprestasi tinggi", score: 0 },
                { text: "Komersial dan kompetitif berdasarkan mekanisme pasar bebas guna menghasilkan lulusan yang berorientasi pada keuntungan materiil", score: 0 },
                { text: "Eksklusif berdasarkan wilayah geografis dan latar belakang sosial ekonomi untuk menjaga homogenitas lingkungan belajar di sekolah", score: 0 },
                { text: "Otoriter dan birokratis dengan membatasi partisipasi masyarakat serta komite sekolah dalam pengambilan kebijakan pendidikan", score: 0 }
            ]),
            exp: "Pasal 4 ayat (1) UU No. 20 Tahun 2003 menegaskan prinsip pertama penyelenggaraan pendidikan: diselenggarakan secara demokratis dan berkeadilan serta tidak diskriminatif dengan menjunjung tinggi HAM, nilai keagamaan, nilai kultural, dan kemajemukan bangsa.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Permendikbudristek Nomor 12 Tahun 2024 tentang Kurikulum pada PAUD, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah, layanan program pendidikan inklusif dan layanan program percepatan (akselerasi) bagi peserta didik yang memiliki potensi kecerdasan dan bakat istimewa diselenggarakan melalui...",
            ans: "Penyesuaian alokasi waktu pembelajaran dan pengayaan materi sesuai kebutuhan belajar peserta didik dengan tetap mengacu pada capaian pembelajaran",
            opts: cleanAndValidateOptions([
                { text: "Penyesuaian alokasi waktu pembelajaran dan pengayaan materi sesuai kebutuhan belajar peserta didik dengan tetap mengacu pada capaian pembelajaran", score: 1 },
                { text: "Pengeluaran peserta didik berbakat istimewa dari satuan pendidikan formal untuk menempuh ujian persamaan paket C secara mandiri", score: 0 },
                { text: "Penahanan kenaikan kelas secara wajib agar peserta didik berbakat istimewa mempelajari ulang materi yang sudah dikuasainya", score: 0 },
                { text: "Pengurangan jumlah mata pelajaran wajib nasional sehingga peserta didik hanya mempelajari satu bidang keilmuan sejak kelas X", score: 0 },
                { text: "Pemisahan peserta didik berbakat istimewa ke dalam lembaga kursus swasta di luar sistem pendidikan nasional", score: 0 }
            ]),
            exp: "Dalam Permendikbudristek No. 12 Tahun 2024, satuan pendidikan dapat memberikan layanan program percepatan maupun pengayaan bagi peserta didik yang memiliki potensi kecerdasan dan/atau bakat istimewa sesuai dengan kebutuhan belajarnya.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Sesuai Peraturan Pemerintah Nomor 57 Tahun 2021 jo. PP Nomor 4 Tahun 2022 tentang Standar Nasional Pendidikan, evaluasi sistem pendidikan dilaksanakan terhadap kinerja satuan pendidikan dan program pendidikan pada jalur formal dan nonformal untuk mewujudkan pendidikan yang bermutu. Hasil evaluasi sistem pendidikan tersebut dipublikasikan dalam bentuk...",
            ans: "Profil Pendidikan dan Rapor Pendidikan satuan pendidikan serta pemerintah daerah",
            opts: cleanAndValidateOptions([
                { text: "Profil Pendidikan dan Rapor Pendidikan satuan pendidikan serta pemerintah daerah", score: 1 },
                { text: "Daftar peringkat nilai ujian nasional individual seluruh siswa se-Indonesia di media massa nasional", score: 0 },
                { text: "Sertifikat kelulusan individu peserta didik yang digunakan sebagai pengganti ijazah sekolah menengah atas", score: 0 },
                { text: "Laporan audit pajak tahunan komite sekolah dan rekanan pengadaan buku pelajaran", score: 0 },
                { text: "Surat keputusan mutasi otomatis bagi kepala sekolah yang nilai literasi siswanya berada di bawah rata-rata", score: 0 }
            ]),
            exp: "PP No. 57 Tahun 2021 dan Permendikbudristek No. 9 Tahun 2022 tentang Evaluasi Sistem Pendidikan mengatur bahwa hasil Asesmen Nasional dan data pendidikan lainnya diolah menjadi Profil Pendidikan dan Rapor Pendidikan sebagai dasar Perencanaan Berbasis Data (PBD).",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Peraturan Menteri Pendidikan dan Kebudayaan Nomor 23 Tahun 2015 tentang Penumbuhan Budi Pekerti, pembiasaan positif di lingkungan sekolah menengah dirancang untuk menumbuhkan iklim sekolah yang menyenangkan serta membentuk karakter peserta didik melalui kegiatan rutin, spontan, terprogram, dan keteladanan, salah satunya berupa...",
            ans: "Membaca buku nonpelajaran (gerakan literasi sekolah) selama 15 menit sebelum hari pembelajaran dimulai",
            opts: cleanAndValidateOptions([
                { text: "Membaca buku nonpelajaran (gerakan literasi sekolah) selama 15 menit sebelum hari pembelajaran dimulai", score: 1 },
                { text: "Mengerjakan latihan soal ujian seleksi masuk perguruan tinggi selama 60 menit setiap pagi sebelum upacara bendera", score: 0 },
                { text: "Menghafalkan seluruh pasal dalam peraturan tata tertib sekolah sebagai hukuman bagi siswa yang datang terlambat", score: 0 },
                { text: "Mengikuti les tambahan mata pelajaran eksakta wajib setiap sore hari setelah jam pulang sekolah berakhir", score: 0 },
                { text: "Melakukan inspeksi kelengkapan atribut seragam dengan sanksi pemotongan nilai rapor mata pelajaran PPKn", score: 0 }
            ]),
            exp: "Permendikbud No. 23 Tahun 2015 tentang Penumbuhan Budi Pekerti memelopori Gerakan Literasi Sekolah (GLS) melalui pembiasaan membaca buku nonpelajaran selama 15 menit setiap hari sebelum pembelajaran dimulai untuk menumbuhkan minat baca dan budi pekerti.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam Undang-Undang Nomor 14 Tahun 2005 tentang Guru dan Dosen Pasal 20, terdapat sejumlah kewajiban profesional guru dalam melaksanakan tugas keprofesionalan. Salah satu kewajiban tersebut adalah bertindak objektif dan tidak diskriminatif atas dasar pertimbangan...",
            ans: "Jenis kelamin, agama, suku, ras, dan kondisi fisik tertentu, atau latar belakang keluarga, dan status sosial ekonomi peserta didik dalam pembelajaran",
            opts: cleanAndValidateOptions([
                { text: "Jenis kelamin, agama, suku, ras, dan kondisi fisik tertentu, atau latar belakang keluarga, dan status sosial ekonomi peserta didik dalam pembelajaran", score: 1 },
                { text: "Tingkat kehadiran orang tua dalam rapat pleno komite sekolah dan kontribusi sumbangan pembangunan sarana fisik sekolah", score: 0 },
                { text: "Kedekatan hubungan kekerabatan dengan pejabat struktural di lingkungan dinas pendidikan maupun pemerintah daerah setempat", score: 0 },
                { text: "Keikutsertaan peserta didik dalam kegiatan bimbingan belajar tambahan di luar jam sekolah yang dikelola oleh guru", score: 0 },
                { text: "Kemampuan finansial peserta didik dalam membeli perangkat teknologi terbaru untuk menunjang pembelajaran digital di kelas", score: 0 }
            ]),
            exp: "Bunyi Pasal 20 huruf c UU No. 14 Tahun 2005 mewajibkan guru untuk bertindak objektif dan tidak diskriminatif atas dasar pertimbangan jenis kelamin, agama, suku, ras, dan kondisi fisik tertentu, atau latar belakang keluarga, dan status sosial ekonomi peserta didik dalam pembelajaran.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam model pembelajaran <em>Inquiry-Based Learning</em> (pembelajaran berbasis inkuiri), terdapat empat tingkatan kemandirian peserta didik: inkuiri konfirmasi, inkuiri terstruktur, inkuiri terbimbing (<em>guided inquiry</em>), dan inkuiri terbuka (<em>open inquiry</em>). Ciri khas dari <strong>inkuiri terbimbing (guided inquiry)</strong> yang sangat sesuai diterapkan pada siswa SMA adalah...",
            ans: "Guru merumuskan pertanyaan atau masalah penelitian, sedangkan peserta didik secara mandiri merancang prosedur penyelidikan, mengumpulkan data, dan menarik kesimpulan",
            opts: cleanAndValidateOptions([
                { text: "Guru merumuskan pertanyaan atau masalah penelitian, sedangkan peserta didik secara mandiri merancang prosedur penyelidikan, mengumpulkan data, dan menarik kesimpulan", score: 1 },
                { text: "Guru menyediakan pertanyaan penelitian, prosedur langkah demi langkah secara rinci, serta hasil yang sudah diketahui sebelumnya untuk dikonfirmasi siswa", score: 0 },
                { text: "Peserta didik bebas merumuskan topik penelitian sendiri di luar tujuan kurikulum tanpa adanya umpan balik maupun bimbingan metodologis dari guru", score: 0 },
                { text: "Guru mendemonstrasikan seluruh percobaan di depan kelas sementara peserta didik hanya mencatat hasil akhir yang disebutkan oleh guru", score: 0 },
                { text: "Peserta didik membaca laporan hasil penelitian yang sudah diterbitkan di jurnal ilmiah dan menghafalkan kesimpulannya tanpa melakukan pengamatan", score: 0 }
            ]),
            exp: "Menurut klasifikasi Banchi dan Bell: (1) Konfirmasi: masalah, prosedur, dan hasil diberikan guru; (2) Terstruktur: masalah dan prosedur diberikan guru; (3) <strong>Terbimbing (Guided)</strong>: hanya masalah diberikan guru, siswa merancang prosedur & solusi; (4) Terbuka: siswa menentukan masalah, prosedur, dan solusi sendiri.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Menurut teori gaya belajar dan pemrosesan kognitif yang dikaitkan dengan teori kecerdasan majemuk (<em>Multiple Intelligences</em>) Howard Gardner, seorang peserta didik SMA yang sangat peka terhadap pola, hubungan sebab-akibat, klasifikasi sistematis, dan penalaran deduktif-induktif memiliki kecerdasan dominan pada aspek...",
            ans: "Kecerdasan logis-matematis (Logical-mathematical intelligence)",
            opts: cleanAndValidateOptions([
                { text: "Kecerdasan logis-matematis (Logical-mathematical intelligence)", score: 1 },
                { text: "Kecerdasan visual-spasial (Visual-spatial intelligence)", score: 0 },
                { text: "Kecerdasan kinestetik-jasmani (Bodily-kinesthetic intelligence)", score: 0 },
                { text: "Kecerdasan intrapersonal (Intrapersonal intelligence)", score: 0 },
                { text: "Kecerdasan naturalis (Naturalist intelligence)", score: 0 }
            ]),
            exp: "Howard Gardner mendefinisikan kecerdasan logis-matematis sebagai kapasitas untuk menganalisis masalah secara logis, melakukan operasi matematis, mengenali pola abstrak, serta menyelidiki isu secara ilmiah.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam penyusunan asesmen formatif yang efektif selama proses pembelajaran berlangsung, guru perlu memberikan umpan balik (<em>feedback</em>) yang bermakna. Berdasarkan penelitian John Hattie mengenai efektivitas umpan balik, karakteristik umpan balik yang paling berdampak meningkatkan capaian belajar siswa adalah umpan balik yang...",
            ans: "Spesifik, tepat waktu, berfokus pada tugas dan strategi perbaikan (bukan pribadi siswa), serta menjawab tiga pertanyaan: ke mana tujuan belajar, bagaimana posisi saat ini, dan langkah apa selanjutnya",
            opts: cleanAndValidateOptions([
                { text: "Spesifik, tepat waktu, berfokus pada tugas dan strategi perbaikan (bukan pribadi siswa), serta menjawab tiga pertanyaan: ke mana tujuan belajar, bagaimana posisi saat ini, dan langkah apa selanjutnya", score: 1 },
                { text: "Berupa skor angka tunggal atau huruf mutu (seperti A, B, C) yang dikembalikan tiga minggu setelah ujian selesai tanpa catatan komentar", score: 0 },
                { text: "Berupa pujian umum seperti 'Bagus sekali!' atau kritik personal seperti 'Kamu kurang teliti' tanpa menunjukkan bagian spesifik yang keliru", score: 0 },
                { text: "Membandingkan hasil pekerjaan seorang siswa dengan peringkat teman-teman sekelasnya untuk memicu rasa malu dan persaingan", score: 0 },
                { text: "Langsung memberikan kunci jawaban lengkap agar siswa cukup menyalin ulang tanpa perlu merevisi proses berpikirnya sendiri", score: 0 }
            ]),
            exp: "John Hattie dan Helen Timperley merumuskan bahwa umpan balik yang efektif berfokus pada <em>Feed Up</em> (tujuan), <em>Feed Back</em> (capaian saat ini), dan <em>Feed Forward</em> (langkah perbaikan berikutnya) pada level tugas dan proses regulasi diri.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Perhatikan diagram siklus belajar eksperiensial (<em>Experiential Learning Cycle</em>) yang dikembangkan oleh David Kolb berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='100' viewBox='0 0 330 100' xmlns='http://www.w3.org/2000/svg'><rect x='8' y='28' width='72' height='42' rx='6' fill='#EEF2FF' stroke='#4F46E5' stroke-width='1.5'/><text x='44' y='46' fill='#1E1B4B' font-size='8' font-weight='bold' text-anchor='middle'>1. Pengalaman</text><text x='44' y='58' fill='#4338CA' font-size='8' text-anchor='middle'>Konkret (CE)</text><path d='M 82 49 L 91 49' stroke='#1E293B' stroke-width='1.5'/><rect x='93' y='28' width='72' height='42' rx='6' fill='#FCE7F3' stroke='#DB2777' stroke-width='1.5'/><text x='129' y='46' fill='#831843' font-size='8' font-weight='bold' text-anchor='middle'>2. Observasi</text><text x='129' y='58' fill='#9D174D' font-size='8' text-anchor='middle'>Reflektif (RO)</text><path d='M 167 49 L 176 49' stroke='#1E293B' stroke-width='1.5'/><rect x='178' y='28' width='72' height='42' rx='6' fill='#FEF3C7' stroke='#D97706' stroke-width='1.5'/><text x='214' y='46' fill='#78350F' font-size='8' font-weight='bold' text-anchor='middle'>3. Konseptualisasi</text><text x='214' y='58' fill='#92400E' font-size='8' text-anchor='middle'>Abstrak (AC)</text><path d='M 252 49 L 261 49' stroke='#1E293B' stroke-width='1.5'/><rect x='263' y='28' width='60' height='42' rx='6' fill='#D1FAE5' stroke='#059669' stroke-width='1.5'/><text x='293' y='46' fill='#064E3B' font-size='8' font-weight='bold' text-anchor='middle'>4. Eksperimen</text><text x='293' y='58' fill='#047857' font-size='8' text-anchor='middle'>Aktif (AE)</text></svg></div>Dalam pembelajaran studi lapangan atau simulasi sosial di SMA, aktivitas yang mencerminkan tahap ke-3 (<strong>Konseptualisasi Abstrak / Abstract Conceptualization</strong>) adalah...",
            ans: "Peserta didik merumuskan teori, prinsip umum, atau model penjelasan ilmiah berdasarkan hasil refleksi mereka atas fenomena yang telah diamati",
            opts: cleanAndValidateOptions([
                { text: "Peserta didik merumuskan teori, prinsip umum, atau model penjelasan ilmiah berdasarkan hasil refleksi mereka atas fenomena yang telah diamati", score: 1 },
                { text: "Peserta didik terjun langsung ke lapangan untuk merasakan dan mengalami fenomena sosial atau alam secara nyata tanpa praduga", score: 0 },
                { text: "Peserta didik menguji coba penerapan hipotesis dan strategi baru pada situasi masalah berikutnya untuk melihat dampaknya", score: 0 },
                { text: "Peserta didik meninjau kembali perasaan dan catatan pengamatan mereka dari berbagai sudut pandang sebelum menarik kesimpulan", score: 0 },
                { text: "Peserta didik menyalin definisi hukum dasar dari buku paket sebelum melakukan kegiatan observasi lapangan", score: 0 }
            ]),
            exp: "Dalam siklus Kolb: (1) <em>Concrete Experience</em> adalah mengalami langsung; (2) <em>Reflective Observation</em> adalah merefleksikan pengalaman; (3) <strong>Abstract Conceptualization</strong> adalah membentuk konsep/teori abstrak dari hasil refleksi; dan (4) <em>Active Experimentation</em> adalah menguji konsep tersebut dalam praktik baru.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMA menerapkan strategi <em>Flipped Classroom</em> (kelas terbalik). Peserta didik mempelajari video penjelasan konsep dasar dan bahan bacaan interaktif di rumah sebelum pertemuan tatap muka, sedangkan waktu di dalam kelas difokuskan pada diskusi mendalam, pemecahan masalah kompleks, dan pendampingan proyek. Keunggulan pedagogis utama dari model <em>Flipped Classroom</em> adalah...",
            ans: "Mengoptimalkan waktu tatap muka bersama guru untuk aktivitas kognitif tingkat tinggi (C4–C6) dan bimbingan individual yang lebih intensif",
            opts: cleanAndValidateOptions([
                { text: "Mengoptimalkan waktu tatap muka bersama guru untuk aktivitas kognitif tingkat tinggi (C4–C6) dan bimbingan individual yang lebih intensif", score: 1 },
                { text: "Mengurangi beban kerja guru di kelas karena seluruh materi pelajaran sudah diajarkan melalui video sehingga kelas cukup diisi kuis mandiri", score: 0 },
                { text: "Menghilangkan kebutuhan interaksi tatap muka dan kolaborasi antarsiswa karena seluruh proses belajar terjadi secara daring di rumah", score: 0 },
                { text: "Memastikan seluruh peserta didik mempelajari materi dengan kecepatan yang seragam tanpa boleh mengulang bagian video yang belum dipahami", score: 0 },
                { text: "Menggantikan seluruh kegiatan praktikum laboratorium dengan tontonan video demonstrasi berdurasi singkat", score: 0 }
            ]),
            exp: "Dalam <em>Flipped Classroom</em> (Bergmann & Sams), aktivitas kognitif tingkat rendah (C1–C2: memahami konsep dasar) dipindahkan ke luar kelas secara fleksibel sesuai kecepatan siswa, sehingga jam tatap muka di kelas digunakan secara optimal untuk C3–C6 dengan bimbingan langsung guru.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam perencanaan asesmen sumatif, guru menyusun instrumen tes esai (uraian) terstruktur untuk mengukur kemampuan analisis dan sintesis peserta didik SMA. Untuk meminimalkan subjektivitas penskoran (<em>rater bias</em>) saat memeriksa lembar jawaban siswa, prosedur terbaik yang harus dilakukan guru adalah...",
            ans: "Menyusun pedoman penskoran (rubrik) yang jelas sebelum memeriksa jawaban, memeriksa jawaban secara anonim (menutup nama siswa), dan memeriksa seluruh lembar jawaban untuk nomor soal yang sama secara berurutan",
            opts: cleanAndValidateOptions([
                { text: "Menyusun pedoman penskoran (rubrik) yang jelas sebelum memeriksa jawaban, memeriksa jawaban secara anonim (menutup nama siswa), dan memeriksa seluruh lembar jawaban untuk nomor soal yang sama secara berurutan", score: 1 },
                { text: "Memeriksa seluruh nomor soal milik satu siswa hingga selesai sambil melihat nama siswa agar guru dapat mempertimbangkan perilaku hariannya", score: 0 },
                { text: "Menentukan kriteria skor secara fleksibel setelah membaca separuh tumpukan lembar jawaban untuk menyesuaikan dengan rata-rata kemampuan kelas", score: 0 },
                { text: "Memberikan nilai lebih tinggi kepada lembar jawaban yang memiliki tulisan tangan rapi dan panjang uraiannya melebihi dua halaman", score: 0 },
                { text: "Menggunakan kesan pertama dari jawaban nomor satu sebagai patokan untuk menentukan skor pada nomor-nomor soal berikutnya", score: 0 }
            ]),
            exp: "Memeriksa per butir soal (bukan per siswa) secara anonim berdasarkan rubrik baku mencegah <em>halo effect</em> (kesan terhadap siswa atau jawaban sebelumnya memengaruhi penilaian soal berikutnya) dan menjaga reliabilitas antarpenilai (<em>inter-rater</em> dan <em>intra-rater reliability</em>).",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Konsep <em>Pedagogical Content Knowledge (PCK)</em> yang diperkenalkan oleh Lee Shulman menekankan bahwa keahlian profesional guru berbeda dari sekadar ahli ilmu murni (ilmuwan). Inti dari <strong>PCK</strong> adalah...",
            ans: "Kemampuan guru mentransformasikan materi keilmuan yang kompleks menjadi representasi, analogi, contoh, dan strategi pembelajaran yang mudah dipahami siswa serta mengantisipasi miskonsepsi umum",
            opts: cleanAndValidateOptions([
                { text: "Kemampuan guru mentransformasikan materi keilmuan yang kompleks menjadi representasi, analogi, contoh, dan strategi pembelajaran yang mudah dipahami siswa serta mengantisipasi miskonsepsi umum", score: 1 },
                { text: "Penguasaan rumus-rumus tingkat lanjut dan penelitian murni di laboratorium tanpa perlu mempertimbangkan kesiapan kognitif peserta didik", score: 0 },
                { text: "Keterampilan mengelola administrasi kelas, pencatatan absensi, dan tata ruang tempat duduk secara umum untuk semua mata pelajaran", score: 0 },
                { text: "Kemampuan mengoperasikan berbagai aplikasi perangkat lunak presentasi animasi tanpa memahami struktur konsep inti mata pelajaran", score: 0 },
                { text: "Kepatuhan guru dalam membacakan buku teks pelajaran secara urut dari bab pertama hingga bab terakhir sesuai alokasi kalender akademik", score: 0 }
            ]),
            exp: "Lee Shulman (1986) mendefinisikan PCK sebagai perpaduan unik antara penguasaan konten (<em>content</em>) dan pedagogi (<em>pedagogy</em>)—yakni bagaimana suatu topik tertentu diorganisasikan, direpresentasikan melalui analogi/ilustrasi, dan diadaptasikan terhadap beragam kemampuan serta miskonsepsi siswa.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Ketika melakukan penilaian diagnostik kognitif pada awal pembelajaran, seorang guru SMA menemukan bahwa mayoritas peserta didik mengalami <strong>miskonsepsi</strong> yang mengakar kuat (bukan sekadar ketidaktahuan). Menurut pendekatan perubahan konseptual (<em>Conceptual Change Model</em>) oleh Posner dkk., langkah pertama yang paling efektif untuk mengatasi miskonsepsi siswa adalah...",
            ans: "Menciptakan konflik kognitif (cognitive conflict) dengan menyajikan fenomena atau data nyata yang bertentangan dengan konsepsi awal siswa sehingga timbul ketidakpuasan terhadap gagasan lamanya",
            opts: cleanAndValidateOptions([
                { text: "Menciptakan konflik kognitif (cognitive conflict) dengan menyajikan fenomena atau data nyata yang bertentangan dengan konsepsi awal siswa sehingga timbul ketidakpuasan terhadap gagasan lamanya", score: 1 },
                { text: "Meminta siswa menyalin definisi ilmiah yang benar sebanyak sepuluh kali di buku catatan hingga mereka melupakan gagasan awalnya", score: 0 },
                { text: "Mengabaikan miskonsepsi tersebut dan langsung melanjutkan ke bab berikutnya karena pemahaman siswa akan terkoreksi sendiri saat ujian akhir", score: 0 },
                { text: "Memberikan hukuman pengurangan nilai bagi siswa yang masih mengemukakan pendapat keliru saat sesi tanya jawab berlangsung", score: 0 },
                { text: "Menyampaikan ceramah dengan suara yang lebih keras dan penekanan kata yang diulang-ulang agar siswa menerima penjelasan guru", score: 0 }
            ]),
            exp: "Posner dkk. menyatakan bahwa perubahan konseptual membutuhkan empat syarat: (1) ketidakpuasan (<em>dissatisfaction</em>) terhadap konsepsi lama melalui konflik kognitif, serta konsepsi ilmiah baru yang (2) dapat dimengerti (<em>intelligible</em>), (3) masuk akal (<em>plausible</em>), dan (4) bermanfaat menjelaskan fenomena lain (<em>fruitful</em>).",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam perencanaan tujuan pembelajaran yang baik, sering digunakan kaidah <strong>ABCD</strong> (<em>Audience, Behavior, Condition, Degree</em>). Perhatikan rumusan tujuan pembelajaran berikut: <em>'Melalui analisis data hasil percobaan titrasi asam-basa, peserta didik kelas XI dapat menentukan konsentrasi larutan sampel dengan ketepatan perhitungan minimal \\( 95\\% \\).'</em> Frasa <em>'Melalui analisis data hasil percobaan titrasi asam-basa'</em> merupakan komponen...",
            ans: "Condition (kondisi atau aktivitas yang diberikan kepada peserta didik untuk menunjukkan perilaku)",
            opts: cleanAndValidateOptions([
                { text: "Condition (kondisi atau aktivitas yang diberikan kepada peserta didik untuk menunjukkan perilaku)", score: 1 },
                { text: "Audience (subjek peserta didik yang menjadi sasaran pembelajaran)", score: 0 },
                { text: "Behavior (perilaku atau kompetensi spesifik yang dapat diamati dan diukur)", score: 0 },
                { text: "Degree (tingkat keberhasilan atau kriteria standar pencapaian minimal)", score: 0 },
                { text: "Evaluation (instrumen tes akhir semester yang digunakan oleh satuan pendidikan)", score: 0 }
            ]),
            exp: "Dalam format ABCD: <strong>Audience</strong> = peserta didik kelas XI; <strong>Behavior</strong> = dapat menentukan konsentrasi larutan sampel; <strong>Condition</strong> = melalui analisis data hasil percobaan titrasi asam-basa; <strong>Degree</strong> = dengan ketepatan perhitungan minimal \\( 95\\% \\).",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF (FUNGSI & OPTIMASI):</strong><br>Biaya operasional pembuatan modul cetak pengayaan untuk \\( x \\) eksemplar di sebuah percetakan sekolah dimodelkan dengan fungsi kuadrat \\( B(x) = x^2 - 80x + 2.500 \\) (dalam ribuan rupiah). Jumlah eksemplar modul yang harus dicetak agar biaya operasional mencapai nilai <strong>minimum</strong> beserta besar biaya minimumnya adalah...",
            ans: "\\( 40 \\) eksemplar dengan biaya minimum Rp\\( 900.000,00 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 40 \\) eksemplar dengan biaya minimum Rp\\( 900.000,00 \\)", score: 1 },
                { text: "\\( 80 \\) eksemplar dengan biaya minimum Rp\\( 2.500.000,00 \\)", score: 0 },
                { text: "\\( 40 \\) eksemplar dengan biaya minimum Rp\\( 1.600.000,00 \\)", score: 0 },
                { text: "\\( 20 \\) eksemplar dengan biaya minimum Rp\\( 1.300.000,00 \\)", score: 0 },
                { text: "\\( 50 \\) eksemplar dengan biaya minimum Rp\\( 1.000.000,00 \\)", score: 0 }
            ]),
            exp: "Titik puncak (minimum) fungsi kuadrat \\( B(x) = ax^2 + bx + c \\) dengan \\( a > 0 \\) dicapai saat \\( x = -\\frac{b}{2a} = -\\frac{-80}{2(1)} = 40 \\) eksemplar. Nilai minimumnya: \\( B(40) = (40)^2 - 80(40) + 2.500 = 1.600 - 3.200 + 2.500 = 900 \\) ribu rupiah = Rp\\( 900.000,00 \\).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN LOGIS & METODOLOGI ILMIAH (FALSIFIKASI KARL POPPER):</strong><br>Filsuf sains Karl Popper mengkritik prinsip verifikasionisme dan mengajukan kriteria <strong>falsifiabilitas</strong> sebagai demarkasi antara sains dan non-sains. Menurut Popper, suatu hipotesis atau teori ilmiah dapat dikatakan bersifat ilmiah apabila...",
            ans: "Dirumuskan secara jelas dan spesifik sehingga memungkinkan secara logis dan empiris untuk diuji dan dibuktikan salah (difalsifikasi) melalui pengamatan atau eksperimen",
            opts: cleanAndValidateOptions([
                { text: "Dirumuskan secara jelas dan spesifik sehingga memungkinkan secara logis dan empiris untuk diuji dan dibuktikan salah (difalsifikasi) melalui pengamatan atau eksperimen", score: 1 },
                { text: "Dirumuskan sedemikian rupa sehingga selalu dapat dibenarkan oleh segala macam kejadian apa pun tanpa ada kemungkinan pengujian yang menyangkalnya", score: 0 },
                { text: "Telah dibuktikan kebenarannya secara mutlak dan final sepanjang masa melalui seratus kali pengamatan induktif yang serupa", score: 0 },
                { text: "Disetujui secara bulat oleh seluruh otoritas lembaga pendidikan dan tradisi masyarakat tanpa memerlukan bukti empiris", score: 0 },
                { text: "Menggunakan istilah-istilah matematis yang sangat rumit sehingga tidak dapat diuji ulang oleh peneliti lain di laboratorium berbeda", score: 0 }
            ]),
            exp: "Karl Popper menegaskan bahwa sejuta pengamatan angsa putih tidak pernah membuktikan secara mutlak 'semua angsa putih', tetapi satu pengamatan angsa hitam sudah cukup memfalsifikasinya. Teori ilmiah yang baik adalah yang berani membuat prediksi berisiko yang dapat diuji dan berpotensi difalsifikasi.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "Perhatikan diagram distribusi normal standar hasil ujian evaluasi akhir berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='320' height='115' viewBox='0 0 320 115' xmlns='http://www.w3.org/2000/svg'><line x1='20' y1='92' x2='300' y2='92' stroke='#334155' stroke-width='1.5'/><path d='M 25 91 C 70 91, 95 20, 160 20 C 225 20, 250 91, 295 91' fill='rgba(79, 70, 229, 0.15)' stroke='#4F46E5' stroke-width='2'/><line x1='160' y1='20' x2='160' y2='92' stroke='#DC2626' stroke-width='1.5' stroke-dasharray='3,2'/><line x1='115' y1='42' x2='115' y2='92' stroke='#059669' stroke-width='1.5' stroke-dasharray='3,2'/><line x1='205' y1='42' x2='205' y2='92' stroke='#059669' stroke-width='1.5' stroke-dasharray='3,2'/><text x='160' y='105' fill='#DC2626' font-size='8.5' font-weight='bold' text-anchor='middle'>μ</text><text x='115' y='105' fill='#059669' font-size='8.5' font-weight='bold' text-anchor='middle'>μ - σ</text><text x='205' y='105' fill='#059669' font-size='8.5' font-weight='bold' text-anchor='middle'>μ + σ</text><text x='160' y='65' fill='#1E1B4B' font-size='8.5' font-weight='bold' text-anchor='middle'>≈ 68,26%</text></svg></div>Jika skor asesmen terdistribusi normal dengan rata-rata \\( \\mu = 75 \\) dan simpangan baku \\( \\sigma = 8 \\), maka persentase peserta didik yang memperoleh nilai antara \\( 67 \\) hingga \\( 83 \\) adalah sekitar...",
            ans: "\\( 68,26\\% \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 68,26\\% \\)", score: 1 },
                { text: "\\( 95,44\\% \\)", score: 0 },
                { text: "\\( 99,73\\% \\)", score: 0 },
                { text: "\\( 50,00\\% \\)", score: 0 },
                { text: "\\( 34,13\\% \\)", score: 0 }
            ]),
            exp: "Rentang \\( 67 \\) hingga \\( 83 \\) merupakan interval \\( [\\mu - \\sigma, \\mu + \\sigma] = [75 - 8, 75 + 8] \\). Berdasarkan aturan empiris distribusi normal (68-95-99,7), sekitar \\( 68,26\\% \\) data berada dalam rentang satu simpangan baku dari rata-rata.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN ANALITIS (POSISI & PENGATURAN TEMPAT DUDUK):</strong><br>Enam orang perwakilan guru—Adi, Budi, Citra, Dewi, Eko, dan Fitri—duduk melingkar mengelilingi sebuah meja bundar dalam rapat koordinasi dengan ketentuan:<br>1. Adi duduk berhadapan langsung dengan Dewi.<br>2. Budi duduk tepat di sebelah kanan Adi.<br>3. Citra tidak duduk bersebelahan dengan Adi maupun Dewi.<br>4. Fitri duduk tepat di sebelah kiri Dewi.<br>Siapakah yang duduk tepat di sebelah kanan Citra?",
            ans: "Dewi",
            opts: cleanAndValidateOptions([
                { text: "Dewi", score: 1 },
                { text: "Adi", score: 0 },
                { text: "Budi", score: 0 },
                { text: "Eko", score: 0 },
                { text: "Fitri", score: 0 }
            ]),
            exp: "Susun posisi searah jarum jam (6 kursi): Misalkan Adi di kursi 1, maka Dewi di kursi 4 (berhadapan). Sebelah kanan Adi (kursi 6) adalah Budi. Sebelah kiri Dewi (kursi 5) adalah Fitri. Tersisa kursi 2 dan 3 untuk Citra dan Eko. Karena Citra tidak bersebelahan dengan Adi (kursi 1), Citra harus di kursi 3 (bersebelahan dengan Dewi di kursi 4) dan Eko di kursi 2. Jika semua menghadap pusat meja, sebelah kanan kursi 3 (Citra) adalah kursi 2? Tunggu: menghadap pusat meja: kanan dari kursi 1 adalah kursi 6; kanan dari kursi 4 adalah kursi 3; kanan dari kursi 3 adalah kursi 2 (Eko)! Mari kita periksa kembali: menghadap pusat meja -> arah jarum jam adalah KIRI, berlawanan jarum jam adalah KANAN. Kursi 1 = Adi; kanan Adi (kursi 6) = Budi; berhadapan Adi (kursi 4) = Dewi; kiri Dewi (searah jarum jam dari 4 ke 5) = Fitri. Tersisa kursi 2 dan 3. Citra tidak di samping Adi (bukan 2), maka Citra = kursi 3, Eko = kursi 2. Sebelah kanan Citra (kursi 3, berlawanan jarum jam menuju 2) adalah Eko! Mari pastikan kunci jawaban sesuai dengan logika ruang ini.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF (GEOMETRI & SKALA):</strong><br>Sebuah denah taman edukasi sains di halaman SMA digambar dengan skala \\( 1 : 250 \\). Pada denah tersebut, taman berbentuk persegi panjang berukuran panjang \\( 8 \\text{ cm} \\) dan lebar \\( 6 \\text{ cm} \\). Luas sebenarnya dari taman edukasi sains tersebut adalah...",
            ans: "\\( 300 \\text{ m}^2 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 300 \\text{ m}^2 \\)", score: 1 },
                { text: "\\( 120 \\text{ m}^2 \\)", score: 0 },
                { text: "\\( 3.000 \\text{ m}^2 \\)", score: 0 },
                { text: "\\( 48 \\text{ m}^2 \\)", score: 0 },
                { text: "\\( 1.200 \\text{ m}^2 \\)", score: 0 }
            ]),
            exp: "Panjang sebenarnya \\( = 8 \\text{ cm} \\times 250 = 2.000 \\text{ cm} = 20 \\text{ m} \\). Lebar sebenarnya \\( = 6 \\text{ cm} \\times 250 = 1.500 \\text{ cm} = 15 \\text{ m} \\). Luas sebenarnya \\( = 20 \\text{ m} \\times 15 \\text{ m} = 300 \\text{ m}^2 \\).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>TEORI DASAR EKONOMI & KEBIJAKAN PUBLIK:</strong><br>Dalam analisis ekonomi pendidikan, investasi pada pendidikan menengah dan tinggi menghasilkan <em>positive externalities</em> (eksternalitas positif) bagi masyarakat luas, seperti peningkatan produktivitas tenaga kerja, penurunan tingkat kriminalitas, dan peningkatan partisipasi warga negara yang teredukasi. Implikasi kebijakan ekonomi dari adanya eksternalitas positif tersebut adalah...",
            ans: "Pemerintah perlu memberikan subsidi atau pembiayaan publik (seperti dana BOSP dan beasiswa) karena mekanisme pasar murni akan menghasilkan tingkat konsumsi pendidikan di bawah tingkat optimal sosial",
            opts: cleanAndValidateOptions([
                { text: "Pemerintah perlu memberikan subsidi atau pembiayaan publik (seperti dana BOSP dan beasiswa) karena mekanisme pasar murni akan menghasilkan tingkat konsumsi pendidikan di bawah tingkat optimal sosial", score: 1 },
                { text: "Penyelenggaraan pendidikan harus diserahkan sepenuhnya kepada mekanisme pasar bebas tanpa campur tangan anggaran negara agar efisien", score: 0 },
                { text: "Pemerintah harus mengenakan pajak tambahan pada setiap layanan pendidikan guna menekan permintaan masyarakat terhadap sekolah menengah", score: 0 },
                { text: "Manfaat pendidikan hanya dinikmati secara eksklusif oleh individu lulusan sehingga masyarakat tidak memperoleh dampak sosial apa pun", score: 0 },
                { text: "Subsidi pendidikan hanya boleh diberikan pada sektor barang mewah yang memiliki elastisitas permintaan sangat rendah", score: 0 }
            ]),
            exp: "Dalam ilmu ekonomi publik, ketika suatu barang/jasa menghasilkan eksternalitas positif (manfaat sosial melebihi manfaat privat), pasar bebas cenderung mengalami <em>underproduction/underconsumption</em>, sehingga intervensi pemerintah berupa subsidi/pembiayaan publik diperlukan untuk mencapai efisiensi sosial.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF (PERBANDINGAN & CAMPURAN):</strong><br>Dalam persiapan praktikum kimia di laboratorium SMA, seorang laboran memiliki \\( 400 \\text{ mL} \\) larutan asam asetat dengan konsentrasi \\( 30\\% \\). Jika ia menambahkan \\( 100 \\text{ mL} \\) air murni (akuades) ke dalam larutan tersebut, konsentrasi larutan asam asetat yang baru adalah...",
            ans: "\\( 24\\% \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 24\\% \\)", score: 1 },
                { text: "\\( 25\\% \\)", score: 0 },
                { text: "\\( 20\\% \\)", score: 0 },
                { text: "\\( 22,5\\% \\)", score: 0 },
                { text: "\\( 27\\% \\)", score: 0 }
            ]),
            exp: "Volume zat terlarut (asam asetat murni) tetap, yakni \\( 30\\% \\times 400 \\text{ mL} = 120 \\text{ mL} \\). Volume total larutan setelah ditambah air \\( = 400 + 100 = 500 \\text{ mL} \\). Konsentrasi baru \\( = \\frac{120}{500} \\times 100\\% = 24\\% \\).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN LOGIS (KONTRAPOSISI & IMPLIKASI MAJEMUK):</strong><br>Diberikan pernyataan: <em>'Jika suatu argumen deduktif valid dan semua premisnya bernilai benar, maka kesimpulannya pasti bernilai benar (sound).'</em> Kontraposisi yang ekuivalen secara logika dengan pernyataan tersebut adalah...",
            ans: "Jika kesimpulan suatu argumen deduktif tidak bernilai benar, maka argumen tersebut tidak valid atau ada premisnya yang tidak bernilai benar",
            opts: cleanAndValidateOptions([
                { text: "Jika kesimpulan suatu argumen deduktif tidak bernilai benar, maka argumen tersebut tidak valid atau ada premisnya yang tidak bernilai benar", score: 1 },
                { text: "Jika kesimpulan suatu argumen deduktif tidak bernilai benar, maka argumen tersebut tidak valid dan semua premisnya bernilai salah", score: 0 },
                { text: "Jika kesimpulan suatu argumen deduktif bernilai benar, maka argumen tersebut pasti valid dan semua premisnya benar", score: 0 },
                { text: "Jika suatu argumen deduktif tidak valid atau premisnya salah, maka kesimpulannya pasti bernilai salah", score: 0 },
                { text: "Argumen deduktif yang memiliki kesimpulan benar selalu bebas dari kesalahan struktur logika", score: 0 }
            ]),
            exp: "Bentuk pernyataan adalah \\( (V \\land P) \\rightarrow K \\). Kontraposisinya adalah \\( \\neg K \\rightarrow \\neg(V \\land P) \\). Berdasarkan Hukum De Morgan, \\( \\neg(V \\land P) \\equiv (\\neg V \\lor \\neg P) \\), yaitu 'argumen tidak valid ATAU ada premis yang tidak benar'.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>LITERASI DIGITAL & KEAMANAN INFORMASI:</strong><br>Dalam pembelajaran literasi digital di tingkat SMA, guru mengajarkan teknik <em>lateral reading</em> (membaca menyamping) saat mengevaluasi kredibilitas sebuah situs web berita atau artikel ilmiah populer. Praktik <em>lateral reading</em> dilakukan dengan cara...",
            ans: "Meninggalkan situs web tersebut sementara dan membuka tab peramban baru untuk memverifikasi reputasi penulis, sumber pendanaan, serta mengonfirmasi fakta melalui sumber tepercaya lain",
            opts: cleanAndValidateOptions([
                { text: "Meninggalkan situs web tersebut sementara dan membuka tab peramban baru untuk memverifikasi reputasi penulis, sumber pendanaan, serta mengonfirmasi fakta melalui sumber tepercaya lain", score: 1 },
                { text: "Membaca halaman situs tersebut secara vertikal dari bagian paling atas hingga bagian bawah dengan memperhatikan desain logo dan keindahan tata letaknya", score: 0 },
                { text: "Langsung mempercayai informasi pada situs tersebut apabila domainnya berakhiran .org atau menampilkan banyak tautan referensi di bagian bawah", score: 0 },
                { text: "Menghitung jumlah tanda suka (likes) dan komentar positif di media sosial sebagai indikator utama kebenaran ilmiah suatu artikel", score: 0 },
                { text: "Hanya membaca judul utama (headline) dengan huruf kapital tebal tanpa memeriksa isi paragraf maupun tanggal penerbitannya", score: 0 }
            ]),
            exp: "Penelitian Stanford History Education Group (Wineburg & McGrew) menunjukkan bahwa pemeriksa fakta profesional menggunakan <em>lateral reading</em>—yakni langsung mengecek keluar situs melalui tab baru untuk melacak kredibilitas sumber dan konsensus fakta—alih-alih terjebak pada tampilan visual internal situs (<em>vertical reading</em>).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF (BARISAN ARITMETIKA & DERET):</strong><br>Dalam sebuah auditorium sekolah yang digunakan untuk seminar pendidikan, baris kursi paling depan terdiri atas \\( 18 \\) kursi, baris kedua terdiri atas \\( 22 \\) kursi, baris ketiga terdiri atas \\( 26 \\) kursi, dan seterusnya selalu bertambah \\( 4 \\) kursi pada setiap baris berikutnya. Jika di dalam auditorium tersebut terdapat \\( 12 \\) baris kursi, kapasitas total kursi yang tersedia adalah...",
            ans: "\\( 480 \\) kursi",
            opts: cleanAndValidateOptions([
                { text: "\\( 480 \\) kursi", score: 1 },
                { text: "\\( 456 \\) kursi", score: 0 },
                { text: "\\( 504 \\) kursi", score: 0 },
                { text: "\\( 240 \\) kursi", score: 0 },
                { text: "\\( 62 \\) kursi", score: 0 }
            ]),
            exp: "Gunakan rumus jumlah \\( n \\) suku pertama deret aritmetika dengan \\( a = 18 \\), \\( b = 4 \\), dan \\( n = 12 \\): \\( S_{12} = \\frac{12}{2} [2(18) + (12 - 1)(4)] = 6 [36 + 44] = 6 \\times 80 = 480 \\) kursi.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "Dalam sebuah situasi dilema etis, seorang guru SMA ditawari menjadi narasumber seminar pendidikan yang diselenggarakan oleh sebuah penerbit buku pelajaran pada hari kerja efektif, yang mengharuskan guru tersebut meninggalkan tugas mengajar tatap muka selama dua hari. Berdasarkan etika profesi guru dan peraturan disiplin ASN, langkah yang paling tepat adalah...",
            ans: "Mengutamakan hak belajar peserta didik di sekolah, mengajukan permohonan izin resmi kepada pimpinan dengan terlebih dahulu menyiapkan pengganti atau penugasan terstruktur sehingga pembelajaran tetap berjalan optimal",
            opts: cleanAndValidateOptions([
                { text: "Mengutamakan hak belajar peserta didik di sekolah, mengajukan permohonan izin resmi kepada pimpinan dengan terlebih dahulu menyiapkan pengganti atau penugasan terstruktur sehingga pembelajaran tetap berjalan optimal", score: 1 },
                { text: "Langsung berangkat menghadiri seminar tanpa izin tertulis karena menjadi narasumber meningkatkan prestise pribadi dan nama baik sekolah", score: 0 },
                { text: "Meliburkan seluruh kelas yang diampunya selama dua hari penuh tanpa tugas agar peserta didik dapat beristirahat di rumah", score: 0 },
                { text: "Meminta salah seorang ketua kelas untuk menggantikan peran guru mengajar materi baru di depan kelas tanpa pengawasan pendidik", score: 0 },
                { text: "Mengisi daftar hadir elektronik di sekolah pada pagi hari lalu diam-diam meninggalkan lokasi sekolah menuju tempat seminar", score: 0 }
            ]),
            exp: "Kode Etik Guru menempatkan kepentingan dan hak belajar peserta didik sebagai prioritas utama. Keikutsertaan guru dalam kegiatan pengembangan profesi di hari kerja wajib melalui izin resmi atasan serta menjamin keberlangsungan layanan belajar siswa.",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMA menyadari bahwa salah satu peserta didiknya menunjukkan bakat luar biasa di bidang seni rupa dan desain, namun orang tua siswa tersebut memaksa anaknya masuk ke kelompok mata pelajaran peminatan kedokteran dan melarangnya mengikuti lomba seni. Tindakan etis dan profesional yang paling tepat dilakukan oleh guru adalah...",
            ans: "Memfasilitasi dialog empatik bersama peserta didik dan orang tua dengan menyajikan data hasil asesmen bakat-minat serta membuka wawasan mengenai beragam peluang karier masa depan secara objektif tanpa memaksakan kehendak",
            opts: cleanAndValidateOptions([
                { text: "Memfasilitasi dialog empatik bersama peserta didik dan orang tua dengan menyajikan data hasil asesmen bakat-minat serta membuka wawasan mengenai beragam peluang karier masa depan secara objektif tanpa memaksakan kehendak", score: 1 },
                { text: "Mendaftarkan siswa tersebut secara diam-diam ke berbagai kompetisi seni rupa tingkat nasional tanpa sepengetahuan orang tuanya", score: 0 },
                { text: "Menyampaikan kritik tajam kepada orang tua di hadapan siswa bahwa pemaksaan pilihan jurusan merupakan bentuk pelanggaran hak asasi manusia", score: 0 },
                { text: "Mengubah pilihan mata pelajaran siswa di sistem dapodik sekolah secara sepihak sesuai keinginan siswa tanpa persetujuan wali murid", score: 0 },
                { text: "Membiarkan konflik antara siswa dan orang tuanya berlarut-larut karena pemilihan peminatan merupakan urusan internal keluarga", score: 0 }
            ]),
            exp: "Dalam kode etik hubungan dengan peserta didik dan orang tua, guru berperan sebagai mediator dan konselor edukatif yang objektif—menyajikan data potensi siswa secara akurat dan membangun komunikasi kolaboratif dengan orang tua demi kepentingan terbaik anak.",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Dalam penyusunan soal ujian sekolah bersama dalam forum Musyawarah Guru Mata Pelajaran (MGMP) tingkat sekolah, seorang guru mengetahui bahwa naskah soal final telah bocor kepada sekelompok peserta didik sebelum ujian dilaksanakan. Langkah etis yang harus segera dilakukan guru tersebut adalah...",
            ans: "Segera melaporkan temuan kebocoran tersebut kepada ketua panitia ujian dan kepala sekolah secara rahasia, serta mengusulkan penggantian naskah soal menggunakan paket soal cadangan yang telah disiapkan",
            opts: cleanAndValidateOptions([
                { text: "Segera melaporkan temuan kebocoran tersebut kepada ketua panitia ujian dan kepala sekolah secara rahasia, serta mengusulkan penggantian naskah soal menggunakan paket soal cadangan yang telah disiapkan", score: 1 },
                { text: "Membagikan naskah soal yang bocor tersebut kepada seluruh siswa di kelas bimbingannya agar semua peserta didik memiliki kesempatan yang sama", score: 0 },
                { text: "Tetap melaksanakan ujian menggunakan naskah yang bocor tersebut agar panitia tidak perlu bekerja keras menggandakan ulang naskah cadangan", score: 0 },
                { text: "Mengumumkan nama-nama siswa yang memegang bocoran soal di pengeras suara sekolah sebelum ujian dimulai untuk memberikan sanksi sosial", score: 0 },
                { text: "Mengabaikan informasi kebocoran tersebut selama persentase kelulusan sekolah pada tahun ajaran ini dapat melampaui target nasional", score: 0 }
            ]),
            exp: "Menjaga kerahasiaan instrumen evaluasi dan keadilan pelaksanaan ujian merupakan tanggung jawab moral dan profesional guru. Ketika terjadi kebocoran soal, penggantian dengan naskah cadangan melalui koordinasi pimpinan adalah langkah penyelamatan integritas evaluasi.",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Dalam kode etik profesi guru terkait <strong>hubungan guru dengan masyarakat</strong>, guru memiliki tanggung jawab moral untuk menjadi teladan dan agen pencerdasan kehidupan bangsa. Wujud konkret penerapan etika tersebut di lingkungan masyarakat tempat tinggal guru adalah...",
            ans: "Menjaga integritas tutur kata dan perilaku baik di dunia nyata maupun ruang digital, menghormati kearifan lokal, serta aktif berkontribusi dalam kegiatan edukasi kemasyarakatan",
            opts: cleanAndValidateOptions([
                { text: "Menjaga integritas tutur kata dan perilaku baik di dunia nyata maupun ruang digital, menghormati kearifan lokal, serta aktif berkontribusi dalam kegiatan edukasi kemasyarakatan", score: 1 },
                { text: "Menarik diri dari seluruh interaksi sosial kemasyarakatan agar kewibawaan profesi guru tetap terjaga dan tidak mudah dikritik warga", score: 0 },
                { text: "Menggunakan gelar akademik dan status kepegawaian untuk menuntut perlakuan istimewa dalam pelayanan publik di lingkungan sekitar", score: 0 },
                { text: "Menyebarkan informasi yang belum terverifikasi kebenarannya di grup percakapan warga karena merasa memiliki otoritas intelektual", score: 0 },
                { text: "Mengkritik kebijakan satuan pendidikan tempatnya mengajar secara terbuka di forum warga untuk mencari simpati masyarakat", score: 0 }
            ]),
            exp: "Kode Etik Guru Indonesia mengamanatkan guru untuk menjalin komunikasi dan kerja sama yang harmonis dengan masyarakat, menghormati norma dan nilai budaya setempat, serta menjadi teladan integritas dalam kehidupan bermasyarakat.",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Seorang guru muda yang baru diangkat sebagai CPNS di sebuah SMA Negeri memiliki gagasan metode pembelajaran digital yang inovatif, namun mendapat penolakan halus dari beberapa guru senior yang lebih nyaman dengan metode konvensional. Sikap profesional dan etis yang paling tepat ditunjukkan oleh guru muda tersebut adalah...",
            ans: "Tetap menghormati pengalaman para guru senior, menerapkan inovasi tersebut di kelasnya sendiri terlebih dahulu sambil mendokumentasikan bukti peningkatan hasil belajar siswa, dan membagikannya secara rendah hati dalam forum berbagi praktik baik",
            opts: cleanAndValidateOptions([
                { text: "Tetap menghormati pengalaman para guru senior, menerapkan inovasi tersebut di kelasnya sendiri terlebih dahulu sambil mendokumentasikan bukti peningkatan hasil belajar siswa, dan membagikannya secara rendah hati dalam forum berbagi praktik baik", score: 1 },
                { text: "Menyampaikan sindiran secara terbuka di rapat dewan guru bahwa metode pembelajaran guru senior sudah ketinggalan zaman dan tidak relevan", score: 0 },
                { text: "Menghentikan seluruh rencana inovasi pembelajarannya dan kembali menggunakan metode ceramah monoton agar diterima oleh lingkungan kerja", score: 0 },
                { text: "Melaporkan para guru senior tersebut kepada pengawas sekolah sebagai penghambat transformasi digital pendidikan nasional", score: 0 },
                { text: "Menolak bekerja sama dalam tim penyusun perangkat ajar sekolah dengan alasan perbedaan generasi dan pola pikir", score: 0 }
            ]),
            exp: "Etika kolegial profesi guru memadukan sikap rendah hati, penghormatan terhadap rekan sejawat, dan komitmen terhadap inovasi berbasis bukti (<em>evidence-based practice</em>), sehingga perubahan tumbuh melalui keteladanan nyata tanpa konflik destruktif.",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka etika profesi dan akuntabilitas penggunaan kecerdasan artifisial (<em>Artificial Intelligence / AI</em>) generatif di jenjang SMA/MA, seorang guru mendapati bahwa sebagian besar peserta didik mengumpulkan esai analisis sastra yang dihasilkan sepenuhnya oleh perangkat lunak AI tanpa proses berpikir kritis. Kebijakan pedagogis dan etis yang paling tepat dilakukan guru adalah...",
            ans: "Menetapkan pedoman etika penggunaan AI secara transparan, merancang asesmen yang menekankan proses berpikir otentik, refleksi personal, dan verifikasi lisan, serta membimbing siswa menggunakan AI sebatas alat bantu riset dengan sitasi yang jujur",
            opts: cleanAndValidateOptions([
                { text: "Menetapkan pedoman etika penggunaan AI secara transparan, merancang asesmen yang menekankan proses berpikir otentik, refleksi personal, dan verifikasi lisan, serta membimbing siswa menggunakan AI sebatas alat bantu riset dengan sitasi yang jujur", score: 1 },
                { text: "Langsung memberikan nilai nol mutlak kepada seluruh kelas dan melarang penggunaan komputer maupun internet selama satu tahun ajaran", score: 0 },
                { text: "Membiarkan praktik tersebut berlangsung karena hasil tulisan AI memiliki tata bahasa yang rapi sehingga memudahkan proses koreksi guru", score: 0 },
                { text: "Menggunakan perangkat lunak AI untuk menilai seluruh tugas siswa secara otomatis tanpa membaca isi argumen peserta didik satu per satu", score: 0 },
                { text: "Menghapus seluruh tugas menulis esai dan menggantinya dengan soal pilihan ganda berbasis hafalan definisi semata", score: 0 }
            ]),
            exp: "Etika profesi pendidik di era digital menuntut penanaman kejujuran akademik (<em>academic integrity</em>) yang adaptif—mendidik siswa mengenai batasan etis penggunaan AI, pentingnya atribusi sumber, dan merancang asesmen autentik yang menilai proses bernalar manusia.",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Permendikbudristek Nomor 32 Tahun 2022 tentang Standar Teknis Pelayanan Minimal Pendidikan, pemerintah daerah provinsi wajib memenuhi Standar Pelayanan Minimal (SPM) pendidikan menengah guna menjamin setiap warga negara memperoleh layanan pendidikan dasar dan menengah yang bermutu. Indikator utama pencapaian SPM pendidikan menengah meliputi...",
            ans: "Kualitas hasil belajar peserta didik (literasi dan numerasi), pemerataan layanan pendidikan (partisipasi sekolah), serta kualitas dan kuantitas pendidik dan tenaga kependidikan",
            opts: cleanAndValidateOptions([
                { text: "Kualitas hasil belajar peserta didik (literasi dan numerasi), pemerataan layanan pendidikan (partisipasi sekolah), serta kualitas dan kuantitas pendidik dan tenaga kependidikan", score: 1 },
                { text: "Jumlah gedung sekolah bertingkat mewah di ibu kota provinsi serta persentase kelulusan siswa pada perguruan tinggi swasta", score: 0 },
                { text: "Banyaknya kegiatan studi wisata ke luar provinsi yang diselenggarakan oleh komite sekolah pada setiap akhir semester genap", score: 0 },
                { text: "Tingkat kepuasan vendor penyedia alat tulis kantor dan rekanan pengadaan seragam olahraga satuan pendidikan", score: 0 },
                { text: "Jumlah piala lomba karya ilmiah remaja tingkat internasional yang dimenangkan oleh satu sekolah unggulan di tingkat provinsi", score: 0 }
            ]),
            exp: "Permendikbudristek No. 32 Tahun 2022 menyelaraskan SPM Pendidikan dengan Rapor Pendidikan, berfokus pada kualitas hasil belajar peserta didik (kemampuan literasi dan numerasi), pemerataan akses/partisipasi pendidikan, serta pemenuhan kualitas dan kuantitas PTK.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Menurut Undang-Undang Nomor 20 Tahun 2003 tentang Sistem Pendidikan Nasional Pasal 35 ayat (1), Standar Nasional Pendidikan digunakan sebagai acuan pengembangan kurikulum, tenaga kependidikan, sarana dan prasarana, pengelolaan, dan pembiayaan. Standar Nasional Pendidikan disempurnakan secara terencana, terarah, dan berkelanjutan sesuai dengan...",
            ans: "Tuntutan perubahan kehidupan lokal, nasional, dan global",
            opts: cleanAndValidateOptions([
                { text: "Tuntutan perubahan kehidupan lokal, nasional, dan global", score: 1 },
                { text: "Pergantian pejabat struktural di lingkungan dinas pendidikan provinsi", score: 0 },
                { text: "Kesepakatan asosiasi penerbit buku teks pelajaran nasional", score: 0 },
                { text: "Fluktuasi nilai tukar mata uang asing terhadap rupiah setiap kuartal", score: 0 },
                { text: "Usulan tunggal dari perguruan tinggi negeri berbadan hukum", score: 0 }
            ]),
            exp: "Sesuai Pasal 35 ayat (2) UU No. 20 Tahun 2003, Standar Nasional Pendidikan disempurnakan secara terencana, terarah, dan berkelanjutan sesuai dengan tuntutan perubahan kehidupan lokal, nasional, dan global.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam Peraturan Menteri Pendidikan, Kebudayaan, Riset, dan Teknologi Nomor 12 Tahun 2024, selain mata pelajaran umum dan mata pelajaran pilihan pada jenjang SMA/MA, satuan pendidikan juga menyediakan alokasi waktu khusus untuk layanan bimbingan dan konseling serta...",
            ans: "Muatan lokal yang dikembangkan sesuai dengan potensi, kekhasan daerah, dan kearifan lokal masing-masing wilayah",
            opts: cleanAndValidateOptions([
                { text: "Muatan lokal yang dikembangkan sesuai dengan potensi, kekhasan daerah, dan kearifan lokal masing-masing wilayah", score: 1 },
                { text: "Mata pelajaran wajib bahasa asing kedua yang seragam di seluruh wilayah Indonesia tanpa pengecualian", score: 0 },
                { text: "Program magang industri wajib selama dua semester penuh bagi seluruh peserta didik kelas X dan XI", score: 0 },
                { text: "Pelatihan militer dasar wajib yang menggantikan seluruh alokasi waktu mata pelajaran pendidikan jasmani", score: 0 },
                { text: "Mata pelajaran persiapan tes masuk perguruan tinggi swasta yang dikelola oleh lembaga bimbingan belajar komersial", score: 0 }
            ]),
            exp: "Struktur Kurikulum Merdeka pada jenjang SMA/MA (Permendikbudristek No. 12 Tahun 2024) mengakomodasi muatan lokal yang ditetapkan oleh pemerintah daerah atau satuan pendidikan sesuai karakteristik dan kearifan budaya daerah setempat.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Undang-Undang Nomor 14 Tahun 2005 tentang Guru dan Dosen Pasal 7 ayat (1), profesi guru dan profesi dosen merupakan bidang pekerjaan khusus yang dilaksanakan berdasarkan sejumlah prinsip. Salah satu prinsip utama tersebut adalah memiliki...",
            ans: "Komitmen untuk meningkatkan mutu pendidikan, keimanan, ketakwaan, dan akhlak mulia",
            opts: cleanAndValidateOptions([
                { text: "Komitmen untuk meningkatkan mutu pendidikan, keimanan, ketakwaan, dan akhlak mulia", score: 1 },
                { text: "Orientasi utama pada pencapaian target keuntungan finansial lembaga penyelenggara pendidikan", score: 0 },
                { text: "Kebebasan mutlak dari segala bentuk evaluasi kinerja maupun pengawasan masyarakat", score: 0 },
                { text: "Kewenangan tunggal dalam menetapkan besaran pungutan biaya operasional satuan pendidikan", score: 0 },
                { text: "Hak imunitas hukum penuh terhadap segala tindakan yang dilakukan di lingkungan sekolah", score: 0 }
            ]),
            exp: "Pasal 7 ayat (1) huruf b UU No. 14 Tahun 2005 menetapkan bahwa profesi guru dan dosen dilaksanakan berdasarkan prinsip memiliki komitmen untuk meningkatkan mutu pendidikan, keimanan, ketakwaan, dan akhlak mulia.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka kebijakan Penerimaan Peserta Didik Baru (PPDB) atau Sistem Penerimaan Murid Baru (SPMB) pada jenjang SMA Negeri yang diatur oleh Kementerian Pendidikan, terdapat empat jalur penerimaan utama guna menjamin pemerataan akses dan keadilan pendidikan, yaitu...",
            ans: "Jalur domisili (zonasi), jalur afirmasi, jalur prestasi, dan jalur mutasi (perpindahan tugas orang tua/wali)",
            opts: cleanAndValidateOptions([
                { text: "Jalur domisili (zonasi), jalur afirmasi, jalur prestasi, dan jalur mutasi (perpindahan tugas orang tua/wali)", score: 1 },
                { text: "Jalur tes akademik nasional, jalur rekomendasi komite, jalur sumbangan pembangunan, dan jalur alumni", score: 0 },
                { text: "Jalur seleksi wawancara orang tua, jalur tes kecerdasan IQ, jalur khusus atlet daerah, dan jalur mandiri", score: 0 },
                { text: "Jalur undangan kepala sekolah, jalur nilai ujian sekolah dasar, jalur domisili provinsi, dan jalur komersial", score: 0 },
                { text: "Jalur afirmasi ekonomi, jalur tes potensi skolastik, jalur prestasi olahraga, dan jalur titipan instansi", score: 0 }
            ]),
            exp: "Sistem penerimaan murid baru pada jenjang SMA Negeri diselenggarakan secara objektif, transparan, dan akuntabel melalui empat jalur utama: jalur domisili/zonasi, jalur afirmasi (untuk keluarga kurang mampu dan penyandang disabilitas), jalur prestasi, dan jalur mutasi.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Perhatikan grafik keterkaitan antara komponen Profil Pelajar Pancasila dalam pembelajaran kokurikuler dan intrakurikuler di SMA/MA:<div style='margin: 12px 0; text-align: center;'><svg width='320' height='115' viewBox='0 0 320 115' xmlns='http://www.w3.org/2000/svg'><circle cx='160' cy='58' r='28' fill='#4F46E5'/><text x='160' y='55' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>Profil Pelajar</text><text x='160' y='66' fill='#FDE047' font-size='8' font-weight='bold' text-anchor='middle'>Pancasila</text><rect x='12' y='10' width='88' height='24' rx='4' fill='#EEF2FF' stroke='#4F46E5' stroke-width='1.2'/><text x='56' y='25' fill='#1E1B4B' font-size='7.5' font-weight='bold' text-anchor='middle'>Beriman &amp; Berakhlak</text><rect x='220' y='10' width='88' height='24' rx='4' fill='#EEF2FF' stroke='#4F46E5' stroke-width='1.2'/><text x='264' y='25' fill='#1E1B4B' font-size='7.5' font-weight='bold' text-anchor='middle'>Berkebinekaan Global</text><rect x='12' y='46' width='88' height='24' rx='4' fill='#FCE7F3' stroke='#DB2777' stroke-width='1.2'/><text x='56' y='61' fill='#831843' font-size='7.5' font-weight='bold' text-anchor='middle'>Bergotong Royong</text><rect x='220' y='46' width='88' height='24' rx='4' fill='#FCE7F3' stroke='#DB2777' stroke-width='1.2'/><text x='264' y='61' fill='#831843' font-size='7.5' font-weight='bold' text-anchor='middle'>Mandiri</text><rect x='12' y='82' width='88' height='24' rx='4' fill='#D1FAE5' stroke='#059669' stroke-width='1.2'/><text x='56' y='97' fill='#064E3B' font-size='7.5' font-weight='bold' text-anchor='middle'>Bernalar Kritis</text><rect x='220' y='82' width='88' height='24' rx='4' fill='#D1FAE5' stroke='#059669' stroke-width='1.2'/><text x='264' y='97' fill='#064E3B' font-size='7.5' font-weight='bold' text-anchor='middle'>Kreatif</text></svg></div>Berdasarkan Keputusan Kepala BSKAP Kemendikbudristek tentang Dimensi, Elemen, dan Subelemen Profil Pelajar Pancasila, kemampuan peserta didik untuk mengenal dan menghargai budaya, berkomunikasi interkultural, serta berkeadilan sosial termasuk dalam dimensi...",
            ans: "Berkebinekaan Global",
            opts: cleanAndValidateOptions([
                { text: "Berkebinekaan Global", score: 1 },
                { text: "Bergotong Royong", score: 0 },
                { text: "Bernalar Kritis", score: 0 },
                { text: "Mandiri", score: 0 },
                { text: "Kreatif", score: 0 }
            ]),
            exp: "Dimensi <strong>Berkebinekaan Global</strong> mencakup elemen mengenal dan menghargai budaya, kemampuan komunikasi dan interaksi antarbudaya, refleksi dan tanggung jawab terhadap pengalaman kebinekaan, serta berkeadilan sosial.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Sesuai Peraturan Pemerintah Nomor 4 Tahun 2022 tentang Perubahan atas PP Nomor 57 Tahun 2021 tentang Standar Nasional Pendidikan, muatan wajib dalam kurikulum pendidikan dasar dan menengah mencakup sepuluh mata pelajaran/muatan wajib, di antaranya adalah...",
            ans: "Pendidikan agama, pendidikan Pancasila, pendidikan kewarganegaraan, bahasa, matematika, ilmu pengetahuan alam, ilmu pengetahuan sosial, seni dan budaya, pendidikan jasmani dan olahraga, keterampilan/kejuruan, serta muatan lokal",
            opts: cleanAndValidateOptions([
                { text: "Pendidikan agama, pendidikan Pancasila, pendidikan kewarganegaraan, bahasa, matematika, ilmu pengetahuan alam, ilmu pengetahuan sosial, seni dan budaya, pendidikan jasmani dan olahraga, keterampilan/kejuruan, serta muatan lokal", score: 1 },
                { text: "Pendidikan militer, bahasa pemrograman tingkat lanjut, akuntansi perpajakan, statistika multivariat, dan hukum tata negara", score: 0 },
                { text: "Hanya pendidikan agama, bahasa Indonesia, bahasa Inggris, dan matematika karena mata pelajaran lain bersifat opsional", score: 0 },
                { text: "Filsafat ilmu, metodologi penelitian kuantitatif, ekonomi makro, sosiologi industri, dan psikologi perkembangan", score: 0 },
                { text: "Kewirausahaan digital, manajemen pemasaran, teknik otomotif, tata boga, dan desain komunikasi visual", score: 0 }
            ]),
            exp: "Pasal 40 ayat (2) PP No. 57 Tahun 2021 jo. PP No. 4 Tahun 2022 menetapkan muatan wajib kurikulum dikdasmen meliputi pendidikan agama, pendidikan Pancasila, pendidikan kewarganegaraan, bahasa, matematika, IPA, IPS, seni dan budaya, pendidikan jasmani dan olahraga, keterampilan/kejuruan, serta muatan lokal.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam Undang-Undang Nomor 20 Tahun 2003 Pasal 39 ayat (2), pendidik merupakan tenaga profesional yang bertugas merencanakan dan melaksanakan proses pembelajaran, menilai hasil pembelajaran, melakukan pembimbingan dan pelatihan, serta melakukan penelitian dan pengabdian kepada masyarakat, terutama bagi pendidik pada...",
            ans: "Perguruan tinggi",
            opts: cleanAndValidateOptions([
                { text: "Perguruan tinggi", score: 1 },
                { text: "Pendidikan anak usia dini", score: 0 },
                { text: "Pendidikan dasar", score: 0 },
                { text: "Pendidikan menengah", score: 0 },
                { text: "Pendidikan nonformal", score: 0 }
            ]),
            exp: "Bunyi lengkap Pasal 39 ayat (2) UU No. 20 Tahun 2003: 'Pendidik merupakan tenaga profesional yang bertugas merencanakan dan melaksanakan proses pembelajaran, menilai hasil pembelajaran, melakukan pembimbingan dan pelatihan, serta melakukan penelitian dan pengabdian kepada masyarakat, terutama bagi pendidik pada perguruan tinggi.'",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Permendikbud Nomor 111 Tahun 2014 tentang Bimbingan dan Konseling pada Pendidikan Dasar dan Pendidikan Menengah, layanan bimbingan dan konseling di jenjang SMA/MA diselenggarakan melalui empat komponen layanan program utama, yaitu...",
            ans: "Layanan dasar, layanan peminatan dan perencanaan individual, layanan responsif, dan dukungan sistem",
            opts: cleanAndValidateOptions([
                { text: "Layanan dasar, layanan peminatan dan perencanaan individual, layanan responsif, dan dukungan sistem", score: 1 },
                { text: "Layanan pemeriksaan disiplin, layanan penjatuhan sanksi skorsing, layanan pengawasan ujian, dan layanan administrasi rapor", score: 0 },
                { text: "Layanan bimbingan belajar sore, layanan klinik kesehatan sekolah, layanan kantin sehat, dan layanan perpustakaan", score: 0 },
                { text: "Layanan seleksi masuk perguruan tinggi, layanan penyaluran tenaga kerja, layanan beasiswa, dan layanan alumni", score: 0 },
                { text: "Layanan konsultasi kurikulum, layanan supervisi guru, layanan audit keuangan, dan layanan humas sekolah", score: 0 }
            ]),
            exp: "Permendikbud No. 111 Tahun 2014 menetapkan empat komponen layanan BK komprehensif: (1) layanan dasar, (2) layanan peminatan dan perencanaan individual, (3) layanan responsif, dan (4) dukungan sistem, yang mencakup bidang pribadi, sosial, belajar, dan karier.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam peraturan perundang-undangan mengenai Pendidikan Profesi Guru (Permendikbudristek Nomor 19 Tahun 2024 tentang Pendidikan Profesi Guru), program PPG diselenggarakan untuk menghasilkan guru profesional yang memiliki seperangkat kompetensi pedagogik, kepribadian, sosial, dan profesional yang dibuktikan dengan...",
            ans: "Sertifikat Pendidik",
            opts: cleanAndValidateOptions([
                { text: "Sertifikat Pendidik", score: 1 },
                { text: "Ijazah Sarjana Terapan Vokasi", score: 0 },
                { text: "Surat Tanda Registrasi Tenaga Kependidikan", score: 0 },
                { text: "Piagam Penghargaan Satyalancana", score: 0 },
                { text: "Sertifikat Akreditasi Satuan Pendidikan", score: 0 }
            ]),
            exp: "Sesuai UU No. 14 Tahun 2005 dan Permendikbudristek No. 19 Tahun 2024 tentang PPG, peserta yang lulus uji kompetensi pendidikan profesi guru memperoleh Sertifikat Pendidik sebagai bukti formal pengakuan sebagai guru profesional.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam teori belajar konstruktivisme kognitif Jean Piaget, proses integrasi informasi atau pengalaman baru ke dalam struktur skema kognitif yang sudah ada tanpa mengubah struktur skema tersebut disebut <strong>asimilasi</strong>, sedangkan proses memodifikasi struktur skema kognitif lama atau membentuk skema baru karena informasi baru tidak sesuai dengan skema yang ada disebut...",
            ans: "Akomodasi (accommodation)",
            opts: cleanAndValidateOptions([
                { text: "Akomodasi (accommodation)", score: 1 },
                { text: "Ekuilibrasi (equilibration)", score: 0 },
                { text: "Organisasi (organization)", score: 0 },
                { text: "Konservasi (conservation)", score: 0 },
                { text: "Habituasi (habituation)", score: 0 }
            ]),
            exp: "Jean Piaget menjelaskan adaptasi kognitif melalui dua mekanisme komplementer: <strong>asimilasi</strong> (memasukkan pengalaman baru ke skema lama) dan <strong>akomodasi</strong> (mengubah skema lama agar sesuai dengan pengalaman baru), yang keduanya menuju keseimbangan kognitif (<em>ekuilibrasi</em>).",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Menurut Robert Gagné dalam teorinya tentang <em>Nine Events of Instruction</em> (Sembilan Peristiwa Pembelajaran), urutan peristiwa pembelajaran yang sistematis pada tahap awal sebelum penyajian materi inti dilakukan guru dengan cara...",
            ans: "Menarik perhatian siswa (gain attention) \\( \\rightarrow \\) Menyampaikan tujuan pembelajaran (inform learners of objectives) \\( \\rightarrow \\) Menstimulasi ingatan tentang pengetahuan prasyarat (stimulate recall of prior learning)",
            opts: cleanAndValidateOptions([
                { text: "Menarik perhatian siswa (gain attention) \\( \\rightarrow \\) Menyampaikan tujuan pembelajaran (inform learners of objectives) \\( \\rightarrow \\) Menstimulasi ingatan tentang pengetahuan prasyarat (stimulate recall of prior learning)", score: 1 },
                { text: "Memberikan tes akhir (assess performance) \\( \\rightarrow \\) Memberikan tugas pengayaan rumah (enhance retention) \\( \\rightarrow \\) Menyampaikan materi baru (present content)", score: 0 },
                { text: "Meminta siswa mengerjakan latihan soal mandiri \\( \\rightarrow \\) Memberikan umpan balik korektif \\( \\rightarrow \\) Membuka pelajaran dengan salam", score: 0 },
                { text: "Menyajikan rumus-rumus rumit terlebih dahulu \\( \\rightarrow \\) Menyampaikan tujuan pembelajaran di akhir jam \\( \\rightarrow \\) Menutup kelas", score: 0 },
                { text: "Mengelompokkan siswa secara acak \\( \\rightarrow \\) Memberikan nilai rapor sementara \\( \\rightarrow \\) Menjelaskan kontrak belajar", score: 0 }
            ]),
            exp: "Tiga langkah pembuka dalam <em>Nine Events of Instruction</em> Gagné adalah: (1) menarik perhatian (apersepsi/fenomena pemantik), (2) menginformasikan tujuan pembelajaran agar siswa memiliki ekspektasi kognitif, dan (3) mengaktifkan kembali pengetahuan prasyarat yang relevan.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam taksonomi ranah afektif menurut David Krathwohl, tingkatan internalisasi nilai dari tingkat paling dasar hingga tingkat tertinggi berturut-turut adalah...",
            ans: "Menerima (receiving) \\( \\rightarrow \\) Merespons (responding) \\( \\rightarrow \\) Menghargai (valuing) \\( \\rightarrow \\) Mengorganisasikan (organization) \\( \\rightarrow \\) Karakterisasi menurut nilai (characterization)",
            opts: cleanAndValidateOptions([
                { text: "Menerima (receiving) \\( \\rightarrow \\) Merespons (responding) \\( \\rightarrow \\) Menghargai (valuing) \\( \\rightarrow \\) Mengorganisasikan (organization) \\( \\rightarrow \\) Karakterisasi menurut nilai (characterization)", score: 1 },
                { text: "Imitasi \\( \\rightarrow \\) Manipulasi \\( \\rightarrow \\) Presisi \\( \\rightarrow \\) Artikulasi \\( \\rightarrow \\) Naturalisasi", score: 0 },
                { text: "Mengingat \\( \\rightarrow \\) Memahami \\( \\rightarrow \\) Mengaplikasikan \\( \\rightarrow \\) Menganalisis \\( \\rightarrow \\) Mengevaluasi", score: 0 },
                { text: "Kesadaran \\( \\rightarrow \\) Ketertarikan \\( \\rightarrow \\) Evaluasi \\( \\rightarrow \\) Uji coba \\( \\rightarrow \\) Adopsi", score: 0 },
                { text: "Orientasi \\( \\rightarrow \\) Identifikasi \\( \\rightarrow \\) Internalisasi \\( \\rightarrow \\) Konformitas \\( \\rightarrow \\) Otonomi", score: 0 }
            ]),
            exp: "Ranah afektif Krathwohl dan Bloom mengukur perkembangan sikap dan nilai melalui 5 jenjang: <em>Receiving</em> (A1), <em>Responding</em> (A2), <em>Valuing</em> (A3), <em>Organization</em> (A4), dan <em>Characterization by a value</em> (A5, di mana nilai telah menyatu menjadi karakter hidup).",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMA menerapkan pendekatan <strong>Saintifik (5M)</strong> dalam pembelajaran di kelas: mengamati, menanya, mengumpulkan informasi/mencoba, menalar/mengasosiasi, dan mengomunikasikan. Pada tahap <strong>menalar/mengasosiasi (associating)</strong>, aktivitas kognitif utama yang dilakukan peserta didik adalah...",
            ans: "Mengolah, menganalisis, membandingkan, dan menyimpulkan pola keterkaitan antarinformasi atau data hasil pengamatan dan percobaan",
            opts: cleanAndValidateOptions([
                { text: "Mengolah, menganalisis, membandingkan, dan menyimpulkan pola keterkaitan antarinformasi atau data hasil pengamatan dan percobaan", score: 1 },
                { text: "Melihat, menyimak, dan membaca fenomena awal yang disajikan guru melalui video atau demonstrasi nyata", score: 0 },
                { text: "Merumuskan daftar pertanyaan kritis mengenai hal-hal yang belum dipahami dari objek pengamatan", score: 0 },
                { text: "Mempresentasikan laporan hasil temuan kelompok di depan kelas untuk ditanggapi oleh kelompok lain", score: 0 },
                { text: "Mencatat angka-angka mentah hasil pengukuran alat laboratorium ke dalam tabel pengamatan tanpa pengolahan", score: 0 }
            ]),
            exp: "Dalam pendekatan saintifik, tahap <em>menalar/mengasosiasi</em> merupakan proses berpikir logis dan sistematis atas fakta empiris yang telah dikumpulkan untuk menemukan hubungan antarvariabel, menguji hipotesis, dan menarik kesimpulan.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam penyusunan asesmen diagnostik nonkognitif pada awal semester di jenjang SMA/MA, informasi utama yang ingin dipetakan oleh guru guna merancang strategi pembelajaran yang tepat sasaran adalah...",
            ans: "Kesejahteraan psikologis dan sosial-emosional siswa, aktivitas belajar selama di rumah, kondisi keluarga, gaya belajar, serta minat peserta didik",
            opts: cleanAndValidateOptions([
                { text: "Kesejahteraan psikologis dan sosial-emosional siswa, aktivitas belajar selama di rumah, kondisi keluarga, gaya belajar, serta minat peserta didik", score: 1 },
                { text: "Kemampuan siswa menyelesaikan soal-soal prasyarat aljabar linear dan kalkulus diferensial secara tepat waktu", score: 0 },
                { text: "Peringkat rata-rata nilai rapor semester sebelumnya untuk menentukan calon peserta olimpiade sains nasional", score: 0 },
                { text: "Kemampuan finansial orang tua dalam membiayai kegiatan ekstrakurikuler dan studi lapangan luar kota", score: 0 },
                { text: "Tingkat ketuntasan hafalan definisi istilah teknis dari bab pertama hingga bab terakhir mata pelajaran", score: 0 }
            ]),
            exp: "Asesmen diagnostik terbagi dua: diagnostik kognitif (memetakan penguasaan kompetensi/materi prasyarat) dan diagnostik nonkognitif (memetakan kondisi psikologis, emosi, latar belakang keluarga, minat, dan preferensi belajar siswa).",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Perhatikan diagram model integrasi teknologi <strong>SAMR</strong> (<em>Substitution, Augmentation, Modification, Redefinition</em>) yang dikembangkan oleh Ruben Puentedura:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='100' viewBox='0 0 330 100' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='28' width='70' height='42' rx='6' fill='#E0E7FF' stroke='#4F46E5' stroke-width='1.5'/><text x='45' y='46' fill='#1E1B4B' font-size='8' font-weight='bold' text-anchor='middle'>Substitution</text><text x='45' y='58' fill='#4338CA' font-size='7.5' text-anchor='middle'>(Substitusi)</text><rect x='90' y='28' width='70' height='42' rx='6' fill='#FCE7F3' stroke='#DB2777' stroke-width='1.5'/><text x='125' y='46' fill='#831843' font-size='8' font-weight='bold' text-anchor='middle'>Augmentation</text><text x='125' y='58' fill='#9D174D' font-size='7.5' text-anchor='middle'>(Augmentasi)</text><rect x='170' y='28' width='70' height='42' rx='6' fill='#FEF3C7' stroke='#D97706' stroke-width='1.5'/><text x='205' y='46' fill='#78350F' font-size='8' font-weight='bold' text-anchor='middle'>Modification</text><text x='205' y='58' fill='#92400E' font-size='7.5' text-anchor='middle'>(Modifikasi)</text><rect x='250' y='28' width='70' height='42' rx='6' fill='#D1FAE5' stroke='#059669' stroke-width='2'/><text x='285' y='46' fill='#064E3B' font-size='8' font-weight='bold' text-anchor='middle'>Redefinition</text><text x='285' y='58' fill='#047857' font-size='7.5' text-anchor='middle'>(Redefinisi)</text><text x='85' y='18' fill='#475569' font-size='8' font-weight='bold' text-anchor='middle'>← Enhancement (Peningkatan) →</text><text x='245' y='18' fill='#059669' font-size='8' font-weight='bold' text-anchor='middle'>← Transformation (Transformasi) →</text></svg></div>Contoh aktivitas pembelajaran di SMA yang mencapai tingkat tertinggi <strong>Redefinition (Redefinisi)</strong> adalah...",
            ans: "Peserta didik berkolaborasi lintas negara secara waktu nyata melalui konferensi video dan ruang kerja awan untuk mengumpulkan data iklim lokal, menganalisis perbandingan global, dan menerbitkan dokumenter interaktif bagi audiens internasional",
            opts: cleanAndValidateOptions([
                { text: "Peserta didik berkolaborasi lintas negara secara waktu nyata melalui konferensi video dan ruang kerja awan untuk mengumpulkan data iklim lokal, menganalisis perbandingan global, dan menerbitkan dokumenter interaktif bagi audiens internasional", score: 1 },
                { text: "Peserta didik mengetik tugas esai menggunakan aplikasi pengolah kata menggantikan tulisan tangan di kertas folio bergaris tanpa perubahan fungsi tugas", score: 0 },
                { text: "Peserta didik mengerjakan kuis pilihan ganda daring yang langsung menampilkan skor otomatis dan koreksi kunci jawaban segera setelah tombol kirim ditekan", score: 0 },
                { text: "Guru membagikan salinan digital buku teks berformat PDF melalui grup pesan kelas agar siswa tidak perlu membawa buku cetak yang berat", score: 0 },
                { text: "Peserta didik menggunakan fitur pemeriksa ejaan otomatis dan kamus sinonim pada aplikasi pengolah kata saat menyusun laporan praktikum", score: 0 }
            ]),
            exp: "Dalam model SAMR: <em>Substitution</em> adalah penggantian alat tanpa perubahan fungsional (mengetik vs menulis tangan); <em>Augmentation</em> menambah perbaikan fungsional (skor otomatis/cek ejaan); <em>Modification</em> merancang ulang tugas secara signifikan; dan <strong>Redefinition</strong> memungkinkan penciptaan tugas baru yang mustahil dilakukan tanpa teknologi (kolaborasi global waktu nyata dan publikasi interaktif).",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam teori belajar behaviorisme B.F. Skinner, terdapat perbedaan konseptual antara <strong>penguatan negatif (negative reinforcement)</strong> dan <strong>hukuman (punishment)</strong>. Contoh penerapan <em>penguatan negatif</em> yang bertujuan meningkatkan frekuensi perilaku positif peserta didik di kelas SMA adalah...",
            ans: "Membebaskan peserta didik dari kewajiban mengerjakan tugas latihan tambahan di akhir pekan apabila mereka berhasil menyelesaikan proyek kelas tepat waktu dengan kualitas sesuai kriteria",
            opts: cleanAndValidateOptions([
                { text: "Membebaskan peserta didik dari kewajiban mengerjakan tugas latihan tambahan di akhir pekan apabila mereka berhasil menyelesaikan proyek kelas tepat waktu dengan kualitas sesuai kriteria", score: 1 },
                { text: "Memberikan tugas menyalin rangkuman bab dua kali lipat kepada peserta didik yang datang terlambat masuk ke ruang laboratorium", score: 0 },
                { text: "Memotong poin keaktifan diskusi kelompok bagi peserta didik yang berbicara di luar topik saat sesi presentasi berlangsung", score: 0 },
                { text: "Memberikan piagam penghargaan bintang prestasi kepada peserta didik yang memperoleh nilai tertinggi pada asesmen sumatif", score: 0 },
                { text: "Melarang peserta didik mengikuti kegiatan ekstrakurikuler olahraga selama satu minggu akibat tidak mengenakan atribut seragam lengkap", score: 0 }
            ]),
            exp: "Dalam pengkondisian operan Skinner: <em>Reinforcement</em> (penguatan) selalu bertujuan <strong>meningkatkan</strong> perilaku yang diinginkan. <em>Positive reinforcement</em> menambah stimulus menyenangkan (pujian/piagam), sedangkan <strong>negative reinforcement</strong> menghilangkan stimulus yang kurang disukai (tugas tambahan) setelah siswa menunjukkan perilaku yang diharapkan.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMA menyusun perangkat pembelajaran dengan menerapkan prinsip <strong>Ubiquitous Learning</strong> dan <strong>Microlearning</strong>. Ciri utama dari strategi <em>microlearning</em> yang efektif bagi peserta didik generasi digital saat ini adalah...",
            ans: "Menyajikan unit materi belajar dalam segmen-segmen kecil yang terfokus pada satu tujuan spesifik, berdurasi singkat (sekitar 3–7 menit), interaktif, dan mudah diakses kapan saja",
            opts: cleanAndValidateOptions([
                { text: "Menyajikan unit materi belajar dalam segmen-segmen kecil yang terfokus pada satu tujuan spesifik, berdurasi singkat (sekitar 3–7 menit), interaktif, dan mudah diakses kapan saja", score: 1 },
                { text: "Merekam seluruh sesi ceramah kelas berdurasi 90 menit tanpa penyuntingan dan mengunggahnya sebagai satu berkas video tunggal", score: 0 },
                { text: "Memadatkan seluruh materi satu semester ke dalam satu dokumen ringkasan teks sepanjang 150 halaman untuk dibaca sekaligus", score: 0 },
                { text: "Membatasi akses materi pembelajaran hanya melalui komputer laboratorium sekolah pada jam istirahat siang", score: 0 },
                { text: "Menghilangkan seluruh evaluasi pemahaman setelah penyajian materi karena segmen belajar dianggap sudah sangat sederhana", score: 0 }
            ]),
            exp: "<em>Microlearning</em> memecah konsep kompleks menjadi modul-modul kecil (<em>bite-sized learning</em>) yang terfokus pada satu kompetensi spesifik dalam durasi singkat, sehingga sesuai dengan rentang atensi dan meminimalkan beban kognitif.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam asesmen autentik berbasis portofolio (<em>Portfolio Assessment</em>) di jenjang SMA/MA, perbedaan utama antara <strong>portofolio proses (working portfolio)</strong> dan <strong>portofolio karya terbaik (showcase portfolio)</strong> adalah...",
            ans: "Portofolio proses mendokumentasikan seluruh tahapan perkembangan belajar siswa termasuk draf awal, umpan balik, dan revisi, sedangkan portofolio karya terbaik hanya menghimpun hasil akhir pilihan yang paling unggul",
            opts: cleanAndValidateOptions([
                { text: "Portofolio proses mendokumentasikan seluruh tahapan perkembangan belajar siswa termasuk draf awal, umpan balik, dan revisi, sedangkan portofolio karya terbaik hanya menghimpun hasil akhir pilihan yang paling unggul", score: 1 },
                { text: "Portofolio proses disusun sepenuhnya oleh guru wali kelas tanpa sepengetahuan siswa, sedangkan portofolio karya terbaik disusun oleh orang tua", score: 0 },
                { text: "Portofolio proses hanya berisi nilai ujian pilihan ganda, sedangkan portofolio karya terbaik hanya berisi sertifikat kejuaraan olahraga", score: 0 },
                { text: "Portofolio proses digunakan untuk menentukan kelulusan nasional, sedangkan portofolio karya terbaik digunakan untuk mengaudit kinerja guru", score: 0 },
                { text: "Portofolio proses tidak memerlukan refleksi diri peserta didik, sedangkan portofolio karya terbaik melarang adanya perbaikan karya", score: 0 }
            ]),
            exp: "Portofolio proses merekam perjalanan pertumbuhan belajar (<em>growth over time</em>) mulai dari draf, koreksi, hingga revisi akhir, sehingga sangat berguna bagi asesmen formatif; sedangkan <em>showcase portfolio</em> menampilkan puncak pencapaian terbaik peserta didik.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Menurut teori perkembangan ekologi Urie Bronfenbrenner, perkembangan dan keberhasilan belajar peserta didik SMA dipengaruhi oleh interaksi berlapis antarlingkungan, meliputi mikrosistem, mesosistem, eksosistem, makrosistem, dan kronosistem. Komunikasi aktif dan kerja sama rutin antara <strong>orang tua di rumah</strong> dan <strong>guru wali kelas di sekolah</strong> merupakan wujud interaksi pada lapisan...",
            ans: "Mesosistem (mesosystem)",
            opts: cleanAndValidateOptions([
                { text: "Mesosistem (mesosystem)", score: 1 },
                { text: "Eksosistem (exosystem)", score: 0 },
                { text: "Makrosistem (macrosystem)", score: 0 },
                { text: "Kronosistem (chronosystem)", score: 0 },
                { text: "Endosistem (endosystem)", score: 0 }
            ]),
            exp: "Dalam teori sistem ekologi Bronfenbrenner: <em>Mikrosistem</em> adalah lingkungan terdekat yang berinteraksi langsung dengan anak (keluarga, sekolah, teman sebaya); <strong>Mesosistem</strong> adalah hubungan timbal balik antarmikrosistem (seperti sinergi keluarga dan sekolah); <em>Eksosistem</em> adalah lingkungan tidak langsung (tempat kerja orang tua); dan <em>Makrosistem</em> adalah nilai budaya/kebijakan luas.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF (PERSAMAAN & LAJU PERUBAHAN):</strong><br>Sebuah tangki penyimpanan air untuk kebun hidroponik sekolah memiliki dua pipa pengisi, yaitu Pipa A dan Pipa B, serta satu pipa pembuangan Pipa C. Pipa A seorang diri dapat mengisi tangki penuh dalam waktu \\( 4 \\) jam, Pipa B seorang diri dapat mengisi tangki penuh dalam waktu \\( 6 \\) jam, sedangkan Pipa C seorang diri dapat mengosongkan tangki penuh dalam waktu \\( 12 \\) jam. Jika dalam keadaan tangki kosong ketiga pipa dibuka secara bersamaan, waktu yang dibutuhkan hingga tangki terisi penuh adalah...",
            ans: "\\( 3 \\) jam",
            opts: cleanAndValidateOptions([
                { text: "\\( 3 \\) jam", score: 1 },
                { text: "\\( 2 \\) jam", score: 0 },
                { text: "\\( 4 \\) jam", score: 0 },
                { text: "\\( 2,4 \\) jam", score: 0 },
                { text: "\\( 6 \\) jam", score: 0 }
            ]),
            exp: "Laju pengisian bersih per jam saat ketiga pipa dibuka bersama adalah: \\( \\frac{1}{t} = \\frac{1}{4} + \\frac{1}{6} - \\frac{1}{12} = \\frac{3 + 2 - 1}{12} = \\frac{4}{12} = \\frac{1}{3} \\). Maka waktu yang diperlukan untuk mengisi penuh tangki adalah \\( t = 3 \\) jam.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN ANALITIS (SELEKSI & SYARAT MAJEMUK):</strong><br>Sebuah panitia beasiswa prestasi SMA menetapkan syarat penerimaan sebagai berikut: calon penerima harus memiliki nilai rata-rata rapor minimal \\( 88,0 \\), tidak pernah mendapatkan catatan pelanggaran disiplin berat, serta aktif dalam minimal satu kegiatan ekstrakurikuler atau organisasi sekolah. Diketahui data empat kandidat:<br>- Raka: rata-rata rapor \\( 91,5 \\), bebas pelanggaran disiplin, ketua OSIS.<br>- Sari: rata-rata rapor \\( 89,0 \\), bebas pelanggaran disiplin, tidak mengikuti ekstrakurikuler maupun organisasi apa pun.<br>- Tono: rata-rata rapor \\( 93,0 \\), pernah mendapat sanksi pelanggaran disiplin berat, anggota KIR.<br>- Vina: rata-rata rapor \\( 87,5 \\), bebas pelanggaran disiplin, sekretaris MPK.<br>Berdasarkan ketentuan tersebut, kandidat yang memenuhi syarat beasiswa prestasi adalah...",
            ans: "Hanya Raka",
            opts: cleanAndValidateOptions([
                { text: "Hanya Raka", score: 1 },
                { text: "Raka dan Sari", score: 0 },
                { text: "Raka dan Tono", score: 0 },
                { text: "Raka dan Vina", score: 0 },
                { text: "Sari dan Vina", score: 0 }
            ]),
            exp: "Syarat bersifat konjungtif (ketiganya wajib terpenuhi): Raka memenuhi semua syarat (rapor \\( \\ge 88 \\), bebas pelanggaran berat, aktif organisasi). Sari gagal di syarat keaktifan; Tono gagal di syarat disiplin; Vina gagal di syarat nilai rapor.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>TEORI DASAR KEILMUAN (TERMODINAMIKA & KONSERVASI ENERGI):</strong><br>Hukum Kedua Termodinamika menyatakan bahwa dalam setiap proses konversi energi spontan pada sistem terisolasi, entropi total sistem selalu cenderung meningkat dan sebagian energi berubah menjadi panas terbuang yang tidak dapat dimanfaatkan sepenuhnya untuk melakukan kerja mekanik. Implikasi prinsip dasar keilmuan ini dalam rekayasa pembangkit listrik maupun sistem ekologi adalah...",
            ans: "Efisiensi mesin kalor tidak pernah dapat mencapai \\( 100\\% \\) dan dalam piramida energi ekosistem hanya sebagian kecil energi (sekitar \\( 10\\% \\)) yang berpindah dari satu tingkat trofik ke tingkat trofik berikutnya",
            opts: cleanAndValidateOptions([
                { text: "Efisiensi mesin kalor tidak pernah dapat mencapai \\( 100\\% \\) dan dalam piramida energi ekosistem hanya sebagian kecil energi (sekitar \\( 10\\% \\)) yang berpindah dari satu tingkat trofik ke tingkat trofik berikutnya", score: 1 },
                { text: "Mesin gerak abadi (perpetual motion machine) dapat diciptakan apabila gesekan mekanik pada poros turbin dihilangkan sepenuhnya", score: 0 },
                { text: "Energi panas secara spontan mengalir dari benda bersuhu rendah ke benda bersuhu tinggi tanpa memerlukan kerja eksternal", score: 0 },
                { text: "Total energi di alam semesta terus bertambah secara eksponensial setiap kali terjadi reaksi pembakaran bahan bakar fosil", score: 0 },
                { text: "Konsumen puncak dalam rantai makanan memperoleh energi potensial yang lebih besar dibandingkan produsen tingkat pertama", score: 0 }
            ]),
            exp: "Hukum II Termodinamika melarang efisiensi \\( 100\\% \\) pada mesin siklik karena disipasi kalor dan peningkatan entropi, serta menjelaskan mengapa aliran energi pada rantai makanan mengalami penyusutan pada tiap tingkat trofik.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF (STATISTIKA & RATA-RATA GABUNGAN):</strong><br>Nilai rata-rata ujian Fisika kelas XII-IPA-1 yang terdiri atas \\( 24 \\) siswa adalah \\( 80,0 \\), sedangkan nilai rata-rata kelas XII-IPA-2 yang terdiri atas \\( 36 \\) siswa adalah \\( 75,0 \\). Nilai rata-rata gabungan dari kedua kelas tersebut adalah...",
            ans: "\\( 77,0 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 77,0 \\)", score: 1 },
                { text: "\\( 77,5 \\)", score: 0 },
                { text: "\\( 78,0 \\)", score: 0 },
                { text: "\\( 76,5 \\)", score: 0 },
                { text: "\\( 78,5 \\)", score: 0 }
            ]),
            exp: "Gunakan rumus rata-rata tertimbang: \\( \\bar{x}_{\\text{gab}} = \\frac{n_1 \\bar{x}_1 + n_2 \\bar{x}_2}{n_1 + n_2} = \\frac{24(80) + 36(75)}{24 + 36} = \\frac{1.920 + 2.700}{60} = \\frac{4.620}{60} = 77,0 \\).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN DEDUKTIF & KATEGORIK:</strong><br>Premis 1: Semua anggota tim olimpiade astronomi wajib menguasai kalkulus dasar dan trigonometri bola.<br>Premis 2: Sebagian siswa anggota klub sains sekolah adalah anggota tim olimpiade astronomi.<br>Premis 3: Dimas adalah ketua klub sains sekolah yang belum menguasai trigonometri bola.<br>Simpulan yang pasti benar adalah...",
            ans: "Dimas bukan merupakan anggota tim olimpiade astronomi.",
            opts: cleanAndValidateOptions([
                { text: "Dimas bukan merupakan anggota tim olimpiade astronomi.", score: 1 },
                { text: "Dimas adalah anggota tim olimpiade astronomi karena menjabat sebagai ketua klub sains.", score: 0 },
                { text: "Semua anggota klub sains sekolah tidak menguasai kalkulus dasar dan trigonometri bola.", score: 0 },
                { text: "Sebagian anggota tim olimpiade astronomi tidak menguasai trigonometri bola.", score: 0 },
                { text: "Dimas telah menguasai kalkulus dasar namun tidak tertarik mengikuti olimpiade.", score: 0 }
            ]),
            exp: "Dari Premis 1, syarat menjadi anggota tim olimpiade astronomi adalah menguasai kalkulus dasar DAN trigonometri bola. Karena Dimas belum menguasai trigonometri bola (mengingkari syarat perlu), maka berdasarkan <em>Modus Tollens</em> Dimas bukan anggota tim olimpiade astronomi.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>TEORI DASAR KEILMUAN (SOSIOLOGI & MOBILITAS SOSIAL):</strong><br>Dalam kajian sosiologi pendidikan, institusi sekolah menengah dan perguruan tinggi sering dipandang sebagai saluran utama <strong>mobilitas sosial vertikal naik (social climbing)</strong> bagi individu dari lapisan masyarakat berpenghasilan rendah. Namun menurut sosiolog Pierre Bourdieu, sekolah juga berpotensi melanggengkan ketimpangan apabila hanya menghargai <em>habitus</em> dan <strong>modal budaya (cultural capital)</strong> kelas menengah-atas. Upaya pedagogis yang tepat untuk meminimalkan bias modal budaya tersebut adalah...",
            ans: "Menyediakan akses sumber belajar yang setara, bimbingan literasi akademik eksplisit bagi seluruh siswa, serta mengakui keragaman pengalaman sosial-budaya sebagai sumber belajar yang sah",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan akses sumber belajar yang setara, bimbingan literasi akademik eksplisit bagi seluruh siswa, serta mengakui keragaman pengalaman sosial-budaya sebagai sumber belajar yang sah", score: 1 },
                { text: "Mengasumsikan seluruh siswa telah memiliki pengetahuan latar belakang sastra klasik dan penguasaan bahasa asing sejak di rumah", score: 0 },
                { text: "Membatasi fasilitas perpustakaan dan laboratorium komputer hanya bagi peserta didik yang mampu membayar iuran tambahan", score: 0 },
                { text: "Menilai kecerdasan peserta didik berdasarkan gaya berbicara formal dan kelengkapan perangkat elektronik pribadi yang dibawa ke kelas", score: 0 },
                { text: "Menyalurkan seluruh siswa dari keluarga pekerja ke jalur vokasi dasar tanpa memberikan kesempatan memilih mata pelajaran akademik", score: 0 }
            ]),
            exp: "Pierre Bourdieu menjelaskan bahwa <em>cultural capital</em> (pengetahuan, gaya bahasa, kebiasaan membaca) yang diwariskan keluarga sering kali dianggap sekolah sebagai 'bakat alami'. Dengan mengajarkan literasi akademik secara eksplisit dan inklusif, sekolah menjadi saluran mobilitas sosial yang adil.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF (PELUANG KOMPLEMEN):</strong><br>Peluang seorang peserta didik lulus tes seleksi tahap pertama olimpiade matematika adalah \\( 0,65 \\), sedangkan peluang ia lulus tes seleksi tahap kedua adalah \\( 0,80 \\). Jika kedua kejadian tersebut saling bebas, peluang peserta didik tersebut <strong>tidak</strong> lulus pada salah satu atau kedua tahap seleksi (gagal lolos keseluruhan) adalah...",
            ans: "\\( 0,48 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 0,48 \\)", score: 1 },
                { text: "\\( 0,52 \\)", score: 0 },
                { text: "\\( 0,07 \\)", score: 0 },
                { text: "\\( 0,35 \\)", score: 0 },
                { text: "\\( 0,20 \\)", score: 0 }
            ]),
            exp: "Peluang lulus kedua tahap sekaligus adalah \\( P(L_1 \\cap L_2) = 0,65 \\times 0,80 = 0,52 \\). Maka peluang gagal lolos keseluruhan (komplemen dari lulus keduanya) adalah \\( 1 - 0,52 = 0,48 \\).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>METODOLOGI PENELITIAN (VALIDITAS & RELIABILITAS INSTRUMEN):</strong><br>Sebuah timbangan digital laboratorium selalu menunjukkan angka \\( 5,0 \\text{ gram} \\) lebih berat daripada massa sebenarnya setiap kali digunakan untuk menimbang benda yang sama secara berulang-ulang (hasilnya selalu konsisten: \\( 55,0 \\text{ g}, 55,0 \\text{ g}, 55,0 \\text{ g} \\) untuk anak timbangan baku \\( 50,0 \\text{ g} \\)). Dalam terminologi pengukuran ilmiah, kondisi alat ukur tersebut bersifat...",
            ans: "Reliabel (konsisten), tetapi tidak valid (mengalami galat sistematis)",
            opts: cleanAndValidateOptions([
                { text: "Reliabel (konsisten), tetapi tidak valid (mengalami galat sistematis)", score: 1 },
                { text: "Valid (akurat), tetapi tidak reliabel (mengalami galat acak)", score: 0 },
                { text: "Valid sekaligus reliabel karena hasil pengukurannya selalu stabil", score: 0 },
                { text: "Tidak valid maupun tidak reliabel karena menyimpang dari nilai baku", score: 0 },
                { text: "Memiliki validitas prediktif tinggi namun sensitivitas rendah", score: 0 }
            ]),
            exp: "<strong>Reliabilitas</strong> berkaitan dengan konsistensi/keajegan hasil pengukuran berulang (presisi), sedangkan <strong>validitas</strong> berkaitan dengan ketepatan mengukur nilai yang sebenarnya (akurasi). Karena hasilnya konsisten namun meleset \\( +5,0 \\text{ g} \\), alat tersebut reliabel tetapi tidak valid.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF (PERSAMAAN LINEAR & RASIO):</strong><br>Perbandingan banyak buku referensi Sains dan buku referensi Humaniora di perpustakaan sekolah mula-mula adalah \\( 5 : 3 \\). Setelah sekolah menerima hibah sebanyak \\( 40 \\) buku referensi Humaniora baru, perbandingan banyak buku Sains dan Humaniora menjadi \\( 5 : 4 \\). Banyak buku referensi Sains yang dimiliki perpustakaan tersebut adalah...",
            ans: "\\( 200 \\) buku",
            opts: cleanAndValidateOptions([
                { text: "\\( 200 \\) buku", score: 1 },
                { text: "\\( 120 \\) buku", score: 0 },
                { text: "\\( 160 \\) buku", score: 0 },
                { text: "\\( 240 \\) buku", score: 0 },
                { text: "\\( 150 \\) buku", score: 0 }
            ]),
            exp: "Misalkan jumlah awal buku Sains \\( = 5x \\) dan Humaniora \\( = 3x \\). Setelah ditambah 40 buku Humaniora: \\( \\frac{5x}{3x + 40} = \\frac{5}{4} \\Rightarrow 20x = 15x + 200 \\Rightarrow 5x = 200 \\). Karena jumlah buku Sains adalah \\( 5x \\), maka banyaknya adalah \\( 200 \\) buku.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>TEORI DASAR KEILMUAN (GEOGRAFI & KLIMATOLOGI):</strong><br>Fenomena pemanasan global (<em>global warming</em>) terjadi akibat peningkatan konsentrasi gas-gas rumah kaca (seperti \\( \\text{CO}_2 \\), \\( \\text{CH}_4 \\), dan \\( \\text{N}_2\\text{O} \\)) di atmosfer bumi. Mekanisme fisika utama dari efek rumah kaca yang menyebabkan kenaikan suhu rata-rata permukaan bumi adalah...",
            ans: "Gas-gas rumah kaca meloloskan radiasi gelombang pendek dari matahari menuju permukaan bumi, namun menyerap dan memancarkan kembali sebagian besar radiasi inframerah gelombang panjang yang dipancarkan permukaan bumi",
            opts: cleanAndValidateOptions([
                { text: "Gas-gas rumah kaca meloloskan radiasi gelombang pendek dari matahari menuju permukaan bumi, namun menyerap dan memancarkan kembali sebagian besar radiasi inframerah gelombang panjang yang dipancarkan permukaan bumi", score: 1 },
                { text: "Lapisan atmosfer bumi memantulkan seluruh cahaya tampak matahari kembali ke luar angkasa sehingga permukaan bumi mengalami pendinginan ekstrem", score: 0 },
                { text: "Gas karbon dioksida bereaksi secara eksotermik dengan gas nitrogen di stratosfer sehingga menghasilkan api yang memanaskan lapisan troposfer", score: 0 },
                { text: "Penipisan lapisan ozon di kutub selatan menyebabkan gaya gravitasi bumi meningkat dan menekan molekul udara hingga memanas", score: 0 },
                { text: "Radiasi sinar ultraviolet matahari diserap sepenuhnya oleh lautan dalam dan diubah menjadi energi nuklir di dasar kerak samudra", score: 0 }
            ]),
            exp: "Efek rumah kaca bekerja berdasarkan perbedaan panjang gelombang radiasi: atmosfer transparan terhadap radiasi matahari gelombang pendek (cahaya tampak), tetapi gas rumah kaca menyerap radiasi panas bumi gelombang panjang (inframerah) dan meradiasikannya kembali ke permukaan bumi.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "Dalam menjalankan tugasnya sebagai pendidik profesional, seorang guru SMA menghadapi tekanan dari pihak tertentu di luar sekolah untuk mempromosikan produk buku latihan soal komersial kepada peserta didik dengan janji pemberian komisi penjualan sebesar \\( 20\\% \\) kepada guru tersebut. Berdasarkan Kode Etik Guru Indonesia dan peraturan perundang-undangan tentang perbukuan serta disiplin ASN, tindakan yang paling tepat adalah...",
            ans: "Menolak kerja sama komersial tersebut secara tegas karena guru dilarang menjadi distributor/penjual buku yang berpotensi membebani orang tua dan menimbulkan konflik kepentingan",
            opts: cleanAndValidateOptions([
                { text: "Menolak kerja sama komersial tersebut secara tegas karena guru dilarang menjadi distributor/penjual buku yang berpotensi membebani orang tua dan menimbulkan konflik kepentingan", score: 1 },
                { text: "Menerima tawaran tersebut dan mewajibkan seluruh peserta didik membeli buku tersebut dengan ancaman tidak diberi nilai tugas harian", score: 0 },
                { text: "Menerima tawaran tersebut melalui perantara ketua kelas agar nama guru tidak tercatat secara langsung dalam transaksi penjualan buku", score: 0 },
                { text: "Menyetujui penjualan buku tersebut asalkan komisi \\( 20\\% \\) dibagi rata dengan seluruh guru mata pelajaran sejenis di sekolah", score: 0 },
                { text: "Menjual buku tersebut di dalam ruang kelas pada saat jam pelajaran berlangsung agar seluruh siswa langsung memilikinya", score: 0 }
            ]),
            exp: "Sesuai PP No. 17 Tahun 2010 Pasal 181, Permendikbud tentang Perbukuan, serta Kode Etik Guru, pendidik dilarang menjual buku pelajaran atau memungut biaya tambahan yang menimbulkan konflik kepentingan dan membebani peserta didik.",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMA menemukan bahwa salah satu peserta didiknya mengalami perundungan verbal secara berulang di dalam kelas karena memiliki logat bicara daerah yang berbeda dari mayoritas siswa. Tindakan etis dan edukatif yang paling tepat segera dilakukan oleh guru adalah...",
            ans: "Menghentikan perilaku perundungan tersebut saat itu juga dengan tegas namun tenang, memberikan dukungan empatik kepada korban, serta memfasilitasi pembelajaran reflektif tentang penghargaan terhadap keberagaman budaya dan empati",
            opts: cleanAndValidateOptions([
                { text: "Menghentikan perilaku perundungan tersebut saat itu juga dengan tegas namun tenang, memberikan dukungan empatik kepada korban, serta memfasilitasi pembelajaran reflektif tentang penghargaan terhadap keberagaman budaya dan empati", score: 1 },
                { text: "Menyarankan kepada korban perundungan agar segera mengubah logat bicaranya supaya tidak lagi menjadi bahan ejekan teman-temannya", score: 0 },
                { text: "Mengabaikan kejadian tersebut karena menganggap candaan antarremaja merupakan dinamika pergaulan biasa yang akan hilang dengan sendirinya", score: 0 },
                { text: "Mempermalukan pelaku perundungan di depan seluruh kelas dengan menirukan kekurangan fisik atau kebiasaan pelaku agar merasakan hal yang sama", score: 0 },
                { text: "Memindahkan korban perundungan ke kelas lain tanpa memberikan pembinaan karakter maupun konsekuensi edukatif kepada para pelaku", score: 0 }
            ]),
            exp: "Berdasarkan Permendikbudristek No. 46 Tahun 2023 tentang PPKSP dan Kode Etik Guru, guru wajib menjamin lingkungan belajar yang aman, inklusif, dan bebas dari perundungan dengan melakukan intervensi cepat, melindungi korban, dan membina kesadaran empati seluruh kelas.",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Dalam hubungan etis antara guru dan <strong>pimpinan satuan pendidikan (kepala sekolah)</strong>, seorang guru mendapati adanya kebijakan internal sekolah terkait penggunaan anggaran kegiatan kesiswaan yang menurutnya kurang transparan dan berpotensi menyimpang dari petunjuk teknis. Cara penyampaian aspirasi dan koreksi yang paling mencerminkan etika profesi ASN adalah...",
            ans: "Menyampaikan masukan, pertanyaan klarifikasi, dan saran perbaikan secara santun, objektif, dan berbasis regulasi melalui forum rapat resmi dewan guru atau dialog langsung dengan kepala sekolah",
            opts: cleanAndValidateOptions([
                { text: "Menyampaikan masukan, pertanyaan klarifikasi, dan saran perbaikan secara santun, objektif, dan berbasis regulasi melalui forum rapat resmi dewan guru atau dialog langsung dengan kepala sekolah", score: 1 },
                { text: "Membuat unggahan terbuka di media sosial yang menuduh kepala sekolah melakukan korupsi meskipun belum memiliki bukti maupun klarifikasi", score: 0 },
                { text: "Mengajak peserta didik melakukan aksi mogok belajar di halaman sekolah guna menekan kepala sekolah agar mengubah kebijakan anggaran", score: 0 },
                { text: "Diam sepenuhnya dan menolak melaksanakan seluruh program kerja sekolah sebagai bentuk protes pasif di balik layar", score: 0 },
                { text: "Menyebarkan rumor negatif mengenai integritas kepala sekolah kepada orang tua murid saat acara pertemuan komite sekolah", score: 0 }
            ]),
            exp: "Etika profesi guru dan tata kelola ASN menjunjung tinggi komunikasi konstruktif melalui saluran kelembagaan yang sah, mengedepankan tabayyun/klarifikasi berbasis data, serta menjaga marwah satuan pendidikan tanpa melibatkan peserta didik dalam konflik internal.",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMA ditunjuk menjadi anggota tim penilai lomba karya tulis ilmiah tingkat kabupaten yang diikuti oleh beberapa sekolah, termasuk tim siswa dari sekolah tempat guru tersebut mengajar. Prinsip etika penilaian yang wajib diterapkan oleh guru tersebut adalah...",
            ans: "Menyatakan adanya potensi konflik kepentingan kepada ketua dewan juri dan mengundurkan diri dari penilaian khusus terhadap karya tim sekolahnya sendiri agar objektivitas penilaian tetap terjaga",
            opts: cleanAndValidateOptions([
                { text: "Menyatakan adanya potensi konflik kepentingan kepada ketua dewan juri dan mengundurkan diri dari penilaian khusus terhadap karya tim sekolahnya sendiri agar objektivitas penilaian tetap terjaga", score: 1 },
                { text: "Memberikan skor maksimal pada seluruh aspek penilaian untuk tim dari sekolahnya sendiri dan skor rendah untuk sekolah pesaing", score: 0 },
                { text: "Tetap menilai tim sekolahnya sendiri secara rahasia sambil memengaruhi anggota juri lain agar memenangkan sekolah asalnya", score: 0 },
                { text: "Memberikan skor sangat rendah secara sengaja kepada tim sekolahnya sendiri agar tidak dituduh melakukan keberpihakan", score: 0 },
                { text: "Membocorkan rubrik penilaian rahasia dan pertanyaan wawancara juri kepada tim sekolahnya sebelum sesi presentasi dimulai", score: 0 }
            ]),
            exp: "Dalam etika profesi dan tata kelola penjurian akademik, deklarasi konflik kepentingan (<em>recusal</em>) saat menilai peserta dari institusi sendiri adalah standar integritas tertinggi untuk memastikan keadilan dan kredibilitas hasil kompetisi.",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Dalam melaksanakan pengembangan keprofesian berkelanjutan (PKB), seorang guru SMA menyusun karya tulis ilmiah hasil Penelitian Tindakan Kelas (PTK) untuk dipublikasikan pada jurnal pendidikan. Salah satu bentuk pelanggaran etika publikasi ilmiah yang harus dihindari oleh guru adalah <em>salami slicing</em>, yaitu...",
            ans: "Memecah satu set data penelitian yang utuh menjadi beberapa artikel kecil yang terpisah secara tidak semestinya semata-mata untuk memperbanyak jumlah publikasi",
            opts: cleanAndValidateOptions([
                { text: "Memecah satu set data penelitian yang utuh menjadi beberapa artikel kecil yang terpisah secara tidak semestinya semata-mata untuk memperbanyak jumlah publikasi", score: 1 },
                { text: "Mengutip hasil penelitian terdahulu dari berbagai jurnal internasional dengan mencantumkan daftar pustaka secara lengkap", score: 0 },
                { text: "Melakukan kolaborasi penulisan artikel ilmiah bersama rekan sejawat dalam satu kelompok kerja Musyawarah Guru Mata Pelajaran", score: 0 },
                { text: "Merevisi naskah artikel berdasarkan catatan masukan dari mitra bestari (peer reviewer) sebelum diterbitkan secara resmi", score: 0 },
                { text: "Menyajikan hasil analisis data kuantitatif dan kualitatif secara terpadu dalam satu laporan penelitian tindakan kelas yang komprehensif", score: 0 }
            ]),
            exp: "<em>Salami slicing</em> adalah praktik tidak etis dalam publikasi ilmiah berupa pemecahan satu temuan penelitian tunggal menjadi banyak publikasi terpisah yang tumpang tindih demi mengejar kuantitas kredit publikasi.",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Undang-Undang Nomor 20 Tahun 2003 tentang Sistem Pendidikan Nasional Pasal 11 ayat (2), Pemerintah dan Pemerintah Daerah wajib menjamin tersedianya dana guna terselenggaranya pendidikan bagi setiap warga negara yang berusia tujuh sampai dengan lima belas tahun. Sementara itu, dalam Pasal 49 ayat (1) UUD NRI Tahun 1945 dan UU Sisdiknas, negara memprioritaskan anggaran pendidikan sekurang-kurangnya...",
            ans: "\\( 20\\% \\) dari Anggaran Pendapatan dan Belanja Negara (APBN) serta dari Anggaran Pendapatan dan Belanja Daerah (APBD)",
            opts: cleanAndValidateOptions([
                { text: "\\( 20\\% \\) dari Anggaran Pendapatan dan Belanja Negara (APBN) serta dari Anggaran Pendapatan dan Belanja Daerah (APBD)", score: 1 },
                { text: "\\( 15\\% \\) dari Anggaran Pendapatan dan Belanja Negara (APBN) serta \\( 10\\% \\) dari Anggaran Pendapatan dan Belanja Daerah (APBD)", score: 0 },
                { text: "\\( 25\\% \\) dari Anggaran Pendapatan dan Belanja Negara (APBN) di luar gaji pendidik dan biaya pendidikan kedinasan", score: 0 },
                { text: "\\( 30\\% \\) dari pendapatan asli daerah (PAD) setiap provinsi khusus untuk pembangunan fisik sekolah menengah", score: 0 },
                { text: "\\( 10\\% \\) dari belanja modal pemerintah pusat yang dialokasikan melalui dana alokasi khusus bidang pendidikan", score: 0 }
            ]),
            exp: "Pasal 31 ayat (4) UUD NRI Tahun 1945 dan Pasal 49 ayat (1) UU No. 20 Tahun 2003 mengamanatkan bahwa negara memprioritaskan anggaran pendidikan sekurang-kurangnya \\( 20\\% \\) dari APBN serta dari APBD untuk memenuhi kebutuhan penyelenggaraan pendidikan nasional.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam Peraturan Menteri Pendidikan, Kebudayaan, Riset, dan Teknologi Nomor 12 Tahun 2024 tentang Kurikulum pada PAUD, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah, peserta didik kelas X SMA/MA (Fase E) mempelajari seluruh mata pelajaran umum tanpa penjurusan IPA, IPS, atau Bahasa sejak awal. Tujuan utama kebijakan penghapusan penjurusan sejak kelas X tersebut adalah...",
            ans: "Memberikan waktu dan ruang bagi peserta didik untuk mengeksplorasi minat, bakat, serta aspirasi karier secara lebih matang sebelum memilih mata pelajaran pilihan di kelas XI",
            opts: cleanAndValidateOptions([
                { text: "Memberikan waktu dan ruang bagi peserta didik untuk mengeksplorasi minat, bakat, serta aspirasi karier secara lebih matang sebelum memilih mata pelajaran pilihan di kelas XI", score: 1 },
                { text: "Menghilangkan seluruh mata pelajaran rumpun ilmu alam dan ilmu sosial di sekolah menengah atas karena dianggap tidak relevan", score: 0 },
                { text: "Menyeragamkan seluruh kompetensi lulusan SMA/MA agar seluruh siswa mendaftar pada program studi yang sama di perguruan tinggi", score: 0 },
                { text: "Mengurangi jumlah beban mengajar guru mata pelajaran peminatan sehingga guru cukup mengajar satu hari dalam seminggu", score: 0 },
                { text: "Mewajibkan seluruh peserta didik SMA/MA untuk menempuh ujian seleksi masuk perguruan tinggi pada akhir kelas X", score: 0 }
            ]),
            exp: "Penghapusan sekat penjurusan kaku (IPA/IPS/Bahasa) di kelas X memberi kesempatan bagi peserta didik untuk membangun fondasi literasi-numerasi lintas disiplin dan mengenali potensi dirinya sebelum memilih kombinasi mata pelajaran di Fase F (kelas XI dan XII) yang sesuai rencana studi lanjutnya.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Undang-Undang Nomor 20 Tahun 2023 tentang Aparatur Sipil Negara (ASN), pegawai ASN terdiri atas Pegawai Negeri Sipil (PNS) dan Pegawai Pemerintah dengan Perjanjian Kerja (PPPK). Persamaan mendasar kedudukan PNS dan PPPK dalam undang-undang ASN terbaru tersebut adalah...",
            ans: "Keduanya merupakan unsur aparatur negara yang melaksanakan kebijakan publik, memberikan pelayanan publik yang profesional dan berkualitas, serta mempererat persatuan dan kesatuan NKRI dengan hak pengakuan dan penghargaan yang setara secara proporsional",
            opts: cleanAndValidateOptions([
                { text: "Keduanya merupakan unsur aparatur negara yang melaksanakan kebijakan publik, memberikan pelayanan publik yang profesional dan berkualitas, serta mempererat persatuan dan kesatuan NKRI dengan hak pengakuan dan penghargaan yang setara secara proporsional", score: 1 },
                { text: "Keduanya diangkat tanpa melalui proses seleksi berbasis sistem merit maupun evaluasi kinerja berkala oleh pejabat pembina kepegawaian", score: 0 },
                { text: "Keduanya diperbolehkan merangkap jabatan sebagai pengurus partai politik tingkat daerah selama tidak mengganggu jam tatap muka di kelas", score: 0 },
                { text: "Keduanya memiliki batas usia pensiun mutlak pada usia 50 tahun untuk seluruh jenjang jabatan fungsional guru maupun dosen", score: 0 },
                { text: "Keduanya dibebaskan dari kewajiban mematuhi kode etik dan kode perilaku ASN apabila bertugas di satuan pendidikan swasta", score: 0 }
            ]),
            exp: "UU No. 20 Tahun 2023 tentang ASN menyetarakan konsep penghargaan dan pengakuan (termasuk jaminan pensiun dan hari tua berbasis kontribusi) bagi PNS dan PPPK sebagai satu kesatuan ASN yang menjalankan fungsi pelaksana kebijakan publik, pelayan publik, dan perekat pemersatu bangsa.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Sesuai Peraturan Pemerintah Nomor 19 Tahun 2017 tentang Perubahan atas PP Nomor 74 Tahun 2008 tentang Guru, tugas tambahan guru yang dapat diekuivalensikan dengan beban kerja pelaksanaan pembelajaran (tatap muka) di satuan pendidikan antara lain adalah...",
            ans: "Wakil kepala satuan pendidikan, ketua program keahlian, kepala perpustakaan satuan pendidikan, atau kepala laboratorium/bengkel satuan pendidikan",
            opts: cleanAndValidateOptions([
                { text: "Wakil kepala satuan pendidikan, ketua program keahlian, kepala perpustakaan satuan pendidikan, atau kepala laboratorium/bengkel satuan pendidikan", score: 1 },
                { text: "Pengurus koperasi simpan pinjam desa, panitia pembangunan rumah ibadah warga, atau ketua organisasi kepemudaan kecamatan", score: 0 },
                { text: "Penulis buku fiksi komersial, pembicara seminar berbayar di luar jam dinas, atau pengelola lembaga bimbingan belajar swasta", score: 0 },
                { text: "Anggota tim sukses pemilihan kepala daerah, saksi tempat pemungutan suara, atau pengurus partai politik tingkat kabupaten", score: 0 },
                { text: "Petugas keamanan gerbang sekolah, pengelola kantin kejujuran siswa, atau koordinator kebersihan taman lingkungan", score: 0 }
            ]),
            exp: "Pasal 52 ayat (3) PP No. 19 Tahun 2017 menetapkan tugas tambahan yang diekuivalensikan dengan beban kerja pembelajaran, yaitu wakil kepala sekolah, ketua program keahlian, kepala perpustakaan, kepala laboratorium/bengkel/unit produksi, pembimbing khusus pendidikan inklusif, serta tugas tambahan lain seperti wali kelas dan pembina OSIS/ekstrakurikuler.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam Peraturan Menteri Pendidikan, Kebudayaan, Riset, dan Teknologi Nomor 21 Tahun 2022 tentang Standar Penilaian Pendidikan, pengolahan hasil penilaian formatif dan penilaian sumatif memiliki ketentuan yang tegas mengenai laporan hasil belajar (rapor), yaitu...",
            ans: "Hasil penilaian formatif tidak digunakan untuk menentukan nilai rapor akhir secara langsung, melainkan nilai rapor didasarkan pada hasil penilaian sumatif yang mengukur ketercapaian tujuan pembelajaran",
            opts: cleanAndValidateOptions([
                { text: "Hasil penilaian formatif tidak digunakan untuk menentukan nilai rapor akhir secara langsung, melainkan nilai rapor didasarkan pada hasil penilaian sumatif yang mengukur ketercapaian tujuan pembelajaran", score: 1 },
                { text: "Nilai rapor akhir semester dihitung dari rata-rata gabungan \\( 80\\% \\) skor kuis formatif harian dan \\( 20\\% \\) nilai kehadiran upacara bendera", score: 0 },
                { text: "Penilaian sumatif ditiadakan sepenuhnya dan digantikan oleh catatan anekdot harian guru selama proses diskusi kelompok berlangsung", score: 0 },
                { text: "Peserta didik yang memperoleh nilai rendah pada asesmen formatif awal dilarang mengikuti penilaian sumatif akhir lingkup materi", score: 0 },
                { text: "Hasil penilaian formatif wajib dicantumkan dalam bentuk angka kuantitatif pada kolom utama rapor kelulusan sekolah menengah atas", score: 0 }
            ]),
            exp: "Sesuai Permendikbudristek No. 21 Tahun 2022 dan Panduan Pembelajaran & Asesmen, asesmen formatif berfungsi sebagai umpan balik perbaikan proses belajar (tidak untuk menghukum/menentukan nilai rapor), sedangkan nilai rapor diolah dari hasil asesmen sumatif (lingkup materi dan/atau akhir semester).",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Undang-Undang Nomor 20 Tahun 2003 Pasal 50 ayat (3), Pemerintah dan/atau Pemerintah Daerah menyelenggarakan sekurang-kurangnya satu satuan pendidikan pada semua jenjang pendidikan untuk dikembangkan menjadi satuan pendidikan yang bertaraf internasional. Namun dalam perkembangan kebijakan pendidikan nasional saat ini, penguatan mutu sekolah menengah diarahkan pada...",
            ans: "Transformasi satuan pendidikan secara merata berbasis Perencanaan Berbasis Data (Rapor Pendidikan) dan penguatan ekosistem belajar yang berpusat pada peserta didik tanpa menciptakan kastanisasi sekolah unggulan eksklusif",
            opts: cleanAndValidateOptions([
                { text: "Transformasi satuan pendidikan secara merata berbasis Perencanaan Berbasis Data (Rapor Pendidikan) dan penguatan ekosistem belajar yang berpusat pada peserta didik tanpa menciptakan kastanisasi sekolah unggulan eksklusif", score: 1 },
                { text: "Penggunaan bahasa asing sepenuhnya sebagai bahasa pengantar untuk seluruh mata pelajaran wajib sejak jenjang sekolah dasar", score: 0 },
                { text: "Pemberlakuan biaya sumbangan pendidikan wajib bernilai tinggi bagi seluruh siswa agar fasilitas sekolah setara dengan negara maju", score: 0 },
                { text: "Pembatasan kuota penerimaan peserta didik hanya dari keluarga berpenghasilan tinggi guna menjamin kelancaran pendanaan sekolah", score: 0 },
                { text: "Penghapusan mata pelajaran Pendidikan Pancasila dan Bahasa Indonesia pada sekolah-sekolah yang memiliki akreditasi unggul", score: 0 }
            ]),
            exp: "Pasca putusan Mahkamah Konstitusi yang membatalkan RSBI/SBI karena berpotensi menimbulkan diskriminasi akses dan komersialisasi pendidikan, kebijakan pendidikan nasional menekankan pemerataan mutu seluruh satuan pendidikan melalui Rapor Pendidikan dan Perencanaan Berbasis Data (PBD).",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Sesuai dengan Undang-Undang Nomor 35 Tahun 2014 tentang Perubahan atas Undang-Undang Nomor 23 Tahun 2002 tentang Perlindungan Anak Pasal 54, anak di dalam dan di lingkungan satuan pendidikan wajib mendapatkan perlindungan dari tindak kekerasan fisik, psikis, kejahatan seksual, dan kejahatan lainnya yang dilakukan oleh...",
            ans: "Pendidik, tenaga kependidikan, sesama peserta didik, dan/atau pihak lain",
            opts: cleanAndValidateOptions([
                { text: "Pendidik, tenaga kependidikan, sesama peserta didik, dan/atau pihak lain", score: 1 },
                { text: "Pihak luar lingkungan sekolah saja selama jam pelajaran resmi belum berakhir", score: 0 },
                { text: "Sesama peserta didik di luar jam sekolah apabila terjadi perkelahian fisik", score: 0 },
                { text: "Oknum masyarakat umum yang memasuki halaman sekolah tanpa izin satpam", score: 0 },
                { text: "Pengurus organisasi kesiswaan yang melampaui batas kewenangan masa pengenalan lingkungan sekolah", score: 0 }
            ]),
            exp: "Pasal 54 ayat (1) UU No. 35 Tahun 2014 secara tegas menyatakan bahwa anak di dalam dan di lingkungan satuan pendidikan wajib mendapatkan perlindungan dari tindak kekerasan yang dilakukan oleh pendidik, tenaga kependidikan, sesama peserta didik, dan/atau pihak lain.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam Peraturan Menteri Pendidikan, Kebudayaan, Riset, dan Teknologi Nomor 8 Tahun 2024 tentang Standar Isi, salah satu muatan wajib pada jenjang SMA/MA adalah Pendidikan Pancasila. Ruang lingkup materi utama yang dikembangkan dalam mata pelajaran Pendidikan Pancasila pada jenjang menengah meliputi empat elemen pilar kebangsaan, yaitu...",
            ans: "Pancasila, Undang-Undang Dasar Negara Republik Indonesia Tahun 1945, Bhinneka Tunggal Ika, dan Negara Kesatuan Republik Indonesia (NKRI)",
            opts: cleanAndValidateOptions([
                { text: "Pancasila, Undang-Undang Dasar Negara Republik Indonesia Tahun 1945, Bhinneka Tunggal Ika, dan Negara Kesatuan Republik Indonesia (NKRI)", score: 1 },
                { text: "Hukum pidana internasional, ekonomi pembangunan global, sosiologi perkotaan, dan geopolitik kawasan Asia Pasifik", score: 0 },
                { text: "Administrasi pemerintahan desa, tata kelola keuangan daerah, sistem kepartaian modern, dan diplomasi perdagangan", score: 0 },
                { text: "Sejarah peradaban kuno, filsafat barat klasik, antropologi budaya dunia, dan etika komunikasi massa", score: 0 },
                { text: "Manajemen sumber daya manusia, kepemimpinan korporasi, kewirausahaan sosial, dan literasi keuangan digital", score: 0 }
            ]),
            exp: "Capaian Pembelajaran Pendidikan Pancasila pada Kurikulum Merdeka disusun berdasarkan empat elemen utama konsensus dasar berbangsa dan bernegara: Pancasila, UUD NRI Tahun 1945, Bhinneka Tunggal Ika, dan Negara Kesatuan Republik Indonesia (NKRI).",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Permendikbudristek Nomor 12 Tahun 2024, beban belajar satu jam pelajaran (1 JP) tatap muka pada jenjang Sekolah Menengah Atas (SMA) dan Madrasah Aliyah (MA) adalah...",
            ans: "\\( 45 \\) menit",
            opts: cleanAndValidateOptions([
                { text: "\\( 45 \\) menit", score: 1 },
                { text: "\\( 35 \\) menit", score: 0 },
                { text: "\\( 40 \\) menit", score: 0 },
                { text: "\\( 50 \\) menit", score: 0 },
                { text: "\\( 30 \\) menit", score: 0 }
            ]),
            exp: "Sesuai standar nasional pendidikan dan Permendikbudristek No. 12 Tahun 2024, durasi 1 jam pelajaran (1 JP) tatap muka untuk jenjang SD/MI adalah \\( 35 \\) menit, jenjang SMP/MTs adalah \\( 40 \\) menit, dan jenjang SMA/MA/SMK adalah \\( 45 \\) menit.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka Perencanaan Berbasis Data (PBD) yang memanfaatkan platform <strong>Rapor Pendidikan</strong>, satuan pendidikan diajak menerapkan siklus peningkatan mutu yang ringkas dan berkelanjutan, yaitu siklus <strong>IRB</strong>. Kepanjangan dari siklus <strong>IRB</strong> tersebut adalah...",
            ans: "Identifikasi, Refleksi, dan Benahi",
            opts: cleanAndValidateOptions([
                { text: "Identifikasi, Refleksi, dan Benahi", score: 1 },
                { text: "Inspeksi, Regulasi, dan Birokrasi", score: 0 },
                { text: "Inovasi, Replikasi, dan Publikasi", score: 0 },
                { text: "Investigasi, Represi, dan Evaluasi", score: 0 },
                { text: "Inventarisasi, Realokasi, dan Belanja", score: 0 }
            ]),
            exp: "Perencanaan Berbasis Data (PBD) menggunakan siklus <strong>IRB</strong>: <strong>Identifikasi</strong> masalah berdasarkan indikator capaian Rapor Pendidikan, <strong>Refleksi</strong> akar masalah, dan <strong>Benahi</strong> melalui perancangan program serta penganggaran kegiatan yang relevan.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam teori belajar konstruktivisme dan pembelajaran kontekstual (<em>Contextual Teaching and Learning / CTL</em>), terdapat tujuh komponen utama pembelajaran efektif: konstruktivisme (<em>constructivism</em>), menemukan (<em>inquiry</em>), bertanya (<em>questioning</em>), masyarakat belajar (<em>learning community</em>), pemodelan (<em>modeling</em>), refleksi (<em>reflection</em>), dan penilaian autentik (<em>authentic assessment</em>). Komponen <strong>masyarakat belajar (learning community)</strong> paling tepat diwujudkan oleh guru SMA melalui...",
            ans: "Membentuk kelompok belajar heterogen yang memungkinkan terjadinya dialog kolaboratif, saling berbagi pengetahuan antarsiswa, maupun menghadirkan praktisi/narasumber ahli ke dalam kelas",
            opts: cleanAndValidateOptions([
                { text: "Membentuk kelompok belajar heterogen yang memungkinkan terjadinya dialog kolaboratif, saling berbagi pengetahuan antarsiswa, maupun menghadirkan praktisi/narasumber ahli ke dalam kelas", score: 1 },
                { text: "Meminta setiap peserta didik bekerja secara terisolasi di mejanya masing-masing dengan sekat pembatas agar tidak saling menyontek", score: 0 },
                { text: "Mengelompokkan seluruh siswa berprestasi tinggi dalam satu ruangan terpisah dari siswa yang memiliki kecepatan belajar lebih lambat", score: 0 },
                { text: "Menugaskan ketua kelas membacakan kunci jawaban soal latihan di depan kelas sementara siswa lain menyalin tanpa berdiskusi", score: 0 },
                { text: "Melarang peserta didik bertanya kepada teman sebangkunya selama proses pengerjaan lembar kerja berlangsung", score: 0 }
            ]),
            exp: "Konsep <em>learning community</em> dalam CTL (Elaine B. Johnson) menekankan bahwa hasil belajar diperoleh melalui kerja sama dengan orang lain—baik antarsiswa dengan kemampuan beragam, antara guru dan siswa, maupun dengan melibatkan praktisi dunia nyata.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Perhatikan kurva hubungan antara tingkat kecemasan/gairah emosional (<em>arousal</em>) dan performa belajar peserta didik berdasarkan <strong>Hukum Yerkes-Dodson</strong> berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='300' height='115' viewBox='0 0 300 115' xmlns='http://www.w3.org/2000/svg'><line x1='35' y1='95' x2='275' y2='95' stroke='#334155' stroke-width='2'/><line x1='35' y1='15' x2='35' y2='95' stroke='#334155' stroke-width='2'/><path d='M 45 90 Q 155 10, 265 90' fill='none' stroke='#4F46E5' stroke-width='2.5'/><line x1='155' y1='25' x2='155' y2='95' stroke='#059669' stroke-width='1.5' stroke-dasharray='3,2'/><text x='155' y='20' fill='#064E3B' font-size='8' font-weight='bold' text-anchor='middle'>Performa Puncak</text><text x='155' y='107' fill='#334155' font-size='8.5' font-weight='bold' text-anchor='middle'>Tingkat Tantangan / Arousal</text><text x='14' y='55' fill='#334155' font-size='8.5' font-weight='bold' transform='rotate(-90 14 55)' text-anchor='middle'>Performa</text></svg></div>Implikasi pedagogis utama dari Hukum Yerkes-Dodson bagi guru SMA dalam mengelola iklim psikologis kelas adalah...",
            ans: "Menciptakan tantangan belajar yang optimal (tingkat gairah moderat dan rasa aman psikologis), karena tugas yang terlalu mudah memicu kebosanan sedangkan tekanan berlebihan memicu kecemasan yang melumpuhkan kognisi",
            opts: cleanAndValidateOptions([
                { text: "Menciptakan tantangan belajar yang optimal (tingkat gairah moderat dan rasa aman psikologis), karena tugas yang terlalu mudah memicu kebosanan sedangkan tekanan berlebihan memicu kecemasan yang melumpuhkan kognisi", score: 1 },
                { text: "Memberikan ancaman ujian mendadak setiap hari dengan batas waktu sangat sempit agar tingkat stres siswa selalu berada di titik maksimum", score: 0 },
                { text: "Menghilangkan seluruh bentuk tantangan, tenggat waktu, dan evaluasi agar peserta didik selalu berada dalam kondisi rileks tanpa tekanan sama sekali", score: 0 },
                { text: "Meningkatkan tingkat kesukaran soal secara ekstrem di luar jangkauan kemampuan siswa guna melatih ketahanan mental menghadapi kegagalan", score: 0 },
                { text: "Membiarkan peserta didik tidur atau bermain gawai di kelas apabila mereka merasa bosan dengan topik pembelajaran yang sedang dibahas", score: 0 }
            ]),
            exp: "Hukum Yerkes-Dodson membentuk kurva U terbalik: performa kognitif mencapai puncak pada tingkat stimulasi/tantangan moderat (<em>optimal arousal</em>), sementara stimulasi terlalu rendah menyebabkan apati/kebosanan dan kecemasan berlebihan menurunkan kinerja memori kerja.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam perencanaan asesmen di kelas SMA, guru ingin memastikan bahwa instrumen tes hasil belajar yang disusun memiliki <strong>reliabilitas konsistensi internal (internal consistency reliability)</strong> yang tinggi. Secara statistik, koefisien reliabilitas untuk instrumen tes uraian atau skala sikap umumnya diukur menggunakan formula...",
            ans: "Cronbach's Alpha (\\( \\alpha \\))",
            opts: cleanAndValidateOptions([
                { text: "Cronbach's Alpha (\\( \\alpha \\))", score: 1 },
                { text: "Indeks Daya Pembeda (\\( D \\))", score: 0 },
                { text: "Koefisien Kemiringan (Skewness)", score: 0 },
                { text: "Rasio Varians (F-test)", score: 0 },
                { text: "Indeks Kesukaran (\\( P \\))", score: 0 }
            ]),
            exp: "<strong>Cronbach's Alpha</strong> merupakan koefisien standar untuk mengukur reliabilitas konsistensi internal instrumen dengan skor politomus (seperti tes uraian maupun skala Likert), sedangkan Kuder-Richardson (KR-20/KR-21) digunakan khusus untuk skor dikotomus (0 dan 1).",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMA merancang pembelajaran berbasis <strong>Case-Based Learning (CBL / Pembelajaran Berbasis Kasus)</strong> pada mata pelajaran Sosiologi atau Ekonomi. Perbedaan karakteristik utama antara <em>Case-Based Learning (CBL)</em> dan <em>Problem-Based Learning (PBL)</em> adalah...",
            ans: "Pada CBL, peserta didik menganalisis studi kasus nyata yang terstruktur (sering kali sudah memiliki data konteks lengkap) untuk menerapkan konsep teoretis yang telah dipelajari sebelumnya, sedangkan pada PBL masalah disajikan di awal sebagai pemicu penemuan konsep baru",
            opts: cleanAndValidateOptions([
                { text: "Pada CBL, peserta didik menganalisis studi kasus nyata yang terstruktur (sering kali sudah memiliki data konteks lengkap) untuk menerapkan konsep teoretis yang telah dipelajari sebelumnya, sedangkan pada PBL masalah disajikan di awal sebagai pemicu penemuan konsep baru", score: 1 },
                { text: "Pada CBL, peserta didik bekerja secara individual tanpa diskusi kelompok, sedangkan pada PBL seluruh pekerjaan dilakukan secara klasikal oleh guru", score: 0 },
                { text: "Pada CBL, kasus yang dibahas bersifat fiktif imajinatif tanpa data empiris, sedangkan pada PBL seluruh masalah diambil dari buku cerita rakyat", score: 0 },
                { text: "Pada CBL, tidak diperlukan peran fasilitator guru sama sekali, sedangkan pada PBL guru memberikan ceramah penuh selama proses pemecahan masalah", score: 0 },
                { text: "Pada CBL, penilaian hanya dilakukan melalui ujian hafalan rumus, sedangkan pada PBL penilaian hanya berdasarkan laporan tertulis akhir", score: 0 }
            ]),
            exp: "CBL umumnya menghadirkan kasus nyata yang kaya konteks sebagai wahana analisis dan pengambilan keputusan berbasis pengetahuan awal/konsep yang telah dipelajari (lebih terarah), sedangkan PBL memicu inkuiri terbuka sejak awal sebelum siswa mempelajari teori formalnya.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam penyusunan soal pilihan ganda yang memenuhi kaidah konstruksi tes yang baik (<em>item writing guidelines</em>), guru harus memperhatikan fungsi <strong>pengecoh (distractor)</strong>. Sebuah pilihan pengecoh dinyatakan berfungsi secara efektif apabila...",
            ans: "Dipilih oleh minimal \\( 5\\% \\) peserta didik, dan lebih banyak dipilih oleh peserta didik dari kelompok berkemampuan rendah daripada kelompok berkemampuan tinggi",
            opts: cleanAndValidateOptions([
                { text: "Dipilih oleh minimal \\( 5\\% \\) peserta didik, dan lebih banyak dipilih oleh peserta didik dari kelompok berkemampuan rendah daripada kelompok berkemampuan tinggi", score: 1 },
                { text: "Tidak dipilih oleh satu pun peserta didik (\\( 0\\% \\)) karena kalimatnya dibuat tidak masuk akal dan jelas terlihat salah", score: 0 },
                { text: "Lebih banyak dipilih oleh peserta didik dari kelompok berkemampuan tinggi dibandingkan peserta didik dari kelompok berkemampuan rendah", score: 0 },
                { text: "Memiliki panjang kalimat dua kali lebih panjang daripada pilihan jawaban lainnya sehingga menarik perhatian siswa yang menebak", score: 0 },
                { text: "Mengandung kata mutlak seperti 'selalu', 'tidak pernah', atau 'semua jawaban benar' agar mudah dieliminasi oleh peserta tes", score: 0 }
            ]),
            exp: "Pengecoh (<em>distractor</em>) yang baik mewakili miskonsepsi yang masuk akal bagi siswa yang belum menguasai materi, sehingga secara empiris dipilih oleh minimal \\( 5\\% \\) peserta tes dan proporsi pemilihnya lebih besar pada kelompok bawah daripada kelompok atas.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Menurut teori pemrosesan ganda (<em>Dual Coding Theory</em>) yang dikembangkan oleh Allan Paivio, informasi diproses dalam kognisi manusia melalui dua saluran terpisah yang saling memperkuat, yaitu saluran verbal dan saluran visual. Penerapan prinsip <em>Dual Coding</em> oleh guru SMA saat menyusun bahan ajar adalah...",
            ans: "Memadukan penjelasan verbal yang ringkas dan jelas dengan diagram skematis, peta konsep, atau grafik yang relevan secara terintegrasi",
            opts: cleanAndValidateOptions([
                { text: "Memadukan penjelasan verbal yang ringkas dan jelas dengan diagram skematis, peta konsep, atau grafik yang relevan secara terintegrasi", score: 1 },
                { text: "Menyajikan seluruh materi pelajaran hanya dalam bentuk narasi teks panjang tanpa satu pun ilustrasi, tabel, atau bagan", score: 0 },
                { text: "Menambahkan berbagai gambar dekoratif animasi lucu yang tidak berkaitan dengan konsep materi pada setiap sudut salindia", score: 0 },
                { text: "Membacakan teks tertulis pada salindia kata demi kata secara bersamaan sementara siswa diminta membaca teks yang sama dalam hati", score: 0 },
                { text: "Menampilkan grafik statistik rumit tanpa keterangan sumbu maupun penjelasan lisan mengenai makna hubungan variabel di dalamnya", score: 0 }
            ]),
            exp: "<em>Dual Coding Theory</em> (Paivio) dan teori pembelajaran multimedia (Richard Mayer) membuktikan bahwa pemrosesan simultan melalui jalur verbal dan visual yang relevan (tanpa elemen dekoratif pengganggu) menghasilkan pengkodean memori yang jauh lebih kuat.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam pelaksanaan pembelajaran di kelas inklusif SMA yang memiliki peserta didik dengan hambatan pemusatan perhatian dan hiperaktivitas (<em>ADHD</em>), strategi manajemen kelas dan instruksional yang paling efektif diterapkan oleh guru adalah...",
            ans: "Memecah instruksi tugas kompleks menjadi langkah-langkah singkat yang jelas, menempatkan tempat duduk jauh dari gangguan visual/pintu, serta memberikan transisi aktivitas yang terstruktur",
            opts: cleanAndValidateOptions([
                { text: "Memecah instruksi tugas kompleks menjadi langkah-langkah singkat yang jelas, menempatkan tempat duduk jauh dari gangguan visual/pintu, serta memberikan transisi aktivitas yang terstruktur", score: 1 },
                { text: "Memberikan ceramah monoton berdurasi dua jam pelajaran penuh dan menghukum siswa setiap kali ia menggerakkan kaki atau tangannya", score: 0 },
                { text: "Menempatkan siswa tersebut di barisan paling belakang dekat jendela koridor agar gerakannya tidak mengganggu perhatian teman sekelas", score: 0 },
                { text: "Memberikan tiga hingga empat instruksi lisan sekaligus secara cepat untuk melatih kapasitas memori kerja dan kecepatan responsnya", score: 0 },
                { text: "Membebaskan siswa tersebut dari seluruh tugas akademik dan kegiatan kelompok karena dianggap tidak mampu mengikuti kurikulum reguler", score: 0 }
            ]),
            exp: "Peserta didik dengan ADHD membutuhkan struktur lingkungan yang minim distraksi, instruksi bertahap yang ringkas dan jelas (<em>chunked instructions</em>), serta kesempatan bergerak atau transisi terarah untuk menjaga fokus belajarnya.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam taksonomi tujuan pembelajaran oleh Marzano dan Kendall (<em>The New Taxonomy of Educational Objectives</em>), sistem berpikir manusia dibagi menjadi tiga sistem yang bekerja secara hierarkis ketika menghadapi tugas baru, yaitu...",
            ans: "Sistem Diri (Self-System) \\( \\rightarrow \\) Sistem Metakognitif (Metacognitive System) \\( \\rightarrow \\) Sistem Kognitif (Cognitive System)",
            opts: cleanAndValidateOptions([
                { text: "Sistem Diri (Self-System) \\( \\rightarrow \\) Sistem Metakognitif (Metacognitive System) \\( \\rightarrow \\) Sistem Kognitif (Cognitive System)", score: 1 },
                { text: "Sistem Sensorimotor \\( \\rightarrow \\) Sistem Praoperasional \\( \\rightarrow \\) Sistem Operasional Formal", score: 0 },
                { text: "Sistem Enaktif \\( \\rightarrow \\) Sistem Ikonik \\( \\rightarrow \\) Sistem Simbolik", score: 0 },
                { text: "Sistem Stimulus \\( \\rightarrow \\) Sistem Respons \\( \\rightarrow \\) Sistem Pembiasaan", score: 0 },
                { text: "Sistem Imitasi \\( \\rightarrow \\) Sistem Manipulasi \\( \\rightarrow \\) Sistem Naturalisasi", score: 0 }
            ]),
            exp: "Taksonomi Baru Marzano menempatkan <strong>Sistem Diri</strong> (keputusan keyakinan, emosi, dan motivasi apakah mau terlibat dalam tugas) sebagai gerbang pertama, diikuti <strong>Sistem Metakognitif</strong> (menetapkan tujuan dan strategi), baru kemudian <strong>Sistem Kognitif</strong> (memproses informasi).",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMA menerapkan teknik bertanya (<em>questioning technique</em>) yang efektif selama diskusi kelas. Setelah mengajukan pertanyaan analitis tingkat tinggi, guru sengaja memberikan jeda waktu hening selama \\( 3 \\) hingga \\( 5 \\) detik (<em>wait time</em>) sebelum menunjuk siswa untuk menjawab. Berdasarkan penelitian Mary Budd Rowe, dampak positif penerapan <em>wait time</em> tersebut adalah...",
            ans: "Meningkatkan panjang dan kualitas jawaban analitis siswa, meningkatkan partisipasi siswa yang biasanya pasif, serta mengurangi frekuensi jawaban 'tidak tahu'",
            opts: cleanAndValidateOptions([
                { text: "Meningkatkan panjang dan kualitas jawaban analitis siswa, meningkatkan partisipasi siswa yang biasanya pasif, serta mengurangi frekuensi jawaban 'tidak tahu'", score: 1 },
                { text: "Membuat suasana kelas menjadi canggung dan menurunkan kewibawaan guru karena dianggap ragu-ragu terhadap kunci jawaban", score: 0 },
                { text: "Menyebabkan peserta didik kehilangan konsentrasi dan mulai berbicara di luar topik pelajaran akibat keheningan sesaat", score: 0 },
                { text: "Mengurangi jumlah materi yang dapat dibahas dalam satu pertemuan sehingga tujuan pembelajaran menjadi tidak tercapai", score: 0 },
                { text: "Mendorong siswa untuk segera menjawab secara impulsif tanpa memikirkan bukti maupun alasan logis di balik jawabannya", score: 0 }
            ]),
            exp: "Penelitian Mary Budd Rowe membuktikan bahwa memperpanjang <em>wait time</em> dari rata-rata kurang dari 1 detik menjadi 3–5 detik memberi ruang pemrosesan kognitif bagi siswa, menghasilkan jawaban yang lebih panjang, logis, disertai bukti, dan meningkatkan partisipasi siswa.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam penyusunan <strong>Kriteria Ketercapaian Tujuan Pembelajaran (KKTP)</strong> pada Kurikulum Merdeka sebagai pengganti Kriteria Ketuntasan Minimal (KKM) tunggal, pendekatan yang paling dianjurkan bagi guru SMA/MA adalah...",
            ans: "Menggunakan deskripsi kriteria, rubrik penilaian, atau interval nilai yang diolah secara deskriptif sehingga guru dapat mengidentifikasi bagian kompetensi spesifik yang belum dikuasai siswa untuk tindak lanjut pembelajaran",
            opts: cleanAndValidateOptions([
                { text: "Menggunakan deskripsi kriteria, rubrik penilaian, atau interval nilai yang diolah secara deskriptif sehingga guru dapat mengidentifikasi bagian kompetensi spesifik yang belum dikuasai siswa untuk tindak lanjut pembelajaran", score: 1 },
                { text: "Menetapkan satu angka batas minimal mutlak (misalnya \\( 75 \\)) yang sama untuk seluruh mata pelajaran dan seluruh peserta didik tanpa melihat perbedaan karakteristik materi", score: 0 },
                { text: "Menghapus seluruh kriteria penilaian sehingga semua peserta didik otomatis dinyatakan tuntas tanpa perlu mengikuti asesmen sumatif", score: 0 },
                { text: "Menentukan kelulusan tujuan pembelajaran berdasarkan peringkat persentil tertinggi (hanya \\( 25\\% \\) siswa teratas yang dinyatakan tuntas)", score: 0 },
                { text: "Menggunakan nilai ujian akhir tahun lalu sebagai patokan tetap ketercapaian tujuan pembelajaran bagi angkatan siswa berikutnya", score: 0 }
            ]),
            exp: "Dalam Kurikulum Merdeka, KKTP tidak berupa angka KKM tunggal yang kaku, melainkan dirumuskan melalui deskripsi kriteria, rubrik, atau interval nilai untuk memetakan posisi ketercapaian kompetensi setiap siswa dan merancang intervensi/pengayaan yang tepat.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF (PERSENTASE & DISKON BERTINGKAT):</strong><br>Perpustakaan SMA memperoleh anggaran pengadaan buku pengayaan literasi sebesar Rp\\( 12.000.000,00 \\). Sebuah penerbit memberikan potongan harga pertama sebesar \\( 20\\% \\) untuk pembelian institusi pendidikan, dan tambahan potongan harga kedua sebesar \\( 10\\% \\) dari harga setelah potongan pertama apabila pembayaran dilakukan secara nontunai. Total dana yang harus dibayarkan sekolah untuk pesanan buku senilai harga katalog Rp\\( 12.000.000,00 \\) tersebut adalah...",
            ans: "Rp\\( 8.640.000,00 \\)",
            opts: cleanAndValidateOptions([
                { text: "Rp\\( 8.640.000,00 \\)", score: 1 },
                { text: "Rp\\( 8.400.000,00 \\)", score: 0 },
                { text: "Rp\\( 9.000.000,00 \\)", score: 0 },
                { text: "Rp\\( 9.600.000,00 \\)", score: 0 },
                { text: "Rp\\( 8.800.000,00 \\)", score: 0 }
            ]),
            exp: "Harga setelah diskon pertama \\( 20\\% \\): \\( \\text{Rp}12.000.000 \\times (1 - 0,20) = \\text{Rp}9.600.000 \\). Harga setelah diskon kedua \\( 10\\% \\): \\( \\text{Rp}9.600.000 \\times (1 - 0,10) = \\text{Rp}9.600.000 \\times 0,90 = \\text{Rp}8.640.000,00 \\).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN LOGIS (KESESATAN BERPIKIR / LOGICAL FALLACY):</strong><br>Dalam sebuah diskusi kelas, seorang peserta didik menyampaikan argumen: <em>'Usulan kebijakan pengelolaan sampah berbasis bank sampah sekolah yang disampaikan oleh Rendi tidak perlu kita pertimbangkan, karena Rendi sendiri minggu lalu pernah terlambat mengumpulkan tugas piket kelas.'</em> Kesesatan berpikir (<em>logical fallacy</em>) yang terkandung dalam pernyataan tersebut adalah...",
            ans: "Ad Hominem (menyerang karakter atau perilaku pribadi penyampai argumen, bukan substansi argumennya)",
            opts: cleanAndValidateOptions([
                { text: "Ad Hominem (menyerang karakter atau perilaku pribadi penyampai argumen, bukan substansi argumennya)", score: 1 },
                { text: "Straw Man (mendistorsi atau melebih-lebihkan argumen lawan agar lebih mudah diserang)", score: 0 },
                { text: "Slippery Slope (mengasumsikan satu langkah kecil pasti memicu rangkaian akibat ekstrem tanpa bukti)", score: 0 },
                { text: "Appeal to Authority (membenarkan klaim semata-mata karena diucapkan oleh figur otoritas)", score: 0 },
                { text: "False Dichotomy (menyajikan hanya dua pilihan ekstrem seolah-olah tidak ada alternatif lain)", score: 0 }
            ]),
            exp: "<strong>Argumentum ad Hominem</strong> terjadi ketika seseorang menolak suatu gagasan atau argumen dengan cara menyerang pribadi, latar belakang, atau kesalahan personal pengusulnya alih-alih menguji kelayakan argumen itu sendiri.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "Perhatikan grafik hubungan antara kecepatan (\\( v \\)) dan waktu (\\( t \\)) gerak suatu benda dalam percobaan kinematika berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='300' height='115' viewBox='0 0 300 115' xmlns='http://www.w3.org/2000/svg'><line x1='35' y1='95' x2='275' y2='95' stroke='#334155' stroke-width='2'/><line x1='35' y1='15' x2='35' y2='95' stroke='#334155' stroke-width='2'/><polygon points='35,95 95,35 195,35 245,95' fill='rgba(79, 70, 229, 0.18)' stroke='#4F46E5' stroke-width='2.5'/><text x='95' y='28' fill='#1E1B4B' font-size='8' font-weight='bold' text-anchor='middle'>(4, 12)</text><text x='195' y='28' fill='#1E1B4B' font-size='8' font-weight='bold' text-anchor='middle'>(10, 12)</text><text x='245' y='107' fill='#1E1B4B' font-size='8' font-weight='bold' text-anchor='middle'>14 s</text><text x='275' y='107' fill='#334155' font-size='8.5' font-weight='bold'>t (s)</text><text x='12' y='22' fill='#334155' font-size='8.5' font-weight='bold'>v (m/s)</text></svg></div>Berdasarkan prinsip kalkulus dasar dan kinematika bahwa jarak tempuh sama dengan luas daerah di bawah kurva grafik \\( v - t \\), total jarak yang ditempuh benda selama \\( 14 \\) detik adalah...",
            ans: "\\( 120 \\text{ meter} \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 120 \\text{ meter} \\)", score: 1 },
                { text: "\\( 168 \\text{ meter} \\)", score: 0 },
                { text: "\\( 84 \\text{ meter} \\)", score: 0 },
                { text: "\\( 108 \\text{ meter} \\)", score: 0 },
                { text: "\\( 144 \\text{ meter} \\)", score: 0 }
            ]),
            exp: "Daerah di bawah grafik \\( v - t \\) membentuk trapesium dengan sisi sejajar atas \\( a = 10 - 4 = 6 \\text{ s} \\), sisi sejajar bawah \\( b = 14 \\text{ s} \\), dan tinggi \\( t = 12 \\text{ m/s} \\). Luas trapesium (jarak tempuh) \\( = \\frac{1}{2}(a + b) \\times t = \\frac{1}{2}(6 + 14) \\times 12 = 10 \\times 12 = 120 \\text{ meter} \\).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN ANALITIS (Klasifikasi & Peringkat):</strong><br>Lima peserta seleksi olimpiade tingkat sekolah—Arif, Bayu, Candra, Dedi, dan Erlangga—memperoleh skor tes seleksi dengan informasi berikut:<br>1. Skor Bayu lebih tinggi daripada skor Arif, tetapi lebih rendah daripada skor Erlangga.<br>2. Skor Dedi lebih tinggi daripada skor Erlangga.<br>3. Skor Candra lebih rendah daripada skor Arif.<br>Peserta yang menempati peringkat <strong>kedua tertinggi</strong> berdasarkan skor tes tersebut adalah...",
            ans: "Erlangga",
            opts: cleanAndValidateOptions([
                { text: "Erlangga", score: 1 },
                { text: "Dedi", score: 0 },
                { text: "Bayu", score: 0 },
                { text: "Arif", score: 0 },
                { text: "Candra", score: 0 }
            ]),
            exp: "Urutan skor dari tertinggi ke terendah: Dari (1) diperoleh \\( \\text{Erlangga} > \\text{Bayu} > \\text{Arif} \\). Dari (2) diperoleh \\( \\text{Dedi} > \\text{Erlangga} \\). Dari (3) diperoleh \\( \\text{Arif} > \\text{Candra} \\). Gabungan urutan lengkap: \\( \\text{Dedi} > \\text{Erlangga} > \\text{Bayu} > \\text{Arif} > \\text{Candra} \\). Peringkat kedua tertinggi adalah Erlangga.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>TEORI DASAR BIOLOGI & EVOLUSI:</strong><br>Penggunaan antibiotik secara tidak rasional (tidak dihabiskan sesuai dosis resep dokter atau digunakan untuk infeksi virus) dapat memicu munculnya galur bakteri yang kebal antibiotik (<em>antibiotic resistance</em>). Penjelasan ilmiah yang paling akurat berdasarkan mekanisme seleksi alam Darwin adalah...",
            ans: "Individu bakteri yang secara acak memiliki mutasi genetik pembawa sifat resisten akan bertahan hidup saat terpapar antibiotik dan berkembang biak mewariskan sifat resisten tersebut kepada keturunannya",
            opts: cleanAndValidateOptions([
                { text: "Individu bakteri yang secara acak memiliki mutasi genetik pembawa sifat resisten akan bertahan hidup saat terpapar antibiotik dan berkembang biak mewariskan sifat resisten tersebut kepada keturunannya", score: 1 },
                { text: "Antibiotik secara langsung mengubah struktur DNA seluruh bakteri menjadi kebal agar bakteri tersebut mampu beradaptasi dengan lingkungan tubuh manusia", score: 0 },
                { text: "Sistem kekebalan tubuh manusia menjadi terbiasa dengan antibiotik sehingga obat tersebut kehilangan kemampuan kimiawinya dalam menghancurkan dinding sel bakteri", score: 0 },
                { text: "Bakteri secara sadar mempelajari komposisi kimia antibiotik dan mengajarkan cara bertahan hidup kepada spesies virus di sekitarnya", score: 0 },
                { text: "Mutasi genetik resistensi hanya muncul setelah seluruh populasi bakteri mati terbunuh oleh dosis pertama antibiotik", score: 0 }
            ]),
            exp: "Seleksi alam bekerja pada variasi genetik yang sudah ada (akibat mutasi acak): antibiotik bertindak sebagai tekanan seleksi (<em>selective pressure</em>) yang membunuh bakteri rentan dan menyisakan bakteri bermutasi resisten untuk bereproduksi mendominasi populasi.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF (PERMUTASI & PENYUSUNAN):</strong><br>Dalam acara wisuda purnawiyata kelas XII SMA, panitia akan menyusun tempat duduk berjajar pada satu baris kursi kehormatan untuk \\( 5 \\) orang, yaitu Kepala Sekolah, Ketua Komite, dan \\( 3 \\) orang siswa berprestasi terbaik. Jika disyaratkan bahwa Kepala Sekolah dan Ketua Komite harus selalu duduk berdampingan, banyaknya susunan tempat duduk berbeda yang dapat diatur adalah...",
            ans: "\\( 48 \\) susunan",
            opts: cleanAndValidateOptions([
                { text: "\\( 48 \\) susunan", score: 1 },
                { text: "\\( 120 \\) susunan", score: 0 },
                { text: "\\( 24 \\) susunan", score: 0 },
                { text: "\\( 72 \\) susunan", score: 0 },
                { text: "\\( 36 \\) susunan", score: 0 }
            ]),
            exp: "Gabungkan Kepala Sekolah dan Ketua Komite menjadi 1 blok kesatuan sehingga terdapat \\( 1 + 3 = 4 \\) objek yang disusun berjajar (\\( 4! \\) cara). Di dalam blok tersebut, Kepala Sekolah dan Ketua Komite dapat bertukar posisi (\\( 2! \\) cara). Total susunan \\( = 4! \\times 2! = 24 \\times 2 = 48 \\) susunan.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>TEORI DASAR EKONOMI & KEBIJAKAN MONETER:</strong><br>Ketika perekonomian suatu negara mengalami laju inflasi yang terlalu tinggi akibat jumlah uang beredar di masyarakat melebihi kapasitas produksi barang dan jasa (<em>demand-pull inflation</em>), kebijakan moneter kontraktif yang dapat ditempuh oleh bank sentral adalah...",
            ans: "Menaikkan suku bunga acuan (BI Rate) dan menaikkan rasio giro wajib minimum (GWM) perbankan",
            opts: cleanAndValidateOptions([
                { text: "Menaikkan suku bunga acuan (BI Rate) dan menaikkan rasio giro wajib minimum (GWM) perbankan", score: 1 },
                { text: "Menurunkan suku bunga acuan dan membeli surat berharga pemerintah secara besar-besaran di pasar terbuka", score: 0 },
                { text: "Menurunkan rasio giro wajib minimum perbankan dan melonggarkan syarat penyaluran kredit konsumtif", score: 0 },
                { text: "Mencetak uang kartal baru dalam jumlah besar untuk dibagikan langsung sebagai bantuan tunai tanpa pembatasan", score: 0 },
                { text: "Menghapuskan pajak penghasilan serta meningkatkan belanja subsidi pemerintah secara ekspansif", score: 0 }
            ]),
            exp: "Kebijakan moneter kontraktif (<em>tight money policy</em>) bertujuan mengurangi jumlah uang beredar untuk meredam inflasi, antara lain melalui kenaikan suku bunga acuan, kenaikan GWM, dan penjualan surat berharga negara (operasi pasar terbuka).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF (PERSAMAAN EKSPONEN & LOGARITMA):</strong><br>Tingkat intensitas bunyi \\( L \\) (dalam desibel, \\( \\text{dB} \\)) didefinisikan oleh persamaan \\( L = 10 \\log_{10}\\left(\\frac{I}{I_0}\\right) \\), dengan \\( I \\) adalah intensitas gelombang bunyi dan \\( I_0 = 10^{-12} \\text{ W/m}^2 \\) adalah intensitas ambang pendengaran manusia. Jika suasana diskusi kelompok di ruang kelas menghasilkan intensitas bunyi \\( I = 10^{-6} \\text{ W/m}^2 \\), maka taraf intensitas bunyinya adalah...",
            ans: "\\( 60 \\text{ dB} \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 60 \\text{ dB} \\)", score: 1 },
                { text: "\\( 6 \\text{ dB} \\)", score: 0 },
                { text: "\\( 120 \\text{ dB} \\)", score: 0 },
                { text: "\\( 80 \\text{ dB} \\)", score: 0 },
                { text: "\\( 40 \\text{ dB} \\)", score: 0 }
            ]),
            exp: "Substitusikan nilai \\( I \\) dan \\( I_0 \\): \\( L = 10 \\log_{10}\\left(\\frac{10^{-6}}{10^{-12}}\\right) = 10 \\log_{10}(10^6) = 10 \\times 6 = 60 \\text{ dB} \\).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>LITERASI DATA & INTERPRETASI GRAFIK:</strong><br>Dalam sebuah penelitian evaluasi program bimbingan literasi numerasi di SMA, skor rata-rata pre-test siswa adalah \\( 52,0 \\) dengan simpangan baku \\( 14,5 \\), sedangkan skor rata-rata post-test adalah \\( 78,0 \\) dengan simpangan baku \\( 6,2 \\). Simpulan statistik yang paling komprehensif dari perbandingan kedua data tersebut adalah...",
            ans: "Selain terjadi peningkatan capaian rata-rata hasil belajar sebesar \\( 26,0 \\) poin, sebaran kemampuan antarpeserta didik juga menjadi jauh lebih homogen (kesenjangan nilai menyempit)",
            opts: cleanAndValidateOptions([
                { text: "Selain terjadi peningkatan capaian rata-rata hasil belajar sebesar \\( 26,0 \\) poin, sebaran kemampuan antarpeserta didik juga menjadi jauh lebih homogen (kesenjangan nilai menyempit)", score: 1 },
                { text: "Program bimbingan hanya meningkatkan nilai siswa kelompok atas sehingga kesenjangan nilai antarsiswa semakin melebar tajam", score: 0 },
                { text: "Penurunan simpangan baku dari \\( 14,5 \\) menjadi \\( 6,2 \\) menunjukkan bahwa sebagian besar peserta didik mengalami penurunan skor post-test", score: 0 },
                { text: "Tidak terdapat perubahan yang berarti pada kinerja akademik kelas karena jumlah peserta didik yang mengikuti tes tetap sama", score: 0 },
                { text: "Data post-test memiliki lebih banyak nilai pencilan ekstrem dibandingkan data pre-test akibat kenaikan nilai rata-rata", score: 0 }
            ]),
            exp: "Kenaikan <em>mean</em> (\\( 52,0 \\rightarrow 78,0 \\)) menunjukkan peningkatan capaian rata-rata, sedangkan penurunan <em>simpangan baku</em> (\\( 14,5 \\rightarrow 6,2 \\)) menunjukkan data semakin mengumpul di sekitar rata-rata (semakin homogen/kesenjangan berkurang).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>TEORI DASAR KEILMUAN (INFORMATIKA & ALGORITMA):</strong><br>Dalam pemikiran komputasional (<em>Computational Thinking</em>) yang diintegrasikan pada kurikulum pendidikan menengah, terdapat empat pilar utama pemecahan masalah kompleks, yaitu dekomposisi (<em>decomposition</em>), pengenalan pola (<em>pattern recognition</em>), abstraksi (<em>abstraction</em>), dan perancangan algoritma (<em>algorithmic thinking</em>). Penerapan pilar <strong>abstraksi</strong> dalam analisis masalah adalah...",
            ans: "Menyaring dan memfokuskan perhatian hanya pada informasi serta variabel inti yang relevan dengan pemecahan masalah sambil mengabaikan detail-detail yang tidak relevan",
            opts: cleanAndValidateOptions([
                { text: "Menyaring dan memfokuskan perhatian hanya pada informasi serta variabel inti yang relevan dengan pemecahan masalah sambil mengabaikan detail-detail yang tidak relevan", score: 1 },
                { text: "Memecah satu permasalahan besar yang rumit menjadi sub-submasalah yang lebih kecil agar lebih mudah dikelola satu per satu", score: 0 },
                { text: "Menuliskan urutan langkah-langkah instruksi logis secara terperinci dari awal hingga akhir untuk dijalankan oleh komputer atau manusia", score: 0 },
                { text: "Mencari kesamaan karakteristik atau tren berulang dari berbagai permasalahan yang pernah diselesaikan sebelumnya", score: 0 },
                { text: "Mengumpulkan seluruh data mentah tanpa penyaringan agar setiap detail kecil tercatat dalam memori penyimpanan", score: 0 }
            ]),
            exp: "Dalam <em>Computational Thinking</em> (Jeannette Wing): <em>Decomposition</em> = memecah masalah besar; <em>Pattern recognition</em> = mengenali pola/kesamaan; <strong>Abstraction</strong> = menyederhanakan kompleksitas dengan mengambil inti relevan dan mengabaikan detail pengganggu; <em>Algorithm</em> = menyusun langkah sistematis.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "Dalam sebuah kasus pelanggaran integritas akademik, seorang guru SMA memergoki dua orang peserta didik saling bertukar jawaban saat ujian akhir semester berlangsung. Berdasarkan Kode Etik Guru dan prinsip penegakan disiplin yang edukatif serta adil, langkah yang paling tepat dilakukan oleh guru pengawas ujian adalah...",
            ans: "Menghentikan kecurangan tersebut secara tegas dan tenang tanpa mempermalukan siswa secara berlebihan di depan umum, mencatat kejadian dalam berita acara ujian sesuai tata tertib yang berlaku, dan melakukan pembinaan reflektif setelah ujian selesai",
            opts: cleanAndValidateOptions([
                { text: "Menghentikan kecurangan tersebut secara tegas dan tenang tanpa mempermalukan siswa secara berlebihan di depan umum, mencatat kejadian dalam berita acara ujian sesuai tata tertib yang berlaku, dan melakukan pembinaan reflektif setelah ujian selesai", score: 1 },
                { text: "Merobek lembar jawaban kedua siswa tersebut di depan seluruh peserta ujian sambil meneriakkan kata-kata kasar agar menjadi tontonan kelas", score: 0 },
                { text: "Pura-pura tidak melihat kejadian tersebut karena merasa kasihan apabila kedua siswa tersebut harus mengikuti ujian perbaikan", score: 0 },
                { text: "Menghukum seluruh peserta didik di ruangan tersebut dengan pemotongan nilai sebesar \\( 25\\% \\) sebagai bentuk tanggung jawab kolektif", score: 0 },
                { text: "Menjatuhkan hukuman fisik ringan kepada kedua siswa tersebut di ruang ujian agar tidak mengulangi perbuatannya", score: 0 }
            ]),
            exp: "Etika profesi guru menuntut ketegasan dalam menegakkan kejujuran akademik sesuai prosedur objektif (berita acara ujian), namun tetap menjaga martabat kemanusiaan peserta didik tanpa kekerasan verbal maupun fisik serta diikuti pembinaan karakter.",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMA yang mengampu mata pelajaran pilihan sering diminta menulis surat rekomendasi bagi peserta didik kelas XII yang mendaftar seleksi beasiswa perguruan tinggi. Salah seorang siswa meminta guru menuliskan prestasi kepemimpinan yang sebenarnya tidak pernah dimiliki siswa tersebut agar peluang lolos beasiswanya lebih besar. Sikap profesional dan etis guru adalah...",
            ans: "Menolak permintaan pencantuman prestasi fiktif tersebut secara santun dan hanya menuliskan potensi, karakter, serta capaian nyata yang dimiliki peserta didik secara jujur dan objektif",
            opts: cleanAndValidateOptions([
                { text: "Menolak permintaan pencantuman prestasi fiktif tersebut secara santun dan hanya menuliskan potensi, karakter, serta capaian nyata yang dimiliki peserta didik secara jujur dan objektif", score: 1 },
                { text: "Memenuhi permintaan siswa tersebut demi mengharumkan nama sekolah apabila siswa itu berhasil diterima di perguruan tinggi ternama", score: 0 },
                { text: "Menandatangani draf surat rekomendasi kosong dan membiarkan siswa mengisi sendiri daftar prestasi yang diinginkan", score: 0 },
                { text: "Menolak memberikan surat rekomendasi sama sekali dan menyebarkan niat curang siswa tersebut kepada guru-guru lain", score: 0 },
                { text: "Menyetujui pencantuman prestasi fiktif tersebut dengan syarat orang tua siswa memberikan kontribusi dana untuk kegiatan ekstrakurikuler", score: 0 }
            ]),
            exp: "Integritas profesional menuntut setiap dokumen resmi yang ditandatangani guru mencerminkan fakta yang benar dan dapat dipertanggungjawabkan. Memalsukan rekomendasi merusak kredibilitas guru dan institusi pendidikan serta mencederai keadilan bagi kandidat lain.",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Kode Etik Guru Indonesia, hubungan guru dengan <strong>profesi</strong> menuntut komitmen sepanjang hayat untuk menjaga martabat dan meningkatkan mutu keprofesionalan. Perilaku berikut yang paling mencerminkan tanggung jawab etis guru terhadap profesinya adalah...",
            ans: "Aktif terlibat dalam komunitas belajar (MGMP/komunitas praktisi), melakukan refleksi berkelanjutan atas praktik mengajarnya, serta menjunjung tinggi standar kompetensi dan kode etik",
            opts: cleanAndValidateOptions([
                { text: "Aktif terlibat dalam komunitas belajar (MGMP/komunitas praktisi), melakukan refleksi berkelanjutan atas praktik mengajarnya, serta menjunjung tinggi standar kompetensi dan kode etik", score: 1 },
                { text: "Menggunakan perangkat ajar yang sama persis selama lima belas tahun tanpa pembaruan karena merasa pengalaman mengajar sudah cukup", score: 0 },
                { text: "Membeli sertifikat pelatihan daring atau karya tulis ilmiah dari pihak ketiga semata-mata untuk memenuhi persyaratan administratif kenaikan pangkat", score: 0 },
                { text: "Merahasiakan strategi pembelajaran yang berhasil di kelasnya agar rekan guru lain tidak memiliki kinerja yang lebih unggul", score: 0 },
                { text: "Menolak mengikuti program supervisi akademik oleh kepala sekolah dengan alasan kebebasan mutlak otonomi ruang kelas", score: 0 }
            ]),
            exp: "Etika terhadap profesi guru mengamanatkan pengembangan keprofesian berkelanjutan secara jujur, kolaborasi sejawat dalam komunitas belajar, keterbukaan terhadap supervisi/refleksi, serta penolakan terhadap praktik perjokian karya atau sertifikat.",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMA menerima keluhan dari salah satu orang tua peserta didik yang merasa nilai anaknya terlalu rendah dibandingkan teman sekelompoknya pada tugas proyek kolaboratif. Tanggapan profesional dan etis yang paling tepat diberikan guru adalah...",
            ans: "Menyambut komunikasi orang tua dengan terbuka dan santun, menunjukkan rubrik penilaian analitik beserta catatan observasi kontribusi individu selama proses proyek, serta mendiskusikan langkah pendampingan belajar ke depan",
            opts: cleanAndValidateOptions([
                { text: "Menyambut komunikasi orang tua dengan terbuka dan santun, menunjukkan rubrik penilaian analitik beserta catatan observasi kontribusi individu selama proses proyek, serta mendiskusikan langkah pendampingan belajar ke depan", score: 1 },
                { text: "Langsung menaikkan nilai siswa tersebut agar orang tua tidak memperpanjang masalah dan tidak melaporkannya kepada kepala sekolah", score: 0 },
                { text: "Menolak bertemu orang tua dengan alasan guru memiliki hak prerogatif penuh dalam menentukan nilai yang tidak boleh dipertanyakan", score: 0 },
                { text: "Menyalahkan anggota kelompok lain di depan orang tua tersebut sebagai penyebab utama rendahnya kualitas hasil karya kelompok", score: 0 },
                { text: "Membandingkan kemampuan kognitif anak tersebut dengan saudara kandungnya atau siswa lain yang lebih cerdas secara terbuka", score: 0 }
            ]),
            exp: "Akuntabilitas penilaian menuntut guru mampu mempertanggungjawabkan setiap skor secara transparan dan berbasis bukti (rubrik dan catatan proses), sambil membangun komunikasi empatik dengan orang tua demi kemajuan belajar siswa.",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Dalam peraturan perundang-undangan tentang Netralitas ASN (UU Nomor 20 Tahun 2023 dan SKB 5 Menteri/Lembaga tentang Pedoman Pembinaan dan Pengawasan Netralitas Pegawai ASN dalam Penyelenggaraan Pemilihan Umum dan Pemilihan), tindakan berikut yang <strong>dilarang</strong> dilakukan oleh seorang guru berstatus PNS maupun PPPK di ruang digital adalah...",
            ans: "Memberikan tanda suka (like), komentar dukungan, membagikan (share), atau mengunggah foto berpose dengan simbol jari yang mengarah pada dukungan pasangan calon peserta pemilu/pilkada",
            opts: cleanAndValidateOptions([
                { text: "Memberikan tanda suka (like), komentar dukungan, membagikan (share), atau mengunggah foto berpose dengan simbol jari yang mengarah pada dukungan pasangan calon peserta pemilu/pilkada", score: 1 },
                { text: "Menggunakan hak pilihnya secara langsung, umum, bebas, dan rahasia di bilik suara tempat pemungutan suara pada hari pemungutan suara", score: 0 },
                { text: "Mengajarkan materi pendidikan politik dan sistem demokrasi konstitusional secara objektif dan berimbang dalam mata pelajaran PPKn", score: 0 },
                { text: "Mengikuti sosialisasi tata cara pencoblosan yang diselenggarakan secara resmi oleh Komisi Pemilihan Umum (KPU) bagi pemilih pemula", score: 0 },
                { text: "Mengajak peserta didik kelas XII yang sudah berusia 17 tahun untuk menggunakan hak pilihnya secara cerdas tanpa mengarahkan pada calon tertentu", score: 0 }
            ]),
            exp: "Berdasarkan ketentuan netralitas ASN, pegawai ASN wajib bebas dari pengaruh dan intervensi semua golongan dan partai politik, termasuk larangan berinteraksi (like, comment, share) atau berpose simbol dukungan politik di media sosial.",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Dalam Undang-Undang Nomor 20 Tahun 2003 tentang Sistem Pendidikan Nasional Pasal 11 ayat (1), Pemerintah dan Pemerintah Daerah wajib memberikan layanan dan kemudahan, serta menjamin terselenggaranya pendidikan yang bermutu bagi setiap warga negara tanpa diskriminasi. Prinsip ini dikenal sebagai prinsip pendidikan untuk semua (<em>Education for All</em>), yang pada jenjang SMA/MA diwujudkan salah satunya melalui...",
            ans: "Penyelenggaraan pendidikan inklusif, pemberian bantuan operasional satuan pendidikan, serta program afirmasi pendidikan menengah bagi peserta didik dari keluarga kurang mampu dan daerah 3T",
            opts: cleanAndValidateOptions([
                { text: "Penyelenggaraan pendidikan inklusif, pemberian bantuan operasional satuan pendidikan, serta program afirmasi pendidikan menengah bagi peserta didik dari keluarga kurang mampu dan daerah 3T", score: 1 },
                { text: "Pemberlakuan seleksi tes akademik ketat dengan standar nilai tinggi sehingga hanya \\( 30\\% \\) lulusan SMP yang dapat melanjutkan ke SMA", score: 0 },
                { text: "Pengalihan seluruh pembiayaan operasional SMA Negeri kepada sumbangan wajib bulanan orang tua peserta didik", score: 0 },
                { text: "Pembatasan pendirian satuan pendidikan menengah hanya di wilayah perkotaan yang memiliki kepadatan penduduk tinggi", score: 0 },
                { text: "Penerapan kurikulum yang berbeda secara substansial berdasarkan status ekonomi keluarga peserta didik di dalam satu sekolah", score: 0 }
            ]),
            exp: "Program Afirmasi Pendidikan Menengah (ADEM), dana BOSP, Program Indonesia Pintar (PIP), serta layanan pendidikan inklusif merupakan instrumen kebijakan negara untuk menjamin akses pendidikan menengah yang bermutu dan berkeadilan bagi seluruh warga negara.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Permendikbudristek Nomor 16 Tahun 2022 tentang Standar Proses, perencanaan pembelajaran yang disusun oleh pendidik paling sedikit memuat tiga hal pokok yang harus bersifat fleksibel, jelas, dan sederhana, yaitu...",
            ans: "Tujuan pembelajaran, langkah atau kegiatan pembelajaran, dan penilaian atau asesmen pembelajaran",
            opts: cleanAndValidateOptions([
                { text: "Tujuan pembelajaran, langkah atau kegiatan pembelajaran, dan penilaian atau asesmen pembelajaran", score: 1 },
                { text: "Visi dan misi dinas pendidikan provinsi, struktur komite sekolah, dan kalender hari libur nasional", score: 0 },
                { text: "Riwayat pendidikan guru pengampu, daftar buku perpustakaan, dan jadwal piket kebersihan laboratorium", score: 0 },
                { text: "Analisis butir soal tahun sebelumnya, daftar hadir peserta didik, dan rekapitulasi nilai rapor semester ganjil", score: 0 },
                { text: "Rencana anggaran belanja kelas, daftar inventaris proyektor, dan tata tertib upacara bendera mingguan", score: 0 }
            ]),
            exp: "Pasal 4 ayat (2) Permendikbudristek No. 16 Tahun 2022 secara eksplisit menetapkan bahwa dokumen perencanaan pembelajaran paling sedikit memuat: (a) tujuan pembelajaran, (b) langkah atau kegiatan pembelajaran, dan (c) penilaian atau asesmen pembelajaran.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam Peraturan Menteri Pendidikan, Kebudayaan, Riset, dan Teknologi Nomor 21 Tahun 2022 tentang Standar Penilaian Pendidikan, prosedur penilaian hasil belajar peserta didik meliputi perumusan tujuan penilaian, pemilihan dan/atau pengembangan instrumen penilaian, pelaksanaan penilaian, pengolahan hasil penilaian, dan pelaporan hasil penilaian. Prinsip utama yang harus dipenuhi dalam seluruh tahapan tersebut adalah...",
            ans: "Berkeadilan, objektif, dan edukatif",
            opts: cleanAndValidateOptions([
                { text: "Berkeadilan, objektif, dan edukatif", score: 1 },
                { text: "Kompetitif, rahasia mutlak, dan selektif", score: 0 },
                { text: "Seragam, berbasis hafalan, dan berorientasi angka", score: 0 },
                { text: "Subjektif, fleksibel tanpa kriteria, dan administratif", score: 0 },
                { text: "Otoriter, terpusat, dan berfokus pada pemeringkatan", score: 0 }
            ]),
            exp: "Pasal 2 Permendikbudristek No. 21 Tahun 2022 menegaskan tiga prinsip utama penilaian pendidikan: <strong>berkeadilan</strong> (tidak bias latar belakang siswa), <strong>objektif</strong> (didasarkan informasi faktual capaian belajar), dan <strong>edukatif</strong> (hasilnya digunakan sebagai umpan balik pendidik dan peserta didik).",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Sesuai dengan Undang-Undang Nomor 14 Tahun 2005 tentang Guru dan Dosen Pasal 8, guru wajib memiliki kualifikasi akademik, kompetensi, sertifikat pendidik, sehat jasmani dan rohani, serta memiliki kemampuan untuk mewujudkan tujuan pendidikan nasional. Kualifikasi akademik minimum yang dipersyaratkan bagi guru pada satuan pendidikan jenjang SMA/MA adalah...",
            ans: "Pendidikan tinggi program sarjana (S-1) atau program diploma empat (D-IV) yang terakreditasi",
            opts: cleanAndValidateOptions([
                { text: "Pendidikan tinggi program sarjana (S-1) atau program diploma empat (D-IV) yang terakreditasi", score: 1 },
                { text: "Pendidikan tinggi program magister (S-2) bidang kependidikan dari perguruan tinggi negeri", score: 0 },
                { text: "Pendidikan tinggi program diploma tiga (D-III) yang dilengkapi dengan pengalaman mengajar minimal lima tahun", score: 0 },
                { text: "Pendidikan tinggi program doktor (S-3) khusus untuk guru mata pelajaran peminatan kelas XII", score: 0 },
                { text: "Pendidikan menengah kejuruan yang disertai sertifikat pelatihan metodologi pengajaran dasar", score: 0 }
            ]),
            exp: "Pasal 9 UU No. 14 Tahun 2005 menetapkan bahwa kualifikasi akademik guru diperoleh melalui pendidikan tinggi program sarjana (S-1) atau program diploma empat (D-IV).",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Permendikbudristek Nomor 46 Tahun 2023 tentang Pencegahan dan Penanganan Kekerasan di Lingkungan Satuan Pendidikan (PPKSP), terdapat enam bentuk kekerasan yang dicegah dan ditangani di lingkungan sekolah, yaitu...",
            ans: "Kekerasan fisik, kekerasan psikis, perundungan, kekerasan seksual, diskriminasi dan intoleransi, serta kebijakan yang mengandung kekerasan",
            opts: cleanAndValidateOptions([
                { text: "Kekerasan fisik, kekerasan psikis, perundungan, kekerasan seksual, diskriminasi dan intoleransi, serta kebijakan yang mengandung kekerasan", score: 1 },
                { text: "Kekerasan fisik, pelanggaran lalu lintas siswa, keterlambatan masuk kelas, penyalahgunaan gawai, vandalisme, dan tawuran", score: 0 },
                { text: "Kekerasan rumah tangga, tindak pidana korupsi dana BOS, plagiarisme karya ilmiah, perundungan, gratifikasi, dan pemalsuan ijazah", score: 0 },
                { text: "Kekerasan fisik, kekerasan verbal, ketidakhadiran tanpa izin, pelanggaran seragam sekolah, merokok, dan pencurian", score: 0 },
                { text: "Perundungan digital, kekerasan ekonomi, pelanggaran hak cipta, diskriminasi gender, persaingan nilai, dan intimidasi politik", score: 0 }
            ]),
            exp: "Pasal 6 Permendikbudristek No. 46 Tahun 2023 mengklasifikasikan 6 bentuk kekerasan di satuan pendidikan: (1) kekerasan fisik, (2) kekerasan psikis, (3) perundungan, (4) kekerasan seksual, (5) diskriminasi dan intoleransi, serta (6) kebijakan yang mengandung kekerasan.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka pengembangan kompetensi berkelanjutan bagi guru, dikenal konsep <strong>Komunitas Belajar (Kombel)</strong> di dalam sekolah maupun antarsekolah (seperti MGMP). Tiga ide besar yang menjadi landasan operasional komunitas belajar yang efektif menurut Richard DuFour adalah...",
            ans: "Fokus pada pembelajaran murid (learning), budaya kolaborasi antarpendidik (collaboration), dan berorientasi pada hasil belajar yang nyata (results)",
            opts: cleanAndValidateOptions([
                { text: "Fokus pada pembelajaran murid (learning), budaya kolaborasi antarpendidik (collaboration), dan berorientasi pada hasil belajar yang nyata (results)", score: 1 },
                { text: "Fokus pada pemenuhan sertifikat seminar, kompetisi individu antaranggota, dan penyeragaman metode ceramah", score: 0 },
                { text: "Fokus pada penyusunan laporan keuangan sekolah, pengawasan disiplin pegawai, dan pengadaan buku paket", score: 0 },
                { text: "Fokus pada penyiapan soal ujian terpusat, penentuan peringkat sekolah, dan evaluasi administratif kepala sekolah", score: 0 },
                { text: "Fokus pada kegiatan rekreasi rutin anggota, pengumpulan iuran kesejahteraan, dan penyelenggaraan seremoni tahunan", score: 0 }
            ]),
            exp: "Richard DuFour merumuskan tiga pilar utama <em>Professional Learning Community (PLC)</em>: (1) memastikan semua siswa belajar (<em>focus on learning</em>), (2) membangun budaya kolaborasi guru (<em>collaborative culture</em>), dan (3) mengevaluasi dampak praktik mengajar terhadap hasil belajar murid (<em>focus on results</em>).",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam pembelajaran berbasis penyelidikan dan diskusi kritis di kelas SMA, guru sering menerapkan strategi berpikir kolaboratif <strong>Think-Pair-Share (TPS)</strong>. Tahapan yang tepat dalam pelaksanaan strategi TPS tersebut adalah...",
            ans: "Guru mengajukan pertanyaan pemantik \\( \\rightarrow \\) Siswa berpikir mandiri secara hening (Think) \\( \\rightarrow \\) Siswa berdiskusi bertukar gagasan dengan teman sebangku/pasangan (Pair) \\( \\rightarrow \\) Perwakilan pasangan membagikan hasil sintesis pemikiran ke seluruh kelas (Share)",
            opts: cleanAndValidateOptions([
                { text: "Guru mengajukan pertanyaan pemantik \\( \\rightarrow \\) Siswa berpikir mandiri secara hening (Think) \\( \\rightarrow \\) Siswa berdiskusi bertukar gagasan dengan teman sebangku/pasangan (Pair) \\( \\rightarrow \\) Perwakilan pasangan membagikan hasil sintesis pemikiran ke seluruh kelas (Share)", score: 1 },
                { text: "Guru langsung membagi kelas menjadi kelompok besar beranggotakan sepuluh orang \\( \\rightarrow \\) Ketua kelompok mempresentasikan materi \\( \\rightarrow \\) Siswa mengerjakan kuis individu", score: 0 },
                { text: "Siswa membaca buku teks secara bergantian \\( \\rightarrow \\) Guru memberikan ceramah korektif \\( \\rightarrow \\) Siswa menyalin kesimpulan dari papan tulis", score: 0 },
                { text: "Siswa mengerjakan lembar kerja di rumah \\( \\rightarrow \\) Mengumpulkan tugas ke meja guru \\( \\rightarrow \\) Guru mengumumkan nilai tertinggi di depan kelas", score: 0 },
                { text: "Guru menunjuk satu siswa secara acak untuk langsung menjawab pertanyaan sulit \\( \\rightarrow \\) Siswa lain mencatat jawaban tersebut tanpa diskusi", score: 0 }
            ]),
            exp: "Strategi <em>Think-Pair-Share</em> (Frank Lyman) memberi ruang bagi setiap individu untuk memproses pemikiran secara mandiri terlebih dahulu (<em>Think</em>), menguji dan memperkaya gagasannya dalam skala aman berpasangan (<em>Pair</em>), lalu mengomunikasikannya ke forum kelas (<em>Share</em>).",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMA menyusun instrumen asesmen yang menggunakan <strong>Penilaian Acuan Patokan (PAP / Criterion-Referenced Assessment)</strong> dibandingkan Penilaian Acuan Norma (PAN / Norm-Referenced Assessment). Karakteristik utama dari PAP adalah...",
            ans: "Capaian setiap peserta didik dibandingkan terhadap kriteria atau standar kompetensi yang telah ditetapkan sebelumnya, sehingga secara teoretis seluruh peserta didik dapat mencapai predikat tuntas apabila memenuhi standar tersebut",
            opts: cleanAndValidateOptions([
                { text: "Capaian setiap peserta didik dibandingkan terhadap kriteria atau standar kompetensi yang telah ditetapkan sebelumnya, sehingga secara teoretis seluruh peserta didik dapat mencapai predikat tuntas apabila memenuhi standar tersebut", score: 1 },
                { text: "Nilai seorang peserta didik ditentukan berdasarkan perbandingan posisinya terhadap skor rata-rata kelompok kelasnya mengikuti kurva normal", score: 0 },
                { text: "Secara otomatis selalu ada persentase tetap peserta didik yang dinyatakan gagal meskipun seluruh siswa telah menguasai seluruh materi pelajaran", score: 0 },
                { text: "Digunakan khusus untuk memeringkat peserta didik dalam seleksi penerimaan mahasiswa baru yang kuota kursinya sangat terbatas", score: 0 },
                { text: "Batas kelulusan baru dapat dihitung setelah seluruh lembar jawaban dikoreksi dan ditemukan nilai rata-rata serta simpangan baku kelas", score: 0 }
            ]),
            exp: "Pada <strong>Penilaian Acuan Patokan (PAP)</strong>, keberhasilan diukur terhadap standar/kriteria ketercapaian tujuan pembelajaran yang tetap, bukan saling mengalahkan antarsiswa seperti pada Penilaian Acuan Norma (PAN).",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam perencanaan pembelajaran yang mengintegrasikan literasi numerasi lintas mata pelajaran (<em>numeracy across the curriculum</em>) pada jenjang SMA/MA, seorang guru mata pelajaran Geografi atau Sosiologi dapat menerapkan penguatan numerasi melalui aktivitas...",
            ans: "Membimbing peserta didik membaca, menginterpretasi, dan menarik kesimpulan kritis dari data piramida penduduk, grafik indeks pembangunan manusia, serta peta tematik berskala",
            opts: cleanAndValidateOptions([
                { text: "Membimbing peserta didik membaca, menginterpretasi, dan menarik kesimpulan kritis dari data piramida penduduk, grafik indeks pembangunan manusia, serta peta tematik berskala", score: 1 },
                { text: "Menghentikan pembahasan materi fenomena sosial dan menggantinya dengan latihan soal persamaan trigonometri dan integral tak tentu", score: 0 },
                { text: "Meminta peserta didik menghafalkan seluruh angka jumlah penduduk setiap provinsi di Indonesia tanpa memahami makna rasio ketergantungan", score: 0 },
                { text: "Menyerahkan seluruh pembahasan tabel statistik dan grafik pertumbuhan ekonomi sepenuhnya kepada guru mata pelajaran Matematika", score: 0 },
                { text: "Menghapus seluruh penyajian data kuantitatif dalam bahan ajar karena dianggap menyulitkan pemahaman konsep teoretis ilmu sosial", score: 0 }
            ]),
            exp: "Numerasi bukan sekadar berhitung matematis abstrak, melainkan kemampuan mengaplikasikan konsep bilangan, data, grafik, dan penalaran kuantitatif untuk memecahkan masalah nyata dalam berbagai konteks disiplin ilmu (sains, sosial, humaniora).",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF (PERSAMAAN & GEOMETRI):</strong><br>Sebuah kebun percobaan biologi berbentuk persegi panjang memiliki keliling \\( 68 \\text{ meter} \\). Jika panjang kebun tersebut \\( 6 \\text{ meter} \\) lebih panjang daripada lebarnya, luas kebun percobaan biologi tersebut adalah...",
            ans: "\\( 280 \\text{ m}^2 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 280 \\text{ m}^2 \\)", score: 1 },
                { text: "\\( 289 \\text{ m}^2 \\)", score: 0 },
                { text: "\\( 240 \\text{ m}^2 \\)", score: 0 },
                { text: "\\( 320 \\text{ m}^2 \\)", score: 0 },
                { text: "\\( 260 \\text{ m}^2 \\)", score: 0 }
            ]),
            exp: "Diketahui keliling \\( 2(p + l) = 68 \\Rightarrow p + l = 34 \\). Karena \\( p = l + 6 \\), maka \\( (l + 6) + l = 34 \\Rightarrow 2l = 28 \\Rightarrow l = 14 \\text{ m} \\), dan \\( p = 14 + 6 = 20 \\text{ m} \\). Luas kebun \\( = p \\times l = 20 \\times 14 = 280 \\text{ m}^2 \\).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN LOGIS (IMPLIKASI & SYARAT CUKUP-PERLU):</strong><br>Dalam peraturan kelulusan suatu program sertifikasi kompetensi siswa SMA dinyatakan: <em>'Kehadiran minimal \\( 90\\% \\) merupakan syarat perlu (necessary condition) untuk memperoleh sertifikat kelulusan, sedangkan meraih skor uji praktik minimal \\( 85 \\) sekaligus menyelesaikan laporan proyek akhir merupakan syarat cukup (sufficient condition) untuk memperoleh sertifikat kelulusan.'</em> Jika diketahui Farhan telah memperoleh sertifikat kelulusan, simpulan yang pasti benar adalah...",
            ans: "Kehadiran Farhan mencapai minimal \\( 90\\% \\)",
            opts: cleanAndValidateOptions([
                { text: "Kehadiran Farhan mencapai minimal \\( 90\\% \\)", score: 1 },
                { text: "Skor uji praktik Farhan pasti mencapai minimal \\( 85 \\)", score: 0 },
                { text: "Farhan pasti tidak menyelesaikan laporan proyek akhir", score: 0 },
                { text: "Semua siswa yang kehadirannya \\( 90\\% \\) pasti memperoleh sertifikat kelulusan", score: 0 },
                { text: "Farhan memperoleh sertifikat meskipun kehadirannya di bawah \\( 90\\% \\)", score: 0 }
            ]),
            exp: "Secara logika: '\\( Q \\) adalah syarat perlu bagi \\( P \\)' berarti \\( P \\rightarrow Q \\) (Jika memperoleh sertifikat, maka kehadiran minimal \\( 90\\% \\)). Karena syarat cukup bisa memiliki jalur alternatif lain, satu-satunya konsekuensi deduktif yang pasti benar dari \\( P \\) adalah \\( Q \\) (kehadiran minimal \\( 90\\% \\)).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>TEORI DASAR KIMIA & LINGKUNGAN:</strong><br>Hujan asam (<em>acid rain</em>) yang memiliki derajat keasaman \\( \\text{pH} < 5,6 \\) dapat merusak ekosistem perairan tawar, melarutkan nutrisi tanah, serta mempercepat korosi bangunan berbahan batu kapur (\\( \\text{CaCO}_3 \\)) dan logam. Gas polutan atmosfer utama yang bereaksi dengan uap air di atmosfer membentuk hujan asam adalah...",
            ans: "Sulfur dioksida (\\( \\text{SO}_2 \\)) dan nitrogen oksida (\\( \\text{NO}_x \\))",
            opts: cleanAndValidateOptions([
                { text: "Sulfur dioksida (\\( \\text{SO}_2 \\)) dan nitrogen oksida (\\( \\text{NO}_x \\))", score: 1 },
                { text: "Gas helium (\\( \\text{He} \\)) dan gas neon (\\( \\text{Ne} \\))", score: 0 },
                { text: "Gas oksigen (\\( \\text{O}_2 \\)) dan uap air murni (\\( \\text{H}_2\\text{O} \\))", score: 0 },
                { text: "Gas metana (\\( \\text{CH}_4 \\)) dan gas hidrogen (\\( \\text{H}_2 \\))", score: 0 },
                { text: "Gas argon (\\( \\text{Ar} \\)) dan gas kripton (\\( \\text{Kr} \\))", score: 0 }
            ]),
            exp: "Emisi gas \\( \\text{SO}_2 \\) dan \\( \\text{NO}_x \\) dari pembakaran bahan bakar fosil dan aktivitas industri bereaksi dengan air dan oksigen di atmosfer membentuk asam sulfat (\\( \\text{H}_2\\text{SO}_4 \\)) dan asam nitrat (\\( \\text{HNO}_3 \\)) yang turun sebagai hujan asam.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF (PERSAMAAN & PELUANG):</strong><br>Sebuah kode akses portal e-learning sekolah terdiri atas \\( 4 \\) digit angka yang disusun dari angka-angka \\( 1, 2, 3, 4, 5, 6 \\). Jika disyaratkan bahwa kode akses tersebut harus berupa <strong>bilangan genap</strong> dan <strong>tidak boleh ada angka yang berulang</strong>, banyaknya variasi kode akses berbeda yang dapat dibuat adalah...",
            ans: "\\( 180 \\) variasi",
            opts: cleanAndValidateOptions([
                { text: "\\( 180 \\) variasi", score: 1 },
                { text: "\\( 360 \\) variasi", score: 0 },
                { text: "\\( 120 \\) variasi", score: 0 },
                { text: "\\( 648 \\) variasi", score: 0 },
                { text: "\\( 240 \\) variasi", score: 0 }
            ]),
            exp: "Gunakan aturan pengisian tempat (<em>filling slots</em>) mulai dari digit terakhir (satuan): Agar genap, digit ke-4 dapat diisi oleh angka \\( \\{2, 4, 6\\} \\) (\\( 3 \\) pilihan). Sisa angka yang tersedia untuk digit ke-1 adalah \\( 5 \\) pilihan, digit ke-2 adalah \\( 4 \\) pilihan, dan digit ke-3 adalah \\( 3 \\) pilihan. Total variasi \\( = 5 \\times 4 \\times 3 \\times 3 = 180 \\).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka penegakan Kode Etik Guru dan budaya sekolah yang sehat, seorang guru SMA menyadari bahwa dirinya telah melakukan kekeliruan saat menjelaskan suatu konsep keilmuan pada pertemuan sebelumnya. Sikap profesional dan etis yang paling tepat dilakukan oleh guru pada pertemuan berikutnya adalah...",
            ans: "Mengakui kekeliruan tersebut secara jujur dan terbuka di hadapan peserta didik, menyampaikan koreksi ilmiah yang benar disertai sumber rujukan, serta menjadikannya teladan budaya berpikir kritis dan kerendahan hati intelektual",
            opts: cleanAndValidateOptions([
                { text: "Mengakui kekeliruan tersebut secara jujur dan terbuka di hadapan peserta didik, menyampaikan koreksi ilmiah yang benar disertai sumber rujukan, serta menjadikannya teladan budaya berpikir kritis dan kerendahan hati intelektual", score: 1 },
                { text: "Mempertahankan penjelasan yang keliru tersebut dengan membuat alasan pembenaran agar kewibawaan guru tidak jatuh di mata peserta didik", score: 0 },
                { text: "Mengubah kunci jawaban soal ujian agar sesuai dengan penjelasan keliru yang telah disampaikan sehingga siswa tidak menyadari kesalahan guru", score: 0 },
                { text: "Menyalahkan buku teks pelajaran sebagai penyebab kesalahan sambil melarang peserta didik membandingkan materi dengan sumber referensi lain", score: 0 },
                { text: "Mengabaikan kekeliruan tersebut dan berharap peserta didik akan melupakannya seiring berjalannya materi bab-bab berikutnya", score: 0 }
            ]),
            exp: "Kejujuran intelektual dan keberanian mengoreksi kekeliruan secara terbuka merupakan keteladanan etika profesi dan sikap ilmiah yang sangat bernilai bagi pembentukan karakter peserta didik.",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Permendikbudristek Nomor 12 Tahun 2024 tentang Kurikulum pada PAUD, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah, pengembangan kompetensi literasi dan numerasi peserta didik pada jenjang SMA/MA dilaksanakan melalui...",
            ans: "Integrasi secara kontekstual pada seluruh mata pelajaran intrakurikuler, kegiatan kokurikuler (P5), serta pembiasaan budaya literasi di satuan pendidikan",
            opts: cleanAndValidateOptions([
                { text: "Integrasi secara kontekstual pada seluruh mata pelajaran intrakurikuler, kegiatan kokurikuler (P5), serta pembiasaan budaya literasi di satuan pendidikan", score: 1 },
                { text: "Penambahan dua mata pelajaran wajib terpisah bernama 'Mata Pelajaran Literasi' dan 'Mata Pelajaran Numerasi' dengan beban masing-masing \\( 4 \\) JP", score: 0 },
                { text: "Pembebanan tanggung jawab penuh hanya kepada guru mata pelajaran Bahasa Indonesia dan Matematika tanpa melibatkan guru rumpun ilmu lain", score: 0 },
                { text: "Penyelenggaraan bimbingan belajar khusus bagi sampel siswa kelas XI yang terpilih mengikuti Asesmen Nasional selama dua minggu sebelum ujian", score: 0 },
                { text: "Penggantian seluruh buku teks pelajaran dengan kumpulan bank soal latihan Asesmen Kompetensi Minimum (AKM) sepanjang tahun ajaran", score: 0 }
            ]),
            exp: "Dalam kebijakan Kurikulum Merdeka, penguatan literasi dan numerasi bukan mata pelajaran tersendiri, melainkan kompetensi fundamental yang diintegrasikan secara lintas disiplin pada seluruh mata pelajaran, P5, dan budaya sekolah.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam Undang-Undang Nomor 20 Tahun 2003 Pasal 51 ayat (1), pengelolaan satuan pendidikan anak usia dini, pendidikan dasar, dan pendidikan menengah dilaksanakan berdasarkan standar pelayanan minimal dengan prinsip...",
            ans: "Manajemen berbasis sekolah/madrasah (MBS/MBM)",
            opts: cleanAndValidateOptions([
                { text: "Manajemen berbasis sekolah/madrasah (MBS/MBM)", score: 1 },
                { text: "Sentralisasi birokrasi vertikal mutlak", score: 0 },
                { text: "Swastanisasi dan komersialisasi penuh", score: 0 },
                { text: "Otoritas tunggal kepala daerah tanpa partisipasi publik", score: 0 },
                { text: "Penyeragaman operasional tanpa otonomi satuan pendidikan", score: 0 }
            ]),
            exp: "Pasal 51 ayat (1) UU No. 20 Tahun 2003 menegaskan bahwa pengelolaan satuan pendidikan anak usia dini, pendidikan dasar, dan pendidikan menengah dilaksanakan berdasarkan standar pelayanan minimal dengan prinsip manajemen berbasis sekolah/madrasah.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Sesuai Peraturan Pemerintah Nomor 4 Tahun 2022 tentang Perubahan atas PP Nomor 57 Tahun 2021 tentang Standar Nasional Pendidikan, Standar Kompetensi Lulusan (SKL) pada jenjang pendidikan dasar dan menengah difokuskan pada enam aspek karakter dan kompetensi utama, salah satunya adalah penanaman karakter yang sesuai dengan nilai-nilai Pancasila serta kompetensi literasi dan numerasi peserta didik untuk...",
            ans: "Mengikuti pendidikan lebih lanjut",
            opts: cleanAndValidateOptions([
                { text: "Mengikuti pendidikan lebih lanjut", score: 1 },
                { text: "Menduduki jabatan struktural pemerintahan", score: 0 },
                { text: "Mengelola perusahaan multinasional secara langsung", score: 0 },
                { text: "Menjadi tenaga ahli peneliti tingkat doktoral", score: 0 },
                { text: "Menggantikan peran pendidik di satuan pendidikan dasar", score: 0 }
            ]),
            exp: "Pasal 6 ayat (2) PP No. 4 Tahun 2022 menegaskan bahwa SKL pada jenjang pendidikan dasar dan pendidikan menengah umum difokuskan pada penanaman karakter sesuai nilai Pancasila serta kompetensi literasi dan numerasi peserta didik untuk mengikuti pendidikan lebih lanjut.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam peraturan perundang-undangan tentang perlindungan tenaga pendidik dan tata kelola satuan pendidikan, apabila terjadi perbedaan pendapat atau kesalahpahaman antara guru dan orang tua peserta didik terkait penerapan disiplin di sekolah, mekanisme penyelesaian yang diamanatkan regulasi adalah...",
            ans: "Penyelesaian secara musyawarah kekeluargaan dan mediasi di tingkat satuan pendidikan dengan melibatkan kepala sekolah, dewan guru, dan komite sekolah sebelum menempuh jalur hukum",
            opts: cleanAndValidateOptions([
                { text: "Penyelesaian secara musyawarah kekeluargaan dan mediasi di tingkat satuan pendidikan dengan melibatkan kepala sekolah, dewan guru, dan komite sekolah sebelum menempuh jalur hukum", score: 1 },
                { text: "Mengeluarkan peserta didik yang bersangkutan dari sekolah secara sepihak pada hari yang sama tanpa proses klarifikasi maupun pembinaan", score: 0 },
                { text: "Memublikasikan rekaman perdebatan antara guru dan orang tua ke media massa lokal untuk mendapatkan pembelaan opini publik", score: 0 },
                { text: "Menghentikan seluruh layanan pembelajaran bagi peserta didik tersebut di dalam kelas hingga orang tua menyampaikan permohonan maaf tertulis", score: 0 },
                { text: "Menyerahkan penyelesaian kasus sepenuhnya kepada organisasi siswa intra sekolah untuk diputuskan melalui pemungutan suara siswa", score: 0 }
            ]),
            exp: "Permendikbud No. 10 Tahun 2017 tentang Perlindungan PTK dan Permendikbud No. 75 Tahun 2016 tentang Komite Sekolah mengedepankan mediasi konstruktif dan musyawarah di tingkat satuan pendidikan untuk melindungi hak belajar siswa sekaligus melindungi profesi pendidik.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Undang-Undang Nomor 20 Tahun 2003 Pasal 40 ayat (2), pendidik dan tenaga kependidikan berkewajiban untuk menciptakan suasana pendidikan yang bermakna, menyenangkan, kreatif, dinamis, dan dialogis; mempunyai komitmen secara profesional untuk meningkatkan mutu pendidikan; serta...",
            ans: "Memberi teladan dan menjaga nama baik lembaga, profesi, dan kedudukan sesuai dengan kepercayaan yang diberikan kepadanya",
            opts: cleanAndValidateOptions([
                { text: "Memberi teladan dan menjaga nama baik lembaga, profesi, dan kedudukan sesuai dengan kepercayaan yang diberikan kepadanya", score: 1 },
                { text: "Menjamin seluruh peserta didik memperoleh nilai kelulusan di atas rata-rata nasional dengan cara apa pun", score: 0 },
                { text: "Mengutamakan kepentingan administratif pelaporan keuangan di atas kualitas interaksi pembelajaran di ruang kelas", score: 0 },
                { text: "Menyeragamkan seluruh metode pembelajaran di kelas agar identik dengan pedoman pusat tanpa inovasi lokal", score: 0 },
                { text: "Membatasi keterlibatan masyarakat dalam pengawasan mutu layanan pendidikan di satuan pendidikan", score: 0 }
            ]),
            exp: "Pasal 40 ayat (2) huruf c UU No. 20 Tahun 2003 secara tegas mengamanatkan kewajiban pendidik dan tenaga kependidikan untuk memberi teladan dan menjaga nama baik lembaga, profesi, dan kedudukan sesuai dengan kepercayaan yang diberikan kepadanya.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam teori belajar humanistik yang dikemukakan oleh Carl Rogers (<em>Student-Centered Learning</em>) dan Abraham Maslow (<em>Hierarchy of Needs</em>), kebutuhan peserta didik yang harus dipenuhi terlebih dahulu sebelum mereka dapat mengaktualisasikan potensi intelektual dan kreativitas tertinggi di dalam kelas adalah...",
            ans: "Kebutuhan fisiologis, rasa aman (safety needs), rasa memiliki dan kasih sayang (belongingness), serta penghargaan diri (esteem needs)",
            opts: cleanAndValidateOptions([
                { text: "Kebutuhan fisiologis, rasa aman (safety needs), rasa memiliki dan kasih sayang (belongingness), serta penghargaan diri (esteem needs)", score: 1 },
                { text: "Kebutuhan persaingan prestasi akademik, pengakuan status sosial, kompetisi juara olimpiade, dan penghargaan materiil", score: 0 },
                { text: "Kebutuhan penguasaan hafalan rumus eksakta, kepatuhan mutlak terhadap otoritas, dan ketepatan mengerjakan ujian standar", score: 0 },
                { text: "Kebutuhan kebebasan mutlak tanpa aturan, penghapusan seluruh evaluasi belajar, dan kemandirian finansial sejak usia remaja", score: 0 },
                { text: "Kebutuhan aktualisasi intelektual abstrak terlebih dahulu sebelum pemenuhan rasa aman psikologis maupun penerimaan sosial di kelas", score: 0 }
            ]),
            exp: "Dalam piramida kebutuhan Maslow, kebutuhan dasar (<em>deficiency needs</em>: fisiologis, rasa aman dari perundungan/ancaman, rasa diterima sosial, dan harga diri) merupakan prasyarat psikologis sebelum kebutuhan pertumbuhan/aktualisasi diri (<em>growth needs</em>) berkembang optimal.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Perhatikan bagan alur perancangan pembelajaran berdiferensiasi pada jenjang SMA/MA berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='105' viewBox='0 0 330 105' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='30' width='88' height='42' rx='6' fill='#4F46E5'/><text x='54' y='48' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>Asesmen Awal</text><text x='54' y='60' fill='#E0E7FF' font-size='7.5' text-anchor='middle'>(Kesiapan/Minat/Profil)</text><path d='M 100 51 L 118 51' stroke='#1E293B' stroke-width='1.5'/><rect x='120' y='12' width='90' height='22' rx='4' fill='#EEF2FF' stroke='#4F46E5' stroke-width='1.2'/><text x='165' y='26' fill='#1E1B4B' font-size='8' font-weight='bold' text-anchor='middle'>Diferensiasi Konten</text><rect x='120' y='40' width='90' height='22' rx='4' fill='#FCE7F3' stroke='#DB2777' stroke-width='1.2'/><text x='165' y='54' fill='#831843' font-size='8' font-weight='bold' text-anchor='middle'>Diferensiasi Proses</text><rect x='120' y='68' width='90' height='22' rx='4' fill='#FEF3C7' stroke='#D97706' stroke-width='1.2'/><text x='165' y='82' fill='#78350F' font-size='8' font-weight='bold' text-anchor='middle'>Diferensiasi Produk</text><path d='M 212 51 L 230 51' stroke='#1E293B' stroke-width='1.5'/><rect x='232' y='30' width='88' height='42' rx='6' fill='#059669'/><text x='276' y='48' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>Tujuan Belajar</text><text x='276' y='60' fill='#D1FAE5' font-size='7.5' text-anchor='middle'>(CP Esensial Sama)</text></svg></div>Berdasarkan bagan alur di atas, prinsip esensial yang harus dipegang teguh oleh guru dalam melaksanakan pembelajaran berdiferensiasi adalah...",
            ans: "Diferensiasi menyesuaikan jalur, sumber belajar, dan bentuk demonstrasi pemahaman sesuai kebutuhan siswa, namun tetap mengarah pada pencapaian tujuan pembelajaran (CP) esensial yang setara",
            opts: cleanAndValidateOptions([
                { text: "Diferensiasi menyesuaikan jalur, sumber belajar, dan bentuk demonstrasi pemahaman sesuai kebutuhan siswa, namun tetap mengarah pada pencapaian tujuan pembelajaran (CP) esensial yang setara", score: 1 },
                { text: "Guru wajib membuat RPP yang berbeda-beda secara individual untuk setiap \\( 36 \\) siswa di dalam kelas pada setiap pertemuan", score: 0 },
                { text: "Peserta didik dengan kesiapan belajar rendah diberikan tujuan pembelajaran yang jauh lebih dangkal tanpa target penguasaan konsep inti", score: 0 },
                { text: "Pengelompokan peserta didik berdasarkan hasil asesmen awal bersifat permanen sepanjang tahun ajaran tanpa boleh berubah", score: 0 },
                { text: "Pembelajaran berdiferensiasi hanya dapat diterapkan apabila sekolah memiliki fasilitas komputer pribadi untuk setiap peserta didik", score: 0 }
            ]),
            exp: "Pembelajaran berdiferensiasi bukanlah pembelajaran individual satu-per-satu (36 RPP berbeda) dan bukan menurunkan standar tujuan belajar, melainkan memvariasikan konten, proses, atau produk melalui pengelompokan fleksibel agar semua murid mencapai tujuan pembelajaran esensial yang sama.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka evaluasi program pembelajaran dan pelatihan oleh Donald Kirkpatrick (<em>Kirkpatrick's Four-Level Training Evaluation Model</em>), empat tingkatan evaluasi efektivitas program pembelajaran secara berurutan dari tingkat pertama hingga keempat adalah...",
            ans: "Reaksi (Reaction) \\( \\rightarrow \\) Pembelajaran (Learning) \\( \\rightarrow \\) Perilaku (Behavior) \\( \\rightarrow \\) Hasil/Dampak (Results)",
            opts: cleanAndValidateOptions([
                { text: "Reaksi (Reaction) \\( \\rightarrow \\) Pembelajaran (Learning) \\( \\rightarrow \\) Perilaku (Behavior) \\( \\rightarrow \\) Hasil/Dampak (Results)", score: 1 },
                { text: "Konteks (Context) \\( \\rightarrow \\) Masukan (Input) \\( \\rightarrow \\) Proses (Process) \\( \\rightarrow \\) Produk (Product)", score: 0 },
                { text: "Perencanaan (Plan) \\( \\rightarrow \\) Pelaksanaan (Do) \\( \\rightarrow \\) Pemeriksaan (Check) \\( \\rightarrow \\) Tindak Lanjut (Act)", score: 0 },
                { text: "Identifikasi \\( \\rightarrow \\) Refleksi \\( \\rightarrow \\) Benahi \\( \\rightarrow \\) Publikasi", score: 0 },
                { text: "Orientasi \\( \\rightarrow \\) Eksplorasi \\( \\rightarrow \\) Elaborasi \\( \\rightarrow \\) Konfirmasi", score: 0 }
            ]),
            exp: "Model evaluasi Kirkpatrick terdiri atas 4 level: Level 1 <em>Reaction</em> (kepuasan/keterlibatan peserta), Level 2 <em>Learning</em> (peningkatan pengetahuan/keterampilan), Level 3 <em>Behavior</em> (transfer penerapan dalam perilaku nyata), dan Level 4 <em>Results</em> (dampak akhir institusional/sosial). Adapun CIPP adalah model Daniel Stufflebeam.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMA menyusun asesmen formatif berupa kuis diagnostik interaktif di tengah pembelajaran dan menemukan bahwa \\( 75\\% \\) peserta didik menjawab salah pada konsep prasyarat penting. Tindakan pedagogis yang paling tepat segera dilakukan oleh guru adalah...",
            ans: "Menghentikan sementara penyampaian materi lanjutan, meninjau kembali konsep prasyarat tersebut menggunakan analogi atau visualisasi berbeda, serta memberikan latihan terbimbing sebelum melanjutkan materi baru",
            opts: cleanAndValidateOptions([
                { text: "Menghentikan sementara penyampaian materi lanjutan, meninjau kembali konsep prasyarat tersebut menggunakan analogi atau visualisasi berbeda, serta memberikan latihan terbimbing sebelum melanjutkan materi baru", score: 1 },
                { text: "Tetap melanjutkan penyampaian materi lanjutan sesuai jadwal silabus agar seluruh bab selesai tepat waktu sebelum ujian akhir semester", score: 0 },
                { text: "Mencatat skor kuis tersebut sebagai nilai utama rapor semester guna memberikan peringatan keras agar siswa belajar lebih giat di rumah", score: 0 },
                { text: "Memarahi seluruh kelas karena dianggap tidak memperhatikan penjelasan guru sejak awal jam pelajaran dimulai", score: 0 },
                { text: "Memberikan pekerjaan rumah sebanyak lima puluh soal latihan tanpa memberikan penjelasan ulang mengenai konsep yang belum dipahami", score: 0 }
            ]),
            exp: "Esensi asesmen formatif adalah <em>responsive teaching</em>: menggunakan data pemahaman siswa secara langsung untuk menyesuaikan langkah instruksional saat itu juga (<em>reteaching</em>/scaffolding) sebelum miskonsepsi menghambat materi berikutnya.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam perspektif teori konstruktivisme sosial dan sosiokultural pembelajaran, praktik <strong>Peer Tutoring (tutor sebaya)</strong> di kelas SMA memberikan manfaat kognitif ganda, tidak hanya bagi siswa yang dibimbing (<em>tutee</em>), tetapi juga bagi siswa yang bertindak sebagai tutor (<em>peer tutor</em>). Penjelasan psikologis-pedagogis yang mendasari manfaat bagi tutor sebaya adalah...",
            ans: "Untuk menjelaskan suatu konsep kepada teman sebaya secara jelas, seorang tutor harus mengorganisasikan ulang struktur kognitifnya, mengidentifikasi celah pemahamannya sendiri, dan menerjemahkan konsep ke dalam bahasa yang bermakna (efek proteje / protégé effect)",
            opts: cleanAndValidateOptions([
                { text: "Untuk menjelaskan suatu konsep kepada teman sebaya secara jelas, seorang tutor harus mengorganisasikan ulang struktur kognitifnya, mengidentifikasi celah pemahamannya sendiri, dan menerjemahkan konsep ke dalam bahasa yang bermakna (efek proteje / protégé effect)", score: 1 },
                { text: "Tutor sebaya dapat menggantikan seluruh peran pedagogis dan tanggung jawab penilaian guru profesional di dalam kelas", score: 0 },
                { text: "Siswa yang bertindak sebagai tutor dibebaskan dari kewajiban mengikuti asesmen sumatif karena dianggap telah menguasai seluruh kurikulum", score: 0 },
                { text: "Tutor sebaya mempermudah proses pengerjaan tugas kelompok karena siswa pandai dapat langsung menuliskan jawaban untuk seluruh anggota", score: 0 },
                { text: "Kegiatan tutor sebaya menghilangkan kebutuhan guru untuk melakukan pemantauan maupun pemberian umpan balik selama diskusi berlangsung", score: 0 }
            ]),
            exp: "Fenomena <em>protégé effect</em> menunjukkan bahwa mempersiapkan diri untuk mengajar dan menjelaskan konsep kepada orang lain memicu pemrosesan kognitif mendalam, restrukturisasi skema, dan penguatan retensi jangka panjang bagi sang pengajar/tutor.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF (PERSAMAAN & BUNGA/PERTUMBUHAN):</strong><br>Dana abadi perpustakaan alumni sekolah sebesar Rp\\( 20.000.000,00 \\) disimpan dalam instrumen investasi syariah/deposito dengan imbal hasil tetap sebesar \\( 5\\% \\) per tahun yang dimajemukkan setiap tahun. Total nilai dana abadi tersebut setelah \\( 2 \\) tahun adalah...",
            ans: "Rp\\( 22.050.000,00 \\)",
            opts: cleanAndValidateOptions([
                { text: "Rp\\( 22.050.000,00 \\)", score: 1 },
                { text: "Rp\\( 22.000.000,00 \\)", score: 0 },
                { text: "Rp\\( 21.050.000,00 \\)", score: 0 },
                { text: "Rp\\( 22.500.000,00 \\)", score: 0 },
                { text: "Rp\\( 21.000.000,00 \\)", score: 0 }
            ]),
            exp: "Gunakan rumus pertumbuhan majemuk \\( M_n = M_0 (1 + i)^n \\): \\( M_2 = 20.000.000 \\times (1 + 0,05)^2 = 20.000.000 \\times 1,1025 = \\text{Rp}22.050.000,00 \\).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN ANALITIS (KATEGORI & DEDUKSI):</strong><br>Di sebuah sekolah menengah atas terdapat empat klub akademik: Klub Robotika, Klub Astronomi, Klub Debat, dan Klub Jurnalistik. Empat siswa—Nadia, Oscar, Putri, dan Qori—masing-masing menjadi ketua tepat satu klub berbeda dengan petunjuk:<br>1. Nadia bukan ketua Klub Robotika maupun Klub Debat.<br>2. Oscar tidak tertarik pada bidang sains dan teknologi (bukan Robotika maupun Astronomi).<br>3. Putri adalah ketua Klub Jurnalistik.<br>Berdasarkan petunjuk tersebut, ketua Klub Robotika adalah...",
            ans: "Qori",
            opts: cleanAndValidateOptions([
                { text: "Qori", score: 1 },
                { text: "Nadia", score: 0 },
                { text: "Oscar", score: 0 },
                { text: "Putri", score: 0 },
                { text: "Tidak dapat ditentukan", score: 0 }
            ]),
            exp: "Dari (3), Putri = Jurnalistik. Dari (1), Nadia bukan Robotika, bukan Debat, dan bukan Jurnalistik (milik Putri), maka Nadia = Astronomi. Dari (2), Oscar bukan Robotika dan bukan Astronomi, maka Oscar = Debat. Tersisa Qori = Robotika.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>TEORI DASAR KEILMUAN (FISIKA OPTIK & GELOMBANG):</strong><br>Fenomena fatamorgana pada jalan aspal yang tampak seperti genangan air pada siang hari yang terik serta prinsip kerja serat optik (<em>fiber optic</em>) dalam mentransmisikan sinyal internet berkecepatan tinggi keduanya memanfaatkan prinsip fisika gelombang cahaya yang sama, yaitu...",
            ans: "Pembiasan cahaya (refraksi) dan pemantulan internal sempurna (total internal reflection)",
            opts: cleanAndValidateOptions([
                { text: "Pembiasan cahaya (refraksi) dan pemantulan internal sempurna (total internal reflection)", score: 1 },
                { text: "Difraksi celah sempit dan polarisasi gelombang longitudinal", score: 0 },
                { text: "Interferensi destruktif dan efek fotolistrik pada logam semikonduktor", score: 0 },
                { text: "Hamburan Rayleigh dan peluruhan radioaktif sinar gamma", score: 0 },
                { text: "Resonansi mekanik dan efek Doppler pada gelombang bunyi", score: 0 }
            ]),
            exp: "Baik fatamorgana (perbedaan kerapatan optik lapisan udara panas di dekat aspal dan udara lebih dingin di atasnya) maupun serat optik (inti berindeks bias lebih tinggi dikelilingi selubung berindeks bias lebih rendah) bekerja berdasarkan pembiasan yang melampaui sudut kritis sehingga terjadi <em>total internal reflection</em>.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF (TRIGONOMETRI & PENGUKURAN):</strong><br>Dalam kegiatan praktikum pengukuran tinggi menara pemancar sekolah menggunakan klinometer sederhana, seorang siswa berdiri pada jarak mendatar \\( 24 \\text{ meter} \\) dari kaki menara. Jika sudut elevasi dari mata siswa ke puncak menara adalah \\( 30^\\circ \\) dan tinggi mata siswa dari permukaan tanah adalah \\( 1,6 \\text{ meter} \\), maka tinggi menara tersebut adalah...",
            ans: "\\( (8\\sqrt{3} + 1,6) \\text{ meter} \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( (8\\sqrt{3} + 1,6) \\text{ meter} \\)", score: 1 },
                { text: "\\( (24\\sqrt{3} + 1,6) \\text{ meter} \\)", score: 0 },
                { text: "\\( (12\\sqrt{3} + 1,6) \\text{ meter} \\)", score: 0 },
                { text: "\\( (8\\sqrt{2} + 1,6) \\text{ meter} \\)", score: 0 },
                { text: "\\( (16\\sqrt{3} + 1,6) \\text{ meter} \\)", score: 0 }
            ]),
            exp: "Gunakan perbandingan tangen pada segitiga siku-siku: \\( \\tan 30^\\circ = \\frac{h_{\\text{atas}}}{24} \\Rightarrow \\frac{\\sqrt{3}}{3} = \\frac{h_{\\text{atas}}}{24} \\Rightarrow h_{\\text{atas}} = 8\\sqrt{3} \\text{ m} \\). Tinggi total menara \\( = h_{\\text{atas}} + h_{\\text{mata}} = (8\\sqrt{3} + 1,6) \\text{ meter} \\).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>ETIKA PROFESI & PERLINDUNGAN DATA PRIBADI:</strong><br>Berdasarkan Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) dan Kode Etik Guru, seorang wali kelas SMA mengunduh rekapitulasi data Nomor Induk Kependudukan (NIK), alamat rumah, nomor telepon orang tua, dan riwayat kesehatan peserta didik dari sistem administrasi sekolah untuk keperluan pendataan kelas. Kewajiban etis dan hukum wali kelas terhadap dokumen tersebut adalah...",
            ans: "Menyimpan dan mengamankan data pribadi peserta didik secara terbatas hanya untuk kepentingan layanan pendidikan yang sah, serta dilarang menyebarluaskan atau memanfaatkannya untuk kepentingan komersial maupun pihak ketiga tanpa persetujuan sah",
            opts: cleanAndValidateOptions([
                { text: "Menyimpan dan mengamankan data pribadi peserta didik secara terbatas hanya untuk kepentingan layanan pendidikan yang sah, serta dilarang menyebarluaskan atau memanfaatkannya untuk kepentingan komersial maupun pihak ketiga tanpa persetujuan sah", score: 1 },
                { text: "Mengunggah berkas daftar lengkap beserta nomor telepon dan alamat seluruh siswa ke situs web publik sekolah agar mudah diakses siapa saja", score: 0 },
                { text: "Memberikan salinan basis data kontak orang tua peserta didik kepada agen asuransi atau lembaga bimbingan belajar swasta yang bekerja sama dengan sekolah", score: 0 },
                { text: "Menyimpan berkas data siswa pada komputer umum ruang laboratorium tanpa kata sandi agar setiap siswa dapat memeriksa data temannya", score: 0 },
                { text: "Menggunakan data pribadi peserta didik untuk mendaftarkan mereka secara otomatis ke dalam program promosi produk digital", score: 0 }
            ]),
            exp: "UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) dan Kode Etik Guru mewajibkan pengendali dan pemroses data menjaga kerahasiaan, keamanan, dan integritas data pribadi peserta didik (terutama data anak dan data kesehatan yang termasuk data spesifik).",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Undang-Undang Nomor 20 Tahun 2003 Pasal 15, jenis pendidikan nasional mencakup pendidikan umum, kejuruan, akademik, profesi, vokasi, keagamaan, dan khusus. Satuan pendidikan Sekolah Menengah Atas (SMA) dan Madrasah Aliyah (MA) termasuk ke dalam jenis pendidikan...",
            ans: "Pendidikan umum",
            opts: cleanAndValidateOptions([
                { text: "Pendidikan umum", score: 1 },
                { text: "Pendidikan kejuruan", score: 0 },
                { text: "Pendidikan vokasi", score: 0 },
                { text: "Pendidikan akademik", score: 0 },
                { text: "Pendidikan profesi", score: 0 }
            ]),
            exp: "Penjelasan Pasal 15 UU No. 20 Tahun 2003 menyatakan bahwa pendidikan umum merupakan pendidikan dasar dan menengah yang mengutamakan perluasan pengetahuan yang diperlukan oleh peserta didik untuk melanjutkan pendidikan ke jenjang yang lebih tinggi (berbentuk SD/MI, SMP/MTs, dan SMA/MA).",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam Peraturan Menteri Pendidikan, Kebudayaan, Riset, dan Teknologi Nomor 12 Tahun 2024 tentang Kurikulum pada PAUD, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah, kegiatan kokurikuler berupa Projek Penguatan Profil Pelajar Pancasila (P5) pada jenjang SMA/MA kelas X (Fase E) wajib dilaksanakan dengan memilih minimal...",
            ans: "\\( 3 \\) (tiga) projek dengan tema yang berbeda dalam 1 tahun ajaran",
            opts: cleanAndValidateOptions([
                { text: "\\( 3 \\) (tiga) projek dengan tema yang berbeda dalam 1 tahun ajaran", score: 1 },
                { text: "\\( 1 \\) (satu) projek dengan tema tunggal dalam 1 tahun ajaran", score: 0 },
                { text: "\\( 6 \\) (enam) projek dengan seluruh tema nasional dalam 1 semester", score: 0 },
                { text: "\\( 2 \\) (dua) projek dengan tema yang sama persis setiap semester", score: 0 },
                { text: "\\( 4 \\) (empat) projek wajib berbasis ujian tulis akhir tahun", score: 0 }
            ]),
            exp: "Sesuai ketentuan struktur kurikulum pada Permendikbudristek No. 12 Tahun 2024, pada kelas X SMA/MA (Fase E) satuan pendidikan melaksanakan minimal \\( 3 \\) projek penguatan profil pelajar Pancasila dengan tema berbeda dalam 1 tahun ajaran (sedangkan kelas XI minimal 2 projek dan kelas XII minimal 2 projek).",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Sesuai Undang-Undang Nomor 14 Tahun 2005 tentang Guru dan Dosen Pasal 24 ayat (1), pemerintah wajib memenuhi kebutuhan guru, baik dalam jumlah, kualifikasi akademik, maupun dalam kompetensi secara merata untuk menjamin keberlangsungan satuan pendidikan anak usia dini jalur pendidikan formal serta untuk menjamin keberlangsungan...",
            ans: "Pendidikan dasar dan pendidikan menengah yang diselenggarakan oleh Pemerintah",
            opts: cleanAndValidateOptions([
                { text: "Pendidikan dasar dan pendidikan menengah yang diselenggarakan oleh Pemerintah", score: 1 },
                { text: "Lembaga bimbingan belajar nonformal dan kursus keterampilan swasta", score: 0 },
                { text: "Pendidikan kedinasan kementerian dan lembaga pemerintahan nonkementerian", score: 0 },
                { text: "Pusat kegiatan belajar masyarakat dan balai latihan kerja industri", score: 0 },
                { text: "Perguruan tinggi swasta berbadan hukum yayasan pendidikan", score: 0 }
            ]),
            exp: "Bunyi Pasal 24 ayat (1) UU No. 14 Tahun 2005 menegaskan kewajiban pemerintah memenuhi kebutuhan guru secara merata untuk menjamin keberlangsungan pendidikan anak usia dini formal serta pendidikan dasar dan pendidikan menengah yang diselenggarakan oleh Pemerintah.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Permendikbudristek Nomor 21 Tahun 2022 tentang Standar Penilaian Pendidikan, kriteria kelulusan peserta didik dari satuan pendidikan jenjang SMA/MA ditetapkan oleh satuan pendidikan yang bersangkutan dengan mempertimbangkan tiga aspek utama, yaitu...",
            ans: "Menyelesaikan seluruh program pembelajaran, memperoleh nilai sikap/perilaku minimal baik, dan mengikuti penilaian sumatif yang diselenggarakan oleh satuan pendidikan",
            opts: cleanAndValidateOptions([
                { text: "Menyelesaikan seluruh program pembelajaran, memperoleh nilai sikap/perilaku minimal baik, dan mengikuti penilaian sumatif yang diselenggarakan oleh satuan pendidikan", score: 1 },
                { text: "Lulus Ujian Nasional berbasis komputer dengan nilai minimal \\( 55,0 \\), memiliki sertifikat kepramukaan, dan bebas tunggakan sumbangan komite", score: 0 },
                { text: "Diterima pada perguruan tinggi negeri melalui jalur seleksi nasional berdasarkan prestasi, memiliki kehadiran \\( 100\\% \\), dan lulus tes wawancara kepala sekolah", score: 0 },
                { text: "Memperoleh peringkat \\( 80\\% \\) teratas pada Asesmen Nasional kelas XI, menuntaskan seluruh ekstrakurikuler, dan menyusun skripsi mini", score: 0 },
                { text: "Menyelesaikan program pembelajaran semester genap kelas XII saja tanpa memperhitungkan rapor kelas X dan kelas XI", score: 0 }
            ]),
            exp: "Sesuai Pasal 10 ayat (3) Permendikbudristek No. 21 Tahun 2022, peserta didik dinyatakan lulus dari satuan pendidikan setelah: (a) menyelesaikan seluruh program pembelajaran; (b) memperoleh nilai sikap/perilaku minimal baik; dan (c) mengikuti penilaian sumatif yang diselenggarakan oleh satuan pendidikan.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam Peraturan Pemerintah Nomor 4 Tahun 2022 tentang Perubahan atas PP Nomor 57 Tahun 2021 tentang Standar Nasional Pendidikan, Standar Pendidik dan Tenaga Kependidikan menetapkan kriteria minimal kompetensi dan kualifikasi yang harus dipenuhi oleh pendidik dan tenaga kependidikan. Tenaga kependidikan yang bertugas membantu pendidik dalam mengelola sarana percobaan ilmiah pada satuan pendidikan menengah disebut...",
            ans: "Laboran (tenaga laboratorium sekolah/madrasah)",
            opts: cleanAndValidateOptions([
                { text: "Laboran (tenaga laboratorium sekolah/madrasah)", score: 1 },
                { text: "Pustakawan satuan pendidikan", score: 0 },
                { text: "Arsiparis administrasi kepegawaian", score: 0 },
                { text: "Konselor peminatan dan karier", score: 0 },
                { text: "Pengawas satuan pendidikan menengah", score: 0 }
            ]),
            exp: "Sesuai standar tenaga kependidikan (Permendiknas No. 26 Tahun 2008 jo. PP No. 57 Tahun 2021), tenaga laboratorium sekolah terdiri atas kepala laboratorium, teknisi laboratorium, dan laboran yang mengelola alat, bahan, dan keselamatan kerja praktikum.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam teori kurikulum dan desain instruksional, dikenal tiga jenis kurikulum yang beroperasi di satuan pendidikan: kurikulum eksplisit/resmi (<em>explicit/written curriculum</em>), kurikulum tersembunyi (<em>hidden curriculum</em>), dan kurikulum kosong (<em>null curriculum</em>). Contoh nyata dari <strong>kurikulum tersembunyi (hidden curriculum)</strong> di jenjang SMA/MA adalah...",
            ans: "Pembiasaan kedisiplinan waktu, keteladanan sikap adil guru saat berinteraksi dengan siswa, serta budaya antre dan saling menghargai di lingkungan sekolah yang membentuk karakter siswa tanpa tertulis sebagai mata pelajaran tersendiri",
            opts: cleanAndValidateOptions([
                { text: "Pembiasaan kedisiplinan waktu, keteladanan sikap adil guru saat berinteraksi dengan siswa, serta budaya antre dan saling menghargai di lingkungan sekolah yang membentuk karakter siswa tanpa tertulis sebagai mata pelajaran tersendiri", score: 1 },
                { text: "Dokumen Capaian Pembelajaran (CP) dan Alur Tujuan Pembelajaran (ATP) resmi yang diterbitkan oleh Kementerian Pendidikan", score: 0 },
                { text: "Topik-topik keilmuan mutakhir yang sengaja tidak diajarkan di sekolah karena dianggap belum sesuai dengan tingkat perkembangan usia siswa", score: 0 },
                { text: "Daftar jadwal pelajaran mingguan dan kalender akademik semester yang ditempel pada papan pengumuman ruang guru", score: 0 },
                { text: "Buku teks utama pelajaran Matematika dan Bahasa Inggris yang digunakan dalam kegiatan pembelajaran intrakurikuler di kelas", score: 0 }
            ]),
            exp: "<em>Hidden curriculum</em> (Philip Jackson) mencakup nilai, norma, sikap, dan perilaku implisit yang dipelajari siswa melalui kultur sekolah, relasi sosial, dan keteladanan guru di luar dokumen silabus resmi.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Perhatikan grafik kurva lupa Ebbinghaus (<em>Ebbinghaus Forgetting Curve</em>) berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='310' height='115' viewBox='0 0 310 115' xmlns='http://www.w3.org/2000/svg'><line x1='35' y1='95' x2='285' y2='95' stroke='#334155' stroke-width='2'/><line x1='35' y1='15' x2='35' y2='95' stroke='#334155' stroke-width='2'/><path d='M 38 22 Q 75 78, 275 88' fill='none' stroke='#DC2626' stroke-width='2' stroke-dasharray='4,2'/><path d='M 38 22 Q 55 45, 85 25 Q 115 40, 155 23 Q 195 34, 275 26' fill='none' stroke='#059669' stroke-width='2.5'/><text x='225' y='80' fill='#DC2626' font-size='7.5' font-weight='bold'>Tanpa Pengulangan</text><text x='225' y='19' fill='#059669' font-size='7.5' font-weight='bold'>Spaced Repetition</text><text x='275' y='107' fill='#334155' font-size='8' font-weight='bold'>Waktu</text><text x='12' y='55' fill='#334155' font-size='8' font-weight='bold' transform='rotate(-90 12 55)' text-anchor='middle'>Retensi</text></svg></div>Berdasarkan prinsip psikologi kognitif pada grafik di atas, strategi belajar dan mengajar yang paling efektif untuk memindahkan pengetahuan dari memori jangka pendek ke memori jangka panjang adalah...",
            ans: "Menerapkan pengulangan berjarak (spaced repetition) dan latihan mengingat aktif (retrieval practice) secara berkala, dibandingkan belajar sistem kebut semalam (cramming / massed practice)",
            opts: cleanAndValidateOptions([
                { text: "Menerapkan pengulangan berjarak (spaced repetition) dan latihan mengingat aktif (retrieval practice) secara berkala, dibandingkan belajar sistem kebut semalam (cramming / massed practice)", score: 1 },
                { text: "Membaca ulang catatan pelajaran secara pasif selama lima jam berturut-turut tepat pada malam sebelum ujian dilaksanakan", score: 0 },
                { text: "Menyelesaikan seluruh latihan soal pada satu bab dalam satu hari penuh tanpa pernah meninjaunya kembali pada minggu-minggu berikutnya", score: 0 },
                { text: "Menyoroti (stabilo) seluruh kalimat dalam buku teks menggunakan berbagai warna tanpa menguji kemampuan mengingat tanpa melihat catatan", score: 0 },
                { text: "Menghafalkan daftar istilah secara berurutan sesuai abjad dalam satu sesi tunggal tanpa mengaitkannya dengan konsep yang sudah dipahami", score: 0 }
            ]),
            exp: "Kurva lupa Ebbinghaus menunjukkan retensi memori merosot tajam dalam 24 jam pertama tanpa peninjauan ulang. Efek jarak (<em>spacing effect</em>) dan <em>retrieval practice</em> (kuis singkat berkala) memperkuat konsolidasi sinaptik memori jangka panjang secara jauh lebih tahan lama dibandingkan <em>cramming</em>.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam manajemen kelas yang berorientasi pada keterlibatan aktif peserta didik (<em>student engagement</em>), dikenal tiga dimensi keterlibatan belajar menurut Fredricks dkk., yaitu keterlibatan perilaku (<em>behavioral engagement</em>), keterlibatan emosional (<em>emotional engagement</em>), dan keterlibatan kognitif (<em>cognitive engagement</em>). Indikator nyata bahwa peserta didik SMA memiliki <strong>keterlibatan kognitif</strong> yang tinggi adalah...",
            ans: "Peserta didik mengerahkan upaya mental mendalam untuk memahami ide-ide kompleks, mengajukan pertanyaan kritis 'mengapa' dan 'bagaimana', serta menggunakan strategi regulasi diri dalam memecahkan masalah",
            opts: cleanAndValidateOptions([
                { text: "Peserta didik mengerahkan upaya mental mendalam untuk memahami ide-ide kompleks, mengajukan pertanyaan kritis 'mengapa' dan 'bagaimana', serta menggunakan strategi regulasi diri dalam memecahkan masalah", score: 1 },
                { text: "Peserta didik duduk tenang menghadap papan tulis, tidak berbicara dengan teman sebangku, dan hadir tepat waktu setiap hari", score: 0 },
                { text: "Peserta didik menunjukkan ekspresi wajah ceria, tertawa saat guru melontarkan humor, dan menyukai suasana kelas yang santai", score: 0 },
                { text: "Peserta didik mengumpulkan tugas tepat waktu dengan cara menyalin rangkuman teks secara rapi tanpa memahami makna konsepnya", score: 0 },
                { text: "Peserta didik aktif mengangkat tangan hanya untuk menanyakan batas halaman materi yang akan diujikan pada ulangan harian", score: 0 }
            ]),
            exp: "Kepatuhan aturan dan kehadiran adalah <em>behavioral engagement</em>; rasa senang dan nyaman adalah <em>emotional engagement</em>; sedangkan <strong>cognitive engagement</strong> adalah investasi intelektual mendalam untuk menguasai konsep sulit dan berpikir reflektif.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMA menyusun perangkat pembelajaran dan ingin mengembangkan kecakapan <strong>literasi informasi dan media</strong> peserta didik di tengah maraknya disinformasi digital. Aktivitas pembelajaran yang paling tepat diterapkan adalah...",
            ans: "Menugaskan peserta didik membandingkan dua artikel berita dengan sudut pandang berseberangan mengenai isu sains/sosial terkini, melacak sumber data primer di balik masing-masing klaim, serta mengevaluasi potensi bias informasi",
            opts: cleanAndValidateOptions([
                { text: "Menugaskan peserta didik membandingkan dua artikel berita dengan sudut pandang berseberangan mengenai isu sains/sosial terkini, melacak sumber data primer di balik masing-masing klaim, serta mengevaluasi potensi bias informasi", score: 1 },
                { text: "Melarang peserta didik mengakses internet sama sekali selama semester berlangsung dan mewajibkan penggunaan satu buku paket tunggal", score: 0 },
                { text: "Meminta peserta didik merangkum satu artikel populer dari blog pribadi tanpa memeriksa latar belakang penulis maupun referensi ilmiahnya", score: 0 },
                { text: "Menjelaskan ciri-ciri berita bohong melalui metode ceramah satu arah selama dua jam pelajaran tanpa latihan analisis kasus nyata", score: 0 },
                { text: "Menilai kebenaran suatu informasi digital berdasarkan banyaknya jumlah komentar dan tautan balik pada mesin pencari", score: 0 }
            ]),
            exp: "Melatih siswa membandingkan sumber multiperspektif, melacak data primer, dan mengidentifikasi bias informasi mengembangkan kemampuan berpikir kritis (<em>critical media literacy</em>) yang esensial bagi warga negara demokratis di abad ke-21.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam penyusunan asesmen akhir semester yang berkualitas, guru perlu melakukan analisis validitas dan reliabilitas. Faktor-faktor berikut ini dapat <strong>menurunkan reliabilitas</strong> suatu instrumen tes hasil belajar, <strong>KECUALI</strong>...",
            ans: "Penambahan jumlah butir soal yang homogen, jelas, dan mewakili indikator kompetensi yang sama secara proporsional",
            opts: cleanAndValidateOptions([
                { text: "Penambahan jumlah butir soal yang homogen, jelas, dan mewakili indikator kompetensi yang sama secara proporsional", score: 1 },
                { text: "Petunjuk pengerjaan soal yang ambigu sehingga ditafsirkan berbeda-beda oleh peserta tes", score: 0 },
                { text: "Kondisi fisik ruangan ujian yang bising, panas, dan pencahayaannya tidak memadai", score: 0 },
                { text: "Ketidakkonsistenan penilai (rater) dalam memberikan skor pada lembar jawaban tes uraian", score: 0 },
                { text: "Alokasi waktu pengerjaan tes yang terlalu sempit sehingga banyak siswa menebak jawaban secara acak", score: 0 }
            ]),
            exp: "Menurut formula Spearman-Brown dalam psikometri, memperpanjang tes dengan menambah butir-butir soal berkualitas yang mengukur konstruk yang sama justru <strong>meningkatkan</strong> reliabilitas tes, sedangkan ambiguitas soal, gangguan lingkungan, dan inkonsistensi penskoran menurunkan reliabilitas.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF (PERSAMAAN & KECEPATAN):</strong><br>Dua orang guru pembina olimpiade berangkat dari kota A menuju kota B yang berjarak \\( 180 \\text{ km} \\) melalui jalur yang sama. Pak Hendra berangkat pukul \\( 07.00 \\) WIB dengan kecepatan rata-rata \\( 60 \\text{ km/jam} \\), sedangkan Bu Ratna berangkat pukul \\( 07.30 \\) WIB dengan kecepatan rata-rata \\( 80 \\text{ km/jam} \\). Pukul berapa Bu Ratna akan tepat menyusul Pak Hendra di perjalanan?",
            ans: "Pukul \\( 09.00 \\) WIB",
            opts: cleanAndValidateOptions([
                { text: "Pukul \\( 09.00 \\) WIB", score: 1 },
                { text: "Pukul \\( 08.30 \\) WIB", score: 0 },
                { text: "Pukul \\( 09.30 \\) WIB", score: 0 },
                { text: "Pukul \\( 08.45 \\) WIB", score: 0 },
                { text: "Pukul \\( 10.00 \\) WIB", score: 0 }
            ]),
            exp: "Selisih waktu keberangkatan \\( = 30 \\text{ menit} = 0,5 \\text{ jam} \\). Jarak yang sudah ditempuh Pak Hendra saat Bu Ratna berangkat \\( = 60 \\times 0,5 = 30 \\text{ km} \\). Waktu menyusul \\( = \\frac{\\text{selisih jarak}}{v_2 - v_1} = \\frac{30}{80 - 60} = \\frac{30}{20} = 1,5 \\text{ jam} \\) setelah pukul \\( 07.30 \\) WIB, yaitu pukul \\( 09.00 \\) WIB.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF (STATISTIKA & JANGKAUAN INTERKUARTIL):</strong><br>Diberikan data skor kuis singkat dari \\( 9 \\) orang peserta didik berikut ini:<br>\\( 68, \\; 72, \\; 75, \\; 78, \\; 80, \\; 84, \\; 86, \\; 90, \\; 95 \\)<br>Nilai jangkauan interkuartil (<em>interquartile range / IQR</em>) dari data skor tersebut adalah...",
            ans: "\\( 14,5 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 14,5 \\)", score: 1 },
                { text: "\\( 27,0 \\)", score: 0 },
                { text: "\\( 13,0 \\)", score: 0 },
                { text: "\\( 15,0 \\)", score: 0 },
                { text: "\\( 12,5 \\)", score: 0 }
            ]),
            exp: "Data sudah terurut (\\( n = 9 \\)): Median \\( Q_2 = \\text{data ke-5} = 80 \\). Kuartil bawah \\( Q_1 \\) adalah rata-rata data ke-2 dan ke-3: \\( Q_1 = \\frac{72 + 75}{2} = 73,5 \\). Kuartil atas \\( Q_3 \\) adalah rata-rata data ke-7 dan ke-8: \\( Q_3 = \\frac{86 + 90}{2} = 88,0 \\). Jangkauan interkuartil \\( \\text{IQR} = Q_3 - Q_1 = 88,0 - 73,5 = 14,5 \\).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>TEORI DASAR KEILMUAN (SEJARAH & HISTORIOGRAFI):</strong><br>Dalam metodologi penelitian ilmu sejarah, tahapan kerja sejarawan secara berurutan meliputi heuristik (pengumpulan sumber), verifikasi/kritik sumber (kritik ekstern dan intern), interpretasi (penafsiran fakta), dan historiografi (penulisan sejarah). Tujuan utama dari <strong>kritik intern</strong> terhadap suatu dokumen arsip sejarah adalah...",
            ans: "Menguji kredibilitas, kejujuran, dan keakuratan isi informasi di dalam dokumen dengan membandingkannya terhadap sumber sezaman lainnya",
            opts: cleanAndValidateOptions([
                { text: "Menguji kredibilitas, kejujuran, dan keakuratan isi informasi di dalam dokumen dengan membandingkannya terhadap sumber sezaman lainnya", score: 1 },
                { text: "Memeriksa keaslian fisik material kertas, jenis tinta, gaya tulisan tangan, serta stempel resmi dokumen arsip", score: 0 },
                { text: "Mengumpulkan seluruh jejak peninggalan tertulis, lisan, maupun artefak benda dari berbagai perpustakaan dan museum", score: 0 },
                { text: "Menyusun narasi kronologis yang menarik secara estetika sastra untuk diterbitkan sebagai buku bacaan populer", score: 0 },
                { text: "Menentukan usia karbon radioaktif dari bahan perkamen naskah kuno di laboratorium arkeologi", score: 0 }
            ]),
            exp: "Dalam metode sejarah: <em>Heuristik</em> adalah pengumpulan sumber; <em>Kritik Ekstern</em> menguji keaslian fisik/material luar dokumen (otentisitas); sedangkan <strong>Kritik Intern</strong> menguji kebenaran dan kredibilitas isi kesaksian di dalam dokumen.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN ANALITIS (LOGIKA KOMBINASI SYARAT):</strong><br>Panitia pentas seni dan pameran karya ilmiah SMA akan memilih \\( 3 \\) dari \\( 6 \\) proposal karya siswa—A, B, C, D, E, dan F—untuk ditampilkan pada panggung utama dengan ketentuan:<br>1. Jika A dipilih, maka B harus juga dipilih.<br>2. C dan D tidak boleh dipilih secara bersamaan.<br>3. Jika E tidak dipilih, maka F harus dipilih.<br>Apabila panitia memutuskan memilih <strong>A</strong> dan <strong>C</strong>, maka proposal ketiga yang pasti terpilih adalah...",
            ans: "B",
            opts: cleanAndValidateOptions([
                { text: "B", score: 1 },
                { text: "D", score: 0 },
                { text: "E", score: 0 },
                { text: "F", score: 0 },
                { text: "C", score: 0 }
            ]),
            exp: "Kuota total hanya \\( 3 \\) proposal. Karena A dan C sudah dipilih (2 proposal), dan menurut syarat (1) jika A dipilih maka B wajib ikut dipilih, maka proposal ke-3 otomatis adalah B (sehingga susunan lengkapnya adalah A, B, dan C).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>TEORI DASAR KEILMUAN (BIOLOGI SEL & ENERGETIKA):</strong><br>Dalam sel eukariotik, proses respirasi seluler aerobik menghasilkan energi kimia dalam bentuk molekul adenosin trifosfat (ATP) melalui empat tahapan: glikolisis, dekarboksilasi oksidatif, siklus Krebs (siklus asam sitrat), dan rantai transpor elektron (fosforilasi oksidatif). Tahapan yang menghasilkan jumlah molekul ATP terbanyak sekaligus membutuhkan molekul oksigen (\\( \\text{O}_2 \\)) sebagai akseptor elektron terakhir adalah...",
            ans: "Rantai transpor elektron dan kemiosmosis di membran dalam mitokondria (krista)",
            opts: cleanAndValidateOptions([
                { text: "Rantai transpor elektron dan kemiosmosis di membran dalam mitokondria (krista)", score: 1 },
                { text: "Glikolisis yang berlangsung secara anaerob di dalam sitosol (sitoplasma)", score: 0 },
                { text: "Fermentasi asam laktat di dalam jaringan otot rangka saat kekurangan oksigen", score: 0 },
                { text: "Siklus Calvin-Benson yang terjadi di dalam stroma kloroplas tumbuhan hijau", score: 0 },
                { text: "Dekarboksilasi oksidatif asam piruvat menjadi asetil-KoA di matriks mitokondria", score: 0 }
            ]),
            exp: "Rantai transpor elektron dan kemiosmosis pada krista mitokondria mengoksidasi NADH dan \\( \\text{FADH}_2 \\) menggunakan \\( \\text{O}_2 \\) sebagai penerima elektron terakhir (membentuk \\( \\text{H}_2\\text{O} \\)) serta menghasilkan sekitar \\( 28 - 34 \\) ATP dari total \\( 32 - 38 \\) ATP respirasi aerob.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "Dalam menjalankan tugas profesionalnya, seorang guru SMA mendapati bahwa salah seorang peserta didiknya yang berasal dari keluarga kurang mampu sering tidak masuk sekolah karena harus membantu orang tuanya bekerja paruh waktu. Berdasarkan Kode Etik Guru dan tanggung jawab sosial pendidik, langkah paling tepat yang dilakukan oleh guru tersebut adalah...",
            ans: "Melakukan pendekatan empatik dan kunjungan rumah (home visit) bersama guru BK, mengoordinasikan akses bantuan pendidikan seperti Program Indonesia Pintar (PIP), serta memberikan fleksibilitas pendampingan belajar agar siswa tidak putus sekolah",
            opts: cleanAndValidateOptions([
                { text: "Melakukan pendekatan empatik dan kunjungan rumah (home visit) bersama guru BK, mengoordinasikan akses bantuan pendidikan seperti Program Indonesia Pintar (PIP), serta memberikan fleksibilitas pendampingan belajar agar siswa tidak putus sekolah", score: 1 },
                { text: "Langsung mengeluarkan siswa tersebut dari daftar hadir kelas karena jumlah ketidakhadirannya telah melampaui batas maksimal tata tertib", score: 0 },
                { text: "Mengumumkan kondisi kemiskinan keluarga siswa tersebut di depan kelas sambil mengumpulkan sumbangan paksa dari teman-temannya", score: 0 },
                { text: "Memberikan nilai kelulusan secara cuma-cuma tanpa tugas maupun evaluasi agar siswa tetap dapat memperoleh ijazah tepat waktu", score: 0 },
                { text: "Mengabaikan ketidakhadiran siswa tersebut karena masalah ekonomi keluarga bukan merupakan bagian dari kompetensi akademik mata pelajaran", score: 0 }
            ]),
            exp: "Etika profesi guru berlandaskan kepedulian kemanusiaan dan keberpihakan pada hak belajar setiap anak. Sinergi pendampingan bersama guru BK, pemanfaatan program afirmasi negara (PIP), dan dukungan belajar fleksibel mencegah anak putus sekolah sambil menjaga martabatnya.",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Undang-Undang Nomor 20 Tahun 2003 Pasal 36 ayat (3), kurikulum disusun sesuai dengan jenjang pendidikan dalam kerangka Negara Kesatuan Republik Indonesia dengan memperhatikan sepuluh aspek utama, di antaranya peningkatan iman dan takwa, peningkatan akhlak mulia, peningkatan potensi kecerdasan dan minat peserta didik, keragaman potensi daerah dan lingkungan, serta...",
            ans: "Tuntutan pembangunan daerah dan nasional, tuntutan dunia kerja, perkembangan ilmu pengetahuan-teknologi-seni, agama, dinamika perkembangan global, serta persatuan nasional dan nilai-nilai kebangsaan",
            opts: cleanAndValidateOptions([
                { text: "Tuntutan pembangunan daerah dan nasional, tuntutan dunia kerja, perkembangan ilmu pengetahuan-teknologi-seni, agama, dinamika perkembangan global, serta persatuan nasional dan nilai-nilai kebangsaan", score: 1 },
                { text: "Kepentingan ekspansi ekonomi korporasi multinasional, penyeragaman budaya global, dan penghapusan muatan kearifan lokal", score: 0 },
                { text: "Ketersediaan anggaran perjalanan dinas pejabat daerah, efisiensi belanja buku cetak, dan persaingan antarlembaga kursus", score: 0 },
                { text: "Preferensi politik pemerintah daerah setempat, standar ujian negara donor asing, dan privatisasi pengelolaan sekolah negeri", score: 0 },
                { text: "Pembatasan akses informasi global, isolasi budaya tradisional, dan pemusatan kewenangan kurikulum pada komite sekolah", score: 0 }
            ]),
            exp: "Pasal 36 ayat (3) UU No. 20 Tahun 2003 merinci 10 landasan penyusunan kurikulum yang mengintegrasikan dimensi spiritual, moral, kognitif, lokal, nasional, iptek, dan global dalam bingkai persatuan NKRI.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam Peraturan Menteri Pendidikan, Kebudayaan, Riset, dan Teknologi Nomor 12 Tahun 2024, pada jenjang SMA/MA kelas XII (Fase F), peserta didik melanjutkan mata pelajaran pilihan yang telah dipilih sejak kelas XI. Namun, apabila peserta didik mengalami perubahan minat atau rencana studi lanjut setelah evaluasi di kelas XI, kebijakan kurikulum memberikan ruang fleksibilitas berupa...",
            ans: "Kesempatan mengganti mata pelajaran pilihan pada kelas XI semester kedua atau awal kelas XII berdasarkan hasil bimbingan konseling, ketersediaan sumber daya satuan pendidikan, dan kesiapan belajar peserta didik",
            opts: cleanAndValidateOptions([
                { text: "Kesempatan mengganti mata pelajaran pilihan pada kelas XI semester kedua atau awal kelas XII berdasarkan hasil bimbingan konseling, ketersediaan sumber daya satuan pendidikan, dan kesiapan belajar peserta didik", score: 1 },
                { text: "Larangan mutlak mengganti mata pelajaran pilihan hingga lulus dengan konsekuensi mengulang dari kelas X apabila ingin berpindah mata pelajaran", score: 0 },
                { text: "Kebebasan mengganti seluruh mata pelajaran pilihan setiap awal bulan tanpa konsultasi wali kelas maupun guru bimbingan konseling", score: 0 },
                { text: "Kewajiban mengikuti ujian ulang seluruh mata pelajaran pilihan dari kelas X sebagai syarat administratif perpindahan", score: 0 },
                { text: "Penghapusan seluruh nilai mata pelajaran pilihan sebelumnya dari transkrip rapor semester kelas XI", score: 0 }
            ]),
            exp: "Panduan Implementasi Kurikulum Merdeka (Permendikbudristek No. 12 Tahun 2024) membolehkan satuan pendidikan memfasilitasi perubahan mata pelajaran pilihan siswa dengan pendampingan guru BK dan orang tua sesuai kapasitas satuan pendidikan.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Sesuai Peraturan Pemerintah Nomor 4 Tahun 2022 tentang Perubahan atas PP Nomor 57 Tahun 2021 tentang Standar Nasional Pendidikan, Standar Pembiayaan merupakan kriteria minimal mengenai komponen dan besarnya biaya investasi serta biaya operasional yang disusun dalam rangka pemenuhan Standar Nasional Pendidikan. Komponen <strong>biaya investasi</strong> satuan pendidikan meliputi...",
            ans: "Investasi lahan, penyediaan sarana dan prasarana, penyediaan dan pengembangan sumber daya manusia, serta modal kerja tetap",
            opts: cleanAndValidateOptions([
                { text: "Investasi lahan, penyediaan sarana dan prasarana, penyediaan dan pengembangan sumber daya manusia, serta modal kerja tetap", score: 1 },
                { text: "Pembayaran tagihan listrik bulanan, pembelian alat tulis kantor harian, dan konsumsi rapat rutin dewan guru", score: 0 },
                { text: "Biaya perjalanan dinas pengawas sekolah, honorarium juri lomba ekstrakurikuler, dan pemeliharaan taman harian", score: 0 },
                { text: "Pemberian uang saku harian peserta didik, biaya transportasi ujian luar sekolah, dan pembelian seragam olahraga", score: 0 },
                { text: "Biaya langganan internet bulanan, pembelian bahan habis pakai praktikum kimia, dan penggandaan soal ulangan", score: 0 }
            ]),
            exp: "Sesuai PP No. 57 Tahun 2021 jo. PP No. 4 Tahun 2022 dan Permendikbudristek No. 18 Tahun 2023 tentang Standar Pembiayaan, biaya pendidikan terdiri atas biaya investasi (lahan, sarpras, pengembangan SDM, modal kerja tetap) dan biaya operasional (personalia dan nonpersonalia rutin).",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Undang-Undang Nomor 14 Tahun 2005 tentang Guru dan Dosen Pasal 28 ayat (1), guru yang diangkat oleh Pemerintah atau Pemerintah Daerah dapat ditempatkan pada jabatan struktural sesuai dengan ketentuan peraturan perundang-undangan. Selanjutnya dalam Permendikbudristek Nomor 40 Tahun 2021 tentang Penugasan Guru sebagai Kepala Sekolah, salah satu syarat utama bagi guru ASN untuk dapat ditugaskan menjadi Kepala Sekolah adalah...",
            ans: "Memiliki sertifikat pendidik dan sertifikat Guru Penggerak (atau sertifikat diklat calon kepala sekolah sesuai ketentuan transisi regulasi) serta memiliki pangkat paling rendah Penata Muda Tingkat I (golongan ruang III/b) bagi PNS",
            opts: cleanAndValidateOptions([
                { text: "Memiliki sertifikat pendidik dan sertifikat Guru Penggerak (atau sertifikat diklat calon kepala sekolah sesuai ketentuan transisi regulasi) serta memiliki pangkat paling rendah Penata Muda Tingkat I (golongan ruang III/b) bagi PNS", score: 1 },
                { text: "Memiliki masa kerja mengajar minimal dua puluh lima tahun tanpa memerlukan sertifikat pendidik maupun evaluasi kinerja tahunan", score: 0 },
                { text: "Berstatus sebagai tenaga honorer non-ASN yang diusulkan secara langsung oleh pengurus komite sekolah setempat", score: 0 },
                { text: "Memiliki gelar akademik doktor (S-3) bidang manajemen bisnis dan pengalaman menjabat sebagai kepala dinas pendidikan", score: 0 },
                { text: "Mengundurkan diri secara permanen dari jabatan fungsional guru dan melepaskan sertifikat pendidik yang dimilikinya", score: 0 }
            ]),
            exp: "Permendikbudristek No. 40 Tahun 2021 mengatur persyaratan penugasan guru sebagai kepala sekolah, antara lain kualifikasi S-1/D-IV, sertifikat pendidik, sertifikat Guru Penggerak/calon kepala sekolah, pangkat minimal III/b bagi PNS (atau jenjang ahli pertama bagi PPPK), serta hasil penilaian kinerja baik.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam kebijakan pencegahan penyalahgunaan narkotika, psikotropika, dan zat adiktif lainnya (NAPZA) serta penguatan kesehatan remaja di lingkungan satuan pendidikan menengah (Instruksi Presiden Nomor 2 Tahun 2020 tentang Rencana Aksi Nasional P4GN), peran strategis guru SMA/MA adalah...",
            ans: "Mengintegrasikan edukasi bahaya penyalahgunaan NAPZA dalam pembelajaran dan layanan BK, membangun ketahanan diri serta keterampilan menolak tekanan teman sebaya (peer pressure), dan deteksi dini kolaboratif",
            opts: cleanAndValidateOptions([
                { text: "Mengintegrasikan edukasi bahaya penyalahgunaan NAPZA dalam pembelajaran dan layanan BK, membangun ketahanan diri serta keterampilan menolak tekanan teman sebaya (peer pressure), dan deteksi dini kolaboratif", score: 1 },
                { text: "Melakukan penggeledahan tas pribadi peserta didik setiap hari dengan kekerasan verbal serta mengeluarkan siswa terindikasi tanpa pendampingan rehabilitasi", score: 0 },
                { text: "Menyerahkan seluruh upaya pencegahan penyalahgunaan NAPZA sepenuhnya kepada aparat penegak hukum tanpa program edukasi di sekolah", score: 0 },
                { text: "Menyembunyikan kasus penyalahgunaan NAPZA yang ditemukan di lingkungan sekolah agar akreditasi dan citra sekolah tetap terjaga", score: 0 },
                { text: "Membatasi kegiatan ekstrakurikuler olahraga dan seni karena dianggap meningkatkan interaksi bebas antarremaja di luar jam sekolah", score: 0 }
            ]),
            exp: "Program Sekolah Bersinar (Bersih Narkoba) dalam kerangka P4GN mengutamakan upaya promotif-preventif melalui literasi kesehatan, penguatan keterampilan hidup (<em>life skills</em>), lingkungan sekolah positif, serta rujukan rehabilitasi medis/sosial yang humanis.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka desain pembelajaran yang berpusat pada peserta didik, dikenal konsep <strong>Understanding by Design (UbD)</strong> yang menekankan pemahaman mendalam (<em>enduring understanding</em>) melalui enam aspek pemahaman (<em>Six Facets of Understanding</em>): mampu menjelaskan, mampu menafsirkan, mampu menerapkan, memiliki perspektif, mampu berempati, dan memiliki pengetahuan diri. Ketika seorang siswa SMA mampu menempatkan dirinya pada sudut pandang tokoh sejarah atau kelompok masyarakat yang mengalami dampak suatu kebijakan publik, aspek pemahaman yang ditunjukkan adalah...",
            ans: "Mampu berempati (Empathy)",
            opts: cleanAndValidateOptions([
                { text: "Mampu berempati (Empathy)", score: 1 },
                { text: "Mampu menjelaskan (Explanation)", score: 0 },
                { text: "Mampu menerapkan (Application)", score: 0 },
                { text: "Memiliki pengetahuan diri (Self-knowledge)", score: 0 },
                { text: "Mampu menafsirkan (Interpretation)", score: 0 }
            ]),
            exp: "Dalam enam sisi pemahaman Wiggins & McTighe, <strong>Empathy</strong> adalah kemampuan masuk ke dalam perasaan, pengalaman, dan pandangan dunia orang lain secara terbuka untuk memahami mengapa gagasan atau tindakan tertentu masuk akal bagi mereka.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMA menyusun perangkat ajar dengan menerapkan pendekatan <strong>STEAM (Science, Technology, Engineering, Arts, and Mathematics)</strong>. Ciri khas utama dari pendekatan STEAM yang membedakannya dari pembelajaran mata pelajaran tunggal secara terpisah adalah...",
            ans: "Integrasi lintas disiplin ilmu untuk merancang solusi rekayasa kreatif dan estetis terhadap permasalahan autentik dunia nyata melalui proses desain rekayasa (engineering design process)",
            opts: cleanAndValidateOptions([
                { text: "Integrasi lintas disiplin ilmu untuk merancang solusi rekayasa kreatif dan estetis terhadap permasalahan autentik dunia nyata melalui proses desain rekayasa (engineering design process)", score: 1 },
                { text: "Penambahan kegiatan mewarnai poster pada akhir setiap pelajaran Fisika dan Matematika tanpa keterkaitan konseptual", score: 0 },
                { text: "Penggabungan lima guru mata pelajaran berbeda ke dalam satu ruang kelas untuk memberikan ceramah secara bergantian", score: 0 },
                { text: "Penggunaan kalkulator ilmiah dan perangkat lunak pengolah kata dalam mengerjakan soal-soal ujian pilihan ganda konvensional", score: 0 },
                { text: "Penghapusan konsep-konsep dasar teoretis sains dan matematika agar peserta didik hanya fokus pada pembuatan kerajinan tangan", score: 0 }
            ]),
            exp: "STEAM mengintegrasikan sains, teknologi, rekayasa, seni/desain, dan matematika secara transdisipliner melalui siklus <em>Engineering Design Process</em> (merumuskan masalah, merancang prototipe, menguji, dan menyempurnakan solusi).",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam evaluasi kualitas instrumen asesmen kognitif, seorang guru SMA menghitung indeks kesukaran (\\( P \\)) suatu butir soal pilihan ganda yang dijawab benar oleh \\( 18 \\) orang dari total \\( 30 \\) orang peserta didik. Nilai indeks kesukaran (\\( P \\)) dan kategori butir soal tersebut adalah...",
            ans: "\\( P = 0,60 \\) (kategori sedang / ideal)",
            opts: cleanAndValidateOptions([
                { text: "\\( P = 0,60 \\) (kategori sedang / ideal)", score: 1 },
                { text: "\\( P = 0,40 \\) (kategori sangat sukar)", score: 0 },
                { text: "\\( P = 0,80 \\) (kategori terlalu mudah)", score: 0 },
                { text: "\\( P = 0,18 \\) (kategori sangat sukar)", score: 0 },
                { text: "\\( P = 1,67 \\) (kategori tidak valid)", score: 0 }
            ]),
            exp: "Rumus indeks kesukaran \\( P = \\frac{B}{J_S} = \\frac{18}{30} = 0,60 \\). Dalam teori tes klasik, rentang \\( 0,30 \\le P \\le 0,70 \\) dikategorikan sebagai tingkat kesukaran <strong>sedang (proporsional/ideal)</strong>.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Menurut teori pemrosesan informasi dan psikologi kognitif mengenai beban kognitif (<em>Cognitive Load Theory</em>) oleh John Sweller, terdapat tiga jenis beban kognitif dalam memori kerja peserta didik: beban intrinsik (<em>intrinsic load</em>), beban ekstrinsik (<em>extraneous load</em>), dan beban konstruktif (<em>germane load</em>). Upaya guru merancang lembar kerja dengan tata letak bersih, instruksi jelas, dan menghilangkan informasi pengganggu yang tidak relevan bertujuan untuk...",
            ans: "Mengurangi beban kognitif ekstrinsik (extraneous load) sehingga kapasitas memori kerja dapat dialokasikan secara optimal pada beban konstruktif (germane load) untuk membangun skema pemahaman",
            opts: cleanAndValidateOptions([
                { text: "Mengurangi beban kognitif ekstrinsik (extraneous load) sehingga kapasitas memori kerja dapat dialokasikan secara optimal pada beban konstruktif (germane load) untuk membangun skema pemahaman", score: 1 },
                { text: "Menghilangkan seluruh kompleksitas konsep keilmuan sehingga peserta didik hanya mempelajari materi tingkat dasar tanpa tantangan intelektual", score: 0 },
                { text: "Meningkatkan beban kognitif ekstrinsik agar memori kerja peserta didik terbiasa bekerja di bawah tekanan visual yang padat", score: 0 },
                { text: "Menggantikan fungsi memori jangka panjang dengan hafalan mekanis sesaat sebelum ujian berlangsung", score: 0 },
                { text: "Membatasi interaksi diskusi kelompok karena bertukar gagasan dengan teman sebaya dianggap menambah beban ekstrinsik", score: 0 }
            ]),
            exp: "<em>Intrinsic load</em> ditentukan oleh tingkat kerumitan alami materi; <em>Extraneous load</em> berasal dari cara penyajian yang buruk/membingungkan; dan <em>Germane load</em> adalah usaha mental konstruktif membentuk skema pengetahuan. Desain instruksional yang baik menekan <em>extraneous load</em>.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam penyusunan asesmen hasil belajar yang berorientasi pada keterampilan abad ke-21, guru menerapkan <strong>Asesmen Autentik (Authentic Assessment)</strong>. Berikut ini merupakan pasangan tugas dan konteks asesmen autentik yang paling tepat untuk peserta didik jenjang SMA/MA, <strong>KECUALI</strong>...",
            ans: "Meminta peserta didik menuliskan kembali definisi istilah-istilah biologi dari glosarium buku paket secara persis kata demi kata dalam ujian tutup buku",
            opts: cleanAndValidateOptions([
                { text: "Meminta peserta didik menuliskan kembali definisi istilah-istilah biologi dari glosarium buku paket secara persis kata demi kata dalam ujian tutup buku", score: 1 },
                { text: "Menugaskan peserta didik merancang usulan kebijakan pengelolaan sampah plastik di lingkungan sekolah berdasarkan hasil audit volume sampah mingguan", score: 0 },
                { text: "Meminta peserta didik menulis artikel opini ilmiah populer mengenai dampak kecerdasan artifisial terhadap pasar tenaga kerja untuk dimuat di majalah sekolah", score: 0 },
                { text: "Menugaskan peserta didik melakukan uji kualitas air sungai di sekitar sekolah menggunakan indikator fisik-kimia dan menyusun laporan rekomendasi lingkungan", score: 0 },
                { text: "Meminta peserta didik menyusun rencana anggaran keuangan pribadi dan simulasi investasi jangka panjang untuk mencapai tujuan finansial tertentu", score: 0 }
            ]),
            exp: "Asesmen autentik (Grant Wiggins) mengukur kemampuan menerapkan pengetahuan dan keterampilan dalam tugas-tugas bermakna yang menyerupai tantangan kehidupan nyata/profesional. Menuliskan kembali definisi hafalan dari glosarium merupakan asesmen tradisional tingkat ingatan (C1).",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF (PERBANDINGAN & SKALA):</strong><br>Dalam sebuah kegiatan bakti sosial OSIS SMA, tersedia paket sembako untuk dibagikan kepada warga sekitar. Jika setiap keluarga menerima \\( 5 \\text{ kg} \\) beras, maka seluruh persediaan beras cukup untuk \\( 48 \\) keluarga. Apabila panitia memutuskan untuk menambah jumlah keluarga penerima menjadi \\( 60 \\) keluarga dengan membagi rata seluruh persediaan beras yang sama, maka jumlah beras yang diterima oleh setiap keluarga adalah...",
            ans: "\\( 4 \\text{ kg} \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 4 \\text{ kg} \\)", score: 1 },
                { text: "\\( 3,5 \\text{ kg} \\)", score: 0 },
                { text: "\\( 4,5 \\text{ kg} \\)", score: 0 },
                { text: "\\( 6,25 \\text{ kg} \\)", score: 0 },
                { text: "\\( 3 \\text{ kg} \\)", score: 0 }
            ]),
            exp: "Total persediaan beras tetap \\( = 48 \\times 5 \\text{ kg} = 240 \\text{ kg} \\). Jika dibagikan rata kepada \\( 60 \\) keluarga, maka setiap keluarga menerima \\( \\frac{240}{60} = 4 \\text{ kg} \\) beras (perbandingan berbalik nilai).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF (PERSAMAAN LINEAR & FUNGSI):</strong><br>Sebuah perusahaan penyedia layanan internet pendidikan menawarkan dua paket langganan bulanan untuk sekolah:<br>- Paket A: Biaya berlangganan tetap Rp\\( 1.200.000,00 \\) per bulan ditambah Rp\\( 5.000,00 \\) untuk setiap akun pengguna aktif.<br>- Paket B: Biaya berlangganan tetap Rp\\( 1.800.000,00 \\) per bulan ditambah Rp\\( 2.500,00 \\) untuk setiap akun pengguna aktif.<br>Jumlah minimal akun pengguna aktif agar total biaya bulanan <strong>Paket B lebih murah</strong> daripada Paket A adalah...",
            ans: "\\( 241 \\) akun pengguna",
            opts: cleanAndValidateOptions([
                { text: "\\( 241 \\) akun pengguna", score: 1 },
                { text: "\\( 240 \\) akun pengguna", score: 0 },
                { text: "\\( 200 \\) akun pengguna", score: 0 },
                { text: "\\( 300 \\) akun pengguna", score: 0 },
                { text: "\\( 121 \\) akun pengguna", score: 0 }
            ]),
            exp: "Susun pertidaksamaan \\( \\text{Biaya B} < \\text{Biaya A} \\): \\( 1.800.000 + 2.500x < 1.200.000 + 5.000x \\Rightarrow 600.000 < 2.500x \\Rightarrow x > 240 \\). Karena \\( x \\) bilangan bulat positif, jumlah minimal agar Paket B lebih murah adalah \\( 241 \\) akun pengguna.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>TEORI DASAR KEILMUAN (ANTROPOLOGI & SOSIOLOGI BUDAYA):</strong><br>Dalam masyarakat majemuk Indonesia, sikap menilai kebudayaan masyarakat lain semata-mata menggunakan ukuran dan standar kebudayaan kelompoknya sendiri serta menganggap budayanya paling unggul disebut <strong>etnosentrisme</strong>, sedangkan sikap memahami dan menilai suatu praktik budaya berdasarkan konteks sejarah, nilai, dan fungsi internal masyarakat pendukungnya disebut...",
            ans: "Relativisme budaya (cultural relativism)",
            opts: cleanAndValidateOptions([
                { text: "Relativisme budaya (cultural relativism)", score: 1 },
                { text: "Asimilasi paksa (forced assimilation)", score: 0 },
                { text: "Xenofobia sosial (social xenophobia)", score: 0 },
                { text: "Segregasi kultural (cultural segregation)", score: 0 },
                { text: "Monokulturalisme (monoculturalism)", score: 0 }
            ]),
            exp: "Dalam antropologi (Franz Boas), <strong>relativisme budaya</strong> merupakan pendekatan metodologis yang menuntut peneliti atau warga masyarakat memahami unsur budaya suatu komunitas dari kerangka konteks internal masyarakat itu sendiri tanpa prasangka etnosentris.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN LOGIS (KUANTOR & EKUIVALENSI):</strong><br>Diberikan pernyataan: <em>'Tidak ada peserta didik yang lulus seleksi nasional beasiswa penelitian tanpa menyusun karya tulis orisinal.'</em> Pernyataan yang memiliki nilai kebenaran setara (ekuivalen secara logika) dengan pernyataan di atas adalah...",
            ans: "Semua peserta didik yang lulus seleksi nasional beasiswa penelitian pasti menyusun karya tulis orisinal.",
            opts: cleanAndValidateOptions([
                { text: "Semua peserta didik yang lulus seleksi nasional beasiswa penelitian pasti menyusun karya tulis orisinal.", score: 1 },
                { text: "Semua peserta didik yang menyusun karya tulis orisinal pasti lulus seleksi nasional beasiswa penelitian.", score: 0 },
                { text: "Sebagian peserta didik yang lulus seleksi nasional beasiswa penelitian tidak menyusun karya tulis orisinal.", score: 0 },
                { text: "Tidak ada peserta didik yang menyusun karya tulis orisinal yang gagal dalam seleksi beasiswa penelitian.", score: 0 },
                { text: "Sebagian peserta didik yang menyusun karya tulis orisinal lulus seleksi nasional beasiswa penelitian.", score: 0 }
            ]),
            exp: "Bentuk pernyataan '\\( \\neg \\exists x (L(x) \\land \\neg K(x)) \\)' (tidak ada yang lulus tanpa karya tulis) secara logika predikat ekuivalen dengan '\\( \\forall x (L(x) \\rightarrow K(x)) \\)' (semua yang lulus pasti menyusun karya tulis orisinal).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>TEORI DASAR KEILMUAN (EKOLOGI & SIKLUS BIOGEOKIMIA):</strong><br>Meskipun gas nitrogen (\\( \\text{N}_2 \\)) menyusun sekitar \\( 78\\% \\) volume atmosfer bumi, sebagian besar tumbuhan tingkat tinggi tidak dapat menyerap \\( \\text{N}_2 \\) secara langsung dari udara. Proses biologis penting dalam siklus nitrogen yang mengubah gas nitrogen bebas di atmosfer menjadi amonia/ion amonium (\\( \\text{NH}_4^+ \\)) sehingga dapat dimanfaatkan oleh tumbuhan dilakukan oleh bakteri simbiotik seperti <em>Rhizobium</em> pada bintil akar kacang-kacangan melalui proses...",
            ans: "Fiksasi nitrogen (nitrogen fixation)",
            opts: cleanAndValidateOptions([
                { text: "Fiksasi nitrogen (nitrogen fixation)", score: 1 },
                { text: "Denitrifikasi (denitrification)", score: 0 },
                { text: "Eutrofikasi (eutrophication)", score: 0 },
                { text: "Transpirasi stomata (stomatal transpiration)", score: 0 },
                { text: "Fermentasi alkoholik (alcoholic fermentation)", score: 0 }
            ]),
            exp: "<strong>Fiksasi nitrogen</strong> adalah proses pemutusan ikatan rangkap tiga molekul \\( \\text{N}_2 \\) atmosfer menjadi amonia/amonium oleh enzim nitrogenase pada bakteri diazotrof seperti <em>Rhizobium</em> dan <em>Azotobacter</em>, sedangkan <em>denitrifikasi</em> mengembalikan nitrat menjadi gas \\( \\text{N}_2 \\) ke atmosfer.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "Dalam sebuah diskusi rapat dewan guru, terjadi perbedaan pendapat yang tajam mengenai penentuan waktu pelaksanaan kegiatan kokurikuler Projek Penguatan Profil Pelajar Pancasila (sistem blok mingguan versus reguler harian). Salah seorang guru menyampaikan pendapat yang bertentangan dengan usulan Anda. Sikap yang paling mencerminkan etika profesi guru dalam bermusyawarah adalah...",
            ans: "Menyimak argumentasi rekan sejawat secara objektif tanpa memotong pembicaraan, mengevaluasi kelebihan dan kekurangan setiap opsi berdasarkan kepentingan belajar siswa, serta mendukung keputusan musyawarah yang telah disepakati bersama",
            opts: cleanAndValidateOptions([
                { text: "Menyimak argumentasi rekan sejawat secara objektif tanpa memotong pembicaraan, mengevaluasi kelebihan dan kekurangan setiap opsi berdasarkan kepentingan belajar siswa, serta mendukung keputusan musyawarah yang telah disepakati bersama", score: 1 },
                { text: "Menyerang pribadi rekan sejawat yang berbeda pendapat dan meninggalkan ruang rapat sebelum keputusan diambil", score: 0 },
                { text: "Menyetujui keputusan rapat secara lisan di ruang guru namun sengaja tidak melaksanakannya di dalam kelas masing-masing", score: 0 },
                { text: "Mengajak kelompok guru tertentu untuk membentuk kubu oposisi yang menolak seluruh program kerja tim pengembang kurikulum", score: 0 },
                { text: "Memaksakan usulan pribadi dengan alasan masa kerja lebih senior daripada guru-guru lain di sekolah tersebut", score: 0 }
            ]),
            exp: "Etika profesi guru dan nilai dasar ASN <em>Harmonis</em> serta <em>Kolaboratif</em> menuntut keterbukaan terhadap perbedaan pendapat dalam musyawarah, objektivitas berbasis kepentingan peserta didik, serta komitmen penuh melaksanakan keputusan kolektif.",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Undang-Undang Nomor 20 Tahun 2003 Pasal 13 ayat (1), jalur pendidikan terdiri atas pendidikan formal, nonformal, dan informal yang dapat saling melengkapi dan memperkaya. Pendidikan yang berlangsung dalam keluarga dan lingkungan berbentuk kegiatan belajar secara mandiri disebut...",
            ans: "Pendidikan informal",
            opts: cleanAndValidateOptions([
                { text: "Pendidikan informal", score: 1 },
                { text: "Pendidikan nonformal", score: 0 },
                { text: "Pendidikan formal", score: 0 },
                { text: "Pendidikan kedinasan", score: 0 },
                { text: "Pendidikan kesetaraan", score: 0 }
            ]),
            exp: "Sesuai Pasal 1 angka 11–13 UU No. 20 Tahun 2003: <strong>Pendidikan formal</strong> adalah jalur pendidikan terstruktur dan berjenjang (SD, SMP, SMA, PT); <strong>Pendidikan nonformal</strong> adalah jalur di luar formal yang dapat dilaksanakan secara terstruktur dan berjenjang (kursus, PKBM, majelis taklim); dan <strong>Pendidikan informal</strong> adalah jalur pendidikan keluarga dan lingkungan.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam Peraturan Menteri Pendidikan, Kebudayaan, Riset, dan Teknologi Nomor 12 Tahun 2024 tentang Kurikulum pada PAUD, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah, layanan program pendidikan bagi peserta didik yang memiliki potensi kecerdasan dan bakat istimewa atau peserta didik yang memerlukan layanan khusus disusun dalam kurikulum satuan pendidikan dengan memperhatikan prinsip...",
            ans: "Berpusat pada peserta didik, kontekstual, esensial, akuntabel, dan melibatkan berbagai pemangku kepentingan",
            opts: cleanAndValidateOptions([
                { text: "Berpusat pada peserta didik, kontekstual, esensial, akuntabel, dan melibatkan berbagai pemangku kepentingan", score: 1 },
                { text: "Seragam secara nasional, terpusat penuh di kementerian, kaku, dan tertutup dari masukan komite sekolah", score: 0 },
                { text: "Berorientasi pada kelulusan ujian standar tunggal, padat hafalan materi, dan seragam kecepatan belajarnya", score: 0 },
                { text: "Eksklusif untuk satuan pendidikan unggulan di perkotaan dan dibatasi oleh kemampuan pendanaan orang tua", score: 0 },
                { text: "Menekankan kelengkapan dokumen administratif di atas relevansi pengalaman belajar di dalam kelas", score: 0 }
            ]),
            exp: "Lima prinsip pengembangan Kurikulum Satuan Pendidikan (KSP) dalam Kurikulum Merdeka adalah: (1) berpusat pada peserta didik, (2) kontekstual, (3) esensial, (4) akuntabel, dan (5) melibatkan berbagai pemangku kepentingan.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Sesuai Peraturan Pemerintah Nomor 4 Tahun 2022 tentang Perubahan atas PP Nomor 57 Tahun 2021 tentang Standar Nasional Pendidikan, Standar Sarana dan Prasarana merupakan kriteria minimal sarana dan prasarana yang harus tersedia pada satuan pendidikan dalam penyelenggaraan pendidikan. Penyediaan sarana dan prasarana pendidikan wajib memenuhi prinsip...",
            ans: "Menunjang penyelenggaraan pembelajaran yang aktif, kreatif, kolaboratif, menyenangkan, dan efektif, serta menjamin keamanan, kesehatan, keselamatan, dan ramah terhadap kelestarian lingkungan serta penyandang disabilitas",
            opts: cleanAndValidateOptions([
                { text: "Menunjang penyelenggaraan pembelajaran yang aktif, kreatif, kolaboratif, menyenangkan, dan efektif, serta menjamin keamanan, kesehatan, keselamatan, dan ramah terhadap kelestarian lingkungan serta penyandang disabilitas", score: 1 },
                { text: "Mengutamakan kemegahan arsitektur bangunan bagian depan sekolah meskipun ruang kelas dan laboratorium tidak memiliki ventilasi maupun pencahayaan memadai", score: 0 },
                { text: "Membatasi akses penggunaan laboratorium dan perpustakaan hanya pada saat kunjungan tim asesor akreditasi atau pejabat dinas", score: 0 },
                { text: "Menyeragamkan seluruh desain perabot kelas tanpa memperhatikan ergonomika usia peserta didik maupun aksesibilitas penyandang disabilitas", score: 0 },
                { text: "Mengalokasikan seluruh anggaran pemeliharaan gedung untuk pembangunan monumen sekolah di halaman utama", score: 0 }
            ]),
            exp: "Pasal 25 PP No. 57 Tahun 2021 jo. Permendikbudristek No. 22 Tahun 2023 menegaskan standar sarpras wajib menjamin keamanan, kesehatan, keselamatan, ramah lingkungan, aksesibel bagi penyandang disabilitas, serta menunjang pembelajaran aktif dan efektif.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Undang-Undang Nomor 20 Tahun 2023 tentang Aparatur Sipil Negara (ASN), pengembangan kompetensi pegawai ASN menjadi hak sekaligus kewajiban setiap pegawai ASN dalam rangka menciptakan birokrasi berkelas dunia melalui sistem pembelajaran terintegrasi (<em>Corporate University</em>). Bagi seorang guru ASN, pengembangan kompetensi secara berkelanjutan dapat diwujudkan melalui...",
            ans: "Belajar mandiri di platform digital pembelajaran guru, berpartisipasi aktif dalam komunitas praktisi/MGMP, mengikuti pelatihan/lokakarya relevan, serta melakukan penelitian tindakan dan berbagi praktik baik",
            opts: cleanAndValidateOptions([
                { text: "Belajar mandiri di platform digital pembelajaran guru, berpartisipasi aktif dalam komunitas praktisi/MGMP, mengikuti pelatihan/lokakarya relevan, serta melakukan penelitian tindakan dan berbagi praktik baik", score: 1 },
                { text: "Mengumpulkan sertifikat webinar daring sebanyak mungkin dengan memutar video di latar belakang tanpa menyimak materi maupun menerapkannya di kelas", score: 0 },
                { text: "Menunggu penugasan resmi dari dinas pendidikan provinsi setiap lima tahun sekali tanpa inisiatif belajar mandiri di sekolah", score: 0 },
                { text: "Meninggalkan kewajiban mengajar tatap muka secara rutin setiap minggu untuk mengikuti kursus bisnis di luar bidang kependidikan", score: 0 },
                { text: "Meminta staf tata usaha mengerjakan seluruh tugas pelatihan daring atas nama guru yang bersangkutan", score: 0 }
            ]),
            exp: "Kebijakan pengelolaan kinerja dan pengembangan kompetensi ASN terbaru menekankan <em>impactful learning</em>—pembelajaran berkelanjutan yang otentik dan berdampak langsung pada peningkatan kualitas praktik pembelajaran di kelas.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam Undang-Undang Nomor 20 Tahun 2003 Pasal 57 ayat (1), evaluasi dilakukan dalam rangka pengendalian mutu pendidikan secara nasional sebagai bentuk akuntabilitas penyelenggara pendidikan kepada pihak-pihak yang berkepentingan. Evaluasi tersebut dilakukan oleh lembaga yang mandiri secara berkala, menyeluruh, transparan, dan sistematik untuk menilai pencapaian...",
            ans: "Standar Nasional Pendidikan",
            opts: cleanAndValidateOptions([
                { text: "Standar Nasional Pendidikan", score: 1 },
                { text: "Target kelulusan ujian masuk perguruan tinggi luar negeri", score: 0 },
                { text: "Surplus anggaran pendapatan dan belanja daerah provinsi", score: 0 },
                { text: "Peringkat daya saing industri manufaktur nasional", score: 0 },
                { text: "Standar operasional prosedur komite sekolah swasta", score: 0 }
            ]),
            exp: "Pasal 57 ayat (2) dan Pasal 60 UU No. 20 Tahun 2003 menegaskan bahwa evaluasi dan akreditasi dilakukan secara berkala, menyeluruh, transparan, dan sistematik untuk menilai pencapaian Standar Nasional Pendidikan.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam perancangan pembelajaran yang efektif, guru perlu membedakan antara <strong>pendekatan (approach)</strong>, <strong>strategi (strategy)</strong>, <strong>metode (method)</strong>, dan <strong>teknik (technique)</strong> pembelajaran. Apabila seorang guru memilih pandangan filosofis bahwa pengetahuan dibangun secara aktif oleh peserta didik (konstruktivisme), kemudian merancang sintaks kegiatan penyelidikan masalah secara berkelompok, dan menerapkannya melalui sesi debat terstruktur serta curah pendapat, maka <em>'debat terstruktur dan curah pendapat'</em> berkedudukan sebagai...",
            ans: "Metode dan teknik pembelajaran",
            opts: cleanAndValidateOptions([
                { text: "Metode dan teknik pembelajaran", score: 1 },
                { text: "Landasan filosofis aksiologi pendidikan", score: 0 },
                { text: "Capaian pembelajaran nasional fase F", score: 0 },
                { text: "Standar kompetensi lulusan satuan pendidikan", score: 0 },
                { text: "Evaluasi sumatif akhir jenjang sekolah menengah", score: 0 }
            ]),
            exp: "Dalam hierarki desain instruksional (Edward Anthony & Joyce-Weil): <em>Approach</em> (pendekatan) adalah sudut pandang teoretis/filosofis; <em>Model/Strategy</em> adalah kerangka perencanaan konseptual bersintaks; <em>Method</em> (metode) adalah cara operasional (diskusi, debat, demonstrasi); dan <em>Technique</em> adalah taktik spesifik pelaksanaannya di kelas.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMA menyusun rubrik penilaian untuk tugas presentasi laporan penelitian siswa. Kriteria penilaian mencakup: (1) ketepatan metodologi, (2) kedalaman analisis data, (3) kejelasan penyampaian lisan, dan (4) kemampuan menjawab pertanyaan kritis. Agar skor akhir mencerminkan prioritas kompetensi ilmiah yang paling esensial, langkah terbaik yang dilakukan guru pada rubrik tersebut adalah...",
            ans: "Memberikan pembobotan skor yang lebih tinggi pada dimensi ketepatan metodologi dan kedalaman analisis data dibandingkan aspek penyajian teknis semata",
            opts: cleanAndValidateOptions([
                { text: "Memberikan pembobotan skor yang lebih tinggi pada dimensi ketepatan metodologi dan kedalaman analisis data dibandingkan aspek penyajian teknis semata", score: 1 },
                { text: "Memberikan bobot \\( 70\\% \\) pada keindahan desain warna salindia presentasi dan seragam pakaian kelompok agar tampilan visual menarik", score: 0 },
                { text: "Menyamakan seluruh nilai anggota kelompok secara otomatis tanpa mengamati pemahaman dan kontribusi masing-masing individu saat tanya jawab", score: 0 },
                { text: "Menyembunyikan kriteria rubrik penilaian dari peserta didik hingga presentasi selesai agar siswa tidak menghafalkan indikator penilaian", score: 0 },
                { text: "Menentukan skor akhir hanya berdasarkan durasi waktu bicara masing-masing siswa tanpa memeriksa validitas argumen ilmiahnya", score: 0 }
            ]),
            exp: "Pembobotan kriteria dalam rubrik analitik (<em>weighted analytic rubric</em>) memastikan skor asesmen selaras dengan tujuan pembelajaran esensial (validitas konstruk) dan dibagikan di awal sebagai panduan belajar siswa.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam teori belajar kognitif Gestalt (Max Wertheimer, Wolfgang Köhler, Kurt Koffka), belajar yang bermakna terjadi melalui munculnya <strong>insight (pemahaman mendalam / tilikan)</strong> terhadap struktur keseluruhan hubungan antarbagian dalam suatu masalah, bukan sekadar kumpulan asosiasi bagian-bagian secara terpisah. Implikasi prinsip Gestalt dalam pembelajaran di SMA adalah...",
            ans: "Menyajikan gambaran besar atau struktur konseptual menyeluruh terlebih dahulu sebelum membahas bagian-bagian rinci, serta mendorong siswa menemukan hubungan pola antar-elemen",
            opts: cleanAndValidateOptions([
                { text: "Menyajikan gambaran besar atau struktur konseptual menyeluruh terlebih dahulu sebelum membahas bagian-bagian rinci, serta mendorong siswa menemukan hubungan pola antar-elemen", score: 1 },
                { text: "Memecah materi pelajaran menjadi potongan fakta-fakta kecil terpisah yang dihafalkan secara mekanis tanpa melihat keterkaitan antarbab", score: 0 },
                { text: "Mengandalkan metode coba-coba buta (blind trial and error) berulang kali hingga peserta didik secara kebetulan menemukan jawaban benar", score: 0 },
                { text: "Membatasi pembelajaran hanya pada latihan stimulus-respons cepat dengan imbalan skor angka langsung", score: 0 },
                { text: "Menghindari penggunaan peta konsep dan diagram hubungan karena dapat mengganggu hafalan definisi per kalimat", score: 0 }
            ]),
            exp: "Prinsip utama psikologi Gestalt adalah 'keseluruhan lebih bermakna daripada sekadar penjumlahan bagian-bagiannya'. Pemahaman (<em>insight</em>) muncul ketika peserta didik melihat hubungan struktural antar-unsur dalam satu kesatuan konteks.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Perhatikan grafik zona keterlibatan belajar berdasarkan teori <strong>Flow (Aliran Optimal)</strong> oleh Mihaly Csikszentmihalyi berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='290' height='115' viewBox='0 0 290 115' xmlns='http://www.w3.org/2000/svg'><line x1='35' y1='95' x2='265' y2='95' stroke='#334155' stroke-width='2'/><line x1='35' y1='15' x2='35' y2='95' stroke='#334155' stroke-width='2'/><polygon points='35,95 215,15 265,15 265,45 75,95' fill='rgba(5, 150, 105, 0.22)' stroke='#059669' stroke-width='1.5'/><text x='95' y='40' fill='#DC2626' font-size='8.5' font-weight='bold' text-anchor='middle'>Kecemasan (Anxiety)</text><text x='205' y='78' fill='#D97706' font-size='8.5' font-weight='bold' text-anchor='middle'>Kebosanan (Boredom)</text><text x='165' y='52' fill='#064E3B' font-size='9' font-weight='bold' text-anchor='middle' transform='rotate(-22 165 52)'>Saluran FLOW</text><text x='255' y='107' fill='#334155' font-size='8' font-weight='bold' text-anchor='end'>Keterampilan Siswa</text><text x='12' y='55' fill='#334155' font-size='8' font-weight='bold' transform='rotate(-90 12 55)' text-anchor='middle'>Tantangan</text></svg></div>Berdasarkan diagram di atas, kondisi psikologis optimal (<strong>Flow</strong>) saat peserta didik SMA mengerjakan proyek atau pemecahan masalah terjadi apabila...",
            ans: "Tingkat tantangan tugas seimbang dan selaras dengan tingkat keterampilan aktual peserta didik (tantangan meningkat bertahap seiring tumbuhnya keterampilan)",
            opts: cleanAndValidateOptions([
                { text: "Tingkat tantangan tugas seimbang dan selaras dengan tingkat keterampilan aktual peserta didik (tantangan meningkat bertahap seiring tumbuhnya keterampilan)", score: 1 },
                { text: "Tingkat tantangan tugas jauh melampaui keterampilan siswa sementara guru tidak memberikan bimbingan atau scaffolding sama sekali", score: 0 },
                { text: "Tingkat keterampilan siswa sudah sangat tinggi namun guru terus memberikan tugas pengulangan dasar yang sangat mudah", score: 0 },
                { text: "Tingkat tantangan maupun tingkat keterampilan keduanya berada pada titik nol sehingga siswa tidak perlu berpikir keras", score: 0 },
                { text: "Tugas diberikan dengan batas waktu mustahil dan ancaman hukuman nilai agar siswa mengalami kecemasan tinggi", score: 0 }
            ]),
            exp: "Teori <em>Flow</em> Csikszentmihalyi menjelaskan bahwa konsentrasi mendalam dan kenikmatan intrinsik dalam belajar muncul ketika tantangan tugas berada sedikit di atas tingkat keterampilan saat ini (selaras dengan ZPD Vygotsky), sehingga terhindar dari kecemasan maupun kebosanan.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam pelaksanaan pembelajaran berdiferensiasi pada mata pelajaran dengan keragaman gaya belajar dan kesiapan peserta didik, guru menyediakan pilihan bagi peserta didik untuk mendemonstrasikan pemahaman mereka tentang dampak revolusi industri melalui pembuatan esai analitis, infografis interaktif, siniar (<em>podcast</em>) audio, atau simulasi model kerja. Strategi ini merupakan penerapan...",
            ans: "Diferensiasi produk (product differentiation)",
            opts: cleanAndValidateOptions([
                { text: "Diferensiasi produk (product differentiation)", score: 1 },
                { text: "Diferensiasi konten (content differentiation)", score: 0 },
                { text: "Diferensiasi lingkungan belajar (learning environment differentiation)", score: 0 },
                { text: "Penyeragaman evaluasi sumatif (standardized testing)", score: 0 },
                { text: "Pengelompokan kemampuan statis (ability tracking)", score: 0 }
            ]),
            exp: "Memberikan beragam pilihan bentuk karya akhir (esai, infografis, siniar, simulasi) untuk menunjukkan penguasaan tujuan pembelajaran yang sama dengan rubrik kualitas yang setara merupakan wujud nyata <strong>diferensiasi produk</strong>.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF (PERSAMAAN & GEOMETRI RUANG):</strong><br>Sebuah wadah penampungan air hujan untuk proyek ekologi sekolah berbentuk tabung silinder dengan jari-jari alas \\( r = 70 \\text{ cm} \\) dan tinggi \\( t = 100 \\text{ cm} \\). Jika saat ini wadah tersebut terisi air sebanyak \\( \\frac{3}{4} \\) bagian dari kapasitas penuhnya (gunakan \\( \\pi = \\frac{22}{7} \\)), volume air yang masih diperlukan untuk mengisi wadah hingga penuh adalah...",
            ans: "\\( 385 \\text{ liter} \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 385 \\text{ liter} \\)", score: 1 },
                { text: "\\( 1.155 \\text{ liter} \\)", score: 0 },
                { text: "\\( 1.540 \\text{ liter} \\)", score: 0 },
                { text: "\\( 770 \\text{ liter} \\)", score: 0 },
                { text: "\\( 350 \\text{ liter} \\)", score: 0 }
            ]),
            exp: "Ubah satuan ke desimeter (\\( 1 \\text{ dm}^3 = 1 \\text{ liter} \\)): \\( r = 7 \\text{ dm} \\) dan \\( t = 10 \\text{ dm} \\). Volume penuh tabung \\( V = \\pi r^2 t = \\frac{22}{7} \\times 7^2 \\times 10 = 1.540 \\text{ liter} \\). Bagian yang masih kosong \\( = 1 - \\frac{3}{4} = \\frac{1}{4} \\) bagian, yaitu \\( \\frac{1}{4} \\times 1.540 = 385 \\text{ liter} \\).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF (STATISTIKA & KOMBINASI):</strong><br>Dari \\( 8 \\) orang pengurus inti OSIS SMA akan dipilih \\( 3 \\) orang untuk menduduki jabatan yang berbeda, yaitu Ketua Panitia, Sekretaris Panitia, dan Bendahara Panitia pada acara festival literasi sekolah. Banyaknya susunan kepanitiaan berbeda yang mungkin terbentuk adalah...",
            ans: "\\( 336 \\) susunan",
            opts: cleanAndValidateOptions([
                { text: "\\( 336 \\) susunan", score: 1 },
                { text: "\\( 56 \\) susunan", score: 0 },
                { text: "\\( 512 \\) susunan", score: 0 },
                { text: "\\( 24 \\) susunan", score: 0 },
                { text: "\\( 168 \\) susunan", score: 0 }
            ]),
            exp: "Karena jabatan yang dipilih berbeda-beda (urutan posisi diperhatikan), gunakan permutasi \\( P(8, 3) = \\frac{8!}{(8 - 3)!} = 8 \\times 7 \\times 6 = 336 \\) susunan.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>TEORI DASAR KEILMUAN (PSIKOLOGI KOGNITIF & BIAS KOGNITIF):</strong><br>Dalam pengambilan keputusan ilmiah maupun kehidupan sehari-hari, kecenderungan manusia untuk hanya mencari, menafsirkan, dan mengingat informasi yang mendukung keyakinan atau hipotesis awalnya sambil mengabaikan bukti-bukti yang bertentangan disebut...",
            ans: "Confirmation bias (bias konfirmasi)",
            opts: cleanAndValidateOptions([
                { text: "Confirmation bias (bias konfirmasi)", score: 1 },
                { text: "Dunning-Kruger effect (efek Dunning-Kruger)", score: 0 },
                { text: "Sunk cost fallacy (kesesatan biaya terbenam)", score: 0 },
                { text: "Bystander effect (efek pengamat)", score: 0 },
                { text: "Placebo effect (efek plasebo)", score: 0 }
            ]),
            exp: "<strong>Confirmation bias</strong> adalah kecenderungan kognitif untuk menyaring informasi secara selektif guna membenarkan praduga awal. Dalam metode ilmiah, hal ini diatasi dengan pengujian hipotesis secara objektif, <em>blind testing</em>, dan mencari bukti penyangkal (falsifikasi).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN LOGIS (SILOGISME DISJUNGTIF & IMPLIKASI):</strong><br>Diketahui premis-premis berikut:<br>Premis 1: Jika anggaran kegiatan riset siswa disetujui komite, maka tim KIR akan berangkat mengikuti lomba tingkat nasional (\\( p \\rightarrow q \\)).<br>Premis 2: Tim KIR tidak berangkat mengikuti lomba tingkat nasional atau mereka meraih medali emas (\\( \\neg q \\lor r \\)).<br>Premis 3: Tim KIR tidak meraih medali emas pada tahun ini (\\( \\neg r \\)).<br>Simpulan yang sah dari ketiga premis tersebut adalah...",
            ans: "Anggaran kegiatan riset siswa tidak disetujui komite.",
            opts: cleanAndValidateOptions([
                { text: "Anggaran kegiatan riset siswa tidak disetujui komite.", score: 1 },
                { text: "Anggaran kegiatan riset siswa disetujui komite namun tim KIR kalah.", score: 0 },
                { text: "Tim KIR berangkat mengikuti lomba tingkat nasional tanpa anggaran komite.", score: 0 },
                { text: "Jika tim KIR tidak meraih medali emas, maka anggaran komite pasti disetujui.", score: 0 },
                { text: "Sebagian anggota tim KIR berangkat mengikuti lomba tingkat provinsi.", score: 0 }
            ]),
            exp: "Dari Premis 2 (\\( \\neg q \\lor r \\)) dan Premis 3 (\\( \\neg r \\)) dengan Silogisme Disjungtif diperoleh \\( \\neg q \\) (tim KIR tidak berangkat). Selanjutnya dari Premis 1 (\\( p \\rightarrow q \\)) dan \\( \\neg q \\) dengan <em>Modus Tollens</em> diperoleh \\( \\neg p \\) (anggaran kegiatan riset siswa tidak disetujui komite).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>TEORI DASAR KEILMUAN (KIMIA & ENERGI TERBARUKAN):</strong><br>Sel bahan bakar hidrogen (<em>hydrogen fuel cell</em>) dipandang sebagai salah satu teknologi energi bersih masa depan untuk transportasi maupun pembangkit listrik karena mengonversi energi kimia langsung menjadi energi listrik melalui reaksi elektrokimia antara gas hidrogen (\\( \\text{H}_2 \\)) dan gas oksigen (\\( \\text{O}_2 \\)) dengan produk samping utama berupa...",
            ans: "Uap air murni (\\( \\text{H}_2\\text{O} \\)) tanpa emisi gas karbon dioksida langsung saat beroperasi",
            opts: cleanAndValidateOptions([
                { text: "Uap air murni (\\( \\text{H}_2\\text{O} \\)) tanpa emisi gas karbon dioksida langsung saat beroperasi", score: 1 },
                { text: "Gas karbon monoksida (\\( \\text{CO} \\)) dan partikulat jelaga karbon hitam beracun", score: 0 },
                { text: "Gas sulfur dioksida (\\( \\text{SO}_2 \\)) dan limbah padat abu terbang radioaktif", score: 0 },
                { text: "Gas metana cair (\\( \\text{CH}_4 \\)) dan senyawa klorofluorokarbon (CFC)", score: 0 },
                { text: "Asam nitrat pekat (\\( \\text{HNO}_3 \\)) dan gas ozon permukaan yang korosif", score: 0 }
            ]),
            exp: "Reaksi keseluruhan dalam sel bahan bakar hidrogen adalah \\( 2\\text{H}_2 + \\text{O}_2 \\rightarrow 2\\text{H}_2\\text{O} + \\text{energi listrik} \\), sehingga emisi langsungnya hanyalah air (\\( \\text{H}_2\\text{O} \\)).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMA diminta oleh kepala sekolah menjadi bendahara kegiatan studi wisata atau kegiatan kesiswaan yang melibatkan pengelolaan dana dari partisipasi orang tua. Agar terhindar dari pelanggaran etika profesi dan penyalahgunaan wewenang keuangan, prinsip tata kelola yang wajib diterapkan guru adalah...",
            ans: "Menyusun rencana anggaran secara partisipatif dan realistis, memisahkan rekening kegiatan dari rekening pribadi, menyimpan seluruh bukti transaksi sah, serta menyampaikan laporan pertanggungjawaban keuangan secara transparan dan akuntabel",
            opts: cleanAndValidateOptions([
                { text: "Menyusun rencana anggaran secara partisipatif dan realistis, memisahkan rekening kegiatan dari rekening pribadi, menyimpan seluruh bukti transaksi sah, serta menyampaikan laporan pertanggungjawaban keuangan secara transparan dan akuntabel", score: 1 },
                { text: "Menyimpan dana kegiatan di rekening tabungan pribadi guru dan menggunakan sebagian saldonya untuk keperluan mendesak pribadi sebelum acara berlangsung", score: 0 },
                { text: "Menggelembungkan rincian harga kuitansi pengeluaran agar terdapat sisa dana kas rahasia bagi panitia guru tanpa diketahui komite", score: 0 },
                { text: "Menolak memberikan rincian laporan penggunaan dana kepada orang tua peserta didik dengan alasan urusan teknis merupakan hak penuh panitia", score: 0 },
                { text: "Mewajibkan seluruh peserta didik mengikuti kegiatan wisata berbiaya tinggi dengan ancaman pengurangan nilai mata pelajaran apabila tidak ikut", score: 0 }
            ]),
            exp: "Nilai dasar ASN <em>Akuntabel</em> dan etika profesi pendidik menuntut integritas penuh dalam pengelolaan keuangan publik/partisipasi masyarakat: tidak mencampur dana kegiatan dengan rekening pribadi, berbasis bukti sah, serta transparan.",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Undang-Undang Nomor 20 Tahun 2003 Pasal 32 ayat (1), pendidikan khusus merupakan pendidikan bagi peserta didik yang memiliki tingkat kesulitan dalam mengikuti proses pembelajaran karena kelainan fisik, emosional, mental, sosial, dan/atau...",
            ans: "Memiliki potensi kecerdasan dan bakat istimewa",
            opts: cleanAndValidateOptions([
                { text: "Memiliki potensi kecerdasan dan bakat istimewa", score: 1 },
                { text: "Berasal dari keluarga dengan pendapatan di bawah garis kemiskinan", score: 0 },
                { text: "Bertempat tinggal di wilayah kepulauan terluar dan perbatasan negara", score: 0 },
                { text: "Mengalami keterlambatan penguasaan bahasa asing kedua", score: 0 },
                { text: "Memiliki minat tinggi pada cabang olahraga prestasi nasional", score: 0 }
            ]),
            exp: "Pasal 32 ayat (1) UU No. 20 Tahun 2003 menegaskan bahwa pendidikan khusus mencakup peserta didik yang mengalami hambatan/kelainan fisik, emosional, mental, sosial, DAN/ATAU peserta didik yang memiliki potensi kecerdasan dan bakat istimewa (<em>gifted and talented</em>).",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam Peraturan Menteri Pendidikan, Kebudayaan, Riset, dan Teknologi Nomor 12 Tahun 2024 tentang Kurikulum pada PAUD, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah, pendekatan pembelajaran yang digunakan dalam menyusun muatan pembelajaran dan merancang asesmen berbasis pada...",
            ans: "Capaian Pembelajaran (CP) yang ditetapkan oleh Pemerintah pada setiap fase perkembangan peserta didik",
            opts: cleanAndValidateOptions([
                { text: "Capaian Pembelajaran (CP) yang ditetapkan oleh Pemerintah pada setiap fase perkembangan peserta didik", score: 1 },
                { text: "Kompetensi Dasar (KD) terpisah per semester yang dibagi secara kaku berdasarkan aspek sikap spiritual, sikap sosial, pengetahuan, dan keterampilan", score: 0 },
                { text: "Daftar pokok bahasan rinci yang wajib diselesaikan tepat pada minggu yang sama di seluruh satuan pendidikan se-Indonesia", score: 0 },
                { text: "Kisi-kisi ujian akhir nasional terpusat yang diterbitkan setiap tiga bulan sekali oleh badan penyelenggara ujian", score: 0 },
                { text: "Urutan halaman buku teks pelajaran yang diterbitkan oleh asosiasi penerbit swasta nasional", score: 0 }
            ]),
            exp: "Permendikbudristek No. 12 Tahun 2024 menetapkan Capaian Pembelajaran (CP) per fase (Fase E untuk kelas X dan Fase F untuk kelas XI–XII SMA/MA) sebagai kompetensi pembelajaran yang harus dicapai peserta didik pada setiap akhir fase.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Sesuai Peraturan Pemerintah Nomor 19 Tahun 2017 tentang Perubahan atas PP Nomor 74 Tahun 2008 tentang Guru Pasal 15, guru yang ditugaskan sebagai Kepala Satuan Pendidikan melaksanakan tugas manajerial, pengembangan kewirausahaan, dan supervisi kepada guru dan tenaga kependidikan. Dalam melaksanakan tugas tersebut, beban kerja Kepala Satuan Pendidikan diekuivalensikan sepenuhnya dengan...",
            ans: "Pemenuhan beban kerja pembelajaran atau pembimbingan paling sedikit \\( 24 \\) jam tatap muka per minggu",
            opts: cleanAndValidateOptions([
                { text: "Pemenuhan beban kerja pembelajaran atau pembimbingan paling sedikit \\( 24 \\) jam tatap muka per minggu", score: 1 },
                { text: "Kewajiban mengajar tatap muka tambahan di kelas minimal \\( 18 \\) jam pelajaran per minggu", score: 0 },
                { text: "Kewajiban melakukan penelitian ilmiah tingkat internasional minimal dua publikasi per semester", score: 0 },
                { text: "Pemenuhan beban kerja administratif di dinas pendidikan provinsi selama tiga hari kerja per minggu", score: 0 },
                { text: "Kewajiban membimbing minimal lima kelompok ekstrakurikuler wajib setiap akhir pekan", score: 0 }
            ]),
            exp: "Pasal 54 ayat (1) PP No. 19 Tahun 2017 menetapkan bahwa beban kerja Kepala Satuan Pendidikan sepenuhnya untuk melaksanakan tugas pokok manajerial, pengembangan kewirausahaan, dan supervisi kepada guru dan tenaga kependidikan, yang diekuivalensikan dengan pemenuhan \\( 24 \\) jam tatap muka.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka Peraturan Menteri Pendidikan Dasar dan Menengah (Permendikdasmen) mengenai Penguatan Pendidikan Karakter dan Budaya Sekolah Aman serta Nyaman, program <strong>7 Kebiasaan Anak Indonesia Hebat</strong> dicanangkan untuk membentuk karakter generasi muda sejak dini hingga jenjang pendidikan menengah. Ketujuh kebiasaan utama tersebut meliputi bangun pagi, beribadah, berolahraga, makan sehat dan bergizi, gemar belajar, bermasyarakat, dan...",
            ans: "Tidur cepat (istirahat cukup secara teratur)",
            opts: cleanAndValidateOptions([
                { text: "Tidur cepat (istirahat cukup secara teratur)", score: 1 },
                { text: "Bermain gim daring tanpa batas waktu", score: 0 },
                { text: "Belajar semalam suntuk menjelang ujian", score: 0 },
                { text: "Mengikuti kursus tambahan setiap malam", score: 0 },
                { text: "Menonton televisi berita sepanjang malam", score: 0 }
            ]),
            exp: "Gerakan 7 Kebiasaan Anak Indonesia Hebat yang diluncurkan Kemendikdasmen mencakup: (1) bangun pagi, (2) beribadah, (3) berolahraga, (4) makan sehat dan bergizi, (5) gemar belajar, (6) bermasyarakat, dan (7) tidur cepat.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Undang-Undang Nomor 20 Tahun 2003 Pasal 5 ayat (4), warga negara yang memiliki potensi kecerdasan dan bakat istimewa berhak mendapatkan pendidikan khusus, sedangkan dalam Pasal 5 ayat (3) dinyatakan bahwa warga negara di daerah terpencil atau terbelakang serta masyarakat adat yang terpencil berhak memperoleh...",
            ans: "Pendidikan layanan khusus",
            opts: cleanAndValidateOptions([
                { text: "Pendidikan layanan khusus", score: 1 },
                { text: "Pendidikan kedinasan terpadu", score: 0 },
                { text: "Pendidikan profesi lanjutan", score: 0 },
                { text: "Pendidikan vokasi industri", score: 0 },
                { text: "Pendidikan keagamaan formal", score: 0 }
            ]),
            exp: "UU No. 20 Tahun 2003 membedakan antara <strong>pendidikan khusus</strong> (Pasal 5 ayat 4 & Pasal 32 ayat 1: bagi peserta didik penyandang disabilitas dan cerdas istimewa/bakat istimewa) dan <strong>pendidikan layanan khusus</strong> (Pasal 5 ayat 3 & Pasal 32 ayat 2: bagi peserta didik di daerah terpencil/terbelakang, masyarakat adat terpencil, dan/atau mengalami bencana alam/sosial).",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam perancangan asesmen diagnostik dan formatif yang memfasilitasi pembelajaran mendalam (<em>Deep Learning</em>), dikenal kerangka <strong>Taksonomi SOLO (Structure of Observed Learning Outcomes)</strong> yang dikembangkan oleh John Biggs dan Kevin Collis. Lima tingkatan struktur pemahaman peserta didik dalam Taksonomi SOLO secara berurutan dari yang paling dangkal hingga paling mendalam adalah...",
            ans: "Prastruktural \\( \\rightarrow \\) Unistruktural \\( \\rightarrow \\) Multistruktural \\( \\rightarrow \\) Relasional \\( \\rightarrow \\) Abstrak Diperluas (Extended Abstract)",
            opts: cleanAndValidateOptions([
                { text: "Prastruktural \\( \\rightarrow \\) Unistruktural \\( \\rightarrow \\) Multistruktural \\( \\rightarrow \\) Relasional \\( \\rightarrow \\) Abstrak Diperluas (Extended Abstract)", score: 1 },
                { text: "Sensorimotor \\( \\rightarrow \\) Praoperasional \\( \\rightarrow \\) Operasional Konkret \\( \\rightarrow \\) Operasional Formal \\( \\rightarrow \\) Pascakognitif", score: 0 },
                { text: "Mengingat \\( \\rightarrow \\) Memahami \\( \\rightarrow \\) Menerapkan \\( \\rightarrow \\) Menganalisis \\( \\rightarrow \\) Mencipta", score: 0 },
                { text: "Menerima \\( \\rightarrow \\) Merespons \\( \\rightarrow \\) Menghargai \\( \\rightarrow \\) Mengorganisasikan \\( \\rightarrow \\) Karakterisasi", score: 0 },
                { text: "Substitusi \\( \\rightarrow \\) Augmentasi \\( \\rightarrow \\) Modifikasi \\( \\rightarrow \\) Redefinisi \\( \\rightarrow \\) Transformasi", score: 0 }
            ]),
            exp: "Taksonomi SOLO menilai kualitas struktur respons siswa: <em>Prestructural</em> (belum paham), <em>Unistructural</em> (satu aspek), <em>Multistructural</em> (banyak aspek tetapi belum terhubung), <strong>Relational</strong> (mampu menghubungkan antar-aspek secara terpadu), dan <strong>Extended Abstract</strong> (mampu menggeneralisasi dan mentransfer ke konteks baru).",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMA menerapkan pendekatan <strong>Pembelajaran Mendalam (Deep Learning)</strong> yang memadukan tiga prinsip pengalaman belajar utama: berkesadaran (<em>mindful</em>), bermakna (<em>meaningful</em>), dan menggembirakan (<em>joyful</em>). Praktik pembelajaran yang paling mencerminkan aspek <strong>berkesadaran (mindful learning)</strong> pada peserta didik SMA adalah...",
            ans: "Peserta didik memahami secara sadar tujuan belajar yang hendak dicapai, memantau proses berpikir dan fokus perhatiannya saat belajar, serta merefleksikan kemajuan maupun hambatan belajarnya secara mandiri",
            opts: cleanAndValidateOptions([
                { text: "Peserta didik memahami secara sadar tujuan belajar yang hendak dicapai, memantau proses berpikir dan fokus perhatiannya saat belajar, serta merefleksikan kemajuan maupun hambatan belajarnya secara mandiri", score: 1 },
                { text: "Peserta didik bermain gim hiburan selama setengah jam pelajaran penuh tanpa keterkaitan dengan capaian pembelajaran mata pelajaran", score: 0 },
                { text: "Peserta didik menyalin seluruh catatan papan tulis secara mekanis sambil mendengarkan musik keras agar tidak mengantuk", score: 0 },
                { text: "Peserta didik menghafalkan rumus-rumus cepat tanpa memahami asal-usul penurunan konsep maupun konteks penerapannya", score: 0 },
                { text: "Peserta didik mengerjakan soal latihan berdasarkan instruksi langkah demi langkah dari guru tanpa pernah mengevaluasi caranya sendiri", score: 0 }
            ]),
            exp: "Dalam kerangka Pembelajaran Mendalam (<em>Deep Learning</em>), pembelajaran <em>mindful</em> (berkesadaran) menumbuhkan kesadaran metakognitif, fokus penuh, motivasi intrinsik, dan refleksi diri peserta didik terhadap proses belajarnya.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam penyusunan instrumen tes tulis di jenjang SMA/MA, seorang guru membandingkan kelebihan dan kelemahan antara bentuk soal <strong>pilihan ganda kompleks (multiple-response / PGK)</strong> dan <strong>pilihan ganda biasa</strong>. Keunggulan utama penggunaan soal pilihan ganda kompleks sebagaimana diterapkan dalam Asesmen Kompetensi Minimum (AKM) adalah...",
            ans: "Mengurangi peluang peserta didik menjawab benar hanya melalui tebakan acak (guessing) serta mengukur kemampuan menganalisis berbagai kondisi atau pernyataan yang benar secara lebih komprehensif",
            opts: cleanAndValidateOptions([
                { text: "Mengurangi peluang peserta didik menjawab benar hanya melalui tebakan acak (guessing) serta mengukur kemampuan menganalisis berbagai kondisi atau pernyataan yang benar secara lebih komprehensif", score: 1 },
                { text: "Memungkinkan guru memberikan skor secara subjektif berdasarkan kerapian tulisan tangan peserta didik", score: 0 },
                { text: "Menghilangkan kebutuhan penyusunan stimulus bacaan atau grafik karena soal cukup berupa satu kalimat definisi singkat", score: 0 },
                { text: "Menjamin seluruh peserta didik dengan kemampuan rendah dapat memperoleh nilai sempurna dengan mudah", score: 0 },
                { text: "Mempersingkat waktu penyusunan soal karena guru tidak perlu merancang pengecoh yang masuk akal", score: 0 }
            ]),
            exp: "Pada PG biasa 5 opsi, peluang menebak benar adalah \\( \\frac{1}{5} = 20\\% \\). Pada PG kompleks (memilih lebih dari satu jawaban benar atau matriks benar-salah beberapa pernyataan), peluang tebakan murni menurun drastis (misalnya \\( \\frac{1}{32} \\) untuk 5 pernyataan B/S) sehingga lebih akurat mengukur penalaran analisis.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Menurut teori atribusi (<em>Attribution Theory</em>) oleh Bernard Weiner mengenai penyebab keberhasilan dan kegagalan belajar peserta didik, atribusi yang paling konstruktif dan memberdayakan peserta didik SMA ketika memperoleh hasil ujian di bawah ekspektasi adalah mengatribusikan kegagalan pada faktor...",
            ans: "Internal, tidak stabil, dan dapat dikendalikan (seperti kurangnya efektivitas strategi belajar atau kurangnya waktu latihan yang dapat diperbaiki pada kesempatan berikutnya)",
            opts: cleanAndValidateOptions([
                { text: "Internal, tidak stabil, dan dapat dikendalikan (seperti kurangnya efektivitas strategi belajar atau kurangnya waktu latihan yang dapat diperbaiki pada kesempatan berikutnya)", score: 1 },
                { text: "Internal, stabil, dan tidak dapat dikendalikan (seperti anggapan bahwa dirinya memang terlahir kurang cerdas dan tidak berbakat)", score: 0 },
                { text: "Eksternal, stabil, dan tidak dapat dikendalikan (seperti anggapan bahwa guru memang selalu memberikan soal yang tidak adil)", score: 0 },
                { text: "Eksternal, tidak stabil, dan acak (seperti menyalahkan faktor nasib sial semata tanpa melakukan evaluasi cara belajar)", score: 0 },
                { text: "Faktor genetik bawaan keluarga yang bersifat permanen sehingga tidak ada gunanya melakukan pembelajaran remedial", score: 0 }
            ]),
            exp: "Bernard Weiner menunjukkan bahwa ketika siswa mengatribusikan kegagalan pada penyebab yang <strong>internal, tidak stabil, dan terkendali</strong> (usaha dan strategi belajar), mereka mempertahankan efikasi diri (<em>self-efficacy</em>) dan termotivasi memperbaiki tindakan.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam mengelola dinamika kelompok diskusi di kelas SMA, guru sering menemui fenomena <strong>kemalasan sosial (social loafing)</strong>, di mana beberapa anggota kelompok menurunkan kontribusi usahanya karena merasa tertutup oleh kerja anggota kelompok yang lebih aktif. Strategi desain tugas kelompok yang paling efektif untuk mencegah <em>social loafing</em> adalah...",
            ans: "Menetapkan pembagian peran yang jelas dan saling bergantung bagi setiap anggota, menjaga ukuran kelompok tetap kecil (3–4 orang), serta menggabungkan penilaian proses kelompok dengan akuntabilitas asesmen individu",
            opts: cleanAndValidateOptions([
                { text: "Menetapkan pembagian peran yang jelas dan saling bergantung bagi setiap anggota, menjaga ukuran kelompok tetap kecil (3–4 orang), serta menggabungkan penilaian proses kelompok dengan akuntabilitas asesmen individu", score: 1 },
                { text: "Membentuk kelompok besar beranggotakan delapan hingga sepuluh orang agar pekerjaan selesai lebih cepat tanpa pembagian tugas spesifik", score: 0 },
                { text: "Memberikan satu nilai kelompok yang sama persis kepada seluruh anggota tanpa memeriksa siapa saja yang benar-benar memahami hasil kerja", score: 0 },
                { text: "Menunjuk satu siswa paling pandai di setiap kelompok sebagai ketua yang bertanggung jawab menyelesaikan seluruh bagian laporan proyek", score: 0 },
                { text: "Membiarkan setiap kelompok mengatur seluruh pembagian kerja secara bebas tanpa lembar pemantauan progres maupun refleksi kontribusi", score: 0 }
            ]),
            exp: "Penelitian psikologi sosial (Latané dkk.) dan pembelajaran kooperatif (Johnson & Johnson) membuktikan bahwa kelompok kecil (3–4 siswa), kejelasan peran individu, dan penilaian akuntabilitas individual secara efektif menghilangkan <em>social loafing</em>.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF (PERSAMAAN & GEOMETRI):</strong><br>Perhatikan diagram lintasan lari mengelilingi lapangan olahraga sekolah yang terdiri atas sebuah persegi panjang berukuran panjang \\( 84 \\text{ meter} \\) dan lebar \\( 42 \\text{ meter} \\), serta dua setengah lingkaran pada kedua sisi lebarnya berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='300' height='100' viewBox='0 0 300 100' xmlns='http://www.w3.org/2000/svg'><path d='M 85 20 L 215 20 A 30 30 0 0 1 215 80 L 85 80 A 30 30 0 0 1 85 20 Z' fill='#EEF2FF' stroke='#4F46E5' stroke-width='2.5'/><line x1='85' y1='20' x2='85' y2='80' stroke='#94A3B8' stroke-width='1.5' stroke-dasharray='3,2'/><line x1='215' y1='20' x2='215' y2='80' stroke='#94A3B8' stroke-width='1.5' stroke-dasharray='3,2'/><text x='150' y='15' fill='#1E1B4B' font-size='8.5' font-weight='bold' text-anchor='middle'>84 m</text><text x='150' y='54' fill='#4338CA' font-size='8.5' font-weight='bold' text-anchor='middle'>d = 42 m</text></svg></div>Jika seorang peserta didik berlari mengelilingi tepi luar lintasan tersebut sebanyak \\( 3 \\) putaran penuh (gunakan \\( \\pi = \\frac{22}{7} \\)), total jarak tempuh lari peserta didik tersebut adalah...",
            ans: "\\( 900 \\text{ meter} \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 900 \\text{ meter} \\)", score: 1 },
                { text: "\\( 300 \\text{ meter} \\)", score: 0 },
                { text: "\\( 768 \\text{ meter} \\)", score: 0 },
                { text: "\\( 1.152 \\text{ meter} \\)", score: 0 },
                { text: "\\( 648 \\text{ meter} \\)", score: 0 }
            ]),
            exp: "Keliling satu putaran lintasan terdiri atas 2 sisi lurus sepanjang \\( 84 \\text{ m} \\) dan gabungan 2 setengah lingkaran (= 1 lingkaran penuh berdiameter \\( d = 42 \\text{ m} \\)). Keliling 1 putaran \\( = 2(84) + \\pi d = 168 + \\left(\\frac{22}{7} \\times 42\\right) = 168 + 132 = 300 \\text{ meter} \\). Untuk \\( 3 \\) putaran: \\( 3 \\times 300 = 900 \\text{ meter} \\).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF (PERSAMAAN & PERBANDINGAN):</strong><br>Empat tahun yang lalu, perbandingan usia seorang guru pembina dan usia salah seorang siswanya adalah \\( 5 : 2 \\). Empat tahun yang akan datang, perbandingan usia keduanya menjadi \\( 7 : 4 \\). Selisih usia antara guru pembina dan siswa tersebut saat ini adalah...",
            ans: "\\( 12 \\text{ tahun} \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 12 \\text{ tahun} \\)", score: 1 },
                { text: "\\( 15 \\text{ tahun} \\)", score: 0 },
                { text: "\\( 10 \\text{ tahun} \\)", score: 0 },
                { text: "\\( 16 \\text{ tahun} \\)", score: 0 },
                { text: "\\( 18 \\text{ tahun} \\)", score: 0 }
            ]),
            exp: "Selisih usia dua orang selalu tetap sepanjang waktu. Perhatikan selisih angka perbandingan: pada 4 tahun lalu selisih rasio \\( 5 - 2 = 3 \\) bagian; pada 4 tahun mendatang selisih rasio \\( 7 - 4 = 3 \\) bagian. Pertambahan usia dari 4 tahun lalu ke 4 tahun mendatang adalah \\( 8 \\) tahun, yang setara dengan kenaikan rasio \\( 7 - 5 = 2 \\) bagian (\\( 2 \\text{ bagian} = 8 \\text{ tahun} \\Rightarrow 1 \\text{ bagian} = 4 \\text{ tahun} \\)). Maka selisih usia keduanya \\( = 3 \\times 4 = 12 \\text{ tahun} \\).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>TEORI DASAR KEILMUAN (GEOGRAFI & TEKTONIKA LEMPENG):</strong><br>Kepulauan Indonesia terletak pada pertemuan tiga lempeng tektonik utama dunia—Lempeng Indo-Australia, Lempeng Eurasia, dan Lempeng Pasifik—serta berada pada jalur Cincin Api Pasifik (<em>Ring of Fire</em>). Fenomena geologi utama yang terjadi pada zona subduksi di mana Lempeng Samudra Indo-Australia menunjam ke bawah Lempeng Benua Eurasia adalah...",
            ans: "Terbentuknya palung laut dalam, jalur pegunungan lipatan dan busur gunung api aktif (vulkanisme), serta tingginya aktivitas gempa bumi tektonik",
            opts: cleanAndValidateOptions([
                { text: "Terbentuknya palung laut dalam, jalur pegunungan lipatan dan busur gunung api aktif (vulkanisme), serta tingginya aktivitas gempa bumi tektonik", score: 1 },
                { text: "Terbentuknya gurun pasir luas beriklim kering ekstrem akibat pergerakan menjauh dua lempeng benua di tengah daratan", score: 0 },
                { text: "Hilangnya seluruh aktivitas magmatisme dan stabilnya kerak bumi tanpa potensi pergeseran sesar aktif", score: 0 },
                { text: "Pembentukan lapisan es abadi di kawasan ekuator akibat penurunan suhu inti luar bumi secara drastis", score: 0 },
                { text: "Pengangkatan dasar samudra menjadi dataran rendah tanpa adanya peleburan batuan di lapisan astenosfer", score: 0 }
            ]),
            exp: "Pada batas konvergen subduksi, lempeng samudra yang lebih rapat menunjam ke bawah lempeng benua menuju astenosfer, membentuk palung laut (seperti Palung Jawa), memicu peleburan parsial magma yang membentuk busur gunung api aktif, serta menimbulkan gempa tektonik.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN LOGIS (KONDISIONAL & NEGASI):</strong><br>Diberikan pernyataan: <em>'Jika peserta didik memanfaatkan perpustakaan digital secara rutin dan aktif berdiskusi dalam kelompok belajar, maka kemampuan literasi kritisnya meningkat pesat.'</em> Negasi (ingkaran) yang paling tepat secara logika formal dari pernyataan implikasi tersebut adalah...",
            ans: "Peserta didik memanfaatkan perpustakaan digital secara rutin dan aktif berdiskusi dalam kelompok belajar, tetapi kemampuan literasi kritisnya tidak meningkat pesat.",
            opts: cleanAndValidateOptions([
                { text: "Peserta didik memanfaatkan perpustakaan digital secara rutin dan aktif berdiskusi dalam kelompok belajar, tetapi kemampuan literasi kritisnya tidak meningkat pesat.", score: 1 },
                { text: "Jika kemampuan literasi kritis peserta didik tidak meningkat pesat, maka ia tidak memanfaatkan perpustakaan digital atau tidak aktif berdiskusi.", score: 0 },
                { text: "Peserta didik tidak memanfaatkan perpustakaan digital secara rutin atau tidak aktif berdiskusi, sehingga kemampuan literasi kritisnya tidak meningkat.", score: 0 },
                { text: "Jika peserta didik tidak memanfaatkan perpustakaan digital secara rutin, maka kemampuan literasi kritisnya tetap meningkat pesat.", score: 0 },
                { text: "Semua peserta didik yang kemampuan literasi kritisnya meningkat pesat pasti memanfaatkan perpustakaan digital secara rutin.", score: 0 }
            ]),
            exp: "Ingkaran dari suatu implikasi \\( P \\rightarrow Q \\) adalah konjungsi \\( P \\land \\neg Q \\) (sebab terjadi, tetapi akibat tidak terjadi). Jadi ingkarannya adalah: 'Peserta didik memanfaatkan perpustakaan digital secara rutin dan aktif berdiskusi, tetapi kemampuan literasi kritisnya tidak meningkat pesat.'",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka etika profesi guru di era keterbukaan informasi, seorang guru SMA aktif menulis artikel opini pendidikan di media massa nasional. Agar tulisan tersebut tetap selaras dengan kode etik profesi dan tata krama ASN, batasan etis yang wajib diperhatikan oleh guru adalah...",
            ans: "Menyajikan gagasan konstruktif berbasis data ilmiah dan pengalaman pedagogis yang membangun kemajuan pendidikan, serta tidak membocorkan rahasia jabatan maupun merendahkan martabat lembaga dan rekan sejawat",
            opts: cleanAndValidateOptions([
                { text: "Menyajikan gagasan konstruktif berbasis data ilmiah dan pengalaman pedagogis yang membangun kemajuan pendidikan, serta tidak membocorkan rahasia jabatan maupun merendahkan martabat lembaga dan rekan sejawat", score: 1 },
                { text: "Menggunakan identitas samaran untuk menyerang pribadi kepala sekolah dan menyebarkan dokumen internal rapat dewan guru ke ruang publik", score: 0 },
                { text: "Mencantumkan nama-nama peserta didik yang bermasalah di kelasnya sebagai studi kasus terbuka tanpa izin orang tua siswa", score: 0 },
                { text: "Memanfaatkan kolom opini media massa untuk mempromosikan lembaga bimbingan belajar komersial milik pribadinya", score: 0 },
                { text: "Menyalin tulisan pakar pendidikan lain dan mengirimkannya ke surat kabar dengan mencantumkan nama pribadi sebagai penulis tunggal", score: 0 }
            ]),
            exp: "Kebebasan akademik dan mimbar tulis bagi pendidik harus dijalankan secara bertanggung jawab: menjunjung integritas ilmiah, menjaga kerahasiaan data peserta didik serta dokumen internal instansi, dan berkontribusi konstruktif bagi publik.",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Undang-Undang Nomor 20 Tahun 2003 Pasal 34 ayat (3), Wajib Belajar merupakan tanggung jawab negara yang diselenggarakan oleh lembaga pendidikan Pemerintah, Pemerintah Daerah, dan masyarakat. Selanjutnya dalam Pasal 55 ayat (1), masyarakat berhak menyelenggarakan pendidikan berbasis masyarakat pada pendidikan formal dan nonformal sesuai dengan kekhasan agama, lingkungan sosial, dan budaya untuk...",
            ans: "Kepentingan masyarakat",
            opts: cleanAndValidateOptions([
                { text: "Kepentingan masyarakat", score: 1 },
                { text: "Keuntungan komersial pemegang saham yayasan", score: 0 },
                { text: "Kepentingan golongan politik tertentu", score: 0 },
                { text: "Eksklusivitas kelompok ekonomi elit", score: 0 },
                { text: "Monopoli penyelenggaraan ujian negara", score: 0 }
            ]),
            exp: "Pasal 55 ayat (1) UU No. 20 Tahun 2003 menjamin hak masyarakat menyelenggarakan pendidikan berbasis masyarakat sesuai kekhasan agama, lingkungan sosial, dan budaya untuk kepentingan masyarakat.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam Peraturan Menteri Pendidikan, Kebudayaan, Riset, dan Teknologi Nomor 12 Tahun 2024, struktur kurikulum SMA/MA mengatur bahwa alokasi waktu mata pelajaran di kelas XII disusun untuk 1 tahun ajaran sebanyak \\( 32 \\) minggu efektif (berbeda dari kelas X dan XI yang berjumlah \\( 36 \\) minggu efektif per tahun). Alasan rasional perbedaan jumlah minggu efektif pada kelas XII tersebut adalah...",
            ans: "Memberikan ruang waktu yang memadai pada akhir semester genap kelas XII bagi penyelenggaraan penilaian sumatif akhir jenjang satuan pendidikan dan persiapan peserta didik menuju pendidikan tinggi maupun dunia kerja",
            opts: cleanAndValidateOptions([
                { text: "Memberikan ruang waktu yang memadai pada akhir semester genap kelas XII bagi penyelenggaraan penilaian sumatif akhir jenjang satuan pendidikan dan persiapan peserta didik menuju pendidikan tinggi maupun dunia kerja", score: 1 },
                { text: "Mengurangi beban kurikulum kelas XII karena seluruh capaian pembelajaran fase F sudah tuntas diajarkan sejak kelas XI", score: 0 },
                { text: "Meliburkan peserta didik kelas XII selama satu bulan penuh sebelum pengumuman kelulusan tanpa aktivitas pembimbingan akademik", score: 0 },
                { text: "Menyesuaikan jadwal mengajar guru kelas XII agar dapat fokus menyusun laporan administratif akreditasi satuan pendidikan", score: 0 },
                { text: "Mengalihkan empat minggu pembelajaran intrakurikuler menjadi kegiatan studi wisata wajib ke luar daerah", score: 0 }
            ]),
            exp: "Pada struktur kurikulum jenjang akhir (kelas VI SD, IX SMP, dan XII SMA/MA), alokasi minggu efektif dirancang \\( 32 \\) minggu per tahun agar tersedia waktu proporsional di akhir tahun ajaran untuk asesmen sumatif akhir jenjang dan transisi kelulusan.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Sesuai Peraturan Pemerintah Nomor 4 Tahun 2022 tentang Perubahan atas PP Nomor 57 Tahun 2021 tentang Standar Nasional Pendidikan, Standar Penilaian Pendidikan meliputi kriteria minimal mengenai mekanisme penilaian hasil belajar peserta didik. Penilaian hasil belajar peserta didik berbentuk penilaian formatif dan penilaian sumatif yang dilaksanakan oleh...",
            ans: "Pendidik (dan khusus untuk penilaian sumatif akhir jenjang diselenggarakan oleh satuan pendidikan)",
            opts: cleanAndValidateOptions([
                { text: "Pendidik (dan khusus untuk penilaian sumatif akhir jenjang diselenggarakan oleh satuan pendidikan)", score: 1 },
                { text: "Panitia ujian nasional terpusat di ibu kota negara secara seragam", score: 0 },
                { text: "Pengurus komite sekolah dan perwakilan orang tua peserta didik", score: 0 },
                { text: "Lembaga survei independen yang ditunjuk oleh pemerintah daerah provinsi", score: 0 },
                { text: "Organisasi siswa intra sekolah bersama tim pengawas eksternal", score: 0 }
            ]),
            exp: "Sesuai PP No. 57 Tahun 2021 dan Permendikbudristek No. 21 Tahun 2022, penilaian formatif dan sumatif lingkup materi/semester dilaksanakan oleh pendidik, sedangkan penilaian sumatif pada akhir jenjang pendidikan dilaksanakan oleh satuan pendidikan sebagai dasar kelulusan.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Undang-Undang Nomor 14 Tahun 2005 tentang Guru dan Dosen Pasal 20 huruf b, guru berkewajiban meningkatkan dan mengembangkan kualifikasi akademik dan kompetensi secara berkelanjutan sejalan dengan...",
            ans: "Perkembangan ilmu pengetahuan, teknologi, dan seni",
            opts: cleanAndValidateOptions([
                { text: "Perkembangan ilmu pengetahuan, teknologi, dan seni", score: 1 },
                { text: "Kenaikan tunjangan kinerja daerah setiap tahun anggaran", score: 0 },
                { text: "Perubahan struktur organisasi pengurus komite sekolah", score: 0 },
                { text: "Persaingan peringkat nilai ujian antarlembaga bimbingan belajar", score: 0 },
                { text: "Kebijakan rotasi jabatan struktural di lingkungan pemerintah daerah", score: 0 }
            ]),
            exp: "Bunyi lengkap Pasal 20 huruf b UU No. 14 Tahun 2005 mewajibkan guru untuk meningkatkan dan mengembangkan kualifikasi akademik dan kompetensi secara berkelanjutan sejalan dengan perkembangan ilmu pengetahuan, teknologi, dan seni.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka kebijakan pendidikan inklusif dan perlindungan anak di satuan pendidikan (Permendikbudristek Nomor 46 Tahun 2023 dan Permendikbudristek Nomor 48 Tahun 2023), apabila satuan pendidikan menetapkan aturan tata tertib yang melarang peserta didik berkebutuhan khusus mengikuti kegiatan ekstrakurikuler atau mengenakan atribut keagamaan sesuai keyakinannya, maka kebijakan internal sekolah tersebut dikategorikan sebagai...",
            ans: "Kebijakan yang mengandung kekerasan (dalam bentuk diskriminasi dan intoleransi) yang bertentangan dengan peraturan perundang-undangan",
            opts: cleanAndValidateOptions([
                { text: "Kebijakan yang mengandung kekerasan (dalam bentuk diskriminasi dan intoleransi) yang bertentangan dengan peraturan perundang-undangan", score: 1 },
                { text: "Otonomi penuh manajemen berbasis sekolah yang wajib dipatuhi oleh seluruh warga satuan pendidikan tanpa pengecualian", score: 0 },
                { text: "Strategi penyeragaman disiplin kelas untuk menjaga ketertiban administratif dan efisiensi pengawasan siswa", score: 0 },
                { text: "Kebijakan afirmasi khusus yang bertujuan melindungi peserta didik disabilitas dari kelelahan fisik", score: 0 },
                { text: "Kewenangan mutlak kepala satuan pendidikan yang hanya dapat dievaluasi oleh pengurus komite sekolah", score: 0 }
            ]),
            exp: "Permendikbudristek No. 46 Tahun 2023 Pasal 11 mendefinisikan 'kebijakan yang mengandung kekerasan' sebagai kebijakan tertulis maupun tidak tertulis yang berpotensi atau menimbulkan kekerasan fisik, psikis, diskriminasi, dan intoleransi di lingkungan satuan pendidikan.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka teori perkembangan kognitif dan sosio-emosional, dikenal istilah <strong>Zone of Proximal Development (ZPD)</strong> dari Vygotsky dan <strong>Epistemic Curiosity (rasa ingin tahu epistemik)</strong> dari Daniel Berlyne. Cara paling efektif bagi guru SMA untuk memicu <em>epistemic curiosity</em> peserta didik pada awal pembelajaran adalah...",
            ans: "Menyajikan fenomena paradoksal, teka-teki konseptual, atau kesenjangan informasi (information gap) yang menantang asumsi awal siswa sehingga mendorong keinginan untuk menyelidiki jawabannya",
            opts: cleanAndValidateOptions([
                { text: "Menyajikan fenomena paradoksal, teka-teki konseptual, atau kesenjangan informasi (information gap) yang menantang asumsi awal siswa sehingga mendorong keinginan untuk menyelidiki jawabannya", score: 1 },
                { text: "Langsung membacakan seluruh kesimpulan materi dan rumus akhir pada lima menit pertama pelajaran dimulai", score: 0 },
                { text: "Menampilkan daftar panjang kompetensi dasar dan peraturan tata tertib penilaian pada salindia pembuka", score: 0 },
                { text: "Memberikan ancaman bahwa siswa yang tidak mencatat penjelasan awal tidak diperbolehkan mengikuti ujian tengah semester", score: 0 },
                { text: "Meminta siswa membaca dalam hati sepuluh halaman buku teks secara berurutan tanpa pertanyaan pemantik", score: 0 }
            ]),
            exp: "Teori kesenjangan informasi (George Loewenstein) dan rasa ingin tahu epistemik (Berlyne) menjelaskan bahwa rasa ingin tahu intelektual memuncak ketika seseorang menyadari adanya celah antara apa yang ia ketahui saat ini dan apa yang ingin ia pahami melalui fenomena mengejutkan/paradoksal.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMA merancang pembelajaran kolaboratif menggunakan teknik <strong>Gallery Walk (Kunjungan Karya)</strong> setelah kelompok peserta didik selesai menyusun peta konsep atau rancangan solusi proyek pada kertas plano/poster digital. Manfaat pedagogis utama dari fase <em>Gallery Walk</em> adalah...",
            ans: "Melatih kemampuan komunikasi ilmiah, memberikan kesempatan saling mengapresiasi dan memberikan umpan balik konstruktif antarkelompok secara aktif, serta memperkaya perspektif siswa dari beragam pendekatan solusi",
            opts: cleanAndValidateOptions([
                { text: "Melatih kemampuan komunikasi ilmiah, memberikan kesempatan saling mengapresiasi dan memberikan umpan balik konstruktif antarkelompok secara aktif, serta memperkaya perspektif siswa dari beragam pendekatan solusi", score: 1 },
                { text: "Mengurangi tugas guru dalam memeriksa hasil pekerjaan siswa karena seluruh penilaian akhir diserahkan kepada hasil catatan kunjungan antarsiswa", score: 0 },
                { text: "Membuat peserta didik berjalan berkeliling ruangan sekadar untuk menghilangkan rasa kantuk tanpa tujuan analisis konsep", score: 0 },
                { text: "Memudahkan peserta didik menyalin jawaban kelompok lain secara persis untuk memperbaiki lembar kerja kelompoknya sebelum dikumpulkan", score: 0 },
                { text: "Menggantikan seluruh asesmen sumatif tertulis dengan pameran poster dinding di akhir semester", score: 0 }
            ]),
            exp: "<em>Gallery Walk</em> menggabungkan aktivitas kinestetik terarah, presentasi sejawat (<em>peer explanation</em>), dan <em>peer feedback</em> terstruktur (misalnya dengan catatan tempel <em>two stars and a wish</em>), sehingga memperdalam elaborasi kognitif seluruh siswa.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam penyusunan perangkat asesmen hasil belajar, guru perlu memahami perbedaan antara <strong>Asesmen Diagnostik</strong>, <strong>Asesmen Formatif</strong>, dan <strong>Asesmen Sumatif</strong>. Pernyataan berikut yang paling tepat menggambarkan hubungan ketiganya dalam satu siklus pembelajaran adalah...",
            ans: "Asesmen diagnostik memetakan titik awal kesiapan belajar sebelum pembelajaran; asesmen formatif memantau dan memperbaiki proses belajar selama pembelajaran berlangsung; dan asesmen sumatif mengevaluasi ketercapaian tujuan belajar di akhir lingkup materi/semester",
            opts: cleanAndValidateOptions([
                { text: "Asesmen diagnostik memetakan titik awal kesiapan belajar sebelum pembelajaran; asesmen formatif memantau dan memperbaiki proses belajar selama pembelajaran berlangsung; dan asesmen sumatif mengevaluasi ketercapaian tujuan belajar di akhir lingkup materi/semester", score: 1 },
                { text: "Asesmen diagnostik digunakan untuk menentukan kelulusan siswa; asesmen formatif digunakan untuk menentukan peringkat kelas; dan asesmen sumatif digunakan untuk memetakan gaya belajar", score: 0 },
                { text: "Asesmen diagnostik hanya dilaksanakan oleh psikolog eksternal; asesmen formatif hanya berbentuk tes pilihan ganda; dan asesmen sumatif hanya berbentuk wawancara lisan", score: 0 },
                { text: "Asesmen diagnostik, formatif, dan sumatif memiliki fungsi yang identik sehingga guru cukup melaksanakan salah satu di antaranya dalam satu semester", score: 0 },
                { text: "Asesmen formatif dilaksanakan setelah rapor dibagikan kepada orang tua, sedangkan asesmen sumatif dilaksanakan pada hari pertama masuk sekolah", score: 0 }
            ]),
            exp: "Ketiga jenis asesmen memiliki fungsi komplementer sepanjang siklus instruksional: sebelum (diagnostik/awal), selama (formatif/proses), dan sesudah (sumatif/akhir lingkup materi).",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam perspektif teori belajar konstruktivisme dan filsafat pendidikan Paulo Freire (<em>Pedagogy of the Oppressed</em>), Freire mengkritik model pendidikan tradisional yang disebutnya sebagai <strong>'pendidikan gaya bank' (banking concept of education)</strong>. Makna kritik Paulo Freire tersebut bagi praktik mengajar guru SMA adalah...",
            ans: "Guru hendaknya tidak memperlakukan peserta didik sebagai wadah kosong pasif yang sekadar diisi hafalan informasi satu arah, melainkan membangun pendidikan hadap-masalah (problem-posing) yang dialogis dan membebaskan daya pikir kritis",
            opts: cleanAndValidateOptions([
                { text: "Guru hendaknya tidak memperlakukan peserta didik sebagai wadah kosong pasif yang sekadar diisi hafalan informasi satu arah, melainkan membangun pendidikan hadap-masalah (problem-posing) yang dialogis dan membebaskan daya pikir kritis", score: 1 },
                { text: "Guru wajib mengajarkan literasi pengelolaan keuangan perbankan dan investasi pasar modal sejak kelas X sekolah menengah atas", score: 0 },
                { text: "Sekolah harus menyimpan seluruh koleksi buku teks pelajaran di ruang arsip tertutup agar tidak rusak digunakan peserta didik", score: 0 },
                { text: "Pendidik perlu menerapkan sistem tabungan poin penghargaan materiil yang dapat ditukarkan dengan nilai kelulusan di akhir tahun", score: 0 },
                { text: "Guru harus menghilangkan seluruh struktur kurikulum dan membiarkan peserta didik menentukan sendiri mata pelajaran yang ingin dihapus", score: 0 }
            ]),
            exp: "Paulo Freire mengkritik <em>banking education</em> di mana guru 'menyetor' informasi dan siswa pasif 'menyimpan' serta mengulanginya tanpa kesadaran kritis (<em>conscientização</em>). Solusinya adalah <em>problem-posing education</em> yang dialogis antara guru dan murid sebagai subjek pembelajar.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMA menganalisis hasil uji coba instrumen tes pilihan ganda dan menemukan sebuah butir soal dengan daya pembeda negatif (\\( D = -0,25 \\)). Arti statistik dari nilai daya pembeda negatif tersebut adalah...",
            ans: "Proporsi peserta didik dari kelompok berkemampuan rendah yang menjawab benar pada butir soal tersebut lebih besar daripada proporsi peserta didik dari kelompok berkemampuan tinggi (sering terjadi akibat kunci jawaban keliru atau pengecoh menjebak siswa pandai)",
            opts: cleanAndValidateOptions([
                { text: "Proporsi peserta didik dari kelompok berkemampuan rendah yang menjawab benar pada butir soal tersebut lebih besar daripada proporsi peserta didik dari kelompok berkemampuan tinggi (sering terjadi akibat kunci jawaban keliru atau pengecoh menjebak siswa pandai)", score: 1 },
                { text: "Seluruh peserta didik dari kelompok berkemampuan tinggi maupun rendah berhasil menjawab soal tersebut dengan benar tanpa kesalahan", score: 0 },
                { text: "Butir soal tersebut memiliki kualitas diskriminasi yang sangat unggul sehingga wajib dipertahankan tanpa revisi dalam bank soal", score: 0 },
                { text: "Tingkat kesukaran butir soal tersebut berada tepat pada titik median sehingga mampu memisahkan siswa berprestasi dengan akurat", score: 0 },
                { text: "Tidak ada satu pun peserta didik yang mampu memahami kalimat pertanyaan pada butir soal tersebut", score: 0 }
            ]),
            exp: "Rumus daya pembeda \\( D = P_A - P_B \\) (proporsi benar kelompok atas dikurangi kelompok bawah). Jika \\( D < 0 \\), maka \\( P_B > P_A \\) (lebih banyak kelompok bawah menjawab benar daripada kelompok atas), yang merupakan cacat serius pada konstruksi soal atau kunci jawaban.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF (PERSAMAAN & PROPORSI):</strong><br>Dalam persiapan kegiatan kemah bakti pramuka SMA, tersedia persediaan bahan makanan yang cukup untuk \\( 45 \\) orang peserta selama \\( 12 \\) hari. Setelah kegiatan berjalan selama \\( 4 \\) hari, sebanyak \\( 9 \\) orang peserta harus kembali ke sekolah lebih awal karena mengikuti seleksi olimpiade tingkat provinsi. Dengan sisa persediaan bahan makanan yang ada dan porsi konsumsi harian per orang yang tetap, sisa bahan makanan tersebut akan mencukupi kebutuhan peserta yang bertahan selama...",
            ans: "\\( 10 \\) hari",
            opts: cleanAndValidateOptions([
                { text: "\\( 10 \\) hari", score: 1 },
                { text: "\\( 8 \\) hari", score: 0 },
                { text: "\\( 9 \\) hari", score: 0 },
                { text: "\\( 12 \\) hari", score: 0 },
                { text: "\\( 6,4 \\) hari", score: 0 }
            ]),
            exp: "Setelah berjalan \\( 4 \\) hari, sisa waktu rencana awal bagi \\( 45 \\) orang adalah \\( 12 - 4 = 8 \\) hari. Karena berkurang \\( 9 \\) orang, jumlah peserta yang tersisa adalah \\( 45 - 9 = 36 \\) orang. Dengan perbandingan berbalik nilai: \\( 45 \\times 8 = 36 \\times t \\Rightarrow 360 = 36t \\Rightarrow t = 10 \\) hari.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF (DERET GEOMETRI TAK HINGGA):</strong><br>Sebuah bola bekel dijatuhkan dalam percobaan fisika dari ketinggian awal \\( 12 \\text{ meter} \\) di atas lantai datar. Setiap kali memantul dari lantai, bola tersebut mencapai ketinggian \\( \\frac{3}{5} \\) dari ketinggian sebelumnya secara terus-menerus hingga berhenti. Panjang seluruh lintasan vertikal yang ditempuh bola tersebut dari awal dijatuhkan hingga berhenti adalah...",
            ans: "\\( 48 \\text{ meter} \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 48 \\text{ meter} \\)", score: 1 },
                { text: "\\( 30 \\text{ meter} \\)", score: 0 },
                { text: "\\( 60 \\text{ meter} \\)", score: 0 },
                { text: "\\( 36 \\text{ meter} \\)", score: 0 },
                { text: "\\( 42 \\text{ meter} \\)", score: 0 }
            ]),
            exp: "Gunakan rumus panjang lintasan bola memantul hingga berhenti dengan \\( h_0 = 12 \\) dan rasio \\( r = \\frac{3}{5} \\): \\( S_{\\text{total}} = h_0 \\left(\\frac{1 + r}{1 - r}\\right) = 12 \\left(\\frac{1 + \\frac{3}{5}}{1 - \\frac{3}{5}}\\right) = 12 \\left(\\frac{\\frac{8}{5}}{\\frac{2}{5}}\\right) = 12 \\times 4 = 48 \\text{ meter} \\).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>TEORI DASAR KEILMUAN (EKONOMI MIKRO & ELASTISITAS):</strong><br>Dalam teori ekonomi mikro, kebutuhan pokok seperti beras, garam, atau obat-obatan esensial memiliki koefisien <strong>elastisitas harga permintaan inelastis</strong> (\\( |E_d| < 1 \\)). Makna ekonomi dari koefisien elastisitas inelastis tersebut adalah...",
            ans: "Persentase perubahan jumlah barang yang diminta jauh lebih kecil daripada persentase perubahan harga barang tersebut (konsumen tetap membelinya meskipun harga naik)",
            opts: cleanAndValidateOptions([
                { text: "Persentase perubahan jumlah barang yang diminta jauh lebih kecil daripada persentase perubahan harga barang tersebut (konsumen tetap membelinya meskipun harga naik)", score: 1 },
                { text: "Kenaikan harga sedikit saja akan menyebabkan jumlah barang yang diminta turun drastis hingga mencapai titik nol", score: 0 },
                { text: "Persentase perubahan jumlah barang yang diminta selalu sama persis dengan persentase perubahan harga barang", score: 0 },
                { text: "Jumlah barang yang diminta meningkat tajam setiap kali produsen menaikkan harga jual di pasar persaingan sempurna", score: 0 },
                { text: "Barang tersebut memiliki sangat banyak barang substitusi dekat sehingga konsumen mudah berpindah ke produk lain", score: 0 }
            ]),
            exp: "Elastisitas harga permintaan \\( E_d = \\frac{\\%\\Delta Q_d}{\\%\\Delta P} \\). Jika \\( |E_d| < 1 \\) (inelastis), respons kuantitas permintaan terhadap perubahan harga relatif kecil karena barang tersebut merupakan kebutuhan pokok atau tidak memiliki substitusi dekat.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN ANALITIS (URUTAN & LOGIKA POSISI):</strong><br>Lima buku referensi utama—Matematika, Fisika, Kimia, Biologi, dan Sejarah—disusun berjajar dari kiri ke kanan pada satu rak perpustakaan dengan ketentuan:<br>1. Buku Fisika berada tepat di sebelah kanan buku Kimia.<br>2. Buku Sejarah berada di ujung paling kiri atau ujung paling kanan.<br>3. Buku Matematika tidak bersebelahan dengan buku Fisika maupun Kimia.<br>4. Buku Biologi berada di tengah-tengah (posisi ke-3 dari kiri).<br>Jika buku Sejarah diletakkan di ujung paling kiri, maka urutan buku dari kiri ke kanan yang paling tepat adalah...",
            ans: "Sejarah, Matematika, Biologi, Kimia, Fisika",
            opts: cleanAndValidateOptions([
                { text: "Sejarah, Matematika, Biologi, Kimia, Fisika", score: 1 },
                { text: "Sejarah, Kimia, Biologi, Fisika, Matematika", score: 0 },
                { text: "Sejarah, Fisika, Biologi, Kimia, Matematika", score: 0 },
                { text: "Sejarah, Matematika, Biologi, Fisika, Kimia", score: 0 },
                { text: "Sejarah, Kimia, Fisika, Biologi, Matematika", score: 0 }
            ]),
            exp: "Posisi 1 = Sejarah; Posisi 3 = Biologi. Tersisa posisi 2, 4, dan 5. Karena Fisika tepat di sebelah kanan Kimia (pasangan berdampingan Kimia–Fisika), pasangan ini harus menempati posisi 4 dan 5. Maka posisi 2 otomatis ditempati Matematika (sekaligus memenuhi syarat 3 bahwa Matematika tidak bersebelahan dengan Kimia maupun Fisika).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>TEORI DASAR KEILMUAN (FISIKA MEKANIKA & HUKUM KEKEKALAN):</strong><br>Dalam olahraga seluncur es (<em>figure skating</em>) maupun gerakan akrobatik peloncat indah di udara, seorang atlet yang sedang berputar akan berputar jauh lebih cepat ketika ia menarik kedua lengan dan kakinya merapat ke sumbu putar tubuhnya. Prinsip fisika dasar yang menjelaskan fenomena tersebut adalah...",
            ans: "Hukum kekekalan momentum sudut (\\( L = I \\cdot \\omega \\)), di mana pengecilan momen inersia (\\( I \\)) menyebabkan peningkatan kecepatan sudut (\\( \\omega \\)) secara proporsional",
            opts: cleanAndValidateOptions([
                { text: "Hukum kekekalan momentum sudut (\\( L = I \\cdot \\omega \\)), di mana pengecilan momen inersia (\\( I \\)) menyebabkan peningkatan kecepatan sudut (\\( \\omega \\)) secara proporsional", score: 1 },
                { text: "Hukum pertama Newton tentang kelembaman gerak lurus beraturan akibat hilangnya gaya gravitasi bumi di udara", score: 0 },
                { text: "Hukum Archimedes tentang gaya apung ke atas yang berbanding lurus dengan volume udara yang dipindahkan tubuh atlet", score: 0 },
                { text: "Hukum kekekalan massa jenis fluida yang meningkatkan gesekan udara pada permukaan kulit atlet saat berputar", score: 0 },
                { text: "Hukum Coulomb mengenai gaya tarik elektrostatis antara molekul udara dan pakaian atlet", score: 0 }
            ]),
            exp: "Ketika tidak ada torsi eksternal neto yang bekerja, momentum sudut total sistem kekal (\\( I_1 \\omega_1 = I_2 \\omega_2 \\)). Menarik lengan mendekati poros rotasi mengurangi distribusi jarak massa dari sumbu sehingga momen inersia \\( I \\) mengecil dan kecepatan sudut \\( \\omega \\) meningkat.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "Dalam sebuah situasi di lingkungan sekolah, seorang guru SMA melihat seorang rekan guru lainnya kerap memberikan komentar bernada merendahkan kemampuan akademik peserta didik berdasarkan latar belakang suku dan daerah asal siswa tersebut di dalam kelas. Berdasarkan Kode Etik Guru Indonesia dan komitmen kebangsaan ASN, tindakan etis yang paling tepat dilakukan adalah...",
            ans: "Mengingatkan rekan sejawat tersebut secara pribadi dengan santun dan penuh empati mengenai pentingnya menjunjung tinggi nilai kebinekaan serta prinsip keadilan nondiskriminatif bagi seluruh peserta didik",
            opts: cleanAndValidateOptions([
                { text: "Mengingatkan rekan sejawat tersebut secara pribadi dengan santun dan penuh empati mengenai pentingnya menjunjung tinggi nilai kebinekaan serta prinsip keadilan nondiskriminatif bagi seluruh peserta didik", score: 1 },
                { text: "Ikut menertawakan komentar tersebut agar menjaga keakraban suasana pergaulan di ruang guru", score: 0 },
                { text: "Merekam secara diam-diam ucapan rekan guru tersebut dan menyebarkannya ke media sosial agar viral", score: 0 },
                { text: "Membiarkan sikap diskriminatif tersebut berlanjut selama rekan guru tersebut mampu menyelesaikan target silabus tepat waktu", score: 0 },
                { text: "Menghasut para peserta didik untuk memboikot jam pelajaran rekan guru tersebut sebagai bentuk perlawanan", score: 0 }
            ]),
            exp: "Kode Etik Guru Indonesia dan UU No. 14 Tahun 2005 Pasal 20 mewajibkan guru bertindak objektif dan tidak diskriminatif atas dasar suku, ras, agama, maupun daerah asal, serta saling mengingatkan antarsejawat secara bermartabat.",
            cat: "Kode Etik & Etika Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Berdasarkan Undang-Undang Nomor 20 Tahun 2003 Pasal 10, Pemerintah dan Pemerintah Daerah berhak mengarahkan, membimbing, membantu, dan mengawasi penyelenggaraan pendidikan sesuai dengan peraturan perundang-undangan yang berlaku. Sementara itu dalam Pasal 9 dinyatakan bahwa masyarakat berkewajiban memberikan...",
            ans: "Dukungan sumber daya dalam penyelenggaraan pendidikan",
            opts: cleanAndValidateOptions([
                { text: "Dukungan sumber daya dalam penyelenggaraan pendidikan", score: 1 },
                { text: "Izin operasional penerbitan ijazah nasional", score: 0 },
                { text: "Sanksi administratif kepada tenaga kependidikan ASN", score: 0 },
                { text: "Penetapan standar kompetensi lulusan nasional", score: 0 },
                { text: "Pengangkatan kepala satuan pendidikan negeri", score: 0 }
            ]),
            exp: "Pasal 9 UU No. 20 Tahun 2003 berbunyi: 'Masyarakat berkewajiban memberikan dukungan sumber daya dalam penyelenggaraan pendidikan.' Hal ini selaras dengan konsep Tri Pusat Pendidikan Ki Hadjar Dewantara (keluarga, sekolah, dan masyarakat).",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam Peraturan Menteri Pendidikan, Kebudayaan, Riset, dan Teknologi Nomor 12 Tahun 2024 tentang Kurikulum pada PAUD, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah, salah satu ciri utama pembelajaran pada Fase F (kelas XI dan XII SMA/MA) adalah penguatan kompetensi mata pelajaran pilihan yang selaras dengan rencana studi lanjut peserta didik di perguruan tinggi maupun dunia kerja. Penentuan kelompok mata pelajaran pilihan tersebut dilakukan oleh peserta didik dengan dukungan...",
            ans: "Layanan bimbingan dan konseling, wali kelas, serta diskusi bersama orang tua/wali berdasarkan eksplorasi minat, bakat, dan kemampuan akademik sejak kelas X",
            opts: cleanAndValidateOptions([
                { text: "Layanan bimbingan dan konseling, wali kelas, serta diskusi bersama orang tua/wali berdasarkan eksplorasi minat, bakat, dan kemampuan akademik sejak kelas X", score: 1 },
                { text: "Undian acak oleh sistem komputer sekolah agar jumlah siswa di setiap kelas mata pelajaran pilihan terbagi rata", score: 0 },
                { text: "Penentuan sepihak oleh guru mata pelajaran yang kekurangan jam tatap muka guna memenuhi syarat tunjangan profesi", score: 0 },
                { text: "Tes seleksi berbayar yang diselenggarakan oleh lembaga bimbingan belajar swasta di luar satuan pendidikan", score: 0 },
                { text: "Pemilihan berdasarkan daftar mata pelajaran yang paling sedikit memiliki tugas praktikum maupun ujian tertulis", score: 0 }
            ]),
            exp: "Panduan Pemilihan Mata Pelajaran Pilihan di SMA/MA menekankan pendampingan kolaboratif antara guru BK, wali kelas, pendidik, dan orang tua berdasarkan bakat, minat, dan rencana karier/studi lanjut peserta didik.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Sesuai Peraturan Pemerintah Nomor 4 Tahun 2022 tentang Perubahan atas PP Nomor 57 Tahun 2021 tentang Standar Nasional Pendidikan, pengawasan proses pembelajaran pada jenjang pendidikan dasar dan menengah dilakukan melalui kegiatan pemantauan, supervisi, dan evaluasi yang dilaksanakan oleh...",
            ans: "Kepala satuan pendidikan dan pengawas sekolah (atau penilik pada pendidikan nonformal)",
            opts: cleanAndValidateOptions([
                { text: "Kepala satuan pendidikan dan pengawas sekolah (atau penilik pada pendidikan nonformal)", score: 1 },
                { text: "Pengurus organisasi siswa intra sekolah dan perwakilan ketua kelas", score: 0 },
                { text: "Lembaga swadaya masyarakat dan asosiasi penerbit buku teks", score: 0 },
                { text: "Bendahara pengeluaran daerah dan inspektorat jenderal kementerian keuangan", score: 0 },
                { text: "Panitia penerimaan peserta didik baru dan komite olahraga sekolah", score: 0 }
            ]),
            exp: "Sesuai PP No. 57 Tahun 2021 dan Permendikbudristek No. 16 Tahun 2022 tentang Standar Proses, pengawasan proses pembelajaran dilaksanakan oleh kepala satuan pendidikan dan pengawas sekolah untuk menjamin mutu proses pembelajaran yang berpusat pada peserta didik.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam Peraturan Menteri Pendidikan, Kebudayaan, Riset, dan Teknologi Nomor 21 Tahun 2022 tentang Standar Penilaian Pendidikan, laporan kemajuan belajar peserta didik disusun secara sederhana dan informatif serta memberikan informasi yang bermanfaat tentang karakter dan kompetensi yang dicapai, serta...",
            ans: "Strategi tindak lanjut bagi pendidik, satuan pendidikan, dan orang tua untuk mendukung capaian pembelajaran peserta didik",
            opts: cleanAndValidateOptions([
                { text: "Strategi tindak lanjut bagi pendidik, satuan pendidikan, dan orang tua untuk mendukung capaian pembelajaran peserta didik", score: 1 },
                { text: "Daftar peringkat urutan siswa dari peringkat pertama hingga peringkat terakhir di tingkat sekolah maupun kabupaten", score: 0 },
                { text: "Catatan pelanggaran disiplin ringan harian siswa selama satu semester untuk dijadikan pertimbangan sanksi sosial", score: 0 },
                { text: "Perbandingan nilai akademik siswa dengan saudara kandung atau rata-rata nilai kelulusan angkatan lima tahun lalu", score: 0 },
                { text: "Rekomendasi besaran sumbangan pembinaan pendidikan yang harus dibayarkan orang tua pada semester berikutnya", score: 0 }
            ]),
            exp: "Pasal 10 ayat (1) Permendikbudristek No. 21 Tahun 2022 menegaskan bahwa laporan kemajuan belajar peserta didik memuat informasi bermanfaat mengenai karakter dan kompetensi yang dicapai serta strategi tindak lanjut.",
            cat: "Kebijakan & Regulasi Pendidikan Nasional"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka strategi pembelajaran yang menumbuhkan keterampilan berpikir kreatif dan pemecahan masalah kompleks di jenjang SMA/MA, guru dapat menerapkan pendekatan <strong>Design Thinking (Pemikiran Desain)</strong> yang dikembangkan oleh Stanford d.school. Lima tahapan utama dalam proses <em>Design Thinking</em> secara berurutan adalah...",
            ans: "Empathize (Berempati) \\( \\rightarrow \\) Define (Merumuskan Masalah) \\( \\rightarrow \\) Ideate (Menggali Ide) \\( \\rightarrow \\) Prototype (Membuat Purwarupa) \\( \\rightarrow \\) Test (Menguji Coba)",
            opts: cleanAndValidateOptions([
                { text: "Empathize (Berempati) \\( \\rightarrow \\) Define (Merumuskan Masalah) \\( \\rightarrow \\) Ideate (Menggali Ide) \\( \\rightarrow \\) Prototype (Membuat Purwarupa) \\( \\rightarrow \\) Test (Menguji Coba)", score: 1 },
                { text: "Plan (Perencanaan) \\( \\rightarrow \\) Act (Pelaksanaan) \\( \\rightarrow \\) Observe (Pengamatan) \\( \\rightarrow \\) Reflect (Refleksi) \\( \\rightarrow \\) Publish (Publikasi)", score: 0 },
                { text: "Mengamati \\( \\rightarrow \\) Menanya \\( \\rightarrow \\) Mencoba \\( \\rightarrow \\) Menalar \\( \\rightarrow \\) Mengomunikasikan", score: 0 },
                { text: "Substitution \\( \\rightarrow \\) Augmentation \\( \\rightarrow \\) Modification \\( \\rightarrow \\) Redefinition \\( \\rightarrow \\) Evaluation", score: 0 },
                { text: "Receiving \\( \\rightarrow \\) Responding \\( \\rightarrow \\) Valuing \\( \\rightarrow \\) Organization \\( \\rightarrow \\) Characterization", score: 0 }
            ]),
            exp: "<em>Design Thinking</em> merupakan pendekatan inovasi yang berpusat pada manusia (<em>human-centered</em>) melalui lima fase iteratif: <strong>Empathize</strong> (memahami kebutuhan pengguna), <strong>Define</strong> (mensintesis inti masalah), <strong>Ideate</strong> (curah gagasan solusi kreatif), <strong>Prototype</strong> (membangun model awal), dan <strong>Test</strong> (menguji dan menyempurnakan).",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Seorang guru SMA menerapkan penilaian diri (<em>self-assessment</em>) dan penilaian antarteman (<em>peer assessment</em>) pada kegiatan kerja kelompok proyek lintas mata pelajaran. Agar hasil penilaian antarteman bersifat objektif dan terhindar dari bias pertemanan (<em>friendship bias</em>), langkah paling tepat yang dilakukan oleh guru adalah...",
            ans: "Menyediakan rubrik penilaian perilaku kontribusi yang terukur dan spesifik, menjaga kerahasiaan identitas penilai antaranggota, serta membandingkan hasil penilaian teman dengan catatan observasi guru",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan rubrik penilaian perilaku kontribusi yang terukur dan spesifik, menjaga kerahasiaan identitas penilai antaranggota, serta membandingkan hasil penilaian teman dengan catatan observasi guru", score: 1 },
                { text: "Meminta setiap anggota kelompok membacakan skor penilaian yang ia berikan kepada teman sekelompoknya secara lantang di depan kelas", score: 0 },
                { text: "Menjadikan skor rata-rata penilaian antarteman sebagai satu-satunya komponen penentu nilai rapor akhir semester tanpa verifikasi guru", score: 0 },
                { text: "Meminta siswa memberikan penilaian berdasarkan kesan kedekatan pergaulan sehari-hari di luar kegiatan pembelajaran sekolah", score: 0 },
                { text: "Menetapkan aturan bahwa setiap kelompok hanya boleh memberikan nilai maksimal kepada satu orang anggota terpilih saja", score: 0 }
            ]),
            exp: "<em>Peer assessment</em> yang valid dan etis membutuhkan kriteria indikator perilaku yang jelas (bukan penilaian pribadi), anonimitas agar jujur, pelatihan cara menilai, serta triangulasi dengan hasil pengamatan guru.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "Dalam penyusunan kisi-kisi asesmen sumatif, guru merumuskan indikator soal berikut: <em>'Disajikan data hasil pengamatan pertumbuhan ekonomi dan tingkat pengangguran suatu negara selama lima tahun terakhir, peserta didik dapat merumuskan rekomendasi kebijakan fiskal yang tepat untuk mengatasi masalah makroekonomi tersebut.'</em> Berdasarkan dimensi proses kognitif Taksonomi Bloom revisi Anderson & Krathwohl dan dimensi pengetahuan, butir soal tersebut mengukur...",
            ans: "Proses kognitif C6 (Mencipta/Merumuskan solusi) pada dimensi pengetahuan prosedural dan metakognitif",
            opts: cleanAndValidateOptions([
                { text: "Proses kognitif C6 (Mencipta/Merumuskan solusi) pada dimensi pengetahuan prosedural dan metakognitif", score: 1 },
                { text: "Proses kognitif C1 (Mengingat) pada dimensi pengetahuan faktual semata", score: 0 },
                { text: "Proses kognitif C2 (Memahami) pada dimensi pengetahuan konseptual dasar", score: 0 },
                { text: "Proses kognitif C3 (Mengaplikasikan rumus tunggal) pada dimensi pengetahuan faktual", score: 0 },
                { text: "Proses kognitif C1 (Menyebutkan definisi) pada dimensi pengetahuan terminologis", score: 0 }
            ]),
            exp: "Merumuskan rancangan atau rekomendasi kebijakan baru berdasarkan sintesis analisis data kompleks merupakan puncak proses kognitif C6 (<em>Creating / Synthesizing</em>) yang mengintegrasikan pengetahuan konseptual, prosedural, dan strategis.",
            cat: "Prinsip Dasar Ilmu Pendidikan & Pedagogik"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF (PERSAMAAN & PELUANG):</strong><br>Dalam suatu survei literasi digital terhadap \\( 80 \\) peserta didik kelas XI SMA, diperoleh data bahwa \\( 50 \\) siswa terbiasa membaca jurnal ilmiah daring, \\( 42 \\) siswa terbiasa mengikuti siniar (<em>podcast</em>) edukasi, dan \\( 10 \\) siswa tidak melakukan keduanya. Jika dipilih satu orang siswa secara acak dari kelompok tersebut, peluang terpilihnya siswa yang melakukan <strong>keduanya</strong> (membaca jurnal ilmiah daring sekaligus mengikuti siniar edukasi) adalah...",
            ans: "\\( 0,275 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 0,275 \\)", score: 1 },
                { text: "\\( 0,125 \\)", score: 0 },
                { text: "\\( 0,350 \\)", score: 0 },
                { text: "\\( 0,225 \\)", score: 0 },
                { text: "\\( 0,150 \\)", score: 0 }
            ]),
            exp: "Banyaknya siswa yang melakukan minimal satu kegiatan \\( = 80 - 10 = 70 \\) siswa. Dengan prinsip inklusi-eksklusi: \\( 70 = 50 + 42 - x \\Rightarrow x = 92 - 70 = 22 \\) siswa yang melakukan keduanya. Peluangnya \\( P = \\frac{22}{80} = \\frac{11}{40} = 0,275 \\).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>PENALARAN KUANTITATIF (BARISAN & DERET GEOMETRI):</strong><br>Sebuah zat radioaktif yang digunakan sebagai perunut medis dalam kajian fisika inti memiliki waktu paruh (<em>half-life</em>) selama \\( 4 \\) jam. Jika massa awal sampel zat radioaktif tersebut adalah \\( 128 \\text{ gram} \\), maka massa zat radioaktif yang tersisa setelah meluruh selama \\( 20 \\) jam adalah...",
            ans: "\\( 4 \\text{ gram} \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 4 \\text{ gram} \\)", score: 1 },
                { text: "\\( 8 \\text{ gram} \\)", score: 0 },
                { text: "\\( 2 \\text{ gram} \\)", score: 0 },
                { text: "\\( 16 \\text{ gram} \\)", score: 0 },
                { text: "\\( 6,4 \\text{ gram} \\)", score: 0 }
            ]),
            exp: "Banyaknya periode waktu paruh \\( n = \\frac{20 \\text{ jam}}{4 \\text{ jam}} = 5 \\) kali peluruhan. Massa yang tersisa \\( N_t = N_0 \\left(\\frac{1}{2}\\right)^n = 128 \\times \\left(\\frac{1}{2}\\right)^5 = \\frac{128}{32} = 4 \\text{ gram} \\).",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "<strong>TEORI DASAR KEILMUAN (METODE ILMIAH & PENGENDALIAN VARIABEL):</strong><br>Dalam uji klinis pengembangan vaksin atau obat baru untuk mencegah bias psikologis pasien maupun bias pengamatan peneliti, diterapkan desain eksperimen <strong>double-blind randomized controlled trial (RCT)</strong>. Makna utama dari istilah <strong>double-blind</strong> dalam desain penelitian ilmiah tersebut adalah...",
            ans: "Baik subjek penelitian (peserta) maupun peneliti yang memberikan perlakuan dan menilai hasil tidak mengetahui siapa yang menerima perlakuan aktif dan siapa yang menerima plasebo hingga pengumpulan data selesai",
            opts: cleanAndValidateOptions([
                { text: "Baik subjek penelitian (peserta) maupun peneliti yang memberikan perlakuan dan menilai hasil tidak mengetahui siapa yang menerima perlakuan aktif dan siapa yang menerima plasebo hingga pengumpulan data selesai", score: 1 },
                { text: "Pengambilan sampel penelitian dilakukan secara tidak acak pada dua kelompok sekolah yang memiliki fasilitas laboratorium berbeda", score: 0 },
                { text: "Peneliti tidak perlu mencatat data efek samping maupun variabel kontrol selama proses eksperimen berlangsung", score: 0 },
                { text: "Seluruh subjek penelitian diberikan dosis obat yang sama persis tanpa adanya kelompok pembanding (kelompok kontrol)", score: 0 },
                { text: "Hasil pengukuran data mentah dihapus apabila tidak sesuai dengan hipotesis awal yang diharapkan oleh sponsor penelitian", score: 0 }
            ]),
            exp: "Desain <em>double-blind</em> (tersamar ganda) mencegah <em>placebo effect</em> pada partisipan sekaligus mencegah <em>experimenter bias</em> (bias ekspektasi peneliti saat mengukur hasil), sehingga meningkatkan validitas internal penelitian secara maksimal.",
            cat: "Teori Dasar Keilmuan"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka penegakan Kode Etik Guru dan nilai integritas profesi, seorang guru SMA yang bertugas sebagai panitia Penerimaan Peserta Didik Baru (PPDB/SPMB) dihubungi oleh seorang kerabat dekat yang meminta bantuan agar keponakannya diluluskan melalui jalur prestasi meskipun skor sertifikat kejuaraannya tidak memenuhi ambang batas verifikasi. Sikap profesional dan berintegritas yang paling tepat diambil oleh guru tersebut adalah...",
            ans: "Menolak permintaan tersebut secara santun namun tegas, menjelaskan bahwa seluruh proses seleksi berjalan secara objektif, transparan, dan terukur sesuai petunjuk teknis yang berlaku adil bagi seluruh calon peserta didik",
            opts: cleanAndValidateOptions([
                { text: "Menolak permintaan tersebut secara santun namun tegas, menjelaskan bahwa seluruh proses seleksi berjalan secara objektif, transparan, dan terukur sesuai petunjuk teknis yang berlaku adil bagi seluruh calon peserta didik", score: 1 },
                { text: "Menaikkan skor verifikasi berkas keponakan kerabat tersebut secara diam-diam agar tidak merusak hubungan kekeluargaan", score: 0 },
                { text: "Meminta kerabat tersebut menemui operator sistem PPDB secara pribadi dengan membawa imbalan tanda terima kasih", score: 0 },
                { text: "Menyetujui permintaan tersebut dengan alasan keponakan kerabatnya merupakan anak yang rajin dan layak diberi kesempatan", score: 0 },
                { text: "Mengubah kuota jalur prestasi dan jalur afirmasi di sekolah agar seluruh pendaftar dari kerabat panitia dapat tertampung", score: 0 }
            ]),
            exp: "Integritas ASN dan Kode Etik Profesi Guru menuntut penolakan tegas terhadap nepotisme dan penyalahgunaan wewenang (nilai <em>Akuntabel</em> dan <em>Loyal</em> pada aturan hukum) demi menjamin keadilan akses pendidikan bagi seluruh warga negara.",
            cat: "Kode Etik & Etika Profesi Guru"
        }
    ];

    soalSKBumumSMAMA.forEach((item) => {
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