function LoadSoalA(){
    const soalPKhususA = [
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI PIAGET):</strong><br>Bu Rina mengajar matematika di kelas II SD (usia rata-rata 7–8 tahun). Saat menjelaskan konsep kekekalan volume, ia menuangkan air dari gelas pendek-lebar ke gelas tinggi-ramping di hadapan siswa. Sebagian besar siswa menjawab bahwa air di gelas tinggi jumlahnya lebih banyak. Tindakan pembelajaran paling tepat berdasarkan tahapan perkembangan kognitif Jean Piaget adalah...",
            ans: "Memfasilitasi siswa melakukan praktik langsung menuangkan air kembali secara bolak-balik menggunakan berbagai wadah konkret hingga mereka menemukan prinsip reversibilitas.",
            opts: cleanAndValidateOptions([
                { text: "Memfasilitasi siswa melakukan praktik langsung menuangkan air kembali secara bolak-balik menggunakan berbagai wadah konkret hingga mereka menemukan prinsip reversibilitas.", score: 1 },
                { text: "Menuliskan rumus volume tabung \\( V = \\pi r^2 t \\) di papan tulis agar siswa memahami bahwa perhitungan matematis tidak dipengaruhi bentuk wadah.", score: 0 },
                { text: "Meminta siswa menghafalkan definisi hukum kekekalan zat cair secara berulang-ulang sebelum mengerjakan latihan soal cerita abstrak.", score: 0 },
                { text: "Memberikan ceramah panjang mengenai perbedaan tinggi dan luas alas gelas tanpa melibatkan alat peraga di kelas.", score: 0 },
                { text: "Menunda seluruh materi pengukuran satuan volume hingga siswa duduk di jenjang SMP karena otak anak SD belum siap berhitung.", score: 0 }
            ]),
            exp: "Anak usia 7–11 tahun berada pada tahap <strong>Operasional Konkret</strong> (Jean Piaget). Pada fase transisi dari praoperasional ke operasional konkret, anak membutuhkan manipulasi benda konkret dan pengalaman langsung untuk memahami konsep <em>conservation</em> (kekekalan) dan <em>reversibility</em> (keterbalikan).",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Piaget)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI PIAGET):</strong><br>Dalam pembelajaran IPA kelas IV SD tentang klasifikasi tumbuhan, Pak Deni mengamati bahwa siswa sudah mampu mengelompokkan daun berdasarkan bentuk tulang daun sekaligus mengurutkan panjang tangkai daun dari terpendek hingga terpanjang. Kemampuan kognitif yang ditunjukkan siswa menurut teori Piaget adalah...",
            ans: "Klasifikasi (classification) dan pengurutan (seriation) pada tahap operasional konkret.",
            opts: cleanAndValidateOptions([
                { text: "Klasifikasi (classification) dan pengurutan (seriation) pada tahap operasional konkret.", score: 1 },
                { text: "Penalaran hipotetis-deduktif dan berpikir abstrak pada tahap operasional formal.", score: 0 },
                { text: "Egosentrisme dan pemikiran animistik pada tahap praoperasional.", score: 0 },
                { text: "Permanensi objek dan koordinasi sensorimotorik pada tahap sensorimotor.", score: 0 },
                { text: "Centration dan ireversibilitas pada tahap intuitif awal.", score: 0 }
            ]),
            exp: "Pada tahap <strong>Operasional Konkret</strong> (7–11 tahun), anak menguasai operasi logis terhadap objek nyata, antara lain <em>classification</em> (mengelompokkan objek berdasarkan ciri tertentu) dan <em>seriation</em> (mengurutkan objek berdasarkan dimensi kuantitatif seperti panjang atau berat).",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Piaget)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI PIAGET):</strong><br>Ketika siswa kelas III SD mempelajari pecahan \\( \\frac{1}{4} \\) dan \\( \\frac{1}{2} \\), banyak siswa menganggap \\( \\frac{1}{4} > \\frac{1}{2} \\) karena angka penyebut \\( 4 > 2 \\). Menurut teori Piaget, siswa mengalami ketidakseimbangan kognitif saat guru menunjukkan potongan kue nyata bahwa \\( \\frac{1}{2} \\) lebih besar daripada \\( \\frac{1}{4} \\). Proses adaptasi kognitif yang perlu difasilitasi guru agar siswa mencapai <em>equilibration</em> adalah...",
            ans: "Membimbing proses akomodasi dengan memodifikasi skema lama bilangan bulat menjadi skema baru pecahan melalui perbandingan bagian-ke-keseluruhan.",
            opts: cleanAndValidateOptions([
                { text: "Membimbing proses akomodasi dengan memodifikasi skema lama bilangan bulat menjadi skema baru pecahan melalui perbandingan bagian-ke-keseluruhan.", score: 1 },
                { text: "Memaksakan proses asimilasi dengan menyuruh siswa membandingkan pembilang dan penyebut layaknya bilangan cacah biasa.", score: 0 },
                { text: "Membiarkan siswa berada dalam kondisi disekuilibrium tanpa bimbingan agar mereka mencari jawabannya sendiri di rumah.", score: 0 },
                { text: "Mengganti seluruh soal pecahan menjadi soal penjumlahan bilangan bulat agar siswa tidak mengalami kebingungan kognitif.", score: 0 },
                { text: "Memberikan hukuman pengurangan poin setiap kali siswa keliru membandingkan dua bilangan pecahan.", score: 0 }
            ]),
            exp: "Menurut Jean Piaget, ketika informasi baru bertentangan dengan skema lama (disekuilibrium), guru perlu memfasilitasi <strong>akomodasi</strong>—yakni mengubah struktur skema lama agar sesuai dengan realitas baru—sehingga tercipta keseimbangan kognitif (<em>equilibration</em>).",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Piaget)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI VYGOTSKY):</strong><br>Perhatikan ilustrasi zona perkembangan belajar siswa SD berikut:<div style='margin: 12px 0; text-align: center;'><svg width='320' height='135' viewBox='0 0 320 135' xmlns='http://www.w3.org/2000/svg'><ellipse cx='160' cy='68' rx='148' ry='58' fill='#F1F5F9' stroke='#64748B' stroke-width='1.5' stroke-dasharray='4'/><text x='160' y='24' fill='#475569' font-size='9' font-weight='bold' text-anchor='middle'>Belum Mampu Dilakukan (Meski Dibantu)</text><ellipse cx='160' cy='76' rx='108' ry='42' fill='#DBEAFE' stroke='#2563EB' stroke-width='2'/><text x='160' y='50' fill='#1E40AF' font-size='9.5' font-weight='bold' text-anchor='middle'>Zona Perkembangan Proksimal (ZPD)</text><ellipse cx='160' cy='86' rx='62' ry='24' fill='#DCFCE7' stroke='#16A34A' stroke-width='2'/><text x='160' y='84' fill='#166534' font-size='9' font-weight='bold' text-anchor='middle'>Mampu Mandiri</text><text x='160' y='95' fill='#166534' font-size='8' text-anchor='middle'>(Aktual)</text></svg></div>Dalam pembelajaran menulis paragraf deskripsi di kelas IV SD, siswa mampu menyusun kalimat tunggal secara mandiri, tetapi masih kesulitan merangkai kalimat menjadi paragraf padu. Penerapan <em>scaffolding</em> Vygotsky yang paling efektif adalah...",
            ans: "Memberikan kerangka pertanyaan pemandu dan contoh kata penghubung di awal, lalu secara bertahap mengurangi bantuan seiring meningkatnya kemandirian siswa.",
            opts: cleanAndValidateOptions([
                { text: "Memberikan kerangka pertanyaan pemandu dan contoh kata penghubung di awal, lalu secara bertahap mengurangi bantuan seiring meningkatnya kemandirian siswa.", score: 1 },
                { text: "Menuliskan seluruh paragraf deskripsi secara lengkap di papan tulis untuk disalin persis oleh semua siswa ke buku tugas.", score: 0 },
                { text: "Meminta siswa mengerjakan karangan tiga halaman tanpa petunjuk apa pun untuk melatih kemandirian mutlak sejak awal.", score: 0 },
                { text: "Mengelompokkan semua siswa yang belum bisa menulis dalam satu kelompok terpisah tanpa pendampingan guru maupun tutor sebaya.", score: 0 },
                { text: "Langsung menilai hasil tulisan mentah siswa dengan kriteria tata bahasa tingkat lanjut tanpa memberikan umpan balik proses.", score: 0 }
            ]),
            exp: "Dalam teori Lev Vygotsky, <strong>Scaffolding</strong> adalah pemberian dukungan belajar terstruktur pada <em>Zone of Proximal Development</em> (ZPD) yang dikurangi secara bertahap (<em>fading</em>) hingga peserta didik mampu menguasai tugas secara mandiri.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Vygotsky)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI VYGOTSKY):</strong><br>Saat menyelesaikan soal cerita pembagian bersisa di kelas III SD, beberapa siswa terlihat bergumam pelan menyebutkan langkah-langkah pengerjaan untuk dirinya sendiri. Alih-alih menegur siswa karena dianggap berisik, Bu Sari membiarkan kebiasaan tersebut berlangsung tertib. Menurut Vygotsky, fenomena bergumam pada anak tersebut berfungsi sebagai...",
            ans: "Private speech (bicara privat) yang berperan sebagai alat regulasi diri untuk merencanakan dan mengendalikan proses pemecahan masalah.",
            opts: cleanAndValidateOptions([
                { text: "Private speech (bicara privat) yang berperan sebagai alat regulasi diri untuk merencanakan dan mengendalikan proses pemecahan masalah.", score: 1 },
                { text: "Egosentric speech yang menandakan ketidakmatangan sosial dan hambatan komunikasi interpersonal anak.", score: 0 },
                { text: "Gangguan pemusatan perhatian yang harus segera dihentikan dengan metode hukuman negatif.", score: 0 },
                { text: "Respon refleks otomatis hasil pembiasaan stimulus-respon tanpa melibatkan proses berpikir.", score: 0 },
                { text: "Bentuk penolakan siswa terhadap instruksi guru yang terlalu sulit dipahami.", score: 0 }
            ]),
            exp: "Berbeda dengan Piaget yang menganggapnya egosentrisme, Lev Vygotsky memandang <strong>private speech</strong> (berbicara kepada diri sendiri) sebagai jembatan penting antara bahasa sosial dan pikiran internal (<em>inner speech</em>) untuk mengarahkan perilaku dan memecahkan masalah sulit.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Vygotsky)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI VYGOTSKY):</strong><br>Pak Hasan merancang pembelajaran proyek IPAS kelas V SD dengan memasangkan siswa yang sudah mahir membaca peta dengan siswa yang masih kesulitan menentukan arah mata angin serta skala peta. Strategi pedagogis yang diterapkan Pak Hasan mencerminkan konsep Vygotsky berupa...",
            ans: "Interaksi sosial dengan More Knowledgeable Other (MKO) melalui tutor sebaya untuk mendorong internalisasi pengetahuan.",
            opts: cleanAndValidateOptions([
                { text: "Interaksi sosial dengan More Knowledgeable Other (MKO) melalui tutor sebaya untuk mendorong internalisasi pengetahuan.", score: 1 },
                { text: "Pengondisian operan melalui pemberian hadiah bintang bagi siswa yang paling cepat menyelesaikan tugas individu.", score: 0 },
                { text: "Pembelajaran penemuan murni tanpa interaksi sosial agar setiap siswa membangun skema secara terisolasi.", score: 0 },
                { text: "Tahap kesiapan belajar (law of readiness) yang menuntut keseragaman kemampuan awal sebelum belajar.", score: 0 },
                { text: "Penyerapan informasi reseptif melalui ceramah satu arah dari guru sebagai satu-satunya sumber belajar.", score: 0 }
            ]),
            exp: "Konsep <strong>More Knowledgeable Other (MKO)</strong> dalam teori sosiokultural Vygotsky merujuk pada siapa saja (guru, orang dewasa, maupun teman sebaya) yang memiliki pemahaman lebih tinggi untuk membimbing peserta didik melampaui batas kemampuan aktualnya.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Vygotsky)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI BRUNER):</strong><br>Untuk mengajarkan konsep luas persegi panjang di kelas IV SD, Bu Nita menyusun urutan aktivitas belajar sebagai berikut: (1) siswa menyusun ubin satuan kertas di atas karton persegi panjang, (2) siswa menggambar petak-petak persegi pada kertas berpetak, dan (3) siswa menyimpulkan rumus \\( L = p \\times l \\). Urutan representasi kognitif yang diterapkan Bu Nita sesuai teori Jerome Bruner adalah...",
            ans: "Enaktif → Ikonik → Simbolik",
            opts: cleanAndValidateOptions([
                { text: "Enaktif → Ikonik → Simbolik", score: 1 },
                { text: "Simbolik → Ikonik → Enaktif", score: 0 },
                { text: "Ikonik → Enaktif → Simbolik", score: 0 },
                { text: "Enaktif → Simbolik → Ikonik", score: 0 },
                { text: "Simbolik → Enaktif → Ikonik", score: 0 }
            ]),
            exp: "Jerome Bruner mengemukakan tiga tahap representasi pengetahuan: <strong>Enaktif</strong> (manipulasi benda konkret/tindakan fisik), <strong>Ikonik</strong> (visualisasi gambar/diagram), dan <strong>Simbolik</strong> (penggunaan bahasa, angka, serta rumus abstrak).",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Bruner)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI BRUNER):</strong><br>Dalam kurikulum SD, konsep 'Energi dan Perubahannya' diajarkan di kelas III melalui pengamatan benda bergerak sederhana, diperdalam di kelas IV dengan eksperimen rangkaian listrik sederhana, dan dikaji lebih kompleks di kelas VI terkait efisiensi energi terbarukan. Rancangan kurikulum yang mengulang konsep inti dengan tingkat kedalaman bertahap ini dikenal dalam teori Bruner sebagai...",
            ans: "Kurikulum spiral (spiral curriculum)",
            opts: cleanAndValidateOptions([
                { text: "Kurikulum spiral (spiral curriculum)", score: 1 },
                { text: "Kurikulum tersembunyi (hidden curriculum)", score: 0 },
                { text: "Pembelajaran terprogram linear (linear programmed instruction)", score: 0 },
                { text: "Advance organizer ekspositori (expository advance organizer)", score: 0 },
                { text: "Pemrosesan informasi otomatis (automaticity processing)", score: 0 }
            ]),
            exp: "<strong>Kurikulum spiral (spiral curriculum)</strong> yang digagas Jerome Bruner menekankan bahwa materi pokok dapat diajarkan sejak dini secara jujur secara intelektual, kemudian ditinjau kembali secara berkala pada jenjang berikutnya dengan tingkat abstraksi dan kompleksitas yang meningkat.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Bruner)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI BRUNER):</strong><br>Pak Aris mengajak siswa kelas V SD menyelidiki mengapa paku besi yang dibiarkan di ruang terbuka lembap lebih cepat berkarat dibandingkan paku yang disimpan dalam wadah tertutup berisi minyak. Siswa merumuskan dugaan, mencatat data pengamatan selama seminggu, dan menemukan sendiri faktor penyebab korosi. Model pembelajaran Bruner yang diterapkan Pak Aris adalah...",
            ans: "Discovery learning (pembelajaran penemuan terbimbing)",
            opts: cleanAndValidateOptions([
                { text: "Discovery learning (pembelajaran penemuan terbimbing)", score: 1 },
                { text: "Rote learning (belajar hafalan mekanis)", score: 0 },
                { text: "Classical conditioning (pengondisian klasik)", score: 0 },
                { text: "Direct drill and practice (latihan hafalan langsung)", score: 0 },
                { text: "Expository reception learning (belajar penerimaan ekspositori)", score: 0 }
            ]),
            exp: "Jerome Bruner memelopori <strong>Discovery Learning</strong>, di mana peserta didik aktif mengorganisasi informasi, mengeksplorasi fenomena, dan menemukan prinsip/konsep secara mandiri dengan arahan guru.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Bruner)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI AUSUBEL):</strong><br>Sebelum memulai pembelajaran IPAS kelas V SD tentang 'Sistem Pernapasan Manusia', Bu Maya menyajikan peta konsep pengantar yang menghubungkan pengetahuan awal siswa tentang 'kebutuhan makhluk hidup akan udara' dengan materi baru mengenai organ paru-paru dan pertukaran gas. Perangkat pedagogis yang digunakan Bu Maya menurut teori David Ausubel disebut...",
            ans: "Advance organizer",
            opts: cleanAndValidateOptions([
                { text: "Advance organizer", score: 1 },
                { text: "Token economy", score: 0 },
                { text: "Shaping behavior", score: 0 },
                { text: "Vicarious reinforcement", score: 0 },
                { text: "Zone of proximal development", score: 0 }
            ]),
            exp: "David Ausubel memperkenalkan <strong>Advance Organizer</strong> sebagai jembatan konseptual yang diberikan di awal pembelajaran untuk mengaktifkan struktur kognitif yang sudah ada (<em>subsumers</em>) agar informasi baru dapat dikaitkan secara bermakna.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Ausubel)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI AUSUBEL):</strong><br>Dalam pembelajaran IPS kelas IV SD, siswa diminta menghafal nama seluruh provinsi beserta ibu kotanya tanpa memahami letak geografis, keterkaitan budaya, maupun konteks wilayahnya, sehingga seminggu kemudian sebagian besar siswa lupa. Berdasarkan teori belajar bermakna David Ausubel, kegagalan retensi tersebut terjadi karena pembelajaran bersifat...",
            ans: "Rote learning (belajar hafalan) yang tidak mengaitkan informasi baru secara substantif dengan struktur kognitif siswa.",
            opts: cleanAndValidateOptions([
                { text: "Rote learning (belajar hafalan) yang tidak mengaitkan informasi baru secara substantif dengan struktur kognitif siswa.", score: 1 },
                { text: "Meaningful reception learning yang terlalu banyak melibatkan pengalaman konkret siswa.", score: 0 },
                { text: "Integrative reconciliation yang menggabungkan terlalu banyak konsep lintas mata pelajaran.", score: 0 },
                { text: "Progressive differentiation yang membagi materi dari konsep umum ke konsep khusus.", score: 0 },
                { text: "Observational learning yang menuntut peniruan perilaku tanpa penguatan langsung.", score: 0 }
            ]),
            exp: "David Ausubel membedakan <strong>Meaningful Learning</strong> (belajar bermakna) dan <strong>Rote Learning</strong> (belajar hafalan). Informasi yang hanya dihafal secara terpisah tanpa dihubungkan ke konsep relevan dalam struktur kognitif (<em>subsumption</em>) akan cepat hilang.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Ausubel)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI AUSUBEL):</strong><br>Pak Rudi mengajarkan konsep 'Ekosistem' kepada siswa kelas V SD dengan terlebih dahulu menjelaskan pengertian umum ekosistem sebagai hubungan timbal balik makhluk hidup dan lingkungannya, kemudian merincinya ke dalam komponen biotik dan abiotik, lalu membandingkan ekosistem sawah dan hutan. Prinsip penyajian materi menurut Ausubel ini disebut...",
            ans: "Diferensiasi progresif (progressive differentiation)",
            opts: cleanAndValidateOptions([
                { text: "Diferensiasi progresif (progressive differentiation)", score: 1 },
                { text: "Pengondisian operan (operant conditioning)", score: 0 },
                { text: "Keseimbangan kognitif (cognitive equilibration)", score: 0 },
                { text: "Generalisasi stimulus (stimulus generalization)", score: 0 },
                { text: "Pembelajaran eksperiensial (experiential cycle)", score: 0 }
            ]),
            exp: "Menurut Ausubel, <strong>Diferensiasi Progresif</strong> (<em>progressive differentiation</em>) adalah prinsip penyusunan materi dari konsep yang paling umum dan inklusif terlebih dahulu, lalu secara bertahap dirinci menjadi sub-konsep yang lebih spesifik.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Ausubel)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI SKINNER):</strong><br>Di kelas I SD, beberapa siswa sering menyela pembicaraan teman tanpa mengangkat tangan. Bu Tika menerapkan aturan kelas: setiap siswa yang mengangkat tangan sebelum berbicara langsung diberi stiker bintang dan pujian spesifik, sedangkan siswa yang menyela tidak ditanggapi. Setelah dua minggu, perilaku mengangkat tangan meningkat pesat. Strategi Bu Tika berdasarkan teori B.F. Skinner adalah...",
            ans: "Positive reinforcement (penguatan positif) dan extinction (pemadaman) dalam operant conditioning.",
            opts: cleanAndValidateOptions([
                { text: "Positive reinforcement (penguatan positif) dan extinction (pemadaman) dalam operant conditioning.", score: 1 },
                { text: "Positive punishment (hukuman positif) dan classical conditioning melalui refleks tak bersyarat.", score: 0 },
                { text: "Negative punishment (hukuman negatif) dengan mencabut hak istirahat seluruh anggota kelas.", score: 0 },
                { text: "Latent learning (belajar laten) tanpa adanya konsekuensi perilaku yang teramati.", score: 0 },
                { text: "Insight learning (belajar pemahaman mendadak) melalui restrukturisasi persepsi.", score: 0 }
            ]),
            exp: "Dalam <em>Operant Conditioning</em> B.F. Skinner, pemberian stiker bintang dan pujian untuk meningkatkan perilaku yang diharapkan merupakan <strong>positive reinforcement</strong>, sedangkan mengabaikan perilaku menyela agar frekuensi perilaku tersebut menurun adalah <strong>extinction</strong>.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Skinner)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI SKINNER):</strong><br>Untuk melatih siswa kelas II SD yang masih kesulitan menulis kalimat lengkap, Pak Gilang memberikan apresiasi poin bertahap: awalnya saat siswa mampu menulis satu kata dengan rapi, berikutnya saat menulis frasa dua kata, hingga akhirnya saat mampu menulis kalimat berpola S-P-O. Teknik modifikasi perilaku Skinner yang digunakan Pak Gilang adalah...",
            ans: "Shaping (pembentukan perilaku melalui penguatan terhadap aproksimasi berturut-turut)",
            opts: cleanAndValidateOptions([
                { text: "Shaping (pembentukan perilaku melalui penguatan terhadap aproksimasi berturut-turut)", score: 1 },
                { text: "Generalization (generalisasi stimulus terhadap berbagai situasi belajar)", score: 0 },
                { text: "Spontaneous recovery (pemulihan spontan perilaku lama setelah pemadaman)", score: 0 },
                { text: "Vicarious extinction (pemadaman perilaku melalui pengamatan model)", score: 0 },
                { text: "Subsumption (pengaitan konsep baru ke struktur kognitif yang ada)", score: 0 }
            ]),
            exp: "<strong>Shaping</strong> (pembentukan) dalam teori Skinner adalah teknik memperkuat langkah-langkah kecil yang semakin mendekati perilaku target akhir (<em>successive approximations</em>) hingga perilaku kompleks tersebut dikuasai sepenuhnya.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Skinner)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI SKINNER):</strong><br>Bu Lani mengadakan kuis singkat dadakan setiap beberapa hari sekali tanpa jadwal tetap untuk mendorong siswa kelas V SD rajin membaca materi pelajaran setiap malam. Berdasarkan teori jadwal penguatan (<em>schedules of reinforcement</em>) B.F. Skinner, pola yang diterapkan Bu Lani termasuk...",
            ans: "Variable-interval schedule (jadwal interval berubah-ubah) yang menghasilkan laju belajar stabil dan konsisten.",
            opts: cleanAndValidateOptions([
                { text: "Variable-interval schedule (jadwal interval berubah-ubah) yang menghasilkan laju belajar stabil dan konsisten.", score: 1 },
                { text: "Fixed-interval schedule (jadwal interval tetap) yang memicu belajar hanya menjelang waktu kuis.", score: 0 },
                { text: "Continuous reinforcement (penguatan berkelanjutan) pada setiap satu halaman yang dibaca siswa.", score: 0 },
                { text: "Fixed-ratio schedule (jadwal rasio tetap) berdasarkan jumlah soal yang dikerjakan.", score: 0 },
                { text: "Non-contingent reinforcement yang diberikan tanpa mempertimbangkan kesiapan siswa.", score: 0 }
            ]),
            exp: "Kuis dadakan dengan selang waktu yang tidak dapat diprediksi merupakan contoh <strong>Variable-Interval Schedule</strong>. Menurut Skinner, jadwal ini efektif menjaga konsistensi perilaku belajar karena siswa tidak tahu kapan penguatan/evaluasi akan muncul.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Skinner)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI BANDURA):</strong><br>Dalam pembelajaran Pendidikan Pancasila kelas IV SD, Bu Siska menayangkan video kisah seorang siswa SD yang mengembalikan dompet yang ditemukannya di jalan dan mendapat apresiasi dari warga sekolah. Setelah menonton, banyak siswa termotivasi menerapkan sikap jujur di kelas. Menurut teori belajar sosial Albert Bandura, fenomena tersebut terjadi karena adanya...",
            ans: "Vicarious reinforcement (penguatan perwakilan) melalui proses observational learning (modeling).",
            opts: cleanAndValidateOptions([
                { text: "Vicarious reinforcement (penguatan perwakilan) melalui proses observational learning (modeling).", score: 1 },
                { text: "Direct operant conditioning melalui hukuman fisik bagi siswa yang tidak jujur.", score: 0 },
                { text: "Classical conditioning melalui asosiasi refleks biologis dan bunyi bel kelas.", score: 0 },
                { text: "Rote memorization melalui penghafalan pasal-pasal undang-undang kejujuran.", score: 0 },
                { text: "Sensorimotor adaptation melalui eksplorasi objek fisik secara berulang.", score: 0 }
            ]),
            exp: "Albert Bandura menjelaskan bahwa individu dapat belajar perilaku baru melalui pengamatan terhadap model (<em>observational learning</em>) dan termotivasi menirunya ketika melihat model memperoleh penghargaan atau dampak positif (<strong>vicarious reinforcement</strong>).",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Bandura)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI BANDURA):</strong><br>Perhatikan bagan tahapan proses belajar observasional menurut Albert Bandura berikut:<div style='margin: 12px 0; text-align: center;'><svg width='340' height='75' viewBox='0 0 340 75' xmlns='http://www.w3.org/2000/svg'><rect x='6' y='18' width='72' height='36' rx='6' fill='#4F46E5'/><text x='42' y='40' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>1. Attention</text><path d='M 80 36 L 91 36' stroke='#334155' stroke-width='2'/><rect x='93' y='18' width='72' height='36' rx='6' fill='#0284C7'/><text x='129' y='40' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>2. Retention</text><path d='M 167 36 L 178 36' stroke='#334155' stroke-width='2'/><rect x='180' y='18' width='72' height='36' rx='6' fill='#0D9488'/><text x='216' y='35' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>3. Motor</text><text x='216' y='46' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>Reproduction</text><path d='M 254 36 L 265 36' stroke='#334155' stroke-width='2'/><rect x='267' y='18' width='67' height='36' rx='6' fill='#D97706'/><text x='300' y='40' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>4. Motivation</text></svg></div>Pak Bayu mendemonstrasikan teknik menggunting pola simetri lipat di kelas III SD. Siswa memperhatikan dengan saksama dan mampu mengingat langkahnya, tetapi hasil guntingan siswa masih melenceng karena koordinasi jari yang belum terlatih. Hambatan pada siswa tersebut berada pada tahap...",
            ans: "Motor reproduction (reproduksi motorik) karena keterbatasan kemampuan fisik/keterampilan gerak untuk meniru model secara akurat.",
            opts: cleanAndValidateOptions([
                { text: "Motor reproduction (reproduksi motorik) karena keterbatasan kemampuan fisik/keterampilan gerak untuk meniru model secara akurat.", score: 1 },
                { text: "Attention (perhatian) karena siswa tidak melihat demonstrasi yang dilakukan guru di depan kelas.", score: 0 },
                { text: "Retention (retensi) karena siswa langsung melupakan urutan langkah setelah guru selesai menjelaskan.", score: 0 },
                { text: "Motivation (motivasi) karena siswa menolak mengerjakan tugas prakarya yang diberikan guru.", score: 0 },
                { text: "Extinction (pemadaman) karena tidak ada hadiah makanan yang dijanjikan sebelum praktik.", score: 0 }
            ]),
            exp: "Dalam teori belajar sosial Bandura, meskipun peserta didik telah memperhatikan (<em>attention</em>) dan mengingat (<em>retention</em>) model, tahap <strong>motor reproduction</strong> memerlukan kesiapan fisik dan latihan keterampilan motorik agar tindakan dapat direproduksi secara tepat.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Bandura)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI BANDURA):</strong><br>Dina, siswa kelas V SD, selalu merasa cemas dan yakin dirinya tidak mampu menyelesaikan soal pecahan desimal sehingga ia enggan mencoba. Untuk meningkatkan <em>self-efficacy</em> (efikasi diri) Dina menurut teori Albert Bandura, intervensi guru yang paling tepat adalah...",
            ans: "Memberikan tugas pecahan bertingkat mulai dari level mudah hingga sedang agar Dina mengalami pengalaman keberhasilan langsung (mastery experiences).",
            opts: cleanAndValidateOptions([
                { text: "Memberikan tugas pecahan bertingkat mulai dari level mudah hingga sedang agar Dina mengalami pengalaman keberhasilan langsung (mastery experiences).", score: 1 },
                { text: "Membandingkan nilai Dina secara terbuka dengan siswa peringkat pertama agar Dina merasa malu dan terpacu.", score: 0 },
                { text: "Langsung memberikan soal olimpiade pecahan tersulit agar Dina terbiasa menghadapi tekanan ujian.", score: 0 },
                { text: "Membebaskan Dina dari seluruh tugas matematika agar tingkat kecemasannya tidak meningkat.", score: 0 },
                { text: "Memberikan teguran keras di depan kelas setiap kali Dina ragu menjawab pertanyaan guru.", score: 0 }
            ]),
            exp: "Menurut Albert Bandura, sumber terkuat pembentukan <strong>self-efficacy</strong> adalah <em>mastery experiences</em> (pengalaman keberhasilan nyata dalam menyelesaikan tugas), yang dapat dibangun guru melalui pemberian tantangan bertahap sesuai kemampuan siswa.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Bandura)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI MASLOW):</strong><br>Perhatikan hierarki kebutuhan Abraham Maslow berikut:<div style='margin: 12px 0; text-align: center;'><svg width='300' height='140' viewBox='0 0 300 140' xmlns='http://www.w3.org/2000/svg'><polygon points='150,8 280,132 20,132' fill='#F8FAFC' stroke='#475569' stroke-width='1.5'/><line x1='124' y1='33' x2='176' y2='33' stroke='#475569' stroke-width='1'/><line x1='98' y1='58' x2='202' y2='58' stroke='#475569' stroke-width='1'/><line x1='72' y1='83' x2='228' y2='83' stroke='#475569' stroke-width='1'/><line x1='46' y1='108' x2='254' y2='108' stroke='#475569' stroke-width='1'/><text x='150' y='26' fill='#7C3AED' font-size='8' font-weight='bold' text-anchor='middle'>Aktualisasi Diri</text><text x='150' y='49' fill='#2563EB' font-size='8.5' font-weight='bold' text-anchor='middle'>Penghargaan (Esteem)</text><text x='150' y='74' fill='#0D9488' font-size='8.5' font-weight='bold' text-anchor='middle'>Kasih Sayang &amp; Rasa Memiliki</text><text x='150' y='99' fill='#D97706' font-size='8.5' font-weight='bold' text-anchor='middle'>Rasa Aman (Safety)</text><text x='150' y='124' fill='#DC2626' font-size='8.5' font-weight='bold' text-anchor='middle'>Kebutuhan Fisiologis</text></svg></div>Riko, siswa kelas III SD dari keluarga prasejahtera, sering tertidur dan tidak fokus pada jam pelajaran pertama karena berangkat sekolah tanpa sarapan. Berdasarkan teori motivasi Abraham Maslow, langkah awal paling bijaksana yang dilakukan wali kelas adalah...",
            ans: "Berkoordinasi dengan sekolah dan orang tua untuk memfasilitasi pemenuhan kebutuhan fisiologis (program sarapan sehat/kantin peduli) sebelum menuntut capaian kognitif tinggi.",
            opts: cleanAndValidateOptions([
                { text: "Berkoordinasi dengan sekolah dan orang tua untuk memfasilitasi pemenuhan kebutuhan fisiologis (program sarapan sehat/kantin peduli) sebelum menuntut capaian kognitif tinggi.", score: 1 },
                { text: "Meminta Riko berdiri di depan kelas setiap kali mengantuk agar tumbuh disiplin dan harga dirinya.", score: 0 },
                { text: "Memberikan tugas proyek kepemimpinan kelas untuk memenuhi kebutuhan aktualisasi diri Riko terlebih dahulu.", score: 0 },
                { text: "Mengurangi nilai sikap Riko di rapor karena dianggap tidak menghargai guru yang sedang mengajar.", score: 0 },
                { text: "Menyarankan Riko untuk langsung pindah ke sekolah lain yang memiliki jam masuk lebih siang.", score: 0 }
            ]),
            exp: "Dalam hierarki kebutuhan Maslow, kebutuhan dasar (<em>deficiency needs</em>) seperti <strong>kebutuhan fisiologis</strong> (makan, minum, istirahat) harus terpenuhi terlebih dahulu sebelum peserta didik dapat memusatkan energi pada kebutuhan belajar dan aktualisasi diri.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Maslow)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI MASLOW):</strong><br>Di kelas IV SD, seorang siswa pindahan baru tampak pendiam dan takut bertanya karena khawatir ditertawakan teman-temannya apabila jawabannya salah. Bu Wina membangun kesepakatan kelas anti-perundungan dan mengapresiasi setiap keberanian siswa berpendapat. Upaya Bu Wina tersebut berfokus pada pemenuhan tingkatan kebutuhan Maslow berupa...",
            ans: "Kebutuhan rasa aman (safety needs) secara psikologis serta kebutuhan rasa memiliki dan kasih sayang (love and belongingness).",
            opts: cleanAndValidateOptions([
                { text: "Kebutuhan rasa aman (safety needs) secara psikologis serta kebutuhan rasa memiliki dan kasih sayang (love and belongingness).", score: 1 },
                { text: "Kebutuhan fisiologis dasar berupa pengaturan suhu ruangan dan pencahayaan kelas.", score: 0 },
                { text: "Kebutuhan estetika melalui penataan dekorasi dinding dan poster motivasi.", score: 0 },
                { text: "Kebutuhan transendensi diri di atas kepentingan kelompok sosial kelas.", score: 0 },
                { text: "Kebutuhan biologis untuk beristirahat di luar jam pelajaran utama.", score: 0 }
            ]),
            exp: "Lingkungan kelas yang bebas dari ejekan dan penerimaan hangat dari teman sebaya memenuhi <strong>kebutuhan rasa aman psikologis</strong> (<em>safety needs</em>) dan <strong>rasa memiliki</strong> (<em>belongingness</em>) dalam piramida Maslow.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Maslow)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI ERIKSON):</strong><br>Siswa usia SD (6–12 tahun) berada pada tahap perkembangan psikososial <em>Industry vs. Inferiority</em> menurut Erik Erikson. Saat pembelajaran SBdP di kelas IV SD, Doni merasa hasil gambarnya jelek dan berkata, 'Aku memang tidak berbakat apa-apa.' Respon guru yang tepat untuk mencegah munculnya rasa rendah diri (<em>inferiority</em>) adalah...",
            ans: "Mengapresiasi usaha dan detail positif pada karya Doni serta memberikan bimbingan teknik bertahap agar ia merasakan kompetensi diri.",
            opts: cleanAndValidateOptions([
                { text: "Mengapresiasi usaha dan detail positif pada karya Doni serta memberikan bimbingan teknik bertahap agar ia merasakan kompetensi diri.", score: 1 },
                { text: "Memajang hanya tiga gambar terbaik di papan kelas sebagai pemacu kompetisi ketat antarsiswa.", score: 0 },
                { text: "Menyetujui pendapat Doni dan menyarankannya fokus pada mata pelajaran hafalan saja.", score: 0 },
                { text: "Mengambil alih kertas gambar Doni lalu menggambarkannya agar nilainya tidak tertinggal dari teman lain.", score: 0 },
                { text: "Meminta Doni mencontoh persis karya teman sebangkunya tanpa boleh berkreasi sendiri.", score: 0 }
            ]),
            exp: "Pada tahap <strong>Industry vs. Inferiority</strong> (usia 6–12 tahun), anak mengembangkan rasa mampu dan produktif (<em>industry</em>) melalui pengakuan atas usaha dan keberhasilan tugas. Kritik tajam atau perbandingan negatif memicu perasaan rendah diri (<em>inferiority</em>).",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Erikson)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI ERIKSON):</strong><br>Untuk menumbuhkan aspek positif <em>industry</em> (ketekunan dan rasa kompeten) pada siswa kelas V SD sesuai teori psikososial Erik Erikson, rancangan penilaian dan aktivitas kelas yang paling relevan adalah...",
            ans: "Menyediakan portofolio perkembangan belajar individual dengan target realistis dan umpan balik konstruktif atas kemajuan setiap siswa.",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan portofolio perkembangan belajar individual dengan target realistis dan umpan balik konstruktif atas kemajuan setiap siswa.", score: 1 },
                { text: "Mengumumkan peringkat nilai dari tertinggi hingga terendah di papan pengumuman sekolah setiap pekan.", score: 0 },
                { text: "Memberikan soal ujian berstandar tinggi yang hanya dapat dijawab oleh lima persen siswa terpandai.", score: 0 },
                { text: "Menyerahkan seluruh penilaian antarsiswa secara bebas tanpa kriteria rubrik yang jelas.", score: 0 },
                { text: "Membatasi aktivitas praktik dan menggantinya dengan ceramah teoretis satu arah setiap hari.", score: 0 }
            ]),
            exp: "Erikson menekankan bahwa pada usia sekolah dasar, anak perlu melihat bukti nyata kemajuan keterampilannya (melalui portofolio dan umpan balik berorientasi proses) agar terbentuk kebajikan utama tahap ini, yaitu <strong>competence</strong> (kompetensi).",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Erikson)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI KOHLBERG):</strong><br>Dalam diskusi dilema moral di kelas II SD, guru bertanya mengapa siswa tidak boleh mencontek saat ulangan. Andi menjawab, 'Karena kalau ketahuan mencontek nanti dihukum berdiri di pojok kelas dan dimarahi Ibu Guru.' Berdasarkan teori perkembangan moral Lawrence Kohlberg, penalaran moral Andi berada pada tingkat dan tahap...",
            ans: "Prakonvensional — Tahap 1: Orientasi kepatuhan dan hukuman (obedience and punishment orientation).",
            opts: cleanAndValidateOptions([
                { text: "Prakonvensional — Tahap 1: Orientasi kepatuhan dan hukuman (obedience and punishment orientation).", score: 1 },
                { text: "Konvensional — Tahap 3: Orientasi anak manis/keserasian interpersonal (good boy/nice girl).", score: 0 },
                { text: "Konvensional — Tahap 4: Orientasi hukum dan ketertiban sosial (law and order).", score: 0 },
                { text: "Pascakonvensional — Tahap 5: Orientasi kontrak sosial dan hak individu.", score: 0 },
                { text: "Pascakonvensional — Tahap 6: Prinsip etika universal dan hati nurani.", score: 0 }
            ]),
            exp: "Pada tingkat <strong>Prakonvensional Tahap 1</strong> (Lawrence Kohlberg), anak menilai benar atau salahnya suatu tindakan semata-mata berdasarkan konsekuensi fisik berupa hukuman yang akan diterima jika melanggar aturan.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Kohlberg)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI KOHLBERG):</strong><br>Siswa kelas VI SD mulai menunjukkan penalaran moral pada tingkat Konvensional (Tahap 3 dan Tahap 4 Kohlberg), di mana mereka ingin dianggap sebagai teman yang baik sekaligus menjaga ketertiban aturan bersama. Strategi pembelajaran Pendidikan Pancasila yang paling sesuai untuk memfasilitasi perkembangan moral tersebut adalah...",
            ans: "Melibatkan siswa merumuskan kesepakatan aturan kelas secara demokratis dan mendiskusikan studi kasus dilema keadilan sehari-hari.",
            opts: cleanAndValidateOptions([
                { text: "Melibatkan siswa merumuskan kesepakatan aturan kelas secara demokratis dan mendiskusikan studi kasus dilema keadilan sehari-hari.", score: 1 },
                { text: "Menerapkan ancaman sanksi fisik dan denda uang bagi setiap siswa yang terlambat mengumpulkan tugas.", score: 0 },
                { text: "Menghilangkan seluruh tata tertib kelas agar siswa bertindak bebas tanpa batasan norma sosial.", score: 0 },
                { text: "Memberikan hadiah permen setiap kali siswa tidak membuang sampah sembarangan di halaman.", score: 0 },
                { text: "Meminta siswa menyalin teks peraturan sekolah sebanyak sepuluh kali tanpa diskusi makna.", score: 0 }
            ]),
            exp: "Pada tingkat <strong>Konvensional</strong>, peserta didik menghargai norma kelompok, relasi sosial, dan aturan bersama. Melibatkan siswa dalam menyusun kesepakatan kelas dan mendiskusikan dilema moral mendorong internalisasi aturan serta transisi menuju penalaran moral yang lebih matang.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Kohlberg)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI KOLB):</strong><br>Perhatikan siklus belajar eksperiensial David Kolb berikut:<div style='margin: 12px 0; text-align: center;'><svg width='310' height='135' viewBox='0 0 310 135' xmlns='http://www.w3.org/2000/svg'><rect x='95' y='6' width='120' height='26' rx='6' fill='#4F46E5'/><text x='155' y='22' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>Concrete Experience (CE)</text><rect x='195' y='54' width='110' height='26' rx='6' fill='#0284C7'/><text x='250' y='70' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>Reflective Observation (RO)</text><rect x='88' y='102' width='134' height='26' rx='6' fill='#0D9488'/><text x='155' y='118' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>Abstract Conceptualization (AC)</text><rect x='5' y='54' width='115' height='26' rx='6' fill='#D97706'/><text x='62' y='70' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>Active Experimentation (AE)</text><path d='M 218 22 Q 252 28 252 51' fill='none' stroke='#334155' stroke-width='1.5'/><path d='M 252 82 Q 248 106 225 113' fill='none' stroke='#334155' stroke-width='1.5'/><path d='M 85 113 Q 62 106 62 82' fill='none' stroke='#334155' stroke-width='1.5'/><path d='M 62 51 Q 64 28 92 22' fill='none' stroke='#334155' stroke-width='1.5'/></svg></div>Dalam pembelajaran IPAS kelas V SD tentang siklus air: (1) siswa mengamati embun pada dinding gelas berisi es batu, (2) siswa mendiskusikan dan mencatat perubahan yang terjadi, (3) siswa merumuskan konsep kondensasi dengan bimbingan guru, dan (4) siswa merancang alat penjernih/penyuling air sederhana. Tahap ke-3 dalam siklus David Kolb tersebut adalah...",
            ans: "Abstract Conceptualization (konseptualisasi abstrak)",
            opts: cleanAndValidateOptions([
                { text: "Abstract Conceptualization (konseptualisasi abstrak)", score: 1 },
                { text: "Concrete Experience (pengalaman konkret)", score: 0 },
                { text: "Reflective Observation (observasi reflektif)", score: 0 },
                { text: "Active Experimentation (eksperimentasi aktif)", score: 0 },
                { text: "Passive Reception (penerimaan pasif)", score: 0 }
            ]),
            exp: "Siklus Experiential Learning David Kolb terdiri dari 4 tahap berurutan: <strong>Concrete Experience (CE)</strong> (mengalami langsung), <strong>Reflective Observation (RO)</strong> (merefleksikan pengamatan), <strong>Abstract Conceptualization (AC)</strong> (merumuskan konsep/teori), dan <strong>Active Experimentation (AE)</strong> (menerapkan dalam situasi baru).",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Kolb)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI KOLB):</strong><br>Dalam kelas V SD, sekelompok siswa lebih suka mencoba langsung merakit rangkaian listrik paralel sambil menguji nyala lampu dengan berbagai susunan kabel (kombinasi <em>Active Experimentation</em> dan <em>Concrete Experience</em>). Menurut tipologi gaya belajar David Kolb, kelompok siswa tersebut memiliki kecenderungan gaya belajar...",
            ans: "Accommodator (akomodator) yang belajar efektif melalui praktik langsung dan pemecahan masalah berbasis tindakan.",
            opts: cleanAndValidateOptions([
                { text: "Accommodator (akomodator) yang belajar efektif melalui praktik langsung dan pemecahan masalah berbasis tindakan.", score: 1 },
                { text: "Assimilator (asimilator) yang lebih menyukai ceramah teoretis abstrak tanpa praktik.", score: 0 },
                { text: "Diverger (divergen) yang hanya mengamati dari jauh tanpa menyentuh alat percobaan.", score: 0 },
                { text: "Converger (konvergen) yang menghindari kerja kelompok dan hanya membaca buku teks.", score: 0 },
                { text: "Auditory-verbalist yang hanya mengandalkan hafalan definisi lisan.", score: 0 }
            ]),
            exp: "Menurut David Kolb, gaya belajar <strong>Accommodator</strong> merupakan perpaduan <em>Concrete Experience (CE)</em> dan <em>Active Experimentation (AE)</em>, yaitu peserta didik yang belajar optimal melalui pengalaman langsung, mencoba-coba (<em>hands-on</em>), dan eksperimen aktif.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Kolb)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TAKSONOMI BLOOM REVISI):</strong><br>Dalam RPP/Modul Ajar IPAS kelas V SD, guru merumuskan tujuan pembelajaran: <em>'Peserta didik mampu membandingkan kelebihan dan kekurangan pembangkit listrik tenaga surya serta tenaga air berdasarkan data studi kasus lingkungan sekitar.'</em> Pada Taksonomi Bloom Revisi (Anderson & Krathwohl), kata kerja operasional 'membandingkan' dalam konteks tersebut berada pada dimensi proses kognitif dan pengetahuan...",
            ans: "Menganalisis (C4) — Pengetahuan Konseptual",
            opts: cleanAndValidateOptions([
                { text: "Menganalisis (C4) — Pengetahuan Konseptual", score: 1 },
                { text: "Mengingat (C1) — Pengetahuan Faktual", score: 0 },
                { text: "Memahami (C2) — Pengetahuan Prosedural", score: 0 },
                { text: "Mengaplikasikan (C3) — Pengetahuan Faktual", score: 0 },
                { text: "Mencipta (C6) — Pengetahuan Metakognitif", score: 0 }
            ]),
            exp: "Dalam Taksonomi Bloom Revisi, proses <strong>Menganalisis (C4)</strong> mencakup sub-proses membedakan (<em>differentiating</em>), mengorganisasi (<em>organizing</em>), dan mengatribusi (<em>attributing</em>) keterkaitan antarunsur dalam suatu struktur atau konsep (<strong>Pengetahuan Konseptual</strong>).",
            cat: "Pedagogik - Perencanaan Pembelajaran (Bloom Revisi)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TAKSONOMI BLOOM REVISI):</strong><br>Guru kelas VI SD ingin meningkatkan level kognitif asesmen dari sekadar C2 (Memahami) menjadi HOTS (<em>Higher Order Thinking Skills</em>) pada materi pecahan dan persentase. Rumusan indikator soal yang paling tepat mewakili level <strong>Mengevaluasi (C5)</strong> adalah...",
            ans: "Peserta didik dapat menilai dan memutuskan paket promo diskon toko mana yang paling menguntungkan disertai alasan perhitungan matematis yang logis.",
            opts: cleanAndValidateOptions([
                { text: "Peserta didik dapat menilai dan memutuskan paket promo diskon toko mana yang paling menguntungkan disertai alasan perhitungan matematis yang logis.", score: 1 },
                { text: "Peserta didik dapat menyebutkan pengertian persen sebagai pecahan berpenyebut seratus dengan tepat.", score: 0 },
                { text: "Peserta didik dapat mengubah bentuk pecahan biasa \\( \\frac{3}{4} \\) menjadi bentuk persen \\( 75\\% \\).", score: 0 },
                { text: "Peserta didik dapat menghitung besar potongan harga \\( 20\\% \\) dari sebuah buku seharga Rp50.000,00.", score: 0 },
                { text: "Peserta didik dapat mencontohkan penggunaan tanda persen pada label kemasan makanan.", score: 0 }
            ]),
            exp: "Level <strong>Mengevaluasi (C5)</strong> dalam Taksonomi Bloom Revisi menuntut peserta didik membuat keputusan atau penilaian (<em>checking</em> dan <em>critiquing</em>) berdasarkan kriteria serta standar perhitungan yang dapat dipertanggungjawabkan.",
            cat: "Pedagogik - Perencanaan Pembelajaran (Bloom Revisi)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TAKSONOMI BLOOM REVISI):</strong><br>Pada akhir pembelajaran Bahasa Indonesia kelas IV SD, Bu Dini meminta siswa menuliskan jurnal refleksi: <em>'Strategi membaca mana yang paling membantuku menemukan ide pokok paragraf hari ini, dan bagian mana yang masih perlu kuperbaiki?'</em> Pertanyaan tersebut melatih dimensi pengetahuan...",
            ans: "Pengetahuan Metakognitif (metacognitive knowledge)",
            opts: cleanAndValidateOptions([
                { text: "Pengetahuan Metakognitif (metacognitive knowledge)", score: 1 },
                { text: "Pengetahuan Faktual (factual knowledge)", score: 0 },
                { text: "Pengetahuan Konseptual (conceptual knowledge)", score: 0 },
                { text: "Pengetahuan Prosedural (procedural knowledge)", score: 0 },
                { text: "Pengetahuan Sensorimotor (sensorimotor knowledge)", score: 0 }
            ]),
            exp: "<strong>Pengetahuan Metakognitif</strong> dalam Taksonomi Bloom Revisi adalah pengetahuan tentang kognisi secara umum serta kesadaran dan pemantauan terhadap strategi belajar diri sendiri.",
            cat: "Pedagogik - Perencanaan Pembelajaran (Bloom Revisi)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TAKSONOMI BLOOM REVISI):</strong><br>Setelah mempelajari sifat-sifat perpindahan kalor (konduksi, konveksi, radiasi), siswa kelas V SD ditugaskan merancang purwarupa termos mini dari bahan daur ulang untuk mempertahankan suhu air hangat selama mungkin. Aktivitas tersebut berada pada tingkat proses kognitif tertinggi Taksonomi Bloom Revisi, yaitu...",
            ans: "Mencipta (C6) melalui sub-proses merencanakan (planning) dan memproduksi (producing) solusi orisinal.",
            opts: cleanAndValidateOptions([
                { text: "Mencipta (C6) melalui sub-proses merencanakan (planning) dan memproduksi (producing) solusi orisinal.", score: 1 },
                { text: "Mengaplikasikan (C3) melalui sub-proses mengeksekusi prosedur rutin tanpa modifikasi.", score: 0 },
                { text: "Memahami (C2) melalui sub-proses mengklasifikasikan benda konduktor dan isolator.", score: 0 },
                { text: "Mengingat (C1) melalui sub-proses mengenali definisi perpindahan panas.", score: 0 },
                { text: "Menganalisis (C4) melalui sub-proses menguraikan bagian-bagian termos pabrik.", score: 0 }
            ]),
            exp: "<strong>Mencipta (C6)</strong> adalah memadukan berbagai elemen menjadi suatu pola atau produk baru yang fungsional melalui tiga tahap: merumuskan (<em>generating</em>), merencanakan (<em>planning</em>), dan memproduksi (<em>producing</em>).",
            cat: "Pedagogik - Perencanaan Pembelajaran (Bloom Revisi)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (FORMULA TUJUAN ABCD):</strong><br>Seorang guru kelas III SD menulis tujuan pembelajaran sebagai berikut: <em>'Melalui pengamatan gambar rambu lalu lintas, peserta didik dapat mengelompokkan minimal 4 dari 5 jenis rambu peringatan dan larangan dengan tepat.'</em> Komponen <strong>Condition (C)</strong> dan <strong>Degree (D)</strong> pada rumusan tujuan tersebut secara berturut-turut adalah...",
            ans: "C: Melalui pengamatan gambar rambu lalu lintas; D: minimal 4 dari 5 jenis dengan tepat.",
            opts: cleanAndValidateOptions([
                { text: "C: Melalui pengamatan gambar rambu lalu lintas; D: minimal 4 dari 5 jenis dengan tepat.", score: 1 },
                { text: "C: Peserta didik; D: dapat mengelompokkan jenis rambu peringatan dan larangan.", score: 0 },
                { text: "C: Dapat mengelompokkan rambu; D: melalui pengamatan gambar rambu lalu lintas.", score: 0 },
                { text: "C: Minimal 4 dari 5 jenis rambu; D: peserta didik kelas III SD.", score: 0 },
                { text: "C: Rambu peringatan dan larangan; D: menggunakan lembar kerja siswa.", score: 0 }
            ]),
            exp: "Dalam format tujuan pembelajaran <strong>ABCD</strong>: <strong>Audience</strong> (peserta didik), <strong>Behavior</strong> (dapat mengelompokkan jenis rambu), <strong>Condition</strong> (melalui pengamatan gambar rambu lalu lintas), dan <strong>Degree</strong> (minimal 4 dari 5 jenis dengan tepat).",
            cat: "Pedagogik - Perencanaan Pembelajaran (ABCD)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (FORMULA TUJUAN ABCD):</strong><br>Perhatikan rumusan tujuan pembelajaran berikut: <em>'Setelah berdiskusi kelompok, siswa memahami pentingnya menjaga kebersihan lingkungan sekolah.'</em> Rumusan tersebut dinilai kurang memenuhi kaidah ABCD yang terukur karena...",
            ans: "Komponen Behavior menggunakan kata kerja operasional 'memahami' yang tidak teramati langsung serta belum mencantumkan komponen Degree (tingkat keberhasilan).",
            opts: cleanAndValidateOptions([
                { text: "Komponen Behavior menggunakan kata kerja operasional 'memahami' yang tidak teramati langsung serta belum mencantumkan komponen Degree (tingkat keberhasilan).", score: 1 },
                { text: "Komponen Audience tidak boleh dituliskan menggunakan kata 'siswa' dalam kurikulum SD.", score: 0 },
                { text: "Komponen Condition harus selalu diletakkan di bagian paling akhir kalimat tujuan pembelajaran.", score: 0 },
                { text: "Materi kebersihan lingkungan sekolah tidak termasuk kompetensi yang dapat dinilai secara objektif.", score: 0 },
                { text: "Rumusan tujuan pembelajaran tidak boleh menyebutkan kegiatan diskusi kelompok.", score: 0 }
            ]),
            exp: "Kata kerja 'memahami' bersifat internal dan sulit diukur secara langsung; seharusnya diganti kata kerja operasional teramati (misalnya: <em>menguraikan</em>, <em>memberikan contoh</em>) serta dilengkapi standar ketuntasan (<strong>Degree</strong>).",
            cat: "Pedagogik - Perencanaan Pembelajaran (ABCD)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (FORMULA TUJUAN ABCD):</strong><br>Bu Tari ingin memperbaiki tujuan pembelajaran Matematika kelas IV SD agar memenuhi standar ABCD secara lengkap dan terukur pada materi keliling bangun datar. Rumusan perbaikan yang paling tepat adalah...",
            ans: "Diberikan 4 gambar bangun datar gabungan berskala, peserta didik kelas IV dapat menghitung keliling seluruh bangun tersebut dengan benar minimal 3 soal.",
            opts: cleanAndValidateOptions([
                { text: "Diberikan 4 gambar bangun datar gabungan berskala, peserta didik kelas IV dapat menghitung keliling seluruh bangun tersebut dengan benar minimal 3 soal.", score: 1 },
                { text: "Peserta didik kelas IV mampu mengerti dan menghayati konsep keliling bangun datar dalam kehidupan sehari-hari.", score: 0 },
                { text: "Guru menjelaskan cara menghitung keliling persegi dan persegi panjang menggunakan penggaris di papan tulis.", score: 0 },
                { text: "Diberikan soal latihan keliling bangun datar, peserta didik diharapkan menyukai pelajaran matematika.", score: 0 },
                { text: "Peserta didik dapat menyelesaikan soal keliling bangun datar secara berkelompok di kelas.", score: 0 }
            ]),
            exp: "Rumusan tersebut memuat keempat unsur secara jelas: <strong>Condition</strong> (diberikan 4 gambar bangun datar gabungan berskala), <strong>Audience</strong> (peserta didik kelas IV), <strong>Behavior</strong> (dapat menghitung keliling seluruh bangun tersebut), dan <strong>Degree</strong> (dengan benar minimal 3 soal).",
            cat: "Pedagogik - Perencanaan Pembelajaran (ABCD)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (UNDERSTANDING BY DESIGN / UbD):</strong><br>Perhatikan diagram alur perancangan pembelajaran <em>Backward Design</em> (UbD) Wiggins & McTighe berikut:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='80' viewBox='0 0 330 80' xmlns='http://www.w3.org/2000/svg'><rect x='8' y='18' width='94' height='42' rx='6' fill='#4F46E5'/><text x='55' y='36' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>Tahap 1:</text><text x='55' y='49' fill='#FDE047' font-size='8' font-weight='bold' text-anchor='middle'>Identifikasi Hasil</text><path d='M 105 39 L 116 39' stroke='#334155' stroke-width='2'/><rect x='118' y='18' width='94' height='42' rx='6' fill='#DB2777'/><text x='165' y='36' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>Tahap 2:</text><text x='165' y='49' fill='#FDE047' font-size='8' font-weight='bold' text-anchor='middle'>Bukti Asesmen</text><path d='M 215 39 L 226 39' stroke='#334155' stroke-width='2'/><rect x='228' y='18' width='94' height='42' rx='6' fill='#059669'/><text x='275' y='36' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>Tahap 3:</text><text x='275' y='49' fill='#FDE047' font-size='8' font-weight='bold' text-anchor='middle'>Rencana Belajar</text></svg></div>Dalam menyusun modul ajar IPAS kelas V SD menggunakan kerangka UbD, setelah guru menetapkan tujuan pembelajaran dan pemahaman bermakna (<em>enduring understanding</em>) pada Tahap 1, langkah selanjutnya yang harus dilakukan sebelum memilih metode atau media belajar adalah...",
            ans: "Menentukan bukti penilaian (acceptable evidence) berupa tugas kinerja dan instrumen asesmen yang menunjukkan ketercapaian pemahaman siswa.",
            opts: cleanAndValidateOptions([
                { text: "Menentukan bukti penilaian (acceptable evidence) berupa tugas kinerja dan instrumen asesmen yang menunjukkan ketercapaian pemahaman siswa.", score: 1 },
                { text: "Memilih permainan ice breaking dan lagu pembuka kelas agar suasana belajar menjadi meriah.", score: 0 },
                { text: "Menyusun daftar halaman buku paket yang akan dibaca secara bergiliran selama empat pertemuan.", score: 0 },
                { text: "Menentukan sanksi remedial bagi siswa yang belum mencapai kriteria ketuntasan minimal.", score: 0 },
                { text: "Mengatur denah tempat duduk kelompok berdasarkan urutan nomor absen siswa.", score: 0 }
            ]),
            exp: "Keunikan utama <strong>Understanding by Design (UbD)</strong> adalah alur mundur (<em>backward design</em>): (1) Menetapkan hasil yang diinginkan, (2) Menentukan bukti asesmen terlebih dahulu, baru kemudian (3) Merancang pengalaman dan kegiatan belajar yang selaras.",
            cat: "Pedagogik - Perencanaan Pembelajaran (UbD)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (UNDERSTANDING BY DESIGN / UbD):</strong><br>Dalam kerangka UbD pada mata pelajaran IPS kelas IV SD tentang kegiatan ekonomi, Pak Hendra menyusun pertanyaan pemantik utama: <em>'Mengapa masyarakat di daerah pegunungan dan pesisir saling bergantung untuk memenuhi kebutuhan hidup sehari-hari?'</em> Dalam terminologi UbD, pertanyaan terbuka yang memicu penyelidikan mendalam lintas waktu tersebut disebut...",
            ans: "Essential question (pertanyaan esensial)",
            opts: cleanAndValidateOptions([
                { text: "Essential question (pertanyaan esensial)", score: 1 },
                { text: "Factual recall question (pertanyaan ingatan faktual)", score: 0 },
                { text: "Rhetorical closed question (pertanyaan tertutup retoris)", score: 0 },
                { text: "Diagnostic checklist item (butir daftar periksa diagnostik)", score: 0 },
                { text: "Behavioral prompt (stimulus pengondisian respons)", score: 0 }
            ]),
            exp: "Dalam UbD, <strong>Essential Questions</strong> adalah pertanyaan terbuka yang tidak memiliki satu jawaban hafalan tunggal, melainkan mendorong pemikiran kritis, transfer konsep, dan penggalian <em>enduring understanding</em>.",
            cat: "Pedagogik - Perencanaan Pembelajaran (UbD)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (UNDERSTANDING BY DESIGN / UbD):</strong><br>Pada Tahap 2 UbD (Menentukan Bukti Penilaian), Wiggins & McTighe memperkenalkan kerangka tugas kinerja autentik <strong>GRASPS</strong>. Bu Ratna meminta siswa kelas VI SD berperan sebagai 'konsultan gizi sekolah' (<em>Role</em>) yang merancang poster menu bekal sehat seimbang bagi adik-adik kelas I SD (<em>Audience</em>). Huruf <strong>G</strong> dan <strong>P</strong> dalam akronim GRASPS tersebut merujuk pada...",
            ans: "Goal (tujuan tugas autentik) dan Product/Performance (produk atau unjuk kerja yang dihasilkan).",
            opts: cleanAndValidateOptions([
                { text: "Goal (tujuan tugas autentik) dan Product/Performance (produk atau unjuk kerja yang dihasilkan).", score: 1 },
                { text: "Grade (tingkatan kelas) dan Practice (latihan soal pilihan ganda).", score: 0 },
                { text: "Group (pembagian kelompok) dan Punishment (konsekuensi keterlambatan).", score: 0 },
                { text: "Guidance (panduan guru) dan Pretest (tes kemampuan awal).", score: 0 },
                { text: "Grammar (tata bahasa) dan Presentation (ceramah di depan kelas).", score: 0 }
            ]),
            exp: "Akronim <strong>GRASPS</strong> dalam penilaian kinerja UbD terdiri atas: <strong>G</strong>oal (tujuan), <strong>R</strong>ole (peran), <strong>A</strong>udience (audiens), <strong>S</strong>ituation (situasi konteks), <strong>P</strong>roduct/Performance (produk/kinerja), dan <strong>S</strong>tandards (kriteria penilaian).",
            cat: "Pedagogik - Perencanaan Pembelajaran (UbD)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (UNDERSTANDING BY DESIGN / UbD):</strong><br>Dalam UbD terdapat enam aspek pemahaman (<em>Six Facets of Understanding</em>): menjelaskan, menafsirkan, menerapkan, memiliki perspektif, berempati, dan memiliki pengetahuan diri. Saat membahas dampak banjir di lingkungan sekitar kelas V SD, guru mengajak siswa membayangkan dan merasakan kesulitan warga yang kehilangan tempat tinggal serta harta benda. Aspek pemahaman UbD yang dikembangkan adalah...",
            ans: "Berempati (empathy)",
            opts: cleanAndValidateOptions([
                { text: "Berempati (empathy)", score: 1 },
                { text: "Menjelaskan (explanation)", score: 0 },
                { text: "Menerapkan (application)", score: 0 },
                { text: "Pengetahuan diri (self-knowledge)", score: 0 },
                { text: "Menghafal (memorization)", score: 0 }
            ]),
            exp: "Aspek <strong>Empathy</strong> dalam <em>Six Facets of Understanding</em> UbD adalah kemampuan merasakan dan memahami pengalaman, perasaan, serta pandangan orang lain secara mendalam.",
            cat: "Pedagogik - Perencanaan Pembelajaran (UbD)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (CONSTRUCTIVE ALIGNMENT):</strong><br>Perhatikan segitiga keselarasan konstruktif (<em>Constructive Alignment</em>) John Biggs berikut:<div style='margin: 12px 0; text-align: center;'><svg width='290' height='125' viewBox='0 0 290 125' xmlns='http://www.w3.org/2000/svg'><polygon points='145,16 245,105 45,105' fill='none' stroke='#4F46E5' stroke-width='2'/><rect x='75' y='4' width='140' height='24' rx='5' fill='#4F46E5'/><text x='145' y='19' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>Tujuan Pembelajaran (ILO)</text><rect x='6' y='92' width='115' height='26' rx='5' fill='#0D9488'/><text x='63' y='108' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>Aktivitas Belajar (TLA)</text><rect x='169' y='92' width='115' height='26' rx='5' fill='#DB2777'/><text x='226' y='108' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>Tugas Asesmen (AT)</text></svg></div>Dalam pembelajaran Bahasa Indonesia kelas V SD, guru menetapkan tujuan: <em>'Peserta didik mampu menyusun teks persuasi lisan untuk mengajak warga sekolah memilah sampah.'</em> Namun, selama pembelajaran siswa hanya mengerjakan LKS pilihan ganda tentang jenis kata hubung, dan evaluasi akhir berupa tes isian singkat definisi teks persuasi. Masalah utama perencanaan guru tersebut ditinjau dari <em>Constructive Alignment</em> John Biggs adalah...",
            ans: "Ketidakselarasan antara Tujuan Pembelajaran (ILO) berbasis performa lisan dengan Aktivitas Belajar (TLA) dan Tugas Asesmen (AT) yang hanya mengukur ingatan tertulis.",
            opts: cleanAndValidateOptions([
                { text: "Ketidakselarasan antara Tujuan Pembelajaran (ILO) berbasis performa lisan dengan Aktivitas Belajar (TLA) dan Tugas Asesmen (AT) yang hanya mengukur ingatan tertulis.", score: 1 },
                { text: "Tujuan pembelajaran terlalu mudah karena siswa kelas V SD sudah mahir berpidato tanpa latihan.", score: 0 },
                { text: "Tes isian singkat tidak pernah diperbolehkan digunakan dalam mata pelajaran Bahasa Indonesia.", score: 0 },
                { text: "Materi memilah sampah seharusnya hanya diajarkan pada mata pelajaran Pendidikan Jasmani.", score: 0 },
                { text: "Guru terlalu banyak memberikan praktik berbicara di depan kelas sehingga waktu habis.", score: 0 }
            ]),
            exp: "Prinsip inti <strong>Constructive Alignment</strong> (John Biggs) adalah keselarasan konstruktif antara <em>Intended Learning Outcomes (ILO)</em>, <em>Teaching/Learning Activities (TLA)</em>, dan <em>Assessment Tasks (AT)</em>. Jika tujuan menuntut kemampuan menyusun teks persuasi lisan, maka aktivitas belajar dan asesmennya harus melibatkan latihan serta unjuk kerja berbicara persuasif.",
            cat: "Pedagogik - Perencanaan Pembelajaran (Constructive Alignment)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (CONSTRUCTIVE ALIGNMENT):</strong><br>Bu Mira merumuskan tujuan pembelajaran PJOK/IPAS kelas IV SD: <em>'Peserta didik dapat mendemonstrasikan cara melakukan pertolongan pertama pada luka gores ringan sesuai prosedur keselamatan.'</em> Agar memenuhi prinsip <em>Constructive Alignment</em>, kombinasi aktivitas belajar dan asesmen yang paling selaras adalah...",
            ans: "Aktivitas berupa simulasi praktik berpasangan menggunakan kotak P3K dan asesmen berupa lembar observasi rubrik unjuk kerja langkah pertolongan pertama.",
            opts: cleanAndValidateOptions([
                { text: "Aktivitas berupa simulasi praktik berpasangan menggunakan kotak P3K dan asesmen berupa lembar observasi rubrik unjuk kerja langkah pertolongan pertama.", score: 1 },
                { text: "Aktivitas berupa menyalin catatan dari papan tulis dan asesmen berupa 20 soal menjodohkan nama obat.", score: 0 },
                { text: "Aktivitas berupa mendengarkan ceramah dokter dan asesmen berupa mewarnai gambar kotak P3K.", score: 0 },
                { text: "Aktivitas berupa menonton film kartun kesehatan dan asesmen berupa menuliskan sinopsis cerita.", score: 0 },
                { text: "Aktivitas berupa hafalan urutan nomor telepon darurat dan asesmen berupa tes lisan mengeja istilah medis.", score: 0 }
            ]),
            exp: "Kata kerja 'mendemonstrasikan' menuntut keterampilan psikomotorik dan prosedural. Berdasarkan <em>Constructive Alignment</em>, aktivitas belajar (simulasi praktik) dan asesmen (rubrik observasi unjuk kerja) harus mencerminkan perilaku demonstrasi tersebut secara langsung.",
            cat: "Pedagogik - Perencanaan Pembelajaran (Constructive Alignment)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (CONSTRUCTIVE ALIGNMENT):</strong><br>Menurut John Biggs, kata 'Constructive' dalam <em>Constructive Alignment</em> merujuk pada gagasan bahwa...",
            ans: "Peserta didik membangun makna secara aktif melalui aktivitas belajar yang relevan, sementara guru menyelaraskan sistem pembelajaran agar mendukung konstruksi tersebut.",
            opts: cleanAndValidateOptions([
                { text: "Peserta didik membangun makna secara aktif melalui aktivitas belajar yang relevan, sementara guru menyelaraskan sistem pembelajaran agar mendukung konstruksi tersebut.", score: 1 },
                { text: "Guru membangun seluruh materi pelajaran secara sepihak dan memindahkannya ke pikiran siswa melalui ceramah.", score: 0 },
                { text: "Sekolah wajib membangun gedung laboratorium baru sebelum menerapkan kurikulum berbasis kompetensi.", score: 0 },
                { text: "Asesmen akhir harus selalu berbentuk konstruksi bangunan miniatur dari bahan kayu atau karton.", score: 0 },
                { text: "Siswa diberi kebebasan menentukan nilai rapornya sendiri tanpa panduan kriteria capaian.", score: 0 }
            ]),
            exp: "<em>Constructive Alignment</em> memadukan teori <strong>konstruktivisme</strong> (pengetahuan dikonstruksi oleh aktivitas belajar siswa) dan <strong>alignment</strong> (keselarasan antara tujuan, proses belajar, dan asesmen).",
            cat: "Pedagogik - Perencanaan Pembelajaran (Constructive Alignment)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (9 EVENTS OF INSTRUCTION GAGNE):</strong><br>Pada lima menit pertama pembelajaran IPA kelas III SD tentang 'Sifat-Sifat Magnet', Pak Yoga melakukan trik sulap sederhana menggerakkan klip kertas di atas meja tanpa menyentuhnya menggunakan magnet yang disembunyikan di bawah meja. Siswa tampak terkejut dan antusias bertanya bagaimana hal itu bisa terjadi. Dalam <em>Nine Events of Instruction</em> Robert Gagne, langkah yang dilakukan Pak Yoga adalah...",
            ans: "Gaining attention (menarik perhatian peserta didik)",
            opts: cleanAndValidateOptions([
                { text: "Gaining attention (menarik perhatian peserta didik)", score: 1 },
                { text: "Assessing performance (menilai kinerja akhir peserta didik)", score: 0 },
                { text: "Enhancing retention and transfer (meningkatkan retensi dan transfer belajar)", score: 0 },
                { text: "Providing learning guidance (memberikan bimbingan belajar)", score: 0 },
                { text: "Eliciting performance (memunculkan kinerja praktik siswa)", score: 0 }
            ]),
            exp: "Langkah pertama dalam <em>Nine Events of Instruction</em> Robert Gagne adalah <strong>Gaining Attention</strong> (menarik perhatian) melalui stimulus mengejutkan, fenomena unik, atau pertanyaan pemantik agar kesiapan reseptor perhatian siswa aktif.",
            cat: "Pedagogik - Perencanaan Pembelajaran (Gagne)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (9 EVENTS OF INSTRUCTION GAGNE):</strong><br>Setelah menarik perhatian siswa dan menyampaikan tujuan pembelajaran Matematika kelas IV SD tentang 'Faktor Persekutuan Terbesar (FPB)', Bu Desi mengajukan pertanyaan: <em>'Anak-anak, minggu lalu kita sudah belajar mencari faktor suatu bilangan. Siapa yang masih ingat apa saja faktor dari bilangan 12?'</em> Tindakan Bu Desi sesuai urutan kejadian instruksional Robert Gagne adalah...",
            ans: "Stimulating recall of prior learning (merangsang ingatan tentang pengetahuan prasyarat sebelumnya)",
            opts: cleanAndValidateOptions([
                { text: "Stimulating recall of prior learning (merangsang ingatan tentang pengetahuan prasyarat sebelumnya)", score: 1 },
                { text: "Informing learners of the objective (menginformasikan tujuan pembelajaran)", score: 0 },
                { text: "Presenting the stimulus (menyajikan materi inti baru)", score: 0 },
                { text: "Providing feedback (memberikan umpan balik korektif)", score: 0 },
                { text: "Gaining attention (menarik perhatian awal kelas)", score: 0 }
            ]),
            exp: "Tahap ke-3 dalam sembilan peristiwa pembelajaran Gagne adalah <strong>Stimulating Recall of Prior Learning</strong>, yaitu mengaktifkan kembali pengetahuan prasyarat di memori jangka panjang agar siap dihubungkan dengan materi baru.",
            cat: "Pedagogik - Perencanaan Pembelajaran (Gagne)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (9 EVENTS OF INSTRUCTION GAGNE):</strong><br>Pada tahap akhir pembelajaran kelas V SD tentang 'Menghitung Debit Air', guru memberikan tugas proyek rumah bagi siswa untuk mengukur waktu pengisian ember di rumah masing-masing dan menghitung debit keran airnya. Dalam <em>Nine Events of Instruction</em> Gagne, kegiatan ini berfungsi untuk...",
            ans: "Enhancing retention and transfer (meningkatkan retensi dan transfer pengetahuan ke konteks kehidupan nyata)",
            opts: cleanAndValidateOptions([
                { text: "Enhancing retention and transfer (meningkatkan retensi dan transfer pengetahuan ke konteks kehidupan nyata)", score: 1 },
                { text: "Gaining attention (menarik perhatian sebelum materi dimulai)", score: 0 },
                { text: "Informing learners of the objective (menyampaikan tujuan belajar di awal pertemuan)", score: 0 },
                { text: "Stimulating recall of prior learning (mengingatkan materi minggu lalu)", score: 0 },
                { text: "Presenting the content (menyampaikan definisi debit untuk pertama kali)", score: 0 }
            ]),
            exp: "Langkah ke-9 (terakhir) dalam peristiwa instruksional Robert Gagne adalah <strong>Enhancing Retention and Transfer</strong>, yakni memperkuat daya ingat jangka panjang dan kemampuan menerapkan konsep pada situasi baru di luar kelas.",
            cat: "Pedagogik - Perencanaan Pembelajaran (Gagne)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (9 EVENTS OF INSTRUCTION GAGNE):</strong><br>Saat siswa kelas II SD berlatih membaca jam analog (tahap <em>eliciting performance</em>), guru berkeliling mengamati jawaban setiap siswa dan langsung memberikan konfirmasi atas jawaban yang benar serta menunjukkan letak kekeliruan posisi jarum pendek bagi siswa yang masih keliru. Tahap Gagne yang sedang dijalankan guru adalah...",
            ans: "Providing feedback (memberikan umpan balik informatif dan korektif)",
            opts: cleanAndValidateOptions([
                { text: "Providing feedback (memberikan umpan balik informatif dan korektif)", score: 1 },
                { text: "Gaining attention (menarik perhatian awal)", score: 0 },
                { text: "Informing learners of the objective (menyampaikan tujuan pembelajaran)", score: 0 },
                { text: "Stimulating recall of prior learning (menggali pengetahuan awal)", score: 0 },
                { text: "Presenting the stimulus (menyajikan materi baru)", score: 0 }
            ]),
            exp: "Setelah peserta didik mempraktikkan keterampilan (<em>eliciting performance</em>, tahap ke-6), tahap ke-7 dalam model Robert Gagne adalah <strong>Providing Feedback</strong> agar siswa segera mengetahui ketepatan kinerjanya dan memperbaiki kesalahan sebelum menjadi kebiasaan.",
            cat: "Pedagogik - Perencanaan Pembelajaran (Gagne)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (INTEGRASI PIAGET & BRUNER):</strong><br>Guru kelas I SD akan mengajarkan operasi penjumlahan bilangan cacah sampai 20. Banyak siswa belum mampu membayangkan penjumlahan abstrak seperti \\( 8 + 7 = 15 \\). Dengan memadukan teori Piaget (tahap operasional konkret awal) dan Bruner (representasi enaktif-ikonik-simbolik), langkah pembelajaran paling sistematis adalah...",
            ans: "Mengawali dengan menghitung stik es krim secara langsung (enaktif), melanjutkannya dengan menggambar lingkaran kelompok benda (ikonik), lalu menuliskan simbol angka \\( 8 + 7 = 15 \\) (simbolik).",
            opts: cleanAndValidateOptions([
                { text: "Mengawali dengan menghitung stik es krim secara langsung (enaktif), melanjutkannya dengan menggambar lingkaran kelompok benda (ikonik), lalu menuliskan simbol angka \\( 8 + 7 = 15 \\) (simbolik).", score: 1 },
                { text: "Meminta siswa menghafal tabel penjumlahan \\( 1 \\) sampai \\( 20 \\) terlebih dahulu sebelum diperbolehkan menyentuh alat peraga.", score: 0 },
                { text: "Langsung memberikan soal cerita tiga langkah kompleks agar penalaran formal siswa terlatih sejak kelas I.", score: 0 },
                { text: "Menjelaskan sifat komutatif penjumlahan \\( a + b = b + a \\) secara deduktif menggunakan variabel huruf.", score: 0 },
                { text: "Memberikan kuis kecepatan berhitung mencongak selama satu menit setiap pagi tanpa alat bantu visual.", score: 0 }
            ]),
            exp: "Anak usia 6–7 tahun berada di peralihan praoperasional ke operasional konkret (Piaget), sehingga memerlukan benda konkret terlebih dahulu (tahap <strong>Enaktif</strong> Bruner), diikuti gambar (<strong>Ikonik</strong>), baru menuju lambang bilangan abstrak (<strong>Simbolik</strong>).",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Piaget & Bruner)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (INTEGRASI VYGOTSKY & BANDURA):</strong><br>Dalam pembelajaran menulis puisi di kelas V SD, Bu Nisa mencontohkan langsung cara memilih diksi bermajas sambil menyuarakan proses berpikirnya (<em>think-aloud modeling</em>), kemudian membagi siswa dalam kelompok heterogen untuk saling memberi masukan sebelum menulis puisi secara mandiri. Praktik tersebut menggabungkan prinsip...",
            ans: "Cognitive modeling (Bandura) dan scaffolding melalui interaksi sosial pada ZPD (Vygotsky).",
            opts: cleanAndValidateOptions([
                { text: "Cognitive modeling (Bandura) dan scaffolding melalui interaksi sosial pada ZPD (Vygotsky).", score: 1 },
                { text: "Operant extinction (Skinner) dan kurikulum spiral (Bruner).", score: 0 },
                { text: "Rote reception learning (Ausubel) dan orientasi kepatuhan hukuman (Kohlberg).", score: 0 },
                { text: "Kebutuhan fisiologis dasar (Maslow) dan tahap sensorimotor (Piaget).", score: 0 },
                { text: "Jadwal penguatan rasio tetap (Skinner) dan tahap identitas peran (Erikson).", score: 0 }
            ]),
            exp: "Guru yang mendemonstrasikan strategi berpikir secara eksplisit menerapkan <strong>Cognitive Modeling</strong> (Bandura), sedangkan dukungan bertahap melalui kolaborasi kelompok sebaya sebelum mandiri merupakan penerapan <strong>Scaffolding pada ZPD</strong> (Vygotsky).",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Vygotsky & Bandura)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (INTEGRASI AUSUBEL & GAGNE):</strong><br>Pada awal pembelajaran IPS kelas V SD tentang 'Perjuangan Mempertahankan Kemerdekaan', Pak Bima menampilkan bagan kronologi garis waktu (<em>timeline</em>) besar yang menghubungkan peristiwa Proklamasi 1945 dengan berbagai pertempuran daerah serta diplomasi internasional, sekaligus menanyakan kembali materi Proklamasi yang telah dipelajari pekan lalu. Langkah ini mengintegrasikan konsep...",
            ans: "Advance organizer (Ausubel) dan stimulating recall of prior learning (Gagne).",
            opts: cleanAndValidateOptions([
                { text: "Advance organizer (Ausubel) dan stimulating recall of prior learning (Gagne).", score: 1 },
                { text: "Token economy (Skinner) dan dilema moral pascakonvensional (Kohlberg).", score: 0 },
                { text: "Motor reproduction (Bandura) dan tahap integritas vs keputusasaan (Erikson).", score: 0 },
                { text: "Active experimentation (Kolb) dan kebutuhan aktualisasi diri (Maslow).", score: 0 },
                { text: "Egosentrisme praoperasional (Piaget) dan hukum akibat (Thorndike).", score: 0 }
            ]),
            exp: "Bagan konseptual pengantar berfungsi sebagai <strong>Advance Organizer</strong> (Ausubel) untuk menjembatani struktur kognitif, sementara penggalian ingatan peristiwa Proklamasi menerapkan <strong>Stimulating Recall of Prior Learning</strong> (Gagne).",
            cat: "Pedagogik - Teori Belajar & Perencanaan (Ausubel & Gagne)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (INTEGRASI MASLOW & ERIKSON):</strong><br>Bima, siswa kelas IV SD yang memiliki hambatan bicara ringan (gagap), sering diejek oleh beberapa teman saat diminta membaca nyaring sehingga ia menarik diri dan enggan berpartisipasi dalam tugas kelompok. Intervensi menyeluruh berdasarkan teori Maslow dan Erikson yang harus dilakukan guru adalah...",
            ans: "Menciptakan iklim kelas yang aman secara psikologis tanpa perundungan (Maslow) serta memberi kesempatan unjuk karya tulis/visual yang dihargai teman agar tumbuh rasa kompeten/industry (Erikson).",
            opts: cleanAndValidateOptions([
                { text: "Menciptakan iklim kelas yang aman secara psikologis tanpa perundungan (Maslow) serta memberi kesempatan unjuk karya tulis/visual yang dihargai teman agar tumbuh rasa kompeten/industry (Erikson).", score: 1 },
                { text: "Tetap memaksa Bima membaca nyaring di depan kelas setiap hari agar mentalnya terlatih menghadapi ejekan.", score: 0 },
                { text: "Memisahkan Bima ke ruang pojok sendirian setiap pelajaran Bahasa Indonesia agar tidak mengganggu kelancaran kelas.", score: 0 },
                { text: "Memberikan hukuman nilai nol kepada seluruh kelas tanpa membimbing empati sosial siswa.", score: 0 },
                { text: "Menyarankan orang tua Bima untuk menghentikan kegiatan belajar kelompok dan fokus les privat di rumah.", score: 0 }
            ]),
            exp: "Menghentikan ejekan dan menjamin penerimaan sosial memenuhi <strong>kebutuhan rasa aman dan kasih sayang</strong> (Maslow), sementara memberi ruang unjuk kemampuan pada kekuatan lain membantu Bima membangun rasa <strong>industry/kompetensi</strong> (Erikson).",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Maslow & Erikson)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (INTEGRASI BLOOM REVISI & ABCD):</strong><br>Guru kelas VI SD hendak merumuskan tujuan pembelajaran IPAS bermuatan HOTS (C4 - Menganalisis) menggunakan kaidah ABCD yang lengkap pada materi 'Dampak Perubahan Iklim'. Rumusan yang paling tepat adalah...",
            ans: "Disajikan data grafik perubahan suhu dan curah hujan selama 10 tahun terakhir, peserta didik kelas VI dapat menganalisis minimal 3 keterkaitan antara aktivitas manusia dengan peningkatan risiko banjir lokal secara logis.",
            opts: cleanAndValidateOptions([
                { text: "Disajikan data grafik perubahan suhu dan curah hujan selama 10 tahun terakhir, peserta didik kelas VI dapat menganalisis minimal 3 keterkaitan antara aktivitas manusia dengan peningkatan risiko banjir lokal secara logis.", score: 1 },
                { text: "Peserta didik kelas VI dapat menyebutkan pengertian perubahan iklim dan pemanasan global dengan hafal di luar kepala.", score: 0 },
                { text: "Disajikan buku paket IPAS, peserta didik dapat memahami bahaya banjir bagi masyarakat sekitar.", score: 0 },
                { text: "Peserta didik kelas VI dapat menyalin tabel curah hujan dari papan tulis ke buku catatan dengan rapi.", score: 0 },
                { text: "Guru menjelaskan penyebab perubahan iklim menggunakan slide presentasi selama 35 menit.", score: 0 }
            ]),
            exp: "Rumusan tersebut memenuhi <strong>Condition</strong> (disajikan data grafik 10 tahun terakhir), <strong>Audience</strong> (peserta didik kelas VI), <strong>Behavior</strong> pada level C4 (menganalisis keterkaitan antarvariabel), dan <strong>Degree</strong> (minimal 3 keterkaitan secara logis).",
            cat: "Pedagogik - Perencanaan Pembelajaran (Bloom & ABCD)"
        },

        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (INTEGRASI UbD & CONSTRUCTIVE ALIGNMENT):</strong><br>Dalam menyusun modul ajar P5/IPAS kelas V SD tentang 'Pengelolaan Sampah Plastik Sekolah', Bu Rini merumuskan tujuan: <em>'Peserta didik mampu merancang dan mengampanyekan solusi pengurangan sampah plastik sekali pakai di lingkungan sekolah.'</em> Agar selaras antara prinsip UbD dan <em>Constructive Alignment</em>, asesmen sumatif dan aktivitas belajar utama yang harus dirancang adalah...",
            ans: "Asesmen berupa proyek audit sampah dan kampanye poster/aksi nyata dengan rubrik penilaian berdampak, didukung aktivitas investigasi lapangan dan lokakarya desain solusi.",
            opts: cleanAndValidateOptions([
                { text: "Asesmen berupa proyek audit sampah dan kampanye poster/aksi nyata dengan rubrik penilaian berdampak, didukung aktivitas investigasi lapangan dan lokakarya desain solusi.", score: 1 },
                { text: "Asesmen berupa 40 soal pilihan ganda tentang tahun ditemukannya polimer plastik, didukung aktivitas membaca buku sejarah industri.", score: 0 },
                { text: "Asesmen berupa tes mendikte istilah jenis-jenis plastik, didukung aktivitas menyalin definisi daur ulang.", score: 0 },
                { text: "Asesmen berupa penilaian kerapian sampul buku tulis, didukung aktivitas mendengarkan ceramah kebersihan.", score: 0 },
                { text: "Asesmen berupa kuis tebak gambar tempat sampah, didukung aktivitas mewarnai gambar lingkungan.", score: 0 }
            ]),
            exp: "Baik UbD (Tahap 2 & 3) maupun <em>Constructive Alignment</em> (Biggs) menuntut bukti asesmen autentik (GRASPS) dan pengalaman belajar aktif yang secara langsung melatih kemampuan merancang solusi dan mengampanyekannya.",
            cat: "Pedagogik - Perencanaan Pembelajaran (UbD & Constructive Alignment)"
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

    const soalPKhususB = [
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - PROBLEM BASED LEARNING (PBL):</strong><br>Bu Ratna mengajar IPAS di kelas V SD dengan topik perubahan wujud benda dan pencemaran air. Ia memulai pelajaran dengan menayangkan video berita tentang sungai di sekitar sekolah yang dipenuhi limbah plastik dan busa deterjen sehingga ikan-ikan mati. Murid diminta merumuskan pertanyaan penyelidikan, membagi tugas mencari informasi di perpustakaan serta wawancara petugas kebersihan, lalu menyusun solusi pengolahan limbah sederhana. Sintaks pembelajaran PBL yang sedang diterapkan Bu Ratna pada tahap murid mengumpulkan data dan melakukan wawancara adalah...",
            ans: "Membimbing penyelidikan individu maupun kelompok",
            opts: cleanAndValidateOptions([
                { text: "Membimbing penyelidikan individu maupun kelompok", score: 1 },
                { text: "Orientasi peserta didik pada masalah autentik", score: 0 },
                { text: "Mengembangkan dan menyajikan hasil karya", score: 0 },
                { text: "Menganalisis dan mengevaluasi proses pemecahan masalah", score: 0 },
                { text: "Mengorganisasikan peserta didik untuk belajar", score: 0 }
            ]),
            exp: "Dalam sintaks <strong>Problem Based Learning (PBL)</strong> menurut Arends: (1) Orientasi masalah (menayangkan video berita), (2) Mengorganisasikan peserta didik (membagi tugas), (3) <strong>Membimbing penyelidikan individu maupun kelompok</strong> (mencari informasi di perpustakaan dan melakukan wawancara untuk mengumpulkan data), (4) Mengembangkan dan menyajikan karya, serta (5) Menganalisis dan mengevaluasi proses.",
            cat: "Pedagogik - Model Pembelajaran (PBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - PROJECT BASED LEARNING (PjBL):</strong><br>Pak Dimas membimbing murid kelas IV SD membuat proyek <em>'Taman Vertikal Botol Bekas'</em> untuk mengatasi keterbatasan lahan hijau di halaman sekolah. Agar proyek selesai tepat waktu dalam 3 minggu dan setiap tahapan terukur, langkah krusial yang harus difasilitasi Pak Dimas setelah murid selesai menyusun perencanaan desain proyek adalah...",
            ans: "Menyusun jadwal pelaksanaan proyek secara kolaboratif beserta batas waktu setiap tahapannya",
            opts: cleanAndValidateOptions([
                { text: "Menyusun jadwal pelaksanaan proyek secara kolaboratif beserta batas waktu setiap tahapannya", score: 1 },
                { text: "Langsung menilai estetika produk akhir taman vertikal sebelum uji coba penyiraman", score: 0 },
                { text: "Memberikan ceramah panjang mengenai jenis-jenis pupuk organik dan anorganik", score: 0 },
                { text: "Meminta orang tua murid mengerjakan pemotongan botol di rumah agar lebih rapi", score: 0 },
                { text: "Mengganti proyek menjadi soal pilihan ganda karena waktu 3 minggu terlalu singkat", score: 0 }
            ]),
            exp: "Sintaks <strong>Project Based Learning (PjBL)</strong> secara berurutan adalah: (1) Pertanyaan mendasar, (2) Mendesain perencanaan proyek, (3) <strong>Menyusun jadwal pembuatan (create a schedule)</strong> bersama guru dan murid agar manajemen waktu jelas, (4) Memonitor keaktifan dan perkembangan proyek, (5) Menguji hasil, dan (6) Evaluasi pengalaman belajar.",
            cat: "Pedagogik - Model Pembelajaran (PjBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - DISCOVERY LEARNING:</strong><br>Pada pembelajaran Matematika kelas V SD tentang hubungan keliling dan diameter lingkaran, Pak Hendra membagikan 5 benda berbentuk lingkaran berbeda ukuran, benang kasur, dan penggaris kepada tiap kelompok. Murid mengukur keliling (\\( K \\)) dan diameter (\\( d \\)), lalu menghitung rasio \\( \\frac{K}{d} \\) hingga menemukan bahwa nilainya selalu mendekati konstanta \\( \\pi \\approx 3,14 \\). Tahap <em>Discovery Learning</em> yang berlangsung saat murid membandingkan hasil perhitungan antarukuran benda untuk menarik kesimpulan rumus keliling lingkaran adalah...",
            ans: "Verification (Pembuktian) dan Generalization (Menarik Kesimpulan)",
            opts: cleanAndValidateOptions([
                { text: "Verification (Pembuktian) dan Generalization (Menarik Kesimpulan)", score: 1 },
                { text: "Stimulation (Pemberian Rangsangan)", score: 0 },
                { text: "Problem Statement (Identifikasi Masalah)", score: 0 },
                { text: "Data Collection (Pengumpulan Data)", score: 0 },
                { text: "Drill and Practice (Latihan Berulang)", score: 0 }
            ]),
            exp: "Dalam model <strong>Discovery Learning</strong> (Bruner), setelah <em>Data Processing</em> (menghitung rasio \\( \\frac{K}{d} \\)), murid melakukan <strong>Verification</strong> (memeriksa konsistensi hasil pada berbagai ukuran lingkaran) dan <strong>Generalization</strong> (merumuskan prinsip umum bahwa \\( K = \\pi \\times d \\)).",
            cat: "Pedagogik - Model Pembelajaran (Discovery)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - KOOPERATIF TIPE JIGSAW:</strong><br>Perhatikan skema pengelompokan kelas IV SD pada mata pelajaran IPS materi Keragaman Budaya Indonesia berikut:<div style='margin: 12px 0; text-align: center;'><svg width='320' height='120' viewBox='0 0 320 120' xmlns='http://www.w3.org/2000/svg'><rect x='15' y='15' width='115' height='38' rx='6' fill='#EEF2FF' stroke='#4F46E5' stroke-width='2'/><text x='72' y='32' fill='#1E1B4B' font-size='9' font-weight='bold' text-anchor='middle'>Kelompok Asal 1</text><text x='72' y='45' fill='#4338CA' font-size='8' text-anchor='middle'>(A1, B1, C1, D1)</text><rect x='15' y='68' width='115' height='38' rx='6' fill='#EEF2FF' stroke='#4F46E5' stroke-width='2'/><text x='72' y='85' fill='#1E1B4B' font-size='9' font-weight='bold' text-anchor='middle'>Kelompok Asal 2</text><text x='72' y='98' fill='#4338CA' font-size='8' text-anchor='middle'>(A2, B2, C2, D2)</text><path d='M 135 34 L 180 34' stroke='#DB2777' stroke-width='2'/><path d='M 135 87 L 180 87' stroke='#DB2777' stroke-width='2'/><rect x='185' y='15' width='120' height='38' rx='6' fill='#FCE7F3' stroke='#DB2777' stroke-width='2'/><text x='245' y='32' fill='#831843' font-size='9' font-weight='bold' text-anchor='middle'>Kelompok Ahli A</text><text x='245' y='45' fill='#9D174D' font-size='8' text-anchor='middle'>(A1, A2, A3, A4)</text><rect x='185' y='68' width='120' height='38' rx='6' fill='#FEF3C7' stroke='#D97706' stroke-width='2'/><text x='245' y='85' fill='#78350F' font-size='9' font-weight='bold' text-anchor='middle'>Kelompok Ahli B</text><text x='245' y='98' fill='#92400E' font-size='8' text-anchor='middle'>(B1, B2, B3, B4)</text></svg></div>Setelah anggota kelompok ahli selesai mendalami subtopik masing-masing (rumah adat, pakaian adat, tarian, dan alat musik), langkah wajib berikutnya dalam model <strong>Jigsaw</strong> agar tujuan pembelajaran tercapai adalah...",
            ans: "Setiap anggota kelompok ahli kembali ke kelompok asal untuk mengajarkan subtopik yang dikuasainya kepada rekan satu kelompok",
            opts: cleanAndValidateOptions([
                { text: "Setiap anggota kelompok ahli kembali ke kelompok asal untuk mengajarkan subtopik yang dikuasainya kepada rekan satu kelompok", score: 1 },
                { text: "Kelompok ahli langsung mengikuti kuis individu tanpa perlu kembali ke kelompok asal", score: 0 },
                { text: "Guru mengambil alih penjelasan seluruh subtopik di depan kelas agar tidak terjadi miskonsepsi", score: 0 },
                { text: "Anggota kelompok asal dibubarkan dan dinilai berdasarkan kecepatan kerja kelompok ahli", score: 0 },
                { text: "Setiap kelompok ahli membuat poster terpisah dan langsung memajangnya tanpa diskusi antarkelompok", score: 0 }
            ]),
            exp: "Esensi pembelajaran kooperatif tipe <strong>Jigsaw</strong> adalah ketergantungan positif: setiap anggota bertanggung jawab menguasai satu bagian materi di <em>Kelompok Ahli</em>, lalu <strong>kembali ke Kelompok Asal untuk saling mengajarkan</strong> sehingga seluruh anggota memahami materi secara utuh sebelum evaluasi individu.",
            cat: "Pedagogik - Model Pembelajaran (Jigsaw)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - CONTEXTUAL TEACHING AND LEARNING (CTL):</strong><br>Bu Sari ingin mengajarkan konsep nilai tempat bilangan dan operasi hitung penjumlahan uang di kelas II SD. Alih-alih hanya menggunakan soal abstrak di papan tulis, Bu Sari menyulap sudut kelas menjadi 'Warung Kejujuran Kelas' lengkap dengan replika uang kertas, label harga alat tulis, dan buku kas sederhana. Murid berperan bergantian sebagai penjual dan pembeli. Prinsip utama pendekatan <strong>CTL</strong> yang paling menonjol dalam praktik Bu Sari adalah...",
            ans: "Constructivism dan Authentic Learning dengan mengaitkan materi pelajaran pada situasi kehidupan nyata murid",
            opts: cleanAndValidateOptions([
                { text: "Constructivism dan Authentic Learning dengan mengaitkan materi pelajaran pada situasi kehidupan nyata murid", score: 1 },
                { text: "Behavioristic Conditioning melalui pemberian hukuman bagi murid yang salah menghitung kembalian", score: 0 },
                { text: "Rote Memorization dengan menghafalkan tabel penjumlahan bilangan ribuan secara berulang", score: 0 },
                { text: "Teacher-Centered Instruction di mana guru mendominasi transaksi jual beli di depan kelas", score: 0 },
                { text: "Abstract Formalism yang menekankan simbol matematika tanpa alat peraga konkret", score: 0 }
            ]),
            exp: "<strong>Contextual Teaching and Learning (CTL)</strong> menekankan keterkaitan antara materi akademik dengan konteks kehidupan nyata sehari-hari murid melalui pengalaman langsung (<em>experiential & authentic learning</em>) sehingga pengetahuan bermakna dan tahan lama.",
            cat: "Pedagogik - Pendekatan Pembelajaran (CTL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - FLIPPED CLASSROOM:</strong><br>Pak Ardi menerapkan model <em>Flipped Classroom</em> pada muatan IPA kelas VI SD materi Sistem Tata Surya. Sebelum pertemuan tatap muka, ia membagikan video animasi interaktif berdurasi 6 menit dan lembar catatan terpandu melalui grup komunikasi orang tua. Namun, saat di kelas, ditemukan 6 dari 28 murid belum menonton video tersebut karena keterbatasan gawai di rumah. Tindakan pedagogis yang paling inklusif dan solutif bagi Pak Ardi adalah...",
            ans: "Menyediakan stasiun belajar (learning station) dengan tablet sekolah/kartu bacaan ringkas selama 10 menit awal bagi 6 murid tersebut sebelum masuk aktivitas diskusi proyek",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan stasiun belajar (learning station) dengan tablet sekolah/kartu bacaan ringkas selama 10 menit awal bagi 6 murid tersebut sebelum masuk aktivitas diskusi proyek", score: 1 },
                { text: "Meminta 6 murid tersebut berdiri di sudut kelas selama diskusi berlangsung sebagai konsekuensi ketidakdisiplinan", score: 0 },
                { text: "Membatalkan seluruh rencana diskusi kelompok dan kembali berceramah penuh selama 2 jam pelajaran", score: 0 },
                { text: "Mengurangi nilai rapor 6 murid tersebut secara langsung karena tidak mengikuti instruksi daring", score: 0 },
                { text: "Membiarkan 6 murid tersebut bergabung dalam kelompok tanpa bekal materi awal apa pun", score: 0 }
            ]),
            exp: "Dalam implementasi <strong>Flipped Classroom</strong> di jenjang SD, guru harus mengantisipasi kesenjangan akses teknologi (<em>digital divide</em>) dengan menyediakan fasilitas akses alternatif di kelas (<em>in-class flip / learning station</em>) agar semua murid memiliki kesiapan belajar setara sebelum aktivitas tingkat tinggi.",
            cat: "Pedagogik - Model Pembelajaran (Flipped Classroom)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - PEMBELAJARAN TEMATIK TERPADU:</strong><br>Bu Nina merancang pembelajaran tematik kelas III SD dengan tema <em>'Pertumbuhan dan Perkembangan Makhluk Hidup'</em>. Ia memadukan muatan Bahasa Indonesia (menulis laporan pengamatan pertumbuhan kacang hijau), Matematika (mengukur tinggi kecambah dalam satuan \\( \\text{cm} \\) dan \\( \\text{mm} \\)), serta SBdP (membuat kolase biji-bijian). Karakteristik utama pembelajaran tematik terpadu yang tercermin dalam rancangan tersebut adalah...",
            ans: "Holistik dan bermakna, karena satu fenomena nyata dikaji dari berbagai sudut pandang disiplin ilmu secara menyatu tanpa sekat kaku",
            opts: cleanAndValidateOptions([
                { text: "Holistik dan bermakna, karena satu fenomena nyata dikaji dari berbagai sudut pandang disiplin ilmu secara menyatu tanpa sekat kaku", score: 1 },
                { text: "Fragmentatif, karena setiap mata pelajaran diajarkan secara terpisah berdasarkan jam lonceng", score: 0 },
                { text: "Kompetitif, karena menuntut murid menguasai hafalan definisi ilmiah biologi tingkat lanjut", score: 0 },
                { text: "Linier kaku, karena urutan materi harus selalu dimulai dari Matematika sebelum Bahasa Indonesia", score: 0 },
                { text: "Mekanistik, karena fokus utamanya adalah menghasilkan kolase yang seragam antarsemua murid", score: 0 }
            ]),
            exp: "Pembelajaran tematik terpadu di SD bersifat <strong>holistik, berpusat pada murid, memberikan pengalaman langsung, dan pemisahan antar-mata pelajaran tidak begitu jelas</strong> karena diikat oleh satu tema kontekstual yang bermakna.",
            cat: "Pedagogik - Pembelajaran Tematik"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - PEMBELAJARAN BERDIFERENSIASI (KONTEN):</strong><br>Pada pembelajaran Bahasa Indonesia kelas IV SD tentang mengidentifikasi ide pokok teks informatif, Bu Maya melakukan asesmen diagnostik awal. Hasilnya menunjukkan: kelompok A sudah lancar membaca teks panjang kompleks, kelompok B mampu memahami paragraf pendek dengan bantuan gambar, dan kelompok C masih mengeja kalimat sederhana. Strategi <strong>diferensiasi konten</strong> yang paling tepat dilakukan Bu Maya adalah...",
            ans: "Menyediakan tiga tingkat kompleksitas bacaan bertema sama (teks artikel utuh, teks paragraf bergambar, dan kartu kalimat bertahap) sesuai tingkat kesiapan membaca murid",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan tiga tingkat kompleksitas bacaan bertema sama (teks artikel utuh, teks paragraf bergambar, dan kartu kalimat bertahap) sesuai tingkat kesiapan membaca murid", score: 1 },
                { text: "Memberikan teks bacaan yang sama persis untuk seluruh kelas namun kelompok C diberi waktu ujian dua kali lebih lama", score: 0 },
                { text: "Meminta kelompok C menyalin teks dari papan tulis sementara kelompok A dan B berdiskusi menentukan ide pokok", score: 0 },
                { text: "Menurunkan tujuan pembelajaran kelompok C sehingga tidak perlu belajar menentukan ide pokok sama sekali", score: 0 },
                { text: "Meminta orang tua kelompok C membelikan buku bacaan tambahan untuk dipelajari sendiri di rumah", score: 0 }
            ]),
            exp: "<strong>Diferensiasi konten</strong> berkaitan dengan <em>apa</em> yang dipelajari murid dengan menyesuaikan tingkat kompleksitas materi dan format penyajian berdasarkan kesiapan belajar (<em>readiness</em>) murid tanpa menurunkan standar kompetensi esensialnya.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - PEMBELAJARAN BERDIFERENSIASI (PROSES):</strong><br>Pak Rian mengajar Matematika kelas V SD materi volume balok \\( (V = p \\times l \\times t) \\). Ia memetakan profil belajar murid: ada murid kinestetik yang perlu memanipulasi benda konkret, murid visual yang terbantu dengan jaring-jaring dan diagram warna, serta murid logis-abstrak yang siap langsung menyelesaikan soal penalaran. Bentuk <strong>diferensiasi proses</strong> yang paling sesuai adalah...",
            ans: "Menyediakan pos kubus satuan untuk menyusun balok nyata, lembar eksplorasi gambar bergrid untuk kelompok visual, dan tantangan soal pemecahan masalah untuk kelompok abstrak",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan pos kubus satuan untuk menyusun balok nyata, lembar eksplorasi gambar bergrid untuk kelompok visual, dan tantangan soal pemecahan masalah untuk kelompok abstrak", score: 1 },
                { text: "Membebaskan murid memilih apakah mereka ingin membuat video TikTok, komik, atau laporan tertulis di akhir bab", score: 0 },
                { text: "Menata tempat duduk berkelompok berdasarkan nilai rapor semester lalu dari peringkat tertinggi ke terendah", score: 0 },
                { text: "Menjelaskan rumus volume balok hanya dengan metode ceramah agar semua murid mendapat perlakuan adil", score: 0 },
                { text: "Memberikan tugas rumah sebanyak 30 soal latihan hitungan perkalian tiga bilangan kepada seluruh kelas", score: 0 }
            ]),
            exp: "<strong>Diferensiasi proses</strong> berfokus pada <em>bagaimana</em> murid memaknai dan mengolah konsep (aktivitas belajar berjenjang/<em>tiered activities</em>, penggunaan manipulatif konkret, atau scaffolding berbeda) sesuai profil belajar dan kesiapannya. (Pilihan bebas membuat video/komik/laporan adalah diferensiasi produk).",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - PEMBELAJARAN BERDIFERENSIASI (PRODUK):</strong><br>Di akhir tema IPAS kelas VI SD mengenai pelestarian hewan langka Indonesia, Bu Dita ingin menilai pemahaman murid tentang penyebab kepunahan dan upaya pelestariannya. Untuk mengakomodasi keragaman minat dan bakat murid tanpa mengurangi ketajaman kriteria penilaian, penerapan <strong>diferensiasi produk</strong> yang tepat adalah...",
            ans: "Memberikan kebebasan memilih bentuk karya (poster kampanye, rekaman siniar/podcast singkat, cerita bergambar, atau presentasi lisan) dengan satu rubrik kriteria konten yang sama",
            opts: cleanAndValidateOptions([
                { text: "Memberikan kebebasan memilih bentuk karya (poster kampanye, rekaman siniar/podcast singkat, cerita bergambar, atau presentasi lisan) dengan satu rubrik kriteria konten yang sama", score: 1 },
                { text: "Mewajibkan semua murid menulis esai 5 halaman agar penilaian objektif dan mudah dikoreksi guru", score: 0 },
                { text: "Membebaskan murid memilih topik bebas di luar materi hewan langka asalkan karyanya terlihat indah", score: 0 },
                { text: "Memberikan nilai lebih tinggi secara otomatis kepada murid yang membuat produk berbasis digital dibandingkan gambar tangan", score: 0 },
                { text: "Menilai produk murid tanpa menggunakan rubrik agar guru lebih fleksibel memberi nilai kasihan", score: 0 }
            ]),
            exp: "<strong>Diferensiasi produk</strong> memberi pilihan kepada murid tentang cara mendemonstrasikan pemahaman mereka (berdasarkan minat dan profil belajar), namun tetap berpatokan pada <strong>rubrik penilaian yang jelas dan setara</strong> terkait penguasaan tujuan pembelajaran.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - UNIVERSAL DESIGN FOR LEARNING (UDL):</strong><br>Perhatikan kerangka tiga prinsip utama <em>Universal Design for Learning (UDL)</em> pada diagram berikut:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='100' viewBox='0 0 330 100' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='18' width='96' height='64' rx='8' fill='#4F46E5'/><text x='58' y='40' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>Multiple Means of</text><text x='58' y='53' fill='#FDE047' font-size='9' font-weight='bold' text-anchor='middle'>Engagement</text><text x='58' y='68' fill='#E0E7FF' font-size='7.5' text-anchor='middle'>(The 'Why')</text><rect x='117' y='18' width='96' height='64' rx='8' fill='#059669'/><text x='165' y='40' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>Multiple Means of</text><text x='165' y='53' fill='#FDE047' font-size='9' font-weight='bold' text-anchor='middle'>Representation</text><text x='165' y='68' fill='#D1FAE5' font-size='7.5' text-anchor='middle'>(The 'What')</text><rect x='224' y='18' width='96' height='64' rx='8' fill='#DB2777'/><text x='272' y='40' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>Multiple Means of</text><text x='272' y='53' fill='#FDE047' font-size='9' font-weight='bold' text-anchor='middle'>Action &amp; Expression</text><text x='272' y='68' fill='#FCE7F3' font-size='7.5' text-anchor='middle'>(The 'How')</text></svg></div>Di kelas IV SD tempat Bu Lilis mengajar, terdapat seorang murid dengan hambatan pendengaran ringan (<em>hard of hearing</em>) dan dua murid dengan kecenderungan disleksia. Saat menyajikan materi baru, Bu Lilis melengkapi buku teks dengan video bersari kata (<em>closed caption</em>), infografis visual, serta audio pembaca layar. Tindakan Bu Lilis tersebut merupakan implementasi prinsip UDL pada pilar...",
            ans: "Multiple Means of Representation (Beragam Cara Penyajian Informasi)",
            opts: cleanAndValidateOptions([
                { text: "Multiple Means of Representation (Beragam Cara Penyajian Informasi)", score: 1 },
                { text: "Multiple Means of Action and Expression (Beragam Cara Bertindak dan Berekspresi)", score: 0 },
                { text: "Multiple Means of Engagement (Beragam Cara Pelibatan Motivasi)", score: 0 },
                { text: "Summative Standardized Testing (Pengujian Terstandar Sumatif)", score: 0 },
                { text: "Segregated Special Education (Pendidikan Khusus Terpisah)", score: 0 }
            ]),
            exp: "Prinsip <strong>Multiple Means of Representation</strong> dalam UDL berfokus pada penyediaan berbagai modalitas dan format penyajian informasi (teks, visual, audio, takarir/caption) sejak tahap perencanaan agar semua murid dengan beragam kondisi sensorik dan kognitif dapat mengakses materi tanpa hambatan.",
            cat: "Pedagogik - Pendidikan Inklusif (UDL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - TEACHING AT THE RIGHT LEVEL (TaRL):</strong><br>Pada awal tahun ajaran di kelas IV SD, Pak Bima melakukan asesmen awal numerasi sederhana. Hasilnya mengejutkan: meskipun secara administratif seluruh murid duduk di kelas IV, terdapat 7 murid yang belum memahami nilai tempat puluhan dan pengurangan meminjam, 14 murid sudah menguasai operasi dasar namun kesulitan pada perkalian bersusun, dan 9 murid lainnya sudah mahir soal cerita multi-langkah. Berdasarkan pendekatan <strong>Teaching at the Right Level (TaRL)</strong>, langkah pembelajaran paling tepat yang harus dilakukan Pak Bima adalah...",
            ans: "Mengelompokkan murid secara fleksibel berdasarkan tingkat capaian kemampuan aktualnya (bukan usia/kelas) untuk memberikan intervensi terarah hingga fondasi numerasi tuntas",
            opts: cleanAndValidateOptions([
                { text: "Mengelompokkan murid secara fleksibel berdasarkan tingkat capaian kemampuan aktualnya (bukan usia/kelas) untuk memberikan intervensi terarah hingga fondasi numerasi tuntas", score: 1 },
                { text: "Tetap mengajarkan materi pecahan dan desimal kelas IV sesuai buku paket agar target kurikulum selesai tepat waktu", score: 0 },
                { text: "Mengembalikan 7 murid yang belum lancar pengurangan ke bangku kelas II SD secara administratif", score: 0 },
                { text: "Meminta 9 murid yang sudah mahir untuk mengerjakan soal sendiri tanpa bimbingan sementara guru fokus menyalin catatan", score: 0 },
                { text: "Memberikan les tambahan berbayar di luar jam sekolah khusus bagi 7 murid yang tertinggal", score: 0 }
            ]),
            exp: "Pendekatan <strong>Teaching at the Right Level (TaRL)</strong> menempatkan pengajaran pada tingkat kemampuan aktual peserta didik (bukan semata-mata tingkatan kelas/usia). Murid dikelompokkan berdasarkan fase capaian asesmen awal untuk memperkuat fondasi literasi/numerasi secara bertahap dan dinamis.",
            cat: "Pedagogik - Pendekatan TaRL"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - PENDIDIKAN INKLUSIF (AKOMODASI & MODIFIKASI):</strong><br>Di kelas III SD inklusi, terdapat murid penyandang disabilitas intelektual ringan (tunagrahita ringan) yang memiliki hambatan dalam pemrosesan abstrak, namun antusias mengikuti kegiatan kelas. Pada pelajaran IPA materi bagian-bagian tumbuhan dan fungsinya, penyesuaian kurikulum (<em>modifikasi dan akomodasi</em>) yang paling tepat dilakukan guru dalam Program Pembelajaran Individual (PPI) adalah...",
            ans: "Menyederhanakan capaian menjadi mengenali bagian utama tumbuhan menggunakan tanaman asli di halaman sekolah dan mencocokkan kartu bergambar",
            opts: cleanAndValidateOptions([
                { text: "Menyederhanakan capaian menjadi mengenali bagian utama tumbuhan menggunakan tanaman asli di halaman sekolah dan mencocokkan kartu bergambar", score: 1 },
                { text: "Meminta murid tersebut duduk di ruang perpustakaan sendirian setiap jam pelajaran IPA berlangsung", score: 0 },
                { text: "Mewajibkan murid tersebut menghafal istilah ilmiah jaringan xilem dan floem sama seperti teman sekelasnya", score: 0 },
                { text: "Memberikan nilai ketuntasan minimal secara otomatis tanpa melibatkan murid dalam aktivitas belajar apa pun", score: 0 },
                { text: "Meminta orang tua mendampingi penuh di samping bangku murid dan menuliskan seluruh jawaban LKS", score: 0 }
            ]),
            exp: "Dalam <strong>pendidikan inklusif</strong>, peserta didik dengan hambatan intelektual memerlukan <strong>modifikasi kurikulum</strong> (penyesuaian tingkat kompleksitas tujuan dan materi pada konsep esensial konkret) serta <strong>akomodasi media</strong> (benda nyata dan kartu visual) melalui PPI agar tetap berpartisipasi bermakna bersama teman sebayanya.",
            cat: "Pedagogik - Pendidikan Inklusif"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - SINTAKS PBL (ANALISIS & EVALUASI):</strong><br>Setelah kelompok-kelompok murid kelas V SD selesai mempresentasikan solusi poster hemat energi listrik dalam model <em>Problem Based Learning</em>, Bu Wulan memandu sesi tanya jawab kritis, meminta setiap kelompok merefleksikan kendala selama penyelidikan, serta menyimpulkan konsep perpindahan dan penghematan energi bersama-sama. Kegiatan yang dilakukan Bu Wulan berada pada fase...",
            ans: "Menganalisis dan mengevaluasi proses pemecahan masalah",
            opts: cleanAndValidateOptions([
                { text: "Menganalisis dan mengevaluasi proses pemecahan masalah", score: 1 },
                { text: "Orientasi peserta didik pada masalah", score: 0 },
                { text: "Mengorganisasikan peserta didik untuk belajar", score: 0 },
                { text: "Membimbing penyelidikan individu maupun kelompok", score: 0 },
                { text: "Stimulasi awal dan apersepsi prasyarat", score: 0 }
            ]),
            exp: "Fase kelima (terakhir) dalam <strong>Problem Based Learning</strong> adalah <strong>Menganalisis dan mengevaluasi proses pemecahan masalah</strong>, di mana guru membantu murid melakukan refleksi dan evaluasi terhadap penyelidikan serta proses berpikir yang telah mereka gunakan.",
            cat: "Pedagogik - Model Pembelajaran (PBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - PjBL & ASESMEN OTENTIK:</strong><br>Pak Guntur melaksanakan pembelajaran berbasis proyek (PjBL) di kelas VI SD dengan produk akhir berupa <em>'Buku Saku Pertolongan Pertama pada Kecelakaan (P3K) di Sekolah'</em>. Dalam merancang penilaian proyek tersebut, instrumen asesmen paling komprehensif yang sebaiknya digunakan Pak Guntur adalah...",
            ans: "Rubrik penilaian holistik dan analitik yang menilai tahap perencanaan, kolaborasi proses kerja kelompok, akurasi isi medis dasar, serta keterbacaan produk buku saku",
            opts: cleanAndValidateOptions([
                { text: "Rubrik penilaian holistik dan analitik yang menilai tahap perencanaan, kolaborasi proses kerja kelompok, akurasi isi medis dasar, serta keterbacaan produk buku saku", score: 1 },
                { text: "Tes pilihan ganda 20 butir di akhir semester tanpa memeriksa proses pembuatan buku saku", score: 0 },
                { text: "Penilaian tunggal yang hanya melihat keindahan sampul dan ketebalan kertas buku saku", score: 0 },
                { text: "Daftar hadir harian kelompok selama proyek berlangsung sebagai satu-satunya komponen nilai", score: 0 },
                { text: "Penilaian antarteman tanpa panduan kriteria sehingga murid saling memberi nilai sempurna", score: 0 }
            ]),
            exp: "Penilaian dalam <strong>Project Based Learning (PjBL)</strong> bersifat autentik dan menyeluruh, mencakup <strong>penilaian proses</strong> (perencanaan, kolaborasi, ketekunan) dan <strong>penilaian produk/presentasi</strong> menggunakan rubrik yang terukur.",
            cat: "Pedagogik - Model Pembelajaran (PjBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - DISCOVERY LEARNING (PERBEDAAN DENGAN INQUIRY):</strong><br>Bu Tari membandingkan penerapan <em>Discovery Learning</em> dan <em>Guided Inquiry</em> pada materi sifat-sifat magnet di kelas IV SD. Dalam penerapan <em>Discovery Learning</em> yang terstruktur untuk usia SD, peran utama guru saat murid melakukan eksperimen mendekatkan magnet ke berbagai benda (klip kertas, pensil kayu, uang logam, penghapus karet) adalah...",
            ans: "Menyediakan lembar panduan eksperimen terarah dan pertanyaan pancingan agar murid menemukan sendiri konsep benda magnetis dan nonmagnetis",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan lembar panduan eksperimen terarah dan pertanyaan pancingan agar murid menemukan sendiri konsep benda magnetis dan nonmagnetis", score: 1 },
                { text: "Menuliskan daftar benda magnetis dan nonmagnetis di papan tulis terlebih dahulu sebelum murid memegang magnet", score: 0 },
                { text: "Membiarkan murid bermain magnet tanpa panduan sama sekali dan tidak melakukan konfirmasi konsep di akhir", score: 0 },
                { text: "Mendemonstrasikan seluruh percobaan sendirian di meja guru sementara murid mencatat dari tempat duduk", score: 0 },
                { text: "Menghukum kelompok yang keliru memprediksi hipotesis awal sebelum percobaan dilakukan", score: 0 }
            ]),
            exp: "Dalam <strong>Discovery Learning</strong>, konsep/prinsip yang akan ditemukan sudah direkayasa dan diarahkan oleh guru melalui <em>scaffolding</em> (LKS terpandu dan pertanyaan pemantik) sehingga murid mengalami proses penemuan terbimbing tanpa tersesat dalam miskonsepsi.",
            cat: "Pedagogik - Model Pembelajaran (Discovery)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - JIGSAW (PENGELOLAAN KELAS):</strong><br>Saat menerapkan model kooperatif tipe <em>Jigsaw</em> di kelas V SD pada materi Peristiwa Sekitar Proklamasi Kemerdekaan, Bu Intan mendapati satu 'Kelompok Ahli' yang membahas Peristiwa Rengasdengklok tampak kebingungan dan pasif karena sumber bacaan terlalu padat. Intervensi pedagogis paling tepat yang dilakukan Bu Intan adalah...",
            ans: "Mendatangi kelompok ahli tersebut untuk memberikan scaffolding berupa pertanyaan kunci dan garis besar alur peristiwa agar mereka siap menjelaskannya kembali di kelompok asal",
            opts: cleanAndValidateOptions([
                { text: "Mendatangi kelompok ahli tersebut untuk memberikan scaffolding berupa pertanyaan kunci dan garis besar alur peristiwa agar mereka siap menjelaskannya kembali di kelompok asal", score: 1 },
                { text: "Membubarkan kelompok ahli tersebut dan mengganti subtopik Rengasdengklok dengan materi lain yang lebih mudah", score: 0 },
                { text: "Menunjuk satu murid paling pintar di kelompok tersebut untuk mengerjakan semuanya sementara anggota lain diam", score: 0 },
                { text: "Memarahi anggota kelompok ahli di depan kelas karena lambat memahami bacaan sejarah", score: 0 },
                { text: "Langsung menyuruh mereka kembali ke kelompok asal meskipun belum memahami materi Rengasdengklok", score: 0 }
            ]),
            exp: "Keberhasilan <strong>Jigsaw</strong> sangat bergantung pada penguasaan materi di <em>Kelompok Ahli</em>. Guru berperan sebagai fasilitator aktif yang memantau tiap kelompok ahli dan memberikan <strong>scaffolding</strong> saat terjadi hambatan pemahaman sebelum mereka kembali ke kelompok asal.",
            cat: "Pedagogik - Model Pembelajaran (Jigsaw)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - KOMPONEN CTL (MODELING & INQUIRY):</strong><br>Perhatikan skema 7 komponen utama <em>Contextual Teaching and Learning (CTL)</em> berikut:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='95' viewBox='0 0 330 95' xmlns='http://www.w3.org/2000/svg'><rect x='8' y='12' width='74' height='30' rx='5' fill='#EEF2FF' stroke='#4F46E5' stroke-width='1.5'/><text x='45' y='30' fill='#1E1B4B' font-size='8' font-weight='bold' text-anchor='middle'>Constructivism</text><rect x='88' y='12' width='74' height='30' rx='5' fill='#EEF2FF' stroke='#4F46E5' stroke-width='1.5'/><text x='125' y='30' fill='#1E1B4B' font-size='8' font-weight='bold' text-anchor='middle'>Inquiry</text><rect x='168' y='12' width='74' height='30' rx='5' fill='#EEF2FF' stroke='#4F46E5' stroke-width='1.5'/><text x='205' y='30' fill='#1E1B4B' font-size='8' font-weight='bold' text-anchor='middle'>Questioning</text><rect x='248' y='12' width='74' height='30' rx='5' fill='#EEF2FF' stroke='#4F46E5' stroke-width='1.5'/><text x='285' y='30' fill='#1E1B4B' font-size='8' font-weight='bold' text-anchor='middle'>Learning Comm.</text><rect x='35' y='52' width='80' height='30' rx='5' fill='#FCE7F3' stroke='#DB2777' stroke-width='1.5'/><text x='75' y='70' fill='#831843' font-size='8' font-weight='bold' text-anchor='middle'>Modeling</text><rect x='125' y='52' width='80' height='30' rx='5' fill='#FCE7F3' stroke='#DB2777' stroke-width='1.5'/><text x='165' y='70' fill='#831843' font-size='8' font-weight='bold' text-anchor='middle'>Reflection</text><rect x='215' y='52' width='90' height='30' rx='5' fill='#FCE7F3' stroke='#DB2777' stroke-width='1.5'/><text x='260' y='70' fill='#831843' font-size='8' font-weight='bold' text-anchor='middle'>Authentic Assess.</text></svg></div>Dalam pembelajaran Bahasa Indonesia kelas IV SD tentang teknik wawancara, Pak Yoga mengundang seorang jurnalis lokal ke kelas untuk memperagakan cara mengajukan pertanyaan sopan dan mencatat jawaban narasumber sebelum murid mempraktikkannya di lingkungan sekolah. Komponen CTL yang secara spesifik diwujudkan Pak Yoga adalah...",
            ans: "Modeling (Pemodelan)",
            opts: cleanAndValidateOptions([
                { text: "Modeling (Pemodelan)", score: 1 },
                { text: "Authentic Assessment (Penilaian Autentik)", score: 0 },
                { text: "Reflection (Refleksi Akhir)", score: 0 },
                { text: "Rote Drilling (Latihan Hafalan)", score: 0 },
                { text: "Summative Grading (Pemeringkatan Nilai)", score: 0 }
            ]),
            exp: "Komponen <strong>Modeling (Pemodelan)</strong> dalam CTL berarti menghadirkan model/contoh nyata yang dapat ditiru dan dipelajari murid sebelum praktik mandiri. Model tidak harus selalu guru, melainkan dapat melibatkan murid lain atau narasumber ahli/praktisi.",
            cat: "Pedagogik - Pendekatan Pembelajaran (CTL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - FLIPPED CLASSROOM (AKTIVITAS TATAP MUKA):</strong><br>Bu Rina menerapkan <em>Flipped Classroom</em> pada pelajaran Matematika kelas VI SD materi pengolahan data (mean, median, modus). Murid telah mempelajari definisi dan rumus dasar melalui video interaktif di rumah. Agar waktu tatap muka di kelas benar-benar optimal sesuai filosofi <em>Flipped Classroom</em>, kegiatan utama yang sebaiknya dirancang Bu Rina di kelas adalah...",
            ans: "Memfasilitasi murid bekerja dalam kelompok kecil untuk mengumpulkan data nyata teman sekelas, menganalisis ukuran pemusatan data, dan mempresentasikan interpretasinya",
            opts: cleanAndValidateOptions([
                { text: "Memfasilitasi murid bekerja dalam kelompok kecil untuk mengumpulkan data nyata teman sekelas, menganalisis ukuran pemusatan data, dan mempresentasikan interpretasinya", score: 1 },
                { text: "Memutar ulang video yang sama dari awal hingga akhir selama 45 menit di depan kelas", score: 0 },
                { text: "Mendiktekan kembali rumus mean, median, dan modus agar murid menyalinnya di buku catatan", score: 0 },
                { text: "Memberikan ulangan harian mendadak tanpa diskusi atau tanya jawab klarifikasi konsep", score: 0 },
                { text: "Menugaskan murid membaca buku paket dalam diam selama seluruh jam pelajaran berlangsung", score: 0 }
            ]),
            exp: "Filosofi <strong>Flipped Classroom</strong> memindahkan transfer pengetahuan tingkat rendah (<em>C1-C2: mengingat dan memahami</em>) ke ruang belajar mandiri sebelum kelas, sehingga waktu tatap muka di kelas didedikasikan untuk <strong>pembelajaran aktif dan berpikir tingkat tinggi (C3-C6)</strong> dengan bimbingan langsung guru.",
            cat: "Pedagogik - Model Pembelajaran (Flipped Classroom)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - PEMBELAJARAN TEMATIK (JARING-JARING TEMA):</strong><br>Dalam merancang pembelajaran tematik kelas II SD tema <em>'Hidup Bersih dan Sehat'</em>, Pak Fauzan menghubungkan Kompetensi Dasar/Tujuan Pembelajaran dari PPKn (kebersamaan dalam keberagaman di rumah), Bahasa Indonesia (kosakata lingkungan sehat), dan Matematika (ruas garis pada bangun datar alat kebersihan seperti serbet dan penggaris segitiga). Prinsip penggalian tema yang wajib diperhatikan Pak Fauzan agar pemaduan tersebut tidak terkesan dipaksakan (<em>artifisial</em>) adalah...",
            ans: "Tema harus dekat dengan dunia pengalaman sehari-hari anak, cukup luas untuk memayungi tujuan tiap muatan secara alami, dan tidak memaksakan muatan yang tidak relevan",
            opts: cleanAndValidateOptions([
                { text: "Tema harus dekat dengan dunia pengalaman sehari-hari anak, cukup luas untuk memayungi tujuan tiap muatan secara alami, dan tidak memaksakan muatan yang tidak relevan", score: 1 },
                { text: "Semua mata pelajaran wajib dimasukkan ke dalam satu hari meskipun topiknya sama sekali tidak berkaitan", score: 0 },
                { text: "Tema dipilih berdasarkan istilah akademik abstrak agar murid terbiasa dengan bahasa ilmiah", score: 0 },
                { text: "Urutan penyampaian materi harus selalu memisahkan nama mata pelajaran secara eksplisit di setiap pergantian aktivitas", score: 0 },
                { text: "Tema hanya berlaku untuk kegiatan seni dan olahraga sedangkan Matematika diajarkan terpisah penuh", score: 0 }
            ]),
            exp: "Prinsip penggalian tema dalam <strong>pembelajaran tematik</strong> menekankan kedekatan dengan kehidupan anak, kesesuaian dengan tingkat perkembangan, serta <strong>keterpaduan alami (bukan pemaksaan artifisial)</strong> antar-muatan pelajaran.",
            cat: "Pedagogik - Pembelajaran Tematik"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - PEMBELAJARAN BERDIFERENSIASI (LINGKUNGAN BELAJAR):</strong><br>Di kelas I SD, Pak Danu menyadari bahwa beberapa murid mudah teralihkan perhatiannya oleh keramaian saat membaca mandiri, sementara murid lain justru lebih bersemangat ketika berdiskusi berpasangan di karpet baca. Upaya <strong>diferensiasi lingkungan belajar</strong> yang paling tepat dilakukan Pak Danu adalah...",
            ans: "Menata ruang kelas dengan zona belajar fleksibel (pojok baca tenang dengan penyekat visual dan area karpet diskusi) disertai kesepakatan aturan penggunaan masing-masing zona",
            opts: cleanAndValidateOptions([
                { text: "Menata ruang kelas dengan zona belajar fleksibel (pojok baca tenang dengan penyekat visual dan area karpet diskusi) disertai kesepakatan aturan penggunaan masing-masing zona", score: 1 },
                { text: "Mengunci pintu kelas dan melarang seluruh murid berbicara sepatah kata pun selama jam pelajaran", score: 0 },
                { text: "Mengeluarkan murid yang mudah teralihkan ke teras kelas agar tidak mengganggu teman lainnya", score: 0 },
                { text: "Mempertahankan formasi bangku berbaris kaku menghadap papan tulis sepanjang tahun ajaran", score: 0 },
                { text: "Membebaskan murid berlarian di dalam kelas tanpa batas waktu maupun aturan transisi", score: 0 }
            ]),
            exp: "<strong>Diferensiasi lingkungan belajar</strong> mencakup penataan fisik dan iklim sosio-emosional kelas yang fleksibel (misalnya zona tenang dan zona kolaboratif) untuk mendukung beragam kebutuhan konsentrasi dan kenyamanan belajar murid.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - UDL (MULTIPLE MEANS OF ACTION & EXPRESSION):</strong><br>Pada tugas refleksi pemahaman materi IPAS kelas V SD tentang siklus air, Bu Vina menerapkan prinsip ketiga <em>Universal Design for Learning (UDL)</em>, yaitu <em>Multiple Means of Action and Expression</em>. Di kelasnya terdapat murid dengan hambatan motorik halus (kesulitan menulis cepat dengan pensil) serta murid yang sangat ekspresif secara lisan. Bentuk fasilitasi UDL yang tepat adalah...",
            ans: "Menyediakan pilihan alat dan cara menunjukkan pemahaman, seperti merekam penjelasan audio, menyusun bagan digital seret-lepas (drag-and-drop), atau menggambar skema berlabel",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan pilihan alat dan cara menunjukkan pemahaman, seperti merekam penjelasan audio, menyusun bagan digital seret-lepas (drag-and-drop), atau menggambar skema berlabel", score: 1 },
                { text: "Mewajibkan tulisan tangan rapi minimal dua halaman sebagai syarat mutlak kelulusan bab siklus air", score: 0 },
                { text: "Menyediakan video animasi bersari kata dan buku teks berhuruf besar saat guru menjelaskan materi", score: 0 },
                { text: "Memberikan stiker bintang kepada murid yang duduk paling diam selama guru berceramah", score: 0 },
                { text: "Mengurangi jumlah soal ujian tertulis dari 20 menjadi 5 soal pilihan ganda untuk semua murid", score: 0 }
            ]),
            exp: "Prinsip <strong>Multiple Means of Action and Expression</strong> dalam UDL berfokus pada pemberian beragam sarana fisik, teknologi asistif, dan cara bagi murid untuk menavigasi lingkungan belajar serta mengekspresikan apa yang mereka ketahui (mengatasi hambatan motorik atau ekspresi tulis).",
            cat: "Pedagogik - Pendidikan Inklusif (UDL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - SIKLUS IMPLEMENTASI TaRL:</strong><br>Perhatikan bagan siklus pembelajaran <em>Teaching at the Right Level (TaRL)</em> berikut:<div style='margin: 12px 0; text-align: center;'><svg width='320' height='105' viewBox='0 0 320 105' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='32' width='82' height='40' rx='6' fill='#4F46E5'/><text x='51' y='50' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>1. Asesmen</text><text x='51' y='62' fill='#FDE047' font-size='8' text-anchor='middle'>Diagnostik Awal</text><path d='M 95 52 L 116 52' stroke='#1E293B' stroke-width='2'/><rect x='119' y='32' width='82' height='40' rx='6' fill='#059669'/><text x='160' y='50' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>2. Pengelompokan</text><text x='160' y='62' fill='#D1FAE5' font-size='8' text-anchor='middle'>Sesuai Level</text><path d='M 204 52 L 225 52' stroke='#1E293B' stroke-width='2'/><rect x='228' y='32' width='82' height='40' rx='6' fill='#DB2777'/><text x='269' y='50' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>3. Pembelajaran</text><text x='269' y='62' fill='#FCE7F3' font-size='8' text-anchor='middle'>Terdiferensiasi</text><path d='M 269 75 L 269 92 L 51 92 L 51 75' fill='none' stroke='#64748B' stroke-width='1.5' stroke-dasharray='4,3'/><text x='160' y='88' fill='#334155' font-size='7.5' font-weight='bold' text-anchor='middle'>Asesmen Formatif Berkala &amp; Perpindahan Kelompok Dinamis</text></svg></div>Mengapa garis panah bawah pada siklus TaRL bersifat dinamis (asesmen formatif berkala dan perpindahan kelompok)?",
            ans: "Karena pengelompokan TaRL tidak bersifat label permanen; murid yang telah menguasai fondasi pada levelnya segera dipindahkan ke level berikutnya",
            opts: cleanAndValidateOptions([
                { text: "Karena pengelompokan TaRL tidak bersifat label permanen; murid yang telah menguasai fondasi pada levelnya segera dipindahkan ke level berikutnya", score: 1 },
                { text: "Karena guru wajib mengganti kelompok belajar setiap hari tanpa mempedulikan hasil asesmen murid", score: 0 },
                { text: "Karena murid di kelompok dasar sengaja dipertahankan di level rendah hingga akhir tahun ajaran", score: 0 },
                { text: "Karena asesmen formatif hanya bertujuan menyusun peringkat nilai rapor antar-murid sekelas", score: 0 },
                { text: "Karena kurikulum nasional melarang adanya kerja sama antara kelompok level atas dan level bawah", score: 0 }
            ]),
            exp: "Dalam <strong>TaRL</strong>, pengelompokan berdasarkan tingkat kemampuan (<em>leveling</em>) bersifat <strong>sementara dan dinamis</strong> (<em>flexible grouping</em>). Asesmen formatif berkala digunakan untuk memantau progres sehingga murid yang cepat berkembang dapat segera naik ke level kompetensi berikutnya tanpa stigma permanen.",
            cat: "Pedagogik - Pendekatan TaRL"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - INKLUSI (PERILAKU & AUTISME):</strong><br>Seorang murid kelas II SD dengan spektrum autisme (ASD) sering mengalami kecemasan dan tantrum ringan setiap kali jadwal pelajaran berubah mendadak (misalnya jam olahraga diganti pelajaran di kelas karena hujan). Strategi dukungan lingkungan inklusif paling efektif yang dapat diterapkan guru kelas adalah...",
            ans: "Menggunakan jadwal visual (visual schedule) di papan kelas dan memberikan peringatan transisi 5 menit sebelumnya setiap kali ada perubahan aktivitas",
            opts: cleanAndValidateOptions([
                { text: "Menggunakan jadwal visual (visual schedule) di papan kelas dan memberikan peringatan transisi 5 menit sebelumnya setiap kali ada perubahan aktivitas", score: 1 },
                { text: "Memulangkan murid tersebut setiap kali cuaca mendung agar tidak terjadi tantrum di sekolah", score: 0 },
                { text: "Menegur dengan suara keras agar murid belajar beradaptasi secara spontan dengan kejutan jadwal", score: 0 },
                { text: "Meminta teman-teman sekelas menjauhi murid tersebut saat ia mulai terlihat gelisah", score: 0 },
                { text: "Menghapus seluruh jadwal pelajaran harian agar murid tidak terpaku pada rutinitas tertentu", score: 0 }
            ]),
            exp: "Murid dengan spektrum autisme membutuhkan prediktabilitas dan kejelasan struktur. Penggunaan <strong>jadwal visual (visual schedule)</strong> serta <strong>isyarat transisi (transition warning)</strong> membantu mereka memproses perubahan situasi dengan tenang sehingga mencegah kecemasan berlebih.",
            cat: "Pedagogik - Pendidikan Inklusif"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - PERBEDAAN MENDASAR PBL DAN PjBL:</strong><br>Dalam rapat KKG Gugus SD, dua orang guru berdiskusi mengenai pemilihan model pembelajaran untuk tema <em>'Kesehatan Lingkungan'</em> di kelas V. Bu Ana ingin murid menyelidiki penyebab tingginya kasus demam berdarah (DBD) di kelurahan sekolah lalu merumuskan rekomendasi pencegahan berbasis data, sedangkan Pak Eko ingin murid merancang dan memproduksi alat perangkap nyamuk ramah lingkungan dari bahan daur ulang selama dua pekan. Pernyataan analisis yang paling tepat membedakan fokus kedua model tersebut adalah...",
            ans: "Bu Ana menerapkan PBL yang berfokus pada analisis dan solusi pemecahan masalah nyata, sedangkan Pak Eko menerapkan PjBL yang berfokus pada penciptaan produk nyata melalui tahapan proyek terstruktur",
            opts: cleanAndValidateOptions([
                { text: "Bu Ana menerapkan PBL yang berfokus pada analisis dan solusi pemecahan masalah nyata, sedangkan Pak Eko menerapkan PjBL yang berfokus pada penciptaan produk nyata melalui tahapan proyek terstruktur", score: 1 },
                { text: "Bu Ana menerapkan PjBL karena membutuhkan waktu singkat, sedangkan Pak Eko menerapkan PBL karena tidak menghasilkan karya", score: 0 },
                { text: "Keduanya menerapkan model Discovery Learning karena sama-sama dimulai dari fenomena alam", score: 0 },
                { text: "PBL hanya dapat digunakan pada mata pelajaran IPS sedangkan PjBL khusus untuk mata pelajaran SBdP", score: 0 },
                { text: "PBL tidak memerlukan kolaborasi kelompok sedangkan PjBL wajib dikerjakan secara individu", score: 0 }
            ]),
            exp: "Perbedaan utama <strong>PBL</strong> dan <strong>PjBL</strong>: PBL berpusat pada <em>pemecahan masalah autentik</em> (solusi dapat berupa gagasan, strategi, atau rekomendasi tindakan), sedangkan PjBL menuntut <em>perancangan dan pembuatan artefak/produk nyata</em> yang dikelola dalam rentang waktu proyek terstruktur.",
            cat: "Pedagogik - Model Pembelajaran (PBL & PjBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - PjBL (MONITORING & SCAFFOLDING):</strong><br>Pada minggu kedua proyek pembuatan <em>'Maket Ekosistem Sawah dan Jaring-Jaring Makanan'</em> di kelas V SD, Pak Reza mengamati satu kelompok masih belum menempelkan komponen produsen dan konsumen karena sibuk menghias bingkai alas karton. Langkah monitoring paling tepat yang harus dilakukan Pak Reza dalam sintaks PjBL adalah...",
            ans: "Mengecek lembar kemajuan (logbook) proyek kelompok tersebut, mengingatkan kembali rubrik kriteria esensial jaring-jaring makanan, dan membantu mereka membagi prioritas tugas",
            opts: cleanAndValidateOptions([
                { text: "Mengecek lembar kemajuan (logbook) proyek kelompok tersebut, mengingatkan kembali rubrik kriteria esensial jaring-jaring makanan, dan membantu mereka membagi prioritas tugas", score: 1 },
                { text: "Membiarkan saja hingga minggu ketiga lalu langsung memberi nilai nol karena konsep ekosistem tidak tampak", score: 0 },
                { text: "Mengambil alih pembuatan maket kelompok tersebut pada jam istirahat agar selesai tepat waktu", score: 0 },
                { text: "Mengubah rubrik penilaian menjadi penilaian kerajinan bingkai agar kelompok tersebut tetap lulus", score: 0 },
                { text: "Memindahkan ketua kelompok tersebut ke kelompok lain yang sudah hampir selesai", score: 0 }
            ]),
            exp: "Pada fase keempat PjBL (<strong>Memonitor keaktifan dan perkembangan proyek</strong>), guru tidak hanya menunggu hasil akhir, melainkan memantau <em>logbook</em> kemajuan dan memberikan umpan balik formatif agar murid tetap fokus pada substansi kompetensi yang dituju.",
            cat: "Pedagogik - Model Pembelajaran (PjBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - DISCOVERY LEARNING (PROBLEM STATEMENT):</strong><br>Bu Mira memulai pembelajaran IPA kelas V SD tentang perpindahan kalor dengan meletakkan tiga sendok berbeda bahan (logam, kayu, dan plastik) ke dalam gelas berisi air panas dengan mentega di ujung masing-masing tangkai sendok. Murid melihat mentega di sendok logam meleleh paling cepat. Setelah murid mengamati fenomena tersebut (<em>Stimulation</em>), langkah <strong>Problem Statement (Identifikasi Masalah)</strong> yang tepat difasilitasi Bu Mira adalah...",
            ans: "Membimbing murid merumuskan pertanyaan dugaan (hipotesis) mengenai mengapa kecepatan melelehnya mentega berbeda pada ketiga jenis bahan sendok",
            opts: cleanAndValidateOptions([
                { text: "Membimbing murid merumuskan pertanyaan dugaan (hipotesis) mengenai mengapa kecepatan melelehnya mentega berbeda pada ketiga jenis bahan sendok", score: 1 },
                { text: "Langsung mendefinisikan istilah konduktor dan isolator di papan tulis beserta 10 contoh bendanya", score: 0 },
                { text: "Meminta murid menyalin gambar gelas dan sendok dari buku paket tanpa berdiskusi", score: 0 },
                { text: "Memberikan soal evaluasi sumatif tentang rumus kalor jenis benda padat", score: 0 },
                { text: "Menyuruh murid membuang air panas dan mengganti topik pelajaran ke perubahan wujud gas", score: 0 }
            ]),
            exp: "Dalam <strong>Discovery Learning</strong>, setelah tahap <em>Stimulation</em> (pemberian rangsangan fenomena), murid masuk ke tahap <strong>Problem Statement</strong>, yakni mengidentifikasi pertanyaan penyelidikan dan merumuskan jawaban sementara (hipotesis) yang akan dibuktikan melalui pengumpulan data.",
            cat: "Pedagogik - Model Pembelajaran (Discovery)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - JIGSAW (PENILAIAN & AKUNTABILITAS INDIVIDU):</strong><br>Dalam model pembelajaran kooperatif tipe <em>Jigsaw</em>, sering muncul risiko bahwa satu murid hanya menguasai subtopik bagiannya sendiri dan mengabaikan penjelasan teman dari subtopik lain. Mekanisme bawaan dalam desain <em>Jigsaw</em> yang secara efektif mencegah hal tersebut adalah...",
            ans: "Pelaksanaan kuis/evaluasi individu yang mencakup seluruh subtopik materi, disertai pemberian penghargaan kelompok berdasarkan akumulasi peningkatan skor individu",
            opts: cleanAndValidateOptions([
                { text: "Pelaksanaan kuis/evaluasi individu yang mencakup seluruh subtopik materi, disertai pemberian penghargaan kelompok berdasarkan akumulasi peningkatan skor individu", score: 1 },
                { text: "Guru hanya menguji setiap murid pada subtopik yang menjadi keahliannya saja agar nilai kelas tinggi", score: 0 },
                { text: "Pelaksanaan ujian kelompok secara terbuka di mana ketua kelompok menuliskan seluruh jawaban", score: 0 },
                { text: "Penghapusan evaluasi tertulis sehingga penilaian cukup dilakukan melalui pengamatan keaktifan berbicara", score: 0 },
                { text: "Penunjukan satu perwakilan kelompok untuk menjawab seluruh pertanyaan guru di depan kelas", score: 0 }
            ]),
            exp: "<strong>Jigsaw</strong> memadukan ketergantungan positif dan akuntabilitas individu melalui <strong>kuis individu yang menguji keseluruhan materi</strong> serta sistem skor peningkatan individu (<em>individual improvement scores</em>) yang berkontribusi pada penghargaan tim.",
            cat: "Pedagogik - Model Pembelajaran (Jigsaw)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - CTL (LEARNING COMMUNITY & QUESTIONING):</strong><br>Pak Taufik mengajak murid kelas IV SD mengamati keanekaragaman serangga dan tumbuhan di kebun sekolah. Alih-alih langsung memberi tahu nama-nama makhluk hidup tersebut, Pak Taufik melatih murid saling mengajukan pertanyaan kritis dalam kelompok berpasangan dan mencatat hasil pengamatan bersama. Manfaat pedagogis utama dari kombinasi komponen <em>Questioning</em> dan <em>Learning Community</em> dalam CTL tersebut adalah...",
            ans: "Mendorong rasa ingin tahu ilmiah, melatih keterampilan berpikir kritis, serta membangun pengetahuan secara sosial melalui kolaborasi antarmurid",
            opts: cleanAndValidateOptions([
                { text: "Mendorong rasa ingin tahu ilmiah, melatih keterampilan berpikir kritis, serta membangun pengetahuan secara sosial melalui kolaborasi antarmurid", score: 1 },
                { text: "Mengurangi beban kerja guru dalam menyiapkan bahan ajar sehingga guru dapat beristirahat di ruang guru", score: 0 },
                { text: "Memastikan semua murid menghafal nama latin seluruh spesies serangga yang ada di kebun sekolah", score: 0 },
                { text: "Menciptakan persaingan ketat antarkelompok agar hanya kelompok tercepat yang mendapat pujian", score: 0 },
                { text: "Menghindari penggunaan buku referensi ilmiah karena pengalaman lapangan sudah cukup untuk semua materi", score: 0 }
            ]),
            exp: "Dalam <strong>CTL</strong>, komponen <em>Questioning</em> (bertanya) berguna untuk menggali informasi, mengecek pemahaman, dan memicu rasa ingin tahu, sedangkan <em>Learning Community</em> (masyarakat belajar) menekankan bahwa hasil belajar diperoleh melalui kerja sama dan berbagi pengetahuan antarteman.",
            cat: "Pedagogik - Pendekatan Pembelajaran (CTL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - FLIPPED CLASSROOM (DESAIN KONTEN PRA-KELAS):</strong><br>Bu Nadia berencana membuat video pembelajaran mandiri pra-kelas (<em>pre-class video</em>) untuk murid kelas V SD dalam kerangka <em>Flipped Classroom</em> pada topik siklus hidup hewan bermetamorfosis. Prinsip desain multimedia pembelajaran yang paling tepat diterapkan Bu Nadia agar murid SD tetap fokus dan memahami materi sebelum pertemuan kelas adalah...",
            ans: "Membuat video singkat berdurasi 5–7 menit, menyajikan satu konsep utama dengan visual animasi jelas, serta menyisipkan 2–3 pertanyaan cek pemahaman sederhana",
            opts: cleanAndValidateOptions([
                { text: "Membuat video singkat berdurasi 5–7 menit, menyajikan satu konsep utama dengan visual animasi jelas, serta menyisipkan 2–3 pertanyaan cek pemahaman sederhana", score: 1 },
                { text: "Merekam ceramah guru di depan papan tulis selama 40 menit penuh tanpa jeda maupun ilustrasi", score: 0 },
                { text: "Menautkan dokumen PDF berisi 25 halaman teks akademik untuk dibaca mandiri oleh murid kelas V SD", score: 0 },
                { text: "Memasukkan seluruh materi satu semester ke dalam satu video panjang agar orang tua tidak sering mengunduh", score: 0 },
                { text: "Menyajikan video tanpa audio maupun teks penjelasan agar murid menebak sendiri alur metamorfosis", score: 0 }
            ]),
            exp: "Berdasarkan teori beban kognitif (<em>Cognitive Load Theory</em>) untuk jenjang SD, video <strong>Flipped Classroom</strong> harus ringkas (\\( \\le 6\\text{--}8 \\) menit), terfokus pada satu konsep inti, memadukan visual dan narasi secara selaras, serta dilengkapi pertanyaan cek pemahaman singkat.",
            cat: "Pedagogik - Model Pembelajaran (Flipped Classroom)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - PEMBELAJARAN TEMATIK (MODEL CONNECTED VS WEBBED):</strong><br>Perhatikan dua ilustrasi pengorganisasian kurikulum terpadu berikut:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='115' viewBox='0 0 330 115' xmlns='http://www.w3.org/2000/svg'><circle cx='85' cy='58' r='24' fill='#4F46E5'/><text x='85' y='55' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>TEMA:</text><text x='85' y='66' fill='#FDE047' font-size='8' font-weight='bold' text-anchor='middle'>Lingkungan</text><line x1='65' y1='42' x2='35' y2='22' stroke='#4F46E5' stroke-width='1.5'/><rect x='8' y='8' width='48' height='18' rx='4' fill='#EEF2FF' stroke='#4F46E5'/><text x='32' y='20' fill='#1E1B4B' font-size='7.5' font-weight='bold' text-anchor='middle'>IPAS</text><line x1='105' y1='42' x2='135' y2='22' stroke='#4F46E5' stroke-width='1.5'/><rect x='114' y='8' width='48' height='18' rx='4' fill='#EEF2FF' stroke='#4F46E5'/><text x='138' y='20' fill='#1E1B4B' font-size='7.5' font-weight='bold' text-anchor='middle'>B. Indo</text><line x1='65' y1='74' x2='35' y2='92' stroke='#4F46E5' stroke-width='1.5'/><rect x='8' y='88' width='48' height='18' rx='4' fill='#EEF2FF' stroke='#4F46E5'/><text x='32' y='100' fill='#1E1B4B' font-size='7.5' font-weight='bold' text-anchor='middle'>Matematika</text><line x1='105' y1='74' x2='135' y2='92' stroke='#4F46E5' stroke-width='1.5'/><rect x='114' y='88' width='48' height='18' rx='4' fill='#EEF2FF' stroke='#4F46E5'/><text x='138' y='100' fill='#1E1B4B' font-size='7.5' font-weight='bold' text-anchor='middle'>SBdP</text><line x1='172' y1='10' x2='172' y2='105' stroke='#CBD5E1' stroke-width='1.5' stroke-dasharray='3,3'/><rect x='190' y='20' width='125' height='75' rx='8' fill='#FCE7F3' stroke='#DB2777' stroke-width='1.5'/><text x='252' y='38' fill='#831843' font-size='8.5' font-weight='bold' text-anchor='middle'>Satu Disiplin Ilmu</text><rect x='202' y='46' width='45' height='20' rx='4' fill='#FFFFFF' stroke='#DB2777'/><text x='224' y='59' fill='#831843' font-size='7.5' font-weight='bold' text-anchor='middle'>Pecahan</text><path d='M 247 56 L 262 56' stroke='#DB2777' stroke-width='1.5'/><rect x='262' y='46' width='45' height='20' rx='4' fill='#FFFFFF' stroke='#DB2777'/><text x='284' y='59' fill='#831843' font-size='7.5' font-weight='bold' text-anchor='middle'>Desimal</text><text x='252' y='83' fill='#9D174D' font-size='7.5' text-anchor='middle'>Keterkaitan Antarkonsep</text></svg></div>Berdasarkan klasifikasi keterpaduan kurikulum Robin Fogarty, skema di sebelah kiri yang umum digunakan pada pembelajaran tematik SD disebut model...",
            ans: "Webbed (Jaring Laba-Laba), yang menggunakan satu tema sentral untuk memadukan beberapa muatan pelajaran",
            opts: cleanAndValidateOptions([
                { text: "Webbed (Jaring Laba-Laba), yang menggunakan satu tema sentral untuk memadukan beberapa muatan pelajaran", score: 1 },
                { text: "Connected (Keterhubungan), yang hanya menghubungkan satu topik ke topik lain dalam satu mata pelajaran tunggal", score: 0 },
                { text: "Fragmented (Terpisah), yang mengajarkan setiap mata pelajaran tanpa tema pengikat sama sekali", score: 0 },
                { text: "Nested (Tersarang), yang menargetkan beberapa keterampilan berpikir di dalam satu mata pelajaran tunggal", score: 0 },
                { text: "Immersed (Terbenam), yang seluruh proses penyaringannya dilakukan mandiri oleh peneliti spesialis", score: 0 }
            ]),
            exp: "Menurut klasifikasi keterpaduan Robin Fogarty, model <strong>Webbed (Jaring Laba-Laba)</strong> bertolak dari pendekatan tematik sebagai pengembang bahan dan kegiatan pembelajaran yang mengintegrasikan berbagai mata pelajaran (skema kiri), sedangkan skema kanan adalah model <em>Connected</em>.",
            cat: "Pedagogik - Pembelajaran Tematik"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - PEMETAAN KEBUTUHAN BELAJAR (READINESS, INTEREST, LEARNING PROFILE):</strong><br>Sebelum menyusun modul ajar berdiferensiasi pada muatan Bahasa Indonesia kelas V SD tentang teks narasi sejarah, Bu Siska menyebarkan angket minat bacaan (tokoh pahlawan lokal, penemu sains, atau pahlawan olahraga) serta melakukan tes singkat pemahaman struktur teks. Pemetaan yang dilakukan Bu Siska bertujuan mengidentifikasi dua aspek kebutuhan belajar murid, yaitu...",
            ans: "Minat belajar (interest) dan kesiapan belajar (readiness)",
            opts: cleanAndValidateOptions([
                { text: "Minat belajar (interest) dan kesiapan belajar (readiness)", score: 1 },
                { text: "Status sosial ekonomi orang tua dan jarak tempuh rumah ke sekolah", score: 0 },
                { text: "Gaya belajar kinestetik dan kecerdasan musikal semata", score: 0 },
                { text: "Peringkat nilai akhir tahun lalu dan kedisiplinan berpakaian", score: 0 },
                { text: "Tinggi badan murid dan posisi tempat duduk di dalam kelas", score: 0 }
            ]),
            exp: "Tomlinson mengelompokkan kebutuhan belajar murid ke dalam tiga aspek: (1) <strong>Kesiapan belajar (readiness)</strong> yang diukur lewat asesmen diagnostik awal, (2) <strong>Minat (interest)</strong> untuk memicu motivasi intrinsik, dan (3) <strong>Profil belajar (learning profile)</strong> yang mencakup gaya belajar, kecerdasan majemuk, dan preferensi lingkungan.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - UDL (MULTIPLE MEANS OF ENGAGEMENT):</strong><br>Bu Lestari mengajar PPKn di kelas IV SD dengan topik hak dan kewajiban anak di rumah dan sekolah. Ia memperhatikan beberapa murid sering tampak bosan dan enggan berpartisipasi dalam diskusi. Untuk menerapkan prinsip <strong>Multiple Means of Engagement (The 'Why' of Learning)</strong> pada kerangka UDL, langkah rancangan pembelajaran yang paling tepat adalah...",
            ans: "Memberikan otonomi pilihan studi kasus yang relevan dengan keseharian murid, menyediakan refleksi diri berkala, serta menciptakan iklim kelas yang aman dari ejekan saat berpendapat",
            opts: cleanAndValidateOptions([
                { text: "Memberikan otonomi pilihan studi kasus yang relevan dengan keseharian murid, menyediakan refleksi diri berkala, serta menciptakan iklim kelas yang aman dari ejekan saat berpendapat", score: 1 },
                { text: "Menyediakan buku teks dalam format huruf Braille dan rekaman audio bagi murid tunanetra", score: 0 },
                { text: "Memperbolehkan murid menjawab ujian menggunakan komputer atau perekam suara sebagai pengganti tulisan", score: 0 },
                { text: "Mengancam akan mengurangi poin sikap bagi murid yang tidak mengacungkan tangan selama pelajaran", score: 0 },
                { text: "Menyeragamkan seluruh contoh kasus berdasarkan buku teks terbitan sepuluh tahun lalu", score: 0 }
            ]),
            exp: "Prinsip <strong>Multiple Means of Engagement</strong> dalam UDL berfokus pada <em>mengapa</em> murid termotivasi dan terlibat aktif: menumbuhkan minat melalui pilihan relevan, menjaga ketekunan dengan umpan balik konstruktif, dan mengembangkan regulasi diri dalam lingkungan belajar yang aman secara emosional.",
            cat: "Pedagogik - Pendidikan Inklusif (UDL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - TaRL PADA LITERASI MEMBACA SD:</strong><br>Berdasarkan hasil asesmen diagnostik literasi awal menggunakan instrumen TaRL pada 25 murid kelas III SD, diperoleh distribusi kemampuan membaca sebagai berikut:<div style='margin: 12px 0; text-align: center;'><svg width='320' height='115' viewBox='0 0 320 115' xmlns='http://www.w3.org/2000/svg'><rect x='15' y='15' width='290' height='88' rx='6' fill='#F8FAFC' stroke='#CBD5E1' stroke-width='1.5'/><text x='160' y='30' fill='#0F172A' font-size='9' font-weight='bold' text-anchor='middle'>Distribusi Level Literasi Murid Kelas III (n = 25)</text><text x='25' y='48' fill='#334155' font-size='8' font-weight='bold'>Level Huruf/Kata (5 murid)</text><rect x='145' y='40' width='40' height='10' rx='2' fill='#EF4444'/><text x='190' y='48' fill='#EF4444' font-size='8' font-weight='bold'>20%</text><text x='25' y='66' fill='#334155' font-size='8' font-weight='bold'>Level Paragraf (12 murid)</text><rect x='145' y='58' width='96' height='10' rx='2' fill='#F59E0B'/><text x='246' y='66' fill='#D97706' font-size='8' font-weight='bold'>48%</text><text x='25' y='84' fill='#334155' font-size='8' font-weight='bold'>Level Cerita (8 murid)</text><rect x='145' y='76' width='64' height='10' rx='2' fill='#10B981'/><text x='214' y='84' fill='#059669' font-size='8' font-weight='bold'>32%</text></svg></div>Intervensi pembelajaran paling tepat untuk kelompok <strong>Level Huruf/Kata (5 murid)</strong> dalam pendekatan TaRL adalah...",
            ans: "Menggunakan permainan kartu suku kata, membaca nyaring terbimbing (guided reading) dengan teks berpola repetitif, dan latihan fonik bertahap sebelum beralih ke paragraf",
            opts: cleanAndValidateOptions([
                { text: "Menggunakan permainan kartu suku kata, membaca nyaring terbimbing (guided reading) dengan teks berpola repetitif, dan latihan fonik bertahap sebelum beralih ke paragraf", score: 1 },
                { text: "Menugaskan mereka menyimpulkan amanat dari buku cerita rakyat setebal 15 halaman secara mandiri", score: 0 },
                { text: "Meminta mereka duduk di barisan belakang dan menyalin paragraf dari papan tulis tanpa memahami bunyi huruf", score: 0 },
                { text: "Menggabungkan mereka dengan kelompok Level Cerita agar langsung terbiasa membaca teks panjang", score: 0 },
                { text: "Memberikan tes kecepatan membaca per menit (WPM) setiap hari dan mengumumkan skor terendah di kelas", score: 0 }
            ]),
            exp: "Dalam <strong>TaRL</strong>, murid pada <em>Level Huruf/Kata</em> membutuhkan penguatan kesadaran fonologis, pengenalan suku kata bermakna, serta aktivitas multisensori menyenangkan (kartu kata, baca terbimbing) sesuai level kemampuan aktual mereka sebelum naik ke level paragraf.",
            cat: "Pedagogik - Pendekatan TaRL"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - INKLUSI (DISLEKSIA & ASESMEN):</strong><br>Rafi adalah murid kelas IV SD yang teridentifikasi memiliki disleksia ringan. Ia sangat cerdas dalam penalaran lisan dan mampu menjelaskan konsep IPA dengan runtut, namun sering tertukar huruf (seperti 'b' dan 'd') serta membutuhkan waktu lebih lama saat membaca soal cerita tertulis yang panjang. Akomodasi asesmen yang paling adil dan sesuai prinsip inklusi bagi Rafi saat ulangan harian adalah...",
            ans: "Memberikan perpanjangan waktu pengerjaan, menggunakan jenis huruf ramah disleksia dengan spasi renggang, serta membacakan instruksi soal secara lisan bila diperlukan",
            opts: cleanAndValidateOptions([
                { text: "Memberikan perpanjangan waktu pengerjaan, menggunakan jenis huruf ramah disleksia dengan spasi renggang, serta membacakan instruksi soal secara lisan bila diperlukan", score: 1 },
                { text: "Membebaskan Rafi dari seluruh kegiatan evaluasi belajar dan memberinya nilai rata-rata kelas", score: 0 },
                { text: "Memotong nilai Rafi setiap kali terjadi kesalahan ejaan huruf meskipun jawaban konsep IPA-nya benar", score: 0 },
                { text: "Memberikan soal ujian kelas I SD yang tidak berkaitan dengan kompetensi IPA kelas IV", score: 0 },
                { text: "Menempatkan Rafi di ruang terpisah setiap hari agar tidak memperlambat ritme belajar teman-temannya", score: 0 }
            ]),
            exp: "<strong>Akomodasi asesmen</strong> pada pendidikan inklusif bertujuan menghilangkan hambatan teknis/akses tanpa menurunkan standar kompetensi yang diukur. Bagi murid disleksia, penyesuaian tipografi, tambahan waktu, dan dukungan pembacaan instruksi memungkinkan potensi kognitifnya terukur secara valid.",
            cat: "Pedagogik - Pendidikan Inklusif"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - PBL (PERUMUSAN MASALAH OTENTIK):</strong><br>Pak Lukman ingin menerapkan <em>Problem Based Learning (PBL)</em> pada mata pelajaran Matematika kelas VI SD materi aritmetika sosial sederhana (diskon, untung, rugi, dan persentase). Rumusan masalah pembuka (<em>ill-structured real-world problem</em>) yang paling efektif memicu penyelidikan bermakna adalah...",
            ans: "'Koperasi sekolah memiliki modal Rp500.000,00 untuk menjual paket alat tulis saat tahun ajaran baru agar meraih keuntungan minimal 15% namun harga tetap terjangkau bagi murid. Bagaimana komposisi paket dan harga jual yang harus kalian rancang?'",
            opts: cleanAndValidateOptions([
                { text: "'Koperasi sekolah memiliki modal Rp500.000,00 untuk menjual paket alat tulis saat tahun ajaran baru agar meraih keuntungan minimal 15% namun harga tetap terjangkau bagi murid. Bagaimana komposisi paket dan harga jual yang harus kalian rancang?'", score: 1 },
                { text: "'Hitunglah 15% dari Rp500.000,00 dengan menggunakan rumus persentase yang tertulis di halaman 42 buku paket!'", score: 0 },
                { text: "'Sebutkan pengertian harga beli, harga jual, untung, dan rugi sesuai kamus istilah ekonomi!'", score: 0 },
                { text: "'Kerjakan 15 soal hitungan diskon pada lembar kerja berikut dalam waktu 20 menit secara individu!'", score: 0 },
                { text: "'Salinlah contoh soal perhitungan bunga tunggal dari papan tulis ke dalam buku latihan masing-masing!'", score: 0 }
            ]),
            exp: "Masalah dalam <strong>PBL</strong> harus bersifat <strong>otentik, kontekstual, terbuka (ill-structured), dan menuntut pengambilan keputusan</strong> berdasarkan perhitungan matematis (bukan sekadar soal rutin prosedural satu langkah).",
            cat: "Pedagogik - Model Pembelajaran (PBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - PjBL (PERTANYAAN MENDASAR / DRIVING QUESTION):</strong><br>Bu Hani merancang proyek lintas muatan (IPAS dan Bahasa Indonesia) kelas V SD tentang pelestarian budaya kuliner lokal sehat. Manakah rumusan <em>Driving Question (Pertanyaan Mendasar)</em> yang paling memenuhi kriteria PjBL untuk menggerakkan proyek murid?",
            ans: "'Bagaimana kita dapat membuat buku resep digital bergambar serta mempromosikan jajanan tradisional sehat daerah kita agar kembali diminati teman-teman di sekolah?'",
            opts: cleanAndValidateOptions([
                { text: "'Bagaimana kita dapat membuat buku resep digital bergambar serta mempromosikan jajanan tradisional sehat daerah kita agar kembali diminati teman-teman di sekolah?'", score: 1 },
                { text: "'Apa saja nama-nama makanan tradisional yang berasal dari Provinsi Jawa Barat dan Jawa Tengah?'", score: 0 },
                { text: "'Mengapa makanan cepat saji mengandung kadar gula dan garam yang lebih tinggi daripada jajanan pasar?'", score: 0 },
                { text: "'Apakah kalian setuju jika kantin sekolah dilarang menjual minuman kemasan berpemanis buatan?'", score: 0 },
                { text: "'Siapa saja tokoh masyarakat di desa kita yang berprofesi sebagai pembuat kue tradisional?'", score: 0 }
            ]),
            exp: "<em>Driving Question</em> dalam <strong>PjBL</strong> bersifat terbuka (<em>open-ended</em>), menantang, berorientasi tindakan nyata ('Bagaimana kita dapat...'), mengarahkan pada penciptaan produk autentik, dan memiliki dampak nyata bagi audiens/komunitas.",
            cat: "Pedagogik - Model Pembelajaran (PjBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - DISCOVERY LEARNING (DATA PROCESSING):</strong><br>Pada pembelajaran Bahasa Indonesia kelas IV SD tentang penggunaan kata baku dan tidak baku, Pak Wahyu membagikan kliping berbagai kemasan produk makanan, papan pengumuman kampung, dan koran lokal (tahap <em>Data Collection</em>). Pada tahap selanjutnya, yakni <strong>Data Processing (Pengolahan Data)</strong>, aktivitas belajar murid yang paling sesuai adalah...",
            ans: "Mengklasifikasikan kosakata yang ditemukan ke dalam tabel kata baku dan tidak baku, lalu membandingkannya dengan Kamus Besar Bahasa Indonesia (KBBI) untuk menemukan pola perbedaannya",
            opts: cleanAndValidateOptions([
                { text: "Mengklasifikasikan kosakata yang ditemukan ke dalam tabel kata baku dan tidak baku, lalu membandingkannya dengan Kamus Besar Bahasa Indonesia (KBBI) untuk menemukan pola perbedaannya", score: 1 },
                { text: "Menyimpulkan aturan pembentukan kata baku secara menyeluruh sebelum memeriksa kamus maupun data kemasan", score: 0 },
                { text: "Mempresentasikan hasil temuan di depan kelas dengan gaya berita televisi", score: 0 },
                { text: "Mendengarkan penjelasan guru tentang sejarah penyusunan Ejaan Bahasa Indonesia yang Disempurnakan", score: 0 },
                { text: "Mengumpulkan tambahan kemasan produk dari luar kelas selama sisa jam pelajaran", score: 0 }
            ]),
            exp: "Tahap <strong>Data Processing</strong> dalam <em>Discovery Learning</em> adalah kegiatan mengolah, mengklasifikasikan, mentabulasi, atau menafsirkan informasi yang telah dikumpulkan pada tahap sebelumnya sehingga membentuk konsep/pola yang siap diverifikasi.",
            cat: "Pedagogik - Model Pembelajaran (Discovery)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - KOOPERATIF JIGSAW VS STAD:</strong><br>Pak Ridwan ingin melatih keterampilan komunikasi lisan, tanggung jawab penguasaan materi bagian, serta empati saling membantu pada murid kelas VI SD dalam memahami 4 jenis energi terbarukan (surya, angin, air, biomassa). Ia memilih <em>Jigsaw</em> dibandingkan <em>STAD (Student Teams-Achievement Divisions)</em>. Alasan pedagogis paling tepat yang mendasari pilihan Pak Ridwan adalah...",
            ans: "Pada Jigsaw, setiap anggota tim memegang potongan informasi berbeda yang saling melengkapi sehingga tidak ada murid yang dapat mengandalkan satu teman pintar saja",
            opts: cleanAndValidateOptions([
                { text: "Pada Jigsaw, setiap anggota tim memegang potongan informasi berbeda yang saling melengkapi sehingga tidak ada murid yang dapat mengandalkan satu teman pintar saja", score: 1 },
                { text: "Pada Jigsaw, murid bekerja sepenuhnya secara individu tanpa perlu berdiskusi dengan teman sekelompok", score: 0 },
                { text: "Pada STAD, murid dilarang bekerja sama dalam tim karena seluruh aktivitas bersifat kompetitif murni", score: 0 },
                { text: "Jigsaw tidak memerlukan persiapan bahan ajar terstruktur dari guru sebelum pembelajaran dimulai", score: 0 },
                { text: "Jigsaw hanya efektif digunakan apabila jumlah murid di dalam kelas kurang dari sepuluh orang", score: 0 }
            ]),
            exp: "Keunggulan khas <strong>Jigsaw</strong> dibanding STAD adalah spesialisasi tugas: setiap anggota kelompok asal bertanggung jawab atas satu bagian materi (<em>expert piece</em>). Tanpa kontribusi setiap anggota, kelompok asal tidak memiliki pengetahuan yang utuh, sehingga menghilangkan fenomena <em>free-rider</em> (penumpang gratis).",
            cat: "Pedagogik - Model Pembelajaran (Jigsaw)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - CTL (REFLECTION & AUTHENTIC ASSESSMENT):</strong><br>Di akhir pembelajaran IPAS kelas V SD tentang sistem pernapasan manusia, Bu Eka tidak hanya memberikan tes tulis, tetapi juga meminta murid memeriksa hasil proyek model paru-paru sederhana yang mereka buat serta menuliskan jurnal refleksi tentang kebiasaan menjaga kesehatan pernapasan di rumah. Langkah Bu Eka tersebut memadukan dua komponen CTL, yaitu...",
            ans: "Authentic Assessment dan Reflection",
            opts: cleanAndValidateOptions([
                { text: "Authentic Assessment dan Reflection", score: 1 },
                { text: "Constructivism dan Modeling", score: 0 },
                { text: "Inquiry dan Questioning", score: 0 },
                { text: "Learning Community dan Conditioning", score: 0 },
                { text: "Drilling dan Memorization", score: 0 }
            ]),
            exp: "Menilai kinerja/produk nyata murid (model paru-paru) merupakan <strong>Authentic Assessment</strong> (penilaian kemajuan belajar dari proses dan hasil karya nyata), sedangkan menuliskan pemaknaan pengalaman dan komitmen perilaku sehat merupakan komponen <strong>Reflection</strong> dalam CTL.",
            cat: "Pedagogik - Pendekatan Pembelajaran (CTL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - FLIPPED CLASSROOM (KOMUNIKASI DENGAN ORANG TUA):</strong><br>Di jenjang SD, keberhasilan penerapan <em>Flipped Classroom</em> sangat dipengaruhi oleh dukungan lingkungan rumah karena murid masih memerlukan pendampingan penggunaan gawai secara bijak. Strategi terbaik yang harus dilakukan wali kelas IV SD pada awal semester sebelum menerapkan <em>Flipped Classroom</em> adalah...",
            ans: "Menyosialisasikan tujuan, jadwal akses konten pra-kelas (maksimal 10 menit), serta panduan pendampingan orang tua agar peran orang tua sebatas memfasilitasi akses, bukan mengerjakan tugas anak",
            opts: cleanAndValidateOptions([
                { text: "Menyosialisasikan tujuan, jadwal akses konten pra-kelas (maksimal 10 menit), serta panduan pendampingan orang tua agar peran orang tua sebatas memfasilitasi akses, bukan mengerjakan tugas anak", score: 1 },
                { text: "Mewajibkan setiap orang tua membelikan gawai pribadi terbaru bagi anaknya sebelum pelajaran dimulai", score: 0 },
                { text: "Mengirimkan tautan video pembelajaran secara mendadak pada pukul 21.00 malam untuk dibahas keesokan paginya", score: 0 },
                { text: "Meminta orang tua mengoreksi dan memberi nilai pada catatan pra-kelas anak sebelum dikumpulkan ke guru", score: 0 },
                { text: "Mengganti seluruh pertemuan tatap muka di sekolah menjadi pembelajaran daring mandiri dari rumah", score: 0 }
            ]),
            exp: "Pada jenjang SD, <strong>kemitraan guru dan orang tua</strong> sangat krusial dalam <em>Flipped Classroom</em>. Orang tua perlu memahami batas peran mereka (menyediakan lingkungan & akses aman berdurasi singkat tanpa mengambil alih proses berpikir anak).",
            cat: "Pedagogik - Model Pembelajaran (Flipped Classroom)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - PEMBELAJARAN TEMATIK (TRANSISI ANTAR-MUATAN):</strong><br>Saat mengajar pembelajaran tematik di kelas II SD tema <em>'Bermain di Lingkunganku'</em>, Pak Gilang memadukan SBdP (menyanyikan lagu berbirama dua), Bahasa Indonesia (mengidentifikasi wujud benda padat dan cair pada lirik lagu), dan Matematika (konsep perkalian sebagai penjumlahan berulang dari jumlah benda dalam lagu). Agar transisi antarmuatan terasa mengalir (<em>seamless</em>) bagi murid, teknik pembelajaran yang paling tepat diterapkan Pak Gilang adalah...",
            ans: "Menggunakan kalimat penghubung kontekstual berbasis alur cerita/aktivitas lagu sehingga murid mengalami rangkaian kegiatan utuh tanpa merasa berganti mata pelajaran",
            opts: cleanAndValidateOptions([
                { text: "Menggunakan kalimat penghubung kontekstual berbasis alur cerita/aktivitas lagu sehingga murid mengalami rangkaian kegiatan utuh tanpa merasa berganti mata pelajaran", score: 1 },
                { text: "Menutup buku SBdP, meminta murid beristirahat 5 menit, lalu menuliskan judul 'MATEMATIKA' besar-besar di papan tulis", score: 0 },
                { text: "Menjelaskan definisi teoretis tentang apa itu pembelajaran tematik terpadu sebelum bernyanyi", score: 0 },
                { text: "Memberikan tiga lembar kerja terpisah dengan kop mata pelajaran yang berbeda di awal jam pelajaran", score: 0 },
                { text: "Menghilangkan kegiatan bernyanyi karena dianggap membuang waktu pelajaran berhitung", score: 0 }
            ]),
            exp: "Salah satu ciri khas <strong>pembelajaran tematik</strong> adalah pemisahan antar-mata pelajaran tidak begitu jelas (<em>blurred boundaries</em>). Guru menciptakan transisi alami melalui benang merah aktivitas tematik sehingga pengalaman belajar anak utuh dan kontekstual.",
            cat: "Pedagogik - Pembelajaran Tematik"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - PEMBELAJARAN BERDIFERENSIASI (KESALAHAN KONSEP UMUM):</strong><br>Dalam sebuah diskusi guru SD, seorang rekan menyatakan: <em>'Pembelajaran berdiferensiasi berarti guru harus membuat 30 RPP dan 30 jenis soal ujian yang berbeda untuk 30 murid di kelas, sehingga sangat tidak mungkin diterapkan.'</em> Tanggapan konseptual paling akurat untuk meluruskan miskonsepsi tersebut adalah...",
            ans: "Pembelajaran berdiferensiasi bukanlah pengajaran individual 1-on-1 untuk setiap anak, melainkan penyesuaian strategis pada konten, proses, atau produk berdasarkan pemetaan kelompok kesiapan, minat, dan profil belajar murid menuju tujuan pembelajaran yang sama",
            opts: cleanAndValidateOptions([
                { text: "Pembelajaran berdiferensiasi bukanlah pengajaran individual 1-on-1 untuk setiap anak, melainkan penyesuaian strategis pada konten, proses, atau produk berdasarkan pemetaan kelompok kesiapan, minat, dan profil belajar murid menuju tujuan pembelajaran yang sama", score: 1 },
                { text: "Pernyataan tersebut benar, sehingga pembelajaran berdiferensiasi hanya wajib diterapkan di kelas yang jumlah muridnya kurang dari 10 orang", score: 0 },
                { text: "Pembelajaran berdiferensiasi berarti membebaskan setiap murid mempelajari mata pelajaran yang berbeda sesuai keinginannya masing-masing", score: 0 },
                { text: "Pembelajaran berdiferensiasi cukup dilakukan dengan memberikan soal tambahan lebih banyak kepada murid yang cepat selesai", score: 0 },
                { text: "Pembelajaran berdiferensiasi menghapus peran guru dalam merancang tujuan pembelajaran karena semuanya ditentukan murid", score: 0 }
            ]),
            exp: "Menurut Carol Ann Tomlinson, <strong>pembelajaran berdiferensiasi</strong> bukan berarti membuat rencana terpisah untuk setiap individu (<em>individualized instruction</em>), melainkan merancang beberapa jalur/opsi terstruktur (biasanya 2–3 variasi kesiapan/minat/profil) dalam satu kerangka modul ajar menuju capaian kompetensi bersama.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - PERBEDAAN UDL DAN PEMBELAJARAN BERDIFERENSIASI:</strong><br>Perhatikan diagram perbandingan pendekatan desain pembelajaran inklusif berikut:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='100' viewBox='0 0 330 100' xmlns='http://www.w3.org/2000/svg'><rect x='12' y='15' width='142' height='70' rx='8' fill='#EEF2FF' stroke='#4F46E5' stroke-width='2'/><text x='83' y='34' fill='#312E81' font-size='9' font-weight='bold' text-anchor='middle'>Universal Design (UDL)</text><text x='83' y='50' fill='#1E1B4B' font-size='8' text-anchor='middle'>Proaktif sejak awal desain</text><text x='83' y='63' fill='#4338CA' font-size='8' text-anchor='middle'>Menghilangkan hambatan</text><text x='83' y='76' fill='#4338CA' font-size='8' text-anchor='middle'>kurikulum bagi semua</text><rect x='176' y='15' width='142' height='70' rx='8' fill='#FCE7F3' stroke='#DB2777' stroke-width='2'/><text x='247' y='34' fill='#831843' font-size='9' font-weight='bold' text-anchor='middle'>Berdiferensiasi (DI)</text><text x='247' y='50' fill='#500724' font-size='8' text-anchor='middle'>Responsif berkelanjutan</text><text x='247' y='63' fill='#9D174D' font-size='8' text-anchor='middle'>Menyesuaikan konten/proses/</text><text x='247' y='76' fill='#9D174D' font-size='8' text-anchor='middle'>produk berdasar asesmen</text></svg></div>Berdasarkan hubungan saling melengkapi antara UDL dan Pembelajaran Berdiferensiasi pada diagram di atas, pernyataan yang paling tepat adalah...",
            ans: "UDL merancang fleksibilitas akses sejak awal perencanaan untuk mengurangi kebutuhan penyesuaian reaktif, sementara Diferensiasi melakukan penyesuaian terarah berdasarkan data asesmen formatif murid",
            opts: cleanAndValidateOptions([
                { text: "UDL merancang fleksibilitas akses sejak awal perencanaan untuk mengurangi kebutuhan penyesuaian reaktif, sementara Diferensiasi melakukan penyesuaian terarah berdasarkan data asesmen formatif murid", score: 1 },
                { text: "UDL hanya berlaku bagi peserta didik berkebutuhan khusus, sedangkan Diferensiasi hanya berlaku bagi murid reguler berbakat", score: 0 },
                { text: "UDL dan Pembelajaran Berdiferensiasi saling bertentangan sehingga guru harus memilih salah satu saja dalam satu semester", score: 0 },
                { text: "UDL mengabaikan tujuan pembelajaran nasional, sedangkan Diferensiasi mewajibkan satu cara belajar tunggal", score: 0 },
                { text: "Diferensiasi dilakukan sebelum mengenal murid, sedangkan UDL baru diterapkan setelah ujian akhir semester", score: 0 }
            ]),
            exp: "<strong>UDL</strong> bersifat <em>proaktif dan sistemik</em> (membangun aksesibilitas dan pilihan sejak desain kurikulum awal untuk semua murid), sedangkan <strong>Pembelajaran Berdiferensiasi</strong> bersifat <em>responsif dan diagnostik</em> (menyesuaikan instruksi berdasarkan bukti asesmen kebutuhan spesifik murid). Keduanya saling memperkuat dalam kelas inklusif.",
            cat: "Pedagogik - Pendidikan Inklusif (UDL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - TaRL PADA NUMERASI OPERASI HITUNG:</strong><br>Dalam program penguatan numerasi berbasis <em>Teaching at the Right Level (TaRL)</em> di kelas IV SD, ditemukan kelompok murid pada <strong>Level Bilangan Dasar</strong> yang masih kesulitan memahami konsep pengurangan dengan teknik meminjam, seperti \\( 42 - 17 \\). Strategi pembelajaran konkret menuju abstrak (<em>Concrete-Representational-Abstract / CRA</em>) yang paling tepat diterapkan guru adalah...",
            ans: "Menggunakan ikatan lidi/blok Dienes puluhan dan satuan untuk memperagakan penukaran 1 puluhan menjadi 10 satuan secara nyata, lalu menggambarnya, sebelum menulis notasi angka bersusun",
            opts: cleanAndValidateOptions([
                { text: "Menggunakan ikatan lidi/blok Dienes puluhan dan satuan untuk memperagakan penukaran 1 puluhan menjadi 10 satuan secara nyata, lalu menggambarnya, sebelum menulis notasi angka bersusun", score: 1 },
                { text: "Menyuruh murid menghafalkan aturan 'pinjam satu di depan menjadi sepuluh' tanpa alat peraga apa pun", score: 0 },
                { text: "Memperbolehkan murid menggunakan kalkulator ponsel agar tidak tertinggal dari kelompok level atas", score: 0 },
                { text: "Melompati materi pengurangan meminjam dan langsung mengajarkan pembagian bersusun ke bawah", score: 0 },
                { text: "Memberikan lembar soal 50 nomor pengurangan meminjam untuk dikerjakan di rumah bersama orang tua", score: 0 }
            ]),
            exp: "Dalam <strong>TaRL</strong> numerasi, pemahaman konseptual nilai tempat dibangun melalui tahapan <strong>CRA (Concrete-Representational-Abstract)</strong>: manipulasi benda konkret (ikatan lidi/blok puluhan-satuan), representasi gambar, baru kemudian simbol abstrak matematika.",
            cat: "Pedagogik - Pendekatan TaRL"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - INKLUSI (HAMBATAN PENGLIHATAN / LOW VISION):</strong><br>Di kelas V SD inklusi terdapat seorang murid dengan <em>low vision</em> (sisa penglihatan terbatas namun masih dapat membaca tulisan berukuran besar dengan kontras tinggi). Saat menayangkan materi peta Indonesia dan soal latihan di kelas, penyesuaian paling tepat yang dilakukan guru adalah...",
            ans: "Menyediakan salinan lembar kerja berhuruf besar (large print) dengan kontras warna tinggi, menempatkan murid di bangku depan dekat papan tulis, serta mendeskripsikan informasi visual peta secara verbal",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan salinan lembar kerja berhuruf besar (large print) dengan kontras warna tinggi, menempatkan murid di bangku depan dekat papan tulis, serta mendeskripsikan informasi visual peta secara verbal", score: 1 },
                { text: "Mewajibkan murid tersebut mempelajari huruf Braille penuh meskipun ia masih memiliki sisa penglihatan fungsional", score: 0 },
                { text: "Menempatkan murid di barisan paling belakang agar cahaya lampu kelas tidak menyilaukan matanya", score: 0 },
                { text: "Menghapus seluruh materi berbasis peta dan gambar dari pembelajaran IPS kelas V", score: 0 },
                { text: "Meminta teman sebangkunya menyalin seluruh jawaban ujian ke lembar jawaban murid low vision tersebut", score: 0 }
            ]),
            exp: "Murid dengan <strong>low vision</strong> memaksimalkan sisa penglihatan fungsionalnya melalui akomodasi <em>large print</em> (huruf besar, font sans-serif jelas), kontras warna tajam, pencahayaan dan posisi duduk optimal, serta deskripsi audio/verbal terhadap elemen visual.",
            cat: "Pedagogik - Pendidikan Inklusif"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - PBL (PERAN GURU SEBAGAI FASILITATOR METAKOGNITIF):</strong><br>Saat kelompok murid kelas VI SD melaksanakan penyelidikan dalam <em>Problem Based Learning</em> mengenai masalah sampah makanan (<em>food waste</em>) di kantin sekolah, seorang murid bertanya langsung kepada guru: <em>'Bu, menurut Ibu solusi terbaiknya apakah kantin harus mengurangi porsi nasi atau membuat komposter?'</em> Respon fasilitatif yang paling sesuai dengan prinsip PBL adalah...",
            ans: "Mengembalikan pertanyaan dengan pertanyaan pemantik reflektif: 'Data apa yang sudah kalian kumpulkan dari observasi kantin, dan apa kelebihan serta kekurangan masing-masing pilihan solusi tersebut?'",
            opts: cleanAndValidateOptions([
                { text: "Mengembalikan pertanyaan dengan pertanyaan pemantik reflektif: 'Data apa yang sudah kalian kumpulkan dari observasi kantin, dan apa kelebihan serta kekurangan masing-masing pilihan solusi tersebut?'", score: 1 },
                { text: "Langsung menjawab: 'Buatlah komposter saja karena itu yang paling mudah mendapat nilai tinggi dari Ibu'", score: 0 },
                { text: "Menolak menjawab dengan berkata: 'Ibu tidak boleh membantu sama sekali selama PBL berlangsung'", score: 0 },
                { text: "Meminta kelompok tersebut meniru solusi kelompok lain yang sudah selesai merumuskan kesimpulan", score: 0 },
                { text: "Mengganti topik masalah kelompok tersebut karena dianggap terlalu sulit bagi anak usia SD", score: 0 }
            ]),
            exp: "Dalam <strong>PBL</strong>, guru berperan sebagai <em>tutor/fasilitator metakognitif</em> yang tidak memberikan jawaban instan, melainkan mengajukan pertanyaan pendorong berpikir kritis agar murid mengevaluasi bukti dan mengambil keputusan secara mandiri.",
            cat: "Pedagogik - Model Pembelajaran (PBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - PjBL (PAMERAN KARYA / PUBLIC AUDIENCE):</strong><br>Pada akhir proyek kelas IV SD bertema <em>'Kearifan Lokal Permainan Tradisional Nusantara'</em>, kelompok murid telah selesai membuat panduan permainan dan mempraktikkannya. Tahap <strong>Menguji Hasil dan Merayakan Karya (Public Product)</strong> dalam PjBL akan jauh lebih bermakna apabila dirancang dengan cara...",
            ans: "Menyelenggarakan festival permainan tradisional mini di halaman sekolah di mana tiap kelompok memandu adik kelas dan orang tua memainkan permainan tradisional serta menjelaskan nilai karakternya",
            opts: cleanAndValidateOptions([
                { text: "Menyelenggarakan festival permainan tradisional mini di halaman sekolah di mana tiap kelompok memandu adik kelas dan orang tua memainkan permainan tradisional serta menjelaskan nilai karakternya", score: 1 },
                { text: "Mengumpulkan seluruh panduan permainan ke dalam lemari arsip guru tanpa pernah dipresentasikan", score: 0 },
                { text: "Meminta tiap kelompok mengumpulkan file laporan untuk dinilai guru secara diam-diam di akhir semester", score: 0 },
                { text: "Membacakan nilai angka setiap kelompok di depan kelas tanpa memberikan umpan balik kualitas karya", score: 0 },
                { text: "Menyuruh murid menyimpan alat permainan di rumah masing-masing setelah difoto untuk bukti administrasi", score: 0 }
            ]),
            exp: "Salah satu elemen kunci <strong>Gold Standard PjBL</strong> adalah <em>Public Product</em> (produk dipresentasikan/dipamerkan kepada audiens nyata di luar guru kelas), yang meningkatkan rasa bangga, tanggung jawab kualitas kerja, serta keterampilan komunikasi murid.",
            cat: "Pedagogik - Model Pembelajaran (PjBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - DISCOVERY LEARNING (KESALAHAN KESIMPULAN MURID):</strong><br>Dalam eksperimen <em>Discovery Learning</em> di kelas V SD mengenai sifat cahaya, satu kelompok menyimpulkan bahwa <em>'cahaya tidak dapat menembus semua benda padat'</em> karena mereka hanya menguji karton tebal, kayu, dan buku. Padahal ada kelompok lain yang menguji kaca bening dan plastik transparan. Tindakan guru pada tahap <strong>Verification (Pembuktian)</strong> yang paling tepat adalah...",
            ans: "Memfasilitasi presentasi silang antarkelompok dan mengajak kelompok tersebut menguji kembali hipotesis mereka menggunakan kaca bening dan gelas plastik sehingga kesimpulan direvisi menjadi benda bening, buram, dan gelap",
            opts: cleanAndValidateOptions([
                { text: "Memfasilitasi presentasi silang antarkelompok dan mengajak kelompok tersebut menguji kembali hipotesis mereka menggunakan kaca bening dan gelas plastik sehingga kesimpulan direvisi menjadi benda bening, buram, dan gelap", score: 1 },
                { text: "Membiarkan kesimpulan keliru kelompok tersebut karena dalam Discovery Learning semua pendapat murid dianggap benar", score: 0 },
                { text: "Langsung mencoret lembar kerja kelompok tersebut dan memarahi mereka karena kurang teliti", score: 0 },
                { text: "Menyuruh kelompok tersebut menyalin kesimpulan kelompok lain tanpa melakukan uji coba ulang", score: 0 },
                { text: "Menghentikan diskusi dan memberikan hukuman menulis ulang bab sifat-sifat cahaya sebanyak tiga kali", score: 0 }
            ]),
            exp: "Tahap <strong>Verification</strong> dalam <em>Discovery Learning</em> berfungsi sebagai mekanisme koreksi ilmiah terhadap potensi miskonsepsi. Guru mempertemukan bukti empiris antarkelompok agar murid sendiri yang menyadari keterbatasan datanya dan memperbaiki generalisasi secara akurat.",
            cat: "Pedagogik - Model Pembelajaran (Discovery)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - JIGSAW PADA KELAS DENGAN JUMLAH MURID GANJIL:</strong><br>Bu Melati memiliki 26 murid di kelas V SD dan ingin menerapkan model kooperatif tipe <em>Jigsaw</em> dengan 4 subtopik materi IPS (Kenampakan Alam Daratan, Perairan, Pengaruh Iklim, dan Adaptasi Ekonomi Masyarakat). Pembagian kelompok awal terdiri dari 6 kelompok (empat kelompok beranggotakan 4 orang, dan dua kelompok beranggotakan 5 orang). Penanganan paling tepat bagi dua kelompok yang beranggotakan 5 orang agar tidak ada murid yang menganggur adalah...",
            ans: "Menugaskan dua murid dalam kelompok beranggota 5 untuk berpasangan menjadi 'rekan ahli bersama' pada salah satu subtopik yang paling luas cakupannya dan berbagi tugas presentasi di kelompok asal",
            opts: cleanAndValidateOptions([
                { text: "Menugaskan dua murid dalam kelompok beranggota 5 untuk berpasangan menjadi 'rekan ahli bersama' pada salah satu subtopik yang paling luas cakupannya dan berbagi tugas presentasi di kelompok asal", score: 1 },
                { text: "Meminta 2 murid ekstra tersebut menjadi pengamat pasif (observer) yang tidak ikut diskusi maupun kuis", score: 0 },
                { text: "Mengeluarkan 2 murid tersebut ke perpustakaan agar seluruh kelompok tepat beranggotakan 4 orang", score: 0 },
                { text: "Menjadikan 2 murid ekstra tersebut sebagai asisten guru yang bertugas mencatat keributan kelas", score: 0 },
                { text: "Membatalkan penerapan model Jigsaw karena jumlah murid tidak habis dibagi empat", score: 0 }
            ]),
            exp: "Dalam praktik kelas nyata dengan jumlah murid ganjil pada model <strong>Jigsaw</strong>, guru dapat menerapkan strategi <em>paired experts</em> (pasangan ahli) pada subtopik yang materinya lebih kompleks sehingga setiap murid tetap memiliki peran aktif dan akuntabilitas penuh.",
            cat: "Pedagogik - Model Pembelajaran (Jigsaw)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - CTL (CONSTRUCTIVISM VS TRANSMISI PENGETAHUAN):</strong><br>Pak Anton mengajar Matematika kelas III SD tentang keliling bangun datar persegi panjang. Dalam perspektif <strong>Constructivism pada CTL</strong>, aktivitas pembuka paling tepat yang membangun pemahaman konseptual murid sebelum mengenalkan rumus \\( K = 2 \\times (p + l) \\) adalah...",
            ans: "Meminta murid mengukur tepian bingkai foto, permukaan meja, dan lapangan upacara menggunakan pita meteran lalu menjumlahkan panjang keempat sisinya untuk menemukan pola perhitungan yang lebih cepat",
            opts: cleanAndValidateOptions([
                { text: "Meminta murid mengukur tepian bingkai foto, permukaan meja, dan lapangan upacara menggunakan pita meteran lalu menjumlahkan panjang keempat sisinya untuk menemukan pola perhitungan yang lebih cepat", score: 1 },
                { text: "Menuliskan rumus \\( K = 2 \\times (p + l) \\) di papan tulis dan meminta murid menghafalkannya bersama-sama dengan suara lantang", score: 0 },
                { text: "Memberikan 20 soal latihan mencari keliling persegi panjang dengan ukuran panjang dan lebar berupa bilangan ratusan", score: 0 },
                { text: "Menjelaskan perbedaan konsep keliling dan luas secara verbal selama 30 menit tanpa benda nyata", score: 0 },
                { text: "Meminta murid menyalin definisi persegi panjang dari glosarium buku paket", score: 0 }
            ]),
            exp: "Landasan filosofis <strong>CTL adalah Konstruktivisme</strong>: pengetahuan dibangun sendiri secara bertahap oleh murid melalui pengalaman langsung dan interaksi dengan objek konkret, bukan sekadar ditransfer secara pasif dari guru.",
            cat: "Pedagogik - Pendekatan Pembelajaran (CTL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - FLIPPED CLASSROOM (DIAGNOSTIK AWAL PERTEMUAN):</strong><br>Dalam penerapan <em>Flipped Classroom</em> pada muatan PPKn kelas VI SD materi nilai-nilai Pancasila dalam kehidupan sehari-hari, Bu Nita ingin memastikan apakah seluruh murid benar-benar telah memahami konsep dasar dari bahan bacaan/video pra-kelas sebelum memulai simulasi musyawarah desa. Teknik pengecekan awal berdurasi 5 menit di awal pertemuan yang paling efektif adalah...",
            ans: "Memberikan kuis pemanasan singkat 3–4 pertanyaan konseptual (melalui kartu warna A/B/C/D atau kuis interaktif) dan langsung membahas miskonsepsi yang muncul pada butir dengan jawaban keliru terbanyak",
            opts: cleanAndValidateOptions([
                { text: "Memberikan kuis pemanasan singkat 3–4 pertanyaan konseptual (melalui kartu warna A/B/C/D atau kuis interaktif) dan langsung membahas miskonsepsi yang muncul pada butir dengan jawaban keliru terbanyak", score: 1 },
                { text: "Menanyakan secara klasikal: 'Apakah kalian sudah menonton videonya?' dan langsung melanjutkan diskusi tanpa verifikasi", score: 0 },
                { text: "Mengadakan ujian tengah semester mendadak berdurasi 45 menit di awal pertemuan", score: 0 },
                { text: "Memeriksa buku catatan murid satu per satu selama 25 menit sehingga waktu simulasi musyawarah habis", score: 0 },
                { text: "Menghukum murid yang tidak dapat menjawab pertanyaan pertama dengan berdiri di depan papan tulis", score: 0 }
            ]),
            exp: "Strategi <em>Just-in-Time Teaching (JiTT)</em> dalam <strong>Flipped Classroom</strong> menggunakan kuis diagnostik singkat (3–5 menit) di awal kelas untuk memetakan pemahaman pra-kelas dan memberikan klarifikasi tepat sasaran sebelum masuk ke aktivitas kolaboratif.",
            cat: "Pedagogik - Model Pembelajaran (Flipped Classroom)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - PEMBELAJARAN TEMATIK (PENILAIAN TERPADU):</strong><br>Pada akhir pembelajaran tematik kelas IV SD yang memadukan muatan Bahasa Indonesia (menyajikan informasi teks nonfiksi) dan IPAS (daur hidup tumbuhan), murid mempresentasikan poster siklus hidup tanaman padi. Bagaimana prinsip pelaporan hasil penilaian yang tepat pada pembelajaran tematik terpadu?",
            ans: "Satu kegiatan/produk terpadu dapat dinilai menggunakan rubrik yang memuat indikator spesifik masing-masing muatan pelajaran (kejelasan struktur bahasa untuk B. Indonesia dan ketepatan tahapan metamorfosis/siklus untuk IPAS)",
            opts: cleanAndValidateOptions([
                { text: "Satu kegiatan/produk terpadu dapat dinilai menggunakan rubrik yang memuat indikator spesifik masing-masing muatan pelajaran (kejelasan struktur bahasa untuk B. Indonesia dan ketepatan tahapan metamorfosis/siklus untuk IPAS)", score: 1 },
                { text: "Guru hanya boleh memberikan satu nilai tunggal untuk seluruh mata pelajaran tanpa memetakan capaian tiap muatan", score: 0 },
                { text: "Murid wajib membuat dua poster terpisah dengan topik yang berbeda agar masing-masing muatan dapat dinilai", score: 0 },
                { text: "Penilaian hanya diambil dari aspek kebahasaan saja sedangkan ketepatan konsep IPA diabaikan", score: 0 },
                { text: "Nilai poster langsung disalin sama persis ke semua mata pelajaran termasuk Matematika dan PJOK", score: 0 }
            ]),
            exp: "Dalam <strong>pembelajaran tematik terpadu</strong>, proses belajar dan asesmen kinerja dapat dilakukan secara terintegrasi melalui satu aktivitas/produk bermakna, namun <strong>rubrik penilaiannya tetap memetakan indikator ketercapaian kompetensi masing-masing muatan pelajaran</strong> secara akurat.",
            cat: "Pedagogik - Pembelajaran Tematik"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - BERDIFERENSIASI (SCAFFOLDING & TIERED ASSIGNMENT):</strong><br>Pada pelajaran Matematika kelas V SD materi penjumlahan pecahan berpenyebut berbeda \\( \\left(\\frac{a}{b} + \\frac{c}{d}\\right) \\), Pak Galih merancang tugas berjenjang (<em>tiered assignment</em>):<br>• Tingkat 1: Menjumlahkan pecahan dengan penyebut salah satu merupakan kelipatan penyebut lainnya menggunakan bantuan batang pecahan (<em>fraction strips</em>).<br>• Tingkat 2: Menjumlahkan dua pecahan berpenyebut berbeda dengan mencari KPK penyebut.<br>• Tingkat 3: Menyelesaikan masalah kontekstual campuran pecahan dan pengurangan sisa bahan kue.<br>Prinsip kunci agar pembagian tingkat tugas ini tetap adil dan memotivasi murid adalah...",
            ans: "Ketiga tingkatan tugas memiliki tingkat tantangan yang setara secara kognitif (respectful tasks) sesuai zona perkembangan proksimal (ZPD) masing-masing kelompok, bukan sekadar menambah jumlah soal",
            opts: cleanAndValidateOptions([
                { text: "Ketiga tingkatan tugas memiliki tingkat tantangan yang setara secara kognitif (respectful tasks) sesuai zona perkembangan proksimal (ZPD) masing-masing kelompok, bukan sekadar menambah jumlah soal", score: 1 },
                { text: "Tingkat 1 diberi soal 5 nomor, Tingkat 2 diberi 15 nomor, dan Tingkat 3 diberi 30 nomor dengan jenis soal yang sama", score: 0 },
                { text: "Guru menempelkan label 'Kelompok Pintar', 'Kelompok Sedang', dan 'Kelompok Lambat' di papan pengumuman kelas", score: 0 },
                { text: "Murid di Tingkat 1 dilarang mencoba soal Tingkat 2 meskipun mereka sudah memahami konsep KPK", score: 0 },
                { text: "Nilai maksimal yang dapat diperoleh murid Tingkat 1 dibatasi hanya 75 sedangkan Tingkat 3 dapat meraih 100", score: 0 }
            ]),
            exp: "Dalam <strong>pembelajaran berdiferensiasi</strong>, tugas berjenjang (<em>tiered tasks</em>) harus memenuhi prinsip <strong>Respectful Tasks</strong>: setiap kelompok memperoleh tugas yang sama-sama menarik, bermakna, dan menantang sesuai <em>Zone of Proximal Development (ZPD)</em> masing-masing, bukan hukuman kuantitas soal maupun pelabelan negatif.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - UDL (REMOVING BARRIERS IN CURRICULUM):</strong><br>Dalam filosofi <em>Universal Design for Learning (UDL)</em>, penyebab utama kegagalan murid dalam memahami pelajaran sering kali bukan terletak pada 'ketidakmampuan murid', melainkan pada 'rancangan kurikulum dan media yang kaku (<em>one-size-fits-all</em>)'. Contoh penerapan nyata filosofi ini saat guru SD mengajarkan kosakata baru Bahasa Indonesia adalah...",
            ans: "Menyajikan kosakata baru melalui kombinasi gambar ilustrasi, gerakan isyarat/peragaan konteks kalimat, pelafalan audio, serta peta konsep kata sehingga beragam jalur pemrosesan otak terfasilitasi sejak awal",
            opts: cleanAndValidateOptions([
                { text: "Menyajikan kosakata baru melalui kombinasi gambar ilustrasi, gerakan isyarat/peragaan konteks kalimat, pelafalan audio, serta peta konsep kata sehingga beragam jalur pemrosesan otak terfasilitasi sejak awal", score: 1 },
                { text: "Meminta seluruh murid menyalin daftar 30 kosakata beserta artinya dari kamus sebanyak lima kali di buku tulis", score: 0 },
                { text: "Hanya membacakan arti kosakata secara lisan satu kali dengan kecepatan tinggi untuk melatih daya ingat", score: 0 },
                { text: "Menyediakan gambar ilustrasi hanya bagi murid yang memiliki surat keterangan psikolog dari rumah sakit", score: 0 },
                { text: "Mengganti seluruh kegiatan membaca dengan menonton film kartun tanpa diskusi makna kosakata", score: 0 }
            ]),
            exp: "<strong>UDL</strong> berprinsip bahwa fleksibilitas media dan metode sejak awal (seperti halnya ramp/bidang miring pada arsitektur gedung) bermanfaat bagi semua murid, bukan hanya murid berkebutuhan khusus, sehingga hambatan belajar tereliminasi secara proaktif.",
            cat: "Pedagogik - Pendidikan Inklusif (UDL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - TaRL (MANAJEMEN KELAS MULTILEVEL):</strong><br>Bu Astrid mengajar di kelas IV SD dengan 28 murid dan menerapkan pendekatan <em>Teaching at the Right Level (TaRL)</em> selama 60 menit sesi penguatan literasi. Karena ia mengajar sendirian tanpa guru pendamping, strategi manajemen kelas paling efektif agar ketiga kelompok level (Level Kata, Level Paragraf, dan Level Cerita) tetap produktif adalah...",
            ans: "Menerapkan sistem rotasi pendampingan terstruktur: guru memberikan instruksi mandiri terpandu (self-directed task) kepada dua kelompok sementara guru membimbing intensif satu kelompok secara bergiliran setiap 15–20 menit",
            opts: cleanAndValidateOptions([
                { text: "Menerapkan sistem rotasi pendampingan terstruktur: guru memberikan instruksi mandiri terpandu (self-directed task) kepada dua kelompok sementara guru membimbing intensif satu kelompok secara bergiliran setiap 15–20 menit", score: 1 },
                { text: "Membimbing kelompok Level Kata selama 60 menit penuh sementara dua kelompok lainnya dibiarkan bermain bebas di luar kelas", score: 0 },
                { text: "Menyerahkan tanggung jawab mengajar kelompok Level Kata sepenuhnya kepada ketua kelas tanpa pengawasan guru", score: 0 },
                { text: "Menghentikan penerapan TaRL karena dianggap hanya dapat berjalan jika ada tiga guru di dalam satu kelas", score: 0 },
                { text: "Memberikan ceramah klasikal selama 50 menit lalu membagi kelompok pada 10 menit terakhir menjelang bel pulang", score: 0 }
            ]),
            exp: "Dalam manajemen kelas <strong>TaRL</strong> dengan guru tunggal, teknik <strong>rotasi kelompok terstruktur (station rotation / targeted small-group instruction)</strong> memungkinkan guru memberikan perhatian intensif kepada setiap level secara bergiliran sementara kelompok lain menjalankan aktivitas terpandu yang jelas.",
            cat: "Pedagogik - Pendekatan TaRL"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - INKLUSI (ADHD / HAMBATAN PEMUSATAN PERHATIAN):</strong><br>Bimo adalah murid kelas III SD dengan karakteristik ADHD (<em>Attention Deficit Hyperactivity Disorder</em>). Ia sangat energik, sulit duduk diam lebih dari 10 menit, dan sering lupa urutan instruksi tugas yang panjang. Strategi manajemen instruksional inklusif yang paling tepat diterapkan guru untuk membantu Bimo berhasil menyelesaikan tugas adalah...",
            ans: "Memecah tugas panjang menjadi langkah-langkah kecil (chunking) dengan daftar periksa (checklist) visual, menempatkan Bimo di area minim distraksi visual, serta memberinya peran gerak terstruktur seperti membagikan LKS",
            opts: cleanAndValidateOptions([
                { text: "Memecah tugas panjang menjadi langkah-langkah kecil (chunking) dengan daftar periksa (checklist) visual, menempatkan Bimo di area minim distraksi visual, serta memberinya peran gerak terstruktur seperti membagikan LKS", score: 1 },
                { text: "Menempatkan Bimo tepat di samping jendela koridor agar ia dapat melihat aktivitas di luar kelas saat bosan", score: 0 },
                { text: "Memberikan tiga lembar instruksi tertulis sekaligus dan menghukumnya setiap kali ada langkah yang terlewat", score: 0 },
                { text: "Melarang Bimo mengikuti jam istirahat sampai ia mampu duduk diam tanpa bergerak selama 2 jam pelajaran", score: 0 },
                { text: "Meminta orang tua Bimo memindahkannya ke sekolah luar biasa karena ia terlalu aktif di kelas", score: 0 }
            ]),
            exp: "Murid dengan <strong>ADHD</strong> sangat terbantu dengan strategi <strong>chunking</strong> (memecah tugas menjadi bagian kecil bertahap), dukungan <em>visual checklist</em> untuk fungsi eksekutif, pengurangan distraksi lingkungan (jauh dari jendela/pintu), serta penyaluran energi kinestetik secara positif.",
            cat: "Pedagogik - Pendidikan Inklusif"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - SINTAKS PBL (ORGANISASI BELAJAR):</strong><br>Pada awal penerapan <em>Problem Based Learning</em> di kelas V SD mengenai masalah banjir rob dan abrasi pantai, murid tampak antusias setelah melihat foto dokumentasi lapangan, namun mereka bingung harus mulai menyelidiki dari aspek apa. Langkah guru pada fase kedua PBL (<strong>Mengorganisasikan peserta didik untuk belajar</strong>) yang paling tepat adalah...",
            ans: "Membantu murid mendefinisikan serta mengorganisasikan sub-pertanyaan penyelidikan, membagi peran di dalam kelompok, dan merencanakan sumber data yang diperlukan",
            opts: cleanAndValidateOptions([
                { text: "Membantu murid mendefinisikan serta mengorganisasikan sub-pertanyaan penyelidikan, membagi peran di dalam kelompok, dan merencanakan sumber data yang diperlukan", score: 1 },
                { text: "Langsung meminta murid mempresentasikan poster solusi di depan kepala sekolah", score: 0 },
                { text: "Menayangkan video banjir rob dari negara lain selama sisa jam pelajaran berlangsung", score: 0 },
                { text: "Memberikan tes tulis pilihan ganda untuk mengukur hafalan murid tentang nama-nama pantai di Indonesia", score: 0 },
                { text: "Menyimpulkan penyebab banjir rob secara sepihak agar waktu diskusi kelompok tidak terbuang", score: 0 }
            ]),
            exp: "Fase kedua <strong>Problem Based Learning</strong> adalah <strong>Mengorganisasikan peserta didik untuk belajar</strong>, di mana guru membantu murid memetakan aspek masalah yang perlu diselidiki, membagi tugas anggota kelompok, dan menyiapkan rencana investigasi.",
            cat: "Pedagogik - Model Pembelajaran (PBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - PjBL (EVALUASI PENGALAMAN BELAJAR):</strong><br>Setelah proyek pembuatan <em>'Komik Edukasi Anti-Perundungan (Anti-Bullying)'</em> di kelas VI SD selesai dipamerkan, Bu Citra mengajak seluruh murid duduk melingkar untuk berbagi cerita tentang tantangan terbesar saat bekerja dalam tim, keterampilan baru yang mereka pelajari, serta perasaan mereka setelah karya dibaca adik kelas. Langkah ini merupakan sintaks terakhir PjBL, yaitu...",
            ans: "Mengevaluasi pengalaman belajar (Evaluate the Experience)",
            opts: cleanAndValidateOptions([
                { text: "Mengevaluasi pengalaman belajar (Evaluate the Experience)", score: 1 },
                { text: "Penentuan pertanyaan mendasar (Start with the Essential Question)", score: 0 },
                { text: "Mendesain perencanaan proyek (Design a Plan for the Project)", score: 0 },
                { text: "Menyusun jadwal pembuatan (Create a Schedule)", score: 0 },
                { text: "Memonitor keaktifan dan perkembangan proyek (Monitor the Students and Progress)", score: 0 }
            ]),
            exp: "Sintaks keenam (penutup) dalam <strong>Project Based Learning</strong> adalah <strong>Mengevaluasi pengalaman belajar</strong>, di mana guru dan murid melakukan refleksi individu maupun kelompok terhadap proses, dinamika kerja sama, serta pemaknaan hasil proyek yang telah dijalankan.",
            cat: "Pedagogik - Model Pembelajaran (PjBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - INTEGRASI TEKNOLOGI & PEMBELAJARAN BERDIFERENSIASI:</strong><br>Bu Sarah ingin memanfaatkan fasilitas Chromebook/tablet sekolah untuk pembelajaran berdiferensiasi pada muatan IPAS kelas VI SD materi tata surya. Ia menyiapkan tiga jalur eksplorasi digital:<br>1) Simulasi interaktif orbit planet berbasis sentuhan dengan narasi audio untuk murid yang membutuhkan dukungan visual-auditori.<br>2) Artikel digital beranotasi disertai glosarium interaktif untuk kelompok kesiapan menengah.<br>3) Tantangan analisis data jarak planet dalam satuan astronomi (\\( \\text{AU} \\)) dan periode revolusi untuk kelompok kesiapan lanjut.<br>Integrasi yang dilakukan Bu Sarah menunjukkan sinergi antara...",
            ans: "Pembelajaran berdiferensiasi konten-proses dengan pemanfaatan teknologi edukasi adaptif",
            opts: cleanAndValidateOptions([
                { text: "Pembelajaran berdiferensiasi konten-proses dengan pemanfaatan teknologi edukasi adaptif", score: 1 },
                { text: "Pengajaran tradisional satu arah dengan pemindahan buku cetak ke layar monitor semata", score: 0 },
                { text: "Kompetisi permainan daring individual tanpa keterkaitan dengan capaian pembelajaran IPAS", score: 0 },
                { text: "Segregasi kemampuan murid berdasarkan kepemilikan perangkat elektronik pribadi", score: 0 },
                { text: "Evaluasi sumatif terstandar yang melarang kolaborasi maupun eksplorasi mandiri", score: 0 }
            ]),
            exp: "Teknologi pendidikan menjadi sangat bermakna ketika digunakan untuk mendukung <strong>diferensiasi konten dan proses</strong> secara fleksibel sesuai tingkat kesiapan dan modalitas belajar murid menuju pemahaman konsep tata surya.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS - SINTESIS STRATEGI INKLUSIF & MODEL AKTIF SD:</strong><br>Pak Arya mengajar di kelas V SD inklusi dengan beragam karakteristik murid: ada murid berbakat akademik (<em>gifted</em>), murid reguler dengan beragam gaya belajar, satu murid dengan hambatan pendengaran ringan, serta dua murid yang hasil asesmen TaRL-nya menunjukkan literasi membaca masih pada tahap awal. Saat merancang proyek PjBL <em>'Kampanye Hemat Air Bersih di Sekolah'</em>, strategi komprehensif paling ideal yang menggabungkan UDL, Diferensiasi, dan TaRL adalah...",
            ans: "Menyediakan panduan proyek multimoda (infografis visual, teks bertingkat sesuai level literasi TaRL, dan video bersari kata), membagi peran tim yang memberdayakan kekuatan tiap anak, memberikan pengayaan riset audit air bagi murid berbakat, serta menyediakan opsi format kampanye akhir",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan panduan proyek multimoda (infografis visual, teks bertingkat sesuai level literasi TaRL, dan video bersari kata), membagi peran tim yang memberdayakan kekuatan tiap anak, memberikan pengayaan riset audit air bagi murid berbakat, serta menyediakan opsi format kampanye akhir", score: 1 },
                { text: "Memisahkan murid berbakat ke dalam satu kelompok eksklusif, sementara murid berkebutuhan khusus dan murid literasi awal diminta menonton dari pinggir kelas", score: 0 },
                { text: "Menyederhanakan materi proyek hingga ke level kelas I SD untuk seluruh kelas agar murid literasi awal tidak kesulitan", score: 0 },
                { text: "Mewajibkan seluruh murid menyusun laporan ilmiah tertulis 10 halaman tanpa gambar dan mempresentasikannya secara lisan tanpa alat bantu", score: 0 },
                { text: "Membatalkan model PjBL dan menggantinya dengan metode dikte catatan harian karena keragaman kelas dianggap terlalu kompleks", score: 0 }
            ]),
            exp: "Integrasi optimal di kelas SD inklusif memadukan: (1) <strong>UDL</strong> melalui akses materi multimoda (visual, takarir/caption, opsi produk), (2) <strong>TaRL</strong> melalui penyesuaian bahan bacaan sesuai level literasi aktual, serta (3) <strong>Pembelajaran Berdiferensiasi</strong> melalui pengayaan bagi murid berbakat dan pembagian peran kolaboratif yang menghargai potensi setiap individu.",
            cat: "Pedagogik - Pendidikan Inklusif & Diferensiasi"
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

    const soalPKhususC = [
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI:</strong><br>Bu Rina mengajar kelas II SD dengan mayoritas peserta didik yang belum lancar membaca kalimat majemuk, namun memiliki ketertarikan tinggi pada cerita bergambar tentang hewan lokal. Untuk memfasilitasi kemampuan membaca pemahaman dan kelancaran membaca (<em>reading fluency</em>), langkah intervensi literasi berdiferensiasi yang paling efektif diterapkan Bu Rina adalah...",
            ans: "Menggunakan buku berjenjang (leveled books) bertema fauna lokal dengan metode membaca terbimbing (guided reading) dalam kelompok kecil homogen.",
            opts: cleanAndValidateOptions([
                { text: "Menggunakan buku berjenjang (leveled books) bertema fauna lokal dengan metode membaca terbimbing (guided reading) dalam kelompok kecil homogen.", score: 1 },
                { text: "Meminta seluruh siswa membaca nyaring teks bacaan standar kelas II secara bergantian di depan kelas agar terbiasa.", score: 0 },
                { text: "Memberikan latihan soal pilihan ganda pemahaman bacaan yang panjang setiap hari untuk melatih kecepatan membaca.", score: 0 },
                { text: "Menugaskan siswa menyalin paragraf dari buku paket ke buku tulis agar siswa menghafal ejaan kata-kata sulit.", score: 0 },
                { text: "Menunda pembelajaran membaca teks dan meminta siswa menghafal seluruh abjad dari awal selama satu semester penuh.", score: 0 }
            ]),
            exp: "Penggunaan <strong>buku berjenjang (<em>leveled books</em>)</strong> yang disesuaikan dengan minat siswa (fauna lokal) melalui strategi <strong><em>guided reading</em></strong> dalam kelompok kecil memungkinkan guru memberikan <em>scaffolding</em> yang tepat sesuai zona perkembangan proksimal (ZPD) siswa tanpa memicu kecemasan membaca.",
            cat: "Pedagogik - Literasi & Numerasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS NUMERASI:</strong><br>Perhatikan representasi visual pecahan yang digambar siswa kelas IV berikut saat diminta menunjukkan nilai \\( \\frac{1}{3} \\) bagian:<div style='margin: 12px 0; text-align: center;'><svg width='260' height='90' viewBox='0 0 260 90' xmlns='http://www.w3.org/2000/svg'><rect x='20' y='15' width='140' height='60' fill='#FFFFFF' stroke='#1E293B' stroke-width='2'/><line x1='50' y1='15' x2='50' y2='75' stroke='#1E293B' stroke-width='2'/><line x1='110' y1='15' x2='110' y2='75' stroke='#1E293B' stroke-width='2'/><rect x='21' y='16' width='28' height='58' fill='#4F46E5' opacity='0.8'/><text x='210' y='42' fill='#1E293B' font-size='11' font-weight='bold' text-anchor='middle'>Arsiran Siswa:</text><text x='210' y='58' fill='#4F46E5' font-size='12' font-weight='bold' text-anchor='middle'>1 dari 3 bagian</text></svg></div>Miskonsepsi mendasar yang dialami siswa tersebut beserta tindakan perbaikan konseptual paling tepat yang harus dilakukan guru adalah...",
            ans: "Siswa mengabaikan syarat pembagian bagian yang sama besar (kongruen); guru perlu memfasilitasi eksplorasi melipat kertas menjadi tiga bagian yang saling menutupi tepat sama luas.",
            opts: cleanAndValidateOptions([
                { text: "Siswa mengabaikan syarat pembagian bagian yang sama besar (kongruen); guru perlu memfasilitasi eksplorasi melipat kertas menjadi tiga bagian yang saling menutupi tepat sama luas.", score: 1 },
                { text: "Siswa keliru menentukan pembilang dan penyebut; guru perlu meminta siswa menghafal rumus pecahan senilai secara berulang.", score: 0 },
                { text: "Siswa belum memahami bangun datar persegi panjang; guru perlu mengganti media gambar menjadi lingkaran tanpa penjelasan luas.", score: 0 },
                { text: "Siswa salah mewarnai bagian tengah; guru perlu memberi contoh gambar yang benar di papan tulis lalu memberi nilai nol.", score: 0 },
                { text: "Siswa kurang teliti menggunakan penggaris; guru perlu memberikan tugas menggambar 20 persegi panjang di rumah.", score: 0 }
            ]),
            exp: "Konsep pecahan \\( \\frac{a}{b} \\) sebagai bagian dari keseluruhan (<em>part-whole</em>) mensyaratkan keseluruhan dibagi menjadi \\( b \\) bagian yang <strong>sama besar/luas (kongruen)</strong>. Aktivitas manipulatif melipat kertas membantu siswa mengonstruksi makna kesamaan luas secara konkret.",
            cat: "Pedagogik - Literasi & Numerasi"
        },
        {
            type: "BINARY",
            q: "<strong>INOVASI TEKNOLOGI (TPACK):</strong><br>Pak Dimas ingin mengajarkan materi siklus air pada siswa kelas V SD. Di sekolahnya tersedia 5 tablet dengan akses internet terbatas dan lingkungan sekitar sekolah memiliki area resapan serta saluran drainase. Berdasarkan kerangka kerja <em>Technological Pedagogical Content Knowledge</em> (TPACK), integrasi pembelajaran yang paling bermakna adalah...",
            ans: "Mengajak siswa mengamati langsung aliran air di lingkungan sekolah, mendokumentasikannya dengan kamera tablet, lalu menyusun bagan interaktif proses evaporasi hingga infiltrasi secara berkelompok.",
            opts: cleanAndValidateOptions([
                { text: "Mengajak siswa mengamati langsung aliran air di lingkungan sekolah, mendokumentasikannya dengan kamera tablet, lalu menyusun bagan interaktif proses evaporasi hingga infiltrasi secara berkelompok.", score: 1 },
                { text: "Memutar video animasi siklus air berdurasi 45 menit dari internet menggunakan proyektor sementara siswa mencatat seluruh narasi video.", score: 0 },
                { text: "Menugaskan seluruh siswa mencari definisi istilah siklus air di mesin pencari internet secara individu menggunakan 5 tablet secara bergantian.", score: 0 },
                { text: "Menampilkan salindia presentasi berisi teks definisi siklus air yang penuh animasi transisi warna-warni agar siswa tidak mengantuk.", score: 0 },
                { text: "Mengganti kegiatan praktik lapangan sepenuhnya dengan permainan kuis daring agar kelas terlihat modern dan berbasis digital.", score: 0 }
            ]),
            exp: "Kerangka <strong>TPACK</strong> menekankan irisan harmonis antara konten (siklus air), pedagogi (inkuiri kolaboratif kontekstual), dan teknologi (pemanfaatan kamera tablet dan aplikasi bagan sebagai alat bantu konstruksi pengetahuan, bukan sekadar pengganti ceramah).",
            cat: "Pedagogik - Inovasi Teknologi"
        },
        {
            type: "BINARY",
            q: "<strong>INOVASI TEKNOLOGI (COGNITIVE LOAD THEORY):</strong><br>Bu Sari membuat media pembelajaran berbasis multimedia tentang sistem pencernaan manusia untuk siswa kelas V SD. Dalam satu layar salindia, ia memasukkan paragraf penjelasan yang panjang, membacakan teks tersebut kata demi kata secara bersamaan, serta menambahkan musik latar ceria dan gambar animasi bergerak di sudut layar. Menurut <em>Cognitive Load Theory</em> (Teori Beban Kognitif), desain media tersebut bermasalah karena...",
            ans: "Menimbulkan beban kognitif ekstrinsik (extraneous cognitive load) tinggi akibat efek redundansi dan pemecahan perhatian (split-attention) pada memori kerja siswa.",
            opts: cleanAndValidateOptions([
                { text: "Menimbulkan beban kognitif ekstrinsik (extraneous cognitive load) tinggi akibat efek redundansi dan pemecahan perhatian (split-attention) pada memori kerja siswa.", score: 1 },
                { text: "Mengurangi beban kognitif intrinsik (intrinsic cognitive load) secara drastis sehingga materi menjadi terlalu mudah bagi siswa SD.", score: 0 },
                { text: "Meningkatkan beban kognitif konstruktif (germane cognitive load) karena musik latar membantu memperkuat daya ingat jangka panjang.", score: 0 },
                { text: "Mengoptimalkan saluran visual dan auditori secara bersamaan sehingga kapasitas memori kerja siswa menjadi tidak terbatas.", score: 0 },
                { text: "Menghilangkan kebutuhan siswa untuk melakukan pemrosesan informasi mendalam karena semua teks sudah dibacakan oleh guru.", score: 0 }
            ]),
            exp: "Dalam <strong><em>Cognitive Load Theory</em></strong> (Sweller & Mayer), menyajikan teks panjang yang sama persis dengan narasi lisan (<em>redundancy effect</em>) ditambah animasi/musik yang tidak relevan akan membebani <strong>beban kognitif ekstrinsik</strong> dan menguras kapasitas memori kerja (<em>working memory</em>).",
            cat: "Pedagogik - Inovasi Teknologi"
        },
        {
            type: "BINARY",
            q: "<strong>PSIKOLOGI PENDIDIKAN & PSE (CASEL):</strong><br>Saat kerja kelompok di kelas IV SD, Andi marah dan merobek kertas hasil diskusi karena idenya ditolak oleh teman-temannya. Berdasarkan kerangka pembelajaran sosial emosional CASEL, kompetensi utama yang perlu dilatihkan guru kepada Andi terlebih dahulu sebelum memintanya kembali berdiskusi adalah...",
            ans: "Kesadaran diri (self-awareness) untuk mengenali emosi marah yang muncul dan pengelolaan diri (self-management) melalui teknik jeda napas untuk menenangkan diri.",
            opts: cleanAndValidateOptions([
                { text: "Kesadaran diri (self-awareness) untuk mengenali emosi marah yang muncul dan pengelolaan diri (self-management) melalui teknik jeda napas untuk menenangkan diri.", score: 1 },
                { text: "Pengambilan keputusan yang bertanggung jawab (responsible decision-making) dengan langsung menghukum Andi menulis surat permintaan maaf.", score: 0 },
                { text: "Kesadaran sosial (social awareness) dengan meminta Andi langsung memuji ide teman-temannya di depan seluruh kelas saat itu juga.", score: 0 },
                { text: "Keterampilan berelasi (relationship skills) dengan memaksa Andi tetap berada di kelompok tersebut agar terbiasa menghadapi konflik.", score: 0 },
                { text: "Kepatuhan aturan kelas dengan mengurangi poin sikap Andi di buku catatan harian agar memberikan efek jera kepada siswa lain.", score: 0 }
            ]),
            exp: "Dalam kerangka <strong>CASEL</strong>, regulasi emosi dimulai dari <strong><em>self-awareness</em></strong> (mengidentifikasi perasaan marah dan pemicunya) serta <strong><em>self-management</em></strong> (mengelola impuls dan menenangkan diri) sebelum individu mampu berempati maupun bernegosiasi dalam kelompok.",
            cat: "Pedagogik - Psikologi & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>PSIKOLOGI PENDIDIKAN (GROWTH MINDSET):</strong><br>Seorang siswa kelas III SD berkata dengan murung, <em>'Bu, aku memang tidak berbakat matematika, otakku tidak pintar berhitung seperti Rani.'</em> Respons umpan balik guru yang paling tepat untuk menumbuhkan pola pikir berkembang (<em>growth mindset</em>) menurut Carol Dweck adalah...",
            ans: "Memvalidasi kesulitannya, lalu menyampaikan bahwa kemampuan berhitung berkembang seperti otot yang dilatih, serta membimbingnya mencoba strategi visual baru langkah demi langkah.",
            opts: cleanAndValidateOptions([
                { text: "Memvalidasi kesulitannya, lalu menyampaikan bahwa kemampuan berhitung berkembang seperti otot yang dilatih, serta membimbingnya mencoba strategi visual baru langkah demi langkah.", score: 1 },
                { text: "Menghiburnya dengan mengatakan bahwa setiap anak punya bakat berbeda dan mungkin bakatnya bukan di matematika melainkan di seni.", score: 0 },
                { text: "Memujinya sebagai anak yang sangat cerdas dan pasti bisa mengerjakan soal tersebut jika ia mau berusaha lebih keras lagi.", score: 0 },
                { text: "Memberikan soal yang jauh lebih mudah daripada teman-temannya agar ia cepat selesai dan merasa dirinya pintar.", score: 0 },
                { text: "Meminta Rani mengerjakan soal tersebut di papan tulis agar siswa tersebut termotivasi meniru kepintaran temannya.", score: 0 }
            ]),
            exp: "<strong><em>Growth mindset</em></strong> dibangun dengan menekankan neuroplastisitas (otak bertumbuh melalui tantangan dan strategi efektif) serta memuji <strong>proses dan strategi</strong>, bukan melabeli bakat bawaan atau sekadar menyuruh 'berusaha keras' tanpa bimbingan strategi baru.",
            cat: "Pedagogik - Psikologi & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>PSIKOLOGI PENDIDIKAN (TEORI FLOW):</strong><br>Perhatikan grafik model kondisi psikologis <em>Flow</em> (Mihaly Csikszentmihalyi) dalam pembelajaran berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='260' height='150' viewBox='0 0 260 150' xmlns='http://www.w3.org/2000/svg'><line x1='45' y1='125' x2='235' y2='125' stroke='#1E293B' stroke-width='2'/><line x1='45' y1='125' x2='45' y2='15' stroke='#1E293B' stroke-width='2'/><polygon points='45,125 225,20 225,65 85,125' fill='#DBEAFE' stroke='#2563EB' stroke-width='1.5'/><text x='155' y='72' fill='#1E40AF' font-size='10' font-weight='bold' text-anchor='middle' transform='rotate(-28 155 72)'>Kanal FLOW</text><text x='85' y='45' fill='#DC2626' font-size='10' font-weight='bold' text-anchor='middle'>Area X</text><text x='185' y='110' fill='#D97706' font-size='10' font-weight='bold' text-anchor='middle'>Area Y</text><text x='140' y='142' fill='#0F172A' font-size='9' font-weight='bold' text-anchor='middle'>Tingkat Keterampilan Siswa →</text><text x='16' y='70' fill='#0F172A' font-size='9' font-weight='bold' text-anchor='middle' transform='rotate(-90 16 70)'>Tingkat Tantangan →</text></svg></div>Jika beberapa siswa kelas VI berada pada <strong>Area X</strong> (tantangan tugas sangat tinggi, keterampilan siswa masih rendah) sehingga tampak gelisah dan menyerah, strategi pedagogis untuk membawa mereka masuk ke <strong>Kanal Flow</strong> adalah...",
            ans: "Memberikan scaffolding berupa pemecahan tugas menjadi sub-target bertahap disertai panduan rubrik yang jelas agar keterampilan siswa meningkat seiring tantangan.",
            opts: cleanAndValidateOptions([
                { text: "Memberikan scaffolding berupa pemecahan tugas menjadi sub-target bertahap disertai panduan rubrik yang jelas agar keterampilan siswa meningkat seiring tantangan.", score: 1 },
                { text: "Menurunkan standar kompetensi seluruh kelas ke level paling dasar agar tidak ada satu pun siswa yang merasa kesulitan.", score: 0 },
                { text: "Menambahkan batas waktu pengerjaan yang lebih ketat agar siswa terpacu menyelesaikan tantangan tinggi tersebut.", score: 0 },
                { text: "Membiarkan siswa berada pada Area X karena rasa cemas merupakan bagian alami dari pembentukan mental kompetitif.", score: 0 },
                { text: "Memberikan tugas tambahan yang lebih kompleks bagi siswa yang gelisah agar perhatiannya teralihkan.", score: 0 }
            ]),
            exp: "Area X adalah zona <strong>kecemasan (<em>anxiety</em>)</strong> karena tantangan melampaui keterampilan. Untuk masuk ke kanal <strong><em>Flow</em></strong> (keseimbangan tantangan dan keterampilan), guru perlu menyediakan <em>scaffolding</em> dan target bertahap yang meningkatkan kapasitas keterampilan siswa.",
            cat: "Pedagogik - Psikologi & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI KRITIS:</strong><br>Siswa kelas V SD membaca dua poster berbeda tentang jajanan kemasan di kantin sekolah: poster pertama berasal dari iklan produsen minuman manis, sedangkan poster kedua merupakan infografis dari Dinas Kesehatan tentang batas konsumsi gula harian anak. Kegiatan literasi informasi tingkat tinggi yang paling tepat dirancang guru adalah...",
            ans: "Memfasilitasi siswa membandingkan tujuan penulis, bukti data, dan klaim persuasif dari kedua poster untuk menyimpulkan pilihan jajanan yang sehat.",
            opts: cleanAndValidateOptions([
                { text: "Memfasilitasi siswa membandingkan tujuan penulis, bukti data, dan klaim persuasif dari kedua poster untuk menyimpulkan pilihan jajanan yang sehat.", score: 1 },
                { text: "Meminta siswa menyalin seluruh informasi gizi dari kedua poster ke dalam buku catatan IPA tanpa memberikan komentar.", score: 0 },
                { text: "Menyuruh siswa menghafal batas maksimal gram gula per hari yang tertera pada poster Dinas Kesehatan untuk kuis lisan.", score: 0 },
                { text: "Melarang siswa melihat poster iklan produk minuman karena dianggap tidak memiliki nilai edukatif sama sekali.", score: 0 },
                { text: "Menghitung jumlah kata sifat yang terdapat pada masing-masing poster sebagai latihan tata bahasa Indonesia.", score: 0 }
            ]),
            exp: "Literasi multimodal dan kritis menuntut peserta didik mampu mengevaluasi sumber informasi, mengenali bias atau tujuan komersial versus edukatif, serta menyintesis fakta lintas teks untuk pengambilan keputusan sehari-hari.",
            cat: "Pedagogik - Literasi & Numerasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS NUMERASI:</strong><br>Dalam pembelajaran pengolahan data di kelas V SD, siswa mengumpulkan data berat badan teman sekelas dalam kilogram: \\( 28, 30, 29, 31, 30, 29, 54 \\). Salah satu siswa terdata memiliki berat \\( 54\\text{ kg} \\) (pencilan/<em>outlier</em>). Ketika siswa diminta menentukan ukuran pemusatan yang paling mewakili berat badan khas kelas tersebut, bimbingan numerasi yang paling tepat diberikan guru adalah...",
            ans: "Mengajak siswa menghitung mean dan median, lalu mendiskusikan mengapa median (30 kg) lebih representatif karena nilai ekstrem 54 kg menarik nilai rata-rata (mean) ke atas.",
            opts: cleanAndValidateOptions([
                { text: "Mengajak siswa menghitung mean dan median, lalu mendiskusikan mengapa median (30 kg) lebih representatif karena nilai ekstrem 54 kg menarik nilai rata-rata (mean) ke atas.", score: 1 },
                { text: "Menghapus data 54 kg dari daftar pengamatan agar nilai mean dan median menjadi sama persis dan mudah dihitung.", score: 0 },
                { text: "Menegaskan bahwa mean (rata-rata) selalu merupakan ukuran pemusatan terbaik dalam setiap kondisi data statistik.", score: 0 },
                { text: "Meminta siswa membulatkan semua angka menjadi kelipatan sepuluh agar tidak muncul nilai ekstrem dalam perhitungan.", score: 0 },
                { text: "Menyuruh siswa hanya menggunakan jangkauan (range) sebagai satu-satunya ukuran untuk menggambarkan kondisi kelas.", score: 0 }
            ]),
            exp: "Pada data terurut \\( 28, 29, 29, 30, 30, 31, 54 \\), diperoleh \\( \\text{Median} = 30\\text{ kg} \\), sedangkan \\( \\text{Mean} = \\frac{231}{7} = 33\\text{ kg} \\). Kehadiran pencilan (\\( 54\\text{ kg} \\)) membuat mean bergeser menjauhi mayoritas data, sehingga median jauh lebih representatif.",
            cat: "Pedagogik - Literasi & Numerasi"
        },
        {
            type: "BINARY",
            q: "<strong>INOVASI TEKNOLOGI (TPACK & SAMR):</strong><br>Guru kelas VI SD ingin meningkatkan pembelajaran geometri bangun ruang dari sekadar melihat gambar jaring-jaring di buku cetak menjadi eksplorasi spasial aktif. Pemanfaatan teknologi yang mencerminkan tingkat <em>Redefinition</em> (transformasi bermakna dalam TPACK) adalah...",
            ans: "Siswa merancang kemasan produk ramah lingkungan berbentuk prisma/limas menggunakan aplikasi pemodelan 3D/AR, menguji volume dan luas permukaannya secara virtual, lalu mempresentasikan prototipenya.",
            opts: cleanAndValidateOptions([
                { text: "Siswa merancang kemasan produk ramah lingkungan berbentuk prisma/limas menggunakan aplikasi pemodelan 3D/AR, menguji volume dan luas permukaannya secara virtual, lalu mempresentasikan prototipenya.", score: 1 },
                { text: "Guru memindai halaman buku cetak jaring-jaring kubus menjadi dokumen PDF dan membagikannya ke grup pesan orang tua.", score: 0 },
                { text: "Siswa mengerjakan soal pilihan ganda menghitung volume kubus melalui formulir daring yang langsung menampilkan skor otomatis.", score: 0 },
                { text: "Guru menampilkan gambar jaring-jaring balok menggunakan papan tulis interaktif menggantikan papan tulis kapur konvensional.", score: 0 },
                { text: "Siswa mengetik rumus-rumus luas permukaan bangun ruang menggunakan aplikasi pengolah kata lalu mencetaknya.", score: 0 }
            ]),
            exp: "Pemodelan 3D/<em>Augmented Reality</em> (AR) memungkinkan siswa memanipulasi objek spasial dan menguji desain rekayasa secara langsung—tugas autentik yang tidak mungkin dilakukan hanya dengan kertas dan pensil (<em>Redefinition</em>).",
            cat: "Pedagogik - Inovasi Teknologi"
        },
        {
            type: "BINARY",
            q: "<strong>INOVASI TEKNOLOGI (COGNITIVE LOAD THEORY):</strong><br>Perhatikan dua desain kartu instruksi percobaan listrik sederhana untuk siswa kelas VI SD berikut:<div style='margin: 12px 0; text-align: center;'><svg width='320' height='115' viewBox='0 0 320 115' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='10' width='140' height='95' rx='6' fill='#FEF2F2' stroke='#DC2626' stroke-width='1.5'/><text x='80' y='26' fill='#991B1B' font-size='9' font-weight='bold' text-anchor='middle'>Desain A (Terpisah)</text><circle cx='50' cy='52' r='12' fill='none' stroke='#1E293B' stroke-width='1.5'/><line x1='62' y1='52' x2='110' y2='52' stroke='#1E293B' stroke-width='1.5'/><text x='80' y='78' fill='#334155' font-size='8' text-anchor='middle'>1. Komponen X adalah saklar</text><text x='80' y='90' fill='#334155' font-size='8' text-anchor='middle'>2. Komponen Y adalah lampu</text><rect x='170' y='10' width='140' height='95' rx='6' fill='#ECFDF5' stroke='#059669' stroke-width='1.5'/><text x='240' y='26' fill='#065F46' font-size='9' font-weight='bold' text-anchor='middle'>Desain B (Terintegrasi)</text><circle cx='215' cy='62' r='12' fill='none' stroke='#1E293B' stroke-width='1.5'/><text x='215' y='44' fill='#065F46' font-size='8' font-weight='bold' text-anchor='middle'>Lampu (Y)</text><line x1='227' y1='62' x2='275' y2='62' stroke='#1E293B' stroke-width='1.5'/><text x='265' y='44' fill='#065F46' font-size='8' font-weight='bold' text-anchor='middle'>Saklar (X)</text></svg></div>Berdasarkan prinsip <em>Spatial Contiguity</em> dalam <em>Cognitive Load Theory</em>, mengapa <strong>Desain B</strong> lebih efektif bagi pemahaman siswa SD?",
            ans: "Label teks ditempatkan dekat dengan bagian gambar yang relevan sehingga siswa tidak membuang kapasitas memori kerja untuk mencari padanan antara keterangan dan diagram.",
            opts: cleanAndValidateOptions([
                { text: "Label teks ditempatkan dekat dengan bagian gambar yang relevan sehingga siswa tidak membuang kapasitas memori kerja untuk mencari padanan antara keterangan dan diagram.", score: 1 },
                { text: "Desain B menggunakan warna hijau yang secara biologis meningkatkan kecerdasan spasial siswa dalam waktu singkat.", score: 0 },
                { text: "Desain B menghilangkan seluruh teks penjelasan sehingga siswa dipaksa menebak fungsi komponen secara mandiri.", score: 0 },
                { text: "Desain A memiliki terlalu sedikit kata sehingga tidak cukup merangsang memori jangka panjang siswa.", score: 0 },
                { text: "Penempatan teks terpisah di bawah gambar pada Desain A hanya cocok digunakan untuk pelajaran bahasa.", score: 0 }
            ]),
            exp: "Prinsip <strong><em>Spatial Contiguity</em></strong> (kedekatan spasial) menyatakan bahwa peserta didik belajar lebih baik ketika kata-kata dan gambar yang saling berkaitan disajikan berdekatan secara spasial, sehingga mencegah efek pemecahan perhatian (<em>split-attention effect</em>).",
            cat: "Pedagogik - Inovasi Teknologi"
        },
        {
            type: "BINARY",
            q: "<strong>PSIKOLOGI PENDIDIKAN & PSE (CASEL):</strong><br>Di kelas V SD terdapat siswa pindahan dari daerah berbeda yang memiliki logat bicara khas. Beberapa teman sekelas menirukan logatnya sambil tertawa saat ia membacakan hasil pengamatan. Tindakan guru yang paling selaras dengan pengembangan kompetensi <em>Social Awareness</em> (Kesadaran Sosial) dan <em>Relationship Skills</em> (Keterampilan Berelasi) adalah...",
            ans: "Menghentikan perilaku mengejek dengan tegas namun tenang, mengajak kelas berdiskusi tentang empati dan kekayaan budaya bahasa daerah, lalu membangun kesepakatan kelas yang inklusif.",
            opts: cleanAndValidateOptions([
                { text: "Menghentikan perilaku mengejek dengan tegas namun tenang, mengajak kelas berdiskusi tentang empati dan kekayaan budaya bahasa daerah, lalu membangun kesepakatan kelas yang inklusif.", score: 1 },
                { text: "Meminta siswa pindahan tersebut berlatih berbicara menggunakan logat kota setempat agar tidak lagi menjadi bahan tertawaan.", score: 0 },
                { text: "Mengabaikan kejadian tersebut karena menganggap candaan antaranak SD adalah hal wajar yang akan hilang dengan sendirinya.", score: 0 },
                { text: "Memarahi seluruh kelas dengan nada tinggi dan membatalkan jam istirahat selama satu minggu penuh sebagai hukuman kolektif.", score: 0 },
                { text: "Membebaskan siswa pindahan tersebut dari tugas presentasi lisan di depan kelas sepanjang semester agar ia merasa aman.", score: 0 }
            ]),
            exp: "<strong><em>Social awareness</em></strong> mencakup kemampuan berempati dan menghargai keragaman latar belakang, sedangkan <strong><em>relationship skills</em></strong> melibatkan komunikasi yang menghormati sesama. Diskusi reflektif dan pembaruan kesepakatan kelas menciptakan lingkungan psikologis yang aman (<em>psychological safety</em>).",
            cat: "Pedagogik - Psikologi & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>PSIKOLOGI PENDIDIKAN (GROWTH MINDSET):</strong><br>Saat pembelajaran projek membuat kincir angin sederhana, percobaan kelompok B gagal berputar saat diuji dengan kipas angin. Mereka tampak kecewa dan ingin membuang karyanya. Guru mengapresiasi dengan kalimat yang membangun <em>growth mindset</em>, yaitu...",
            ans: "'Kalian sudah berhasil menemukan satu desain baling-baling yang belum menangkap angin dengan optimal; mari kita amati sudut kemiringannya untuk perbaikan berikutnya.'",
            opts: cleanAndValidateOptions([
                { text: "'Kalian sudah berhasil menemukan satu desain baling-baling yang belum menangkap angin dengan optimal; mari kita amati sudut kemiringannya untuk perbaikan berikutnya.'", score: 1 },
                { text: "'Tidak apa-apa gagal, yang penting kalian sudah anak-anak yang baik dan sopan selama mengerjakan tugas kelompok.'", score: 0 },
                { text: "'Coba lihat kelompok A yang langsung berhasil karena mereka memang teliti dan berbakat membuat prakarya.'", score: 0 },
                { text: "'Jangan sedih, Bapak akan tetap memberi nilai 90 untuk semua kelompok asalkan kincir anginnya sudah dikumpulkan.'", score: 0 },
                { text: "'Kalian kurang berusaha keras, coba ulangi lagi dari awal dengan cara yang sama sampai kincirnya mau berputar.'", score: 0 }
            ]),
            exp: "Dalam budaya <strong><em>growth mindset</em></strong>, kegagalan dimaknai sebagai data umpan balik yang berharga (<em>productive failure</em>) untuk memperbaiki strategi dan melakukan iterasi desain, bukan akhir dari kemampuan.",
            cat: "Pedagogik - Psikologi & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>PSIKOLOGI PENDIDIKAN (TEORI FLOW):</strong><br>Dalam kegiatan literasi menulis cerita pendek di kelas IV SD, siswa yang memiliki kemampuan menulis tinggi tampak cepat menyelesaikan tugas dalam 10 menit lalu mulai mengganggu temannya karena bosan (<em>boredom</em>). Berdasarkan teori <em>Flow</em>, modifikasi tugas yang paling tepat dilakukan guru adalah...",
            ans: "Memberikan tantangan pengayaan berupa penulisan sudut pandang tokoh kedua atau penyusunan dialog yang mencerminkan konflik batin tokoh.",
            opts: cleanAndValidateOptions([
                { text: "Memberikan tantangan pengayaan berupa penulisan sudut pandang tokoh kedua atau penyusunan dialog yang mencerminkan konflik batin tokoh.", score: 1 },
                { text: "Meminta siswa tersebut menyalin ulang ceritanya sebanyak tiga kali dengan tulisan tegak bersambung agar waktunya habis.", score: 0 },
                { text: "Menugaskannya berkeliling kelas menjadi pengawas ketertiban dan mencatat nama teman-teman yang masih lambat menulis.", score: 0 },
                { text: "Memberikan sepuluh lembar kerja latihan tanda baca yang sama persis dengan materi yang sudah dikuasainya.", score: 0 },
                { text: "Membiarkannya bermain sendiri di pojok kelas asalkan tidak bersuara keras dan tidak mengganggu teman lain.", score: 0 }
            ]),
            exp: "Kebosanan muncul ketika keterampilan tinggi bertemu tantangan rendah. Menambah kompleksitas kualitatif (pengayaan kedalaman narasi/sudut pandang), bukan sekadar menambah kuantitas pekerjaan repetitif, akan mengembalikan siswa ke kanal <strong><em>Flow</em></strong>.",
            cat: "Pedagogik - Psikologi & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI AWAL:</strong><br>Seorang siswa kelas I SD mampu melafalkan bunyi setiap huruf secara terpisah (<em>/b/ - /u/ - /k/ - /u/</em>), tetapi kesulitan menggabungkan bunyi-bunyi tersebut menjadi satu kata bermakna (<em>'buku'</em>). Kesulitan spesifik dalam literasi awal ini berkaitan dengan aspek kesadaran fonologis (<em>phonological awareness</em>) pada keterampilan...",
            ans: "Sintesis fonem (phoneme blending), yang dapat dilatih melalui permainan menggabungkan suku kata secara perlahan lalu dipercepat dengan bantuan kartu huruf.",
            opts: cleanAndValidateOptions([
                { text: "Sintesis fonem (phoneme blending), yang dapat dilatih melalui permainan menggabungkan suku kata secara perlahan lalu dipercepat dengan bantuan kartu huruf.", score: 1 },
                { text: "Pemahaman kosakata abstrak, yang harus dilatih dengan membacakan kamus istilah ilmiah setiap pagi.", score: 0 },
                { text: "Motorik halus menulis, yang dapat diatasi dengan menebalkan garis putus-putus pada buku latihan menulis.", score: 0 },
                { text: "Kecepatan membaca diam (silent reading), yang dilatih dengan memberi batas waktu 1 menit per halaman bacaan.", score: 0 },
                { text: "Pengenalan huruf kapital, yang diperbaiki dengan menyuruh siswa menghafal urutan abjad secara terbalik.", score: 0 }
            ]),
            exp: "Kemampuan memadukan bunyi-bunyi huruf atau suku kata terpisah menjadi kata utuh disebut <strong><em>phoneme blending</em></strong> (sintesis fonem). Latihan penggabungan bunyi secara bertahap dan multisensori merupakan fondasi utama proses <em>decoding</em>.",
            cat: "Pedagogik - Literasi & Numerasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS NUMERASI:</strong><br>Siswa kelas III SD diberikan soal cerita: <em>'Ibu memiliki 24 kue. Kue tersebut akan dimasukkan ke dalam kantong plastik, masing-masing berisi 4 kue. Berapa kantong plastik yang dibutuhkan?'</em> Sebagian siswa bingung apakah harus menggunakan perkalian atau pembagian. Pendekatan konkret-piktorial-abstrak (CPA) yang paling tepat dilakukan guru adalah...",
            ans: "Membagikan 24 kancing kepada siswa untuk dikelompokkan 4-4 ke dalam wadah kecil (konkret), menggambar pengelompokannya (piktorial), lalu menuliskannya sebagai \\( 24 \\div 4 = 6 \\) (abstrak).",
            opts: cleanAndValidateOptions([
                { text: "Membagikan 24 kancing kepada siswa untuk dikelompokkan 4-4 ke dalam wadah kecil (konkret), menggambar pengelompokannya (piktorial), lalu menuliskannya sebagai \\( 24 \\div 4 = 6 \\) (abstrak).", score: 1 },
                { text: "Mengajarkan trik kata kunci bahwa jika ada kata 'masing-masing' pada soal cerita maka siswa harus langsung membagi angka yang besar dengan angka kecil.", score: 0 },
                { text: "Meminta siswa menghafal tabel pembagian 1 sampai 10 di depan kelas sebelum diizinkan membaca soal cerita matematika.", score: 0 },
                { text: "Langsung menuliskan bentuk pembagian bersusun (porogapit) di papan tulis dan meminta siswa menyalin langkah-langkahnya.", score: 0 },
                { text: "Mengganti soal cerita tersebut dengan deretan 30 soal hitung cepat pembagian tanpa konteks cerita agar siswa fokus pada angka.", score: 0 }
            ]),
            exp: "Pendekatan <strong>CPA (<em>Concrete-Pictorial-Abstract</em>)</strong> membangun pemahaman konseptual pembagian sebagai pengelompokan yang sama banyak (<em>measurement division</em>) secara bertahap, jauh lebih bermakna daripada trik menghafal kata kunci yang rentan gagal pada soal HOTS.",
            cat: "Pedagogik - Literasi & Numerasi"
        },
        {
            type: "BINARY",
            q: "<strong>INOVASI TEKNOLOGI (TPACK):</strong><br>Bu Nadia ingin melatih kemampuan bernalar kritis siswa kelas VI SD dalam mata pelajaran IPAS terkait dampak perubahan iklim terhadap ekosistem pesisir. Ia memutuskan menggunakan simulasi interaktif <em>PhET / Earth Viewer</em>. Agar penggunaan teknologi tersebut memenuhi prinsip TPACK secara utuh, skenario pembelajaran yang paling tepat adalah...",
            ans: "Siswa merumuskan hipotesis kenaikan suhu laut, memanipulasi variabel emisi pada simulasi untuk menguji hipotesisnya, mencatat data perubahan garis pantai, lalu mendiskusikan solusinya.",
            opts: cleanAndValidateOptions([
                { text: "Siswa merumuskan hipotesis kenaikan suhu laut, memanipulasi variabel emisi pada simulasi untuk menguji hipotesisnya, mencatat data perubahan garis pantai, lalu mendiskusikan solusinya.", score: 1 },
                { text: "Guru mendemonstrasikan simulasi di layar proyektor selama jam pelajaran sementara siswa duduk tenang menyimak penjelasan guru.", score: 0 },
                { text: "Siswa diberikan tautan simulasi untuk dibuka di rumah sebagai tugas mandiri tanpa lembar panduan penyelidikan atau diskusi kelas.", score: 0 },
                { text: "Guru meminta siswa mengambil tangkapan layar tampilan simulasi yang paling menarik lalu mencetaknya sebagai hiasan dinding kelas.", score: 0 },
                { text: "Siswa diminta membaca artikel teks tentang perubahan iklim terlebih dahulu, lalu simulasi hanya dibuka 3 menit terakhir sebagai hiburan.", score: 0 }
            ]),
            exp: "Simulasi digital menjadi bernilai pedagogis tinggi ketika dipadukan dengan <strong>pedagogi inkuiri ilmiah</strong> (berhipotesis, memanipulasi variabel, mengumpulkan bukti empiris virtual, dan menarik kesimpulan) untuk memperdalam pemahaman konten IPAS.",
            cat: "Pedagogik - Inovasi Teknologi"
        },
        {
            type: "BINARY",
            q: "<strong>INOVASI TEKNOLOGI (COGNITIVE LOAD THEORY):</strong><br>Pak Aris merekam video penjelasan langkah-langkah menghitung luas gabungan bangun datar berdurasi 18 menit untuk pembelajaran jarak jauh/mandiri siswa kelas V SD. Banyak siswa berhenti menonton di menit ke-5 dan mengaku bingung. Berdasarkan <em>Cognitive Load Theory</em>, strategi perbaikan video pembelajaran tersebut yang paling tepat adalah...",
            ans: "Menerapkan prinsip segmenting dengan memecah video menjadi 3 klip pendek berdurasi 4–5 menit per sub-konsep disertai jeda pertanyaan reflektif di akhir setiap segmen.",
            opts: cleanAndValidateOptions([
                { text: "Menerapkan prinsip segmenting dengan memecah video menjadi 3 klip pendek berdurasi 4–5 menit per sub-konsep disertai jeda pertanyaan reflektif di akhir setiap segmen.", score: 1 },
                { text: "Mempercepat tempo bicara dalam video agar seluruh materi 18 menit dapat dipadatkan menjadi satu video berdurasi 8 menit tanpa jeda.", score: 0 },
                { text: "Menambahkan teks berjalan (running text) berisi seluruh rumus bangun datar di bagian bawah video sepanjang durasi tayangan.", score: 0 },
                { text: "Mengganti rekaman suara guru dengan suara robot otomatis agar intonasinya terdengar seragam dari awal hingga akhir.", score: 0 },
                { text: "Menambahkan efek animasi kembang api setiap kali guru selesai menuliskan satu baris langkah perhitungan matematika.", score: 0 }
            ]),
            exp: "Prinsip <strong><em>Segmenting</em></strong> dalam teori beban kognitif multimedia mencegah kelebihan beban memori kerja (<em>working memory overload</em>) dengan menyajikan informasi kompleks dalam unit-unit kecil bermakna yang dikendalikan tempo pemrosesannya oleh peserta didik.",
            cat: "Pedagogik - Inovasi Teknologi"
        },
        {
            type: "BINARY",
            q: "<strong>PSIKOLOGI PENDIDIKAN & PSE (CASEL):</strong><br>Pada awal pagi sebelum pelajaran dimulai di kelas III SD, guru mengajak siswa melakukan aktivitas <em>'Roda Perasaan'</em> di mana setiap anak menempelkan penjepit namanya pada ikon emosi (senang, lelah, cemas, bersemangat) dan bagi yang berkenan boleh menceritakan alasannya secara singkat. Manfaat utama praktik PSE ini ditinjau dari dimensi CASEL dan kesiapan belajar adalah...",
            ans: "Melatih kesadaran diri (self-awareness) siswa dalam mengidentifikasi kondisi emosionalnya sekaligus memberi data bagi guru untuk menyesuaikan dukungan emosional selama pembelajaran.",
            opts: cleanAndValidateOptions([
                { text: "Melatih kesadaran diri (self-awareness) siswa dalam mengidentifikasi kondisi emosionalnya sekaligus memberi data bagi guru untuk menyesuaikan dukungan emosional selama pembelajaran.", score: 1 },
                { text: "Memilah siswa yang sedang sedih atau lelah agar dikelompokkan terpisah dari siswa yang bersemangat selama jam pelajaran.", score: 0 },
                { text: "Menggantikan seluruh kegiatan apersepsi akademik sehingga guru tidak perlu lagi mengecek pengetahuan awal siswa.", score: 0 },
                { text: "Menilai kepribadian siswa sebagai dasar pengisian nilai sikap pada rapor akhir semester secara kuantitatif.", score: 0 },
                { text: "Mewajibkan setiap anak yang merasa cemas untuk menjelaskan masalah keluarganya di hadapan seluruh teman sekelas.", score: 0 }
            ]),
            exp: "<em>Emotional check-in</em> rutin membantu anak membangun literasi emosi (<strong><em>self-awareness</em></strong>) sekaligus mengaktifkan regulasi sistem limbik agar korteks prefrontal siap memproses pembelajaran akademik.",
            cat: "Pedagogik - Psikologi & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>PSIKOLOGI PENDIDIKAN (GROWTH MINDSET):</strong><br>Dalam rapor narasi atau catatan umpan balik portofolio siswa kelas IV SD, manakah rumusan komentar guru yang paling mencerminkan penguatan <em>growth mindset</em> serta orientasi penguasaan (<em>mastery orientation</em>)?",
            ans: "'Penggunaan garis bilangan membantumu menyelesaikan 8 dari 10 soal pengurangan pecahan dengan akurat; langkah selanjutnya adalah berlatih menyamakan penyebut yang berbeda.'",
            opts: cleanAndValidateOptions([
                { text: "'Penggunaan garis bilangan membantumu menyelesaikan 8 dari 10 soal pengurangan pecahan dengan akurat; langkah selanjutnya adalah berlatih menyamakan penyebut yang berbeda.'", score: 1 },
                { text: "'Selamat, kamu memang anak yang cerdas dan berbakat alami di bidang matematika sehingga nilaimu selalu berada di peringkat atas.'", score: 0 },
                { text: "'Nilaimu masih kurang memuaskan dibandingkan rata-rata kelas; kamu harus belajar lebih giat lagi agar tidak tertinggal dari teman-temanmu.'", score: 0 },
                { text: "'Kamu sudah sangat rajin mengumpulkan tugas tepat waktu, pertahankan sikap patuhmu agar selalu disayang oleh guru.'", score: 0 },
                { text: "'Hasil kerjamu sudah bagus karena kamu tidak membuat kesalahan sedikit pun pada soal-soal dasar yang diberikan.'", score: 0 }
            ]),
            exp: "Umpan balik berorientasi <strong><em>growth mindset</em></strong> dan <em>mastery</em> secara spesifik mengaitkan keberhasilan dengan <strong>strategi yang digunakan</strong> (garis bilangan) dan memberikan langkah konkret berikutnya (<em>feed-forward</em>) untuk bertumbuh.",
            cat: "Pedagogik - Psikologi & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>PSIKOLOGI PENDIDIKAN (SELF-DETERMINATION & FLOW):</strong><br>Untuk mendorong motivasi intrinsik dan kondisi <em>Flow</em> saat projek literasi-sains di kelas V SD, guru memberikan pilihan kepada siswa untuk menyajikan laporan hasil pengamatan ekosistem kebun sekolah dalam bentuk poster infografis, buku mini bergambar, atau rekaman podcast singkat sesuai rubrik kriteria yang sama. Prinsip psikologi pendidikan yang diterapkan guru tersebut adalah...",
            ans: "Pemenuhan kebutuhan otonomi (autonomy) dalam Self-Determination Theory yang meningkatkan keterlibatan emosional dan rasa memiliki siswa terhadap proses belajar.",
            opts: cleanAndValidateOptions([
                { text: "Pemenuhan kebutuhan otonomi (autonomy) dalam Self-Determination Theory yang meningkatkan keterlibatan emosional dan rasa memiliki siswa terhadap proses belajar.", score: 1 },
                { text: "Penerapan pengondisian operan (operant conditioning) dengan memberikan hadiah kebebasan memilih agar siswa patuh pada aturan kelas.", score: 0 },
                { text: "Penurunan standar penilaian agar siswa bebas membuat karya apa saja tanpa terikat pada tujuan pembelajaran IPAS.", score: 0 },
                { text: "Pengelompokan siswa berdasarkan kecerdasan tunggal (single intelligence) yang bersifat tetap sejak lahir.", score: 0 },
                { text: "Penghapusan peran bimbingan guru sehingga siswa belajar sepenuhnya tanpa struktur maupun kriteria keberhasilan.", score: 0 }
            ]),
            exp: "Menurut <strong><em>Self-Determination Theory</em></strong> (Deci & Ryan), pemenuhan tiga kebutuhan psikologis dasar—<strong>otonomi (<em>autonomy</em>)</strong>, kompetensi, dan keterhubungan—merupakan pemicu utama motivasi intrinsik dan memfasilitasi tercapainya pengalaman <em>Flow</em>.",
            cat: "Pedagogik - Psikologi & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS NUMERASI (PENALARAN PROPORSIONAL):</strong><br>Siswa kelas VI SD diberikan masalah kontekstual: <em>'Untuk membuat 6 gelas jus jeruk segar dengan rasa yang sama, dibutuhkan 4 buah jeruk. Berapa buah jeruk yang dibutuhkan untuk membuat 9 gelas jus jeruk?'</em> Seorang siswa menjawab <strong>7 buah jeruk</strong> karena ia menghitung \\( 6 + 3 = 9 \\), maka \\( 4 + 3 = 7 \\). Miskonsepsi penalaran numerasi yang dialami siswa tersebut adalah...",
            ans: "Menggunakan penalaran aditif (penjumlahan selisih tetap) pada situasi yang seharusnya diselesaikan dengan penalaran multiplikatif/proporsional.",
            opts: cleanAndValidateOptions([
                { text: "Menggunakan penalaran aditif (penjumlahan selisih tetap) pada situasi yang seharusnya diselesaikan dengan penalaran multiplikatif/proporsional.", score: 1 },
                { text: "Salah melakukan operasi penjumlahan dasar bilangan bulat satu angka karena kurang teliti membaca soal.", score: 0 },
                { text: "Menggunakan perbandingan berbalik nilai pada situasi yang seharusnya menggunakan perbandingan senilai.", score: 0 },
                { text: "Belum menguasai konversi satuan volume dari gelas ke mililiter secara baku.", score: 0 },
                { text: "Mengabaikan sisa pembagian bilangan ganjil dengan bilangan genap dalam operasi hitung campuran.", score: 0 }
            ]),
            exp: "Kesalahan klasik transisi dari aritmetika ke <strong>penalaran proporsional</strong> adalah menerapkan strategi aditif (\\( +3 \\)) alih-alih rasio multiplikatif (\\( \\frac{4}{6} \\times 9 = 6 \\) buah jeruk, atau skala \\( 1,5 \\times \\)).",
            cat: "Pedagogik - Literasi & Numerasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI (PEMAHAMAN INFERENSIAL):</strong><br>Setelah membaca teks fiksi anak, siswa kelas IV SD mampu menjawab pertanyaan literal seperti <em>'Siapa nama tokoh utama?'</em> dan <em>'Di mana peristiwa itu terjadi?'</em>, tetapi kesulitan menjawab pertanyaan <em>'Mengapa tokoh B memilih menyembunyikan surat itu di balik buku?'</em>. Strategi pembelajaran literasi yang paling tepat untuk melatih keterampilan pemahaman inferensial tersebut adalah...",
            ans: "Mengajarkan strategi 'Petunjuk Teks + Pengetahuan Saya = Simpulan' (think-aloud) dengan menandai ekspresi tokoh dan urutan kejadian dalam cerita.",
            opts: cleanAndValidateOptions([
                { text: "Mengajarkan strategi 'Petunjuk Teks + Pengetahuan Saya = Simpulan' (think-aloud) dengan menandai ekspresi tokoh dan urutan kejadian dalam cerita.", score: 1 },
                { text: "Meminta siswa membaca ulang teks bacaan sebanyak lima kali secara cepat hingga menemukan kalimat jawaban yang tersurat.", score: 0 },
                { text: "Memberikan kamus sinonim dan meminta siswa mengganti setiap kata kerja dalam paragraf ketiga dengan kata lain.", score: 0 },
                { text: "Menugaskan siswa membuat ringkasan cerita dengan menyalin kalimat pertama dari setiap paragraf bacaan.", score: 0 },
                { text: "Mengganti pertanyaan pemahaman bacaan menjadi pertanyaan pilihan ganda tentang ejaan dan tanda baca yang benar.", score: 0 }
            ]),
            exp: "Pemahaman inferensial menuntut pembaca memadukan informasi tersirat dalam teks (<em>text clues</em>) dengan skema pengetahuan awal (<em>background knowledge</em>). Pemodelan <strong><em>think-aloud</em></strong> membuat proses berpikir tersembunyi ini tampak jelas bagi siswa SD.",
            cat: "Pedagogik - Literasi & Numerasi"
        },
        {
            type: "BINARY",
            q: "<strong>INOVASI TEKNOLOGI (TPACK & LITERASI DIGITAL):</strong><br>Siswa kelas V SD sering menyalin langsung paragraf pertama dari hasil pencarian internet ketika diminta membuat laporan tentang pahlawan nasional. Guru ingin mengintegrasikan teknologi sekaligus membangun etika akademik dan literasi digital. Langkah pedagogis yang paling tepat adalah...",
            ans: "Membimbing siswa menggunakan teknik parafrase dengan kartu catatan digital (mencatat 3 kata kunci per sumber), memverifikasi silang 2 situs kredibel, dan mencantumkan sumber rujukan sederhana.",
            opts: cleanAndValidateOptions([
                { text: "Membimbing siswa menggunakan teknik parafrase dengan kartu catatan digital (mencatat 3 kata kunci per sumber), memverifikasi silang 2 situs kredibel, dan mencantumkan sumber rujukan sederhana.", score: 1 },
                { text: "Melarang total penggunaan internet untuk tugas sekolah dan mewajibkan siswa hanya menyalin dari satu buku perpustakaan.", score: 0 },
                { text: "Menggunakan aplikasi pendeteksi plagiarisme tingkat perguruan tinggi dan langsung memberi nilai nol pada karya siswa yang terdeteksi.", score: 0 },
                { text: "Meminta siswa menerjemahkan artikel berbahasa Inggris menggunakan mesin penerjemah otomatis agar tidak sama dengan temannya.", score: 0 },
                { text: "Menyediakan satu tautan blog pribadi yang sudah diringkas guru agar seluruh siswa menyalin isi blog tersebut secara seragam.", score: 0 }
            ]),
            exp: "Melatih siswa mengekstrak kata kunci, membandingkan sumber kredibel, dan menyusun ulang dengan kalimat sendiri membangun <strong>literasi informasi digital</strong> dan integritas akademik sejak usia sekolah dasar.",
            cat: "Pedagogik - Inovasi Teknologi"
        },
        {
            type: "BINARY",
            q: "<strong>INOVASI TEKNOLOGI (COGNITIVE LOAD THEORY):</strong><br>Perhatikan diagram hubungan antara kompleksitas materi, desain instruksional, dan kapasitas memori kerja berikut:<div style='margin: 12px 0; text-align: center;'><svg width='310' height='105' viewBox='0 0 310 105' xmlns='http://www.w3.org/2000/svg'><rect x='15' y='20' width='280' height='36' rx='6' fill='#E2E8F0' stroke='#475569' stroke-width='1.5'/><rect x='17' y='22' width='115' height='32' rx='4' fill='#3B82F6'/><text x='74' y='41' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Intrinsic Load</text><rect x='134' y='22' width='115' height='32' rx='4' fill='#EF4444'/><text x='191' y='41' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Extraneous Load</text><rect x='251' y='22' width='42' height='32' rx='4' fill='#10B981'/><text x='272' y='41' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>Germane</text><line x1='295' y1='12' x2='295' y2='64' stroke='#DC2626' stroke-width='2' stroke-dasharray='3,3'/><text x='155' y='82' fill='#1E293B' font-size='9' font-weight='bold' text-anchor='middle'>Batas Kapasitas Memori Kerja (Working Memory Limit)</text></svg></div>Ketika guru mengajarkan materi kompleks (<em>Intrinsic Load</em> tinggi) seperti operasi hitung campuran pecahan di kelas V SD, tindakan instruksional yang paling tepat untuk memperbesar porsi <strong>Germane Load</strong> (pembentukan skema pemahaman) adalah...",
            ans: "Menyediakan contoh soal yang sudah dikerjakan langkah demi langkah (worked examples) diikuti soal melengkapi langkah yang rumpang sebelum latihan mandiri penuh.",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan contoh soal yang sudah dikerjakan langkah demi langkah (worked examples) diikuti soal melengkapi langkah yang rumpang sebelum latihan mandiri penuh.", score: 1 },
                { text: "Langsung memberikan 25 soal latihan campuran bervariasi tinggi tanpa contoh agar siswa menemukan sendiri prosedurnya melalui trial-and-error.", score: 0 },
                { text: "Menghilangkan seluruh aturan urutan operasi hitung agar materi terasa lebih ringan dan tidak membebani pikiran siswa.", score: 0 },
                { text: "Menampilkan lima metode penyelesaian berbeda secara bersamaan dalam satu papan tulis agar siswa bebas memilih sejak menit pertama.", score: 0 },
                { text: "Memberikan kuis berbatas waktu ketat di awal pembelajaran sebelum konsep dasar pecahan dipahami oleh siswa.", score: 0 }
            ]),
            exp: "<em>Worked-example effect</em> dan strategi <em>fading</em> (melengkapi langkah rumpang) merupakan teknik teruji dalam <strong><em>Cognitive Load Theory</em></strong> untuk menekan beban ekstrinsik dari pencarian acak dan mengalokasikan memori kerja pada pembangunan skema (<em>germane load</em>).",
            cat: "Pedagogik - Inovasi Teknologi"
        },
        {
            type: "BINARY",
            q: "<strong>PSIKOLOGI PENDIDIKAN & PSE (CASEL):</strong><br>Dalam pembelajaran kooperatif di kelas IV SD, terjadi konflik karena satu anggota kelompok mendominasi seluruh pekerjaan sementara dua anggota lainnya hanya diam menonton. Guru ingin memfasilitasi kompetensi <em>Responsible Decision-Making</em> (Pengambilan Keputusan yang Bertanggung Jawab) dan <em>Relationship Skills</em>. Intervensi terbaik guru adalah...",
            ans: "Menghentikan sejenak aktivitas kelompok, membimbing mereka merefleksikan dampak pembagian peran yang tidak adil terhadap tujuan bersama, dan memfasilitasi pembagian peran spesifik yang disepakati.",
            opts: cleanAndValidateOptions([
                { text: "Menghentikan sejenak aktivitas kelompok, membimbing mereka merefleksikan dampak pembagian peran yang tidak adil terhadap tujuan bersama, dan memfasilitasi pembagian peran spesifik yang disepakati.", score: 1 },
                { text: "Langsung memindahkan siswa yang mendominasi ke kelompok lain dan mengerjakan bagian anggota yang pasif agar tugas cepat selesai.", score: 0 },
                { text: "Memberikan nilai 100 kepada siswa yang mendominasi dan nilai 50 kepada dua siswa lainnya tanpa melakukan dialog kelompok.", score: 0 },
                { text: "Membubarkan seluruh kelompok kerja di kelas dan mengubah metode pembelajaran menjadi tugas individu hingga akhir semester.", score: 0 },
                { text: "Menegur dua siswa yang pasif di depan seluruh kelas karena dianggap malas dan bergantung pada teman yang pintar.", score: 0 }
            ]),
            exp: "<strong><em>Responsible decision-making</em></strong> melatih siswa mengevaluasi konsekuensi etis dan sosial dari tindakan mereka terhadap kesejahteraan kelompok, sehingga mereka mampu menyepakati peran kolaboratif (pencatat, penguji, penyaji) secara adil.",
            cat: "Pedagogik - Psikologi & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>PSIKOLOGI PENDIDIKAN (METAKOGNISI & REGULASI DIRI):</strong><br>Pada akhir setiap pekan, Bu Tari mengajak siswa kelas V SD mengisi jurnal refleksi singkat berisi tiga pertanyaan: <em>(1) Bagian mana yang paling kupahami minggu ini? (2) Kesalahan apa yang membantuku belajar? (3) Strategi apa yang akan kucoba minggu depan?</em> Praktik ini mengintegrasikan...",
            ans: "Keterampilan metakognisi (self-regulated learning) dan growth mindset dengan menjadikan refleksi strategi sebagai kunci perbaikan berkelanjutan.",
            opts: cleanAndValidateOptions([
                { text: "Keterampilan metakognisi (self-regulated learning) dan growth mindset dengan menjadikan refleksi strategi sebagai kunci perbaikan berkelanjutan.", score: 1 },
                { text: "Asesmen sumatif kognitif untuk menentukan peringkat kelas dan kelayakan kenaikan tingkat siswa pada akhir tahun.", score: 0 },
                { text: "Pengondisian klasik (classical conditioning) agar siswa terbiasa menulis cepat sebelum bel pulang sekolah berbunyi.", score: 0 },
                { text: "Evaluasi kinerja guru secara administratif untuk dilaporkan kepada pengawas sekolah setiap akhir bulan.", score: 0 },
                { text: "Teori belajar behavioristik murni yang berfokus pada penghapusan perilaku salah melalui pengulangan hafalan.", score: 0 }
            ]),
            exp: "Memantau pemahaman diri, menganalisis kesalahan sebagai sumber belajar, dan merencanakan strategi berikutnya merupakan inti dari <strong>metakognisi</strong>, <strong><em>self-regulated learning</em></strong>, dan <strong><em>growth mindset</em></strong>.",
            cat: "Pedagogik - Psikologi & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS NUMERASI (SPASIAL & PENGUKURAN):</strong><br>Siswa kelas IV SD diminta mengukur panjang pensil menggunakan penggaris yang bagian ujung angka nolnya sudah patah, sehingga siswa meletakkan pangkal pensil tepat pada angka \\( 2\\text{ cm} \\) dan ujung pensil menunjuk angka \\( 11\\text{ cm} \\). Sebagian siswa menjawab panjang pensil adalah \\( 11\\text{ cm} \\). Intervensi konseptual yang paling tepat dilakukan guru adalah...",
            ans: "Membimbing siswa menghitung banyak satuan interval centimeter dari titik 2 ke titik 11 pada penggaris untuk memahami bahwa panjang adalah selisih jarak antar titik (\\( 11 - 2 = 9\\text{ cm} \\)).",
            opts: cleanAndValidateOptions([
                { text: "Membimbing siswa menghitung banyak satuan interval centimeter dari titik 2 ke titik 11 pada penggaris untuk memahami bahwa panjang adalah selisih jarak antar titik (\\( 11 - 2 = 9\\text{ cm} \\)).", score: 1 },
                { text: "Membuang seluruh penggaris yang patah dan melarang siswa mengukur benda jika tidak dimulai tepat dari angka nol.", score: 0 },
                { text: "Menyuruh siswa menghafal rumus 'angka akhir dikurangi angka awal' tanpa menjelaskan makna satuan panjang.", score: 0 },
                { text: "Memberikan penggaris baru dan meminta siswa mengukur ulang tanpa mendiskusikan mengapa jawaban 11 cm keliru.", score: 0 },
                { text: "Mengubah satuan pengukuran menjadi milimeter agar angka yang dibaca siswa terlihat lebih besar dan teliti.", score: 0 }
            ]),
            exp: "Miskonsepsi membaca angka ujung tanpa memperhatikan titik awal menunjukkan siswa memandang pengukuran sebagai sekadar 'membaca angka', bukan menghitung <strong>akumulasi satuan interval panjang</strong>.",
            cat: "Pedagogik - Literasi & Numerasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI (KOSAKATA & KONTEKS):</strong><br>Saat membaca teks nonfiksi tentang ekosistem hutan bakau di kelas V SD, siswa menemui kata <em>'abrasi'</em> yang belum mereka kenal. Pendekatan pengembangan kosakata berbasis literasi yang paling efektif diterapkan guru dibandingkan langsung memberi tahu artinya adalah...",
            ans: "Membimbing siswa menganalisis petunjuk konteks (context clues) pada kalimat sebelum dan sesudahnya serta mengamati ilustrasi pengikisan pantai sebelum memverifikasinya di KBBI.",
            opts: cleanAndValidateOptions([
                { text: "Membimbing siswa menganalisis petunjuk konteks (context clues) pada kalimat sebelum dan sesudahnya serta mengamati ilustrasi pengikisan pantai sebelum memverifikasinya di KBBI.", score: 1 },
                { text: "Meminta siswa menyalin definisi kata abrasi dari kamus sebanyak sepuluh kali di buku latihan kosakata.", score: 0 },
                { text: "Melewati kata tersebut dan menyuruh siswa fokus hanya pada kata-kata yang sudah mereka ketahui artinya.", score: 0 },
                { text: "Memberikan daftar 30 istilah geografi beserta artinya untuk dihafalkan di rumah sebelum pelajaran dimulai.", score: 0 },
                { text: "Meminta siswa menebak arti kata secara acak tanpa merujuk pada teks bacaan maupun gambar pendukung.", score: 0 }
            ]),
            exp: "Strategi <strong><em>context clues</em></strong> melatih kemandirian pembaca menyimpulkan makna kosakata baru melalui hubungan semantik dalam teks dan visual, lalu memvalidasinya menggunakan kamus sebagai sumber rujukan.",
            cat: "Pedagogik - Literasi & Numerasi"
        },
        {
            type: "BINARY",
            q: "<strong>INOVASI TEKNOLOGI (ASESMEN FORMATIF DIGITAL):</strong><br>Guru kelas VI SD menggunakan aplikasi kuis interaktif real-time (seperti Quizizz/Kahoot/Plickers) di tengah pembelajaran pecahan desimal. Hasil dasbor menunjukkan \\( 65\\% \\) siswa menjawab salah pada soal mengurutkan bilangan \\( 0,45 \\); \\( 0,5 \\); dan \\( 0,125 \\) karena menganggap \\( 0,125 > 0,5 \\). Pemanfaatan data teknologi pedagogis yang paling tepat selanjutnya adalah...",
            ans: "Menghentikan sementara kuis, menampilkan tabel nilai tempat persepuluhan-perseratusan-perseribuan di layar untuk mendiskusikan miskonsepsi tersebut bersama kelas sebelum melanjutkan.",
            opts: cleanAndValidateOptions([
                { text: "Menghentikan sementara kuis, menampilkan tabel nilai tempat persepuluhan-perseratusan-perseribuan di layar untuk mendiskusikan miskonsepsi tersebut bersama kelas sebelum melanjutkan.", score: 1 },
                { text: "Langsung memasukkan skor kuis tersebut ke dalam daftar nilai rapor sebagai nilai ulangan harian tanpa pembahasan ulang.", score: 0 },
                { text: "Menampilkan papan peringkat 3 besar saja dan memuji siswa tercepat agar siswa lain merasa malu atas kesalahannya.", score: 0 },
                { text: "Melanjutkan ke materi berikutnya karena waktu pembelajaran sudah habis dan menganggap \\( 35\\% \\) siswa yang benar sudah cukup.", score: 0 },
                { text: "Mengulang kuis yang sama persis tiga kali berturut-turut hingga siswa menghafal posisi jawaban yang benar.", score: 0 }
            ]),
            exp: "Kekuatan utama teknologi asesmen formatif adalah <strong>umpan balik diagnostik seketika (<em>immediate diagnostic feedback</em>)</strong> yang memungkinkan guru memodifikasi instruksi saat itu juga (<em>agile teaching</em>) untuk meluruskan miskonsepsi spesifik (<em>whole-number bias</em> pada desimal).",
            cat: "Pedagogik - Inovasi Teknologi"
        },
        {
            type: "BINARY",
            q: "<strong>INOVASI TEKNOLOGI (COGNITIVE LOAD THEORY):</strong><br>Dalam pembelajaran IPS kelas IV SD tentang keragaman rumah adat Indonesia, guru merancang aplikasi interaktif sederhana. Manakah prinsip desain multimedia berikut yang paling efektif mencegah kelebihan beban kognitif pada siswa SD?",
            ans: "Menampilkan foto rumah adat dengan narasi audio singkat penjelasan bagian-bagiannya dibandingkan menumpuk paragraf teks panjang di samping gambar.",
            opts: cleanAndValidateOptions([
                { text: "Menampilkan foto rumah adat dengan narasi audio singkat penjelasan bagian-bagiannya dibandingkan menumpuk paragraf teks panjang di samping gambar.", score: 1 },
                { text: "Menyajikan foto, paragraf teks lengkap, musik daerah bervolume keras, dan animasi karakter menari secara bersamaan.", score: 0 },
                { text: "Menampilkan seluruh 38 gambar rumah adat beserta deskripsi sejarahnya dalam satu halaman gulir panjang tanpa kategori.", score: 0 },
                { text: "Menggunakan berbagai jenis huruf dekoratif berwarna-warni pada setiap kalimat agar tampilan layar terlihat meriah.", score: 0 },
                { text: "Menyembunyikan gambar rumah adat dan hanya menampilkan teks deskripsi agar siswa membayangkan bentuknya sendiri.", score: 0 }
            ]),
            exp: "Berdasarkan <strong><em>Modality Principle</em></strong> dalam <em>Cognitive Load Theory</em>, memadukan grafis (saluran visual) dengan narasi lisan singkat (saluran auditori) mendistribusikan pemrosesan informasi ke dua saluran memori kerja sehingga lebih efisien daripada memadati saluran visual dengan gambar dan teks sekaligus.",
            cat: "Pedagogik - Inovasi Teknologi"
        },
        {
            type: "BINARY",
            q: "<strong>PSIKOLOGI PENDIDIKAN & PSE (MINDFULNESS & REGULASI EMOSI):</strong><br>Setelah jam istirahat olahraga di luar ruangan yang terik, siswa kelas III SD masuk ke kelas dalam kondisi berkeringat, lelah, napas terengah-engah, dan sulit berkonsentrasi pada pelajaran berikutnya. Teknik PSE singkat berbasis kesadaran penuh (<em>mindfulness</em>) yang paling tepat diterapkan guru adalah...",
            ans: "Memandu teknik 'STOP' (Berhenti sejenak, Tarik napas dalam 3 kali, Amati sensasi tubuh dan pikiran, Lanjutkan belajar) selama 2 menit dalam suasana tenang.",
            opts: cleanAndValidateOptions([
                { text: "Memandu teknik 'STOP' (Berhenti sejenak, Tarik napas dalam 3 kali, Amati sensasi tubuh dan pikiran, Lanjutkan belajar) selama 2 menit dalam suasana tenang.", score: 1 },
                { text: "Langsung memberikan kuis dadakan berhitung cepat agar siswa yang masih ramai segera terdiam dan fokus.", score: 0 },
                { text: "Menegur siswa yang masih tampak kelelahan karena dianggap tidak mampu mengatur waktu istirahat mereka sendiri.", score: 0 },
                { text: "Menyalakan video musik berirama cepat agar energi siswa tetap tinggi sepanjang jam pelajaran siang.", score: 0 },
                { text: "Meminta siswa meletakkan kepala di atas meja dan tidur selama 20 menit dari total 35 menit jam pelajaran.", score: 0 }
            ]),
            exp: "Praktik <strong><em>mindfulness</em> teknik STOP</strong> membantu menurunkan respons sistem saraf simpatetik setelah aktivitas fisik intens, menstabilkan emosi dan fokus atensi (<em>self-management</em>) dalam waktu singkat sebelum transisi pembelajaran.",
            cat: "Pedagogik - Psikologi & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>PSIKOLOGI PENDIDIKAN (PERKEMBANGAN KOGNITIF PIAGET):</strong><br>Menurut teori perkembangan kognitif Jean Piaget, sebagian besar peserta didik SD kelas I–V (usia 7–11 tahun) berada pada tahap <strong>operasional konkret</strong>. Implikasi pedagogis paling tepat ketika guru mengajarkan konsep kekekalan volume (<em>conservation of volume</em>) adalah...",
            ans: "Membiarkan siswa menuangkan sendiri air dari gelas pendek-lebar ke gelas tinggi-sempit dan mengukurnya kembali untuk membuktikan bahwa volume air tetap sama.",
            opts: cleanAndValidateOptions([
                { text: "Membiarkan siswa menuangkan sendiri air dari gelas pendek-lebar ke gelas tinggi-sempit dan mengukurnya kembali untuk membuktikan bahwa volume air tetap sama.", score: 1 },
                { text: "Menjelaskan hukum kekekalan massa dan volume secara verbal melalui definisi abstrak tanpa memperlihatkan wadah air.", score: 0 },
                { text: "Meminta siswa menghafal rumus volume tabung \\( V = \\pi r^2 t \\) untuk membuktikan tinggi permukaan air berbeda.", score: 0 },
                { text: "Menyuruh siswa menyalin gambar dua gelas berbeda ukuran di buku tulis dan memberi tanda sama dengan di antaranya.", score: 0 },
                { text: "Menunda seluruh materi pengukuran cairan hingga siswa duduk di bangku sekolah menengah pertama.", score: 0 }
            ]),
            exp: "Anak pada tahap <strong>operasional konkret</strong> membutuhkan manipulasi objek nyata dan kemampuan berpikir reversibel (menuang kembali) untuk mengatasi <em>centration</em> (terkecoh oleh satu dimensi visual seperti ketinggian air).",
            cat: "Pedagogik - Psikologi & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS NUMERASI (MEMBACA DATA & GRAFIK):</strong><br>Perhatikan piktogram jumlah buku yang dibaca siswa kelas IV selama satu bulan berikut:<div style='margin: 12px 0; text-align: center;'><svg width='300' height='115' viewBox='0 0 300 115' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='10' width='280' height='95' rx='6' fill='#F8FAFC' stroke='#CBD5E1' stroke-width='1.5'/><text x='25' y='32' fill='#1E293B' font-size='10' font-weight='bold'>Minggu 1:</text><text x='110' y='32' fill='#2563EB' font-size='12' font-weight='bold'>📘 📘 📘</text><text x='25' y='56' fill='#1E293B' font-size='10' font-weight='bold'>Minggu 2:</text><text x='110' y='56' fill='#2563EB' font-size='12' font-weight='bold'>📘 📘 📘 📘 📘</text><text x='25' y='80' fill='#1E293B' font-size='10' font-weight='bold'>Minggu 3:</text><text x='110' y='80' fill='#2563EB' font-size='12' font-weight='bold'>📘 📘</text><line x1='20' y1='89' x2='280' y2='89' stroke='#CBD5E1' stroke-width='1'/><text x='150' y='101' fill='#0F172A' font-size='9' font-weight='bold' text-anchor='middle'>Keterangan: 1 gambar 📘 mewakili 4 buku</text></svg></div>Seorang siswa menyimpulkan bahwa selisih buku yang dibaca pada Minggu 2 dan Minggu 3 adalah <strong>3 buku</strong>. Pertanyaan pemantik guru yang paling tepat untuk meluruskan penalaran numerasi siswa tersebut adalah...",
            ans: "'Perhatikan keterangan skala di bagian bawah grafik; jika 1 gambar buku mewakili 4 buku, berapa nilai sebenarnya dari 3 gambar buku selisih tersebut?'",
            opts: cleanAndValidateOptions([
                { text: "'Perhatikan keterangan skala di bagian bawah grafik; jika 1 gambar buku mewakili 4 buku, berapa nilai sebenarnya dari 3 gambar buku selisih tersebut?'", score: 1 },
                { text: "'Jawabanmu salah, seharusnya 12 buku karena 5 dikurangi 2 lalu dikalikan 4; coba catat rumusnya di bukumu.'", score: 0 },
                { text: "'Hitung ulang gambar buku pada Minggu 2 dan Minggu 3 dengan teliti, mungkin kamu salah menghitung jumlah ikonnya.'", score: 0 },
                { text: "'Ganti saja keterangan di bagian bawah menjadi 1 gambar mewakili 1 buku agar perhitunganmu menjadi benar.'", score: 0 },
                { text: "'Lain kali kamu harus menjumlahkan seluruh gambar buku terlebih dahulu sebelum mencari selisih antar minggu.'", score: 0 }
            ]),
            exp: "Siswa menghitung selisih ikon (\\( 5 - 2 = 3 \\)) namun lupa mengalikan dengan <strong>faktor skala piktogram</strong> (\\( 3 \\times 4 = 12 \\) buku). Pertanyaan pemantik mengarahkan fokus siswa pada legenda/skala grafik tanpa langsung memberi jawaban jadi.",
            cat: "Pedagogik - Literasi & Numerasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI LINTAS MATA PELAJARAN:</strong><br>Dalam pembelajaran IPAS tentang perubahan wujud benda di kelas IV SD, banyak siswa kesulitan menyusun laporan hasil percobaan secara runtut. Untuk mengintegrasikan penguatan literasi dalam pembelajaran IPAS, langkah paling efektif yang dilakukan guru adalah...",
            ans: "Menyediakan kerangka teks prosedural dan eksplanasi berstruktur (tujuan, alat bahan, langkah pengamatan, dan penjelasan sebab-akibat perubahan wujud) disertai kosakata kunci.",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan kerangka teks prosedural dan eksplanasi berstruktur (tujuan, alat bahan, langkah pengamatan, dan penjelasan sebab-akibat perubahan wujud) disertai kosakata kunci.", score: 1 },
                { text: "Menghapus kegiatan menulis laporan percobaan karena keterampilan menulis hanya menjadi tanggung jawab guru Bahasa Indonesia.", score: 0 },
                { text: "Meminta siswa menyalin laporan percobaan dari buku paket agar tata bahasanya baku dan tidak terdapat kesalahan ejaan.", score: 0 },
                { text: "Menilai laporan siswa semata-mata berdasarkan kerapian tulisan tangan dan hiasan tepi kertas tanpa memeriksa isi sainsnya.", score: 0 },
                { text: "Memberikan ceramah tentang struktur kalimat majemuk bertingkat selama 45 menit sebelum siswa melakukan percobaan.", score: 0 }
            ]),
            exp: "<em>Disciplinary literacy</em> (literasi lintas disiplin) membantu siswa menguasai struktur teks khas sains (prosedural dan eksplanasi kausal) melalui <em>writing frames</em> dan kosakata ilmiah kontekstual.",
            cat: "Pedagogik - Literasi & Numerasi"
        },
        {
            type: "BINARY",
            q: "<strong>INOVASI TEKNOLOGI (TPACK & INKLUSIVITAS):</strong><br>Di kelas V SD terdapat seorang peserta didik dengan hambatan penglihatan ringan (<em>low vision</em>) dan beberapa siswa dengan gaya belajar auditori. Saat guru merancang bahan ajar digital interaktif, penerapan teknologi yang mencerminkan integrasi TPACK inklusif adalah...",
            ans: "Menyediakan e-modul dengan kontras warna tinggi, ukuran huruf yang dapat diperbesar, serta fitur pembaca layar (text-to-speech) dan deskripsi audio pada setiap ilustrasi.",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan e-modul dengan kontras warna tinggi, ukuran huruf yang dapat diperbesar, serta fitur pembaca layar (text-to-speech) dan deskripsi audio pada setiap ilustrasi.", score: 1 },
                { text: "Membagikan salinan buku cetak berukuran standar dengan font kecil dan meminta siswa low vision duduk di baris paling depan saja.", score: 0 },
                { text: "Membebaskan siswa low vision dari tugas membaca bahan ajar digital dan menggantinya dengan mendengarkan rekaman ceramah lama.", score: 0 },
                { text: "Mendesain e-modul dengan latar belakang gambar penuh warna cerah dan teks tipis agar tampilannya terlihat estetis.", score: 0 },
                { text: "Meminta teman sebangku membacakan seluruh isi layar komputer setiap kali ada tugas membaca mandiri.", score: 0 }
            ]),
            exp: "Prinsip <strong><em>Universal Design for Learning</em> (UDL)</strong> yang dipadukan dengan TPACK memanfaatkan fitur aksesibilitas teknologi (<em>text-to-speech</em>, <em>alt-text</em>, kontras tinggi) sehingga semua peserta didik memperoleh akses setara terhadap konten.",
            cat: "Pedagogik - Inovasi Teknologi"
        },
        {
            type: "BINARY",
            q: "<strong>INOVASI TEKNOLOGI (COGNITIVE LOAD THEORY):</strong><br>Guru kelas III SD membuat lembar kerja digital interaktif untuk latihan penjumlahan bersusun dengan teknik menyimpan. Pada tampilan layar, selain kotak soal, terdapat iklan bergerak di sisi kanan, skor poin yang berkedip-kedip setiap detik, dan efek suara tepuk tangan keras setiap kali siswa menekan tombol angka. Berdasarkan <em>Cognitive Load Theory</em>, kelemahan utama desain ini adalah...",
            ans: "Stimulus visual dan auditori yang tidak relevan memicu beban kognitif ekstrinsik yang mengganggu konsentrasi dan penyimpanan prosedur berhitung di memori kerja.",
            opts: cleanAndValidateOptions([
                { text: "Stimulus visual dan auditori yang tidak relevan memicu beban kognitif ekstrinsik yang mengganggu konsentrasi dan penyimpanan prosedur berhitung di memori kerja.", score: 1 },
                { text: "Efek suara dan animasi berkedip sangat diperlukan untuk melatih ketahanan perhatian siswa SD terhadap gangguan lingkungan.", score: 0 },
                { text: "Desain tersebut menurunkan beban kognitif intrinsik materi penjumlahan menyimpan sehingga siswa tidak perlu berpikir.", score: 0 },
                { text: "Tampilan interaktif tersebut memperluas kapasitas memori jangka pendek siswa menjadi dua kali lipat dari batas normal.", score: 0 },
                { text: "Kelemahannya hanya terletak pada jenis soal penjumlahan yang seharusnya diganti menjadi soal perkalian bersusun.", score: 0 }
            ]),
            exp: "Menurut prinsip <strong><em>Coherence</em></strong> dalam <em>Cognitive Load Theory</em>, elemen dekoratif, suara, dan animasi yang tidak mendukung tujuan belajar secara langsung justru menguras sumber daya kognitif siswa usia SD yang fungsi eksekutifnya masih berkembang.",
            cat: "Pedagogik - Inovasi Teknologi"
        },
        {
            type: "BINARY",
            q: "<strong>PSIKOLOGI PENDIDIKAN & PSE (RESTORATIVE PRACTICE):</strong><br>Dua siswa kelas VI SD bertengkar hebat saat bermain bola di jam istirahat hingga saling mendorong dan terbawa suasana tegang ke dalam kelas. Alih-alih langsung menjatuhkan hukuman skorsing, guru menerapkan pendekatan disiplin restoratif berbasis PSE dengan langkah...",
            ans: "Memfasilitasi dialog restoratif setelah kedua siswa tenang dengan menanyakan: apa yang terjadi, siapa yang terdampak, apa yang mereka rasakan, dan langkah perbaikan apa yang disepakati bersama.",
            opts: cleanAndValidateOptions([
                { text: "Memfasilitasi dialog restoratif setelah kedua siswa tenang dengan menanyakan: apa yang terjadi, siapa yang terdampak, apa yang mereka rasakan, dan langkah perbaikan apa yang disepakati bersama.", score: 1 },
                { text: "Memaksa kedua siswa langsung berjabat tangan di depan kelas tanpa membahas akar masalah agar pelajaran segera dimulai.", score: 0 },
                { text: "Menghukum kedua siswa berdiri di depan kelas sambil memegang bola selama satu jam pelajaran penuh sebagai peringatan.", score: 0 },
                { text: "Melaporkan kejadian tersebut ke grup pesan orang tua kelas agar kedua siswa mendapat sanksi tambahan di rumah.", score: 0 },
                { text: "Meminta ketua kelas menentukan hukuman yang paling pantas bagi kedua siswa tersebut melalui pemungutan suara.", score: 0 }
            ]),
            exp: "<strong>Praktik restoratif (<em>restorative justice</em>)</strong> berfokus pada pemulihan relasi, empati (<em>social awareness</em>), dan tanggung jawab memperbaiki dampak kesalahan (<em>responsible decision-making</em>), bukan sekadar pembalasan hukuman.",
            cat: "Pedagogik - Psikologi & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>PSIKOLOGI PENDIDIKAN (ZONE OF PROXIMAL DEVELOPMENT):</strong><br>Dalam pembelajaran menulis paragraf persuasi di kelas V SD, siswa belum mampu menyusun argumen yang didukung fakta secara mandiri, tetapi dapat melakukannya dengan baik ketika guru memberikan daftar pertanyaan pemandu dan contoh kerangka kalimat. Menurut Lev Vygotsky, posisi belajar siswa tersebut berada pada...",
            ans: "Zone of Proximal Development (ZPD), di mana dukungan scaffolding guru secara bertahap harus dikurangi (fading) seiring meningkatnya kemandirian siswa.",
            opts: cleanAndValidateOptions([
                { text: "Zone of Proximal Development (ZPD), di mana dukungan scaffolding guru secara bertahap harus dikurangi (fading) seiring meningkatnya kemandirian siswa.", score: 1 },
                { text: "Zona kemandirian aktual, sehingga guru harus terus memberikan kerangka kalimat yang sama sepanjang tahun ajaran.", score: 0 },
                { text: "Zona frustrasi permanen, sehingga materi menulis paragraf persuasi harus dihapus dari kurikulum kelas V SD.", score: 0 },
                { text: "Tahap sensorimotor awal, di mana siswa hanya dapat belajar melalui peniruan mekanis tanpa pemahaman makna.", score: 0 },
                { text: "Kondisi ketergantungan belajar, sehingga siswa harus dilarang menggunakan panduan apa pun sejak pertemuan pertama.", score: 0 }
            ]),
            exp: "<strong><em>Zone of Proximal Development</em> (ZPD)</strong> adalah jarak antara kemampuan aktual mandiri dan kemampuan potensial dengan bantuan (<em>scaffolding</em>). Kunci <em>scaffolding</em> efektif adalah pelepasan bantuan secara bertahap (<em>gradual release of responsibility</em>).",
            cat: "Pedagogik - Psikologi & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS NUMERASI (ESTIMASI & SENSE OF NUMBER):</strong><br>Siswa kelas V SD menghitung \\( 3,8 \\times 4,2 \\) dan memperoleh hasil \\( 159,6 \\) karena salah meletakkan tanda koma desimal. Untuk membangun kepekaan bilangan (<em>number sense</em>) dan keterampilan estimasi agar siswa dapat mengecek kewajaran jawabannya sendiri, strategi guru yang paling tepat adalah...",
            ans: "Membiasakan siswa melakukan taksiran awal dengan membulatkan kedua bilangan ke satuan terdekat (\\( 4 \\times 4 = 16 \\)) sebelum menghitung eksak agar segera menyadari bahwa \\( 159,6 \\) tidak masuk akal.",
            opts: cleanAndValidateOptions([
                { text: "Membiasakan siswa melakukan taksiran awal dengan membulatkan kedua bilangan ke satuan terdekat (\\( 4 \\times 4 = 16 \\)) sebelum menghitung eksak agar segera menyadari bahwa \\( 159,6 \\) tidak masuk akal.", score: 1 },
                { text: "Meminta siswa menghafal aturan menghitung jumlah angka di belakang koma dari kanan ke kiri sebanyak 50 soal latihan.", score: 0 },
                { text: "Mengizinkan siswa selalu menggunakan kalkulator untuk semua operasi perkalian desimal agar tidak terjadi salah posisi koma.", score: 0 },
                { text: "Mengubah semua bilangan desimal menjadi pecahan biasa berpenyebut 100 sebelum melakukan perkalian bersusun.", score: 0 },
                { text: "Menegur siswa karena kurang teliti menghitung banyaknya digit desimal pada soal dan faktor pengalinya.", score: 0 }
            ]),
            exp: "Keterampilan <strong>estimasi dan <em>number sense</em></strong> (memperkirakan \\( 3,8 \\times 4,2 \\approx 4 \\times 4 = 16 \\)) memungkinkan siswa menilai kewajaran magnitudo hasil perhitungan tanpa bergantung buta pada prosedur hafalan.",
            cat: "Pedagogik - Literasi & Numerasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI (BUDAYA BACA SEKOLAH):</strong><br>Program membaca senyap 15 menit sebelum pelajaran di kelas IV SD sering kali tidak berjalan efektif karena sebagian siswa hanya membalik-balik halaman buku tanpa membaca, sementara guru sibuk memeriksa administrasi di mejanya. Perubahan strategi pedagogis yang paling berdampak untuk menghidupkan literasi kelas adalah...",
            ans: "Guru ikut membaca sebagai teladan (role model), menyediakan beragam genre buku sesuai minat siswa, dan mengadakan sesi berbagi 2 menit 'Satu Hal Menarik dari Bukuku' secara santai.",
            opts: cleanAndValidateOptions([
                { text: "Guru ikut membaca sebagai teladan (role model), menyediakan beragam genre buku sesuai minat siswa, dan mengadakan sesi berbagi 2 menit 'Satu Hal Menarik dari Bukuku' secara santai.", score: 1 },
                { text: "Mewajibkan setiap siswa membuat sinopsis tertulis sepanjang satu halaman penuh setiap selesai membaca 15 menit sebagai syarat nilai.", score: 0 },
                { text: "Menyeragamkan satu judul buku pelajaran PPKn untuk dibaca seluruh siswa secara serentak selama 15 menit setiap pagi.", score: 0 },
                { text: "Memberikan hukuman berdiri bagi siswa yang terlihat menoleh atau selesai membaca lebih cepat dari batas waktu 15 menit.", score: 0 },
                { text: "Mengganti kegiatan membaca buku fisik dengan membaca soal-soal latihan ujian akhir tahun agar lebih bermanfaat secara akademik.", score: 0 }
            ]),
            exp: "Gerakan literasi sekolah yang efektif membutuhkan <strong>keteladanan guru</strong>, <strong>kebebasan memilih bacaan berkualitas</strong>, dan <strong>komunitas berbagi bacaan tanpa tekanan tes</strong> sehingga menumbuhkan kecintaan membaca intrinsik.",
            cat: "Pedagogik - Literasi & Numerasi"
        },
        {
            type: "BINARY",
            q: "<strong>INOVASI TEKNOLOGI (TPACK & KOLABORASI):</strong><br>Guru kelas VI SD merancang projek P5/kokurikuler tentang pelestarian budaya lokal. Siswa bekerja dalam kelompok menggunakan papan kolaborasi digital (seperti Padlet/Jamboard) untuk mengumpulkan foto, wawancara singkat tokoh lokal, dan peta lokasi cagar budaya di kecamatan mereka. Nilai tambah utama teknologi dalam desain TPACK ini adalah...",
            ans: "Memungkinkan kurasi pengetahuan kolaboratif secara multimodal dan real-time sehingga setiap kelompok dapat saling memberi umpan balik konstruktif lintas ruang dan waktu.",
            opts: cleanAndValidateOptions([
                { text: "Memungkinkan kurasi pengetahuan kolaboratif secara multimodal dan real-time sehingga setiap kelompok dapat saling memberi umpan balik konstruktif lintas ruang dan waktu.", score: 1 },
                { text: "Menggantikan sepenuhnya interaksi tatap muka dan wawancara langsung dengan narasumber lokal di lingkungan sekitar.", score: 0 },
                { text: "Memudahkan guru memberikan nilai akhir secara otomatis tanpa perlu membaca atau memeriksa isi laporan proyek siswa.", score: 0 },
                { text: "Membatasi kreativitas siswa agar seluruh kelompok menggunakan tata letak dan warna latar belakang yang seragam.", score: 0 },
                { text: "Mengurangi kebutuhan siswa untuk berdiskusi secara lisan karena seluruh komunikasi cukup dilakukan melalui komentar singkat.", score: 0 }
            ]),
            exp: "Papan kolaborasi digital memperkaya pedagogi konstruktivisme sosial dengan memfasilitasi <strong>artefak belajar multimodal</strong> dan <strong>umpan balik sejawat (<em>peer feedback</em>)</strong> yang terdokumentasi secara kolaboratif.",
            cat: "Pedagogik - Inovasi Teknologi"
        },
        {
            type: "BINARY",
            q: "<strong>INOVASI TEKNOLOGI (COGNITIVE LOAD THEORY):</strong><br>Saat mengajarkan siklus hidup kupu-kupu (metamorfosis sempurna) kepada siswa kelas III SD melalui animasi interaktif, guru ingin meminimalkan kebingungan siswa ketika melihat perubahan bentuk yang kompleks. Prinsip <em>Signaling/Cueing</em> dalam <em>Cognitive Load Theory</em> dapat diterapkan dengan cara...",
            ans: "Memberikan sorotan visual (panah penunjuk dan penebalan warna bertahap) pada setiap fase metamorfosis saat narasi menjelaskan fase tersebut.",
            opts: cleanAndValidateOptions([
                { text: "Memberikan sorotan visual (panah penunjuk dan penebalan warna bertahap) pada setiap fase metamorfosis saat narasi menjelaskan fase tersebut.", score: 1 },
                { text: "Menampilkan seluruh nama ilmiah latin setiap spesies kupu-kupu di sudut layar dengan ukuran huruf kecil.", score: 0 },
                { text: "Memutar keempat fase metamorfosis secara berulang dengan kecepatan tinggi tanpa tanda pengarah pandangan mata.", score: 0 },
                { text: "Menghilangkan panah urutan siklus agar siswa menebak sendiri arah perkembangan dari telur hingga imago.", score: 0 },
                { text: "Menambahkan animasi awan bergerak dan burung terbang melintasi diagram siklus agar tampilan tampak alami.", score: 0 }
            ]),
            exp: "Prinsip <strong><em>Signaling (Cueing)</em></strong> dalam <em>Cognitive Load Theory</em> mengarahkan atensi visual peserta didik secara tepat ke elemen esensial yang sedang dibahas, sehingga menghemat kapasitas memori kerja dari pencarian visual yang tidak perlu.",
            cat: "Pedagogik - Inovasi Teknologi"
        },
        {
            type: "BINARY",
            q: "<strong>PSIKOLOGI PENDIDIKAN & PSE (EMPATHY & PERSPECTIVE TAKING):</strong><br>Dalam pembelajaran Pendidikan Pancasila di kelas IV SD tentang musyawarah, guru menyajikan studi kasus dilema sederhana: <em>'Kelas kita mendapat dana hadiah lomba kebersihan; sebagian ingin membeli rak buku pojok baca, sebagian lagi ingin membeli peralatan olahraga.'</em> Langkah pembelajaran yang paling efektif melatih kompetensi <em>Social Awareness</em> dan <em>Responsible Decision-Making</em> adalah...",
            ans: "Memfasilitasi simulasi musyawarah di mana setiap kelompok diminta merangkum alasan manfaat dari sudut pandang pihak yang berbeda sebelum merumuskan solusi kompromi bersama.",
            opts: cleanAndValidateOptions([
                { text: "Memfasilitasi simulasi musyawarah di mana setiap kelompok diminta merangkum alasan manfaat dari sudut pandang pihak yang berbeda sebelum merumuskan solusi kompromi bersama.", score: 1 },
                { text: "Langsung mengadakan voting cepat angkat tangan dalam 1 menit dan menyatakan pihak yang kalah harus menerima tanpa diskusi.", score: 0 },
                { text: "Memutuskan sendiri penggunaan dana tersebut sebagai guru agar tidak memicu perdebatan panjang antar kelompok siswa.", score: 0 },
                { text: "Meminta siswa berdebat untuk saling mengalahkan argumen kelompok lawan guna melatih kepercayaan diri berbicara.", score: 0 },
                { text: "Membagi kelas menjadi dua kubu permanen dan memberikan penghargaan hanya kepada kubu yang argumennya paling keras.", score: 0 }
            ]),
            exp: "Meminta siswa mengartikulasikan perspektif pihak lain (<em>perspective-taking</em>) sebelum mencari solusi bersama melatih empati sosial dan pengambilan keputusan etis yang mempertimbangkan kemaslahatan kolektif.",
            cat: "Pedagogik - Psikologi & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>PSIKOLOGI PENDIDIKAN (GROWTH MINDSET & ATRIBUSI):</strong><br>Menurut teori atribusi Bernard Weiner dan konsep <em>growth mindset</em>, ketika seorang siswa kelas V SD memperoleh nilai tinggi pada proyek sains dan berkata, <em>'Aku dapat nilai bagus cuma karena soalnya gampang dan aku lagi beruntung,'</em> respons guru yang paling konstruktif untuk membangun efikasi diri (<em>self-efficacy</em>) adalah...",
            ans: "Mengajak siswa meninjau kembali tahapan kerja spesifik yang ia lakukan—seperti ketelitian mencatat data pengamatan dan keberanian merevisi hipotesis—sebagai faktor utama keberhasilannya.",
            opts: cleanAndValidateOptions([
                { text: "Mengajak siswa meninjau kembali tahapan kerja spesifik yang ia lakukan—seperti ketelitian mencatat data pengamatan dan keberanian merevisi hipotesis—sebagai faktor utama keberhasilannya.", score: 1 },
                { text: "Menyetujui pendapatnya bahwa tugas kali ini memang mudah dan berjanji akan memberikan tugas yang jauh lebih sulit minggu depan.", score: 0 },
                { text: "Mengatakan bahwa ia sebenarnya adalah anak jenius sejak lahir yang sering kali tidak menyadari bakat terpendamnya.", score: 0 },
                { text: "Memintanya tidak merendah secara berlebihan di depan teman-temannya karena hal itu dapat membuat teman lain tersinggung.", score: 0 },
                { text: "Membandingkan hasil karyanya dengan siswa lain yang nilainya rendah agar ia merasa lebih bangga atas keberuntungannya.", score: 0 }
            ]),
            exp: "Mengalihkan atribusi keberhasilan dari faktor eksternal tidak terkendali (keberuntungan/soal mudah) menuju <strong>faktor internal yang dapat dikendalikan</strong> (strategi, ketelitian, proses revisi) memperkuat <strong>efikasi diri</strong> dan <em>growth mindset</em>.",
            cat: "Pedagogik - Psikologi & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>PSIKOLOGI PENDIDIKAN (KONDISI FLOW DALAM LITERASI-NUMERASI):</strong><br>Perhatikan ciri-ciri keterlibatan siswa selama pembelajaran berbasis permainan edukatif (<em>gamified learning</em>) berikut: <em>(1) Tujuan aktivitas jelas, (2) Umpan balik diperoleh seketika, (3) Tantangan meningkat bertahap sesuai level penguasaan, (4) Siswa larut fokus hingga lupa waktu.</em> Menurut Mihaly Csikszentmihalyi, kondisi psikologis optimal ini disebut...",
            ans: "Pengalaman Flow (optimal experience), yang terjadi ketika terdapat keseimbangan dinamis antara tingkat tantangan tugas dan tingkat keterampilan peserta didik disertai umpan balik jelas.",
            opts: cleanAndValidateOptions([
                { text: "Pengalaman Flow (optimal experience), yang terjadi ketika terdapat keseimbangan dinamis antara tingkat tantangan tugas dan tingkat keterampilan peserta didik disertai umpan balik jelas.", score: 1 },
                { text: "Learned helplessness (ketidakberdayaan yang dipelajari) akibat paparan tantangan permainan yang berulang-ulang.", score: 0 },
                { text: "Extrinsic reward dependency, di mana siswa hanya mau belajar apabila dijanjikan hadiah fisik di akhir permainan.", score: 0 },
                { text: "Cognitive overload, yaitu kondisi kelelahan mental akibat terlalu banyaknya informasi yang diproses secara bersamaan.", score: 0 },
                { text: "Fixed mindset equilibrium, yaitu kondisi nyaman siswa saat mengerjakan tugas-tugas yang sudah dikuasainya secara rutin.", score: 0 }
            ]),
            exp: "Keempat indikator tersebut merupakan karakteristik utama kondisi <strong><em>Flow</em></strong> (Csikszentmihalyi): kejelasan tujuan, umpan balik langsung, keseimbangan tantangan-keterampilan, serta konsentrasi mendalam (<em>deep absorption</em>).",
            cat: "Pedagogik - Psikologi & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS NUMERASI (GEOMETRI & PENGUKURAN):</strong><br>Siswa kelas V SD sering mengalami miskonsepsi bahwa <strong>dua bangun datar yang memiliki keliling sama pasti memiliki luas yang sama</strong>. Aktivitas eksplorasi numerasi yang paling efektif untuk membongkar miskonsepsi tersebut adalah...",
            ans: "Memberikan tali sepanjang 16 cm atau 16 ubin persegi satuan kepada siswa untuk membentuk berbagai persegi panjang berbeda (misal 7×1, 6×2, 5×3, 4×4) lalu membandingkan luas masing-masing.",
            opts: cleanAndValidateOptions([
                { text: "Memberikan tali sepanjang 16 cm atau 16 ubin persegi satuan kepada siswa untuk membentuk berbagai persegi panjang berbeda (misal 7×1, 6×2, 5×3, 4×4) lalu membandingkan luas masing-masing.", score: 1 },
                { text: "Menuliskan rumus keliling dan luas persegi panjang berdampingan di papan tulis lalu meminta siswa menghafalkan perbedaannya.", score: 0 },
                { text: "Memberikan 15 soal hitungan mencari luas jika keliling diketahui tanpa menyertakan gambar ilustrasi bangun datar.", score: 0 },
                { text: "Menjelaskan secara lisan bahwa keliling adalah tepi sedangkan luas adalah isi sehingga keduanya tidak pernah berkaitan.", score: 0 },
                { text: "Mengoreksi jawaban siswa dengan tanda silang merah dan meminta mereka menuliskan definisi keliling dan luas di buku catatan.", score: 0 }
            ]),
            exp: "Eksplorasi manipulatif dengan keliling tetap (misalnya \\( K = 16\\text{ cm} \\)) menghasilkan luas beragam: \\( 7 \\times 1 = 7\\text{ cm}^2 \\), \\( 6 \\times 2 = 12\\text{ cm}^2 \\), \\( 5 \\times 3 = 15\\text{ cm}^2 \\), dan \\( 4 \\times 4 = 16\\text{ cm}^2 \\). Konflik kognitif empiris ini efektif meruntuhkan miskonsepsi keliling-luas.",
            cat: "Pedagogik - Literasi & Numerasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI (MEMBACA PEMAHAMAN TEKS INFORMASI):</strong><br>Siswa kelas VI SD membaca artikel infografis tentang pengelolaan sampah plastik di Indonesia yang memuat teks paragraf, diagram lingkaran persentase daur ulang, dan peta sebaran bank sampah. Strategi membaca yang paling tepat dilatihkan guru agar siswa mampu mengintegrasikan informasi lintas mode tersebut adalah...",
            ans: "Membimbing siswa melakukan sintesis informasi dengan menghubungkan klaim utama pada paragraf teks terhadap bukti kuantitatif pada diagram lingkaran dan sebaran wilayah pada peta.",
            opts: cleanAndValidateOptions([
                { text: "Membimbing siswa melakukan sintesis informasi dengan menghubungkan klaim utama pada paragraf teks terhadap bukti kuantitatif pada diagram lingkaran dan sebaran wilayah pada peta.", score: 1 },
                { text: "Meminta siswa mengabaikan diagram lingkaran dan peta karena informasi terpenting selalu berada pada kalimat utama paragraf.", score: 0 },
                { text: "Menyuruh siswa mewarnai ulang peta sebaran bank sampah agar tampak lebih menarik untuk ditempel di majalah dinding kelas.", score: 0 },
                { text: "Menguji siswa dengan pertanyaan hapalan tentang tahun penerbitan artikel dan nama desainer grafis infografis tersebut.", score: 0 },
                { text: "Meminta siswa menyalin ulang seluruh angka persentase dari diagram ke dalam bentuk kalimat panjang satu per satu.", score: 0 }
            ]),
            exp: "Teks multimodal modern menuntut kemampuan <strong>integrasi dan sintesis informasi lintas representasi</strong> (narasi verbal, data kuantitatif grafik, dan informasi spasial peta) sebagai kompetensi inti literasi abad ke-21.",
            cat: "Pedagogik - Literasi & Numerasi"
        },
        {
            type: "BINARY",
            q: "<strong>INOVASI TEKNOLOGI (TPACK & KEAMANAN DIGITAL):</strong><br>Saat siswa kelas V SD mulai aktif mencari sumber belajar daring untuk tugas proyek, guru menyadari pentingnya membekali siswa dengan kecakapan kewargaan digital (<em>digital citizenship</em>). Integrasi pedagogis yang paling relevan untuk usia SD adalah...",
            ans: "Melatih siswa menerapkan kriteria evaluasi sumber sederhana (siapa penulisnya, apakah tujuannya memberi fakta atau menjual produk, dan apakah datanya sesuai buku sumber) serta menjaga privasi data diri.",
            opts: cleanAndValidateOptions([
                { text: "Melatih siswa menerapkan kriteria evaluasi sumber sederhana (siapa penulisnya, apakah tujuannya memberi fakta atau menjual produk, dan apakah datanya sesuai buku sumber) serta menjaga privasi data diri.", score: 1 },
                { text: "Meminta siswa membuat akun media sosial terbuka dan mengunggah seluruh data identitas lengkap mereka untuk tugas komunikasi daring.", score: 0 },
                { text: "Memberikan kuliah hukum undang-undang informasi dan transaksi elektronik secara tekstual selama dua jam pelajaran penuh.", score: 0 },
                { text: "Mengunci seluruh browser komputer sekolah sehingga siswa hanya dapat membuka satu halaman teks yang sudah diunduh guru.", score: 0 },
                { text: "Menyerahkan sepenuhnya urusan keamanan dan etika berinternet kepada orang tua di rumah karena bukan bagian dari mata pelajaran.", score: 0 }
            ]),
            exp: "Penguatan <strong><em>digital citizenship</em></strong> di tingkat SD perlu dikemas secara praktis dan sesuai tahap perkembangan: mengenali kredibilitas informasi, membedakan fakta dan iklan, serta melindungi data pribadi.",
            cat: "Pedagogik - Inovasi Teknologi"
        },
        {
            type: "BINARY",
            q: "<strong>INOVASI TEKNOLOGI (COGNITIVE LOAD THEORY):</strong><br>Bu Intan ingin mengajarkan cara menggunakan busur derajat untuk mengukur sudut kepada siswa kelas IV SD menggunakan media presentasi. Untuk mengurangi beban kognitif ekstrinsik saat siswa berpindah pandangan antara layar proyektor dan busur derajat di meja mereka, langkah desain instruksional paling tepat adalah...",
            ans: "Menggunakan prinsip pre-training dengan mengenalkan nama bagian busur (titik pusat, garis alas, skala dalam-luar) terlebih dahulu, lalu memodelkan langkah pengukuran secara bertahap dengan animasi zoom.",
            opts: cleanAndValidateOptions([
                { text: "Menggunakan prinsip pre-training dengan mengenalkan nama bagian busur (titik pusat, garis alas, skala dalam-luar) terlebih dahulu, lalu memodelkan langkah pengukuran secara bertahap dengan animasi zoom.", score: 1 },
                { text: "Menampilkan gambar sepuluh sudut berbeda dalam satu layar sekaligus disertai paragraf instruksi pengukuran di bagian samping.", score: 0 },
                { text: "Langsung meminta siswa mengukur 15 sudut pada lembar kerja sebelum mengenal perbedaan skala dalam dan skala luar busur.", score: 0 },
                { text: "Menggunakan latar belakang salindia bermotif garis-garis geometris agar sesuai dengan tema pelajaran matematika.", score: 0 },
                { text: "Membacakan definisi sudut lancip, siku-siku, dan tumpul dengan cepat sambil menampilkan video musik instrumental.", score: 0 }
            ]),
            exp: "Prinsip <strong><em>Pre-training</em></strong> dalam <em>Cognitive Load Theory</em> membantu siswa mengenali komponen-komponen dasar (<em>part-tasks</em>) sebelum memproses prosedur kompleks secara menyeluruh, sehingga mencegah <em>cognitive overload</em> pada memori kerja.",
            cat: "Pedagogik - Inovasi Teknologi"
        },
        {
            type: "BINARY",
            q: "<strong>PSIKOLOGI PENDIDIKAN & PSE (RESILIENSI & REGULASI STRES):</strong><br>Menjelang Asesmen Nasional Berbasis Komputer (ANBK), beberapa siswa kelas V SD menunjukkan gejala kecemasan akademik seperti sakit perut ringan, gelisah, dan takut mendapat nilai jelek. Pendekatan PSE yang paling tepat dilakukan guru untuk membantu siswa mengelola kecemasan tersebut adalah...",
            ans: "Mengajak siswa mengenali sensasi cemas sebagai hal wajar, melatih teknik relaksasi pernapasan dan self-talk positif, serta menegaskan bahwa asesmen bertujuan memetakan kebutuhan belajar bersama, bukan menghakimi individu.",
            opts: cleanAndValidateOptions([
                { text: "Mengajak siswa mengenali sensasi cemas sebagai hal wajar, melatih teknik relaksasi pernapasan dan self-talk positif, serta menegaskan bahwa asesmen bertujuan memetakan kebutuhan belajar bersama, bukan menghakimi individu.", score: 1 },
                { text: "Menambah jam les latihan soal (drilling) hingga sore hari setiap hari agar siswa kelelahan dan tidak sempat memikirkan rasa cemas.", score: 0 },
                { text: "Mengingatkan siswa secara terus-menerus bahwa nama baik sekolah bergantung pada skor tinggi yang harus mereka raih saat asesmen.", score: 0 },
                { text: "Menyuruh siswa yang merasa cemas untuk menahan perasaannya dan tidak boleh membicarakan ketakutan tersebut di kelas.", score: 0 },
                { text: "Menjanjikan hadiah uang tunai bagi siswa yang berhasil memperoleh skor tertinggi dalam simulasi asesmen komputer.", score: 0 }
            ]),
            exp: "Kombinasi normalisasi emosi (<em>self-awareness</em>), regulasi fisiologis melalui napas dan <em>reframing</em> kognitif (<em>self-management</em>), serta penurunan tekanan evaluasi berisiko tinggi terbukti efektif meredakan kecemasan tes (<em>test anxiety</em>).",
            cat: "Pedagogik - Psikologi & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>PSIKOLOGI PENDIDIKAN (TEORI SOSIOKULTURAL & PEER LEARNING):</strong><br>Dalam pembelajaran matematika kelas IV SD, guru memasangkan siswa yang sudah memahami konsep pecahan senilai dengan teman yang masih kesulitan dalam aktivitas <em>'Tutor Sebaya Terstruktur'</em>. Agar kegiatan ini memberikan manfaat kognitif dan sosial emosional bagi kedua belah pihak (baik tutor maupun tutee), panduan guru yang paling tepat adalah...",
            ans: "Membekali siswa tutor dengan kartu pertanyaan pemandu agar ia menanyakan langkah berpikir temannya dan memberi petunjuk bertahap, bukan langsung menuliskan jawaban jadi.",
            opts: cleanAndValidateOptions([
                { text: "Membekali siswa tutor dengan kartu pertanyaan pemandu agar ia menanyakan langkah berpikir temannya dan memberi petunjuk bertahap, bukan langsung menuliskan jawaban jadi.", score: 1 },
                { text: "Meminta siswa tutor mengerjakan seluruh soal temannya dengan cepat agar kelompok pasangan tersebut menjadi pemenang kelas.", score: 0 },
                { text: "Membiarkan kedua siswa bekerja tanpa panduan apa pun karena anak-anak secara alami sudah tahu cara mengajar temannya.", score: 0 },
                { text: "Meminta siswa tutor memarahi temannya apabila masih melakukan kesalahan perhitungan setelah dijelaskan satu kali.", score: 0 },
                { text: "Hanya menugaskan tutor sebaya pada siswa yang memiliki hubungan persahabatan dekat agar tidak terjadi perbedaan pendapat.", score: 0 }
            ]),
            exp: "Tutor sebaya terstruktur memicu <strong>elaborasi kognitif</strong> bagi tutor (memperdalam pemahaman saat menjelaskan dengan bahasa sendiri) dan memberikan <em>scaffolding</em> yang ramah psikologis bagi tutee.",
            cat: "Pedagogik - Psikologi & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI-NUMERASI TERPADU:</strong><br>Guru kelas VI SD merancang pembelajaran berbasis masalah dengan menyajikan teks berita tentang kenaikan harga beras dan grafik produksi padi daerah selama 5 tahun terakhir. Siswa diminta menganalisis keterkaitan antara tren produksi padi dengan harga beras serta merumuskan saran ketahanan pangan keluarga. Kegiatan ini mengintegrasikan...",
            ans: "Literasi membaca kritis, numerasi interpretasi data tren multivariabel, serta kemampuan bernalar tingkat tinggi (HOTS) dalam konteks kehidupan nyata.",
            opts: cleanAndValidateOptions([
                { text: "Literasi membaca kritis, numerasi interpretasi data tren multivariabel, serta kemampuan bernalar tingkat tinggi (HOTS) dalam konteks kehidupan nyata.", score: 1 },
                { text: "Keterampilan menghafal definisi istilah ekonomi makro dan rumus perhitungan inflasi tingkat nasional secara mekanis.", score: 0 },
                { text: "Latihan membaca cepat nyaring dan menyalin ulang angka-angka dari tabel statistik ke dalam buku tulis siswa.", score: 0 },
                { text: "Pembelajaran tematik konvensional yang hanya menggabungkan tema pertanian tanpa melibatkan analisis data kuantitatif.", score: 0 },
                { text: "Asesmen diagnostik awal untuk mengelompokkan siswa berdasarkan latar belakang pekerjaan orang tua mereka.", score: 0 }
            ]),
            exp: "Memadukan wacana berita (literasi) dengan pembacaan tren grafik kuantitatif (numerasi) untuk memecahkan persoalan kontekstual melatih kompetensi <strong>literasi dan numerasi fungsional tingkat tinggi (HOTS)</strong>.",
            cat: "Pedagogik - Literasi & Numerasi"
        },
        {
            type: "BINARY",
            q: "<strong>EVALUASI & REFLEKSI HOLISTIK (TPACK, CLT, PSE):</strong><br>Seorang guru kelas V SD hendak merancang modul ajar digital interaktif untuk topik <em>'Sistem Peredaran Darah Manusia'</em>. Agar pembelajaran tersebut secara simultan mengoptimalkan <strong>TPACK</strong>, meminimalkan <strong>Cognitive Load</strong> berlebih, dan menumbuhkan <strong>PSE (CASEL)</strong> serta <strong>Growth Mindset</strong>, rancangan pembelajaran yang paling komprehensif adalah...",
            ans: "Menyajikan simulasi alur darah tersegmentasi dengan label terintegrasi, memfasilitasi eksperimen kelompok menghitung denyut nadi setelah aktivitas fisik dengan pembagian peran adil, serta menutup sesi dengan refleksi strategi belajar dan apresiasi proses.",
            opts: cleanAndValidateOptions([
                { text: "Menyajikan simulasi alur darah tersegmentasi dengan label terintegrasi, memfasilitasi eksperimen kelompok menghitung denyut nadi setelah aktivitas fisik dengan pembagian peran adil, serta menutup sesi dengan refleksi strategi belajar dan apresiasi proses.", score: 1 },
                { text: "Menayangkan video dokumenter medis berdurasi 40 menit penuh istilah Latin disertai musik dramatis, lalu memberikan tes pilihan ganda individu berbatas waktu ketat dan mengumumkan peringkat nilai terendah di papan pengumuman kelas.", score: 0 },
                { text: "Meminta siswa menghafal seluruh bagian jantung dari buku paket digital, mengerjakan 50 soal isian singkat secara daring di rumah, dan memberi hukuman tugas tambahan bagi siswa yang belum tuntas.", score: 0 },
                { text: "Menggunakan aplikasi permainan balap mobil daring untuk menjawab kuis nama pembuluh darah secara cepat tanpa praktik pengukuran denyut nadi maupun diskusi kelompok.", score: 0 },
                { text: "Menampilkan salindia teks penjelasan panjang tentang anatomi jantung yang dibacakan guru sepanjang jam pelajaran sementara siswa menyalin catatan secara individu tanpa interaksi.", score: 0 }
            ]),
            exp: "Rancangan terbaik menyatukan: (1) <strong>TPACK</strong> (simulasi interaktif + eksperimen kontekstual denyut nadi), (2) <strong><em>Cognitive Load Theory</em></strong> (segmentasi + label terintegrasi tanpa distraksi), (3) <strong>CASEL</strong> (kerja sama kelompok berkeadilan), dan (4) <strong><em>Growth Mindset</em></strong> (refleksi strategi dan apresiasi proses belajar).",
            cat: "Pedagogik - Integrasi Holistik"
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

    const soalPKhususD = [
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENGELOLAAN KELAS (DISIPLIN POSITIF):</strong><br>Saat pembelajaran IPAS di kelas IV SD, Raka secara tidak sengaja menumpahkan air minumnya sehingga membasahi buku gambar milik Dina yang duduk di sebelahnya. Dina menangis dan Raka tampak panik serta takut dimarahi. Berdasarkan pendekatan <strong>Disiplin Positif</strong> (Restitusi), tindakan paling tepat yang harus dilakukan Bu Sari selaku guru kelas adalah...",
            ans: "Menenangkan kedua siswa, memvalidasi perasaan Dina, lalu mengajak Raka berdiskusi mencari solusi untuk memperbaiki atau mengganti buku Dina sebagai bentuk tanggung jawab.",
            opts: cleanAndValidateOptions([
                { text: "Menenangkan kedua siswa, memvalidasi perasaan Dina, lalu mengajak Raka berdiskusi mencari solusi untuk memperbaiki atau mengganti buku Dina sebagai bentuk tanggung jawab.", score: 1 },
                { text: "Menghukum Raka berdiri di depan kelas selama jam pelajaran berlangsung agar ia lebih berhati-hati dan menjadi contoh bagi teman lainnya.", score: 0 },
                { text: "Meminta Raka meminta maaf di depan seluruh kelas dengan suara keras, lalu mengurangi poin kedisiplinannya pada buku catatan perilaku.", score: 0 },
                { text: "Mengambil alih masalah dengan langsung membelikan buku gambar baru untuk Dina menggunakan uang kas kelas tanpa melibatkan Raka.", score: 0 },
                { text: "Memarahi Raka karena membawa botol minum ke atas meja belajar dan melarang seluruh siswa membawa air minum ke dalam kelas.", score: 0 }
            ]),
            exp: "Dalam konsep <strong>Disiplin Positif (Segitiga Restitusi)</strong>, kesalahan dipandang sebagai kesempatan belajar. Guru menstabilkan identitas siswa yang panik, memvalidasi kebutuhan korban, dan menanyakan keyakinan kelas untuk menumbuhkan tanggung jawab intrinsik (restitusi), bukan memberikan hukuman atau konsekuensi yang mempermalukan.",
            cat: "Pedagogik - Pengelolaan Kelas (Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS MANAJEMEN KELAS (KOUNIN):</strong><br>Pak Budi sedang membimbing kelompok kecil siswa kelas III SD di meja sudut kanan depan mengenai cara membaca jam analog. Tanpa menghentikan penjelasannya kepada kelompok tersebut, Pak Budi melihat ke arah belakang kelas dan memberikan isyarat tangan serta tatapan mata kepada dua siswa yang mulai bermain penggaris, sehingga kedua siswa tersebut langsung kembali fokus mengerjakan LKPD. Keterampilan manajemen kelas menurut <strong>Jacob Kounin</strong> yang diterapkan Pak Budi adalah...",
            ans: "Withitness (kewaspadaan menyeluruh) dan Overlapping (tumpang tindih kegiatan secara simultan).",
            opts: cleanAndValidateOptions([
                { text: "Withitness (kewaspadaan menyeluruh) dan Overlapping (tumpang tindih kegiatan secara simultan).", score: 1 },
                { text: "Momentum (kelancaran transisi) dan Smoothness (kehalusan alur pembelajaran).", score: 0 },
                { text: "Group Alerting (memusatkan perhatian kelompok) dan Accountability (akuntabilitas siswa).", score: 0 },
                { text: "Ripple Effect (efek gelombang teguran) dan Satiation (kejenuhan aktivitas belajar).", score: 0 },
                { text: "Desist Technique (penghentian perilaku) dan Stimulus Boundedness (keterikatan stimulus).", score: 0 }
            ]),
            exp: "Menurut <strong>Jacob Kounin</strong>, <em>withitness</em> adalah kemampuan guru mengetahui segala hal yang terjadi di seluruh penjuru kelas ('mata di belakang kepala'), sedangkan <em>overlapping</em> adalah kemampuan guru menangani dua kejadian atau aktivitas berbeda secara bersamaan tanpa memutus alur kegiatan utama.",
            cat: "Pedagogik - Pengelolaan Kelas (Kounin)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS DISIPLIN POSITIF (KEYAKINAN KELAS):</strong><br>Di awal semester, siswa kelas V SD sering terlambat mengumpulkan tugas proyek literasi. Alih-alih langsung menetapkan daftar larangan dan sanksi denda, Bu Nisa memfasilitasi musyawarah kelas untuk merumuskan nilai-nilai kebajikan universal yang disepakati bersama, seperti komitmen dan saling menghargai waktu. Langkah Bu Nisa tersebut menerapkan prinsip...",
            ans: "Pembentukan Keyakinan Kelas untuk menumbuhkan motivasi intrinsik siswa dibandingkan kepatuhan karena takut hukuman.",
            opts: cleanAndValidateOptions([
                { text: "Pembentukan Keyakinan Kelas untuk menumbuhkan motivasi intrinsik siswa dibandingkan kepatuhan karena takut hukuman.", score: 1 },
                { text: "Penerapan sistem token ekonomi berbasis hadiah dan hukuman eksternal agar siswa terbiasa disiplin secara mekanis.", score: 0 },
                { text: "Posisi kontrol guru sebagai pembuat merasa bersalah agar siswa menyadari kerugian yang dialami guru saat mengoreksi tugas.", score: 0 },
                { text: "Pengondisian operan klasik dengan memberikan penguatan negatif setiap kali siswa menyerahkan tugas melewati tenggat.", score: 0 },
                { text: "Otoritas instruksional mutlak di mana guru merancang tata tertib tertulis lalu meminta orang tua menandatanganinya.", score: 0 }
            ]),
            exp: "<strong>Keyakinan Kelas</strong> bersifat lebih abstrak dan mendalam dibandingkan peraturan kaku. Dengan menggali nilai kebajikan bersama (seperti tanggung jawab dan menghargai waktu), siswa tergerak oleh <strong>motivasi intrinsik</strong> dan kesadaran diri, bukan sekadar menghindari sanksi.",
            cat: "Pedagogik - Pengelolaan Kelas (Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS MANAJEMEN KELAS (KOUNIN - SMOOTHNESS & MOMENTUM):</strong><br>Saat mengajar Matematika di kelas II SD tentang penjumlahan bersusun, Bu Rina tiba-tiba teringat bahwa ia belum mengumumkan jadwal imunisasi minggu depan. Ia langsung menghentikan penjelasan konsep nilai tempat, berbicara panjang lebar tentang imunisasi selama 10 menit, lalu kembali ke materi matematika dengan tergesa-gesa sehingga siswa kebingungan. Dalam teori <strong>Jacob Kounin</strong>, kesalahan pengelolaan alur pembelajaran yang dilakukan Bu Rina disebut...",
            ans: "Thrust (interupsi mendadak yang memutus alur kognitif siswa secara tiba-tiba).",
            opts: cleanAndValidateOptions([
                { text: "Thrust (interupsi mendadak yang memutus alur kognitif siswa secara tiba-tiba).", score: 1 },
                { text: "Dangle (meninggalkan satu topik menggantung lalu beralih dan kembali lagi setelah lama).", score: 0 },
                { text: "Flip-flop (beralih dari satu aktivitas ke aktivitas lain lalu kembali ke aktivitas awal secara berulang).", score: 0 },
                { text: "Truncation (menghentikan suatu kegiatan secara permanen tanpa pernah menyelesaikannya).", score: 0 },
                { text: "Overdwelling (membahas satu hal sepele secara berlebihan hingga membuang waktu belajar).", score: 0 }
            ]),
            exp: "Dalam konsep <em>Smoothness</em> milik <strong>Kounin</strong>, <em>Thrust</em> terjadi ketika guru tiba-tiba menyela aktivitas belajar siswa dengan instruksi atau pengumuman mendadak tanpa memperhatikan kesiapan transisi siswa, sehingga konsentrasi kelas terpecah.",
            cat: "Pedagogik - Pengelolaan Kelas (Kounin)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS POSISI KONTROL GURU (DIANE GOSSEN):</strong><br>Bima, siswa kelas VI SD, kedapatan menyontek catatan kecil saat ulangan harian Bahasa Indonesia. Pak Hendra memanggil Bima secara pribadi setelah jam pelajaran dan berkata: <em>'Bima, Bapak tidak fokus pada kesalahanmu kemarin, tetapi Bapak ingin tahu nilai apa yang sebenarnya kamu yakini tentang kejujuran, dan langkah perbaikan apa yang akan kamu lakukan agar bisa membuktikan kemampuanmu sendiri?'</em> Posisi kontrol yang dijalankan Pak Hendra adalah...",
            ans: "Manajer (Manager), karena membimbing siswa mengevaluasi diri dan merancang solusi atas kesalahannya.",
            opts: cleanAndValidateOptions([
                { text: "Manajer (Manager), karena membimbing siswa mengevaluasi diri dan merancang solusi atas kesalahannya.", score: 1 },
                { text: "Pemantau (Monitor), karena mencatat pelanggaran siswa berdasarkan bukti objektif dan tata tertib ujian.", score: 0 },
                { text: "Teman (Friend), karena mengajak siswa berbicara secara santai agar siswa merasa nyaman dan tidak tertekan.", score: 0 },
                { text: "Pembuat Merasa Bersalah (Guilt Maker), karena menyentuh hati nurani siswa agar menyesali perbuatannya.", score: 0 },
                { text: "Penghukum (Punisher), karena memberikan konsekuensi akademik berupa pengulangan ujian secara mandiri.", score: 0 }
            ]),
            exp: "Menurut <strong>Diane Gossen</strong> (Restitution), posisi kontrol tertinggi guru adalah <strong>Manajer</strong>. Guru tidak menyalahkan atau menghakimi, melainkan mengajukan pertanyaan reflektif agar siswa menemukan nilai keyakinan dirinya dan bertanggung jawab memperbaiki kesalahannya.",
            cat: "Pedagogik - Pengelolaan Kelas (Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS MANAJEMEN KELAS (KOUNIN - GROUP ALERTING):</strong><br>Pada sesi tanya jawab lisan di kelas IV SD, Pak Dimas tidak langsung menunjuk satu nama siswa sebelum membacakan pertanyaan. Sebaliknya, Pak Dimas melontarkan pertanyaan kepada seluruh kelas, memberi jeda waktu berpikir selama 5 detik sambil menyapu pandangan ke seluruh siswa, barulah memanggil nama salah satu siswa secara acak untuk menjawab. Teknik <strong>Jacob Kounin</strong> yang diterapkan Pak Dimas bertujuan untuk...",
            ans: "Meningkatkan Group Alerting dan Accountability agar seluruh siswa tetap siaga dan merasa bertanggung jawab secara kognitif.",
            opts: cleanAndValidateOptions([
                { text: "Meningkatkan Group Alerting dan Accountability agar seluruh siswa tetap siaga dan merasa bertanggung jawab secara kognitif.", score: 1 },
                { text: "Menciptakan Ripple Effect negatif agar siswa yang tidak siap merasa cemas jika ditunjuk mendadak.", score: 0 },
                { text: "Mencegah Satiation (kejenuhan) dengan mengubah metode ceramah menjadi kuis berhadiah poin.", score: 0 },
                { text: "Menghindari Fragmentation dengan memecah pertanyaan besar menjadi sub-pertanyaan individual.", score: 0 },
                { text: "Menerapkan Overlapping dengan memantau kesiapan catatan siswa sembari membacakan soal.", score: 0 }
            ]),
            exp: "<strong>Group Alerting</strong> (membangkitkan kewaspadaan kelompok) dan <strong>Accountability</strong> (akuntabilitas) dilakukan dengan menahan penunjukan nama hingga semua siswa berpikir, sehingga setiap siswa merasa berpeluang dipanggil dan tetap terlibat aktif.",
            cat: "Pedagogik - Pengelolaan Kelas (Kounin)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS KONSEKUENSI LOGIS VS HUKUMAN:</strong><br>Tari, siswa kelas III SD, mencoret-coret meja belajarnya menggunakan spidol permanen saat jam istirahat. Bu Maya ingin menerapkan pendekatan <strong>Konsekuensi Logis</strong> yang edukatif dan relevan dengan tindakan Tari. Tindakan paling tepat yang dilakukan Bu Maya adalah...",
            ans: "Menyediakan cairan pembersih dan kain lap yang aman, lalu mendampingi Tari membersihkan coretan pada mejanya saat jam pulang sekolah.",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan cairan pembersih dan kain lap yang aman, lalu mendampingi Tari membersihkan coretan pada mejanya saat jam pulang sekolah.", score: 1 },
                { text: "Meminta Tari menulis kalimat 'Saya tidak akan mencoret meja lagi' sebanyak 100 kali di buku tulisnya.", score: 0 },
                { text: "Melarang Tari mengikuti kegiatan senam pagi bersama teman-temannya pada hari Jumat berikutnya.", score: 0 },
                { text: "Memindahkan tempat duduk Tari ke sudut paling belakang sendirian selama satu bulan penuh.", score: 0 },
                { text: "Mengurangi nilai mata pelajaran Seni Rupa Tari karena dianggap menyalahgunakan alat tulis.", score: 0 }
            ]),
            exp: "<strong>Konsekuensi logis</strong> harus memenuhi prinsip 3R (<em>Related/Relevan, Respectful/Menghargai, Reasonable/Masuk akal</em>). Membersihkan meja yang dicoret berkaitan langsung dengan perbuatan siswa dan memulihkan kondisi lingkungan belajar tanpa merendahkan martabat anak.",
            cat: "Pedagogik - Pengelolaan Kelas (Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS MANAJEMEN KELAS (KOUNIN - FRAGMENTATION):</strong><br>Saat akan membagikan kertas origami untuk praktik bangun datar di kelas II SD, Pak Anton memanggil siswa satu per satu maju ke depan mejanya berdasarkan urutan abjad presensi. Akibatnya, proses pembagian kertas memakan waktu 12 menit dan siswa yang menunggu mulai gaduh serta berjalan-jalan di kelas. Menurut analisis <strong>Jacob Kounin</strong>, kelemahan manajemen kelas Pak Anton terletak pada...",
            ans: "Fragmentation (memecah aktivitas menjadi langkah-langkah individual yang lambat sehingga memicu waktu tunggu kosong).",
            opts: cleanAndValidateOptions([
                { text: "Fragmentation (memecah aktivitas menjadi langkah-langkah individual yang lambat sehingga memicu waktu tunggu kosong).", score: 1 },
                { text: "Withitness (ketidakmampuan guru mendeteksi siswa pertama yang memulai kegaduhan di baris belakang).", score: 0 },
                { text: "Stimulus Boundedness (guru terlalu terpaku pada warna kertas origami yang diminta oleh beberapa siswa).", score: 0 },
                { text: "Overdwelling (guru terlalu lama menjelaskan cara melipat kertas sebelum seluruh siswa menerima bahan).", score: 0 },
                { text: "Desist Clarity (teguran guru kepada siswa yang berjalan-jalan tidak menyebutkan nama dan perilaku spesifik).", score: 0 }
            ]),
            exp: "<strong>Fragmentation</strong> (fragmentasi) terjadi ketika guru memecah sebuah aktivitas transisi yang sebenarnya bisa dilakukan secara serentak (misalnya menunjuk ketua kelompok/baris untuk membagikan bahan) menjadi proses satu per satu yang membuang waktu (<em>slowdown</em>).",
            cat: "Pedagogik - Pengelolaan Kelas (Kounin)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS SEGITIGA RESTITUSI:</strong><br>Dua siswa kelas V SD, Dani dan Farhan, bertengkar hebat saat bermain peran karena berebut menjadi tokoh utama. Bu Wati melerai keduanya dan membuka dialog dengan kalimat: <em>'Bapak/Ibu tahu kalian berdua sangat bersemangat ingin tampil maksimal dalam drama ini. Ibu pun dulu waktu sekolah pernah merasa kecewa ketika peran yang Ibu inginkan diambil teman.'</em> Tahapan pertama dalam <strong>Segitiga Restitusi</strong> yang sedang dilakukan Bu Wati adalah...",
            ans: "Menstabilkan Identitas (Stabilize the Identity) untuk menggeser emosi siswa dari otak reptil yang defensif menuju kondisi tenang.",
            opts: cleanAndValidateOptions([
                { text: "Menstabilkan Identitas (Stabilize the Identity) untuk menggeser emosi siswa dari otak reptil yang defensif menuju kondisi tenang.", score: 1 },
                { text: "Menanyakan Keyakinan (Seek the Belief) untuk menghubungkan perilaku siswa dengan nilai-nilai luhur yang disepakati.", score: 0 },
                { text: "Validasi Tindakan yang Salah (Validate the Misbehavior) dengan membenarkan alasan siswa bertengkar demi peran utama.", score: 0 },
                { text: "Penetapan Konsekuensi Restitutif agar kedua siswa mengganti naskah drama secara mandiri.", score: 0 },
                { text: "Negosiasi Kompromi Instan agar kedua siswa segera berjabat tangan dan melanjutkan latihan.", score: 0 }
            ]),
            exp: "Sisi dasar dari <strong>Segitiga Restitusi</strong> adalah <strong>Menstabilkan Identitas</strong> (<em>Stabilize the Identity</em>). Kalimat yang menormalkan kesalahan/emosi ('Setiap orang pernah merasa kecewa/berbuat salah') menurunkan ketegangan emosional anak sehingga siap diajak berpikir rasional.",
            cat: "Pedagogik - Pengelolaan Kelas (Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS MANAJEMEN KELAS (KOUNIN - SATIATION):</strong><br>Pada jam pelajaran terakhir di kelas I SD, Bu Lilis memberikan 25 soal latihan menulis tegak bersambung dengan pola huruf yang sama persis secara terus-menerus selama 45 menit. Setelah 20 menit, banyak siswa mulai meletakkan pensil, menguap, dan menggambar di meja. Fenomena yang diidentifikasi <strong>Jacob Kounin</strong> sebagai penyebab hilangnya keterlibatan belajar ini disebut...",
            ans: "Satiation (kejenuhan akibat repetisi tugas monoton tanpa variasi tantangan kognitif).",
            opts: cleanAndValidateOptions([
                { text: "Satiation (kejenuhan akibat repetisi tugas monoton tanpa variasi tantangan kognitif).", score: 1 },
                { text: "Truncation (penghentian tugas menulis sebelum siswa mencapai target ketuntasan minimal).", score: 0 },
                { text: "Flip-flop (perubahan instruksi menulis tegak bersambung menjadi menggambar bebas secara mendadak).", score: 0 },
                { text: "Ripple Effect (penularan perilaku menguap dari satu siswa ke seluruh anggota kelas).", score: 0 },
                { text: "Overlapping (upaya siswa mengerjakan dua aktivitas sekaligus antara menulis dan menggambar).", score: 0 }
            ]),
            exp: "<strong>Satiation</strong> dalam teori Kounin adalah kondisi kejenuhan psikologis siswa akibat pengulangan aktivitas yang monoton dan kurang menantang. Guru dapat mencegahnya melalui variasi aktivitas, pemberian umpan balik progresif, dan tantangan intelektual yang berjenjang.",
            cat: "Pedagogik - Pengelolaan Kelas (Kounin)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENDEKATAN DISIPLIN POSITIF (PENGHARGAAN EKSTERNAL):</strong><br>Selama satu bulan penuh, Pak Yoga selalu memberikan stiker bintang emas dan permen kepada siswa kelas IV SD yang duduk diam dan cepat menyelesaikan soal. Namun, saat stok stiker habis pada bulan berikutnya, siswa kembali gaduh dan enggan mengerjakan latihan soal. Berdasarkan analisis <strong>Alfie Kohn</strong> dan prinsip Disiplin Positif, fenomena ini membuktikan bahwa...",
            ans: "Penghargaan eksternal bersifat mengendalikan sementara dan dapat merusak motivasi intrinsik siswa dalam belajar.",
            opts: cleanAndValidateOptions([
                { text: "Penghargaan eksternal bersifat mengendalikan sementara dan dapat merusak motivasi intrinsik siswa dalam belajar.", score: 1 },
                { text: "Jumlah stiker bintang yang diberikan kurang banyak sehingga nilai tukarnya tidak lagi menarik bagi siswa kelas IV.", score: 0 },
                { text: "Siswa kelas IV SD secara perkembangan kognitif memang belum mampu memiliki motivasi intrinsik tanpa imbalan benda.", score: 0 },
                { text: "Pak Yoga seharusnya mengganti stiker bintang dengan hukuman pengurangan jam istirahat agar efeknya permanen.", score: 0 },
                { text: "Pemberian penghargaan harus disertai papan peringkat harian agar siswa termotivasi bersaing satu sama lain.", score: 0 }
            ]),
            exp: "Dalam konsep <strong>Disiplin Positif</strong> (merujuk pada pemikiran Alfie Kohn, <em>Punished by Rewards</em>), penghargaan eksternal (stiker, hadiah) memiliki efek jangka pendek, menciptakan ketergantungan (<em>if-then</em>), dan mengikis motivasi intrinsik anak untuk belajar demi rasa ingin tahu dan tanggung jawab.",
            cat: "Pedagogik - Pengelolaan Kelas (Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS MANAJEMEN KELAS (KOUNIN - RIPPLE EFFECT):</strong><br>Saat pembelajaran IPAS di kelas V SD, Bu Dewi melihat Sinta mengobrol saat diskusi kelompok. Bu Dewi menegur dengan tenang, tegas, dan spesifik: <em>'Sinta, mohon hentikan obrolan di luar materi dan bantu kelompokmu mencatat hasil pengamatan daun.'</em> Seketika itu juga, tiga siswa lain di meja berbeda yang juga sedang mengobrol ikut berhenti dan kembali fokus pada tugas masing-masing. Fenomena ini dalam teori <strong>Kounin</strong> disebut...",
            ans: "Ripple Effect (efek gelombang positif dari teguran yang jelas dan spesifik terhadap perilaku siswa di sekitarnya).",
            opts: cleanAndValidateOptions([
                { text: "Ripple Effect (efek gelombang positif dari teguran yang jelas dan spesifik terhadap perilaku siswa di sekitarnya).", score: 1 },
                { text: "Stimulus Boundedness (keterpakuan perhatian seluruh kelas pada suara teguran guru).", score: 0 },
                { text: "Dangle (penundaan aktivitas kelompok akibat intervensi verbal guru).", score: 0 },
                { text: "Group Alerting (peringatan kolektif kepada seluruh kelas sebelum memulai diskusi).", score: 0 },
                { text: "Overdwelling (penjelasan berlebihan mengenai aturan diskusi kelompok di depan kelas).", score: 0 }
            ]),
            exp: "<strong>Ripple Effect</strong> (efek gelombang) terjadi ketika tindakan korektif guru terhadap satu siswa memengaruhi perilaku siswa-siswa lain di kelas. Efektivitasnya sangat tinggi apabila guru menyebutkan nama siswa dan perilaku spesifik yang diharapkan secara tenang (<em>clarity & firmness</em>) tanpa kemarahan.",
            cat: "Pedagogik - Pengelolaan Kelas (Kounin)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PEMENUHAN KEBUTUHAN DASAR MANUSIA (WILLIAM GLASSER):</strong><br>Arga, siswa kelas III SD, sering membuat lelucon keras di tengah penjelasan guru dan meniru gaya bicara guru hingga teman-temannya tertawa. Setelah diajak berdialog secara personal, Arga mengaku merasa bosan dengan metode ceramah dan ingin dianggap hebat oleh teman-temannya. Berdasarkan teori <strong>Kebutuhan Dasar Manusia (William Glasser)</strong>, perilaku Arga didorong oleh kebutuhan...",
            ans: "Penguasaan/Pengakuan (Power) dan Kesenangan (Fun), sehingga guru perlu memberinya peran kepemimpinan positif dan variasi belajar aktif.",
            opts: cleanAndValidateOptions([
                { text: "Penguasaan/Pengakuan (Power) dan Kesenangan (Fun), sehingga guru perlu memberinya peran kepemimpinan positif dan variasi belajar aktif.", score: 1 },
                { text: "Bertahan Hidup (Survival), sehingga guru perlu memastikan Arga sudah sarapan pagi sebelum masuk kelas.", score: 0 },
                { text: "Kebebasan (Freedom) mutlak, sehingga Arga harus diizinkan keluar masuk kelas kapan pun ia merasa bosan.", score: 0 },
                { text: "Kasih Sayang dan Rasa Diterima (Love and Belonging), sehingga guru harus memindahkannya duduk di sebelah guru.", score: 0 },
                { text: "Kepatuhan Otoritas (Obedience), sehingga guru perlu memberikan teguran tertulis kepada orang tua Arga.", score: 0 }
            ]),
            exp: "Dalam <strong>Choice Theory (William Glasser)</strong> yang menjadi fondasi Disiplin Positif, setiap perilaku bertujuan memenuhi 5 kebutuhan dasar: <em>Survival, Love & Belonging, Power, Freedom, dan Fun</em>. Keinginan dianggap hebat menunjukkan kebutuhan <strong>Power</strong>, dan kebosanan menunjukkan kebutuhan <strong>Fun</strong>.",
            cat: "Pedagogik - Pengelolaan Kelas (Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS TRANSISI PEMBELAJARAN (KOUNIN):</strong><br>Di kelas I SD, perpindahan dari kegiatan membaca nyaring ke kegiatan praktik kolase biji-bijian sering menimbulkan kekacauan selama 10 menit. Untuk menciptakan <strong>Smoothness (kehalusan transisi)</strong> sesuai prinsip Jacob Kounin, strategi terbaik yang harus diterapkan Bu Citra adalah...",
            ans: "Memberikan sinyal pra-transisi 2 menit sebelumnya, menyampaikan instruksi bertahap yang jelas sebelum siswa bergerak, dan menyiapkan alat per kelompok.",
            opts: cleanAndValidateOptions([
                { text: "Memberikan sinyal pra-transisi 2 menit sebelumnya, menyampaikan instruksi bertahap yang jelas sebelum siswa bergerak, dan menyiapkan alat per kelompok.", score: 1 },
                { text: "Langsung membunyikan peluit keras dan meminta seluruh siswa berlomba paling cepat mengambil biji-bijian di meja guru.", score: 0 },
                { text: "Menghentikan cerita secara mendadak di tengah kalimat lalu menyuruh siswa menutup buku tanpa menjelaskan kegiatan berikutnya.", score: 0 },
                { text: "Meminta setiap siswa maju satu per satu ke meja guru untuk mengambil lem dan biji-bijian sesuai urutan tempat duduk.", score: 0 },
                { text: "Memberikan ceramah panjang selama 15 menit tentang pentingnya menjaga kebersihan sebelum membagikan bahan kolase.", score: 0 }
            ]),
            exp: "Transisi yang halus (<em>Smoothness</em>) dalam manajemen kelas <strong>Kounin</strong> membutuhkan peringatan awal (<em>advance warning</em>), instruksi eksplisit sebelum perpindahan fisik dimulai, dan distribusi material yang efisien agar tidak terjadi kekosongan aktivitas.",
            cat: "Pedagogik - Pengelolaan Kelas (Kounin)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS REFLEKSI PRAKTIK GURU (DISIPLIN POSITIF):</strong><br>Saat Nisa (kelas IV SD) lupa membawa buku paket Matematika, Pak Roni berkata: <em>'Nisa, Bapak kecewa sekali padamu. Kamu selalu saja ceroboh dan membuat Bapak terlihat gagal mendidik anak-anak yang disiplin.'</em> Akibat ucapan tersebut, Nisa menunduk malu dan kehilangan semangat mengikuti pelajaran sepanjang hari. Posisi kontrol yang dilakukan Pak Roni beserta dampaknya adalah...",
            ans: "Pembuat Merasa Bersalah (Guilt Maker), yang berdampak merusak harga diri siswa dan membuat siswa merasa tidak berharga.",
            opts: cleanAndValidateOptions([
                { text: "Pembuat Merasa Bersalah (Guilt Maker), yang berdampak merusak harga diri siswa dan membuat siswa merasa tidak berharga.", score: 1 },
                { text: "Penghukum (Punisher), yang berdampak memicu kemarahan dan keinginan membalas dendam pada diri siswa.", score: 0 },
                { text: "Pemantau (Monitor), yang berdampak membuat siswa hanya peduli pada perhitungan skor pelanggaran.", score: 0 },
                { text: "Teman (Friend), yang berdampak membuat siswa bergantung pada persetujuan personal guru.", score: 0 },
                { text: "Manajer (Manager), yang berdampak mendorong siswa mengevaluasi jadwal persiapannya di rumah.", score: 0 }
            ]),
            exp: "Pada posisi kontrol <strong>Pembuat Merasa Bersalah</strong>, guru menggunakan nada suara lembut namun sarat kritik emosional ('Bapak kecewa', 'kamu membuat Bapak gagal'). Hal ini membuat anak menyalahkan dirinya sendiri secara destruktif dan menurunkan kepercayaan dirinya.",
            cat: "Pedagogik - Pengelolaan Kelas (Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENDEKATAN ASESMEN PEMBELAJARAN:</strong><br>Sebelum memulai unit pembelajaran baru tentang <em>Pecahan Senilai</em> di kelas IV SD, Bu Ratna memberikan 5 soal pemantik singkat melalui kartu keluar-masuk (<em>exit/entry ticket</em>) untuk memetakan kemampuan prasyarat siswa (perkalian dan pembagian dasar) serta mengidentifikasi miskonsepsi awal. Berdasarkan hasilnya, Bu Ratna membagi siswa ke dalam tiga kelompok kesiapan belajar. Praktik asesmen ini merupakan penerapan...",
            ans: "Assessment for Learning (asesmen diagnostik kognitif awal untuk merancang pembelajaran berdiferensiasi).",
            opts: cleanAndValidateOptions([
                { text: "Assessment for Learning (asesmen diagnostik kognitif awal untuk merancang pembelajaran berdiferensiasi).", score: 1 },
                { text: "Assessment of Learning (asesmen sumatif untuk menentukan nilai akhir rapor pada elemen bilangan).", score: 0 },
                { text: "Assessment as Learning (asesmen diri oleh siswa untuk merefleksikan strategi belajarnya secara mandiri).", score: 0 },
                { text: "Evaluasi Program Kurikulum untuk mengukur ketercapaian standar kelulusan satuan pendidikan.", score: 0 },
                { text: "Penilaian Acuan Norma (PAN) untuk menentukan peringkat akademik siswa di dalam kelas.", score: 0 }
            ]),
            exp: "<strong>Assessment for Learning (AfL)</strong> atau asesmen formatif/diagnostik dilakukan sebelum dan selama proses pembelajaran guna memperoleh informasi mengenai kesiapan dan kebutuhan belajar siswa sehingga guru dapat menyesuaikan strategi mengajarnya (diferensiasi).",
            cat: "Pedagogik - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS ASSESSMENT AS LEARNING (AaL):</strong><br>Dalam proyek membuat poster hemat energi di kelas V SD, Pak Farhan memberikan rubrik penilaian sederhana kepada setiap siswa sebelum proyek dimulai. Di pertengahan proses, siswa diminta menukar draf poster dengan teman sebangku untuk saling memberi masukan berdasarkan kriteria rubrik (<em>peer assessment</em>), kemudian memperbaiki karya masing-masing. Fungsi utama penerapan asesmen oleh Pak Farhan adalah...",
            ans: "Assessment as Learning, yang melatih metakognisi, regulasi diri, dan pemahaman kriteria kualitas karya pada siswa.",
            opts: cleanAndValidateOptions([
                { text: "Assessment as Learning, yang melatih metakognisi, regulasi diri, dan pemahaman kriteria kualitas karya pada siswa.", score: 1 },
                { text: "Assessment of Learning, untuk meringankan beban tugas guru dalam mengoreksi seluruh karya siswa secara individual.", score: 0 },
                { text: "Asesmen Sumatif Tengah Semester, untuk menetapkan nilai kuantitatif akhir proyek poster hemat energi.", score: 0 },
                { text: "Tes Penempatan Bakat Seni, guna menyeleksi siswa yang akan dikirim mengikuti lomba poster tingkat kecamatan.", score: 0 },
                { text: "Validasi Instrumen Penilaian, untuk menguji reliabilitas antar-penilai (inter-rater reliability) di kalangan siswa.", score: 0 }
            ]),
            exp: "<strong>Assessment as Learning (AaL)</strong> menempatkan siswa secara aktif sebagai penilai bagi dirinya sendiri (<em>self-assessment</em>) maupun teman sejawat (<em>peer-assessment</em>) menggunakan rubrik yang jelas, sehingga menumbuhkan kesadaran metakognitif dan kemandirian belajar.",
            cat: "Pedagogik - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS UMPAN BALIK FORMATIF EFEKTIF:</strong><br>Saat memeriksa buku latihan menulis paragraf deskripsi siswa kelas IV SD, Bu Tania menemukan tulisan Adi masih berupa kalimat-kalimat lepas tanpa kata penghubung yang padu. Jika Bu Tania ingin menerapkan <strong>umpan balik formatif yang konstruktif</strong> (mengacu pada model Hattie & Timperley), komentar tertulis paling tepat yang harus diberikan adalah...",
            ans: "'Pilihan kosakata tentang suasana pantai sudah sangat hidup! Agar kalimatmu mengalir lebih padu, coba tambahkan kata hubung seperti selain itu atau di sebelah kanan pada bagian yang diberi tanda garis bawah.'",
            opts: cleanAndValidateOptions([
                { text: "'Pilihan kosakata tentang suasana pantai sudah sangat hidup! Agar kalimatmu mengalir lebih padu, coba tambahkan kata hubung seperti selain itu atau di sebelah kanan pada bagian yang diberi tanda garis bawah.'", score: 1 },
                { text: "'Nilai 65. Tulisanmu masih melompat-lompat dan belum memenuhi kriteria paragraf deskripsi yang baik. Perbaiki lagi!'", score: 0 },
                { text: "'Bagus sekali Adi, terus tingkatkan prestasimu agar mendapat nilai 100 pada tugas mengarang berikutnya!'", score: 0 },
                { text: "'Bandingkan tulisanmu dengan karya Rani yang sudah tertata rapi dan menggunakan tanda baca dengan sangat tepat.'", score: 0 },
                { text: "'Coret bagian paragraf kedua karena tidak nyambung, lalu salin ulang contoh paragraf dari buku paket halaman 42.'", score: 0 }
            ]),
            exp: "Umpan balik formatif yang efektif menjawab tiga pertanyaan: <em>Where am I going?</em> (tujuan), <em>How am I going?</em> (apresiasi spesifik kekuatan karya), dan <em>Where to next?</em> (langkah perbaikan konkret yang dapat langsung ditindaklanjuti siswa tanpa hanya memberi angka/pujian umum).",
            cat: "Pedagogik - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS ASESMEN AUTENTIK (KURIKULUM MERDEKA):</strong><br>Tujuan pembelajaran IPAS kelas V SD berbunyi: <em>'Peserta didik mampu menyelidiki hubungan antara gaya magnet dengan benda-benda di sekitar serta menyajikan laporan hasil percobaannya.'</em> Instrumen dan teknik asesmen yang paling valid dan autentik untuk mengukur ketercapaian tujuan tersebut adalah...",
            ans: "Penilaian kinerja (performance assessment) melalui observasi praktik percobaan dan rubrik penilaian laporan hasil penyelidikan.",
            opts: cleanAndValidateOptions([
                { text: "Penilaian kinerja (performance assessment) melalui observasi praktik percobaan dan rubrik penilaian laporan hasil penyelidikan.", score: 1 },
                { text: "Tes tertulis pilihan ganda sebanyak 20 butir soal mengenai sejarah penemuan magnet dan jenis-jenis kutub magnet.", score: 0 },
                { text: "Tes lisan hafalan definisi benda feromagnetik, paramagnetik, dan diamagnetik di depan kelas secara bergiliran.", score: 0 },
                { text: "Angket penilaian diri (self-report) mengenai seberapa senang siswa mengikuti pembelajaran IPAS tentang magnet.", score: 0 },
                { text: "Soal isian singkat menjodohkan gambar berbagai bentuk magnet batang, ladam, dan jarum dengan namanya.", score: 0 }
            ]),
            exp: "Prinsip utama asesmen adalah <strong>keselarasan konstruktif (constructive alignment)</strong> antara tujuan pembelajaran dan instrumen ukur. Kata kerja operasional 'menyelidiki' dan 'menyajikan laporan' menuntut asesmen autentik berupa unjuk kerja (praktik) dan penilaian produk laporan.",
            cat: "Pedagogik - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PERANCANGAN RUBRIK ANALITIK VS HOLISTIK:</strong><br>Pak Ardi ingin menilai keterampilan bercerita (berbicara) siswa kelas III SD sekaligus memberikan diagnostik rinci kepada orang tua mengenai aspek mana yang sudah dikuasai anak (pelafalan, intonasi, ekspresi, atau kelancaran) dan aspek mana yang perlu dilatih. Jenis rubrik yang paling tepat disusun Pak Ardi adalah...",
            ans: "Rubrik Analitik, karena memisahkan setiap kriteria keterampilan secara terpisah dengan deskriptor tingkat capaian masing-masing.",
            opts: cleanAndValidateOptions([
                { text: "Rubrik Analitik, karena memisahkan setiap kriteria keterampilan secara terpisah dengan deskriptor tingkat capaian masing-masing.", score: 1 },
                { text: "Rubrik Holistik, karena memberikan satu skor tunggal secara menyeluruh berdasarkan kesan umum penampilan siswa.", score: 0 },
                { text: "Daftar Cek (Checklist) dikotomis Ya/Tidak, karena paling cepat digunakan tanpa perlu mendeskripsikan kualitas performa.", score: 0 },
                { text: "Skala Likert Sikap, karena mengukur tingkat kepercayaan diri siswa saat tampil berbicara di hadapan teman-temannya.", score: 0 },
                { text: "Catatan Anekdot Bebas, karena hanya mencatat kejadian unik yang muncul secara insidental selama kegiatan bercerita.", score: 0 }
            ]),
            exp: "<strong>Rubrik Analitik</strong> memecah performa menjadi beberapa dimensi/kriteria spesifik (pelafalan, intonasi, ekspresi, kelancaran) dengan skala level tiap dimensi. Ini sangat unggul untuk umpan balik formatif dan diagnostik dibandingkan rubrik holistik yang hanya menghasilkan satu skor global.",
            cat: "Pedagogik - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENILAIAN ACUAN PATOKAN (PAP) VS PENILAIAN ACUAN NORMA (PAN):</strong><br>Setelah melakukan asesmen sumatif materi <em>Operasi Hitung Bilangan Bulat</em> di kelas VI SD, diperoleh data bahwa 24 dari 28 siswa belum mencapai Kriteria Ketercapaian Tujuan Pembelajaran (KKTP) yang ditetapkan sebesar \\( 75 \\). Kepala sekolah menyarankan agar nilai siswa dinaikkan menggunakan kurva normal sehingga 80% siswa dinyatakan tuntas. Sikap profesional yang seharusnya diambil Bu Nina adalah...",
            ans: "Menolak manipulasi skor berbasis kurva norma, mempertahankan standar KKTP (PAP), dan merancang pembelajaran remedial klasikal serta mengevaluasi strategi mengajarnya.",
            opts: cleanAndValidateOptions([
                { text: "Menolak manipulasi skor berbasis kurva norma, mempertahankan standar KKTP (PAP), dan merancang pembelajaran remedial klasikal serta mengevaluasi strategi mengajarnya.", score: 1 },
                { text: "Menyetujui saran kepala sekolah dengan mengonversi skor mentah menggunakan Penilaian Acuan Norma (PAN) agar laporan ketuntasan kelas terlihat baik.", score: 0 },
                { text: "Mengganti soal asesmen sumatif dengan soal yang jauh lebih mudah pada tingkat kelas IV lalu memasukkan nilai baru tersebut sebagai nilai rapor.", score: 0 },
                { text: "Menurunkan batas KKTP secara sepihak dari \\( 75 \\) menjadi \\( 50 \\) khusus untuk materi bilangan bulat agar sebagian besar siswa otomatis lulus.", score: 0 },
                { text: "Memberikan tugas menyalin soal ulangan sebanyak 10 kali sebagai syarat tambahan poin agar nilai seluruh siswa mencapai \\( 75 \\).", score: 0 }
            ]),
            exp: "Asesmen berbasis kompetensi di sekolah menggunakan <strong>Penilaian Acuan Patokan (PAP)</strong>, di mana ketercapaian diukur terhadap standar kompetensi (KKTP), bukan dibandingkan dengan teman sekelas (PAN). Jika \\( >50\\% \\) siswa belum tuntas (24 dari 28 = \\( 85,7\\% \\)), guru wajib melakukan <strong>remedial klasikal</strong> dengan memperbaiki metode pembelajaran.",
            cat: "Pedagogik - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS TINDAK LANJUT HASIL ASESMEN (REMEDIAL & PENGAYAAN):</strong><br>Dari 30 siswa kelas V SD yang mengikuti asesmen formatif materi <em>Sistem Pernapasan Manusia</em>, diperoleh rincian hasil berikut:<br>• 4 siswa (13%) belum tuntas pada indikator menjelaskan mekanisme pernapasan perut.<br>• 21 siswa (70%) telah mencapai ketuntasan sesuai target.<br>• 5 siswa (17%) telah melampaui target dengan skor sempurna.<br>Tindak lanjut pembelajaran berdiferensiasi yang paling tepat dilakukan Pak Galih adalah...",
            ans: "Memberikan bimbingan khusus (tutor sebaya/kelompok kecil) bagi 4 siswa yang belum tuntas, serta proyek eksplorasi dampak polusi udara bagi 5 siswa yang melampaui target.",
            opts: cleanAndValidateOptions([
                { text: "Memberikan bimbingan khusus (tutor sebaya/kelompok kecil) bagi 4 siswa yang belum tuntas, serta proyek eksplorasi dampak polusi udara bagi 5 siswa yang melampaui target.", score: 1 },
                { text: "Mengulang penjelasan seluruh materi sistem pernapasan secara klasikal dari awal agar 4 siswa tersebut dapat mengejar ketertinggalan.", score: 0 },
                { text: "Memberikan soal latihan tambahan yang sama persis bagi ke-5 siswa berprestasi tinggi agar mereka tidak mengganggu teman lainnya.", score: 0 },
                { text: "Meminta 4 siswa yang belum tuntas mengerjakan ulang soal tes yang sama di rumah dengan bantuan orang tua mereka.", score: 0 },
                { text: "Melanjutkan langsung ke bab berikutnya karena persentase ketuntasan klasikal sudah melampaui batas minimal 85%.", score: 0 }
            ]),
            exp: "Karena siswa yang belum tuntas kurang dari \\( 20\\% \\) (hanya 13%), tindakan remedial yang tepat adalah <strong>bimbingan individu/kelompok kecil</strong> atau tutor sebaya, sementara bagi siswa yang cepat tuntas diberikan <strong>pengayaan</strong> berupa perluasan dan pendalaman konteks (HOTS), bukan sekadar soal repetitif.",
            cat: "Pedagogik - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS KONSTRUKSI SOAL HOTS (LITERASI NUMERASI SD):</strong><br>Pak Hendra ingin menyusun soal evaluasi level kognitif <strong>C4 (Menganalisis)</strong> pada materi <em>Luas Bangun Datar</em> di kelas V SD. Manakah rumusan stimulus dan pertanyaan berikut yang paling memenuhi kriteria soal HOTS?",
            ans: "Menyajikan denah taman sekolah berbentuk gabungan persegi panjang dan segitiga beserta daftar harga dua jenis rumput per meter persegi, lalu meminta siswa menentukan pilihan paket rumput paling hemat dengan anggaran maksimal tertentu.",
            opts: cleanAndValidateOptions([
                { text: "Menyajikan denah taman sekolah berbentuk gabungan persegi panjang dan segitiga beserta daftar harga dua jenis rumput per meter persegi, lalu meminta siswa menentukan pilihan paket rumput paling hemat dengan anggaran maksimal tertentu.", score: 1 },
                { text: "Menyajikan gambar persegi panjang dengan panjang \\( 12\\text{ cm} \\) dan lebar \\( 8\\text{ cm} \\), lalu meminta siswa menghitung luas bangun tersebut menggunakan rumus \\( L = p \\times l \\).", score: 0 },
                { text: "Meminta siswa menuliskan kembali rumus luas persegi, persegi panjang, segitiga, dan jajargenjang beserta satuan bakunya secara berurutan.", score: 0 },
                { text: "Menyajikan soal cerita tentang Pak Budi yang memiliki kebun berbentuk persegi dengan sisi \\( 15\\text{ m} \\), lalu menanyakan berapa luas kebun Pak Budi.", score: 0 },
                { text: "Menampilkan empat gambar bangun datar berbeda dan meminta siswa memilih manakah yang merupakan bangun segitiga sama sisi.", score: 0 }
            ]),
            exp: "Soal <strong>HOTS (C4–C6)</strong> menggunakan stimulus kontekstual dan menuntut proses berpikir kompleks (memecah informasi denah gabungan, menghitung biaya alternatif, dan mengevaluasi/memutuskan solusi optimal berdasarkan kendala anggaran), bukan sekadar aplikasi rumus rutin (C3).",
            cat: "Pedagogik - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS KAIDAH PENULISAN SOAL PILIHAN GANDA:</strong><br>Perhatikan draf butir soal Bahasa Indonesia kelas IV SD berikut:<br><em>'Kalimat utama dalam sebuah paragraf biasanya tidak terletak pada...'<br>A. awal paragraf<br>B. akhir paragraf<br>C. awal dan akhir paragraf<br>D. tengah paragraf yang bersifat naratif<br>E. semua jawaban di atas salah</em><br>Kelemahan utama konstruksi butir soal di atas ditinjau dari kaidah penulisan soal pilihan ganda adalah...",
            ans: "Menggunakan kata negatif ('tidak') pada pokok soal yang membingungkan siswa SD, serta menggunakan opsi 'semua jawaban di atas salah'.",
            opts: cleanAndValidateOptions([
                { text: "Menggunakan kata negatif ('tidak') pada pokok soal yang membingungkan siswa SD, serta menggunakan opsi 'semua jawaban di atas salah'.", score: 1 },
                { text: "Pokok soal terlalu panjang sehingga menghabiskan waktu membaca siswa dalam ujian akhir semester.", score: 0 },
                { text: "Jumlah pilihan jawaban terlalu banyak karena untuk jenjang SD maksimal hanya diperbolehkan tiga pilihan jawaban.", score: 0 },
                { text: "Tidak menyertakan gambar ilustrasi paragraf sehingga butir soal tidak memenuhi standar asesmen kompetensi minimum.", score: 0 },
                { text: "Jawaban benar berada pada opsi D sehingga melanggar kaidah distribusi kunci jawaban acak.", score: 0 }
            ]),
            exp: "Dalam kaidah konstruksi butir soal pilihan ganda (aspek konstruksi): (1) hindari penggunaan pernyataan negatif ganda atau kata 'tidak/kecuali' pada pokok soal (jika terpaksa, harus dicetak tebal/kapital), dan (2) hindari pilihan jawaban seperti 'semua jawaban benar/salah' karena tidak mengukur penguasaan konsep secara langsung.",
            cat: "Pedagogik - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PORTOFOLIO PERKEMBANGAN BELAJAR:</strong><br>Sepanjang satu semester di kelas II SD, Bu Irma mengumpulkan hasil karya menulis cerita pendek siswa mulai dari draf bulan Juli, revisi bulan September, hingga karya akhir bulan November dalam satu map khusus. Pada akhir semester, siswa diajak melihat kembali perjalanan karyanya bersama orang tua saat pengambilan rapor. Jenis asesmen portofolio yang diterapkan Bu Irma adalah...",
            ans: "Portofolio Perkembangan (Process/Growth Portfolio), karena mendokumentasikan progres peningkatan kompetensi siswa dari waktu ke waktu.",
            opts: cleanAndValidateOptions([
                { text: "Portofolio Perkembangan (Process/Growth Portfolio), karena mendokumentasikan progres peningkatan kompetensi siswa dari waktu ke waktu.", score: 1 },
                { text: "Portofolio Terbaik (Showcase Portfolio), karena hanya memajang satu karya final yang memperoleh nilai paling tinggi.", score: 0 },
                { text: "Portofolio Evaluasi Sumatif Standar, karena digunakan untuk membandingkan peringkat menulis antarsiswa dalam satu kelas.", score: 0 },
                { text: "Portofolio Administratif Guru, karena berfungsi sebagai bukti fisik laporan kinerja guru kepada pengawas sekolah.", score: 0 },
                { text: "Portofolio Diagnostik Medis, karena bertujuan mendeteksi gangguan motorik halus pada tulisan tangan siswa kelas II.", score: 0 }
            ]),
            exp: "<strong>Portofolio Perkembangan (Growth/Process Portfolio)</strong> mengumpulkan rangkaian artefak belajar dari tahap awal hingga akhir untuk memperlihatkan lintasan kemajuan (<em>learning progression</em>) individu siswa secara autentik kepada siswa dan orang tua.",
            cat: "Pedagogik - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS AKOMODASI ASESMEN INKLUSIF:</strong><br>Di kelas IV SD terdapat seorang siswa penyandang disleksia yang memiliki kecerdasan logika-matematika sangat baik, namun mengalami kesulitan lambat dalam membaca teks panjang. Saat pelaksanaan asesmen sumatif Matematika berbasis soal cerita, akomodasi asesmen yang paling adil dan valid dilakukan guru adalah...",
            ans: "Membacakan teks soal cerita secara lisan atau menyediakan versi audio soal tanpa mengubah tingkat kesulitan konsep matematika yang diujikan.",
            opts: cleanAndValidateOptions([
                { text: "Membacakan teks soal cerita secara lisan atau menyediakan versi audio soal tanpa mengubah tingkat kesulitan konsep matematika yang diujikan.", score: 1 },
                { text: "Membebaskan siswa tersebut dari kewajiban mengikuti asesmen sumatif dan langsung memberinya nilai rata-rata kelas.", score: 0 },
                { text: "Mengganti seluruh soal cerita kelas IV dengan soal penjumlahan satu digit tingkat kelas I agar siswa cepat selesai.", score: 0 },
                { text: "Memberikan kunci jawaban secara diam-diam pada beberapa nomor soal cerita agar siswa tidak tertinggal dari teman-temannya.", score: 0 },
                { text: "Menolak segala bentuk penyesuaian teknis karena dianggap melanggar prinsip objektivitas dan keadilan ujian.", score: 0 }
            ]),
            exp: "Dalam <strong>asesmen inklusif</strong>, <em>akomodasi</em> (seperti pembacaan teks/audio atau perpanjangan waktu) mengubah cara penyajian/respons agar hambatan disabilitas tidak menutupi kompetensi sebenarnya yang diukur (validitas konstruk), tanpa menurunkan standar kompetensi (<em>modifikasi</em>).",
            cat: "Pedagogik - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>ANALISIS BUTIR SOAL (TINGKAT KESUKARAN - P):</strong><br>Pak Danu menganalisis hasil ulangan Matematika kelas V SD yang diikuti oleh \\( N = 32 \\) siswa. Pada butir soal nomor 7, diketahui sebanyak \\( B = 28 \\) siswa berhasil menjawab dengan benar. Perhatikan rumus indeks tingkat kesukaran berikut:<br>$$P = \\frac{B}{N}$$<br>Berdasarkan nilai \\( P \\) yang diperoleh, interpretasi dan tindak lanjut yang tepat untuk butir soal nomor 7 adalah...",
            ans: "Nilai \\( P = 0,875 \\) (kategori soal terlalu mudah), sehingga sebaiknya direvisi atau disimpan dalam bank soal sebagai soal pemantik/diagnostik awal.",
            opts: cleanAndValidateOptions([
                { text: "Nilai \\( P = 0,875 \\) (kategori soal terlalu mudah), sehingga sebaiknya direvisi atau disimpan dalam bank soal sebagai soal pemantik/diagnostik awal.", score: 1 },
                { text: "Nilai \\( P = 0,875 \\) (kategori soal sedang), sehingga sangat ideal digunakan kembali pada ujian seleksi olimpiade.", score: 0 },
                { text: "Nilai \\( P = 0,125 \\) (kategori soal terlalu sukar), sehingga butir soal harus dibuang karena mengecoh sebagian besar siswa.", score: 0 },
                { text: "Nilai \\( P = 0,875 \\) (kategori soal sangat sukar), sehingga guru perlu menurunkan batas ketuntasan minimal kelas.", score: 0 },
                { text: "Nilai \\( P = 1,14 \\) (kategori tidak valid), karena jumlah siswa yang menjawab benar melebihi batas toleransi statistik.", score: 0 }
            ]),
            exp: "Perhitungan indeks tingkat kesukaran: \\( P = \\frac{28}{32} = 0,875 \\). Berdasarkan kriteria klasik: \\( P > 0,70 \\) termasuk kategori <strong>terlalu mudah</strong> (\\( 0,30 \\le P \\le 0,70 \\) = sedang/ideal; \\( P < 0,30 \\) = sukar). Soal terlalu mudah kurang mampu membedakan kemampuan siswa pada tes sumatif, sehingga direvisi atau dipakai untuk tes diagnostik awal.",
            cat: "Pedagogik - Analisis Butir Soal"
        },
        {
            type: "BINARY",
            q: "<strong>ANALISIS BUTIR SOAL (DAYA PEMBEDA - D):</strong><br>Dari 40 siswa kelas VI SD, diambil masing-masing 10 siswa kelompok atas (\\( J_A = 10 \\)) dan 10 siswa kelompok bawah (\\( J_B = 10 \\)). Pada soal nomor 12, hanya 2 siswa kelompok atas yang menjawab benar (\\( B_A = 2 \\)), sedangkan 7 siswa kelompok bawah justru menjawab benar (\\( B_B = 7 \\)). Menggunakan rumus daya pembeda:<br>$$D = \\frac{B_A}{J_A} - \\frac{B_B}{J_B}$$<br>Nilai daya pembeda soal nomor 12 beserta keputusan evaluasi yang harus diambil guru adalah...",
            ans: "Nilai \\( D = -0,50 \\) (daya pembeda negatif), soal wajib dibuang/digugurkan karena mengecoh siswa pandai dan kunci jawaban kemungkinan keliru.",
            opts: cleanAndValidateOptions([
                { text: "Nilai \\( D = -0,50 \\) (daya pembeda negatif), soal wajib dibuang/digugurkan karena mengecoh siswa pandai dan kunci jawaban kemungkinan keliru.", score: 1 },
                { text: "Nilai \\( D = +0,50 \\) (daya pembeda baik sekali), sehingga soal nomor 12 dapat langsung diterima masuk ke bank soal utama.", score: 0 },
                { text: "Nilai \\( D = -0,25 \\) (daya pembeda cukup), sehingga soal cukup direvisi pada bagian pilihan pengecoh opsi A saja.", score: 0 },
                { text: "Nilai \\( D = 0,00 \\) (tidak memiliki daya pembeda), karena jumlah siswa kelompok atas dan bawah sama banyak.", score: 0 },
                { text: "Nilai \\( D = +0,90 \\) (daya pembeda sangat tinggi), karena total 9 dari 20 siswa sampel berhasil menjawab dengan tepat.", score: 0 }
            ]),
            exp: "Perhitungan daya pembeda: \\( D = \\frac{2}{10} - \\frac{7}{10} = 0,20 - 0,70 = -0,50 \\). Nilai \\( D < 0 \\) (negatif) menunjukkan butir soal bekerja terbalik (siswa kelompok rendah lebih banyak benar dibanding kelompok tinggi), biasanya akibat kunci jawaban salah atau redaksi ambigu, sehingga <strong>harus dibuang</strong>.",
            cat: "Pedagogik - Analisis Butir Soal"
        },
        {
            type: "BINARY",
            q: "<strong>ANALISIS KUALITAS PENGECOH (DISTRACTOR EFFECTIVENESS):</strong><br>Perhatikan grafik batang distribusi jawaban 40 siswa kelas V SD pada butir soal pilihan ganda nomor 9 (Kunci Jawaban: <strong>B</strong>) berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='320' height='155' viewBox='0 0 320 155' xmlns='http://www.w3.org/2000/svg'><line x1='45' y1='125' x2='295' y2='125' stroke='#334155' stroke-width='2'/><line x1='45' y1='20' x2='45' y2='125' stroke='#334155' stroke-width='2'/><text x='38' y='30' font-size='9' text-anchor='end' fill='#475569'>25</text><text x='38' y='78' font-size='9' text-anchor='end' fill='#475569'>12</text><text x='38' y='125' font-size='9' text-anchor='end' fill='#475569'>0</text><rect x='65' y='85' width='35' height='40' fill='#6366F1' rx='3'/><text x='82' y='80' font-size='10' font-weight='bold' text-anchor='middle' fill='#1E293B'>10</text><text x='82' y='140' font-size='10' font-weight='bold' text-anchor='middle' fill='#1E293B'>Opsi A</text><rect x='125' y='37' width='35' height='88' fill='#10B981' rx='3'/><text x='142' y='32' font-size='10' font-weight='bold' text-anchor='middle' fill='#065F46'>22 (Kunci)</text><text x='142' y='140' font-size='10' font-weight='bold' text-anchor='middle' fill='#065F46'>Opsi B</text><rect x='185' y='93' width='35' height='32' fill='#6366F1' rx='3'/><text x='202' y='88' font-size='10' font-weight='bold' text-anchor='middle' fill='#1E293B'>8</text><text x='202' y='140' font-size='10' font-weight='bold' text-anchor='middle' fill='#1E293B'>Opsi C</text><rect x='245' y='125' width='35' height='0' fill='#EF4444'/><text x='262' y='120' font-size='10' font-weight='bold' text-anchor='middle' fill='#DC2626'>0</text><text x='262' y='140' font-size='10' font-weight='bold' text-anchor='middle' fill='#DC2626'>Opsi D</text></svg></div>Berdasarkan kriteria efektivitas pengecoh (minimal dipilih oleh \\( 5\\% \\) peserta tes), kesimpulan analisis yang paling tepat adalah...",
            ans: "Opsi D tidak berfungsi sebagai pengecoh yang efektif (0%) karena tidak logis/terlalu mencolok salah, sehingga perlu direvisi agar homogen dengan opsi lain.",
            opts: cleanAndValidateOptions([
                { text: "Opsi D tidak berfungsi sebagai pengecoh yang efektif (0%) karena tidak logis/terlalu mencolok salah, sehingga perlu direvisi agar homogen dengan opsi lain.", score: 1 },
                { text: "Seluruh pengecoh (A, C, dan D) telah berfungsi secara optimal karena lebih dari separuh siswa memilih kunci jawaban B.", score: 0 },
                { text: "Opsi A dan Opsi C harus dibuang karena terlalu banyak mengecoh siswa sehingga menurunkan indeks kesukaran soal.", score: 0 },
                { text: "Butir soal nomor 9 tergolong terlalu sukar karena indeks tingkat kesukarannya hanya mencapai \\( P = 0,22 \\).", score: 0 },
                { text: "Kunci jawaban harus dipindahkan ke Opsi D agar distribusi jawaban siswa menjadi merata di setiap pilihan.", score: 0 }
            ]),
            exp: "Suatu pengecoh (<em>distractor</em>) dikatakan berfungsi efektif apabila dipilih oleh minimal \\( 5\\% \\) dari total peserta tes (untuk 40 siswa, minimal \\( 0,05 \\times 40 = 2 \\) siswa). Opsi A (25%) dan Opsi C (20%) berfungsi baik, sedangkan Opsi D (0%) gagal mengecoh dan wajib direvisi.",
            cat: "Pedagogik - Analisis Butir Soal"
        },
        {
            type: "BINARY",
            q: "<strong>VALIDITAS INSTRUMEN EVALUASI (CONTENT VALIDITY):</strong><br>Bu Lestari menyusun 25 butir soal Ujian Akhir Semester (UAS) IPAS kelas IV SD. Namun, setelah ditelaah oleh rekan sejawat menggunakan kisi-kisi pembelajaran, ditemukan bahwa 18 soal hanya menguji materi <em>Siklus Air</em> (yang hanya diajarkan 2 minggu), sedangkan materi <em>Perubahan Wujud Benda</em> dan <em>Gaya di Sekitar Kita</em> (yang diajarkan 10 minggu) hanya diwakili oleh 2 soal. Pelanggaran kualitas instrumen yang dilakukan Bu Lestari adalah...",
            ans: "Validitas Isi (Content Validity), karena proporsi butir soal tidak representatif terhadap keseluruhan cakupan materi dan tujuan kurikulum.",
            opts: cleanAndValidateOptions([
                { text: "Validitas Isi (Content Validity), karena proporsi butir soal tidak representatif terhadap keseluruhan cakupan materi dan tujuan kurikulum.", score: 1 },
                { text: "Validitas Prediktif (Predictive Validity), karena skor UAS tidak mampu meramalkan prestasi belajar siswa di kelas V SD.", score: 0 },
                { text: "Reliabilitas Konsistensi Internal (Alpha Cronbach), karena jumlah soal antar-bab tidak memiliki variasi skor yang seragam.", score: 0 },
                { text: "Validitas Eksternal (Concurrent Validity), karena instrumen tersebut belum diujicobakan pada sekolah dasar lain di gugus yang sama.", score: 0 },
                { text: "Objektivitas Penyekoran (Inter-rater Reliability), karena pedoman penskoran soal pilihan ganda tidak disusun secara rinci.", score: 0 }
            ]),
            exp: "<strong>Validitas Isi (Content Validity)</strong> menunjukkan sejauh mana butir-butir dalam tes mencakup keseluruhan kawasan isi/materi dan tujuan pembelajaran secara proporsional dan representatif sesuai kisi-kisi (<em>blueprint</em>) kurikulum.",
            cat: "Pedagogik - Validitas & Reliabilitas"
        },
        {
            type: "BINARY",
            q: "<strong>RELIABILITAS INSTRUMEN TES (STABILITAS & KONSISTENSI):</strong><br>Pak Bagas mengujicobakan instrumen tes diagnostik numerasi pada 30 siswa kelas III SD di pagi hari, lalu mengujicobakan instrumen yang sama pada kelompok siswa yang sama 10 hari kemudian (<em>test-retest</em>). Hasil perhitungan korelasi antara skor tes pertama dan kedua menghasilkan koefisien reliabilitas \\( r_{xx'} = 0,42 \\). Berdasarkan kriteria standar koefisien reliabilitas (\\( r \\ge 0,70 \\)), simpulan yang paling tepat adalah...",
            ans: "Instrumen tersebut memiliki reliabilitas rendah (kurang konsisten dalam mengukur kemampuan siswa), sehingga perlu perbaikan redaksi soal dan pedoman penyekoran.",
            opts: cleanAndValidateOptions([
                { text: "Instrumen tersebut memiliki reliabilitas rendah (kurang konsisten dalam mengukur kemampuan siswa), sehingga perlu perbaikan redaksi soal dan pedoman penyekoran.", score: 1 },
                { text: "Instrumen tersebut sudah sangat valid dan reliabel karena memiliki korelasi positif di atas nol antara pengukuran pertama dan kedua.", score: 0 },
                { text: "Instrumen tersebut memiliki daya pembeda tinggi sehingga dapat langsung digunakan untuk menyeleksi siswa berbakat matematika.", score: 0 },
                { text: "Rendahnya koefisien reliabilitas membuktikan bahwa seluruh siswa mengalami peningkatan kecerdasan drastis dalam 10 hari.", score: 0 },
                { text: "Instrumen tes objektif tidak memerlukan uji reliabilitas karena kunci jawabannya sudah pasti benar atau salah.", score: 0 }
            ]),
            exp: "<strong>Reliabilitas</strong> mengukur keajegan/konsistensi hasil pengukuran dari waktu ke waktu atau antar-butir. Koefisien \\( r_{xx'} = 0,42 \\) berada di bawah ambang batas minimal kelayakan instrumen evaluasi hasil belajar (\\( r \\ge 0,70 \\)), sehingga butir soal yang ambigu perlu diperbaiki.",
            cat: "Pedagogik - Validitas & Reliabilitas"
        },
        {
            type: "BINARY",
            q: "<strong>HUBUNGAN VALIDITAS DAN RELIABILITAS:</strong><br>Perhatikan empat ilustrasi papan target panahan di bawah ini yang menganalogikan konsep <strong>Validitas</strong> (ketepatan sasaran) dan <strong>Reliabilitas</strong> (konsistensi hasil) dalam evaluasi pembelajaran:<div style='margin: 12px 0; text-align: center;'><svg width='340' height='105' viewBox='0 0 340 105' xmlns='http://www.w3.org/2000/svg'><g transform='translate(42,45)'><circle r='32' fill='#F1F5F9' stroke='#64748B' stroke-width='1.5'/><circle r='18' fill='#E2E8F0' stroke='#64748B' stroke-width='1'/><circle r='6' fill='#EF4444'/><circle cx='-16' cy='-12' r='2.5' fill='#1E293B'/><circle cx='18' cy='-8' r='2.5' fill='#1E293B'/><circle cx='-10' cy='19' r='2.5' fill='#1E293B'/><circle cx='14' cy='15' r='2.5' fill='#1E293B'/><text y='46' font-size='9' font-weight='bold' text-anchor='middle' fill='#1E293B'>Target I</text></g><g transform='translate(127,45)'><circle r='32' fill='#F1F5F9' stroke='#64748B' stroke-width='1.5'/><circle r='18' fill='#E2E8F0' stroke='#64748B' stroke-width='1'/><circle r='6' fill='#EF4444'/><circle cx='16' cy='-14' r='2.5' fill='#1E293B'/><circle cx='19' cy='-11' r='2.5' fill='#1E293B'/><circle cx='15' cy='-10' r='2.5' fill='#1E293B'/><circle cx='18' cy='-15' r='2.5' fill='#1E293B'/><text y='46' font-size='9' font-weight='bold' text-anchor='middle' fill='#1E293B'>Target II</text></g><g transform='translate(212,45)'><circle r='32' fill='#F1F5F9' stroke='#64748B' stroke-width='1.5'/><circle r='18' fill='#E2E8F0' stroke='#64748B' stroke-width='1'/><circle r='6' fill='#EF4444'/><circle cx='-4' cy='-3' r='2.5' fill='#1E293B'/><circle cx='5' cy='4' r='2.5' fill='#1E293B'/><circle cx='-3' cy='5' r='2.5' fill='#1E293B'/><circle cx='4' cy='-4' r='2.5' fill='#1E293B'/><text y='46' font-size='9' font-weight='bold' text-anchor='middle' fill='#1E293B'>Target III</text></g><g transform='translate(297,45)'><circle r='32' fill='#F1F5F9' stroke='#64748B' stroke-width='1.5'/><circle r='18' fill='#E2E8F0' stroke='#64748B' stroke-width='1'/><circle r='6' fill='#EF4444'/><circle cx='-1' cy='-1' r='2.5' fill='#1E293B'/><circle cx='1' cy='1' r='2.5' fill='#1E293B'/><circle cx='-1' cy='2' r='2.5' fill='#1E293B'/><circle cx='2' cy='-1' r='2.5' fill='#1E293B'/><text y='46' font-size='9' font-weight='bold' text-anchor='middle' fill='#1E293B'>Target IV</text></g></svg></div>Manakah ilustrasi yang menggambarkan instrumen evaluasi yang <strong>Reliabel tetapi Tidak Valid</strong> (misalnya: timbangan yang selalu menunjukkan angka \\( +2\\text{ kg} \\) lebih berat secara konsisten setiap kali digunakan)?",
            ans: "Target II, karena titik tembakan mengelompok rapat pada satu titik yang sama (konsisten/reliabel), namun meleset jauh dari pusat sasaran (tidak valid).",
            opts: cleanAndValidateOptions([
                { text: "Target II, karena titik tembakan mengelompok rapat pada satu titik yang sama (konsisten/reliabel), namun meleset jauh dari pusat sasaran (tidak valid).", score: 1 },
                { text: "Target I, karena titik tembakan menyebar acak di seluruh papan sehingga tidak mengenai pusat sasaran.", score: 0 },
                { text: "Target III, karena titik tembakan berada di sekitar pusat sasaran namun tersebar agak renggang satu sama lain.", score: 0 },
                { text: "Target IV, karena seluruh titik tembakan mengumpul tepat di tengah lingkaran pusat sasaran.", score: 0 },
                { text: "Target I dan Target III, karena kedua target tersebut menunjukkan adanya kesalahan sistematis pada alat ukur.", score: 0 }
            ]),
            exp: "Suatu instrumen dapat <strong>reliabel namun tidak valid</strong> (Target II): hasil ukurnya konsisten/ajeg di satu titik yang sama (reliabilitas tinggi), tetapi tidak mengukur atribut yang seharusnya diukur (validitas rendah). Sebaliknya, instrumen yang valid (Target IV) pasti reliabel.",
            cat: "Pedagogik - Validitas & Reliabilitas"
        },
        {
            type: "BINARY",
            q: "<strong>VALIDITAS BUTIR SOAL (KORELASI POINT BISERIAL):</strong><br>Dalam uji coba 20 soal pilihan ganda (skor dikotomi \\( 1 \\) dan \\( 0 \\)) pada 35 siswa kelas VI SD, Bu Rika menghitung validitas empiris butir soal nomor 14 menggunakan korelasi Point Biserial (\\( r_{pbi} \\)) terhadap skor total, dan diperoleh nilai \\( r_{pbi} = 0,14 \\), sedangkan nilai \\( r_{\\text{tabel}} \\) (\\( \\alpha = 0,05; n = 35 \\)) adalah \\( 0,334 \\). Keputusan yang tepat terhadap butir soal nomor 14 adalah...",
            ans: "Butir soal dinyatakan tidak valid (drop) karena \\( r_{pbi} < r_{\\text{tabel}} \\), sehingga harus direvisi atau dikeluarkan dari instrumen tes.",
            opts: cleanAndValidateOptions([
                { text: "Butir soal dinyatakan tidak valid (drop) karena \\( r_{pbi} < r_{\\text{tabel}} \\), sehingga harus direvisi atau dikeluarkan dari instrumen tes.", score: 1 },
                { text: "Butir soal dinyatakan valid karena nilai koefisien korelasinya bertanda positif (\\( +0,14 > 0 \\)).", score: 0 },
                { text: "Butir soal dinyatakan sangat reliabel sehingga dapat dijadikan soal kunci penentu kelulusan siswa.", score: 0 },
                { text: "Butir soal tetap dipertahankan tanpa perubahan dengan cara menurunkan taraf signifikansi menjadi \\( \\alpha = 0,50 \\).", score: 0 },
                { text: "Butir soal hanya perlu diubah bobot skornya dari \\( 1 \\) menjadi \\( 5 \\) agar nilai korelasinya meningkat melampaui \\( r_{\\text{tabel}} \\).", score: 0 }
            ]),
            exp: "Kaidah keputusan validitas empiris butir soal adalah membandingkan \\( r_{\\text{hitung}} \\) (\\( r_{pbi} \\)) dengan \\( r_{\\text{tabel}} \\). Karena \\( 0,14 < 0,334 \\), butir soal tidak memiliki korelasi signifikan dengan skor total (tidak mengukur konstruk yang sama) sehingga dinyatakan <strong>tidak valid</strong>.",
            cat: "Pedagogik - Validitas & Reliabilitas"
        },
        {
            type: "BINARY",
            q: "<strong>RELIABILITAS PENILAIAN URAIAN/UNJUK KERJA (INTER-RATER RELIABILITY):</strong><br>Saat menilai lomba menulis karangan siswa kelas V SD, dua guru penilai (Pak Eko dan Bu Sari) memberikan skor yang sangat berbeda jauh pada karya siswa yang sama (Pak Eko memberi skor 88, sedangkan Bu Sari memberi skor 62). Upaya paling efektif untuk meningkatkan <strong>reliabilitas antar-penilai (inter-rater reliability)</strong> adalah...",
            ans: "Menyusun rubrik penskoran analitik dengan deskriptor indikator yang operasional dan terukur, serta melakukan penyamaan persepsi (kalibrasi) sebelum menilai.",
            opts: cleanAndValidateOptions([
                { text: "Menyusun rubrik penskoran analitik dengan deskriptor indikator yang operasional dan terukur, serta melakukan penyamaan persepsi (kalibrasi) sebelum menilai.", score: 1 },
                { text: "Mengambil nilai rata-rata dari skor kedua penilai untuk setiap siswa tanpa perlu mendiskusikan alasan perbedaan skor tersebut.", score: 0 },
                { text: "Mengganti bentuk tugas menulis karangan menjadi tes pilihan ganda agar tidak ada lagi unsur subjektivitas penilai.", score: 0 },
                { text: "Meminta salah satu guru saja yang menilai seluruh karangan siswa dari kelas A hingga kelas D agar standarnya seragam.", score: 0 },
                { text: "Menetapkan aturan bahwa setiap penilai hanya diperbolehkan memberikan skor dalam rentang sempit antara 75 hingga 85.", score: 0 }
            ]),
            exp: "Perbedaan skor ekstrem antar-penilai pada tes uraian/produk disebabkan oleh rendahnya <strong>objektivitas dan reliabilitas antar-penilai</strong>. Solusinya adalah merumuskan <em>rubrik analitik yang eksplisit</em> dan melakukan sesi <em>moderasi/kalibrasi</em> antar-penilai.",
            cat: "Pedagogik - Validitas & Reliabilitas"
        },
        {
            type: "BINARY",
            q: "<strong>PENELITIAN TINDAKAN KELAS (IDENTIFIKASI & RUMUSAN MASALAH PTK):</strong><br>Bu Intan mengajar di kelas II SD dan mendapati bahwa dari 26 siswa, sebanyak 19 siswa mengalami kesulitan memahami konsep nilai tempat puluhan dan satuan sehingga sering keliru menulis bilangan (misalnya menulis 'dua puluh lima' menjadi '205'). Jika Bu Intan ingin merancang <strong>Penelitian Tindakan Kelas (PTK)</strong>, rumusan masalah PTK yang paling tepat adalah...",
            ans: "Bagaimana penerapan media blok Dienes (kantong nilai tempat) dapat meningkatkan pemahaman konsep nilai tempat bilangan cacah pada siswa kelas II SD?",
            opts: cleanAndValidateOptions([
                { text: "Bagaimana penerapan media blok Dienes (kantong nilai tempat) dapat meningkatkan pemahaman konsep nilai tempat bilangan cacah pada siswa kelas II SD?", score: 1 },
                { text: "Apakah terdapat perbedaan yang signifikan antara hasil belajar matematika siswa yang diajar menggunakan blok Dienes dan metode ceramah di Kecamatan Sukamaju?", score: 0 },
                { text: "Seberapa besar pengaruh tingkat pendidikan orang tua terhadap kemampuan menulis bilangan cacah pada siswa kelas II SD?", score: 0 },
                { text: "Mengapa siswa kelas II SD di seluruh kabupaten masih sering mengalami miskonsepsi pada materi nilai tempat puluhan dan satuan?", score: 0 },
                { text: "Bagaimana pengembangan buku ajar matematika berbasis kurikulum merdeka yang layak digunakan oleh seluruh guru kelas II SD?", score: 0 }
            ]),
            exp: "Karakteristik utama <strong>PTK (Classroom Action Research)</strong> adalah bersifat <em>praktis, situasional, dan berorientasi perbaikan proses belajar di kelas guru sendiri</em> melalui tindakan tertentu ('Bagaimana penerapan tindakan X dapat meningkatkan Y pada siswa kelas Z?'), bukan penelitian eksperimen komparatif antar-sekolah (opsi B) atau R&D (opsi E).",
            cat: "Pedagogik - Refleksi Profesi & PTK"
        },
        {
            type: "BINARY",
            q: "<strong>SIKLUS PENELITIAN TINDAKAN KELAS (MODEL KEMMIS & MC TAGGART):</strong><br>Perhatikan diagram alur spiral Penelitian Tindakan Kelas model Kemmis & McTaggart berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='110' viewBox='0 0 330 110' xmlns='http://www.w3.org/2000/svg'><rect x='8' y='32' width='68' height='42' rx='6' fill='#3B82F6'/><text x='42' y='50' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>1. Plan</text><text x='42' y='62' fill='#DBEAFE' font-size='8' text-anchor='middle'>(Perencanaan)</text><path d='M 78 53 L 90 53' stroke='#1E293B' stroke-width='2'/><rect x='92' y='32' width='68' height='42' rx='6' fill='#10B981'/><text x='126' y='50' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>2. Act</text><text x='126' y='62' fill='#D1FAE5' font-size='8' text-anchor='middle'>(Tindakan)</text><path d='M 162 53 L 174 53' stroke='#1E293B' stroke-width='2'/><rect x='176' y='32' width='68' height='42' rx='6' fill='#F59E0B'/><text x='210' y='50' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>3. Observe</text><text x='210' y='62' fill='#FEF3C7' font-size='8' text-anchor='middle'>(Observasi)</text><path d='M 246 53 L 258 53' stroke='#1E293B' stroke-width='2'/><rect x='260' y='32' width='64' height='42' rx='6' fill='#8B5CF6'/><text x='292' y='50' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>4. Reflect</text><text x='292' y='62' fill='#EDE9FE' font-size='8' text-anchor='middle'>(Refleksi)</text><path d='M 292 76 L 292 94 L 42 94 L 42 78' fill='none' stroke='#64748B' stroke-width='1.5' stroke-dasharray='4,3'/><text x='167' y='90' fill='#475569' font-size='8' font-weight='bold' text-anchor='middle'>Perencanaan Ulang (Revised Plan) Siklus II</text></svg></div>Pada Siklus I penerapan model <em>Problem Based Learning (PBL)</em> di kelas V SD, ketuntasan belajar baru mencapai 64% (belum memenuhi indikator keberhasilan 85%). Hasil pengamatan kolaborator menunjukkan bahwa LKPD terlalu padat teks sehingga siswa kebingungan memahami langkah penyelidikan. Tindakan tepat pada tahap <strong>Refleksi (Reflect)</strong> menuju <strong>Perencanaan Ulang Siklus II</strong> adalah...",
            ans: "Menganalisis akar kegagalan pada LKPD, menyederhanakan instruksi LKPD dilengkapi infografis langkah kerja, dan melatih siswa cara merumuskan hipotesis sebelum diskusi kelompok.",
            opts: cleanAndValidateOptions([
                { text: "Menganalisis akar kegagalan pada LKPD, menyederhanakan instruksi LKPD dilengkapi infografis langkah kerja, dan melatih siswa cara merumuskan hipotesis sebelum diskusi kelompok.", score: 1 },
                { text: "Mengganti model Problem Based Learning (PBL) menjadi metode ceramah dan dikte catatan karena siswa kelas V belum siap belajar mandiri.", score: 0 },
                { text: "Mengulang persis perangkat pembelajaran dan LKPD Siklus I pada Siklus II karena siswa hanya membutuhkan pembiasaan waktu.", score: 0 },
                { text: "Menurunkan indikator keberhasilan PTK dari 85% menjadi 60% agar penelitian tindakan kelas dapat segera dinyatakan berhasil.", score: 0 },
                { text: "Menghentikan penelitian tindakan kelas pada Siklus I dan menyimpulkan bahwa model PBL tidak cocok diterapkan di sekolah dasar.", score: 0 }
            ]),
            exp: "Esensi tahap <strong>Refleksi</strong> dalam PTK adalah mengevaluasi kelebihan dan kelemahan pelaksanaan tindakan berdasarkan data observasi, kemudian merancang <strong>perbaikan spesifik (revised plan)</strong> pada variabel tindakan untuk Siklus II, bukan mengganti seluruh model secara radikal atau menurunkan target keberhasilan.",
            cat: "Pedagogik - Refleksi Profesi & PTK"
        },
        {
            type: "BINARY",
            q: "<strong>PERAN KOLABORATOR DALAM PTK:</strong><br>Saat melaksanakan PTK di kelas IV SD untuk meningkatkan keterampilan berbicara menggunakan media boneka tangan, Pak Reza mengajak Bu Mira (guru kelas IV paralel) sebagai kolaborator/observer. Tugas utama yang paling tepat dijalankan Bu Mira selama tahap <em>Acting & Observing</em> adalah...",
            ans: "Mengamati dan mencatat secara objektif aktivitas belajar siswa serta keterlaksanaan sintaks pembelajaran Pak Reza menggunakan lembar observasi yang disepakati.",
            opts: cleanAndValidateOptions([
                { text: "Mengamati dan mencatat secara objektif aktivitas belajar siswa serta keterlaksanaan sintaks pembelajaran Pak Reza menggunakan lembar observasi yang disepakati.", score: 1 },
                { text: "Mengambil alih pengelolaan kelas dan menegur siswa yang gaduh agar rekaman video pelaksanaan PTK Pak Reza terlihat kondusif.", score: 0 },
                { text: "Menyusun seluruh proposal PTK, menganalisis data statistik, dan menuliskan laporan akhir sementara Pak Reza hanya fokus mengajar.", score: 0 },
                { text: "Memberikan penilaian angka kredit (PAK) terhadap kinerja mengajar Pak Reza untuk dilaporkan kepada kepala sekolah.", score: 0 },
                { text: "Membantu siswa menjawab soal tes evaluasi akhir siklus agar persentase ketuntasan belajar meningkat secara signifikan.", score: 0 }
            ]),
            exp: "Karena guru peneliti fokus melaksanakan tindakan pembelajaran, <strong>kolaborator (observer)</strong> berperan merekam data proses secara objektif menggunakan instrumen observasi dan catatan lapangan, lalu bersama guru melakukan refleksi kolaboratif pasca-pembelajaran.",
            cat: "Pedagogik - Refleksi Profesi & PTK"
        },
        {
            type: "BINARY",
            q: "<strong>ETIKA PENELITIAN TINDAKAN KELAS DI SD:</strong><br>Bu Santi mendokumentasikan proses pembelajaran PTK di kelas I SD dalam bentuk foto dan video yang memperlihatkan wajah siswa secara jelas, serta berencana melampirkan hasil karya dan nama lengkap siswa dalam artikel jurnal ilmiah yang akan dipublikasikan secara terbuka. Tindakan etis yang wajib dilakukan Bu Santi sebelum memublikasikan data tersebut adalah...",
            ans: "Meminta izin tertulis (informed consent) dari orang tua/wali siswa dan menyamarkan identitas/nama siswa menggunakan kode inisial.",
            opts: cleanAndValidateOptions([
                { text: "Meminta izin tertulis (informed consent) dari orang tua/wali siswa dan menyamarkan identitas/nama siswa menggunakan kode inisial.", score: 1 },
                { text: "Langsung memublikasikan foto dan nama lengkap siswa sebagai bentuk apresiasi terbuka atas keberhasilan belajar mereka.", score: 0 },
                { text: "Cukup meminta izin secara lisan kepada siswa kelas I SD di depan kelas karena mereka adalah subjek langsung penelitian.", score: 0 },
                { text: "Mengganti foto siswa kelas I dengan foto siswa kelas lain yang tidak terlibat dalam penelitian agar identitas terjaga.", score: 0 },
                { text: "Tidak perlu meminta izin siapa pun karena penelitian dilakukan di dalam jam pelajaran resmi sekolah negeri.", score: 0 }
            ]),
            exp: "Dalam <strong>etika penelitian pendidikan yang melibatkan anak di bawah umur (siswa SD)</strong>, guru wajib memperoleh persetujuan tertulis dari orang tua/wali (<em>informed consent</em>) dan menjaga kerahasiaan data pribadi subjek (<em>anonymity & confidentiality</em>).",
            cat: "Pedagogik - Refleksi Profesi & PTK"
        },
        {
            type: "BINARY",
            q: "<strong>MODEL REFLEKSI PROFESIONAL GURU (GIBBS REFLECTIVE CYCLE):</strong><br>Setelah pelajaran IPAS selesai, Pak Taufik menulis jurnal refleksi harian dengan urutan berikut: (1) Menceritakan kejadian saat eksperimen rangkaian listrik paralel gagal menyala; (2) Mengungkapkan perasaan cemas dan kecewa; (3) Mengevaluasi bahwa baterai lama dan kabel tipis menjadi penyebabnya; (4) Menganalisis pentingnya uji coba alat sebelum kelas; (5) Menyimpulkan perlunya pengecekan sarana H-1; dan (6) Menyusun daftar periksa persiapan praktikum untuk pertemuan berikutnya. Model refleksi terstruktur yang digunakan Pak Taufik adalah...",
            ans: "Siklus Refleksi Gibbs (Gibbs' Reflective Cycle) yang menghubungkan pengalaman, emosi, evaluasi, analisis, dan rencana aksi nyata.",
            opts: cleanAndValidateOptions([
                { text: "Siklus Refleksi Gibbs (Gibbs' Reflective Cycle) yang menghubungkan pengalaman, emosi, evaluasi, analisis, dan rencana aksi nyata.", score: 1 },
                { text: "Taksonomi Bloom Revisi (Anderson & Krathwohl) untuk mengklasifikasikan tingkat kesulitan kognitif soal.", score: 0 },
                { text: "Model Desain Instruksional ADDIE (Analysis, Design, Development, Implementation, Evaluation).", score: 0 },
                { text: "Teori Perkembangan Kognitif Piaget pada tahap operasional konkret usia 7–11 tahun.", score: 0 },
                { text: "Supervisi Klinis Model Cogan untuk menilai kelengkapan administrasi modul ajar guru.", score: 0 }
            ]),
            exp: "<strong>Gibbs' Reflective Cycle</strong> (1988) terdiri dari 6 tahap sistematis: <em>Description, Feelings, Evaluation, Analysis, Conclusion, dan Action Plan</em>. Model ini membantu guru tidak berhenti pada rasa kecewa, melainkan merumuskan perbaikan praktik konkret.",
            cat: "Pedagogik - Refleksi Profesi & PTK"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS REFLEKSI DIRI DAN UMPAN BALIK SISWA:</strong><br>Bu Yuni merasa bahwa penjelasannya mengenai materi <em>Pecahan Desimal</em> di kelas V SD sudah sangat runtut dan jelas. Namun, ketika ia membagikan kartu refleksi anonim (<em>exit ticket</em>) berisi pertanyaan <em>'Bagian mana yang masih membuatmu bingung hari ini?'</em>, ternyata 18 dari 28 siswa menulis bahwa mereka belum paham cara mengubah pecahan berpenyebut 8 menjadi desimal. Langkah profesional selanjutnya yang menunjukkan <strong>growth mindset</strong> guru adalah...",
            ans: "Mengapresiasi kejujuran siswa, merefleksikan asumsi mengajarnya, dan membuka pertemuan berikutnya dengan mengulas strategi pembagian bersusun serta pecahan ekuivalen.",
            opts: cleanAndValidateOptions([
                { text: "Mengapresiasi kejujuran siswa, merefleksikan asumsi mengajarnya, dan membuka pertemuan berikutnya dengan mengulas strategi pembagian bersusun serta pecahan ekuivalen.", score: 1 },
                { text: "Menyalahkan siswa karena kurang memperhatikan penjelasan guru di papan tulis dan tidak mencatat rumus dengan lengkap.", score: 0 },
                { text: "Mengabaikan kartu refleksi tersebut dan tetap melanjutkan ke materi penjumlahan desimal sesuai jadwal program semester.", score: 0 },
                { text: "Memberikan pekerjaan rumah sebanyak 30 soal pecahan desimal agar siswa terpaksa belajar mandiri di rumah bersama orang tua.", score: 0 },
                { text: "Menghentikan penggunaan kartu refleksi anonim di pertemuan mendatang karena hasilnya justru membuat guru merasa kurang percaya diri.", score: 0 }
            ]),
            exp: "Guru reflektif dengan <strong>pola pikir bertumbuh (growth mindset)</strong> memanfaatkan suara siswa (<em>student voice</em>) sebagai data diagnostik untuk memvalidasi efektivitas pengajarannya dan segera melakukan penyesuaian instruksional (<em>responsive teaching</em>).",
            cat: "Pedagogik - Refleksi Profesi & PTK"
        },
        {
            type: "BINARY",
            q: "<strong>PENGEMBANGAN KEPROFESIAN BERKELANJUTAN (KOMUNITAS BELAJAR / LESSON STUDY):</strong><br>Dalam forum Komunitas Belajar (Kombel) tingkat gugus sekolah dasar, lima orang guru kelas IV berkolaborasi melalui kegiatan <strong>Lesson Study</strong> dengan siklus <em>Plan – Do – See</em>. Pada tahap <strong>See (Refleksi Pasca-Pembelajaran)</strong>, fokus utama diskusi para guru pengamat seharusnya diarahkan pada...",
            ans: "Bagaimana respons, proses berpikir, dan kendala belajar yang dialami siswa selama mengikuti desain pembelajaran yang telah dirancang bersama.",
            opts: cleanAndValidateOptions([
                { text: "Bagaimana respons, proses berpikir, dan kendala belajar yang dialami siswa selama mengikuti desain pembelajaran yang telah dirancang bersama.", score: 1 },
                { text: "Mengkritik kekurangan gaya berbicara, cara berpakaian, dan ketegasan guru model saat berdiri di depan kelas.", score: 0 },
                { text: "Membandingkan peringkat nilai akhir siswa antar-sekolah untuk menentukan guru mana yang paling berprestasi di gugus tersebut.", score: 0 },
                { text: "Memeriksa kelengkapan tanda tangan kepala sekolah dan stempel administrasi pada modul ajar yang digunakan guru model.", score: 0 },
                { text: "Menyalahkan siswa yang lamban belajar sebagai penyebab tidak tercapainya alokasi waktu pada kegiatan penutup.", score: 0 }
            ]),
            exp: "Prinsip utama refleksi (<em>See</em>) dalam <strong>Lesson Study</strong> bukanlah menghakimi pribadi guru model, melainkan <em>belajar dari aktivitas belajar siswa</em> (kapan siswa mulai bingung, bagian mana yang memicu diskusi bermakna, dan bagaimana desain ajar disempurnakan).",
            cat: "Pedagogik - Refleksi Profesi & PTK"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS REFLECTION-IN-ACTION (DONALD SCHÖN):</strong><br>Di tengah pelajaran PJOK materi senam lantai di aula sekolah, Pak Gilang melihat cuaca mendung gelap dan suara petir keras membuat siswa kelas I SD ketakutan dan kehilangan konsentrasi untuk melakukan gerakan keseimbangan. Seketika itu juga (saat mengajar berlangsung), Pak Gilang mengubah rencana aktivitas menjadi permainan lingkaran irama sambil bernyanyi di tengah aula untuk menenangkan emosi siswa. Kemampuan reflektif yang ditunjukkan Pak Gilang disebut...",
            ans: "Reflection-in-Action (refleksi spontan saat tindakan berlangsung untuk merespons situasi dinamis di kelas).",
            opts: cleanAndValidateOptions([
                { text: "Reflection-in-Action (refleksi spontan saat tindakan berlangsung untuk merespons situasi dinamis di kelas).", score: 1 },
                { text: "Reflection-on-Action (refleksi retrospektif yang dilakukan setelah jam pulang sekolah melalui jurnal tertulis).", score: 0 },
                { text: "Reflection-for-Action (perencanaan jangka panjang sebelum semester baru dimulai berdasarkan evaluasi tahun lalu).", score: 0 },
                { text: "Supervisi Akademik Klinis (observasi terstruktur oleh kepala sekolah terhadap kesesuaian RPP dan praktik).", score: 0 },
                { text: "Evaluasi Sumatif Program (penilaian akhir tahun terhadap ketercapaian kompetensi dasar PJOK).", score: 0 }
            ]),
            exp: "Menurut <strong>Donald Schön</strong>, <em>Reflection-in-Action</em> adalah kemampuan profesional guru untuk 'berpikir sambil bertindak' (<em>thinking on one's feet</em>), membaca perubahan kondisi emosional/kognitif siswa secara <em>real-time</em>, dan memodifikasi strategi mengajar saat itu juga.",
            cat: "Pedagogik - Refleksi Profesi & PTK"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENGELOLAAN KELAS (DISIPLIN POSITIF VS PENGHARGAAN/HUKUMAN):</strong><br>Ketika siswa kelas IV SD berhasil menjaga ketertiban kelas selama kerja kelompok, Bu Melati memberikan apresiasi verbal. Manakah kalimat apresiasi yang paling selaras dengan prinsip <strong>Disiplin Positif</strong> (berfokus pada proses dan nilai kebajikan, bukan pujian kosong)?",
            ans: "'Ibu melihat kalian saling bergantian berbicara dengan suara pelan dan mendengarkan pendapat teman tanpa memotong. Sikap saling menghargai seperti itu membuat diskusi kelompok berjalan sangat efektif!'",
            opts: cleanAndValidateOptions([
                { text: "'Ibu melihat kalian saling bergantian berbicara dengan suara pelan dan mendengarkan pendapat teman tanpa memotong. Sikap saling menghargai seperti itu membuat diskusi kelompok berjalan sangat efektif!'", score: 1 },
                { text: "'Kelompok 2 memang kelompok paling pintar dan paling penurut di kelas ini! Kelompok lain harus malu dan mencontoh kelompok 2!'", score: 0 },
                { text: "'Bagus sekali anak-anak! Karena hari ini kalian duduk manis tidak berisik, Ibu akan memberi tambahan nilai 10 untuk semua anggota kelompok.'", score: 0 },
                { text: "'Ibu bangga sekali kalian mau menuruti perintah Ibu untuk diam sehingga Ibu tidak perlu berteriak marah hari ini.'", score: 0 },
                { text: "'Kalian hebat sekali! Siapa yang paling cepat selesai mencatat akan Ibu beri hadiah permen cokelat di akhir pelajaran.'", score: 0 }
            ]),
            exp: "Dalam <strong>Disiplin Positif</strong>, apresiasi harus bersifat <em>deskriptif</em> (menyebutkan perilaku spesifik yang dilakukan anak), <em>menghubungkan dengan nilai kebajikan</em> (saling menghargai), dan <em>tidak membanding-bandingkan</em> antarsiswa atau menjanjikan imbalan eksternal.",
            cat: "Pedagogik - Pengelolaan Kelas (Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS MANAJEMEN KELAS (KOUNIN - DANGLE & TRUNCATION):</strong><br>Saat mengajar Bahasa Indonesia kelas V SD tentang struktur teks eksplanasi, Pak Bima meminta siswa membaca teks di halaman 18. Baru 2 menit membaca, Pak Bima menyuruh mereka berhenti karena ingin memeriksa kerapian seragam pramuka. Setelah memeriksa seragam selama 8 menit, Pak Bima malah langsung menyuruh siswa mengerjakan soal di halaman 25 tanpa pernah kembali membahas teks di halaman 18. Perilaku pengelolaan kelas Pak Bima ini disebut...",
            ans: "Truncation (memutus suatu kegiatan belajar secara tiba-tiba dan meninggalkannya permanen tanpa penyelesaian).",
            opts: cleanAndValidateOptions([
                { text: "Truncation (memutus suatu kegiatan belajar secara tiba-tiba dan meninggalkannya permanen tanpa penyelesaian).", score: 1 },
                { text: "Dangle (meninggalkan suatu topik sementara untuk melakukan hal lain, lalu kembali lagi ke topik awal tersebut).", score: 0 },
                { text: "Withitness (kewaspadaan guru terhadap kesiapan atribut seragam siswa sebelum pembelajaran dimulai).", score: 0 },
                { text: "Group Alerting (upaya menarik kembali perhatian siswa yang mulai bosan membaca teks panjang).", score: 0 },
                { text: "Momentum (kecepatan alur perpindahan materi agar target kurikulum tercapai tepat waktu).", score: 0 }
            ]),
            exp: "Dalam istilah <strong>Jacob Kounin</strong>, jika guru menyela kegiatan lalu <em>kembali lagi</em> ke kegiatan itu disebut <strong>Dangle</strong>, sedangkan jika guru memutus kegiatan secara tiba-tiba dan <em>tidak pernah kembali lagi</em> menyelesaikannya disebut <strong>Truncation</strong>.",
            cat: "Pedagogik - Pengelolaan Kelas (Kounin)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS ASESMEN DIAGNOSTIK NON-KOGNITIF & KOGNITIF:</strong><br>Di awal tahun ajaran baru kelas I SD, banyak siswa baru pertama kali memasuki lingkungan sekolah formal tanpa melalui jenjang PAUD. Untuk merancang masa transisi PAUD-SD yang menyenangkan serta memetakan kemampuan fondasi anak (kematangan emosi, motorik halus, dan kesadaran fonemik), teknik asesmen awal yang paling tepat digunakan Bu Diah adalah...",
            ans: "Observasi terstruktur melalui aktivitas bermain edukatif dan percakapan ringan selama dua minggu pertama tanpa menggunakan tes tertulis berbatas waktu.",
            opts: cleanAndValidateOptions([
                { text: "Observasi terstruktur melalui aktivitas bermain edukatif dan percakapan ringan selama dua minggu pertama tanpa menggunakan tes tertulis berbatas waktu.", score: 1 },
                { text: "Tes seleksi membaca, menulis, dan berhitung (calistung) tertulis di hari pertama masuk sekolah untuk mengelompokkan kelas unggulan.", score: 0 },
                { text: "Wawancara formal satu per satu di ruang kepala sekolah dengan lembar soal pilihan ganda bergambar sebanyak 30 nomor.", score: 0 },
                { text: "Penilaian ulangan harian pertama pada akhir minggu pertama dengan menetapkan batas nilai ketuntasan minimal sebesar 75.", score: 0 },
                { text: "Pemberian tugas pekerjaan rumah menulis alfabet A sampai Z sebanyak 5 halaman untuk dinilai kerapian tulisannya.", score: 0 }
            ]),
            exp: "Sesuai kebijakan <strong>Transisi PAUD ke SD yang Menyenangkan</strong>, dilarang melakukan tes calistung pada penerimaan/awal kelas I SD. Asesmen awal dilakukan secara autentik melalui observasi kegiatan bermain dalam 2 minggu pertama untuk memetakan 6 kemampuan fondasi anak.",
            cat: "Pedagogik - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENYUSUNAN KRITERIA KETERCAPAIAN TUJUAN PEMBELAJARAN (KKTP):</strong><br>Dalam Kurikulum Merdeka, Bu Astrid ingin menentukan ketercapaian tujuan pembelajaran <em>'Peserta didik mampu menyajikan hasil pengamatan siklus hidup kupu-kupu dalam bentuk bagan alur'</em> di kelas III SD. Pendekatan penentuan <strong>KKTP</strong> yang paling komprehensif dan bermakna dibandingkan sekadar menetapkan angka tunggal (misalnya KKM 75) adalah...",
            ans: "Menggunakan interval nilai yang diturunkan dari rubrik deskripsi kriteria (Perlu Bimbingan, Cukup, Baik, Sangat Baik) dengan ketuntasan minimal pada kategori 'Baik'.",
            opts: cleanAndValidateOptions([
                { text: "Menggunakan interval nilai yang diturunkan dari rubrik deskripsi kriteria (Perlu Bimbingan, Cukup, Baik, Sangat Baik) dengan ketuntasan minimal pada kategori 'Baik'.", score: 1 },
                { text: "Menetapkan angka mutlak 75 untuk semua mata pelajaran sehingga siswa yang memperoleh nilai 74 wajib mengulang seluruh bab.", score: 0 },
                { text: "Menggunakan sistem peringkat 1 sampai 30 berdasarkan nilai tertinggi di kelas sebagai standar ketuntasan belajar.", score: 0 },
                { text: "Menghilangkan seluruh bentuk kriteria penilaian agar tidak membebani mental siswa sekolah dasar dengan standar capaian.", score: 0 },
                { text: "Menyamakan standar ketuntasan siswa kelas III dengan indikator capaian siswa kelas VI pada materi ekologi.", score: 0 }
            ]),
            exp: "Dalam Kurikulum Merdeka, <strong>KKTP</strong> tidak lagi berupa angka KKM tunggal yang kaku, melainkan dapat dirumuskan melalui deskripsi kriteria, rubrik, atau interval nilai yang terhubung langsung dengan deskripsi kualitas capaian (misalnya tuntas jika mencapai minimal level 'Cakap/Baik').",
            cat: "Pedagogik - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS ANALISIS BUTIR SOAL (PROPORSI TINGKAT KESUKARAN TES SUMATIF):</strong><br>Pak Wawan menyusun perangkat soal Ujian Akhir Semester (UAS) kelas VI SD berjumlah 40 butir soal pilihan ganda untuk mengukur ketercapaian kompetensi secara proporsional. Berdasarkan prinsip evaluasi pendidikan, komposisi tingkat kesukaran butir soal yang paling ideal dalam satu perangkat tes sumatif adalah...",
            ans: "Komposisi proporsional: 25% soal kategori mudah (10 soal), 50% soal kategori sedang (20 soal), dan 25% soal kategori sukar (10 soal).",
            opts: cleanAndValidateOptions([
                { text: "Komposisi proporsional: 25% soal kategori mudah (10 soal), 50% soal kategori sedang (20 soal), dan 25% soal kategori sukar (10 soal).", score: 1 },
                { text: "Seluruh 40 soal (100%) dibuat pada kategori sukar (HOTS) agar hanya siswa yang benar-benar cerdas yang dapat lulus sekolah dasar.", score: 0 },
                { text: "Komposisi 80% soal kategori mudah dan 20% kategori sedang agar tingkat kelulusan sekolah mencapai 100% tanpa remedial.", score: 0 },
                { text: "Komposisi 50% soal kategori sangat mudah dan 50% kategori sangat sukar tanpa soal sedang agar kesenjangan nilai terlihat jelas.", score: 0 },
                { text: "Tidak perlu mempertimbangkan tingkat kesukaran butir soal asalkan seluruh soal diambil langsung dari buku teks pelajaran.", score: 0 }
            ]),
            exp: "Perangkat tes sumatif yang baik mengikuti kurva distribusi kemampuan siswa secara proporsional, yaitu perbandingan standar <strong>25% mudah : 50% sedang : 25% sukar</strong> (atau 30% : 50% : 20%), sehingga mampu memetakan seluruh spektrum kemampuan peserta didik secara adil.",
            cat: "Pedagogik - Analisis Butir Soal"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS VALIDITAS KONSTRUK (CONSTRUCT VALIDITY):</strong><br>Dalam pembelajaran Matematika kelas IV SD, tujuan pembelajarannya adalah mengukur <em>kemampuan pemecahan masalah operasi hitung campuran</em>. Namun, guru menyusun soal cerita menggunakan kalimat majemuk bertingkat yang sangat rumit dengan istilah sastra kuno sehingga siswa yang sebenarnya mahir berhitung gagal menjawab karena tidak memahami kosakata bacaannya. Ancaman terhadap validitas instrumen yang terjadi dalam kasus ini adalah...",
            ans: "Construct-Irrelevant Variance (varians yang tidak relevan dengan konstruk yang diukur), karena kemampuan membaca tingkat lanjut mengontaminasi pengukuran kemampuan matematika.",
            opts: cleanAndValidateOptions([
                { text: "Construct-Irrelevant Variance (varians yang tidak relevan dengan konstruk yang diukur), karena kemampuan membaca tingkat lanjut mengontaminasi pengukuran kemampuan matematika.", score: 1 },
                { text: "Reliabilitas Belah Dua (Split-Half Reliability) yang rendah akibat jumlah soal cerita yang ganjil.", score: 0 },
                { text: "Validitas Konkuren (Concurrent Validity) yang tinggi karena soal tersebut sekaligus mengukur kompetensi Bahasa Indonesia.", score: 0 },
                { text: "Efek Halo (Halo Effect) dari guru yang memberikan skor lebih tinggi kepada siswa yang gemar membaca buku sastra.", score: 0 },
                { text: "Validitas Muka (Face Validity) yang sempurna karena tampilan soal cerita terlihat menantang dan berbobot ilmiah.", score: 0 }
            ]),
            exp: "<strong>Validitas Konstruk</strong> terganggu ketika faktor di luar kompetensi yang hendak diukur (<em>construct-irrelevant variance</em>, seperti bahasa yang terlalu rumit bagi usia anak SD) ikut menentukan skor siswa, sehingga skor tes tidak lagi murni mencerminkan kemampuan matematikanya.",
            cat: "Pedagogik - Validitas & Reliabilitas"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENGOLAHAN NILAI RAPOR (KUANTITATIF & KUALITATIF):</strong><br>Pada akhir semester, Bu Ratih memiliki 4 nilai sumatif lingkup materi dan 1 nilai sumatif akhir semester (SAS) untuk mata pelajaran Pendidikan Pancasila kelas V SD. Seorang siswa, Rafi, memperoleh nilai sangat tinggi (92) pada materi hak dan kewajiban di rumah, namun memperoleh nilai rendah (58) pada materi musyawarah mufakat. Bagaimana cara pelaporan nilai rapor yang paling informatif dan sesuai prinsip asesmen?",
            ans: "Menghitung nilai akhir kuantitatif berdasarkan pembobotan yang disepakati, disertai deskripsi kualitatif spesifik yang menjelaskan kompetensi tertinggi yang dikuasai (hak & kewajiban) serta kompetensi yang masih perlu pendampingan (musyawarah).",
            opts: cleanAndValidateOptions([
                { text: "Menghitung nilai akhir kuantitatif berdasarkan pembobotan yang disepakati, disertai deskripsi kualitatif spesifik yang menjelaskan kompetensi tertinggi yang dikuasai (hak & kewajiban) serta kompetensi yang masih perlu pendampingan (musyawarah).", score: 1 },
                { text: "Hanya mencantumkan nilai rata-rata angka tunggal di rapor tanpa deskripsi kualitatif agar orang tua tidak bingung membaca laporan yang panjang.", score: 0 },
                { text: "Menggabungkan nilai harian tugas piket kebersihan kelas dengan nilai ujian tulis Pendidikan Pancasila menjadi satu skor rata-rata.", score: 0 },
                { text: "Menuliskan deskripsi umum seperti 'Rafi anak yang baik, rajin, dan sopan di kelas' pada kolom capaian kompetensi Pendidikan Pancasila.", score: 0 },
                { text: "Mengambil nilai tertinggi saja (92) sebagai nilai rapor akhir agar motivasi belajar Rafi tetap terjaga pada semester berikutnya.", score: 0 }
            ]),
            exp: "Pelaporan hasil belajar menggabungkan data kuantitatif (diolah khusus dari <strong>asesmen sumatif</strong>, bukan formatif) dengan <strong>deskripsi kualitatif</strong> yang spesifik merujuk pada tujuan pembelajaran tertinggi dan terendah yang dicapai murid, sehingga memberikan informasi diagnostik yang jelas bagi orang tua dan guru kelas berikutnya.",
            cat: "Pedagogik - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS DISIPLIN POSITIF (KEBUTUHAN AKAN KEBEBASAN / FREEDOM):</strong><br>Dalam kegiatan literasi membaca 15 menit setiap pagi di kelas IV SD, Dani selalu menolak membaca buku cerita yang dibagikan guru dan memilih melamun atau mengganggu teman. Setelah diajak berdialog, Dani mengatakan ia tidak suka cerita fiksi hewan dan lebih tertarik pada buku ensiklopedia tentang luar angkasa dan dinosaurus. Solusi berbasis <strong>Disiplin Positif</strong> yang paling tepat dilakukan guru adalah...",
            ans: "Menyediakan sudut baca dengan beragam genre buku dan memberi Dani kebebasan memilih bacaan sesuai minatnya selama tetap mematuhi keyakinan kelas untuk membaca dengan tenang.",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan sudut baca dengan beragam genre buku dan memberi Dani kebebasan memilih bacaan sesuai minatnya selama tetap mematuhi keyakinan kelas untuk membaca dengan tenang.", score: 1 },
                { text: "Memaksa Dani tetap membaca buku cerita hewan yang sama dengan teman-temannya agar melatih kepatuhan terhadap instruksi guru.", score: 0 },
                { text: "Menghukum Dani merangkum 3 halaman buku cerita hewan tersebut saat jam istirahat sebagai konsekuensi atas sikap membangkangnya.", score: 0 },
                { text: "Mengizinkan Dani tidak mengikuti kegiatan literasi pagi dan membiarkannya menggambar bebas di meja selama teman-temannya membaca.", score: 0 },
                { text: "Memanggil orang tua Dani ke sekolah untuk melaporkan bahwa anaknya memiliki perilaku menentang aturan literasi kelas.", score: 0 }
            ]),
            exp: "Memenuhi kebutuhan dasar <strong>Kebebasan (Freedom/Autonomy)</strong> dalam batasan yang jelas (<em>bounded choice</em>)—yaitu bebas memilih genre buku namun tetap berkomitmen membaca tenang—menumbuhkan rasa memiliki dan kepatuhan sukarela tanpa merusak tujuan kegiatan literasi.",
            cat: "Pedagogik - Pengelolaan Kelas (Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS REFLEKSI PROFESI (BIAS KOGNITIF GURU DALAM PENILAIAN):</strong><br>Saat mengoreksi lembar jawaban tes uraian IPAS kelas VI SD, Pak Rudi secara tidak sadar cenderung memberikan skor lebih tinggi kepada siswa yang memiliki tulisan tangan rapi dan dikenal aktif di kepengurusan pramuka, meskipun isi argumen ilmiahnya kurang tepat dibandingkan siswa pendiam yang tulisannya kurang rapi. Fenomena bias evaluasi yang dialami Pak Rudi beserta cara mengatasinya adalah...",
            ans: "Halo Effect (bias kesan umum terhadap siswa), yang dapat diatasi dengan mengoreksi lembar jawaban secara anonim (menutup nama siswa) dan berpedoman ketat pada rubrik penskoran.",
            opts: cleanAndValidateOptions([
                { text: "Halo Effect (bias kesan umum terhadap siswa), yang dapat diatasi dengan mengoreksi lembar jawaban secara anonim (menutup nama siswa) dan berpedoman ketat pada rubrik penskoran.", score: 1 },
                { text: "Central Tendency Error (kecenderungan memberi nilai tengah), yang diatasi dengan memaksa distribusi skor mengikuti kurva normal.", score: 0 },
                { text: "Hawthorne Effect (perubahan perilaku subjek karena diamati), yang diatasi dengan memasang kamera pengawas di ruang ujian.", score: 0 },
                { text: "Pygmalion Effect (ekspektasi tinggi guru yang meningkatkan prestasi), yang diatasi dengan menurunkan standar kesulitan soal.", score: 0 },
                { text: "Recency Effect (bias ingatan kejadian terbaru), yang diatasi dengan mengoreksi soal dari nomor terakhir menuju nomor pertama.", score: 0 }
            ]),
            exp: "<strong>Halo Effect</strong> adalah bias kognitif ketika kesan positif pada satu aspek (kerapian tulisan, keaktifan ekstrakurikuler) memengaruhi penilaian guru pada aspek lain yang tidak relevan. Teknik <em>blind grading</em> (menutup nama siswa) dan mengoreksi per nomor soal secara konsisten dengan rubrik sangat efektif menghilangkan bias ini.",
            cat: "Pedagogik - Refleksi Profesi & PTK"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENGUMPULAN DATA PTK (TRIANGULASI):</strong><br>Dalam Penelitian Tindakan Kelas (PTK) untuk meningkatkan keterampilan berpikir kritis siswa kelas V SD melalui model <em>Inquiry Learning</em>, Bu Hani tidak hanya mengandalkan skor tes tertulis di akhir siklus, tetapi juga mengumpulkan catatan lapangan observer, transkrip rekaman diskusi kelompok siswa, dan hasil wawancara singkat dengan perwakilan siswa. Praktik pengumpulan data yang dilakukan Bu Hani menerapkan prinsip...",
            ans: "Triangulasi Metode/Teknik pengumpulan data untuk menjamin kredibilitas dan keabsahan temuan perubahan perilaku belajar siswa.",
            opts: cleanAndValidateOptions([
                { text: "Triangulasi Metode/Teknik pengumpulan data untuk menjamin kredibilitas dan keabsahan temuan perubahan perilaku belajar siswa.", score: 1 },
                { text: "Uji Normalitas dan Homogenitas Varians untuk memenuhi syarat analisis statistik parametrik inferensial.", score: 0 },
                { text: "Generalisasi Eksternal Populasi agar hasil PTK di kelas V dapat langsung diberlakukan secara nasional.", score: 0 },
                { text: "Randomisasi Sampel Kontrol untuk membandingkan kelas eksperimen dengan kelas pembanding tanpa perlakuan.", score: 0 },
                { text: "Reduksi Variabel Bebas agar penelitian hanya berfokus pada peningkatan angka hasil belajar kognitif semata.", score: 0 }
            ]),
            exp: "Dalam <strong>PTK</strong>, keabsahan data diuji melalui <strong>triangulasi</strong> (triangulasi teknik, sumber, atau waktu)—yakni memadukan data kuantitatif (skor tes) dengan data kualitatif (observasi, wawancara, dokumentasi) sehingga gambaran peningkatan proses dan hasil belajar menjadi utuh dan terpercaya.",
            cat: "Pedagogik - Refleksi Profesi & PTK"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS MANAJEMEN KELAS (KOUNIN - DESIST TECHNIQUES):</strong><br>Saat pembelajaran Seni Rupa di kelas III SD, dua siswa di baris tengah mulai saling melempar penghapus kecil. Pak Arman ingin menerapkan teknik penghentian perilaku menyimpang (<em>desist technique</em>) yang memenuhi kriteria <strong>Clarity (kejelasan)</strong> dan <strong>Firmness (ketegasan tanpa kemarahan)</strong> menurut Jacob Kounin. Kalimat paling tepat yang harus diucapkan Pak Arman adalah...",
            ans: "'Bima dan Gilang, letakkan penghapus di atas meja sekarang dan lanjutkan mewarnai pola batik kalian.'",
            opts: cleanAndValidateOptions([
                { text: "'Bima dan Gilang, letakkan penghapus di atas meja sekarang dan lanjutkan mewarnai pola batik kalian.'", score: 1 },
                { text: "'Heh, anak-anak yang di baris tengah itu jangan ribut terus! Apa kalian tidak bisa tertib sebentar saja?'", score: 0 },
                { text: "'Bapak hitung sampai tiga, kalau penghapus itu masih terbang, seluruh kelas tidak boleh istirahat hari ini!'", score: 0 },
                { text: "'Mengapa kalian berdua selalu saja mengganggu teman saat Bapak sedang menjelaskan di depan papan tulis?'", score: 0 },
                { text: "'Ayo anak-anak, tolong ya jangan melempar-lempar penghapus, nanti kalau kena mata temannya bagaimana?'", score: 0 }
            ]),
            exp: "Menurut <strong>Jacob Kounin</strong>, teguran yang efektif memiliki <em>clarity</em> (menyebutkan nama pelaku spesifik, perilaku yang harus dihentikan, dan perilaku pengganti yang diharapkan) serta <em>firmness</em> (nada tegas, tenang, tanpa kemarahan emosional atau ancaman kolektif yang tidak adil).",
            cat: "Pedagogik - Pengelolaan Kelas (Kounin)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS DISIPLIN POSITIF (PEMULIHAN HUBUNGAN / RESTORATIVE CIRCLE):</strong><br>Terjadi ketegangan dan saling mengejek antarkelompok laki-laki dan perempuan di kelas VI SD yang membuat suasana kelas tidak nyaman selama beberapa hari. Alih-alih mencari siapa yang paling bersalah untuk dihukum, Bu Ratna mengajak seluruh siswa duduk melingkar menggunakan <em>talking piece</em> (benda penanda giliran bicara) di mana setiap anak diberi kesempatan menyampaikan perasaan mereka menggunakan kalimat-aku (<em>I-statements</em>) dan merumuskan kesepakatan damai bersama. Praktik yang dijalankan Bu Ratna adalah...",
            ans: "Lingkaran Restoratif (Restorative Circle) untuk membangun empati kolektif, mendengarkan aktif, dan memulihkan relasi sosial kelas.",
            opts: cleanAndValidateOptions([
                { text: "Lingkaran Restoratif (Restorative Circle) untuk membangun empati kolektif, mendengarkan aktif, dan memulihkan relasi sosial kelas.", score: 1 },
                { text: "Sidang Pengadilan Kelas untuk mengadili pelaku utama dan menjatuhkan sanksi sosial berdasarkan suara terbanyak.", score: 0 },
                { text: "Segregasi Tempat Duduk Permanen dengan memisahkan barisan siswa laki-laki dan perempuan hingga kelulusan.", score: 0 },
                { text: "Terapi Kelompok Klinis untuk mendiagnosis gangguan perilaku agresif pada siswa pra-remaja kelas VI SD.", score: 0 },
                { text: "Debat Terbuka Kompetitif untuk membuktikan argumen kelompok mana yang paling benar secara logika.", score: 0 }
            ]),
            exp: "<strong>Lingkaran Restoratif (Restorative Circle)</strong> adalah praktik kunci dalam Disiplin Positif dan pendekatan restoratif di sekolah untuk menyelesaikan konflik kelompok secara damai, setara, penuh empati, dan memperkuat rasa komunitas kelas.",
            cat: "Pedagogik - Pengelolaan Kelas (Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS DISSEMINASI DAN PUBLIKASI HASIL PTK:</strong><br>Pak Hendro telah menyelesaikan Penelitian Tindakan Kelas (PTK) selama dua siklus yang berhasil meningkatkan literasi membaca pemahaman siswa kelas IV SD melalui strategi <em>Reciprocal Teaching</em>. Agar hasil refleksi dan inovasi pembelajarannya memberikan dampak luas bagi pengembangan profesi guru, langkah diseminasi yang paling tepat dilakukan Pak Hendro adalah...",
            ans: "Mempresentasikan laporan PTK dalam forum seminar/KKG gugus sekolah dan menyusunnya menjadi artikel ilmiah untuk diterbitkan di jurnal pendidikan.",
            opts: cleanAndValidateOptions([
                { text: "Mempresentasikan laporan PTK dalam forum seminar/KKG gugus sekolah dan menyusunnya menjadi artikel ilmiah untuk diterbitkan di jurnal pendidikan.", score: 1 },
                { text: "Menyimpan dokumen laporan PTK di lemari arsip pribadi dan hanya mengeluarkannya saat pemeriksaan berkas kenaikan pangkat.", score: 0 },
                { text: "Mewajibkan seluruh guru di sekolahnya untuk langsung mengganti metode mengajar mereka dengan metode yang sama persis tanpa adaptasi.", score: 0 },
                { text: "Mengubah judul laporan PTK menjadi buku teks pelajaran nasional lalu menjualnya secara komersial kepada orang tua siswa.", score: 0 },
                { text: "Menghapus bagian kendala dan kegagalan pada Siklus I sebelum dipresentasikan agar penelitian terlihat sempurna tanpa celah.", score: 0 }
            ]),
            exp: "Tahap akhir dari siklus pengembangan profesi melalui PTK adalah <strong>diseminasi dan publikasi</strong> (melalui KKG/Kombel, seminar pendidikan, atau jurnal ilmiah) secara jujur dan transparan agar menjadi bahan belajar bersama bagi rekan sejawat.",
            cat: "Pedagogik - Refleksi Profesi & PTK"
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