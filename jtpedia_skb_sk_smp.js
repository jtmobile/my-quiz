function LoadSoalB(){

        //teori belajar & perkembangan peserta didik (Piaget, Vygotsky, Bruner, Ausubel, Skinner, Bandura, Maslow, Erikson, Kohlberg, Kolb), perencanaan pembelajaran (Taksonomi Bloom revisi, ABCD, UbD, Constructive Alignment, Gagne)

        const soalPKhususA = [
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI PIAGET):</strong><br>Pada pembelajaran IPA kelas VII tentang konsep massa jenis zat (\\( \\rho = \\frac{m}{V} \\)), Pak Arman mendapati sebagian besar siswa kesulitan memahami mengapa kapal baja yang sangat berat dapat mengapung, sementara jarum baja kecil tenggelam. Siswa masih terpaku pada satu variabel tunggal (berat benda) dan belum mampu mengoordinasikan dua variabel sekaligus secara proporsional. Berdasarkan tahapan perkembangan kognitif Jean Piaget, transisi fase yang sedang dialami siswa SMP tersebut dan intervensi paling tepat adalah...",
                ans: "Siswa berada pada masa transisi dari tahap operasional konkret menuju operasional formal; guru perlu menyajikan demonstrasi perbandingan rasio massa dan volume secara bertahap sebelum masuk ke manipulasi persamaan aljabar abstrak.",
                opts: cleanAndValidateOptions([
                    { text: "Siswa berada pada masa transisi dari tahap operasional konkret menuju operasional formal; guru perlu menyajikan demonstrasi perbandingan rasio massa dan volume secara bertahap sebelum masuk ke manipulasi persamaan aljabar abstrak.", score: 1 },
                    { text: "Siswa masih berada pada tahap praoperasional dengan sifat egosentris tinggi; guru harus mewajibkan siswa menghafal rumus massa jenis beserta satuan internasionalnya terlebih dahulu.", score: 0 },
                    { text: "Siswa telah sepenuhnya menguasai tahap operasional formal penuh; guru sebaiknya langsung memberikan soal-soal penalaran deduktif kompleks tanpa menggunakan alat peraga laboratorium.", score: 0 },
                    { text: "Siswa mengalami hambatan pada skema sensorimotorik; guru perlu melatih koordinasi gerak motorik halus siswa melalui kegiatan menimbang benda secara berulang tanpa diskusi konsep.", score: 0 },
                    { text: "Siswa mengalami ekuilibrasi permanen pada struktur kognitif lama; guru harus memberikan hukuman akademik agar siswa meninggalkan konsepsi awal mereka tentang berat benda.", score: 0 }
                ]),
                exp: "Anak usia SMP (12–15 tahun) berada pada masa transisi menuju tahap <strong>operasional formal</strong> Piaget (kemampuan berpikir abstrak, hipotetis-deduktif, dan penalaran proporsional). Karena belum semua siswa matang secara formal, jembatan benda konkret/demonstrasi rasio (\\( \\rho = m/V \\)) diperlukan untuk memicu <em>disekuilibrasi</em> positif menuju asimilasi dan akomodasi konsep baru.",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Piaget)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI VYGOTSKY):</strong><br>Bu Lestari mengajar materi Sistem Persamaan Linear Dua Variabel (SPLDV) di kelas VIII. Saat memberikan soal pemecahan masalah kontekstual, Raka tidak mampu menyelesaikannya secara mandiri, namun ia berhasil menemukan solusi tepat setelah Bu Lestari memberikan pertanyaan pemantik terstruktur serta memasangkannya dengan teman sebaya yang lebih mahir. Perhatikan ilustrasi zona perkembangan belajar berikut:<div style='margin: 12px 0; text-align: center;'><svg width='320' height='120' viewBox='0 0 320 120' xmlns='http://www.w3.org/2000/svg'><ellipse cx='160' cy='60' rx='145' ry='52' fill='#FEF2F2' stroke='#DC2626' stroke-width='2' stroke-dasharray='4'/><text x='160' y='22' fill='#991B1B' font-size='9' font-weight='bold' text-anchor='middle'>Belum Dapat Dicapai (Meski Dibantu)</text><ellipse cx='160' cy='66' rx='102' ry='36' fill='#FEF3C7' stroke='#D97706' stroke-width='2'/><text x='160' y='44' fill='#92400E' font-size='9' font-weight='bold' text-anchor='middle'>Zone of Proximal Development (ZPD)</text><ellipse cx='160' cy='74' rx='56' ry='19' fill='#DCFCE7' stroke='#16A34A' stroke-width='2'/><text x='160' y='78' fill='#166534' font-size='9' font-weight='bold' text-anchor='middle'>Kemandirian Aktual</text></svg></div>Tindakan lanjutan yang paling sesuai dengan prinsip <em>scaffolding</em> Lev Vygotsky adalah...",
                ans: "Mengurangi bantuan dan petunjuk secara bertahap (fading) seiring meningkatnya kompetensi Raka hingga ia mampu menyelesaikan soal serupa secara mandiri.",
                opts: cleanAndValidateOptions([
                    { text: "Mengurangi bantuan dan petunjuk secara bertahap (fading) seiring meningkatnya kompetensi Raka hingga ia mampu menyelesaikan soal serupa secara mandiri.", score: 1 },
                    { text: "Terus mendampingi Raka dan memberikan langkah penyelesaian lengkap pada setiap latihan soal agar Raka tidak mengalami frustrasi akademik.", score: 0 },
                    { text: "Memindahkan Raka ke kelompok siswa dengan kemampuan setara tanpa intervensi guru agar terjadi penemuan mandiri murni secara individual.", score: 0 },
                    { text: "Memberikan soal dengan tingkat kesulitan jauh di luar ZPD Raka agar daya juang kognitifnya terpacu secara maksimal.", score: 0 },
                    { text: "Menjadikan teman sebaya Raka sebagai tutor tetap yang mengerjakan sebagian besar tugas kelompok atas nama Raka.", score: 0 }
                ]),
                exp: "Dalam teori sosiokultural <strong>Lev Vygotsky</strong>, interaksi dengan <em>More Knowledgeable Other</em> (MKO) di dalam <strong>Zone of Proximal Development (ZPD)</strong> didukung melalui <em>scaffolding</em>. Ciri utama scaffolding yang efektif adalah bersifat sementara dan dikurangi secara bertahap (<em>fading</em>) seiring beralihnya tanggung jawab belajar kepada siswa.",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Vygotsky)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI BRUNER):</strong><br>Dalam pembelajaran Matematika kelas IX tentang luas permukaan tabung, Pak Dimas merancang tiga tahapan aktivitas berurutan: (1) siswa membongkar kaleng bekas berbentuk tabung menjadi jaring-jaring dua lingkaran dan satu persegi panjang; (2) siswa menggambar sketsa jaring-jaring tabung beserta dimensi jari-jari \\( r \\) dan tinggi \\( t \\) pada kertas berpetak; dan (3) siswa menurunkan rumus simbolik \\( L = 2\\pi r(r + t) \\). Urutan representasi kognitif menurut Jerome Bruner yang diterapkan Pak Dimas adalah...",
                ans: "Enaktif → Ikonik → Simbolik",
                opts: cleanAndValidateOptions([
                    { text: "Enaktif → Ikonik → Simbolik", score: 1 },
                    { text: "Ikonik → Enaktif → Simbolik", score: 0 },
                    { text: "Simbolik → Ikonik → Enaktif", score: 0 },
                    { text: "Enaktif → Simbolik → Ikonik", score: 0 },
                    { text: "Simbolik → Enaktif → Ikonik", score: 0 }
                ]),
                exp: "Menurut <strong>Jerome Bruner</strong>, representasi pengetahuan berkembang melalui tiga mode bertahap: <strong>Enaktif</strong> (manipulasi objek nyata/tindakan fisik), <strong>Ikonik</strong> (visualisasi gambar/diagram sketsa), dan <strong>Simbolik</strong> (penggunaan notasi abstrak, bahasa, dan rumus matematis seperti \\( L = 2\\pi r(r + t) \\)).",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Bruner)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI AUSUBEL):</strong><br>Sebelum memulai pembelajaran IPS kelas VIII mengenai dinamika interaksi sosial dan lembaga sosial, Bu Nadya menyajikan peta konsep besar yang menghubungkan materi tersebut dengan pengetahuan prasyarat yang telah dipelajari siswa di kelas VII tentang kebutuhan manusia dan norma masyarakat. Bu Nadya juga memberikan ilustrasi umum tentang fungsi aturan dalam kehidupan sehari-hari. Strategi pembelajaran berdasarkan teori David Ausubel yang diterapkan Bu Nadya disebut...",
                ans: "Advance Organizer untuk memfasilitasi pembelajaran bermakna (meaningful learning) melalui proses subsumsi konsep baru ke dalam struktur kognitif yang sudah ada.",
                opts: cleanAndValidateOptions([
                    { text: "Advance Organizer untuk memfasilitasi pembelajaran bermakna (meaningful learning) melalui proses subsumsi konsep baru ke dalam struktur kognitif yang sudah ada.", score: 1 },
                    { text: "Discovery Learning murni agar siswa menemukan sendiri seluruh definisi lembaga sosial tanpa pengarahan konseptual awal dari guru.", score: 0 },
                    { text: "Rote Learning (belajar hafalan) dengan mengaitkan stimulus-respons verbal secara berulang hingga siswa hafal seluruh jenis norma.", score: 0 },
                    { text: "Shaping operan dengan memberikan penguatan positif segera setelah siswa mampu menyebutkan pengertian interaksi sosial.", score: 0 },
                    { text: "Vicarious Reinforcement melalui pengamatan model perilaku tokoh masyarakat dalam tayangan video dokumenter.", score: 0 }
                ]),
                exp: "<strong>David Ausubel</strong> menekankan <em>Meaningful Learning</em> (pembelajaran bermakna), yaitu mengaitkan informasi baru dengan konsep relevan yang telah ada dalam struktur kognitif siswa (<em>subsumers</em>). Alat jembatan yang disajikan pada awal pembelajaran berupa kerangka konseptual tingkat abstraksi lebih tinggi disebut <strong>Advance Organizer</strong>.",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Ausubel)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI SKINNER):</strong><br>Di kelas VII-C, beberapa siswa sering terlambat mengumpulkan tugas praktikum IPA. Pak Hendra menerapkan kebijakan baru: setiap siswa yang mengumpulkan laporan praktikum tepat waktu dengan sistematika lengkap akan dibebaskan dari kewajiban mengerjakan soal kuis tambahan di akhir pekan. Setelah tiga minggu, tingkat ketepatan waktu pengumpulan tugas meningkat drastis hingga \\( 95\\% \\). Prinsip pengkondisian operan B.F. Skinner yang diterapkan Pak Hendra adalah...",
                ans: "Negative Reinforcement (penguatan negatif), karena menghilangkan stimulus yang tidak disukai siswa (kuis tambahan) untuk meningkatkan frekuensi perilaku yang diharapkan.",
                opts: cleanAndValidateOptions([
                    { text: "Negative Reinforcement (penguatan negatif), karena menghilangkan stimulus yang tidak disukai siswa (kuis tambahan) untuk meningkatkan frekuensi perilaku yang diharapkan.", score: 1 },
                    { text: "Positive Punishment (hukuman positif), karena menambahkan beban akademik bagi siswa yang tidak disiplin mengumpulkan laporan.", score: 0 },
                    { text: "Negative Punishment (hukuman negatif), karena mencabut hak istimewa siswa dalam mengikuti kegiatan praktikum berikutnya.", score: 0 },
                    { text: "Extinction (pemadaman), karena guru mengabaikan perilaku keterlambatan siswa hingga perilaku tersebut hilang dengan sendirinya.", score: 0 },
                    { text: "Positive Reinforcement (penguatan positif), karena guru memberikan hadiah fisik berupa poin bonus nilai rapor setiap minggu.", score: 0 }
                ]),
                exp: "Dalam teori <em>Operant Conditioning</em> <strong>B.F. Skinner</strong>, <strong>Negative Reinforcement</strong> terjadi ketika suatu perilaku (mengumpulkan tugas tepat waktu) diperkuat frekuensinya dengan cara <strong>menghilangkan/menghindarkan</strong> stimulus aversif atau tidak menyenangkan (kuis tambahan akhir pekan).",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Skinner)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI BANDURA):</strong><br>Dalam pembelajaran PPKn kelas VIII tentang musyawarah mufakat dan etika berpendapat, Bu Sari menayangkan rekaman simulasi debat santun antarpelajar SMP tingkat nasional, kemudian meminta ketua OSIS yang disegani siswa untuk mempraktikkan cara menyanggah pendapat tanpa merendahkan lawan bicara sebelum seluruh siswa berdiskusi kelompok. Tahapan proses belajar sosial Albert Bandura yang harus dipastikan Bu Sari agar siswa mampu meniru perilaku tersebut secara efektif adalah...",
                ans: "Attention (perhatian pada model), Retention (mengingat pola perilaku), Reproduction (mempraktikkan perilaku), dan Motivation (dorongan/penguatan untuk melakukannya).",
                opts: cleanAndValidateOptions([
                    { text: "Attention (perhatian pada model), Retention (mengingat pola perilaku), Reproduction (mempraktikkan perilaku), dan Motivation (dorongan/penguatan untuk melakukannya).", score: 1 },
                    { text: "Stimulus (rangsangan), Response (tanggapan), Reinforcement (penguatan), dan Generalization (generalisasi perilaku).", score: 0 },
                    { text: "Asimilasi (penyerapan), Akomodasi (penyesuaian skema), Ekuilibrasi (keseimbangan), dan Konservasi (kekekalan).", score: 0 },
                    { text: "Concrete Experience, Reflective Observation, Abstract Conceptualization, dan Active Experimentation.", score: 0 },
                    { text: "Encoding (pengodean), Storage (penyimpanan), Retrieval (pemanggilan kembali), dan Forgetting (kelupaan).", score: 0 }
                ]),
                exp: "Menurut teori kognitif sosial <strong>Albert Bandura</strong> (<em>Observational Learning / Modeling</em>), pembelajaran melalui pengamatan model melibatkan empat proses mediational yang berurutan: <strong>Attention</strong>, <strong>Retention</strong>, <strong>Motor Reproduction</strong>, dan <strong>Motivation</strong>.",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Bandura)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI MASLOW):</strong><br>Fajar, siswa kelas VIII yang biasanya berprestasi, tiba-tiba tampak murung, sulit berkonsentrasi, dan menolak berpartisipasi dalam kerja kelompok Bahasa Inggris. Setelah dilakukan pendekatan personal, diketahui Fajar sering menjadi sasaran ejekan teman-temannya karena logat daerahnya saat berbicara bahasa Inggris, sehingga ia merasa terasing dan cemas di kelas. Berdasarkan hierarki kebutuhan Abraham Maslow, kebutuhan yang harus segera dipenuhi guru sebelum menuntut aktualisasi prestasi akademik Fajar adalah...",
                ans: "Kebutuhan rasa aman (safety needs) dan kebutuhan kasih sayang serta rasa memiliki (love and belongingness needs) melalui penciptaan iklim kelas yang inklusif dan bebas perundungan.",
                opts: cleanAndValidateOptions([
                    { text: "Kebutuhan rasa aman (safety needs) dan kebutuhan kasih sayang serta rasa memiliki (love and belongingness needs) melalui penciptaan iklim kelas yang inklusif dan bebas perundungan.", score: 1 },
                    { text: "Kebutuhan aktualisasi diri (self-actualization) dengan mewajibkan Fajar mengikuti lomba pidato bahasa Inggris tingkat kabupaten agar kepercayaan dirinya tumbuh.", score: 0 },
                    { text: "Kebutuhan fisiologis (physiological needs) dengan memberikan tambahan waktu istirahat dan makanan bergizi di kantin sekolah sebelum pelajaran dimulai.", score: 0 },
                    { text: "Kebutuhan estetika (aesthetic needs) dengan menata ulang dekorasi ruang kelas dan memutar musik instrumental selama kegiatan diskusi kelompok.", score: 0 },
                    { text: "Kebutuhan kognitif tingkat tinggi dengan memberikan modul pengayaan tata bahasa Inggris kompleks agar Fajar mengungguli teman-temannya.", score: 0 }
                ]),
                exp: "Dalam hierarki kebutuhan <strong>Abraham Maslow</strong>, kebutuhan kekurangan (<em>deficiency needs</em>) yang lebih dasar harus terpenuhi sebelum siswa termotivasi mencapai pertumbuhan kognitif dan aktualisasi diri. Ejekan teman mengancam <strong>rasa aman psikologis</strong> dan <strong>rasa diterima dalam kelompok (belongingness)</strong>.",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Maslow)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI ERIKSON):</strong><br>Siswa kelas IX SMP berada pada rentang usia 14–15 tahun. Bu Rina mengamati banyak siswanya menunjukkan perubahan gaya berpakaian drastis, sangat sensitif terhadap penilaian kelompok teman sebaya, dan sering mempertanyakan pilihan jurusan SMA/SMK yang sesuai dengan jati diri mereka. Menurut perkembangan psikososial Erik Erikson, krisis perkembangan yang sedang dihadapi peserta didik SMP tersebut adalah...",
                ans: "Identity vs. Role Confusion (Identitas vs. Kebingungan Peran)",
                opts: cleanAndValidateOptions([
                    { text: "Identity vs. Role Confusion (Identitas vs. Kebingungan Peran)", score: 1 },
                    { text: "Industry vs. Inferiority (Ketekunan vs. Rasa Rendah Diri)", score: 0 },
                    { text: "Intimacy vs. Isolation (Keintiman vs. Isolasi)", score: 0 },
                    { text: "Initiative vs. Guilt (Inisiatif vs. Rasa Bersalah)", score: 0 },
                    { text: "Autonomy vs. Shame and Doubt (Otonomi vs. Rasa Malu dan Ragu)", score: 0 }
                ]),
                exp: "Menurut <strong>Erik Erikson</strong>, masa remaja (usia 12–18 tahun, mencakup jenjang SMP) berada pada tahap kelima: <strong>Identity vs. Role Confusion</strong>. Remaja mengeksplorasi nilai, minat, peran sosial, dan masa depan untuk membentuk identitas diri yang koheren.",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Erikson)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI KOHLBERG):</strong><br>Dalam diskusi dilema moral pada mata pelajaran PPKn kelas VIII mengenai kasus seorang siswa yang menyontek demi membantu sahabatnya agar tidak dihukum orang tuanya, Bagas berpendapat: <em>'Tindakan itu tetap salah karena aturan sekolah melarang kecurangan, dan jika semua orang melanggar aturan demi alasan pribadi, ketertiban sekolah akan hancur.'</em> Berdasarkan teori perkembangan moral Lawrence Kohlberg, penalaran moral Bagas berada pada tingkat dan tahap...",
                ans: "Tingkat Konvensional — Tahap 4: Orientasi Hukum dan Ketertiban (Law and Order Orientation)",
                opts: cleanAndValidateOptions([
                    { text: "Tingkat Konvensional — Tahap 4: Orientasi Hukum dan Ketertiban (Law and Order Orientation)", score: 1 },
                    { text: "Tingkat Prakonvensional — Tahap 1: Orientasi Kepatuhan dan Hukuman (Punishment and Obedience)", score: 0 },
                    { text: "Tingkat Prakonvensional — Tahap 2: Orientasi Relativis-Instrumental (Individualism and Exchange)", score: 0 },
                    { text: "Tingkat Konvensional — Tahap 3: Orientasi Keserasian Interpersonal (Good Boy/Nice Girl)", score: 0 },
                    { text: "Tingkat Pascakonvensional — Tahap 6: Orientasi Prinsip Etika Universal (Universal Ethical Principles)", score: 0 }
                ]),
                exp: "Pada <strong>Tingkat Konvensional Tahap 4 (Law and Order Orientation)</strong> menurut <strong>Lawrence Kohlberg</strong>, individu menilai benar atau salah berdasarkan kewajiban mematuhi aturan, menghormati otoritas yang sah, dan menjaga ketertiban sosial secara menyeluruh (bukan sekadar menyenangkan teman seperti Tahap 3).",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Kohlberg)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI KOLB):</strong><br>Pada pembelajaran Prakarya dan Kewirausahaan kelas VIII tentang pengolahan limbah plastik menjadi produk bernilai guna, Pak Taufik memfasilitasi siklus belajar berikut:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='110' viewBox='0 0 330 110' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='12' width='135' height='32' rx='6' fill='#EEF2FF' stroke='#4F46E5' stroke-width='1.5'/><text x='77' y='32' fill='#1E1B4B' font-size='8.5' font-weight='bold' text-anchor='middle'>1. Concrete Experience</text><rect x='185' y='12' width='135' height='32' rx='6' fill='#FCE7F3' stroke='#DB2777' stroke-width='1.5'/><text x='252' y='32' fill='#831843' font-size='8.5' font-weight='bold' text-anchor='middle'>2. Reflective Observation</text><rect x='185' y='66' width='135' height='32' rx='6' fill='#FEF3C7' stroke='#D97706' stroke-width='1.5'/><text x='252' y='86' fill='#78350F' font-size='8.5' font-weight='bold' text-anchor='middle'>3. Abstract Conceptualization</text><rect x='10' y='66' width='135' height='32' rx='6' fill='#DCFCE7' stroke='#16A34A' stroke-width='1.5'/><text x='77' y='86' fill='#14532D' font-size='8.5' font-weight='bold' text-anchor='middle'>4. Active Experimentation</text><path d='M 148 28 L 181 28' stroke='#334155' stroke-width='1.5'/><path d='M 252 46 L 252 63' stroke='#334155' stroke-width='1.5'/><path d='M 181 82 L 148 82' stroke='#334155' stroke-width='1.5'/><path d='M 77 63 L 77 46' stroke='#334155' stroke-width='1.5'/></svg></div>Siswa yang memiliki preferensi gaya belajar <strong>Assimilating</strong> menurut David Kolb paling optimal difasilitasi pada transisi tahap...",
                ans: "Reflective Observation (pengamatan reflektif) menuju Abstract Conceptualization (konseptualisasi abstrak) melalui analisis data, model teoretis, dan penyusunan kerangka konsep yang logis.",
                opts: cleanAndValidateOptions([
                    { text: "Reflective Observation (pengamatan reflektif) menuju Abstract Conceptualization (konseptualisasi abstrak) melalui analisis data, model teoretis, dan penyusunan kerangka konsep yang logis.", score: 1 },
                    { text: "Concrete Experience (pengalaman konkret) menuju Active Experimentation (eksperimentasi aktif) melalui uji coba langsung (trial and error) tanpa membaca panduan.", score: 0 },
                    { text: "Concrete Experience (pengalaman konkret) menuju Reflective Observation (pengamatan reflektif) melalui curah pendapat imajinatif dan diskusi empatik antarteman.", score: 0 },
                    { text: "Abstract Conceptualization (konseptualisasi abstrak) menuju Active Experimentation (eksperimentasi aktif) melalui pemecahan masalah teknis tunggal secara cepat.", score: 0 },
                    { text: "Active Experimentation (eksperimentasi aktif) menuju Concrete Experience (pengalaman konkret) melalui simulasi peran sosial tanpa analisis konseptual.", score: 0 }
                ]),
                exp: "Dalam <em>Experiential Learning Theory</em> <strong>David Kolb</strong>, gaya belajar <strong>Assimilating</strong> memadukan <em>Reflective Observation (RO)</em> dan <em>Abstract Conceptualization (AC)</em>. Peserta didik tipe ini unggul dalam memahami informasi luas, menyusun model teoretis yang logis, serta menganalisis data sistematis.",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Kolb)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TAKSONOMI BLOOM REVISI):</strong><br>Dalam modul ajar Bahasa Indonesia kelas VIII materi teks eksplanasi, tercantum tujuan pembelajaran: <em>'Peserta didik mampu menilai ketepatan struktur kausalitas serta validitas bukti pendukung dalam dua artikel fenomena alam yang berbeda.'</em> Berdasarkan Taksonomi Bloom Revisi (Anderson & Krathwohl), dimensi proses kognitif dan dimensi pengetahuan yang ditargetkan pada tujuan tersebut adalah...",
                ans: "Mengevaluasi (C5) — Pengetahuan Metakognitif dan Konseptual",
                opts: cleanAndValidateOptions([
                    { text: "Mengevaluasi (C5) — Pengetahuan Metakognitif dan Konseptual", score: 1 },
                    { text: "Menganalisis (C4) — Pengetahuan Faktual", score: 0 },
                    { text: "Menerapkan (C3) — Pengetahuan Prosedural", score: 0 },
                    { text: "Mencipta (C6) — Pengetahuan Faktual", score: 0 },
                    { text: "Memahami (C2) — Pengetahuan Konseptual", score: 0 }
                ]),
                exp: "Kata kerja operasional <strong>'menilai ketepatan ... serta validitas'</strong> berdasarkan kriteria/standar tertentu termasuk proses kognitif <strong>Mengevaluasi (C5)</strong> dalam Taksonomi Bloom Revisi, yang menuntut pemahaman struktur teks (<em>konseptual</em>) serta refleksi kritis atas kualitas argumen (<em>metakognitif</em>).",
                cat: "Pedagogik SMP - Perencanaan Pembelajaran (Bloom Revisi)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (PERUMUSAN TUJUAN ABCD):</strong><br>Bu Maya menyusun tujuan pembelajaran IPA kelas VII sebagai berikut: <em>'Melalui kegiatan praktikum menggunakan mikroskop cahaya di laboratorium, peserta didik kelas VII dapat mengidentifikasi minimal empat organel sel tumbuhan dengan tepat.'</em> Komponen <strong>Condition (C)</strong> dan <strong>Degree (D)</strong> dalam rumusan tujuan pembelajaran tersebut secara berturut-turut adalah...",
                ans: "Condition: 'Melalui kegiatan praktikum menggunakan mikroskop cahaya di laboratorium'; Degree: 'minimal empat organel sel tumbuhan dengan tepat'.",
                opts: cleanAndValidateOptions([
                    { text: "Condition: 'Melalui kegiatan praktikum menggunakan mikroskop cahaya di laboratorium'; Degree: 'minimal empat organel sel tumbuhan dengan tepat'.", score: 1 },
                    { text: "Condition: 'peserta didik kelas VII'; Degree: 'dapat mengidentifikasi organel sel tumbuhan'.", score: 0 },
                    { text: "Condition: 'dapat mengidentifikasi minimal empat organel'; Degree: 'menggunakan mikroskop cahaya di laboratorium'.", score: 0 },
                    { text: "Condition: 'organel sel tumbuhan dengan tepat'; Degree: 'peserta didik kelas VII'.", score: 0 },
                    { text: "Condition: 'mengidentifikasi organel sel tumbuhan'; Degree: 'melalui kegiatan praktikum di laboratorium'.", score: 0 }
                ]),
                exp: "Dalam format perumusan tujuan pembelajaran <strong>ABCD</strong>: <strong>A (Audience)</strong> = peserta didik kelas VII; <strong>B (Behavior)</strong> = dapat mengidentifikasi organel sel tumbuhan; <strong>C (Condition)</strong> = melalui kegiatan praktikum menggunakan mikroskop cahaya di laboratorium; dan <strong>D (Degree)</strong> = minimal empat organel dengan tepat.",
                cat: "Pedagogik SMP - Perencanaan Pembelajaran (ABCD)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (UNDERSTANDING BY DESIGN / UbD):</strong><br>Tim MGMP IPS SMP merancang perangkat ajar kurikulum menggunakan pendekatan <em>Backward Design</em> (Understanding by Design) dari Wiggins & McTighe. Setelah menetapkan Hasil yang Diharapkan (<em>Desired Results</em>) berupa Capaian Pembelajaran dan Pemahaman Bermakna tentang keberlanjutan lingkungan, langkah kedua yang harus dilakukan tim guru sebelum menyusun kegiatan belajar mengajar di kelas adalah...",
                ans: "Menentukan Bukti Penilaian (Acceptable Evidence) berupa tugas kinerja autentik (performance task) dan kriteria rubrik yang membuktikan siswa telah mencapai pemahaman bermakna.",
                opts: cleanAndValidateOptions([
                    { text: "Menentukan Bukti Penilaian (Acceptable Evidence) berupa tugas kinerja autentik (performance task) dan kriteria rubrik yang membuktikan siswa telah mencapai pemahaman bermakna.", score: 1 },
                    { text: "Memilih buku teks utama, menyusun alokasi waktu per pertemuan, dan menentukan metode ceramah bervariasi serta permainan kelompok.", score: 0 },
                    { text: "Menyusun soal pilihan ganda ingatan faktual untuk ujian akhir semester guna mengukur daya serap materi bab demi bab.", score: 0 },
                    { text: "Menyiapkan media presentasi visual dan lembar kerja peserta didik (LKPD) sebelum memikirkan bentuk asesmen sumatifnya.", score: 0 },
                    { text: "Melakukan tes diagnostik gaya belajar siswa untuk membagi kelompok berdasarkan kecerdasan majemuk terlebih dahulu.", score: 0 }
                ]),
                exp: "Alur desain mundur <strong>Understanding by Design (UbD)</strong> terdiri atas 3 tahap berurutan: (1) <em>Identify Desired Results</em> (menetapkan tujuan/pemahaman bermakna), (2) <em>Determine Acceptable Evidence</em> (merancang asesmen dan bukti ketercapaian), dan (3) <em>Plan Learning Experiences and Instruction</em> (merancang aktivitas belajar).",
                cat: "Pedagogik SMP - Perencanaan Pembelajaran (UbD)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (CONSTRUCTIVE ALIGNMENT):</strong><br>Perhatikan bagan keterkaitan komponen perencanaan pembelajaran berikut:<div style='margin: 12px 0; text-align: center;'><svg width='320' height='115' viewBox='0 0 320 115' xmlns='http://www.w3.org/2000/svg'><rect x='105' y='8' width='110' height='32' rx='8' fill='#4F46E5'/><text x='160' y='28' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Tujuan (ILO)</text><rect x='15' y='72' width='120' height='32' rx='8' fill='#059669'/><text x='75' y='92' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Aktivitas (TLA)</text><rect x='185' y='72' width='120' height='32' rx='8' fill='#DC2626'/><text x='245' y='92' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Asesmen (AT)</text><line x1='130' y1='42' x2='90' y2='70' stroke='#1E293B' stroke-width='2'/><line x1='190' y1='42' x2='230' y2='70' stroke='#1E293B' stroke-width='2'/><line x1='138' y1='88' x2='182' y2='88' stroke='#1E293B' stroke-width='2'/></svg></div>Pak Budi menetapkan tujuan pembelajaran Bahasa Inggris kelas IX: <em>'Siswa mampu menyusun dan mempresentasikan teks prosedur lisan secara komunikatif.'</em> Namun, selama pembelajaran siswa hanya diminta menerjemahkan teks bacaan secara tertulis, dan pada asesmen akhir guru hanya memberikan soal pilihan ganda tentang tata bahasa (<em>grammar</em>). Berdasarkan prinsip <em>Constructive Alignment</em> John Biggs, kelemahan utama perencanaan Pak Budi adalah...",
                ans: "Terjadi ketidakselarasan (misalignment) antara Intended Learning Outcomes (ILO) dengan Teaching/Learning Activities (TLA) serta Assessment Tasks (AT), karena aktivitas dan asesmen tidak melatih maupun mengukur performa menyusun dan mempresentasikan teks prosedur lisan.",
                opts: cleanAndValidateOptions([
                    { text: "Terjadi ketidakselarasan (misalignment) antara Intended Learning Outcomes (ILO) dengan Teaching/Learning Activities (TLA) serta Assessment Tasks (AT), karena aktivitas dan asesmen tidak melatih maupun mengukur performa menyusun dan mempresentasikan teks prosedur lisan.", score: 1 },
                    { text: "Rumusan Intended Learning Outcomes (ILO) terlalu sederhana untuk siswa kelas IX sehingga harus diturunkan menjadi kemampuan mengidentifikasi kosakata pasif.", score: 0 },
                    { text: "Asesmen pilihan ganda tata bahasa sudah valid untuk mengukur keterampilan berbicara, asalkan jumlah butir soalnya ditambah menjadi minimal 50 soal.", score: 0 },
                    { text: "Aktivitas menerjemahkan teks secara tertulis sudah selaras dengan presentasi lisan karena keduanya menggunakan objek teks prosedur yang sama.", score: 0 },
                    { text: "Prinsip Constructive Alignment hanya menuntut kesesuaian antara buku paket dan soal ujian tanpa perlu menyelaraskan aktivitas belajar siswa.", score: 0 }
                ]),
                exp: "<strong>Constructive Alignment</strong> (John Biggs) mensyaratkan keselarasan segitiga antara <em>Intended Learning Outcomes (ILO)</em>, <em>Teaching/Learning Activities (TLA)</em>, dan <em>Assessment Tasks (AT)</em>. Jika tujuan menuntut performa lisan (<em>mempresentasikan</em>), maka aktivitas belajar dan instrumen asesmen wajib berupa praktik kinerja lisan dengan rubrik yang sesuai.",
                cat: "Pedagogik SMP - Perencanaan Pembelajaran (Constructive Alignment)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (9 PERISTIWA BELAJAR GAGNE):</strong><br>Pada awal pembelajaran Matematika kelas VII materi Bilangan Bulat, Bu Clara menampilkan cuplikan berita prakiraan cuaca ekstrem di beberapa kota dunia dengan suhu \\( -12^\\circ\\text{C} \\) hingga \\( +34^\\circ\\text{C} \\), lalu mengajukan pertanyaan memikat tentang selisih suhu ekstrem tersebut sebelum menyampaikan tujuan pembelajaran. Berdasarkan <em>Nine Events of Instruction</em> Robert Gagne, peristiwa pembelajaran pertama yang dilakukan Bu Clara bertujuan untuk...",
                ans: "Gaining Attention (menarik perhatian siswa) guna mengaktifkan reseptor sensorik dan kesiapan kognitif sebelum memasuki inti pembelajaran.",
                opts: cleanAndValidateOptions([
                    { text: "Gaining Attention (menarik perhatian siswa) guna mengaktifkan reseptor sensorik dan kesiapan kognitif sebelum memasuki inti pembelajaran.", score: 1 },
                    { text: "Stimulating Recall of Prior Learning (merangsang ingatan pengetahuan prasyarat) mengenai operasi hitung pecahan desimal.", score: 0 },
                    { text: "Providing Learning Guidance (memberikan bimbingan belajar) berupa langkah algoritmik pengurangan bilangan negatif.", score: 0 },
                    { text: "Eliciting Performance (memunculkan unjuk kerja siswa) melalui latihan soal mandiri berjenjang di papan tulis.", score: 0 },
                    { text: "Enhancing Retention and Transfer (meningkatkan retensi dan transfer) ke dalam masalah akuntansi keuangan.", score: 0 }
                ]),
                exp: "Urutan pertama dari <strong>Nine Events of Instruction</strong> Robert Gagne adalah <strong>Gaining Attention</strong> (menarik perhatian), yang dilakukan melalui stimulus kontekstual, fenomena mengejutkan, atau pertanyaan problematik agar perhatian siswa terfokus pada pembelajaran.",
                cat: "Pedagogik SMP - Perencanaan Pembelajaran (Gagne)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI PIAGET — PENALARAN HIPOTETIS-DEDUKTIF):</strong><br>Dalam praktikum IPA kelas VIII tentang faktor-faktor yang memengaruhi periode ayunan bandul sederhana (\\( T = 2\\pi \\sqrt{\\frac{L}{g}} \\)), kelompok Dina secara sistematis merancang percobaan dengan memvariasikan panjang tali (\\( L \\)) sambil menjaga massa beban dan sudut simpangan tetap konstan, lalu menguji hipotesisnya. Kemampuan mengisolasi dan mengendalikan variabel secara sistematis ini merupakan indikator utama pencapaian tahap Piaget, yaitu...",
                ans: "Operasional Formal (Formal Operational Stage) melalui mekanisme penalaran hipotetis-deduktif dan kontrol variabel.",
                opts: cleanAndValidateOptions([
                    { text: "Operasional Formal (Formal Operational Stage) melalui mekanisme penalaran hipotetis-deduktif dan kontrol variabel.", score: 1 },
                    { text: "Operasional Konkret (Concrete Operational Stage) melalui kemampuan seriasi ukuran panjang tali secara berurutan.", score: 0 },
                    { text: "Praoperasional (Preoperational Stage) melalui penalaran transduktif yang menghubungkan dua peristiwa khusus.", score: 0 },
                    { text: "Sensorimotorik (Sensorimotor Stage) melalui reaksi sirkular tersier dalam mengayunkan benda.", score: 0 },
                    { text: "Pascaformal (Postformal Stage) melalui relativisme dialektis terhadap hukum gravitasi.", score: 0 }
                ]),
                exp: "Eksperimen klasik bandul (<em>pendulum task</em>) dari <strong>Jean Piaget</strong> menguji penalaran <strong>hipotetis-deduktif</strong> dan kemampuan mengisolasi variabel (<em>controlling variables</em>), yang merupakan ciri khas pemikiran <strong>operasional formal</strong> (usia 11/12 tahun ke atas).",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Piaget)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI VYGOTSKY — PRIVATE SPEECH & INNER SPEECH):</strong><br>Saat mengerjakan soal pembuktian kekongruenan segitiga pada pelajaran Matematika kelas IX, Galih terdengar bergumam pelan membimbing dirinya sendiri: <em>'Sudut ini bertolak belakang berarti sama besar, sisinya diketahui sama panjang, berarti pakai kriteria sisi-sudut-sisi.'</em> Menurut pandangan Lev Vygotsky, perilaku bergumam pada diri sendiri saat menghadapi tugas menantang tersebut merupakan...",
                ans: "Private Speech yang berfungsi sebagai alat regulasi diri kognitif (self-regulation) dalam merencanakan dan memantau pemecahan masalah sebelum terinternalisasi menjadi inner speech.",
                opts: cleanAndValidateOptions([
                    { text: "Private Speech yang berfungsi sebagai alat regulasi diri kognitif (self-regulation) dalam merencanakan dan memantau pemecahan masalah sebelum terinternalisasi menjadi inner speech.", score: 1 },
                    { text: "Egocentric Speech yang menandakan ketidakmatangan sosial siswa karena gagal berkomunikasi secara timbal balik dengan teman sebangkunya.", score: 0 },
                    { text: "Verbal Conditioning akibat pembiasaan pengulangan hafalan teorema geometri secara mekanis tanpa pemahaman konseptual.", score: 0 },
                    { text: "Gangguan pemusatan perhatian yang harus segera dihentikan oleh guru agar tidak mengganggu ketenangan ruang kelas saat asesmen.", score: 0 },
                    { text: "Overgeneralization semantik yang terjadi ketika siswa kebingungan membedakan istilah kongruen dan sebangun.", score: 0 }
                ]),
                exp: "Berbeda dengan Piaget yang menganggap bicara sendiri sebagai <em>egocentric speech</em>, <strong>Lev Vygotsky</strong> memandang <strong>Private Speech</strong> sebagai instrumen kognitif vital untuk perencanaan, pemantauan, dan <strong>regulasi diri (self-regulation)</strong> saat menghadapi tugas sulit, yang kelak terinternalisasi menjadi <em>inner speech</em>.",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Vygotsky)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI BRUNER — KURIKULUM SPIRAL):</strong><br>Dalam kurikulum SMP, konsep energi diperkenalkan di kelas VII secara kualitatif melalui perubahan bentuk energi pada alat rumah tangga, diperdalam di kelas VIII melalui perhitungan usaha dan pesawat sederhana, serta dikaji secara lebih kompleks di kelas IX pada materi energi listrik dan daya (\\( W = V \\cdot I \\cdot t \\)). Rancangan kurikulum yang mengulang konsep inti secara berkala dengan tingkat kedalaman dan abstraksi yang terus meningkat ini sesuai dengan gagasan Jerome Bruner tentang...",
                ans: "Spiral Curriculum (Kurikulum Spiral)",
                opts: cleanAndValidateOptions([
                    { text: "Spiral Curriculum (Kurikulum Spiral)", score: 1 },
                    { text: "Linear Mastery Curriculum (Kurikulum Penguasaan Linear)", score: 0 },
                    { text: "Hidden Curriculum (Kurikulum Tersembunyi)", score: 0 },
                    { text: "Core Subject Curriculum (Kurikulum Mata Pelajaran Terpisah)", score: 0 },
                    { text: "Correlated Curriculum (Kurikulum Korelasi Lintas Bidang)", score: 0 }
                ]),
                exp: "<strong>Jerome Bruner</strong> menggagas <strong>Spiral Curriculum</strong> berdasarkan hipotesisnya bahwa setiap mata pelajaran dapat diajarkan secara efektif dalam bentuk yang jujur secara intelektual kepada anak pada tahap perkembangan mana pun, dengan mengunjungi kembali ide-ide dasar secara berulang pada tingkat kompleksitas yang semakin tinggi.",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Bruner)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI AUSUBEL — DIFERENSIASI PROGRESIF):</strong><br>Saat mengajarkan klasifikasi makhluk hidup pada IPA kelas VII, Bu Ratna memulai dengan menyajikan ciri umum lima kingdom secara menyeluruh, kemudian secara bertahap merinci perbedaan antara tumbuhan berpembuluh dan tidak berpembuluh, lalu menguraikan ciri spesifik tumbuhan berbiji terbuka dan berbiji tertutup. Prinsip pengorganisasian materi menurut David Ausubel yang digunakan Bu Ratna adalah...",
                ans: "Diferensiasi Progresif (Progressive Differentiation), yakni menyajikan konsep paling umum dan inklusif terlebih dahulu sebelum memerinci sub-konsep yang lebih spesifik.",
                opts: cleanAndValidateOptions([
                    { text: "Diferensiasi Progresif (Progressive Differentiation), yakni menyajikan konsep paling umum dan inklusif terlebih dahulu sebelum memerinci sub-konsep yang lebih spesifik.", score: 1 },
                    { text: "Rekonsiliasi Integratif (Integrative Reconciliation), yakni menggabungkan berbagai fakta terpisah tanpa kerangka hierarki konseptual.", score: 0 },
                    { text: "Pembelajaran Penemuan Induktif (Inductive Discovery), yakni meminta siswa mengumpulkan daun di halaman sekolah tanpa klasifikasi awal.", score: 0 },
                    { text: "Asosiasi Berpasangan (Paired-Associate Learning), yakni menghafalkan nama ilmiah spesies secara berpasangan dengan nama daerahnya.", score: 0 },
                    { text: "Chaining Perilaku, yakni merangkai respons hafalan taksonomi dari tingkat spesies menuju kingdom secara terbalik.", score: 0 }
                ]),
                exp: "Dalam teori <strong>David Ausubel</strong>, <strong>Diferensiasi Progresif (Progressive Differentiation)</strong> menyatakan bahwa pembelajaran bermakna paling efektif terjadi apabila ide-ide paling umum dan inklusif dari suatu disiplin ilmu disajikan terlebih dahulu, baru kemudian didiferensiasikan secara progresif ke dalam detail dan kekhususan.",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Ausubel)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI SKINNER — JADWAL PENGUATAN):</strong><br>Pak Eko ingin membentuk kebiasaan membaca literasi 15 menit sebelum pelajaran Bahasa Indonesia kelas VII dimulai. Pada minggu pertama ia memberi pujian setiap kali siswa selesai membaca; pada minggu-minggu berikutnya ia hanya memberikan apresiasi acak setiap beberapa hari yang tidak dapat diprediksi oleh siswa. Jadwal penguatan (<em>schedule of reinforcement</em>) B.F. Skinner yang membuat perilaku membaca tersebut paling tahan terhadap kepunahan (<em>extinction</em>) adalah...",
                ans: "Variable-Ratio Schedule (jadwal rasio variabel), karena penguatan diberikan setelah sejumlah respons yang tidak terduga sehingga menjaga konsistensi perilaku tetap tinggi.",
                opts: cleanAndValidateOptions([
                    { text: "Variable-Ratio Schedule (jadwal rasio variabel), karena penguatan diberikan setelah sejumlah respons yang tidak terduga sehingga menjaga konsistensi perilaku tetap tinggi.", score: 1 },
                    { text: "Continuous Reinforcement Schedule (penguatan berkelanjutan), karena setiap perilaku langsung diberi hadiah tanpa jeda waktu.", score: 0 },
                    { text: "Fixed-Interval Schedule (jadwal interval tetap), karena penguatan selalu diberikan tepat setiap hari Jumat pukul 07.30 WIB.", score: 0 },
                    { text: "Fixed-Ratio Schedule (jadwal rasio tetap), karena penguatan selalu diberikan setiap kali siswa tepat menyelesaikan 5 buku bacaan.", score: 0 },
                    { text: "Non-Contingent Reinforcement, karena guru memberikan hadiah secara acak tanpa memedulikan apakah siswa membaca atau tidak.", score: 0 }
                ]),
                exp: "Menurut penelitian <strong>B.F. Skinner</strong>, jadwal penguatan <strong>Variable-Ratio</strong> menghasilkan tingkat respons yang sangat tinggi dan paling resisten terhadap pemadaman (<em>extinction</em>) karena individu tidak dapat memprediksi kapan respons berikutnya akan menghasilkan penguatan.",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Skinner)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI BANDURA — SELF-EFFICACY):</strong><br>Nadia, siswi kelas VIII, merasa sangat tidak yakin mampu menyelesaikan soal-soal aljabar (\\( \\text{self-efficacy} \\) rendah) karena sering gagal pada ulangan sebelumnya. Guru Matematika berupaya meningkatkan efikasi diri Nadia melalui empat sumber utama menurut Albert Bandura. Strategi yang memberikan dampak paling kuat terhadap peningkatan <em>self-efficacy</em> Nadia adalah...",
                ans: "Mastery Experiences (pengalaman keberhasilan langsung) dengan memberikan soal berjenjang mulai dari tingkat yang dapat dikuasai Nadia hingga ia merasakan keberhasilan nyata secara bertahap.",
                opts: cleanAndValidateOptions([
                    { text: "Mastery Experiences (pengalaman keberhasilan langsung) dengan memberikan soal berjenjang mulai dari tingkat yang dapat dikuasai Nadia hingga ia merasakan keberhasilan nyata secara bertahap.", score: 1 },
                    { text: "Verbal Persuasion semata dengan terus mengatakan kepada Nadia bahwa ia pasti pintar tanpa memodifikasi tingkat kesulitan soal latihan.", score: 0 },
                    { text: "Social Comparison dengan memajang peringkat nilai tertinggi kelas di papan pengumuman agar Nadia termotivasi menyaingi juara kelas.", score: 0 },
                    { text: "Emotional Arousal dengan mengadakan kuis mendadak berbatas waktu ketat agar adrenalin Nadia terpacu saat mengerjakan aljabar.", score: 0 },
                    { text: "Vicarious Experience negatif dengan menunjukkan bahwa banyak siswa lain juga mengalami kegagalan serupa pada materi aljabar.", score: 0 }
                ]),
                exp: "Menurut <strong>Albert Bandura</strong>, dari empat sumber <em>self-efficacy</em> (<em>Mastery Experiences, Vicarious Experiences, Verbal Persuasion, dan Physiological/Emotional States</em>), sumber yang paling berpengaruh dan otentik adalah <strong>Mastery Experiences</strong> (pengalaman keberhasilan langsung dalam mengatasi tantangan secara bertahap).",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Bandura)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI MASLOW — METAMOTIVATION / B-NEEDS):</strong><br>Di kelas IX unggulan, sekelompok siswa sudah memiliki rasa aman, diterima baik oleh teman sebaya, dan memperoleh nilai rapor yang sangat memuaskan. Namun, mereka mulai merasa bosan dengan latihan soal rutin dan meminta guru memfasilitasi proyek penelitian lingkungan berbasis teknologi tepat guna untuk membantu masyarakat sekitar sekolah. Dalam kerangka teori Abraham Maslow, dorongan belajar kelompok siswa tersebut mencerminkan pergeseran menuju...",
                ans: "Growth Needs (Being-Needs / Aktualisasi Diri), di mana motivasi tidak lagi didorong oleh kekurangan melainkan oleh hasrat mengembangkan potensi dan berkontribusi bermakna.",
                opts: cleanAndValidateOptions([
                    { text: "Growth Needs (Being-Needs / Aktualisasi Diri), di mana motivasi tidak lagi didorong oleh kekurangan melainkan oleh hasrat mengembangkan potensi dan berkontribusi bermakna.", score: 1 },
                    { text: "Deficiency Needs (D-Needs) pada level penghargaan sosial karena siswa semata-mata mengejar pujian dan sertifikat kejuaraan dari kepala sekolah.", score: 0 },
                    { text: "Safety Needs karena siswa merasa cemas terhadap kelulusan ujian akhir sekolah sehingga mencari proyek alternatif sebagai nilai cadangan.", score: 0 },
                    { text: "Belongingness Needs karena siswa takut dikucilkan oleh komunitas masyarakat di sekitar lingkungan sekolah.", score: 0 },
                    { text: "Regresi hierarki kebutuhan akibat kejenuhan akademik yang menyebabkan turunnya motivasi belajar intrinsik.", score: 0 }
                ]),
                exp: "Dalam teori <strong>Abraham Maslow</strong>, setelah kebutuhan dasar (<em>Deficiency Needs / D-Needs</em>) terpenuhi, individu terdorong oleh <strong>Growth Needs (Being-Needs / Aktualisasi Diri)</strong> yang ditandai oleh pencarian makna, kreativitas, pemecahan masalah nyata, dan pemenuhan potensi intelektual.",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Maslow)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI ERIKSON — STATUS IDENTITAS MARCIA):</strong><br>Saat sesi bimbingan proyek penguatan profil pelajar di kelas IX, Rendi mengungkapkan: <em>'Saya memilih masuk SMK jurusan Teknik Komputer saja karena ayah saya menyuruh begitu sejak kecil, saya sendiri sebenarnya belum pernah mencari tahu bakat atau pilihan sekolah lain.'</em> Mengacu pada pengembangan teori Erik Erikson oleh James Marcia, status identitas yang dialami Rendi adalah...",
                ans: "Identity Foreclosure (komitmen telah dibuat tanpa melalui fase eksplorasi mandiri karena mengadopsi otoritas orang tua secara langsung).",
                opts: cleanAndValidateOptions([
                    { text: "Identity Foreclosure (komitmen telah dibuat tanpa melalui fase eksplorasi mandiri karena mengadopsi otoritas orang tua secara langsung).", score: 1 },
                    { text: "Identity Achievement (komitmen matang yang dicapai setelah melakukan eksplorasi berbagai alternatif pilihan secara aktif).", score: 0 },
                    { text: "Identity Moratorium (sedang berada dalam fase eksplorasi aktif mempertimbangkan berbagai pilihan namun belum mengambil keputusan akhir).", score: 0 },
                    { text: "Identity Diffusion (tidak melakukan eksplorasi alternatif maupun memiliki komitmen arah masa depan sama sekali).", score: 0 },
                    { text: "Industry Consolidation (penguatan kompetensi teknis yang diperoleh dari pengalaman magang kerja secara mandiri).", score: 0 }
                ]),
                exp: "Berdasarkan teori <strong>Erik Erikson</strong> yang dioperasionalkan oleh James Marcia melalui dimensi <em>eksplorasi</em> dan <em>komitmen</em>, <strong>Identity Foreclosure</strong> terjadi ketika remaja sudah memiliki komitmen kuat terhadap pilihan hidup/karier tanpa melalui proses eksplorasi mandiri, melainkan mengikuti arahan figur otoritas.",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Erikson)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI KOHLBERG — TRANSAKSI MORAL):</strong><br>Guru piket menemukan dua siswa kelas VII bertengkar di koridor. Salah satu siswa membela diri: <em>'Saya menyembunyikan tempat pensilnya karena kemarin ia juga menyembunyikan buku catatan saya, jadi impas.'</em> Berdasarkan klasifikasi perkembangan moral Lawrence Kohlberg, argumen siswa tersebut merepresentasikan...",
                ans: "Tingkat Prakonvensional — Tahap 2: Orientasi Relativis-Instrumental (pertukaran timbal balik yang bersifat pragmatis dan egoistik: 'jika kamu berbuat X padaku, aku balas X padamu').",
                opts: cleanAndValidateOptions([
                    { text: "Tingkat Prakonvensional — Tahap 2: Orientasi Relativis-Instrumental (pertukaran timbal balik yang bersifat pragmatis dan egoistik: 'jika kamu berbuat X padaku, aku balas X padamu').", score: 1 },
                    { text: "Tingkat Prakonvensional — Tahap 1: Orientasi Hukuman dan Kepatuhan (menghindari sanksi fisik dari guru piket).", score: 0 },
                    { text: "Tingkat Konvensional — Tahap 3: Orientasi Keserasian Interpersonal (menjaga citra sebagai anak baik di hadapan teman kelas).", score: 0 },
                    { text: "Tingkat Konvensional — Tahap 4: Orientasi Hukum dan Ketertiban (menegakkan tata tertib kelas secara adil).", score: 0 },
                    { text: "Tingkat Pascakonvensional — Tahap 5: Orientasi Kontrak Sosial (menjamin hak milik individu berdasarkan kesepakatan bersama).", score: 0 }
                ]),
                exp: "Pada <strong>Tingkat Prakonvensional Tahap 2 (Instrumental-Relativist Orientation)</strong> menurut <strong>Lawrence Kohlberg</strong>, keadilan dipahami secara timbal balik yang konkret dan pragmatis (<em>tit-for-tat reciprocity</em>), bukan berdasarkan empati sosial atau hukum universal.",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Kohlberg)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI KOLB — GAYA BELAJAR DIVERGING & ACCOMMODATING):</strong><br>Dalam pembelajaran Seni Budaya dan IPS terpadu kelas VIII mengenai pelestarian kearifan lokal, sekelompok siswa menunjukkan keunggulan dalam menghasilkan banyak ide kreatif saat curah pendapat (<em>brainstorming</em>), peka terhadap sudut pandang budaya yang berbeda, dan senang mengamati fenomena sosial secara mendalam sebelum menarik kesimpulan. Menurut David Kolb, gaya belajar dominan kelompok siswa tersebut dan strategi asesmen yang paling selaras adalah...",
                ans: "Gaya belajar Diverging (perpaduan Concrete Experience dan Reflective Observation); difasilitasi melalui proyek eksplorasi budaya berbasis wawancara lapangan dan esai reflektif kreatif.",
                opts: cleanAndValidateOptions([
                    { text: "Gaya belajar Diverging (perpaduan Concrete Experience dan Reflective Observation); difasilitasi melalui proyek eksplorasi budaya berbasis wawancara lapangan dan esai reflektif kreatif.", score: 1 },
                    { text: "Gaya belajar Converging (perpaduan Abstract Conceptualization dan Active Experimentation); difasilitasi melalui tes pilihan ganda logika deduktif tertutup.", score: 0 },
                    { text: "Gaya belajar Assimilating (perpaduan Abstract Conceptualization dan Reflective Observation); difasilitasi melalui kuliah satu arah dan penyusunan bagan statistik abstrak.", score: 0 },
                    { text: "Gaya belajar Accommodating (perpaduan Concrete Experience dan Active Experimentation); difasilitasi melalui menghafal definisi istilah kebudayaan dari kamus.", score: 0 },
                    { text: "Gaya belajar Kinestetik-Mekanis; difasilitasi melalui latihan soal berulang tanpa diskusi kelompok maupun refleksi pengalaman.", score: 0 }
                ]),
                exp: "Dalam tipologi gaya belajar <strong>David Kolb</strong>, tipe <strong>Diverging</strong> (kombinasi <em>Concrete Experience</em> dan <em>Reflective Observation</em>) unggul dalam melihat situasi konkret dari berbagai perspektif, berimajinasi, berempati, dan curah pendapat kreatif.",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Kolb)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TAKSONOMI BLOOM REVISI — HOTS C4 vs C6):</strong><br>Perhatikan dua rumusan indikator soal IPS kelas VIII berikut:<br>Indikator 1: <em>Disajikan infografis data ekspor-impor komoditas maritim Indonesia selama 5 tahun, peserta didik dapat menelaah faktor penyebab ketimpangan neraca perdagangan antarwilayah.</em><br>Indikator 2: <em>Berdasarkan data potensi kelautan daerahnya, peserta didik dapat merancang usulan model pemberdayaan ekonomi kreatif masyarakat pesisir yang berkelanjutan.</em><br>Klasifikasi level kognitif kedua indikator tersebut menurut Taksonomi Bloom Revisi secara berurutan adalah...",
                ans: "Indikator 1 berada pada level Menganalisis (C4), sedangkan Indikator 2 berada pada level Mencipta (C6).",
                opts: cleanAndValidateOptions([
                    { text: "Indikator 1 berada pada level Menganalisis (C4), sedangkan Indikator 2 berada pada level Mencipta (C6).", score: 1 },
                    { text: "Indikator 1 berada pada level Memahami (C2), sedangkan Indikator 2 berada pada level Menerapkan (C3).", score: 0 },
                    { text: "Indikator 1 berada pada level Mengevaluasi (C5), sedangkan Indikator 2 berada pada level Menganalisis (C4).", score: 0 },
                    { text: "Indikator 1 berada pada level Menerapkan (C3), sedangkan Indikator 2 berada pada level Mengevaluasi (C5).", score: 0 },
                    { text: "Indikator 1 dan Indikator 2 sama-sama berada pada level Menganalisis (C4) karena menggunakan stimulus data.", score: 0 }
                ]),
                exp: "Dalam Taksonomi Bloom Revisi: <strong>'Menelaah faktor penyebab'</strong> (menguraikan informasi ke dalam bagian-bagian dan menentukan hubungan sebab-akibat) adalah <strong>Menganalisis (C4)</strong>, sedangkan <strong>'merancang usulan model baru'</strong> (memadukan elemen menjadi struktur/pola solusi orisinal) adalah <strong>Mencipta (C6)</strong>.",
                cat: "Pedagogik SMP - Perencanaan Pembelajaran (Bloom Revisi)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (PERUMUSAN TUJUAN ABCD — EVALUASI KUALITAS):</strong><br>Seorang guru PJOK SMP menuliskan tujuan pembelajaran pada RPP sebagai berikut: <em>'Setelah mengikuti penjelasan guru, siswa memahami teknik dasar passing bawah bola voli.'</em> Ditinjau dari kaidah penyusunan tujuan pembelajaran berbasis <strong>ABCD</strong> dan prinsip perilaku terukur (<em>observable behavior</em>), kelemahan fatal rumusan tersebut adalah...",
                ans: "Kata kerja 'memahami' tidak terukur secara langsung (non-observable), komponen Condition tidak menggambarkan aktivitas berlatih siswa, serta komponen Degree (standar ketuntasan) tidak dicantumkan.",
                opts: cleanAndValidateOptions([
                    { text: "Kata kerja 'memahami' tidak terukur secara langsung (non-observable), komponen Condition tidak menggambarkan aktivitas berlatih siswa, serta komponen Degree (standar ketuntasan) tidak dicantumkan.", score: 1 },
                    { text: "Komponen Audience tidak disebutkan secara eksplisit karena kata 'siswa' seharusnya diganti dengan nama lengkap setiap peserta didik di kelas.", score: 0 },
                    { text: "Kata kerja 'memahami' sudah termasuk kata kerja operasional tingkat tinggi (C5) sehingga tidak memerlukan kriteria keberhasilan (Degree).", score: 0 },
                    { text: "Mata pelajaran PJOK tidak memerlukan rumusan tujuan ABCD karena penilaiannya hanya berdasarkan kehadiran dan kelengkapan seragam olahraga.", score: 0 },
                    { text: "Condition 'setelah mengikuti penjelasan guru' sudah memadai untuk mengukur keterampilan psikomotorik kompleks dalam permainan bola voli.", score: 0 }
                ]),
                exp: "Tujuan pembelajaran yang baik harus menggunakan kata kerja operasional yang dapat diamati dan diukur (<em>observable & measurable</em>), bukan kata kerja abstrak seperti 'memahami' atau 'mengetahui'. Selain itu, tujuan perlu memuat <strong>Condition</strong> (aktivitas praktik passing) dan <strong>Degree</strong> (misalnya: <em>minimal 8 dari 10 kali pantulan akurat ke sasaran</em>).",
                cat: "Pedagogik SMP - Perencanaan Pembelajaran (ABCD)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (UbD — ENAM ASPEK PEMAHAMAN / SIX FACETS OF UNDERSTANDING):</strong><br>Dalam kerangka <em>Understanding by Design (UbD)</em>, pemahaman mendalam siswa terhadap konsep keanekaragaman hayati dan dampaknya bagi ekosistem tidak cukup diukur dengan tes hafalan taksonomi, melainkan melalui <em>Six Facets of Understanding</em> (menjelaskan, menafsirkan, menerapkan, memiliki perspektif, berempati, dan memiliki pengetahuan diri). Tugas penilaian berikut yang secara khusus mengukur aspek <strong>Empathy (berempati)</strong> dan <strong>Perspective (perspektif kritis)</strong> adalah...",
                ans: "Meminta siswa menulis surat terbuka dari sudut pandang masyarakat adat yang terdampak alih fungsi hutan, sekaligus membandingkannya secara objektif dengan argumen pembangunan ekonomi daerah.",
                opts: cleanAndValidateOptions([
                    { text: "Meminta siswa menulis surat terbuka dari sudut pandang masyarakat adat yang terdampak alih fungsi hutan, sekaligus membandingkannya secara objektif dengan argumen pembangunan ekonomi daerah.", score: 1 },
                    { text: "Meminta siswa menyebutkan definisi ekosistem, populasi, dan komunitas berdasarkan buku teks IPA kelas VII tanpa melihat catatan.", score: 0 },
                    { text: "Meminta siswa menghitung indeks keanekaragaman spesies pada plot kuadrat \\( 2 \\times 2 \\text{ m}^2 \\) menggunakan rumus matematika ekologi.", score: 0 },
                    { text: "Meminta siswa membuat jurnal refleksi pribadi mengenai kelemahan kebiasaan belajar mereka sendiri selama mengerjakan proyek IPA.", score: 0 },
                    { text: "Meminta siswa menggambar bagan jaring-jaring makanan di ekosistem sawah lengkap dengan panah aliran energinya.", score: 0 }
                ]),
                exp: "Dalam <em>Six Facets of Understanding</em> (Wiggins & McTighe), <strong>Empathy</strong> adalah kemampuan masuk ke dalam perasaan dan pandangan pihak lain secara mendalam, sedangkan <strong>Perspective</strong> adalah kemampuan melihat suatu persoalan secara kritis dari berbagai sudut pandang yang berseberangan.",
                cat: "Pedagogik SMP - Perencanaan Pembelajaran (UbD)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (CONSTRUCTIVE ALIGNMENT — RUBRIK PENILAIAN):</strong><br>Bu Gina menetapkan tujuan pembelajaran Informatika kelas VIII: <em>'Peserta didik mampu merancang program sederhana menggunakan struktur percabangan bersarang untuk menyelesaikan masalah penentuan kategori tarif parkir.'</em> Untuk mewujudkan <em>Constructive Alignment</em> secara utuh, bentuk asesmen dan kriteria rubrik yang paling selaras dengan kata kerja operasional tujuan tersebut adalah...",
                ans: "Asesmen kinerja (performance assessment) berupa tugas pemrograman langsung dengan rubrik analitik yang menilai ketepatan logika percabangan, efisiensi kode, dan pengujian berbagai kasus uji (test cases).",
                opts: cleanAndValidateOptions([
                    { text: "Asesmen kinerja (performance assessment) berupa tugas pemrograman langsung dengan rubrik analitik yang menilai ketepatan logika percabangan, efisiensi kode, dan pengujian berbagai kasus uji (test cases).", score: 1 },
                    { text: "Tes tertulis isian singkat yang meminta siswa menuliskan sejarah perkembangan bahasa pemrograman tingkat tinggi dari tahun ke tahun.", score: 0 },
                    { text: "Penilaian portofolio yang hanya menghitung kerapian sampul laporan cetak dan ketepatan waktu pengumpulan berkas tanpa memeriksa kode program.", score: 0 },
                    { text: "Tes pilihan ganda yang menanyakan arti ikon-ikon menu pada antarmuka aplikasi pengolah kata dan lembar sebar.", score: 0 },
                    { text: "Observasi sikap kerja sama kelompok tanpa menguji apakah program yang dihasilkan kelompok tersebut dapat berjalan tanpa galat logika.", score: 0 }
                ]),
                exp: "Dalam <strong>Constructive Alignment</strong>, kata kerja operasional pada tujuan pembelajaran (<em>merancang program ... untuk menyelesaikan masalah</em>) harus menjadi acuan langsung bagi jenis tugas asesmen dan kriteria penilaian dalam rubriknya (ketepatan logika algoritmik dan keberhasilan solusi masalah).",
                cat: "Pedagogik SMP - Perencanaan Pembelajaran (Constructive Alignment)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (9 PERISTIWA BELAJAR GAGNE — TAHAP AKHIR):</strong><br>Setelah siswa kelas VIII menyelesaikan latihan terbimbing mengenai penerapan Hukum Archimedes dan menerima umpan balik korektif atas kekeliruan perhitungan gaya apung (\\( F_a = \\rho_f \\cdot g \\cdot V_{bf} \\)), Pak Ridwan memberikan tantangan baru berupa studi kasus perancangan kapal selam mini dari botol plastik bekas dan memintanya diterapkan pada proyek rumah tangga. Menurut Robert Gagne, dua peristiwa akhir pembelajaran yang sedang difasilitasi Pak Ridwan adalah...",
                ans: "Assessing Performance (menilai hasil belajar) dan Enhancing Retention and Transfer (meningkatkan retensi dan transfer pengetahuan ke konteks baru).",
                opts: cleanAndValidateOptions([
                    { text: "Assessing Performance (menilai hasil belajar) dan Enhancing Retention and Transfer (meningkatkan retensi dan transfer pengetahuan ke konteks baru).", score: 1 },
                    { text: "Gaining Attention (menarik perhatian) dan Informing Learners of the Objective (menyampaikan tujuan pembelajaran).", score: 0 },
                    { text: "Stimulating Recall of Prior Learning (menggali pengetahuan prasyarat) dan Presenting the Stimulus (menyajikan materi inti).", score: 0 },
                    { text: "Providing Learning Guidance (memberikan bimbingan belajar) dan Eliciting Performance (memancing praktik awal).", score: 0 },
                    { text: "Providing Feedback (memberikan umpan balik awal) dan Gaining Attention (menarik perhatian ulang).", score: 0 }
                ]),
                exp: "Urutan ke-8 dan ke-9 dalam <strong>Nine Events of Instruction</strong> Robert Gagne adalah <strong>Assessing Performance</strong> (evaluasi penguasaan kompetensi secara mandiri) dan <strong>Enhancing Retention and Transfer</strong> (memperkuat daya ingat jangka panjang serta mentransfer konsep ke situasi/masalah baru yang berbeda).",
                cat: "Pedagogik SMP - Perencanaan Pembelajaran (Gagne)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI PIAGET — EGOSENTRISME REMAJA ELKIND):</strong><br>Seorang siswi kelas VII menolak maju mempresentasikan hasil karya seninya di depan kelas sambil berkata panik: <em>'Semua teman pasti memperhatikan noda kecil di sepatu saya dan akan menertawakan saya sepanjang hari!'</em> Dalam kajian perkembangan kognitif remaja yang memperluas teori operasional formal Piaget (David Elkind), fenomena kognitif ini dikenal sebagai...",
                ans: "Imaginary Audience (penonton khayalan), yakni keyakinan remaja bahwa dirinya selalu menjadi pusat perhatian dan evaluasi konstan orang lain di sekitarnya.",
                opts: cleanAndValidateOptions([
                    { text: "Imaginary Audience (penonton khayalan), yakni keyakinan remaja bahwa dirinya selalu menjadi pusat perhatian dan evaluasi konstan orang lain di sekitarnya.", score: 1 },
                    { text: "Personal Fable (dongeng pribadi), yakni keyakinan remaja bahwa dirinya kebal terhadap segala bahaya fisik maupun konsekuensi hukum.", score: 0 },
                    { text: "Centration (pemusatan), yakni ketidakmampuan anak usia dini mempertahankan konsep kekekalan volume cairan dalam gelas berbeda.", score: 0 },
                    { text: "Animisme Kognitif, yakni kecenderungan menganggap benda mati seperti sepatu memiliki perasaan dan niat untuk mempermalukan dirinya.", score: 0 },
                    { text: "Irreversibility (ketidakmampuan membalikkan logika), yakni kesulitan mengurutkan kembali langkah peristiwa secara mundur.", score: 0 }
                ]),
                exp: "Egosentrisme remaja pada tahap awal operasional formal Piaget (dijelaskan oleh David Elkind) muncul dalam dua bentuk: <strong>Imaginary Audience</strong> (merasa selalu ditonton dan dihakimi semua orang) dan <em>Personal Fable</em> (merasa unik dan kebal bahaya). Guru perlu memvalidasi perasaannya secara empatik tanpa meremehkan.",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Piaget)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI VYGOTSKY — MEDIASI BUDAYA & BAHASA):</strong><br>Dalam pembelajaran IPS kelas VII mengenai peta dan pemetaan wilayah, Pak Surya tidak langsung meminta siswa menghafal koordinat geografis, melainkan mengajak siswa menggunakan perangkat lunak peta digital interaktif, simbol legenda, serta mendiskusikan istilah arah mata angin dalam budaya lokal setempat untuk memaknai ruang geografis. Konsep utama Vygotsky yang mendasari pemanfaatan simbol, bahasa, dan teknologi peta sebagai jembatan berpikir siswa adalah...",
                ans: "Mediation (mediasi alat psikologis dan simbol budaya), di mana fungsi mental tingkat tinggi berkembang melalui penggunaan sistem tanda dan alat budaya dalam interaksi sosial.",
                opts: cleanAndValidateOptions([
                    { text: "Mediation (mediasi alat psikologis dan simbol budaya), di mana fungsi mental tingkat tinggi berkembang melalui penggunaan sistem tanda dan alat budaya dalam interaksi sosial.", score: 1 },
                    { text: "Maturationism (kematangan biologis murni), di mana kemampuan spasial siswa akan muncul otomatis sesuai usia kronologis tanpa bantuan alat budaya.", score: 0 },
                    { text: "Classical Conditioning (pengkondisian klasik), di mana peta digital berperan sebagai stimulus tak terkondisi yang memicu refleks kognitif.", score: 0 },
                    { text: "Tabula Rasa Empiris, di mana pikiran siswa dianggap kosong sepenuhnya sehingga guru harus mentransfer fakta peta secara satu arah.", score: 0 },
                    { text: "Subsumsi Korelatif, di mana konsep peta digital hanya dihafalkan secara terpisah tanpa terhubung dengan pengalaman ruang siswa.", score: 0 }
                ]),
                exp: "Inti teori sosiokultural <strong>Lev Vygotsky</strong> adalah <strong>Mediation</strong>: manusia tidak berinteraksi langsung dengan dunia secara mentah, melainkan dimediasi oleh <em>psychological tools</em> (bahasa, simbol, peta, angka, teknologi) yang diinternalisasi melalui interaksi sosial.",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Vygotsky)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI BRUNER — DISCOVERY LEARNING):</strong><br>Pada pembelajaran IPA kelas VIII tentang pembiasan cahaya, Bu Anita memberikan prisma kaca, kotak cahaya, dan busur derajat kepada setiap kelompok tanpa memberitahukan hukum Snellius sebelumnya. Siswa diminta mengamati arah sinar datang dan sinar bias pada berbagai sudut, mencatat data pengamatan, merumuskan dugaan pola hubungan sudut, hingga memverifikasi temuan mereka bersama guru. Langkah yang <strong>tidak boleh diabaikan</strong> Bu Anita agar <em>Discovery Learning</em> Bruner tidak berujung pada miskonsepsi adalah...",
                ans: "Tahap Verification (pembuktian) dan Generalization (penarikan simpulan) yang dipandu secara terstruktur oleh guru berdasarkan bukti empiris hasil percobaan siswa.",
                opts: cleanAndValidateOptions([
                    { text: "Tahap Verification (pembuktian) dan Generalization (penarikan simpulan) yang dipandu secara terstruktur oleh guru berdasarkan bukti empiris hasil percobaan siswa.", score: 1 },
                    { text: "Membiarkan setiap kelompok menyimpulkan hukum pembiasan sesuai keyakinan masing-masing meskipun bertentangan dengan hukum fisika.", score: 0 },
                    { text: "Memberikan lembar rumus hukum Snellius lengkap beserta contoh soal di awal kegiatan sebelum siswa menyalakan kotak cahaya.", score: 0 },
                    { text: "Menilai keberhasilan kelompok hanya berdasarkan kecepatan waktu menyelesaikan pengamatan tanpa memeriksa keakuratan data sudut.", score: 0 },
                    { text: "Menghilangkan tahap pengolahan data agar siswa dapat langsung berpindah ke materi alat optik pada pertemuan berikutnya.", score: 0 }
                ]),
                exp: "Dalam model <strong>Discovery Learning</strong> Jerome Bruner, penemuan terbimbing (<em>guided discovery</em>) menuntut siswa aktif mengumpulkan dan mengolah data, namun guru wajib mengawal tahap <strong>Verification</strong> dan <strong>Generalization</strong> agar konsep yang dikonstruksi siswa valid secara ilmiah.",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Bruner)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI AUSUBEL — EXPOSITORY TEACHING & INTEGRATIVE RECONCILIATION):</strong><br>Siswa kelas VIII sering mengalami kebingungan antara konsep <em>kalor</em> dan <em>suhu</em> karena dalam bahasa sehari-hari keduanya dianggap sama. Untuk mengatasi hal ini, Pak Hasan menyusun tabel perbandingan eksplisit yang mengontraskan definisi, satuan, alat ukur, serta hubungan sebab-akibat antara suhu dan kalor secara terintegrasi. Dalam teori David Ausubel, strategi menyelaraskan dan mengklarifikasi persamaan serta perbedaan antar-konsep yang tampak bertentangan atau membingungkan ini disebut...",
                ans: "Rekonsiliasi Integratif (Integrative Reconciliation)",
                opts: cleanAndValidateOptions([
                    { text: "Rekonsiliasi Integratif (Integrative Reconciliation)", score: 1 },
                    { text: "Advance Organizer Komparatif-Hafalan", score: 0 },
                    { text: "Obliterative Subsumption (Penghapusan Konseptual)", score: 0 },
                    { text: "Trial and Error Learning (Belajar Coba-Ralat)", score: 0 },
                    { text: "Backward Chaining (Perantaian Mundur)", score: 0 }
                ]),
                exp: "<strong>David Ausubel</strong> memperkenalkan prinsip <strong>Integrative Reconciliation</strong> (rekonsiliasi integratif), yaitu upaya instruksional untuk secara eksplisit menunjukkan persamaan dan perbedaan signifikan antara konsep-konsep terkait guna menghilangkan kebingungan kognitif (<em>cognitive dissonance/confusion</em>) dan mengintegrasikannya dalam struktur kognitif siswa.",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Ausubel)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI SKINNER — SHAPING / PEMBENTUKAN PERILAKU):</strong><br>Deni, siswa kelas VII, memiliki kecemasan berbicara di depan umum sehingga ia sama sekali tidak berani maju presentasi di depan kelas. Bu Siska tidak langsung memaksa Deni berpidato 5 menit, melainkan memberi apresiasi saat Deni berani menjawab singkat dari tempat duduknya, lalu saat ia membacakan satu kalimat di samping meja guru, berikutnya saat presentasi berpasangan, hingga akhirnya Deni mampu presentasi mandiri di depan kelas. Teknik modifikasi perilaku B.F. Skinner yang diterapkan Bu Siska adalah...",
                ans: "Shaping (pembentukan perilaku melalui penguatan terhadap hampiran-hampiran berturut-turut / successive approximations menuju perilaku target).",
                opts: cleanAndValidateOptions([
                    { text: "Shaping (pembentukan perilaku melalui penguatan terhadap hampiran-hampiran berturut-turut / successive approximations menuju perilaku target).", score: 1 },
                    { text: "Flooding (pembanjiran stimulus), dengan langsung menugaskan Deni menjadi pembawa acara upacara bendera agar rasa takutnya hilang seketika.", score: 0 },
                    { text: "Time-Out (pengasingan sementara), dengan mengeluarkan Deni dari kelompok diskusi setiap kali ia menolak berbicara di depan teman-temannya.", score: 0 },
                    { text: "Satiation (kejenuhan stimulus), dengan meminta Deni mengulang kalimat pembuka presentasi sebanyak lima puluh kali berturut-turut.", score: 0 },
                    { text: "Response Cost (biaya respons), dengan mengurangi nilai keaktifan Deni setiap kali ia menunduk saat ditunjuk guru.", score: 0 }
                ]),
                exp: "<strong>Shaping</strong> dalam <em>Operant Conditioning</em> B.F. Skinner adalah prosedur mengajarkan perilaku kompleks yang belum muncul pada individu dengan cara memberikan penguatan positif pada setiap langkah kecil yang semakin mendekati perilaku sasaran (<em>successive approximations</em>).",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Skinner)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI BANDURA — RECIPROCAL DETERMINISM):</strong><br>Perhatikan diagram interaksi tiga faktor utama dalam pembelajaran menurut Albert Bandura berikut:<div style='margin: 12px 0; text-align: center;'><svg width='310' height='125' viewBox='0 0 310 125' xmlns='http://www.w3.org/2000/svg'><rect x='100' y='8' width='110' height='30' rx='8' fill='#4F46E5'/><text x='155' y='27' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Faktor Personal (P)</text><rect x='12' y='82' width='115' height='30' rx='8' fill='#059669'/><text x='69' y='101' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Perilaku (B)</text><rect x='183' y='82' width='115' height='30' rx='8' fill='#D97706'/><text x='240' y='101' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Lingkungan (E)</text><line x1='125' y1='40' x2='85' y2='80' stroke='#1E293B' stroke-width='2'/><line x1='185' y1='40' x2='225' y2='80' stroke='#1E293B' stroke-width='2'/><line x1='130' y1='97' x2='180' y2='97' stroke='#1E293B' stroke-width='2'/></svg></div>Implikasi pedagogis paling tepat dari model <strong>Triadic Reciprocal Determinism</strong> di atas bagi guru SMP dalam mengelola kelas yang kurang kondusif adalah...",
                ans: "Guru perlu mengintervensi ketiga aspek secara simultan: menata lingkungan belajar yang suportif (E), membangun keyakinan dan regulasi diri siswa (P), serta melatih kebiasaan perilaku belajar positif (B).",
                opts: cleanAndValidateOptions([
                    { text: "Guru perlu mengintervensi ketiga aspek secara simultan: menata lingkungan belajar yang suportif (E), membangun keyakinan dan regulasi diri siswa (P), serta melatih kebiasaan perilaku belajar positif (B).", score: 1 },
                    { text: "Guru cukup mengubah tata letak bangku kelas (E) karena lingkungan fisik secara deterministik tunggal akan menentukan seluruh hasil belajar siswa.", score: 0 },
                    { text: "Guru hanya perlu memberikan ceramah motivasi untuk mengubah pola pikir siswa (P) tanpa perlu memperbaiki aturan dan iklim sosial kelas.", score: 0 },
                    { text: "Perilaku menyimpang siswa sepenuhnya disebabkan faktor bawaan kognitif sehingga guru tidak dapat memengaruhinya melalui rekayasa lingkungan.", score: 0 },
                    { text: "Hubungan antara lingkungan dan perilaku bersifat satu arah, di mana siswa hanya menjadi penerima pasif stimulus dari guru.", score: 0 }
                ]),
                exp: "Model <strong>Reciprocal Determinism</strong> Albert Bandura menegaskan bahwa faktor <em>Personal</em> (kognisi, efikasi diri, ekspektasi), <em>Behavioral</em> (tindakan), dan <em>Environmental</em> (iklim sosial, aturan, model) saling memengaruhi secara timbal balik dan dinamis.",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Bandura)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI MASLOW — ESTEEM NEEDS):</strong><br>Tari adalah siswi kelas VIII dengan kemampuan akademik rata-rata, namun memiliki bakat luar biasa dalam desain grafis dan ilustrasi digital. Selama ini ia merasa rendah diri karena nilai matematikanya kurang menonjol. Wali kelas memberikan ruang kepada Tari untuk menjadi koordinator ilustrasi majalah dinding digital sekolah serta mengapresiasi karyanya di depan forum kelas. Berdasarkan teori Abraham Maslow, intervensi wali kelas tersebut secara spesifik memenuhi...",
                ans: "Kebutuhan akan penghargaan (Esteem Needs), baik penghargaan dari orang lain maupun rasa percaya diri serta kompetensi diri (self-esteem).",
                opts: cleanAndValidateOptions([
                    { text: "Kebutuhan akan penghargaan (Esteem Needs), baik penghargaan dari orang lain maupun rasa percaya diri serta kompetensi diri (self-esteem).", score: 1 },
                    { text: "Kebutuhan fisiologis dasar (Physiological Needs) yang berkaitan dengan keseimbangan energi fisik siswa selama bersekolah.", score: 0 },
                    { text: "Kebutuhan keselamatan fisik (Safety Needs) dari ancaman bahaya lingkungan sekolah dan bencana alam.", score: 0 },
                    { text: "Kebutuhan transendensi diri (Self-Transcendence) yang melampaui kepentingan identitas pribadi remaja.", score: 0 },
                    { text: "Kebutuhan afiliasi biologis untuk membentuk kelompok teman sebaya dengan minat matematika yang seragam.", score: 0 }
                ]),
                exp: "Dalam hierarki kebutuhan <strong>Abraham Maslow</strong>, <strong>Esteem Needs</strong> (tingkat keempat) mencakup dua aspek: (1) keinginan akan kompetensi, penguasaan, dan kepercayaan diri internal, serta (2) pengakuan, apresiasi, dan status dari lingkungan sosial.",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Maslow)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI ERIKSON — DUKUNGAN EKSPLORASI IDENTITAS):</strong><br>Untuk membantu siswa kelas VIII menyelesaikan krisis psikososial <em>Identity vs. Role Confusion</em> secara sehat dalam pembelajaran IPS dan Bahasa Indonesia, rancangan proyek belajar yang paling konstruktif adalah...",
                ans: "Menugaskan proyek wawancara tokoh profesi lokal dan penulisan esai refleksi nilai kehidupan yang memungkinkan siswa mengeksplorasi berbagai peran sosial, minat, dan nilai pribadi secara aman.",
                opts: cleanAndValidateOptions([
                    { text: "Menugaskan proyek wawancara tokoh profesi lokal dan penulisan esai refleksi nilai kehidupan yang memungkinkan siswa mengeksplorasi berbagai peran sosial, minat, dan nilai pribadi secara aman.", score: 1 },
                    { text: "Menyeragamkan seluruh topik tugas, format laporan, dan sudut pandang kesimpulan siswa agar tidak terjadi perbedaan pendapat di kelas.", score: 0 },
                    { text: "Memberikan label kategori kepribadian permanen kepada setiap siswa sejak semester pertama kelas VII sebagai panduan mutlak masa depan mereka.", score: 0 },
                    { text: "Melarang diskusi mengenai isu-isu aktual remaja agar siswa hanya berfokus pada penghafalan kronologi sejarah masa lampau.", score: 0 },
                    { text: "Membandingkan pencapaian akademik antarsiswa secara terbuka setiap minggu untuk mendorong persaingan individual yang ketat.", score: 0 }
                ]),
                exp: "Mendukung resolusi positif tahap <strong>Identity vs. Role Confusion</strong> (Erik Erikson) pada usia SMP menuntut guru menyediakan ruang <em>psychosocial moratorium</em> yang aman untuk bereksplorasi peran, mengenali nilai diri, dan berdialog secara reflektif.",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Erikson)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI KOHLBERG — DILEMA MORAL KONTRAK SOSIAL):</strong><br>Dalam diskusi PPKn kelas IX tentang aturan jam malam belajar di sebuah desa, seorang siswa berpendapat: <em>'Aturan itu dibuat melalui kesepakatan warga demi keamanan dan prestasi pelajar, tetapi jika ada siswa yang harus membantu orang tuanya berjualan di pasar malam untuk biaya sekolah, aturan tersebut perlu ditinjau ulang secara demokratis agar tidak melanggar hak dasar warga untuk hidup layak.'</em> Penalaran moral siswa tersebut mencerminkan tingkat perkembangan moral Kohlberg...",
                ans: "Tingkat Pascakonvensional — Tahap 5: Orientasi Kontrak Sosial dan Hak-Hak Individu (Social Contract and Individual Rights).",
                opts: cleanAndValidateOptions([
                    { text: "Tingkat Pascakonvensional — Tahap 5: Orientasi Kontrak Sosial dan Hak-Hak Individu (Social Contract and Individual Rights).", score: 1 },
                    { text: "Tingkat Konvensional — Tahap 4: Orientasi Hukum dan Ketertiban kaku tanpa pengecualian.", score: 0 },
                    { text: "Tingkat Konvensional — Tahap 3: Orientasi Keserasian Interpersonal untuk menyenangkan perangkat desa.", score: 0 },
                    { text: "Tingkat Prakonvensional — Tahap 1: Orientasi Kepatuhan mutlak karena takut didenda petugas ronda.", score: 0 },
                    { text: "Tingkat Prakonvensional — Tahap 2: Orientasi Kepentingan Pribadi semata tanpa mempertimbangkan kesejahteraan umum.", score: 0 }
                ]),
                exp: "Pada <strong>Tingkat Pascakonvensional Tahap 5 (Social Contract Orientation)</strong> menurut <strong>Lawrence Kohlberg</strong>, hukum dipandang sebagai kontrak sosial yang fleksibel untuk kesejahteraan bersama dan perlindungan hak asasi manusia; jika aturan tidak adil atau melanggar hak dasar, aturan itu dapat diubah melalui prosedur demokratis.",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Kohlberg)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI KOLB — SIKLUS BELAJAR UTUH):</strong><br>Pak Yoga merancang pembelajaran IPA kelas IX tentang rangkaian listrik seri dan paralel. Alih-alih hanya berceramah, ia memandu siswa melakukan empat aktivitas berurutan: (1) merakit langsung rangkaian lampu dengan baterai dan kabel; (2) mengamati perbedaan nyala lampu dan mencatat fenomena yang terjadi; (3) merumuskan prinsip pembagian tegangan dan arus berdasarkan hukum Ohm (\\( V = I \\cdot R \\)); dan (4) merancang skema instalasi listrik rumah sederhana yang hemat energi. Keunggulan utama desain Pak Yoga menurut teori David Kolb adalah...",
                ans: "Memfasilitasi keempat tahapan siklus Experiential Learning secara utuh (CE → RO → AC → AE) sehingga menjangkau seluruh preferensi gaya belajar siswa sekaligus membangun pemahaman mendalam.",
                opts: cleanAndValidateOptions([
                    { text: "Memfasilitasi keempat tahapan siklus Experiential Learning secara utuh (CE → RO → AC → AE) sehingga menjangkau seluruh preferensi gaya belajar siswa sekaligus membangun pemahaman mendalam.", score: 1 },
                    { text: "Menghilangkan kebutuhan akan teori fisika abstrak karena pengalaman merakit kabel secara langsung sudah cukup menggantikan konsep hukum Ohm.", score: 0 },
                    { text: "Mengelompokkan siswa secara permanen berdasarkan tes gaya belajar sehingga siswa kinestetik tidak perlu mempelajari rumus matematika.", score: 0 },
                    { text: "Mempercepat waktu pembelajaran dengan menggabungkan seluruh tahapan eksperimen dan evaluasi dalam satu kali ceramah demonstrasi guru.", score: 0 },
                    { text: "Menekankan pada gaya belajar Assimilating saja agar seluruh siswa mampu menghafal persamaan hambatan pengganti seri dan paralel.", score: 0 }
                ]),
                exp: "<strong>David Kolb</strong> menegaskan bahwa pembelajaran eksperiensial yang paling efektif terjadi ketika peserta didik menempuh seluruh siklus belajar secara utuh: <em>Concrete Experience (CE)</em>, <em>Reflective Observation (RO)</em>, <em>Abstract Conceptualization (AC)</em>, dan <em>Active Experimentation (AE)</em>.",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Kolb)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TAKSONOMI BLOOM REVISI — DIMENSI PENGETAHUAN METAKOGNITIF):</strong><br>Pada akhir pembelajaran Matematika kelas VIII, Bu Dewi meminta setiap siswa mengisi jurnal refleksi yang berisi pertanyaan: <em>'Strategi pemecahan masalah mana yang paling efektif bagimu saat menyelesaikan soal cerita SPLDV hari ini, di langkah mana kamu paling sering melakukan kekeliruan, dan bagaimana rencanamu memperbaiki cara belajarmu?'</em> Aktivitas ini secara khusus mengembangkan dimensi pengetahuan...",
                ans: "Pengetahuan Metakognitif (Metacognitive Knowledge), yakni kesadaran dan regulasi siswa terhadap proses berpikir serta strategi belajarnya sendiri.",
                opts: cleanAndValidateOptions([
                    { text: "Pengetahuan Metakognitif (Metacognitive Knowledge), yakni kesadaran dan regulasi siswa terhadap proses berpikir serta strategi belajarnya sendiri.", score: 1 },
                    { text: "Pengetahuan Faktual (Factual Knowledge), yakni penguasaan istilah-istilah dasar seperti variabel, koefisien, dan konstanta.", score: 0 },
                    { text: "Pengetahuan Prosedural (Procedural Knowledge), yakni keterampilan menjalankan algoritma eliminasi dan substitusi secara mekanis.", score: 0 },
                    { text: "Pengetahuan Konseptual (Conceptual Knowledge), yakni pemahaman hubungan antara grafik garis lurus dan himpunan penyelesaian.", score: 0 },
                    { text: "Pengetahuan Deklaratif Statis, yakni kemampuan menyebutkan definisi sistem persamaan linear dari buku teks.", score: 0 }
                ]),
                exp: "Dalam matriks dua dimensi <strong>Taksonomi Bloom Revisi</strong> (Anderson & Krathwohl), terdapat empat kategori dimensi pengetahuan: <em>Faktual, Konseptual, Prosedural, dan Metakognitif</em>. Pengetahuan <strong>Metakognitif</strong> mencakup pengetahuan strategis, pengetahuan tentang tugas kognitif, dan pengetahuan diri (<em>self-knowledge</em>) dalam belajar.",
                cat: "Pedagogik SMP - Perencanaan Pembelajaran (Bloom Revisi)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (PERUMUSAN TUJUAN ABCD — KONTEKS HOTS):</strong><br>Perhatikan komponen tujuan pembelajaran berikut:<br>- <strong>Audience:</strong> Peserta didik kelas IX<br>- <strong>Behavior:</strong> Menganalisis dampak perubahan iklim terhadap ketahanan pangan lokal<br>- <strong>Condition:</strong> Diberikan artikel berita aktual dan grafik curah hujan 10 tahun terakhir<br>- <strong>Degree:</strong> Dengan menyertakan minimal tiga argumen berbasis bukti data yang logis.<br>Rumusan tujuan pembelajaran utuh yang paling padu, efektif, dan memenuhi kaidah tata bahasa pedagogis adalah...",
                ans: "Diberikan artikel berita aktual dan grafik curah hujan 10 tahun terakhir, peserta didik kelas IX dapat menganalisis dampak perubahan iklim terhadap ketahanan pangan lokal dengan menyertakan minimal tiga argumen berbasis bukti data yang logis.",
                opts: cleanAndValidateOptions([
                    { text: "Diberikan artikel berita aktual dan grafik curah hujan 10 tahun terakhir, peserta didik kelas IX dapat menganalisis dampak perubahan iklim terhadap ketahanan pangan lokal dengan menyertakan minimal tiga argumen berbasis bukti data yang logis.", score: 1 },
                    { text: "Peserta didik kelas IX mampu memahami dan menghayati perubahan iklim melalui artikel berita aktual serta grafik curah hujan secara berkelompok.", score: 0 },
                    { text: "Dengan menyertakan tiga argumen logis, grafik curah hujan 10 tahun terakhir dianalisis oleh artikel berita untuk peserta didik kelas IX.", score: 0 },
                    { text: "Guru menyajikan grafik curah hujan 10 tahun terakhir agar peserta didik kelas IX mengetahui pengertian ketahanan pangan lokal dengan baik.", score: 0 },
                    { text: "Peserta didik kelas IX dapat menganalisis perubahan iklim tanpa bantuan data apabila sudah membaca buku paket IPS semester genap.", score: 0 }
                ]),
                exp: "Susunan tujuan pembelajaran <strong>ABCD</strong> tidak harus selalu berurutan A-B-C-D secara kaku dalam kalimat, melainkan dapat diawali oleh <strong>C (Condition)</strong> diikuti <strong>A (Audience)</strong>, <strong>B (Behavior)</strong>, dan <strong>D (Degree)</strong> selama keempat elemennya eksplisit, logis, dan terukur.",
                cat: "Pedagogik SMP - Perencanaan Pembelajaran (ABCD)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (UbD — PERTANYAAN ESENSIAL / ESSENTIAL QUESTIONS):</strong><br>Dalam perencanaan pembelajaran Bahasa Indonesia kelas VIII bertema literasi media digital dengan kerangka <em>Understanding by Design (UbD)</em>, guru merumuskan dua pertanyaan berikut:<br>Pertanyaan X: <em>'Sebutkan lima ciri kalimat fakta dan lima ciri kalimat opini!'</em><br>Pertanyaan Y: <em>'Bagaimana cara kita membedakan kebenaran informasi di tengah derasnya arus algoritma media sosial yang sering memanipulasi emosi pembaca?'</em><br>Berdasarkan prinsip UbD Wiggins & McTighe, pertanyaan yang memenuhi kriteria <strong>Essential Question</strong> adalah...",
                ans: "Pertanyaan Y, karena bersifat terbuka (open-ended), memprovokasi pemikiran mendalam, menuntut transfer lintas situasi, dan tidak memiliki satu jawaban hafalan tunggal.",
                opts: cleanAndValidateOptions([
                    { text: "Pertanyaan Y, karena bersifat terbuka (open-ended), memprovokasi pemikiran mendalam, menuntut transfer lintas situasi, dan tidak memiliki satu jawaban hafalan tunggal.", score: 1 },
                    { text: "Pertanyaan X, karena memiliki jawaban pasti yang langsung dapat ditemukan pada glosarium buku teks sehingga memudahkan koreksi.", score: 0 },
                    { text: "Pertanyaan X dan Y sama-sama merupakan Essential Questions karena keduanya menggunakan kata tanya baku dalam bahasa Indonesia.", score: 0 },
                    { text: "Bukan keduanya, karena Essential Question dalam UbD harus berupa soal pilihan ganda diagnostik di awal bab.", score: 0 },
                    { text: "Pertanyaan X, karena membatasi diskusi kelas agar tidak melebar ke isu sosial di luar struktur tata bahasa.", score: 0 }
                ]),
                exp: "Dalam <strong>Understanding by Design (UbD)</strong>, <strong>Essential Questions</strong> adalah pertanyaan pemantik besar yang bersifat terbuka (<em>open-ended</em>), merangsang penyelidikan berkelanjutan, memicu debat/refleksi bermakna, dan terus relevan sepanjang hayat (seperti Pertanyaan Y), sedangkan Pertanyaan X adalah <em>leading/factual question</em>.",
                cat: "Pedagogik SMP - Perencanaan Pembelajaran (UbD)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (CONSTRUCTIVE ALIGNMENT — PENYELARASAN METODE DAN TUJUAN):</strong><br>Pada mata pelajaran PPKn kelas VII, tujuan pembelajaran yang ditetapkan adalah: <em>'Peserta didik mampu mengevaluasi praktik penyelesaian konflik antarsuku di masyarakat berdasarkan nilai kebinekaan.'</em> Apabila guru ingin menerapkan <em>Constructive Alignment</em> secara konsisten, aktivitas pembelajaran (<em>Teaching/Learning Activities</em>) yang paling tepat dirancang di kelas adalah...",
                ans: "Diskusi studi kasus (case-based learning) terhadap berita konflik sosial nyata di mana kelompok siswa menganalisis akar masalah, menguji solusi dengan prinsip Bhinneka Tunggal Ika, dan mempresentasikan rekomendasi penyelesaiannya.",
                opts: cleanAndValidateOptions([
                    { text: "Diskusi studi kasus (case-based learning) terhadap berita konflik sosial nyata di mana kelompok siswa menganalisis akar masalah, menguji solusi dengan prinsip Bhinneka Tunggal Ika, dan mempresentasikan rekomendasi penyelesaiannya.", score: 1 },
                    { text: "Ceramah interaktif selama dua jam pelajaran di mana guru membacakan pasal-pasal UUD NRI Tahun 1945 sementara siswa mencatat poin-poin pentingnya.", score: 0 },
                    { text: "Permainan teka-teki silang mengenai nama-nama rumah adat, pakaian tradisional, dan tarian daerah dari 38 provinsi di Indonesia.", score: 0 },
                    { text: "Penugasan menyalin ulang bab keberagaman masyarakat Indonesia dari buku paket ke buku tulis untuk meningkatkan ketelitian membaca siswa.", score: 0 },
                    { text: "Kuis cepat tepat yang menguji kecepatan siswa menyebutkan tanggal lahirnya organisasi pergerakan nasional pada masa pra-kemerdekaan.", score: 0 }
                ]),
                exp: "Menurut <strong>John Biggs</strong> dalam <strong>Constructive Alignment</strong>, kata kerja pada tujuan (<em>mengevaluasi praktik penyelesaian konflik</em>) menentukan aktivitas kognitif yang harus dilakukan siswa selama belajar. Studi kasus konflik nyata melatih siswa secara langsung melakukan evaluasi berbasis nilai.",
                cat: "Pedagogik SMP - Perencanaan Pembelajaran (Constructive Alignment)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (9 PERISTIWA BELAJAR GAGNE — GUIDANCE VS FEEDBACK):</strong><br>Dalam pembelajaran Matematika kelas VIII tentang teorema Pythagoras (\\( c^2 = a^2 + b^2 \\)), Pak Wahyu memberikan dua intervensi berbeda:<br>- Tindakan 1: Sebelum siswa berlatih soal mandiri, Pak Wahyu menunjukkan cara mengenali sisi miring (hipotenusa) di hadapan sudut siku-siku serta memberikan ilustrasi visual luas persegi pada ketiga sisi segitiga siku-siku.<br>- Tindakan 2: Saat siswa mengerjakan latihan soal dan keliru menjumlahkan \\( c^2 + a^2 \\) untuk mencari sisi siku-siku \\( b \\), Pak Wahyu segera mendatangi siswa tersebut dan menunjukkan letak kesalahan konsep pada posisi hipotenusanya.<br>Menurut Robert Gagne, Tindakan 1 dan Tindakan 2 secara berurutan adalah...",
                ans: "Tindakan 1 adalah Providing Learning Guidance (memberikan bimbingan belajar), sedangkan Tindakan 2 adalah Providing Feedback (memberikan umpan balik korektif).",
                opts: cleanAndValidateOptions([
                    { text: "Tindakan 1 adalah Providing Learning Guidance (memberikan bimbingan belajar), sedangkan Tindakan 2 adalah Providing Feedback (memberikan umpan balik korektif).", score: 1 },
                    { text: "Tindakan 1 adalah Eliciting Performance (memunculkan unjuk kerja), sedangkan Tindakan 2 adalah Assessing Performance (menilai hasil akhir).", score: 0 },
                    { text: "Tindakan 1 adalah Stimulating Recall (mengingat prasyarat), sedangkan Tindakan 2 adalah Informing Objectives (menyampaikan tujuan).", score: 0 },
                    { text: "Tindakan 1 adalah Presenting the Stimulus (menyajikan materi), sedangkan Tindakan 2 adalah Enhancing Transfer (meningkatkan transfer).", score: 0 },
                    { text: "Tindakan 1 dan Tindakan 2 sama-sama merupakan tahap Gaining Attention untuk menjaga fokus perhatian siswa.", score: 0 }
                ]),
                exp: "Dalam <strong>Nine Events of Instruction</strong> Robert Gagne: <strong>Providing Learning Guidance</strong> (urutan ke-5) memberikan strategi, contoh, atau bantuan semantik agar materi terkodekan dengan benar di memori jangka panjang; sedangkan <strong>Providing Feedback</strong> (urutan ke-7) memberikan informasi diagnostik setelah siswa menunjukkan performa (<em>Eliciting Performance</em>).",
                cat: "Pedagogik SMP - Perencanaan Pembelajaran (Gagne)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI PIAGET — ASIMILASI DAN AKOMODASI):</strong><br>Siswa kelas VII telah memiliki skema awal bahwa 'semua logam berwujud padat pada suhu ruang dan tenggelam di dalam air'. Ketika guru IPA mendemonstrasikan logam natrium (\\( \\text{Na} \\)) yang dapat diiris dengan pisau, mengapung di air sambil bereaksi hebat, serta raksa (\\( \\text{Hg} \\)) yang berwujud cair pada suhu ruang, siswa mengalami kebingungan kognitif sebelum akhirnya memperbarui struktur pemahamannya tentang keragaman sifat fisis unsur logam. Proses rekonstruksi skema kognitif siswa akibat informasi baru yang tidak muat dalam skema lama menurut Piaget disebut...",
                ans: "Akomodasi (Accommodation) yang dipicu oleh kondisi disekuilibrasi (disequilibrium) menuju tercapainya ekuilibrasi baru.",
                opts: cleanAndValidateOptions([
                    { text: "Akomodasi (Accommodation) yang dipicu oleh kondisi disekuilibrasi (disequilibrium) menuju tercapainya ekuilibrasi baru.", score: 1 },
                    { text: "Asimilasi murni (Pure Assimilation), karena siswa memaksakan sifat raksa dan natrium agar sesuai dengan definisi lama tanpa mengubah skema.", score: 0 },
                    { text: "Konservasi Materi (Conservation), karena siswa menyadari bahwa massa logam tidak berubah meskipun wujudnya mencair.", score: 0 },
                    { text: "Klasifikasi Hierarkis Sederhana, karena siswa mengelompokkan benda berdasarkan warna mengilap semata.", score: 0 },
                    { text: "Permanensi Objek (Object Permanence), karena siswa menyadari raksa tetap ada meskipun berpindah wadah.", score: 0 }
                ]),
                exp: "Menurut <strong>Jean Piaget</strong>, ketika pengalaman baru bertentangan dengan skema yang ada, terjadi <em>disequilibrium</em>. Jika individu memodifikasi atau menciptakan skema baru agar sesuai dengan realitas baru tersebut, proses adaptasi ini disebut <strong>Akomodasi (Accommodation)</strong>.",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Piaget)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI VYGOTSKY — PEMBELAJARAN KOLABORATIF HETEROGEN):</strong><br>Bu Mira membagi siswa kelas VIII ke dalam kelompok belajar heterogen berdasarkan hasil asesmen diagnostik awal pada materi statistika (ukuran pemusatan data). Setiap kelompok terdiri dari satu siswa berkemampuan tinggi, dua siswa berkemampuan sedang, dan satu siswa yang masih kesulitan memahami konsep median dan modus. Prinsip Vygotsky yang menjadi landasan pedagogis pengelompokan heterogen tersebut adalah...",
                ans: "Interaksi sosial dengan teman sebaya yang lebih kompeten (More Knowledgeable Other) mempercepat internalisasi konsep dalam ZPD melalui dialog, negosiasi makna, dan saling memberi scaffolding.",
                opts: cleanAndValidateOptions([
                    { text: "Interaksi sosial dengan teman sebaya yang lebih kompeten (More Knowledgeable Other) mempercepat internalisasi konsep dalam ZPD melalui dialog, negosiasi makna, dan saling memberi scaffolding.", score: 1 },
                    { text: "Siswa berkemampuan tinggi dapat mengambil alih seluruh pekerjaan kelompok sehingga nilai rata-rata kelas meningkat secara seragam.", score: 0 },
                    { text: "Pengelompokan heterogen mencegah terjadinya konflik kognitif karena siswa berkemampuan rendah akan langsung menyetujui jawaban ketua kelompok.", score: 0 },
                    { text: "Perkembangan kognitif siswa sepenuhnya terjadi secara biologis dari dalam ke luar sehingga teman sebaya hanya berfungsi sebagai pengawas.", score: 0 },
                    { text: "Guru tidak perlu lagi memantau jalannya diskusi kelompok karena siswa berkemampuan tinggi telah menggantikan peran pedagogis guru secara penuh.", score: 0 }
                ]),
                exp: "Bagi <strong>Lev Vygotsky</strong>, pengetahuan pertama kali dikonstruksi pada tataran sosial (<em>interpsychological</em>) melalui kolaborasi dengan <em>More Knowledgeable Other</em> (termasuk teman sebaya yang lebih mahir) sebelum diinternalisasi ke tataran individual (<em>intrapsychological</em>).",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Vygotsky)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI BRUNER — EMPAT PRINSIP UTAMA PEMBELAJARAN):</strong><br>Dalam merancang modul ajar Matematika kelas VII, Pak Irfan memastikan empat hal: (1) menumbuhkan rasa ingin tahu siswa melalui teka-teki pola bilangan; (2) menyusun struktur materi dari pola konkret ke bentuk aljabar umum; (3) mengurutkan penyajian secara enaktif, ikonik, dan simbolik; serta (4) memberikan umpan balik korektif tepat saat siswa merumuskan hipotesis pola. Keempat komponen tersebut merupakan pilar utama teori instruksional Jerome Bruner, yaitu...",
                ans: "Predisposition to learn (motivasi/rasa ingin tahu), Structure of knowledge (struktur pengetahuan), Sequencing (urutan penyajian), dan Reinforcement (umpan balik/penguatan).",
                opts: cleanAndValidateOptions([
                    { text: "Predisposition to learn (motivasi/rasa ingin tahu), Structure of knowledge (struktur pengetahuan), Sequencing (urutan penyajian), dan Reinforcement (umpan balik/penguatan).", score: 1 },
                    { text: "Attention, Retention, Motor Reproduction, dan Vicarious Motivation.", score: 0 },
                    { text: "Sensorimotor, Preoperational, Concrete Operational, dan Formal Operational.", score: 0 },
                    { text: "Advance Organizer, Progressive Differentiation, Integrative Reconciliation, dan Subsumption.", score: 0 },
                    { text: "Physiological, Safety, Love/Belonging, dan Esteem.", score: 0 }
                ]),
                exp: "Dalam bukunya <em>Toward a Theory of Instruction</em>, <strong>Jerome Bruner</strong> merumuskan empat prinsip utama teori pembelajaran: (1) <em>Predisposition toward learning</em>, (2) <em>Structure of knowledge</em>, (3) <em>Effective sequencing</em>, dan (4) <em>Nature and pacing of rewards and punishments (feedback/reinforcement)</em>.",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Bruner)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI AUSUBEL — ROTE VS MEANINGFUL LEARNING):</strong><br>Siswa kelas IX mampu melafalkan dengan lancar bunyi Hukum Kekekalan Energi maupun rumus \\( E_m = E_p + E_k \\), tetapi mereka gagal total ketika diminta menjelaskan mengapa kecepatan roller coaster di titik terendah lintasan jauh lebih besar daripada di puncak lintasan. Menurut analisis David Ausubel, fenomena ini terjadi karena...",
                ans: "Siswa hanya mengalami Rote Learning (belajar hafalan) di mana informasi disimpan secara terisolasi dan arbitrer tanpa terhubung secara substantif dengan konsep energi potensial dan kinetik dalam struktur kognitifnya.",
                opts: cleanAndValidateOptions([
                    { text: "Siswa hanya mengalami Rote Learning (belajar hafalan) di mana informasi disimpan secara terisolasi dan arbitrer tanpa terhubung secara substantif dengan konsep energi potensial dan kinetik dalam struktur kognitifnya.", score: 1 },
                    { text: "Siswa belum mencapai tahap operasional konkret sehingga tidak mampu melihat pergerakan kereta roller coaster secara visual.", score: 0 },
                    { text: "Metode ekspositori guru selalu menghasilkan belajar hafalan karena pembelajaran bermakna hanya dapat dicapai melalui metode penemuan bebas.", score: 0 },
                    { text: "Rumus energi mekanik tidak memiliki keterkaitan konseptual dengan perubahan ketinggian dan kecepatan benda dalam kehidupan nyata.", score: 0 },
                    { text: "Siswa mengalami kekurangan penguatan positif (positive reinforcement) saat menyebutkan satuan Joule.", score: 0 }
                ]),
                exp: "<strong>David Ausubel</strong> membedakan dimensi <em>Rote vs. Meaningful Learning</em> dari dimensi <em>Reception vs. Discovery Learning</em>. Bahkan pembelajaran ekspositori/resepsi sekalipun akan menjadi <strong>Meaningful Learning</strong> apabila informasi baru dikaitkan secara non-arbitrer dan substantif dengan struktur kognitif siswa, bukan sekadar dihafal (<em>Rote Learning</em>).",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Ausubel)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI SKINNER — PROGRAMMED INSTRUCTION):</strong><br>Bu Vika mengembangkan media pembelajaran mandiri interaktif berbasis web untuk materi Tata Surya kelas VII. Materi dipecah menjadi unit-unit informasi kecil (<em>frames</em>), setiap unit diakhiri dengan satu pertanyaan cepat yang langsung memberikan konfirmasi benar/salah seketika setelah siswa menjawab, dan siswa dapat melaju sesuai kecepatan belajarnya masing-masing. Inovasi pembelajaran ini berakar langsung pada konsep B.F. Skinner, yaitu...",
                ans: "Programmed Instruction (Pembelajaran Terprogram) yang mengandalkan langkah-langkah kecil berurutan, respons aktif siswa, dan umpan balik segera (immediate reinforcement).",
                opts: cleanAndValidateOptions([
                    { text: "Programmed Instruction (Pembelajaran Terprogram) yang mengandalkan langkah-langkah kecil berurutan, respons aktif siswa, dan umpan balik segera (immediate reinforcement).", score: 1 },
                    { text: "Social Observational Modeling yang menekankan peniruan perilaku ilmuwan astronomi melalui tayangan biografi.", score: 0 },
                    { text: "Experiential Reflective Cycle yang menuntut siswa melakukan observasi langit malam secara berkelompok sebelum membaca teori.", score: 0 },
                    { text: "Socio-Cultural Scaffolding yang mengandalkan negosiasi makna melalui diskusi debat terbuka antarsiswa.", score: 0 },
                    { text: "Humanistic Self-Directed Learning yang membebaskan siswa menentukan sendiri kurikulum dan tujuan evaluasinya tanpa struktur.", score: 0 }
                ]),
                exp: "<strong>B.F. Skinner</strong> mengembangkan <strong>Programmed Instruction</strong> (dan <em>Teaching Machine</em>) berdasarkan prinsip analisis perilaku terapan: materi disusun dalam langkah-langkah kecil (<em>small frames</em>), menuntut respons aktif dari peserta didik, memberikan <strong>umpan balik/penguatan segera (immediate feedback)</strong>, dan memungkinkan kecepatan belajar individual (<em>self-paced</em>).",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Skinner)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI BANDURA — VICARIOUS REINFORCEMENT):</strong><br>Di kelas VII-A, Andre yang biasanya kurang tertib saat praktikum laboratorium melihat temannya, Gilang, mendapat apresiasi khusus dari guru IPA dan ditunjuk menjadi asisten laboratorium karena kedisiplinannya mematuhi prosedur keselamatan kerja (K3). Pada pertemuan berikutnya, Andre mulai mengenakan jas lab dengan rapi dan mematuhi seluruh prosedur keselamatan tanpa ditegur terlebih dahulu. Mekanisme belajar sosial Albert Bandura yang menjelaskan perubahan perilaku Andre adalah...",
                ans: "Vicarious Reinforcement (penguatan perwakilan/tak langsung), di mana pengamat meningkatkan perilaku tertentu setelah menyaksikan model memperoleh konsekuensi positif atas perilaku tersebut.",
                opts: cleanAndValidateOptions([
                    { text: "Vicarious Reinforcement (penguatan perwakilan/tak langsung), di mana pengamat meningkatkan perilaku tertentu setelah menyaksikan model memperoleh konsekuensi positif atas perilaku tersebut.", score: 1 },
                    { text: "Direct Negative Reinforcement, karena Andre terhindar dari hukuman pengeluaran dari ruang laboratorium IPA.", score: 0 },
                    { text: "Classical Extinction, karena perilaku tidak tertib Andre menghilang akibat tidak pernah ditanggapi oleh teman sekelasnya.", score: 0 },
                    { text: "Cognitive Disequilibration, karena Andre mengalami kebingungan konseptual saat membaca poster keselamatan laboratorium.", score: 0 },
                    { text: "Self-Punishment, karena Andre merasa bersalah secara moral setelah membandingkan dirinya dengan Gilang.", score: 0 }
                ]),
                exp: "Menurut <strong>Albert Bandura</strong>, individu tidak harus mengalami sendiri penguatan atau hukuman secara langsung untuk belajar. Melalui <strong>Vicarious Reinforcement</strong>, melihat orang lain (model) diberi penghargaan atas suatu perilaku akan meningkatkan kecenderungan pengamat untuk meniru perilaku yang sama.",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Bandura)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI MASLOW — APLIKASI HOLISTIK DI SEKOLAH):</strong><br>Sebuah SMP di daerah pinggiran menemukan bahwa banyak siswa kelas VII mengantuk pada jam pelajaran pertama, tidak membawa sarapan, dan tampak cemas karena sering dimarahi guru mata pelajaran ketika gagal menjawab pertanyaan di papan tulis. Kepala sekolah dan tim guru menyusun program terpadu: (1) program sarapan sehat bersama sebelum jam pertama, (2) kesepakatan budaya kelas 'salah adalah bagian dari belajar' tanpa cemoohan, dan (3) penghargaan atas kemajuan usaha setiap siswa. Urutan pemenuhan hierarki kebutuhan Maslow dalam program tersebut adalah...",
                ans: "Physiological Needs (sarapan sehat) → Safety & Belongingness Needs (iklim kelas aman tanpa cemoohan) → Esteem Needs (penghargaan atas kemajuan usaha).",
                opts: cleanAndValidateOptions([
                    { text: "Physiological Needs (sarapan sehat) → Safety & Belongingness Needs (iklim kelas aman tanpa cemoohan) → Esteem Needs (penghargaan atas kemajuan usaha).", score: 1 },
                    { text: "Self-Actualization → Esteem Needs → Safety Needs → Physiological Needs.", score: 0 },
                    { text: "Esteem Needs → Physiological Needs → Cognitive Needs → Aesthetic Needs.", score: 0 },
                    { text: "Safety Needs → Self-Actualization → Belongingness Needs → Physiological Needs.", score: 0 },
                    { text: "Belongingness Needs → Esteem Needs → Physiological Needs → Safety Needs.", score: 0 }
                ]),
                exp: "Program sekolah tersebut secara tepat mengikuti hierarki bawah-ke-atas <strong>Abraham Maslow</strong>: memenuhi <strong>kebutuhan fisiologis</strong> (nutrisi sarapan), membangun <strong>rasa aman psikologis dan penerimaan sosial</strong> (bebas cemoohan), lalu menumbuhkan <strong>kebutuhan penghargaan/kepercayaan diri</strong> (apresiasi kemajuan usaha).",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Maslow)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI ERIKSON — RESIDU TAHAP SEBELUMNYA PADA SISWA SMP):</strong><br>Kevin, siswa kelas VII yang baru lulus dari SD, selalu berkata: <em>'Saya pasti gagal, saya tidak pernah bisa mengerjakan tugas proyek seperti teman-teman lain'</em> setiap kali diberikan tugas keterampilan baru. Menurut Erik Erikson, sikap rendah diri dan rasa tidak kompeten yang terbawa dari masa usia sekolah dasar (6–12 tahun) ini mencerminkan hambatan resolusi pada tahap perkembangan sebelumnya, yaitu...",
                ans: "Industry vs. Inferiority (Ketekunan/Kompetensi vs. Rasa Rendah Diri), yang memengaruhi kepercayaan diri remaja saat memasuki eksplorasi identitas di jenjang SMP.",
                opts: cleanAndValidateOptions([
                    { text: "Industry vs. Inferiority (Ketekunan/Kompetensi vs. Rasa Rendah Diri), yang memengaruhi kepercayaan diri remaja saat memasuki eksplorasi identitas di jenjang SMP.", score: 1 },
                    { text: "Trust vs. Mistrust (Kepercayaan Dasar vs. Ketidakpercayaan), yang terjadi pada masa bayi tahun pertama kehidupan.", score: 0 },
                    { text: "Generativity vs. Stagnation (Generativitas vs. Stagnasi), yang merupakan krisis perkembangan pada masa dewasa madya.", score: 0 },
                    { text: "Integrity vs. Despair (Integritas vs. Keputusasaan), yang muncul pada fase lanjut usia saat merefleksikan kehidupan.", score: 0 },
                    { text: "Autonomy vs. Shame and Doubt (Otonomi vs. Rasa Malu), yang berfokus pada pengendalian kemandirian fisik masa batita.", score: 0 }
                ]),
                exp: "Dalam teori epigenetik <strong>Erik Erikson</strong>, kegagalan menyelesaikan krisis tahap keempat (<strong>Industry vs. Inferiority</strong> pada usia SD) menghasilkan perasaan tidak kompeten (<em>inferiority</em>) yang terbawa dan menghambat keberanian remaja dalam mengeksplorasi kompetensi pada tahap kelima (<em>Identity vs. Role Confusion</em>) di jenjang SMP.",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Erikson)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI KOHLBERG — METODE DISKUSI DILEMA MORAL):</strong><br>Untuk meningkatkan kematangan penalaran moral siswa kelas VIII yang mayoritas masih berada pada Tahap 2 (orientasi kepentingan pribadi/balas dendam) menuju tahap yang lebih tinggi, strategi pedagogis paling efektif yang direkomendasikan Lawrence Kohlberg dan pengikutnya (Blatt & Kohlberg) adalah...",
                ans: "Memfasilitasi diskusi kelompok kecil mengenai dilema moral kontekstual dengan menghadirkan argumen satu tingkat di atas tahap penalaran siswa saat ini (+1 stage exposure) untuk memicu disekuilibrium kognitif-moral.",
                opts: cleanAndValidateOptions([
                    { text: "Memfasilitasi diskusi kelompok kecil mengenai dilema moral kontekstual dengan menghadirkan argumen satu tingkat di atas tahap penalaran siswa saat ini (+1 stage exposure) untuk memicu disekuilibrium kognitif-moral.", score: 1 },
                    { text: "Mewajibkan seluruh siswa menghafal butir-butir tata tertib sekolah beserta daftar poin pelanggaran dan sanksinya secara berulang.", score: 0 },
                    { text: "Memberikan ceramah satu arah berisi nasihat filosofis tingkat pascakonvensional Tahap 6 yang abstrak agar siswa langsung melompat ke tahap tertinggi.", score: 0 },
                    { text: "Menghindari pembahasan kasus dilema nyata di kelas agar siswa tidak mempertanyakan otoritas peraturan yang berlaku.", score: 0 },
                    { text: "Memberikan hadiah materi setiap kali siswa melaporkan pelanggaran disiplin yang dilakukan oleh teman sebangkunya.", score: 0 }
                ]),
                exp: "Penelitian <strong>Lawrence Kohlberg</strong> (efek Blatt) menunjukkan bahwa perkembangan moral terstimulasi melalui <strong>konflik kognitif-moral</strong> dalam diskusi dilema moral, terutama ketika siswa terpapar argumen yang berada <strong>satu tahap di atas (+1 stage)</strong> tingkat penalaran moral mereka saat ini.",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Kohlberg)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI KOLB — GAYA BELAJAR CONVERGING):</strong><br>Dalam pembelajaran IPA dan Informatika kelas IX, Rafi sangat menyukai kegiatan eksperimen terstruktur untuk menguji teori, unggul dalam menemukan satu solusi praktis terbaik atas persoalan teknis (seperti memperbaiki rangkaian sensor yang galat), namun kurang tertarik pada diskusi curah pendapat emosional yang berlarut-larut. Menurut David Kolb, gaya belajar Rafi adalah...",
                ans: "Converging (perpaduan Abstract Conceptualization dan Active Experimentation), yang berorientasi pada aplikasi praktis ide, penalaran deduktif, dan pemecahan masalah teknis.",
                opts: cleanAndValidateOptions([
                    { text: "Converging (perpaduan Abstract Conceptualization dan Active Experimentation), yang berorientasi pada aplikasi praktis ide, penalaran deduktif, dan pemecahan masalah teknis.", score: 1 },
                    { text: "Diverging (perpaduan Concrete Experience dan Reflective Observation), yang berfokus pada imajinasi kreatif dan empati interpersonal.", score: 0 },
                    { text: "Assimilating (perpaduan Abstract Conceptualization dan Reflective Observation), yang lebih tertarik pada perumusan teori abstrak daripada aplikasi praktis.", score: 0 },
                    { text: "Accommodating (perpaduan Concrete Experience dan Active Experimentation), yang mengandalkan intuisi dan informasi dari orang lain daripada analisis logis.", score: 0 },
                    { text: "Reflective-Passive, yang menghindari seluruh aktivitas eksperimen laboratorium dan hanya membaca ringkasan materi.", score: 0 }
                ]),
                exp: "Menurut <strong>David Kolb</strong>, pembelajar dengan gaya <strong>Converging</strong> menggabungkan <em>Abstract Conceptualization (AC)</em> dan <em>Active Experimentation (AE)</em>. Mereka unggul dalam mengaplikasikan konsep/teori untuk memecahkan masalah praktis secara efektif dan biasanya menyukai tugas-tugas teknis.",
                cat: "Pedagogik SMP - Teori Belajar & Perkembangan (Kolb)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TAKSONOMI BLOOM REVISI — PENINGKATAN LEVEL KOGNITIF):</strong><br>Seorang guru IPS kelas VII ingin meningkatkan kualitas butir soal dari level kognitif <strong>Mengingat (C1)</strong> ke level <strong>Mengevaluasi (C5)</strong> pada materi aktivitas ekonomi dan kelangkaan sumber daya. Manakah rumusan pertanyaan yang paling tepat merepresentasikan level C5?",
                ans: "Disajikan dua kebijakan subsidi pemerintah untuk mengatasi kelangkaan pupuk di daerah pertanian, manakah kebijakan yang paling efektif dan berkeadilan bagi petani kecil? Berikan argumen kritis berdasarkan data dampak jangka panjangnya!",
                opts: cleanAndValidateOptions([
                    { text: "Disajikan dua kebijakan subsidi pemerintah untuk mengatasi kelangkaan pupuk di daerah pertanian, manakah kebijakan yang paling efektif dan berkeadilan bagi petani kecil? Berikan argumen kritis berdasarkan data dampak jangka panjangnya!", score: 1 },
                    { text: "Sebutkan empat faktor produksi utama yang memengaruhi kegiatan distribusi barang dari produsen ke konsumen!", score: 0 },
                    { text: "Jelaskan dengan bahasamu sendiri perbedaan antara kebutuhan primer, kebutuhan sekunder, dan kebutuhan tersier!", score: 0 },
                    { text: "Hitunglah besarnya harga keseimbangan pasar apabila diketahui fungsi permintaan \\( Q_d = 100 - 2P \\) dan fungsi penawaran \\( Q_s = -20 + 4P \\)!", score: 0 },
                    { text: "Buatlah poster kampanye ajakan menghemat penggunaan air bersih dan listrik di lingkungan sekolah!", score: 0 }
                ]),
                exp: "Pertanyaan yang meminta siswa <strong>memilih/menilai kebijakan paling efektif dan berkeadilan disertai argumen kritis berdasarkan kriteria dan bukti</strong> berada pada level <strong>Mengevaluasi (C5)</strong>. Pilihan lainnya masing-masing merepresentasikan C1 (menyebutkan), C2 (menjelaskan perbedaan), C3 (menghitung), dan C6 (membuat produk poster).",
                cat: "Pedagogik SMP - Perencanaan Pembelajaran (Bloom Revisi)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (PERUMUSAN TUJUAN ABCD — ASPEK PSIKOMOTORIK & KOGNITIF):</strong><br>Dalam pembelajaran Seni Musik kelas VIII, guru ingin merumuskan tujuan pembelajaran yang mengintegrasikan keterampilan memainkan alat musik melodis dengan ketepatan ritme. Rumusan tujuan berikut yang memenuhi seluruh kriteria <strong>Audience, Behavior, Condition, dan Degree</strong> secara presisi adalah...",
                ans: "Dengan membaca partitur lagu daerah berbirama \\( 4/4 \\), peserta didik kelas VIII mampu memainkan melodi utama menggunakan pianika sesuai tempo dan ketepatan nada minimal \\( 85\\% \\) benar.",
                opts: cleanAndValidateOptions([
                    { text: "Dengan membaca partitur lagu daerah berbirama \\( 4/4 \\), peserta didik kelas VIII mampu memainkan melodi utama menggunakan pianika sesuai tempo dan ketepatan nada minimal \\( 85\\% \\) benar.", score: 1 },
                    { text: "Peserta didik kelas VIII diharapkan dapat mengapresiasi keindahan lagu-lagu daerah Nusantara dengan penuh rasa bangga dan cinta tanah air.", score: 0 },
                    { text: "Melalui latihan rutin di rumah, siswa mampu menguasai alat musik pianika secara profesional tanpa melakukan kesalahan sedikit pun.", score: 0 },
                    { text: "Guru mengajarkan cara membaca notasi balok berbirama \\( 4/4 \\) agar peserta didik kelas VIII mengetahui letak nada pada tuts pianika.", score: 0 },
                    { text: "Peserta didik mampu memainkan lagu daerah menggunakan alat musik melodis dengan penuh penghayatan estetika dan ekspresi yang baik.", score: 0 }
                ]),
                exp: "Rumusan tersebut memuat keempat unsur secara eksplisit dan terukur: <strong>C</strong> = <em>Dengan membaca partitur lagu daerah berbirama \\( 4/4 \\)</em>; <strong>A</strong> = <em>peserta didik kelas VIII</em>; <strong>B</strong> = <em>mampu memainkan melodi utama menggunakan pianika</em>; dan <strong>D</strong> = <em>sesuai tempo dan ketepatan nada minimal \\( 85\\% \\) benar</em>.",
                cat: "Pedagogik SMP - Perencanaan Pembelajaran (ABCD)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (UbD — DESAIN TUGAS KINERJA GRASPS):</strong><br>Pada tahap 2 <em>Understanding by Design (UbD)</em>, guru IPA kelas IX merancang asesmen autentik menggunakan kerangka <strong>GRASPS</strong> (<em>Goal, Role, Audience, Situation, Product/Performance, Standards</em>) untuk materi bioteknologi pangan konvensional. Contoh rancangan tugas kinerja yang paling tepat menerapkan kerangka GRASPS adalah...",
                ans: "Siswa berperan sebagai konsultan pangan muda (Role) yang diminta menyusun proposal produk fermentasi lokal higienis dan terjangkau (Product/Goal) bagi pelaku UMKM desa (Audience) dalam menghadapi masalah melimpahnya hasil panen singkong (Situation), yang dinilai berdasarkan rubrik keamanan pangan, efisiensi proses fermentasi, dan kelayakan usaha (Standards).",
                opts: cleanAndValidateOptions([
                    { text: "Siswa berperan sebagai konsultan pangan muda (Role) yang diminta menyusun proposal produk fermentasi lokal higienis dan terjangkau (Product/Goal) bagi pelaku UMKM desa (Audience) dalam menghadapi masalah melimpahnya hasil panen singkong (Situation), yang dinilai berdasarkan rubrik keamanan pangan, efisiensi proses fermentasi, dan kelayakan usaha (Standards).", score: 1 },
                    { text: "Siswa mengerjakan 40 butir soal pilihan ganda dan 5 soal uraian tertutup mengenai nama mikroorganisme yang berperan dalam pembuatan tempe, tape, dan yoghurt.", score: 0 },
                    { text: "Siswa menyalin langkah-langkah pembuatan tape singkong dari buku paket IPA ke dalam buku catatan praktikum lalu menyerahkannya untuk diberi nilai tanda tangan.", score: 0 },
                    { text: "Siswa menonton video proses pembuatan keju modern di pabrik luar negeri kemudian menuliskan ringkasan satu halaman mengenai alat-alat pabrik tersebut.", score: 0 },
                    { text: "Siswa menghafalkan klasifikasi ilmiah jamur Rhizopus oryzae dan Saccharomyces cerevisiae untuk diujikan secara lisan satu per satu di meja guru.", score: 0 }
                ]),
                exp: "Kerangka <strong>GRASPS</strong> dalam <strong>Understanding by Design (UbD)</strong> dirancang untuk menciptakan tugas kinerja autentik dunia nyata yang mencakup <em>Goal, Role, Audience, Situation, Product/Performance, dan Standards for Success</em>.",
                cat: "Pedagogik SMP - Perencanaan Pembelajaran (UbD)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (CONSTRUCTIVE ALIGNMENT — AUDIT PERANGKAT AJAR):</strong><br>Seorang pengawas sekolah menelaah modul ajar Bahasa Indonesia kelas VII dengan rincian:<br>- <strong>Tujuan (ILO):</strong> Peserta didik mampu mengkritisi penggunaan bahasa persuasif pada iklan layanan masyarakat.<br>- <strong>Aktivitas (TLA):</strong> Siswa secara berkelompok membedah struktur dan diksi berbagai iklan layanan masyarakat serta berdebat mengenai efektivitas pesan moralnya.<br>- <strong>Asesmen (AT):</strong> Siswa diminta membuat poster iklan layanan masyarakat bertema anti-perundungan.<br>Berdasarkan prinsip <em>Constructive Alignment</em> John Biggs, evaluasi yang paling tepat terhadap perangkat ajar tersebut adalah...",
                ans: "Aktivitas (TLA) sudah selaras dengan Tujuan (ILO), tetapi Asesmen (AT) mengalami pergeseran fokus karena menilai keterampilan memproduksi poster (C6) alih-alih mengukur kemampuan mengkritisi teks iklan (C5).",
                opts: cleanAndValidateOptions([
                    { text: "Aktivitas (TLA) sudah selaras dengan Tujuan (ILO), tetapi Asesmen (AT) mengalami pergeseran fokus karena menilai keterampilan memproduksi poster (C6) alih-alih mengukur kemampuan mengkritisi teks iklan (C5).", score: 1 },
                    { text: "Ketiga komponen sudah selaras sempurna karena tingkat kognitif C6 pada asesmen otomatis mencakup kemampuan C5 pada tujuan pembelajaran.", score: 0 },
                    { text: "Tujuan pembelajaran (ILO) harus diubah menjadi 'menggambar poster' agar sesuai dengan asesmen tanpa perlu mengubah aktivitas debat di kelas.", score: 0 },
                    { text: "Aktivitas (TLA) tidak selaras dengan tujuan karena kemampuan mengkritisi hanya dapat dilatih melalui penugasan individu secara tertulis.", score: 0 },
                    { text: "Asesmen membuat poster sudah sangat valid untuk mengukur kemampuan mengkritisi asalkan guru menilai keindahan warna dan tipografi posternya.", score: 0 }
                ]),
                exp: "Dalam <strong>Constructive Alignment</strong>, asesmen harus secara langsung memverifikasi tercapainya kata kerja pada <em>Intended Learning Outcomes (ILO)</em>. Jika ILO-nya adalah <em>mengkritisi iklan (C5)</em>, maka asesmen harus berupa tugas mengkritisi/mengevaluasi iklan dengan kriteria rubrik analitik, bukan sekadar membuat poster (C6) yang bisa dinilai tinggi karena aspek visualnya meski analisis kritisnya lemah.",
                cat: "Pedagogik SMP - Perencanaan Pembelajaran (Constructive Alignment)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (9 PERISTIWA BELAJAR GAGNE — RANGKAIAN UTUH):</strong><br>Bu Nita menyusun alur RPP mata pelajaran IPS kelas VII tentang Interaksi Antarruang sebagai berikut:<br>(1) Menayangkan video kemacetan arus distribusi sayuran akibat longsor jalur pegunungan; (2) Menyampaikan tujuan pembelajaran; (3) Mengajukan tanya jawab tentang materi kondisi geografis Indonesia pada bab sebelumnya; (4) Menyajikan peta konsep dan materi inti konektivitas antarruang; (5) Membimbing siswa menganalisis studi kasus menggunakan LKPD berstruktur; (6) Meminta kelompok mempresentasikan hasil analisis; (7) Memberikan penguatan dan koreksi konsep; (8) Memberikan kuis evaluasi individu; (9) Menugaskan proyek pemetaan potensi komoditas desa sekitar.<br>Alur pembelajaran Bu Nita tersebut mencerminkan penerapan secara sistematis teori perencanaan pembelajaran dari...",
                ans: "Robert Gagne (Nine Events of Instruction) yang menyelaraskan kondisi eksternal pembelajaran dengan proses kognitif internal pemrosesan informasi siswa.",
                opts: cleanAndValidateOptions([
                    { text: "Robert Gagne (Nine Events of Instruction) yang menyelaraskan kondisi eksternal pembelajaran dengan proses kognitif internal pemrosesan informasi siswa.", score: 1 },
                    { text: "David Kolb (Experiential Learning Cycle) yang berfokus pada empat kuadran gaya belajar berdasarkan pengalaman konkret.", score: 0 },
                    { text: "Lawrence Kohlberg (Moral Development Stages) yang bertujuan meningkatkan penalaran etika keadilan sosial siswa.", score: 0 },
                    { text: "Erik Erikson (Psychosocial Development) yang berfokus pada penyelesaian krisis identitas diri remaja.", score: 0 },
                    { text: "Abraham Maslow (Hierarchy of Needs) yang mengurutkan pemenuhan kebutuhan fisiologis hingga aktualisasi diri.", score: 0 }
                ]),
                exp: "Kesembilan langkah dalam skenario RPP Bu Nita secara tepat mengikuti urutan <strong>Nine Events of Instruction</strong> dari <strong>Robert Gagne</strong>: (1) <em>Gaining attention</em>, (2) <em>Informing learners of the objective</em>, (3) <em>Stimulating recall of prior learning</em>, (4) <em>Presenting the stimulus</em>, (5) <em>Providing learning guidance</em>, (6) <em>Eliciting performance</em>, (7) <em>Providing feedback</em>, (8) <em>Assessing performance</em>, dan (9) <em>Enhancing retention and transfer</em>.",
                cat: "Pedagogik SMP - Perencanaan Pembelajaran (Gagne)"
            }
        ];
    
        soalPKhususA.forEach((item) => {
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

    //model & strategi pembelajaran (PBL, PjBL, Discovery, Jigsaw, CTL, Flipped Classroom, Pembelajaran Tematik), pembelajaran berdiferensiasi & inklusif (UDL, TaRL)
    const soalPKhususB = [
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PBL):</strong><br>Bu Ratna, guru IPA kelas VIII SMP, mengawali pembelajaran materi Sistem Ekskresi dengan menampilkan data peningkatan kasus gagal ginjal akut pada remaja akibat konsumsi minuman berpemanis dalam kemasan. Siswa diminta merumuskan pertanyaan investigasi dan menganalisis penyebab biologisnya secara berkelompok.<br>Langkah sintaks <em>Problem Based Learning</em> (PBL) yang sedang dilaksanakan Bu Ratna beserta tujuan pedagogis utamanya adalah...",
            ans: "Orientasi peserta didik pada masalah; bertujuan membangun motivasi intrinsik dan relevansi kontekstual sebelum penyelidikan.",
            opts: cleanAndValidateOptions([
                { text: "Orientasi peserta didik pada masalah; bertujuan membangun motivasi intrinsik dan relevansi kontekstual sebelum penyelidikan.", score: 1 },
                { text: "Mengorganisasikan peserta didik untuk belajar; bertujuan membagi tugas hafalan anatomi ginjal.", score: 0 },
                { text: "Membimbing penyelidikan individu maupun kelompok; bertujuan menguji hipotesis melalui praktikum laboratorium.", score: 0 },
                { text: "Mengembangkan dan menyajikan hasil karya; bertujuan melatih keterampilan presentasi ilmiah di depan kelas.", score: 0 },
                { text: "Menganalisis dan mengevaluasi proses pemecahan masalah; bertujuan memberikan skor akhir pada laporan siswa.", score: 0 }
            ]),
            exp: "Fase pertama dalam sintaks PBL adalah <strong>orientasi peserta didik pada masalah</strong>. Guru menyajikan fenomena autentik yang dekat dengan kehidupan remaja SMP untuk memicu rasa ingin tahu dan merumuskan masalah yang akan dipecahkan.",
            cat: "Pedagogik SMP - Model Pembelajaran (PBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PjBL):</strong><br>Pak Dimas, guru Prakarya dan Informatika kelas IX SMP, merancang proyek pembuatan alat penyiram tanaman otomatis berbasis mikrokontroler sederhana selama 4 minggu. Pada minggu kedua, beberapa kelompok mengalami kendala sensor kelembaban tanah tidak terbaca sehingga jadwal perakitan terancam mundur.<br>Tindakan yang paling tepat dilakukan Pak Dimas sesuai tahapan <em>Project Based Learning</em> (PjBL) adalah...",
            ans: "Melakukan monitoring keaktifan dan perkembangan proyek melalui jurnal log harian serta memfasilitasi pemecahan kendala teknis tanpa mengambil alih pengerjaan.",
            opts: cleanAndValidateOptions([
                { text: "Melakukan monitoring keaktifan dan perkembangan proyek melalui jurnal log harian serta memfasilitasi pemecahan kendala teknis tanpa mengambil alih pengerjaan.", score: 1 },
                { text: "Menghentikan proyek pembuatan alat dan menggantinya dengan soal tes tertulis mengenai teori mikrokontroler.", score: 0 },
                { text: "Memperbaiki langsung rangkaian kabel dan kode program kelompok yang bermasalah agar proyek selesai tepat waktu.", score: 0 },
                { text: "Menunda penilaian proyek hingga semester berikutnya tanpa memberikan pendampingan khusus.", score: 0 },
                { text: "Memberikan nilai maksimal kepada kelompok yang membeli modul rakitan jadi agar tidak menghambat jadwal presentasi.", score: 0 }
            ]),
            exp: "Pada fase <strong>memonitor keaktifan dan perkembangan proyek</strong> dalam PjBL, guru berperan sebagai fasilitator yang memantau progres menggunakan rubrik/jurnal serta memberikan <em>scaffolding</em> ketika siswa menemui hambatan teknis.",
            cat: "Pedagogik SMP - Model Pembelajaran (PjBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (DISCOVERY LEARNING):</strong><br>Perhatikan skema alur pembelajaran Matematika kelas VII SMP pada materi Hubungan Sudut pada Dua Garis Sejajar yang Dipotong Garis Transversal berikut:<div style='margin: 12px 0; text-align: center;'><svg width='340' height='105' viewBox='0 0 340 105' xmlns='http://www.w3.org/2000/svg'><rect x='5' y='20' width='72' height='55' rx='8' fill='#4F46E5'/><text x='41' y='44' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>1. Stimulasi</text><text x='41' y='58' fill='#E0E7FF' font-size='8' text-anchor='middle'>Foto Rel Kereta</text><path d='M 80 48 L 93 48' stroke='#334155' stroke-width='2'/><rect x='95' y='20' width='72' height='55' rx='8' fill='#0284C7'/><text x='131' y='44' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>2. Identifikasi</text><text x='131' y='58' fill='#E0F2FE' font-size='8' text-anchor='middle'>Dugaan Sudut</text><path d='M 170 48 L 183 48' stroke='#334155' stroke-width='2'/><rect x='185' y='20' width='72' height='55' rx='8' fill='#059669'/><text x='221' y='44' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>3. Pengumpulan</text><text x='221' y='58' fill='#D1FAE5' font-size='8' text-anchor='middle'>Ukur Busur</text><path d='M 260 48 L 273 48' stroke='#334155' stroke-width='2'/><rect x='275' y='20' width='60' height='55' rx='8' fill='#D97706'/><text x='305' y='44' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>4. Tahap X</text><text x='305' y='58' fill='#FEF3C7' font-size='8' text-anchor='middle'>Tabulasi Data</text></svg></div>Setelah siswa mengukur besar sudut-sudut sehadap menggunakan busur derajat dan mencatatnya pada lembar kerja, aktivitas pada <strong>Tahap X</strong> dalam model <em>Discovery Learning</em> adalah...",
            ans: "Pengolahan data (data processing) dengan mengklasifikasikan pasangan sudut yang besarnya sama sebelum dilakukan pembuktian.",
            opts: cleanAndValidateOptions([
                { text: "Pengolahan data (data processing) dengan mengklasifikasikan pasangan sudut yang besarnya sama sebelum dilakukan pembuktian.", score: 1 },
                { text: "Menarik simpulan umum (generalization) langsung tanpa memeriksa ketepatan hasil pengukuran busur.", score: 0 },
                { text: "Pemberian rangsangan ulang (stimulation) dengan mengganti topik pembelajaran ke bangun ruang sisi lengkung.", score: 0 },
                { text: "Pembuktian (verification) melalui ceramah satu arah oleh guru mengenai aksioma geometri Euclid.", score: 0 },
                { text: "Evaluasi sumatif individu untuk menentukan peringkat nilai harian siswa di kelas.", score: 0 }
            ]),
            exp: "Urutan sintaks <em>Discovery Learning</em> menurut Bruner meliputi: (1) <em>Stimulation</em>, (2) <em>Problem Statement</em>, (3) <em>Data Collection</em>, (4) <strong>Data Processing</strong> (mengolah/mentabulasi hasil pengukuran), (5) <em>Verification</em>, dan (6) <em>Generalization</em>.",
            cat: "Pedagogik SMP - Model Pembelajaran (Discovery)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (JIGSAW):</strong><br>Bu Sari mengajar IPS kelas VIII SMP dengan topik Dampak Perubahan Iklim Global terhadap Sektor Pertanian, Kelautan, Kesehatan, dan Ekonomi. Ia membagi 32 siswa menjadi 8 kelompok asal beranggotakan 4 orang. Setiap anggota mendapat nomor 1 hingga 4 untuk membahas satu sektor spesifik.<br>Mekanisme pelaksanaan tahap <strong>Kelompok Ahli (Expert Group)</strong> yang paling efektif agar tidak terjadi miskonsepsi saat kembali ke kelompok asal adalah...",
            ans: "Siswa bernomor sama berkumpul menganalisis bahan bacaan terstruktur, berdiskusi menyepakati poin kunci, dan diverifikasi pemahamannya oleh guru sebelum kembali ke kelompok asal.",
            opts: cleanAndValidateOptions([
                { text: "Siswa bernomor sama berkumpul menganalisis bahan bacaan terstruktur, berdiskusi menyepakati poin kunci, dan diverifikasi pemahamannya oleh guru sebelum kembali ke kelompok asal.", score: 1 },
                { text: "Siswa bernomor sama langsung mengerjakan tes individu secara diam-diam tanpa berdiskusi satu sama lain.", score: 0 },
                { text: "Setiap siswa tetap duduk di kelompok asalnya dan membaca keempat materi sektor secara mandiri hingga jam pelajaran berakhir.", score: 0 },
                { text: "Guru menunjuk satu perwakilan kelas untuk membacakan rangkuman seluruh sektor di depan papan tulis.", score: 0 },
                { text: "Kelompok ahli hanya membahas materi yang paling mudah dan mengabaikan sektor ekonomi yang dianggap sulit.", score: 0 }
            ]),
            exp: "Kunci keberhasilan model kooperatif <strong>Jigsaw</strong> terletak pada validitas penguasaan materi di <em>Expert Group</em>. Guru wajib memfasilitasi lembar panduan diskusi dan memverifikasi pemahaman kelompok ahli agar tidak menularkan konsep yang keliru kepada rekan di kelompok asal.",
            cat: "Pedagogik SMP - Strategi Kooperatif (Jigsaw)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (CTL):</strong><br>Pak Hendra, guru Matematika kelas VIII SMP, mengajarkan konsep Sistem Persamaan Linear Dua Variabel (SPLDV) seperti \\( 2x + 3y = 19.000 \\) dan \\( x + 2y = 11.000 \\). Alih-alih langsung memberikan rumus eliminasi, ia mengajak siswa menganalisis struk belanja kantin sekolah yang berisi kombinasi harga paket alat tulis dan buku.<br>Komponen utama <em>Contextual Teaching and Learning</em> (CTL) yang tercermin saat siswa mengaitkan harga barang nyata dengan simbol variabel matematika adalah...",
            ans: "Konstruktivisme (Constructivism) dan Pemodelan (Modeling) yang menghubungkan pengalaman empiris siswa dengan konsep abstrak.",
            opts: cleanAndValidateOptions([
                { text: "Konstruktivisme (Constructivism) dan Pemodelan (Modeling) yang menghubungkan pengalaman empiris siswa dengan konsep abstrak.", score: 1 },
                { text: "Drilling dan menghafal langkah algoritmik eliminasi-substitusi secara berulang tanpa konteks.", score: 0 },
                { text: "Penilaian autentik (Authentic Assessment) yang hanya dilakukan melalui ujian pilihan ganda akhir semester.", score: 0 },
                { text: "Pembelajaran individualistis yang melarang siswa berdiskusi mengenai variasi harga di kantin sekolah.", score: 0 },
                { text: "Pemberian hukuman bagi siswa yang belum mampu mengubah soal cerita menjadi bentuk aljabar formal.", score: 0 }
            ]),
            exp: "Dalam pendekatan <strong>CTL</strong>, komponen <em>Constructivism</em> mendorong siswa membangun sendiri pemahaman melalui pengalaman nyata (struk kantin), sedangkan <em>Modeling</em> membantu memodelkan situasi konkret menjadi representasi matematis SPLDV.",
            cat: "Pedagogik SMP - Pendekatan Kontekstual (CTL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (FLIPPED CLASSROOM):</strong><br>Bu Nadia, guru Bahasa Inggris kelas IX SMP, menerapkan <em>Flipped Classroom</em> pada materi <em>Narrative Text</em>. Ia mengunggah video interaktif berdurasi 7 menit dan kuis pemantik di LMS sebelum pertemuan tatap muka. Namun, saat di kelas, ditemukan 30% siswa belum menonton video karena keterbatasan kuota internet di rumah.<br>Solusi pedagogis yang paling inklusif dan responsif dilakukan Bu Nadia adalah...",
            ans: "Menyediakan stasiun belajar mandiri (learning station) dengan perangkat sekolah/ringkasan cetak selama 10 menit awal bagi siswa yang belum mengakses video, sementara siswa lain memulai diskusi analisis struktur teks.",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan stasiun belajar mandiri (learning station) dengan perangkat sekolah/ringkasan cetak selama 10 menit awal bagi siswa yang belum mengakses video, sementara siswa lain memulai diskusi analisis struktur teks.", score: 1 },
                { text: "Mengeluarkan 30% siswa tersebut dari kelas sebagai konsekuensi disiplin karena tidak mengerjakan tugas pra-kelas.", score: 0 },
                { text: "Mengulang pemutaran video dan menceramahkan seluruh materi dari awal selama satu jam pelajaran penuh.", score: 0 },
                { text: "Membatalkan seluruh kegiatan diskusi kelompok dan menggantinya dengan menyalin teks dari buku paket.", score: 0 },
                { text: "Memberikan nilai nol pada aspek keterampilan berbicara bagi siswa yang mengalami kendala kuota internet.", score: 0 }
            ]),
            exp: "Prinsip <strong>Flipped Classroom</strong> menuntut fleksibilitas akses materi asinkron. Ketika terjadi kesenjangan akses digital, guru menyediakan jalur alternatif cepat di awal sesi luring agar seluruh siswa siap mengikuti aktivitas tingkat tinggi (HOTS) di kelas.",
            cat: "Pedagogik SMP - Flipped Classroom"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PEMBELAJARAN TERPADU / TEMATIK SMP):</strong><br>Tim guru IPA, IPS, dan Bahasa Indonesia kelas VII SMP merancang pembelajaran terpadu bertema <em>'Konservasi Air Bersih di Lingkungan Sekolah'</em>. IPA mengkaji filtrasi dan kualitas air, IPS menganalisis perilaku konsumsi air warga sekolah, dan Bahasa Indonesia membimbing penulisan laporan eksposisi persuasif.<br>Model keterpaduan kurikulum menurut Robin Fogarty yang paling sesuai dengan kolaborasi lintas mata pelajaran tersebut adalah...",
            ans: "Model Webbed (Jaring Laba-laba), karena menggunakan satu tema sentral untuk memadukan konsep dan keterampilan dari beberapa disiplin ilmu.",
            opts: cleanAndValidateOptions([
                { text: "Model Webbed (Jaring Laba-laba), karena menggunakan satu tema sentral untuk memadukan konsep dan keterampilan dari beberapa disiplin ilmu.", score: 1 },
                { text: "Model Fragmented (Terpisah), karena setiap mata pelajaran diajarkan secara terisolasi tanpa tema penghubung.", score: 0 },
                { text: "Model Connected (Terhubung), karena hanya menghubungkan dua topik dalam satu mata pelajaran IPA saja.", score: 0 },
                { text: "Model Nested (Tersarang), karena satu guru menyisipkan keterampilan sosial dalam satu mata pelajaran tunggal.", score: 0 },
                { text: "Model Immersed (Terbenam), karena siswa merancang seluruh kurikulum sendiri tanpa bimbingan tim guru.", score: 0 }
            ]),
            exp: "Pada jenjang SMP, pembelajaran tematik/terpadu lintas mata pelajaran paling efektif menggunakan model <strong>Webbed</strong> (jaring laba-laba), yakni menentukan satu tema kontekstual sentral lalu memetakan kompetensi dasar dari berbagai mata pelajaran terkait.",
            cat: "Pedagogik SMP - Pembelajaran Tematik/Terpadu"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (DIFERENSIASI KONTEN):</strong><br>Perhatikan grafik hasil asesmen diagnostik kesiapan belajar (<em>readiness</em>) 30 siswa kelas VIII SMP pada materi Teks Persuasi berikut:<div style='margin: 12px 0; text-align: center;'><svg width='320' height='120' viewBox='0 0 320 120' xmlns='http://www.w3.org/2000/svg'><line x1='45' y1='95' x2='300' y2='95' stroke='#64748B' stroke-width='2'/><line x1='45' y1='15' x2='45' y2='95' stroke='#64748B' stroke-width='2'/><rect x='65' y='55' width='55' height='40' fill='#F59E0B' rx='4'/><text x='92' y='50' fill='#B45309' font-size='9' font-weight='bold' text-anchor='middle'>8 Siswa</text><text x='92' y='108' fill='#334155' font-size='9' text-anchor='middle'>Perlu Bimbingan</text><rect x='145' y='30' width='55' height='65' fill='#3B82F6' rx='4'/><text x='172' y='25' fill='#1D4ED8' font-size='9' font-weight='bold' text-anchor='middle'>14 Siswa</text><text x='172' y='108' fill='#334155' font-size='9' text-anchor='middle'>Cukup Mahir</text><rect x='225' y='55' width='55' height='40' fill='#10B981' rx='4'/><text x='252' y='50' fill='#047857' font-size='9' font-weight='bold' text-anchor='middle'>8 Siswa</text><text x='252' y='108' fill='#334155' font-size='9' text-anchor='middle'>Sangat Mahir</text></svg></div>Strategi <strong>diferensiasi konten</strong> yang paling tepat dirancang guru untuk memfasilitasi ketiga kelompok kesiapan belajar tersebut adalah...",
            ans: "Menyediakan teks persuasi pendek bergambar dengan glosarium untuk kelompok perlu bimbingan, artikel berita remaja untuk kelompok cukup mahir, dan tajuk rencana kompleks untuk kelompok sangat mahir.",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan teks persuasi pendek bergambar dengan glosarium untuk kelompok perlu bimbingan, artikel berita remaja untuk kelompok cukup mahir, dan tajuk rencana kompleks untuk kelompok sangat mahir.", score: 1 },
                { text: "Memberikan tajuk rencana akademik yang sama kepada seluruh siswa namun membedakan standar nilai ketuntasannya.", score: 0 },
                { text: "Meminta 8 siswa kelompok sangat mahir menggantikan peran guru mengajar di depan kelas sepanjang pertemuan.", score: 0 },
                { text: "Mengelompokkan 8 siswa perlu bimbingan di ruang terpisah dan menurunkan tujuan pembelajaran mereka ke jenjang SD.", score: 0 },
                { text: "Memberikan kebebasan memilih warna kertas tugas tanpa menyesuaikan tingkat kompleksitas bahan bacaan.", score: 0 }
            ]),
            exp: "<strong>Diferensiasi konten</strong> berdasarkan kesiapan belajar (<em>readiness</em>) dilakukan dengan menyesuaikan tingkat kompleksitas, kedalaman, dan format sumber belajar (scaffolding materi) sambil tetap mengarah pada capaian pembelajaran yang sama.",
            cat: "Pedagogik SMP - Pembelajaran Berdiferensiasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (UNIVERSAL DESIGN FOR LEARNING / UDL):</strong><br>Di kelas VII SMP terdapat seorang peserta didik <em>low vision</em> (penglihatan terbatas) dan dua peserta didik dengan hambatan pemrosesan auditori ringan. Guru IPS akan mengajarkan materi Interaksi Keruangan Antarwilayah di Indonesia.<br>Penerapan prinsip <strong>Multiple Means of Representation</strong> dalam kerangka <em>Universal Design for Learning</em> (UDL) yang paling tepat adalah...",
            ans: "Menyajikan peta tematik beresolusi tinggi dengan kontras warna tajam yang dapat diperbesar secara digital, dilengkapi transkrip teks terstruktur dan narasi audio yang jelas.",
            opts: cleanAndValidateOptions([
                { text: "Menyajikan peta tematik beresolusi tinggi dengan kontras warna tajam yang dapat diperbesar secara digital, dilengkapi transkrip teks terstruktur dan narasi audio yang jelas.", score: 1 },
                { text: "Hanya menggunakan buku cetak standar berukuran huruf kecil agar seluruh siswa terbiasa dengan standar ujian nasional.", score: 0 },
                { text: "Membebaskan siswa low vision dan hambatan auditori dari seluruh kegiatan belajar IPS di kelas.", score: 0 },
                { text: "Menyampaikan materi sepenuhnya melalui video tanpa teks takarir (subtitle) dan tanpa deskripsi visual.", score: 0 },
                { text: "Meminta siswa berkebutuhan khusus tersebut pindah ke sekolah luar biasa agar tidak memperlambat ritme kelas.", score: 0 }
            ]),
            exp: "Prinsip pertama UDL, <strong>Multiple Means of Representation</strong> ('apa' yang dipelajari), memastikan informasi disajikan dalam beragam modalitas (visual kontras tinggi, teks digital yang dapat diperbesar, dan audio/takarir) sejak awal perencanaan sehingga aksesibel bagi semua siswa.",
            cat: "Pedagogik SMP - Pendidikan Inklusif (UDL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEACHING AT THE RIGHT LEVEL / TaRL):</strong><br>Pada awal semester, guru Matematika kelas VII SMP menemukan bahwa dari 36 siswa, terdapat 10 siswa yang belum menguasai operasi hitung bilangan bulat negatif dan pecahan dasar, meskipun kurikulum menuntut materi Persamaan Linear Satu Variabel.<br>Implementasi pendekatan <em>Teaching at the Right Level</em> (TaRL) yang paling tepat dilakukan guru adalah...",
            ans: "Melakukan asesmen awal numerasi, mengelompokkan siswa secara fleksibel berdasarkan tingkat capaian kompetensi saat ini, dan memberikan intervensi bertahap sesuai level masing-masing sebelum masuk ke materi inti.",
            opts: cleanAndValidateOptions([
                { text: "Melakukan asesmen awal numerasi, mengelompokkan siswa secara fleksibel berdasarkan tingkat capaian kompetensi saat ini, dan memberikan intervensi bertahap sesuai level masing-masing sebelum masuk ke materi inti.", score: 1 },
                { text: "Tetap mengajarkan materi Persamaan Linear Satu Variabel sesuai jadwal silabus tanpa peduli pada prasyarat bilangan bulat.", score: 0 },
                { text: "Mengelompokkan siswa secara permanen sepanjang tahun ajaran berdasarkan nilai rapor SD dengan label 'kelas lambat'.", score: 0 },
                { text: "Memberikan 100 soal latihan pecahan sebagai pekerjaan rumah harian tanpa bimbingan konsep konkret.", score: 0 },
                { text: "Menyarankan orang tua agar anak-anak tersebut mengulang kembali pendidikan di jenjang Sekolah Dasar.", score: 0 }
            ]),
            exp: "Inti pendekatan <strong>TaRL</strong> adalah mengajar berdasarkan tingkat kemampuan aktual peserta didik (bukan semata-mata usia atau kelas) melalui asesmen awal, pengelompokan dinamis/fleksibel, dan pembelajaran terarah untuk menutup kesenjangan fondasi kompetensi.",
            cat: "Pedagogik SMP - Pembelajaran Inklusif (TaRL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PBL - PENYELIDIKAN):</strong><br>Dalam pembelajaran IPA kelas IX SMP tentang Pewarisan Sifat, kelompok siswa menyelidiki fenomena kelainan buta warna dalam silsilah keluarga fiktif. Pada tahap <em>membimbing penyelidikan individu maupun kelompok</em>, siswa kebingungan menentukan genotipe pembawa (<em>carrier</em>) pada perempuan \\( X^B X^b \\).<br>Bentuk <em>scaffolding</em> pedagogis yang paling sesuai dengan peran guru dalam PBL adalah...",
            ans: "Mengajukan pertanyaan penuntun (probing questions) terkait sifat terpaut kromosom X dan menyediakan bagan persilangan parsial agar siswa menemukan sendiri polanya.",
            opts: cleanAndValidateOptions([
                { text: "Mengajukan pertanyaan penuntun (probing questions) terkait sifat terpaut kromosom X dan menyediakan bagan persilangan parsial agar siswa menemukan sendiri polanya.", score: 1 },
                { text: "Langsung menuliskan jawaban genotipe lengkap di lembar kerja kelompok tersebut agar diskusi cepat selesai.", score: 0 },
                { text: "Meminta kelompok tersebut menyalin hasil pekerjaan kelompok lain yang sudah selesai lebih dahulu.", score: 0 },
                { text: "Menegur siswa karena dianggap tidak membaca buku paket sebelum masuk ke laboratorium IPA.", score: 0 },
                { text: "Mengganti studi kasus buta warna dengan soal hafalan definisi dominan dan resesif.", score: 0 }
            ]),
            exp: "Dalam fase penyelidikan PBL, guru memberikan <strong>scaffolding</strong> berupa pertanyaan pemicu dan petunjuk bertahap (<em>hints</em>) untuk membantu siswa melampaui <em>Zone of Proximal Development</em> (ZPD) tanpa menghilangkan proses berpikir kritis mereka.",
            cat: "Pedagogik SMP - Model Pembelajaran (PBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PjBL - PERTANYAAN MENDASAR):</strong><br>Guru IPS dan PPKn kelas VIII SMP berencana menerapkan PjBL untuk menguatkan karakter kebinekaan dan pencegahan perundungan (<em>bullying</em>) di sekolah. Manakah rumusan <strong>Pertanyaan Mendasar (Essential Question)</strong> yang paling memenuhi kriteria PjBL berkualitas tinggi?",
            ans: "Bagaimana kita dapat merancang kampanye digital dan kode etik interaksi sebaya yang efektif menurunkan kasus perundungan verbal di lingkungan SMP kita?",
            opts: cleanAndValidateOptions([
                { text: "Bagaimana kita dapat merancang kampanye digital dan kode etik interaksi sebaya yang efektif menurunkan kasus perundungan verbal di lingkungan SMP kita?", score: 1 },
                { text: "Apa pengertian perundungan menurut undang-undang perlindungan anak dan sebutkan tiga jenisnya?", score: 0 },
                { text: "Siapa saja tokoh pahlawan nasional yang memperjuangkan persatuan dan kesatuan bangsa Indonesia?", score: 0 },
                { text: "Mengapa siswa SMP sering melakukan pelanggaran tata tertib sekolah pada jam istirahat?", score: 0 },
                { text: "Berapa jumlah pasal dalam Undang-Undang Dasar 1945 yang mengatur tentang hak asasi manusia?", score: 0 }
            ]),
            exp: "<em>Essential Question</em> dalam PjBL harus bersifat terbuka (<em>open-ended</em>), menantang, kontekstual dengan dunia nyata siswa, serta mengarahkan pada penciptaan produk atau solusi konkret yang berdampak.",
            cat: "Pedagogik SMP - Model Pembelajaran (PjBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (DISCOVERY LEARNING - VERIFICATION):</strong><br>Pada pembelajaran Fisika (IPA) kelas VIII SMP tentang Hukum Archimedes, siswa melakukan percobaan menimbang benda di udara (\\( w_u \\)) dan di dalam air (\\( w_a \\)), serta mengukur berat air yang tumpah (\\( w_{\\text{tumpah}} \\)). Siswa merumuskan dugaan awal bahwa \\( F_A = w_u - w_a = w_{\\text{tumpah}} \\).<br>Aktivitas yang paling tepat pada tahap <strong>Verification (Pembuktian)</strong> adalah...",
            ans: "Siswa membandingkan data hasil eksperimen berbagai jenis benda dengan literatur hukum fisika serta menguji konsistensi rumus pada zat cair berbeda massa jenis.",
            opts: cleanAndValidateOptions([
                { text: "Siswa membandingkan data hasil eksperimen berbagai jenis benda dengan literatur hukum fisika serta menguji konsistensi rumus pada zat cair berbeda massa jenis.", score: 1 },
                { text: "Guru baru mulai membagikan alat neraca pegas dan gelas berpancuran kepada setiap kelompok.", score: 0 },
                { text: "Siswa menonton video fenomena kapal laut mengapung sebagai pengantar awal sebelum merumuskan masalah.", score: 0 },
                { text: "Guru memberikan soal ulangan harian pilihan ganda sebelum siswa menyimpulkan hasil percobaan.", score: 0 },
                { text: "Siswa menyimpan alat praktikum dan langsung berpindah mempelajari materi getaran dan gelombang.", score: 0 }
            ]),
            exp: "Tahap <strong>Verification</strong> dalam <em>Discovery Learning</em> bertujuan memeriksa secara cermat apakah hipotesis atau temuan sementara siswa benar-benar terbukti melalui pengujian ulang data dan konfirmasi dengan konsep ilmiah yang mapan.",
            cat: "Pedagogik SMP - Model Pembelajaran (Discovery)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (JIGSAW - AKUNTABILITAS INDIVIDU):</strong><br>Pak Rian menerapkan model kooperatif tipe Jigsaw di kelas VII SMP pada materi Klasifikasi Makhluk Hidup. Ia mengamati bahwa saat sesi berbagi di kelompok asal, ada satu siswa pasif yang hanya menyalin catatan temannya tanpa memahami ciri kingdom Fungi.<br>Langkah perbaikan yang paling sesuai dengan prinsip dasar pembelajaran kooperatif Jigsaw adalah...",
            ans: "Menerapkan kuis evaluasi individu setelah diskusi kelompok asal dan menghitung skor peningkatan individu untuk berkontribusi pada penghargaan tim.",
            opts: cleanAndValidateOptions([
                { text: "Menerapkan kuis evaluasi individu setelah diskusi kelompok asal dan menghitung skor peningkatan individu untuk berkontribusi pada penghargaan tim.", score: 1 },
                { text: "Memberikan satu nilai kelompok yang sama persis berdasarkan pekerjaan anggota yang paling pintar saja.", score: 0 },
                { text: "Mengeluarkan siswa pasif tersebut dari kelompok dan menyuruhnya belajar sendirian di perpustakaan.", score: 0 },
                { text: "Menghapus sesi kelompok asal sehingga seluruh waktu digunakan untuk ceramah guru di depan kelas.", score: 0 },
                { text: "Menunjuk ketua kelompok untuk mengerjakan seluruh bagian materi agar presentasi kelompok terlihat sempurna.", score: 0 }
            ]),
            exp: "Dalam kooperatif <strong>Jigsaw</strong> (Slavin), akuntabilitas individu dijamin melalui <strong>kuis individu</strong> pascadiskusi kelompok asal. Skor peningkatan tiap anggota disumbangkan menjadi poin tim sehingga setiap anggota termotivasi memastikan rekannya paham.",
            cat: "Pedagogik SMP - Strategi Kooperatif (Jigsaw)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (CTL - INQUIRY & LEARNING COMMUNITY):</strong><br>Guru IPS kelas VII SMP membawa siswa melakukan observasi langsung ke pasar tradisional di sekitar sekolah untuk mempelajari mekanisme terbentuknya harga pasar, interaksi penawaran-permintaan, dan peran lembaga distribusi.<br>Penerapan prinsip <strong>Learning Community (Masyarakat Belajar)</strong> dan <strong>Authentic Assessment</strong> dalam CTL pada kegiatan tersebut diwujudkan melalui...",
            ans: "Siswa berkolaborasi mewawancarai pedagang serta mempresentasikan laporan analisis fluktuasi harga yang dinilai menggunakan rubrik kinerja observasi lapangan.",
            opts: cleanAndValidateOptions([
                { text: "Siswa berkolaborasi mewawancarai pedagang serta mempresentasikan laporan analisis fluktuasi harga yang dinilai menggunakan rubrik kinerja observasi lapangan.", score: 1 },
                { text: "Siswa berjalan berkeliling pasar secara individu tanpa mencatat data apa pun dan dinilai lewat hafalan definisi pasar.", score: 0 },
                { text: "Guru menjelaskan seluruh teori kurva penawaran melalui pengeras suara di tengah keramaian pasar.", score: 0 },
                { text: "Penilaian hanya didasarkan pada kerapian sampul laporan tanpa mengevaluasi validitas data wawancara.", score: 0 },
                { text: "Siswa dilarang bertanya kepada pedagang dan hanya diminta mengamati dari luar area pasar.", score: 0 }
            ]),
            exp: "CTL menekankan <strong>Learning Community</strong> (belajar melalui dialog/kolaborasi antar-siswa maupun dengan narasumber praktisi di masyarakat) serta <strong>Authentic Assessment</strong> (menilai proses dan produk nyata berbasis rubrik).",
            cat: "Pedagogik SMP - Pendekatan Kontekstual (CTL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (FLIPPED CLASSROOM - TAKSONOMI BLOOM):</strong><br>Perhatikan diagram pergeseran fokus aktivitas belajar pada <em>Flipped Classroom</em> di SMP berikut:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='115' viewBox='0 0 330 115' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='15' width='140' height='85' rx='8' fill='#EEF2FF' stroke='#4F46E5' stroke-width='2'/><text x='80' y='34' fill='#312E81' font-size='10' font-weight='bold' text-anchor='middle'>Pra-Kelas (Asinkron)</text><text x='80' y='54' fill='#4338CA' font-size='9' text-anchor='middle'>• Menonton Video Konsep</text><text x='80' y='69' fill='#4338CA' font-size='9' text-anchor='middle'>• Mencatat Poin Penting</text><text x='80' y='84' fill='#4338CA' font-size='9' text-anchor='middle'>• Kuis Pemahaman Awal</text><path d='M 155 58 L 175 58' stroke='#1E293B' stroke-width='2'/><rect x='180' y='15' width='140' height='85' rx='8' fill='#ECFDF5' stroke='#059669' stroke-width='2'/><text x='250' y='34' fill='#065F46' font-size='10' font-weight='bold' text-anchor='middle'>Saat Kelas (Sinkron)</text><text x='250' y='54' fill='#047857' font-size='9' text-anchor='middle'>• Studi Kasus Kompleks</text><text x='250' y='69' fill='#047857' font-size='9' text-anchor='middle'>• Debat &amp; Kolaborasi</text><text x='250' y='84' fill='#047857' font-size='9' text-anchor='middle'>• Umpan Balik Mendalam</text></svg></div>Berdasarkan Taksonomi Bloom revisi, rasionalisasi pedagogis utama dari struktur pembelajaran di atas adalah...",
            ans: "Memindahkan tahap kognitif tingkat rendah (C1–C2) ke ruang belajar mandiri sehingga waktu tatap muka bersama guru dioptimalkan untuk keterampilan berpikir tingkat tinggi (C4–C6).",
            opts: cleanAndValidateOptions([
                { text: "Memindahkan tahap kognitif tingkat rendah (C1–C2) ke ruang belajar mandiri sehingga waktu tatap muka bersama guru dioptimalkan untuk keterampilan berpikir tingkat tinggi (C4–C6).", score: 1 },
                { text: "Mengurangi beban mengajar guru di kelas sehingga jam tatap muka dapat dipersingkat setengahnya.", score: 0 },
                { text: "Memindahkan seluruh tugas proyek dan eksperimen sulit (C6) untuk dikerjakan siswa sendirian di rumah tanpa bimbingan.", score: 0 },
                { text: "Menghilangkan interaksi sosial antarsiswa di kelas karena seluruh materi sudah selesai dipelajari melalui video.", score: 0 },
                { text: "Menggantikan peran guru sepenuhnya dengan platform video pembelajaran berbasis kecerdasan buatan.", score: 0 }
            ]),
            exp: "Esensi <strong>Flipped Classroom</strong> adalah membalik struktur Bloom: aktivitas LOTS (<em>Remembering</em> C1 & <em>Understanding</em> C2) dilakukan mandiri sebelum kelas, sedangkan waktu tatap muka berharga bersama guru difokuskan pada HOTS (<em>Analyzing</em> C4, <em>Evaluating</em> C5, <em>Creating</em> C6).",
            cat: "Pedagogik SMP - Flipped Classroom"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PEMBELAJARAN TEMATIK/TERPADU):</strong><br>Guru IPA kelas VIII SMP mengajarkan konsep Tekanan Zat Cair (\\( P = \\rho \\cdot g \\cdot h \\)) yang diintegrasikan secara tematik dengan materi Biologi tentang Sistem Peredaran Darah Manusia (tekanan darah sistolik/diastolik) serta dampak pola makan tinggi natrium.<br>Berdasarkan klasifikasi keterpaduan kurikulum, pendekatan yang mengintegrasikan berbagai konsep dalam satu rumpun bidang studi (Fisika dan Biologi dalam IPA) disebut model...",
            ans: "Shared atau Integrated dalam rumpun IPA Terpadu, yang mencegah tumpang tindih konsep dan membangun pemahaman holistik fenomena alam.",
            opts: cleanAndValidateOptions([
                { text: "Shared atau Integrated dalam rumpun IPA Terpadu, yang mencegah tumpang tindih konsep dan membangun pemahaman holistik fenomena alam.", score: 1 },
                { text: "Fragmented murni, karena konsep tekanan hidrostatis dan tekanan darah diajarkan pada semester yang berbeda tanpa kaitan.", score: 0 },
                { text: "Extracurricular, karena pembahasan kesehatan jantung hanya relevan dilakukan di kegiatan Palang Merah Remaja.", score: 0 },
                { text: "Monodisipliner kaku, yang melarang guru IPA menyinggung aspek fisiologi tubuh manusia saat membahas rumus fisika.", score: 0 },
                { text: "Isolatif, karena setiap hukum fisika harus dihafal terpisah dari penerapannya pada makhluk hidup.", score: 0 }
            ]),
            exp: "Pada jenjang SMP, mata pelajaran IPA dan IPS dirancang sebagai pembelajaran terpadu (<em>Integrated/Shared</em>). Memadukan konsep tekanan fluida (Fisika) dengan hemodinamika tekanan darah (Biologi) membuat pembelajaran bermakna dan utuh.",
            cat: "Pedagogik SMP - Pembelajaran Tematik/Terpadu"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (DIFERENSIASI PRODUK):</strong><br>Pada akhir pembelajaran Sejarah/IPS kelas IX SMP mengenai Perjuangan Mempertahankan Kemerdekaan Indonesia, guru memberikan kebebasan kepada siswa untuk menunjukkan pemahaman mereka melalui berbagai bentuk karya akhir sesuai minat dan profil belajar (visual, auditori, kinestetik).<br>Agar <strong>diferensiasi produk</strong> tetap memiliki standar kualitas akademik yang adil dan terukur, langkah wajib yang harus dilakukan guru adalah...",
            ans: "Menyusun rubrik penilaian tunggal yang berfokus pada esensi indikator capaian kompetensi (kedalaman analisis sejarah, akurasi fakta, dan struktur argumen) terlepas dari bentuk produknya.",
            opts: cleanAndValidateOptions([
                { text: "Menyusun rubrik penilaian tunggal yang berfokus pada esensi indikator capaian kompetensi (kedalaman analisis sejarah, akurasi fakta, dan struktur argumen) terlepas dari bentuk produknya.", score: 1 },
                { text: "Memberikan nilai otomatis lebih tinggi kepada siswa yang membuat video animasi dibandingkan siswa yang menulis esai.", score: 0 },
                { text: "Menilai produk semata-mata berdasarkan keindahan estetika dan biaya bahan yang dikeluarkan siswa.", score: 0 },
                { text: "Membebaskan siswa menentukan topik di luar materi perjuangan kemerdekaan agar lebih bervariasi.", score: 0 },
                { text: "Tidak menggunakan rubrik penilaian karena setiap bentuk karya dianggap memiliki keunikan subjektif.", score: 0 }
            ]),
            exp: "Dalam <strong>diferensiasi produk</strong> (Tomlinson), variasi bentuk tugas (infografis, siniar/podcast, esai, drama singkat) harus diikat oleh <strong>kriteria penilaian/rubrik yang konsisten</strong> pada substansi capaian pembelajaran.",
            cat: "Pedagogik SMP - Pembelajaran Berdiferensiasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (UDL - ACTION & EXPRESSION):</strong><br>Seorang peserta didik kelas VIII SMP mengalami <em>dysgraphia</em> (kesulitan motorik halus dalam menulis tangan secara cepat dan rapi), namun memiliki kemampuan penalaran verbal dan analisis sastra yang sangat tajam saat berdiskusi.<br>Akomodasi yang paling selaras dengan prinsip <strong>Multiple Means of Action and Expression</strong> (UDL) saat asesmen menulis resensi cerpen adalah...",
            ans: "Mengizinkan siswa menggunakan perangkat lunak pengolah kata dengan fitur speech-to-text atau menyusun peta konsep digital untuk mengekspresikan analisisnya.",
            opts: cleanAndValidateOptions([
                { text: "Mengizinkan siswa menggunakan perangkat lunak pengolah kata dengan fitur speech-to-text atau menyusun peta konsep digital untuk mengekspresikan analisisnya.", score: 1 },
                { text: "Memaksa siswa menulis tangan minimal tiga halaman folio dengan pengurangan nilai setiap kali tulisan sulit terbaca.", score: 0 },
                { text: "Mengganti tugas analisis sastra dengan tugas menyalin huruf tegak bersambung dari buku teks SD.", score: 0 },
                { text: "Memberikan nilai batas ketuntasan minimal secara cuma-cuma tanpa meminta siswa menunjukkan hasil analisisnya.", score: 0 },
                { text: "Menyuruh teman sebangku menuliskan seluruh ide siswa tersebut saat ujian berlangsung.", score: 0 }
            ]),
            exp: "Prinsip UDL <strong>Multiple Means of Action and Expression</strong> ('bagaimana' siswa menunjukkan pemahaman) menghilangkan hambatan fisik/motorik tanpa menurunkan standar kognitif tugas melalui teknologi asistif atau moda ekspresi alternatif.",
            cat: "Pedagogik SMP - Pendidikan Inklusif (UDL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TaRL - EVALUASI & TRANSISI KELOMPOK):</strong><br>Setelah 3 minggu menerapkan pembelajaran berdiferensiasi berbasis <em>Teaching at the Right Level</em> (TaRL) pada mata pelajaran Bahasa Indonesia (literasi membaca pemahaman) di kelas VII SMP, hasil asesmen formatif menunjukkan 6 dari 9 siswa pada kelompok 'Level Dasar' telah mampu mengidentifikasi ide pokok dan membuat inferensi paragraf dengan akurat.<br>Tindakan tindak lanjut yang paling tepat sesuai dinamika TaRL adalah...",
            ans: "Memindahkan keenam siswa tersebut ke kelompok 'Level Menengah' untuk memperoleh tantangan teks yang lebih kompleks, serta merancang penguatan personal bagi tiga siswa yang masih memerlukan pendampingan.",
            opts: cleanAndValidateOptions([
                { text: "Memindahkan keenam siswa tersebut ke kelompok 'Level Menengah' untuk memperoleh tantangan teks yang lebih kompleks, serta merancang penguatan personal bagi tiga siswa yang masih memerlukan pendampingan.", score: 1 },
                { text: "Mempertahankan keenam siswa tersebut di kelompok 'Level Dasar' hingga akhir tahun ajaran agar kelompok tetap stabil.", score: 0 },
                { text: "Membubarkan seluruh pengelompokan dan kembali mengajar dengan metode ceramah klasikal satu arah.", score: 0 },
                { text: "Menghentikan asesmen formatif karena seluruh siswa dianggap sudah mencapai target literasi nasional.", score: 0 },
                { text: "Memberikan penghargaan publik hanya kepada siswa yang sejak awal berada di kelompok 'Level Mahir'.", score: 0 }
            ]),
            exp: "Pengelompokan dalam <strong>TaRL</strong> bersifat <strong>dinamis dan fleksibel</strong> (bukan <em>tracking</em> permanen). Asesmen formatif berkala digunakan untuk memindahkan siswa ke level berikutnya segera setelah mereka menguasai kompetensi prasyarat.",
            cat: "Pedagogik SMP - Pembelajaran Inklusif (TaRL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PBL - EVALUASI METAKOGNITIF):</strong><br>Pada tahap akhir <em>Problem Based Learning</em> (PBL) materi Pencemaran Lingkungan di kelas VII SMP, kelompok siswa telah mempresentasikan solusi pengolahan limbah organik kantin sekolah. Guru ingin memfasilitasi fase ke-5 sintaks PBL, yaitu <em>Menganalisis dan Mengevaluasi Proses Pemecahan Masalah</em>.<br>Pertanyaan reflektif guru yang paling tepat untuk mendorong kemampuan metakognitif siswa pada fase ini adalah...",
            ans: "Strategi penyelidikan mana yang paling efektif membantu kelompok kalian menemukan akar penyebab pencemaran, dan bagian mana yang akan kalian perbaiki jika menghadapi masalah serupa?",
            opts: cleanAndValidateOptions([
                { text: "Strategi penyelidikan mana yang paling efektif membantu kelompok kalian menemukan akar penyebab pencemaran, dan bagian mana yang akan kalian perbaiki jika menghadapi masalah serupa?", score: 1 },
                { text: "Siapa anggota kelompok yang paling sedikit berbicara saat sesi presentasi berlangsung tadi?", score: 0 },
                { text: "Sebutkan kembali definisi pencemaran air dan pencemaran tanah sesuai buku pegangan siswa!", score: 0 },
                { text: "Berapa biaya total yang dikeluarkan kelompok kalian untuk mencetak poster presentasi?", score: 0 },
                { text: "Apakah kalian setuju jika materi pencemaran lingkungan tidak perlu diujikan pada asesmen akhir semester?", score: 0 }
            ]),
            exp: "Fase ke-5 PBL berfokus pada refleksi metakognitif terhadap <strong>proses berpikir dan strategi pemecahan masalah</strong> yang telah dilalui siswa, sehingga mereka dapat mentransfer keterampilan tersebut pada situasi baru.",
            cat: "Pedagogik SMP - Model Pembelajaran (PBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PjBL - UJI HASIL & PAMERAN KARYA):</strong><br>Siswa kelas VIII SMP menyelesaikan proyek PjBL pembuatan permainan edukasi berbasis papan (<em>board game</em>) bertema Mitigasi Bencana Gempa Bumi. Pada tahap <em>Menguji Hasil (Assess the Outcome)</em>, bagaimana cara paling autentik yang dapat dilakukan guru sebelum proyek dievaluasi secara menyeluruh?",
            ans: "Menyelenggarakan sesi uji coba bermain (playtesting) antarkelompok menggunakan instrumen umpan balik sejawat untuk menguji kejelasan aturan main dan akurasi konsep mitigasi.",
            opts: cleanAndValidateOptions([
                { text: "Menyelenggarakan sesi uji coba bermain (playtesting) antarkelompok menggunakan instrumen umpan balik sejawat untuk menguji kejelasan aturan main dan akurasi konsep mitigasi.", score: 1 },
                { text: "Menyimpan seluruh karya papan permainan di lemari ruang guru tanpa pernah dimainkan agar tidak rusak.", score: 0 },
                { text: "Langsung memberikan nilai akhir hanya berdasarkan foto kemasan produk yang dikirim melalui pesan singkat.", score: 0 },
                { text: "Mengganti penilaian produk papan permainan dengan tes pilihan ganda mengenai sejarah gempa bumi.", score: 0 },
                { text: "Meminta kelompok hanya mempresentasikan proses pembuatan tanpa menunjukkan fungsi produknya.", score: 0 }
            ]),
            exp: "Tahap <strong>Menguji Hasil</strong> dalam PjBL menuntut produk diuji fungsionalitas dan dampaknya secara nyata. Sesi <em>playtesting</em> antarkelompok memberikan umpan balik autentik sebelum tahap refleksi pengalaman belajar.",
            cat: "Pedagogik SMP - Model Pembelajaran (PjBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (DISCOVERY LEARNING - PROBLEM STATEMENT):</strong><br>Dalam pembelajaran Matematika kelas IX SMP tentang Fungsi Kuadrat \\( f(x) = ax^2 + bx + c \\), guru menampilkan simulasi grafik GeoGebra di mana nilai koefisien \\( a \\) diubah-ubah dari positif menjadi negatif serta diperbesar/diperkecil.<br>Respons siswa yang mencerminkan keberhasilan tahap <strong>Problem Statement (Identifikasi Masalah/Hipotesis)</strong> dalam <em>Discovery Learning</em> adalah...",
            ans: "Siswa merumuskan dugaan sementara bahwa tanda positif atau negatif pada koefisien a menentukan arah terbukanya parabola ke atas atau ke bawah.",
            opts: cleanAndValidateOptions([
                { text: "Siswa merumuskan dugaan sementara bahwa tanda positif atau negatif pada koefisien a menentukan arah terbukanya parabola ke atas atau ke bawah.", score: 1 },
                { text: "Siswa menghafal rumus titik puncak parabola tanpa mengamati perubahan bentuk grafik pada layar.", score: 0 },
                { text: "Siswa menunggu guru mendiktekan kesimpulan mengenai pengaruh koefisien a terhadap bentuk kurva.", score: 0 },
                { text: "Siswa langsung mengerjakan 20 soal latihan menentukan diskriminan persamaan kuadrat.", score: 0 },
                { text: "Siswa menyimpulkan bahwa semua grafik fungsi matematika selalu berbentuk garis lurus.", score: 0 }
            ]),
            exp: "Setelah tahap stimulasi (mengamati perubahan grafik pada GeoGebra), siswa memasuki tahap <strong>Problem Statement</strong> dengan merumuskan pertanyaan investigasi dan hipotesis awal yang akan diuji melalui pengumpulan data.",
            cat: "Pedagogik SMP - Model Pembelajaran (Discovery)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (COOPERATIVE LEARNING - JIGSAW II):</strong><br>Bu Mira mengajar Bahasa Indonesia kelas VIII SMP dengan materi Teks Ulasan (Resensi). Ia membagi teks ulasan novel menjadi empat bagian analisis: (1) Identitas & Sinopsis, (2) Analisis Unsur Intrinsik, (3) Kelebihan & Kekurangan Karya, serta (4) Rekomendasi & Kaidah Kebahasaan.<br>Jika di kelas terdapat 27 siswa, pengaturan komposisi kelompok yang paling strategis dalam skenario Jigsaw adalah...",
            ans: "Membentuk 6 kelompok asal beranggotakan 4–5 siswa (dengan satu peran ahli berpasangan di kelompok beranggotakan 5 orang) agar seluruh 4 topik ahli terwakili secara proporsional.",
            opts: cleanAndValidateOptions([
                { text: "Membentuk 6 kelompok asal beranggotakan 4–5 siswa (dengan satu peran ahli berpasangan di kelompok beranggotakan 5 orang) agar seluruh 4 topik ahli terwakili secara proporsional.", score: 1 },
                { text: "Membentuk 3 kelompok besar beranggotakan 9 siswa dan menghilangkan satu bagian analisis kebahasaan.", score: 0 },
                { text: "Membiarkan 3 siswa sisa bekerja secara individu tanpa bergabung dalam kelompok asal maupun kelompok ahli.", score: 0 },
                { text: "Membentuk 9 kelompok asal beranggotakan 3 orang sehingga setiap kelompok kekurangan satu topik materi.", score: 0 },
                { text: "Menggabungkan seluruh 27 siswa dalam satu lingkaran besar untuk membaca teks secara bergiliran.", score: 0 }
            ]),
            exp: "Dalam praktik kelas nyata dengan jumlah siswa tidak habis dibagi 4 (27 siswa), solusi pedagogis Jigsaw adalah membentuk kelompok asal heterogen berisi 4–5 siswa di mana dua siswa dalam kelompok berlima berbagi tugas menjadi rekan ahli untuk satu topik yang sama.",
            cat: "Pedagogik SMP - Strategi Kooperatif (Jigsaw)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (CTL - QUESTIONING & REFLECTION):</strong><br>Pada pembelajaran IPA kelas VII SMP mengenai Kalor dan Perpindahannya, siswa membandingkan mengapa sendok logam terasa lebih panas daripada sendok kayu saat dicelupkan ke dalam air mendidih, serta mengaitkannya dengan pemilihan bahan peralatan memasak di rumah.<br>Dalam kerangka <em>Contextual Teaching and Learning</em> (CTL), fungsi utama kegiatan menutup pelajaran dengan meminta siswa menulis jurnal singkat tentang penerapan konsep konduktor-isolator di rumah masing-masing adalah...",
            ans: "Reflection (Refleksi), yaitu mengendapkan pengetahuan baru sebagai revisi atau perluasan dari skema kognitif awal siswa.",
            opts: cleanAndValidateOptions([
                { text: "Reflection (Refleksi), yaitu mengendapkan pengetahuan baru sebagai revisi atau perluasan dari skema kognitif awal siswa.", score: 1 },
                { text: "Stimulation (Pemberian rangsangan), yaitu memancing rasa penasaran siswa sebelum kegiatan inti dimulai.", score: 0 },
                { text: "Drilling (Latihan mekanis), yaitu melatih kecepatan berhitung rumus kalor jenis zat.", score: 0 },
                { text: "Segregation (Pemisahan), yaitu memisahkan siswa yang memiliki peralatan masak modern dan tradisional.", score: 0 },
                { text: "Administration (Administrasi), yaitu sekadar memenuhi kelengkapan berkas portofolio guru.", score: 0 }
            ]),
            exp: "<strong>Reflection</strong> merupakan salah satu dari tujuh komponen utama CTL. Siswa diajak merenungkan kembali apa yang baru dipelajari, mengaitkannya dengan pengalaman keseharian, dan menginternalisasinya sebagai pemahaman bermakna.",
            cat: "Pedagogik SMP - Pendekatan Kontekstual (CTL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (FLIPPED CLASSROOM - DIAGNOSTIK PRA-KELAS):</strong><br>Pak Ardi, guru Matematika kelas VIII SMP, menyisipkan 3 soal kuis singkat di akhir video pembelajaran Teorema Pythagoras (\\( c^2 = a^2 + b^2 \\)) yang diakses siswa sehari sebelum tatap muka. Dari analitik LMS, terlihat 65% siswa salah menjawab soal penerapan Pythagoras pada segitiga siku-siku yang posisinya diputar (sisi miring tidak berada di kanan atas).<br>Bagaimana seharusnya Pak Ardi memanfaatkan data analitik tersebut saat pertemuan tatap muka berlangsung?",
            ans: "Membuka kelas dengan mengklarifikasi miskonsepsi identifikasi sisi miring (hipotenusa) menggunakan beragam orientasi gambar segitiga sebelum membagi siswa ke dalam aktivitas pemecahan masalah terapan.",
            opts: cleanAndValidateOptions([
                { text: "Membuka kelas dengan mengklarifikasi miskonsepsi identifikasi sisi miring (hipotenusa) menggunakan beragam orientasi gambar segitiga sebelum membagi siswa ke dalam aktivitas pemecahan masalah terapan.", score: 1 },
                { text: "Mengabaikan hasil kuis LMS karena kuis pra-kelas dianggap tidak masuk dalam perhitungan nilai rapor.", score: 0 },
                { text: "Langsung memberikan ulangan harian mendadak mengenai soal segitiga yang diputar untuk menghukum ketidaktelitian siswa.", score: 0 },
                { text: "Memutar kembali video yang sama dari menit pertama hingga selesai tanpa membahas letak kesalahan siswa.", score: 0 },
                { text: "Melanjutkan ke materi bangun ruang sisi datar karena menganggap 35% siswa sudah menjawab dengan benar.", score: 0 }
            ]),
            exp: "Keunggulan <strong>Flipped Classroom</strong> terletak pada <em>Just-in-Time Teaching</em>: data kuis pra-kelas mengungkap miskonsepsi spesifik siswa (hipotenusa adalah sisi di hadapan sudut siku-siku, bukan sekadar sisi miring secara visual) sehingga sesi tatap muka langsung menyasar perbaikan konsep tersebut.",
            cat: "Pedagogik SMP - Flipped Classroom"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PEMBELAJARAN TERPADU - IPS TERPADU):</strong><br>Guru IPS kelas VIII SMP merancang pembelajaran terpadu dengan mengkaji fenomena <em>'Kedatangan Bangsa-Bangsa Barat ke Nusantara'</em> melalui perspektif Geografi (jalur pelayaran dan angin muson), Sejarah (kronologi monopoli perdagangan rempah), Ekonomi (mekanisme pasar komoditas global abad ke-16), dan Sosiologi (perubahan struktur sosial masyarakat pesisir).<br>Manfaat kognitif utama dari penyajian materi secara terpadu tersebut bagi peserta didik SMP adalah...",
            ans: "Membangun kemampuan berpikir sistemik dan multikausalitas sehingga siswa memahami peristiwa sosial secara utuh, tidak terfragmentasi.",
            opts: cleanAndValidateOptions([
                { text: "Membangun kemampuan berpikir sistemik dan multikausalitas sehingga siswa memahami peristiwa sosial secara utuh, tidak terfragmentasi.", score: 1 },
                { text: "Menghilangkan identitas masing-masing disiplin ilmu sosial sehingga siswa tidak perlu mengenal konsep geografi maupun ekonomi.", score: 0 },
                { text: "Mempermudah siswa menghafal tahun-tahun peristiwa sejarah tanpa perlu memahami faktor penyebab geografisnya.", score: 0 },
                { text: "Mengurangi jam pelajaran IPS di sekolah karena empat materi digabung menjadi satu pertemuan singkat.", score: 0 },
                { text: "Membatasi perspektif siswa agar hanya melihat peristiwa sejarah dari sudut pandang ekonomi semata.", score: 0 }
            ]),
            exp: "Pembelajaran <strong>IPS Terpadu</strong> di SMP bertujuan mengembangkan cara pandang holistik dan multikausalitas terhadap fenomena manusia dalam ruang dan waktu, memadukan dimensi spasial, kronologis, ekonomi, dan sosiologis secara sinergis.",
            cat: "Pedagogik SMP - Pembelajaran Tematik/Terpadu"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (DIFERENSIASI PROSES & LINGKUNGAN BELAJAR):</strong><br>Saat pembelajaran Bahasa Inggris kelas VII SMP materi <em>Descriptive Text</em>, Bu Laila mengamati bahwa sebagian siswa lebih cepat memahami struktur teks melalui diskusi berpasangan dengan kartu petunjuk visual, sebagian lain membutuhkan bimbingan bertahap dalam kelompok kecil bersama guru, sementara kelompok lainnya mampu bekerja mandiri mengeksplorasi teks autentik.<br>Pengaturan kelas yang dilakukan Bu Laila merupakan wujud sinergi antara...",
            ans: "Diferensiasi proses dan pengelolaan lingkungan belajar yang fleksibel sesuai kebutuhan dukungan (scaffolding) tiap kelompok siswa.",
            opts: cleanAndValidateOptions([
                { text: "Diferensiasi proses dan pengelolaan lingkungan belajar yang fleksibel sesuai kebutuhan dukungan (scaffolding) tiap kelompok siswa.", score: 1 },
                { text: "Diferensiasi produk akhir yang membedakan standar kelulusan mata pelajaran Bahasa Inggris antar-siswa.", score: 0 },
                { text: "Penyeragaman metode belajar agar seluruh siswa menyelesaikan lembar kerja pada menit yang sama.", score: 0 },
                { text: "Diskriminasi akademik dengan memberikan perhatian guru hanya kepada siswa yang mengalami kesulitan belajar.", score: 0 },
                { text: "Pembelajaran bebas tanpa struktur di mana siswa menentukan sendiri tujuan kurikulum harian.", score: 0 }
            ]),
            exp: "<strong>Diferensiasi proses</strong> berkaitan dengan bagaimana siswa memaknai dan mengolah informasi (melalui kartu visual, diskusi berpasangan, atau bimbingan kelompok kecil), yang didukung oleh tata letak <strong>lingkungan belajar</strong> yang fleksibel.",
            cat: "Pedagogik SMP - Pembelajaran Berdiferensiasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (UDL - MULTIPLE MEANS OF ENGAGEMENT):</strong><br>Di kelas IX SMP yang heterogen, terdapat beberapa siswa yang sering kehilangan fokus (termasuk satu siswa dengan karakteristik ADHD) saat pembelajaran PPKn berlangsung dengan metode diskusi teks panjang.<br>Strategi yang paling mencerminkan prinsip <strong>Multiple Means of Engagement</strong> dalam UDL untuk menjaga keterlibatan aktif seluruh siswa adalah...",
            ans: "Membagi aktivitas ke dalam segmen waktu terstruktur dengan pilihan peran aktif (pencatat visual, pengatur waktu, penyaji), menyediakan pilihan topik studi kasus relevan, dan memberikan umpan balik formatif segera.",
            opts: cleanAndValidateOptions([
                { text: "Membagi aktivitas ke dalam segmen waktu terstruktur dengan pilihan peran aktif (pencatat visual, pengatur waktu, penyaji), menyediakan pilihan topik studi kasus relevan, dan memberikan umpan balik formatif segera.", score: 1 },
                { text: "Mewajibkan seluruh siswa duduk diam tanpa bergerak selama 80 menit mendengarkan penjelasan pasal-pasal konstitusi.", score: 0 },
                { text: "Memberikan sanksi pengurangan nilai sikap setiap kali siswa ADHD berdiri atau mengubah posisi duduknya.", score: 0 },
                { text: "Menyerahkan satu topik kasus tunggal yang kaku tanpa ruang otonomi bagi kelompok siswa.", score: 0 },
                { text: "Menunda pemberian umpan balik hingga pembagian rapor akhir semester agar siswa belajar mandiri.", score: 0 }
            ]),
            exp: "Prinsip UDL <strong>Multiple Means of Engagement</strong> ('mengapa' belajar) mengoptimalkan motivasi, otonomi pilihan, regulasi diri, dan struktur aktivitas yang jelas sehingga semua siswa—termasuk siswa dengan ADHD—dapat terlibat aktif.",
            cat: "Pedagogik SMP - Pendidikan Inklusif (UDL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TaRL - PEMETAAN ASESMEN AWAL):</strong><br>Perhatikan tabel hasil asesmen diagnostik awal kemampuan literasi membaca siswa kelas VII SMP berikut:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='115' viewBox='0 0 330 115' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='10' width='310' height='24' fill='#1E293B' rx='4'/><text x='65' y='26' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Level Capaian</text><text x='185' y='26' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Indikator Kemampuan Aktual</text><text x='290' y='26' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Jumlah</text><rect x='10' y='36' width='310' height='24' fill='#FEF3C7'/><text x='65' y='52' fill='#92400E' font-size='9' font-weight='bold' text-anchor='middle'>Level 1 (Fondasi)</text><text x='185' y='52' fill='#78350F' font-size='8' text-anchor='middle'>Membaca lancar namun sulit menemukan informasi tersurat</text><text x='290' y='52' fill='#92400E' font-size='9' font-weight='bold' text-anchor='middle'>7 Siswa</text><rect x='10' y='62' width='310' height='24' fill='#DBEAFE'/><text x='65' y='78' fill='#1E40AF' font-size='9' font-weight='bold' text-anchor='middle'>Level 2 (Cakap)</text><text x='185' y='78' fill='#1E3A8A' font-size='8' text-anchor='middle'>Menemukan ide pokok tersurat, belum mahir inferensi</text><text x='290' y='78' fill='#1E40AF' font-size='9' font-weight='bold' text-anchor='middle'>18 Siswa</text><rect x='10' y='88' width='310' height='24' fill='#D1FAE5'/><text x='65' y='104' fill='#065F46' font-size='9' font-weight='bold' text-anchor='middle'>Level 3 (Mahir)</text><text x='185' y='104' fill='#064E3B' font-size='8' text-anchor='middle'>Mampu mengevaluasi &amp; merefleksi isi teks kompleks</text><text x='290' y='104' fill='#065F46' font-size='9' font-weight='bold' text-anchor='middle'>9 Siswa</text></svg></div>Berdasarkan pendekatan <em>Teaching at the Right Level</em> (TaRL), rancangan aktivitas belajar yang paling tepat untuk <strong>7 siswa pada Level 1 (Fondasi)</strong> adalah...",
            ans: "Membaca teks informasi pendek bertema keseharian dengan teknik menandai kata kunci (5W+1H) serta menjawab pertanyaan pemandu tersurat secara bertahap bersama guru.",
            opts: cleanAndValidateOptions([
                { text: "Membaca teks informasi pendek bertema keseharian dengan teknik menandai kata kunci (5W+1H) serta menjawab pertanyaan pemandu tersurat secara bertahap bersama guru.", score: 1 },
                { text: "Langsung diminta menulis esai kritik sastra komparatif agar cepat menyamai kemampuan 9 siswa Level 3.", score: 0 },
                { text: "Diberi tugas menyalin ulang kamus bahasa Indonesia tanpa melatih pemahaman isi bacaan.", score: 0 },
                { text: "Digabungkan menjadi satu kelompok pasif tanpa intervensi guru dengan harapan mereka belajar sendiri dari buku paket.", score: 0 },
                { text: "Hanya diminta mendengarkan teman membacakan teks tanpa pernah berlatih membaca mandiri.", score: 0 }
            ]),
            exp: "Dalam <strong>TaRL</strong>, intervensi untuk siswa pada level fondasi harus tepat sasaran pada celah kompetensinya—yakni melatih pemahaman informasi tersurat menggunakan teks pendek bermakna dan strategi penandaan kata kunci (<em>5W+1H</em>) sebelum naik ke inferensi.",
            cat: "Pedagogik SMP - Pembelajaran Inklusif (TaRL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PBL VS DISCOVERY LEARNING):</strong><br>Dua guru IPA kelas VIII SMP merancang pembelajaran tentang Sistem Pernapasan Manusia. Guru A memulai dengan skenario kasus sesak napas pada pekerja tambang tanpa masker dan meminta siswa merancang solusi pencegahan berbasis analisis fisiologis. Guru B menyediakan model paru-paru dari botol plastik dan balon agar siswa menemukan hubungan volume rongga dada dengan tekanan udara.<br>Perbedaan mendasar kedua pendekatan tersebut adalah...",
            ans: "Guru A menerapkan Problem Based Learning (berangkat dari masalah autentik terbuka untuk merumuskan solusi), sedangkan Guru B menerapkan Discovery Learning (menemukan konsep/prinsip ilmiah yang sudah ditentukan melalui eksperimen).",
            opts: cleanAndValidateOptions([
                { text: "Guru A menerapkan Problem Based Learning (berangkat dari masalah autentik terbuka untuk merumuskan solusi), sedangkan Guru B menerapkan Discovery Learning (menemukan konsep/prinsip ilmiah yang sudah ditentukan melalui eksperimen).", score: 1 },
                { text: "Guru A menerapkan Project Based Learning, sedangkan Guru B menerapkan pembelajaran konvensional berbasis ceramah.", score: 0 },
                { text: "Guru A dan Guru B sama-sama menerapkan model Jigsaw karena kedua aktivitas dilakukan dalam kelompok kecil.", score: 0 },
                { text: "Guru A berfokus pada hafalan anatomi organ, sedangkan Guru B berfokus pada penilaian sumatif akhir bab.", score: 0 },
                { text: "Guru A menerapkan Discovery Learning murni, sedangkan Guru B menerapkan Teaching at the Right Level.", score: 0 }
            ]),
            exp: "<strong>PBL</strong> (Guru A) menggunakan masalah dunia nyata yang tidak terstruktur (<em>ill-structured problem</em>) sebagai pemicu penyelidikan dan solusi, sedangkan <strong>Discovery Learning</strong> (Guru B) membimbing siswa menemukan prinsip/hukum ilmiah tertentu (Hukum Boyle pada mekanisme pernapasan) melalui manipulasi alat.",
            cat: "Pedagogik SMP - Analisis Model Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PjBL - JADWAL & MANAJEMEN WAKTU):</strong><br>Dalam proyek PjBL pembuatan majalah dinding digital bertema <em>'Kearifan Lokal Daerahku'</em> di kelas VII SMP, beberapa kelompok siswa terlalu larut mendesain grafis sampul selama dua pekan sehingga bagian wawancara narasumber dan penulisan artikel utama belum tersentuh.<br>Tindakan korektif guru pada tahap <strong>Menyusun Jadwal Pembuatan (Create a Schedule)</strong> dan monitoring adalah...",
            ans: "Membimbing kelompok menetapkan tonggak capaian (milestones) yang terukur untuk setiap tahapan riset, penulisan, dan desain, disertai tenggat waktu pengumpulan draf.",
            opts: cleanAndValidateOptions([
                { text: "Membimbing kelompok menetapkan tonggak capaian (milestones) yang terukur untuk setiap tahapan riset, penulisan, dan desain, disertai tenggat waktu pengumpulan draf.", score: 1 },
                { text: "Melarang siswa menggunakan elemen desain grafis sama sekali agar seluruh kelompok hanya mengumpulkan teks polos.", score: 0 },
                { text: "Membiarkan siswa mengatur waktu sesuka hati hingga hari pengumpulan terakhir sebagai bentuk kemerdekaan belajar mutlak.", score: 0 },
                { text: "Mengambil alih penyusunan jadwal dan membagi tugas setiap anggota kelompok secara sepihak tanpa diskusi.", score: 0 },
                { text: "Mengurangi bobot penilaian aspek substansi wawancara agar desain sampul menjadi komponen nilai terbesar.", score: 0 }
            ]),
            exp: "Pada PjBL, keterampilan manajemen proyek dilatih melalui penyusunan jadwal dengan <strong>milestones</strong> (tonggak capaian berkala). Guru membantu siswa memprioritaskan substansi konten sebelum estetika akhir.",
            cat: "Pedagogik SMP - Model Pembelajaran (PjBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (DISCOVERY LEARNING - GENERALIZATION):</strong><br>Siswa kelas VII SMP melakukan aktivitas <em>Discovery Learning</em> pada materi Himpunan dengan menginvestigasi hubungan \\( n(A \\cup B) = n(A) + n(B) - n(A \\cap B) \\) menggunakan diagram Venn dari berbagai survei hobi teman sekelas. Setelah memverifikasi hasil hitungan pada tiga kasus berbeda, tahap akhir <strong>Generalization (Menarik Simpulan)</strong> yang tepat adalah...",
            ans: "Siswa merumuskan prinsip umum kardinalitas gabungan dua himpunan dengan bahasa matematis mereka sendiri dan mengonfirmasi keakuratannya bersama guru.",
            opts: cleanAndValidateOptions([
                { text: "Siswa merumuskan prinsip umum kardinalitas gabungan dua himpunan dengan bahasa matematis mereka sendiri dan mengonfirmasi keakuratannya bersama guru.", score: 1 },
                { text: "Guru langsung menuliskan rumus di papan tulis pada awal pelajaran sebelum siswa melakukan survei.", score: 0 },
                { text: "Siswa mengulang survei hobi kepada kelas lain tanpa pernah merumuskan keterkaitan antarbilangan.", score: 0 },
                { text: "Siswa hanya menghafal simbol irisan dan gabungan tanpa memahami alasan pengurangan n(A ∩ B).", score: 0 },
                { text: "Guru menutup pelajaran dengan memberikan tugas rumah menyalin definisi himpunan dari buku.", score: 0 }
            ]),
            exp: "Tahap <strong>Generalization</strong> adalah proses menarik kesimpulan yang dapat berlaku umum untuk semua kejadian serupa berdasarkan hasil verifikasi data, di mana guru berperan menguatkan formulasi konsep agar tidak terjadi miskonsepsi.",
            cat: "Pedagogik SMP - Model Pembelajaran (Discovery)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (COOPERATIVE LEARNING - HETEROGENITAS):</strong><br>Dalam penerapan strategi Jigsaw di kelas IX SMP pada materi Sistem Reproduksi Manusia, siswa cenderung memilih anggota kelompok asal berdasarkan teman akrab dan jenis kelamin yang sama, sehingga terjadi ketimpangan kemampuan akademik antar-kelompok.<br>Prinsip pembentukan kelompok dalam pembelajaran kooperatif yang harus diterapkan guru adalah...",
            ans: "Membentuk kelompok asal secara heterogen berdasarkan keragaman tingkat kemampuan akademik, jenis kelamin, dan latar belakang sosial agar terjadi saling asah dan ketergantungan positif.",
            opts: cleanAndValidateOptions([
                { text: "Membentuk kelompok asal secara heterogen berdasarkan keragaman tingkat kemampuan akademik, jenis kelamin, dan latar belakang sosial agar terjadi saling asah dan ketergantungan positif.", score: 1 },
                { text: "Mengelompokkan seluruh siswa berprestasi tinggi dalam satu kelompok agar menghasilkan presentasi terbaik.", score: 0 },
                { text: "Membiarkan siswa memilih kelompok sendiri secara bebas sepanjang semester demi kenyamanan emosional.", score: 0 },
                { text: "Memisahkan siswa berdasarkan peringkat nilai ulangan harian dari peringkat teratas hingga terbawah.", score: 0 },
                { text: "Menghilangkan kerja kelompok karena siswa SMP dianggap sulit bekerja sama dengan lawan jenis.", score: 0 }
            ]),
            exp: "Salah satu pilar utama pembelajaran kooperatif (termasuk Jigsaw) adalah <strong>kelompok heterogen</strong> dan <strong>ketergantungan positif (positive interdependence)</strong>. Heterogenitas memicu <em>peer tutoring</em> dan keterampilan sosial lintas latar belakang.",
            cat: "Pedagogik SMP - Strategi Kooperatif (Jigsaw)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (CTL - MEMBANGUN KETERKAITAN BERMAKNA):</strong><br>Pak Budi, guru Bahasa Inggris kelas VIII SMP, mengajarkan materi <em>Procedure Text</em>. Ia tidak hanya meminta siswa menerjemahkan resep makanan dari buku teks, tetapi mengajak siswa membuat panduan langkah demi langkah cara memilah sampah sekolah dan mengoperasikan aplikasi perpustakaan digital sekolah dalam bahasa Inggris.<br>Alasan utama pendekatan Pak Budi dikategorikan sebagai <em>Contextual Teaching and Learning</em> (CTL) adalah...",
            ans: "Mengaitkan materi kebahasaan dengan konteks lingkungan nyata sekolah sehingga pembelajaran memiliki fungsi praktis dan bermakna langsung bagi siswa.",
            opts: cleanAndValidateOptions([
                { text: "Mengaitkan materi kebahasaan dengan konteks lingkungan nyata sekolah sehingga pembelajaran memiliki fungsi praktis dan bermakna langsung bagi siswa.", score: 1 },
                { text: "Berfokus pada penguasaan tata bahasa (grammar) secara terpisah dari penggunaannya dalam komunikasi nyata.", score: 0 },
                { text: "Menggunakan metode penerjemahan kata per kata dari kamus bahasa Inggris ke bahasa Indonesia.", score: 0 },
                { text: "Menyeragamkan seluruh teks prosedur berdasarkan contoh baku yang tersedia di lembar kerja siswa.", score: 0 },
                { text: "Menilai kemampuan siswa hanya berdasarkan ketepatan pelafalan kosakata tanpa memperhatikan konteks fungsi teks.", score: 0 }
            ]),
            exp: "Prinsip dasar <strong>CTL</strong> (Johnson) adalah <em>making meaningful connections</em>—menghubungkan konten akademik dengan konteks keseharian siswa (lingkungan sekolah, sosial, budaya) sehingga siswa menemukan makna dari apa yang dipelajari.",
            cat: "Pedagogik SMP - Pendekatan Kontekstual (CTL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (FLIPPED CLASSROOM - DESAIN VIDEO MIKRO):</strong><br>Bu Dina berencana membuat video pembelajaran mandiri untuk skenario <em>Flipped Classroom</em> pada mata pelajaran IPA kelas VII SMP materi Pengukuran dengan Jangka Sorong dan Mikrometer Sekrup. Agar siswa SMP tetap fokus menonton hingga selesai dan siap melakukan praktikum di kelas, prinsip desain media pra-kelas yang paling efektif adalah...",
            ans: "Membuat video micro-learning berdurasi singkat (5–8 menit), fokus pada satu sub-konsep spesifik, dilengkapi penanda visual skala pengukuran dan 2–3 pertanyaan cek pemahaman interaktif.",
            opts: cleanAndValidateOptions([
                { text: "Membuat video micro-learning berdurasi singkat (5–8 menit), fokus pada satu sub-konsep spesifik, dilengkapi penanda visual skala pengukuran dan 2–3 pertanyaan cek pemahaman interaktif.", score: 1 },
                { text: "Merekam ceramah guru di depan papan tulis selama 45 menit penuh tanpa jeda atau ilustrasi visual dekat.", score: 0 },
                { text: "Mengunggah tautan buku elektronik setebal 200 halaman sebagai pengganti video pembelajaran mandiri.", score: 0 },
                { text: "Menyampaikan seluruh rumus dan kunci jawaban praktikum secara langsung agar siswa tidak perlu mengukur di laboratorium.", score: 0 },
                { text: "Menggunakan bahasa ilmiah tingkat perguruan tinggi tanpa animasi pembacaan skala utama dan skala nonius.", score: 0 }
            ]),
            exp: "Dalam <strong>Flipped Classroom</strong> untuk remaja SMP, rentang atensi optimal untuk video asinkron adalah <strong>micro-learning (5–8 menit)</strong> dengan visualisasi jelas dan kuis singkat (<em>active viewing</em>) agar pembelajaran tidak pasif.",
            cat: "Pedagogik SMP - Flipped Classroom"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PEMBELAJARAN TEMATIK/TERPADU - ASESMEN):</strong><br>Tim guru Bahasa Indonesia, IPA, dan Informatika kelas IX SMP berkolaborasi melaksanakan pembelajaran terpadu bertema <em>'Literasi Digital dan Etika Kecerdasan Artifisial'</em>. Setiap mata pelajaran memiliki tujuan pembelajaran tersendiri namun bermuara pada satu produk akhir bersama berupa kampanye cek fakta informasi sains.<br>Sistem penilaian yang paling efisien dan adil dalam kolaborasi pembelajaran terpadu tersebut adalah...",
            ans: "Menggunakan satu produk terpadu yang dinilai bersama menggunakan rubrik analitik dengan kriteria terpisah sesuai capaian kompetensi masing-masing mata pelajaran.",
            opts: cleanAndValidateOptions([
                { text: "Menggunakan satu produk terpadu yang dinilai bersama menggunakan rubrik analitik dengan kriteria terpisah sesuai capaian kompetensi masing-masing mata pelajaran.", score: 1 },
                { text: "Meminta siswa membuat tiga produk terpisah yang sama persis untuk dikumpulkan kepada masing-masing guru.", score: 0 },
                { text: "Memberikan satu nilai rata-rata yang sama persis untuk nilai rapor Bahasa Indonesia, IPA, dan Informatika tanpa membedakan aspeknya.", score: 0 },
                { text: "Menyerahkan seluruh proses penilaian hanya kepada guru Informatika karena produk berupa konten digital.", score: 0 },
                { text: "Menilai produk hanya berdasarkan jumlah tanda suka (likes) yang diperoleh di media sosial sekolah.", score: 0 }
            ]),
            exp: "Asesmen dalam pembelajaran terpadu lintas mata pelajaran mencegah beban tugas ganda pada siswa melalui <strong>produk tunggal terintegrasi</strong>, namun tetap menjamin akuntabilitas kurikulum lewat <strong>rubrik analitik per disiplin ilmu</strong>.",
            cat: "Pedagogik SMP - Pembelajaran Tematik/Terpadu"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (DIFERENSIASI BERDASARKAN MINAT):</strong><br>Guru Matematika kelas VIII SMP mengajarkan materi Statistika (ukuran pemusatan data: mean, median, modus). Untuk menerapkan <strong>diferensiasi konten dan proses berdasarkan minat (interest)</strong> siswa, strategi pembelajaran yang paling tepat adalah...",
            ans: "Menyediakan berbagai kumpulan data autentik sesuai minat siswa (statistik pertandingan sepak bola, data tren musik/film, atau data curah hujan) untuk dianalisis konsep mean, median, dan modusnya.",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan berbagai kumpulan data autentik sesuai minat siswa (statistik pertandingan sepak bola, data tren musik/film, atau data curah hujan) untuk dianalisis konsep mean, median, dan modusnya.", score: 1 },
                { text: "Membebaskan siswa yang tidak menyukai matematika untuk menggambar komik selama jam pelajaran berlangsung.", score: 0 },
                { text: "Hanya menggunakan data tinggi badan siswa di buku paket agar seluruh kelas mengerjakan angka yang identik.", score: 0 },
                { text: "Mengelompokkan siswa berdasarkan hobi lalu memberikan materi matematika yang berbeda bab untuk tiap kelompok.", score: 0 },
                { text: "Mengurangi jumlah soal latihan bagi siswa yang memiliki minat rendah terhadap pelajaran matematika.", score: 0 }
            ]),
            exp: "<strong>Diferensiasi berdasarkan minat</strong> (Tomlinson) memicu keterlibatan emosional dengan cara menghubungkan konsep inti kurikulum (ukuran pemusatan data) dengan topik atau konteks yang diminati peserta didik.",
            cat: "Pedagogik SMP - Pembelajaran Berdiferensiasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PENDIDIKAN INKLUSIF - PPI/IEP):</strong><br>Di kelas VII SMP inklusif terdapat peserta didik dengan hambatan intelektual ringan (<em>slow learner</em> / tunagrahita ringan) yang mengikuti pembelajaran IPA bersama teman sebayanya. Guru bersama Guru Pembimbing Khusus (GPK) menyusun Program Pembelajaran Individual (PPI).<br>Prinsip modifikasi kurikulum yang paling tepat diterapkan bagi peserta didik tersebut adalah...",
            ans: "Melakukan adaptasi tujuan dan indikator pembelajaran pada kompetensi esensial yang fungsional sesuai kapasitas kognitifnya tanpa mengisolasinya dari interaksi sosial kelas reguler.",
            opts: cleanAndValidateOptions([
                { text: "Melakukan adaptasi tujuan dan indikator pembelajaran pada kompetensi esensial yang fungsional sesuai kapasitas kognitifnya tanpa mengisolasinya dari interaksi sosial kelas reguler.", score: 1 },
                { text: "Mewajibkan siswa tersebut mencapai KKM yang sama persis dengan siswa reguler pada soal olimpiade IPA.", score: 0 },
                { text: "Menempatkan siswa tersebut di pojok belakang kelas dengan lembar mewarnai yang tidak berkaitan dengan topik kelas.", score: 0 },
                { text: "Melarang siswa tersebut ikut dalam kegiatan praktikum kelompok karena dikhawatirkan memperlambat teman-temannya.", score: 0 },
                { text: "Memberikan nilai raport kosong pada mata pelajaran IPA karena siswa memiliki hambatan intelektual.", score: 0 }
            ]),
            exp: "Dalam <strong>pendidikan inklusif</strong>, peserta didik dengan hambatan intelektual memerlukan <strong>modifikasi/adaptasi kurikulum</strong> melalui PPI yang berfokus pada keterampilan esensial dan fungsional, sembari tetap berpartisipasi aktif dalam lingkungan belajar reguler.",
            cat: "Pedagogik SMP - Pendidikan Inklusif (UDL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TaRL - PENANGGULANGAN MISKONSEPSI ALGEBRA):</strong><br>Guru Matematika kelas VII SMP melakukan asesmen diagnostik awal sebelum materi Aljabar. Ditemukan 12 siswa menganggap bahwa \\( 2x + 3y = 5xy \\) karena terbiasa menjumlahkan semua angka yang terlihat.<br>Intervensi berbasis <em>Teaching at the Right Level</em> (TaRL) yang paling efektif untuk memperbaiki level pemahaman kelompok siswa tersebut adalah...",
            ans: "Menggunakan media manipulatif konkret (seperti ubin aljabar atau kantong benda berbeda jenis) untuk membangun konsep suku sejenis sebelum beralih ke penyederhanaan simbolik.",
            opts: cleanAndValidateOptions([
                { text: "Menggunakan media manipulatif konkret (seperti ubin aljabar atau kantong benda berbeda jenis) untuk membangun konsep suku sejenis sebelum beralih ke penyederhanaan simbolik.", score: 1 },
                { text: "Menghukum siswa dengan menyuruh menulis kalimat '2x + 3y tidak sama dengan 5xy' sebanyak 50 kali.", score: 0 },
                { text: "Langsung mengajarkan pemfaktoran persamaan kuadrat agar siswa terbiasa dengan bentuk aljabar yang lebih sulit.", score: 0 },
                { text: "Memberikan kunci jawaban soal penyederhanaan aljabar untuk dihafalkan menjelang ujian tengah semester.", score: 0 },
                { text: "Mengabaikan kesalahan tersebut karena dianggap akan hilang dengan sendirinya saat siswa duduk di kelas IX.", score: 0 }
            ]),
            exp: "Pendekatan <strong>TaRL</strong> menggunakan strategi belajar berbasis aktivitas konkret-representasional-abstrak (<em>CRA</em>) yang sesuai dengan tingkat pemahaman aktual siswa untuk meruntuhkan miskonsepsi mendasar sebelum melangkah ke tingkat abstrak.",
            cat: "Pedagogik SMP - Pembelajaran Inklusif (TaRL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PBL - KUALITAS MASALAH):</strong><br>Pak Yoga, guru IPS kelas IX SMP, ingin menerapkan model <em>Problem Based Learning</em> pada topik Perdagangan Internasional. Manakah skenario pemantik yang paling tepat digunakan sebagai masalah awal dalam PBL?",
            ans: "Data melonjaknya impor produk tekstil murah yang mengancam kelangsungan sentra konveksi lokal di kabupaten setempat, disertai tugas menganalisis kebijakan proteksi dan strategi daya saing UMKM.",
            opts: cleanAndValidateOptions([
                { text: "Data melonjaknya impor produk tekstil murah yang mengancam kelangsungan sentra konveksi lokal di kabupaten setempat, disertai tugas menganalisis kebijakan proteksi dan strategi daya saing UMKM.", score: 1 },
                { text: "Daftar istilah ekspor, impor, tarif, kuota, dan devisa yang harus dicari artinya di kamus istilah ekonomi.", score: 0 },
                { text: "Peta jalur pelayaran perdagangan dunia abad ke-15 yang harus disalin kembali di buku gambar siswa.", score: 0 },
                { text: "Soal hitungan kurs jual dan kurs beli valuta asing sebanyak 15 nomor untuk dikerjakan secara individu.", score: 0 },
                { text: "Ringkasan materi faktor pendorong perdagangan internasional yang dibacakan guru melalui salindia presentasi.", score: 0 }
            ]),
            exp: "Masalah dalam <strong>PBL</strong> harus bersifat autentik, kompleks, kontekstual, dan memiliki banyak perspektif solusi (<em>ill-structured</em>) sehingga memicu analisis kritis terhadap dampak sosial-ekonomi nyata.",
            cat: "Pedagogik SMP - Model Pembelajaran (PBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PjBL - REFLEKSI PENGALAMAN BELAJAR):</strong><br>Setelah menyelesaikan proyek PjBL pembuatan kompos bokashi dari limbah daun sekolah selama tiga minggu di kelas VII SMP, guru memfasilitasi tahap terakhir sintaks PjBL, yaitu <em>Mengevaluasi Pengalaman (Evaluate the Experience)</em>.<br>Aktivitas yang paling mencerminkan esensi tahap tersebut adalah...",
            ans: "Siswa mengungkapkan perasaan, tantangan kolaborasi tim, kendala fermentasi yang diatasi, serta merumuskan rencana keberlanjutan pemanfaatan kompos di sekolah.",
            opts: cleanAndValidateOptions([
                { text: "Siswa mengungkapkan perasaan, tantangan kolaborasi tim, kendala fermentasi yang diatasi, serta merumuskan rencana keberlanjutan pemanfaatan kompos di sekolah.", score: 1 },
                { text: "Guru membagikan lembar soal pilihan ganda tentang mikroorganisme pengurai sebagai nilai satu-satunya proyek.", score: 0 },
                { text: "Siswa mulai merancang jadwal pembuatan proyek baru yang tidak berkaitan dengan pengelolaan limbah.", score: 0 },
                { text: "Guru menentukan sendiri anggota kelompok terbaik tanpa melibatkan penilaian diri dan penilaian antarteman.", score: 0 },
                { text: "Siswa membersihkan peralatan praktikum tanpa mendiskusikan proses belajar yang telah dilalui.", score: 0 }
            ]),
            exp: "Tahap <strong>Evaluate the Experience</strong> dalam PjBL berfokus pada refleksi holistik—baik aspek kognitif, keterampilan kolaborasi, maupun sikap—atas seluruh perjalanan pengerjaan proyek.",
            cat: "Pedagogik SMP - Model Pembelajaran (PjBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (DISCOVERY LEARNING - PERAN GURU):</strong><br>Dalam pembelajaran Bahasa Indonesia kelas VII SMP tentang Ciri Kebahasaan Teks Deskripsi, Bu Wulan menerapkan <em>Discovery Learning</em>. Alih-alih langsung menjelaskan definisi majas personifikasi dan kata konkret, ia membagikan tiga kutipan teks deskripsi wisata alam yang memukau.<br>Urutan instruksi fasilitasi yang paling tepat dilakukan Bu Wulan agar siswa menemukan sendiri konsep kebahasaan tersebut adalah...",
            ans: "Meminta siswa mengamati efek imajinatif kalimat terpilih, mengidentifikasi kata-kata yang seolah menghidupkan benda mati, mengklasifikasikan polanya, lalu menyimpulkan kaidah majas personifikasi.",
            opts: cleanAndValidateOptions([
                { text: "Meminta siswa mengamati efek imajinatif kalimat terpilih, mengidentifikasi kata-kata yang seolah menghidupkan benda mati, mengklasifikasikan polanya, lalu menyimpulkan kaidah majas personifikasi.", score: 1 },
                { text: "Menjelaskan definisi majas personifikasi di papan tulis lalu meminta siswa menggarisbawahi contohnya di buku.", score: 0 },
                { text: "Meminta siswa menghafal 20 jenis majas beserta contoh kalimatnya sebelum membaca teks deskripsi.", score: 0 },
                { text: "Memberikan tes diagnostik tata bahasa tanpa menyediakan contoh teks deskripsi yang kaya citraan.", score: 0 },
                { text: "Menugaskan siswa menulis karangan bebas tanpa panduan analisis unsur kebahasaan teks.", score: 0 }
            ]),
            exp: "Dalam <strong>Discovery Learning</strong>, pengetahuan tidak disajikan dalam bentuk final (<em>final form</em>), melainkan dikonstruksi sendiri oleh siswa melalui pengamatan contoh konkret, pengenalan pola, dan perumusan generalisasi.",
            cat: "Pedagogik SMP - Model Pembelajaran (Discovery)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (JIGSAW - EFISIENSI WAKTU & MATERI):</strong><br>Guru PPKn kelas VIII SMP ingin menggunakan metode Jigsaw untuk membahas empat lembaga negara (MPR, DPR, Presiden, dan Mahkamah Konstitusi). Namun, alokasi waktu pelajaran hanya 2 x 40 menit (80 menit).<br>Strategi pengelolaan kelas yang paling efektif agar seluruh sintaks Jigsaw terlaksana tuntas dalam 80 menit adalah...",
            ans: "Membagikan kartu ringkasan terfokus (1 halaman per lembaga) untuk kelompok ahli dengan batas waktu diskusi ketat 20 menit, dilanjutkan berbagi di kelompok asal 25 menit dan kuis cepat 15 menit.",
            opts: cleanAndValidateOptions([
                { text: "Membagikan kartu ringkasan terfokus (1 halaman per lembaga) untuk kelompok ahli dengan batas waktu diskusi ketat 20 menit, dilanjutkan berbagi di kelompok asal 25 menit dan kuis cepat 15 menit.", score: 1 },
                { text: "Meminta kelompok ahli mencari seluruh materi dari undang-undang tebal di perpustakaan selama 60 menit.", score: 0 },
                { text: "Menghilangkan sesi berbagi di kelompok asal sehingga setiap siswa hanya menguasai satu lembaga negara saja.", score: 0 },
                { text: "Meminta seluruh 8 kelompok mempresentasikan keempat lembaga negara secara bergiliran di depan kelas.", score: 0 },
                { text: "Mengganti diskusi kelompok ahli dengan ceramah guru selama 50 menit di awal pembelajaran.", score: 0 }
            ]),
            exp: "Manajemen waktu dan bahan ajar terstruktur (<em>expert sheets</em>) merupakan kunci keberhasilan implementasi <strong>Jigsaw</strong> di SMP agar transisi antar-kelompok berjalan mulus dan seluruh siswa menguasai keempat sub-materi.",
            cat: "Pedagogik SMP - Strategi Kooperatif (Jigsaw)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (CTL - KONSTRUKTIVISME VS BEHAVIORISME):</strong><br>Perhatikan perbandingan dua skenario pembelajaran IPA kelas VIII SMP pada materi Getaran dan Gelombang berikut:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='100' viewBox='0 0 330 100' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='12' width='148' height='76' rx='8' fill='#FEF2F2' stroke='#DC2626' stroke-width='1.5'/><text x='84' y='30' fill='#991B1B' font-size='9' font-weight='bold' text-anchor='middle'>Kelas P (Konvensional)</text><text x='84' y='46' fill='#7F1D1D' font-size='8' text-anchor='middle'>Guru mendikte rumus f = n/t,</text><text x='84' y='59' fill='#7F1D1D' font-size='8' text-anchor='middle'>lalu siswa mengerjakan 25 soal</text><text x='84' y='72' fill='#7F1D1D' font-size='8' text-anchor='middle'>hitungan frekuensi abstrak.</text><rect x='172' y='12' width='148' height='76' rx='8' fill='#F0FDF4' stroke='#16A34A' stroke-width='1.5'/><text x='246' y='30' fill='#166534' font-size='9' font-weight='bold' text-anchor='middle'>Kelas Q (Pendekatan CTL)</text><text x='246' y='46' fill='#14532D' font-size='8' text-anchor='middle'>Siswa menyelidiki ayunan bandul</text><text x='246' y='59' fill='#14532D' font-size='8' text-anchor='middle'>&amp; senar gitar untuk membangun</text><text x='246' y='72' fill='#14532D' font-size='8' text-anchor='middle'>konsep frekuensi dan nada.</text></svg></div>Berdasarkan landasan filosofis <em>Contextual Teaching and Learning</em> (CTL), keunggulan utama pembelajaran pada <strong>Kelas Q</strong> adalah...",
            ans: "Pengetahuan dibangun secara aktif oleh siswa melalui pengalaman empiris dan keterkaitan fenomena nyata sehingga retensi konsep bertahan jangka panjang.",
            opts: cleanAndValidateOptions([
                { text: "Pengetahuan dibangun secara aktif oleh siswa melalui pengalaman empiris dan keterkaitan fenomena nyata sehingga retensi konsep bertahan jangka panjang.", score: 1 },
                { text: "Siswa lebih cepat menghafal rumus f = n/t tanpa perlu memahami hubungan panjang tali dengan periode ayunan.", score: 0 },
                { text: "Guru tidak perlu menyiapkan instrumen penilaian karena aktivitas memainkan senar gitar sudah otomatis tuntas.", score: 0 },
                { text: "Pembelajaran berlangsung lebih tenang tanpa interaksi diskusi antarsiswa di dalam kelas.", score: 0 },
                { text: "Materi getaran dan gelombang dibatasi hanya untuk siswa yang memiliki alat musik gitar di rumah.", score: 0 }
            ]),
            exp: "Pendekatan <strong>CTL</strong> berlandaskan filsafat <strong>konstruktivisme</strong>, yang meyakini bahwa belajar bukan sekadar menghafal fakta/rumus, melainkan mengonstruksi makna melalui keterlibatan aktif dengan fenomena dunia nyata.",
            cat: "Pedagogik SMP - Pendekatan Kontekstual (CTL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (FLIPPED CLASSROOM - KOLABORASI TATAP MUKA):</strong><br>Dalam pembelajaran IPS kelas VIII SMP dengan model <em>Flipped Classroom</em> pada materi Mobilitas Sosial, siswa telah mempelajari konsep mobilitas vertikal dan horizontal di rumah. Saat sesi tatap muka berlangsung, aktivitas kelas yang paling mencerminkan pemanfaatan waktu sinkron yang optimal adalah...",
            ans: "Simulasi studi kasus jalur mobilitas sosial berbagai profesi di masyarakat dalam kelompok kolaboratif disertai umpan balik langsung dari guru.",
            opts: cleanAndValidateOptions([
                { text: "Simulasi studi kasus jalur mobilitas sosial berbagai profesi di masyarakat dalam kelompok kolaboratif disertai umpan balik langsung dari guru.", score: 1 },
                { text: "Meminta siswa menyalin ulang catatan dari video pembelajaran ke dalam buku tulis selama satu jam penuh.", score: 0 },
                { text: "Guru membacakan kembali definisi mobilitas sosial dari buku paket karena khawatir siswa lupa.", score: 0 },
                { text: "Menyuruh siswa menonton video pembelajaran lanjutan untuk materi bab berikutnya secara diam-diam.", score: 0 },
                { text: "Mengadakan tes hafalan definisi sosiologi tanpa diskusi atau analisis kasus sosial.", score: 0 }
            ]),
            exp: "Inti dari <strong>Flipped Classroom</strong> adalah mengubah ruang kelas menjadi ruang kerja aktif dan kolaboratif (<em>active learning studio</em>) di mana siswa menerapkan konsep yang dipelajari pra-kelas dengan pendampingan langsung guru.",
            cat: "Pedagogik SMP - Flipped Classroom"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PEMBELAJARAN TERPADU - INTEGRASI LITERASI & NUMERASI):</strong><br>Guru Matematika dan Guru IPA kelas VIII SMP merancang unit pembelajaran terpadu bertema <em>'Jejak Karbon dan Efisiensi Energi Listrik Rumah Tangga'</em>. Siswa menghitung konsumsi daya listrik alat rumah tangga (kWh), mengonversinya ke biaya bulanan dan emisi karbon, lalu merumuskan rekomendasi penghematan energi.<br>Keterampilan abad ke-21 dan literasi dasar yang terintegrasi secara simultan dalam pembelajaran terpadu ini adalah...",
            ans: "Literasi numerasi terapan, literasi sains lingkungan, dan berpikir kritis dalam pengambilan keputusan berkelanjutan.",
            opts: cleanAndValidateOptions([
                { text: "Literasi numerasi terapan, literasi sains lingkungan, dan berpikir kritis dalam pengambilan keputusan berkelanjutan.", score: 1 },
                { text: "Keterampilan menghafal tabel periodik unsur dan rumus trigonometri lanjutan.", score: 0 },
                { text: "Keterampilan menyalin tagihan listrik tanpa memahami hubungan antara daya (Watt) dan waktu pemakaian.", score: 0 },
                { text: "Pemisahan tegas antara perhitungan aritmetika matematika dan konsep fisika kelistrikan.", score: 0 },
                { text: "Keterampilan motorik merakit instalasi listrik tegangan tinggi secara mandiri di rumah.", score: 0 }
            ]),
            exp: "Pembelajaran terpadu lintas Matematika dan IPA tersebut memadukan <strong>numerasi</strong> (perhitungan tarif/kWh), <strong>literasi sains</strong> (energi dan emisi karbon), serta kecakapan hidup berkelanjutan secara kontekstual.",
            cat: "Pedagogik SMP - Pembelajaran Tematik/Terpadu"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (DIFERENSIASI PROFIL BELAJAR):</strong><br>Bu Rina mengajar materi Bangun Ruang Sisi Lengkung (Tabung, Kerucut, Bola) di kelas IX SMP. Hasil pemetaan profil belajar menunjukkan adanya kelompok siswa dengan kecenderungan visual-spasial, auditori-verbal, dan kinestetik-taktil.<br>Rancangan kegiatan inti berdiferensiasi yang paling tepat mengakomodasi ketiga profil belajar tersebut untuk mencapai tujuan menentukan luas permukaan tabung adalah...",
            ans: "Menyediakan simulasi jaring-jaring tabung interaktif 3D bagi siswa visual, diskusi penjelasan langkah penurunan rumus bagi siswa auditori, serta aktivitas membongkar kaleng/model kertas tabung bagi siswa kinestetik.",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan simulasi jaring-jaring tabung interaktif 3D bagi siswa visual, diskusi penjelasan langkah penurunan rumus bagi siswa auditori, serta aktivitas membongkar kaleng/model kertas tabung bagi siswa kinestetik.", score: 1 },
                { text: "Hanya mewajibkan seluruh siswa menghafal rumus L = 2πr(r + t) melalui nyanyian bersama di kelas.", score: 0 },
                { text: "Memisahkan siswa visual, auditori, dan kinestetik ke dalam tiga kelas berbeda secara permanen.", score: 0 },
                { text: "Memberikan soal yang lebih mudah kepada siswa kinestetik karena dianggap tidak mampu berpikir abstrak.", score: 0 },
                { text: "Melarang siswa kinestetik menggunakan benda konkret karena dianggap bermain-main saat pelajaran matematika.", score: 0 }
            ]),
            exp: "<strong>Diferensiasi proses berdasarkan profil belajar</strong> menyediakan beragam jalur modalitas (simulasi visual, diskusi verbal, manipulasi benda konkret) untuk memahami konsep yang sama—yakni luas permukaan tabung sebagai gabungan dua lingkaran dan selimut persegi panjang.",
            cat: "Pedagogik SMP - Pembelajaran Berdiferensiasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (UDL - PERANCANGAN PROAKTIF VS RETROAKTIF):</strong><br>Dua guru SMP berdiskusi tentang pengelolaan kelas inklusif. Guru X berpendapat: <em>'Saya akan membuat satu RPP standar terlebih dahulu, nanti jika ada siswa berkebutuhan khusus yang kesulitan baru saya buatkan tugas tambahan terpisah.'</em> Guru Y berpendapat: <em>'Sejak awal menyusun modul ajar, saya sudah merancang opsi materi beragam, fleksibilitas cara pengerjaan, dan alat bantu visual-audio untuk seluruh kelas.'</em><br>Berdasarkan konsep <em>Universal Design for Learning</em> (UDL), pandangan yang paling tepat adalah...",
            ans: "Pandangan Guru Y tepat karena UDL bersifat proaktif—merancang fleksibilitas aksesibilitas sejak awal perencanaan kurikulum sehingga bermanfaat bagi seluruh siswa tanpa stigma.",
            opts: cleanAndValidateOptions([
                { text: "Pandangan Guru Y tepat karena UDL bersifat proaktif—merancang fleksibilitas aksesibilitas sejak awal perencanaan kurikulum sehingga bermanfaat bagi seluruh siswa tanpa stigma.", score: 1 },
                { text: "Pandangan Guru X tepat karena akomodasi inklusif hanya boleh diberikan setelah siswa mengalami kegagalan ujian.", score: 0 },
                { text: "Pandangan Guru X lebih efisien karena tidak memerlukan pemetaan keberagaman karakteristik peserta didik.", score: 0 },
                { text: "Pandangan Guru Y keliru karena UDL hanya diperuntukkan bagi sekolah khusus luar biasa (SLB).", score: 0 },
                { text: "Kedua pandangan keliru karena dalam kelas inklusif semua siswa harus diperlakukan seragam tanpa opsi.", score: 0 }
            ]),
            exp: "Perbedaan fundamental <strong>UDL</strong> dibandingkan pendekatan tradisional adalah sifatnya yang <strong>proaktif</strong> (membangun aksesibilitas dan fleksibilitas sejak tahap desain pembelajaran) sehingga mengurangi hambatan belajar bagi semua peserta didik sejak hari pertama.",
            cat: "Pedagogik SMP - Pendidikan Inklusif (UDL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TaRL - PRINSIP NON-STIGMATISASI):</strong><br>Saat menerapkan pendekatan <em>Teaching at the Right Level</em> (TaRL) pada mata pelajaran Bahasa Inggris kelas VII SMP, seorang guru memberi nama kelompok berdasarkan tingkat kemampuan dengan label: 'Kelompok Pintar', 'Kelompok Sedang', dan 'Kelompok Lambat'. Akibatnya, siswa di 'Kelompok Lambat' merasa rendah diri dan enggan berpartisipasi.<br>Perbaikan pedagogis dan psikologis yang paling tepat dilakukan guru adalah...",
            ans: "Mengganti nama kelompok menggunakan istilah netral dan inspiratif (misalnya nama ilmuwan/tokoh/warna) serta menjelaskan bahwa pengelompokan bersifat sementara untuk memberikan dukungan latihan yang pas bagi setiap siswa.",
            opts: cleanAndValidateOptions([
                { text: "Mengganti nama kelompok menggunakan istilah netral dan inspiratif (misalnya nama ilmuwan/tokoh/warna) serta menjelaskan bahwa pengelompokan bersifat sementara untuk memberikan dukungan latihan yang pas bagi setiap siswa.", score: 1 },
                { text: "Mempertahankan nama kelompok tersebut agar siswa di 'Kelompok Lambat' merasa malu dan termotivasi belajar.", score: 0 },
                { text: "Mengumumkan peringkat nilai diagnostik seluruh siswa di papan pengumuman kelas setiap minggu.", score: 0 },
                { text: "Menghentikan penerapan TaRL dan kembali memberikan materi yang sama sulitnya kepada seluruh kelas.", score: 0 },
                { text: "Meminta siswa 'Kelompok Pintar' mengawasi dan menegur teman-temannya di 'Kelompok Lambat'.", score: 0 }
            ]),
            exp: "Dalam praktik <strong>TaRL</strong> pada usia remaja SMP yang sensitif terhadap penerimaan sosial, pengelompokan harus menggunakan <strong>penamaan netral</strong> dan membangun pola pikir bertumbuh (<em>growth mindset</em>) tanpa pelabelan atau stigmatisasi.",
            cat: "Pedagogik SMP - Pembelajaran Inklusif (TaRL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PBL - INTEGRASI DATA KUANTITATIF):</strong><br>Dalam pembelajaran Matematika kelas VIII SMP berbasis <em>Problem Based Learning</em>, siswa disajikan studi kasus pemilihan paket internet terbaik dari tiga operator seluler dengan struktur tarif tetap dan biaya kuota tambahan per gigabyte yang berbeda: \\( C_1(x) = 30.000 + 5.000x \\), \\( C_2(x) = 50.000 + 2.000x \\), dan \\( C_3(x) = 75.000 \\) (tanpa batas).<br>Proses penyelidikan kolaboratif yang paling bermakna untuk memecahkan masalah autentik tersebut adalah...",
            ans: "Siswa memodelkan fungsi biaya, menggambar grafik perpotongan ketiga persamaan untuk menemukan titik impas (break-even point), dan menyusun rekomendasi pilihan paket berdasarkan profil pemakaian kuota.",
            opts: cleanAndValidateOptions([
                { text: "Siswa memodelkan fungsi biaya, menggambar grafik perpotongan ketiga persamaan untuk menemukan titik impas (break-even point), dan menyusun rekomendasi pilihan paket berdasarkan profil pemakaian kuota.", score: 1 },
                { text: "Siswa memilih satu operator secara acak berdasarkan warna logo yang paling menarik tanpa menghitung fungsi biaya.", score: 0 },
                { text: "Guru langsung memberitahu bahwa paket C2 selalu paling murah untuk semua kondisi pemakaian kuota.", score: 0 },
                { text: "Siswa hanya menghafal rumus gradien garis lurus tanpa menghubungkannya dengan biaya tambahan per gigabyte.", score: 0 },
                { text: "Siswa diminta menghitung biaya untuk x = 1 saja dan mengabaikan skenario pemakaian kuota tinggi.", score: 0 }
            ]),
            exp: "Masalah autentik dalam <strong>PBL Matematika</strong> mendorong siswa menggunakan konsep fungsi linear dan titik potong grafik secara analitis untuk mengambil keputusan rasional berbasis kondisi nyata (profil pemakaian data).",
            cat: "Pedagogik SMP - Model Pembelajaran (PBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PjBL - KOLABORASI EKSTERNAL/MITRA):</strong><br>Siswa kelas IX SMP melaksanakan proyek PjBL pembuatan purwarupa sistem hidroponik sederhana untuk memanfaatkan lahan sempit di pekarangan sekolah. Untuk memperkaya kualitas penyelidikan dan validitas produk proyek, langkah strategis yang dapat diintegrasikan guru adalah...",
            ans: "Menghadirkan penyuluh pertanian lokal atau komunitas urban farming sebagai narasumber konsultasi saat fase perancangan dan juri umpan balik saat pameran karya.",
            opts: cleanAndValidateOptions([
                { text: "Menghadirkan penyuluh pertanian lokal atau komunitas urban farming sebagai narasumber konsultasi saat fase perancangan dan juri umpan balik saat pameran karya.", score: 1 },
                { text: "Menyerahkan seluruh pembuatan instalasi hidroponik kepada tukang kebun sekolah agar hasilnya terlihat profesional.", score: 0 },
                { text: "Melarang siswa mencari referensi dari luar buku paket IPA terbitan lima tahun lalu.", score: 0 },
                { text: "Membatalkan uji tanam sayuran dan hanya menilai sketsa gambar pipa di atas kertas.", score: 0 },
                { text: "Mewajibkan setiap siswa membeli peralatan hidroponik industri yang mahal secara individu.", score: 0 }
            ]),
            exp: "Salah satu ciri keunggulan <strong>PjBL</strong> berstandar tinggi (<em>Gold Standard PBL</em>) adalah <strong>keautentikan (authenticity)</strong> dan <strong>produk publik (public product)</strong> yang melibatkan umpan balik pakar atau komunitas nyata di luar ruang kelas.",
            cat: "Pedagogik SMP - Model Pembelajaran (PjBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (DISCOVERY LEARNING - KESALAHAN KONSEP AWAL):</strong><br>Pada pembelajaran IPA kelas VII SMP tentang Perubahan Fisika dan Perubahan Kimia, saat tahap <em>Data Collection</em> siswa membakar kertas hingga menjadi abu dan melarutkan gula ke dalam air. Sebagian siswa berhipotesis bahwa melarutkan gula adalah perubahan kimia karena gula 'menghilang' di dalam air.<br>Intervensi guru yang paling tepat sesuai ruh <em>Discovery Learning</em> adalah...",
            ans: "Memfasilitasi siswa menguapkan larutan gula tersebut hingga terbentuk kembali kristal gula, sehingga siswa menemukan sendiri bukti apakah terbentuk zat baru atau tidak.",
            opts: cleanAndValidateOptions([
                { text: "Memfasilitasi siswa menguapkan larutan gula tersebut hingga terbentuk kembali kristal gula, sehingga siswa menemukan sendiri bukti apakah terbentuk zat baru atau tidak.", score: 1 },
                { text: "Langsung memarahi kelompok tersebut dan menyuruh mereka menyalin definisi perubahan fisika di papan tulis.", score: 0 },
                { text: "Membenarkan hipotesis keliru siswa agar mereka tidak kehilangan rasa percaya diri saat berdiskusi.", score: 0 },
                { text: "Menghentikan seluruh praktikum dan membacakan daftar 20 contoh perubahan fisika dan kimia.", score: 0 },
                { text: "Mengurangi nilai kelompok tersebut secara permanen karena salah merumuskan hipotesis awal.", score: 0 }
            ]),
            exp: "Dalam <strong>Discovery Learning</strong>, hipotesis yang keliru merupakan bagian alami dari proses inkuiri. Guru memfasilitasi eksperimen lanjutan (penguapan larutan gula) agar siswa membuktikan sendiri (<em>verification</em>) bahwa sifat asli gula tidak berubah.",
            cat: "Pedagogik SMP - Model Pembelajaran (Discovery)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (DIFERENSIASI BERKELANJUTAN & ASESMEN FORMATIF):</strong><br>Perhatikan siklus pembelajaran berdiferensiasi berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='320' height='100' viewBox='0 0 320 100' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='30' width='82' height='42' rx='8' fill='#4F46E5'/><text x='51' y='48' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>1. Asesmen</text><text x='51' y='60' fill='#E0E7FF' font-size='8.5' font-weight='bold' text-anchor='middle'>Diagnostik</text><path d='M 95 51 L 116 51' stroke='#334155' stroke-width='2'/><rect x='119' y='30' width='82' height='42' rx='8' fill='#059669'/><text x='160' y='48' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>2. Adaptasi</text><text x='160' y='60' fill='#D1FAE5' font-size='8.5' font-weight='bold' text-anchor='middle'>Konten/Proses</text><path d='M 204 51 L 225 51' stroke='#334155' stroke-width='2'/><rect x='228' y='30' width='82' height='42' rx='8' fill='#D97706'/><text x='269' y='48' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>3. Asesmen</text><text x='269' y='60' fill='#FEF3C7' font-size='8.5' font-weight='bold' text-anchor='middle'>Formatif &amp; Produk</text><path d='M 269 75 Q 160 102 51 75' fill='none' stroke='#64748B' stroke-width='1.5' stroke-dasharray='4,3'/></svg></div>Makna panah putus-putus yang menghubungkan kembali Tahap 3 ke Tahap 1 pada diagram siklus tersebut adalah...",
            ans: "Pembelajaran berdiferensiasi merupakan proses iteratif di mana hasil asesmen formatif dan produk menjadi dasar pemetaan ulang kebutuhan belajar siswa untuk siklus materi berikutnya.",
            opts: cleanAndValidateOptions([
                { text: "Pembelajaran berdiferensiasi merupakan proses iteratif di mana hasil asesmen formatif dan produk menjadi dasar pemetaan ulang kebutuhan belajar siswa untuk siklus materi berikutnya.", score: 1 },
                { text: "Siswa yang gagal pada Tahap 3 harus mengulang seluruh mata pelajaran dari awal semester tanpa perubahan strategi.", score: 0 },
                { text: "Asesmen diagnostik hanya perlu dilakukan satu kali pada saat penerimaan peserta didik baru kelas VII.", score: 0 },
                { text: "Guru wajib mengganti seluruh kurikulum nasional setiap kali menyelesaikan satu kali asesmen formatif.", score: 0 },
                { text: "Tahap adaptasi konten dapat dilewati apabila siswa sudah mengerjakan tes sumatif akhir tahun.", score: 0 }
            ]),
            exp: "Pembelajaran berdiferensiasi bukan peristiwa sekali jadi, melainkan <strong>siklus berkelanjutan (iteratif)</strong>: asesmen formatif terus-menerus menginformasikan penyesuaian konten, proses, dan produk pada pertemuan selanjutnya.",
            cat: "Pedagogik SMP - Pembelajaran Berdiferensiasi"
        }
    ];

    soalPKhususB.forEach((item) => {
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

	    //literasi & numerasi, inovasi teknologi (TPACK, Cognitive Load Theory) dan psikologi pendidikan & PSE (CASEL, Growth Mindset, Flow)
        const soalPKhususC = [
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (LITERASI MEMBACA - INFERENSI & EVALUASI):</strong><br>Bu Ratih, guru Bahasa Indonesia kelas VIII SMP, menyajikan dua artikel berita daring yang membahas pembangunan pusat perbelanjaan modern di lahan terbuka hijau kota dari dua sudut pandang berbeda (investor dan aktivis lingkungan). Siswa diminta mengidentifikasi bias penulis, membandingkan validitas bukti, serta menilai kredibilitas sumber.<br>Kompetensi literasi membaca tingkat tinggi menurut kerangka Asesmen Nasional/PISA yang sedang dilatihkan Bu Ratih adalah...",
                ans: "Mengevaluasi dan merefleksikan isi teks (Evaluate and Reflect) dengan menilai kualitas argumen serta mendeteksi bias informasi.",
                opts: cleanAndValidateOptions([
                    { text: "Mengevaluasi dan merefleksikan isi teks (Evaluate and Reflect) dengan menilai kualitas argumen serta mendeteksi bias informasi.", score: 1 },
                    { text: "Mengakses dan menemukan informasi tersurat (Access and Retrieve) dengan mencatat tanggal terbit artikel.", score: 0 },
                    { text: "Membaca nyaring (Reading Aloud) untuk melatih ketepatan intonasi dan pelafalan tanda baca.", score: 0 },
                    { text: "Menyalin ulang struktur teks eksposisi secara verbatim ke dalam buku catatan harian siswa.", score: 0 },
                    { text: "Menghafal daftar kosakata baku dari Kamus Besar Bahasa Indonesia tanpa konteks wacana.", score: 0 }
                ]),
                exp: "Dalam kerangka literasi membaca PISA/AKM, level kognitif tertinggi adalah <strong>Mengevaluasi dan Merefleksikan</strong>, yakni kemampuan menilai kredibilitas sumber, mendeteksi bias, serta membandingkan sudut pandang antarteks secara kritis.",
                cat: "Pedagogik SMP - Literasi & Numerasi"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (NUMERASI LINTAS MATA PELAJARAN):</strong><br>Perhatikan grafik pertumbuhan populasi bakteri di laboratorium IPA kelas IX SMP berikut:<div style='margin: 12px 0; text-align: center;'><svg width='320' height='120' viewBox='0 0 320 120' xmlns='http://www.w3.org/2000/svg'><line x1='45' y1='95' x2='295' y2='95' stroke='#64748B' stroke-width='2'/><line x1='45' y1='15' x2='45' y2='95' stroke='#64748B' stroke-width='2'/><polyline points='55,90 110,85 165,72 220,46 275,18' fill='none' stroke='#4F46E5' stroke-width='2.5'/><circle cx='55' cy='90' r='3.5' fill='#4F46E5'/><circle cx='110' cy='85' r='3.5' fill='#4F46E5'/><circle cx='165' cy='72' r='3.5' fill='#4F46E5'/><circle cx='220' cy='46' r='3.5' fill='#4F46E5'/><circle cx='275' cy='18' r='3.5' fill='#4F46E5'/><text x='55' y='108' fill='#334155' font-size='8' text-anchor='middle'>0 jam</text><text x='110' y='108' fill='#334155' font-size='8' text-anchor='middle'>1 jam</text><text x='165' y='108' fill='#334155' font-size='8' text-anchor='middle'>2 jam</text><text x='220' y='108' fill='#334155' font-size='8' text-anchor='middle'>3 jam</text><text x='275' y='108' fill='#334155' font-size='8' text-anchor='middle'>4 jam</text><text x='170' y='25' fill='#312E81' font-size='9' font-weight='bold' text-anchor='middle'>Model: N(t) = 100 · 2^t</text></svg></div>Guru IPA mengajak siswa memprediksi jumlah koloni pada jam ke-5 dan menganalisis implikasinya terhadap masa simpan makanan di suhu ruang. Aktivitas tersebut mencerminkan penguatan numerasi pada aspek...",
                ans: "Menginterpretasikan model matematika eksponensial dalam konteks saintifik nyata untuk mengambil keputusan rasional.",
                opts: cleanAndValidateOptions([
                    { text: "Menginterpretasikan model matematika eksponensial dalam konteks saintifik nyata untuk mengambil keputusan rasional.", score: 1 },
                    { text: "Melatih hafalan tabel perkalian dasar tanpa menghubungkannya dengan fenomena pembelahan sel.", score: 0 },
                    { text: "Menggambar garis lurus sembarang tanpa memperhatikan laju perubahan variabel pada sumbu koordinat.", score: 0 },
                    { text: "Menghitung luas daerah di bawah kurva menggunakan integral kalkulus tingkat perguruan tinggi.", score: 0 },
                    { text: "Memisahkan pelajaran IPA dan Matematika agar siswa tidak bingung dengan simbol pangkat.", score: 0 }
                ]),
                exp: "Esensi <strong>numerasi</strong> lintas kurikulum adalah kemampuan memformulasi, menerapkan, dan <strong>menginterpretasikan matematika</strong> (seperti fungsi eksponensial \\( N(t) = 100 \\cdot 2^t \\)) dalam beragam konteks kehidupan nyata.",
                cat: "Pedagogik SMP - Literasi & Numerasi"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TPACK - INTEGRASI TEKNOLOGI BERMAKNA):</strong><br>Pak Ardi, guru Matematika kelas VIII SMP, ingin mengajarkan materi Transformasi Geometri (Translasi, Refleksi, Rotasi, Dilatasi). Ia memiliki akses ke aplikasi simulasi dinamis GeoGebra dan proyektor interaktif.<br>Manakah skenario pembelajaran yang paling mencerminkan penerapan kerangka <strong>TPACK (Technological Pedagogical Content Knowledge)</strong> secara utuh?",
                ans: "Siswa memanipulasi titik koordinat bangun datar secara langsung di GeoGebra dalam kelompok inkuiri untuk menemukan pola perubahan koordinat hasil refleksi sebelum memformulasikan matriks/rumusnya.",
                opts: cleanAndValidateOptions([
                    { text: "Siswa memanipulasi titik koordinat bangun datar secara langsung di GeoGebra dalam kelompok inkuiri untuk menemukan pola perubahan koordinat hasil refleksi sebelum memformulasikan matriks/rumusnya.", score: 1 },
                    { text: "Guru memindahkan seluruh teks dan rumus dari buku cetak ke salindia PowerPoint lalu membacakannya selama 80 menit.", score: 0 },
                    { text: "Siswa diminta mengunduh aplikasi GeoGebra hanya untuk menggambar kartun bebas tanpa kaitan dengan koordinat Kartesius.", score: 0 },
                    { text: "Guru menampilkan video animasi berdurasi 40 menit sementara siswa dilarang berdiskusi atau menyentuh perangkat.", score: 0 },
                    { text: "Siswa mengerjakan soal latihan pilihan ganda di kertas kemudian memotretnya untuk dikirim lewat grup pesan instan.", score: 0 }
                ]),
                exp: "<strong>TPACK</strong> terjadi ketika teknologi (GeoGebra) bersinergi dengan strategi pedagogis konstruktivis (inkuiri terbimbing) untuk memvisualisasikan konsep konten abstrak (transformasi koordinat) yang sulit diamati secara statis di papan tulis.",
                cat: "Pedagogik SMP - Inovasi Teknologi (TPACK)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (COGNITIVE LOAD THEORY - EXTRANEOUS LOAD):</strong><br>Bu Sinta membuat media presentasi digital untuk materi Sistem Peredaran Darah Manusia kelas VIII SMP. Pada satu salindia, ia menempatkan tiga paragraf teks panjang, dua grafik beresolusi rendah, musik latar instrumental yang keras, serta animasi teks berputar-putar pada setiap kalimat.<br>Berdasarkan <em>Cognitive Load Theory</em> (John Sweller), kelemahan utama desain media Bu Sinta adalah...",
                ans: "Meningkatkan beban kognitif ekstrinsik (extraneous cognitive load) yang menguras kapasitas memori kerja (working memory) siswa sehingga menghambat pembentukan skema konsep inti.",
                opts: cleanAndValidateOptions([
                    { text: "Meningkatkan beban kognitif ekstrinsik (extraneous cognitive load) yang menguras kapasitas memori kerja (working memory) siswa sehingga menghambat pembentukan skema konsep inti.", score: 1 },
                    { text: "Mengurangi beban kognitif intrinsik (intrinsic cognitive load) dengan menyederhanakan kompleksitas anatomi jantung.", score: 0 },
                    { text: "Meningkatkan beban kognitif relevan (germane cognitive load) sehingga siswa langsung menghafal seluruh materi.", score: 0 },
                    { text: "Memperluas kapasitas memori jangka panjang (long-term memory) secara otomatis melalui stimulasi musik keras.", score: 0 },
                    { text: "Menghilangkan kebutuhan siswa untuk memproses informasi melalui saluran visual dan auditori secara seimbang.", score: 0 }
                ]),
                exp: "Menurut <strong>Cognitive Load Theory</strong> (dan prinsip koherensi Mayer), elemen dekoratif berlebihan (musik keras, animasi berputar, teks padat) menciptakan <strong>extraneous cognitive load</strong> yang membebani <em>working memory</em> berkapasitas terbatas.",
                cat: "Pedagogik SMP - Cognitive Load Theory"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (PSE CASEL - KESADARAN DIRI / SELF-AWARENESS):</strong><br>Menjelang asesmen sumatif Matematika kelas IX SMP, beberapa siswa tampak gelisah, berkeringat dingin, dan berkata, <em>'Saya pasti gagal lagi, otak saya memang tidak cocok untuk berhitung.'</em><br>Intervensi guru yang paling tepat untuk melatih kompetensi <strong>Kesadaran Diri (Self-Awareness)</strong> dalam kerangka CASEL adalah...",
                ans: "Memandu siswa mengenali dan menamai emosi kecemasan yang sedang dirasakan, mengidentifikasi pemicunya, serta merefleksikan kekuatan diri dan strategi belajar yang pernah berhasil sebelumnya.",
                opts: cleanAndValidateOptions([
                    { text: "Memandu siswa mengenali dan menamai emosi kecemasan yang sedang dirasakan, mengidentifikasi pemicunya, serta merefleksikan kekuatan diri dan strategi belajar yang pernah berhasil sebelumnya.", score: 1 },
                    { text: "Menegur siswa di depan kelas agar tidak bersikap lemah dan menyuruh mereka menahan rasa takut tanpa mengeluh.", score: 0 },
                    { text: "Membenarkan anggapan siswa bahwa bakat matematika bersifat bawaan lahir sehingga tidak perlu dipaksakan.", score: 0 },
                    { text: "Langsung membagikan lembar soal ujian tanpa memberikan ruang transisi emosional agar waktu tidak terbuang.", score: 0 },
                    { text: "Mengalihkan pembicaraan dengan menceritakan prestasi nilai tertinggi kakak kelas tahun lalu.", score: 0 }
                ]),
                exp: "Kompetensi <strong>Self-Awareness</strong> (CASEL) mencakup kemampuan mengenali emosi, pikiran, dan nilai diri secara akurat serta memahami bagaimana hal tersebut memengaruhi perilaku dan rasa percaya diri (<em>self-efficacy</em>).",
                cat: "Pedagogik SMP - Psikologi & PSE (CASEL)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (GROWTH MINDSET - UMPAN BALIK PROSES):</strong><br>Dika, siswa kelas VII SMP, mendapatkan nilai di bawah kriteria ketercapaian pada tugas menulis teks deskripsi berbahasa Inggris. Ia tampak murung dan hendak merobek lembar kerjanya. Menurut teori <em>Growth Mindset</em> (Carol Dweck), kalimat umpan balik guru yang paling efektif menumbuhkan pola pikir bertumbuh adalah...",
                ans: "Kamu belum menguasai penggunaan kata sifat deskriptif pada paragraf kedua, tetapi struktur pembukamu sudah jelas; mari kita tinjau strategi kosakata baru yang bisa kamu coba untuk revisi berikutnya.",
                opts: cleanAndValidateOptions([
                    { text: "Kamu belum menguasai penggunaan kata sifat deskriptif pada paragraf kedua, tetapi struktur pembukamu sudah jelas; mari kita tinjau strategi kosakata baru yang bisa kamu coba untuk revisi berikutnya.", score: 1 },
                    { text: "Tidak apa-apa Dika, memang tidak semua anak memiliki bakat alami dalam bahasa asing, yang penting kamu sudah rajin hadir.", score: 0 },
                    { text: "Kamu adalah anak yang sangat pintar, hanya saja kali ini kamu kurang beruntung saat mengerjakan tugas menulis.", score: 0 },
                    { text: "Nilai ini membuktikan kamu kurang teliti dibandingkan teman sebangkumu yang selalu mendapat nilai sempurna.", score: 0 },
                    { text: "Cukup perbaiki tulisan tanganmu agar terlihat lebih rapi, tanpa perlu mengubah isi paragraf yang masih keliru.", score: 0 }
                ]),
                exp: "Dalam <strong>Growth Mindset</strong>, penggunaan kata <em>'belum' (not yet)</em> serta pujian yang berfokus pada <strong>proses, strategi, dan upaya spesifik</strong> (bukan kecerdasan bawaan atau penghiburan pasif) mendorong ketahanan akademik.",
                cat: "Pedagogik SMP - Psikologi Pendidikan (Growth Mindset)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI FLOW - CSIKSZENTMIHALYI):</strong><br>Perhatikan diagram kondisi psikologis belajar menurut teori <em>Flow</em> (Mihaly Csikszentmihalyi) berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='300' height='130' viewBox='0 0 300 130' xmlns='http://www.w3.org/2000/svg'><line x1='50' y1='105' x2='270' y2='105' stroke='#334155' stroke-width='2'/><line x1='50' y1='15' x2='50' y2='105' stroke='#334155' stroke-width='2'/><polygon points='50,105 255,20 265,35 65,105' fill='rgba(16, 185, 129, 0.25)' stroke='#059669' stroke-width='1.5'/><text x='165' y='64' fill='#065F46' font-size='9' font-weight='bold' text-anchor='middle' transform='rotate(-22 165 64)'>ZONA FLOW</text><text x='105' y='40' fill='#DC2626' font-size='9' font-weight='bold' text-anchor='middle'>Kecemasan (Anxiety)</text><text x='215' y='88' fill='#D97706' font-size='9' font-weight='bold' text-anchor='middle'>Kebosanan (Boredom)</text><text x='160' y='122' fill='#1E293B' font-size='9' font-weight='bold' text-anchor='middle'>Tingkat Keterampilan Siswa (Skill) →</text><text x='18' y='62' fill='#1E293B' font-size='9' font-weight='bold' text-anchor='middle' transform='rotate(-90 18 62)'>Tantangan (Challenge) →</text></svg></div>Dalam pembelajaran Informatika kelas VIII SMP, sekelompok siswa mahir tampak mengobrol dan bermain gim karena tugas pemrograman blok dirasa terlalu mudah (berada di area <strong>Kebosanan</strong>). Langkah guru yang paling tepat untuk membawa mereka masuk ke <strong>Zona Flow</strong> adalah...",
                ans: "Meningkatkan kompleksitas tantangan tugas (misalnya menambahkan syarat logika percabangan bersarang dan batas efisiensi kode) agar seimbang dengan tingkat keterampilan mereka.",
                opts: cleanAndValidateOptions([
                    { text: "Meningkatkan kompleksitas tantangan tugas (misalnya menambahkan syarat logika percabangan bersarang dan batas efisiensi kode) agar seimbang dengan tingkat keterampilan mereka.", score: 1 },
                    { text: "Menurunkan tingkat kesulitan soal menjadi menyalin ulang kode dasar dari papan tulis agar mereka tetap sibuk.", score: 0 },
                    { text: "Memberikan tugas tambahan berupa 30 soal berulang dengan tingkat kesulitan rendah yang sama persis.", score: 0 },
                    { text: "Meminta mereka duduk diam tanpa menyentuh komputer hingga seluruh teman sekelas selesai mengerjakan tugas dasar.", score: 0 },
                    { text: "Memberikan soal olimpiade tingkat mahasiswa tanpa petunjuk apa pun sehingga mereka mengalami frustrasi berat.", score: 0 }
                ]),
                exp: "Kondisi <strong>Flow</strong> (keterlibatan total dan fokus mendalam) tercapai ketika <strong>tingkat tantangan (challenge)</strong> seimbang secara dinamis dengan <strong>tingkat keterampilan (skill)</strong> siswa, disertai tujuan yang jelas dan umpan balik segera.",
                cat: "Pedagogik SMP - Psikologi Pendidikan (Teori Flow)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (NUMERASI - PENALARAN DATA & PELUANG):</strong><br>Guru IPS dan Matematika kelas VIII SMP mengajak siswa menganalisis infografis survei transportasi siswa ke sekolah. Dari 400 siswa, 45% berjalan kaki, 30% diantar orang tua, 15% naik angkutan umum, dan 10% bersepeda. Seorang siswa menyimpulkan: <em>'Karena persentase pengguna sepeda paling kecil, maka fasilitas parkir sepeda di sekolah harus dibongkar total.'</em><br>Pertanyaan pemantik guru yang paling tepat untuk melatih <strong>literasi data dan berpikir kritis numerasi</strong> adalah...",
                ans: "Berapa jumlah siswa riil yang diwakili oleh 10% tersebut, dan bagaimana dampak pembongkaran parkir terhadap keselamatan serta tren minat bersepeda siswa di masa depan?",
                opts: cleanAndValidateOptions([
                    { text: "Berapa jumlah siswa riil yang diwakili oleh 10% tersebut, dan bagaimana dampak pembongkaran parkir terhadap keselamatan serta tren minat bersepeda siswa di masa depan?", score: 1 },
                    { text: "Apakah persentase 10% lebih kecil daripada 15% dalam urutan bilangan cacah?", score: 0 },
                    { text: "Bagaimana cara mengubah pecahan 10/100 menjadi bentuk desimal paling sederhana?", score: 0 },
                    { text: "Siapa nama petugas kebersihan sekolah yang bertanggung jawab menjaga area parkir sepeda?", score: 0 },
                    { text: "Mengapa siswa yang diantar orang tua tidak dimasukkan ke dalam kategori pejalan kaki?", score: 0 }
                ]),
                exp: "Numerasi kritis melatih siswa untuk tidak terjebak pada angka relatif semata (10% dari 400 = 40 siswa, jumlah yang signifikan) dan mempertimbangkan konteks sosial-kebijakan sebelum mengambil simpulan.",
                cat: "Pedagogik SMP - Literasi & Numerasi"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TPACK - SUBSTITUSI VS REDEFINISI / SAMR):</strong><br>Dalam pembelajaran IPS kelas IX SMP mengenai Perubahan Sosial Budaya akibat Globalisasi, guru merancang aktivitas di mana siswa melakukan konferensi video kolaboratif dan menyunting peta cerita interaktif (<em>StoryMap</em>) bersama kelas mitra dari provinsi berbeda untuk membandingkan pelestarian budaya lokal.<br>Berdasarkan integrasi teknologi pendidikan (TPACK & model SAMR), praktik tersebut berada pada level transformasi tertinggi karena...",
                ans: "Teknologi memungkinkan penciptaan tugas belajar kolaboratif lintas wilayah dan publikasi multimodal yang sebelumnya mustahil dilakukan tanpa teknologi digital.",
                opts: cleanAndValidateOptions([
                    { text: "Teknologi memungkinkan penciptaan tugas belajar kolaboratif lintas wilayah dan publikasi multimodal yang sebelumnya mustahil dilakukan tanpa teknologi digital.", score: 1 },
                    { text: "Teknologi hanya digunakan sebagai pengganti mesin tik untuk mengetik laporan kliping koran cetak.", score: 0 },
                    { text: "Guru mengunggah dokumen PDF buku paket ke ruang penyimpanan awan tanpa mengubah aktivitas diskusi kelas.", score: 0 },
                    { text: "Siswa menggunakan komputer semata-mata untuk mengerjakan soal pilihan ganda daring dengan koreksi otomatis.", score: 0 },
                    { text: "Teknologi menggantikan seluruh tujuan pembelajaran IPS dengan keterampilan teknis pengeditan video semata.", score: 0 }
                ]),
                exp: "Integrasi teknologi yang transformatif (<em>Redefinition</em> dalam SAMR / TPACK tingkat lanjut) memanfaatkan teknologi untuk membuka kolaborasi autentik lintas batas geografis dan memperdalam pemahaman konten sosial-budaya.",
                cat: "Pedagogik SMP - Inovasi Teknologi (TPACK)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (COGNITIVE LOAD THEORY - SPLIT-ATTENTION EFFECT):</strong><br>Dalam modul ajar Geometri kelas VIII SMP tentang Lingkaran, keterangan panjang jari-jari, sudut pusat, dan panjang busur diletakkan dalam paragraf terpisah di bawah halaman, sehingga mata siswa harus bolak-balik mencari posisi titik \\( A, O, B \\) pada gambar di bagian atas halaman.<br>Solusi desain bahan ajar berbasis <em>Cognitive Load Theory</em> untuk mengatasi <strong>Split-Attention Effect</strong> tersebut adalah...",
                ans: "Mengintegrasikan label ukuran sudut dan panjang jari-jari langsung pada titik dan garis yang bersesuaian di dalam diagram lingkaran secara spasial.",
                opts: cleanAndValidateOptions([
                    { text: "Mengintegrasikan label ukuran sudut dan panjang jari-jari langsung pada titik dan garis yang bersesuaian di dalam diagram lingkaran secara spasial.", score: 1 },
                    { text: "Memindahkan seluruh gambar lingkaran ke halaman lampiran paling belakang agar halaman utama berisi teks penuh.", score: 0 },
                    { text: "Memperbesar ukuran huruf pada paragraf keterangan tanpa mengubah letak gambar yang terpisah.", score: 0 },
                    { text: "Menghapus gambar lingkaran dan meminta siswa membayangkan sendiri posisi sudut pusat di dalam pikiran.", score: 0 },
                    { text: "Menambahkan bingkai warna-warni di sekeliling halaman agar siswa lebih bersemangat membaca bolak-balik.", score: 0 }
                ]),
                exp: "<strong>Split-Attention Effect</strong> terjadi ketika siswa harus memecah perhatian visual untuk memadukan dua sumber informasi yang terpisah. Prinsip <em>Spatial Contiguity</em> menyarankan penempatan label teks menyatu langsung pada bagian diagram terkait.",
                cat: "Pedagogik SMP - Cognitive Load Theory"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (PSE CASEL - MANAJEMEN DIRI / SELF-MANAGEMENT):</strong><br>Saat pengerjaan proyek kelompok PPKn kelas VIII SMP, terjadi perbedaan pendapat tajam antara dua siswa hingga hampir memicu pertengkaran verbal di dalam kelas.<br>Teknik <strong>PSE (Pembelajaran Sosial Emosional)</strong> yang paling tepat dipandu guru untuk melatih kompetensi <strong>Manajemen Diri (Self-Management)</strong> saat situasi memanas adalah...",
                ans: "Mengajak siswa melakukan jeda sadar (teknik berhenti sejenak dan mengatur napas dalam / STOP) untuk meredakan reaktivitas amigdala sebelum melanjutkan dialog secara asertif.",
                opts: cleanAndValidateOptions([
                    { text: "Mengajak siswa melakukan jeda sadar (teknik berhenti sejenak dan mengatur napas dalam / STOP) untuk meredakan reaktivitas amigdala sebelum melanjutkan dialog secara asertif.", score: 1 },
                    { text: "Membiarkan kedua siswa berdebat keras hingga salah satu menangis agar mereka belajar menyelesaikan masalah sendiri.", score: 0 },
                    { text: "Langsung memberikan skorsing kepada kedua siswa tanpa memberi kesempatan menenangkan diri maupun menjelaskan duduk perkara.", score: 0 },
                    { text: "Membubarkan kelompok tersebut dan menghukum seluruh anggota kelas dengan tugas merangkum tiga bab buku.", score: 0 },
                    { text: "Menyuruh siswa memendam kemarahan mereka dan melarang diskusi kelompok hingga akhir semester.", score: 0 }
                ]),
                exp: "Teknik <strong>STOP (Stop, Take a breath, Observe, Proceed)</strong> melatih kompetensi <strong>Self-Management</strong> (CASEL), yaitu kemampuan meregulasi impuls emosi dan stres secara konstruktif sebelum mengambil keputusan komunikasi.",
                cat: "Pedagogik SMP - Psikologi & PSE (CASEL)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (LITERASI SAINS & INFORMASI - HOAKS KESEHATAN):</strong><br>Di grup percakapan siswa kelas IX SMP beredar pesan berantai yang mengklaim bahwa meminum air perasan lemon panas setiap pagi dapat menyembuhkan segala jenis penyakit infeksi virus secara instan. Guru IPA memanfaatkan fenomena ini dalam pembelajaran Sistem Imun.<br>Strategi literasi kritis yang paling tepat dilakukan guru adalah...",
                ans: "Membimbing siswa memverifikasi klaim tersebut melalui penelusuran jurnal kesehatan kredibel, menganalisis mekanisme kerja sistem imun, dan menyusun infografis edukasi anti-hoaks.",
                opts: cleanAndValidateOptions([
                    { text: "Membimbing siswa memverifikasi klaim tersebut melalui penelusuran jurnal kesehatan kredibel, menganalisis mekanisme kerja sistem imun, dan menyusun infografis edukasi anti-hoaks.", score: 1 },
                    { text: "Menyita seluruh ponsel siswa dan melarang pembahasan informasi yang berasal dari media sosial di dalam kelas.", score: 0 },
                    { text: "Membenarkan isi pesan berantai tersebut agar siswa rajin mengonsumsi buah-buahan setiap hari.", score: 0 },
                    { text: "Meminta siswa menghafal nama-nama sel darah putih dari buku paket tanpa mengaitkannya dengan klaim kesehatan tersebut.", score: 0 },
                    { text: "Menghukum siswa yang pertama kali membagikan pesan berantai tersebut dengan nilai merah pada rapor IPA.", score: 0 }
                ]),
                exp: "<strong>Literasi informasi dan literasi sains</strong> di era digital membekali siswa keterampilan mengevaluasi klaim pseudosains menggunakan bukti empiris dan sumber ilmiah otoritatif.",
                cat: "Pedagogik SMP - Literasi & Numerasi"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TPACK - PENGETAHUAN PEDAGOGIS & TEKNOLOGI):</strong><br>Bu Maya, guru Bahasa Inggris kelas VII SMP, menyadari bahwa banyak siswanya malu berlatih pelafalan (<em>pronunciation</em>) dan berbicara bahasa Inggris di depan kelas karena takut ditertawakan teman. Ia memanfaatkan fitur perekam audio/video singkat di platform Flip/LMS di mana siswa dapat merekam ulang latihan berbicara sebelum mengirimkannya untuk umpan balik personal.<br>Keputusan Bu Maya menunjukkan penguasaan <strong>TPK (Technological Pedagogical Knowledge)</strong> karena...",
                ans: "Memilih karakteristik teknologi asinkron yang secara pedagogis menciptakan ruang aman psikologis (low-anxiety environment) serta memungkinkan latihan berulang dan umpan balik individual.",
                opts: cleanAndValidateOptions([
                    { text: "Memilih karakteristik teknologi asinkron yang secara pedagogis menciptakan ruang aman psikologis (low-anxiety environment) serta memungkinkan latihan berulang dan umpan balik individual.", score: 1 },
                    { text: "Menggunakan aplikasi terbaru semata-mata agar sekolah terlihat modern di mata pengawas pendidikan.", score: 0 },
                    { text: "Menghilangkan seluruh interaksi tatap muka di kelas karena komunikasi daring dianggap selalu lebih unggul.", score: 0 },
                    { text: "Memutar rekaman siswa yang pelafalannya masih keliru di depan seluruh kelas sebagai bahan evaluasi bersama.", score: 0 },
                    { text: "Menggunakan fitur obrolan teks saja sehingga siswa tidak perlu melatih keterampilan berbicara sama sekali.", score: 0 }
                ]),
                exp: "<strong>TPK</strong> adalah pemahaman tentang bagaimana teknologi tertentu dapat mengubah cara mengajar dan belajar untuk mengatasi hambatan pedagogis spesifik (dalam hal ini kecemasan berbicara / <em>speaking anxiety</em> remaja SMP).",
                cat: "Pedagogik SMP - Inovasi Teknologi (TPACK)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (COGNITIVE LOAD THEORY - WORKED EXAMPLE EFFECT):</strong><br>Saat memperkenalkan materi baru Persamaan Kuadrat dengan metode melengkapkan kuadrat sempurna di kelas IX SMP, guru langsung memberikan 10 soal latihan terbuka tanpa contoh penyelesaian bertahap. Akibatnya, sebagian besar siswa mengalami kebingungan dan frustrasi.<br>Berdasarkan <em>Cognitive Load Theory</em>, strategi transisi yang paling efektif bagi pembelajar pemula (<em>novice learners</em>) adalah...",
                ans: "Menerapkan Worked Example Effect dengan menyajikan contoh penyelesaian langkah demi langkah yang jelas disertai penjelasan prinsip, diikuti completion problems sebelum latihan mandiri penuh.",
                opts: cleanAndValidateOptions([
                    { text: "Menerapkan Worked Example Effect dengan menyajikan contoh penyelesaian langkah demi langkah yang jelas disertai penjelasan prinsip, diikuti completion problems sebelum latihan mandiri penuh.", score: 1 },
                    { text: "Menambah jumlah soal latihan menjadi 25 nomor agar siswa menemukan sendiri langkah penyelesaian melalui trial-and-error acak.", score: 0 },
                    { text: "Membacakan kunci jawaban akhir saja tanpa menunjukkan proses transformasi aljabar antarbaris.", score: 0 },
                    { text: "Menyuruh siswa menghafal rumus ABC secara mekanis tanpa memahami asal-usul pembentukan kuadrat sempurna.", score: 0 },
                    { text: "Memberikan materi yang lebih sulit lagi agar siswa terbiasa menghadapi tekanan kognitif tinggi.", score: 0 }
                ]),
                exp: "<strong>Worked Example Effect</strong> dalam Cognitive Load Theory membuktikan bahwa bagi pembelajar pemula, mempelajari contoh penyelesaian terstruktur terlebih dahulu mengurangi beban pencarian acak (<em>means-ends analysis</em>) di <em>working memory</em> sehingga mempercepat akuisisi skema.",
                cat: "Pedagogik SMP - Cognitive Load Theory"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (PSE CASEL - KESADARAN SOSIAL / SOCIAL AWARENESS):</strong><br>Di sebuah kelas VII SMP yang terdiri dari siswa dengan beragam latar belakang suku, bahasa daerah, dan kondisi sosial ekonomi, muncul kelompok-kelompok eksklusif yang kerap menertawakan logat bicara teman yang baru pindah dari luar daerah.<br>Strategi terintegrasi dalam pembelajaran IPS/Bahasa Indonesia yang paling efektif menumbuhkan kompetensi <strong>Kesadaran Sosial (Social Awareness)</strong> adalah...",
                ans: "Memfasilitasi kegiatan berbagi narasi budaya dan diskusi perspektif empatik (perspective-taking) untuk menghargai kekayaan keragaman sebagai kekuatan komunitas kelas.",
                opts: cleanAndValidateOptions([
                    { text: "Memfasilitasi kegiatan berbagi narasi budaya dan diskusi perspektif empatik (perspective-taking) untuk menghargai kekayaan keragaman sebagai kekuatan komunitas kelas.", score: 1 },
                    { text: "Melarang seluruh siswa menggunakan bahasa atau logat daerah meskipun di luar jam pelajaran formal.", score: 0 },
                    { text: "Memindahkan siswa pindahan tersebut ke kelas lain agar komposisi kelas kembali homogen.", score: 0 },
                    { text: "Mengabaikan ejekan tersebut karena dianggap sebagai candaan wajar anak usia sekolah menengah pertama.", score: 0 },
                    { text: "Memberikan ceramah hukuman selama satu jam tentang sanksi pelanggaran tata tertib sekolah tanpa dialog reflektif.", score: 0 }
                ]),
                exp: "Kompetensi <strong>Social Awareness</strong> (CASEL) meliputi kemampuan berempati, mengambil sudut pandang orang lain dari latar belakang berbeda (<em>perspective-taking</em>), serta menghargai keberagaman sosial budaya.",
                cat: "Pedagogik SMP - Psikologi & PSE (CASEL)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (GROWTH MINDSET - NEUROPLASTISITAS REMAJA):</strong><br>Pada awal tahun ajaran kelas VII SMP, banyak siswa merasa takut menghadapi pelajaran IPA Fisika dan Matematika karena stigma 'pelajaran sulit'. Guru mengadakan sesi orientasi singkat yang menjelaskan cara kerja otak remaja (neuroplastisitas)—bahwa setiap kali seseorang berjuang memecahkan soal menantang dan memperbaiki kesalahan, sambungan sinapsis otak semakin kuat.<br>Dampak psikologis utama dari pemahaman konsep neuroplastisitas tersebut terhadap perilaku belajar siswa adalah...",
                ans: "Siswa memandang kesulitan dan kesalahan belajar sebagai sinyal bahwa otak sedang bertumbuh, bukan sebagai bukti keterbatasan kecerdasan permanen.",
                opts: cleanAndValidateOptions([
                    { text: "Siswa memandang kesulitan dan kesalahan belajar sebagai sinyal bahwa otak sedang bertumbuh, bukan sebagai bukti keterbatasan kecerdasan permanen.", score: 1 },
                    { text: "Siswa menjadi yakin bahwa mereka tidak perlu belajar giat karena otak akan berkembang otomatis seiring bertambahnya usia.", score: 0 },
                    { text: "Siswa hanya mau mengerjakan soal-soal yang sangat mudah agar terhindar dari risiko membuat kesalahan.", score: 0 },
                    { text: "Siswa menyimpulkan bahwa hanya siswa yang memiliki ukuran otak besar yang mampu menguasai Fisika.", score: 0 },
                    { text: "Siswa meminta guru menghilangkan seluruh penilaian formatif agar otak tidak mengalami kelelahan.", score: 0 }
                ]),
                exp: "Mengajarkan konsep <strong>neuroplastisitas</strong> merupakan intervensi inti <strong>Growth Mindset</strong> (Dweck & Blackwell) yang terbukti meningkatkan motivasi intrinsik dan ketekunan siswa SMP saat menghadapi materi STEM yang menantang.",
                cat: "Pedagogik SMP - Psikologi Pendidikan (Growth Mindset)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (NUMERASI - ESTIMASI & PENGUKURAN):</strong><br>Dalam proyek numerasi kelas VII SMP, guru meminta siswa mengestimasi total volume sampah plastik botol minuman yang dihasilkan seluruh warga sekolah (650 orang) dalam satu semester (100 hari efektif) berdasarkan sampel data harian satu kelas.<br>Kemampuan numerasi esensial yang diuji dalam tugas tersebut adalah...",
                ans: "Penalaran proporsional, teknik pengambilan sampel representatif, dan estimasi kuantitatif untuk memproyeksikan dampak lingkungan jangka menengah.",
                opts: cleanAndValidateOptions([
                    { text: "Penalaran proporsional, teknik pengambilan sampel representatif, dan estimasi kuantitatif untuk memproyeksikan dampak lingkungan jangka menengah.", score: 1 },
                    { text: "Menghafal konversi satuan panjang dari kilometer hingga milimeter tanpa konteks pengukuran volume.", score: 0 },
                    { text: "Menghitung satu per satu seluruh botol plastik di tempat pembuangan akhir kota secara manual.", score: 0 },
                    { text: "Menggunakan rumus volume kerucut terpancung untuk seluruh jenis sampah tanpa melakukan observasi.", score: 0 },
                    { text: "Menebak angka secara acak tanpa dasar rasio jumlah sampel terhadap total populasi sekolah.", score: 0 }
                ]),
                exp: "Tugas proyeksi berbasis sampel melatih <strong>penalaran proporsional</strong> dan <strong>estimasi</strong>—dua pilar utama numerasi yang sangat dibutuhkan dalam pemecahan masalah kehidupan nyata.",
                cat: "Pedagogik SMP - Literasi & Numerasi"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TPACK - LABORATORIUM VIRTUAL PHET):</strong><br>SMP Negeri Harapan memiliki keterbatasan jumlah osiloskop dan alat praktikum rangkaian listrik arus searah di laboratorium IPA. Guru IPA kelas IX memanfaatkan simulasi interaktif PhET <em>Circuit Construction Kit</em> dipadukan dengan lembar kerja inkuiri terstruktur untuk menyelidiki Hukum Ohm (\\( V = I \\cdot R \\)).<br>Keunggulan pedagogis dari integrasi teknologi simulasi tersebut dalam kerangka TPACK adalah...",
                ans: "Memvisualisasikan aliran elektron yang tak kasatmata serta memungkinkan siswa menguji berbagai kombinasi hambatan dan tegangan secara aman, cepat, dan berulang.",
                opts: cleanAndValidateOptions([
                    { text: "Memvisualisasikan aliran elektron yang tak kasatmata serta memungkinkan siswa menguji berbagai kombinasi hambatan dan tegangan secara aman, cepat, dan berulang.", score: 1 },
                    { text: "Menggantikan seluruh keterampilan motorik penggunaan alat ukur nyata pada semua topik IPA selamanya.", score: 0 },
                    { text: "Membuat siswa tidak perlu lagi mencatat data pengamatan maupun membuat grafik hubungan tegangan dan kuat arus.", score: 0 },
                    { text: "Memungkinkan siswa bermain merakit rangkaian hingga terbakar secara virtual tanpa tujuan pembelajaran.", score: 0 },
                    { text: "Mengurangi peran guru menjadi sekadar penjaga ruang laboratorium komputer yang diam.", score: 0 }
                ]),
                exp: "Dalam kerangka <strong>TPACK</strong>, simulasi PhET berfungsi sebagai jembatan representasi (<em>PCK + TCK</em>) yang menampakkan fenomena mikroskopis/abstrak (aliran muatan listrik) sekaligus mengatasi keterbatasan sarana fisik secara efektif.",
                cat: "Pedagogik SMP - Inovasi Teknologi (TPACK)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (COGNITIVE LOAD THEORY - MODALITY & REDUNDANCY):</strong><br>Perhatikan dua rancangan penyampaian materi Siklus Air pada IPA kelas VII SMP berikut:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='100' viewBox='0 0 330 100' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='12' width='148' height='76' rx='8' fill='#FFF1F2' stroke='#E11D48' stroke-width='1.5'/><text x='84' y='30' fill='#9F1239' font-size='9' font-weight='bold' text-anchor='middle'>Desain A (Redundant)</text><text x='84' y='46' fill='#881337' font-size='8' text-anchor='middle'>Diagram animasi + teks naskah</text><text x='84' y='59' fill='#881337' font-size='8' text-anchor='middle'>panjang di layar + guru</text><text x='84' y='72' fill='#881337' font-size='8' text-anchor='middle'>membacakan teks yang sama.</text><rect x='172' y='12' width='148' height='76' rx='8' fill='#EEF2FF' stroke='#4F46E5' stroke-width='1.5'/><text x='246' y='30' fill='#312E81' font-size='9' font-weight='bold' text-anchor='middle'>Desain B (Dual-Channel)</text><text x='246' y='46' fill='#3730A3' font-size='8' text-anchor='middle'>Diagram animasi berlabel kunci</text><text x='246' y='59' fill='#3730A3' font-size='8' text-anchor='middle'>singkat + narasi lisan guru</text><text x='246' y='72' fill='#3730A3' font-size='8' text-anchor='middle'>yang menjelaskan prosesnya.</text></svg></div>Mengapa <strong>Desain B</strong> lebih efektif dalam memaksimalkan kapasitas memori kerja siswa dibandingkan Desain A?",
                ans: "Memanfaatkan saluran visual (gambar) dan saluran auditori (narasi lisan) secara komplementer tanpa membebani saluran visual dengan teks panjang yang dibacakan ulang (Modality & Redundancy Principle).",
                opts: cleanAndValidateOptions([
                    { text: "Memanfaatkan saluran visual (gambar) dan saluran auditori (narasi lisan) secara komplementer tanpa membebani saluran visual dengan teks panjang yang dibacakan ulang (Modality & Redundancy Principle).", score: 1 },
                    { text: "Menghilangkan seluruh stimulus visual sehingga siswa hanya mengandalkan daya ingat pendengaran semata.", score: 0 },
                    { text: "Memaksa siswa membaca teks panjang sambil mendengarkan narasi berbeda agar otak bekerja dua kali lebih keras.", score: 0 },
                    { text: "Mengurangi durasi jam pelajaran sehingga guru tidak perlu menjelaskan proses kondensasi dan presipitasi.", score: 0 },
                    { text: "Membuat siswa tidak perlu mencatat istilah ilmiah seperti evaporasi dan infiltrasi.", score: 0 }
                ]),
                exp: "Berdasarkan teori <em>Dual-Coding</em> (Paivio) dan <em>Cognitive Load Theory</em> (Sweller & Mayer), memadukan grafis visual dengan narasi lisan (<strong>Modality Principle</strong>) serta menghindari pembacaan teks panjang yang sama persis di layar (<strong>Redundancy Principle</strong>) mencegah kemacetan pada saluran visual.",
                cat: "Pedagogik SMP - Cognitive Load Theory"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (PSE CASEL - KETERAMPILAN BERELASI / RELATIONSHIP SKILLS):</strong><br>Dalam pembelajaran kooperatif di kelas VIII SMP, guru mengamati bahwa diskusi kelompok sering didominasi oleh satu atau dua siswa vokal, sementara anggota lainnya cenderung diam dan hanya menyetujui tanpa menyampaikan gagasan.<br>Intervensi terstruktur untuk mengembangkan kompetensi <strong>Keterampilan Berelasi (Relationship Skills)</strong> dalam kerangka CASEL adalah...",
                ans: "Menerapkan protokol komunikasi kolaboratif (seperti pembagian peran bergilir dan teknik 'talking chips' atau parafrase ide rekan sebelum berpendapat) serta melatih keterampilan mendengar aktif.",
                opts: cleanAndValidateOptions([
                    { text: "Menerapkan protokol komunikasi kolaboratif (seperti pembagian peran bergilir dan teknik 'talking chips' atau parafrase ide rekan sebelum berpendapat) serta melatih keterampilan mendengar aktif.", score: 1 },
                    { text: "Membubarkan seluruh kerja kelompok dan menggantinya dengan tugas individu penuh hingga akhir tahun ajaran.", score: 0 },
                    { text: "Memberikan nilai tertinggi hanya kepada siswa yang paling banyak berbicara tanpa menilai kualitas kontribusi.", score: 0 },
                    { text: "Menegur siswa pendiam di depan kelas dengan label 'tidak memiliki jiwa kepemimpinan'.", score: 0 },
                    { text: "Membiarkan dominasi tersebut terjadi sebagai simulasi persaingan bebas di dunia kerja.", score: 0 }
                ]),
                exp: "<strong>Relationship Skills</strong> (CASEL) mencakup komunikasi efektif, mendengar aktif, kerja sama tim, dan negosiasi konflik secara konstruktif. Protokol terstruktur memastikan pemerataan partisipasi dan respek timbal balik.",
                cat: "Pedagogik SMP - Psikologi & PSE (CASEL)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI FLOW - UMPAN BALIK SEGERA & TUJUAN JELAS):</strong><br>Dalam pembelajaran Bahasa Indonesia kelas VIII SMP materi Menulis Teks Berita, guru memecah proses penulisan menjadi tahapan mikro (menentukan teras berita/lead dengan unsur 5W+1H, menyusun tubuh berita, menyunting keefektifan kalimat) disertai daftar periksa mandiri (<em>checklist</em>) dan konsultasi cepat 2 menit di meja kelompok.<br>Keterkaitan desain pembelajaran tersebut dengan penciptaan kondisi <strong>Flow</strong> (Csikszentmihalyi) adalah...",
                ans: "Menyediakan tujuan spesifik yang terukur di setiap tahap dan umpan balik segera (immediate feedback) sehingga siswa tahu persis kemajuan dan langkah perbaikan berikutnya.",
                opts: cleanAndValidateOptions([
                    { text: "Menyediakan tujuan spesifik yang terukur di setiap tahap dan umpan balik segera (immediate feedback) sehingga siswa tahu persis kemajuan dan langkah perbaikan berikutnya.", score: 1 },
                    { text: "Memberikan kebebasan mutlak tanpa kriteria penilaian apa pun agar imajinasi siswa mengalir tanpa batas.", score: 0 },
                    { text: "Menunda seluruh koreksi dan umpan balik hingga tiga minggu setelah naskah berita dikumpulkan.", score: 0 },
                    { text: "Mewajibkan seluruh siswa menulis berita dengan topik dan kalimat pembuka yang seragam kata demi kata.", score: 0 },
                    { text: "Memberikan tekanan batas waktu yang mustahil dicapai agar adrenalin siswa meningkat drastis.", score: 0 }
                ]),
                exp: "Selain keseimbangan tantangan-keterampilan, dua prasyarat utama munculnya <strong>Flow</strong> adalah <strong>tujuan yang jelas (clear goals)</strong> dan <strong>umpan balik langsung dan jelas (immediate feedback)</strong> yang menjaga fokus perhatian.",
                cat: "Pedagogik SMP - Psikologi Pendidikan (Teori Flow)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (LITERASI MULTIMODAL - INFOGRAFIS & TEKS):</strong><br>Guru IPS kelas VII SMP menyajikan infografis kependudukan yang memadukan piramida penduduk tipe ekspansif, peta persebaran kepadatan, dan kutipan singkat kebijakan bonus demografi. Siswa diminta merumuskan simpulan utuh dari gabungan elemen visual dan verbal tersebut.<br>Keterampilan yang sedang dikembangkan guru merupakan bagian inti dari...",
                ans: "Literasi multimodal, yaitu kemampuan memaknai, menyintesis, dan mengevaluasi informasi yang disajikan melalui kombinasi moda teks, grafik, simbol, dan tata letak visual.",
                opts: cleanAndValidateOptions([
                    { text: "Literasi multimodal, yaitu kemampuan memaknai, menyintesis, dan mengevaluasi informasi yang disajikan melalui kombinasi moda teks, grafik, simbol, dan tata letak visual.", score: 1 },
                    { text: "Literasi fonetik dasar, yaitu kemampuan mengeja suku kata terbuka dan tertutup dengan benar.", score: 0 },
                    { text: "Keterampilan kaligrafi manual untuk menyalin ulang bentuk piramida penduduk di buku gambar.", score: 0 },
                    { text: "Kemampuan menghafal jumlah penduduk seluruh provinsi di Indonesia berdasarkan sensus terakhir.", score: 0 },
                    { text: "Keterampilan menggunakan perangkat lunak pengolah angka untuk membuat tabel akuntansi keuangan.", score: 0 }
                ]),
                exp: "Teks di abad ke-21 bersifat <strong>multimodal</strong>. Literasi multimodal melatih siswa menyintesis makna dari perpaduan kata-kata, diagram statistik (piramida penduduk), dan representasi spasial (peta).",
                cat: "Pedagogik SMP - Literasi & Numerasi"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TPACK - ASESMEN FORMATIF DIGITAL):</strong><br>Pada akhir pembelajaran IPA kelas VIII SMP tentang Cahaya dan Alat Optik, Pak Gilang menggunakan kuis interaktif digital (seperti Quizizz/Kahoot mode kertas atau gawai) yang menampilkan diagram pembentukan bayangan pada lensa cembung. Hasilnya langsung menampilkan distribusi jawaban siswa per butir soal secara <em>real-time</em>.<br>Pemanfaatan teknologi tersebut mencerminkan prinsip TPACK yang baik apabila ditindaklanjuti dengan...",
                ans: "Menganalisis pola jawaban salah terbanyak (misalnya miskonsepsi sifat bayangan maya vs nyata) untuk segera melakukan klarifikasi konsep pada 10 menit terakhir pelajaran.",
                opts: cleanAndValidateOptions([
                    { text: "Menganalisis pola jawaban salah terbanyak (misalnya miskonsepsi sifat bayangan maya vs nyata) untuk segera melakukan klarifikasi konsep pada 10 menit terakhir pelajaran.", score: 1 },
                    { text: "Menutup pelajaran segera setelah papan peringkat muncul dan memberikan hadiah hanya kepada juara pertama.", score: 0 },
                    { text: "Menjadikan skor kecepatan menekan tombol sebagai satu-satunya nilai rapor tengah semester IPA.", score: 0 },
                    { text: "Mengulang kuis yang sama persis lima kali berturut-turut tanpa membahas alasan ilmiah di balik jawaban benar.", score: 0 },
                    { text: "Menghukum siswa yang berada di peringkat lima terbawah dengan tugas menyalin bab optik.", score: 0 }
                ]),
                exp: "Dalam kerangka <strong>TPACK</strong>, perangkat asesmen digital bukan sekadar hiburan gamifikasi, melainkan alat diagnostik cepat (<em>formative feedback loop</em>) untuk mendeteksi miskonsepsi konten dan menyesuaikan tindakan pedagogis secara langsung.",
                cat: "Pedagogik SMP - Inovasi Teknologi (TPACK)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (COGNITIVE LOAD THEORY - SEGMENTING PRINCIPLE):</strong><br>Bu Nina mengajarkan prosedur pembuktian kekongruenan dua segitiga (\\( \\triangle ABC \\cong \\triangle DEF \\)) di kelas IX SMP yang melibatkan beberapa langkah logis berurutan. Alih-alih menampilkan seluruh pembuktian panjang sekaligus di papan tulis, ia menampilkannya secara bertahap per langkah (<em>step-by-step reveal</em>) dengan jeda diskusi singkat di tiap langkah.<br>Prinsip pengelolaan beban kognitif yang diterapkan Bu Nina adalah...",
                ans: "Segmenting Principle (prinsip segmentasi), yaitu memecah materi kompleks menjadi unit-unit bermakna berkecepatan terkendali agar memori kerja dapat memproses dan mengintegrasikan tiap langkah sebelum lanjut.",
                opts: cleanAndValidateOptions([
                    { text: "Segmenting Principle (prinsip segmentasi), yaitu memecah materi kompleks menjadi unit-unit bermakna berkecepatan terkendali agar memori kerja dapat memproses dan mengintegrasikan tiap langkah sebelum lanjut.", score: 1 },
                    { text: "Redundancy Principle, yaitu mengulang kalimat yang sama secara tertulis dan lisan secara bersamaan.", score: 0 },
                    { text: "Personalization Principle, yaitu mengubah seluruh istilah geometri menjadi bahasa gaul sehari-hari.", score: 0 },
                    { text: "Split-Attention Principle, yaitu memisahkan gambar segitiga dari langkah pembuktian ke halaman berbeda.", score: 0 },
                    { text: "Drilling Principle, yaitu mempercepat tempo penjelasan agar materi selesai dalam waktu sesingkat mungkin.", score: 0 }
                ]),
                exp: "<strong>Segmenting Principle</strong> (Mayer & Moreno) dalam pengelolaan beban kognitif menyarankan penyajian materi berinteraksi elemen tinggi dalam segmen-segmen kecil bertahap sehingga mencegah kelebihan muatan (<em>cognitive overload</em>) pada memori kerja.",
                cat: "Pedagogik SMP - Cognitive Load Theory"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (PSE CASEL - PENGAMBILAN KEPUTUSAN YANG BERTANGGUNG JAWAB):</strong><br>Dalam pembelajaran PPKn/IPS kelas IX SMP, guru menyajikan studi kasus dilema etis remaja: seorang ketua OSIS mengetahui sahabat dekatnya melakukan pelanggaran integritas (menyontek massal lewat grup daring) saat ujian sekolah.<br>Pertanyaan diskusi yang paling tepat untuk melatih kompetensi <strong>Pengambilan Keputusan yang Bertanggung Jawab (Responsible Decision-Making)</strong> dalam kerangka CASEL adalah...",
                ans: "Apa saja pilihan tindakan yang tersedia, bagaimana konsekuensi etis dan sosial masing-masing pilihan terhadap diri sendiri, sahabat, serta keadilan seluruh siswa, dan keputusan apa yang paling berintegritas?",
                opts: cleanAndValidateOptions([
                    { text: "Apa saja pilihan tindakan yang tersedia, bagaimana konsekuensi etis dan sosial masing-masing pilihan terhadap diri sendiri, sahabat, serta keadilan seluruh siswa, dan keputusan apa yang paling berintegritas?", score: 1 },
                    { text: "Siapa nama sahabat ketua OSIS tersebut dan berapa nilai ujian yang diperolehnya?", score: 0 },
                    { text: "Mengapa solidaritas pertemanan selalu lebih penting daripada aturan kejujuran di sekolah?", score: 0 },
                    { text: "Hukuman fisik apa yang paling berat untuk diberikan kepada siswa yang ketahuan menyontek?", score: 0 },
                    { text: "Bagaimana cara menyembunyikan pelanggaran teman agar nama baik kelas tidak tercemar di depan kepala sekolah?", score: 0 }
                ]),
                exp: "<strong>Responsible Decision-Making</strong> (CASEL) melatih siswa membuat pilihan konstruktif tentang perilaku pribadi dan interaksi sosial berdasarkan pertimbangan standar etika, keamanan, norma sosial, serta evaluasi konsekuensi realistis bagi diri dan orang lain.",
                cat: "Pedagogik SMP - Psikologi & PSE (CASEL)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (GROWTH MINDSET VS FIXED MINDSET DALAM BUDAYA KELAS):</strong><br>Perhatikan tabel perbandingan respons budaya kelas berikut:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='110' viewBox='0 0 330 110' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='10' width='310' height='22' fill='#1E293B' rx='4'/><text x='90' y='24' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Situasi Kelas</text><text x='240' y='24' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Respons Berbasis Growth Mindset</text><rect x='10' y='34' width='310' height='24' fill='#F8FAFC'/><text x='90' y='49' fill='#334155' font-size='8.5' text-anchor='middle'>Siswa membuat kesalahan hitung</text><text x='240' y='49' fill='#047857' font-size='8.5' font-weight='bold' text-anchor='middle'>Menganalisis letak kekeliruan sebagai data belajar</text><rect x='10' y='60' width='310' height='24' fill='#F1F5F9'/><text x='90' y='75' fill='#334155' font-size='8.5' text-anchor='middle'>Teman berhasil meraih nilai tinggi</text><text x='240' y='75' fill='#047857' font-size='8.5' font-weight='bold' text-anchor='middle'>Terinspirasi mempelajari strategi belajarnya</text><rect x='10' y='86' width='310' height='24' fill='#F8FAFC'/><text x='90' y='101' fill='#334155' font-size='8.5' text-anchor='middle'>Menghadapi proyek STEM kompleks</text><text x='240' y='101' fill='#047857' font-size='8.5' font-weight='bold' text-anchor='middle'>Kondisi X</text></svg></div>Pernyataan yang paling tepat untuk mengisi <strong>Kondisi X</strong> sesuai karakteristik <em>Growth Mindset</em> adalah...",
                ans: "Menyambut tantangan sebagai peluang melatih ketekunan dan mencari umpan balik konstruktif.",
                opts: cleanAndValidateOptions([
                    { text: "Menyambut tantangan sebagai peluang melatih ketekunan dan mencari umpan balik konstruktif.", score: 1 },
                    { text: "Menghindari proyek kompleks agar citra diri sebagai siswa pintar tetap terjaga aman.", score: 0 },
                    { text: "Menyerah sejak awal karena menganggap proyek hanya cocok untuk siswa berbakat bawaan.", score: 0 },
                    { text: "Menyalin hasil proyek kelompok lain agar cepat selesai tanpa mengalami kesulitan berpikir.", score: 0 },
                    { text: "Menyalahkan kurangnya fasilitas sekolah sebagai alasan tidak memulai pengerjaan tugas.", score: 0 }
                ]),
                exp: "Individu dengan <strong>Growth Mindset</strong> merespons tantangan kompleks dengan antusiasme sebagai kesempatan mengembangkan kapasitas diri, gigih saat menghadapi hambatan, dan terbuka terhadap kritik/umpan balik.",
                cat: "Pedagogik SMP - Psikologi Pendidikan (Growth Mindset)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (NUMERASI - LITERASI FINANSIAL REMAJA):</strong><br>Dalam pembelajaran Matematika kelas IX SMP pada topik Aritmetika Sosial dan Barisan/Deret, guru menyajikan simulasi perbandingan dua penawaran pinjaman daring ilegal berbunga majemuk harian \\( 1\\% \\) per hari versus koperasi resmi berbunga tunggal \\( 1\\% \\) per bulan untuk pinjaman pokok \\( \\text{Rp}1.000.000,00 \\).<br>Tujuan utama integrasi konteks literasi finansial dalam soal numerasi SMP tersebut adalah...",
                ans: "Membekali siswa kemampuan analisis kuantitatif pertumbuhan eksponensial bunga majemuk agar mampu mengambil keputusan finansial yang bijak dan terhindar dari jeratan pinjaman merugikan.",
                opts: cleanAndValidateOptions([
                    { text: "Membekali siswa kemampuan analisis kuantitatif pertumbuhan eksponensial bunga majemuk agar mampu mengambil keputusan finansial yang bijak dan terhindar dari jeratan pinjaman merugikan.", score: 1 },
                    { text: "Mendorong siswa SMP mulai mengajukan pinjaman daring untuk membeli gawai terbaru.", score: 0 },
                    { text: "Melatih kecepatan menghitung perkalian desimal tanpa memahami perbedaan dampak bunga tunggal dan bunga majemuk.", score: 0 },
                    { text: "Menghafal daftar nama aplikasi pinjaman daring yang beredar di internet.", score: 0 },
                    { text: "Menyimpulkan bahwa seluruh lembaga keuangan dan koperasi selalu merugikan masyarakat.", score: 0 }
                ]),
                exp: "<strong>Numerasi finansial</strong> menghubungkan konsep matematika (pertumbuhan eksponensial \\( M_n = M_0(1+i)^n \\) vs linear) dengan kecakapan hidup krusial bagi remaja untuk melindungi diri dari risiko finansial.",
                cat: "Pedagogik SMP - Literasi & Numerasi"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TPACK - ETIKA DIGITAL & KEAMANAN SIBER):</strong><br>Saat siswa kelas VIII SMP mengerjakan proyek kolaboratif penulisan esai melalui dokumen daring (Google Docs) dan pencarian referensi web, guru menyisipkan pembiasaan sitasi sumber, pengecekan hak cipta gambar (Creative Commons), serta pengaturan hak akses berbagi dokumen.<br>Dimensi profesionalisme guru dalam ekosistem pembelajaran digital berbasis TPACK yang tercermin pada tindakan tersebut adalah...",
                ans: "Mengintegrasikan literasi kewargaan digital (digital citizenship) dan etika akademik ke dalam proses pedagogis berbasis teknologi.",
                opts: cleanAndValidateOptions([
                    { text: "Mengintegrasikan literasi kewargaan digital (digital citizenship) dan etika akademik ke dalam proses pedagogis berbasis teknologi.", score: 1 },
                    { text: "Membatasi penggunaan internet sepenuhnya sehingga siswa hanya boleh mengutip dari satu buku paket cetak.", score: 0 },
                    { text: "Membiarkan siswa menyalin tempel artikel dari blog tanpa mencantumkan sumber agar tugas cepat selesai.", score: 0 },
                    { text: "Mengajarkan teknik meretas akun dokumen kelompok lain untuk menguji keamanan kata sandi.", score: 0 },
                    { text: "Menilai tugas hanya berdasarkan kecanggihan fitur aplikasi yang digunakan tanpa memeriksa orisinalitas tulisan.", score: 0 }
                ]),
                exp: "Penerapan <strong>TPACK</strong> yang holistik mencakup kesadaran etis dan hukum penggunaan teknologi, melatih siswa menjadi warga digital yang bertanggung jawab dan menghargai kekayaan intelektual.",
                cat: "Pedagogik SMP - Inovasi Teknologi (TPACK)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (COGNITIVE LOAD THEORY - SIGNALING / CUEING PRINCIPLE):</strong><br>Dalam pembelajaran IPA kelas VIII SMP materi Jaringan Tumbuhan, guru menampilkan foto mikroskop penampang melintang batang dikotil yang sangat kompleks. Banyak siswa kesulitan membedakan letak xilem, floem, dan kambium.<br>Penerapan <strong>Signaling (Cueing) Principle</strong> dalam <em>Cognitive Load Theory</em> yang paling efektif membantu siswa mengarahkan atensi selektifnya adalah...",
                ans: "Menambahkan penanda visual terarah (panah kontras, penyorotan warna/highlighting pada berkas pengangkut, dan label hirarkis) untuk memandu urutan pemrosesan visual siswa.",
                opts: cleanAndValidateOptions([
                    { text: "Menambahkan penanda visual terarah (panah kontras, penyorotan warna/highlighting pada berkas pengangkut, dan label hirarkis) untuk memandu urutan pemrosesan visual siswa.", score: 1 },
                    { text: "Menampilkan foto mikroskop mentah tanpa keterangan apa pun agar siswa menebak sendiri selama 30 menit.", score: 0 },
                    { text: "Menambahkan animasi kembang api dan suara tepuk tangan setiap kali gambar batang dikotil muncul di layar.", score: 0 },
                    { text: "Mengganti foto penampang batang dengan paragraf deskripsi anatomi sepanjang dua halaman penuh.", score: 0 },
                    { text: "Memperkecil ukuran gambar di pojok salindia agar tersisa ruang luas untuk rumus kimia fotosintesis.", score: 0 }
                ]),
                exp: "<strong>Signaling/Cueing Principle</strong> mengurangi pencarian visual yang tidak perlu (<em>extraneous load</em>) dengan memberikan isyarat visual/verbal yang menonjolkan struktur esensial materi yang sedang dibahas.",
                cat: "Pedagogik SMP - Cognitive Load Theory"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (PSE - PEMBUKAAN HANGAT / WELCOMING RITUAL):</strong><br>Sebelum memulai pembelajaran Matematika pada jam terakhir (pukul 13.00 WIB) di kelas VII SMP yang kondisi siswanya tampak lelah dan jenuh, guru meluangkan waktu 3 menit untuk melakukan pemeriksaan suasana hati (<em>mood check-in</em> menggunakan skala roda emosi) dan peregangan sadar ringan.<br>Fungsi neuropsikologis dan pedagogis dari praktik PSE rutin tersebut adalah...",
                ans: "Membangun rasa aman emosional (psychological safety), mengaktifkan kesiapan mental-afektif siswa, dan menciptakan iklim kelas yang positif sebelum memasuki beban kognitif inti.",
                opts: cleanAndValidateOptions([
                    { text: "Membangun rasa aman emosional (psychological safety), mengaktifkan kesiapan mental-afektif siswa, dan menciptakan iklim kelas yang positif sebelum memasuki beban kognitif inti.", score: 1 },
                    { text: "Mengurangi alokasi waktu materi inti sehingga guru tidak perlu menyelesaikan target kurikulum semester.", score: 0 },
                    { text: "Menggantikan seluruh asesmen diagnostik kognitif dengan tes kepribadian psikologis harian.", score: 0 },
                    { text: "Mendata siswa yang sedang sedih untuk diberikan hukuman pengurangan nilai keaktifan.", score: 0 },
                    { text: "Membuat siswa tertidur di meja karena suasana kelas menjadi terlalu santai dan tidak disiplin.", score: 0 }
                ]),
                exp: "Dalam praktik <strong>PSE (CASEL 3 Signature Practices)</strong>, <em>Welcoming Inclusion Activities</em> (pembukaan hangat) menghubungkan siswa secara emosional dan menyiapkan korteks prefrontal untuk belajar secara optimal.",
                cat: "Pedagogik SMP - Psikologi & PSE (CASEL)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (LITERASI - STRATEGI MEMBACA AKTIF SQ3R / KWL):</strong><br>Banyak siswa kelas VII SMP mengalami kesulitan memahami bacaan teks eksplanasi ilmiah yang panjang pada mata pelajaran IPA dan IPS karena membaca secara pasif dari awal hingga akhir tanpa tujuan.<br>Penerapan strategi literasi <strong>KWL (Know - Want to Know - Learned)</strong> yang paling efektif untuk mengatasi masalah tersebut adalah...",
                ans: "Meminta siswa menuliskan pengetahuan awal (K) dan pertanyaan rasa ingin tahu (W) sebelum membaca teks, lalu mencatat jawaban dan temuan konsep baru (L) setelah membaca.",
                opts: cleanAndValidateOptions([
                    { text: "Meminta siswa menuliskan pengetahuan awal (K) dan pertanyaan rasa ingin tahu (W) sebelum membaca teks, lalu mencatat jawaban dan temuan konsep baru (L) setelah membaca.", score: 1 },
                    { text: "Menyuruh siswa membaca teks dalam hati sebanyak lima kali berturut-turut tanpa membuat catatan apa pun.", score: 0 },
                    { text: "Meminta siswa menghitung jumlah kata dan huruf vokal pada setiap paragraf teks eksplanasi.", score: 0 },
                    { text: "Langsung memberikan soal pilihan ganda sebelum siswa sempat membaca satu kalimat pun dari teks.", score: 0 },
                    { text: "Membacakan seluruh isi teks dengan cepat sementara siswa menutup buku paket mereka.", score: 0 }
                ]),
                exp: "Strategi <strong>KWL</strong> mengaktifkan skema pengetahuan awal (<em>prior knowledge</em>), menetapkan tujuan membaca (<em>purposeful reading</em>), dan melatih metakognisi pemantauan pemahaman selama dan setelah membaca.",
                cat: "Pedagogik SMP - Literasi & Numerasi"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TPACK - KOLABORASI & UMPAN BALIK PEER REVIEW DIGITAL):</strong><br>Dalam pembelajaran Bahasa Indonesia kelas IX SMP materi Teks Tanggapan Kritis, guru memanfaatkan fitur komentar (<em>commenting</em>) pada dokumen kolaboratif daring agar setiap siswa saling memberikan ulasan sejawat berdasarkan rubrik kebahasaan dan kekuatan argumen.<br>Agar teknologi tersebut memberikan dampak pedagogis maksimal, langkah krusial yang harus dilakukan guru sebelum sesi komentar dimulai adalah...",
                ans: "Membekali siswa panduan 'umpan balik konstruktif' (spesifik, santun, berbasis kriteria rubrik) serta memodelkan contoh komentar yang efektif dan yang tidak efektif.",
                opts: cleanAndValidateOptions([
                    { text: "Membekali siswa panduan 'umpan balik konstruktif' (spesifik, santun, berbasis kriteria rubrik) serta memodelkan contoh komentar yang efektif dan yang tidak efektif.", score: 1 },
                    { text: "Membebaskan siswa menuliskan komentar singkat seperti 'bagus' atau 'jelek' tanpa alasan apa pun.", score: 0 },
                    { text: "Menonaktifkan identitas komentator (anonim penuh) tanpa aturan etika agar siswa bebas mengkritik secara emosional.", score: 0 },
                    { text: "Menyerahkan penentuan nilai akhir rapor sepenuhnya kepada skor yang diberikan oleh teman sebaya.", score: 0 },
                    { text: "Melarang siswa merevisi tulisannya setelah menerima masukan dari teman maupun guru.", score: 0 }
                ]),
                exp: "Dalam kerangka <strong>TPACK</strong>, fitur teknologi kolaboratif baru bermakna ketika dipadukan dengan struktur pedagogis yang jelas—yakni pelatihan <em>peer feedback</em> berbasis rubrik dan etika komunikasi.",
                cat: "Pedagogik SMP - Inovasi Teknologi (TPACK)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (COGNITIVE LOAD THEORY - INTRINSIC LOAD & PRE-TRAINING):</strong><br>Guru IPA kelas IX SMP akan mengajarkan materi Sintesis Protein (Transkripsi dan Translasi) yang memiliki tingkat kompleksitas elemen tinggi (kodon, antikodon, mRNA, tRNA, ribosom, asam amino). Jika dijelaskan langsung sekaligus, siswa akan mengalami beban kognitif intrinsik yang terlampau berat.<br>Penerapan <strong>Pre-training Principle</strong> dalam <em>Cognitive Load Theory</em> untuk menyiasati hal tersebut adalah...",
                ans: "Memperkenalkan terlebih dahulu nama, bentuk, dan fungsi masing-masing komponen utama (DNA, mRNA, tRNA, ribosom) secara terpisah sebelum membahas mekanisme interaksi proses sintesisnya secara utuh.",
                opts: cleanAndValidateOptions([
                    { text: "Memperkenalkan terlebih dahulu nama, bentuk, dan fungsi masing-masing komponen utama (DNA, mRNA, tRNA, ribosom) secara terpisah sebelum membahas mekanisme interaksi proses sintesisnya secara utuh.", score: 1 },
                    { text: "Menghapus istilah-istilah ilmiah seperti mRNA dan ribosom dari kurikulum SMP agar siswa tidak perlu berpikir keras.", score: 0 },
                    { text: "Menjelaskan seluruh proses transkripsi, translasi, dan mutasi genetik dalam satu tayangan animasi cepat selama 3 menit.", score: 0 },
                    { text: "Memberikan ujian mendadak mengenai tabel kodon asam amino sebelum menjelaskan fungsi mRNA.", score: 0 },
                    { text: "Meminta siswa menghafal urutan basa nitrogen tanpa memahami fungsi komponen seluler yang terlibat.", score: 0 }
                ]),
                exp: "<strong>Pre-training Principle</strong> (Mayer) mengelola <em>intrinsic cognitive load</em> dengan memastikan siswa sudah mengenal karakteristik komponen dasar terlebih dahulu sebelum memproses hubungan sebab-akibat antar-komponen tersebut.",
                cat: "Pedagogik SMP - Cognitive Load Theory"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI FLOW - OTONOMI & KREATIVITAS):</strong><br>Dalam pembelajaran Seni Budaya / Prakarya kelas VIII SMP, guru memberikan proyek merancang poster kampanye pelestarian satwa endemik Indonesia. Untuk memfasilitasi munculnya pengalaman <strong>Flow</strong> pada seluruh siswa dengan tingkat keterampilan menggambar yang beragam, desain tugas yang paling tepat adalah...",
                ans: "Menetapkan kerangka tujuan pesan yang jelas namun memberi kebebasan memilih medium karya (ilustrasi manual, kolase, atau desain vektor digital) dengan tantangan bertingkat.",
                opts: cleanAndValidateOptions([
                    { text: "Menetapkan kerangka tujuan pesan yang jelas namun memberi kebebasan memilih medium karya (ilustrasi manual, kolase, atau desain vektor digital) dengan tantangan bertingkat.", score: 1 },
                    { text: "Mewajibkan seluruh siswa menjiplak satu gambar harimau yang sama persis dengan ukuran garis yang seragam.", score: 0 },
                    { text: "Memberikan instruksi 'buatlah gambar apa saja sesuka kalian' tanpa tema, kriteria, maupun tenggat waktu.", score: 0 },
                    { text: "Meminta siswa menyalin teori sejarah seni rupa dari buku teks sebagai pengganti kegiatan berkarya.", score: 0 },
                    { text: "Memberikan kritik tajam di depan kelas terhadap sketsa awal siswa yang belum mahir menggambar.", score: 0 }
                ]),
                exp: "Keseimbangan antara <strong>struktur tujuan yang jelas</strong> dan <strong>otonomi pemilihan tantangan</strong> sesuai kapasitas keterampilan memicu rasa kendali (<em>sense of control</em>) dan penyerapan fokus mendalam khas kondisi <strong>Flow</strong>.",
                cat: "Pedagogik SMP - Psikologi Pendidikan (Teori Flow)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (NUMERASI - GEOMETRI & SPASIAL TERAPAN):</strong><br>Pak Hendra mengajak siswa kelas VII SMP merancang denah tata letak kebun tanaman obat keluarga (TOGA) di lahan sekolah berukuran \\( 6\\text{ m} \\times 4\\text{ m} \\) dengan skala \\( 1 : 50 \\), menyisakan jalur jalan setapak selebar \\( 0,5\\text{ m} \\) di sekeliling bedengan tanaman.<br>Kompetensi numerasi spasial yang sedang diuji pada permasalahan kontekstual tersebut adalah...",
                ans: "Mengonversi ukuran nyata ke ukuran gambar berskala serta menghitung luas efektif area tanam setelah dikurangi luas jalur akses secara presisi.",
                opts: cleanAndValidateOptions([
                    { text: "Mengonversi ukuran nyata ke ukuran gambar berskala serta menghitung luas efektif area tanam setelah dikurangi luas jalur akses secara presisi.", score: 1 },
                    { text: "Menghafal definisi skala peta tanpa mampu menentukan panjang garis pada kertas gambar.", score: 0 },
                    { text: "Mengalikan seluruh angka yang tertera pada soal (6 × 4 × 50 × 0,5) tanpa memahami makna geometrisnya.", score: 0 },
                    { text: "Menggambar sketsa bebas tanpa memperhatikan perbandingan proporsi panjang dan lebar lahan.", score: 0 },
                    { text: "Menghafal nama-nama ilmiah tanaman obat tanpa melakukan perhitungan luas maupun keliling lahan.", score: 0 }
                ]),
                exp: "Masalah ini memadukan <strong>penalaran proporsional (skala)</strong> dan <strong>pengukuran geometri dua dimensi</strong> dalam konteks perencanaan ruang nyata, yang merupakan indikator kunci numerasi SMP.",
                cat: "Pedagogik SMP - Literasi & Numerasi"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TPACK - ANALISIS PENGGUNAAN AI GENERATIF):</strong><br>Beberapa siswa kelas IX SMP mengumpulkan tugas esai argumentasi Bahasa Indonesia yang bahasanya tampak sangat kaku dan seragam, terindikasi disalin langsung dari kecerdasan artifisial generatif (GenAI) tanpa proses berpikir mandiri.<br>Respons pedagogis berbasis kerangka <strong>TPACK</strong> yang paling konstruktif dilakukan guru adalah...",
                ans: "Merancang ulang tugas berbasis proses (draf kerangka pemikiran, sumber lokal spesifik, dan sesi pertanggungjawaban lisan) serta mengedukasi penggunaan AI secara etis sebagai mitra curah pendapat, bukan pengganti penulis.",
                opts: cleanAndValidateOptions([
                    { text: "Merancang ulang tugas berbasis proses (draf kerangka pemikiran, sumber lokal spesifik, dan sesi pertanggungjawaban lisan) serta mengedukasi penggunaan AI secara etis sebagai mitra curah pendapat, bukan pengganti penulis.", score: 1 },
                    { text: "Memberikan nilai nol mutlak tanpa dialog dan melaporkan seluruh siswa tersebut ke pihak kepolisian.", score: 0 },
                    { text: "Mengabaikan indikasi plagiarisme AI dan memberikan nilai sempurna karena struktur kalimatnya terlihat rapi.", score: 0 },
                    { text: "Menghapus seluruh tugas menulis dari kurikulum Bahasa Indonesia dan menggantinya dengan tes pilihan ganda.", score: 0 },
                    { text: "Menyuruh siswa menyalin esai dari internet saja karena dianggap lebih tradisional daripada menggunakan AI.", score: 0 }
                ]),
                exp: "Dalam era digital (TPACK mutakhir), guru mengadaptasi <strong>desain pedagogis dan asesmen autentik berbasis proses</strong> (portofolio draf, konteks lokal, verifikasi lisan) sekaligus membangun literasi etika penggunaan AI.",
                cat: "Pedagogik SMP - Inovasi Teknologi (TPACK)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (COGNITIVE LOAD THEORY - GERMANE COGNITIVE LOAD):</strong><br>Dalam pembelajaran Matematika kelas VIII SMP tentang Teorema Pythagoras, setelah siswa memahami contoh penyelesaian dasar, guru memberikan variasi masalah segitiga siku-siku pada bidang miring tangga, diagonal layar televisi, dan jarak terpendek dua kapal pada arah mata angin berbeda, lalu meminta siswa membandingkan kesamaan struktur matematisnya.<br>Tujuan kognitif dari variasi latihan terstruktur tersebut menurut <em>Cognitive Load Theory</em> adalah...",
                ans: "Mengoptimalkan germane cognitive load (beban kognitif relevan) untuk membangun dan mengotomatisasi skema mental yang fleksibel sehingga siswa mampu mentransfer konsep ke berbagai konteks baru.",
                opts: cleanAndValidateOptions([
                    { text: "Mengoptimalkan germane cognitive load (beban kognitif relevan) untuk membangun dan mengotomatisasi skema mental yang fleksibel sehingga siswa mampu mentransfer konsep ke berbagai konteks baru.", score: 1 },
                    { text: "Menambah extraneous cognitive load agar siswa merasa kesulitan membedakan segitiga siku-siku dengan segitiga sembarang.", score: 0 },
                    { text: "Menguras memori kerja dengan informasi yang tidak relevan sehingga siswa melupakan rumus c² = a² + b².", score: 0 },
                    { text: "Melatih hafalan mekanis angka tripel Pythagoras (3, 4, 5) tanpa pemahaman konsep luas persegi pada sisi segitiga.", score: 0 },
                    { text: "Mengurangi motivasi belajar siswa dengan memberikan konteks soal yang terlalu jauh dari kehidupan sehari-hari.", score: 0 }
                ]),
                exp: "<strong>Germane cognitive load</strong> adalah upaya mental produktif yang diarahkan langsung pada konstruksi dan otomatisasi <strong>skema (schemas)</strong> di memori jangka panjang melalui perbandingan variasi contoh yang bermakna.",
                cat: "Pedagogik SMP - Cognitive Load Theory"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (PSE - INTEGRASI KURIKULUM & EKOSISTEM SEKOLAH):</strong><br>Perhatikan diagram kerangka implementasi Pembelajaran Sosial Emosional (PSE) berbasis CASEL berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='290' height='125' viewBox='0 0 290 125' xmlns='http://www.w3.org/2000/svg'><circle cx='145' cy='62' r='55' fill='#EEF2FF' stroke='#4F46E5' stroke-width='2'/><circle cx='145' cy='62' r='36' fill='#DBEAFE' stroke='#2563EB' stroke-width='1.5'/><circle cx='145' cy='62' r='18' fill='#4F46E5'/><text x='145' y='65' fill='#FFFFFF' font-size='7' font-weight='bold' text-anchor='middle'>5 KSE</text><text x='145' y='37' fill='#1E40AF' font-size='7.5' font-weight='bold' text-anchor='middle'>Ruang Kelas</text><text x='145' y='18' fill='#312E81' font-size='7.5' font-weight='bold' text-anchor='middle'>Sekolah, Keluarga &amp; Komunitas</text><text x='145' y='92' fill='#1E40AF' font-size='7' text-anchor='middle'>Integrasi Mapel &amp; Budaya</text></svg></div>Berdasarkan lingkaran konsentris CASEL di atas, keberhasilan pengembangan 5 Kompetensi Sosial Emosional (KSE) pada peserta didik SMP paling optimal dicapai apabila...",
                ans: "5 KSE diajarkan secara eksplisit, diintegrasikan ke dalam praktik pedagogis semua mata pelajaran, diperkuat oleh budaya sekolah suportif, serta diselaraskan dengan kemitraan orang tua dan komunitas.",
                opts: cleanAndValidateOptions([
                    { text: "5 KSE diajarkan secara eksplisit, diintegrasikan ke dalam praktik pedagogis semua mata pelajaran, diperkuat oleh budaya sekolah suportif, serta diselaraskan dengan kemitraan orang tua dan komunitas.", score: 1 },
                    { text: "Pengembangan sosial emosional hanya menjadi tanggung jawab guru Bimbingan Konseling (BK) di ruang konseling tertutup.", score: 0 },
                    { text: "5 KSE cukup diajarkan melalui satu kali seminar motivasi pada masa pengenalan lingkungan sekolah (MPLS).", score: 0 },
                    { text: "Pembelajaran di kelas berfokus sepenuhnya pada nilai kognitif ujian sementara aspek emosional diserahkan kepada orang tua.", score: 0 },
                    { text: "Penerapan disiplin berbasis hukuman keras dijadikan satu-satunya instrumen pembentukan karakter siswa SMP.", score: 0 }
                ]),
                exp: "Kerangka sistemik <strong>CASEL</strong> menekankan pendekatan ekologis berlapis: pengajaran eksplisit KSE dan integrasi dalam instruksi kelas, iklim sekolah yang aman, serta kemitraan erat antara sekolah, keluarga, dan masyarakat.",
                cat: "Pedagogik SMP - Psikologi & PSE (CASEL)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (GROWTH MINDSET - BUDAYA KESALAHAN / FAVORITE NO):</strong><br>Dalam pembelajaran Matematika kelas VIII SMP, guru mengumpulkan kartu jawaban singkat siswa pada soal persamaan garis lurus. Ia menemukan satu jawaban salah yang sangat umum terjadi, lalu menampilkannya secara anonim di papan tulis dengan strategi <em>'My Favorite No'</em> (Kesalahan Favoritku) untuk dibahas bersama kelas.<br>Nilai pedagogis utama dari strategi tersebut dalam membangun <em>Growth Mindset</em> adalah...",
                ans: "Mendestigmatisasi kesalahan dalam belajar matematika dan mengubah kekeliruan konseptual menjadi peluang analisis kritis bersama tanpa mempermalukan individu siswa.",
                opts: cleanAndValidateOptions([
                    { text: "Mendestigmatisasi kesalahan dalam belajar matematika dan mengubah kekeliruan konseptual menjadi peluang analisis kritis bersama tanpa mempermalukan individu siswa.", score: 1 },
                    { text: "Mempermalukan siswa yang menjawab salah agar seluruh kelas takut melakukan kesalahan serupa.", score: 0 },
                    { text: "Membenarkan rumus matematika yang keliru demi menjaga perasaan siswa agar tidak tersinggung.", score: 0 },
                    { text: "Mengurangi waktu latihan soal benar karena terlalu banyak membahas jawaban yang salah.", score: 0 },
                    { text: "Menunjukkan kepada siswa bahwa matematika adalah pelajaran yang penuh jebakan dan sulit dikuasai.", score: 0 }
                ]),
                exp: "Strategi <strong>My Favorite No</strong> memvalidasi bagian pemikiran siswa yang sudah tepat sekaligus menganalisis letak kesalahan logika secara anonim dan konstruktif, menumbuhkan budaya kelas yang aman untuk bereksplorasi.",
                cat: "Pedagogik SMP - Psikologi Pendidikan (Growth Mindset)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (LITERASI - EVALUASI ARGUMEN & BUKTI):</strong><br>Dalam pembelajaran Bahasa Indonesia kelas IX SMP materi Teks Diskusi, siswa membaca opini yang menyatakan: <em>'Penerapan jam malam bagi pelajar SMP di kota X terbukti 100% menurunkan kenakalan remaja karena minggu lalu tidak ada laporan tawuran di kelurahan Y.'</em><br>Pertanyaan kritis yang tepat diajukan guru untuk melatih penalaran logis dan literasi membaca siswa adalah...",
                ans: "Apakah data dari satu kelurahan selama satu minggu cukup kuat membuktikan keberhasilan kebijakan di seluruh kota, dan faktor lain apa yang mungkin memengaruhi tidak terjadinya tawuran?",
                opts: cleanAndValidateOptions([
                    { text: "Apakah data dari satu kelurahan selama satu minggu cukup kuat membuktikan keberhasilan kebijakan di seluruh kota, dan faktor lain apa yang mungkin memengaruhi tidak terjadinya tawuran?", score: 1 },
                    { text: "Berapa jumlah kata yang digunakan penulis untuk menyusun kalimat pendapat tersebut?", score: 0 },
                    { text: "Apakah kata 'kelurahan' dan 'kota' termasuk ke dalam kategori kata benda umum?", score: 0 },
                    { text: "Siapa nama camat yang bertugas di wilayah kelurahan Y pada tahun tersebut?", score: 0 },
                    { text: "Bagaimana cara menyalin kalimat opini tersebut menggunakan huruf kapital yang benar?", score: 0 }
                ]),
                exp: "Melatih siswa mendeteksi <strong>overgeneralisasi</strong> (menarik simpulan luas dari sampel waktu dan wilayah yang sangat sempit) merupakan inti literasi kritis dan penalaran evaluatif.",
                cat: "Pedagogik SMP - Literasi & Numerasi"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TPACK - PENYESUAIAN KONTEKS INFRASTRUKTUR):</strong><br>Seorang guru IPS ditugaskan di SMP wilayah semi-rural yang memiliki sinyal internet tidak stabil, tetapi sekolah memiliki laboratorium komputer lokal (LAN) dan proyektor. Guru ingin mengajarkan materi Dinamika Kependudukan dan Peta Digital.<br>Keputusan berbasis kerangka <strong>TPACK (konteks / XK)</strong> yang paling tepat dan adaptif adalah...",
                ans: "Mengunduh aplikasi peta digital luring (offline) dan dataset sensus BPS ke server lokal sekolah sehingga siswa tetap dapat melakukan eksplorasi spasial interaktif tanpa bergantung pada koneksi internet.",
                opts: cleanAndValidateOptions([
                    { text: "Mengunduh aplikasi peta digital luring (offline) dan dataset sensus BPS ke server lokal sekolah sehingga siswa tetap dapat melakukan eksplorasi spasial interaktif tanpa bergantung pada koneksi internet.", score: 1 },
                    { text: "Tetap memaksakan penggunaan situs web berat secara daring sehingga jam pelajaran habis hanya untuk menunggu halaman termuat.", score: 0 },
                    { text: "Membatalkan seluruh pemanfaatan komputer dan kembali mendiktekan catatan dari buku paket lama sepanjang semester.", score: 0 },
                    { text: "Mewajibkan seluruh siswa pergi ke warung internet di pusat kota pada malam hari untuk mengerjakan tugas sekolah.", score: 0 },
                    { text: "Menyalahkan kondisi infrastruktur daerah dan menghapus materi literasi peta digital dari silabus pembelajaran.", score: 0 }
                ]),
                exp: "Kerangka <strong>TPACK</strong> dikelilingi oleh lingkaran <strong>Konteks (ConteXtual Knowledge)</strong>. Guru yang kompeten secara TPACK mampu mengadaptasi solusi teknologi luring/lokal sesuai realitas infrastruktur sekolah tanpa mengorbankan kualitas pedagogi dan konten.",
                cat: "Pedagogik SMP - Inovasi Teknologi (TPACK)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (COGNITIVE LOAD THEORY - PERSONALIZATION & VOICE PRINCIPLE):</strong><br>Saat membuat video tutorial mandiri untuk pembelajaran Informatika kelas VII SMP, guru membandingkan dua gaya narasi: Gaya 1 menggunakan suara robot sintetik monoton dan bahasa pasif yang kaku; Gaya 2 menggunakan suara manusia yang hangat dan bahasa percakapan langsung ('Mari kita perhatikan blok kode ini...').<br>Berdasarkan prinsip desain multimedia dalam <em>Cognitive Load Theory</em>, mengapa Gaya 2 menghasilkan pemahaman belajar yang lebih tinggi?",
                ans: "Prinsip Personalisasi dan Suara (Personalization & Voice Principle) memicu respons sosial positif pada otak sehingga siswa mengerahkan upaya pemrosesan kognitif yang lebih aktif dan mendalam.",
                opts: cleanAndValidateOptions([
                    { text: "Prinsip Personalisasi dan Suara (Personalization & Voice Principle) memicu respons sosial positif pada otak sehingga siswa mengerahkan upaya pemrosesan kognitif yang lebih aktif dan mendalam.", score: 1 },
                    { text: "Bahasa percakapan menghilangkan seluruh istilah teknis informatika sehingga materi menjadi dangkal.", score: 0 },
                    { text: "Suara manusia membuat durasi video menjadi tiga kali lebih lama dibandingkan suara sintetik.", score: 0 },
                    { text: "Siswa tidak perlu lagi mempraktikkan kode program karena sudah merasa akrab dengan suara guru.", score: 0 },
                    { text: "Gaya 2 menambah beban kognitif ekstrinsik yang membuat siswa lebih cepat mengantuk saat menonton.", score: 0 }
                ]),
                exp: "Menurut <strong>Personalization & Voice Principle</strong> (Mayer), isyarat sosial dari suara manusia alami dan gaya bahasa percakapan meningkatkan keterlibatan kognitif (<em>generative processing</em>) dalam memori kerja.",
                cat: "Pedagogik SMP - Cognitive Load Theory"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (PSE - OPTIMISTIC CLOSURE / PENUTUPAN OPTIMISTIK):</strong><br>Pada 5 menit terakhir pembelajaran IPA kelas VIII SMP yang membahas topik menantang tentang Tekanan Zat, guru mengajak siswa melingkar sejenak dan masing-masing menuliskan satu 'hal baru yang berhasil dipahami hari ini' serta satu 'langkah kecil yang akan dilakukan untuk memperdalam pemahaman'.<br>Manfaat utama dari praktik penutupan optimistik (<em>Optimistic Closure</em>) dalam PSE adalah...",
                ans: "Membantu siswa mengonsolidasikan capaian belajar secara positif, menumbuhkan rasa efikasi diri (self-efficacy), dan meninggalkan kesan emosional yang membangun untuk pertemuan berikutnya.",
                opts: cleanAndValidateOptions([
                    { text: "Membantu siswa mengonsolidasikan capaian belajar secara positif, menumbuhkan rasa efikasi diri (self-efficacy), dan meninggalkan kesan emosional yang membangun untuk pertemuan berikutnya.", score: 1 },
                    { text: "Menggantikan seluruh instrumen penilaian sumatif akhir semester dengan catatan refleksi singkat.", score: 0 },
                    { text: "Mengulur waktu bel pulang agar siswa tidak segera meninggalkan ruang kelas.", score: 0 },
                    { text: "Membandingkan tingkat pemahaman antar-siswa untuk menentukan siapa yang paling lambat belajar.", score: 0 },
                    { text: "Menghindari pemberian umpan balik korektif terhadap kesalahan konsep yang terjadi selama pembelajaran.", score: 0 }
                ]),
                exp: "<strong>Optimistic Closure</strong> (salah satu dari <em>3 Signature Practices</em> CASEL) mengakhiri pembelajaran dengan refleksi bermakna yang menyoroti kemajuan dan langkah ke depan, memperkuat regulasi emosi serta motivasi berkelanjutan.",
                cat: "Pedagogik SMP - Psikologi & PSE (CASEL)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (NUMERASI - INTERPRETASI KETIDAKPASTIAN & PELUANG):</strong><br>Dalam pembelajaran Matematika kelas VIII SMP pada materi Peluang Empiris dan Teoretis, siswa melempar sebuah koin seimbang sebanyak 10 kali dan memperoleh hasil 8 kali muncul sisi Angka. Seorang siswa berkata: <em>'Peluang muncul Angka pada koin ini pasti 80%, bukan 50%.'</em><br>Aktivitas percobaan lanjutan yang paling tepat dirancang guru untuk meluruskan miskonsepsi numerasi tersebut adalah...",
                ans: "Menggabungkan data seluruh kelas menjadi 300–500 kali percobaan (atau menggunakan simulasi digital) agar siswa mengamati Hukum Bilangan Besar di mana frekuensi relatif mendekati peluang teoretis 0,5.",
                opts: cleanAndValidateOptions([
                    { text: "Menggabungkan data seluruh kelas menjadi 300–500 kali percobaan (atau menggunakan simulasi digital) agar siswa mengamati Hukum Bilangan Besar di mana frekuensi relatif mendekati peluang teoretis 0,5.", score: 1 },
                    { text: "Menyuruh siswa menghafal rumus P(A) = n(A)/n(S) tanpa melakukan percobaan pelemparan koin lagi.", score: 0 },
                    { text: "Menyatakan bahwa koin yang digunakan siswa tersebut rusak dan harus diganti dengan dadu bersisi enam.", score: 0 },
                    { text: "Membenarkan pernyataan siswa bahwa setiap percobaan acak pasti selalu menghasilkan 80% angka.", score: 0 },
                    { text: "Menghentikan praktik percobaan dan langsung memberikan soal kombinasi serta permutasi tingkat lanjut.", score: 0 }
                ]),
                exp: "Memahami perbedaan antara <strong>peluang empiris pada sampel kecil</strong> dan <strong>peluang teoretis melalui Hukum Bilangan Besar (Law of Large Numbers)</strong> merupakan konsep krusial dalam literasi peluang dan statistika SMP.",
                cat: "Pedagogik SMP - Literasi & Numerasi"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TPACK - KURASI KONTEN DIGITAL):</strong><br>Pak Farhan, guru IPS kelas VII SMP, hendak mengajarkan materi Kondisi Geografis dan Pelestarian Sumber Daya Alam Indonesia. Ia menemukan ratusan video di internet, namun banyak yang berdurasi terlalu panjang, memuat iklan tidak relevan, atau datanya sudah kedaluwarsa.<br>Langkah kurasi dan integrasi konten berbasis <strong>TCK (Technological Content Knowledge)</strong> yang paling tepat dilakukan Pak Farhan adalah...",
                ans: "Memilih sumber data geospasial resmi terkini (seperti portal Ina-Geoportal/BMKG) serta memotong/mengurasi segmen video pendek yang akurat secara ilmiah dan bebas distraksi.",
                opts: cleanAndValidateOptions([
                    { text: "Memilih sumber data geospasial resmi terkini (seperti portal Ina-Geoportal/BMKG) serta memotong/mengurasi segmen video pendek yang akurat secara ilmiah dan bebas distraksi.", score: 1 },
                    { text: "Memutar seluruh hasil pencarian teratas di YouTube secara berurutan tanpa memeriksa validitas datanya terlebih dahulu.", score: 0 },
                    { text: "Menyerahkan tautan pencarian umum kepada siswa SMP tanpa kurasi dan membiarkan mereka berselancar bebas.", score: 0 },
                    { text: "Menggunakan data peta kependudukan tahun 1990 karena tampilannya lebih sederhana dibandingkan data terkini.", score: 0 },
                    { text: "Menghindari seluruh sumber digital dan hanya menggunakan papan tulis kapur untuk menggambar peta Indonesia.", score: 0 }
                ]),
                exp: "<strong>TCK (Technological Content Knowledge)</strong> mencerminkan kemampuan guru memilih dan mengkurasi teknologi serta representasi digital yang paling akurat, mutakhir, dan sesuai dengan karakteristik disiplin ilmu yang diajarkan.",
                cat: "Pedagogik SMP - Inovasi Teknologi (TPACK)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (TEORI FLOW & MOTIVASI INTRINSIK):</strong><br>Perhatikan karakteristik pengalaman belajar siswa kelas IX SMP berikut saat mengikuti proyek STEM pembuatan jembatan miniatur dari stik es krim:<br>1) Siswa lupa waktu hingga bel istirahat berbunyi namun tetap asyik menguji kekuatan rangka segitiga jembatan.<br>2) Siswa tidak cemas akan hukuman nilai karena fokus sepenuhnya pada pemecahan masalah distribusi beban.<br>3) Siswa terus melakukan penyesuaian desain secara mandiri berdasarkan hasil uji beban bertahap.<br>Fenomena psikologis yang dialami siswa tersebut beserta implikasinya bagi perencanaan guru adalah...",
                ans: "Siswa berada dalam kondisi Flow (optimal experience); guru perlu menjaga keseimbangan tantangan-keterampilan dan mengurangi interupsi yang tidak perlu agar fokus mendalam tetap terjaga.",
                opts: cleanAndValidateOptions([
                    { text: "Siswa berada dalam kondisi Flow (optimal experience); guru perlu menjaga keseimbangan tantangan-keterampilan dan mengurangi interupsi yang tidak perlu agar fokus mendalam tetap terjaga.", score: 1 },
                    { text: "Siswa mengalami kecanduan tugas (workaholism) sehingga guru harus segera menghentikan seluruh proyek praktik di sekolah.", score: 0 },
                    { text: "Siswa mengalami kebosanan akut sehingga guru perlu memberikan ceramah teori fisika selama dua jam penuh.", score: 0 },
                    { text: "Siswa hanya termotivasi oleh hadiah ekstrinsik berupa uang tunai dari panitia lomba sekolah.", score: 0 },
                    { text: "Siswa mengalami kelebihan beban kognitif ekstrinsik yang melumpuhkan kemampuan kerja sama tim.", score: 0 }
                ]),
                exp: "Ciri khas kondisi <strong>Flow</strong> (Csikszentmihalyi) meliputi hilangnya kesadaran diri yang cemas, distorsi persepsi waktu, konsentrasi penuh pada tugas (<em>autotelic experience</em>), dan motivasi intrinsik tinggi akibat keselarasan tantangan dengan keterampilan.",
                cat: "Pedagogik SMP - Psikologi Pendidikan (Teori Flow)"
            },
            {
                type: "BINARY",
                q: "<strong>STUDI KASUS (SINERGI LITERASI, NUMERASI, TPACK & PSE):</strong><br>Bu Indira, guru IPA kelas VIII SMP, merancang pembelajaran kolaboratif tentang Kualitas Udara dan Kesehatan Pernapasan. Siswa mengakses data indeks kualitas udara (AQI) <em>real-time</em> di beberapa titik kota melalui aplikasi pemantau lingkungan, mengolah rata-rata dan rentang datanya dalam lembar kerja digital, berdiskusi dengan protokol empatik mengenai dampak polusi bagi warga rentan, serta merancang kampanye solusi lingkungan.<br>Integrasi holistik yang berhasil diwujudkan Bu Indira dalam rancangan pembelajaran SMP tersebut mencakup...",
                ans: "Penguatan literasi sains-digital dan numerasi berbasis data autentik, integrasi TPACK yang transformatif, serta pengembangan kesadaran sosial dan pengambilan keputusan bertanggung jawab (PSE).",
                opts: cleanAndValidateOptions([
                    { text: "Penguatan literasi sains-digital dan numerasi berbasis data autentik, integrasi TPACK yang transformatif, serta pengembangan kesadaran sosial dan pengambilan keputusan bertanggung jawab (PSE).", score: 1 },
                    { text: "Pembelajaran hafalan definisi pencemaran udara yang berpusat pada ceramah guru tanpa melibatkan teknologi maupun diskusi empatik.", score: 0 },
                    { text: "Pemisahan tegas antara aspek kognitif sains, keterampilan mengolah data statistik, dan kepedulian sosial siswa.", score: 0 },
                    { text: "Penggunaan aplikasi digital semata-mata untuk menggantikan buku absensi kehadiran siswa di awal kelas.", score: 0 },
                    { text: "Penugasan individu kompetitif yang menuntut siswa saling menyalahkan atas kondisi polusi udara di perkotaan.", score: 0 }
                ]),
                exp: "Pembelajaran abad ke-21 yang bermakna pada jenjang SMP memadukan <strong>literasi & numerasi kontekstual</strong> (analisis data AQI), <strong>TPACK</strong> (pemanfaatan data <em>real-time</em> dan kolaborasi digital), serta <strong>PSE CASEL</strong> (empati sosial dan aksi bertanggung jawab) secara sinergis.",
                cat: "Pedagogik SMP - Integrasi Holistik (Literasi, TPACK & PSE)"
            }
        ];
    
        soalPKhususC.forEach((item) => {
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


    //evaluasi etc
    const soalPKhususD = [
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENGELOLAAN KELAS (KOUNIN):</strong><br>Saat menjelaskan konsep persamaan linear satu variabel di kelas VII, Bu Ratna menyadari dua siswa di barisan belakang sedang berbisik-bisik dan saling bertukar catatan kecil. Tanpa menghentikan alur penjelasannya di papan tulis, Bu Ratna melangkah mendekati meja kedua siswa tersebut dan melakukan kontak mata sambil tetap menerangkan materi kepada seluruh kelas. Strategi manajemen kelas menurut Jacob Kounin yang diterapkan Bu Ratna disebut...",
            ans: "Overlapping (tumpang tindih) dan Withitness (kewaspadaan)",
            opts: cleanAndValidateOptions([
                { text: "Overlapping (tumpang tindih) dan Withitness (kewaspadaan)", score: 1 },
                { text: "Smoothness (kelancaran) dan Momentum (kesinambungan)", score: 0 },
                { text: "Flip-flopping (perubahan topik mendadak) dan Dangle", score: 0 },
                { text: "Group alerting (kesiapsiagaan kelompok) dan Accountability", score: 0 },
                { text: "Thrust (dorongan mendadak) dan Stimulus-boundedness", score: 0 }
            ]),
            exp: "Menurut Jacob Kounin, <strong>withitness</strong> adalah kepekaan guru mengetahui perilaku menyimpang siswa secara akurat dan tepat waktu, sedangkan <strong>overlapping</strong> adalah kemampuan guru menangani dua aktivitas sekaligus (mengajar sekaligus menertibkan siswa tanpa memutus alur pembelajaran).",
            cat: "Pedagogik - Pengelolaan Kelas (Kounin)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS DISIPLIN POSITIF (RESTITUSI):</strong><br>Rafi, siswa kelas VIII, kedapatan mencoret-coret meja laboratorium IPA menggunakan spidol permanen. Alih-alih menghukum Rafi berdiri di depan kelas atau mengurangi nilai ulangannya, Pak Dimas mengajak Rafi berdialog secara pribadi. Pak Dimas menanyakan alasan tindakan tersebut, keyakinan kelas apa yang dilanggar, serta meminta Rafi mengusulkan solusi perbaikan atas kesalahannya. Dalam segitiga restitusi Diane Gossen, langkah meminta Rafi mengusulkan cara membersihkan meja berada pada tahap...",
            ans: "Menanyakan keyakinan (Validating the belief) dan merancang solusi perbaikan",
            opts: cleanAndValidateOptions([
                { text: "Menanyakan keyakinan (Validating the belief) dan merancang solusi perbaikan", score: 1 },
                { text: "Menstabilkan identitas (Stabilize the identity) untuk meredakan emosi", score: 0 },
                { text: "Validasi tindakan yang salah (Validate the misbehavior) secara empatik", score: 0 },
                { text: "Pemberian konsekuensi logis berbasis hukuman edukatif", score: 0 },
                { text: "Penguatan negatif (Negative reinforcement) agar perilaku tidak berulang", score: 0 }
            ]),
            exp: "Dalam Segitiga Restitusi (Diane Gossen), tahap ketiga adalah <strong>menanyakan keyakinan</strong> (<em>seeking the belief</em>) yang menghubungkan perilaku dengan nilai-nilai yang disepakati kelas serta memberdayakan murid merancang solusi tanggung jawab untuk memperbaiki kesalahannya.",
            cat: "Pedagogik - Disiplin Positif"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS ANALISIS BUTIR SOAL (TINGKAT KESUKARAN):</strong><br>Dari \\( 40 \\) siswa kelas IX yang mengikuti tes diagnostik Matematika, diketahui \\( 10 \\) siswa kelompok atas menjawab benar butir soal nomor 14, sedangkan pada kelompok bawah hanya \\( 2 \\) siswa yang menjawab benar. Jika jumlah kelompok atas dan kelompok bawah masing-masing diambil \\( 27\\% \\) (yakni \\( 11 \\) siswa per kelompok, dibulatkan menjadi \\( 10 \\) siswa untuk memudahkan simulasi), maka indeks tingkat kesukaran (\\( P \\)) butir soal tersebut adalah...",
            ans: "\\( P = 0,60 \\) (Kategori Sedang)",
            opts: cleanAndValidateOptions([
                { text: "\\( P = 0,60 \\) (Kategori Sedang)", score: 1 },
                { text: "\\( P = 0,80 \\) (Kategori Mudah)", score: 0 },
                { text: "\\( P = 0,30 \\) (Kategori Sukar)", score: 0 },
                { text: "\\( P = 0,40 \\) (Kategori Sedang)", score: 0 },
                { text: "\\( P = 0,20 \\) (Kategori Sangat Sukar)", score: 0 }
            ]),
            exp: "Rumus indeks kesukaran menggunakan kelompok atas dan bawah: \\( P = \\frac{B_A + B_B}{N_A + N_B} = \\frac{10 + 2}{10 + 10} = \\frac{12}{20} = 0,60 \\). Rentang \\( 0,31 \\le P \\le 0,70 \\) termasuk kategori butir soal <strong>sedang</strong>.",
            cat: "Pedagogik - Analisis Butir Soal"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS EVALUASI PEMBELAJARAN (DAYA PEMBEDA):</strong><br>Perhatikan grafik batang hasil uji coba butir soal pilihan ganda nomor 8 yang dikerjakan oleh \\( 20 \\) siswa kelompok atas (\\( N_A = 20 \\)) dan \\( 20 \\) siswa kelompok bawah (\\( N_B = 20 \\)) berikut:<div style='margin: 12px 0; text-align: center;'><svg width='320' height='155' viewBox='0 0 320 155' xmlns='http://www.w3.org/2000/svg'><line x1='45' y1='125' x2='290' y2='125' stroke='#334155' stroke-width='2'/><line x1='45' y1='20' x2='45' y2='125' stroke='#334155' stroke-width='2'/><text x='38' y='25' font-size='9' text-anchor='end' fill='#475569'>20</text><text x='38' y='75' font-size='9' text-anchor='end' fill='#475569'>10</text><text x='38' y='125' font-size='9' text-anchor='end' fill='#475569'>0</text><rect x='80' y='45' width='50' height='80' fill='#4F46E5'/><text x='105' y='40' font-size='10' font-weight='bold' text-anchor='middle' fill='#1E1B4B'>16</text><text x='105' y='140' font-size='9' font-weight='bold' text-anchor='middle' fill='#1E293B'>Kelompok Atas</text><rect x='190' y='95' width='50' height='30' fill='#EC4899'/><text x='215' y='90' font-size='10' font-weight='bold' text-anchor='middle' fill='#831843'>6</text><text x='215' y='140' font-size='9' font-weight='bold' text-anchor='middle' fill='#1E293B'>Kelompok Bawah</text></svg></div>Berdasarkan data pada grafik di atas, nilai indeks daya pembeda (\\( D \\)) dan keputusan tindak lanjut terhadap butir soal nomor 8 tersebut adalah...",
            ans: "\\( D = 0,50 \\); butir soal memiliki daya pembeda baik dan dapat disimpan di bank soal",
            opts: cleanAndValidateOptions([
                { text: "\\( D = 0,50 \\); butir soal memiliki daya pembeda baik dan dapat disimpan di bank soal", score: 1 },
                { text: "\\( D = 0,30 \\); butir soal cukup baik namun perlu direvisi pada bagian pengecoh", score: 0 },
                { text: "\\( D = 0,55 \\); butir soal terlalu mudah sehingga harus dibuang", score: 0 },
                { text: "\\( D = -0,50 \\); kunci jawaban tertukar dan butir soal harus digugurkan", score: 0 },
                { text: "\\( D = 0,25 \\); butir soal memiliki daya pembeda jelek sehingga wajib diganti", score: 0 }
            ]),
            exp: "Indeks daya pembeda dihitung dengan rumus: \\( D = P_A - P_B = \\frac{B_A}{N_A} - \\frac{B_B}{N_B} = \\frac{16}{20} - \\frac{6}{20} = 0,80 - 0,30 = 0,50 \\). Nilai \\( 0,40 \\le D \\le 0,70 \\) dikategorikan <strong>baik</strong> sehingga layak digunakan atau disimpan dalam bank soal.",
            cat: "Pedagogik - Analisis Butir Soal"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS REFLEKSI PROFESI (PTK):</strong><br>Bu Nisa, guru Bahasa Inggris SMP, menemukan bahwa \\( 72\\% \\) siswa kelas VIII-B pasif saat kegiatan <em>speaking</em> karena takut ditertawakan teman sekelasnya. Ia berencana melakukan Penelitian Tindakan Kelas (PTK) menggunakan teknik <em>Think-Pair-Share</em> berbantuan kartu situasi. Langkah paling tepat yang harus dilakukan Bu Nisa pada tahap <strong>perencanaan (planning)</strong> siklus I adalah...",
            ans: "Menyusun modul ajar berbasis Think-Pair-Share, merancang kartu situasi, dan menyusun lembar observasi partisipasi berbicara siswa",
            opts: cleanAndValidateOptions([
                { text: "Menyusun modul ajar berbasis Think-Pair-Share, merancang kartu situasi, dan menyusun lembar observasi partisipasi berbicara siswa", score: 1 },
                { text: "Membandingkan nilai keterampilan berbicara kelas VIII-B dengan kelas VIII-C sebagai kelas kontrol", score: 0 },
                { text: "Menganalisis rekaman video pembelajaran untuk mengidentifikasi hambatan pelafalan siswa", score: 0 },
                { text: "Melaksanakan wawancara mendalam terhadap siswa yang mendapat nilai terendah setelah siklus berakhir", score: 0 },
                { text: "Menyebarkan angket kepuasan siswa terhadap kinerja mengajar guru selama satu semester", score: 0 }
            ]),
            exp: "Pada tahap <strong>perencanaan (planning)</strong> PTK model Kemmis & McTaggart, peneliti menyiapkan perangkat pembelajaran tindakan (modul ajar, media kartu situasi) serta instrumen pengumpul data (lembar observasi, pedoman penilaian unjuk kerja). PTK tidak menggunakan kelas kontrol.",
            cat: "Pedagogik - Penelitian Tindakan Kelas"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS ASESMEN FORMATIF:</strong><br>Di tengah pembelajaran IPS materi interaksi sosial kelas VII, Pak Hendra meminta siswa menuliskan satu konsep yang paling dipahami dan satu pertanyaan yang masih membingungkan pada selembar <em>sticky note</em> sebelum bel pergantian jam berbunyi (<em>Exit Ticket</em>). Setelah membaca seluruh catatan siswa, Pak Hendra menemukan mayoritas siswa keliru membedakan antara asimilasi dan akulturasi. Tindakan asesmen yang paling tepat dilakukan Pak Hendra pada pertemuan berikutnya adalah...",
            ans: "Melakukan penyesuaian rencana pembelajaran dengan memberikan klarifikasi konsep dan contoh kasus perbedaan asimilasi dan akulturasi sebelum melanjutkan materi",
            opts: cleanAndValidateOptions([
                { text: "Melakukan penyesuaian rencana pembelajaran dengan memberikan klarifikasi konsep dan contoh kasus perbedaan asimilasi dan akulturasi sebelum melanjutkan materi", score: 1 },
                { text: "Memasukkan nilai <em>Exit Ticket</em> tersebut ke dalam komponen nilai rapor sumatif akhir semester", score: 0 },
                { text: "Memberikan tugas rumah merangkum seluruh bab interaksi sosial kepada siswa yang salah menjawab", score: 0 },
                { text: "Melanjutkan ke bab berikutnya sesuai kalender akademik agar target kurikulum tercapai tepat waktu", score: 0 },
                { text: "Mengumumkan nama-nama siswa yang masih keliru di depan kelas agar mereka lebih rajin membaca buku", score: 0 }
            ]),
            exp: "Fungsi utama <strong>asesmen formatif (assessment for learning)</strong> adalah memberikan umpan balik cepat bagi guru untuk memodifikasi dan menyesuaikan strategi pengajaran agar miskonsepsi siswa segera teratasi sebelum melangkah ke materi selanjutnya.",
            cat: "Pedagogik - Asesmen Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENGELOLAAN KELAS (KOUNIN):</strong><br>Ketika siswa kelas VIII sedang asyik berdiskusi kelompok menganalisis struktur teks berita, Pak Tono tiba-tiba berteriak keras dari meja guru, <em>'Anak-anak, berhenti dulu! Bapak baru teringat minggu depan ada lomba kebersihan kelas, sekarang kita bahas pembagian jadwal piket dulu!'</em> Setelah 10 menit membahas piket, barulah ia menyuruh siswa kembali berdiskusi teks berita. Kesalahan manajemen transisi menurut Kounin yang dilakukan Pak Tono adalah...",
            ans: "Thrust (dorongan mendadak tanpa kesiapan siswa) dan Flip-flopping (menghentikan aktivitas yang sedang berjalan untuk beralih ke topik lain secara tiba-tiba)",
            opts: cleanAndValidateOptions([
                { text: "Thrust (dorongan mendadak tanpa kesiapan siswa) dan Flip-flopping (menghentikan aktivitas yang sedang berjalan untuk beralih ke topik lain secara tiba-tiba)", score: 1 },
                { text: "Overdwelling (penjelasan yang bertele-tele pada satu konsep materi)", score: 0 },
                { text: "Fragmentation (memecah instruksi tugas menjadi langkah-langkah yang terlalu kecil)", score: 0 },
                { text: "Group alerting (menarik perhatian seluruh anggota kelompok sebelum memberi instruksi)", score: 0 },
                { text: "Stimulus-boundedness (guru teralihkan perhatiannya oleh gangguan kecil di luar kelas)", score: 0 }
            ]),
            exp: "Menurut Kounin, gangguan terhadap kelancaran (<em>smoothness</em>) meliputi <strong>thrust</strong> (menyela kegiatan belajar siswa secara tiba-tiba tanpa transisi yang mulus) dan <strong>flip-flopping</strong> (menghentikan satu kegiatan yang belum selesai untuk pindah ke topik lain, lalu kembali lagi).",
            cat: "Pedagogik - Pengelolaan Kelas (Kounin)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS VALIDITAS INSTRUMEN:</strong><br>Seorang guru IPA SMP menyusun \\( 30 \\) butir soal pilihan ganda untuk mengukur capaian pembelajaran sistem pernapasan manusia. Sebelum diujikan, guru tersebut meminta dua rekan sejawat sesama guru IPA senior untuk menelaah kesesuaian antara indikator tujuan pembelajaran, ruang lingkup materi pada kisi-kisi, serta kejelasan redaksi tiap butir soal. Prosedur yang dilakukan guru tersebut bertujuan untuk menguji...",
            ans: "Validitas isi (Content validity) melalui penilaian ahli (Expert judgment)",
            opts: cleanAndValidateOptions([
                { text: "Validitas isi (Content validity) melalui penilaian ahli (Expert judgment)", score: 1 },
                { text: "Validitas prediktif (Predictive validity) terhadap nilai ujian akhir jenjang", score: 0 },
                { text: "Reliabilitas konsistensi internal (Internal consistency reliability)", score: 0 },
                { text: "Validitas konkuren (Concurrent validity) dengan membandingkan dua instrumen berbeda", score: 0 },
                { text: "Reliabilitas uji-ulang (Test-retest reliability) pada subjek yang sama", score: 0 }
            ]),
            exp: "<strong>Validitas isi (content validity)</strong> memastikan bahwa butir-butir instrumen tes secara representatif telah mencakup keseluruhan domain materi dan indikator yang hendak diukur, yang umumnya divalidasi secara rasional melalui <em>expert judgment</em> berdasarkan kisi-kisi.",
            cat: "Pedagogik - Validitas & Reliabilitas"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS RELIABILITAS TES:</strong><br>Bu Siska menguji reliabilitas instrumen tes uraian mata pelajaran PPKn yang terdiri dari \\( 5 \\) butir soal dengan skor maksimal tiap butir berbeda (\\( 0\\text{--}10 \\), \\( 0\\text{--}15 \\), \\( 0\\text{--}20 \\)). Setelah dihitung diperoleh jumlah varians skor tiap butir soal \\( \\sum \\sigma_i^2 = 18 \\) dan varians skor total \\( \\sigma_t^2 = 60 \\). Menggunakan rumus koefisien Alpha Cronbach \\( r_{11} = \\left(\\frac{k}{k - 1}\\right)\\left(1 - \\frac{\\sum \\sigma_i^2}{\\sigma_t^2}\\right) \\), nilai reliabilitas tes tersebut adalah...",
            ans: "\\( r_{11} = 0,875 \\) (Reliabilitas Tinggi)",
            opts: cleanAndValidateOptions([
                { text: "\\( r_{11} = 0,875 \\) (Reliabilitas Tinggi)", score: 1 },
                { text: "\\( r_{11} = 0,700 \\) (Reliabilitas Cukup)", score: 0 },
                { text: "\\( r_{11} = 0,625 \\) (Reliabilitas Sedang)", score: 0 },
                { text: "\\( r_{11} = 0,925 \\) (Reliabilitas Sangat Tinggi)", score: 0 },
                { text: "\\( r_{11} = 0,375 \\) (Reliabilitas Rendah)", score: 0 }
            ]),
            exp: "Substitusi ke rumus Alpha Cronbach dengan \\( k = 5 \\): \\( r_{11} = \\left(\\frac{5}{5 - 1}\\right)\\left(1 - \\frac{18}{60}\\right) = \\left(\\frac{5}{4}\\right)(1 - 0,30) = 1,25 \\times 0,70 = 0,875 \\). Nilai \\( r_{11} > 0,80 \\) menunjukkan reliabilitas yang tinggi.",
            cat: "Pedagogik - Validitas & Reliabilitas"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS DISIPLIN POSITIF (LIMA KEBUTUHAN DASAR):</strong><br>Dina, siswi kelas VII yang biasanya tenang, akhir-akhir ini sering melontarkan lelucon keras yang memotong penjelasan guru sehingga teman-teman sekelasnya tertawa dan menatap ke arahnya. Ketika diajak berdialog, Dina mengaku merasa kesepian di rumah karena kedua orang tuanya sibuk bekerja hingga malam. Berdasarkan teori kontrol William Glasser yang menjadi landasan disiplin positif, perilaku Dina didorong oleh pemenuhan kebutuhan dasar berupa...",
            ans: "Kasih sayang dan rasa diterima (Love and belonging)",
            opts: cleanAndValidateOptions([
                { text: "Kasih sayang dan rasa diterima (Love and belonging)", score: 1 },
                { text: "Penguasaan dan pengakuan atas kemampuan (Power)", score: 0 },
                { text: "Kebebasan dan kemandirian memilih (Freedom)", score: 0 },
                { text: "Bertahan hidup dan rasa aman fisik (Survival)", score: 0 },
                { text: "Kesenangan dan hiburan semata (Fun)", score: 0 }
            ]),
            exp: "Menurut William Glasser, setiap perilaku manusia bertujuan memenuhi salah satu dari 5 kebutuhan dasar. Anak yang mencari perhatian teman karena kurang mendapat kehangatan di rumah sedang berusaha memenuhi kebutuhan <strong>kasih sayang dan rasa diterima (love and belonging)</strong>.",
            cat: "Pedagogik - Disiplin Positif"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS ASESMEN BERDIFERENSIASI:</strong><br>Pada mata pelajaran Bahasa Indonesia kelas IX dengan tujuan pembelajaran <em>'Peserta didik mampu menyajikan gagasan persuasif tentang pelestarian lingkungan sekolah'</em>, Pak Farhan memberikan kebebasan kepada siswa untuk memilih bentuk produk akhir berupa pidato video, poster infografis digital, atau artikel opini. Agar penilaian tetap adil dan objektif di tengah keragaman produk tersebut, langkah evaluasi yang harus dilakukan Pak Farhan adalah...",
            ans: "Menggunakan satu rubrik analitik dengan kriteria penilaian substansi persuasif yang sama untuk semua jenis produk",
            opts: cleanAndValidateOptions([
                { text: "Menggunakan satu rubrik analitik dengan kriteria penilaian substansi persuasif yang sama untuk semua jenis produk", score: 1 },
                { text: "Memberikan skor dasar lebih tinggi bagi siswa yang memilih membuat pidato video karena tingkat kesulitannya", score: 0 },
                { text: "Menilai berdasarkan keindahan desain visual dan kecanggihan aplikasi yang digunakan siswa", score: 0 },
                { text: "Meminta setiap kelompok produk menetapkan kriteria kelulusannya masing-masing sebelum presentasi", score: 0 },
                { text: "Mengonversi nilai produk menjadi nilai tes tertulis pilihan ganda agar setara secara kuantitatif", score: 0 }
            ]),
            exp: "Dalam asesmen berdiferensiasi produk, keadilan dan objektivitas dijamin dengan menyusun <strong>satu rubrik penilaian</strong> yang berfokus pada ketercapaian tujuan pembelajaran esensial (kekuatan argumen, struktur persuasi, ketepatan bahasa) terlepas dari media penyajian yang dipilih.",
            cat: "Pedagogik - Asesmen Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS REFLEKSI PROFESI (PTK):</strong><br>Perhatikan diagram batang persentase ketuntasan belajar siswa kelas VIII-A pada mata pelajaran Matematika dalam Penelitian Tindakan Kelas (PTK) dua siklus berikut:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='155' viewBox='0 0 330 155' xmlns='http://www.w3.org/2000/svg'><line x1='45' y1='125' x2='300' y2='125' stroke='#334155' stroke-width='2'/><line x1='45' y1='20' x2='45' y2='125' stroke='#334155' stroke-width='2'/><line x1='45' y1='45' x2='300' y2='45' stroke='#DC2626' stroke-width='1.5' stroke-dasharray='4,4'/><text x='298' y='40' font-size='8' font-weight='bold' text-anchor='end' fill='#DC2626'>Target KKM: 80%</text><rect x='70' y='85' width='45' height='40' fill='#94A3B8'/><text x='92' y='80' font-size='10' font-weight='bold' text-anchor='middle' fill='#334155'>40%</text><text x='92' y='140' font-size='9' font-weight='bold' text-anchor='middle' fill='#1E293B'>Pra-Siklus</text><rect x='145' y='60' width='45' height='65' fill='#3B82F6'/><text x='167' y='55' font-size='10' font-weight='bold' text-anchor='middle' fill='#1E3A8A'>65%</text><text x='167' y='140' font-size='9' font-weight='bold' text-anchor='middle' fill='#1E293B'>Siklus I</text><rect x='220' y='37' width='45' height='88' fill='#10B981'/><text x='242' y='32' font-size='10' font-weight='bold' text-anchor='middle' fill='#065F46'>88%</text><text x='242' y='140' font-size='9' font-weight='bold' text-anchor='middle' fill='#1E293B'>Siklus II</text></svg></div>Berdasarkan data grafik hasil refleksi PTK di atas, kesimpulan dan keputusan tindak lanjut yang paling tepat adalah...",
            ans: "Siklus penelitian dihentikan pada Siklus II karena ketuntasan klasikal telah melampaui indikator keberhasilan (88% > 80%), dilanjutkan dengan penyusunan laporan hasil PTK",
            opts: cleanAndValidateOptions([
                { text: "Siklus penelitian dihentikan pada Siklus II karena ketuntasan klasikal telah melampaui indikator keberhasilan (88% > 80%), dilanjutkan dengan penyusunan laporan hasil PTK", score: 1 },
                { text: "Penelitian wajib dilanjutkan ke Siklus III untuk mencapai ketuntasan klasikal 100% agar hasil penelitian valid", score: 0 },
                { text: "Tindakan pada Siklus I dinyatakan berhasil karena terjadi peningkatan sebesar 25% dari kondisi Pra-Siklus", score: 0 },
                { text: "Data Siklus II tidak dapat digunakan karena selisih peningkatan dari Siklus I lebih kecil dibanding Pra-Siklus ke Siklus I", score: 0 },
                { text: "Sisa 12% siswa yang belum tuntas pada Siklus II dikeluarkan dari analisis data akhir agar persentase menjadi 100%", score: 0 }
            ]),
            exp: "Dalam PTK, siklus dihentikan apabila indikator keberhasilan yang ditetapkan telah tercapai. Pada Siklus II ketuntasan mencapai \\( 88\\% \\) (melampaui target \\( 80\\% \\)), sedangkan sisa \\( 12\\% \\) siswa ditangani melalui program pembelajaran remedial secara individual.",
            cat: "Pedagogik - Penelitian Tindakan Kelas"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS ANALISIS PENGECOH (DISTRACTOR):</strong><br>Sebuah butir soal pilihan ganda dengan \\( 4 \\) opsi jawaban (A, B, C, D) diujikan kepada \\( 50 \\) siswa SMP. Kunci jawaban yang benar adalah opsi <strong>C</strong>. Distribusi jawaban siswa tercatat sebagai berikut: opsi A dipilih oleh \\( 12 \\) siswa, opsi B dipilih oleh \\( 10 \\) siswa, opsi C dipilih oleh \\( 27 \\) siswa, dan opsi D dipilih oleh \\( 1 \\) siswa. Berdasarkan kaidah efektivitas pengecoh (minimal dipilih \\( 5\\% \\) dari total peserta tes), evaluasi yang tepat terhadap butir soal tersebut adalah...",
            ans: "Pengecoh D tidak berfungsi efektif karena hanya dipilih 2% peserta (< 5%), sehingga opsi D perlu direvisi",
            opts: cleanAndValidateOptions([
                { text: "Pengecoh D tidak berfungsi efektif karena hanya dipilih 2% peserta (< 5%), sehingga opsi D perlu direvisi", score: 1 },
                { text: "Seluruh pengecoh telah berfungsi dengan baik karena semuanya dipilih oleh minimal satu orang siswa", score: 0 },
                { text: "Pengecoh A dan B harus diganti karena jumlah pemilihnya terlalu mendekati kunci jawaban C", score: 0 },
                { text: "Butir soal dinyatakan gugur total karena tingkat kesukarannya berada di luar batas toleransi", score: 0 },
                { text: "Kunci jawaban C perlu dipindahkan ke opsi D agar distribusi jawaban siswa menjadi lebih merata", score: 0 }
            ]),
            exp: "Syarat pengecoh (<em>distractor</em>) berfungsi efektif adalah dipilih oleh minimal \\( 5\\% \\) dari seluruh peserta tes (\\( 5\\% \\times 50 = 2,5 \\approx 3 \\) siswa). Opsi D hanya dipilih \\( 1 \\) siswa (\\( \\frac{1}{50} \\times 100\\% = 2\\% \\)), sehingga dinyatakan tidak efektif dan perlu direvisi.",
            cat: "Pedagogik - Analisis Butir Soal"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENGELOLAAN KELAS (KOUNIN):</strong><br>Sebelum membagi Lembar Kerja Peserta Didik (LKPD) kepada kelompok siswa kelas VII, Bu Maya terlebih dahulu meminta seluruh siswa meletakkan alat tulis, menatap ke depan, dan mengajukan pertanyaan pemantik: <em>'Coba perhatikan gambar di layar, menurut kalian mengapa rel kereta api diberi celah sambungan? Ibu akan menunjuk secara acak salah satu dari kalian untuk menjawab setelah 30 detik.'</em> Teknik Kounin yang diterapkan Bu Maya untuk menjaga keterlibatan seluruh kelas ini disebut...",
            ans: "Group alerting (kesiapsiagaan kelompok) dan Accountability (akuntabilitas siswa)",
            opts: cleanAndValidateOptions([
                { text: "Group alerting (kesiapsiagaan kelompok) dan Accountability (akuntabilitas siswa)", score: 1 },
                { text: "Overdwelling (penjelasan mendalam berulang) dan Satiation (kejenuhan)", score: 0 },
                { text: "Dangle (menggantung topik) dan Truncation (memotong penjelasan)", score: 0 },
                { text: "Desist technique (teguran langsung) dan Ripple effect (efek riak)", score: 0 },
                { text: "Stimulus-boundedness (keterikatan pada stimulus luar) dan Fragmentation", score: 0 }
            ]),
            exp: "<strong>Group alerting</strong> adalah teknik mempertahankan fokus seluruh kelas sebelum menunjuk penjawab (menciptakan antisipasi), sedangkan <strong>accountability</strong> menuntut setiap siswa siap mempertanggungjawabkan pemahamannya sewaktu-waktu.",
            cat: "Pedagogik - Pengelolaan Kelas (Kounin)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS DISIPLIN POSITIF (POSISI KONTROL GURU):</strong><br>Ketika mendapati Arman terlambat masuk kelas selama 15 menit setelah jam istirahat, Bu Dewi berkata dengan nada lembut namun penuh rasa kecewa: <em>'Arman, kamu tahu tidak betapa sedihnya Ibu kalau kamu terlambat begini? Ibu sudah capek-capek menyiapkan materi hari ini, masa kamu tega mengecewakan Ibu di depan teman-temanmu?'</em> Dalam lima posisi kontrol guru menurut Diane Gossen, posisi yang sedang diperankan Bu Dewi adalah...",
            ans: "Pembuat merasa bersalah (Guilt maker)",
            opts: cleanAndValidateOptions([
                { text: "Pembuat merasa bersalah (Guilt maker)", score: 1 },
                { text: "Penghukum (Punisher)", score: 0 },
                { text: "Pemantau (Monitor)", score: 0 },
                { text: "Manajer (Manager)", score: 0 },
                { text: "Teman (Friend)", score: 0 }
            ]),
            exp: "Posisi <strong>Pembuat Merasa Bersalah</strong> ditandai dengan kalimat yang mendramatisasi perasaan kecewa guru agar murid merasa tidak berharga, berdosa, atau mengecewakan orang lain, alih-alih membangun kesadaran internal atas keyakinan kelas.",
            cat: "Pedagogik - Disiplin Positif"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS EVALUASI PEMBELAJARAN (ACUAN PENILAIAN):</strong><br>Pada akhir semester, Pak Bagus mengolah nilai ujian akhir mata pelajaran IPS kelas VIII. Ia membandingkan skor mentah setiap siswa terhadap standar ketercapaian tujuan pembelajaran (KKTP) yang telah ditetapkan di awal semester tanpa memedulikan seberapa banyak siswa yang memperoleh nilai tinggi atau rendah. Pendekatan pengolahan hasil evaluasi yang digunakan Pak Bagus adalah...",
            ans: "Penilaian Acuan Patokan (Criterion-Referenced Assessment)",
            opts: cleanAndValidateOptions([
                { text: "Penilaian Acuan Patokan (Criterion-Referenced Assessment)", score: 1 },
                { text: "Penilaian Acuan Norma (Norm-Referenced Assessment)", score: 0 },
                { text: "Penilaian Ipsatif (Ipsative Assessment) berbasis perkembangan diri", score: 0 },
                { text: "Penilaian Diagnostik Kognitif Awal (Diagnostic Assessment)", score: 0 },
                { text: "Penilaian Portofolio Berkelanjutan (Portfolio Assessment)", score: 0 }
            ]),
            exp: "<strong>Penilaian Acuan Patokan (PAP)</strong> menafsirkan hasil belajar siswa dengan membandingkannya secara langsung terhadap kriteria atau standar kompetensi mutlak yang telah ditentukan sebelumnya, bukan dibandingkan dengan prestasi kelompoknya (PAN).",
            cat: "Pedagogik - Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS REFLEKSI PROFESI (LESSON STUDY):</strong><br>Tim MGMP IPA di SMP Negeri 2 melaksanakan kegiatan <em>Lesson Study</em>. Pada tahap <em>See</em> (refleksi pasca-pembelajaran), seorang guru pengamat (<em>observer</em>) menyampaikan komentar berikut: <em>'Menurut saya, cara Bu Ani menjelaskan rumus hukum Archimedes tadi terlalu cepat sehingga siswa di pojok kiri tidak mencatat.'</em> Berdasarkan etika dan prinsip refleksi <em>Lesson Study</em>, perbaikan pernyataan pengamat yang paling tepat adalah...",
            ans: "Mengalihkan fokus pengamatan pada respons belajar siswa, misalnya: 'Pada menit ke-20, tiga siswa di meja pojok kiri tampak kebingungan dan berhenti mencatat saat penurunan rumus berlangsung'",
            opts: cleanAndValidateOptions([
                { text: "Mengalihkan fokus pengamatan pada respons belajar siswa, misalnya: 'Pada menit ke-20, tiga siswa di meja pojok kiri tampak kebingungan dan berhenti mencatat saat penurunan rumus berlangsung'", score: 1 },
                { text: "Memberikan skor penilaian kinerja mengajar Bu Ani secara tertulis agar langsung diperbaiki pada pertemuan berikutnya", score: 0 },
                { text: "Mendemonstrasikan cara mengajar yang benar di hadapan guru model agar tidak mengulangi kesalahan yang sama", score: 0 },
                { text: "Menyimpulkan bahwa metode eksperimen tidak cocok diterapkan pada siswa kelas VIII di sekolah tersebut", score: 0 },
                { text: "Meminta kepala sekolah memberikan pembinaan khusus kepada guru model terkait manajemen waktu mengajar", score: 0 }
            ]),
            exp: "Dalam <em>Lesson Study</em>, tahap <em>See</em> berfokus pada <strong>bagaimana siswa belajar</strong> berdasarkan bukti fakta pengamatan (bukan menghakimi atau mengevaluasi pribadi guru model) guna menemukan solusi pedagogis bersama.",
            cat: "Pedagogik - Refleksi Profesi Guru"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS VALIDITAS BUTIR SOAL:</strong><br>Untuk menguji validitas empiris butir soal pilihan ganda nomor 5 (skor dikotomi \\( 1 \\) atau \\( 0 \\)) terhadap skor total tes (data kontinu), seorang guru Matematika menghitung koefisien korelasi <em>Point Biserial</em> dengan rumus \\( r_{pbi} = \\frac{M_p - M_t}{S_t} \\sqrt{\\frac{p}{q}} \\). Diketahui rerata skor total siswa yang menjawab benar \\( M_p = 78 \\), rerata skor total seluruh siswa \\( M_t = 70 \\), simpangan baku total \\( S_t = 10 \\), dan proporsi siswa yang menjawab benar \\( p = 0,64 \\) (dengan \\( q = 1 - p = 0,36 \\)). Nilai koefisien validitas \\( r_{pbi} \\) butir soal tersebut adalah...",
            ans: "\\( r_{pbi} = 1,067 \\) (Terdapat anomali data; secara matematis hasil perhitungan rumus adalah \\( 1,067 \\))",
            opts: cleanAndValidateOptions([
                { text: "\\( r_{pbi} = 1,067 \\) (Terdapat anomali data; secara matematis hasil perhitungan rumus adalah \\( 1,067 \\))", score: 1 },
                { text: "\\( r_{pbi} = 0,600 \\) (Validitas Tinggi)", score: 0 },
                { text: "\\( r_{pbi} = 0,450 \\) (Validitas Sedang)", score: 0 },
                { text: "\\( r_{pbi} = 0,800 \\) (Validitas Sangat Tinggi)", score: 0 },
                { text: "\\( r_{pbi} = 0,240 \\) (Validitas Rendah)", score: 0 }
            ]),
            exp: "Substitusi nilai ke rumus: \\( r_{pbi} = \\frac{78 - 70}{10} \\sqrt{\\frac{0,64}{0,36}} = 0,8 \\times \\frac{0,8}{0,6} = 0,8 \\times 1,333 = 1,067 \\). Dalam psikometri, nilai \\( r_{pbi} > 1 \\) dapat terjadi secara aritmetis apabila kombinasi parameter \\( M_p, M_t, S_t \\) tidak memenuhi batas kovarians maksimum sampel.",
            cat: "Pedagogik - Validitas & Reliabilitas"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS ASESMEN AUTENTIK:</strong><br>Dalam pembelajaran Prakarya dan Kewirausahaan (PKWU) kelas VIII materi pengolahan bahan pangan setengah jadi, guru ingin mengukur kemampuan siswa mulai dari merencanakan resep, menjaga higienitas proses pengolahan, hingga menyajikan produk. Instrumen asesmen yang paling komprehensif dan valid untuk mengukur keseluruhan proses tersebut adalah...",
            ans: "Penilaian kinerja (Performance assessment) yang dilengkapi lembar observasi proses dan rubrik penilaian produk",
            opts: cleanAndValidateOptions([
                { text: "Penilaian kinerja (Performance assessment) yang dilengkapi lembar observasi proses dan rubrik penilaian produk", score: 1 },
                { text: "Tes tertulis bentuk uraian bebas mengenai langkah-langkah higienis dalam mengolah bahan pangan", score: 0 },
                { text: "Penilaian diri (Self-assessment) berupa daftar ceklis kepuasan siswa setelah mencicipi hasil masakan", score: 0 },
                { text: "Tes pilihan ganda berbasis kasus (HOTS) tentang manajemen risiko keracunan makanan", score: 0 },
                { text: "Jurnal refleksi harian guru mengenai ketertiban siswa selama menggunakan peralatan dapur", score: 0 }
            ]),
            exp: "Keterampilan prosedural yang mencakup perencanaan, proses pelaksanaan (higienitas), dan hasil akhir karya paling tepat diukur menggunakan <strong>asesmen kinerja (performance assessment)</strong> dengan instrumen observasi proses dan rubrik produk.",
            cat: "Pedagogik - Asesmen Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENGELOLAAN KELAS (KOUNIN):</strong><br>Pak Ardi sedang membahas soal cerita aljabar. Ketika sebagian besar siswa sudah memahami alur penyelesaiannya, Pak Ardi tetap mengulang-ulang penjelasan definisi variabel dan koefisien selama 20 menit dengan contoh yang sama berulang kali, sehingga siswa mulai menguap, mengetuk-ngetuk meja, dan mengobrol sendiri. Fenomena perilaku guru yang memicu kejenuhan kelas menurut Kounin ini disebut...",
            ans: "Overdwelling (penjelasan bertele-tele) yang memicu Satiation (kejenuhan belajar)",
            opts: cleanAndValidateOptions([
                { text: "Overdwelling (penjelasan bertele-tele) yang memicu Satiation (kejenuhan belajar)", score: 1 },
                { text: "Momentum (kesinambungan laju pembelajaran) yang terlalu cepat", score: 0 },
                { text: "Ripple effect (efek riak) dari teguran keras guru kepada satu siswa", score: 0 },
                { text: "Withitness (kewaspadaan tinggi) terhadap gangguan perilaku siswa", score: 0 },
                { text: "Fragmentation (pemecahan aktivitas kelompok menjadi tugas terpisah)", score: 0 }
            ]),
            exp: "<strong>Overdwelling</strong> terjadi ketika guru berlama-lama menjelaskan suatu hal yang sebenarnya sudah dipahami siswa, sehingga merusak momentum pelajaran dan menyebabkan <strong>satiation</strong> (kejenuhan/kebosanan) yang memicu perilaku menyimpang.",
            cat: "Pedagogik - Pengelolaan Kelas (Kounin)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS DISIPLIN POSITIF (KEYAKINAN KELAS):</strong><br>Pada awal tahun ajaran baru, Bu Laila memfasilitasi siswa kelas VII-C untuk merumuskan kesepakatan bersama demi menciptakan lingkungan belajar yang nyaman. Salah seorang siswa mengusulkan aturan berbunyi: <em>'Dilarang mengejek dan menghina teman yang salah menjawab di kelas.'</em> Agar selaras dengan prinsip disiplin positif yang berorientasi pada nilai kebajikan universal, kalimat keyakinan kelas yang paling tepat dirumuskan bersama siswa adalah...",
            ans: "Kami saling menghormati dan menghargai setiap pendapat teman di kelas",
            opts: cleanAndValidateOptions([
                { text: "Kami saling menghormati dan menghargai setiap pendapat teman di kelas", score: 1 },
                { text: "Siswa yang mengejek teman akan dikenai denda kebersihan kelas selama satu minggu", score: 0 },
                { text: "Tidak boleh ada siswa yang tertawa ketika temannya sedang presentasi di depan kelas", score: 0 },
                { text: "Setiap pelanggaran sopan santun akan dicatat dalam buku poin pelanggaran tata tertib", score: 0 },
                { text: "Dilarang keras mengeluarkan kata-kata kasar selama jam pelajaran berlangsung", score: 0 }
            ]),
            exp: "Keyakinan kelas dirumuskan dalam bentuk <strong>kalimat positif</strong> (bukan kalimat larangan 'dilarang/tidak boleh'), abstrak namun mudah dipahami, serta merujuk pada <strong>nilai kebajikan universal</strong> (seperti saling menghormati).",
            cat: "Pedagogik - Disiplin Positif"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS REFLEKSI PROFESI (PTK):</strong><br>Dalam penyusunan proposal Penelitian Tindakan Kelas (PTK), Pak Rizal merumuskan judul: <em>'Penerapan Model Problem Based Learning (PBL) Berbantuan Simulasi PhET untuk Meningkatkan Kemampuan Pemecahan Masalah Fisika Siswa Kelas VIII-D SMPN 4'</em>. Komponen wajib yang harus tercermin dalam rumusan masalah PTK Pak Rizal adalah...",
            ans: "Bagaimana proses penerapan PBL berbantuan PhET dan sejauh mana peningkatan kemampuan pemecahan masalah fisika siswa setelah tindakan dilakukan",
            opts: cleanAndValidateOptions([
                { text: "Bagaimana proses penerapan PBL berbantuan PhET dan sejauh mana peningkatan kemampuan pemecahan masalah fisika siswa setelah tindakan dilakukan", score: 1 },
                { text: "Apakah terdapat perbedaan yang signifikan antara kemampuan pemecahan masalah siswa yang diajar menggunakan PhET dan metode ceramah", score: 0 },
                { text: "Seberapa besar pengaruh motivasi belajar awal terhadap efektivitas penggunaan simulasi PhET di laboratorium fisika", score: 0 },
                { text: "Bagaimana hubungan korelasional antara frekuensi penggunaan simulasi PhET dengan nilai ujian akhir semester siswa", score: 0 },
                { text: "Mengapa guru fisika di SMPN 4 belum memanfaatkan simulasi PhET dalam pembelajaran sebelumnya", score: 0 }
            ]),
            exp: "Rumusan masalah dalam PTK selalu mengandung unsur <strong>proses tindakan perbaikan</strong> (<em>bagaimana penerapannya</em>) dan <strong>dampak peningkatan kualitas hasil/proses belajar</strong> pada subjek spesifik yang diteliti, bukan komparasi eksperimental antar kelas.",
            cat: "Pedagogik - Penelitian Tindakan Kelas"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS RELIABILITAS BELAH DUA (SPLIT-HALF):</strong><br>Bu Tari menguji reliabilitas tes pilihan ganda Bahasa Indonesia sebanyak \\( 40 \\) butir soal menggunakan metode belah dua ganjil-genap. Dari perhitungan korelasi Product Moment antara skor belahan ganjil dan genap diperoleh \\( r_{1/2,1/2} = 0,60 \\). Menggunakan rumus Spearman-Brown \\( r_{11} = \\frac{2 \\cdot r_{1/2,1/2}}{1 + r_{1/2,1/2}} \\), koefisien reliabilitas tes secara keseluruhan adalah...",
            ans: "\\( r_{11} = 0,75 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( r_{11} = 0,75 \\)", score: 1 },
                { text: "\\( r_{11} = 0,80 \\)", score: 0 },
                { text: "\\( r_{11} = 0,60 \\)", score: 0 },
                { text: "\\( r_{11} = 0,85 \\)", score: 0 },
                { text: "\\( r_{11} = 0,30 \\)", score: 0 }
            ]),
            exp: "Dengan rumus Spearman-Brown: \\( r_{11} = \\frac{2 \\times 0,60}{1 + 0,60} = \\frac{1,20}{1,60} = 0,75 \\). Koefisien reliabilitas keseluruhan tes adalah \\( 0,75 \\).",
            cat: "Pedagogik - Validitas & Reliabilitas"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS UMPAN BALIK ASESMEN:</strong><br>Setelah memeriksa tugas menulis teks eksplanasi siswa kelas VIII, Pak Deni menuliskan komentar pada lembar kerja salah satu siswa: <em>'Paragraf pembukamu sudah menjelaskan definisi fenomena banjir dengan sangat jelas. Namun, pada paragraf deretan penjelas, hubungan sebab-akibat antar kalimat masih melompat. Coba tambahkan konjungsi kausalitas dan urutkan proses terjadinya hujan hingga luapan air sungai secara kronologis.'</em> Karakteristik umpan balik yang diberikan Pak Deni adalah...",
            ans: "Umpan balik spesifik, deskriptif, dan berorientasi pada perbaikan proses (Feed-forward)",
            opts: cleanAndValidateOptions([
                { text: "Umpan balik spesifik, deskriptif, dan berorientasi pada perbaikan proses (Feed-forward)", score: 1 },
                { text: "Umpan balik evaluatif yang berfokus pada perbandingan peringkat antar siswa", score: 0 },
                { text: "Umpan balik korektif langsung dengan menuliskan ulang seluruh kalimat yang salah", score: 0 },
                { text: "Umpan balik sumatif yang berfungsi menentukan kelulusan akhir mata pelajaran", score: 0 },
                { text: "Umpan balik afektif umum yang bertujuan memuji usaha tanpa mengoreksi kesalahan", score: 0 }
            ]),
            exp: "Umpan balik efektif (Hattie & Timperley) mengapresiasi kekuatan yang sudah dicapai (<em>feed-up/back</em>) sekaligus menunjukkan letak kesalahan secara spesifik dan langkah konkret memperbaikinya (<em>feed-forward</em>).",
            cat: "Pedagogik - Asesmen Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENGELOLAAN KELAS (KOUNIN):</strong><br>Perhatikan skema alur aktivitas pembelajaran di kelas IX berikut:<div style='margin: 12px 0; text-align: center;'><svg width='340' height='95' viewBox='0 0 340 95' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='25' width='90' height='45' rx='6' fill='#4F46E5'/><text x='55' y='45' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Guru Menerangkan</text><text x='55' y='58' fill='#E0E7FF' font-size='8' text-anchor='middle'>(Materi Bab 3)</text><path d='M 102 47 L 123 47' stroke='#DC2626' stroke-width='2'/><rect x='125' y='25' width='95' height='45' rx='6' fill='#DC2626'/><text x='172' y='45' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Guru Keluar Kelas</text><text x='172' y='58' fill='#FEE2E2' font-size='8' text-anchor='middle'>(Menerima Tamu 10')</text><path d='M 222 47 L 243 47' stroke='#DC2626' stroke-width='2'/><rect x='245' y='25' width='85' height='45' rx='6' fill='#64748B'/><text x='287' y='45' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Lanjut Lagi</text><text x='287' y='58' fill='#F1F5F9' font-size='8' text-anchor='middle'>(Tanpa Ringkasan)</text></svg></div>Dalam terminologi pengelolaan kelas Kounin, tindakan guru yang menggantungkan alur pelajaran di tengah jalan untuk urusan lain lalu melanjutkannya kembali tanpa jembatan transisi disebut...",
            ans: "Dangle (menggantung aktivitas belajar)",
            opts: cleanAndValidateOptions([
                { text: "Dangle (menggantung aktivitas belajar)", score: 1 },
                { text: "Truncation (memotong aktivitas secara permanen tanpa dilanjutkan lagi)", score: 0 },
                { text: "Overlapping (menangani dua kegiatan kelas secara bersamaan)", score: 0 },
                { text: "Withitness (kepekaan guru terhadap seluruh sudut ruangan kelas)", score: 0 },
                { text: "Smoothness (kelancaran perpindahan antar segmen pembelajaran)", score: 0 }
            ]),
            exp: "Menurut Kounin, <strong>dangle</strong> terjadi ketika guru menghentikan sementara suatu aktivitas yang sedang berlangsung untuk mengurus hal lain, lalu kembali ke aktivitas semula. Jika aktivitas tersebut tidak pernah dilanjutkan lagi, disebut <strong>truncation</strong>.",
            cat: "Pedagogik - Pengelolaan Kelas (Kounin)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS HUKUMAN VS KONSEKUENSI LOGIS:</strong><br>Saat praktikum biologi menggunakan mikroskop cahaya, Bayu terburu-buru memutar makrometer secara paksa sehingga kaca preparat retak. Guru membimbing Bayu membersihkan pecahan kaca dengan aman, mendiskusikan prosedur pemutaran lensa objektif yang benar, dan menugaskan Bayu menyusun poster panduan perawatan mikroskop untuk ditempel di dinding laboratorium. Tindakan guru tersebut termasuk penerapan...",
            ans: "Konsekuensi logis dan restitutif yang berkaitan langsung dengan tindakan siswa",
            opts: cleanAndValidateOptions([
                { text: "Konsekuensi logis dan restitutif yang berkaitan langsung dengan tindakan siswa", score: 1 },
                { text: "Hukuman fisik dan sosial untuk memberikan efek jera bagi siswa lain", score: 0 },
                { text: "Pencabutan hak belajar praktikum selama satu semester penuh", score: 0 },
                { text: "Penurunan nilai sikap spiritual dan sosial pada buku rapor semester", score: 0 },
                { text: "Pembiaran edukatif agar siswa belajar dari pengalaman pribadinya sendiri", score: 0 }
            ]),
            exp: "Berbeda dengan hukuman yang bersifat menyakitkan dan tidak relevan dengan kesalahan, <strong>konsekuensi logis</strong> masuk akal, menghormati martabat murid, dan berhubungan langsung dengan perbuatan yang dilakukan (merusak alat \\( \\rightarrow \\) mempelajari cara merawatnya dan berbagi panduan).",
            cat: "Pedagogik - Disiplin Positif"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PROGRAM REMEDIAL:</strong><br>Hasil evaluasi sumatif lingkup materi Teorema Pythagoras di kelas VIII-E menunjukkan bahwa dari \\( 32 \\) siswa, sebanyak \\( 24 \\) siswa (\\( 75\\% \\)) belum mencapai Kriteria Ketercapaian Tujuan Pembelajaran (KKTP). Tindakan pembelajaran remedial yang paling tepat dilakukan oleh guru Matematika adalah...",
            ans: "Melaksanakan pembelajaran ulang (re-teaching) secara klasikal dengan metode dan media yang berbeda sebelum memberikan tes ulang",
            opts: cleanAndValidateOptions([
                { text: "Melaksanakan pembelajaran ulang (re-teaching) secara klasikal dengan metode dan media yang berbeda sebelum memberikan tes ulang", score: 1 },
                { text: "Memberikan bimbingan perorangan secara bergantian di luar jam sekolah kepada ke-24 siswa tersebut", score: 0 },
                { text: "Menugaskan 8 siswa yang sudah tuntas menjadi tutor sebaya bagi 24 siswa tanpa intervensi guru", score: 0 },
                { text: "Langsung memberikan soal ujian ulang dengan tingkat kesulitan yang diturunkan agar semua siswa lulus", score: 0 },
                { text: "Memberikan tugas merangkum rumus Pythagoras sebanyak 10 halaman sebagai pengganti nilai ujian", score: 0 }
            ]),
            exp: "Berdasarkan pedoman pembelajaran remedial, jika ketidaktuntasan mencapai <strong>lebih dari \\( 50\\% \\)</strong> jumlah peserta didik (dalam kasus ini \\( 75\\% \\)), maka metode remedial yang wajib ditempuh adalah <strong>pembelajaran ulang secara klasikal</strong> dengan penyederhanaan materi serta variasi metode/media.",
            cat: "Pedagogik - Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS REFLEKSI PROFESI (ANALISIS DATA PTK):</strong><br>Dalam Penelitian Tindakan Kelas (PTK), Bu Wulan mengumpulkan data melalui tiga teknik berbeda: (1) lembar observasi keaktifan siswa yang diisi kolaborator, (2) rekaman video pembelajaran, dan (3) jurnal refleksi siswa setelah pembelajaran berakhir. Langkah membandingkan dan mengecek silang derajat kepercayaan informasi yang diperoleh melalui ketiga sumber dan teknik tersebut dinamakan...",
            ans: "Triangulasi teknik dan sumber data untuk menjamin validitas kualitatif PTK",
            opts: cleanAndValidateOptions([
                { text: "Triangulasi teknik dan sumber data untuk menjamin validitas kualitatif PTK", score: 1 },
                { text: "Uji homogenitas varians antar kelompok sampel penelitian", score: 0 },
                { text: "Analisis regresi berganda untuk memprediksi keberhasilan siklus berikutnya", score: 0 },
                { text: "Validasi konstruk menggunakan analisis faktor konfirmatori", score: 0 },
                { text: "Generalisasi statistik hasil penelitian ke seluruh populasi sekolah di kabupaten", score: 0 }
            ]),
            exp: "Dalam penelitian tindakan kelas, keabsahan data kualitatif dijamin melalui <strong>triangulasi</strong> (triangulasi teknik: observasi, video, jurnal; triangulasi sumber: guru, kolaborator, siswa) guna menghindari bias subjektivitas peneliti tunggal.",
            cat: "Pedagogik - Penelitian Tindakan Kelas"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS ASESMEN SEBAGAI PEMBELAJARAN (ASSESSMENT AS LEARNING):</strong><br>Sebelum mengumpulkan draf akhir teks tanggapan kritis, Bu Mira membagikan daftar ceklis penilaian mandiri (<em>self-assessment checklist</em>) kepada siswa kelas IX. Siswa diminta memeriksa kelengkapan struktur teks, ketepatan ejaan (EYD V), dan kekuatan argumen mereka sendiri, lalu memperbaiki bagian yang masih kurang sebelum dinilai oleh guru. Praktik asesmen ini merupakan wujud dari...",
            ans: "Assessment as Learning (asesmen sebagai proses belajar untuk mengembangkan metakognisi siswa)",
            opts: cleanAndValidateOptions([
                { text: "Assessment as Learning (asesmen sebagai proses belajar untuk mengembangkan metakognisi siswa)", score: 1 },
                { text: "Assessment of Learning (asesmen hasil belajar untuk menentukan peringkat akhir)", score: 0 },
                { text: "Diagnostic Assessment (asesmen awal untuk memetakan kesiapan belajar siswa)", score: 0 },
                { text: "Placement Test (tes penempatan siswa ke dalam kelompok belajar homogen)", score: 0 },
                { text: "Norm-Referenced Evaluation (evaluasi berbasis kurva normal distribusi kelas)", score: 0 }
            ]),
            exp: "<strong>Assessment as Learning</strong> melibatkan siswa secara aktif sebagai penilai bagi karyanya sendiri (<em>self-assessment</em> atau <em>peer-assessment</em>) untuk merefleksikan pemahaman dan mengatur strategi belajarnya secara mandiri (metakognisi).",
            cat: "Pedagogik - Asesmen Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENGELOLAAN KELAS (EFEK RIAK / RIPPLE EFFECT):</strong><br>Saat siswa kelas VII sedang mengerjakan latihan mandiri, Pak Rudi menegur Dika dengan kalimat yang sangat keras dan mempermalukannya di depan kelas karena Dika meminjam penghapus temannya. Akibatnya, suasana kelas mendadak tegang, beberapa siswa lain yang tadinya fokus ikut ketakutan dan enggan bertanya ketika menemui kesulitan soal. Dampak meluasnya reaksi negatif perilaku guru terhadap seluruh anggota kelas menurut Kounin disebut...",
            ans: "Ripple effect (efek riak) negatif akibat teknik teguran (desist) yang kasar",
            opts: cleanAndValidateOptions([
                { text: "Ripple effect (efek riak) negatif akibat teknik teguran (desist) yang kasar", score: 1 },
                { text: "Withitness (kewaspadaan tinggi) yang berhasil mengendalikan seluruh kelas", score: 0 },
                { text: "Momentum (kecepatan alur mengajar) yang terjaga secara konsisten", score: 0 },
                { text: "Accountability (tanggung jawab individu) dalam menyelesaikan tugas mandiri", score: 0 },
                { text: "Smoothness (kelancaran transisi) antar kegiatan pembelajaran", score: 0 }
            ]),
            exp: "<strong>Ripple effect (efek riak)</strong> terjadi ketika tindakan korektif guru terhadap satu siswa memengaruhi sikap dan perilaku siswa lain di kelas. Teguran yang kasar dan mempermalukan menimbulkan kecemasan meluas dan merusak iklim psikologis kelas.",
            cat: "Pedagogik - Pengelolaan Kelas (Kounin)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS ANALISIS BUTIR SOAL (KORELASI & VALIDITAS):</strong><br>Perhatikan diagram pencar (<em>scatter plot</em>) hubungan antara skor butir soal nomor 12 (sumbu \\( X \\)) dengan skor total tes (sumbu \\( Y \\)) dari \\( 10 \\) siswa sampel uji coba berikut:<div style='margin: 12px 0; text-align: center;'><svg width='280' height='155' viewBox='0 0 280 155' xmlns='http://www.w3.org/2000/svg'><line x1='45' y1='125' x2='250' y2='125' stroke='#334155' stroke-width='2'/><line x1='45' y1='20' x2='45' y2='125' stroke='#334155' stroke-width='2'/><text x='145' y='145' font-size='9' font-weight='bold' text-anchor='middle' fill='#1E293B'>Skor Butir Soal No. 12 (X)</text><text x='18' y='75' font-size='9' font-weight='bold' text-anchor='middle' fill='#1E293B' transform='rotate(-90 18 75)'>Skor Total (Y)</text><circle cx='70' cy='35' r='4' fill='#DC2626'/><circle cx='85' cy='42' r='4' fill='#DC2626'/><circle cx='105' cy='55' r='4' fill='#DC2626'/><circle cx='130' cy='68' r='4' fill='#DC2626'/><circle cx='155' cy='80' r='4' fill='#DC2626'/><circle cx='180' cy='95' r='4' fill='#DC2626'/><circle cx='205' cy='108' r='4' fill='#DC2626'/><circle cx='225' cy='116' r='4' fill='#DC2626'/><line x1='65' y1='32' x2='230' y2='118' stroke='#DC2626' stroke-width='1.5' stroke-dasharray='4,3'/></svg></div>Berdasarkan pola sebaran titik pada diagram di atas, interpretasi yang paling akurat terhadap butir soal nomor 12 adalah...",
            ans: "Butir soal memiliki korelasi negatif (validitas negatif), artinya siswa dengan skor total tinggi justru mendapat skor rendah pada butir ini sehingga soal wajib dibuang atau diperiksa kunci jawabannya",
            opts: cleanAndValidateOptions([
                { text: "Butir soal memiliki korelasi negatif (validitas negatif), artinya siswa dengan skor total tinggi justru mendapat skor rendah pada butir ini sehingga soal wajib dibuang atau diperiksa kunci jawabannya", score: 1 },
                { text: "Butir soal memiliki validitas konstruksi yang sangat tinggi karena seluruh titik membentuk garis lurus sempurna", score: 0 },
                { text: "Butir soal memiliki reliabilitas konsistensi internal yang baik karena varians skor totalnya konstan", score: 0 },
                { text: "Butir soal termasuk kategori sukar namun mampu membedakan kelompok atas dan kelompok bawah secara positif", score: 0 },
                { text: "Butir soal tidak memerlukan revisi karena koefisien korelasinya mendekati angka nol", score: 0 }
            ]),
            exp: "Garis tren menurun dari kiri atas ke kanan bawah menunjukkan <strong>korelasi negatif (\\( r < 0 \\))</strong>. Ini menandakan siswa berkemampuan tinggi menjawab salah sementara siswa berkemampuan rendah menjawab benar (biasanya akibat kesalahan kunci jawaban atau kalimat soal yang ambigu).",
            cat: "Pedagogik - Analisis Butir Soal"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENILAIAN PORTOFOLIO:</strong><br>Sepanjang satu semester, Bu Nita meminta siswa kelas VII mengumpulkan seluruh draf tulisan puisi, catatan revisi dari teman sebaya, hingga versi puisi final yang telah dibacakan di kelas ke dalam sebuah map khusus. Pada akhir semester, Bu Nita menilai perkembangan proses kreatif menulis siswa berdasarkan kumpulan karya tersebut. Prinsip utama yang harus diperhatikan Bu Nita dalam melaksanakan penilaian portofolio ini adalah...",
            ans: "Adanya kriteria penilaian yang jelas sejak awal, keterlibatan siswa dalam menyeleksi karya terbaik, dan refleksi tertulis siswa atas perkembangan belajarnya",
            opts: cleanAndValidateOptions([
                { text: "Adanya kriteria penilaian yang jelas sejak awal, keterlibatan siswa dalam menyeleksi karya terbaik, dan refleksi tertulis siswa atas perkembangan belajarnya", score: 1 },
                { text: "Hanya menilai keindahan sampul map dan kerapian tulisan tangan tanpa memeriksa isi draf awal", score: 0 },
                { text: "Membandingkan ketebalan bundel portofolio antar siswa untuk menentukan nilai tertinggi di kelas", score: 0 },
                { text: "Menggunakan nilai rata-rata draf pertama sebagai nilai akhir tanpa memperhitungkan hasil revisi", score: 0 },
                { text: "Menyimpan seluruh karya siswa secara rahasia sehingga siswa tidak mengetahui perkembangan skornya", score: 0 }
            ]),
            exp: "Penilaian portofolio bukan sekadar kumpulan tugas, melainkan bukti perkembangan kompetensi yang melibatkan <strong>rubrik yang transparan</strong>, <strong>seleksi karya</strong>, dan <strong>refleksi diri siswa</strong> atas kemajuan yang telah dicapai dari waktu ke waktu.",
            cat: "Pedagogik - Asesmen Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS DISIPLIN POSITIF (PENGHARGAAN VS APRESIASI):</strong><br>Pak Yoga ingin menumbuhkan budaya literasi membaca buku non-pelajaran selama 15 menit sebelum jam pertama dimulai di kelas VIII. Berdasarkan kajian Alfie Kohn tentang bahaya sistem <em>reward</em> (hadiah eksternal) dalam disiplin positif, cara memberikan apresiasi yang paling mendukung motivasi intrinsik siswa adalah...",
            ans: "Memberikan pengakuan spesifik atas ketekunan siswa dan mengajak mereka berbagi wawasan menarik dari buku yang dibaca tanpa menjanjikan hadiah materi atau poin bonus",
            opts: cleanAndValidateOptions([
                { text: "Memberikan pengakuan spesifik atas ketekunan siswa dan mengajak mereka berbagi wawasan menarik dari buku yang dibaca tanpa menjanjikan hadiah materi atau poin bonus", score: 1 },
                { text: "Memberikan stiker bintang dan tambahan 5 poin nilai ulangan harian bagi siswa yang paling banyak membaca buku", score: 0 },
                { text: "Memajang papan peringkat bulanan berisi foto siswa dengan jumlah halaman bacaan terbanyak di dinding kelas", score: 0 },
                { text: "Menjanjikan pembebasan tugas pekerjaan rumah bagi kelompok yang menyelesaikan bacaan paling cepat", score: 0 },
                { text: "Memberikan hadiah alat tulis setiap hari Jumat kepada siswa yang tidak pernah absen membaca", score: 0 }
            ]),
            exp: "Menurut Alfie Kohn (<em>Punished by Rewards</em>), pemberian hadiah eksternal (stiker, poin, kompetisi peringkat) justru merusak motivasi intrinsik jangka panjang. Apresiasi yang sehat berfokus pada <strong>umpan balik bermakna</strong> dan pengalaman belajar itu sendiri.",
            cat: "Pedagogik - Disiplin Positif"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS REFLEKSI PROFESI (PENGEMBANGAN KEPROFESIAN BERKELANJUTAN):</strong><br>Setelah menganalisis hasil asesmen diagnostik awal tahun, Pak Hendri menyadari bahwa banyak siswa kelas VII mengalami hambatan belajar akibat rendahnya kemampuan literasi numerasi dasar, sementara ia belum terbiasa merancang pembelajaran berbasis numerasi lintas mata pelajaran. Langkah pengembangan profesional mandiri yang paling strategis dilakukan Pak Hendri adalah...",
            ans: "Mengikuti pelatihan mandiri di platform komunitas belajar, berkolaborasi dengan guru Matematika di MGMP sekolah untuk merancang modul terintegrasi, dan mengujicobakannya melalui refleksi siklus",
            opts: cleanAndValidateOptions([
                { text: "Mengikuti pelatihan mandiri di platform komunitas belajar, berkolaborasi dengan guru Matematika di MGMP sekolah untuk merancang modul terintegrasi, dan mengujicobakannya melalui refleksi siklus", score: 1 },
                { text: "Meminta guru Matematika mengambil alih sebagian jam pelajarannya untuk melatih berhitung dasar", score: 0 },
                { text: "Menurunkan standar soal ujian pada mata pelajarannya agar tidak memuat angka maupun grafik data", score: 0 },
                { text: "Menunggu penugasan diklat berjenjang dari Dinas Pendidikan Provinsi pada tahun anggaran berikutnya", score: 0 },
                { text: "Menyalahkan kualitas pembelajaran sekolah dasar asal siswa dalam rapat evaluasi dewan guru", score: 0 }
            ]),
            exp: "Refleksi profesi guru yang profesional ditunjukkan dengan mengidentifikasi kesenjangan kompetensi diri, aktif belajar melalui <strong>komunitas belajar (MGMP)</strong>, berkolaborasi lintas mapel, serta menerapkan inovasi secara reflektif.",
            cat: "Pedagogik - Refleksi Profesi Guru"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENGELOLAAN KELAS (KOUNIN):</strong><br>Saat membagi kelompok praktikum IPA di kelas VIII, Pak Bima memberikan instruksi berikut: <em>'Kelompok 1 silakan ambil tabung reaksi dulu. Setelah kelompok 1 duduk, kelompok 2 baru ambil pembakar bunsen. Nanti kalau semua sudah ambil alat, baru Bapak bagikan lembar kerja dan jelaskan cara menyalakannya.'</em> Prosedur berurutan yang membuat sebagian besar siswa menunggu lama tanpa aktivitas ini dikritik Kounin sebagai...",
            ans: "Fragmentation (pemecahan instruksi dan aktivitas secara berlebihan sehingga memperlambat aliran kelas)",
            opts: cleanAndValidateOptions([
                { text: "Fragmentation (pemecahan instruksi dan aktivitas secara berlebihan sehingga memperlambat aliran kelas)", score: 1 },
                { text: "Overlapping (tumpang tindih penanganan dua aktivitas belajar sekaligus)", score: 0 },
                { text: "Group alerting (menarik kesiapsiagaan seluruh anggota kelompok belajar)", score: 0 },
                { text: "Withitness (kepekaan guru memantau seluruh aktivitas siswa di kelas)", score: 0 },
                { text: "Accountability (tanggung jawab individu terhadap hasil kerja kelompok)", score: 0 }
            ]),
            exp: "<strong>Fragmentation</strong> terjadi ketika guru memecah suatu aktivitas yang seharusnya dapat dilakukan secara serentak dan efisien menjadi tahapan-tahapan kecil yang lamban, sehingga banyak siswa menganggur dan berpotensi membuat keributan.",
            cat: "Pedagogik - Pengelolaan Kelas (Kounin)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS KONVERSI DAN PENGOLAHAN NILAI RAPOR:</strong><br>Dalam Kurikulum Merdeka, Bu Santi memiliki data asesmen sumatif lingkup materi dan sumatif akhir semester untuk mata pelajaran Informatika kelas VIII. Salah seorang siswa memperoleh nilai sumatif lingkup materi masing-masing \\( 82, 86, 78, 90 \\) dan nilai sumatif akhir semester \\( 84 \\). Jika bobot nilai sumatif lingkup materi adalah \\( 60\\% \\) dan sumatif akhir semester adalah \\( 40\\% \\), nilai akhir rapor siswa tersebut adalah...",
            ans: "\\( 84 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 84 \\)", score: 1 },
                { text: "\\( 85 \\)", score: 0 },
                { text: "\\( 82 \\)", score: 0 },
                { text: "\\( 86 \\)", score: 0 },
                { text: "\\( 80 \\)", score: 0 }
            ]),
            exp: "Rerata sumatif lingkup materi: \\( \\bar{X}_{LM} = \\frac{82 + 86 + 78 + 90}{4} = \\frac{336}{4} = 84 \\). Nilai akhir rapor: \\( (0,60 \\times 84) + (0,40 \\times 84) = 50,4 + 33,6 = 84 \\).",
            cat: "Pedagogik - Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS VALIDITAS KONSTRUK:</strong><br>Seorang guru Bimbingan dan Konseling (BK) SMP mengadaptasi instrumen skala <em>academic self-efficacy</em> (efikasi diri akademik) untuk mengukur tingkat kepercayaan diri siswa kelas IX dalam menghadapi ujian. Agar instrumen tersebut memiliki <strong>validitas konstruk (construct validity)</strong> yang teruji secara psikometris, langkah yang harus dilakukan guru BK tersebut adalah...",
            ans: "Menjabarkan definisi konseptual dan dimensi teoretis efikasi diri menjadi indikator perilaku terukur, lalu mengujinya dengan analisis faktor",
            opts: cleanAndValidateOptions([
                { text: "Menjabarkan definisi konseptual dan dimensi teoretis efikasi diri menjadi indikator perilaku terukur, lalu mengujinya dengan analisis faktor", score: 1 },
                { text: "Mengujikan instrumen tersebut dua kali pada kelompok siswa yang sama dengan selang waktu dua minggu", score: 0 },
                { text: "Membandingkan skor angket siswa dengan nilai rata-rata rapor semester sebelumnya", score: 0 },
                { text: "Meminta wali kelas membaca seluruh butir pernyataan untuk memastikan tidak ada kesalahan ketik", score: 0 },
                { text: "Menghitung persentase siswa yang memilih jawaban 'Sangat Setuju' pada setiap butir pernyataan", score: 0 }
            ]),
            exp: "<strong>Validitas konstruk</strong> berkaitan dengan sejauh mana suatu instrumen benar-benar mengukur konsep psikologis/teoretis (konstruk) yang dimaksud, yang diawali dengan operasionalisasi teori menjadi dimensi/indikator dan diuji secara empiris melalui analisis faktor.",
            cat: "Pedagogik - Validitas & Reliabilitas"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS ASESMEN HOTS (HIGHER ORDER THINKING SKILLS):</strong><br>Perhatikan dua rumusan soal IPA kelas VIII berikut:<br><em>Soal 1:</em> 'Sebutkan tiga organ penyusun sistem ekskresi pada manusia beserta zat sisa yang dihasilkannya!'<br><em>Soal 2:</em> 'Seorang pasien mengalami pembengkakan pada kelopak mata dan kaki, serta hasil uji laboratorium urinenya menunjukkan adanya kandungan protein albumin. Analisislah bagian nefron ginjal yang mengalami gangguan beserta mekanisme fisiologis yang menyebabkan kondisi tersebut!'<br>Berdasarkan taksonomi Bloom revisi Anderson & Krathwohl, perbedaan level kognitif antara Soal 1 dan Soal 2 adalah...",
            ans: "Soal 1 mengukur level C1 (Mengingat), sedangkan Soal 2 mengukur level C4 (Menganalisis)",
            opts: cleanAndValidateOptions([
                { text: "Soal 1 mengukur level C1 (Mengingat), sedangkan Soal 2 mengukur level C4 (Menganalisis)", score: 1 },
                { text: "Soal 1 mengukur level C2 (Memahami), sedangkan Soal 2 mengukur level C3 (Mengaplikasikan)", score: 0 },
                { text: "Soal 1 mengukur level C3 (Mengaplikasikan), sedangkan Soal 2 mengukur level C5 (Mengevaluasi)", score: 0 },
                { text: "Soal 1 mengukur level C1 (Mengingat), sedangkan Soal 2 mengukur level C6 (Mencipta)", score: 0 },
                { text: "Soal 1 mengukur level C2 (Memahami), sedangkan Soal 2 mengukur level C4 (Menganalisis)", score: 0 }
            ]),
            exp: "Kata kerja 'sebutkan' menuntut penarikan kembali fakta dari memori (<strong>C1 - Mengingat</strong>). Sementara Soal 2 menyajikan stimulus kasus klinis dan menuntut siswa menguraikan hubungan antara gejala, hasil lab, dan kerusakan bagian nefron (<strong>C4 - Menganalisis</strong>).",
            cat: "Pedagogik - Asesmen Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS REFLEKSI PROFESI (PTK):</strong><br>Bu Rina melaksanakan PTK untuk meningkatkan keterampilan menulis teks prosedur siswa kelas VII melalui media video tutorial. Pada akhir Siklus I, ditemukan bahwa \\( 68\\% \\) siswa telah tuntas, namun banyak siswa yang hanya menyalin kalimat dari video tanpa menggunakan kalimat imperatif mereka sendiri. Pada tahap <strong>refleksi (reflecting)</strong> Siklus I, keputusan perbaikan yang paling tepat untuk dirancang pada Siklus II adalah...",
            ans: "Memodifikasi tindakan pada Siklus II dengan menayangkan video tanpa teks narasi (bisu) dan menyediakan kartu kata kerja imperatif agar siswa menyusun kalimat secara mandiri",
            opts: cleanAndValidateOptions([
                { text: "Memodifikasi tindakan pada Siklus II dengan menayangkan video tanpa teks narasi (bisu) dan menyediakan kartu kata kerja imperatif agar siswa menyusun kalimat secara mandiri", score: 1 },
                { text: "Mengganti variabel tindakan penelitian dari media video tutorial menjadi metode ceramah bervariasi", score: 0 },
                { text: "Menurunkan kriteria penilaian aspek kebahasaan pada rubrik agar persentase ketuntasan di Siklus II meningkat", score: 0 },
                { text: "Menghentikan penelitian pada Siklus I dan melaporkan bahwa video tutorial tidak efektif digunakan di kelas VII", score: 0 },
                { text: "Melarang siswa menonton video hingga selesai agar mereka terpaksa mengarang langkah-langkah sendiri", score: 0 }
            ]),
            exp: "Esensi refleksi PTK adalah menganalisis <strong>akar penyebab kelemahan tindakan pada Siklus I</strong> (siswa menyalin teks pada video) dan merancang <strong>perbaikan strategi tindakan pada Siklus II</strong> (menghilangkan teks video dan memberi <em>scaffolding</em> kartu kata kerja) tanpa mengganti fokus penelitian.",
            cat: "Pedagogik - Penelitian Tindakan Kelas"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENGELOLAAN KELAS (STIMULUS-BOUNDEDNESS):</strong><br>Saat sedang memandu diskusi kelas IX tentang dampak perubahan iklim, Pak Dodi melihat seorang petugas kebun sedang memangkas dahan pohon di luar jendela kelas. Pak Dodi menghentikan penjelasannya, berjalan ke jendela, dan berteriak mengomentari cara petugas kebun memotong dahan selama beberapa menit, sehingga fokus seluruh siswa buyar. Dalam kajian Jacob Kounin, kecenderungan guru yang mudah teralihkan perhatiannya oleh gangguan kecil di luar konteks pembelajaran disebut...",
            ans: "Stimulus-boundedness (keterikatan pada stimulus eksternal)",
            opts: cleanAndValidateOptions([
                { text: "Stimulus-boundedness (keterikatan pada stimulus eksternal)", score: 1 },
                { text: "Withitness (kewaspadaan tinggi terhadap kondisi lingkungan sekitar)", score: 0 },
                { text: "Overlapping (kemampuan menangani dua peristiwa secara bersamaan)", score: 0 },
                { text: "Group alerting (menjaga kesiapsiagaan perhatian kelompok belajar)", score: 0 },
                { text: "Momentum (kesinambungan kecepatan alur pembelajaran di kelas)", score: 0 }
            ]),
            exp: "<strong>Stimulus-boundedness</strong> adalah kelemahan manajemen kelancaran (<em>smoothness</em>) di mana guru terlalu reaktif terhadap rangsangan/kejadian sepele di luar pelajaran dan mengorbankan fokus utama kelas.",
            cat: "Pedagogik - Pengelolaan Kelas (Kounin)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS DISIPLIN POSITIF (SEGITIGA RESTITUSI):</strong><br>Fajar tertangkap menyontek catatan kecil saat ulangan harian IPS. Ketika dipanggil ke ruang guru, Fajar tampak sangat cemas, menunduk ketakutan, dan bergumam, <em>'Saya bodoh Pak, saya pasti tidak naik kelas.'</em> Langkah pertama yang paling tepat dilakukan guru berdasarkan tahap awal Segitiga Restitusi adalah...",
            ans: "Menstabilkan identitas (Stabilize the identity) dengan kalimat empatik seperti: 'Setiap orang pernah melakukan kesalahan, Bapak di sini bukan untuk mencari siapa yang salah, melainkan mencari solusi bersama'",
            opts: cleanAndValidateOptions([
                { text: "Menstabilkan identitas (Stabilize the identity) dengan kalimat empatik seperti: 'Setiap orang pernah melakukan kesalahan, Bapak di sini bukan untuk mencari siapa yang salah, melainkan mencari solusi bersama'", score: 1 },
                { text: "Langsung merobek lembar jawaban Fajar dan memberikan nilai nol sebagai konsekuensi mutlak kejujuran", score: 0 },
                { text: "Menanyakan keyakinan kelas apa yang dilanggar Fajar dan meminta Fajar berjanji tidak mengulanginya", score: 0 },
                { text: "Memanggil orang tua Fajar ke sekolah saat itu juga agar memberikan pengawasan belajar di rumah", score: 0 },
                { text: "Menasihati Fajar selama satu jam tentang bahaya perilaku tidak jujur bagi masa depannya", score: 0 }
            ]),
            exp: "Tahap dasar pada Segitiga Restitusi adalah <strong>Menstabilkan Identitas (Stabilize the Identity)</strong>. Tujuannya mengubah identitas anak dari 'orang gagal/bodoh' menjadi 'orang yang sedang belajar memperbaiki kesalahan' sehingga otak rasionalnya kembali terbuka.",
            cat: "Pedagogik - Disiplin Positif"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PROGRAM PENGAYAAN:</strong><br>Setelah dilaksanakan asesmen sumatif materi Persamaan Garis Lurus di kelas VIII, diketahui \\( 6 \\) siswa telah mencapai ketuntasan belajar jauh lebih cepat dan memperoleh nilai di atas \\( 92 \\), sementara siswa lainnya masih mengikuti remedial. Bentuk program pengayaan yang paling edukatif dan bermakna bagi ke-6 siswa tersebut adalah...",
            ans: "Memberikan proyek eksplorasi pemodelan grafik persamaan garis lurus untuk memecahkan masalah optimasi tarif transportasi daring di kehidupan nyata",
            opts: cleanAndValidateOptions([
                { text: "Memberikan proyek eksplorasi pemodelan grafik persamaan garis lurus untuk memecahkan masalah optimasi tarif transportasi daring di kehidupan nyata", score: 1 },
                { text: "Memberikan 50 soal latihan rutin tambahan dari buku paket dengan tingkat kesulitan yang sama agar mereka tetap sibuk", score: 0 },
                { text: "Meminta ke-6 siswa tersebut membantu guru mengoreksi dan merekap nilai ulangan teman-teman sekelasnya", score: 0 },
                { text: "Mengizinkan mereka beristirahat di perpustakaan atau kantin sekolah selama jam pelajaran remedial berlangsung", score: 0 },
                { text: "Mewajibkan mereka mempelajari materi bab semester depan secara mandiri untuk diujikan minggu depan", score: 0 }
            ]),
            exp: "Pembelajaran <strong>pengayaan (enrichment)</strong> dirancang untuk memperluas dan memperdalam kompetensi siswa berkecepatan belajar tinggi melalui pemecahan masalah kontekstual tingkat tinggi (HOTS), proyek investigasi, atau eksplorasi lintas konsep.",
            cat: "Pedagogik - Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS ANALISIS BUTIR SOAL (PROPORSI JAWABAN):</strong><br>Perhatikan tabel distribusi jawaban siswa pada suatu butir soal pilihan ganda yang dikerjakan oleh \\( 15 \\) siswa kelompok atas (\\( N_A = 15 \\)) dan \\( 15 \\) siswa kelompok bawah (\\( N_B = 15 \\)) dengan kunci jawaban <strong>B</strong>:<table style='width:100%; border-collapse:collapse; margin:10px 0; font-size:12px; text-align:center;' border='1'><tr style='background:#EEF2FF;'><th>Kelompok</th><th>Opsi A</th><th>Opsi B (Kunci)</th><th>Opsi C</th><th>Opsi D</th></tr><tr><td>Kelompok Atas (15)</td><td>1</td><td>12</td><td>1</td><td>1</td></tr><tr><td>Kelompok Bawah (15)</td><td>6</td><td>3</td><td>4</td><td>2</td></tr></table>Berdasarkan tabel di atas, pernyataan analisis yang paling tepat adalah...",
            ans: "Indeks kesukaran \\( P = 0,50 \\) (sedang), daya pembeda \\( D = 0,60 \\) (baik), dan seluruh pengecoh (A, C, D) berfungsi efektif",
            opts: cleanAndValidateOptions([
                { text: "Indeks kesukaran \\( P = 0,50 \\) (sedang), daya pembeda \\( D = 0,60 \\) (baik), dan seluruh pengecoh (A, C, D) berfungsi efektif", score: 1 },
                { text: "Indeks kesukaran \\( P = 0,60 \\) (sedang), daya pembeda \\( D = 0,50 \\) (baik), dan pengecoh D tidak berfungsi efektif", score: 0 },
                { text: "Indeks kesukaran \\( P = 0,40 \\) (sedang), daya pembeda \\( D = 0,80 \\) (sangat baik), dan pengecoh A harus direvisi", score: 0 },
                { text: "Indeks kesukaran \\( P = 0,50 \\) (sedang), daya pembeda \\( D = 0,30 \\) (cukup), dan seluruh pengecoh berfungsi efektif", score: 0 },
                { text: "Indeks kesukaran \\( P = 0,75 \\) (mudah), daya pembeda \\( D = 0,60 \\) (baik), dan pengecoh C tidak efektif", score: 0 }
            ]),
            exp: "Perhitungan: (1) \\( P = \\frac{12 + 3}{15 + 15} = \\frac{15}{30} = 0,50 \\) (sedang); (2) \\( D = \\frac{12}{15} - \\frac{3}{15} = 0,80 - 0,20 = 0,60 \\) (baik); (3) Efektivitas pengecoh minimal \\( 5\\% \\times 30 = 1,5 \\approx 2 \\) pemilih: Opsi A = \\( 7 \\), Opsi C = \\( 5 \\), Opsi D = \\( 3 \\) (semua \\( \\ge 2 \\) dan lebih banyak dipilih kelompok bawah), sehingga seluruh pengecoh efektif.",
            cat: "Pedagogik - Analisis Butir Soal"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENILAIAN SIKAP (OBSERVASI):</strong><br>Dalam pembelajaran PPKn kelas VII, Bu Lestari mengamati perilaku gotong royong dan toleransi siswa selama kerja kelompok. Untuk menghindari bias halo (<em>halo effect</em>) dan subjektivitas penilaian sikap, teknik pencatatan yang paling tepat digunakan Bu Lestari adalah...",
            ans: "Menggunakan jurnal anekdot (anecdotal record) untuk mencatat perilaku menonjol (positif maupun yang perlu pembinaan) disertai konteks waktu dan kejadian secara objektif",
            opts: cleanAndValidateOptions([
                { text: "Menggunakan jurnal anekdot (anecdotal record) untuk mencatat perilaku menonjol (positif maupun yang perlu pembinaan) disertai konteks waktu dan kejadian secara objektif", score: 1 },
                { text: "Memberikan skor sikap berbanding lurus dengan nilai tes pengetahuan siswa pada akhir semester", score: 0 },
                { text: "Mengisi lembar observasi sikap seluruh siswa pada akhir semester berdasarkan ingatan umum guru", score: 0 },
                { text: "Memberikan nilai sikap 'Sangat Baik' secara seragam kepada semua siswa yang tidak pernah absen", score: 0 },
                { text: "Mengurangi nilai ulangan harian siswa apabila tercatat berbicara saat teman kelompoknya presentasi", score: 0 }
            ]),
            exp: "Penilaian sikap dilakukan secara berkesinambungan melalui observasi perilaku alami siswa dan dicatat dalam <strong>jurnal anekdot</strong> yang memuat fakta peristiwa spesifik (bukan interpretasi subjektif atau dipengaruhi prestasi akademik/<em>halo effect</em>).",
            cat: "Pedagogik - Asesmen Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS REFLEKSI PROFESI (SUPERIVISI AKADEMIK):</strong><br>Kepala sekolah melakukan supervisi klinis di kelas VIII saat Pak Wawan mengajar IPS. Pada tahap pertemuan balikan pasca-observasi, Pak Wawan mengakui bahwa ia kesulitan mengelola waktu sehingga kegiatan penutup dan refleksi siswa sering terlewatkan. Rencana tindak lanjut kolaboratif yang paling tepat disepakati oleh Pak Wawan adalah...",
            ans: "Menyusun alokasi waktu rinci per sintaks pada modul ajar, menggunakan pengatur waktu (timer) saat diskusi kelompok, dan menyisihkan 10 menit terakhir khusus untuk refleksi siswa",
            opts: cleanAndValidateOptions([
                { text: "Menyusun alokasi waktu rinci per sintaks pada modul ajar, menggunakan pengatur waktu (timer) saat diskusi kelompok, dan menyisihkan 10 menit terakhir khusus untuk refleksi siswa", score: 1 },
                { text: "Menghilangkan kegiatan apersepsi di awal pelajaran agar waktu kegiatan inti menjadi lebih panjang", score: 0 },
                { text: "Mengganti diskusi kelompok dengan metode ceramah penuh karena diskusi selalu memakan waktu lama", score: 0 },
                { text: "Menugaskan siswa menuliskan refleksi pembelajaran di rumah sebagai pekerjaan rumah tambahan", score: 0 },
                { text: "Meminta wakil kepala sekolah bidang kurikulum menambah alokasi jam pelajaran IPS di kelas tersebut", score: 0 }
            ]),
            exp: "Dalam supervisi klinis, pertemuan balikan menghasilkan <strong>rencana perbaikan konkret yang dapat diterapkan guru</strong> (manajemen waktu berbasis <em>timer</em> dan alokasi sintaks yang disiplin) tanpa mengorbankan esensi pembelajaran aktif maupun kegiatan refleksi penutup.",
            cat: "Pedagogik - Refleksi Profesi Guru"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS RELIABILITAS TES OBJEKTIF (KR-20):</strong><br>Sebuah instrumen tes diagnostik Bahasa Inggris yang terdiri dari \\( 25 \\) butir soal pilihan ganda (skor \\( 1 \\) untuk benar dan \\( 0 \\) untuk salah) diujicobakan kepada sekelompok siswa SMP. Hasil analisis menunjukkan jumlah perkalian proporsi jawaban benar dan salah seluruh butir soal adalah \\( \\sum pq = 4,5 \\), sedangkan varians skor total tes adalah \\( S_t^2 = 18 \\). Menggunakan rumus Kuder-Richardson 20 (\\( r_{11} = \\left(\\frac{k}{k - 1}\\right)\\left(\\frac{S_t^2 - \\sum pq}{S_t^2}\\right) \\)), nilai reliabilitas instrumen tersebut adalah...",
            ans: "\\( r_{11} = 0,781 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( r_{11} = 0,781 \\)", score: 1 },
                { text: "\\( r_{11} = 0,750 \\)", score: 0 },
                { text: "\\( r_{11} = 0,812 \\)", score: 0 },
                { text: "\\( r_{11} = 0,625 \\)", score: 0 },
                { text: "\\( r_{11} = 0,875 \\)", score: 0 }
            ]),
            exp: "Substitusi ke rumus KR-20 dengan \\( k = 25 \\): \\( r_{11} = \\left(\\frac{25}{25 - 1}\\right)\\left(\\frac{18 - 4,5}{18}\\right) = \\left(\\frac{25}{24}\\right)\\left(\\frac{13,5}{18}\\right) = \\frac{25}{24} \\times 0,75 = 0,78125 \\approx 0,781 \\).",
            cat: "Pedagogik - Validitas & Reliabilitas"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENGELOLAAN KELAS (KOUNIN):</strong><br>Dalam pembelajaran Seni Budaya di kelas VII, Bu Nadia telah menuntaskan sesi demonstrasi teknik arsir pensil. Namun, ia terus menambahkan catatan-catatan kecil tentang cara meraut pensil selama 10 menit setelah siswa sebenarnya sudah siap menggambar. Kounin menyebut perilaku guru yang mengulur waktu pada detail perilaku yang tidak esensial sehingga menghambat transisi ke kegiatan praktik siswa sebagai...",
            ans: "Actone overdwelling (bertele-tele pada perilaku/prosedur teknis kecil)",
            opts: cleanAndValidateOptions([
                { text: "Actone overdwelling (bertele-tele pada perilaku/prosedur teknis kecil)", score: 1 },
                { text: "Withitness (kewaspadaan tinggi terhadap potensi kesalahan siswa)", score: 0 },
                { text: "Overlapping (penanganan dua kegiatan kelas secara bersamaan)", score: 0 },
                { text: "Group alerting (membangkitkan fokus seluruh siswa sebelum praktik)", score: 0 },
                { text: "Ripple effect (efek berantai dari instruksi guru kepada siswa)", score: 0 }
            ]),
            exp: "Kounin membagi <em>overdwelling</em> menjadi dua: <em>content overdwelling</em> (bertele-tele pada materi) dan <strong>actone overdwelling</strong> (terlalu lama membahas perilaku fisik/alat bantu teknis secara berlebihan) yang sama-sama merusak momentum belajar.",
            cat: "Pedagogik - Pengelolaan Kelas (Kounin)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS DISIPLIN POSITIF (POSISI MANAJER):</strong><br>Sari tidak membawa buku tugas Matematika untuk ketiga kalinya. Sebagai guru yang menerapkan posisi kontrol <strong>Manajer (Manager)</strong> dalam disiplin positif, respons verbal yang paling tepat diucapkan guru kepada Sari adalah...",
            ans: "'Sari, kita sudah menyepakati keyakinan kelas tentang tanggung jawab. Menurutmu, apa dampak jika tugas tidak dibawa dan langkah apa yang bisa kamu lakukan sekarang agar tetap bisa mengikuti pembelajaran hari ini?'",
            opts: cleanAndValidateOptions([
                { text: "'Sari, kita sudah menyepakati keyakinan kelas tentang tanggung jawab. Menurutmu, apa dampak jika tugas tidak dibawa dan langkah apa yang bisa kamu lakukan sekarang agar tetap bisa mengikuti pembelajaran hari ini?'", score: 1 },
                { text: "'Sari, kamu sudah tiga kali lupa membawa buku tugas. Sesuai aturan tertulis kelas, kamu harus mengerjakan tugas di luar kelas sambil berdiri'", score: 0 },
                { text: "'Aduh Sari, tolong kali ini saja kamu jangan lupa lagi ya, demi Bapak supaya Bapak tidak ditegur kepala sekolah'", score: 0 },
                { text: "'Karena kamu tidak membawa buku tugas, nilai tugasmu minggu ini langsung Bapak potong lima puluh persen'", score: 0 },
                { text: "'Ya sudah tidak apa-apa, duduk saja dan pinjam buku temanmu dulu, nanti Bapak yang akan memakluminya'", score: 0 }
            ]),
            exp: "Posisi kontrol <strong>Manajer</strong> memposisikan guru sebagai fasilitator yang membimbing murid mempertanggungjawabkan perilakunya berdasarkan keyakinan kelas dan mendukung murid menemukan solusi atas masalahnya sendiri.",
            cat: "Pedagogik - Disiplin Positif"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS ASESMEN AWAL (DIAGNOSTIK NON-KOGNITIF):</strong><br>Pada minggu pertama masuk sekolah, wali kelas VII menyebarkan instrumen pemetaan profil belajar siswa yang memuat pertanyaan tentang minat hobi, kondisi dukungan belajar di rumah, serta preferensi cara memahami informasi baru. Data hasil asesmen diagnostik non-kognitif tersebut paling tepat dimanfaatkan oleh guru mata pelajaran untuk...",
            ans: "Merancang diferensiasi proses dan lingkungan belajar yang responsif terhadap kebutuhan serta minat peserta didik",
            opts: cleanAndValidateOptions([
                { text: "Merancang diferensiasi proses dan lingkungan belajar yang responsif terhadap kebutuhan serta minat peserta didik", score: 1 },
                { text: "Menentukan pengelompokan kelas unggulan dan kelas reguler berdasarkan latar belakang ekonomi keluarga", score: 0 },
                { text: "Menetapkan batas minimal ketuntasan belajar (KKTP) yang berbeda-beda berdasarkan hobi setiap siswa", score: 0 },
                { text: "Menyusun peringkat prestasi akademik awal siswa sebelum kegiatan pembelajaran semester dimulai", score: 0 },
                { text: "Menggantikan asesmen formatif kognitif selama proses pembelajaran berlangsung di kelas", score: 0 }
            ]),
            exp: "Asesmen diagnostik non-kognitif bertujuan memahami kesejahteraan psikologis, sosial-emosional, dan profil belajar murid agar guru dapat merancang <strong>pembelajaran berdiferensiasi</strong> yang inklusif dan relevan.",
            cat: "Pedagogik - Asesmen Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS REFLEKSI PROFESI (PTK - SIKLUS & KOLABORASI):</strong><br>Pak Eko ingin meneliti penerapan model <em>Discovery Learning</em> untuk meningkatkan kemampuan berpikir kritis siswa kelas VIII-A pada mata pelajaran IPA. Dalam kaidah metodologi Penelitian Tindakan Kelas (PTK), alasan utama mengapa Pak Eko disarankan melibatkan rekan guru sejawat sebagai <strong>kolaborator (observer)</strong> selama pelaksanaan siklus adalah...",
            ans: "Mengurangi subjektivitas pengamatan guru peneliti sehingga proses pembelajaran dan respons siswa terekam secara objektif dan akurat",
            opts: cleanAndValidateOptions([
                { text: "Mengurangi subjektivitas pengamatan guru peneliti sehingga proses pembelajaran dan respons siswa terekam secara objektif dan akurat", score: 1 },
                { text: "Memenuhi syarat administratif jumlah penulis agar laporan PTK dapat diajukan untuk kenaikan pangkat", score: 0 },
                { text: "Menggantikan peran guru peneliti mengajar di kelas apabila guru peneliti berhalangan hadir", score: 0 },
                { text: "Menilai secara rahasia kinerja mengajar guru peneliti untuk dilaporkan kepada pengawas sekolah", score: 0 },
                { text: "Membantu mengoreksi seluruh lembar jawaban tes hasil belajar siswa pada setiap akhir siklus", score: 0 }
            ]),
            exp: "Guru yang bertindak sekaligus sebagai pengajar dan pengamat cenderung kesulitan merekam seluruh dinamika kelas secara objektif. Kehadiran <strong>kolaborator</strong> menjamin objektivitas observasi proses tindakan serta memperkaya sudut pandang saat tahap refleksi.",
            cat: "Pedagogik - Penelitian Tindakan Kelas"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS RUBRIK PENILAIAN URAIAN:</strong><br>Pak Hendra menyusun soal uraian pemecahan masalah Matematika yang menuntut siswa melalui \\( 4 \\) tahapan penyelesaian sistematis: (1) menuliskan informasi yang diketahui dan ditanyakan, (2) menyusun model persamaan, (3) melakukan operasi perhitungan, dan (4) menuliskan simpulan jawaban. Jenis rubrik yang paling tepat digunakan Pak Hendra agar dapat memberikan umpan balik rinci pada setiap tahapan adalah...",
            ans: "Rubrik analitik (Analytic rubric) yang membagi kriteria penilaian ke dalam empat dimensi tahapan penyelesaian dengan deskriptor skor bertingkat",
            opts: cleanAndValidateOptions([
                { text: "Rubrik analitik (Analytic rubric) yang membagi kriteria penilaian ke dalam empat dimensi tahapan penyelesaian dengan deskriptor skor bertingkat", score: 1 },
                { text: "Rubrik holistik (Holistic rubric) yang memberikan satu skor tunggal berdasarkan kesan keseluruhan jawaban", score: 0 },
                { text: "Daftar cek (Checklist) biner 'Ya/Tidak' tanpa mempertimbangkan tingkat ketepatan proses perhitungan", score: 0 },
                { text: "Skala penilaian numerik global tanpa deskripsi indikator kinerja pada setiap tingkatan angka", score: 0 },
                { text: "Kunci jawaban tertutup yang hanya memberikan skor penuh jika hasil akhir tepat dan nol jika salah", score: 0 }
            ]),
            exp: "<strong>Rubrik analitik</strong> menilai setiap komponen/tahapan kriteria secara terpisah, sehingga guru dapat mengidentifikasi secara spesifik di tahap mana siswa mengalami kesulitan dan memberikan umpan balik yang terarah.",
            cat: "Pedagogik - Asesmen Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENGELOLAAN KELAS (KOUNIN):</strong><br>Perhatikan ilustrasi tata letak tempat duduk dan posisi guru saat memantau kerja kelompok di kelas VII berikut:<div style='margin: 12px 0; text-align: center;'><svg width='310' height='145' viewBox='0 0 310 145' xmlns='http://www.w3.org/2000/svg'><rect x='15' y='15' width='280' height='115' rx='8' fill='#F8FAFC' stroke='#64748B' stroke-width='2'/><rect x='30' y='30' width='50' height='30' rx='4' fill='#CBD5E1'/><text x='55' y='49' font-size='8' font-weight='bold' text-anchor='middle' fill='#1E293B'>Kel. 1</text><rect x='130' y='30' width='50' height='30' rx='4' fill='#CBD5E1'/><text x='155' y='49' font-size='8' font-weight='bold' text-anchor='middle' fill='#1E293B'>Kel. 2</text><rect x='230' y='30' width='50' height='30' rx='4' fill='#CBD5E1'/><text x='255' y='49' font-size='8' font-weight='bold' text-anchor='middle' fill='#1E293B'>Kel. 3</text><rect x='30' y='85' width='50' height='30' rx='4' fill='#CBD5E1'/><text x='55' y='104' font-size='8' font-weight='bold' text-anchor='middle' fill='#1E293B'>Kel. 4</text><rect x='230' y='85' width='50' height='30' rx='4' fill='#CBD5E1'/><text x='255' y='104' font-size='8' font-weight='bold' text-anchor='middle' fill='#1E293B'>Kel. 5</text><circle cx='145' cy='98' r='12' fill='#4F46E5'/><text x='145' y='101' font-size='8' font-weight='bold' text-anchor='middle' fill='#FFFFFF'>Guru</text><path d='M 145 86 L 65 55 M 145 86 L 155 62 M 145 86 L 235 55' stroke='#4F46E5' stroke-width='1.5' stroke-dasharray='3,2'/></svg></div>Saat membimbing Kelompok 4 di bagian belakang, guru duduk menghadap ke arah depan kelas sehingga seluruh kelompok lainnya tetap berada dalam jangkauan pandangan matanya. Strategi penempatan posisi tubuh guru untuk mempertahankan <em>withitness</em> ini dikenal dengan istilah...",
            ans: "Menjaga garis pandang terbuka (Line of sight) agar tidak membelakangi sebagian besar siswa di kelas",
            opts: cleanAndValidateOptions([
                { text: "Menjaga garis pandang terbuka (Line of sight) agar tidak membelakangi sebagian besar siswa di kelas", score: 1 },
                { text: "Melakukan stimulasi terikat (Stimulus-boundedness) terhadap aktivitas kelompok terdekat", score: 0 },
                { text: "Menerapkan pemecahan tugas (Fragmentation) untuk membatasi interaksi antar kelompok", score: 0 },
                { text: "Melakukan penundaan aktivitas (Dangle) selama proses pembimbingan kelompok kecil", score: 0 },
                { text: "Menerapkan kejenuhan terstruktur (Satiation) melalui pengawasan jarak dekat", score: 0 }
            ]),
            exp: "Untuk mempertahankan <strong>withitness</strong> ('memiliki mata di belakang kepala'), guru harus memosisikan tubuhnya sedemikian rupa sehingga seluruh sudut kelas tetap terlihat (<em>clear line of sight</em>) dan tidak membelakangi mayoritas siswa saat membimbing satu kelompok.",
            cat: "Pedagogik - Pengelolaan Kelas (Kounin)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS VALIDITAS & RELIABILITAS (HUBUNGAN KEDUANYA):</strong><br>Dalam pengembangan instrumen tes hasil belajar di sekolah, seorang guru mendapati bahwa perangkat soal ujian yang disusunnya memiliki koefisien reliabilitas tinggi (\\( r_{11} = 0,88 \\)), namun setelah dianalisis ternyata sebagian besar butir soal hanya mengukur hafalan definisi padahal tujuan pembelajaran menuntut kemampuan pemecahan masalah. Pernyataan teoretis yang paling tepat menjelaskan fenomena hubungan validitas dan reliabilitas tersebut adalah...",
            ans: "Instrumen yang reliabel (konsisten) belum tentu valid apabila tidak mengukur konstruk atau tujuan pembelajaran yang seharusnya diukur, sedangkan instrumen yang valid pasti reliabel",
            opts: cleanAndValidateOptions([
                { text: "Instrumen yang reliabel (konsisten) belum tentu valid apabila tidak mengukur konstruk atau tujuan pembelajaran yang seharusnya diukur, sedangkan instrumen yang valid pasti reliabel", score: 1 },
                { text: "Instrumen yang memiliki koefisien reliabilitas tinggi secara otomatis memiliki validitas isi dan validitas konstruk yang tinggi", score: 0 },
                { text: "Validitas dan reliabilitas merupakan dua sifat psikometris yang saling bertolak belakang sehingga tidak dapat dicapai bersamaan", score: 0 },
                { text: "Instrumen yang tidak reliabel tetap dapat dinyatakan valid asalkan disusun berdasarkan kisi-kisi kurikulum yang berlaku", score: 0 },
                { text: "Rendahnya validitas isi dapat diperbaiki dengan menambah jumlah butir soal serupa agar koefisien reliabilitas meningkat", score: 0 }
            ]),
            exp: "Dalam teori pengukuran pendidikan, <strong>reliabilitas merupakan syarat perlu (necessary condition), tetapi bukan syarat cukup (sufficient condition) bagi validitas</strong>. Suatu tes bisa konsisten mengukur hal yang salah (reliabel tapi tidak valid), namun tes yang valid pasti reliabel.",
            cat: "Pedagogik - Validitas & Reliabilitas"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS EVALUASI KETERCAPAIAN TUJUAN PEMBELAJARAN (KKTP):</strong><br>Dalam menyusun Kriteria Ketercapaian Tujuan Pembelajaran (KKTP) pada Kurikulum Merdeka untuk mata pelajaran Bahasa Indonesia kelas VII, Bu Rara tidak lagi menggunakan satu angka batas KKM tunggal yang kaku, melainkan menggunakan <strong>pendekatan interval nilai</strong> yang diolah dari rubrik. Jika interval \\( 0\\%\\text{--}40\\% \\) bermakna belum mencapai ketuntasan (remedial di seluruh bagian) dan \\( 41\\%\\text{--}65\\% \\) bermakna belum mencapai ketuntasan (remedial di bagian yang diperlukan), maka tindakan pedagogis yang paling tepat bagi siswa yang memperoleh skor \\( 58\\% \\) adalah...",
            ans: "Memberikan pembelajaran remedial terfokus hanya pada indikator tujuan pembelajaran yang belum dikuasai berdasarkan hasil analisis rubrik",
            opts: cleanAndValidateOptions([
                { text: "Memberikan pembelajaran remedial terfokus hanya pada indikator tujuan pembelajaran yang belum dikuasai berdasarkan hasil analisis rubrik", score: 1 },
                { text: "Mewajibkan siswa tersebut mengulang seluruh rangkaian pembelajaran dan mengerjakan ulang semua soal dari awal", score: 0 },
                { text: "Menyatakan siswa tersebut sudah tuntas bersyarat sehingga dapat langsung mengikuti program pengayaan", score: 0 },
                { text: "Menambahkan poin tugas kehadiran sebesar 10% agar skor siswa melampaui batas interval ketuntasan", score: 0 },
                { text: "Menunda pelaporan hasil belajar siswa hingga akhir tahun ajaran agar dapat diakumulasikan dengan semester genap", score: 0 }
            ]),
            exp: "Keunggulan pendekatan interval nilai pada KKTP adalah memberikan intervensi pembelajaran yang presisi. Pada interval \\( 41\\%\\text{--}65\\% \\), siswa sudah menguasai sebagian kompetensi sehingga remedial cukup difokuskan pada <strong>bagian/indikator spesifik yang belum tuntas</strong>.",
            cat: "Pedagogik - Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS DISIPLIN POSITIF (KESADARAN INTRINSIK VS KEPATUHAN EKSTERNAL):</strong><br>Di SMP Harapan Bangsa, siswa selalu membuang sampah pada tempatnya ketika guru piket berpatroli di koridor sekolah. Namun, begitu guru piket masuk ke ruang rapat, sampah plastik kembali berserakan di selasar kelas. Berdasarkan prinsip disiplin positif Diane Gossen, kondisi perilaku siswa tersebut menunjukkan bahwa...",
            ans: "Perilaku siswa masih dikendalikan oleh motivasi eksternal (menghindari ketidaknyamanan/hukuman atau mencari pujian), belum terinternalisasi sebagai nilai kebajikan diri",
            opts: cleanAndValidateOptions([
                { text: "Perilaku siswa masih dikendalikan oleh motivasi eksternal (menghindari ketidaknyamanan/hukuman atau mencari pujian), belum terinternalisasi sebagai nilai kebajikan diri", score: 1 },
                { text: "Jumlah tempat sampah di koridor sekolah belum mencukupi rasio jumlah seluruh siswa", score: 0 },
                { text: "Jadwal patroli guru piket perlu diperketat dengan pemasangan kamera pengawas di setiap sudut koridor", score: 0 },
                { text: "Sanksi denda kebersihan bagi pelanggar ketertiban sekolah belum disosialisasikan secara tertulis", score: 0 },
                { text: "Siswa tingkat SMP secara psikologis memang belum mampu bertanggung jawab tanpa pengawasan langsung", score: 0 }
            ]),
            exp: "Disiplin sejati (<em>self-discipline</em>) terjadi ketika seseorang melakukan kebajikan atas dasar <strong>motivasi intrinsik</strong> (ingin menjadi orang seperti apa dan menghargai nilai kebajikan), bukan karena diawasi figur otoritas atau takut dihukum.",
            cat: "Pedagogik - Disiplin Positif"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS REFLEKSI PROFESI (DISSEMINASI HASIL PTK):</strong><br>Setelah berhasil menyelesaikan Penelitian Tindakan Kelas (PTK) dua siklus yang terbukti meningkatkan keterampilan kolaborasi dan hasil belajar IPS siswa kelas VIII melalui metode <em>Jigsaw</em> berbantuan peta konsep digital, Pak Galih ingin menyebarluaskan praktik baik tersebut agar berdampak bagi rekan sejawat. Forum ilmiah yang paling sesuai dan relevan untuk mendiseminasikan hasil PTK tersebut adalah...",
            ans: "Seminar hasil penelitian di forum Musyawarah Guru Mata Pelajaran (MGMP) tingkat kabupaten/kota dan publikasi artikel pada jurnal ilmiah pendidikan",
            opts: cleanAndValidateOptions([
                { text: "Seminar hasil penelitian di forum Musyawarah Guru Mata Pelajaran (MGMP) tingkat kabupaten/kota dan publikasi artikel pada jurnal ilmiah pendidikan", score: 1 },
                { text: "Rapat komite sekolah dan pertemuan orang tua murid saat pembagian rapor akhir semester", score: 0 },
                { text: "Upacara bendera hari Senin di hadapan seluruh peserta didik sebagai motivasi belajar", score: 0 },
                { text: "Forum diskusi informal di kantin sekolah tanpa menyertakan bukti data maupun perangkat pembelajaran", score: 0 },
                { text: "Pengumuman papan informasi tata usaha sekolah sebagai syarat pencairan tunjangan profesi", score: 0 }
            ]),
            exp: "Diseminasi hasil PTK bertujuan berbagi solusi pedagogis berbasis bukti empiris kepada komunitas profesi pendidik, sehingga forum yang tepat adalah <strong>seminar di MGMP/komunitas belajar</strong> serta <strong>publikasi artikel jurnal pendidikan</strong>.",
            cat: "Pedagogik - Refleksi Profesi Guru"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS ANALISIS BUTIR SOAL (TINGKAT KESUKARAN URAIAN):</strong><br>Seorang guru PPKn mengujikan \\( 1 \\) butir soal uraian dengan skor maksimum \\( 10 \\) kepada \\( 30 \\) siswa kelas IX. Total jumlah skor yang diperoleh seluruh \\( 30 \\) siswa pada butir soal tersebut adalah \\( 210 \\). Menggunakan rumus indeks kesukaran soal uraian \\( P = \\frac{\\text{Mean}}{\\text{Skor Maksimum}} \\), nilai indeks kesukaran dan kategori butir soal uraian tersebut adalah...",
            ans: "\\( P = 0,70 \\) (Kategori Sedang)",
            opts: cleanAndValidateOptions([
                { text: "\\( P = 0,70 \\) (Kategori Sedang)", score: 1 },
                { text: "\\( P = 0,75 \\) (Kategori Mudah)", score: 0 },
                { text: "\\( P = 0,30 \\) (Kategori Sukar)", score: 0 },
                { text: "\\( P = 0,85 \\) (Kategori Sangat Mudah)", score: 0 },
                { text: "\\( P = 0,50 \\) (Kategori Sedang)", score: 0 }
            ]),
            exp: "Langkah pertama menghitung rerata skor siswa: \\( \\text{Mean} = \\frac{210}{30} = 7,0 \\). Selanjutnya menghitung tingkat kesukaran: \\( P = \\frac{7,0}{10} = 0,70 \\). Berdasarkan kriteria \\( 0,31 \\le P \\le 0,70 \\), butir soal uraian ini berada pada batas atas kategori <strong>sedang</strong>.",
            cat: "Pedagogik - Analisis Butir Soal"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENGELOLAAN KELAS (KOUNIN - PENANGANAN PERILAKU):</strong><br>Ketika menjelaskan materi seni rupa, Bu Indah melihat Roni memainkan penggaris besi hingga menimbulkan bunyi berisik. Bu Indah menghentikan pembicaraan sejenak, menatap Roni dengan tenang, dan menyebutkan secara jelas perilaku yang perlu dihentikan beserta perilaku yang diharapkan: <em>'Roni, letakkan penggarismu di atas meja dan perhatikan kembali sketsa perspektif di papan tulis.'</em> Menurut Kounin, kualitas teguran (<em>desist</em>) efektif yang ditunjukkan Bu Indah mencakup unsur...",
            ans: "Clarity (kejelasan perilaku yang dikoreksi dan diharapkan) serta Firmness (ketegasan yang tenang tanpa kemarahan emosional)",
            opts: cleanAndValidateOptions([
                { text: "Clarity (kejelasan perilaku yang dikoreksi dan diharapkan) serta Firmness (ketegasan yang tenang tanpa kemarahan emosional)", score: 1 },
                { text: "Roughness (ketegasan keras disertai ancaman sanksi agar menimbulkan efek jera)", score: 0 },
                { text: "Flip-flopping (mengalihkan topik pembelajaran ke tata tertib penggunaan alat tulis)", score: 0 },
                { text: "Overdwelling (memberikan nasihat panjang lebar tentang pentingnya menghormati guru)", score: 0 },
                { text: "Fragmentation (meminta seluruh siswa menyimpan penggaris mereka secara bergiliran)", score: 0 }
            ]),
            exp: "Kounin menemukan bahwa teguran (<em>desist</em>) yang efektif bukanlah teguran yang kasar (<em>roughness</em>), melainkan teguran yang memiliki <strong>clarity</strong> (jelas menyebut nama dan perilaku pengganti) dan <strong>firmness</strong> (tegas, konsisten, dan terkendali secara emosional).",
            cat: "Pedagogik - Pengelolaan Kelas (Kounin)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS ASESMEN PROYEK (PJBL):</strong><br>Dalam pembelajaran IPA terpadu berbasis proyek (<em>Project-Based Learning</em>) bertema <em>'Alat Penjernih Air Sederhana'</em> di kelas VII, siswa bekerja dalam kelompok selama tiga minggu. Agar tidak terjadi fenomena <em>free-rider</em> (siswa yang menumpang nama tanpa berkontribusi) dan nilai tetap mencerminkan capaian kompetensi individu, strategi penilaian yang paling tepat diterapkan guru adalah...",
            ans: "Mengombinasikan penilaian produk kelompok dengan logbook aktivitas harian individu, penilaian antarteman (peer assessment), dan tes lisan/wawancara singkat per anggota kelompok",
            opts: cleanAndValidateOptions([
                { text: "Mengombinasikan penilaian produk kelompok dengan logbook aktivitas harian individu, penilaian antarteman (peer assessment), dan tes lisan/wawancara singkat per anggota kelompok", score: 1 },
                { text: "Memberikan satu nilai kelompok yang sama persis kepada seluruh anggota berdasarkan kejernihan air yang dihasilkan alat", score: 0 },
                { text: "Menyerahkan sepenuhnya pembagian skor akhir proyek kepada ketua masing-masing kelompok berdasarkan kesepakatan mereka", score: 0 },
                { text: "Hanya menilai laporan tertulis proyek karena laporan tersebut diketik dan dijilid secara rapi", score: 0 },
                { text: "Menghilangkan penilaian proses dan hanya mengadakan tes tertulis pilihan ganda setelah proyek selesai", score: 0 }
            ]),
            exp: "Penilaian proyek kolaboratif yang adil memadukan <strong>akuntabilitas kelompok dan individu</strong> melalui jurnal kerja individu (<em>logbook</em>), penilaian sejawat, serta verifikasi pemahaman konsep melalui tanya jawab singkat saat presentasi.",
            cat: "Pedagogik - Asesmen Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS REFLEKSI PROFESI (ANALISIS KESALAHAN SISWA):</strong><br>Saat mengoreksi hasil ulangan harian materi Operasi Bilangan Bulat di kelas VII, Bu Maya menemukan pola kesalahan sistematis pada \\( 18 \\) siswa: mereka menjawab \\( -5 - (-3) = -8 \\) dan \\( -7 - (-2) = -9 \\). Berdasarkan analisis kesalahan diagnostik tersebut, miskonsepsi konsep yang dialami oleh ke-18 siswa dan tindak lanjut refleksi pembelajaran yang paling tepat adalah...",
            ans: "Siswa menyamaratakan aturan penjumlahan dua bilangan negatif pada operasi pengurangan bilangan negatif; guru perlu melakukan pembelajaran remedial menggunakan media garis bilangan atau koin muatan positif-negatif",
            opts: cleanAndValidateOptions([
                { text: "Siswa menyamaratakan aturan penjumlahan dua bilangan negatif pada operasi pengurangan bilangan negatif; guru perlu melakukan pembelajaran remedial menggunakan media garis bilangan atau koin muatan positif-negatif", score: 1 },
                { text: "Siswa kurang teliti dalam membaca tanda kurung soal; guru cukup mengingatkan siswa agar lebih berhati-hati saat ujian berikutnya", score: 0 },
                { text: "Siswa belum hafal tabel perkalian dasar; guru wajib memberikan latihan mencongak setiap pagi sebelum pelajaran dimulai", score: 0 },
                { text: "Butir soal terlalu abstrak untuk tingkat SMP; guru sebaiknya menghapus soal pengurangan bilangan negatif dari kisi-kisi ujian", score: 0 },
                { text: "Siswa mengalami hambatan kesiapan belajar; guru langsung melompat ke materi pecahan agar tidak membuang waktu", score: 0 }
            ]),
            exp: "Kesalahan \\( -5 - (-3) = -8 \\) menunjukkan overgeneralisasi aturan \\( -5 + (-3) = -8 \\). Guru reflektif menggunakan temuan diagnostik ini untuk memvisualisasikan konsep pengurangan sebagai 'mengambil muatan negatif' melalui <strong>media manipulatif (koin muatan/garis bilangan)</strong>.",
            cat: "Pedagogik - Refleksi Profesi Guru"
        }
    ];

    soalPKhususD.forEach((item) => {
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