function LoadSoalC(){

    const soalPKhususA = [
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI PIAGET):</strong><br>Bu Ratna, seorang guru Fisika SMA kelas XI, ingin membelajarkan konsep hukum kekekalan momentum sudut pada gerak rotasi. Sebagian besar siswa masih mengalami kesulitan membayangkan hubungan antara momen inersia (\\( I = \\sum m_i r_i^2 \\)) dan kecepatan sudut (\\( \\omega \\)) secara abstrak. Berdasarkan tahap perkembangan kognitif <strong>Jean Piaget</strong>, siswa SMA umumnya berada pada tahap operasional formal, namun sering membutuhkan jembatan transisi untuk konsep kompleks. Tindakan pedagogis yang paling tepat dilakukan Bu Ratna adalah...",
            ans: "Mengawali pembelajaran dengan demonstrasi kursi putar dan barbel (pengalaman konkret-visual) sebelum menurunkan persamaan matematis abstrak \\( L = I\\omega \\).",
            opts: cleanAndValidateOptions([
                { text: "Mengawali pembelajaran dengan demonstrasi kursi putar dan barbel (pengalaman konkret-visual) sebelum menurunkan persamaan matematis abstrak \\( L = I\\omega \\).", score: 1 },
                { text: "Langsung memberikan latihan soal hitungan turunan kalkulus diferensial agar siswa terbiasa berpikir hipotetis-deduktif sejak awal.", score: 0 },
                { text: "Meminta siswa menghafalkan seluruh rumus momen inersia berbagai benda tegar sebelum masuk ke diskusi konsep.", score: 0 },
                { text: "Menunda materi momentum sudut hingga semester akhir karena otak remaja belum siap memproses variabel abstrak.", score: 0 },
                { text: "Memberikan ceramah penuh selama dua jam pelajaran mengenai sejarah penemuan mekanika klasik oleh Euler.", score: 0 }
            ]),
            exp: "Menurut <strong>Jean Piaget</strong>, peserta didik usia SMA (15–18 tahun) berada pada tahap <strong>Operasional Formal</strong> (mampu berpikir abstrak dan hipotetis-deduktif). Namun, dalam fisika teoretis, memulai dengan fenomena konkret-visual berfungsi membantu skema kognitif siswa beradaptasi sebelum melakukan abstraksi matematis.",
            cat: "Pedagogik - Teori Belajar (Piaget)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI VYGOTSKY - ZPD & SCAFFOLDING):</strong><br>Dalam pembelajaran Matematika Peminatan kelas XII materi integral parsial \\( \\int u \\, dv = uv - \\int v \\, du \\), Pak Dimas mendapati bahwa 60% siswa mampu mengerjakan soal dasar, tetapi selalu gagal saat menghadapi fungsi transenden gabungan seperti \\( \\int x^2 e^{3x} \\, dx \\). Jika Pak Dimas menerapkan prinsip <em>Zone of Proximal Development</em> (ZPD) dan <em>scaffolding</em> dari <strong>Lev Vygotsky</strong>, strategi pembelajaran yang paling efektif adalah...",
            ans: "Membentuk kelompok heterogen dengan tutor sebaya dan menyediakan lembar panduan bertahap (metode tabular LIATE) yang perlahan dikurangi bantuannya.",
            opts: cleanAndValidateOptions([
                { text: "Membentuk kelompok heterogen dengan tutor sebaya dan menyediakan lembar panduan bertahap (metode tabular LIATE) yang perlahan dikurangi bantuannya.", score: 1 },
                { text: "Membiarkan setiap siswa menemukan sendiri pola integral berulang tanpa petunjuk apapun agar kemandirian kognitif terbentuk.", score: 0 },
                { text: "Mengelompokkan siswa berkemampuan rendah dalam satu meja khusus dan memberikan soal-soal yang jauh di bawah standar kurikulum.", score: 0 },
                { text: "Mengerjakan seluruh contoh soal di papan tulis dari awal hingga akhir sementara siswa menyalin catatan dengan rapi.", score: 0 },
                { text: "Memberikan hukuman pengurangan nilai bagi siswa yang bertanya kepada temannya saat sesi latihan berlangsung.", score: 0 }
            ]),
            exp: "Konsep <strong>ZPD</strong> Vygotsky menekankan jarak antara kemampuan aktual siswa saat bekerja sendiri dan kemampuan potensialnya di bawah bimbingan orang dewasa atau <em>More Knowledgeable Other</em> (tutor sebaya). <strong>Scaffolding</strong> dilakukan dengan memberi struktur bantuan bertahap (seperti aturan pemilihan \\( u \\) via LIATE) lalu melepaskannya saat siswa mulai mahir.",
            cat: "Pedagogik - Teori Belajar (Vygotsky)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI BRUNER - REPRESENTASI & DISCOVERY):</strong><br>Bu Sari mengajarkan konsep kesetimbangan kimia dinamis \\( \\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g) \\) di kelas XI SMA. Ia merancang tiga tahapan kegiatan belajar: pertama siswa memindahkan kelereng antardua wadah dengan kecepatan tetap (aktivitas fisik), kedua siswa mengamati grafik laju reaksi maju dan balik terhadap waktu, dan ketiga siswa merumuskan tetapan kesetimbangan \\( K_c \\). Rancangan Bu Sari menerapkan teori belajar <strong>Jerome Bruner</strong> pada aspek...",
            ans: "Tahapan representasi kognitif enaktif, ikonik, dan simbolik secara berurutan.",
            opts: cleanAndValidateOptions([
                { text: "Tahapan representasi kognitif enaktif, ikonik, dan simbolik secara berurutan.", score: 1 },
                { text: "Pengondisian operan melalui penguatan positif berjadwal tetap.", score: 0 },
                { text: "Pembelajaran bermakna melalui penggunaan <em>advance organizer</em> ekspositori.", score: 0 },
                { text: "Tahap perkembangan psikososial pencarian identitas versus kebingungan peran.", score: 0 },
                { text: "Hirarki kebutuhan aktualisasi diri dalam lingkungan belajar humanistik.", score: 0 }
            ]),
            exp: "<strong>Jerome Bruner</strong> mengemukakan tiga modus representasi pengetahuan: (1) <strong>Enaktif</strong> (manipulasi objek nyata/tindakan motorik, seperti memindahkan kelereng), (2) <strong>Ikonik</strong> (gambar, diagram, atau grafik laju), dan (3) <strong>Simbolik</strong> (notasi abstrak dan rumus kimia \\( K_c \\)).",
            cat: "Pedagogik - Teori Belajar (Bruner)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI AUSUBEL - ADVANCE ORGANIZER):</strong><br>Sebelum memulai bab baru tentang Stoikiometri Larutan pada mata pelajaran Kimia kelas XI, Pak Hendra menyajikan sebuah peta konsep induk (<em>concept map</em>) yang menghubungkan konsep mol, molaritas, persamaan reaksi setara, dan pereaksi pembatas yang telah dipelajari siswa pada semester sebelumnya. Praktik pembelajaran yang dilakukan Pak Hendra selaras dengan teori <strong>David Ausubel</strong> karena...",
            ans: "Berfungsi sebagai <em>advance organizer</em> untuk mengaitkan pengetahuan baru dengan struktur kognitif (subsumer) yang sudah dimiliki siswa.",
            opts: cleanAndValidateOptions([
                { text: "Berfungsi sebagai <em>advance organizer</em> untuk mengaitkan pengetahuan baru dengan struktur kognitif (subsumer) yang sudah dimiliki siswa.", score: 1 },
                { text: "Mendorong siswa melakukan <em>trial and error</em> murni tanpa panduan konseptual dari guru.", score: 0 },
                { text: "Mengubah perilaku siswa melalui pemberian stimulus eksternal dan respons otomatis.", score: 0 },
                { text: "Melatih refleksi pengalaman konkret menuju eksperimentasi aktif secara siklis.", score: 0 },
                { text: "Meningkatkan efikasi diri siswa melalui pengamatan terhadap model perilaku sosial.", score: 0 }
            ]),
            exp: "Menurut <strong>David Ausubel</strong>, faktor terpenting yang memengaruhi belajar adalah apa yang sudah diketahui siswa. Penggunaan <em><strong>advance organizer</strong></em> (peta konsep pengait) menjembatani informasi baru dengan konsep jangkar (<em>subsumer</em>) yang ada dalam memori siswa sehingga terjadi <em>meaningful learning</em> (belajar bermakna).",
            cat: "Pedagogik - Teori Belajar (Ausubel)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI SKINNER - OPERANT CONDITIONING):</strong><br>Di kelas X SMA, banyak siswa enggan berpartisipasi menjawab pertanyaan analisis pada mata pelajaran Ekonomi karena takut salah. Bu Maya kemudian menerapkan sistem 'Poin Kontribusi Analitis' yang langsung dicatat secara terbuka setiap kali siswa berani mengemukakan argumen logis (meskipun jawabannya belum sempurna), dan poin tersebut dapat ditukar dengan hak memilih topik proyek kelompok. Strategi Bu Maya mencerminkan prinsip <strong>B.F. Skinner</strong> berupa...",
            ans: "<em>Positive reinforcement</em> (penguatan positif) yang diberikan secara segera untuk meningkatkan frekuensi perilaku aktif siswa.",
            opts: cleanAndValidateOptions([
                { text: "<em>Positive reinforcement</em> (penguatan positif) yang diberikan secara segera untuk meningkatkan frekuensi perilaku aktif siswa.", score: 1 },
                { text: "<em>Negative punishment</em> (hukuman negatif) untuk menghilangkan rasa malu siswa di depan kelas.", score: 0 },
                { text: "<em>Classical conditioning</em> melalui pemasangan stimulus netral dengan refleks alami.", score: 0 },
                { text: "<em>Vicarious learning</em> dengan meniru perilaku tokoh ekonom terkenal di televisi.", score: 0 },
                { text: "<em>Cognitive disequilibrium</em> untuk memaksa asimilasi konsep ekonomi makro.", score: 0 }
            ]),
            exp: "Dalam teori <em>Operant Conditioning</em> <strong>B.F. Skinner</strong>, <strong>penguatan positif</strong> (<em>positive reinforcement</em>) adalah pemberian stimulus menyenangkan (poin/hak memilih topik) segera setelah perilaku yang diharapkan muncul (berani berargumen), sehingga probabilitas perilaku tersebut terulang di masa depan meningkat.",
            cat: "Pedagogik - Teori Belajar (Skinner)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI BANDURA - SOCIAL COGNITIVE):</strong><br>Pada mata pelajaran Bahasa Inggris tingkat lanjut kelas XII, siswa sering mengalami kecemasan tinggi saat diminta menyampaikan pidato persuasif (<em>public speaking</em>). Pak Reza tidak langsung menyuruh siswa maju satu per satu, melainkan menayangkan video alumni sekolah mereka yang dulunya pemalu namun berhasil berpidato di forum debat nasional, lalu membedah teknik pernapasan dan struktur argumennya sebelum praktik terbimbing. Pendekatan Pak Reza mengaplikasikan teori <strong>Albert Bandura</strong> dalam hal...",
            ans: "<em>Observational learning</em> (pemodelan sosial) dan peningkatan <em>self-efficacy</em> melalui figur model yang relevan dengan karakteristik siswa.",
            opts: cleanAndValidateOptions([
                { text: "<em>Observational learning</em> (pemodelan sosial) dan peningkatan <em>self-efficacy</em> melalui figur model yang relevan dengan karakteristik siswa.", score: 1 },
                { text: "Pembentukan refleks terkondisi akibat asosiasi berulang antara podium dan tepuk tangan.", score: 0 },
                { text: "Diferensiasi progresif dari konsep linguistik paling umum menuju tata bahasa spesifik.", score: 0 },
                { text: "Penanganan krisis psikososial <em>generativity versus stagnation</em> pada remaja akhir.", score: 0 },
                { text: "Penguatan jadwal rasio variabel untuk mempertahankan durasi berbicara siswa.", score: 0 }
            ]),
            exp: "<strong>Albert Bandura</strong> menekankan bahwa manusia belajar melalui pengamatan terhadap model (<em>observational learning</em>) dan bahwa keyakinan akan kemampuan diri (<em><strong>self-efficacy</strong></em>) meningkat pesat ketika individu melihat orang lain yang mirip dengannya (<em>coping model</em>, seperti alumni sekolah sendiri) berhasil mengatasi hambatan serupa.",
            cat: "Pedagogik - Teori Belajar (Bandura)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI MASLOW - HIERARKI KEBUTUHAN):</strong><br>Seorang guru BK dan wali kelas XI SMA menemukan bahwa Riko, siswa yang biasanya berprestasi di bidang Geografi, tiba-tiba sering melamun, nilai kuisnya anjlok drastis, dan tampak lesu selama dua minggu terakhir. Setelah diajak berdialog secara empatik, diketahui orang tua Riko baru saja mengalami pemutusan hubungan kerja sehingga Riko sering berangkat sekolah tanpa sarapan dan cemas akan kelangsungan sekolahnya. Berdasarkan piramida kebutuhan <strong>Abraham Maslow</strong>, langkah prioritas pertama yang harus diupayakan pihak sekolah adalah...",
            ans: "Membantu pemenuhan kebutuhan fisiologis (program makan siang sekolah) dan rasa aman (informasi beasiswa/keringanan biaya) sebelum menuntut target akademik tinggi.",
            opts: cleanAndValidateOptions([
                { text: "Membantu pemenuhan kebutuhan fisiologis (program makan siang sekolah) dan rasa aman (informasi beasiswa/keringanan biaya) sebelum menuntut target akademik tinggi.", score: 1 },
                { text: "Langsung mendaftarkan Riko ke olimpiade sains tingkat provinsi untuk memacu kebutuhan aktualisasi dirinya.", score: 0 },
                { text: "Memberikan kelas tambahan sepulang sekolah agar Riko mengejar ketertinggalan nilai kognitifnya secara intensif.", score: 0 },
                { text: "Memberikan piagam penghargaan siswa teladan di depan upacara agar kebutuhan harga dirinya terpenuhi.", score: 0 },
                { text: "Meminta Riko mengabaikan masalah keluarga demi menjaga profesionalitas sebagai pelajar SMA.", score: 0 }
            ]),
            exp: "Menurut <strong>Abraham Maslow</strong>, kebutuhan dasar (<em>deficiency needs</em>)—terutama <strong>kebutuhan fisiologis</strong> (makan/nutrisi) dan <strong>rasa aman</strong> (stabilitas pendidikan)—harus terpenuhi terlebih dahulu sebelum individu dapat memfokuskan energinya pada kebutuhan kognitif dan aktualisasi diri.",
            cat: "Pedagogik - Perkembangan Peserta Didik (Maslow)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI ERIKSON - PERKEMBANGAN PSIKOSOSIAL):</strong><br>Siswa kelas XII SMA berada pada fase transisi krusial menentukan jurusan kuliah, karier, serta nilai-nilai hidup personal. Beberapa siswa terlihat sangat mudah terpengaruh tren pergaulan teman sebaya, gonta-ganti cita-cita setiap minggu, dan bingung mengenali potensi dirinya sendiri. Menurut tahapan psikososial <strong>Erik Erikson</strong>, fenomena ini merupakan manifestasi dari krisis...",
            ans: "<em>Identity versus Role Confusion</em> (Identitas diri melawan kebingungan peran).",
            opts: cleanAndValidateOptions([
                { text: "<em>Identity versus Role Confusion</em> (Identitas diri melawan kebingungan peran).", score: 1 },
                { text: "<em>Industry versus Inferiority</em> (Ketekunan melawan rasa rendah diri).", score: 0 },
                { text: "<em>Intimacy versus Isolation</em> (Keintiman melawan isolasi sosial).", score: 0 },
                { text: "<em>Initiative versus Guilt</em> (Inisiatif melawan rasa bersalah).", score: 0 },
                { text: "<em>Autonomy versus Shame and Doubt</em> (Otonomi melawan rasa malu dan ragu).", score: 0 }
            ]),
            exp: "<strong>Erik Erikson</strong> mengklasifikasikan masa remaja (usia 12–18 tahun, jenjang SMP–SMA) dalam tahap <em><strong>Identity vs. Role Confusion</strong></em>. Tugas perkembangan utamanya adalah mengeksplorasi peran sosial, minat vokasional, dan sistem nilai guna membentuk identitas diri yang koheren.",
            cat: "Pedagogik - Perkembangan Peserta Didik (Erikson)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI KOHLBERG - PERKEMBANGAN MORAL):</strong><br>Dalam diskusi dilema etika pada pelajaran PPKn kelas XI tentang kasus seorang apoteker yang melanggar prosedur administratif demi menyelamatkan nyawa pasien kritis di daerah terpencil, seorang siswa berpendapat: <em>'Meskipun aturan administratif dilanggar, hak hidup manusia adalah prinsip keadilan universal yang nilainya lebih tinggi daripada sekadar aturan birokrasi.'</em> Berdasarkan teori perkembangan moral <strong>Lawrence Kohlberg</strong>, penalaran siswa tersebut berada pada tingkat...",
            ans: "Pascakonvensional (Tahap 6: Orientasi Prinsip Etika Universal).",
            opts: cleanAndValidateOptions([
                { text: "Pascakonvensional (Tahap 6: Orientasi Prinsip Etika Universal).", score: 1 },
                { text: "Prakonvensional (Tahap 1: Orientasi Hukuman dan Kepatuhan).", score: 0 },
                { text: "Konvensional (Tahap 3: Orientasi Anak Baik / Keselarasan Interpersonal).", score: 0 },
                { text: "Konvensional (Tahap 4: Orientasi Hukum dan Ketertiban).", score: 0 },
                { text: "Prakonvensional (Tahap 2: Orientasi Relativisme Instrumental).", score: 0 }
            ]),
            exp: "Penalaran moral yang menempatkan martabat hidup dan prinsip keadilan universal di atas aturan hukum positif atau prosedur birokrasi merupakan ciri khas tingkat <strong>Pascakonvensional</strong> (khususnya Tahap 6: <em>Universal Ethical Principles</em>) menurut <strong>Lawrence Kohlberg</strong>.",
            cat: "Pedagogik - Perkembangan Peserta Didik (Kohlberg)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI KOLB - EXPERIENTIAL LEARNING):</strong><br>Perhatikan diagram siklus belajar eksperiensial berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='320' height='155' viewBox='0 0 320 155' xmlns='http://www.w3.org/2000/svg'><rect x='100' y='8' width='120' height='32' rx='6' fill='#4F46E5'/><text x='160' y='28' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Concrete Experience (CE)</text><rect x='205' y='62' width='110' height='32' rx='6' fill='#0284C7'/><text x='260' y='82' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Reflective Observation (RO)</text><rect x='90' y='115' width='140' height='32' rx='6' fill='#059669'/><text x='160' y='135' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Abstract Conceptualization (AC)</text><rect x='5' y='62' width='110' height='32' rx='6' fill='#D97706'/><text x='60' y='82' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Active Experimentation (AE)</text><path d='M 222 24 Q 260 24 260 58' fill='none' stroke='#334155' stroke-width='2'/><path d='M 260 96 Q 260 131 234 131' fill='none' stroke='#334155' stroke-width='2'/><path d='M 86 131 Q 60 131 60 98' fill='none' stroke='#334155' stroke-width='2'/><path d='M 60 58 Q 60 24 96 24' fill='none' stroke='#334155' stroke-width='2'/></svg></div>Dalam pelajaran Biologi kelas X materi pencemaran air, guru mengajak siswa mengambil sampel air sungai sekitar sekolah (CE), mencatat perbedaan warna/bau/biota air (RO), lalu merumuskan hipotesis hubungan limbah deterjen terhadap kadar oksigen terlarut (AC). Kegiatan lanjutan yang paling tepat untuk melengkapi tahap <strong>Active Experimentation (AE)</strong> menurut <strong>David Kolb</strong> adalah...",
            ans: "Siswa merancang dan menguji prototipe filtrasi air sederhana untuk menurunkan kekeruhan serta memantau perubahan kelangsungan hidup bioindikator.",
            opts: cleanAndValidateOptions([
                { text: "Siswa merancang dan menguji prototipe filtrasi air sederhana untuk menurunkan kekeruhan serta memantau perubahan kelangsungan hidup bioindikator.", score: 1 },
                { text: "Siswa menyalin definisi pencemaran lingkungan dari buku paket ke dalam buku catatan masing-masing.", score: 0 },
                { text: "Guru menjelaskan kembali rumus kimia surfaktan secara rinci di depan kelas selama 45 menit.", score: 0 },
                { text: "Siswa menonton video dokumenter tentang pencemaran sungai di negara lain tanpa diskusi lanjutan.", score: 0 },
                { text: "Siswa mengerjakan 20 soal pilihan ganda tentang undang-undang lingkungan hidup secara individual.", score: 0 }
            ]),
            exp: "Dalam siklus <em>Experiential Learning</em> <strong>David Kolb</strong>, tahap <em><strong>Active Experimentation (AE)</strong></em> menuntut peserta didik mengaplikasikan teori atau hipotesis yang telah dirumuskan (AC) untuk memecahkan masalah nyata melalui tindakan uji coba praktis (merancang dan menguji prototipe filtrasi).",
            cat: "Pedagogik - Teori Belajar (Kolb)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TAKSONOMI BLOOM REVISI - ANDERSON & KRATHWOHL):</strong><br>Seorang guru Sejarah SMA kelas XI menyusun tujuan pembelajaran: <em>'Melalui analisis komparatif dua dokumen arsip primer perjanjian Linggarjati dan Renville, peserta didik mampu mengevaluasi efektivitas strategi diplomasi Indonesia dalam mempertahankan kedaulatan wilayah secara kritis.'</em> Berdasarkan dimensi proses kognitif dan dimensi pengetahuan pada <strong>Taksonomi Bloom Revisi</strong>, rumusan tersebut berada pada level...",
            ans: "C5 (Mengevaluasi) pada dimensi pengetahuan konseptual dan prosedural.",
            opts: cleanAndValidateOptions([
                { text: "C5 (Mengevaluasi) pada dimensi pengetahuan konseptual dan prosedural.", score: 1 },
                { text: "C2 (Memahami) pada dimensi pengetahuan faktual.", score: 0 },
                { text: "C3 (Menerapkan) pada dimensi pengetahuan faktual.", score: 0 },
                { text: "C1 (Mengingat) pada dimensi pengetahuan metakognitif.", score: 0 },
                { text: "C6 (Mencipta) pada dimensi pengetahuan faktual.", score: 0 }
            ]),
            exp: "Kata kerja operasional <strong>'mengevaluasi efektivitas strategi'</strong> termasuk dalam level <strong>C5 (Evaluating)</strong> dalam Taksonomi Bloom Revisi (Anderson & Krathwohl), sedangkan objek yang dikaji (strategi diplomasi dan prosedur analisis komparatif arsip) mencakup pengetahuan konseptual dan prosedural.",
            cat: "Pedagogik - Perencanaan Pembelajaran (Bloom Revisi)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PERUMUSAN TUJUAN PEMBELAJARAN ABCD):</strong><br>Perhatikan rumusan tujuan pembelajaran mata pelajaran Sosiologi kelas X berikut:<br><em>'Setelah melakukan observasi lapangan di pasar tradisional selama 60 menit (1), peserta didik (2) mampu mengklasifikasikan minimal empat bentuk interaksi sosial asosiatif dan disosiatif (3) berdasarkan data hasil wawancara dengan tepat (4).'</em><br>Dalam format perumusan tujuan pembelajaran model <strong>ABCD</strong> (<em>Audience, Behavior, Condition, Degree</em>), komponen yang ditunjukkan oleh nomor (1) dan (4) secara berurutan adalah...",
            ans: "<em>Condition</em> dan <em>Degree</em>.",
            opts: cleanAndValidateOptions([
                { text: "<em>Condition</em> dan <em>Degree</em>.", score: 1 },
                { text: "<em>Audience</em> dan <em>Behavior</em>.", score: 0 },
                { text: "<em>Behavior</em> dan <em>Condition</em>.", score: 0 },
                { text: "<em>Degree</em> dan <em>Audience</em>.", score: 0 },
                { text: "<em>Condition</em> dan <em>Behavior</em>.", score: 0 }
            ]),
            exp: "Dalam format <strong>ABCD</strong>: (1) <em>'Setelah melakukan observasi lapangan...'</em> adalah <strong>Condition (C)</strong> (syarat/konteks aktivitas belajar); (2) <em>'peserta didik'</em> adalah <strong>Audience (A)</strong>; (3) <em>'mampu mengklasifikasikan...'</em> adalah <strong>Behavior (B)</strong>; dan (4) <em>'minimal empat bentuk... dengan tepat'</em> adalah <strong>Degree (D)</strong> (standar ketuntasan).",
            cat: "Pedagogik - Perencanaan Pembelajaran (ABCD)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (UNDERSTANDING BY DESIGN - BACKWARD DESIGN):</strong><br>Perhatikan alur perencanaan pembelajaran <em>Understanding by Design</em> (UbD) oleh Wiggins & McTighe berikut:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='85' viewBox='0 0 330 85' xmlns='http://www.w3.org/2000/svg'><rect x='8' y='20' width='95' height='44' rx='8' fill='#4F46E5'/><text x='55' y='39' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Tahap 1:</text><text x='55' y='52' fill='#FDE047' font-size='8.5' font-weight='bold' text-anchor='middle'>Desired Results</text><path d='M 105 42 L 118 42' stroke='#1E293B' stroke-width='2'/><rect x='120' y='20' width='95' height='44' rx='8' fill='#DB2777'/><text x='167' y='39' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Tahap 2:</text><text x='167' y='52' fill='#FDE047' font-size='8.5' font-weight='bold' text-anchor='middle'>Acceptable Evidence</text><path d='M 217 42 L 230 42' stroke='#1E293B' stroke-width='2'/><rect x='232' y='20' width='90' height='44' rx='8' fill='#059669'/><text x='277' y='39' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Tahap 3:</text><text x='277' y='52' fill='#FDE047' font-size='8.5' font-weight='bold' text-anchor='middle'>Learning Plan</text></svg></div>Bu Nadia hendak merancang unit pembelajaran Bahasa Indonesia kelas XI tentang teks argumentasi berbasis pendekatan <strong>UbD</strong>. Setelah menetapkan <em>enduring understanding</em> dan pertanyaan esensial pada Tahap 1, langkah paling tepat yang harus ia lakukan sebelum menyusun skenario aktivitas harian di kelas adalah...",
            ans: "Merancang tugas kinerja autentik (<em>GRASPS</em>) beserta rubrik penilaiannya untuk membuktikan tercapainya pemahaman mendalam siswa.",
            opts: cleanAndValidateOptions([
                { text: "Merancang tugas kinerja autentik (<em>GRASPS</em>) beserta rubrik penilaiannya untuk membuktikan tercapainya pemahaman mendalam siswa.", score: 1 },
                { text: "Memilih metode ceramah interaktif dan menentukan media presentasi PowerPoint yang menarik.", score: 0 },
                { text: "Membagi alokasi waktu menit per menit untuk kegiatan pendahuluan, inti, dan penutup pada pertemuan pertama.", score: 0 },
                { text: "Menyusun daftar halaman buku teks wajib yang harus dibaca siswa di rumah setiap akhir pekan.", score: 0 },
                { text: "Menentukan sanksi keterlambatan pengumpulan tugas agar kedisiplinan kelas terjaga.", score: 0 }
            ]),
            exp: "Ciri utama <strong>Backward Design (UbD)</strong> adalah menentukan bukti asesmen (<em>Tahap 2: Acceptable Evidence</em>, seperti tugas kinerja berbasis kerangka <strong>GRASPS</strong> dan rubrik) <em>sebelum</em> merancang pengalaman belajar harian (<em>Tahap 3: Learning Plan</em>).",
            cat: "Pedagogik - Perencanaan Pembelajaran (UbD)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (CONSTRUCTIVE ALIGNMENT - JOHN BIGGS):</strong><br>Dalam RPP mata pelajaran Kimia kelas XII, tertulis tujuan pembelajaran: <em>'Peserta didik mampu merancang dan melakukan percobaan sel Volta sederhana menggunakan bahan alam sekitar serta menganalisis potensial selnya (\\( E^\\circ_{\\text{sel}} = E^\\circ_{\\text{katoda}} - E^\\circ_{\\text{anoda}} \\)).'</em> Namun, selama pembelajaran guru hanya memberikan latihan soal hitung-hitungan di papan tulis, dan pada asesmen akhir guru hanya mengujikan soal pilihan ganda hafalan deret Volta. Menurut prinsip <strong>Constructive Alignment</strong> dari <strong>John Biggs</strong>, kelemahan fatal rancangan tersebut adalah...",
            ans: "Tidak adanya keselarasan antara aktivitas belajar dan instrumen asesmen dengan kata kerja operasional pada capaian pembelajaran yang dituju.",
            opts: cleanAndValidateOptions([
                { text: "Tidak adanya keselarasan antara aktivitas belajar dan instrumen asesmen dengan kata kerja operasional pada capaian pembelajaran yang dituju.", score: 1 },
                { text: "Penggunaan rumus potensial sel standar yang terlalu sulit bagi siswa kelas XII SMA.", score: 0 },
                { text: "Terlalu banyak menggunakan penilaian autentik sehingga menyulitkan guru mengolah nilai rapor.", score: 0 },
                { text: "Penerapan metode praktikum mandiri yang tidak sesuai dengan perkembangan kognitif remaja.", score: 0 },
                { text: "Ketiadaan hukuman bagi siswa yang gagal menghafalkan deret kereaktifan logam.", score: 0 }
            ]),
            exp: "<strong>Constructive Alignment</strong> (John Biggs) menuntut keselarasan penuh antara tiga komponen: (1) <em>Intended Learning Outcomes</em> (tujuan: merancang & melakukan percobaan), (2) <em>Teaching/Learning Activities</em> (aktivitas harus berupa praktik eksperimen), dan (3) <em>Assessment Tasks</em> (asesmen harus menilai kinerja eksperimen dan analisisnya, bukan sekadar hafalan pilihan ganda).",
            cat: "Pedagogik - Perencanaan Pembelajaran (Constructive Alignment)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (9 EVENTS OF INSTRUCTION - ROBERT GAGNÉ):</strong><br>Pada awal pembelajaran Fisika kelas X materi Hukum Newton tentang Gravitasi (\\( F = G \\frac{m_1 m_2}{r^2} \\)), Pak Arman menayangkan simulasi video dramatis tentang lintasan asteroid yang nyaris menabrak bumi dan mengajukan pertanyaan pemantik: <em>'Mengapa bulan tidak jatuh menabrak bumi padahal ditarik oleh gaya gravitasi bumi?'</em> Dalam kerangka <strong>Nine Events of Instruction</strong> oleh <strong>Robert Gagné</strong>, langkah tersebut berfungsi untuk...",
            ans: "<em>Gaining attention</em> (menarik perhatian dan membangkitkan rasa ingin tahu peserta didik).",
            opts: cleanAndValidateOptions([
                { text: "<em>Gaining attention</em> (menarik perhatian dan membangkitkan rasa ingin tahu peserta didik).", score: 1 },
                { text: "<em>Assessing performance</em> (menilai ketercapaian kompetensi akhir siswa).", score: 0 },
                { text: "<em>Providing feedback</em> (memberikan umpan balik korektif atas latihan soal).", score: 0 },
                { text: "<em>Enhancing retention and transfer</em> (memperkuat retensi dan transfer konsep ke konteks baru).", score: 0 },
                { text: "<em>Eliciting performance</em> (meminta siswa mendemonstrasikan keterampilan baru).", score: 0 }
            ]),
            exp: "Peristiwa pertama dalam <strong>Nine Events of Instruction</strong> karya <strong>Robert Gagné</strong> adalah <em><strong>Gaining Attention</strong></em>, yakni menggunakan stimulus visual, fenomena mengejutkan, atau pertanyaan paradoks yang menggugah rasa ingin tahu guna memastikan kesiapan reseptor perhatian siswa.",
            cat: "Pedagogik - Perencanaan Pembelajaran (Gagné)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PIAGET - ASIMILASI & AKOMODASI):</strong><br>Siswa kelas X Biologi selama ini memiliki skema pemahaman bahwa semua tumbuhan memperoleh energi hanya melalui fotosintesis dengan bantuan cahaya matahari. Ketika guru memperkenalkan tumbuhan parasit holoparasit seperti <em>Rafflesia arnoldii</em> yang tidak memiliki klorofil maupun daun dan mengambil seluruh nutrisi dari inangnya, siswa mengalami kebingungan kognitif. Berdasarkan teori <strong>Jean Piaget</strong>, proses yang diperlukan agar siswa mencapai kembali keseimbangan kognitif (<em>equilibration</em>) adalah...",
            ans: "<em>Akomodasi</em>, yaitu memodifikasi skema lama tentang cara tumbuhan memperoleh nutrisi agar mencakup pengecualian tumbuhan holoparasit.",
            opts: cleanAndValidateOptions([
                { text: "<em>Akomodasi</em>, yaitu memodifikasi skema lama tentang cara tumbuhan memperoleh nutrisi agar mencakup pengecualian tumbuhan holoparasit.", score: 1 },
                { text: "<em>Asimilasi murni</em>, dengan memaksa fakta <em>Rafflesia arnoldii</em> dianggap tetap melakukan fotosintesis tersembunyi.", score: 0 },
                { text: "<em>Extinction</em>, yakni menghilangkan seluruh ingatan siswa tentang proses fotosintesis tumbuhan hijau.", score: 0 },
                { text: "<em>Conditioning</em>, melalui pemberian hadiah setiap kali siswa menyebutkan nama latin tumbuhan.", score: 0 },
                { text: "<em>Imitation</em>, dengan meminta siswa menggambar ulang bunga <em>Rafflesia</em> persis seperti di buku.", score: 0 }
            ]),
            exp: "Ketika informasi baru tidak cocok dengan skema yang sudah ada (menimbulkan <em>disequilibrium</em>), siswa harus melakukan <strong>akomodasi</strong> (mengubah/memperluas struktur skema kognitifnya) agar tercapai kembali <em><strong>equilibration</strong></em>.",
            cat: "Pedagogik - Teori Belajar (Piaget)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (VYGOTSKY - BAHASA & PRIVATE SPEECH):</strong><br>Saat mengerjakan soal pembuktian identitas trigonometri \\( \\frac{\\sin^2 x}{1 - \\cos x} = 1 + \\cos x \\) yang cukup menantang di kelas XI, Andi terdengar bergumam pelan kepada dirinya sendiri: <em>'Ubah dulu \\( \\sin^2 x \\) jadi \\( 1 - \\cos^2 x \\), lalu faktorkan selisih kuadratnya...'</em> Menurut perspektif <strong>Lev Vygotsky</strong>, perilaku bergumam pada diri sendiri (<em>private speech</em>) tersebut menunjukkan bahwa...",
            ans: "Andi sedang menggunakan bahasa sebagai alat regulasi diri (<em>self-regulation</em>) untuk memandu proses berpikirnya dalam menyelesaikan tugas kompleks.",
            opts: cleanAndValidateOptions([
                { text: "Andi sedang menggunakan bahasa sebagai alat regulasi diri (<em>self-regulation</em>) untuk memandu proses berpikirnya dalam menyelesaikan tugas kompleks.", score: 1 },
                { text: "Andi mengalami kemunduran perkembangan kognitif ke tahap egosentrisme praoperasional yang harus segera dilarang.", score: 0 },
                { text: "Andi berusaha menyontek dan membocorkan langkah pengerjaan kepada teman sebangkunya.", score: 0 },
                { text: "Andi kekurangan motivasi intrinsik sehingga membutuhkan penguatan verbal dari guru.", score: 0 },
                { text: "Andi berada pada tahap kebingungan peran akibat tekanan ujian matematika.", score: 0 }
            ]),
            exp: "Berbeda dengan Piaget yang menganggap bicara sendiri sebagai tanda egosentrisme, <strong>Lev Vygotsky</strong> memandang <em><strong>private speech</strong></em> sebagai jembatan penting antara bahasa sosial dan <em>inner speech</em> yang berfungsi mengatur, merencanakan, dan mengendalikan pemecahan masalah kognitif (<em>self-regulation</em>).",
            cat: "Pedagogik - Teori Belajar (Vygotsky)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (BRUNER - KURIKULUM SPIRAL):</strong><br>Dalam penyusunan alur tujuan pembelajaran Geografi SMA, konsep 'Dinamika Litosfer dan Mitigasi Bencana' dikenalkan secara sederhana di kelas X melalui pengenalan jenis batuan dan lempeng tektonik, kemudian diperdalam kembali di kelas XI pada analisis sebaran sumber daya mineral dan kerentanan wilayah, serta dikaji secara kompleks di kelas XII untuk perencanaan tata ruang wilayah berbasis SIG. Prinsip perancangan kurikulum tersebut merujuk pada gagasan <strong>Jerome Bruner</strong> tentang...",
            ans: "<em>Spiral curriculum</em> (kurikulum spiral), di mana ide-ide fundamental diajarkan berulang dengan tingkat kedalaman dan abstraksi yang meningkat.",
            opts: cleanAndValidateOptions([
                { text: "<em>Spiral curriculum</em> (kurikulum spiral), di mana ide-ide fundamental diajarkan berulang dengan tingkat kedalaman dan abstraksi yang meningkat.", score: 1 },
                { text: "<em>Linear mastery learning</em>, di mana satu topik harus dituntaskan 100% dan tidak boleh disentuh lagi di jenjang berikutnya.", score: 0 },
                { text: "<em>Token economy</em>, yakni pemberian penghargaan bertingkat pada setiap akhir semester.", score: 0 },
                { text: "<em>Subsumption theory</em>, melalui penyajian ringkasan akhir sebelum materi inti dimulai.", score: 0 },
                { text: "<em>Hierarchy of needs</em>, yang memprioritaskan keselamatan fisik di atas pemahaman spasial.", score: 0 }
            ]),
            exp: "<strong>Jerome Bruner</strong> memperkenalkan konsep <em><strong>spiral curriculum</strong></em> berdasarkan hipotesis bahwa setiap mata pelajaran dapat diajarkan secara efektif dalam bentuk yang jujur secara intelektual kepada siswa pada tahap perkembangan mana pun, kemudian ditinjau kembali secara berkala pada level yang lebih mendalam.",
            cat: "Pedagogik - Teori Belajar (Bruner)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (AUSUBEL - BELAJAR BERMAKNA VS HAFALAN):</strong><br>Perhatikan tabel perbandingan dua strategi pembelajaran Sejarah Indonesia kelas X berikut:<br>• <strong>Strategi P:</strong> Siswa diminta menghafal daftar 25 tanggal peristiwa pergerakan nasional secara kronologis tanpa mengaitkan sebab-akibat maupun latar belakang sosial-politiknya.<br>• <strong>Strategi Q:</strong> Siswa menganalisis keterkaitan antara kebijakan Politik Etis (edukasi) dengan lahirnya golongan terpelajar dan berdirinya organisasi pergerakan modern seperti Budi Utomo.<br>Berdasarkan teori <strong>David Ausubel</strong>, analisis yang paling tepat terhadap kedua strategi tersebut adalah...",
            ans: "Strategi Q menghasilkan <em>meaningful learning</em> karena menghubungkan informasi baru secara substantif ke dalam jaringan konsep yang telah ada, sedangkan Strategi P menghasilkan <em>rote learning</em>.",
            opts: cleanAndValidateOptions([
                { text: "Strategi Q menghasilkan <em>meaningful learning</em> karena menghubungkan informasi baru secara substantif ke dalam jaringan konsep yang telah ada, sedangkan Strategi P menghasilkan <em>rote learning</em>.", score: 1 },
                { text: "Strategi P lebih unggul karena melatih penguatan stimulus-respons secara otomatis dan cepat.", score: 0 },
                { text: "Strategi P dan Q sama-sama merupakan bentuk belajar penemuan murni (<em>pure discovery learning</em>).", score: 0 },
                { text: "Strategi Q merupakan bentuk belajar hafalan ekspositori karena guru membatasi topik pada Politik Etis.", score: 0 },
                { text: "Strategi P lebih efektif mempertahankan retensi jangka panjang dibandingkan Strategi Q.", score: 0 }
            ]),
            exp: "<strong>David Ausubel</strong> membedakan secara tegas antara <em><strong>rote learning</strong></em> (belajar hafalan yang terisolasi dan mudah lupa, seperti Strategi P) dengan <em><strong>meaningful learning</strong></em> (belajar bermakna di mana konsep baru terintegrasi secara logis dan non-arbitrer ke dalam struktur kognitif siswa, seperti Strategi Q).",
            cat: "Pedagogik - Teori Belajar (Ausubel)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (SKINNER - SHAPING & JADWAL PENGUATAN):</strong><br>Pak Bima mengajar Kimia kelas X dan ingin membiasakan siswa menulis laporan praktikum secara sistematis sesuai kaidah ilmiah. Pada percobaan pertama ia memberi pujian dan poin penuh asalkan siswa menuliskan tujuan dan data pengamatan; pada percobaan kedua syarat poin penuh ditambah bagian analisis grafik; pada percobaan ketiga ditambah pembahasan galat dan simpulan ilmiah. Teknik modifikasi perilaku yang diterapkan Pak Bima dalam teori <strong>B.F. Skinner</strong> disebut...",
            ans: "<em>Shaping</em> (pembentukan perilaku secara bertahap melalui pendekatan beruntun / <em>successive approximations</em>).",
            opts: cleanAndValidateOptions([
                { text: "<em>Shaping</em> (pembentukan perilaku secara bertahap melalui pendekatan beruntun / <em>successive approximations</em>).", score: 1 },
                { text: "<em>Generalization</em> (generalisasi stimulus pada situasi laboratorium yang berbeda).", score: 0 },
                { text: "<em>Extinction</em> (pemadaman perilaku akibat penghentian penguatan secara tiba-tiba).", score: 0 },
                { text: "<em>Vicarious punishment</em> (hukuman tidak langsung melalui pengamatan teman).", score: 0 },
                { text: "<em>Cognitive mapping</em> (pemetaan spasial ruang laboratorium kimia).", score: 0 }
            ]),
            exp: "Dalam pendekatan behavioristik <strong>B.F. Skinner</strong>, <em><strong>shaping</strong></em> adalah prosedur memperkuat langkah-langkah kecil yang semakin mendekati perilaku target akhir (<em>successive approximations</em>) hingga perilaku kompleks tersebut dikuasai secara utuh.",
            cat: "Pedagogik - Teori Belajar (Skinner)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (BANDURA - EMPAT PROSES MODELING):</strong><br>Dalam pembelajaran Pendidikan Jasmani, Olahraga, dan Kesehatan (PJOK) kelas XI materi teknik dasar <em>lay-up shoot</em> bola basket, Bu Tari mendemonstrasikan gerakan secara perlahan (<em>slow motion</em>) sambil menyoroti titik tumpu langkah kaki. Setelah itu, siswa diminta memejamkan mata sejenak untuk membayangkan urutan langkah tersebut secara mental sebelum mempraktikkannya di lapangan. Menurut <strong>Albert Bandura</strong>, instruksi membayangkan urutan gerakan secara mental tersebut bertujuan memperkuat tahapan...",
            ans: "<em>Retention</em> (retensi/penyimpanan representasi simbolik dan imajiner dalam memori sebelum direproduksi).",
            opts: cleanAndValidateOptions([
                { text: "<em>Retention</em> (retensi/penyimpanan representasi simbolik dan imajiner dalam memori sebelum direproduksi).", score: 1 },
                { text: "<em>Attention</em> (pemusatan perhatian awal terhadap figur model).", score: 0 },
                { text: "<em>Motivation</em> (pemberian insentif eksternal setelah mencetak angka).", score: 0 },
                { text: "<em>Punishment</em> (pengurangan skor jika langkah kaki melebihi dua langkah).", score: 0 },
                { text: "<em>Accommodation</em> (perubahan skema kognitif tentang hukum kekekalan energi).", score: 0 }
            ]),
            exp: "<strong>Albert Bandura</strong> merumuskan empat proses utama dalam pembelajaran observasional: (1) <em>Attention</em>, (2) <em><strong>Retention</strong></em> (menyimpan informasi hasil observasi dalam kode visual/imajiner atau verbal melalui pengulangan mental), (3) <em>Motor Reproduction</em>, dan (4) <em>Motivation</em>.",
            cat: "Pedagogik - Teori Belajar (Bandura)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (MASLOW - KEBUTUHAN HARGA DIRI & RASA MEMILIKI):</strong><br>Di sebuah kelas X SMA yang baru terbentuk, terdapat dua siswa pindahan dari luar daerah dengan logat bahasa yang berbeda sehingga mereka sering menyendiri saat diskusi kelompok dan tampak canggung mengemukakan pendapat. Wali kelas merancang kegiatan kolaboratif lintas budaya di mana setiap siswa berbagi keunikan daerah asalnya dan mendapat apresiasi positif dari teman sekelas. Menurut hierarki kebutuhan <strong>Abraham Maslow</strong>, intervensi guru tersebut secara spesifik memenuhi tingkat kebutuhan...",
            ans: "<em>Love and Belongingness</em> (rasa memiliki dan diterima dalam kelompok sosial) serta <em>Esteem Needs</em> (penghargaan diri).",
            opts: cleanAndValidateOptions([
                { text: "<em>Love and Belongingness</em> (rasa memiliki dan diterima dalam kelompok sosial) serta <em>Esteem Needs</em> (penghargaan diri).", score: 1 },
                { text: "<em>Physiological Needs</em> (kebutuhan biologis dasar seperti sandang dan pangan).", score: 0 },
                { text: "<em>Safety Needs</em> (perlindungan fisik dari ancaman bencana alam).", score: 0 },
                { text: "<em>Transcendence Needs</em> (pengalaman spiritual di luar batas ego pribadi).", score: 0 },
                { text: "<em>Motoric Needs</em> (kebutuhan aktivitas kinestetik dan kebugaran jasmani).", score: 0 }
            ]),
            exp: "Setelah kebutuhan fisiologis dan rasa aman terpenuhi, <strong>Abraham Maslow</strong> menempatkan <em><strong>Love and Belongingness</strong></em> (rasa diterima, persahabatan, integrasi dalam kelompok) dan <em><strong>Esteem Needs</strong></em> (rasa percaya diri, pengakuan, dan penghargaan dari teman sebaya) sebagai prasyarat psikologis menuju aktualisasi diri.",
            cat: "Pedagogik - Perkembangan Peserta Didik (Maslow)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (ERIKSON - DUKUNGAN EKSPLORASI IDENTITAS):</strong><br>Pak Rudi mengajar mata pelajaran Prakarya dan Kewirausahaan (PKWU) di kelas XI SMA. Ia menyadari bahwa siswa-siswinya memiliki minat yang sangat beragam—ada yang tertarik pada desain grafis digital, kuliner tradisional, hingga rekayasa teknologi tepat guna. Untuk mendukung tugas perkembangan psikososial remaja menurut <strong>Erik Erikson</strong> secara sehat, kebijakan pembelajaran yang paling tepat diambil Pak Rudi adalah...",
            ans: "Memberikan ruang eksplorasi proyek kewirausahaan berbasis minat personal siswa disertai bimbingan refleksi kekuatan dan nilai diri mereka.",
            opts: cleanAndValidateOptions([
                { text: "Memberikan ruang eksplorasi proyek kewirausahaan berbasis minat personal siswa disertai bimbingan refleksi kekuatan dan nilai diri mereka.", score: 1 },
                { text: "Mewajibkan seluruh siswa membuat produk kerajinan yang seragam persis seperti contoh guru agar penilaian lebih objektif.", score: 0 },
                { text: "Melarang siswa mencoba ide bisnis baru yang berisiko gagal agar mereka tidak mengalami rasa bersalah.", score: 0 },
                { text: "Menentukan jurusan kuliah setiap siswa berdasarkan nilai ujian tulis PKWU semata tanpa diskusi.", score: 0 },
                { text: "Membanding-bandingkan keberhasilan siswa di depan kelas untuk memicu persaingan individual yang ketat.", score: 0 }
            ]),
            exp: "Dalam kerangka psikososial <strong>Erik Erikson</strong>, remaja SMA berada pada tahap <em>Identity vs. Role Confusion</em>. Guru dapat memfasilitasi tercapainya <em>identity achievement</em> dengan menyediakan ruang eksplorasi peran, pilihan proyek yang otentik, serta umpan balik reflektif mengenai potensi diri.",
            cat: "Pedagogik - Perkembangan Peserta Didik (Erikson)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (KOHLBERG - TRANSISI KONVENSIONAL KE PASCAKONVENSIONAL):</strong><br>Pada saat pemilihan ketua OSIS di sebuah SMA, mayoritas siswa kelas XI memilih kandidat A semata-mata karena kandidat A populer di kalangan geng pertemanan mereka dan berjanji akan melonggarkan aturan keterlambatan sekolah. Sementara itu, seorang siswa bernama Nadya mengajak teman-temannya berdiskusi: <em>'Aturan sekolah dibuat melalui kesepakatan bersama demi menjamin hak belajar seluruh warga sekolah secara adil; jika aturan perlu diubah, harus melalui prosedur demokratis, bukan dilanggar.'</em> Penalaran moral Nadya mencerminkan <strong>Tahap 5</strong> dalam teori <strong>Lawrence Kohlberg</strong>, yaitu...",
            ans: "Orientasi Kontrak Sosial dan Hak-Hak Individu (<em>Social Contract and Individual Rights</em>).",
            opts: cleanAndValidateOptions([
                { text: "Orientasi Kontrak Sosial dan Hak-Hak Individu (<em>Social Contract and Individual Rights</em>).", score: 1 },
                { text: "Orientasi Kepatuhan dan Hukuman (<em>Obedience and Punishment Orientation</em>).", score: 0 },
                { text: "Orientasi Kepentingan Pribadi / Timbal Balik Instrumental (<em>Individualism and Exchange</em>).", score: 0 },
                { text: "Orientasi Keselarasan Interpersonal / Anak Baik (<em>Good Interpersonal Relationships</em>).", score: 0 },
                { text: "Orientasi Pemeliharaan Ketertiban Sosial Kaku (<em>Maintaining the Social Order</em>).", score: 0 }
            ]),
            exp: "Pada <strong>Tahap 5 (Social Contract and Individual Rights)</strong> dalam tingkat Pascakonvensional <strong>Lawrence Kohlberg</strong>, individu memahami bahwa aturan sosial adalah kesepakatan demokratis yang bertujuan melindungi hak-hak semua orang dan dapat ditinjau ulang melalui prosedur yang sah apabila tidak lagi adil.",
            cat: "Pedagogik - Perkembangan Peserta Didik (Kohlberg)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (KOLB - GAYA BELAJAR DIVERGING, ASSIMILATING, CONVERGING, ACCOMMODATING):</strong><br>Dalam kelas XII Peminatan MIPA, terdapat kelompok siswa yang sangat menyukai pemodelan teoretis, menyusun kerangka konseptual yang logis dari berbagai bacaan ilmiah, dan lebih tertarik pada ketepatan ide abstrak daripada aplikasi praktis langsung. Berdasarkan tipologi gaya belajar <strong>David Kolb</strong> (kombinasi <em>Abstract Conceptualization</em> dan <em>Reflective Observation</em>), kelompok siswa tersebut memiliki gaya belajar...",
            ans: "<em>Assimilating</em> (Asimilator).",
            opts: cleanAndValidateOptions([
                { text: "<em>Assimilating</em> (Asimilator).", score: 1 },
                { text: "<em>Diverging</em> (Diverger).", score: 0 },
                { text: "<em>Converging</em> (Converger).", score: 0 },
                { text: "<em>Accommodating</em> (Akomodator).", score: 0 },
                { text: "<em>Kinesthetic-Tactile</em> (Kinestetik).", score: 0 }
            ]),
            exp: "<strong>David Kolb</strong> mengidentifikasi empat gaya belajar berdasarkan kombinasi dimensi siklusnya: (1) <strong>Assimilating</strong> (AC + RO: kuat dalam teori abstrak, model konseptual, dan penalaran induktif), (2) <strong>Diverging</strong> (CE + RO: imajinatif dan kaya ide), (3) <strong>Converging</strong> (AC + AE: pemecahan masalah teknis/praktis), dan (4) <strong>Accommodating</strong> (CE + AE: belajar lewat tindakan langsung dan intuisi).",
            cat: "Pedagogik - Teori Belajar (Kolb)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TAKSONOMI BLOOM REVISI - DIMENSI PENGETAHUAN METAKOGNITIF):</strong><br>Pada akhir pembelajaran Matematika kelas XI materi Program Linear, Bu Lilis meminta setiap siswa mengisi jurnal refleksi yang berisi pertanyaan: <em>'Strategi apa yang paling efektif kamu gunakan saat mengubah soal cerita menjadi model pertidaksamaan linear? Pada langkah mana kamu paling sering melakukan kesalahan ketelitian, dan bagaimana rencanamu memperbaikinya pada latihan berikutnya?'</em> Aktivitas ini dirancang secara khusus untuk mengembangkan dimensi pengetahuan...",
            ans: "Pengetahuan Metakognitif (<em>Metacognitive Knowledge</em>).",
            opts: cleanAndValidateOptions([
                { text: "Pengetahuan Metakognitif (<em>Metacognitive Knowledge</em>).", score: 1 },
                { text: "Pengetahuan Faktual (<em>Factual Knowledge</em>).", score: 0 },
                { text: "Pengetahuan Konseptual (<em>Conceptual Knowledge</em>).", score: 0 },
                { text: "Pengetahuan Prosedural (<em>Procedural Knowledge</em>).", score: 0 },
                { text: "Pengetahuan Deklaratif-Statis (<em>Static Knowledge</em>).", score: 0 }
            ]),
            exp: "Dalam matriks <strong>Taksonomi Bloom Revisi</strong> (Anderson & Krathwohl), <strong>Pengetahuan Metakognitif</strong> mencakup kesadaran dan pengetahuan siswa tentang kognisinya sendiri (<em>self-knowledge</em>), strategi kognitif yang efektif, serta pemantauan dan regulasi proses berpikirnya.",
            cat: "Pedagogik - Perencanaan Pembelajaran (Bloom Revisi)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PERUMUSAN TUJUAN PEMBELAJARAN ABCD - ANALISIS KESALAHAN):</strong><br>Seorang calon guru menuliskan tujuan pembelajaran Bahasa Inggris kelas X sebagai berikut:<br><em>'Guru menjelaskan struktur teks naratif (orientation, complication, resolution) melalui slide presentasi agar siswa memahami cerita rakyat Nusantara.'</em><br>Ditinjau dari kaidah perumusan tujuan pembelajaran <strong>ABCD</strong>, kritik paling mendasar terhadap rumusan tersebut adalah...",
            ans: "Berorientasi pada aktivitas guru (<em>teacher-centered</em>) dan menggunakan kata kerja non-operasional ('memahami') yang tidak terukur secara perilaku (<em>Behavior</em>) maupun standar (<em>Degree</em>).",
            opts: cleanAndValidateOptions([
                { text: "Berorientasi pada aktivitas guru (<em>teacher-centered</em>) dan menggunakan kata kerja non-operasional ('memahami') yang tidak terukur secara perilaku (<em>Behavior</em>) maupun standar (<em>Degree</em>).", score: 1 },
                { text: "Terlalu menekankan pada komponen <em>Degree</em> sehingga membebani kemampuan literasi siswa kelas X.", score: 0 },
                { text: "Menggunakan materi cerita rakyat Nusantara yang tidak relevan dengan capaian pembelajaran Kurikulum Merdeka.", score: 0 },
                { text: "Penempatan kata 'siswa' berada di bagian akhir kalimat sehingga menyalahi tata bahasa Indonesia.", score: 0 },
                { text: "Penggunaan media slide presentasi tidak diperbolehkan dalam komponen <em>Condition</em> model ABCD.", score: 0 }
            ]),
            exp: "Tujuan pembelajaran model <strong>ABCD</strong> harus berpusat pada peserta didik (<em>Audience</em> = siswa, bukan guru), menggunakan kata kerja operasional yang dapat diamati dan diukur (<em>Behavior</em>, menghindari kata 'memahami'/'mengetahui'), mencantumkan kondisi belajar (<em>Condition</em>), dan menyertakan kriteria keberhasilan (<em>Degree</em>).",
            cat: "Pedagogik - Perencanaan Pembelajaran (ABCD)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (UBD - ENAM ASPEK PEMAHAMAN / SIX FACETS OF UNDERSTANDING):</strong><br>Dalam kerangka <em>Understanding by Design</em> (UbD), Wiggins dan McTighe menyatakan bahwa pemahaman mendalam siswa (<em>true understanding</em>) dapat dibuktikan melalui enam aspek (<em>six facets</em>): menjelaskan, menafsirkan, menerapkan, memiliki perspektif, berempati, dan memiliki pengetahuan diri. Ketika guru Ekonomi kelas XII meminta siswa menyusun rekomendasi kebijakan fiskal dengan mempertimbangkan dampak sosial yang dirasakan masyarakat berpenghasilan rendah akibat kenaikan tarif PPN, aspek pemahaman UbD yang paling ditonjolkan adalah...",
            ans: "Berempati (<em>Empathy</em>) dan memiliki perspektif kritis (<em>Perspective</em>).",
            opts: cleanAndValidateOptions([
                { text: "Berempati (<em>Empathy</em>) dan memiliki perspektif kritis (<em>Perspective</em>).", score: 1 },
                { text: "Mengingat kembali rumus perhitungan persentase pajak pertambahan nilai.", score: 0 },
                { text: "Menyalin ulang pasal-pasal undang-undang perpajakan secara verbatim.", score: 0 },
                { text: "Melakukan pengondisian operan terhadap perilaku wajib pajak.", score: 0 },
                { text: "Menghafal urutan tahapan peristiwa pengajaran Robert Gagné.", score: 0 }
            ]),
            exp: "Dalam <strong>UbD</strong>, kemampuan merasakan serta memahami sudut pandang orang lain yang terdampak oleh suatu kebijakan (<em><strong>Empathy</strong></em>) dan menganalisis suatu isu dari berbagai sudut pandang secara kritis (<em><strong>Perspective</strong></em>) merupakan indikator utama pemahaman tingkat tinggi.",
            cat: "Pedagogik - Perencanaan Pembelajaran (UbD)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (CONSTRUCTIVE ALIGNMENT - PENYELARASAN ASESMEN):</strong><br>Perhatikan matriks perencanaan pembelajaran Biologi kelas XI berikut:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='110' viewBox='0 0 330 110' xmlns='http://www.w3.org/2000/svg'><rect x='8' y='12' width='98' height='84' rx='6' fill='#EEF2FF' stroke='#4F46E5' stroke-width='1.5'/><text x='57' y='30' fill='#312E81' font-size='8.5' font-weight='bold' text-anchor='middle'>Tujuan (ILO)</text><text x='57' y='48' fill='#1E293B' font-size='8' text-anchor='middle'>Mengevaluasi kelainan</text><text x='57' y='60' fill='#1E293B' font-size='8' text-anchor='middle'>sistem peredaran</text><text x='57' y='72' fill='#1E293B' font-size='8' text-anchor='middle'>darah dari data lab</text><path d='M 108 54 L 118 54' stroke='#4F46E5' stroke-width='2'/><rect x='120' y='12' width='95' height='84' rx='6' fill='#FCE7F3' stroke='#DB2777' stroke-width='1.5'/><text x='167' y='30' fill='#831843' font-size='8.5' font-weight='bold' text-anchor='middle'>Aktivitas (TLA)</text><text x='167' y='48' fill='#1E293B' font-size='8' text-anchor='middle'>Studi kasus hasil</text><text x='167' y='60' fill='#1E293B' font-size='8' text-anchor='middle'>pemeriksaan darah</text><text x='167' y='72' fill='#1E293B' font-size='8' text-anchor='middle'>lengkap (CBC)</text><path d='M 217 54 L 227 54' stroke='#DB2777' stroke-width='2'/><rect x='229' y='12' width='93' height='84' rx='6' fill='#ECFDF5' stroke='#059669' stroke-width='1.5'/><text x='275' y='30' fill='#065F46' font-size='8.5' font-weight='bold' text-anchor='middle'>Asesmen (AT)</text><text x='275' y='52' fill='#047857' font-size='9' font-weight='bold' text-anchor='middle'>[ ? ]</text></svg></div>Agar memenuhi prinsip <strong>Constructive Alignment</strong> secara utuh, instrumen asesmen (AT) pada kotak <strong>[ ? ]</strong> yang paling tepat dirancang guru adalah...",
            ans: "Tes uraian berbasis kasus klinis yang menyajikan profil data hematologi pasien dan meminta siswa menyimpulkan diagnosis gangguan beserta alasan fisiologisnya.",
            opts: cleanAndValidateOptions([
                { text: "Tes uraian berbasis kasus klinis yang menyajikan profil data hematologi pasien dan meminta siswa menyimpulkan diagnosis gangguan beserta alasan fisiologisnya.", score: 1 },
                { text: "Tes menjodohkan nama-nama bagian jantung dan pembuluh darah dengan fungsinya secara singkat.", score: 0 },
                { text: "Penilaian produk berupa poster ajakan donor darah yang dinilai berdasarkan keindahan kombinasi warna.", score: 0 },
                { text: "Kuis lisan cepat tentang kadar normal eritrosit dan leukosit pada manusia dewasa.", score: 0 },
                { text: "Penilaian kehadiran dan kerapian catatan ringkasan bab sistem sirkulasi selama satu bulan.", score: 0 }
            ]),
            exp: "Dalam <strong>Constructive Alignment</strong>, tugas asesmen (AT) harus memicu siswa melakukan aktivitas kognitif yang persis sama dengan yang dituntut dalam tujuan pembelajaran (ILO: <em>mengevaluasi kelainan dari data lab</em>) dan telah dilatihkan dalam TLA.",
            cat: "Pedagogik - Perencanaan Pembelajaran (Constructive Alignment)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (GAGNÉ - STIMULATING RECALL OF PRIOR LEARNING):</strong><br>Sebelum mengajarkan materi Turunan Fungsi Trigonometri di kelas XII Matematika Peminatan, Bu Vera mengajak siswa melakukan kuis pemanasan singkat selama 5 menit mengenai konsep limit fungsi trigonometri dasar \\( \\lim_{x \\to 0} \\frac{\\sin x}{x} = 1 \\) dan rumus jumlah-selisih sudut \\( \\sin(A + B) \\). Dalam urutan peristiwa pembelajaran <strong>Robert Gagné</strong>, langkah ini menempati urutan ke-3 yaitu...",
            ans: "<em>Stimulating recall of prior learning</em> (merangsang ingatan atas pengetahuan prasyarat yang relevan).",
            opts: cleanAndValidateOptions([
                { text: "<em>Stimulating recall of prior learning</em> (merangsang ingatan atas pengetahuan prasyarat yang relevan).", score: 1 },
                { text: "<em>Informing learners of the objective</em> (menyampaikan tujuan pembelajaran kepada siswa).", score: 0 },
                { text: "<em>Presenting the stimulus</em> (menyajikan materi inti turunan fungsi trigonometri).", score: 0 },
                { text: "<em>Providing learning guidance</em> (memberikan bimbingan strategi belajar).", score: 0 },
                { text: "<em>Enhancing retention and transfer</em> (meningkatkan retensi dan transfer pengetahuan).", score: 0 }
            ]),
            exp: "Urutan tiga peristiwa pertama dalam <strong>Nine Events of Instruction</strong> Robert Gagné adalah: (1) <em>Gaining attention</em>, (2) <em>Informing learners of the objective</em>, dan (3) <em><strong>Stimulating recall of prior learning</strong></em>—yakni mengaktifkan skema prasyarat dalam memori jangka panjang menuju memori kerja.",
            cat: "Pedagogik - Perencanaan Pembelajaran (Gagné)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PIAGET - PENALARAN HIPOTETIS-DEDUKTIF):</strong><br>Dalam praktikum Kimia kelas XI tentang faktor-faktor yang memengaruhi laju reaksi, Pak Toni tidak memberikan resep prosedur langkah demi langkah, melainkan menantang kelompok siswa: <em>'Rancanglah eksperimen untuk membuktikan secara terpisah pengaruh luas permukaan sentuh dan konsentrasi pereaksi terhadap laju pembentukan gas \\( \\text{CO}_2 \\) dari reaksi \\( \\text{CaCO}_3(s) + 2\\text{HCl}(aq) \\rightarrow \\text{CaCl}_2(aq) + \\text{H}_2\\text{O}(l) + \\text{CO}_2(g) \\) tanpa bias variabel!'</em> Tantangan ini mengoptimalkan karakteristik tahap operasional formal <strong>Jean Piaget</strong> berupa...",
            ans: "Penalaran hipotetis-deduktif dan kemampuan mengontrol variabel secara sistematis (<em>control of variables</em>).",
            opts: cleanAndValidateOptions([
                { text: "Penalaran hipotetis-deduktif dan kemampuan mengontrol variabel secara sistematis (<em>control of variables</em>).", score: 1 },
                { text: "Reversibilitas konkret pada benda padat yang dapat dikembalikan ke bentuk semula.", score: 0 },
                { text: "Animisme dan pemikiran magis dalam menafsirkan munculnya gelembung gas.", score: 0 },
                { text: "Permanensi objek ketika padatan kalsium karbonat larut sepenuhnya dalam asam.", score: 0 },
                { text: "Sentralisasi persepsi pada satu dimensi perubahan warna larutan saja.", score: 0 }
            ]),
            exp: "Salah satu pencapaian kunci tahap <strong>Operasional Formal</strong> menurut <strong>Jean Piaget</strong> adalah kemampuan berpikir <strong>hipotetis-deduktif</strong> dan melakukan <strong>isolasi/kontrol variabel</strong> secara logis (mengubah satu variabel bebas sambil menjaga variabel kontrol tetap konstan).",
            cat: "Pedagogik - Teori Belajar (Piaget)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (VYGOTSKY - INTERAKSI SOSIAL & KONSTRUKSI PENGETAHUAN):</strong><br>Dalam pembelajaran Sosiologi kelas XI materi konflik sosial dan resolusinya, guru membagi siswa ke dalam forum simulasi mediasi (<em>role-play</em>) yang terdiri atas perwakilan warga, investor, dan pemerintah daerah. Melalui adu argumen dan negosiasi antarsiswa, pemahaman mereka mengenai akar struktural konflik berkembang jauh lebih mendalam dibandingkan saat membaca buku teks sendirian. Fenomena ini mengonfirmasi pandangan utama <strong>Lev Vygotsky</strong> bahwa...",
            ans: "Fungsi mental tingkat tinggi pertama kali berkembang pada tataran sosial/interpsikologis melalui dialog sebelum terinternalisasi secara intrapsikologis.",
            opts: cleanAndValidateOptions([
                { text: "Fungsi mental tingkat tinggi pertama kali berkembang pada tataran sosial/interpsikologis melalui dialog sebelum terinternalisasi secara intrapsikologis.", score: 1 },
                { text: "Perkembangan kognitif bersifat universal dan biologis sehingga tidak dipengaruhi oleh konteks budaya maupun interaksi bahasa.", score: 0 },
                { text: "Belajar terjadi secara optimal apabila setiap individu diisolasi dari pengaruh sosial kelompoknya.", score: 0 },
                { text: "Perubahan perilaku hanya ditentukan oleh frekuensi penguatan eksternal yang diberikan guru.", score: 0 },
                { text: "Kematangan biologis otak harus mendahului segala bentuk interaksi sosial di dalam kelas.", score: 0 }
            ]),
            exp: "Hukum genetik umum perkembangan budaya dari <strong>Lev Vygotsky</strong> menyatakan bahwa setiap fungsi dalam perkembangan budaya anak muncul dua kali: pertama pada tingkat sosial antarindividu (<strong>interpsikologis</strong>) dan kemudian di dalam diri individu itu sendiri (<strong>intrapsikologis</strong>).",
            cat: "Pedagogik - Teori Belajar (Vygotsky)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (BRUNER - DISCOVERY LEARNING):</strong><br>Pada mata pelajaran Matematika kelas X materi barisan dan deret aritmetika, Bu Wulan memberikan pola susunan batang korek api membentuk deret segitiga berurutan. Siswa diminta menghitung banyak batang pada suku ke-1 hingga ke-5, mencari selisih antar-suku, lalu menemukan sendiri rumus umum suku ke-\\( n \\), yaitu \\( U_n = a + (n - 1)b \\), sebelum guru memvalidasi temuan mereka. Model pembelajaran ini merupakan implementasi langsung teori <strong>Jerome Bruner</strong> karena...",
            ans: "Mendorong siswa mengorganisasi data dan menemukan sendiri struktur prinsip umum (<em>discovery learning</em>) sehingga retensi dan kemampuan transfer meningkat.",
            opts: cleanAndValidateOptions([
                { text: "Mendorong siswa mengorganisasi data dan menemukan sendiri struktur prinsip umum (<em>discovery learning</em>) sehingga retensi dan kemampuan transfer meningkat.", score: 1 },
                { text: "Menyajikan struktur rumus akhir secara langsung di awal pelajaran agar menghemat waktu jam tatap muka.", score: 0 },
                { text: "Mengandalkan pengulangan mekanis (<em>drill</em>) 50 soal sejenis tanpa perlu memahami asal-usul rumus.", score: 0 },
                { text: "Memfokuskan pembelajaran pada pemenuhan kebutuhan rasa aman emosional siswa.", score: 0 },
                { text: "Menggunakan penguatan negatif dengan mengurangi tugas rumah jika siswa diam di kelas.", score: 0 }
            ]),
            exp: "<strong>Jerome Bruner</strong> adalah pelopor <em><strong>Discovery Learning</strong></em>. Menurutnya, siswa akan memahami dan mengingat struktur konseptual suatu disiplin ilmu jauh lebih baik apabila mereka terlibat aktif menyingkap pola dan keterhubungan antar-elemen secara induktif dengan bimbingan guru.",
            cat: "Pedagogik - Teori Belajar (Bruner)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (AUSUBEL - DIFERENSIAL PROGRESIF & REKONSILIASI INTEGRATIF):</strong><br>Dalam menyusun modul ajar Fisika kelas X tentang Gerak Lurus, Pak Galih memulai pembahasan dari konsep paling umum yaitu 'Kinematika Gerak' beserta besaran posisi, perpindahan, kecepatan, dan percepatan; barulah kemudian merincinya menjadi Gerak Lurus Beraturan (GLB) dan Gerak Lurus Berubah Beraturan (GLBB), serta membandingkan persamaan keduanya secara eksplisit. Prinsip pengorganisasian materi oleh Pak Galih sesuai dengan konsep <strong>David Ausubel</strong> berupa...",
            ans: "<em>Progressive differentiation</em> (diferensiasi progresif dari konsep umum ke rinci) dan <em>integrative reconciliation</em> (rekonsiliasi integratif).",
            opts: cleanAndValidateOptions([
                { text: "<em>Progressive differentiation</em> (diferensiasi progresif dari konsep umum ke rinci) dan <em>integrative reconciliation</em> (rekonsiliasi integratif).", score: 1 },
                { text: "<em>Spiral discovery</em> (penemuan induktif dari fakta spesifik menuju hukum fisika umum).", score: 0 },
                { text: "<em>Successive approximation</em> (pembentukan perilaku bertahap melalui hadiah).", score: 0 },
                { text: "<em>Vicarious reinforcement</em> (penguatan tidak langsung melalui pengamatan model).", score: 0 },
                { text: "<em>Cognitive disequilibrium</em> (konflik kognitif melalui penyajian paradoks fisika).", score: 0 }
            ]),
            exp: "<strong>David Ausubel</strong> mengemukakan dua prinsip pengurutan materi ekspositori bermakna: (1) <strong>Diferensiasi Progresif</strong> (menyajikan ide paling umum dan inklusif terlebih dahulu, lalu memerincinya secara bertahap) dan (2) <strong>Rekonsiliasi Integratif</strong> (mengaitkan dan membandingkan persamaan/perbedaan antarkonsep baru dan lama).",
            cat: "Pedagogik - Teori Belajar (Ausubel)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (SKINNER - NEGATIVE REINFORCEMENT VS PUNISHMENT):</strong><br>Dalam pelajaran Bahasa Jerman kelas XI, siswa sering menunda pengumpulan tugas latihan tata bahasa. Pak Fauzan membuat kesepakatan kelas: <em>'Setiap siswa yang berhasil menyelesaikan dan mengumpulkan latihan tata bahasa tepat waktu dengan skor minimal 80% selama tiga pertemuan berturut-turut, dibebaskan dari kewajiban mengerjakan soal kuis tambahan akhir pekan.'</em> Secara konseptual menurut teori <strong>B.F. Skinner</strong>, pembebasan dari tugas kuis tambahan akhir pekan tersebut merupakan contoh...",
            ans: "<em>Negative reinforcement</em> (penguatan negatif), karena menghilangkan stimulus yang tidak disukai siswa untuk meningkatkan perilaku disiplin mengumpulkan tugas.",
            opts: cleanAndValidateOptions([
                { text: "<em>Negative reinforcement</em> (penguatan negatif), karena menghilangkan stimulus yang tidak disukai siswa untuk meningkatkan perilaku disiplin mengumpulkan tugas.", score: 1 },
                { text: "<em>Positive punishment</em> (hukuman positif), karena menambah beban aturan baru bagi seluruh siswa di kelas.", score: 0 },
                { text: "<em>Negative punishment</em> (hukuman negatif), karena mencabut hak istirahat siswa pada akhir pekan.", score: 0 },
                { text: "<em>Classical extinction</em> (pemadaman respons terkondisi akibat hilangnya stimulus tak terkondisi).", score: 0 },
                { text: "<em>Self-actualization</em> (dorongan intrinsik untuk menguasai bahasa asing tanpa insentif apa pun).", score: 0 }
            ]),
            exp: "Banyak pendidik keliru menyamakan <em>negative reinforcement</em> dengan hukuman. Dalam teori <strong>B.F. Skinner</strong>, <em><strong>negative reinforcement</strong></em> adalah <strong>penghilangan stimulus aversif/tidak menyenangkan</strong> (kuis tambahan akhir pekan) sebagai konsekuensi dari perilaku positif (mengumpulkan tugas tepat waktu), yang tujuannya <em>meningkatkan</em> frekuensi perilaku positif tersebut.",
            cat: "Pedagogik - Teori Belajar (Skinner)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (BANDURA - DETERMINISME RESIPROKAL):</strong><br>Di sebuah SMA, kebijakan sekolah melarang penggunaan ponsel saat jam pelajaran (lingkungan), namun beberapa siswa tetap diam-diam bermain gim karena merasa pelajaran membosankan (faktor personal), sehingga perilaku menyimpang tersebut menyebar dan membuat suasana kelas tidak kondusif. Guru kemudian mengubah metode pembelajaran menjadi berbasis kuis interaktif digital memanfaatkan gawai siswa secara terarah, sehingga keyakinan belajar siswa meningkat dan lingkungan kelas berubah menjadi aktif. Dinamika interaksi tiga arah antara faktor personal, perilaku, dan lingkungan ini dijelaskan oleh <strong>Albert Bandura</strong> sebagai...",
            ans: "<em>Reciprocal determinism</em> (determinisme resiprokal / interaksi timbal balik triadik).",
            opts: cleanAndValidateOptions([
                { text: "<em>Reciprocal determinism</em> (determinisme resiprokal / interaksi timbal balik triadik).", score: 1 },
                { text: "<em>Unidirectional behaviorism</em> (perilaku manusia sepenuhnya dikendalikan stimulus lingkungan pasif).", score: 0 },
                { text: "<em>Psychosocial moratorium</em> (penundaan komitmen identitas pada masa remaja akhir).", score: 0 },
                { text: "<em>Preconventional morality</em> (kepatuhan moral semata-mata demi menghindari sanksi).", score: 0 },
                { text: "<em>Rote subsumption</em> (penyerapan informasi tanpa keterkaitan kognitif).", score: 0 }
            ]),
            exp: "<strong>Albert Bandura</strong> merumuskan konsep <em><strong>Reciprocal Determinism</strong></em>, yaitu bahwa perilaku (<em>Behavior</em>), faktor kognitif/personal (<em>Person</em>), dan lingkungan sosial (<em>Environment</em>) saling memengaruhi secara timbal balik dan berkelanjutan.",
            cat: "Pedagogik - Teori Belajar (Bandura)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (MASLOW - KEBUTUHAN KOGNITIF & ESTETIKA):</strong><br>Dalam pengembangan teori hierarki kebutuhannya (versi perluasan 7–8 tingkat), <strong>Abraham Maslow</strong> menambahkan kebutuhan kognitif (<em>cognitive needs</em>) dan kebutuhan estetika (<em>aesthetic needs</em>) sebelum seseorang mencapai aktualisasi diri. Seorang guru Seni Budaya dan Sastra SMA kelas XI memfasilitasi siswa merancang pameran instalasi puisi visual yang harmonis sekaligus menantang siswa mengeksplorasi filosofi di balik setiap karya. Praktik ini secara langsung memfasilitasi...",
            ans: "Pemenuhan kebutuhan kognitif (rasa ingin tahu dan pemahaman makna) serta kebutuhan estetika (apresiasi keindahan dan keteraturan).",
            opts: cleanAndValidateOptions([
                { text: "Pemenuhan kebutuhan kognitif (rasa ingin tahu dan pemahaman makna) serta kebutuhan estetika (apresiasi keindahan dan keteraturan).", score: 1 },
                { text: "Pemenuhan kebutuhan fisiologis dasar berupa ketersediaan nutrisi dan istirahat fisik.", score: 0 },
                { text: "Pemenuhan kebutuhan rasa aman dari ancaman bahaya fisik di lingkungan sekolah.", score: 0 },
                { text: "Pembentukan refleks motorik otomatis melalui latihan berulang tanpa kesadaran.", score: 0 },
                { text: "Penguatan jadwal rasio tetap untuk meningkatkan kecepatan menyelesaikan soal ujian.", score: 0 }
            ]),
            exp: "Dalam model perluasan <strong>Abraham Maslow</strong>, <em>growth needs</em> mencakup <strong>kebutuhan kognitif</strong> (dorongan untuk tahu, mengeksplorasi, dan memahami makna) serta <strong>kebutuhan estetika</strong> (pencarian harmoni, keindahan, dan bentuk artistik) sebagai tangga penting menuju <em>self-actualization</em>.",
            cat: "Pedagogik - Perkembangan Peserta Didik (Maslow)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (ERIKSON - VIRTUE FIDELITY / KESETIAAN PADA NILAI):</strong><br>Menurut <strong>Erik Erikson</strong>, keberhasilan remaja SMA dalam menyelesaikan krisis psikososial <em>Identity versus Role Confusion</em> akan menghasilkan kekuatan ego dasar (<em>basic virtue</em>) berupa <em><strong>Fidelity</strong></em> (kesetiaan/komitmen). Manifestasi perilaku peserta didik SMA yang telah mencapai kualitas <em>Fidelity</em> tersebut adalah...",
            ans: "Mampu memegang teguh komitmen terhadap prinsip moral, tujuan studi, dan relasi sosial yang dipilihnya secara sadar meskipun menghadapi tekanan konformitas teman sebaya.",
            opts: cleanAndValidateOptions([
                { text: "Mampu memegang teguh komitmen terhadap prinsip moral, tujuan studi, dan relasi sosial yang dipilihnya secara sadar meskipun menghadapi tekanan konformitas teman sebaya.", score: 1 },
                { text: "Selalu mengikuti pendapat mayoritas kelompok tanpa pertimbangan kritis demi diterima dalam pergaulan.", score: 0 },
                { text: "Menarik diri sepenuhnya dari interaksi sosial dan menolak bekerja sama dalam kegiatan sekolah.", score: 0 },
                { text: "Bergantung sepenuhnya pada keputusan orang tua dalam setiap pilihan akademik dan perilaku harian.", score: 0 },
                { text: "Merasa rendah diri dan ragu untuk mencoba keterampilan baru di hadapan teman-temannya.", score: 0 }
            ]),
            exp: "Dalam teori psikososial <strong>Erik Erikson</strong>, <em>virtue</em> yang lahir dari resolusi positif tahap remaja (<em>Identity vs. Role Confusion</em>) adalah <em><strong>Fidelity</strong></em>—kemampuan untuk setia dan berkomitmen pada identitas, nilai-nilai, serta pilihan hidup sendiri di tengah keragaman pengaruh sosial.",
            cat: "Pedagogik - Perkembangan Peserta Didik (Erikson)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (KOHLBERG - DILEMA MORAL DALAM PEMBELAJARAN):</strong><br>Bu Shinta, guru PPKn kelas XII, ingin meningkatkan tahap penalaran moral siswanya dari tingkat Konvensional menuju Pascakonvensional menurut teori <strong>Lawrence Kohlberg</strong>. Strategi pembelajaran yang paling terbukti efektif secara empiris dalam pendekatan Kohlberg adalah...",
            ans: "Menyajikan diskusi dilema moral yang relevan dengan kehidupan remaja dan memfasilitasi argumen satu tingkat lebih tinggi (<em>+1 stage</em>) untuk memicu konflik kognitif moral.",
            opts: cleanAndValidateOptions([
                { text: "Menyajikan diskusi dilema moral yang relevan dengan kehidupan remaja dan memfasilitasi argumen satu tingkat lebih tinggi (<em>+1 stage</em>) untuk memicu konflik kognitif moral.", score: 1 },
                { text: "Memberikan ceramah satu arah tentang daftar larangan tata tertib sekolah beserta poin pelanggarannya.", score: 0 },
                { text: "Meminta siswa menyalin ulang teks Pembukaan UUD 1945 dan butir-butir Pancasila sebanyak sepuluh kali.", score: 0 },
                { text: "Memberikan hadiah uang tunai bagi siswa yang melaporkan pelanggaran kecil teman sekelasnya.", score: 0 },
                { text: "Menghindari pembahasan kasus-kasus kontroversial agar tidak terjadi perbedaan pendapat di kelas.", score: 0 }
            ]),
            exp: "Penelitian <strong>Lawrence Kohlberg</strong> dan Moshe Blatt menunjukkan bahwa perkembangan tahap moral terstimulasi melalui <strong>diskusi dilema moral</strong> di mana siswa terpapar pada argumen penalaran moral yang berada <strong>satu tahap di atas tahapnya saat ini (<em>+1 stage</em>)</strong> sehingga memicu restrukturisasi kognitif.",
            cat: "Pedagogik - Perkembangan Peserta Didik (Kohlberg)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (KOLB - MERANCANG PEMBELAJARAN UNTUK SEMUA GAYA BELAJAR):</strong><br>Pak Yoga merancang pembelajaran Geografi kelas XI tentang Fenomena El Niño dan La Niña dengan urutan empat aktivitas: (1) siswa membaca kisah nyata petani yang mengalami gagal panen akibat kekeringan ekstrem, (2) siswa berdiskusi merefleksikan perasaan dan pola dampak kejadian tersebut, (3) siswa mempelajari mekanisme oseanografi dan atmosferik sirkulasi Walker serta indeks SOI, dan (4) siswa membuat simulasi sistem peringatan dini tanam bagi petani lokal. Desain Pak Yoga mencerminkan prinsip <strong>David Kolb</strong> karena...",
            ans: "Mengakomodasi seluruh siklus empat kuadran belajar (<em>Experiencing, Reflecting, Thinking, Acting</em>) sehingga setiap gaya belajar siswa terfasilitasi.",
            opts: cleanAndValidateOptions([
                { text: "Mengakomodasi seluruh siklus empat kuadran belajar (<em>Experiencing, Reflecting, Thinking, Acting</em>) sehingga setiap gaya belajar siswa terfasilitasi.", score: 1 },
                { text: "Hanya berfokus pada siswa dengan gaya belajar auditori melalui penyampaian kisah secara lisan.", score: 0 },
                { text: "Menghilangkan tahap konseptualisasi abstrak agar siswa langsung melakukan praktik lapangan.", score: 0 },
                { text: "Menerapkan jadwal penguatan variabel untuk menjaga konsentrasi siswa selama diskusi.", score: 0 },
                { text: "Mengukur pencapaian belajar berdasarkan kecepatan menghafal istilah meteorologi.", score: 0 }
            ]),
            exp: "<strong>David Kolb</strong> menekankan bahwa pembelajaran yang utuh terjadi ketika peserta didik menempuh seluruh siklus <em>Experiencing</em> (CE: kisah nyata petani), <em>Reflecting</em> (RO: diskusi refleksi), <em>Thinking</em> (AC: mekanisme sirkulasi Walker), dan <em>Acting</em> (AE: simulasi peringatan dini).",
            cat: "Pedagogik - Teori Belajar (Kolb)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TAKSONOMI BLOOM REVISI - PERBEDAAN C4, C5, C6):</strong><br>Perhatikan tiga butir soal HOTS mata pelajaran Ekonomi kelas XI berikut:<br>• <strong>Butir 1:</strong> Uraikan komponen penyusun Produk Domestik Bruto (PDB) berdasarkan pendekatan pengeluaran dan tunjukkan komponen mana yang paling dominan berkontribusi pada pertumbuhan ekonomi Indonesia tahun 2025!<br>• <strong>Butir 2:</strong> Berdasarkan data inflasi dan tingkat pengangguran terbuka dua negara berkembang, putuskan negara mana yang memiliki kebijakan moneter lebih efektif disertai kriteria penilaiannya!<br>• <strong>Butir 3:</strong> Rancanglah skema simulasi anggaran pendapatan dan belanja daerah (APBD) berimbang untuk kabupaten agraris yang sedang menghadapi penurunan harga komoditas!<br>Klasifikasi level kognitif <strong>Taksonomi Bloom Revisi</strong> untuk Butir 1, 2, dan 3 secara berurutan adalah...",
            ans: "C4 (Menganalisis), C5 (Mengevaluasi), dan C6 (Mencipta).",
            opts: cleanAndValidateOptions([
                { text: "C4 (Menganalisis), C5 (Mengevaluasi), dan C6 (Mencipta).", score: 1 },
                { text: "C3 (Menerapkan), C4 (Menganalisis), dan C5 (Mengevaluasi).", score: 0 },
                { text: "C4 (Menganalisis), C6 (Mencipta), dan C5 (Mengevaluasi).", score: 0 },
                { text: "C2 (Memahami), C4 (Menganalisis), dan C6 (Mencipta).", score: 0 },
                { text: "C5 (Mengevaluasi), C4 (Menganalisis), dan C6 (Mencipta).", score: 0 }
            ]),
            exp: "Dalam <strong>Taksonomi Bloom Revisi</strong>: Butir 1 meminta memecah struktur PDB dan mengidentifikasi hubungan bagian-keseluruhan (<strong>C4 - Menganalisis</strong>); Butir 2 meminta membuat keputusan/penilaian berdasarkan kriteria dan standar (<strong>C5 - Mengevaluasi</strong>); dan Butir 3 meminta menyusun/merancang skema orisinal baru (<strong>C6 - Mencipta</strong>).",
            cat: "Pedagogik - Perencanaan Pembelajaran (Bloom Revisi)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (ABCD - PENYEMPURNAAN TUJUAN PEMBELAJARAN):</strong><br>Bu Hana ingin merumuskan tujuan pembelajaran Matematika kelas X materi Sistem Persamaan Linear Tiga Variabel (SPLTV) yang memenuhi seluruh unsur <strong>ABCD</strong> dengan tingkat kognitif HOTS (C4). Manakah rumusan tujuan pembelajaran yang paling tepat dan lengkap?",
            ans: "Diberikan studi kasus masalah optimasi campuran nutrisi pertanian, peserta didik kelas X mampu memodelkan dan memecahkan sistem persamaan linear tiga variabel dengan langkah sistematis dan hasil akurat 100%.",
            opts: cleanAndValidateOptions([
                { text: "Diberikan studi kasus masalah optimasi campuran nutrisi pertanian, peserta didik kelas X mampu memodelkan dan memecahkan sistem persamaan linear tiga variabel dengan langkah sistematis dan hasil akurat 100%.", score: 1 },
                { text: "Peserta didik kelas X dapat memahami cara menyelesaikan sistem persamaan linear tiga variabel melalui metode eliminasi dan substitusi.", score: 0 },
                { text: "Setelah guru menjelaskan contoh soal di papan tulis, siswa diharapkan rajin berlatih mengerjakan soal SPLTV.", score: 0 },
                { text: "Peserta didik mampu menyusun model matematika dari soal cerita SPLTV secara berkelompok.", score: 0 },
                { text: "Melalui diskusi kelompok, siswa mampu menyebutkan tiga variabel yang terdapat dalam persamaan linear.", score: 0 }
            ]),
            exp: "Pilihan pertama memuat keempat elemen <strong>ABCD</strong> secara lengkap dan terukur: <strong>C</strong> (<em>Diberikan studi kasus masalah optimasi...</em>), <strong>A</strong> (<em>peserta didik kelas X</em>), <strong>B</strong> (<em>mampu memodelkan dan memecahkan SPLTV</em> - C4), dan <strong>D</strong> (<em>dengan langkah sistematis dan hasil akurat 100%</em>).",
            cat: "Pedagogik - Perencanaan Pembelajaran (ABCD)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (UBD - PERTANYAAN ESENSIAL / ESSENTIAL QUESTIONS):</strong><br>Dalam merancang unit pembelajaran Biologi kelas XII tentang Evolusi dan Keanekaragaman Hayati menggunakan kerangka <strong>Understanding by Design (UbD)</strong>, Pak Hendri ingin merumuskan sebuah <em>Essential Question</em> (pertanyaan esensial) yang memicu penyelidikan mendalam dan transfer lintas konsep, bukan sekadar pertanyaan faktual yang dijawab dengan satu kalimat. Pertanyaan manakah yang paling memenuhi kriteria <em>Essential Question</em> dalam UbD?",
            ans: "Bagaimana perubahan lingkungan mendorong adaptasi populasi makhluk hidup dari waktu ke waktu, dan mengapa mekanisme ini penting untuk menjaga ketahanan ekosistem masa depan?",
            opts: cleanAndValidateOptions([
                { text: "Bagaimana perubahan lingkungan mendorong adaptasi populasi makhluk hidup dari waktu ke waktu, dan mengapa mekanisme ini penting untuk menjaga ketahanan ekosistem masa depan?", score: 1 },
                { text: "Pada tahun berapa Charles Darwin menerbitkan bukunya yang berjudul <em>On the Origin of Species</em>?", score: 0 },
                { text: "Apa perbedaan definisi antara organ homolog dan organ analog pada vertebrata?", score: 0 },
                { text: "Sebutkan lima contoh hewan endemik yang hidup di wilayah Wallacea Indonesia!", score: 0 },
                { text: "Bagaimana bunyi hukum Hardy-Weinberg untuk menghitung frekuensi alel dalam populasi?", score: 0 }
            ]),
            exp: "Menurut Wiggins & McTighe (<strong>UbD</strong>), <em><strong>Essential Questions</strong></em> bersifat terbuka (<em>open-ended</em>), memprovokasi pemikiran mendalam dan diskusi berkelanjutan, mengarah pada ide-ide inti disiplin ilmu, serta tidak dapat dijawab hanya dengan menghafal fakta tunggal.",
            cat: "Pedagogik - Perencanaan Pembelajaran (UbD)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (CONSTRUCTIVE ALIGNMENT - EVALUASI RPP):</strong><br>Seorang kepala sekolah melakukan supervisi perangkat ajar guru Sejarah SMA kelas XII. Dalam RPP tercantum:<br>• <strong>Tujuan:</strong> Peserta didik mampu mengkritisi bias sudut pandang penulis dalam dua sumber historiografi mengenai peristiwa G30S/1965.<br>• <strong>Kegiatan Inti:</strong> Guru menayangkan film dokumenter dan menjelaskan kronologi versi buku teks resmi, lalu siswa mencatat poin-poin penting.<br>• <strong>Asesmen:</strong> Siswa menulis esai kritik sumber membandingkan artikel koran tahun 1965 dengan memoar pelaku sejarah.<br>Berdasarkan prinsip <strong>Constructive Alignment</strong>, apa dampak yang paling mungkin terjadi dan bagaimana solusinya?",
            ans: "Siswa akan kesulitan mengerjakan asesmen esai kritik sumber karena kegiatan inti tidak melatihkan keterampilan analisis bias historiografi; guru perlu mengubah kegiatan inti menjadi praktik membedah perbandingan sumber primer/sekunder terbimbing.",
            opts: cleanAndValidateOptions([
                { text: "Siswa akan kesulitan mengerjakan asesmen esai kritik sumber karena kegiatan inti tidak melatihkan keterampilan analisis bias historiografi; guru perlu mengubah kegiatan inti menjadi praktik membedah perbandingan sumber primer/sekunder terbimbing.", score: 1 },
                { text: "RPP sudah sangat selaras karena asesmen esai berada pada level C5 sehingga otomatis menguji kemampuan mencatat siswa.", score: 0 },
                { text: "Solusinya adalah menurunkan level tujuan pembelajaran dan asesmen menjadi tes pilihan ganda kronologi tahun peristiwa agar sesuai dengan kegiatan ceramah.", score: 0 },
                { text: "Film dokumenter sudah cukup menggantikan seluruh proses latihan kritik sumber sehingga siswa pasti memperoleh nilai maksimal.", score: 0 },
                { text: "Tidak ada masalah dalam RPP tersebut karena tujuan pembelajaran dan instrumen asesmen sudah sama-sama bertaraf HOTS.", score: 0 }
            ]),
            exp: "Dalam <strong>Constructive Alignment</strong> (John Biggs), meskipun Tujuan dan Asesmen sudah selaras (sama-sama C5 mengkritisi bias sumber), ketidakselarasan pada <em>Teaching/Learning Activities</em> (TLA yang masih pasif mencatat) akan membuat siswa tidak memiliki bekal keterampilan untuk sukses pada asesmen. TLA wajib diubah agar melatihkan perilaku target.",
            cat: "Pedagogik - Perencanaan Pembelajaran (Constructive Alignment)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (GAGNÉ - PROVIDING LEARNING GUIDANCE VS ELICITING PERFORMANCE):</strong><br>Perhatikan urutan peristiwa pengajaran <strong>Robert Gagné</strong> pada pembelajaran Kimia kelas XI materi Titrasi Asam-Basa:<br>1. Guru mendemonstrasikan cara membaca meniskus bawah buret dan cara mengatur tetesan keran menjelang titik ekivalen serta memberi tips menghindari kesalahan paralaks (<strong>Tahap X</strong>).<br>2. Selanjutnya, setiap kelompok siswa melakukan titrasi larutan \\( \\text{HCl} \\) dengan \\( \\text{NaOH} \\) \\( 0,1\\text{ M} \\) secara mandiri menggunakan indikator fenolftalein (<strong>Tahap Y</strong>).<br>Tahap X dan Tahap Y secara berurutan dalam kerangka <strong>Robert Gagné</strong> adalah...",
            ans: "<em>Providing learning guidance</em> (Tahap 5) dan <em>Eliciting performance</em> (Tahap 6).",
            opts: cleanAndValidateOptions([
                { text: "<em>Providing learning guidance</em> (Tahap 5) dan <em>Eliciting performance</em> (Tahap 6).", score: 1 },
                { text: "<em>Gaining attention</em> (Tahap 1) dan <em>Informing objectives</em> (Tahap 2).", score: 0 },
                { text: "<em>Presenting the stimulus</em> (Tahap 4) dan <em>Providing feedback</em> (Tahap 7).", score: 0 },
                { text: "<em>Assessing performance</em> (Tahap 8) dan <em>Enhancing retention</em> (Tahap 9).", score: 0 },
                { text: "<em>Stimulating recall</em> (Tahap 3) dan <em>Assessing performance</em> (Tahap 8).", score: 0 }
            ]),
            exp: "Dalam <strong>Nine Events of Instruction</strong> Robert Gagné: setelah menyajikan materi inti (Tahap 4), guru memberikan panduan/strategi pengkodean semantik dan tips menghindari kesalahan teknis (<strong>Tahap 5: Providing learning guidance</strong>), kemudian memberi kesempatan siswa mempraktikkan keterampilan baru tersebut (<strong>Tahap 6: Eliciting performance</strong>).",
            cat: "Pedagogik - Perencanaan Pembelajaran (Gagné)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (GAGNÉ - ENHANCING RETENTION AND TRANSFER):</strong><br>Setelah siswa kelas XII Fisika berhasil menguasai perhitungan induksi elektromagnetik Hukum Faraday \\( \\varepsilon = -N \\frac{d\\Phi_B}{dt} \\) pada kumparan di laboratorium (dan telah menerima umpan balik serta penilaian formatif), Bu Rini menutup unit pembelajaran dengan menugaskan siswa menganalisis prinsip kerja pengisian daya nirkabel (<em>wireless charging</em>) pada ponsel pintar dan rem magnetik pada kereta cepat. Menurut <strong>Robert Gagné</strong>, langkah penutup ini merupakan penerapan peristiwa ke-9 yaitu...",
            ans: "<em>Enhancing retention and transfer</em> (memperkuat daya ingat dan mentransfer konsep ke konteks situasi baru).",
            opts: cleanAndValidateOptions([
                { text: "<em>Enhancing retention and transfer</em> (memperkuat daya ingat dan mentransfer konsep ke konteks situasi baru).", score: 1 },
                { text: "<em>Informing learners of the objective</em> (menyampaikan kompetensi dasar di awal kelas).", score: 0 },
                { text: "<em>Stimulating recall of prior learning</em> (mengingat kembali hukum Coulomb kelas X).", score: 0 },
                { text: "<em>Gaining attention</em> (menarik perhatian siswa sebelum apersepsi dimulai).", score: 0 },
                { text: "<em>Providing learning guidance</em> (memberi petunjuk langkah pengerjaan soal).", score: 0 }
            ]),
            exp: "Peristiwa ke-9 (terakhir) dalam model <strong>Robert Gagné</strong> adalah <em><strong>Enhancing retention and transfer</strong></em>, yakni membantu siswa menggeneralisasi dan menerapkan pengetahuan atau keterampilan yang baru dikuasai ke dalam konteks dunia nyata yang baru dan bervariasi.",
            cat: "Pedagogik - Perencanaan Pembelajaran (Gagné)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (INTEGRASI PIAGET & VYGOTSKY DALAM PEMBELAJARAN SMA):</strong><br>Dalam pembelajaran Matematika kelas XI materi Peluang Kejadian Majemuk, Pak Dedi menyajikan permasalahan paradoks <em>Monty Hall</em> yang memicu perdebatan sengit antarsiswa karena bertentangan dengan intuisi awal mereka. Pak Dedi memfasilitasi siswa melakukan simulasi berpasangan sebanyak 30 percobaan dan berdiskusi membandingkan peluang bersyarat \\( P(A|B) = \\frac{P(A \\cap B)}{P(B)} \\) hingga mereka merekonstruksi pemahaman barunya. Pendekatan Pak Dedi memadukan prinsip <strong>Piaget</strong> dan <strong>Vygotsky</strong> karena...",
            ans: "Menciptakan konflik kognitif (<em>disequilibrium</em>) untuk memicu akomodasi struktur berpikir sekaligus memanfaatkan interaksi sosial dan kolaborasi sebaya dalam membangun pemahaman.",
            opts: cleanAndValidateOptions([
                { text: "Menciptakan konflik kognitif (<em>disequilibrium</em>) untuk memicu akomodasi struktur berpikir sekaligus memanfaatkan interaksi sosial dan kolaborasi sebaya dalam membangun pemahaman.", score: 1 },
                { text: "Menggunakan penguatan jadwal rasio tetap untuk melatih kecepatan menebak pintu hadiah.", score: 0 },
                { text: "Menyajikan peta konsep ekspositori dari guru sehingga siswa tidak perlu berdiskusi satu sama lain.", score: 0 },
                { text: "Menekankan pemenuhan kebutuhan fisiologis dan hierarki harga diri sebelum menghitung peluang.", score: 0 },
                { text: "Melatih tahapan perkembangan moral prakonvensional melalui aturan permainan berhadiah.", score: 0 }
            ]),
            exp: "Paradoks <em>Monty Hall</em> memicu <em><strong>cognitive disequilibrium</strong></em> (Piaget) yang mendorong siswa memodifikasi skema peluangnya (akomodasi), sementara simulasi berpasangan dan diskusi argumentatif memanfaatkan ko-konstruksi sosial di dalam <strong>ZPD</strong> (Vygotsky).",
            cat: "Pedagogik - Teori Belajar (Piaget & Vygotsky)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PERKEMBANGAN REMAJA SMA - EGOSENTRISME REMAJA ELKIND / PIAGET):</strong><br>Seorang siswi kelas X SMA menolak mempresentasikan hasil karya tulis ilmiahnya di depan kelas karena merasa seluruh teman sekelas akan terus-menerus memperhatikan dan menertawakan sedikit kesalahan pelafalan bahasa Inggrisnya selama berminggu-minggu. Dalam kajian perkembangan kognitif remaja lanjutan Piaget (oleh David Elkind), fenomena psikologis remaja SMA ini dikenal sebagai...",
            ans: "<em>Imaginary audience</em> (penonton khayalan), yaitu keyakinan remaja bahwa dirinya selalu menjadi pusat perhatian dan evaluasi kritis orang lain.",
            opts: cleanAndValidateOptions([
                { text: "<em>Imaginary audience</em> (penonton khayalan), yaitu keyakinan remaja bahwa dirinya selalu menjadi pusat perhatian dan evaluasi kritis orang lain.", score: 1 },
                { text: "<em>Personal fable</em> (dongeng pribadi), yakni keyakinan remaja bahwa dirinya kebal terhadap segala bahaya fisik.", score: 0 },
                { text: "<em>Object permanence</em> (permanensi objek), yakni kesadaran bahwa benda tetap ada meski tak terlihat.", score: 0 },
                { text: "<em>Conservation of volume</em> (kekekalan volume), yakni kemampuan memahami kesamaan volume cairan.", score: 0 },
                { text: "<em>Role stagnation</em> (stagnasi peran), yakni keengganan orang dewasa membimbing generasi muda.", score: 0 }
            ]),
            exp: "Pada tahap awal operasional formal, remaja SMA sering mengalami egosentrisme remaja dalam bentuk <em><strong>Imaginary Audience</strong></em>—perasaan seolah-olah mereka sedang tampil di atas panggung dan semua orang di sekitar mengamati setiap detail kekurangan mereka secara berlebihan.",
            cat: "Pedagogik - Perkembangan Peserta Didik (Piaget)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PERKEMBANGAN REMAJA SMA - PERSONAL FABLE):</strong><br>Beberapa siswa laki-laki kelas XI SMA sering mengendarai sepeda motor dengan kecepatan tinggi tanpa helm di jalan raya sekitar sekolah sambil berkata: <em>'Kecelakaan itu hanya menimpa orang yang tidak ahli berkendara; saya pasti selamat dan tidak mungkin celaka.'</em> Menurut psikologi perkembangan kognitif remaja (perspektif Piagetian), pola pikir berisiko ini merupakan wujud dari...",
            ans: "<em>Personal fable</em> (dongeng pribadi), yaitu rasa keunikan dan kekebalan diri (<em>invulnerability</em>) yang berlebihan pada remaja.",
            opts: cleanAndValidateOptions([
                { text: "<em>Personal fable</em> (dongeng pribadi), yaitu rasa keunikan dan kekebalan diri (<em>invulnerability</em>) yang berlebihan pada remaja.", score: 1 },
                { text: "<em>Imaginary audience</em> (penonton khayalan) saat berada di ruang publik.", score: 0 },
                { text: "<em>Postconventional moral reasoning</em> berdasarkan prinsip etika universal.", score: 0 },
                { text: "<em>Abstract conceptualization</em> dalam siklus eksperiensial David Kolb.", score: 0 },
                { text: "<em>Scaffolding</em> kognitif dari kelompok teman sebaya.", score: 0 }
            ]),
            exp: "<em><strong>Personal Fable</strong></em> adalah aspek egosentrisme remaja di mana mereka meyakini bahwa pengalaman hidup mereka sangat unik dan mereka kebal (<em>invulnerable</em>) terhadap konsekuensi berbahaya yang menimpa orang lain, sehingga sering memicu perilaku mengambil risiko tinggi.",
            cat: "Pedagogik - Perkembangan Peserta Didik (Piaget)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (UBD - TRANSFER PEMBELAJARAN / TRANSFER GOALS):</strong><br>Dalam perencanaan <strong>Understanding by Design (UbD)</strong> untuk mata pelajaran Informatika kelas XI materi Analisis Data dan Privasi Digital, guru menetapkan tujuan jangka panjang (<em>Transfer Goal</em>) agar peserta didik mampu secara mandiri mengevaluasi keamanan jejak digital dan menerapkan perlindungan privasi saat menggunakan berbagai platform digital baru di luar sekolah. Manakah aktivitas asesmen yang paling tepat untuk mengukur tercapainya <em>Transfer Goal</em> tersebut?",
            ans: "Siswa diberikan simulasi skenario aplikasi media sosial baru dengan kebijakan privasi yang kompleks dan diminta mengaudit potensi kebocoran data serta merumuskan konfigurasi pengamanannya secara mandiri.",
            opts: cleanAndValidateOptions([
                { text: "Siswa diberikan simulasi skenario aplikasi media sosial baru dengan kebijakan privasi yang kompleks dan diminta mengaudit potensi kebocoran data serta merumuskan konfigurasi pengamanannya secara mandiri.", score: 1 },
                { text: "Siswa menjawab 30 soal pilihan ganda tentang kepanjangan singkatan istilah jaringan komputer dan enkripsi.", score: 0 },
                { text: "Siswa menyalin ulang definisi Undang-Undang Perlindungan Data Pribadi ke dalam laporan kliping.", score: 0 },
                { text: "Siswa mengikuti langkah-langkah tutorial guru mengaktifkan autentikasi dua faktor pada satu akun latihan yang sama.", score: 0 },
                { text: "Siswa menghafalkan sejarah perkembangan internet dari generasi Web 1.0 hingga Web 3.0.", score: 0 }
            ]),
            exp: "Dalam <strong>UbD</strong>, <em><strong>Transfer</strong></em> berarti kemampuan peserta didik menggunakan pemahaman dan keterampilannya secara otonom dan fleksibel dalam menghadapi situasi atau tantangan baru yang belum pernah diajarkan secara persis sebelumnya.",
            cat: "Pedagogik - Perencanaan Pembelajaran (UbD)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TAKSONOMI BLOOM REVISI - KATA KERJA OPERASIONAL & KONTEKS):</strong><br>Perhatikan dua butir soal Fisika kelas XI tentang Fluida Dinamis berikut:<br>• <strong>Soal I:</strong> Sebuah pipa mendatar memiliki luas penampang \\( A_1 = 40\\text{ cm}^2 \\) dengan kelajuan air \\( v_1 = 2\\text{ m/s} \\). Jika pipa menyempit menjadi \\( A_2 = 10\\text{ cm}^2 \\), hitunglah kelajuan air \\( v_2 \\) menggunakan persamaan kontinuitas \\( A_1 v_1 = A_2 v_2 \\)!<br>• <strong>Soal II:</strong> Sebuah sistem irigasi tetes di lahan pertanian berbukit mengalami penurunan debit aliran drastis di ujung saluran. Diberikan data profil ketinggian pipa, diameter sambungan, dan tekanan pompa, identifikasilah penyebab utama kehilangan tekanan berdasarkan prinsip Bernoulli dan kontinuitas, lalu tentukan bagian instalasi yang harus dimodifikasi!<br>Perbedaan level proses kognitif <strong>Taksonomi Bloom Revisi</strong> antara Soal I dan Soal II adalah...",
            ans: "Soal I berada pada level C3 (Menerapkan rumus rutin), sedangkan Soal II berada pada level C4 (Menganalisis struktur sistem dan mendiagnosis penyebab masalah).",
            opts: cleanAndValidateOptions([
                { text: "Soal I berada pada level C3 (Menerapkan rumus rutin), sedangkan Soal II berada pada level C4 (Menganalisis struktur sistem dan mendiagnosis penyebab masalah).", score: 1 },
                { text: "Soal I berada pada level C1 (Mengingat), sedangkan Soal II berada pada level C2 (Memahami).", score: 0 },
                { text: "Soal I dan Soal II sama-sama berada pada level C3 (Menerapkan) karena keduanya melibatkan konsep fisika fluida.", score: 0 },
                { text: "Soal I berada pada level C4 (Menganalisis), sedangkan Soal II berada pada level C6 (Mencipta).", score: 0 },
                { text: "Soal I berada pada level C2 (Memahami), sedangkan Soal II berada pada level C3 (Menerapkan).", score: 0 }
            ]),
            exp: "Soal I meminta siswa menerapkan prosedur/rumus standar yang sudah jelas ke dalam soal hitungan langsung (<strong>C3 - Applying</strong>). Sebaliknya, Soal II menuntut siswa memilah berbagai variabel yang relevan, menghubungkan prinsip Bernoulli dan kontinuitas, serta mendiagnosis akar masalah dalam situasi kompleks (<strong>C4 - Analyzing</strong>).",
            cat: "Pedagogik - Perencanaan Pembelajaran (Bloom Revisi)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (EVALUASI KOMPREHENSIF PERENCANAAN PEMBELAJARAN SMA):</strong><br>Bu Laras, seorang guru Kimia SMA kelas XII, merancang pembelajaran topik Sel Elektrolisis dengan memadukan kerangka <strong>UbD</strong>, <strong>Constructive Alignment</strong>, dan teori <strong>Vygotsky</strong>. Ia menetapkan tujuan agar siswa mampu merancang prosedur penyepuhan logam (<em>electroplating</em>) tembaga dengan ketebalan terukur berdasarkan Hukum Faraday \\( m = \\frac{e \\cdot i \\cdot t}{96.500} \\). Rangkaian kegiatan inti dan asesmen yang paling mencerminkan keterpaduan ketiga kerangka tersebut secara konsisten adalah...",
            ans: "Siswa bekerja dalam kelompok heterogen dengan panduan scaffolding bertahap untuk menghitung arus/waktu, merakit rangkaian elektrolisis penyepuhan kunci logam, lalu dinilai menggunakan rubrik kinerja eksperimen serta laporan analisis efisiensi massa endapan.",
            opts: cleanAndValidateOptions([
                { text: "Siswa bekerja dalam kelompok heterogen dengan panduan scaffolding bertahap untuk menghitung arus/waktu, merakit rangkaian elektrolisis penyepuhan kunci logam, lalu dinilai menggunakan rubrik kinerja eksperimen serta laporan analisis efisiensi massa endapan.", score: 1 },
                { text: "Guru memberikan ceramah ekspositori penuh tentang reaksi di katoda dan anoda, siswa mengerjakan 25 soal hitungan Hukum Faraday secara individual, dan dinilai melalui tes pilihan ganda akhir bab.", score: 0 },
                { text: "Siswa menonton video proses industri penyepuhan krom secara mandiri tanpa diskusi, mencatat alat-alat yang digunakan, dan dinilai berdasarkan kerapian buku catatan.", score: 0 },
                { text: "Guru langsung membiarkan siswa merakit sel elektrolisis tanpa panduan keselamatan maupun perhitungan awal, lalu memberi nilai berdasarkan keberhasilan produk akhir semata.", score: 0 },
                { text: "Siswa menghafal tabel potensial reduksi standar dan menuliskan kembali definisi Hukum Faraday I dan II dalam kuis lisan cepat di depan kelas.", score: 0 }
            ]),
            exp: "Pilihan pertama memadukan ketiganya secara utuh: (1) <strong>Constructive Alignment & UbD</strong> (tujuan merancang & melakukan penyepuhan selaras dengan aktivitas praktik dan asesmen kinerja/rubrik autentik), serta (2) <strong>Vygotsky</strong> (kolaborasi kelompok heterogen dan pemberian <em>scaffolding</em> bertahap).",
            cat: "Pedagogik - Perencanaan & Teori Belajar Terpadu"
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
            q: "<strong>STUDI KASUS (PBL):</strong><br>Bu Ratna, guru Sosiologi kelas XI SMA, mengawali pembelajaran materi konflik sosial dengan menyajikan artikel berita mengenai perselisihan warga akibat pembangunan kawasan industri di pinggiran kota. Ia meminta siswa mengidentifikasi akar masalah, merumuskan pertanyaan investigasi, dan mencari solusi mediasi berdasarkan teori konflik. Langkah pertama yang dilakukan Bu Ratna sesuai sintaks <em>Problem-Based Learning</em> (PBL) adalah...",
            ans: "Orientasi peserta didik pada masalah autentik yang kontekstual.",
            opts: cleanAndValidateOptions([
                { text: "Orientasi peserta didik pada masalah autentik yang kontekstual.", score: 1 },
                { text: "Mengorganisasikan peserta didik ke dalam kelompok ahli dan kelompok asal.", score: 0 },
                { text: "Membimbing penyelidikan mandiri maupun kelompok melalui eksperimen laboratorium.", score: 0 },
                { text: "Mengembangkan dan menyajikan hasil karya berupa prototipe produk fisik.", score: 0 },
                { text: "Menganalisis dan mengevaluasi proses pemecahan masalah secara klasikal.", score: 0 }
            ]),
            exp: "Sintaks pertama model <strong>Problem-Based Learning (PBL)</strong> adalah <em>orientasi peserta didik pada masalah</em>, di mana guru memaparkan fenomena atau masalah nyata yang relevan untuk memicu rasa ingin tahu dan keterlibatan kognitif siswa.",
            cat: "Pedagogik SMA - Model Pembelajaran (PBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PjBL):</strong><br>Pak Hendra, guru Fisika kelas XII SMA, merancang pembelajaran materi energi terbarukan selama tiga minggu. Siswa diminta merancang purwarupa turbin angin mini, menyusun jadwal perakitan, menguji tegangan keluaran dengan persamaan daya \\( P = \\frac{1}{2} \\rho A v^3 C_p \\), serta memamerkan hasilnya pada gelar karya sekolah. Peran utama Pak Hendra selama fase penyusunan jadwal dan monitoring proyek adalah...",
            ans: "Memfasilitasi penyusunan linimasa proyek dan memantau kemajuan kerja setiap kelompok secara berkala.",
            opts: cleanAndValidateOptions([
                { text: "Memfasilitasi penyusunan linimasa proyek dan memantau kemajuan kerja setiap kelompok secara berkala.", score: 1 },
                { text: "Menentukan seluruh desain teknis turbin agar setiap kelompok menghasilkan ukuran yang seragam.", score: 0 },
                { text: "Menunda seluruh penilaian hingga produk selesai dipamerkan pada hari gelar karya sekolah.", score: 0 },
                { text: "Memberikan ceramah penuh mengenai hukum kekekalan energi selama dua pertemuan pertama.", score: 0 },
                { text: "Mengambil alih perakitan komponen kelistrikan agar tidak terjadi kesalahan pengukuran daya.", score: 0 }
            ]),
            exp: "Dalam <strong>Project-Based Learning (PjBL)</strong>, setelah penentuan pertanyaan mendasar dan perancangan desain proyek, guru berperan menyepakati jadwal serta memonitoring keaktifan, perkembangan, dan kendala siswa selama pengerjaan proyek.",
            cat: "Pedagogik SMA - Model Pembelajaran (PjBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (DISCOVERY LEARNING):</strong><br>Pada materi laju reaksi di kelas XI SMA, Bu Dewi memberikan tiga gelas kimia berisi larutan \\( \\text{HCl} \\) dengan konsentrasi berbeda (\\( 0,5\\text{ M} \\), \\( 1,0\\text{ M} \\), dan \\( 2,0\\text{ M} \\)) serta pita magnesium berukuran sama. Siswa mengamati waktu habisnya pita magnesium, mencatat data dalam tabel, lalu menyimpulkan hubungan antara konsentrasi pereaksi dan laju reaksi. Tahapan <em>Discovery Learning</em> yang sedang berlangsung saat siswa membandingkan data waktu reaksi antargelas adalah...",
            ans: "Pengolahan data (data processing) dan pembuktian (verification).",
            opts: cleanAndValidateOptions([
                { text: "Pengolahan data (data processing) dan pembuktian (verification).", score: 1 },
                { text: "Pemberian rangsangan (stimulation) melalui demonstrasi awal guru.", score: 0 },
                { text: "Pernyataan/identifikasi masalah (problem statement) sebelum praktikum.", score: 0 },
                { text: "Menarik simpulan umum (generalization) sebelum data pengamatan terkumpul.", score: 0 },
                { text: "Pemberian tugas pengayaan terstruktur di luar jam pelajaran kimia.", score: 0 }
            ]),
            exp: "Pada model <strong>Discovery Learning</strong>, setelah tahap <em>stimulation</em>, <em>problem statement</em>, dan <em>data collection</em>, siswa melakukan <strong>data processing</strong> (mengolah data hasil pengamatan) dan <strong>verification</strong> (membuktikan hipotesis awal melalui perbandingan data).",
            cat: "Pedagogik SMA - Model Pembelajaran (Discovery)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (JIGSAW):</strong><br>Pak Aris mengajarkan materi Sistem Peredaran Darah Manusia pada kelas XI SMA berjumlah 32 siswa menggunakan model kooperatif tipe <em>Jigsaw</em>. Ia membagi materi menjadi 4 subtopik: (1) Komponen Darah, (2) Jantung dan Mekanisme Pompa, (3) Pembuluh Darah, dan (4) Kelainan Sistem Sirkulasi. Mekanisme pembentukan kelompok yang paling tepat diterapkan Pak Aris adalah...",
            ans: "Membentuk 8 kelompok asal beranggotakan 4 siswa, lalu mengirim perwakilan tiap subtopik ke 4 kelompok ahli.",
            opts: cleanAndValidateOptions([
                { text: "Membentuk 8 kelompok asal beranggotakan 4 siswa, lalu mengirim perwakilan tiap subtopik ke 4 kelompok ahli.", score: 1 },
                { text: "Membentuk 4 kelompok besar beranggotakan 8 siswa yang masing-masing membahas seluruh subtopik sekaligus.", score: 0 },
                { text: "Meminta siswa berpasangan (think-pair-share) untuk merangkum seluruh bab dari buku teks.", score: 0 },
                { text: "Menunjuk 4 siswa paling pandai untuk mempresentasikan materi di depan kelas secara bergantian.", score: 0 },
                { text: "Membentuk 8 kelompok tetap tanpa pertukaran anggota hingga evaluasi akhir semester selesai.", score: 0 }
            ]),
            exp: "Dalam model <strong>Jigsaw</strong> dengan 32 siswa dan 4 subtopik, dibentuk \\( \\frac{32}{4} = 8 \\) kelompok asal (masing-masing 4 anggota heterogen). Setiap anggota yang memegang subtopik sama berkumpul dalam kelompok ahli, lalu kembali ke kelompok asal untuk saling mengajarkan.",
            cat: "Pedagogik SMA - Model Pembelajaran (Jigsaw)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (CTL):</strong><br>Bu Nisa, guru Ekonomi kelas X SMA, mengajak siswa mengunjungi koperasi sekolah dan pasar tradisional di sekitar sekolah untuk menganalisis mekanisme terbentuknya harga keseimbangan pasar akibat fluktuasi pasokan cabai merah. Pendekatan <em>Contextual Teaching and Learning</em> (CTL) yang tampak dominan pada kegiatan tersebut adalah...",
            ans: "Konstruktivisme (constructivism) dan masyarakat belajar (learning community) berbasis lingkungan nyata.",
            opts: cleanAndValidateOptions([
                { text: "Konstruktivisme (constructivism) dan masyarakat belajar (learning community) berbasis lingkungan nyata.", score: 1 },
                { text: "Penghafalan definisi hukum permintaan dan penawaran secara tekstual sebelum ke lapangan.", score: 0 },
                { text: "Pembelajaran individual berbasis modul daring tanpa interaksi dengan pelaku ekonomi.", score: 0 },
                { text: "Latihan soal pilihan ganda berulang (drill and practice) mengenai kurva keseimbangan.", score: 0 },
                { text: "Ceramah satu arah mengenai kebijakan moneter bank sentral di ruang kelas.", score: 0 }
            ]),
            exp: "<strong>Contextual Teaching and Learning (CTL)</strong> memiliki tujuh komponen utama (konstruktivisme, inkuiri, bertanya, masyarakat belajar, pemodelan, refleksi, dan penilaian autentik) yang mengaitkan materi akademik dengan konteks kehidupan nyata siswa.",
            cat: "Pedagogik SMA - Model Pembelajaran (CTL)"
        },
        {
            type: "BINARY",
            q: "Perhatikan skema alur pembelajaran <em>Flipped Classroom</em> pada mata pelajaran Matematika Peminatan kelas XII SMA berikut:<div style='margin: 12px 0; text-align: center;'><svg width='340' height='95' viewBox='0 0 340 95' xmlns='http://www.w3.org/2000/svg'><rect x='8' y='22' width='95' height='48' rx='8' fill='#4F46E5'/><text x='55' y='42' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Pra-Kelas (Rumah)</text><text x='55' y='56' fill='#FDE047' font-size='8' text-anchor='middle'>Video & Kuis Awal</text><path d='M 106 46 L 122 46' stroke='#1E293B' stroke-width='2'/><rect x='125' y='22' width='95' height='48' rx='8' fill='#DB2777'/><text x='172' y='42' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Saat Kelas (Tatap Muka)</text><text x='172' y='56' fill='#FFFFFF' font-size='8' text-anchor='middle'>Diskusi & HOTS</text><path d='M 223 46 L 239 46' stroke='#1E293B' stroke-width='2'/><rect x='242' y='22' width='90' height='48' rx='8' fill='#059669'/><text x='287' y='42' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Pasca-Kelas</text><text x='287' y='56' fill='#FDE047' font-size='8' text-anchor='middle'>Refleksi & Transfer</text></svg></div>Jika hasil kuis awal pra-kelas menunjukkan 70% siswa belum memahami konsep dasar turunan fungsi trigonometri, tindakan pedagogis yang paling tepat dilakukan guru pada sesi tatap muka adalah...",
            ans: "Melakukan klarifikasi miskonsepsi secara singkat melalui diskusi terbimbing sebelum masuk ke pemecahan soal HOTS.",
            opts: cleanAndValidateOptions([
                { text: "Melakukan klarifikasi miskonsepsi secara singkat melalui diskusi terbimbing sebelum masuk ke pemecahan soal HOTS.", score: 1 },
                { text: "Mengulang pemutaran video pembelajaran berdurasi 45 menit penuh selama jam pelajaran tatap muka.", score: 0 },
                { text: "Tetap memaksa seluruh siswa mengerjakan soal olimpiade tingkat lanjut tanpa penguatan konsep.", score: 0 },
                { text: "Membatalkan seluruh kegiatan kolaborasi kelompok dan menggantinya dengan mencatat rumus di papan tulis.", score: 0 },
                { text: "Memberikan sanksi pengurangan nilai kepada 70% siswa yang memperoleh skor rendah pada kuis awal.", score: 0 }
            ]),
            exp: "Keunggulan <strong>Flipped Classroom</strong> adalah data diagnostik pra-kelas memungkinkan guru memetakan miskonsepsi lebih awal, sehingga waktu tatap muka difokuskan pada klarifikasi konsep yang sulit dan pendalaman keterampilan berpikir tingkat tinggi (HOTS).",
            cat: "Pedagogik SMA - Model Pembelajaran (Flipped Classroom)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PEMBELAJARAN TEMATIK / LINTAS DISIPLIN SMA):</strong><br>Dalam projek penguatan profil pelajar Pancasila dan pembelajaran terpadu di kelas X SMA dengan tema <em>Perubahan Iklim dan Ketahanan Pangan Lokal</em>, guru Geografi, Biologi, dan Matematika berkolaborasi menyusun modul ajar terintegrasi. Prinsip utama pembelajaran tematik/terpadu pada jenjang SMA agar tidak kehilangan kedalaman keilmuan masing-masing mata pelajaran adalah...",
            ans: "Menjadikan tema sebagai payung konteks yang mengaitkan capaian pembelajaran spesifik tiap disiplin ilmu secara bermakna.",
            opts: cleanAndValidateOptions([
                { text: "Menjadikan tema sebagai payung konteks yang mengaitkan capaian pembelajaran spesifik tiap disiplin ilmu secara bermakna.", score: 1 },
                { text: "Melebur seluruh materi Biologi, Geografi, dan Matematika menjadi satu mata pelajaran tanpa batas konsep.", score: 0 },
                { text: "Menghilangkan penilaian formatif tiap mata pelajaran dan hanya mengambil satu nilai sikap kelompok.", score: 0 },
                { text: "Membagi tema secara terpisah sehingga tiap guru mengajar tanpa koordinasi tujuan pembelajaran.", score: 0 },
                { text: "Mengutamakan hafalan istilah lintas disiplin tanpa analisis data maupun fenomena nyata.", score: 0 }
            ]),
            exp: "Pada jenjang SMA, pembelajaran tematik/lintas disiplin (interdisipliner) menggunakan tema besar sebagai pemersatu konteks, sementara setiap mata pelajaran tetap menjaga kedalaman konsep dan capaian pembelajaran (CP) esensialnya.",
            cat: "Pedagogik SMA - Model Pembelajaran (Tematik Terpadu)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PEMBELAJARAN BERDIFERENSIASI):</strong><br>Pak Dimas, guru Sejarah kelas XI SMA, akan mengajarkan materi Perlawanan Bangsa Indonesia terhadap Kolonialisme. Setelah melakukan asesmen diagnostik awal, ia menemukan siswa memiliki minat beragam: kelompok pertama menyukai analisis dokumen arsip, kelompok kedua menyukai seni visual, dan kelompok ketiga gemar bercerita lisan. Pak Dimas membebaskan siswa memilih bentuk tugas akhir berupa esai analisis, komik sejarah, atau siniar (<em>podcast</em>) dengan rubrik kriteria esensial yang sama. Strategi diferensiasi yang diterapkan Pak Dimas adalah...",
            ans: "Diferensiasi produk berdasarkan minat belajar peserta didik.",
            opts: cleanAndValidateOptions([
                { text: "Diferensiasi produk berdasarkan minat belajar peserta didik.", score: 1 },
                { text: "Diferensiasi lingkungan belajar berdasarkan kesiapan akademik.", score: 0 },
                { text: "Diferensiasi konten dengan menurunkan standar kompetensi bagi kelompok siniar.", score: 0 },
                { text: "Diferensiasi proses dengan memisahkan ruang kelas secara permanen.", score: 0 },
                { text: "Homogenisasi evaluasi agar seluruh siswa menghasilkan format tugas identik.", score: 0 }
            ]),
            exp: "<strong>Diferensiasi produk</strong> memberikan variasi pilihan wujud hasil belajar (esai, komik, podcast) yang selaras dengan minat siswa, namun tetap mengacu pada rubrik kualitas dan tujuan pembelajaran yang setara.",
            cat: "Pedagogik SMA - Pembelajaran Berdiferensiasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (UDL - UNIVERSAL DESIGN FOR LEARNING):</strong><br>Di kelas X SMA inklusif terdapat seorang peserta didik dengan hambatan penglihatan (<em>low vision</em>) dan beberapa siswa dengan gaya belajar auditori maupun visual. Saat mengajarkan materi Struktur Atom dalam pelajaran Kimia, Bu Sinta menyediakan model atom 3D taktil yang dapat diraba, salindia berfont besar dengan kontras tinggi, serta rekaman audio penjelasan konsep. Prinsip <em>Universal Design for Learning</em> (UDL) yang diimplementasikan Bu Sinta adalah...",
            ans: "Multiple Means of Representation (beragam cara penyajian informasi dan materi ajar).",
            opts: cleanAndValidateOptions([
                { text: "Multiple Means of Representation (beragam cara penyajian informasi dan materi ajar).", score: 1 },
                { text: "Multiple Means of Action and Expression (beragam cara siswa menunjukkan hasil belajar).", score: 0 },
                { text: "Single Standard Assessment (penyeragaman instrumen tes berbasis kertas cetak).", score: 0 },
                { text: "Segregated Remediation (pemisahan siswa berkebutuhan khusus ke ruang terisolasi).", score: 0 },
                { text: "Uniform Lecture Delivery (penyampaian ceramah tunggal tanpa alat peraga).", score: 0 }
            ]),
            exp: "Tiga prinsip utama <strong>Universal Design for Learning (UDL)</strong> adalah: (1) <em>Multiple Means of Engagement</em> (keterlibatan/motivasi), (2) <em>Multiple Means of Representation</em> (penyajian konten multi-indera: visual, audio, taktil), dan (3) <em>Multiple Means of Action & Expression</em> (cara mengekspresikan pemahaman).",
            cat: "Pedagogik SMA - Pembelajaran Inklusif (UDL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TaRL - TEACHING AT THE RIGHT LEVEL):</strong><br>Hasil asesmen awal numerasi pada kelas X SMA menunjukkan bahwa pada materi Fungsi Kuadrat, 10 siswa belum menguasai operasi aljabar dasar, 18 siswa sudah memahami pemfaktoran persamaan kuadrat, dan 8 siswa telah mampu menganalisis pergeseran grafik fungsi kuadrat. Pak Fajar menerapkan pendekatan <em>Teaching at the Right Level</em> (TaRL). Langkah pembelajaran yang paling sesuai adalah...",
            ans: "Mengelompokkan siswa secara fleksibel sesuai tingkat capaian aktualnya untuk memberikan scaffolding yang tepat sasaran.",
            opts: cleanAndValidateOptions([
                { text: "Mengelompokkan siswa secara fleksibel sesuai tingkat capaian aktualnya untuk memberikan scaffolding yang tepat sasaran.", score: 1 },
                { text: "Mengajar seluruh kelas dengan kecepatan tinggi mengikuti 8 siswa yang sudah mahir agar silabus cepat selesai.", score: 0 },
                { text: "Memberikan label permanen 'kelompok lambat' kepada 10 siswa selama satu tahun ajaran penuh.", score: 0 },
                { text: "Menurunkan KKM secara sepihak bagi 10 siswa tersebut tanpa memberikan pendampingan konsep aljabar.", score: 0 },
                { text: "Meminta 10 siswa yang belum mahir belajar mandiri di perpustakaan sementara guru mengajar kelompok mahir.", score: 0 }
            ]),
            exp: "Pendekatan <strong>Teaching at the Right Level (TaRL)</strong> berfokus pada tingkat kemampuan aktual peserta didik (bukan semata usia atau tingkatan kelas) melalui asesmen awal, pengelompokan dinamis/fleksibel, dan pemberian bantuan bertahap (<em>scaffolding</em>) sesuai level kesiapannya.",
            cat: "Pedagogik SMA - Pembelajaran Berdiferensiasi (TaRL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PBL):</strong><br>Pak Yoga, guru Biologi kelas XII SMA, menyajikan data kasus resistensi antibiotik di rumah sakit akibat penggunaan obat yang tidak sesuai resep. Setelah siswa merumuskan masalah, beberapa kelompok tampak kebingungan menghubungkan mekanisme mutasi bakteri dengan seleksi alam. Tindakan fasilitatif yang paling tepat sesuai fase ketiga PBL (<em>membimbing penyelidikan individual maupun kelompok</em>) adalah...",
            ans: "Memberikan pertanyaan pemantik dan sumber referensi jurnal ilmiah yang relevan agar siswa menemukan keterkaitan konsep secara mandiri.",
            opts: cleanAndValidateOptions([
                { text: "Memberikan pertanyaan pemantik dan sumber referensi jurnal ilmiah yang relevan agar siswa menemukan keterkaitan konsep secara mandiri.", score: 1 },
                { text: "Langsung mendiktekan jawaban lengkap mengenai mekanisme mutasi bakteri untuk disalin ke laporan kelompok.", score: 0 },
                { text: "Menghentikan diskusi kelompok dan menggantinya dengan ulangan harian mendadak tentang evolusi.", score: 0 },
                { text: "Membiarkan kelompok kebingungan tanpa arahan hingga jam pelajaran berakhir demi melatih kemandirian.", score: 0 },
                { text: "Memindahkan seluruh siswa yang kebingungan ke satu kelompok baru tanpa bimbingan guru.", score: 0 }
            ]),
            exp: "Pada fase membimbing penyelidikan dalam <strong>PBL</strong>, guru berperan sebagai fasilitator kognitif yang memberikan <em>scaffolding</em> berupa pertanyaan pemantik (probing questions) dan akses sumber belajar tanpa mengambil alih proses berpikir siswa.",
            cat: "Pedagogik SMA - Model Pembelajaran (PBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PjBL):</strong><br>Pada mata pelajaran Bahasa Inggris kelas XI SMA, Bu Clara merancang proyek pembuatan kampanye digital anti-perundungan siber (<em>cyberbullying</em>) menggunakan teks persuasi multimodal. Di akhir proyek, beberapa kelompok hanya mempresentasikan poster tanpa merefleksikan proses pembuatan maupun dampak pesan mereka. Evaluasi perbaikan yang harus dilakukan Bu Clara berdasarkan sintaks terakhir PjBL adalah...",
            ans: "Memfasilitasi sesi refleksi pengalaman belajar dan evaluasi proses serta dampak produk secara kolaboratif.",
            opts: cleanAndValidateOptions([
                { text: "Memfasilitasi sesi refleksi pengalaman belajar dan evaluasi proses serta dampak produk secara kolaboratif.", score: 1 },
                { text: "Menghapus tahap presentasi karya agar waktu belajar lebih banyak digunakan untuk latihan tata bahasa.", score: 0 },
                { text: "Menilai keindahan desain grafis semata tanpa memeriksa kebenaran struktur teks persuasi.", score: 0 },
                { text: "Meminta siswa mengulang pembuatan proyek dari awal di rumah tanpa umpan balik rubrik.", score: 0 },
                { text: "Memberikan nilai maksimal yang sama kepada semua anggota kelompok tanpa meninjau kontribusi individu.", score: 0 }
            ]),
            exp: "Sintaks keenam (terakhir) dalam <strong>Project-Based Learning (PjBL)</strong> adalah <em>evaluasi pengalaman belajar</em>, di mana guru dan peserta didik melakukan refleksi terhadap aktivitas, tantangan, strategi pemecahan masalah, dan hasil proyek yang telah dijalankan.",
            cat: "Pedagogik SMA - Model Pembelajaran (PjBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (DISCOVERY LEARNING):</strong><br>Dalam pembelajaran Geografi kelas X SMA tentang fenomena tektonisme, Pak Ridwan menampilkan peta sebaran gunung api aktif dan titik episentrum gempa bumi di Indonesia. Siswa tampak terkejut melihat pola garis lengkung yang berimpit antara jalur gunung api dan zona gempa, lalu mulai mengajukan pertanyaan mengapa hal tersebut terjadi. Pada sintaks <em>Discovery Learning</em>, kondisi psikologis dan kognitif ini merupakan hasil dari tahap...",
            ans: "Stimulation (pemberian rangsangan) yang memicu konflik kognitif dan rasa ingin tahu.",
            opts: cleanAndValidateOptions([
                { text: "Stimulation (pemberian rangsangan) yang memicu konflik kognitif dan rasa ingin tahu.", score: 1 },
                { text: "Generalization (penarikan kesimpulan) berdasarkan teori lempeng tektonik.", score: 0 },
                { text: "Verification (pembuktian) menggunakan data seismograf historis.", score: 0 },
                { text: "Data processing (pengolahan data) menggunakan perangkat lunak pemetaan.", score: 0 },
                { text: "Evaluasi sumatif akhir semester untuk mengukur ketuntasan belajar.", score: 0 }
            ]),
            exp: "Tahap <strong>Stimulation</strong> dalam <em>Discovery Learning</em> bertujuan menghadapkan siswa pada fenomena atau data yang menimbulkan kebingungan/rasa penasaran (<em>cognitive disequilibrium</em>) sehingga mereka terdorong menyelidikinya.",
            cat: "Pedagogik SMA - Model Pembelajaran (Discovery)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (JIGSAW):</strong><br>Bu Maya menerapkan model <em>Jigsaw</em> pada pelajaran Sejarah Indonesia kelas XII SMA. Saat sesi diskusi kembali di kelompok asal, tampak seorang siswa dari kelompok ahli subtopik 'Demokrasi Terpimpin' menyampaikan penjelasan yang kurang lengkap kepada teman-temannya. Langkah intervensi pedagogis paling tepat yang dilakukan Bu Maya adalah...",
            ans: "Melakukan klarifikasi konseptual secara klasikal di akhir sesi dan melengkapi lembar rangkuman konfirmasi.",
            opts: cleanAndValidateOptions([
                { text: "Melakukan klarifikasi konseptual secara klasikal di akhir sesi dan melengkapi lembar rangkuman konfirmasi.", score: 1 },
                { text: "Menegur siswa tersebut di depan seluruh kelas karena dianggap gagal menjadi anggota kelompok ahli.", score: 0 },
                { text: "Membatalkan metode Jigsaw dan mengulang seluruh pembelajaran dengan metode ceramah penuh.", score: 0 },
                { text: "Membiarkan miskonsepsi tersebut berkembang agar siswa belajar menerima kesalahan temannya.", score: 0 },
                { text: "Mengurangi nilai seluruh anggota kelompok asal secara langsung tanpa memberi kesempatan perbaikan.", score: 0 }
            ]),
            exp: "Kelemahan potensial model <strong>Jigsaw</strong> adalah terjadinya miskonsepsi saat penjelasan antar-teman (<em>peer teaching</em>). Oleh karena itu, guru wajib melakukan pemantauan berkeliling dan memberikan <strong>penguatan/konfirmasi konsep</strong> di akhir pembelajaran.",
            cat: "Pedagogik SMA - Model Pembelajaran (Jigsaw)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (CTL):</strong><br>Pak Bima, guru Kimia kelas XI SMA, ingin mengajarkan konsep larutan penyangga (<em>buffer</em>) menggunakan pendekatan <em>Contextual Teaching and Learning</em> (CTL). Untuk mengaktifkan komponen <em>modeling</em> (pemodelan) dan <em>inquiry</em> (inkuiri), kegiatan pembelajaran yang paling efektif adalah...",
            ans: "Mendemonstrasikan pengukuran pH cairan darah buatan saat ditambah sedikit asam/basa, lalu meminta siswa menyelidiki mekanisme kesetimbangannya.",
            opts: cleanAndValidateOptions([
                { text: "Mendemonstrasikan pengukuran pH cairan darah buatan saat ditambah sedikit asam/basa, lalu meminta siswa menyelidiki mekanisme kesetimbangannya.", score: 1 },
                { text: "Menuliskan rumus \\( [\\text{H}^+] = K_a \\frac{n_{\\text{asam}}}{n_{\\text{garam}}} \\) di papan tulis lalu meminta siswa menghafalnya.", score: 0 },
                { text: "Memberikan 20 soal hitungan pH larutan penyangga untuk dikerjakan secara individu dari buku paket.", score: 0 },
                { text: "Membacakan artikel tentang fungsi ginjal tanpa mengaitkannya dengan reaksi kesetimbangan ion.", score: 0 },
                { text: "Menugaskan siswa menyalin tabel tetapan ionisasi asam lemah dari lampiran buku teks.", score: 0 }
            ]),
            exp: "Komponen <strong>modeling</strong> dalam CTL menghadirkan contoh atau demonstrasi nyata yang dapat diamati/ditiru, sedangkan <strong>inquiry</strong> mendorong siswa menemukan prinsip ilmiah di balik fenomena kontekstual tersebut (seperti sistem penyangga karbonat dalam darah).",
            cat: "Pedagogik SMA - Model Pembelajaran (CTL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (FLIPPED CLASSROOM):</strong><br>Bu Rina menerapkan <em>Flipped Classroom</em> pada kelas XI SMA di wilayah yang sebagian siswanya memiliki keterbatasan kuota internet di rumah. Beberapa siswa mengeluhkan tidak dapat memutar video pembelajaran beresolusi tinggi yang diunggah di platform daring. Solusi inklusif dan adaptif yang paling tepat dilakukan Bu Rina adalah...",
            ans: "Menyediakan alternatif bahan ajar luring berupa ringkasan cetak bergambar, salinan video di komputer perpustakaan, atau file terkompresi ringan.",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan alternatif bahan ajar luring berupa ringkasan cetak bergambar, salinan video di komputer perpustakaan, atau file terkompresi ringan.", score: 1 },
                { text: "Tetap mewajibkan menonton video beresolusi tinggi dan mencatat pelanggaran bagi siswa yang tidak menonton.", score: 0 },
                { text: "Menghentikan penerapan Flipped Classroom sepenuhnya dan kembali ke metode dikte catatan di kelas.", score: 0 },
                { text: "Meminta siswa yang terkendala kuota untuk tidak mengikuti diskusi kelompok pada pertemuan berikutnya.", score: 0 },
                { text: "Menyuruh siswa membeli paket internet tambahan menggunakan uang kas kelas tanpa persetujuan orang tua.", score: 0 }
            ]),
            exp: "Esensi <strong>Flipped Classroom</strong> adalah memindahkan tahap transfer pengetahuan awal ke luar jam tatap muka—tidak harus selalu lewat video daring berkuota besar, melainkan dapat difasilitasi melalui modul cetak terstruktur atau media luring agar adil bagi semua siswa.",
            cat: "Pedagogik SMA - Model Pembelajaran (Flipped Classroom)"
        },
        {
            type: "BINARY",
            q: "Perhatikan diagram kerangka <em>Universal Design for Learning</em> (UDL) dalam kelas inklusif SMA berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='120' viewBox='0 0 330 120' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='15' width='95' height='85' rx='8' fill='#EEF2FF' stroke='#4F46E5' stroke-width='2'/><text x='57' y='38' fill='#312E81' font-size='9' font-weight='bold' text-anchor='middle'>ENGAGEMENT</text><text x='57' y='54' fill='#1E293B' font-size='8' text-anchor='middle'>Mengapa belajar?</text><text x='57' y='68' fill='#4338CA' font-size='8' text-anchor='middle'>Pilihan topik &</text><text x='57' y='80' fill='#4338CA' font-size='8' text-anchor='middle'>relevansi nyata</text><rect x='117' y='15' width='95' height='85' rx='8' fill='#FCE7F3' stroke='#DB2777' stroke-width='2'/><text x='164' y='38' fill='#831843' font-size='9' font-weight='bold' text-anchor='middle'>REPRESENTATION</text><text x='164' y='54' fill='#1E293B' font-size='8' text-anchor='middle'>Apa yang dipelajari?</text><text x='164' y='68' fill='#9D174D' font-size='8' text-anchor='middle'>Teks, audio, visual,</text><text x='164' y='80' fill='#9D174D' font-size='8' text-anchor='middle'>grafik & taktil</text><rect x='224' y='15' width='95' height='85' rx='8' fill='#FEF3C7' stroke='#D97706' stroke-width='2'/><text x='271' y='38' fill='#78350F' font-size='9' font-weight='bold' text-anchor='middle'>ACTION & EXPR.</text><text x='271' y='54' fill='#1E293B' font-size='8' text-anchor='middle'>Bagaimana unjuk kerja?</text><text x='271' y='68' fill='#92400E' font-size='8' text-anchor='middle'>Lisan, tulisan,</text><text x='271' y='80' fill='#92400E' font-size='8' text-anchor='middle'>portofolio & digital</text></svg></div>Seorang siswa dengan disleksia di kelas XI SMA mengalami kesulitan menuliskan gagasan analisis sastra dalam bentuk esai panjang berbatas waktu ketat, tetapi sangat fasih menyampaikan analisis kritis secara lisan maupun peta konsep visual. Berdasarkan diagram UDL di atas, penyesuaian yang paling tepat dilakukan guru Bahasa Indonesia adalah...",
            ans: "Menerapkan prinsip Action & Expression dengan mengizinkan siswa mempresentasikan analisis melalui peta konsep dan rekaman penjelasan lisan.",
            opts: cleanAndValidateOptions([
                { text: "Menerapkan prinsip Action & Expression dengan mengizinkan siswa mempresentasikan analisis melalui peta konsep dan rekaman penjelasan lisan.", score: 1 },
                { text: "Memberikan nilai nol pada komponen menulis karena siswa tidak mampu menyelesaikan esai sesuai batas waktu.", score: 0 },
                { text: "Membebaskan siswa tersebut dari seluruh tugas analisis sastra agar tidak merasa terbebani.", score: 0 },
                { text: "Meminta siswa menyalin ulang contoh esai milik teman sebangku agar memperoleh nilai ketuntasan.", score: 0 },
                { text: "Menyarankan siswa pindah ke sekolah luar biasa karena dianggap tidak mampu mengikuti standar SMA.", score: 0 }
            ]),
            exp: "Prinsip <strong>Multiple Means of Action and Expression</strong> dalam UDL memastikan hambatan motorik atau pemrosesan bahasa tulis (seperti disleksia) tidak menghalangi siswa menunjukkan penguasaan kognitifnya melalui moda ekspresi alternatif yang setara.",
            cat: "Pedagogik SMA - Pembelajaran Inklusif (UDL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TaRL):</strong><br>Dalam pembelajaran Bahasa Inggris kelas X SMA pada keterampilan <em>Reading Comprehension</em>, hasil asesmen awal menunjukkan variasi tingkat kemampuan literasi siswa dari level dasar (memahami kosakata dan kalimat sederhana) hingga level mahir (menganalisis argumen tersirat dalam teks editorial). Implementasi <em>Teaching at the Right Level</em> (TaRL) yang paling akurat dalam merancang kegiatan inti adalah...",
            ans: "Menyediakan teks bacaan bertingkat (leveled texts) dengan topik sama namun kompleksitas sintaksis berbeda sesuai kelompok capaian siswa.",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan teks bacaan bertingkat (leveled texts) dengan topik sama namun kompleksitas sintaksis berbeda sesuai kelompok capaian siswa.", score: 1 },
                { text: "Memberikan satu teks editorial akademis tingkat universitas kepada seluruh siswa tanpa bantuan glosarium.", score: 0 },
                { text: "Memberikan teks bacaan tingkat sekolah dasar kepada seluruh siswa kelas X agar semua mendapat nilai 100.", score: 0 },
                { text: "Memisahkan siswa berkemampuan dasar ke luar kelas setiap jam pelajaran Bahasa Inggris berlangsung.", score: 0 },
                { text: "Hanya menilai kemampuan membaca nyaring (pronunciation) tanpa mengukur pemahaman isi bacaan.", score: 0 }
            ]),
            exp: "Dalam <strong>TaRL</strong>, materi dan aktivitas disesuaikan dengan tingkat kesiapan aktual siswa (<em>leveled materials</em>), sehingga setiap kelompok mendapatkan tantangan yang berada tepat pada <em>Zone of Proximal Development</em> (ZPD) mereka.",
            cat: "Pedagogik SMA - Pembelajaran Berdiferensiasi (TaRL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PEMBELAJARAN BERDIFERENSIASI):</strong><br>Bu Tari, guru Matematika kelas XI SMA, mengajarkan materi Matriks dan Transformasi Geometri. Untuk memfasilitasi perbedaan kesiapan belajar (<em>readiness</em>), Bu Tari menyiapkan tiga jenis Lembar Kerja Peserta Didik (LKPD): LKPD A berisi panduan langkah demi langkah dengan bantuan ilustrasi koordinat, LKPD B berisi soal aplikasi standar tanpa panduan langkah, dan LKPD C berisi soal pembuktian komposisi transformasi \\( T_2 \\circ T_1 \\). Strategi ini merupakan bentuk...",
            ans: "Diferensiasi proses melalui pemberian scaffolding bertingkat sesuai tingkat kesiapan belajar.",
            opts: cleanAndValidateOptions([
                { text: "Diferensiasi proses melalui pemberian scaffolding bertingkat sesuai tingkat kesiapan belajar.", score: 1 },
                { text: "Diferensiasi lingkungan fisik kelas dengan membedakan fasilitas meja dan kursi siswa.", score: 0 },
                { text: "Diskriminasi akademik dengan memberikan soal yang lebih mudah bagi siswa yang malas belajar.", score: 0 },
                { text: "Diferensiasi produk akhir karena setiap siswa mengumpulkan jenis proyek seni yang berbeda.", score: 0 },
                { text: "Pembelajaran kompetitif murni yang membandingkan peringkat antarsiswa secara terbuka.", score: 0 }
            ]),
            exp: "<strong>Diferensiasi proses</strong> berdasarkan <em>readiness</em> (kesiapan belajar) dilakukan dengan memvariasikan tingkat dukungan/bantuan (<em>scaffolding</em>) dan kompleksitas aktivitas pengolahan konsep agar setiap siswa dapat mencapai tujuan pembelajaran.",
            cat: "Pedagogik SMA - Pembelajaran Berdiferensiasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PBL):</strong><br>Pak Danu, guru PPKn kelas XII SMA, menggunakan model <em>Problem-Based Learning</em> (PBL) pada materi perlindungan dan penegakan hukum di Indonesia. Setelah setiap kelompok mempresentasikan rancangan solusi atas kasus pelanggaran hak cipta digital, langkah penutup yang wajib dilakukan Pak Danu agar pembelajaran memenuhi sintaks akhir PBL adalah...",
            ans: "Memandu siswa menganalisis kekuatan dan kelemahan solusi tiap kelompok serta merefleksikan proses berpikir mereka.",
            opts: cleanAndValidateOptions([
                { text: "Memandu siswa menganalisis kekuatan dan kelemahan solusi tiap kelompok serta merefleksikan proses berpikir mereka.", score: 1 },
                { text: "Menutup pelajaran segera setelah kelompok terakhir selesai berbicara karena waktu bel berbunyi.", score: 0 },
                { text: "Memilih satu kelompok pemenang saja dan menyatakan solusi kelompok lainnya salah total.", score: 0 },
                { text: "Memberikan ceramah baru tentang pasal-pasal hukum pidana yang tidak berkaitan dengan kasus.", score: 0 },
                { text: "Menugaskan siswa menyalin ulang makalah kelompok terbaik ke dalam buku catatan masing-masing.", score: 0 }
            ]),
            exp: "Sintaks kelima (terakhir) dalam <strong>PBL</strong> adalah <em>menganalisis dan mengevaluasi proses pemecahan masalah</em>, di mana guru membantu siswa melakukan refleksi dan evaluasi terhadap investigasi dan kelayakan solusi yang telah dikembangkan.",
            cat: "Pedagogik SMA - Model Pembelajaran (PBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PjBL):</strong><br>Dalam pembelajaran Prakarya dan Kewirausahaan (PKWU) kelas XI SMA, Bu Lila menerapkan <em>Project-Based Learning</em> untuk menciptakan produk olahan pangan fungsional berbasis bahan lokal. Pada tahap awal, Bu Lila mengajukan pertanyaan esensial: <em>'Bagaimana mengolah umbi lokal daerah kita menjadi camilan sehat bernilai jual tinggi tanpa pengawet sintetis?'</em> Karakteristik pertanyaan mendasar (<em>driving question</em>) dalam PjBL yang terpenuhi adalah...",
            ans: "Bersifat terbuka, menantang, autentik, dan tidak dapat dijawab hanya dengan satu kalimat hafalan.",
            opts: cleanAndValidateOptions([
                { text: "Bersifat terbuka, menantang, autentik, dan tidak dapat dijawab hanya dengan satu kalimat hafalan.", score: 1 },
                { text: "Bersifat tertutup dengan satu jawaban pasti yang sudah tercantum di glosarium buku teks.", score: 0 },
                { text: "Berorientasi pada kecepatan menyalin resep masakan dari internet tanpa uji coba.", score: 0 },
                { text: "Hanya dapat dikerjakan oleh siswa yang memiliki peralatan dapur industri di rumahnya.", score: 0 },
                { text: "Terlepas dari capaian pembelajaran kewirausahaan dan analisis perhitungan harga pokok produksi.", score: 0 }
            ]),
            exp: "Pertanyaan mendasar (<em>essential/driving question</em>) dalam <strong>PjBL</strong> harus bersifat terbuka (<em>open-ended</em>), provokatif secara intelektual, berakar pada konteks nyata, dan mengarahkan siswa pada penyelidikan serta penciptaan karya.",
            cat: "Pedagogik SMA - Model Pembelajaran (PjBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (DISCOVERY LEARNING):</strong><br>Pak Rudi, guru Fisika kelas X SMA, membimbing siswa menemukan hubungan antara gaya pegas (\\( F \\)) dan pertambahan panjang pegas (\\( \\Delta x \\)) melalui percobaan beban gantung. Setelah siswa mengolah data grafik \\( F \\) terhadap \\( \\Delta x \\) dan membuktikan bahwa kemiringan grafik bernilai konstan (\\( k = \\frac{F}{\\Delta x} \\)), tahap akhir <em>Discovery Learning</em> yang harus difasilitasi Pak Rudi adalah...",
            ans: "Generalization (menarik simpulan prinsip Hukum Hooke yang berlaku umum pada batas elastisitas pegas).",
            opts: cleanAndValidateOptions([
                { text: "Generalization (menarik simpulan prinsip Hukum Hooke yang berlaku umum pada batas elastisitas pegas).", score: 1 },
                { text: "Stimulation (menampilkan video jembatan gantung yang bergoyang tertiup angin).", score: 0 },
                { text: "Problem statement (merumuskan hipotesis awal sebelum menimbang beban).", score: 0 },
                { text: "Data collection (mencatat panjang awal dan panjang akhir pegas pada mistar).", score: 0 },
                { text: "Pre-test diagnostik untuk mengetahui kemampuan operasi pecahan siswa.", score: 0 }
            ]),
            exp: "Tahap keenam (terakhir) dalam <strong>Discovery Learning</strong> adalah <em>Generalization</em> (menarik kesimpulan/generalisasi), yakni merumuskan prinsip atau hukum umum yang berlaku untuk semua kejadian serupa berdasarkan hasil verifikasi.",
            cat: "Pedagogik SMA - Model Pembelajaran (Discovery)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (JIGSAW):</strong><br>Pak Anton hendak menerapkan model kooperatif tipe <em>Jigsaw</em> pada mata pelajaran Sosiologi kelas X SMA dengan materi Lembaga Sosial (Lembaga Keluarga, Pendidikan, Ekonomi, Politik, dan Agama). Agar pelaksanaan <em>Jigsaw</em> berjalan efektif dan adil, prinsip pembagian anggota dalam kelompok asal yang harus diperhatikan Pak Anton adalah...",
            ans: "Setiap kelompok asal beranggotakan 5 siswa dengan latar belakang kemampuan akademik dan jenis kelamin yang heterogen.",
            opts: cleanAndValidateOptions([
                { text: "Setiap kelompok asal beranggotakan 5 siswa dengan latar belakang kemampuan akademik dan jenis kelamin yang heterogen.", score: 1 },
                { text: "Mengelompokkan seluruh siswa berprestasi tinggi dalam satu kelompok asal agar diskusi cepat selesai.", score: 0 },
                { text: "Membiarkan siswa memilih teman akrabnya sendiri sehingga terbentuk kelompok yang eksklusif.", score: 0 },
                { text: "Menugaskan satu kelompok asal hanya mempelajari satu jenis lembaga sosial tanpa berinteraksi dengan kelompok lain.", score: 0 },
                { text: "Menghilangkan kuis individu di akhir pelajaran karena seluruh nilai diambil dari skor kelompok ahli.", score: 0 }
            ]),
            exp: "Dalam pembelajaran kooperatif tipe <strong>Jigsaw</strong>, kelompok asal wajib dibentuk secara <strong>heterogen</strong> (kemampuan, gender, latar belakang) dengan jumlah anggota sesuai jumlah subtopik, serta diakhiri dengan kuis individu untuk menjamin akuntabilitas pribadi.",
            cat: "Pedagogik SMA - Model Pembelajaran (Jigsaw)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (CTL):</strong><br>Bu Wulan, guru Bahasa Indonesia kelas X SMA, menerapkan pendekatan <em>Contextual Teaching and Learning</em> (CTL) pada materi Teks Laporan Hasil Observasi (LHO). Ia mengajak siswa mengamati keanekaragaman tanaman obat di taman sekolah, mewawancarai petugas kebun, menyusun laporan ilmiah, dan di akhir sesi meminta siswa menuliskan jurnal tentang perubahan pemahaman dan keterampilan yang mereka alami. Komponen CTL yang tercermin pada kegiatan penulisan jurnal tersebut adalah...",
            ans: "Reflection (refleksi atas pengalaman dan makna pembelajaran yang baru dikonstruksi).",
            opts: cleanAndValidateOptions([
                { text: "Reflection (refleksi atas pengalaman dan makna pembelajaran yang baru dikonstruksi).", score: 1 },
                { text: "Modeling (peniruan contoh struktur teks dari buku pegangan guru).", score: 0 },
                { text: "Questioning (kegiatan bertanya untuk menggali informasi dari narasumber).", score: 0 },
                { text: "Constructivism (membangun konsep awal sebelum melakukan pengamatan lapangan).", score: 0 },
                { text: "Authentic Assessment (penilaian portofolio produk laporan akhir).", score: 0 }
            ]),
            exp: "Komponen <strong>Reflection</strong> dalam CTL merupakan cara berpikir ke belakang tentang apa yang baru dipelajari atau dilakukan, sehingga siswa mengendapkan pengetahuan baru sebagai struktur kognitif yang bermakna.",
            cat: "Pedagogik SMA - Model Pembelajaran (CTL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (FLIPPED CLASSROOM):</strong><br>Dalam pembelajaran Informatika kelas XI SMA tentang algoritma pengurutan data (<em>sorting</em>), Pak Gilang menerapkan <em>Flipped Classroom</em>. Siswa mempelajari simulasi animasi <em>Bubble Sort</em> dan <em>Selection Sort</em> di rumah melalui LMS. Saat pertemuan tatap muka di laboratorium komputer, aktivitas yang paling mencerminkan esensi <em>Flipped Classroom</em> adalah...",
            ans: "Siswa berkolaborasi menulis kode program, membandingkan kompleksitas waktu eksekusi, dan melakukan debugging bersama guru.",
            opts: cleanAndValidateOptions([
                { text: "Siswa berkolaborasi menulis kode program, membandingkan kompleksitas waktu eksekusi, dan melakukan debugging bersama guru.", score: 1 },
                { text: "Guru membacakan kembali definisi algoritma pengurutan dari salindia selama 60 menit penuh.", score: 0 },
                { text: "Siswa diminta menyalin kode program dari papan tulis ke buku tulis tanpa menyalakan komputer.", score: 0 },
                { text: "Guru menayangkan ulang animasi yang sama persis dengan yang sudah diunggah di LMS.", score: 0 },
                { text: "Siswa mengerjakan kuis pilihan ganda hafalan istilah pemrograman secara diam tanpa diskusi.", score: 0 }
            ]),
            exp: "Pada <strong>Flipped Classroom</strong>, ranah kognitif tingkat rendah (memahami/mengingat konsep dasar) diselesaikan sebelum kelas, sementara jam tatap muka digunakan secara optimal untuk ranah kognitif tinggi (menerapkan, menganalisis, mengevaluasi, dan mencipta).",
            cat: "Pedagogik SMA - Model Pembelajaran (Flipped Classroom)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PEMBELAJARAN TEMATIK / TERPADU SMA):</strong><br>Tim guru SMA Negeri Harapan merancang pembelajaran terpadu lintas mata pelajaran (Sejarah, Seni Budaya, dan Sosiologi) dengan tema <em>Akulturasi Budaya pada Arsitektur Bangunan Bersejarah di Kota Tua</em>. Agar asesmen pembelajaran terpadu ini efektif dan tidak membebani siswa dengan tugas yang tumpang tindih, rancangan penilaian yang paling tepat adalah...",
            ans: "Menyusun satu tugas proyek terintegrasi dengan rubrik penilaian bersama yang memuat indikator spesifik tiap mata pelajaran.",
            opts: cleanAndValidateOptions([
                { text: "Menyusun satu tugas proyek terintegrasi dengan rubrik penilaian bersama yang memuat indikator spesifik tiap mata pelajaran.", score: 1 },
                { text: "Memberikan tiga tugas proyek besar yang terpisah dan dikumpulkan pada hari yang sama untuk tiap mapel.", score: 0 },
                { text: "Hanya menggunakan nilai dari guru Sejarah untuk dimasukkan ke rapor Seni Budaya dan Sosiologi.", score: 0 },
                { text: "Menghapus penilaian keterampilan dan hanya mengadakan ujian tertulis pilihan ganda terpisah.", score: 0 },
                { text: "Menilai kelengkapan estetika laporan tanpa mengevaluasi ketepatan analisis historis maupun sosiologis.", score: 0 }
            ]),
            exp: "Dalam pembelajaran tematik/terpadu lintas disiplin, asesmen terintegrasi (<em>integrated assessment</em>) menggunakan satu proyek/produk bermakna yang dinilai menggunakan rubrik multi-indikator sesuai capaian tiap mata pelajaran sehingga efisien dan mendalam.",
            cat: "Pedagogik SMA - Model Pembelajaran (Tematik Terpadu)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PEMBELAJARAN BERDIFERENSIASI):</strong><br>Bu Intan, guru Biologi kelas X SMA, mengajarkan materi Keanekaragaman Hayati dan Ekosistem. Ia menyediakan sumber belajar berupa artikel jurnal lingkungan, infografis interaktif, serta video dokumenter konservasi taman nasional, lalu mempersilakan siswa memilih sumber belajar yang paling sesuai dengan preferensi belajar mereka sebelum berdiskusi. Praktik ini merupakan wujud dari...",
            ans: "Diferensiasi konten berdasarkan profil belajar peserta didik.",
            opts: cleanAndValidateOptions([
                { text: "Diferensiasi konten berdasarkan profil belajar peserta didik.", score: 1 },
                { text: "Diferensiasi produk berdasarkan tingkat kemampuan numerasi siswa.", score: 0 },
                { text: "Penyeragaman sumber belajar agar seluruh siswa membaca teks yang sama persis.", score: 0 },
                { text: "Diferensiasi lingkungan belajar melalui pengaturan suhu dan pencahayaan ruang kelas.", score: 0 },
                { text: "Pengelompokan permanen berdasarkan peringkat nilai rapor semester sebelumnya.", score: 0 }
            ]),
            exp: "<strong>Diferensiasi konten</strong> berfokus pada <em>apa</em> yang dipelajari siswa dan <em>bagaimana</em> akses terhadap materi tersebut disediakan dalam berbagai format (teks, visual/infografis, audiovisual) sesuai profil belajar peserta didik.",
            cat: "Pedagogik SMA - Pembelajaran Berdiferensiasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (UDL - INKLUSIF):</strong><br>Di kelas XII SMA terdapat seorang peserta didik dengan gangguan pemusatan perhatian dan hiperaktivitas (ADHD) serta seorang peserta didik penyandang tunarungu yang menggunakan alat bantu dengar dan membaca gerak bibir. Saat menayangkan video dokumenter sejarah dalam pembelajaran, tindakan guru yang paling sesuai dengan prinsip <em>Universal Design for Learning</em> (UDL) adalah...",
            ans: "Mengaktifkan teks takarir (closed caption) akurat, membagi video menjadi segmen pendek dengan jeda diskusi terstruktur, serta menyediakan transkrip poin utama.",
            opts: cleanAndValidateOptions([
                { text: "Mengaktifkan teks takarir (closed caption) akurat, membagi video menjadi segmen pendek dengan jeda diskusi terstruktur, serta menyediakan transkrip poin utama.", score: 1 },
                { text: "Memutar video berdurasi 60 menit tanpa teks takarir dalam ruangan gelap dan melarang siswa bergerak.", score: 0 },
                { text: "Meminta siswa tunarungu dan siswa ADHD menunggu di luar kelas selama pemutaran video berlangsung.", score: 0 },
                { text: "Mengeraskan volume pengeras suara hingga maksimal agar seluruh siswa di koridor sekolah ikut mendengar.", score: 0 },
                { text: "Mengganti video dengan dikte cepat tanpa menuliskan kata kunci penting di papan tulis.", score: 0 }
            ]),
            exp: "Dalam kerangka <strong>UDL</strong>, penyediaan <em>closed caption</em> dan transkrip mendukung aksesibilitas siswa tunarungu sekaligus membantu fokus auditori-visual, sementara segmentasi durasi dan jeda interaktif mendukung regulasi diri dan perhatian siswa ADHD.",
            cat: "Pedagogik SMA - Pembelajaran Inklusif (UDL)"
        },
        {
            type: "BINARY",
            q: "Perhatikan grafik distribusi capaian asesmen diagnostik awal materi Stoikiometri pada kelas X SMA (36 siswa) berikut:<div style='margin: 12px 0; text-align: center;'><svg width='320' height='135' viewBox='0 0 320 135' xmlns='http://www.w3.org/2000/svg'><line x1='45' y1='105' x2='300' y2='105' stroke='#334155' stroke-width='2'/><line x1='45' y1='15' x2='45' y2='105' stroke='#334155' stroke-width='2'/><rect x='65' y='65' width='55' height='40' fill='#EF4444' rx='4'/><text x='92' y='59' fill='#991B1B' font-size='9' font-weight='bold' text-anchor='middle'>8 Siswa</text><text x='92' y='118' fill='#1E293B' font-size='8' font-weight='bold' text-anchor='middle'>Level Dasar</text><rect x='145' y='25' width='55' height='80' fill='#3B82F6' rx='4'/><text x='172' y='19' fill='#1E40AF' font-size='9' font-weight='bold' text-anchor='middle'>20 Siswa</text><text x='172' y='118' fill='#1E293B' font-size='8' font-weight='bold' text-anchor='middle'>Level Menengah</text><rect x='225' y='65' width='55' height='40' fill='#10B981' rx='4'/><text x='252' y='59' fill='#065F46' font-size='9' font-weight='bold' text-anchor='middle'>8 Siswa</text><text x='252' y='118' fill='#1E293B' font-size='8' font-weight='bold' text-anchor='middle'>Level Mahir</text></svg></div>Berdasarkan data grafik di atas, penerapan prinsip <em>Teaching at the Right Level</em> (TaRL) yang paling tepat dilakukan guru Kimia adalah...",
            ans: "Memberikan penguatan konsep mol dan penyetaraan reaksi pada Level Dasar, latihan stoikiometri standar pada Level Menengah, serta tantangan pereaksi pembatas kompleks pada Level Mahir.",
            opts: cleanAndValidateOptions([
                { text: "Memberikan penguatan konsep mol dan penyetaraan reaksi pada Level Dasar, latihan stoikiometri standar pada Level Menengah, serta tantangan pereaksi pembatas kompleks pada Level Mahir.", score: 1 },
                { text: "Menyamakan seluruh lembar kerja dengan tingkat kesulitan Level Dasar agar tidak ada siswa yang kesulitan.", score: 0 },
                { text: "Meminta 8 siswa Level Dasar mengerjakan soal olimpiade kimia agar termotivasi mengejar ketertinggalan.", score: 0 },
                { text: "Mengabaikan 8 siswa Level Mahir untuk belajar sendiri tanpa tantangan pengayaan apa pun.", score: 0 },
                { text: "Melakukan pengelompokan permanen berdasarkan hasil tes ini hingga ujian akhir kelas XII.", score: 0 }
            ]),
            exp: "Implementasi <strong>TaRL</strong> menuntut pembelajaran yang responsif terhadap distribusi kemampuan aktual siswa: remedi konsep prasyarat bagi kelompok dasar, konsolidasi bagi kelompok menengah, dan pengayaan kompleks bagi kelompok mahir secara dinamis.",
            cat: "Pedagogik SMA - Pembelajaran Berdiferensiasi (TaRL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PBL vs PjBL):</strong><br>Seorang kepala sekolah SMA sedang membina guru-guru dalam memilih model pembelajaran inovatif. Bu Nia (guru Ekonomi) ingin siswanya menganalisis kasus krisis utang negara berkembang dan merumuskan rekomendasi kebijakan fiskal dalam bentuk naskah kebijakan, sedangkan Pak Eko (guru Seni Rupa) ingin siswanya merancang dan memproduksi instalasi seni daur ulang limbah plastik untuk dipamerkan di halaman sekolah. Perbedaan mendasar fokus kedua model tersebut adalah...",
            ans: "Bu Nia menerapkan PBL yang berfokus pada analisis dan pemecahan masalah autentik, sedangkan Pak Eko menerapkan PjBL yang berfokus pada penciptaan produk nyata melalui tahapan proyek.",
            opts: cleanAndValidateOptions([
                { text: "Bu Nia menerapkan PBL yang berfokus pada analisis dan pemecahan masalah autentik, sedangkan Pak Eko menerapkan PjBL yang berfokus pada penciptaan produk nyata melalui tahapan proyek.", score: 1 },
                { text: "Keduanya menerapkan Discovery Learning karena siswa sama-sama mencari informasi dari internet.", score: 0 },
                { text: "Bu Nia menerapkan PjBL karena menghasilkan tulisan, sedangkan Pak Eko menerapkan PBL karena mengatasi masalah sampah.", score: 0 },
                { text: "PBL hanya dapat digunakan pada mata pelajaran ilmu sosial, sedangkan PjBL khusus untuk mata pelajaran seni.", score: 0 },
                { text: "PBL tidak memerlukan kerja kelompok, sedangkan PjBL wajib dikerjakan secara individual di rumah.", score: 0 }
            ]),
            exp: "Meskipun sama-sama berbasis konstruktivisme dan berpusat pada siswa, <strong>PBL</strong> berpusat pada proses investigasi dan pemecahan masalah kompleks (<em>ill-structured problem</em>), sedangkan <strong>PjBL</strong> berujung pada perancangan dan pembuatan artefak/produk nyata (<em>end product</em>).",
            cat: "Pedagogik SMA - Model Pembelajaran (PBL & PjBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (DISCOVERY LEARNING):</strong><br>Dalam pembelajaran Matematika kelas XI SMA pada materi Barisan dan Deret Geometri, Bu Mega memberikan selembar kertas HVS kepada setiap siswa dan meminta mereka melipat kertas menjadi dua bagian berulang kali sambil mencatat banyak bidang kertas yang terbentuk pada lipatan ke-1, ke-2, ke-3, hingga ke-5. Kesalahan langkah yang harus dihindari Bu Mega agar tidak merusak esensi <em>Discovery Learning</em> adalah...",
            ans: "Menuliskan rumus \\( U_n = a \\cdot r^{n-1} \\) di papan tulis sebelum siswa melakukan percobaan melipat kertas dan mengolah datanya.",
            opts: cleanAndValidateOptions([
                { text: "Menuliskan rumus \\( U_n = a \\cdot r^{n-1} \\) di papan tulis sebelum siswa melakukan percobaan melipat kertas dan mengolah datanya.", score: 1 },
                { text: "Meminta siswa memprediksi jumlah bidang kertas pada lipatan ke-10 sebelum menghitung secara manual.", score: 0 },
                { text: "Membimbing siswa mengidentifikasi pola rasio tetap antar-suku dari tabel hasil lipatan kertas.", score: 0 },
                { text: "Meminta beberapa siswa mempresentasikan temuan pola bilangan mereka di depan kelas.", score: 0 },
                { text: "Memberikan latihan soal kontekstual mengenai pembelahan sel bakteri setelah simpulan ditemukan.", score: 0 }
            ]),
            exp: "Dalam <strong>Discovery Learning</strong>, prinsip atau rumus tidak disajikan dalam bentuk final di awal pembelajaran. Siswa harus mengalami proses penemuan terbimbing (<em>guided discovery</em>) untuk mengkonstruksi rumus tersebut sendiri.",
            cat: "Pedagogik SMA - Model Pembelajaran (Discovery)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (JIGSAW):</strong><br>Bu Santi menggunakan model <em>Jigsaw</em> pada pelajaran Geografi kelas XI SMA dengan materi Persebaran Flora dan Fauna di Indonesia (Asiatis, Peralihan, Australis, dan Upaya Konservasi). Untuk memastikan setiap siswa bertanggung jawab penuh tidak hanya pada subtopik ahlinya tetapi juga pada tiga subtopik lainnya, strategi asesmen yang paling tepat diterapkan Bu Santi adalah...",
            ans: "Memberikan kuis individu yang mencakup keempat subtopik setelah diskusi kelompok asal selesai, serta memberikan penghargaan kelompok berdasarkan peningkatan skor individu.",
            opts: cleanAndValidateOptions([
                { text: "Memberikan kuis individu yang mencakup keempat subtopik setelah diskusi kelompok asal selesai, serta memberikan penghargaan kelompok berdasarkan peningkatan skor individu.", score: 1 },
                { text: "Menguji setiap siswa hanya pada satu subtopik yang ia pelajari di kelompok ahli saja.", score: 0 },
                { text: "Memberikan nilai otomatis 95 kepada seluruh siswa tanpa tes evaluasi karena semua sudah berdiskusi.", score: 0 },
                { text: "Menilai keaktifan ketua kelompok saja sebagai representasi nilai seluruh anggota kelompok.", score: 0 },
                { text: "Mengizinkan siswa bekerja sama saling menyontek jawaban saat kuis individu berlangsung.", score: 0 }
            ]),
            exp: "Prinsip utama pembelajaran kooperatif <strong>Jigsaw</strong> (Slavin) adalah <em>individual accountability</em> (akuntabilitas individu) dan <em>group rewards</em>: setiap siswa diuji secara mandiri atas seluruh materi agar saling ketergantungan positif dalam kelompok asal benar-benar terjadi.",
            cat: "Pedagogik SMA - Model Pembelajaran (Jigsaw)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (CTL):</strong><br>Pak Irfan, guru Fisika kelas XI SMA, mengajarkan materi Fluida Dinamis (Asas Bernoulli) dengan pendekatan <em>Contextual Teaching and Learning</em> (CTL). Ia membawa alat penyemprot parfum manual dan meminta siswa meniup bagian atas selembar kertas tipis, lalu mengaitkannya dengan gaya angkat sayap pesawat terbang. Alasan pedagogis mengapa strategi CTL ini efektif meningkatkan retensi konsep siswa SMA adalah...",
            ans: "Pengetahuan baru dihubungkan langsung dengan pengalaman sensorik dan skema kognitif yang telah dimiliki siswa dalam kehidupan sehari-hari.",
            opts: cleanAndValidateOptions([
                { text: "Pengetahuan baru dihubungkan langsung dengan pengalaman sensorik dan skema kognitif yang telah dimiliki siswa dalam kehidupan sehari-hari.", score: 1 },
                { text: "Siswa tidak perlu lagi mempelajari penurunan persamaan matematis Bernoulli \\( P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{konstan} \\).", score: 0 },
                { text: "Pembelajaran menjadi hiburan semata tanpa target penguasaan kompetensi dasar fisika.", score: 0 },
                { text: "Guru dapat mengurangi jam tatap muka karena alat peraga sudah menggantikan penjelasan guru.", score: 0 },
                { text: "Seluruh siswa otomatis menjadi hafal konstanta massa jenis udara tanpa perlu berlatih soal.", score: 0 }
            ]),
            exp: "Menurut teori belajar bermakna Ausubel dan prinsip <strong>CTL</strong>, konsep abstrak akan bertahan lama dalam memori jangka panjang apabila ditautkan secara substantif dengan fenomena nyata yang dialami siswa.",
            cat: "Pedagogik SMA - Model Pembelajaran (CTL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (FLIPPED CLASSROOM):</strong><br>Dalam penerapan <em>Flipped Classroom</em> pada kelas XII SMA mata pelajaran Bahasa Indonesia (materi Kritik Sastra dan Esai), Pak Reza mendapati bahwa 40% siswa tidak menonton video dan tidak membaca teks cerpen yang ditugaskan sebelum kelas. Langkah korektif yang paling konstruktif pada awal pertemuan tatap muka adalah...",
            ans: "Membentuk stasiun belajar singkat (10 menit pertama) bagi siswa yang belum siap untuk membaca ringkasan teks sebelum bergabung dalam diskusi kelompok analisis.",
            opts: cleanAndValidateOptions([
                { text: "Membentuk stasiun belajar singkat (10 menit pertama) bagi siswa yang belum siap untuk membaca ringkasan teks sebelum bergabung dalam diskusi kelompok analisis.", score: 1 },
                { text: "Mengusir 40% siswa tersebut keluar dari ruang kelas agar memberi efek jera bagi siswa lainnya.", score: 0 },
                { text: "Membatalkan seluruh rencana diskusi dan memutar video pembelajaran secara klasikal selama jam pelajaran penuh.", score: 0 },
                { text: "Membiarkan siswa yang belum membaca tetap berdiskusi tanpa bahan bacaan sehingga mereka hanya diam.", score: 0 },
                { text: "Memberikan hukuman menulis rangkuman sebanyak 10 halaman folio sebagai syarat masuk pertemuan berikutnya.", score: 0 }
            ]),
            exp: "Dalam praktik <strong>Flipped Classroom</strong>, strategi <em>in-class flip station</em> (stasiun pra-belajar singkat di awal kelas) mencegah siswa yang tertinggal menjadi pasif sekaligus menjaga hak belajar siswa yang sudah mempersiapkan diri di rumah.",
            cat: "Pedagogik SMA - Model Pembelajaran (Flipped Classroom)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PEMBELAJARAN TEMATIK / TERPADU SMA):</strong><br>Pada jenjang SMA, guru Kimia, Biologi, dan Prakarya merancang pembelajaran terpadu bertema <em>Bioteknologi Konvensional dan Kewirausahaan Pangan Fermentasi</em>. Dampak positif utama dari integrasi lintas disiplin ilmu tersebut bagi perkembangan kognitif peserta didik SMA adalah...",
            ans: "Melatih kemampuan berpikir holistik dan sistemik dalam memecahkan persoalan dunia nyata yang bersifat multidimensi.",
            opts: cleanAndValidateOptions([
                { text: "Melatih kemampuan berpikir holistik dan sistemik dalam memecahkan persoalan dunia nyata yang bersifat multidimensi.", score: 1 },
                { text: "Menghilangkan kebutuhan guru spesialis mata pelajaran karena satu guru dapat mengajar semua bidang.", score: 0 },
                { text: "Mengurangi standar kedalaman materi biokimia fermentasi agar setara dengan materi sekolah dasar.", score: 0 },
                { text: "Membuat siswa fokus pada aspek pemasaran produk tanpa memahami reaksi metabolisme mikroorganisme.", score: 0 },
                { text: "Menyeragamkan minat seluruh siswa agar memilih jurusan tata boga setelah lulus SMA.", score: 0 }
            ]),
            exp: "Pembelajaran terpadu lintas disiplin di jenjang SMA menjembatani sekat-sekat keilmuan sehingga siswa mampu melihat keterkaitan antar-konsep (reaksi biokimia, peran mikroba, dan kalkulasi ekonomi) secara utuh dan kontekstual.",
            cat: "Pedagogik SMA - Model Pembelajaran (Tematik Terpadu)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PEMBELAJARAN BERDIFERENSIASI):</strong><br>Pak Farid, guru Pendidikan Jasmani, Olahraga, dan Kesehatan (PJOK) kelas X SMA, mengajarkan materi kebugaran jasmani dan teknik dasar bola basket. Ia mengamati perbedaan mencolok antara siswa yang merupakan atlet klub basket daerah dan siswa yang masih takut menangkap bola keras. Penerapan pembelajaran berdiferensiasi yang paling aman dan berpihak pada murid adalah...",
            ans: "Memodifikasi alat dan tingkat kesulitan latihan: menggunakan bola lebih lunak dengan jarak operan dekat bagi pemula, serta skema taktik transisi bagi siswa mahir.",
            opts: cleanAndValidateOptions([
                { text: "Memodifikasi alat dan tingkat kesulitan latihan: menggunakan bola lebih lunak dengan jarak operan dekat bagi pemula, serta skema taktik transisi bagi siswa mahir.", score: 1 },
                { text: "Menyelenggarakan pertandingan kompetitif penuh sejak menit pertama sehingga siswa pemula tersingkir dari permainan.", score: 0 },
                { text: "Meminta siswa pemula hanya duduk di pinggir lapangan mencatat skor pertandingan teman-temannya.", score: 0 },
                { text: "Menyamakan seluruh target kecepatan lari dan akurasi tembakan tiga angka tanpa mempertimbangkan kondisi fisik.", score: 0 },
                { text: "Memberikan nilai ketuntasan minimal otomatis kepada siswa pemula tanpa melatih keterampilan dasar mereka.", score: 0 }
            ]),
            exp: "<strong>Pembelajaran berdiferensiasi</strong> dalam PJOK memodifikasi proses, peralatan, dan tingkat tantangan sesuai kesiapan motorik siswa sehingga rasa aman psikologis-fisik terjaga dan setiap siswa mengalami progres keterampilan.",
            cat: "Pedagogik SMA - Pembelajaran Berdiferensiasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (UDL - INKLUSIF):</strong><br>Dalam perencanaan pembelajaran inklusif berbasis <em>Universal Design for Learning</em> (UDL) di SMA, perbedaan mendasar antara pendekatan UDL dengan pendekatan akomodasi tradisional (yang hanya dibuat secara reaktif setelah ditemukan siswa berkebutuhan khusus) adalah...",
            ans: "UDL dirancang secara proaktif sejak awal perencanaan kurikulum agar fleksibel dan aksesibel bagi seluruh keragaman peserta didik.",
            opts: cleanAndValidateOptions([
                { text: "UDL dirancang secara proaktif sejak awal perencanaan kurikulum agar fleksibel dan aksesibel bagi seluruh keragaman peserta didik.", score: 1 },
                { text: "UDL hanya berlaku untuk siswa penyandang disabilitas fisik dan tidak bermanfaat bagi siswa reguler.", score: 0 },
                { text: "UDL menurunkan tujuan pembelajaran dan menghilangkan tantangan kognitif tingkat tinggi bagi semua siswa.", score: 0 },
                { text: "UDL mewajibkan guru membuat 35 rencana pelaksanaan pembelajaran (RPP) yang berbeda untuk setiap siswa.", score: 0 },
                { text: "UDL melarang penggunaan teknologi asistif seperti pembaca layar (screen reader) di dalam ruang ujian.", score: 0 }
            ]),
            exp: "<strong>Universal Design for Learning (UDL)</strong> bersifat <strong>proaktif</strong>: hambatan belajar diantisipasi dan dihilangkan sejak tahap desain modul ajar melalui penyediaan opsi representasi, keterlibatan, dan ekspresi yang menguntungkan semua siswa.",
            cat: "Pedagogik SMA - Pembelajaran Inklusif (UDL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TaRL):</strong><br>Bu Hana mengajar Ekonomi kelas X SMA dan menemukan melalui asesmen diagnostik bahwa sebagian siswa masih kesulitan menghitung persentase sederhana, sehingga mereka terhambat saat mempelajari perhitungan pajak penghasilan (PPh) dan indeks harga. Dalam kerangka <em>Teaching at the Right Level</em> (TaRL), langkah yang harus dilakukan Bu Hana sebelum masuk ke perhitungan PPh berlapis adalah...",
            ans: "Melakukan sesi penguatan konsep persentase dan proporsi secara kontekstual bagi kelompok siswa yang membutuhkan sebelum menaikkan kompleksitas soal pajak.",
            opts: cleanAndValidateOptions([
                { text: "Melakukan sesi penguatan konsep persentase dan proporsi secara kontekstual bagi kelompok siswa yang membutuhkan sebelum menaikkan kompleksitas soal pajak.", score: 1 },
                { text: "Tetap melanjutkan materi tarif pajak progresif karena perhitungan persentase adalah tanggung jawab guru SD dan SMP.", score: 0 },
                { text: "Mengizinkan siswa menggunakan kalkulator tanpa memahami konsep dasar persentase maupun tarif pajak.", score: 0 },
                { text: "Mengelompokkan siswa secara tetap sepanjang tahun berdasarkan nilai tes diagnostik awal tersebut.", score: 0 },
                { text: "Menghapus seluruh soal hitungan dalam mata pelajaran Ekonomi agar siswa tidak mengalami kesulitan.", score: 0 }
            ]),
            exp: "Prinsip inti <strong>TaRL</strong> adalah memastikan fondasi kompetensi prasyarat dikuasai terlebih dahulu pada level aktual siswa sebelum melangkah ke materi yang lebih kompleks, melalui pengelompokan dinamis dan intervensi bertarget.",
            cat: "Pedagogik SMA - Pembelajaran Berdiferensiasi (TaRL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PBL):</strong><br>Dalam pembelajaran Kimia kelas XII SMA dengan model <em>Problem-Based Learning</em> (PBL), Bu Yuni mengangkat isu pencemaran logam berat timbal (\\( \\text{Pb}^{2+} \\)) di perairan sungai sekitar kawasan industri baterai. Agar masalah yang disajikan memenuhi kriteria masalah autentik dalam PBL, karakteristik utama yang harus dimiliki skenario kasus tersebut adalah...",
            ans: "Kompleks, tidak terstruktur secara kaku (ill-structured), relevan dengan kehidupan nyata, dan memungkinkan beragam alternatif solusi ilmiah.",
            opts: cleanAndValidateOptions([
                { text: "Kompleks, tidak terstruktur secara kaku (ill-structured), relevan dengan kehidupan nyata, dan memungkinkan beragam alternatif solusi ilmiah.", score: 1 },
                { text: "Memiliki satu rumus tunggal yang langsung menghasilkan satu angka jawaban pasti dalam dua menit.", score: 0 },
                { text: "Menggunakan data fiktif yang bertentangan dengan hukum-hukum kimia agar siswa bingung.", score: 0 },
                { text: "Dapat diselesaikan tanpa memerlukan kolaborasi tim maupun penelusuran literatur ilmiah.", score: 0 },
                { text: "Berfokus pada hafalan nomor atom dan massa atom relatif timbal dalam tabel periodik.", score: 0 }
            ]),
            exp: "Masalah dalam <strong>PBL</strong> bersifat <em>ill-structured</em> (tidak terstruktur sederhana) dan autentik, sehingga menuntut siswa menggali berbagai variabel, mengintegrasikan konsep sains, dan mengevaluasi berbagai opsi solusi.",
            cat: "Pedagogik SMA - Model Pembelajaran (PBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PjBL):</strong><br>Pak Taufik, guru Informatika kelas XII SMA, menerapkan <em>Project-Based Learning</em> (PjBL) untuk mengembangkan aplikasi web sederhana pendeteksi berita hoaks menggunakan analisis kata kunci. Pada tahap <em>menguji hasil (assess the outcome)</em>, tindakan pedagogis yang paling tepat dilakukan Pak Taufik adalah...",
            ans: "Menggunakan rubrik penilaian autentik yang mengukur fungsionalitas algoritma, akurasi pengujian data, serta kemampuan siswa mempertahankan rancangan saat presentasi.",
            opts: cleanAndValidateOptions([
                { text: "Menggunakan rubrik penilaian autentik yang mengukur fungsionalitas algoritma, akurasi pengujian data, serta kemampuan siswa mempertahankan rancangan saat presentasi.", score: 1 },
                { text: "Menilai proyek hanya berdasarkan tampilan warna antarmuka tanpa menguji kebenaran logika program.", score: 0 },
                { text: "Memberikan tes tertulis pilihan ganda tentang sejarah komputer sebagai pengganti penilaian proyek.", score: 0 },
                { text: "Menerima proyek yang dikerjakan oleh jasa pembuat aplikasi luar sekolah asalkan hasilnya bagus.", score: 0 },
                { text: "Membandingkan proyek siswa dengan sistem kecerdasan buatan komersial skala industri lalu menyatakannya gagal.", score: 0 }
            ]),
            exp: "Tahap <strong>menguji hasil</strong> dalam <em>PjBL</em> bertujuan mengukur ketercapaian standar kompetensi melalui penilaian autentik (rubrik kinerja, produk, dan presentasi) sekaligus memberi umpan balik bagi pengembangan karya siswa.",
            cat: "Pedagogik SMA - Model Pembelajaran (PjBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (DISCOVERY LEARNING):</strong><br>Bu Kartika mengajar Biologi kelas X SMA pada materi Klasifikasi Makhluk Hidup. Ia membagikan 12 kartu bergambar berbagai spesies Arthropoda beserta ciri morfologinya, lalu meminta siswa mengelompokkan spesies tersebut ke dalam kelas Insecta, Arachnida, Crustacea, dan Myriapoda berdasarkan persamaan dan perbedaan ciri fisik. Aktivitas klasifikasi kartu spesies ini berada pada tahap...",
            ans: "Data collection (pengumpulan data) dan data processing (pengolahan/klasifikasi informasi).",
            opts: cleanAndValidateOptions([
                { text: "Data collection (pengumpulan data) dan data processing (pengolahan/klasifikasi informasi).", score: 1 },
                { text: "Stimulation (pemberian rangsangan awal sebelum melihat kartu spesies).", score: 0 },
                { text: "Generalization (penarikan kesimpulan akhir sebelum mengamati ciri morfologi).", score: 0 },
                { text: "Ceramah klasikal mengenai tata nama ganda (binomial nomenklatur) Linnaeus.", score: 0 },
                { text: "Evaluasi sumatif akhir bab mengenai keanekaragaman tingkat gen.", score: 0 }
            ]),
            exp: "Pada model <strong>Discovery Learning</strong>, kegiatan mengamati atribut objek, mengklasifikasikan, dan mentabulasikan persamaan/perbedaan ciri merupakan bagian inti dari <em>data collection</em> dan <em>data processing</em> untuk menemukan konsep taksonomi.",
            cat: "Pedagogik SMA - Model Pembelajaran (Discovery)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (JIGSAW):</strong><br>Dalam pembelajaran Sastra Indonesia kelas XI SMA tentang analisis unsur intrinsik cerpen (Tema, Alur, Penokohan, Latar, dan Amanat), Pak Wahyu menerapkan model <em>Jigsaw</em>. Manakah alur urutan kegiatan yang paling tepat sesuai sintaks <em>Jigsaw</em>?",
            ans: "Pembentukan kelompok asal → Pembagian subtopik → Diskusi kelompok ahli → Kembali ke kelompok asal untuk saling menjelaskan → Kuis individu dan penghargaan kelompok.",
            opts: cleanAndValidateOptions([
                { text: "Pembentukan kelompok asal → Pembagian subtopik → Diskusi kelompok ahli → Kembali ke kelompok asal untuk saling menjelaskan → Kuis individu dan penghargaan kelompok.", score: 1 },
                { text: "Diskusi kelompok ahli → Kuis individu → Pembentukan kelompok asal → Ceramah guru → Pembagian subtopik.", score: 0 },
                { text: "Kuis individu → Pembagian subtopik → Presentasi klasikal oleh satu kelompok → Penutupan tanpa diskusi kelompok asal.", score: 0 },
                { text: "Pembentukan kelompok asal → Mengerjakan seluruh subtopik bersama → Kuis kelompok → Membentuk kelompok ahli.", score: 0 },
                { text: "Ceramah seluruh unsur intrinsik oleh guru → Pembentukan kelompok ahli → Penilaian tugas rumah individual.", score: 0 }
            ]),
            exp: "Urutan baku model <strong>Jigsaw</strong> dimulai dari pembagian kelompok asal heterogen, distribusi materi spesifik ke setiap anggota, pendalaman di kelompok ahli, kembali ke kelompok asal untuk mengajar teman sejawat, serta diakhiri kuis individu dan rekognisi tim.",
            cat: "Pedagogik SMA - Model Pembelajaran (Jigsaw)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (CTL):</strong><br>Bu Lestari, guru Matematika kelas X SMA, menerapkan pendekatan <em>Contextual Teaching and Learning</em> (CTL) pada materi Trigonometri (perbandingan sudut elevasi). Siswa mengukur sudut elevasi puncak tiang bendera sekolah menggunakan klinometer sederhana buatan sendiri dan meteran gulung, lalu menghitung tinggi tiang menggunakan perbandingan \\( \\tan \\theta = \\frac{h}{d} \\). Bentuk penilaian yang paling selaras dengan komponen <em>Authentic Assessment</em> dalam CTL adalah...",
            ans: "Menilai proses penggunaan klinometer, ketepatan catatan data lapangan, langkah perhitungan trigonometri, serta laporan refleksi kesesuaian hasil ukur.",
            opts: cleanAndValidateOptions([
                { text: "Menilai proses penggunaan klinometer, ketepatan catatan data lapangan, langkah perhitungan trigonometri, serta laporan refleksi kesesuaian hasil ukur.", score: 1 },
                { text: "Hanya memberikan tes pilihan ganda tentang nilai \\( \\sin 30^\\circ \\) dan \\( \\cos 60^\\circ \\) tanpa meninjau hasil pengukuran lapangan.", score: 0 },
                { text: "Memberikan nilai berdasarkan kerapian tulisan sampul laporan tanpa memeriksa kebenaran rumus tangen.", score: 0 },
                { text: "Menghukum kelompok yang hasil pengukurannya sedikit berbeda dari tinggi sebenarnya akibat faktor pembulatan sudut.", score: 0 },
                { text: "Mengambil nilai ujian tengah semester tahun lalu sebagai pengganti penilaian praktik lapangan.", score: 0 }
            ]),
            exp: "<strong>Authentic Assessment</strong> (penilaian autentik) dalam CTL menilai pengetahuan dan keterampilan siswa dalam konteks tugas dunia nyata (<em>real-world task</em>), mencakup proses kerja, akurasi pemecahan masalah, dan produk akhirnya.",
            cat: "Pedagogik SMA - Model Pembelajaran (CTL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (FLIPPED CLASSROOM):</strong><br>Pak Deni ingin menerapkan <em>Flipped Classroom</em> pada mata pelajaran Sejarah Peminatan kelas XI SMA. Agar bahan ajar pra-kelas (video penjelasan dan sumber primer singkat) benar-benar dipelajari siswa secara aktif di rumah dan bukan sekadar ditonton pasif, strategi desain pra-kelas yang paling efektif adalah...",
            ans: "Menyisipkan pertanyaan reflektif interaktif (embedded questions) dan tiket masuk (entrance ticket) singkat berisi 2–3 poin pertanyaan kunci untuk dibahas di awal kelas.",
            opts: cleanAndValidateOptions([
                { text: "Menyisipkan pertanyaan reflektif interaktif (embedded questions) dan tiket masuk (entrance ticket) singkat berisi 2–3 poin pertanyaan kunci untuk dibahas di awal kelas.", score: 1 },
                { text: "Mengunggah rekaman kuliah berdurasi 90 menit tanpa jeda maupun panduan pertanyaan fokus.", score: 0 },
                { text: "Menyuruh siswa menyalin seluruh transkrip narasi video kata demi kata ke dalam buku catatan tebal.", score: 0 },
                { text: "Tidak memberikan umpan balik apa pun atas tugas pra-kelas sehingga siswa merasa usahanya tidak dihargai.", score: 0 },
                { text: "Mengunggah tautan video satu jam sebelum jam pelajaran dimulai pada pagi hari.", score: 0 }
            ]),
            exp: "Dalam <strong>Flipped Classroom</strong>, bahan ajar pra-kelas sebaiknya berdurasi ringkas (sekitar 7–15 menit), dilengkapi pertanyaan pemandu atau <em>entrance ticket</em> agar siswa melakukan pemrosesan kognitif aktif sebelum hadir di kelas.",
            cat: "Pedagogik SMA - Model Pembelajaran (Flipped Classroom)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PEMBELAJARAN BERDIFERENSIASI):</strong><br>Dalam satu kelas XI SMA, Bu Nadia mengamati bahwa sebagian siswa lebih mudah memahami konsep abstrak melalui diskusi kelompok kecil yang dinamis, sementara sebagian lainnya membutuhkan suasana tenang untuk menganalisis bacaan secara mandiri sebelum berbagi pendapat. Untuk mengakomodasi keragaman profil belajar ini, langkah yang tepat dilakukan Bu Nadia adalah...",
            ans: "Menerapkan diferensiasi lingkungan belajar dan proses dengan menyediakan zona diskusi kolaboratif serta zona belajar tenang, lalu mempertemukan keduanya pada sesi sintesis.",
            opts: cleanAndValidateOptions([
                { text: "Menerapkan diferensiasi lingkungan belajar dan proses dengan menyediakan zona diskusi kolaboratif serta zona belajar tenang, lalu mempertemukan keduanya pada sesi sintesis.", score: 1 },
                { text: "Memaksa seluruh siswa berdiskusi dengan suara keras sepanjang jam pelajaran agar terlihat aktif.", score: 0 },
                { text: "Melarang kerja kelompok sepenuhnya agar kelas selalu sunyi dan mudah dikendalikan guru.", score: 0 },
                { text: "Memberikan nilai partisipasi lebih rendah kepada siswa yang memilih membaca mandiri sebelum berpendapat.", score: 0 },
                { text: "Memindahkan siswa yang suka belajar tenang ke ruang bimbingan konseling setiap hari.", score: 0 }
            ]),
            exp: "<strong>Diferensiasi lingkungan belajar dan proses</strong> menghargai preferensi cara kerja siswa (interpersonal vs intrapersonal) dengan menyediakan fleksibilitas ruang dan alur kerja sebelum menyatukan pemahaman dalam forum kelas.",
            cat: "Pedagogik SMA - Pembelajaran Berdiferensiasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (UDL - INKLUSIF):</strong><br>Seorang guru Ekonomi kelas XII SMA ingin meningkatkan prinsip <em>Multiple Means of Engagement</em> (beragam cara menumbuhkan motivasi dan keterlibatan) dalam kerangka <em>Universal Design for Learning</em> (UDL) pada materi Analisis Laporan Keuangan Perusahaan. Praktik pembelajaran yang paling mencerminkan prinsip tersebut adalah...",
            ans: "Memberikan otonomi kepada siswa untuk memilih laporan keuangan perusahaan dari sektor industri yang mereka minati (teknologi, kuliner, olahraga, atau fesyen) untuk dianalisis rasio profitabilitasnya.",
            opts: cleanAndValidateOptions([
                { text: "Memberikan otonomi kepada siswa untuk memilih laporan keuangan perusahaan dari sektor industri yang mereka minati (teknologi, kuliner, olahraga, atau fesyen) untuk dianalisis rasio profitabilitasnya.", score: 1 },
                { text: "Mewajibkan seluruh siswa menganalisis laporan keuangan pabrik semen tahun 1998 yang sama tanpa pilihan.", score: 0 },
                { text: "Mengancam siswa dengan pemotongan nilai jika tidak mampu menghitung rasio likuiditas dalam lima menit.", score: 0 },
                { text: "Membacakan angka-angka neraca keuangan secara monoton tanpa menjelaskan relevansinya bagi pengambilan keputusan.", score: 0 },
                { text: "Memberikan hadiah uang tunai hanya kepada satu siswa tercepat di kelas setiap pertemuan.", score: 0 }
            ]),
            exp: "Prinsip <strong>Multiple Means of Engagement</strong> dalam UDL mengoptimalkan relevansi, otonomi pilihan, dan keterlibatan emosional-kognitif siswa sehingga motivasi intrinsik tumbuh di berbagai latar belakang minat.",
            cat: "Pedagogik SMA - Pembelajaran Inklusif (UDL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TaRL):</strong><br>Dalam penerapan <em>Teaching at the Right Level</em> (TaRL) pada mata pelajaran Fisika kelas X SMA (materi Vektor dan Kinematika), guru melakukan asesmen formatif berkala setiap dua minggu. Hasil pemantauan menunjukkan bahwa 5 siswa yang semula berada di kelompok intervensi dasar kini telah menguasai penguraian komponen vektor \\( F_x = F \\cos \\theta \\) dan \\( F_y = F \\sin \\theta \\) dengan sangat baik. Tindakan guru selanjutnya adalah...",
            ans: "Memindahkan kelima siswa tersebut ke kelompok tingkat menengah/lanjut agar memperoleh tantangan analisis gerak parabola yang sesuai perkembangan terbarunya.",
            opts: cleanAndValidateOptions([
                { text: "Memindahkan kelima siswa tersebut ke kelompok tingkat menengah/lanjut agar memperoleh tantangan analisis gerak parabola yang sesuai perkembangan terbarunya.", score: 1 },
                { text: "Mempertahankan kelima siswa tersebut di kelompok dasar hingga akhir semester agar membantu guru mengajari temannya terus-menerus.", score: 0 },
                { text: "Menghentikan seluruh asesmen formatif karena dianggap merepotkan administrasi pengelompokan kelas.", score: 0 },
                { text: "Memberikan tugas pengulangan soal dasar yang sama persis selama tiga bulan berikutnya.", score: 0 },
                { text: "Menurunkan nilai mereka agar tetap sejajar dengan rata-rata kelompok dasar.", score: 0 }
            ]),
            exp: "Ciri khas utama <strong>TaRL</strong> adalah pengelompokan yang bersifat <strong>dinamis dan fleksibel</strong> (bukan <em>tracking</em> permanen). Begitu asesmen formatif menunjukkan peningkatan penguasaan kompetensi, siswa segera berpindah ke level tantangan berikutnya.",
            cat: "Pedagogik SMA - Pembelajaran Berdiferensiasi (TaRL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PBL):</strong><br>Pak Surya, guru Geografi kelas XII SMA, menerapkan <em>Problem-Based Learning</em> (PBL) dengan studi kasus kemacetan kronis dan banjir rob di kawasan pesisir metropolitan. Selama proses diskusi, salah satu kelompok mengajukan solusi yang tidak realistis secara anggaran maupun tata ruang wilayah. Respon pedagogis paling tepat yang diberikan Pak Surya adalah...",
            ans: "Mengajukan pertanyaan kritis mengenai kelayakan anggaran, dampak ekologis, dan regulasi tata ruang agar kelompok tersebut mengevaluasi ulang serta merevisi solusinya.",
            opts: cleanAndValidateOptions([
                { text: "Mengajukan pertanyaan kritis mengenai kelayakan anggaran, dampak ekologis, dan regulasi tata ruang agar kelompok tersebut mengevaluasi ulang serta merevisi solusinya.", score: 1 },
                { text: "Menertawakan ide kelompok tersebut di depan kelas agar mereka sadar bahwa usulannya tidak masuk akal.", score: 0 },
                { text: "Langsung mengganti usulan kelompok dengan rancangan solusi pribadi milik Pak Surya.", score: 0 },
                { text: "Memuji solusi tersebut sebagai solusi terbaik tanpa memberikan catatan kritis apa pun.", score: 0 },
                { text: "Membubarkan kelompok tersebut dan memaksa anggotanya bekerja secara individual.", score: 0 }
            ]),
            exp: "Dalam <strong>PBL</strong>, guru mengembangkan keterampilan berpikir kritis dan metakognitif siswa dengan cara mengajukan pertanyaan evaluatif (<em>cognitive coaching</em>) sehingga siswa belajar menguji kelayakan gagasan mereka berdasarkan bukti dan batasan nyata.",
            cat: "Pedagogik SMA - Model Pembelajaran (PBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PjBL):</strong><br>Bu Melati, guru Biologi kelas XI SMA, merancang pembelajaran <em>Project-Based Learning</em> (PjBL) pembuatan sistem hidroponik sederhana untuk mengatasi keterbatasan lahan pertanian perkotaan. Untuk mencegah terjadinya <em>free-rider</em> (anggota kelompok yang tidak bekerja namun menumpang nilai), strategi pengelolaan kelompok yang paling efektif diterapkan Bu Melati adalah...",
            ans: "Menetapkan pembagian peran yang jelas, jurnal log aktivitas individu, serta penilaian sejawat (peer assessment) yang terintegrasi dalam rubrik.",
            opts: cleanAndValidateOptions([
                { text: "Menetapkan pembagian peran yang jelas, jurnal log aktivitas individu, serta penilaian sejawat (peer assessment) yang terintegrasi dalam rubrik.", score: 1 },
                { text: "Memberikan satu nilai akhir yang identik untuk seluruh anggota kelompok tanpa memeriksa kontribusi harian.", score: 0 },
                { text: "Mengubah proyek kelompok menjadi proyek individu sehingga seluruh siswa harus membeli peralatan sendiri.", score: 0 },
                { text: "Menyerahkan sepenuhnya pembagian nilai kepada ketua kelompok tanpa pengawasan guru.", score: 0 },
                { text: "Menghukum seluruh anggota kelompok jika ada satu anggota yang terlambat mengumpulkan bagian tugasnya.", score: 0 }
            ]),
            exp: "Akuntabilitas individu dalam kerja proyek (<strong>PjBL</strong>) dijaga melalui pembagian tugas terstruktur, pencatatan log progres individual, observasi guru selama proses, dan <em>peer assessment</em> terukur.",
            cat: "Pedagogik SMA - Model Pembelajaran (PjBL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (DISCOVERY LEARNING vs EXPOSITORY):</strong><br>Dalam rapat MGMP SMA, para guru mendiskusikan kapan model <em>Discovery Learning</em> paling tepat digunakan dibandingkan pembelajaran langsung (<em>Direct Instruction</em>). Kesimpulan pedagogis yang paling akurat adalah...",
            ans: "Discovery Learning sangat efektif untuk konsep/prinsip yang dapat ditemukan siswa melalui eksplorasi data atau fenomena teramati, sedangkan prosedur keselamatan laboratorium berbahaya wajib diajarkan secara langsung terlebih dahulu.",
            opts: cleanAndValidateOptions([
                { text: "Discovery Learning sangat efektif untuk konsep/prinsip yang dapat ditemukan siswa melalui eksplorasi data atau fenomena teramati, sedangkan prosedur keselamatan laboratorium berbahaya wajib diajarkan secara langsung terlebih dahulu.", score: 1 },
                { text: "Discovery Learning harus digunakan untuk semua materi termasuk aturan keselamatan zat kimia beracun tanpa panduan awal.", score: 0 },
                { text: "Discovery Learning tidak memerlukan persiapan perangkat ajar karena siswa dibiarkan mencari materi sendiri sepenuhnya.", score: 0 },
                { text: "Direct Instruction lebih unggul untuk melatih keterampilan inkuiri ilmiah dibandingkan Discovery Learning.", score: 0 },
                { text: "Discovery Learning hanya cocok diterapkan pada siswa SMA kelas XII yang sudah menguasai seluruh teori.", score: 0 }
            ]),
            exp: "Pemilihan model pembelajaran harus mempertimbangkan karakteristik materi dan keamanan belajar: <strong>Discovery Learning</strong> unggul untuk konstruksi konsep berbasis fenomena/data, sedangkan prosedur keselamatan berisiko tinggi memerlukan instruksi eksplisit.",
            cat: "Pedagogik SMA - Model Pembelajaran (Discovery)"
        },
        {
            type: "BINARY",
            q: "Perhatikan diagram alur pembelajaran kooperatif tipe <em>Jigsaw</em> berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='100' viewBox='0 0 330 100' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='25' width='88' height='45' rx='8' fill='#4F46E5'/><text x='54' y='44' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Kelompok Asal</text><text x='54' y='58' fill='#FDE047' font-size='8' text-anchor='middle'>Heterogen (A,B,C,D)</text><path d='M 101 47 L 118 47' stroke='#1E293B' stroke-width='2'/><rect x='121' y='25' width='88' height='45' rx='8' fill='#EC4899'/><text x='165' y='44' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Kelompok Ahli</text><text x='165' y='58' fill='#FFFFFF' font-size='8' text-anchor='middle'>(A1,A2..), (B1,B2..)</text><path d='M 212 47 L 229 47' stroke='#1E293B' stroke-width='2'/><rect x='232' y='25' width='88' height='45' rx='8' fill='#059669'/><text x='276' y='44' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Peer Teaching</text><text x='276' y='58' fill='#FDE047' font-size='8' text-anchor='middle'>Kembali ke Asal</text></svg></div>Tujuan utama dibentuknya tahap tengah (<strong>Kelompok Ahli</strong>) pada diagram di atas adalah...",
            ans: "Memastikan setiap siswa mendalami subtopik spesifik bersama rekan dengan tanggung jawab materi yang sama sebelum mengajarkannya kembali ke kelompok asal.",
            opts: cleanAndValidateOptions([
                { text: "Memastikan setiap siswa mendalami subtopik spesifik bersama rekan dengan tanggung jawab materi yang sama sebelum mengajarkannya kembali ke kelompok asal.", score: 1 },
                { text: "Memisahkan siswa berdasarkan peringkat nilai agar guru lebih mudah memberikan soal yang berbeda.", score: 0 },
                { text: "Menggantikan peran kelompok asal secara permanen hingga akhir semester berjalan.", score: 0 },
                { text: "Menghindari diskusi antar-subtopik sehingga setiap siswa hanya menguasai seperempat bagian materi.", score: 0 },
                { text: "Mempercepat waktu pembelajaran dengan meniadakan sesi tanya jawab antar-anggota kelompok.", score: 0 }
            ]),
            exp: "<strong>Kelompok Ahli (Expert Group)</strong> berfungsi sebagai ruang kalibrasi dan pendalaman konsep bagi siswa yang memegang subtopik identik, sehingga siswa berkemampuan rendah sekalipun memperoleh kepercayaan diri dan penguasaan materi sebelum menjadi tutor di kelompok asal.",
            cat: "Pedagogik SMA - Model Pembelajaran (Jigsaw)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (CTL):</strong><br>Bu Dina, guru Sosiologi kelas XI SMA, mengajarkan materi Mobilitas Sosial menggunakan pendekatan <em>Contextual Teaching and Learning</em> (CTL). Ia mengundang seorang alumni sekolah yang sukses merintis usaha agribisnis dari keluarga sederhana untuk berbagi kisah perjalanan pendidikan dan kerjanya, dilanjutkan diskusi analisis saluran mobilitas sosial. Penerapan ini mengintegrasikan komponen CTL berupa...",
            ans: "Pemodelan (modeling) dari figur nyata dan bertanya (questioning) untuk menganalisis konsep sosiologis.",
            opts: cleanAndValidateOptions([
                { text: "Pemodelan (modeling) dari figur nyata dan bertanya (questioning) untuk menganalisis konsep sosiologis.", score: 1 },
                { text: "Penghafalan definisi mobilitas vertikal dan horizontal dari kamus sosiologi.", score: 0 },
                { text: "Pembelajaran individual berbasis lembar kerja tertutup tanpa interaksi narasumber.", score: 0 },
                { text: "Penilaian sumatif berbasis soal benar-salah mengenai biografi tokoh sosiologi klasik.", score: 0 },
                { text: "Ceramah satu arah mengenai struktur stratifikasi masyarakat feodal Eropa.", score: 0 }
            ]),
            exp: "Menghadirkan praktisi/alumni sebagai sumber belajar autentik merupakan wujud komponen <strong>modeling</strong> dalam CTL, yang dipadukan dengan <strong>questioning</strong> untuk mengkonstruksi pemahaman konsep saluran mobilitas sosial.",
            cat: "Pedagogik SMA - Model Pembelajaran (CTL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PEMBELAJARAN TEMATIK / TERPADU SMA):</strong><br>Dalam pembelajaran lintas mata pelajaran (Matematika, Ekonomi, dan PPKn) kelas XI SMA dengan tema <em>Literasi Finansial dan Perencanaan Anggaran Masa Depan</em>, guru Matematika mengajarkan bunga majemuk \\( M_n = M_0 (1 + i)^n \\), guru Ekonomi membahas inflasi dan instrumen investasi legal, serta guru PPKn membahas regulasi perlindungan konsumen jasa keuangan. Pendekatan integrasi kurikulum yang digunakan adalah...",
            ans: "Pendekatan multidisipliner/interdisipliner yang mengaitkan beragam perspektif mata pelajaran pada satu tema kehidupan nyata yang relevan bagi remaja SMA.",
            opts: cleanAndValidateOptions([
                { text: "Pendekatan multidisipliner/interdisipliner yang mengaitkan beragam perspektif mata pelajaran pada satu tema kehidupan nyata yang relevan bagi remaja SMA.", score: 1 },
                { text: "Pendekatan fragmentasi murni di mana setiap guru menolak mengaitkan materinya dengan kehidupan finansial siswa.", score: 0 },
                { text: "Pendekatan penghapusan mata pelajaran wajib untuk diganti dengan seminar motivasi komersial.", score: 0 },
                { text: "Pendekatan hafalan rumus bunga majemuk tanpa memahami risiko inflasi maupun aspek legalitas.", score: 0 },
                { text: "Pendekatan homogenisasi evaluasi di mana hanya kemampuan menghitung eksponen yang dinilai.", score: 0 }
            ]),
            exp: "Pada jenjang SMA, pembelajaran bertema dirancang secara <strong>multidisipliner/interdisipliner</strong> untuk menghubungkan kompetensi eksakta, sosial, dan kewarganegaraan dalam menghadapi tantangan nyata peserta didik.",
            cat: "Pedagogik SMA - Model Pembelajaran (Tematik Terpadu)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PEMBELAJARAN BERDIFERENSIASI):</strong><br>Seorang guru Bahasa Inggris kelas XII SMA merancang pembelajaran berdiferensiasi pada materi <em>Argumentative Essay</em>. Berdasarkan asesmen awal, ia memetakan kesiapan menulis siswa (kemampuan menyusun tesis dan argumen) sekaligus minat topik mereka (teknologi AI, lingkungan hidup, atau kesehatan mental remaja). Kombinasi diferensiasi yang paling komprehensif adalah...",
            ans: "Diferensiasi konten (pilihan topik bacaan pemantik sesuai minat) dan diferensiasi proses (pemberian kerangka outline terstruktur bagi pemula dan umpan balik kritis bagi penulis mahir).",
            opts: cleanAndValidateOptions([
                { text: "Diferensiasi konten (pilihan topik bacaan pemantik sesuai minat) dan diferensiasi proses (pemberian kerangka outline terstruktur bagi pemula dan umpan balik kritis bagi penulis mahir).", score: 1 },
                { text: "Mewajibkan seluruh siswa menulis tentang satu topik yang sama dengan kerangka kalimat yang seragam.", score: 0 },
                { text: "Membebaskan siswa pemula menulis paragraf deskriptif singkat sebagai pengganti esai argumentatif.", score: 0 },
                { text: "Meminta siswa mahir menuliskan esai milik siswa pemula agar seluruh kelas lulus KKM.", score: 0 },
                { text: "Menilai esai hanya berdasarkan jumlah kata tanpa memperhatikan koherensi argumen.", score: 0 }
            ]),
            exp: "<strong>Pembelajaran berdiferensiasi</strong> yang efektif memadukan pemetaan <em>minat</em> (untuk menumbuhkan motivasi pemilihan topik/konten) dan <em>kesiapan belajar</em> (untuk memberikan dukungan proses/<em>scaffolding</em> yang tepat) menuju tujuan pembelajaran yang sama.",
            cat: "Pedagogik SMA - Pembelajaran Berdiferensiasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (UDL - INKLUSIF):</strong><br>Di kelas X SMA terdapat beberapa siswa dengan kecemasan berbicara di depan umum (<em>glossophobia</em>) berat serta satu siswa dengan hambatan artikulasi bicara. Pada pembelajaran PPKn materi Debat Konstitusional dan Kebebasan Berpendapat, penerapan prinsip <em>Universal Design for Learning</em> (UDL) yang paling adil dan memberdayakan adalah...",
            ans: "Menyediakan beragam opsi kontribusi dalam simulasi parlemen/debat, seperti peran juru bicara lisan, penyusun naskah sanggahan tertulis waktu nyata (live chat moderator), atau analis bukti riset visual.",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan beragam opsi kontribusi dalam simulasi parlemen/debat, seperti peran juru bicara lisan, penyusun naskah sanggahan tertulis waktu nyata (live chat moderator), atau analis bukti riset visual.", score: 1 },
                { text: "Memaksa siswa dengan hambatan artikulasi bicara untuk berpidato tanpa teks di depan 36 siswa demi melatih mental.", score: 0 },
                { text: "Mengecualikan siswa yang cemas berbicara dari kegiatan simulasi debat dan menyuruh mereka menyalin buku paket.", score: 0 },
                { text: "Memberikan nilai maksimal hanya kepada siswa yang paling keras suaranya saat berdebat.", score: 0 },
                { text: "Membatalkan seluruh kegiatan diskusi dan menggantinya dengan tes hafalan pasal UUD 1945.", score: 0 }
            ]),
            exp: "Melalui prinsip <strong>Multiple Means of Action & Expression</strong> dan <strong>Engagement</strong> dalam UDL, setiap siswa dapat berpartisipasi bermakna dalam berpikir kritis dan berargumen melalui moda ekspresi yang sesuai dengan kondisi psikologis dan fisiknya.",
            cat: "Pedagogik SMA - Pembelajaran Inklusif (UDL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TaRL):</strong><br>Pak Rudi, guru Matematika kelas X SMA, menerapkan pendekatan <em>Teaching at the Right Level</em> (TaRL) pada awal semester ganjil. Beberapa rekan guru mengkritik bahwa pengelompokan siswa berdasarkan hasil asesmen diagnostik awal dapat menimbulkan stigma 'kelas pintar' dan 'kelas tertinggal'. Strategi pedagogis terbaik untuk mencegah stigmatisasi tersebut dalam implementasi TaRL adalah...",
            ans: "Menggunakan penamaan kelompok yang netral, melakukan rotasi pengelompokan secara dinamis berdasarkan perkembangan asesmen formatif mingguan, serta mengomunikasikan budaya growth mindset kepada siswa.",
            opts: cleanAndValidateOptions([
                { text: "Menggunakan penamaan kelompok yang netral, melakukan rotasi pengelompokan secara dinamis berdasarkan perkembangan asesmen formatif mingguan, serta mengomunikasikan budaya growth mindset kepada siswa.", score: 1 },
                { text: "Mengumumkan peringkat nilai diagnostik awal di papan pengumuman kelas agar siswa merasa malu dan terpacu.", score: 0 },
                { text: "Menamai kelompok secara eksplisit sebagai 'Kelompok Remediasi Lambat', 'Sedang', dan 'Jenius'.", score: 0 },
                { text: "Menghentikan asesmen diagnostik awal dan kembali mengajar secara seragam dengan kecepatan rata-rata.", score: 0 },
                { text: "Mempertahankan susunan kelompok yang sama persis sejak hari pertama kelas X hingga kelulusan kelas XII.", score: 0 }
            ]),
            exp: "Dalam <strong>TaRL</strong>, pengelompokan bersifat sementara, berbasis kebutuhan keterampilan spesifik (bukan label kecerdasan tetap), menggunakan identitas kelompok yang netral, dan menumbuhkan <em>growth mindset</em> bahwa setiap siswa dapat berkembang.",
            cat: "Pedagogik SMA - Pembelajaran Berdiferensiasi (TaRL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (INTEGRASI MODEL PEMBELAJARAN SMA):</strong><br>Bu Ririn, guru Kimia kelas XI SMA, merancang pembelajaran materi Laju Reaksi dan Katalis dengan memadukan <em>Flipped Classroom</em> dan <em>Problem-Based Learning</em> (PBL). Sebelum kelas, siswa mempelajari konsep dasar teori tumbukan melalui video singkat. Saat tatap muka, siswa dibagi ke dalam kelompok heterogen untuk memecahkan studi kasus optimasi sintesis amonia (Proses Haber-Bosch) di industri pupuk. Sinergi pedagogis yang dihasilkan dari perpaduan kedua model ini adalah...",
            ans: "Penguasaan konsep dasar pra-kelas membebaskan waktu tatap muka sepenuhnya untuk investigasi mendalam, kolaborasi pemecahan masalah kompleks, dan pendampingan intensif guru.",
            opts: cleanAndValidateOptions([
                { text: "Penguasaan konsep dasar pra-kelas membebaskan waktu tatap muka sepenuhnya untuk investigasi mendalam, kolaborasi pemecahan masalah kompleks, dan pendampingan intensif guru.", score: 1 },
                { text: "Guru tidak perlu lagi hadir di ruang kelas karena seluruh materi sudah dijelaskan melalui video.", score: 0 },
                { text: "Siswa dapat menyelesaikan pemecahan masalah industri kompleks tanpa perlu memahami teori tumbukan.", score: 0 },
                { text: "Waktu tatap muka digunakan seluruhnya untuk mencatat ulang isi video ke dalam buku tulis siswa.", score: 0 },
                { text: "Asesmen pembelajaran menjadi tidak diperlukan karena siswa sudah menonton video di rumah.", score: 0 }
            ]),
            exp: "Memadukan <strong>Flipped Classroom</strong> dengan <strong>PBL</strong> mengatasi kendala keterbatasan waktu jam pelajaran SMA: fase akuisisi pengetahuan dasar dilakukan sebelum kelas, sehingga jam tatap muka dimaksimalkan untuk investigasi dan pemecahan masalah tingkat tinggi.",
            cat: "Pedagogik SMA - Integrasi Model Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (REFLEKSI HOLISTIK PEDAGOGIK SMA):</strong><br>Dalam sebuah kelas inklusif SMA yang sangat beragam, seorang guru hendak merancang unit pembelajaran baru agar setiap peserta didik mencapai capaian pembelajaran optimal tanpa ada yang terpinggirkan. Urutan langkah perencanaan pembelajaran yang paling sistematis dan berpihak pada peserta didik adalah...",
            ans: "Melakukan asesmen diagnostik kesiapan, minat, dan profil belajar → Merancang tujuan dan rubrik jelas → Menyusun skenario fleksibel berbasis prinsip UDL dan diferensiasi → Melaksanakan asesmen formatif berkelanjutan sebagai dasar penyesuaian pembelajaran.",
            opts: cleanAndValidateOptions([
                { text: "Melakukan asesmen diagnostik kesiapan, minat, dan profil belajar → Merancang tujuan dan rubrik jelas → Menyusun skenario fleksibel berbasis prinsip UDL dan diferensiasi → Melaksanakan asesmen formatif berkelanjutan sebagai dasar penyesuaian pembelajaran.", score: 1 },
                { text: "Menyusun soal ujian akhir semester terlebih dahulu → Mengajar dengan metode ceramah tunggal → Memberikan nilai akhir tanpa umpan balik formatif.", score: 0 },
                { text: "Menyeragamkan seluruh bahan ajar cetak → Mengelompokkan siswa secara permanen berdasarkan nilai SMP → Menurunkan standar kompetensi bagi siswa yang kesulitan.", score: 0 },
                { text: "Memilih model pembelajaran populer tanpa memperhatikan karakteristik materi maupun kesiapan awal peserta didik.", score: 0 },
                { text: "Membebaskan siswa menentukan tujuan pembelajarannya sendiri di luar capaian pembelajaran kurikulum nasional.", score: 0 }
            ]),
            exp: "Perencanaan pembelajaran yang berpusat pada peserta didik (<em>student-centered</em>) selalu diawali dengan <strong>asesmen diagnostik</strong> untuk memetakan keragaman kebutuhan, dilanjutkan perumusan tujuan terukur, desain fleksibel berbasis <strong>UDL/diferensiasi</strong>, serta siklus <strong>asesmen formatif</strong> yang responsif.",
            cat: "Pedagogik SMA - Perencanaan Pembelajaran Berdiferensiasi"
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
            q: "<strong>STUDI KASUS LITERASI & NUMERASI (SMA):</strong><br>Dalam pembelajaran Sosiologi kelas XI mengenai ketimpangan sosial, Ibu Rina menyajikan infografis distribusi pendapatan penduduk melalui indeks Gini (\\( G \\)) di tiga provinsi selama 5 tahun terakhir. Sebagian besar siswa hanya mampu menyebutkan angka tertinggi dan terendah tanpa mampu menafsirkan dampak ketimpangan terhadap mobilitas sosial vertikal. Langkah pedagogis paling tepat untuk meningkatkan kompetensi literasi dan numerasi siswa adalah...",
            ans: "Membimbing siswa mengonstruksi argumen kausalitas dengan membandingkan tren indeks Gini terhadap data tingkat partisipasi pendidikan tinggi di ketiga provinsi tersebut.",
            opts: cleanAndValidateOptions([
                { text: "Membimbing siswa mengonstruksi argumen kausalitas dengan membandingkan tren indeks Gini terhadap data tingkat partisipasi pendidikan tinggi di ketiga provinsi tersebut.", score: 1 },
                { text: "Meminta siswa menghafalkan rumus matematis kurva Lorenz dan menghitung ulang seluruh data statistik pada lembar kerja secara manual.", score: 0 },
                { text: "Mengganti bahan ajar infografis numerik dengan artikel opini naratif agar siswa lebih mudah memahami dampak sosial tanpa terbebani angka.", score: 0 },
                { text: "Memberikan ceramah mendalam mengenai definisi indeks Gini menurut para ahli ekonomi sebelum menugaskan siswa merangkum isi buku paket.", score: 0 },
                { text: "Menugaskan siswa menyalin tabel distribusi pendapatan ke dalam buku catatan dan mewarnai grafik batang sesuai kategori wilayah.", score: 0 }
            ]),
            exp: "Integrasi <strong>literasi dan numerasi</strong> tingkat SMA menuntut siswa tidak sekadar membaca data eksplisit (<em>access and retrieve</em>), tetapi mengevaluasi dan merefleksikan makna kuantitatif (indeks Gini) untuk membangun argumen sosiologis berbasis bukti (<em>evidence-based reasoning</em>).",
            cat: "Pedagogik SMA - Literasi & Numerasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS TPACK (SMA):</strong><br>Pak Dimas, guru Kimia kelas X, ingin mengajarkan konsep kesetimbangan dinamis pada reaksi reversibel (\\( \\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g) \\)). Siswa sering mengalami miskonsepsi bahwa pada saat setimbang, reaksi kimia berhenti total dan konsentrasi reaktan selalu sama dengan produk. Penerapan kerangka kerja <em>TPACK</em> (<em>Technological Pedagogical Content Knowledge</em>) yang paling efektif untuk mengatasi miskonsepsi tersebut adalah...",
            ans: "Menggunakan simulasi interaktif PhET berbasis inkuiri terbimbing di mana siswa memanipulasi laju tumbukan partikel dan mengamati grafik laju reaksi maju-balik secara real-time.",
            opts: cleanAndValidateOptions([
                { text: "Menggunakan simulasi interaktif PhET berbasis inkuiri terbimbing di mana siswa memanipulasi laju tumbukan partikel dan mengamati grafik laju reaksi maju-balik secara real-time.", score: 1 },
                { text: "Menayangkan video rekaman ceramah guru kimia terkenal berdurasi 40 menit melalui proyektor LCD lalu memberikan kuis pilihan ganda daring.", score: 0 },
                { text: "Meminta siswa membuat poster digital menggunakan aplikasi desain grafis yang memuat definisi hukum kesetimbangan kimia dari buku teks.", score: 0 },
                { text: "Membagikan salindia presentasi beranimasi warna-warni berisi rumus tetapan kesetimbangan (\\( K_c \\) dan \\( K_p \\)) untuk dicatat siswa.", score: 0 },
                { text: "Melakukan praktikum titrasi asam-basa konvensional di laboratorium sambil meminta siswa merekam kegiatan mereka untuk diunggah ke media sosial.", score: 0 }
            ]),
            exp: "Esensi <strong>TPACK</strong> terletak pada irisan harmonis antara konten abstrak (kesetimbangan mikroskopik), pedagogi aktif (inkuiri terbimbing), dan teknologi yang memvisualisasikan fenomena submikroskopik (simulasi interaktif partikel dan grafik laju \\( v_{\\text{maju}} = v_{\\text{balik}} \\)).",
            cat: "Pedagogik SMA - Inovasi Teknologi (TPACK)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS COGNITIVE LOAD THEORY (SMA):</strong><br>Pada mata pelajaran Fisika kelas XII materi Induksi Elektromagnetik, Ibu Laras merancang media pembelajaran digital. Pada satu layar salindia, ia menampilkan teks penjelasan panjang tentang Hukum Faraday (\\( \\varepsilon = -N \\frac{\\Delta \\Phi}{\\Delta t} \\)), rekaman suara narasi yang membacakan teks tersebut kata demi kata, serta animasi fluks magnetik yang berputar cepat. Hasil evaluasi menunjukkan banyak siswa gagal memahami konsep. Berdasarkan <em>Cognitive Load Theory</em> (Sweller), penyebab utama kegagalan desain tersebut adalah...",
            ans: "Terjadinya extraneous cognitive load akibat redundancy effect dan split-attention effect yang membebani saluran visual serta auditori working memory secara bersamaan.",
            opts: cleanAndValidateOptions([
                { text: "Terjadinya extraneous cognitive load akibat redundancy effect dan split-attention effect yang membebani saluran visual serta auditori working memory secara bersamaan.", score: 1 },
                { text: "Rendahnya germane cognitive load karena rumus Hukum Faraday tidak dilengkapi dengan contoh soal hitungan bertingkat dari mudah ke sukar.", score: 0 },
                { text: "Hilangnya intrinsic cognitive load akibat penggunaan animasi magnetik yang terlalu menyederhanakan konsep turunan fluks terhadap waktu.", score: 0 },
                { text: "Kapasitas long-term memory siswa SMA yang belum matang untuk memproses simbol kalkulus diferensial dalam fenomena fisika.", score: 0 },
                { text: "Kurangnya variasi warna latar belakang dan efek transisi antarsalindia yang menyebabkan menurunnya atensi selektif siswa.", score: 0 }
            ]),
            exp: "Menurut <strong>Cognitive Load Theory</strong> dan prinsip multimedia Mayer, menampilkan teks panjang sekaligus narasi verbatim menimbulkan <em>redundancy effect</em>, sementara memisahkan teks dan animasi bergerak memicu <em>split-attention effect</em>. Keduanya meningkatkan <strong>extraneous cognitive load</strong> (beban kognitif luar) yang menghambat pemrosesan skema di memori kerja.",
            cat: "Pedagogik SMA - Cognitive Load Theory"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PSE - CASEL (SMA):</strong><br>Dalam proyek kolaboratif lintas mata pelajaran di kelas XI, terjadi konflik tajam antara dua anggota kelompok. Raka merasa ide risetnya diabaikan oleh Dinda yang mendominasi pembagian tugas, sehingga Raka memilih menarik diri dan menolak berkontribusi. Tindakan guru yang paling tepat untuk memfasilitasi pengembangan kompetensi <em>Social-Emotional Learning</em> (CASEL) secara komprehensif adalah...",
            ans: "Memfasilitasi dialog restoratif agar keduanya mengenali emosi masing-masing (self-awareness), melatih empati perspektif (social awareness), dan menyepakati pembagian peran berbasis musyawarah (relationship skills).",
            opts: cleanAndValidateOptions([
                { text: "Memfasilitasi dialog restoratif agar keduanya mengenali emosi masing-masing (self-awareness), melatih empati perspektif (social awareness), dan menyepakati pembagian peran berbasis musyawarah (relationship skills).", score: 1 },
                { text: "Memindahkan Raka ke kelompok lain secara sepihak agar proyek dapat segera selesai tepat waktu tanpa mengganggu nilai kelompok.", score: 0 },
                { text: "Memberikan teguran keras kepada Dinda di depan kelas agar tidak bersikap otoriter terhadap anggota kelompok lainnya.", score: 0 },
                { text: "Mengambil alih pembagian tugas kelompok tersebut dan menentukan jadwal kerja masing-masing siswa secara terperinci.", score: 0 },
                { text: "Meminta Raka untuk mengalah demi menjaga keharmonisan kelas dan menjanjikan tambahan nilai individu di akhir semester.", score: 0 }
            ]),
            exp: "Kerangka <strong>CASEL</strong> menekankan lima kompetensi inti: <em>self-awareness, self-management, social awareness, relationship skills,</em> dan <em>responsible decision-making</em>. Dialog restoratif melatih siswa meregulasi emosi, memahami sudut pandang teman, dan menegosiasikan solusi kolaboratif secara konstruktif.",
            cat: "Pedagogik SMA - Psikologi & PSE (CASEL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS GROWTH MINDSET (SMA):</strong><br>Setelah pengumuman hasil ujian tengah semester Matematika Peminatan kelas XI, Bagas mendapatkan nilai rendah pada materi Polinomial. Ia berkata kepada guru, <em>'Saya memang tidak punya bakat matematika seperti kakak saya, otak saya tidak cocok untuk hitungan abstrak.'</em> Respons guru yang paling tepat untuk menumbuhkan <em>Growth Mindset</em> (Carol Dweck) pada diri Bagas adalah...",
            ans: "Mengapresiasi bagian proses pengerjaan yang sudah benar, menganalisis letak kesalahan strategi bersama Bagas, dan menegaskan bahwa kemampuan aljabar berkembang melalui latihan terarah.",
            opts: cleanAndValidateOptions([
                { text: "Mengapresiasi bagian proses pengerjaan yang sudah benar, menganalisis letak kesalahan strategi bersama Bagas, dan menegaskan bahwa kemampuan aljabar berkembang melalui latihan terarah.", score: 1 },
                { text: "Menghibur Bagas dengan mengatakan bahwa setiap orang memiliki kecerdasan majemuk dan ia bisa mengandalkan nilai seni atau olahraga untuk mendongkrak rapor.", score: 0 },
                { text: "Memuji kecerdasan alami Bagas dan meyakinkannya bahwa nilai rendah tersebut hanya karena soal ujian kali ini terlalu sulit.", score: 0 },
                { text: "Memberikan paket 50 soal polinomial tambahan untuk dikerjakan di rumah tanpa umpan balik agar Bagas terbiasa dengan tekanan ujian.", score: 0 },
                { text: "Menurunkan standar soal remedial khusus untuk Bagas agar ia segera mendapatkan pengalaman sukses dan tidak merasa rendah diri.", score: 0 }
            ]),
            exp: "Intervensi <strong>Growth Mindset</strong> berfokus pada pujian terhadap proses/strategi (<em>process praise</em>), memandang kesalahan sebagai umpan balik diagnostik untuk membangun koneksi sinaptik baru, serta menanamkan keyakinan bahwa kecerdasan bersifat plastis (<em>malleable</em>), bukan entitas tetap (<em>fixed</em>).",
            cat: "Pedagogik SMA - Psikologi & PSE (Growth Mindset)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS TEORI FLOW (SMA):</strong><br>Perhatikan grafik model kondisi mental Csikszentmihalyi berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='300' height='155' viewBox='0 0 300 155' xmlns='http://www.w3.org/2000/svg'><line x1='45' y1='130' x2='275' y2='130' stroke='#334155' stroke-width='2'/><line x1='45' y1='130' x2='45' y2='15' stroke='#334155' stroke-width='2'/><polygon points='45,130 265,20 265,65 95,130' fill='#DCFCE7' stroke='#16A34A' stroke-width='1.5'/><text x='15' y='75' fill='#1E293B' font-size='9' font-weight='bold' transform='rotate(-90 15,75)' text-anchor='middle'>Tingkat Tantangan</text><text x='160' y='147' fill='#1E293B' font-size='9' font-weight='bold' text-anchor='middle'>Tingkat Keterampilan Siswa</text><text x='105' y='45' fill='#DC2626' font-size='10' font-weight='bold' text-anchor='middle'>Zona X (Kecemasan)</text><text x='175' y='78' fill='#15803D' font-size='10' font-weight='bold' text-anchor='middle'>Kanal FLOW</text><text x='220' y='112' fill='#2563EB' font-size='10' font-weight='bold' text-anchor='middle'>Zona Y (Kebosanan)</text></svg></div>Dalam kelas Pemrograman Dasar SMA, sebagian siswa berada di <strong>Zona X</strong> (frustrasi karena sintaks algoritma terlalu rumit) dan sebagian lainnya berada di <strong>Zona Y</strong> (mengantuk karena tugas terlalu mudah). Strategi diferensiasi instruksional yang paling tepat untuk membawa seluruh siswa ke dalam <strong>Kanal FLOW</strong> adalah...",
            ans: "Menyediakan tantangan berjenjang (tiered assignments) dengan scaffolding bertahap bagi siswa di Zona X dan proyek ekstensi open-ended bagi siswa di Zona Y.",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan tantangan berjenjang (tiered assignments) dengan scaffolding bertahap bagi siswa di Zona X dan proyek ekstensi open-ended bagi siswa di Zona Y.", score: 1 },
                { text: "Menyeragamkan tingkat kesulitan soal ke level menengah agar siswa di Zona X tidak terlalu tertekan dan siswa di Zona Y tetap mengikuti aturan kelas.", score: 0 },
                { text: "Meminta siswa di Zona Y untuk berhenti mengerjakan tugasnya dan menggantikan peran guru mengajar seluruh siswa di Zona X sepanjang jam pelajaran.", score: 0 },
                { text: "Menambah batas waktu pengerjaan tugas yang sama hingga dua kali lipat agar siswa di Zona X memiliki kesempatan menyelesaikannya.", score: 0 },
                { text: "Memberikan hukuman pengurangan poin bagi siswa di Zona Y yang mengantuk serta mewajibkan siswa di Zona X mengikuti les tambahan.", score: 0 }
            ]),
            exp: "Teori <strong>Flow</strong> (Mihaly Csikszentmihalyi) menyatakan bahwa keterlibatan optimal terjadi saat <em>perceived challenge</em> seimbang dengan <em>perceived skill</em>. <em>Scaffolding</em> menurunkan hambatan awal bagi kelompok cemas (Zona X), sedangkan tantangan terbuka meningkatkan kompleksitas bagi kelompok bosan (Zona Y).",
            cat: "Pedagogik SMA - Psikologi & PSE (Flow)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI & NUMERASI (SMA):</strong><br>Dalam pembelajaran Biologi kelas X materi Ekosistem dan Perubahan Iklim, guru memberikan data tabel emisi karbon sektor energi dan grafik laju deforestasi selama 10 tahun. Siswa diminta memprediksi dampak jangka panjang jika laju emisi meningkat sebesar \\( 4\\% \\) per tahun secara eksponensial (\\( E_t = E_0(1 + r)^t \\)). Indikator kemampuan literasi sains dan numerasi tingkat tinggi yang paling akurat diukur melalui tugas ini adalah...",
            ans: "Kemampuan memodelkan fenomena lingkungan secara matematis dan mengevaluasi implikasi ekologis serta kebijakan mitigasi berdasarkan proyeksi data.",
            opts: cleanAndValidateOptions([
                { text: "Kemampuan memodelkan fenomena lingkungan secara matematis dan mengevaluasi implikasi ekologis serta kebijakan mitigasi berdasarkan proyeksi data.", score: 1 },
                { text: "Ketepatan siswa dalam menghafal nama-nama gas rumah kaca beserta persentase komposisinya di lapisan troposfer bumi.", score: 0 },
                { text: "Kecepatan siswa menghitung perkalian bilangan desimal berpangkat tanpa menggunakan alat bantu kalkulator ilmiah.", score: 0 },
                { text: "Kerapian siswa dalam menyalin ulang grafik laju deforestasi dari lembar soal ke dalam kertas milimeter blok.", score: 0 },
                { text: "Kemampuan siswa mendefinisikan istilah efek rumah kaca dan pemanasan global sesuai glosarium buku teks biologi.", score: 0 }
            ]),
            exp: "Pada jenjang SMA, literasi dan numerasi beririsan pada kemampuan <strong>formulate, employ, and interpret</strong> matematika dalam konteks dunia nyata (sains/lingkungan) untuk mengambil keputusan dan mengevaluasi kebijakan berbasis bukti.",
            cat: "Pedagogik SMA - Literasi & Numerasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS TPACK (SMA):</strong><br>Ibu Maya mengajar Sejarah Indonesia kelas XI dengan topik <em>Strategi Perjuangan Diplomasi Mempertahankan Kemerdekaan</em>. Ia ingin siswa tidak hanya menghafal kronologi perjanjian, tetapi mampu menganalisis multi-perspektif aktor sejarah secara kritis. Rancangan pembelajaran berbasis <em>TPACK</em> yang paling transformatif adalah...",
            ans: "Memanfaatkan arsip digital primer (surat kabar sezaman & dokumen perundingan) melalui platform anotasi kolaboratif agar siswa membandingkan narasi Indonesia, Belanda, dan PBB.",
            opts: cleanAndValidateOptions([
                { text: "Memanfaatkan arsip digital primer (surat kabar sezaman & dokumen perundingan) melalui platform anotasi kolaboratif agar siswa membandingkan narasi Indonesia, Belanda, dan PBB.", score: 1 },
                { text: "Menugaskan siswa mencari ringkasan Perjanjian Linggarjati di mesin pencari lalu menyalinnya ke dalam dokumen pengolah kata secara berkelompok.", score: 0 },
                { text: "Menggunakan aplikasi kuis daring berbatas waktu untuk menguji ketepatan siswa mengingat tanggal dan lokasi pelaksanaan setiap perjanjian.", score: 0 },
                { text: "Menayangkan film dokumenter sejarah berdurasi satu jam di kelas kemudian meminta siswa menuliskan pesan moral dari film tersebut.", score: 0 },
                { text: "Membuat grup percakapan daring agar siswa dapat bertanya jawab mengenai kisi-kisi soal ulangan harian sejarah.", score: 0 }
            ]),
            exp: "Dalam perspektif sejarah (<em>Content Knowledge</em>), berpikir historis menuntut kritik sumber primer dan multiperspektivitas. <em>Pedagogical Knowledge</em> berupa analisis kolaboratif dipadukan dengan <em>Technological Knowledge</em> (arsip digital & anotasi bersama) menghasilkan pembelajaran bermakna.",
            cat: "Pedagogik SMA - Inovasi Teknologi (TPACK)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS COGNITIVE LOAD THEORY (SMA):</strong><br>Dalam pembelajaran Matematika kelas X materi Trigonometri, Pak Hendra memberikan 10 soal latihan pembuktian identitas trigonometri secara langsung setelah menjelaskan definisi sinus, kosinus, dan tangen. Banyak siswa mengalami kebuntuan dan kelelahan mental. Jika Pak Hendra menerapkan strategi <em>Worked-Example Effect</em> dan <em>Fading</em> berdasarkan <em>Cognitive Load Theory</em>, langkah yang paling tepat adalah...",
            ans: "Menyajikan contoh penyelesaian langkah demi langkah yang terstruktur (worked example), diikuti soal dengan sebagian langkah rumpang (completion problem), sebelum latihan mandiri penuh.",
            opts: cleanAndValidateOptions([
                { text: "Menyajikan contoh penyelesaian langkah demi langkah yang terstruktur (worked example), diikuti soal dengan sebagian langkah rumpang (completion problem), sebelum latihan mandiri penuh.", score: 1 },
                { text: "Memberikan kunci jawaban lengkap di bagian belakang lembar kerja agar siswa dapat langsung mencocokkan hasil akhir tanpa perlu menuliskan prosesnya.", score: 0 },
                { text: "Mengurangi jumlah soal latihan dari sepuluh menjadi dua soal bertipe olimpiade agar beban kognitif siswa tidak menumpuk.", score: 0 },
                { text: "Meminta siswa mengerjakan seluruh soal pembuktian secara acak dalam kelompok besar tanpa panduan langkah awal agar melatih kemandirian.", score: 0 },
                { text: "Menjelaskan ulang definisi perbandingan trigonometri secara berulang-ulang dengan suara lebih lantang sebelum siswa mulai mengerjakan soal.", score: 0 }
            ]),
            exp: "Bagi pembelajar pemula (<em>novice learners</em>), pemecahan masalah terbuka tanpa panduan memicu pencarian acak (<em>means-ends analysis</em>) yang menguras memori kerja. Strategi <strong>Worked Examples</strong> yang diikuti <strong>Fading</strong> (menghilangkan bantuan secara bertahap) mengoptimalkan <em>germane cognitive load</em> untuk pembentukan skema.",
            cat: "Pedagogik SMA - Cognitive Load Theory"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PSE - CASEL (SMA):</strong><br>Menjelang ujian akhir sekolah dan seleksi masuk perguruan tinggi, banyak siswa kelas XII mengalami stres akademik akut, sulit tidur, dan mudah tersinggung saat berdiskusi di kelas. Guru Bimbingan Konseling bersama guru mata pelajaran ingin mengintegrasikan kompetensi <em>Self-Management</em> (CASEL) dalam rutinitas kelas. Strategi paling efektif dan relevan untuk siswa SMA adalah...",
            ans: "Mengajarkan teknik regulasi stres berbasis bukti (seperti pernapasan diafragma dan pemetaan prioritas tugas) serta melatih siswa menyusun target belajar mingguan yang realistis.",
            opts: cleanAndValidateOptions([
                { text: "Mengajarkan teknik regulasi stres berbasis bukti (seperti pernapasan diafragma dan pemetaan prioritas tugas) serta melatih siswa menyusun target belajar mingguan yang realistis.", score: 1 },
                { text: "Menghapus seluruh tugas terstruktur dan penilaian formatif di kelas XII agar siswa terbebas sepenuhnya dari tekanan akademik.", score: 0 },
                { text: "Memberikan ceramah motivasi setiap pagi tentang pentingnya perjuangan keras dan risiko kegagalan jika tidak belajar hingga larut malam.", score: 0 },
                { text: "Memasang papan peringkat nilai try-out secara terbuka di dinding kelas untuk memacu adrenalin dan daya juang siswa.", score: 0 },
                { text: "Menyarankan siswa yang mengalami kecemasan untuk beristirahat di unit kesehatan sekolah setiap kali pelajaran berlangsung.", score: 0 }
            ]),
            exp: "Kompetensi <strong>Self-Management</strong> dalam kerangka CASEL mencakup kemampuan mengelola stres, mengendalikan impuls, memotivasi diri, serta menetapkan dan memantau pencapaian tujuan pribadi dan akademik secara terorganisir.",
            cat: "Pedagogik SMA - Psikologi & PSE (CASEL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI & NUMERASI (SMA):</strong><br>Dalam pembelajaran Ekonomi kelas XI mengenai Inflasi dan Kebijakan Moneter, guru menyajikan dua artikel berita dengan sudut pandang berbeda terkait kenaikan suku bunga acuan Bank Indonesia (\\( \\text{BI Rate} \\)) sebesar \\( 25 \\text{ basis poin} \\) menjadi \\( 6,25\\% \\), disertai tabel indeks harga konsumen (IHK). Tugas yang paling tepat untuk melatih evaluasi kritis literasi finansial dan numerasi siswa adalah...",
            ans: "Meminta siswa memverifikasi klaim kedua artikel menggunakan perhitungan laju inflasi dari data IHK, lalu menilai dampak kenaikan suku bunga terhadap cicilan kredit UMKM dan daya beli rumah tangga.",
            opts: cleanAndValidateOptions([
                { text: "Meminta siswa memverifikasi klaim kedua artikel menggunakan perhitungan laju inflasi dari data IHK, lalu menilai dampak kenaikan suku bunga terhadap cicilan kredit UMKM dan daya beli rumah tangga.", score: 1 },
                { text: "Menugaskan siswa mencari arti istilah basis poin dan indeks harga konsumen dalam kamus istilah ekonomi kemudian membacakannya di depan kelas.", score: 0 },
                { text: "Meminta siswa memilih salah satu artikel yang paling disukai bahasanya dan menuliskan ringkasan satu paragraf tanpa melihat tabel IHK.", score: 0 },
                { text: "Memberikan soal latihan menghitung bunga tunggal tabungan bank selama satu tahun dengan suku bunga tetap \\( 6,25\\% \\).", score: 0 },
                { text: "Mengadakan debat terbuka mengenai siapa pihak yang paling bersalah atas terjadinya kenaikan harga bahan pokok di pasar tradisional.", score: 0 }
            ]),
            exp: "Soal ini memadukan <strong>literasi kritis</strong> (membandingkan dan memverifikasi bias dua sumber teks) dengan <strong>numerasi terapan</strong> (menghitung laju inflasi dari IHK dan menganalisis implikasi perubahan persentase suku bunga dalam konteks ekonomi nyata).",
            cat: "Pedagogik SMA - Literasi & Numerasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS TPACK (SMA):</strong><br>Dalam mata pelajaran Geografi kelas XI materi Mitigasi Bencana Hidrometeorologi, guru ingin siswa mengidentifikasi zona rawan banjir bandang di wilayah kabupaten mereka dan merancang jalur evakuasi. Integrasi teknologi yang mencerminkan level tertinggi pada model <em>TPACK</em> dan <em>SAMR</em> (Redefinition) adalah...",
            ans: "Membimbing siswa melakukan tumpang susun (overlay) data curah hujan, kemiringan lereng, dan tutupan lahan menggunakan Sistem Informasi Geografis (SIG/WebGIS) untuk memetakan rute evakuasi berbasis bukti spasial.",
            opts: cleanAndValidateOptions([
                { text: "Membimbing siswa melakukan tumpang susun (overlay) data curah hujan, kemiringan lereng, dan tutupan lahan menggunakan Sistem Informasi Geografis (SIG/WebGIS) untuk memetakan rute evakuasi berbasis bukti spasial.", score: 1 },
                { text: "Meminta siswa mengunduh peta administrasi kabupaten dari internet, mencetaknya, lalu mewarnai daerah aliran sungai menggunakan pensil warna.", score: 0 },
                { text: "Menampilkan tangkapan layar citra satelit kota dari aplikasi peta daring pada layar proyektor sementara guru menjelaskan lokasi rawan banjir.", score: 0 },
                { text: "Menugaskan siswa membuat salindia presentasi mengenai jenis-jenis bencana banjir dan langkah-langkah penyelamatan diri secara umum.", score: 0 },
                { text: "Menggunakan formulir daring untuk mengumpulkan pendapat siswa mengenai penyebab banjir yang sering terjadi di sekitar rumah mereka.", score: 0 }
            ]),
            exp: "Analisis spasial menggunakan <strong>WebGIS</strong> memungkinkan siswa melakukan pemodelan geospasial (<em>overlay</em> parameter fisik) yang tidak mungkin dilakukan secara manual, sehingga selaras dengan integrasi mendalam antara konten geografi, pedagogi pemecahan masalah, dan teknologi autentik.",
            cat: "Pedagogik SMA - Inovasi Teknologi (TPACK)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS COGNITIVE LOAD THEORY (SMA):</strong><br>Perhatikan diagram desain materi ajar Biologi sel berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='320' height='130' viewBox='0 0 320 130' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='15' width='135' height='100' rx='6' fill='#FEF2F2' stroke='#DC2626' stroke-width='1.5'/><text x='77' y='32' fill='#991B1B' font-size='9' font-weight='bold' text-anchor='middle'>Desain A (Terpisah)</text><circle cx='50' cy='68' r='22' fill='#FCA5A5' stroke='#B91C1C'/><text x='50' y='71' fill='#7F1D1D' font-size='8' font-weight='bold' text-anchor='middle'>1   2   3</text><text x='110' y='55' fill='#334155' font-size='8' text-anchor='middle'>Legenda:</text><text x='110' y='68' fill='#334155' font-size='7.5' text-anchor='middle'>1: Nukleus</text><text x='110' y='79' fill='#334155' font-size='7.5' text-anchor='middle'>2: Ribosom</text><text x='110' y='90' fill='#334155' font-size='7.5' text-anchor='middle'>3: Mitokondria</text><rect x='175' y='15' width='135' height='100' rx='6' fill='#F0FDF4' stroke='#16A34A' stroke-width='1.5'/><text x='242' y='32' fill='#166534' font-size='9' font-weight='bold' text-anchor='middle'>Desain B (Terintegrasi)</text><circle cx='242' cy='72' r='24' fill='#86EFAC' stroke='#15803D'/><text x='202' y='55' fill='#14532D' font-size='7.5' font-weight='bold'>Nukleus</text><line x1='225' y1='55' x2='236' y2='64' stroke='#14532D' stroke-width='1'/><text x='282' y='65' fill='#14532D' font-size='7.5' font-weight='bold' text-anchor='end'>Ribosom</text><text x='285' y='95' fill='#14532D' font-size='7.5' font-weight='bold' text-anchor='end'>Mitokondria</text></svg></div>Berdasarkan prinsip <em>Spatial Contiguity</em> dalam <em>Cognitive Load Theory</em>, mengapa <strong>Desain B</strong> jauh lebih efektif meningkatkan pemahaman siswa dibandingkan Desain A?",
            ans: "Desain B mengeliminasi pencarian visual bolak-balik antara nomor dan legenda sehingga kapasitas memori kerja terfokus pada integrasi skema struktur dan fungsi organel.",
            opts: cleanAndValidateOptions([
                { text: "Desain B mengeliminasi pencarian visual bolak-balik antara nomor dan legenda sehingga kapasitas memori kerja terfokus pada integrasi skema struktur dan fungsi organel.", score: 1 },
                { text: "Desain B memiliki ukuran gambar sel yang lebih besar sehingga merangsang aktivasi lobus oksipital secara maksimal.", score: 0 },
                { text: "Desain A menggunakan angka numerik yang memicu kecemasan matematika pada siswa saat mempelajari pelajaran biologi.", score: 0 },
                { text: "Desain B mengurangi intrinsic cognitive load karena menghilangkan seluruh informasi teknis tentang fungsi organel sel.", score: 0 },
                { text: "Desain A melanggar prinsip dual-coding karena tidak menyertakan rekaman suara pelafalan istilah latin organel sel.", score: 0 }
            ]),
            exp: "Prinsip <strong>Spatial Contiguity</strong> menyatakan bahwa siswa belajar lebih baik ketika kata dan gambar yang saling berkaitan ditempatkan berdekatan secara spasial, sehingga mencegah <em>split-attention effect</em> (pemborosan sumber daya memori kerja untuk mencocokkan kode angka dan daftar legenda).",
            cat: "Pedagogik SMA - Cognitive Load Theory"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS GROWTH MINDSET (SMA):</strong><br>Dalam kelas Bahasa Inggris kelas X, banyak siswa enggan berbicara saat sesi <em>public speaking</em> karena takut ditertawakan teman jika melakukan kesalahan tata bahasa (<em>grammar</em>) atau pelafalan. Untuk membangun budaya kelas yang aman secara psikologis dan berorientasi <em>Growth Mindset</em>, kebijakan kelas yang paling tepat diterapkan guru adalah...",
            ans: "Menetapkan norma bahwa kesalahan berbahasa adalah indikator proses belajar aktif, menggunakan rubrik yang menilai keberanian menyampaikan gagasan, serta memberikan umpan balik korektif secara personal.",
            opts: cleanAndValidateOptions([
                { text: "Menetapkan norma bahwa kesalahan berbahasa adalah indikator proses belajar aktif, menggunakan rubrik yang menilai keberanian menyampaikan gagasan, serta memberikan umpan balik korektif secara personal.", score: 1 },
                { text: "Mengoreksi setiap kesalahan tata bahasa dan pelafalan siswa secara langsung saat mereka sedang berbicara agar kesalahan tersebut tidak menular ke siswa lain.", score: 0 },
                { text: "Membebaskan siswa yang pemalu untuk mengganti tugas berbicara di depan kelas dengan tugas menulis esai di rumah agar nilai mereka tetap aman.", score: 0 },
                { text: "Hanya menunjuk siswa yang sudah fasih berbahasa Inggris untuk tampil berpidato sebagai model percontohan bagi teman-temannya.", score: 0 },
                { text: "Memberikan pujian tinggi bagi siswa yang berbicara tanpa kesalahan sama sekali dan memberi catatan merah bagi siswa yang masih terbata-bata.", score: 0 }
            ]),
            exp: "Budaya <strong>Growth Mindset</strong> memandang kesalahan (<em>mistakes</em>) sebagai bagian esensial dari pembelajaran (<em>productive failure</em>). Interupsi korektif di depan umum memicu <em>fixed mindset</em> dan kecemasan performa, sedangkan norma keamanan psikologis mendorong keberanian mengambil risiko intelektual.",
            cat: "Pedagogik SMA - Psikologi & PSE (Growth Mindset)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PSE - CASEL (SMA):</strong><br>Sebuah unggahan anonim di media sosial sekolah menyebarkan rumor negatif tentang salah seorang siswi kelas XI, yang memicu perundungan siber (<em>cyberbullying</em>) di kolom komentar. Sebagai wali kelas sekaligus guru PPKn, langkah strategis berbasis dimensi <em>Social Awareness</em> dan <em>Responsible Decision-Making</em> (CASEL) yang paling tepat adalah...",
            ans: "Memfasilitasi diskusi reflektif tentang dampak empatik jejak digital, melatih siswa menganalisis konsekuensi etis dan hukum penyebaran informasi tanpa verifikasi, serta mendampingi korban secara aman.",
            opts: cleanAndValidateOptions([
                { text: "Memfasilitasi diskusi reflektif tentang dampak empatik jejak digital, melatih siswa menganalisis konsekuensi etis dan hukum penyebaran informasi tanpa verifikasi, serta mendampingi korban secara aman.", score: 1 },
                { text: "Menyita seluruh telepon genggam siswa di kelas tersebut selama satu bulan penuh untuk mencegah akses ke media sosial.", score: 0 },
                { text: "Meminta siswi yang menjadi korban rumor untuk meminta maaf secara terbuka agar kegaduhan di media sosial segera mereda.", score: 0 },
                { text: "Mengabaikan peristiwa tersebut karena terjadi di luar jam pelajaran sekolah dan merupakan ranah pribadi siswa di dunia maya.", score: 0 },
                { text: "Menginterogasi seluruh siswa satu per satu dengan ancaman skorsing jika tidak ada yang mengaku sebagai pemilik akun anonim.", score: 0 }
            ]),
            exp: "Dimensi <strong>Social Awareness</strong> melatih empati dan pemahaman dampak perilaku terhadap martabat orang lain, sementara <strong>Responsible Decision-Making</strong> melatih evaluasi konsekuensi etis, norma sosial, dan keselamatan dalam berinteraksi di ruang digital.",
            cat: "Pedagogik SMA - Psikologi & PSE (CASEL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI & NUMERASI (SMA):</strong><br>Dalam pembelajaran Sejarah dan PPKn kelas XII, guru menyajikan grafik tren partisipasi pemilih muda pada tiga pemilu terakhir beserta survei alasan golput (tidak memilih). Sebagian siswa menyimpulkan bahwa generasi muda semakin apatis terhadap politik karena persentase golput naik \\( 3\\% \\). Pertanyaan pemantik guru yang paling efektif untuk mengasah literasi data dan berpikir kritis siswa adalah...",
            ans: "'Apakah data jumlah sampel survei dan konteks akses TPS pada grafik sudah cukup untuk menyimpulkan sikap apatis, atau ada faktor struktural lain yang tersembunyi di balik angka tersebut?'",
            opts: cleanAndValidateOptions([
                { text: "'Apakah data jumlah sampel survei dan konteks akses TPS pada grafik sudah cukup untuk menyimpulkan sikap apatis, atau ada faktor struktural lain yang tersembunyi di balik angka tersebut?'", score: 1 },
                { text: "'Berapa selisih persentase jumlah pemilih muda antara pemilu pertama dan pemilu ketiga jika dihitung dalam satuan persen?'", score: 0 },
                { text: "'Mengapa menurut undang-undang setiap warga negara yang telah berusia 17 tahun memiliki hak untuk memilih dalam pemilu?'", score: 0 },
                { text: "'Siapa saja tokoh pemuda dalam sejarah Indonesia yang berperan aktif memperjuangkan kemerdekaan sebelum tahun 1945?'", score: 0 },
                { text: "'Dapatkah kalian menyebutkan tiga warna grafik yang digunakan untuk membedakan kategori usia pemilih pada infografis tersebut?'", score: 0 }
            ]),
            exp: "Literasi data tingkat lanjut menuntut kesadaran akan keterbatasan data (<em>data skepticism</em>), validitas sampel, dan kemampuan membedakan antara korelasi kuantitatif dan kesimpulan kausal yang terlalu menyederhanakan (<em>hasty generalization</em>).",
            cat: "Pedagogik SMA - Literasi & Numerasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS TPACK (SMA):</strong><br>Pak Arif, guru Bahasa Indonesia kelas XI, ingin melatih kemampuan menulis teks argumentasi yang terstruktur dan bebas plagiarisme. Ia memanfaatkan asisten penulisan berbasis Kecerdasan Artifisial (<em>Generative AI</em>) dalam pembelajaran. Implementasi <em>TPACK</em> yang paling etis dan pedagogis adalah...",
            ans: "Menugaskan siswa menyusun kerangka argumen mandiri terlebih dahulu, lalu menggunakan AI sebagai mitra debat untuk menguji kelemahan argumen mereka sambil memverifikasi validitas setiap referensi sumber.",
            opts: cleanAndValidateOptions([
                { text: "Menugaskan siswa menyusun kerangka argumen mandiri terlebih dahulu, lalu menggunakan AI sebagai mitra debat untuk menguji kelemahan argumen mereka sambil memverifikasi validitas setiap referensi sumber.", score: 1 },
                { text: "Melarang total penggunaan perangkat digital selama pelajaran menulis dan mewajibkan siswa menulis tangan di kertas folio bergaris.", score: 0 },
                { text: "Memperbolehkan siswa menghasilkan seluruh draf esai menggunakan AI asalkan mereka mengubah sebagian kosakata menggunakan kamus sinonim.", score: 0 },
                { text: "Menggunakan AI sepenuhnya untuk menilai esai siswa tanpa dibaca ulang oleh guru demi mempercepat proses rekapitulasi nilai rapor.", score: 0 },
                { text: "Meminta siswa menyalin perintah (prompt) yang sama persis dari guru agar hasil tulisan AI seluruh kelas seragam dan mudah dinilai.", score: 0 }
            ]),
            exp: "Integrasi <strong>TPACK</strong> di era AI menempatkan teknologi sebagai <em>cognitive partner</em> (mitra berpikir kritis untuk menguji kontra-argumen dan melatih literasi verifikasi halusinasi AI), bukan sebagai pengganti proses berpikir (<em>cognitive offloading</em>).",
            cat: "Pedagogik SMA - Inovasi Teknologi (TPACK)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS TEORI FLOW (SMA):</strong><br>Dalam proyek pembuatan karya seni rupa terapan kelas XI, guru mengamati bahwa ketika ia memberikan kebebasan penuh tanpa kriteria maupun tenggat waktu yang jelas, siswa justru bingung dan menunda pekerjaan. Sebaliknya, ketika guru mendikte setiap detail bentuk dan warna, siswa kehilangan antusiasme. Menurut perspektif <em>Flow Theory</em>, kondisi struktur tugas yang paling optimal untuk memicu keadaan <em>Flow</em> adalah...",
            ans: "Menetapkan tujuan proyek yang jelas dan rubrik kriteria yang terukur, disertai umpan balik formatif segera, namun tetap memberikan otonomi kreatif dalam memilih teknik dan tema.",
            opts: cleanAndValidateOptions([
                { text: "Menetapkan tujuan proyek yang jelas dan rubrik kriteria yang terukur, disertai umpan balik formatif segera, namun tetap memberikan otonomi kreatif dalam memilih teknik dan tema.", score: 1 },
                { text: "Memberikan penilaian akhir hanya di penghujung semester agar siswa tidak merasa diawasi selama proses berkarya di studio seni.", score: 0 },
                { text: "Menyediakan satu contoh karya baku yang wajib ditiru secara identik oleh seluruh siswa agar standar kualitas kelas terjaga.", score: 0 },
                { text: "Mengubah kriteria penilaian setiap minggu berdasarkan perkembangan tren seni rupa terkini agar siswa terus tertantang.", score: 0 },
                { text: "Memutar musik pop dengan volume keras sepanjang jam pelajaran agar suasana kelas menjadi santai dan tidak menegangkan.", score: 0 }
            ]),
            exp: "Tiga prasyarat struktural terjadinya <strong>Flow</strong> menurut Csikszentmihalyi adalah: (1) <em>clear goals</em> (tujuan yang jelas), (2) <em>immediate feedback</em> (umpan balik langsung atas kemajuan), dan (3) <em>balance between challenge and skill</em> yang didukung oleh rasa kendali/otonomi (<em>sense of control</em>).",
            cat: "Pedagogik SMA - Psikologi & PSE (Flow)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS COGNITIVE LOAD THEORY (SMA):</strong><br>Pada mata pelajaran Kimia kelas XI materi Stoikiometri Larutan, guru menjelaskan langkah penyetaraan reaksi redoks menggunakan metode setengah reaksi sambil secara bersamaan menuliskan sepuluh langkah konversi satuan mol, massa molar, dan molaritas dalam satu papan tulis penuh tanpa jeda. Berdasarkan prinsip <em>Segmenting</em> dan <em>Pre-training</em> dalam <em>Cognitive Load Theory</em>, perbaikan yang harus dilakukan guru adalah...",
            ans: "Memastikan penguasaan konsep prasyarat (bilangan oksidasi dan konsep mol) terlebih dahulu, lalu memecah prosedur penyetaraan menjadi tahapan-tahapan kecil dengan jeda latihan singkat di setiap tahap.",
            opts: cleanAndValidateOptions([
                { text: "Memastikan penguasaan konsep prasyarat (bilangan oksidasi dan konsep mol) terlebih dahulu, lalu memecah prosedur penyetaraan menjadi tahapan-tahapan kecil dengan jeda latihan singkat di setiap tahap.", score: 1 },
                { text: "Menuliskan seluruh rumus stoikiometri menggunakan spidol berwarna merah dan hijau agar terlihat lebih mencolok dari bangku belakang.", score: 0 },
                { text: "Menjelaskan metode setengah reaksi dan metode perubahan bilangan oksidasi secara beriringan agar siswa dapat membandingkan keduanya sekaligus.", score: 0 },
                { text: "Mempercepat tempo penjelasan agar seluruh langkah muat dalam satu sesi dan menyisakan waktu lebih banyak untuk mencatat.", score: 0 },
                { text: "Membagikan foto papan tulis melalui grup pesan instan agar siswa tidak perlu menyalin penjelasan guru selama pembelajaran berlangsung.", score: 0 }
            ]),
            exp: "Materi dengan interaksi elemen tinggi (<em>high element interactivity</em>) seperti stoikiometri redoks memiliki <em>intrinsic cognitive load</em> yang besar. Prinsip <strong>Pre-training</strong> (mengaktifkan skema prasyarat) dan <strong>Segmenting</strong> (memecah materi menjadi bagian-bagian terkelola) mencegah memori kerja mengalami kelebihan beban (<em>overload</em>).",
            cat: "Pedagogik SMA - Cognitive Load Theory"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI & NUMERASI (SMA):</strong><br>Dalam pembelajaran Penjasorkes kelas XI mengenai kebugaran jasmani dan nutrisi remaja, siswa diminta menganalisis label informasi nilai gizi pada tiga merek minuman kemasan populer. Setiap kemasan mencantumkan takaran saji \\( 250 \\text{ mL} \\) dengan kandungan gula \\( 24 \\text{ gram} \\), padahal isi bersih botol adalah \\( 600 \\text{ mL} \\). Kompetensi literasi dan numerasi yang paling bermakna untuk dikembangkan guru melalui konteks ini adalah...",
            ans: "Menghitung total asupan gula proporsional per botol utuh, membandingkannya dengan batas harian WHO, dan mengevaluasi strategi pemasaran takaran saji pada label produk.",
            opts: cleanAndValidateOptions([
                { text: "Menghitung total asupan gula proporsional per botol utuh, membandingkannya dengan batas harian WHO, dan mengevaluasi strategi pemasaran takaran saji pada label produk.", score: 1 },
                { text: "Menghafalkan fungsi fisiologis glukosa, fruktosa, dan sukrosa dalam proses glikolisis aerobik pada sel otot manusia.", score: 0 },
                { text: "Menyalin seluruh daftar komposisi bahan pengawet dan pewarna buatan dari ketiga botol minuman ke dalam tabel laporan.", score: 0 },
                { text: "Melakukan lari jarak jauh di lapangan sekolah untuk membakar kalori setelah siswa meminum salah satu produk kemasan tersebut.", score: 0 },
                { text: "Mengurutkan ketiga merek minuman berdasarkan harga jual eceran terendah hingga tertinggi di kantin sekolah.", score: 0 }
            ]),
            exp: "Konteks autentik membaca label gizi melatih <strong>penalaran proporsional</strong> (numerasi: \\( \\frac{600}{250} \\times 24\\text{ g} = 57,6\\text{ g} \\)) sekaligus <strong>literasi kesehatan kritis</strong> dalam mengambil keputusan konsumsi sehari-hari.",
            cat: "Pedagogik SMA - Literasi & Numerasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS GROWTH MINDSET (SMA):</strong><br>Sari adalah siswi berprestasi tinggi di kelas X yang selalu meraih nilai sempurna pada tugas-tugas rutin. Namun, ketika guru memberikan proyek riset terbuka yang menuntut eksplorasi mandiri tanpa panduan baku, Sari tampak cemas, menolak mencoba ide baru, dan terus bertanya, <em>'Apakah ini sudah sesuai dengan yang Bapak inginkan untuk mendapat nilai 100?'</em> Analisis psikologis yang paling tepat atas perilaku Sari dan intervensinya adalah...",
            ans: "Sari menunjukkan kecenderungan fixed mindset yang bergantung pada validasi nilai mudah; guru perlu memberinya tantangan berisiko rendah (low-stakes) dan mengapresiasi keberanian bereksperimen.",
            opts: cleanAndValidateOptions([
                { text: "Sari menunjukkan kecenderungan fixed mindset yang bergantung pada validasi nilai mudah; guru perlu memberinya tantangan berisiko rendah (low-stakes) dan mengapresiasi keberanian bereksperimen.", score: 1 },
                { text: "Sari mengalami kelelahan intelektual akibat beban kurikulum SMA; guru sebaiknya memberinya tugas terstruktur yang memiliki kunci jawaban pasti.", score: 0 },
                { text: "Sari memiliki motivasi intrinsik yang sangat tinggi terhadap kesempurnaan; guru perlu memujinya sebagai siswa paling cerdas di hadapan teman-temannya.", score: 0 },
                { text: "Sari kurang memiliki keterampilan manajemen waktu; guru harus membuatkan jadwal harian terperinci untuk setiap tahapan risetnya.", score: 0 },
                { text: "Sari tidak cocok mengikuti pembelajaran berbasis proyek; guru sebaiknya mengevaluasi Sari menggunakan tes tertulis pilihan ganda saja.", score: 0 }
            ]),
            exp: "Siswa berprestasi sering kali terjebak dalam <strong>Fixed Mindset</strong> karena terbiasa dipuji atas kepintaran (<em>ability praise</em>), sehingga mereka menghindari tantangan baru yang berpotensi merusak citra 'pintar'. Menciptakan ruang aman bereksperimen tanpa hukuman nilai (<em>low-stakes exploration</em>) membantu mereka menghargai proses belajar.",
            cat: "Pedagogik SMA - Psikologi & PSE (Growth Mindset)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS TPACK (SMA):</strong><br>Dalam pembelajaran Bahasa Inggris kelas XII mengenai <em>Listening & Speaking</em> autentik, siswa kesulitan memahami ragam aksen penutur asli (<em>World Englishes</em>) dan kecepatan bicara alami. Guru ingin merancang aktivitas berbasis <em>TPACK</em> yang memfasilitasi pembelajaran mandiri berdiferensiasi. Pilihan teknologi dan strategi pedagogis yang paling tepat adalah...",
            ans: "Menggunakan platform podcast/video interaktif dengan fitur pengaturan kecepatan putar, transkrip sinkron, dan perekam suara (seperti Flip/Padlet) untuk latihan shadowing dan umpan balik sejawat.",
            opts: cleanAndValidateOptions([
                { text: "Menggunakan platform podcast/video interaktif dengan fitur pengaturan kecepatan putar, transkrip sinkron, dan perekam suara (seperti Flip/Padlet) untuk latihan shadowing dan umpan balik sejawat.", score: 1 },
                { text: "Memutar rekaman kaset audio ujian nasional tahun-tahun sebelumnya melalui pengeras suara ruang kelas sebanyak satu kali putaran.", score: 0 },
                { text: "Membacakan naskah dialog bahasa Inggris secara langsung oleh guru di depan kelas dengan artikulasi yang diperlambat agar mudah dipahami.", score: 0 },
                { text: "Menugaskan siswa menerjemahkan lirik lagu berbahasa Inggris ke dalam bahasa Indonesia menggunakan kamus cetak secara berkelompok.", score: 0 },
                { text: "Meminta siswa menonton film berbahasa Inggris berdurasi dua jam dengan takarir (subtitle) bahasa Indonesia tanpa panduan tugas.", score: 0 }
            ]),
            exp: "Pemanfaatan kontrol kecepatan audio, transkrip sinkron, dan rekaman suara asinkron memungkinkan siswa mengatur <em>scaffolding</em> sesuai tingkat pemahaman masing-masing (diferensiasi proses) sekaligus melatih produksi lisan secara reflektif.",
            cat: "Pedagogik SMA - Inovasi Teknologi (TPACK)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PSE - CASEL (SMA):</strong><br>Dalam forum musyawarah OSIS dan perwakilan kelas XI yang membahas penggunaan dana kegiatan tahunan, terjadi perdebatan sengit antara kelompok yang menginginkan konser musik dan kelompok yang mengusulkan bakti sosial literasi desa. Sebagai pembina OSIS, pendekatan terbaik untuk melatih kompetensi <em>Responsible Decision-Making</em> (CASEL) adalah...",
            ans: "Membimbing siswa mengidentifikasi masalah secara objektif, menganalisis manfaat serta risiko jangka panjang kedua opsi bagi komunitas sekolah dan masyarakat, lalu menyepakati keputusan berbasis kriteria bersama.",
            opts: cleanAndValidateOptions([
                { text: "Membimbing siswa mengidentifikasi masalah secara objektif, menganalisis manfaat serta risiko jangka panjang kedua opsi bagi komunitas sekolah dan masyarakat, lalu menyepakati keputusan berbasis kriteria bersama.", score: 1 },
                { text: "Memutuskan secara langsung bahwa dana dialokasikan untuk bakti sosial literasi karena lebih sesuai dengan visi pendidikan karakter sekolah.", score: 0 },
                { text: "Melakukan pemungutan suara cepat (voting) dalam waktu lima menit tanpa sesi diskusi agar rapat tidak berakhir dengan pertengkaran.", score: 0 },
                { text: "Membagi dana secara merata setengah-setengah untuk kedua kegiatan meskipun anggaran menjadi tidak mencukupi untuk keduanya.", score: 0 },
                { text: "Menunda pencairan dana kegiatan hingga tahun ajaran berikutnya sampai pengurus OSIS memiliki pandangan yang seragam.", score: 0 }
            ]),
            exp: "Kompetensi <strong>Responsible Decision-Making</strong> dalam CASEL melatih kemampuan membuat pilihan konstruktif berdasarkan pertimbangan etika, keamanan, norma sosial, evaluasi realistis atas konsekuensi berbagai tindakan, serta kesejahteraan diri dan orang lain.",
            cat: "Pedagogik SMA - Psikologi & PSE (CASEL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS COGNITIVE LOAD THEORY (SMA):</strong><br>Perhatikan dua cara penyajian informasi pada video pembelajaran Geografi tentang siklus hidrologi berikut ini:<ul><li><strong>Video 1:</strong> Menampilkan animasi pergerakan awan, presipitasi, dan infiltrasi disertai narasi lisan yang menjelaskan setiap proses secara sinkron.</li><li><strong>Video 2:</strong> Menampilkan animasi yang sama tanpa suara, namun disertai kotak teks paragraf panjang di bagian bawah layar yang menjelaskan seluruh proses siklus air.</li></ul>Berdasarkan <em>Modality Principle</em> dalam <em>Cognitive Load Theory</em>, mengapa Video 1 menghasilkan retensi belajar yang jauh lebih tinggi?",
            ans: "Video 1 mendistribusikan pemrosesan informasi ke saluran visual (animasi) dan saluran auditori (narasi) secara seimbang sehingga mencegah kelebihan beban pada saluran visual.",
            opts: cleanAndValidateOptions([
                { text: "Video 1 mendistribusikan pemrosesan informasi ke saluran visual (animasi) dan saluran auditori (narasi) secara seimbang sehingga mencegah kelebihan beban pada saluran visual.", score: 1 },
                { text: "Video 1 memiliki durasi tayang yang lebih singkat dibandingkan Video 2 karena siswa tidak perlu menghabiskan waktu untuk membaca teks.", score: 0 },
                { text: "Saluran auditori manusia memiliki kapasitas penyimpanan permanen yang jauh lebih besar dibandingkan saluran visual saat menonton video.", score: 0 },
                { text: "Video 2 menyebabkan efek kelelahan mata akibat kontras warna huruf teks dengan latar belakang animasi awan dan pegunungan.", score: 0 },
                { text: "Siswa SMA memiliki gaya belajar auditori yang lebih dominan dibandingkan gaya belajar visual-spasial pada mata pelajaran geografi.", score: 0 }
            ]),
            exp: "Menurut model memori kerja Baddeley dan <strong>Modality Principle</strong> (Sweller & Mayer), memori kerja memiliki dua sub-sistem terpisah (<em>visuospatial sketchpad</em> dan <em>phonological loop</em>). Memadukan animasi visual dengan narasi lisan memperluas kapasitas efektif memori kerja dibandingkan memaksa mata memproses animasi dan teks tertulis sekaligus.",
            cat: "Pedagogik SMA - Cognitive Load Theory"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI & NUMERASI (SMA):</strong><br>Dalam pembelajaran Matematika Wajib kelas XII materi Statistika Inferensial, guru memberikan berita media daring yang mengklaim: <em>'Konsumsi Suplemen X Meningkatkan Daya Ingat Siswa Hingga 200%'</em>. Pada bagian catatan kaki kecil disebutkan penelitian dilakukan terhadap \\( n = 8 \\) siswa tanpa kelompok kontrol. Langkah pedagogis yang paling tepat untuk membangun literasi statistik siswa adalah...",
            ans: "Membimbing siswa mengkritisi validitas klaim berdasarkan ukuran sampel kecil, ketiadaan kelompok pembanding, dan manipulasi persentase relatif terhadap nilai awal.",
            opts: cleanAndValidateOptions([
                { text: "Membimbing siswa mengkritisi validitas klaim berdasarkan ukuran sampel kecil, ketiadaan kelompok pembanding, dan manipulasi persentase relatif terhadap nilai awal.", score: 1 },
                { text: "Meminta siswa menghitung nilai rata-rata, median, dan modus dari data skor delapan siswa yang tercantum dalam artikel berita tersebut.", score: 0 },
                { text: "Menugaskan siswa mencari rumus uji-t dua sampel independen di buku statistik dan menyalin langkah-langkah pengujian hipotesisnya.", score: 0 },
                { text: "Mengingatkan siswa agar tidak mudah percaya pada iklan produk kesehatan di internet tanpa melakukan analisis data penelitian.", score: 0 },
                { text: "Meminta siswa membuat grafik batang yang membandingkan skor sebelum dan sesudah konsumsi suplemen untuk membuktikan kebenaran berita.", score: 0 }
            ]),
            exp: "<strong>Literasi statistik</strong> (bagian krusial dari literasi dan numerasi SMA) memberdayakan siswa untuk mengevaluasi metodologi di balik klaim kuantitatif di ruang publik, termasuk mendeteksi bias ukuran sampel (\\( n \\) kecil), absennya kelompok kontrol, dan framing angka yang menyesatkan.",
            cat: "Pedagogik SMA - Literasi & Numerasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS TPACK (SMA):</strong><br>Ibu Ratna mengajar Fisika kelas XI materi Gerak Parabola. Banyak siswa mengira bahwa pada titik tertinggi lintasan parabola, kecepatan benda dan percepatan gravitasinya sama-sama bernilai nol. Integrasi teknologi dan pedagogi berbasis <em>TPACK</em> yang paling efektif untuk meruntuhkan miskonsepsi ini adalah...",
            ans: "Menggunakan aplikasi analisis video gerak (Tracker) terhadap rekaman lemparan bola nyata agar siswa memplot vektor kecepatan horizontal (\\( v_x \\)), vertikal (\\( v_y \\)), dan percepatan (\\( g \\)) di setiap titik lintasan.",
            opts: cleanAndValidateOptions([
                { text: "Menggunakan aplikasi analisis video gerak (Tracker) terhadap rekaman lemparan bola nyata agar siswa memplot vektor kecepatan horizontal (\\( v_x \\)), vertikal (\\( v_y \\)), dan percepatan (\\( g \\)) di setiap titik lintasan.", score: 1 },
                { text: "Menuliskan persamaan posisi \\( x(t) = v_0 \\cos\\theta \\cdot t \\) dan \\( y(t) = v_0 \\sin\\theta \\cdot t - \\frac{1}{2}gt^2 \\) pada salindia presentasi berwarna cerah.", score: 0 },
                { text: "Menayangkan video pertandingan bola basket profesional dan meminta siswa menebak sudut elevasi lemparan tiga angka pemain.", score: 0 },
                { text: "Memberikan latihan soal hitungan mencari tinggi maksimum dan jarak terjauh peluru menggunakan kalkulator ilmiah daring.", score: 0 },
                { text: "Meminta siswa menggambar lintasan parabola menggunakan penggaris lengkung pada buku tulis dan memberi tanda silang di titik puncak.", score: 0 }
            ]),
            exp: "<em>Video-based motion analysis</em> (seperti perangkat lunak <strong>Tracker</strong>) menjembatani fenomena fisik nyata dengan representasi grafik dan vektor matematis secara simultan, sehingga siswa membuktikan sendiri bahwa di puncak lintasan \\( v_y = 0 \\), tetapi \\( v_x \\neq 0 \\) dan \\( a_y = -g \\neq 0 \\).",
            cat: "Pedagogik SMA - Inovasi Teknologi (TPACK)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS TEORI FLOW (SMA):</strong><br>Dalam pembelajaran Informatika kelas XI materi Pengembangan Aplikasi Web, Pak Bagus menerapkan metode <em>Pair Programming</em> (dua siswa bekerja pada satu komputer: satu sebagai <em>driver</em> yang mengetik kode, satu sebagai <em>navigator</em> yang meninjau logika, dan bertukar peran setiap 20 menit). Dampak utama struktur aktivitas ini terhadap terciptanya kondisi <em>Flow</em> adalah...",
            ans: "Memberikan umpan balik langsung secara terus-menerus (immediate feedback) dari rekan sebaya serta menjaga fokus atensi aktif melalui siklus tantangan dan kolaborasi terstruktur.",
            opts: cleanAndValidateOptions([
                { text: "Memberikan umpan balik langsung secara terus-menerus (immediate feedback) dari rekan sebaya serta menjaga fokus atensi aktif melalui siklus tantangan dan kolaborasi terstruktur.", score: 1 },
                { text: "Mengurangi beban kerja individu hingga setengahnya sehingga siswa memiliki banyak waktu luang untuk beristirahat di tengah pelajaran.", score: 0 },
                { text: "Menghilangkan seluruh kesalahan sintaks (bug) pemrograman sehingga siswa tidak pernah mengalami hambatan kognitif selama praktikum.", score: 0 },
                { text: "Memungkinkan siswa yang kurang terampil untuk sepenuhnya bergantung pada kemampuan rekannya dalam menyelesaikan proyek.", score: 0 },
                { text: "Menciptakan kompetisi kecepatan mengetik antarkelompok sehingga suasana kelas menjadi ramai dan penuh sorak sorai.", score: 0 }
            ]),
            exp: "Dalam <em>Pair Programming</em>, peran <em>navigator</em> menyediakan <strong>immediate feedback</strong> (deteksi kesalahan instan dan validasi arah) yang merupakan elemen kunci <strong>Flow</strong>, sementara rotasi peran mencegah kejenuhan dan menjaga keseimbangan antara tantangan dan keterampilan.",
            cat: "Pedagogik SMA - Psikologi & PSE (Flow)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PSE - CASEL (SMA):</strong><br>Seorang siswa kelas X bernama Gilang sering mengeluarkan komentar sarkastis saat temannya salah menjawab pertanyaan di kelas, sehingga suasana diskusi menjadi kaku. Ketika diajak berdiskusi empat mata, Gilang mengaku ia hanya bermaksud bercanda agar kelas tidak membosankan dan tidak menyadari bahwa ucapannya melukai perasaan temannya. Kompetensi <em>CASEL</em> utama yang perlu dikembangkan pada Gilang adalah...",
            ans: "Self-awareness (mengenali dampak perilaku diri terhadap lingkungan) dan social awareness (berempati terhadap perspektif serta perasaan orang lain).",
            opts: cleanAndValidateOptions([
                { text: "Self-awareness (mengenali dampak perilaku diri terhadap lingkungan) dan social awareness (berempati terhadap perspektif serta perasaan orang lain).", score: 1 },
                { text: "Kepatuhan mutlak terhadap tata tertib sekolah melalui pemberian poin pelanggaran setiap kali ia berbicara tanpa izin.", score: 0 },
                { text: "Kecerdasan interpersonal melalui penunjukan Gilang sebagai ketua kelas agar ia belajar bertanggung jawab atas ketertiban teman-temannya.", score: 0 },
                { text: "Kemampuan komunikasi retorika melalui lomba debat agar sarkasme yang dimilikinya tersalurkan secara positif.", score: 0 },
                { text: "Pengendalian diri pasif dengan meminta Gilang untuk tidak memberikan tanggapan apa pun selama sesi diskusi kelas berlangsung.", score: 0 }
            ]),
            exp: "Kesenjangan antara niat pribadi dan dampak sosial menunjukkan perlunya penguatan <strong>Self-Awareness</strong> (kesadaran akan bagaimana tindakan sendiri memengaruhi orang lain) dan <strong>Social Awareness</strong> (kemampuan mengambil perspektif dan berempati terhadap reaksi emosional teman sebaya).",
            cat: "Pedagogik SMA - Psikologi & PSE (CASEL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS COGNITIVE LOAD THEORY (SMA):</strong><br>Dalam pembelajaran Bahasa Jerman tingkat dasar di kelas X SMA, guru menyajikan tabel konjugasi kata kerja beraturan dan tidak beraturan beserta 15 aturan pengecualian kasus (<em>Nominativ, Akkusativ, Dativ</em>) pada pertemuan pertama, lalu meminta siswa menulis karangan bebas tentang liburan. Banyak siswa mengalami kebingungan total. Berdasarkan konsep <em>Element Interactivity</em> dalam <em>Cognitive Load Theory</em>, kelemahan utama desain pembelajaran ini adalah...",
            ans: "Menggabungkan terlalu banyak elemen sintaksis dan morfologis yang saling berinteraksi secara simultan sebelum skema dasar terbentuk di memori jangka panjang.",
            opts: cleanAndValidateOptions([
                { text: "Menggabungkan terlalu banyak elemen sintaksis dan morfologis yang saling berinteraksi secara simultan sebelum skema dasar terbentuk di memori jangka panjang.", score: 1 },
                { text: "Memilih topik karangan tentang liburan yang tidak relevan dengan pengalaman keseharian siswa SMA di Indonesia.", score: 0 },
                { text: "Tidak menggunakan kamus digital berbasis suara yang dapat membantu siswa melafalkan kosakata bahasa Jerman dengan benar.", score: 0 },
                { text: "Kurangnya latihan menghafal daftar kosakata benda secara terpisah sebelum pelajaran tata bahasa dimulai.", score: 0 },
                { text: "Alokasi waktu pelajaran bahasa asing di SMA yang terlalu singkat untuk mengajarkan keterampilan menulis produktif.", score: 0 }
            ]),
            exp: "Menurut Sweller, menulis dalam bahasa asing melibatkan <strong>high element interactivity</strong> (pemilihan leksikon, konjugasi verba, dan deklinasi kasus harus diproses bersamaan). Tanpa otomatisasi skema dasar secara bertahap (<em>isolated-interacting elements effect</em>), kapasitas <em>working memory</em> yang terbatas langsung lumpuh.",
            cat: "Pedagogik SMA - Cognitive Load Theory"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI & NUMERASI (SMA):</strong><br>Perhatikan grafik pertumbuhan populasi bakteri berikut yang digunakan dalam pembelajaran Biologi dan Matematika kelas XI:<div style='margin: 12px 0; text-align: center;'><svg width='300' height='145' viewBox='0 0 300 145' xmlns='http://www.w3.org/2000/svg'><line x1='45' y1='120' x2='270' y2='120' stroke='#334155' stroke-width='2'/><line x1='45' y1='120' x2='45' y2='15' stroke='#334155' stroke-width='2'/><path d='M 45 115 Q 150 112 245 22' fill='none' stroke='#2563EB' stroke-width='2.5'/><line x1='45' y1='35' x2='265' y2='35' stroke='#DC2626' stroke-width='1.5' stroke-dasharray='5,4'/><text x='260' y='28' fill='#DC2626' font-size='8.5' font-weight='bold' text-anchor='end'>Daya Dukung Lingkungan (K)</text><text x='155' y='137' fill='#1E293B' font-size='9' font-weight='bold' text-anchor='middle'>Waktu (jam)</text><text x='15' y='70' fill='#1E293B' font-size='9' font-weight='bold' transform='rotate(-90 15,70)' text-anchor='middle'>Jumlah Sel (N)</text></svg></div>Guru meminta siswa mengevaluasi mengapa kurva pertumbuhan eksponensial (\\( N(t) = N_0 e^{rt} \\)) tidak dapat terus berlanjut melewati garis putus-putus merah (\\( K \\)) dalam sistem tertutup. Pertanyaan ini secara spesifik menguji kemampuan siswa dalam...",
            ans: "Mengintegrasikan pemodelan fungsi eksponensial-logistik dengan kendala biologis nyata (keterbatasan nutrisi dan akumulasi limbah metabolik) untuk merevisi asumsi model matematis.",
            opts: cleanAndValidateOptions([
                { text: "Mengintegrasikan pemodelan fungsi eksponensial-logistik dengan kendala biologis nyata (keterbatasan nutrisi dan akumulasi limbah metabolik) untuk merevisi asumsi model matematis.", score: 1 },
                { text: "Menghitung nilai konstanta Euler (\\( e \\approx 2,718 \\)) dengan ketelitian empat angka di belakang koma menggunakan deret tak hingga.", score: 0 },
                { text: "Menghafalkan nama keempat fase pertumbuhan bakteri mulai dari fase lag, fase logaritmik, fase stasioner, hingga fase kematian.", score: 0 },
                { text: "Mengukur kemiringan garis singgung kurva biru menggunakan busur derajat untuk menentukan besar sudut inklinasi grafik.", score: 0 },
                { text: "Menyebutkan perbedaan struktur dinding sel bakteri Gram positif dan Gram negatif di bawah mikroskop cahaya.", score: 0 }
            ]),
            exp: "Esensi <strong>numerasi</strong> adalah kesadaran bahwa model matematis murni (pertumbuhan eksponensial tak terbatas) memiliki batas validitas ketika diterapkan pada konteks dunia nyata (pertumbuhan logistik yang dibatasi <em>carrying capacity</em> \\( K \\)).",
            cat: "Pedagogik SMA - Literasi & Numerasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS GROWTH MINDSET (SMA):</strong><br>Dalam persiapan Olimpiade Sains Nasional (OSN) tingkat kabupaten, tiga siswa kelas X gagal lolos ke tahap berikutnya meskipun sudah berlatih selama dua bulan. Mereka merasa usaha mereka sia-sia dan berniat mengundurkan diri dari klub sains sekolah. Intervensi mentor/guru yang paling selaras dengan prinsip <em>Growth Mindset</em> adalah...",
            ans: "Memfasilitasi refleksi pasca-kompetisi untuk memetakan jenis soal yang belum dikuasai, membingkai kegagalan sebagai tolok ukur diagnostik, dan merancang peta jalan belajar jangka panjang.",
            opts: cleanAndValidateOptions([
                { text: "Memfasilitasi refleksi pasca-kompetisi untuk memetakan jenis soal yang belum dikuasai, membingkai kegagalan sebagai tolok ukur diagnostik, dan merancang peta jalan belajar jangka panjang.", score: 1 },
                { text: "Menghibur mereka dengan menyatakan bahwa pemenang olimpiade memang memiliki bakat bawaan jenius sejak lahir yang sulit disaingi.", score: 0 },
                { text: "Menyalahkan panitia penyelenggara karena menyusun soal-soal di luar materi kurikulum reguler kelas X SMA.", score: 0 },
                { text: "Memuji kerja keras mereka selama dua bulan lalu menyarankan mereka fokus pada kegiatan non-akademik yang lebih sesuai dengan potensi mereka.", score: 0 },
                { text: "Memberikan hadiah hiburan berupa sertifikat penghargaan internal sekolah agar mereka segera melupakan hasil seleksi tersebut.", score: 0 }
            ]),
            exp: "Dalam kerangka <strong>Growth Mindset</strong>, kegagalan bukanlah vonis atas kapasitas intelektual permanen, melainkan data umpan balik mengenai strategi dan penguasaan materi saat ini (<em>the power of 'yet'</em>) yang menjadi dasar perbaikan rencana belajar berikutnya.",
            cat: "Pedagogik SMA - Psikologi & PSE (Growth Mindset)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS TPACK (SMA):</strong><br>Dalam pembelajaran Sosiologi kelas XII materi Globalisasi dan Perubahan Budaya Lokal, guru ingin siswa melakukan riset etnografi digital sederhana tentang pergeseran pola konsumsi media remaja di daerah mereka. Penerapan <em>TPACK</em> yang paling efektif untuk mendukung pengumpulan dan analisis data kualitatif-kuantitatif siswa adalah...",
            ans: "Membimbing siswa merancang instrumen survei daring tervalidasi, mengolah tren data melalui lembar sebar kolaboratif, serta menyajikan temuan dalam bentuk esai foto digital interaktif.",
            opts: cleanAndValidateOptions([
                { text: "Membimbing siswa merancang instrumen survei daring tervalidasi, mengolah tren data melalui lembar sebar kolaboratif, serta menyajikan temuan dalam bentuk esai foto digital interaktif.", score: 1 },
                { text: "Menugaskan siswa menyalin statistik pengguna internet Indonesia dari situs berita lalu membacakannya secara bergantian di depan kelas.", score: 0 },
                { text: "Meminta siswa menonton video dokumenter tentang budaya populer Korea Selatan dan menuliskan pendapat pribadi di buku tugas.", score: 0 },
                { text: "Menggunakan aplikasi pengacak nama untuk memilih siswa yang harus menjawab pertanyaan definisi globalisasi menurut para sosiolog.", score: 0 },
                { text: "Membuat grup diskusi daring dan meminta setiap siswa mengirimkan satu tautan berita tentang dampak negatif media sosial.", score: 0 }
            ]),
            exp: "Rancangan ini memadukan metode riset sosiologi (<em>Content Knowledge</em>), pembelajaran berbasis penelitian autentik (<em>Pedagogical Knowledge</em>), dan alat pengumpulan-analisis-publikasi data digital (<em>Technological Knowledge</em>) secara utuh.",
            cat: "Pedagogik SMA - Inovasi Teknologi (TPACK)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS COGNITIVE LOAD THEORY (SMA):</strong><br>Saat mengajar Ekonomi kelas X materi Kurva Permintaan dan Penawaran, Pak Rian sering menunjuk bagian grafik menggunakan kursor laser sambil mengucapkan kata-kata seperti <em>'Lihat di bagian sini, ketika garis ini bergeser ke sebelah sana, maka titik potongnya berpindah ke arah itu.'</em> Banyak siswa kesulitan mengikuti penjelasan tersebut. Menurut prinsip <em>Signaling (Cueing)</em> dalam <em>Cognitive Load Theory</em>, perbaikan yang paling tepat adalah...",
            ans: "Memberikan penanda visual eksplisit (warna kontras, panah arah pergeseran, dan label titik keseimbangan baru \\( E_1 \\rightarrow E_2 \\)) yang sinkron dengan istilah spesifik dalam narasi.",
            opts: cleanAndValidateOptions([
                { text: "Memberikan penanda visual eksplisit (warna kontras, panah arah pergeseran, dan label titik keseimbangan baru \\( E_1 \\rightarrow E_2 \\)) yang sinkron dengan istilah spesifik dalam narasi.", score: 1 },
                { text: "Menghapus seluruh garis bantu dan angka pada sumbu harga serta kuantitas agar tampilan kurva terlihat lebih bersih dan minimalis.", score: 0 },
                { text: "Menjelaskan pergeseran kurva secara verbal saja tanpa menampilkan gambar grafik agar siswa melatih imajinasi spasial mereka.", score: 0 },
                { text: "Memperbesar ukuran font judul salindia dan menambahkan animasi pantulan pada setiap garis kurva yang muncul di layar.", score: 0 },
                { text: "Membagikan fotokopi grafik hitam-putih sebelum pelajaran dimulai dan meminta siswa mencari sendiri letak titik keseimbangan barunya.", score: 0 }
            ]),
            exp: "Prinsip <strong>Signaling (Cueing)</strong> membantu mengarahkan atensi selektif siswa pada elemen visual yang relevan saat informasi kompleks disajikan, sehingga mengurangi <em>extraneous cognitive load</em> yang timbul akibat pencarian visual yang ambigu.",
            cat: "Pedagogik SMA - Cognitive Load Theory"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PSE - CASEL (SMA):</strong><br>Di sebuah kelas XI yang memiliki latar belakang sosial ekonomi dan budaya beragam, terbentuk kelompok-kelompok pertemanan yang eksklusif sehingga beberapa siswa dari keluarga prasejahtera merasa terisolasi saat kerja kelompok maupun kegiatan ekstrakurikuler. Langkah sistemik guru untuk membangun iklim kelas inklusif berbasis <em>Social Awareness</em> dan <em>Relationship Skills</em> (CASEL) adalah...",
            ans: "Merancang struktur pembelajaran kooperatif dengan rotasi peran yang saling bergantung secara positif (positive interdependence) dan memfasilitasi dialog empatik lintas latar belakang.",
            opts: cleanAndValidateOptions([
                { text: "Merancang struktur pembelajaran kooperatif dengan rotasi peran yang saling bergantung secara positif (positive interdependence) dan memfasilitasi dialog empatik lintas latar belakang.", score: 1 },
                { text: "Membiarkan siswa memilih anggota kelompoknya sendiri secara bebas agar tidak terjadi gesekan emosional selama pengerjaan tugas.", score: 0 },
                { text: "Mengumpulkan siswa dari keluarga prasejahtera ke dalam satu kelompok khusus agar mereka merasa lebih nyaman dan setara.", score: 0 },
                { text: "Memberikan ceramah tentang larangan melakukan diskriminasi sosial di depan kelas tanpa mengubah pola interaksi kelompok belajar.", score: 0 },
                { text: "Menunjuk satu siswa dari kelompok mayoritas untuk menjadi donatur perlengkapan belajar bagi teman-temannya yang kurang mampu.", score: 0 }
            ]),
            exp: "Struktur <strong>positive interdependence</strong> (saling ketergantungan positif di mana keberhasilan satu anggota memerlukan kontribusi unik anggota lain) meruntuhkan prasangka antar-kelompok (<em>contact hypothesis</em>) dan mengasah keterampilan relasi serta kesadaran sosial secara autentik.",
            cat: "Pedagogik SMA - Psikologi & PSE (CASEL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI & NUMERASI (SMA):</strong><br>Dalam pembelajaran Geografi dan Ekonomi kelas XII mengenai Kependudukan, guru menampilkan piramida penduduk Indonesia tahun 2020 dan proyeksi tahun 2045 (era Bonus Demografi) dengan rasio ketergantungan (<em>dependency ratio</em>) sebesar \\( 47,2 \\). Tugas yang paling efektif untuk mengukur pemahaman konseptual dan penalaran numerasi siswa adalah...",
            ans: "Menafsirkan makna angka rasio ketergantungan \\( 47,2 \\) terhadap beban ekonomi penduduk usia produktif serta merumuskan syarat kebijakan pendidikan dan ketenagakerjaan agar bonus demografi tidak berubah menjadi bencana demografi.",
            opts: cleanAndValidateOptions([
                { text: "Menafsirkan makna angka rasio ketergantungan \\( 47,2 \\) terhadap beban ekonomi penduduk usia produktif serta merumuskan syarat kebijakan pendidikan dan ketenagakerjaan agar bonus demografi tidak berubah menjadi bencana demografi.", score: 1 },
                { text: "Menghafalkan rumus perhitungan rasio ketergantungan penduduk usia non-produktif dibagi penduduk usia produktif dikali seratus persen.", score: 0 },
                { text: "Menggambar ulang bentuk piramida penduduk ekspansif, stasioner, dan konstruktif pada buku gambar menggunakan skala milimeter.", score: 0 },
                { text: "Menyebutkan lima provinsi di Indonesia yang memiliki jumlah penduduk terpadat berdasarkan hasil sensus penduduk terakhir.", score: 0 },
                { text: "Menghitung selisih jumlah penduduk laki-laki dan perempuan pada kelompok usia 0–4 tahun berdasarkan batang grafik piramida.", score: 0 }
            ]),
            exp: "Numerasi tingkat SMA berfokus pada <strong>interpretasi rasio dalam konteks sosio-ekonomi</strong> (setiap 100 penduduk usia produktif menanggung sekitar 47 penduduk usia non-produktif) serta penalaran kritis mengenai implikasi kebijakan publiknya.",
            cat: "Pedagogik SMA - Literasi & Numerasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS TEORI FLOW (SMA):</strong><br>Ibu Dita mengajar Sejarah dengan metode simulasi sidang PBB (<em>Model United Nations</em>) di kelas XI. Setiap siswa berperan sebagai delegasi negara dengan posisi diplomatik yang spesifik untuk merumuskan resolusi konflik internasional. Siswa terlihat sangat antusias, lupa waktu istirahat, dan berargumen dengan mendalam. Faktor psikologis utama yang memicu pengalaman <em>Flow</em> dalam desain pembelajaran ini adalah...",
            ans: "Keterlibatan peran aktif yang autentik dengan tujuan resolusi yang jelas, tantangan negosiasi yang dinamis, dan umpan balik langsung dari argumen delegasi lain.",
            opts: cleanAndValidateOptions([
                { text: "Keterlibatan peran aktif yang autentik dengan tujuan resolusi yang jelas, tantangan negosiasi yang dinamis, dan umpan balik langsung dari argumen delegasi lain.", score: 1 },
                { text: "Adanya jaminan dari guru bahwa seluruh siswa yang berpakaian rapi layaknya diplomat akan otomatis mendapatkan nilai maksimal.", score: 0 },
                { text: "Penghapusan seluruh aturan tata tertib persidangan sehingga siswa bebas berdebat tanpa terikat prosedur formal.", score: 0 },
                { text: "Penggunaan ruangan berpendingin udara dan tata letak meja melingkar yang membuat siswa merasa seperti sedang bermain peran santai.", score: 0 },
                { text: "Tidak adanya penilaian akademik terhadap isi argumen siswa sehingga mereka terbebas dari rasa takut membuat kesalahan fakta sejarah.", score: 0 }
            ]),
            exp: "Simulasi <em>Model UN</em> menggabungkan seluruh komponen <strong>Flow</strong>: <em>clear goal</em> (meloloskan resolusi), <em>immediate feedback</em> (respons langsung lawan bicara), <em>deep concentration</em> (immersive role), dan keseimbangan antara persiapan riset (<em>skill</em>) dengan dinamika negosiasi (<em>challenge</em>).",
            cat: "Pedagogik SMA - Psikologi & PSE (Flow)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS TPACK (SMA):</strong><br>Dalam pembelajaran Matematika kelas XI materi Transformasi Geometri dan Matriks, siswa sering kesulitan membayangkan bagaimana perkalian matriks transformasi \\( \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\) mengubah orientasi, luas, dan bentuk suatu bangun datar secara dinamis. Pendekatan <em>TPACK</em> yang paling tepat untuk membangun intuisi visual-aljabar siswa adalah...",
            ans: "Menggunakan applet GeoGebra dinamis di mana siswa menggeser slider elemen matriks (\\( a, b, c, d \\)) dan mengamati perubahan vektor basis serta determinan luas bangun secara langsung.",
            opts: cleanAndValidateOptions([
                { text: "Menggunakan applet GeoGebra dinamis di mana siswa menggeser slider elemen matriks (\\( a, b, c, d \\)) dan mengamati perubahan vektor basis serta determinan luas bangun secara langsung.", score: 1 },
                { text: "Menugaskan siswa menghitung perkalian sepuluh pasang matriks ordo \\( 2 \\times 2 \\) secara manual lalu menggambar hasilnya di kertas berpetak.", score: 0 },
                { text: "Menampilkan tabel daftar rumus matriks pencerminan, rotasi, dan dilatasi di papan tulis untuk dihafalkan siswa sebelum ulangan.", score: 0 },
                { text: "Meminta siswa mencari video tutorial cara cepat menghafal rumus transformasi geometri di platform berbagi video.", score: 0 },
                { text: "Menggunakan kalkulator matriks daring agar siswa dapat langsung memperoleh koordinat bayangan tanpa perlu memahami proses perkaliannya.", score: 0 }
            ]),
            exp: "<strong>GeoGebra</strong> memungkinkan representasi ganda (<em>multiple linked representations</em>) antara aljabar matriks dan geometri dinamis, sehingga siswa memahami makna geometris transformasi linear dan determinan (faktor skala luas) secara konseptual.",
            cat: "Pedagogik SMA - Inovasi Teknologi (TPACK)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS COGNITIVE LOAD THEORY (SMA):</strong><br>Dalam pembelajaran Sejarah atau Sosiologi kelas X, guru membagikan bahan bacaan digital yang penuh dengan tautan hiperteks (<em>hyperlinks</em>) berkedip di setiap paragraf, iklan bilah sisi, serta kotak trivia fakta unik yang tidak berkaitan langsung dengan tujuan pembelajaran. Berdasarkan <em>Coherence Principle</em> dalam <em>Cognitive Load Theory</em>, dampak elemen-elemen tersebut terhadap proses belajar siswa adalah...",
            ans: "Menimbulkan seductive details effect yang mengalihkan atensi dari ide pokok dan menguras kapasitas memori kerja untuk memproses informasi yang tidak relevan.",
            opts: cleanAndValidateOptions([
                { text: "Menimbulkan seductive details effect yang mengalihkan atensi dari ide pokok dan menguras kapasitas memori kerja untuk memproses informasi yang tidak relevan.", score: 1 },
                { text: "Meningkatkan germane cognitive load karena siswa terlatih melakukan navigasi multi-jendela secara cepat saat membaca teks digital.", score: 0 },
                { text: "Memperkaya skema pengetahuan awal (prior knowledge) siswa sehingga pemahaman bacaan menjadi lebih komprehensif dan mendalam.", score: 0 },
                { text: "Menurunkan intrinsic cognitive load karena bacaan yang diselingi trivia menarik terasa lebih ringan dan menghibur bagi remaja.", score: 0 },
                { text: "Mengoptimalkan dual-channel processing karena mata siswa bergerak aktif memindai berbagai sudut layar secara bergantian.", score: 0 }
            ]),
            exp: "Prinsip <strong>Coherence</strong> menegaskan bahwa materi tambahan yang menarik tetapi tidak relevan (<em>seductive details</em>) mengganggu pengorganisasian model mental yang koheren dan memicu beban kognitif luar (<em>extraneous load</em>).",
            cat: "Pedagogik SMA - Cognitive Load Theory"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS GROWTH MINDSET (SMA):</strong><br>Pada mata pelajaran Seni Budaya atau Prakarya kelas XI, beberapa siswa berkata, <em>'Saya tidak punya bakat menggambar atau mendesain, karya saya pasti jelek dibandingkan teman-teman yang memang berbakat seni.'</em> Untuk menggeser keyakinan <em>fixed mindset</em> artistik tersebut menuju <em>growth mindset</em>, strategi asesmen dan umpan balik yang paling efektif adalah...",
            ans: "Menerapkan penilaian berbasis portofolio proses (sketsa awal, eksplorasi teknik, revisi berdasarkan kritik konstruktif, dan karya akhir) yang menunjukkan kurva perkembangan keterampilan.",
            opts: cleanAndValidateOptions([
                { text: "Menerapkan penilaian berbasis portofolio proses (sketsa awal, eksplorasi teknik, revisi berdasarkan kritik konstruktif, dan karya akhir) yang menunjukkan kurva perkembangan keterampilan.", score: 1 },
                { text: "Memberikan nilai estetika berdasarkan perbandingan kualitas visual karya akhir antarsiswa menggunakan standar pameran profesional.", score: 0 },
                { text: "Membebaskan siswa yang merasa tidak berbakat menggambar untuk mengumpulkan makalah sejarah seni rupa sebagai pengganti karya praktik.", score: 0 },
                { text: "Memuji setiap goresan siswa sebagai karya yang luar biasa indah meskipun proporsi dan tekniknya belum sesuai prinsip dasar.", score: 0 },
                { text: "Menampilkan hanya lima karya terbaik di mading kelas sebagai bentuk apresiasi tertinggi bagi siswa yang memiliki talenta alami.", score: 0 }
            ]),
            exp: "<strong>Portofolio perkembangan</strong> (<em>growth portfolio</em>) membuat proses belajar menjadi terlihat (<em>visible learning</em>). Siswa melihat bukti konkret bahwa kualitas karya meningkat seiring latihan teknik dan iterasi revisi, bukan semata-mata hasil bakat bawaan.",
            cat: "Pedagogik SMA - Psikologi & PSE (Growth Mindset)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PSE - CASEL (SMA):</strong><br>Ketika menerima hasil proyek kelompok yang nilainya di bawah ekspektasi, ketua kelompok kelas XII langsung menyalahkan satu anggotanya yang bertugas menyusun kesimpulan di hadapan anggota lain, memicu pertengkaran emosional. Intervensi guru yang memodelkan kompetensi <em>Self-Awareness</em> dan <em>Relationship Skills</em> (CASEL) adalah...",
            ans: "Mengajak kelompok melakukan jeda pendinginan emosi, lalu memandu evaluasi berbasis 'I-statements' dan refleksi kontribusi kolektif terhadap proses kerja tim.",
            opts: cleanAndValidateOptions([
                { text: "Mengajak kelompok melakukan jeda pendinginan emosi, lalu memandu evaluasi berbasis 'I-statements' dan refleksi kontribusi kolektif terhadap proses kerja tim.", score: 1 },
                { text: "Menyetujui pendapat ketua kelompok dan mengurangi nilai individu anggota yang menyusun kesimpulan agar adil bagi anggota lainnya.", score: 0 },
                { text: "Meminta seluruh anggota kelompok menerima nilai tersebut tanpa protes karena hasil akhir sudah bersifat final sesuai rubrik.", score: 0 },
                { text: "Membubarkan kelompok tersebut dan meminta setiap siswa mengerjakan ulang proyek secara individual dalam waktu dua hari.", score: 0 },
                { text: "Menasihati anggota yang disalahkan agar lebih teliti di masa depan dan tidak terlalu sensitif terhadap kritik dari ketua kelompok.", score: 0 }
            ]),
            exp: "Penggunaan <strong>'I-statements'</strong> (mengungkapkan perasaan dan kebutuhan tanpa menyerang karakter orang lain) serta refleksi tanggung jawab kolektif melatih regulasi emosi, komunikasi asertif, dan resolusi konflik konstruktif dalam kerangka CASEL.",
            cat: "Pedagogik SMA - Psikologi & PSE (CASEL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI & NUMERASI (SMA):</strong><br>Dalam pembelajaran Kimia dan Fisika kelas XII mengenai Energi Terbarukan, siswa menganalisis data efisiensi konversi panel surya (\\( \\eta = 21\\% \\)), intensitas radiasi matahari rata-rata daerah setempat (\\( 4,8 \\text{ kWh/m}^2/\\text{hari} \\)), serta kebutuhan listrik harian sekolah (\\( 120 \\text{ kWh/hari} \\)). Aktivitas pembelajaran yang paling tepat untuk melatih pemecahan masalah numerasi dan literasi teknologi adalah...",
            ans: "Menghitung luas minimum susunan panel surya yang dibutuhkan sekolah serta mengevaluasi kelayakan investasi dan kendala intermitensi cuaca berdasarkan laporan teknis energi.",
            opts: cleanAndValidateOptions([
                { text: "Menghitung luas minimum susunan panel surya yang dibutuhkan sekolah serta mengevaluasi kelayakan investasi dan kendala intermitensi cuaca berdasarkan laporan teknis energi.", score: 1 },
                { text: "Menghafalkan jenis-jenis bahan semikonduktor penyusun sel fotovoltaik seperti silikon monokristalin dan polikristalin.", score: 0 },
                { text: "Menyalin rumus efisiensi daya listrik \\( \\eta = \\frac{P_{\\text{out}}}{P_{\\text{in}}} \\times 100\\% \\) sebanyak lima kali agar tidak tertukar dengan rumus usaha.", score: 0 },
                { text: "Membuat miniatur rumah bertenaga surya dari kardus bekas tanpa menghitung kebutuhan daya lampu LED yang dipasang.", score: 0 },
                { text: "Membaca artikel populer mengenai manfaat energi bersih bagi kelestarian lingkungan dan menuliskan sepuluh poin kesimpulannya.", score: 0 }
            ]),
            exp: "Siswa mengaplikasikan perhitungan multi-langkah (\\( \\text{Energi/m}^2 = 4,8 \\times 0,21 = 1,008 \\text{ kWh/m}^2 \\), sehingga luas \\( \\approx 119 \\text{ m}^2 \\)) sekaligus mengevaluasi teks teknis mengenai keterbatasan sistem (intermitensi dan biaya) untuk mengambil keputusan rekayasa yang realistis.",
            cat: "Pedagogik SMA - Literasi & Numerasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS TPACK (SMA):</strong><br>Pak Yoga, guru Biologi kelas XI, mengajar materi Sistem Peredaran Darah dan EKG (Elektrokardiogram). Ia ingin siswa memahami hubungan antara siklus jantung (sistol-diastol) dengan gelombang P-QRS-T pada grafik EKG. Pemanfaatan teknologi berbasis <em>TPACK</em> yang paling efektif untuk memperdalam pemahaman konseptual dan analitis siswa adalah...",
            ans: "Menggunakan simulasi jantung interaktif yang menyinkronkan animasi aliran darah katup jantung dengan grafik EKG secara real-time, lalu menugaskan siswa mendiagnosis studi kasus aritmia.",
            opts: cleanAndValidateOptions([
                { text: "Menggunakan simulasi jantung interaktif yang menyinkronkan animasi aliran darah katup jantung dengan grafik EKG secara real-time, lalu menugaskan siswa mendiagnosis studi kasus aritmia.", score: 1 },
                { text: "Menampilkan gambar statis gelombang P-QRS-T pada layar proyektor dan meminta siswa menggambar ulang gelombang tersebut di buku catatan.", score: 0 },
                { text: "Menggunakan aplikasi kuis daring untuk menguji kecepatan siswa mencocokkan nama ruang jantung dengan pembuluh darah yang terhubung.", score: 0 },
                { text: "Memutar rekaman suara detak jantung normal melalui pengeras suara kelas agar siswa dapat menghitung denyut nadi per menit.", score: 0 },
                { text: "Menugaskan siswa mencari informasi mengenai penyakit jantung koroner di internet dan menyusunnya menjadi makalah kelompok.", score: 0 }
            ]),
            exp: "Sinkronisasi antara peristiwa fisiologis mekanik (kontraksi atrium/ventrikel) dan sinyal elektrofisiologis (gelombang EKG) melalui simulasi interaktif membantu siswa membangun koneksi konseptual lintas representasi sebelum menerapkannya pada pemecahan masalah klinis.",
            cat: "Pedagogik SMA - Inovasi Teknologi (TPACK)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS TEORI FLOW (SMA):</strong><br>Dalam pembelajaran Sastra Indonesia kelas XII, guru ingin mengajak siswa menganalisis novel klasik dengan bahasa yang kompleks. Pada pertemuan pertama, banyak siswa merasa bosan dan terputus dari bacaan karena kosakata arkaik dan alur yang lambat. Untuk membantu siswa masuk ke dalam kondisi <em>reading flow</em>, langkah pedagogis yang paling tepat adalah...",
            ans: "Memberikan pengantar konteks konflik manusiawi yang relevan dengan kehidupan remaja, menyediakan glosarium kontekstual ringan, dan memecah sesi baca menjadi diskusi misteri alur yang memicu rasa ingin tahu.",
            opts: cleanAndValidateOptions([
                { text: "Memberikan pengantar konteks konflik manusiawi yang relevan dengan kehidupan remaja, menyediakan glosarium kontekstual ringan, dan memecah sesi baca menjadi diskusi misteri alur yang memicu rasa ingin tahu.", score: 1 },
                { text: "Mewajibkan siswa membaca seluruh novel setebal 300 halaman dalam waktu satu minggu dan mengadakan tes hafalan nama tokoh beserta latar tempatnya.", score: 0 },
                { text: "Meminta siswa mencari dan mencatat definisi kamus dari setiap kata sulit sebelum mereka diizinkan membaca bab pertama novel tersebut.", score: 0 },
                { text: "Mengganti kegiatan membaca novel asli dengan menonton film adaptasinya berdurasi dua jam agar siswa tidak merasa terbebani teks panjang.", score: 0 },
                { text: "Membacakan ringkasan lengkap jalan cerita novel dari awal hingga akhir di depan kelas sebelum siswa mulai membuka bukunya.", score: 0 }
            ]),
            exp: "<strong>Reading flow</strong> (keterhanyutan dalam bacaan) terjadi ketika hambatan dekoding dikurangi (melalui glosarium ringan) dan keterlibatan emosional-kognitif dipicu melalui rasa ingin tahu terhadap konflik naratif yang bermakna bagi pembaca.",
            cat: "Pedagogik SMA - Psikologi & PSE (Flow)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS COGNITIVE LOAD THEORY (SMA):</strong><br>Dalam pembelajaran Informatika atau Matematika Peminatan kelas XII mengenai Algoritma Rekursif, guru langsung menyajikan kode fungsi rekursif bersarang yang kompleks tanpa visualisasi tumpukan pemanggilan (<em>call stack</em>). Siswa mengalami kebingungan dalam melacak nilai variabel di setiap level rekursi. Berdasarkan <em>Cognitive Load Theory</em>, strategi penyajian yang paling efektif untuk mengurangi beban memori kerja adalah...",
            ans: "Menggunakan diagram pohon pelacakan (recursion tree) visual yang memetakan setiap pemanggilan fungsi dan nilai kembalian secara bertahap sehingga siswa tidak perlu menyimpannya di memori kerja.",
            opts: cleanAndValidateOptions([
                { text: "Menggunakan diagram pohon pelacakan (recursion tree) visual yang memetakan setiap pemanggilan fungsi dan nilai kembalian secara bertahap sehingga siswa tidak perlu menyimpannya di memori kerja.", score: 1 },
                { text: "Meminta siswa menghafalkan pola sintaks fungsi rekursif untuk faktorial dan deret Fibonacci sebelum mencoba memahami cara kerjanya.", score: 0 },
                { text: "Menjelaskan definisi matematis induksi kuat secara lisan dengan cepat agar siswa segera beralih ke praktik mengetik kode di komputer.", score: 0 },
                { text: "Memberikan sepuluh soal latihan pelacakan kode rekursif berbatas waktu agar otak siswa terbiasa menyimpan banyak variabel sekaligus.", score: 0 },
                { text: "Menyembunyikan bagian kasus dasar (base case) pada contoh kode agar siswa tertantang menebak kapan fungsi akan berhenti.", score: 0 }
            ]),
            exp: "Pelacakan mental atas tumpukan rekursi menuntut penyimpanan banyak status sementara secara bersamaan di <em>working memory</em>. Eksternalisasi kognitif melalui <strong>diagram pohon pelacakan</strong> membebaskan kapasitas memori kerja untuk fokus memahami pola logika rekursif.",
            cat: "Pedagogik SMA - Cognitive Load Theory"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS GROWTH MINDSET (SMA):</strong><br>Dalam kelas Bahasa Jepang kelas XI, siswa sedang berlatih menulis huruf Kanji yang memiliki banyak goresan. Seorang siswa mengeluh bahwa tulisannya selalu tidak proporsional dan menyimpulkan ia tidak memiliki bakat kaligrafi. Umpan balik guru yang paling efektif untuk memperkuat <em>Growth Mindset</em> adalah...",
            ans: "'Perhatikan kemajuan urutan goresanmu pada radikal kiri yang sudah jauh lebih seimbang dibanding minggu lalu; mari kita latih proporsi ruang bagian kanannya dengan panduan kotak bantu.'",
            opts: cleanAndValidateOptions([
                { text: "'Perhatikan kemajuan urutan goresanmu pada radikal kiri yang sudah jauh lebih seimbang dibanding minggu lalu; mari kita latih proporsi ruang bagian kanannya dengan panduan kotak bantu.'", score: 1 },
                { text: "'Tidak apa-apa, menulis Kanji memang sulit bagi orang Indonesia, yang penting kamu sudah berusaha keras menyalinnya di buku latihan.'", score: 0 },
                { text: "'Kamu sebenarnya anak yang sangat cerdas, hanya saja kamu kurang teliti dan terburu-buru saat menggoreskan pensil di kertas.'", score: 0 },
                { text: "'Coba lihat tulisan teman sebangkumu yang sangat rapi, jadikan itu motivasi bahwa kamu juga pasti bisa jika berusaha lebih keras.'", score: 0 },
                { text: "'Gunakan saja aplikasi pengetikan huruf Kanji di ponsel agar tulisanmu terlihat rapi tanpa harus kesulitan mengatur proporsi goresan.'", score: 0 }
            ]),
            exp: "Umpan balik berbasis <strong>Growth Mindset</strong> harus bersifat spesifik, menyoroti kemajuan konkret dibanding kinerja masa lalu (<em>ipsative comparison</em>), serta memberikan strategi perbaikan yang dapat ditindaklanjuti (<em>actionable strategy</em>).",
            cat: "Pedagogik SMA - Psikologi & PSE (Growth Mindset)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI & NUMERASI (SMA):</strong><br>Dalam pembelajaran Sosiologi dan Geografi kelas XI mengenai Urbanisasi, siswa disajikan data kepadatan penduduk, luas ruang terbuka hijau (RTH), dan volume timbulan sampah harian di sebuah kota metropolitan selama 10 tahun. Tugas yang paling tepat untuk mengukur kemampuan literasi spasial-kuantitatif siswa adalah...",
            ans: "Menghitung laju perubahan rasio luas RTH per kapita serta mengevaluasi kesesuaian tata ruang kota tersebut terhadap standar minimum \\( 30\\% \\) RTH dalam undang-undang penataan ruang.",
            opts: cleanAndValidateOptions([
                { text: "Menghitung laju perubahan rasio luas RTH per kapita serta mengevaluasi kesesuaian tata ruang kota tersebut terhadap standar minimum \\( 30\\% \\) RTH dalam undang-undang penataan ruang.", score: 1 },
                { text: "Menghafalkan pasal dan ayat dalam Undang-Undang Penataan Ruang yang mengatur tentang sanksi pelanggaran izin mendirikan bangunan.", score: 0 },
                { text: "Menyalin angka jumlah penduduk dan volume sampah setiap tahun ke dalam buku catatan untuk dihitung nilai rata-rata aritmetikanya.", score: 0 },
                { text: "Menyebutkan faktor pendorong (push factor) dari desa dan faktor penarik (pull factor) dari kota yang menyebabkan terjadinya urbanisasi.", score: 0 },
                { text: "Membuat poster ajakan membuang sampah pada tempatnya dan menjaga kebersihan taman kota bersama teman sekelompok.", score: 0 }
            ]),
            exp: "Tugas ini mengintegrasikan perhitungan rasio kuantitatif (luas RTH terhadap total luas wilayah dan jumlah penduduk) dengan pemahaman teks regulasi kebijakan publik untuk mengevaluasi keberlanjutan lingkungan perkotaan.",
            cat: "Pedagogik SMA - Literasi & Numerasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS TPACK (SMA):</strong><br>Ibu Nisa mengajar Pendidikan Pancasila kelas X mengenai Proses Perumusan Undang-Undang di Indonesia. Ia ingin siswa memahami dinamika perdebatan konstitusional dan partisipasi publik secara autentik. Integrasi <em>TPACK</em> yang paling bermakna adalah...",
            ans: "Memanfaatkan portal risalah sidang parlemen digital untuk menelusuri draf rancangan undang-undang aktual, lalu menyelenggarakan simulasi rapat dengar pendapat umum (RDPU) secara hibrida.",
            opts: cleanAndValidateOptions([
                { text: "Memanfaatkan portal risalah sidang parlemen digital untuk menelusuri draf rancangan undang-undang aktual, lalu menyelenggarakan simulasi rapat dengar pendapat umum (RDPU) secara hibrida.", score: 1 },
                { text: "Menampilkan bagan alur pembentukan undang-undang menggunakan aplikasi presentasi lalu meminta siswa menyalin bagan tersebut ke buku catatan.", score: 0 },
                { text: "Menggunakan kuis pilihan ganda daring untuk menguji hafalan urutan tata urutan peraturan perundang-undangan menurut UU No. 12 Tahun 2011.", score: 0 },
                { text: "Meminta siswa menonton siaran langsung rapat paripurna DPR di televisi selama satu jam tanpa panduan lembar analisis kebijakan.", score: 0 },
                { text: "Menugaskan siswa mencari berita mengenai demonstrasi penolakan undang-undang dan merangkum kronologi kejadiannya.", score: 0 }
            ]),
            exp: "Penggunaan dokumen legislatif autentik dari portal resmi (<em>TK</em>) untuk mendukung simulasi partisipasi demokratis (<em>PK</em>) dalam memahami mekanisme legislasi (<em>CK</em>) merupakan wujud <strong>TPACK</strong> yang memberdayakan kewarganegaraan aktif.",
            cat: "Pedagogik SMA - Inovasi Teknologi (TPACK)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PSE - CASEL (SMA):</strong><br>Dalam pembelajaran kolaboratif lintas minat kelas XI, seorang siswa penyandang disabilitas pendengaran (tunarungu) sering tertinggal informasi ketika teman-teman kelompoknya berdiskusi secara lisan dengan cepat. Tindakan guru dan pembiasaan kelas yang paling mencerminkan dimensi <em>Social Awareness</em> dan <em>Relationship Skills</em> (CASEL) adalah...",
            ans: "Membangun kesepakatan komunikasi inklusif kelompok (berbicara bergantian dengan kontak mata jelas serta memanfaatkan fitur transkripsi langsung/catatan visual bersama) agar seluruh anggota berpartisipasi setara.",
            opts: cleanAndValidateOptions([
                { text: "Membangun kesepakatan komunikasi inklusif kelompok (berbicara bergantian dengan kontak mata jelas serta memanfaatkan fitur transkripsi langsung/catatan visual bersama) agar seluruh anggota berpartisipasi setara.", score: 1 },
                { text: "Memisahkan siswa tersebut dari kerja kelompok diskusi dan memberinya tugas individual tertulis agar tidak menghambat kecepatan kerja tim.", score: 0 },
                { text: "Menunjuk satu siswa paling rajin untuk selalu mencatat rangkuman diskusi dan menyerahkannya kepada siswa tersebut setelah jam pelajaran selesai.", score: 0 },
                { text: "Meminta siswa tersebut untuk hanya mengerjakan bagian dekorasi atau tata letak salindia presentasi kelompok yang tidak memerlukan diskusi.", score: 0 },
                { text: "Menasihati anggota kelompok lain agar merasa kasihan dan memberikan nilai kontribusi penuh meskipun siswa tersebut tidak ikut berdiskusi.", score: 0 }
            ]),
            exp: "Pendidikan inklusif berbasis <strong>CASEL</strong> tidak menempatkan siswa berkebutuhan khusus sebagai objek belas kasihan, melainkan membangun empati struktural (<em>social awareness</em>) dan keterampilan komunikasi adaptif bersama (<em>relationship skills</em>) demi kesetaraan partisipasi.",
            cat: "Pedagogik SMA - Psikologi & PSE (CASEL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS COGNITIVE LOAD THEORY (SMA):</strong><br>Dalam pembelajaran Kimia kelas XII materi Reaksi Kimia Organik, guru ingin mengajarkan mekanisme reaksi substitusi nukleofilik. Dibandingkan menyajikan persamaan reaksi umum dalam bentuk simbol abstrak semata, guru menyertakan animasi pergerakan pasangan elektron bebas dengan kode warna yang konsisten (merah untuk nukleofil kaya elektron, biru untuk elektrofil miskin elektron). Berdasarkan <em>Cognitive Load Theory</em>, strategi ini efektif karena...",
            ans: "Mengurangi beban pencarian hubungan konseptual melalui konsistensi pengkodean visual sehingga mempermudah pembentukan skema mekanisme reaksi di memori jangka panjang.",
            opts: cleanAndValidateOptions([
                { text: "Mengurangi beban pencarian hubungan konseptual melalui konsistensi pengkodean visual sehingga mempermudah pembentukan skema mekanisme reaksi di memori jangka panjang.", score: 1 },
                { text: "Menghilangkan kebutuhan siswa untuk memahami konsep keelektronegatifan dan polaritas ikatan kovalen dalam senyawa organik.", score: 0 },
                { text: "Membuat tampilan materi kimia organik menjadi lebih estetis sehingga siswa tidak merasa bosan menghafal nama IUPAC senyawa.", score: 0 },
                { text: "Menggantikan sepenuhnya fungsi laboratorium kimia basah dengan simulasi warna digital yang lebih aman dan hemat biaya.", score: 0 },
                { text: "Memungkinkan siswa menebak produk reaksi kimia hanya berdasarkan persamaan warna tanpa menganalisis struktur molekulnya.", score: 0 }
            ]),
            exp: "Pengkodean warna yang konsisten (<em>color-coding signaling</em>) bertindak sebagai jembatan visual bagi konsep abstrak (densitas elektron), menurunkan <em>extraneous load</em>, dan mengarahkan sumber daya kognitif pada penguasaan pola mekanisme (<em>germane load</em>).",
            cat: "Pedagogik SMA - Cognitive Load Theory"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI & NUMERASI (SMA):</strong><br>Dalam pembelajaran Bahasa Indonesia dan Ekonomi kelas X, guru menyajikan dua jenis penawaran pinjaman daring (<em>fintech</em>) beserta rincian biaya administrasi awal, bunga harian \\( 0,3\\% \\), dan denda keterlambatan. Banyak siswa mengira bunga \\( 0,3\\% \\) terasa sangat kecil dibandingkan bunga bank \\( 12\\% \\) per tahun. Aktivitas paling tepat untuk mengasah literasi finansial dan numerasi kritis siswa adalah...",
            ans: "Menghitung ekuivalensi suku bunga harian tersebut dalam satuan tahunan (\\( 0,3\\% \\times 365 = 109,5\\% \\)) beserta akumulasi biaya administrasi, lalu menganalisis jebakan framing angka dalam teks promosi keuangan.",
            opts: cleanAndValidateOptions([
                { text: "Menghitung ekuivalensi suku bunga harian tersebut dalam satuan tahunan (\\( 0,3\\% \\times 365 = 109,5\\% \\)) beserta akumulasi biaya administrasi, lalu menganalisis jebakan framing angka dalam teks promosi keuangan.", score: 1 },
                { text: "Menghafalkan pengertian lembaga jasa keuangan bank dan non-bank beserta fungsi Otoritas Jasa Keuangan (OJK) sesuai buku teks.", score: 0 },
                { text: "Membuat iklan layanan masyarakat berbentuk poster digital mengenai bahaya penggunaan pinjaman daring ilegal bagi pelajar SMA.", score: 0 },
                { text: "Menyalin syarat dan ketentuan pengajuan pinjaman daring dari kedua brosur tersebut ke dalam tabel perbandingan.", score: 0 },
                { text: "Menghitung besar cicilan per bulan untuk pinjaman sebesar satu juta rupiah dengan jangka waktu pelunasan tiga puluh hari.", score: 0 }
            ]),
            exp: "Perbandingan satuan waktu yang berbeda (harian vs tahunan) merupakan taktik <em>framing</em> numerik yang umum ditemukan dalam iklan keuangan. Kemampuan menormalisasi satuan persentase dan membaca klausul biaya tersembunyi merupakan inti <strong>literasi finansial dan numerasi</strong>.",
            cat: "Pedagogik SMA - Literasi & Numerasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS TEORI FLOW (SMA):</strong><br>Perhatikan kondisi pembelajaran di kelas XI berikut: Guru memberikan proyek desain arsitektur ramah lingkungan berbasis pemodelan 3D. Untuk menjaga siswa tetap berada dalam zona <em>Flow</em> sepanjang 4 minggu pengerjaan proyek yang kompleks, strategi manajemen pembelajaran yang paling tepat adalah...",
            ans: "Membagi proyek besar menjadi tonggak capaian (milestones) mingguan dengan rubrik mikro yang jelas serta sesi klinik umpan balik singkat di setiap pertemuan.",
            opts: cleanAndValidateOptions([
                { text: "Membagi proyek besar menjadi tonggak capaian (milestones) mingguan dengan rubrik mikro yang jelas serta sesi klinik umpan balik singkat di setiap pertemuan.", score: 1 },
                { text: "Memberikan kebebasan penuh selama empat minggu tanpa pemeriksaan kemajuan agar kreativitas siswa tidak terintervensi oleh guru.", score: 0 },
                { text: "Menetapkan denda pengurangan nilai sebesar sepuluh poin setiap hari bagi kelompok yang desainnya belum mencapai tahap akhir.", score: 0 },
                { text: "Menyeragamkan denah dasar bangunan untuk seluruh kelompok sehingga siswa hanya perlu mengatur warna dinding dan taman.", score: 0 },
                { text: "Mengadakan lomba presentasi dengan juri tamu di akhir minggu keempat sebagai satu-satunya momen penilaian dan umpan balik proyek.", score: 0 }
            ]),
            exp: "Proyek jangka panjang tanpa penahapan sering memicu kecemasan di awal dan panik di akhir. <strong>Milestones mingguan</strong> menjaga kejelasan tujuan jangka pendek (<em>clear proximal goals</em>) dan menyediakan <em>immediate feedback</em> berkelanjutan yang esensial bagi <strong>Flow</strong>.",
            cat: "Pedagogik SMA - Psikologi & PSE (Flow)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS GROWTH MINDSET (SMA):</strong><br>Dalam pembelajaran Fisika kelas XI, Pak Eko menerapkan kebijakan baru: siswa yang mendapatkan nilai di bawah kriteria ketuntasan pada kuis formatif diperbolehkan mengikuti ujian ulang setelah menyerahkan lembar analisis kesalahan (<em>error analysis sheet</em>) yang menjelaskan mengapa jawaban sebelumnya keliru dan konsep apa yang kini dipahami. Dampak pedagogis kebijakan ini terhadap pola pikir siswa adalah...",
            ans: "Mengubah orientasi siswa dari sekadar mengejar angka nilai menjadi memahami akar miskonsepsi, sekaligus menanamkan keyakinan bahwa usaha reflektif membuahkan penguasaan materi.",
            opts: cleanAndValidateOptions([
                { text: "Mengubah orientasi siswa dari sekadar mengejar angka nilai menjadi memahami akar miskonsepsi, sekaligus menanamkan keyakinan bahwa usaha reflektif membuahkan penguasaan materi.", score: 1 },
                { text: "Mendorong siswa untuk tidak belajar serius pada kuis pertama karena mereka tahu masih ada kesempatan mengulang dengan soal yang mirip.", score: 0 },
                { text: "Menambah beban administrasi guru secara berlebihan tanpa memberikan dampak nyata terhadap kemampuan pemecahan masalah fisika siswa.", score: 0 },
                { text: "Menciptakan ketidakadilan bagi siswa yang sudah belajar giat sejak awal dan langsung mendapatkan nilai tinggi pada kuis pertama.", score: 0 },
                { text: "Melatih keterampilan menulis karangan reflektif siswa dibandingkan kemampuan melakukan perhitungan matematis fisika.", score: 0 }
            ]),
            exp: "Kebijakan <strong>retake bersyarat analisis kesalahan</strong> mengoperasionalkan <em>Growth Mindset</em> ke dalam sistem penilaian: kesalahan tidak menjadi akhir permanen, melainkan titik awal metakognisi dan perbaikan terarah.",
            cat: "Pedagogik SMA - Psikologi & PSE (Growth Mindset)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS TPACK (SMA):</strong><br>Dalam pembelajaran Seni Musik kelas XI mengenai Harmoni dan Komposisi Akor, sekolah tidak memiliki jumlah alat musik piano atau gitar yang mencukupi untuk seluruh siswa. Guru memanfaatkan stasiun kerja audio digital berbasis web (<em>Web-based DAW</em> seperti BandLab/Soundtrap). Implementasi <em>TPACK</em> yang paling optimal dalam situasi ini adalah...",
            ans: "Membimbing siswa bereksperimen menyusun progresi akor (misalnya \\( \\text{I - V - vi - IV} \\)) pada trek MIDI virtual untuk menganalisis ketegangan dan resolusi harmoni secara auditif dan visual.",
            opts: cleanAndValidateOptions([
                { text: "Membimbing siswa bereksperimen menyusun progresi akor (misalnya \\( \\text{I - V - vi - IV} \\)) pada trek MIDI virtual untuk menganalisis ketegangan dan resolusi harmoni secara auditif dan visual.", score: 1 },
                { text: "Meminta siswa mengunduh lagu-lagu populer berformat MP3 lalu memotong bagian reff-nya untuk dijadikan nada dering ponsel.", score: 0 },
                { text: "Menayangkan video konser orkestra simfoni melalui proyektor dan meminta siswa mencatat nama-nama alat musik tiup yang terlihat.", score: 0 },
                { text: "Menugaskan siswa menyalin tangga nada mayor dan minor beserta tanda mulanya pada buku paranada secara manual.", score: 0 },
                { text: "Menggunakan aplikasi pemutar musik daring untuk menebak judul lagu dan nama penyanyi dalam permainan kuis kelas.", score: 0 }
            ]),
            exp: "<em>Web-based DAW</em> dengan tampilan <em>piano roll MIDI</em> memvisualisasikan interval nada sekaligus memperdengarkannya secara langsung, memungkinkan pembelajaran komposisi berbasis eksplorasi aktif (<em>PK</em>) pada konten harmoni musik (<em>CK</em>).",
            cat: "Pedagogik SMA - Inovasi Teknologi (TPACK)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PSE - CASEL (SMA):</strong><br>Menjelang pemilihan ketua OSIS, suhu persaingan antarkandidat dan pendukung di kelas XI memanas hingga muncul saling sindir di grup percakapan kelas. Guru PPKn mengintegrasikan momen ini ke dalam pelajaran Demokrasi Pancasila. Fokus penguatan kompetensi <em>CASEL</em> yang paling relevan dalam konteks ini adalah...",
            ans: "Melatih self-management dalam meredam impuls reaktif di ruang digital serta relationship skills untuk berdialog menghargai perbedaan pilihan politik secara bermartabat.",
            opts: cleanAndValidateOptions([
                { text: "Melatih self-management dalam meredam impuls reaktif di ruang digital serta relationship skills untuk berdialog menghargai perbedaan pilihan politik secara bermartabat.", score: 1 },
                { text: "Membekukan seluruh grup percakapan kelas dan melarang siswa membicarakan visi-misi kandidat di lingkungan sekolah.", score: 0 },
                { text: "Meminta para kandidat ketua OSIS menandatangani surat perjanjian di atas meterai untuk siap menerima sanksi skorsing jika pendukungnya ribut.", score: 0 },
                { text: "Menghapus sistem pemilihan langsung oleh siswa dan menggantinya dengan penunjukan ketua OSIS oleh dewan guru.", score: 0 },
                { text: "Memberikan ceramah tentang sejarah pemilu di Indonesia sejak tahun 1955 hingga era reformasi sesuai silabus buku paket.", score: 0 }
            ]),
            exp: "Konteks demokrasi sekolah menjadi laboratorium nyata untuk melatih <strong>Self-Management</strong> (mengendalikan dorongan emosional saat terprovokasi) dan <strong>Relationship Skills</strong> (berkomunikasi konstruktif dan menjaga persahabatan di tengah perbedaan pandangan).",
            cat: "Pedagogik SMA - Psikologi & PSE (CASEL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI & NUMERASI (SMA):</strong><br>Dalam pembelajaran Biologi dan Sosiologi kelas XII mengenai Kesehatan Masyarakat, guru menyajikan data epidemiologi berbentuk tabel kontingensi \\( 2 \\times 2 \\) mengenai hubungan kebiasaan begadang dengan kejadian hipertensi dini pada kelompok usia dewasa muda, disertai artikel jurnal kesehatan. Kemampuan tingkat tinggi yang paling akurat diukur dari analisis data tersebut adalah...",
            ans: "Menghitung perbandingan risiko relatif (proporsi kejadian pada kedua kelompok) serta membedakan hubungan korelasional statistik dari klaim kausalitas mutlak dengan mempertimbangkan variabel perancu.",
            opts: cleanAndValidateOptions([
                { text: "Menghitung perbandingan risiko relatif (proporsi kejadian pada kedua kelompok) serta membedakan hubungan korelasional statistik dari klaim kausalitas mutlak dengan mempertimbangkan variabel perancu.", score: 1 },
                { text: "Menghafalkan batas normal tekanan darah sistolik dan diastolik manusia dewasa menurut pedoman kementerian kesehatan.", score: 0 },
                { text: "Menjumlahkan total seluruh responden yang tercantum pada baris dan kolom tabel kontingensi tanpa menghitung persentasenya.", score: 0 },
                { text: "Menyalin abstrak artikel jurnal kesehatan tersebut ke dalam buku catatan dan menerjemahkan istilah medisnya ke bahasa sehari-hari.", score: 0 },
                { text: "Membuat jadwal tidur ideal selama delapan jam sehari untuk ditempelkan di kamar masing-masing siswa.", score: 0 }
            ]),
            exp: "Memahami perbedaan antara <strong>korelasi dan kausalitas</strong> (termasuk potensi <em>confounding variables</em> seperti pola makan dan stres) serta menghitung perbandingan proporsi dari tabel kontingensi merupakan puncak literasi kuantitatif-ilmiah di jenjang SMA.",
            cat: "Pedagogik SMA - Literasi & Numerasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS COGNITIVE LOAD THEORY (SMA):</strong><br>Dalam pembelajaran Bahasa Inggris kelas XI materi <em>Analytical Exposition Text</em>, guru ingin mengajarkan struktur argumen kompleks (<em>Thesis, Arguments, Reiteration</em>) beserta penggunaan konjungsi kausalitas dan modalitas. Berdasarkan <em>Cognitive Load Theory</em>, urutan kegiatan yang paling efektif memfasilitasi pembentukan skema kognitif siswa adalah...",
            ans: "Menganalisis dan membedah struktur teks model secara kolaboratif (deconstruction), menyusun kerangka argumen bersama guru (joint construction), baru menulis esai mandiri (independent construction).",
            opts: cleanAndValidateOptions([
                { text: "Menganalisis dan membedah struktur teks model secara kolaboratif (deconstruction), menyusun kerangka argumen bersama guru (joint construction), baru menulis esai mandiri (independent construction).", score: 1 },
                { text: "Meminta siswa langsung menulis esai argumentasi sepanjang 500 kata di awal pertemuan untuk mendiagnosis kemampuan bawaan mereka tanpa bantuan contoh.", score: 0 },
                { text: "Memberikan daftar 50 kata penghubung (connectives) bahasa Inggris untuk dihafalkan artinya sebelum siswa membaca teks apa pun.", score: 0 },
                { text: "Menampilkan tiga contoh teks eksposisi yang berbeda topik sekaligus dalam satu layar proyektor untuk dibandingkan dalam waktu lima menit.", score: 0 },
                { text: "Menjelaskan definisi teoretis retorika Aristoteles (Ethos, Pathos, Logos) secara mendalam selama satu jam penuh sebelum latihan menulis.", score: 0 }
            ]),
            exp: "Siklus <em>Genre-Based Approach</em> (Deconstruction \\( \\rightarrow \\) Joint Construction \\( \\rightarrow \\) Independent Construction) selaras penuh dengan prinsip <strong>Worked Examples & Fading</strong> dalam <em>Cognitive Load Theory</em> untuk membangun skema penulisan genre secara bertahap.",
            cat: "Pedagogik SMA - Cognitive Load Theory"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS TPACK (SMA):</strong><br>Dalam pembelajaran Ekonomi kelas XI materi Akuntansi Perusahaan Jasa (Jurnal Umum hingga Neraca Saldo), siswa sering mengalami kesulitan melacak ketidakseimbangan antara sisi debit dan kredit. Pemanfaatan teknologi berbasis <em>TPACK</em> yang paling efektif untuk melatih ketelitian logika akuntansi sekaligus pemahaman konseptual adalah...",
            ans: "Merancang lembar kerja akuntansi digital (Spreadsheet) dengan formula validasi bersyarat (IF/SUMIF) sehingga siswa membangun logika persamaan dasar akuntansi dan mendeteksi anomali saldo secara mandiri.",
            opts: cleanAndValidateOptions([
                { text: "Merancang lembar kerja akuntansi digital (Spreadsheet) dengan formula validasi bersyarat (IF/SUMIF) sehingga siswa membangun logika persamaan dasar akuntansi dan mendeteksi anomali saldo secara mandiri.", score: 1 },
                { text: "Menggunakan perangkat lunak akuntansi komersial otomatis yang langsung menghasilkan laporan laba rugi begitu bukti transaksi diunggah.", score: 0 },
                { text: "Menampilkan foto contoh buku besar perusahaan dagang pada salindia presentasi dan meminta siswa menyalin angkanya di buku folio.", score: 0 },
                { text: "Mengadakan kuis cepat daring untuk menebak posisi saldo normal akun harta, utang, modal, pendapatan, dan beban.", score: 0 },
                { text: "Menugaskan siswa mencari definisi siklus akuntansi dari berbagai sumber blog di internet dan merangkumnya dalam dokumen teks.", score: 0 }
            ]),
            exp: "Membangun logika validasi pada <strong>Spreadsheet</strong> (<em>TK</em>) menuntut siswa memahami aturan debit-kredit dan persamaan akuntansi (<em>CK</em>) melalui pemecahan masalah terstruktur (<em>PK</em>), berbeda dengan perangkat lunak instan yang menyembunyikan proses konseptual.",
            cat: "Pedagogik SMA - Inovasi Teknologi (TPACK)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS GROWTH MINDSET (SMA):</strong><br>Pada mata pelajaran Informatika kelas X, saat mempelajari struktur kontrol perulangan bersarang (<em>nested loops</em>), separuh siswa mengalami pesan kesalahan (<em>syntax/logic error</em>) berkali-kali dan mulai menutup laptop mereka karena merasa tidak berbakat menjadi programmer. Tindakan guru yang paling tepat untuk menumbuhkan <em>Growth Mindset</em> adalah...",
            ans: "Membiasakan ritual 'Bug of the Day' di mana kesalahan kode dirayakan sebagai teka-teki logika bersama untuk dipecahkan, serta menegaskan bahwa debugging adalah inti kerja programmer profesional.",
            opts: cleanAndValidateOptions([
                { text: "Membiasakan ritual 'Bug of the Day' di mana kesalahan kode dirayakan sebagai teka-teki logika bersama untuk dipecahkan, serta menegaskan bahwa debugging adalah inti kerja programmer profesional.", score: 1 },
                { text: "Mengambil alih papan ketik komputer siswa yang mengalami error dan memperbaiki kodenya dengan cepat agar program segera berjalan.", score: 0 },
                { text: "Menyederhanakan tugas menjadi sekadar menyalin ulang kode program yang sudah jadi dari papan tulis tanpa modifikasi.", score: 0 },
                { text: "Memuji siswa yang programnya langsung berhasil tanpa error sebagai calon ahli teknologi masa depan di depan seluruh kelas.", score: 0 },
                { text: "Memberikan potongan kode jawaban yang sudah benar kepada siswa yang mengeluh kesulitan agar mereka tidak tertinggal materi.", score: 0 }
            ]),
            exp: "Menormalisasi dan merayakan kesalahan melalui praktik <strong>debugging kolaboratif</strong> mengubah persepsi siswa terhadap pesan <em>error</em>—dari tanda ketidakmampuan pribadi (<em>fixed mindset</em>) menjadi petunjuk diagnostik yang menantang untuk dipecahkan (<em>growth mindset</em>).",
            cat: "Pedagogik SMA - Psikologi & PSE (Growth Mindset)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS TEORI FLOW (SMA):</strong><br>Dalam pembelajaran Pendidikan Jasmani kelas X materi Permainan Bola Voli, guru mengamati bahwa permainan pertandingan penuh (6 vs 6) membuat siswa pemula jarang menyentuh bola sehingga bosan, sedangkan siswa yang sudah terampil merasa permainan terlalu lambat dan tidak menantang. Desain modifikasi permainan yang paling tepat untuk memicu kondisi <em>Flow</em> bagi semua siswa adalah...",
            ans: "Menerapkan permainan lapangan kecil (small-sided games 3 vs 3) yang dikelompokkan secara dinamis berdasarkan tingkat kesiapan keterampilan dengan aturan variasi sentuhan bola.",
            opts: cleanAndValidateOptions([
                { text: "Menerapkan permainan lapangan kecil (small-sided games 3 vs 3) yang dikelompokkan secara dinamis berdasarkan tingkat kesiapan keterampilan dengan aturan variasi sentuhan bola.", score: 1 },
                { text: "Meminta siswa pemula melakukan latihan passing dinding secara individual di pinggir lapangan selama satu semester penuh.", score: 0 },
                { text: "Mewajibkan siswa yang sudah terampil bermain hanya menggunakan satu tangan agar kemampuan mereka setara dengan siswa pemula.", score: 0 },
                { text: "Mengadakan turnamen sistem gugur antar-kelas di mana tim yang kalah langsung menjadi penonton di tribun hingga jam pelajaran berakhir.", score: 0 },
                { text: "Menghilangkan sistem penghitungan skor selama pertandingan berlangsung agar siswa bermain santai tanpa beban kemenangan.", score: 0 }
            ]),
            exp: "<em>Small-sided games</em> meningkatkan frekuensi keterlibatan aktif setiap individu, sementara pengelompokan dinamis memastikan kesesuaian antara tingkat keterampilan (<em>skill</em>) dan intensitas tantangan (<em>challenge</em>) sebagai prasyarat utama <strong>Flow</strong> kinestetik.",
            cat: "Pedagogik SMA - Psikologi & PSE (Flow)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PSE - CASEL (SMA):</strong><br>Seorang siswi kelas XII berprestasi tiba-tiba mengalami penurunan nilai drastis, sering melamun, dan menarik diri dari pergaulan selama dua minggu terakhir. Guru mata pelajaran menyadari adanya perubahan perilaku tersebut. Langkah awal yang paling tepat sesuai kerangka <em>CASEL</em> dan etika pedagogis adalah...",
            ans: "Mengajak siswi tersebut berbicara secara empatik di ruang yang aman tanpa menghakimi, mendengarkan secara aktif perasaannya, dan berkolaborasi dengan guru BK untuk dukungan lanjutan.",
            opts: cleanAndValidateOptions([
                { text: "Mengajak siswi tersebut berbicara secara empatik di ruang yang aman tanpa menghakimi, mendengarkan secara aktif perasaannya, dan berkolaborasi dengan guru BK untuk dukungan lanjutan.", score: 1 },
                { text: "Menegurnya di depan kelas agar ia segera tersadar bahwa penurunan nilainya dapat mengancam kelulusan seleksi perguruan tinggi.", score: 0 },
                { text: "Menghubungi orang tuanya secara langsung dan melaporkan bahwa siswi tersebut kini menjadi malas belajar dan kurang disiplin.", score: 0 },
                { text: "Menyuruh teman sebangkunya untuk menyelidiki masalah pribadi siswi tersebut dan melaporkannya kepada wali kelas.", score: 0 },
                { text: "Memberikan tugas remedial tambahan secara diam-diam agar nilai akademiknya kembali naik tanpa perlu membahas kondisi emosionalnya.", score: 0 }
            ]),
            exp: "Kepekaan guru terhadap perubahan sinyal emosional siswa (<strong>Social Awareness</strong>) diwujudkan melalui kehadiran yang aman, mendengarkan aktif (<em>active listening</em>), serta kolaborasi profesional dengan layanan Bimbingan dan Konseling demi kesejahteraan holistik peserta didik.",
            cat: "Pedagogik SMA - Psikologi & PSE (CASEL)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI & NUMERASI (SMA):</strong><br>Dalam pembelajaran Fisika dan Geografi kelas XI mengenai Mitigasi Gempa Bumi, guru menyajikan peta zonasi sesar aktif, data skala magnitudo momen (\\( M_w \\)) yang bersifat logaritmik (kenaikan 1 skala berarti amplitudo gelombang \\( 10 \\times \\) dan energi \\( \\approx 31,6 \\times \\) lebih besar), serta artikel berita dampak gempa \\( M_w \\, 5,5 \\) dan \\( M_w \\, 7,5 \\). Pertanyaan analitis yang paling tepat untuk mengukur literasi numerasi siswa adalah...",
            ans: "Menghitung perbandingan energi yang dilepaskan antara gempa \\( M_w \\, 7,5 \\) dan \\( M_w \\, 5,5 \\) (\\( 31,6^2 \\approx 1.000 \\) kali lipat) serta mengevaluasi implikasinya terhadap standar konstruksi bangunan tahan gempa.",
            opts: cleanAndValidateOptions([
                { text: "Menghitung perbandingan energi yang dilepaskan antara gempa \\( M_w \\, 7,5 \\) dan \\( M_w \\, 5,5 \\) (\\( 31,6^2 \\approx 1.000 \\) kali lipat) serta mengevaluasi implikasinya terhadap standar konstruksi bangunan tahan gempa.", score: 1 },
                { text: "Menghafalkan nama-nama lempeng tektonik utama dunia dan batas-batas pertemuan lempeng konvergen, divergen, serta transform.", score: 0 },
                { text: "Menghitung selisih angka skala magnitudo antara \\( 7,5 \\) dan \\( 5,5 \\) lalu menyimpulkan bahwa kekuatannya hanya berbeda sebesar \\( 2,0 \\) satuan.", score: 0 },
                { text: "Menyebutkan alat pencatat getaran gempa bumi (seismograf) dan perbedaan gelombang primer (P) dengan gelombang sekunder (S).", score: 0 },
                { text: "Menyalin prosedur penyelamatan diri saat berada di dalam gedung bertingkat ketika terjadi guncangan gempa bumi.", score: 0 }
            ]),
            exp: "Pemahaman terhadap <strong>skala logaritmik</strong> (non-linear) sangat krusial dalam literasi sains dan numerasi agar siswa tidak terjebak penalaran linear keliru, serta mampu menghubungkan besarnya energi seismik dengan kebijakan rekayasa keselamatan publik.",
            cat: "Pedagogik SMA - Literasi & Numerasi"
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
            q: "<strong>PENGELOLAAN KELAS (KOUNIN - WITHITNESS):</strong><br>Saat menjelaskan konsep turunan fungsi di kelas XI SMA, Pak Hendra tetap menghadap ke papan tulis sambil menulis, namun ia mendengar bisikan dan melihat pantulan gerakan siswa di baris belakang yang sedang menyembunyikan gawai di bawah meja. Tanpa menghentikan penjelasan, Pak Hendra berjalan mendekati meja siswa tersebut dan meletakkan tangan secara lembut di bahu siswa hingga siswa segera menyimpan gawainya. Keterampilan manajemen kelas menurut Jacob Kounin yang ditunjukkan Pak Hendra adalah...",
            ans: "Withitness (kewaspadaan penuh terhadap seluruh aktivitas kelas secara dini)",
            opts: cleanAndValidateOptions([
                { text: "Withitness (kewaspadaan penuh terhadap seluruh aktivitas kelas secara dini)", score: 1 },
                { text: "Smoothness (kelancaran transisi antaraktivitas tanpa jeda yang mengganggu)", score: 0 },
                { text: "Group alerting (upaya memusatkan perhatian seluruh kelompok sebelum menunjuk siswa)", score: 0 },
                { text: "Flip-flop (menghentikan suatu kegiatan untuk beralih ke kegiatan lain lalu kembali lagi)", score: 0 },
                { text: "Overdwelling (membahas perilaku menyimpang secara berlebihan hingga menyita waktu)", score: 0 }
            ]),
            exp: "<strong>Withitness</strong> (memiliki 'mata di belakang kepala') dalam teori Jacob Kounin adalah kemampuan guru untuk menyadari segala sesuatu yang terjadi di setiap sudut kelas dan menangani perilaku menyimpang sejak dini sebelum meluas.",
            cat: "Pedagogik SMA - Pengelolaan Kelas"
        },
        {
            type: "BINARY",
            q: "<strong>DISIPLIN POSITIF (RESTITUSI):</strong><br>Dua siswa kelas X SMA terlibat perselisihan keras saat diskusi kelompok mata pelajaran Sosiologi hingga membuat suasana kelas tidak kondusif. Bu Ratna menerapkan pendekatan <em>Segitiga Restitusi</em>. Setelah menstabilkan identitas kedua siswa dengan menyatakan bahwa setiap orang pernah berbuat salah saat emosi memuncak, langkah validasi tindakan yang salah yang paling tepat dilakukan Bu Ratna adalah...",
            ans: "Menanyakan alasan atau kebutuhan dasar yang ingin dipenuhi siswa saat meluapkan kemarahan tersebut",
            opts: cleanAndValidateOptions([
                { text: "Menanyakan alasan atau kebutuhan dasar yang ingin dipenuhi siswa saat meluapkan kemarahan tersebut", score: 1 },
                { text: "Meminta kedua siswa menulis surat pernyataan bermeterai di ruang bimbingan konseling", score: 0 },
                { text: "Mengurangi nilai keaktifan diskusi kedua siswa sebesar \\( 20\\% \\) sebagai konsekuensi logis", score: 0 },
                { text: "Meminta siswa meminta maaf di depan kelas agar menjadi pelajaran bagi teman lainnya", score: 0 },
                { text: "Mengingatkan secara tegas pasal tata tertib sekolah tentang larangan membuat kegaduhan", score: 0 }
            ]),
            exp: "Pada tahap kedua <strong>Segitiga Restitusi</strong> (<em>Validasi Tindakan yang Salah</em>), guru memahami bahwa setiap perilaku bertujuan memenuhi kebutuhan dasar (seperti pengakuan atau kebebasan) dengan bertanya alasan tindakan tanpa menghakimi.",
            cat: "Pedagogik SMA - Pengelolaan Kelas"
        },
        {
            type: "BINARY",
            q: "<strong>PENGELOLAAN KELAS (KOUNIN - OVERLAPPING):</strong><br>Dalam pembelajaran praktikum Kimia kelas XI, Bu Sari sedang membimbing kelompok A melakukan titrasi asam-basa. Pada saat yang sama, siswa dari kelompok D mengacungkan tangan karena kehabisan larutan indikator. Bu Sari memberikan isyarat anggukan dan menunjuk lemari penyimpanan bahan dengan jari telunjuk tanpa memutus penjelasan langkah titrasi kepada kelompok A. Kemampuan yang diterapkan Bu Sari disebut...",
            ans: "Overlapping (tumpang tindih penanganan dua situasi kelas secara simultan)",
            opts: cleanAndValidateOptions([
                { text: "Overlapping (tumpang tindih penanganan dua situasi kelas secara simultan)", score: 1 },
                { text: "Momentum (menjaga ritme dan kecepatan penyampaian materi agar tetap dinamis)", score: 0 },
                { text: "Dangling (meninggalkan suatu topik pembelajaran menggantung tanpa penyelesaian)", score: 0 },
                { text: "Thrust (memasukkan instruksi secara tiba-tiba saat siswa sedang fokus bekerja)", score: 0 },
                { text: "Stimulus-boundedness (perhatian guru mudah teralihkan oleh gangguan eksternal kecil)", score: 0 }
            ]),
            exp: "<strong>Overlapping</strong> adalah kecakapan guru menangani dua atau lebih peristiwa di kelas secara bersamaan tanpa kehilangan kendali terhadap alur utama pembelajaran yang sedang berlangsung.",
            cat: "Pedagogik SMA - Pengelolaan Kelas"
        },
        {
            type: "BINARY",
            q: "<strong>DISIPLIN POSITIF (KONSEKUENSI LOGIS VS HUKUMAN):</strong><br>Raka, siswa kelas XII SMA, terlambat mengumpulkan laporan proyek analisis data Ekonomi melewati tenggat waktu yang telah disepakati bersama dalam keyakinan kelas. Bu Dian ingin menerapkan <strong>konsekuensi logis</strong> (bukan hukuman) sesuai prinsip Disiplin Positif. Tindakan Bu Dian yang paling tepat adalah...",
            ans: "Meminta Raka tetap mempresentasikan hasilnya pada jam istirahat atau sesi tambahan dengan pengurangan poin ketepatan waktu sesuai rubrik",
            opts: cleanAndValidateOptions([
                { text: "Meminta Raka tetap mempresentasikan hasilnya pada jam istirahat atau sesi tambahan dengan pengurangan poin ketepatan waktu sesuai rubrik", score: 1 },
                { text: "Meminta Raka membersihkan papan tulis dan menyapu ruang kelas selama satu minggu penuh", score: 0 },
                { text: "Menolak seluruh tugas Raka dan langsung memberikan nilai nol pada rapor semester berjalan", score: 0 },
                { text: "Menyuruh Raka berdiri di depan kelas selama pelajaran berlangsung sambil memegang berkas tugasnya", score: 0 },
                { text: "Meminta Raka menyalin ulang bab materi Ekonomi sebanyak lima kali di buku catatan khusus", score: 0 }
            ]),
            exp: "<strong>Konsekuensi logis</strong> memiliki hubungan langsung, masuk akal, dan selaras dengan kesepakatan awal (rubrik penilaian), berbeda dengan hukuman yang bersifat menghukum fisik/psikis dan tidak relevan dengan kesalahan.",
            cat: "Pedagogik SMA - Pengelolaan Kelas"
        },
        {
            type: "BINARY",
            q: "<strong>PENGELOLAAN KELAS (KOUNIN - GROUP ALERTING):</strong><br>Saat sesi tanya jawab pelajaran Sejarah di kelas XI, Pak Dimas sering melihat sebagian besar siswa melamun karena ia terbiasa memanggil nama satu siswa terlebih dahulu baru membacakan pertanyaannya. Untuk meningkatkan akuntabilitas dan kesiapan seluruh siswa, strategi <em>Group Alerting</em> yang seharusnya dilakukan Pak Dimas adalah...",
            ans: "Mengajukan pertanyaan terlebih dahulu kepada seluruh kelas, memberi waktu jeda berpikir beberapa detik, baru menunjuk siswa secara acak",
            opts: cleanAndValidateOptions([
                { text: "Mengajukan pertanyaan terlebih dahulu kepada seluruh kelas, memberi waktu jeda berpikir beberapa detik, baru menunjuk siswa secara acak", score: 1 },
                { text: "Menunjuk siswa secara berurutan sesuai daftar presensi agar setiap siswa tahu giliran masing-masing", score: 0 },
                { text: "Hanya melemparkan pertanyaan kepada siswa yang mengacungkan tangan agar diskusi berjalan cepat", score: 0 },
                { text: "Memberikan pertanyaan sulit khusus kepada siswa yang terlihat mengantuk di bangku belakang", score: 0 },
                { text: "Membacakan daftar pertanyaan di awal pelajaran lalu meminta siswa menjawab secara serentak", score: 0 }
            ]),
            exp: "<strong>Group alerting</strong> bertujuan menjaga keterlibatan seluruh anggota kelas tetap siaga. Dengan melontarkan pertanyaan ke seluruh kelas sebelum menunjuk individu, semua siswa terdorong memproses jawaban secara mental.",
            cat: "Pedagogik SMA - Pengelolaan Kelas"
        },
        {
            type: "BINARY",
            q: "<strong>DISIPLIN POSITIF (KEYAKINAN KELAS):</strong><br>Pada awal tahun ajaran baru di kelas X SMA, Pak Bima ingin membangun budaya disiplin intrinsik yang berpusat pada murid. Ia menghindari pembuatan daftar peraturan yang berisi larangan kaku beserta daftar sanksi. Langkah strategis pertama yang dilakukan Pak Bima dalam menyusun <strong>keyakinan kelas</strong> adalah...",
            ans: "Mengajak seluruh siswa bercurah pendapat mengenai nilai-nilai kebajikan universal yang mereka harapkan terwujud di kelas",
            opts: cleanAndValidateOptions([
                { text: "Mengajak seluruh siswa bercurah pendapat mengenai nilai-nilai kebajikan universal yang mereka harapkan terwujud di kelas", score: 1 },
                { text: "Membagikan salinan tata tertib sekolah dari bagian kesiswaan untuk ditandatangani oleh orang tua siswa", score: 0 },
                { text: "Menetapkan aturan larangan penggunaan gawai dan sanksi denda kas kelas secara sepihak sebagai wali kelas", score: 0 },
                { text: "Meminta ketua kelas menyusun daftar larangan di kelas lalu menempelkannya di dinding tanpa diskusi kelas", score: 0 },
                { text: "Memberikan daftar hadiah bintang prestasi bagi siswa yang tidak pernah melanggar aturan selama sebulan", score: 0 }
            ]),
            exp: "<strong>Keyakinan kelas</strong> bersifat lebih abstrak dan mendalam daripada peraturan karena berlandaskan nilai-nilai kebajikan universal (seperti saling menghormati, tanggung jawab) yang dirumuskan secara partisipatif oleh siswa.",
            cat: "Pedagogik SMA - Pengelolaan Kelas"
        },
        {
            type: "BINARY",
            q: "<strong>PENGELOLAAN KELAS (KOUNIN - SMOOTHNESS & MOMENTUM):</strong><br>Perhatikan alur transisi pembelajaran Fisika berikut yang dilakukan oleh seorang guru SMA:<div style='margin: 12px 0; text-align: center;'><svg width='340' height='95' viewBox='0 0 340 95' xmlns='http://www.w3.org/2000/svg'><rect x='8' y='25' width='90' height='45' rx='8' fill='#4F46E5'/><text x='53' y='45' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Diskusi Hukum</text><text x='53' y='58' fill='#FDE047' font-size='9' font-weight='bold' text-anchor='middle'>Newton II</text><path d='M 101 47 L 122 47' stroke='#1E293B' stroke-width='2'/><rect x='125' y='20' width='95' height='55' rx='8' fill='#DC2626'/><text x='172' y='38' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>Tiba-tiba Menagih</text><text x='172' y='50' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>Iuran Kas &amp; Tugas</text><text x='172' y='62' fill='#FEF08A' font-size='8.5' font-weight='bold' text-anchor='middle'>Minggu Lalu</text><path d='M 223 47 L 244 47' stroke='#1E293B' stroke-width='2'/><rect x='247' y='25' width='85' height='45' rx='8' fill='#4F46E5'/><text x='289' y='45' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Kembali ke</text><text x='289' y='58' fill='#FDE047' font-size='9' font-weight='bold' text-anchor='middle'>Hukum Newton</text></svg></div>Kesalahan manajemen transisi Kounin yang tampak pada alur pembelajaran di atas disebut...",
            ans: "Flip-flop (memutus topik utama dengan aktivitas lain yang tidak relevan lalu kembali lagi)",
            opts: cleanAndValidateOptions([
                { text: "Flip-flop (memutus topik utama dengan aktivitas lain yang tidak relevan lalu kembali lagi)", score: 1 },
                { text: "Withitness (kewaspadaan tinggi terhadap gangguan yang muncul di tengah pembelajaran)", score: 0 },
                { text: "Overlapping (penanganan dua aktivitas pembelajaran yang berbeda secara bersamaan)", score: 0 },
                { text: "Group alerting (upaya menarik perhatian seluruh kelas sebelum memberikan instruksi)", score: 0 },
                { text: "Ripple effect (dampak koreksi perilaku satu siswa terhadap kepatuhan siswa lainnya)", score: 0 }
            ]),
            exp: "<strong>Flip-flop</strong> terjadi ketika guru menghentikan suatu kegiatan yang sedang berjalan, melompat ke topik atau urusan lain yang tidak berkaitan (seperti menagih iuran kas), lalu kembali lagi ke topik semula sehingga merusak konsentrasi kelas.",
            cat: "Pedagogik SMA - Pengelolaan Kelas"
        },
        {
            type: "BINARY",
            q: "<strong>DISIPLIN POSITIF (5 POSISI KONTROL GURU):</strong><br>Ketika mendapati seorang siswa kelas XI tidak mengenakan atribut dasi saat upacara bendera, Bu Rina berkata dengan nada tenang: <em>'Kamu sudah tahu aturan sekolah kita tentang kelengkapan seragam, lalu rencana apa yang akan kamu lakukan agar hari Senin depan kamu bisa siap lebih awal?'</em>. Berdasarkan teori Diane Gossen, posisi kontrol yang sedang diterapkan Bu Rina adalah...",
            ans: "Manajer (mendorong siswa merefleksikan masalah dan menemukan solusi mandiri)",
            opts: cleanAndValidateOptions([
                { text: "Manajer (mendorong siswa merefleksikan masalah dan menemukan solusi mandiri)", score: 1 },
                { text: "Pembuat merasa bersalah (menunjukkan kekecewaan mendalam agar siswa merasa berdosa)", score: 0 },
                { text: "Penghukum (menggunakan nada tinggi dan ancaman sanksi fisik atau verbal)", score: 0 },
                { text: "Pemantau (menghitung poin pelanggaran berdasarkan catatan buku tata tertib)", score: 0 },
                { text: "Teman (bercanda dan menutupi kesalahan siswa agar hubungan tetap akrab)", score: 0 }
            ]),
            exp: "Posisi kontrol <strong>Manajer</strong> merupakan posisi tertinggi dalam Disiplin Positif, di mana guru membimbing murid mempertanggungjawabkan perilakunya dan merancang solusi perbaikannya sendiri secara sadar.",
            cat: "Pedagogik SMA - Pengelolaan Kelas"
        },
        {
            type: "BINARY",
            q: "<strong>PENGELOLAAN KELAS (KOUNIN - RIPPLE EFFECT):</strong><br>Dalam kelas Bahasa Inggris XI, beberapa siswa di barisan tengah mulai mengobrol saat kerja kelompok. Pak Andi menegur secara tegas namun santun salah satu siswa yang menjadi pemicu obrolan dengan menyebutkan secara spesifik perilaku yang diharapkan (<em>'Andi, silakan kembali fokus menganalisis struktur teks argumentasi bersama kelompokmu sekarang'</em>). Seketika siswa-siswa lain di sekitarnya ikut terdiam dan kembali mengerjakan tugas. Fenomena ini dikenal sebagai...",
            ans: "Ripple effect (efek riak koreksi perilaku satu individu terhadap anggota kelas lainnya)",
            opts: cleanAndValidateOptions([
                { text: "Ripple effect (efek riak koreksi perilaku satu individu terhadap anggota kelas lainnya)", score: 1 },
                { text: "Satiation (rasa jenuh siswa akibat pengulangan aktivitas yang monoton)", score: 0 },
                { text: "Truncation (meninggalkan suatu aktivitas dan tidak pernah kembali menyelesaikannya)", score: 0 },
                { text: "Fragmentation (memecah instruksi sederhana menjadi bagian kecil yang membuang waktu)", score: 0 },
                { text: "Overdwelling (mengulang-ulang teguran verbal yang sudah dipahami oleh siswa)", score: 0 }
            ]),
            exp: "<strong>Ripple effect</strong> (efek riak) adalah fenomena ketika tindakan korektif guru yang jelas dan tegas terhadap seorang siswa menyebar dan memengaruhi perilaku siswa lain di sekitarnya untuk ikut patuh.",
            cat: "Pedagogik SMA - Pengelolaan Kelas"
        },
        {
            type: "BINARY",
            q: "<strong>PENGELOLAAN KELAS (KOUNIN - OVERDWELLING):</strong><br>Seorang siswa kelas X ketahuan menyontek saat kuis singkat Geografi. Guru menghentikan pelajaran selama \\( 15 \\) menit penuh hanya untuk menceramahi siswa tersebut tentang moralitas, masa depan bangsa, dan ancaman tidak naik kelas di hadapan seluruh kelas. Akibatnya waktu pembahasan materi inti habis. Dalam konsep Kounin, tindakan guru ini tergolong kesalahan...",
            ans: "Overdwelling (berlama-lama membahas perilaku menyimpang secara berlebihan)",
            opts: cleanAndValidateOptions([
                { text: "Overdwelling (berlama-lama membahas perilaku menyimpang secara berlebihan)", score: 1 },
                { text: "Withitness (kewaspadaan tinggi dalam mendeteksi ketidakjujuran akademik siswa)", score: 0 },
                { text: "Smoothness (menjaga kelancaran perpindahan dari kegiatan kuis ke materi inti)", score: 0 },
                { text: "Accountability (meminta pertanggungjawaban setiap siswa atas hasil kuisnya)", score: 0 },
                { text: "Valence and challenge arousal (membangkitkan antusiasme siswa melalui tantangan)", score: 0 }
            ]),
            exp: "<strong>Overdwelling</strong> adalah perilaku guru yang terlalu berlarut-larut dalam menegur atau menjelaskan suatu hal yang sebenarnya sudah dipahami siswa, sehingga menghentikan momentum belajar seluruh kelas.",
            cat: "Pedagogik SMA - Pengelolaan Kelas"
        },
        {
            type: "BINARY",
            q: "<strong>DISIPLIN POSITIF (KEBUTUHAN DASAR MANUSIA):</strong><br>Nadia, siswi kelas XI SMA, sering melontarkan lelucon yang mengundang tawa seisi kelas di tengah penjelasan guru Biologi. Setelah diajak berdialog secara personal menggunakan pendekatan Disiplin Positif, Nadia mengaku merasa senang ketika teman-temannya tertawa dan menganggapnya keren. Kebutuhan dasar manusia (William Glasser) yang sedang berusaha dipenuhi oleh Nadia adalah...",
            ans: "Penguasaan / pengakuan atas kemampuan (Power)",
            opts: cleanAndValidateOptions([
                { text: "Penguasaan / pengakuan atas kemampuan (Power)", score: 1 },
                { text: "Bertahan hidup (Survival)", score: 0 },
                { text: "Kebebasan memilih (Freedom)", score: 0 },
                { text: "Kesenangan (Fun) semata tanpa mengharapkan perhatian sosial", score: 0 },
                { text: "Kasih sayang dan rasa diterima dalam keluarga (Love and Belonging)", score: 0 }
            ]),
            exp: "Kebutuhan <strong>Penguasaan (Power)</strong> berkaitan dengan keinginan untuk diakui, dihargai, dianggap kompeten, dan memiliki pengaruh di hadapan teman sebaya.",
            cat: "Pedagogik SMA - Pengelolaan Kelas"
        },
        {
            type: "BINARY",
            q: "<strong>PENGELOLAAN KELAS (KOUNIN - FRAGMENTATION):</strong><br>Saat akan memulai diskusi kelompok kelas XII, Bu Maya memberikan instruksi sebagai berikut: <em>'Baris satu silakan berdiri. Sekarang baris satu ambil kursi dan bawa ke sudut kiri. Baik, sekarang baris dua silakan berdiri...'</em> hingga memakan waktu \\( 10 \\) menit hanya untuk membentuk kelompok. Kesalahan yang menghambat kelancaran kelas ini disebut...",
            ans: "Fragmentation (memecah instruksi transisi menjadi langkah-langkah kecil yang tidak perlu)",
            opts: cleanAndValidateOptions([
                { text: "Fragmentation (memecah instruksi transisi menjadi langkah-langkah kecil yang tidak perlu)", score: 1 },
                { text: "Dangling (meninggalkan instruksi kelompok tanpa kejelasan tugas yang harus dikerjakan)", score: 0 },
                { text: "Thrust (menyela diskusi kelompok dengan pengumuman yang tidak berhubungan)", score: 0 },
                { text: "Overlapping (mengatur perpindahan kursi sambil menjelaskan lembar kerja siswa)", score: 0 },
                { text: "Group alerting (mengondisikan kesiapan seluruh baris sebelum memberikan aba-aba)", score: 0 }
            ]),
            exp: "<strong>Fragmentation</strong> terjadi ketika guru memecah suatu aktivitas atau instruksi yang sebenarnya dapat dilakukan secara serentak menjadi bagian-bagian kecil secara berurutan sehingga membuang waktu efektif belajar.",
            cat: "Pedagogik SMA - Pengelolaan Kelas"
        },
        {
            type: "BINARY",
            q: "<strong>DISIPLIN POSITIF (RESTITUSI - MENANYAKAN KEYAKINAN):</strong><br>Dalam tahap akhir <em>Segitiga Restitusi</em> (Menanyakan Keyakinan) terhadap siswa kelas XII yang merusak alat peraga laboratorium Fisika karena bercanda berlebihan, pertanyaan reflektif yang paling tepat diajukan oleh guru adalah...",
            ans: "Nilai keyakinan kelas apa yang belum kamu terapkan tadi, dan bagaimana gambaran dirimu sebagai pelajar yang bertanggung jawab ke depannya?",
            opts: cleanAndValidateOptions([
                { text: "Nilai keyakinan kelas apa yang belum kamu terapkan tadi, dan bagaimana gambaran dirimu sebagai pelajar yang bertanggung jawab ke depannya?", score: 1 },
                { text: "Berapa harga alat peraga yang kamu rusak dan kapan orang tuamu bisa menggantinya ke sekolah?", score: 0 },
                { text: "Apakah kamu tidak merasa malu kepada teman-teman sekelas atas perbuatan cerobohmu itu?", score: 0 },
                { text: "Mengapa kamu selalu saja membuat masalah setiap kali jadwal praktikum di laboratorium?", score: 0 },
                { text: "Apakah kamu siap menerima skorsing tiga hari jika perbuatan ini terulang kembali?", score: 0 }
            ]),
            exp: "Pada tahap ketiga <strong>Segitiga Restitusi</strong> (<em>Menanyakan Keyakinan</em>), siswa dihubungkan kembali dengan nilai-nilai kebajikan yang telah diyakini bersama dan diajak membayangkan identitas positif yang ingin mereka bangun.",
            cat: "Pedagogik SMA - Pengelolaan Kelas"
        },
        {
            type: "BINARY",
            q: "<strong>PENGELOLAAN KELAS (KOUNIN - STIMULUS BOUNDEDNESS):</strong><br>Saat sedang membimbing siswa kelas XI SMA membuktikan identitas trigonometri di papan tulis, Pak Yoga melihat sehelai daun kering tertiup angin masuk melalui jendela kelas. Ia langsung menghentikan penjelasannya, berjalan ke jendela, memungut daun tersebut, lalu berbicara panjang lebar tentang kebersihan taman sekolah. Fenomena dalam teori Kounin ini disebut...",
            ans: "Stimulus-boundedness (perhatian guru mudah terikat/teralihkan oleh stimulus kecil yang tidak relevan)",
            opts: cleanAndValidateOptions([
                { text: "Stimulus-boundedness (perhatian guru mudah terikat/teralihkan oleh stimulus kecil yang tidak relevan)", score: 1 },
                { text: "Withitness (kepekaan guru terhadap gangguan lingkungan yang mengancam keselamatan siswa)", score: 0 },
                { text: "Momentum (upaya menjaga tempo pembelajaran matematika agar siswa tidak tegang)", score: 0 },
                { text: "Accountability (memastikan setiap siswa mencatat pembuktian rumus dengan rapi)", score: 0 },
                { text: "Truncation (mengakhiri pembuktian rumus secara mendadak karena bel istirahat berbunyi)", score: 0 }
            ]),
            exp: "<strong>Stimulus-boundedness</strong> adalah kondisi di mana guru mudah teralihkan fokusnya oleh kejadian sepele atau gangguan kecil di sekitar kelas sehingga memutus alur pembelajaran utama.",
            cat: "Pedagogik SMA - Pengelolaan Kelas"
        },
        {
            type: "BINARY",
            q: "<strong>DISIPLIN POSITIF (MOTIVASI INTRINSIK VS EKSTRINSIK):</strong><br>Guru PPKn kelas X ingin menumbuhkan disiplin positif terkait ketepatan waktu pengumpulan esai analisis kebijakan publik. Berdasarkan perspektif teori motivasi Diane Gossen, pernyataan guru yang paling efektif membangun <strong>motivasi intrinsik</strong> siswa adalah...",
            ans: "Mengumpulkan karya tepat waktu menunjukkan integritas dan penghargaanmu terhadap komitmen belajar diri sendiri.",
            opts: cleanAndValidateOptions([
                { text: "Mengumpulkan karya tepat waktu menunjukkan integritas dan penghargaanmu terhadap komitmen belajar diri sendiri.", score: 1 },
                { text: "Siapa yang mengumpulkan esai paling awal akan mendapatkan tambahan nilai lima poin di rapor.", score: 0 },
                { text: "Jika terlambat satu menit saja, nama kalian akan dicatat dalam buku hitam pelanggaran kelas.", score: 0 },
                { text: "Kumpulkan tugas tepat waktu agar ibu tidak kecewa dan tetap bangga menjadi wali kelas kalian.", score: 0 },
                { text: "Siswa yang tepat waktu akan dibebaskan dari tugas merangkum bab berikutnya minggu depan.", score: 0 }
            ]),
            exp: "Motivasi intrinsik tertinggi muncul ketika individu bertindak untuk menjadi orang yang mereka inginkan dan menghargai diri sendiri berdasarkan nilai-nilai kebajikan, bukan karena takut hukuman atau mengharapkan imbalan.",
            cat: "Pedagogik SMA - Pengelolaan Kelas"
        },
        {
            type: "BINARY",
            q: "<strong>PENELITIAN TINDAKAN KELAS (IDENTIFIKASI MASALAH):</strong><br>Dalam pembelajaran Kimia kelas XI SMA, Bu Lilis menemukan bahwa \\( 72\\% \\) siswa kesulitan memvisualisasikan bentuk geometri molekul menggunakan teori VSEPR sehingga rata-rata nilai formatif hanya mencapai \\( 58,4 \\). Refleksi awal menunjukkan pembelajaran selama ini hanya menggunakan gambar dua dimensi di papan tulis. Rumusan masalah Penelitian Tindakan Kelas (PTK) yang paling tepat adalah...",
            ans: "Bagaimana penerapan media simulasi molekul 3D interaktif dapat meningkatkan pemahaman konsep geometri molekul siswa kelas XI SMA?",
            opts: cleanAndValidateOptions([
                { text: "Bagaimana penerapan media simulasi molekul 3D interaktif dapat meningkatkan pemahaman konsep geometri molekul siswa kelas XI SMA?", score: 1 },
                { text: "Apakah terdapat perbedaan hasil belajar yang signifikan antara kelas yang menggunakan simulasi 3D dan kelas konvensional?", score: 0 },
                { text: "Seberapa besar pengaruh kecerdasan spasial terhadap nilai ujian akhir semester Kimia siswa kelas XI SMA?", score: 0 },
                { text: "Mengapa siswa kelas XI SMA memiliki motivasi rendah dalam mempelajari materi ikatan kimia dan geometri molekul?", score: 0 },
                { text: "Bagaimana hubungan antara ketersediaan alat peraga laboratorium dengan minat belajar Kimia di SMA?", score: 0 }
            ]),
            exp: "Rumusan masalah PTK bersifat <strong>tindakan reflektif untuk perbaikan proses pembelajaran</strong> di kelas sendiri (menggunakan kata tanya <em>Bagaimana penerapan [tindakan] dapat meningkatkan [masalah]...</em>), bukan membandingkan dua kelompok (eksperimen) atau mencari korelasi.",
            cat: "Pedagogik SMA - PTK & Refleksi"
        },
        {
            type: "BINARY",
            q: "<strong>PENELITIAN TINDAKAN KELAS (SIKLUS & REFLEKSI):</strong><br>Perhatikan bagan alur spiral Penelitian Tindakan Kelas (model Kemmis & McTaggart) berikut:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='115' viewBox='0 0 330 115' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='15' width='90' height='36' rx='6' fill='#4F46E5'/><text x='55' y='37' fill='#FFFFFF' font-size='9.5' font-weight='bold' text-anchor='middle'>Perencanaan (P1)</text><path d='M 103 33 L 122 33' stroke='#1E293B' stroke-width='2'/><rect x='125' y='15' width='90' height='36' rx='6' fill='#059669'/><text x='170' y='37' fill='#FFFFFF' font-size='9.5' font-weight='bold' text-anchor='middle'>Tindakan &amp; Obs.</text><path d='M 218 33 L 237 33' stroke='#1E293B' stroke-width='2'/><rect x='240' y='15' width='80' height='36' rx='6' fill='#D97706'/><text x='280' y='37' fill='#FFFFFF' font-size='9.5' font-weight='bold' text-anchor='middle'>Refleksi (R1)</text><path d='M 280 54 L 280 82 L 155 82' stroke='#DC2626' stroke-width='2' stroke-dasharray='4' fill='none'/><rect x='45' y='65' width='110' height='36' rx='6' fill='#7C3AED'/><text x='100' y='87' fill='#FFFFFF' font-size='9.5' font-weight='bold' text-anchor='middle'>Revisi Rencana (P2)</text></svg></div>Pada tahap <strong>Refleksi (R1)</strong> siklus I dalam PTK, ditemukan bahwa ketuntasan klasikal baru mencapai \\( 68\\% \\) dari target indikator keberhasilan \\( 85\\% \\) karena pembagian kelompok diskusi belum heterogen. Keputusan metodologis yang wajib dilakukan peneliti adalah...",
            ans: "Melanjutkan ke Siklus II dengan merevisi rencana tindakan (P2), yakni menyusun ulang kelompok secara heterogen berdasarkan kemampuan akademik awal",
            opts: cleanAndValidateOptions([
                { text: "Melanjutkan ke Siklus II dengan merevisi rencana tindakan (P2), yakni menyusun ulang kelompok secara heterogen berdasarkan kemampuan akademik awal", score: 1 },
                { text: "Menghentikan penelitian pada Siklus I dan menyimpulkan bahwa model pembelajaran yang digunakan gagal total", score: 0 },
                { text: "Mengulang kembali Siklus I dengan langkah pembelajaran yang sama persis tanpa mengubah komposisi kelompok", score: 0 },
                { text: "Menurunkan standar indikator keberhasilan penelitian menjadi \\( 65\\% \\) agar penelitian dinyatakan tuntas pada Siklus I", score: 0 },
                { text: "Mengganti seluruh subjek penelitian ke kelas paralel lain yang memiliki kemampuan akademik lebih tinggi", score: 0 }
            ]),
            exp: "Dalam PTK, apabila indikator keberhasilan belum tercapai pada Siklus I, peneliti harus melakukan analisis kelemahan pada tahap <strong>Refleksi</strong> untuk merancang perbaikan (<em>Revised Plan</em>) pada <strong>Siklus II</strong>.",
            cat: "Pedagogik SMA - PTK & Refleksi"
        },
        {
            type: "BINARY",
            q: "<strong>PENELITIAN TINDAKAN KELAS (KOLABORATIF & OBSERVER):</strong><br>Pak Ardi melakukan PTK untuk meningkatkan keterampilan berpikir kritis siswa kelas XII pada mata pelajaran Sejarah melalui model <em>Problem-Based Learning</em>. Agar data proses pembelajaran memiliki objektivitas tinggi dan terhindar dari bias subjektivitas peneliti tunggal, langkah terbaik yang harus dilakukan Pak Ardi adalah...",
            ans: "Melibatkan guru sejawat (kolaborator) sebagai observer yang mencatat aktivitas guru dan siswa menggunakan lembar observasi terstruktur",
            opts: cleanAndValidateOptions([
                { text: "Melibatkan guru sejawat (kolaborator) sebagai observer yang mencatat aktivitas guru dan siswa menggunakan lembar observasi terstruktur", score: 1 },
                { text: "Mengisi sendiri seluruh lembar observasi aktivitas siswa setelah jam pulang sekolah berdasarkan ingatan", score: 0 },
                { text: "Meminta kepala sekolah memberikan nilai akhir siswa tanpa melibatkan instrumen catatan lapangan", score: 0 },
                { text: "Hanya menggunakan nilai tes pilihan ganda akhir siklus sebagai satu-satunya sumber data penelitian", score: 0 },
                { text: "Menyerahkan sepenuhnya pelaksanaan mengajar kepada guru pengganti sementara Pak Ardi duduk di belakang", score: 0 }
            ]),
            exp: "PTK bersifat <strong>kolaboratif</strong>. Guru peneliti bertindak sebagai pelaksana tindakan, sementara rekan sejawat berperan sebagai pengamat (<em>observer</em>) untuk menjamin validitas dan reliabilitas data proses di kelas.",
            cat: "Pedagogik SMA - PTK & Refleksi"
        },
        {
            type: "BINARY",
            q: "<strong>PENELITIAN TINDAKAN KELAS (TRIANGULASI DATA):</strong><br>Dalam menyusun laporan hasil PTK mengenai peningkatan kemampuan literasi sains siswa kelas X SMA, Bu Nita mengumpulkan data melalui tes uraian literasi sains, lembar observasi keterlaksanaan sintaks inkuiri, dan wawancara mendalam dengan perwakilan siswa. Teknik pengujian keabsahan data yang diterapkan Bu Nita tersebut adalah...",
            ans: "Triangulasi teknik (memeriksa konsistensi data menggunakan berbagai metode pengumpulan data berbeda)",
            opts: cleanAndValidateOptions([
                { text: "Triangulasi teknik (memeriksa konsistensi data menggunakan berbagai metode pengumpulan data berbeda)", score: 1 },
                { text: "Triangulasi waktu (mengambil data yang sama pada pagi, siang, dan sore hari)", score: 0 },
                { text: "Uji normalitas Kolmogorov-Smirnov untuk melihat sebaran skor kelompok kontrol dan eksperimen", score: 0 },
                { text: "Uji homogenitas varians Levene antar kelas paralel di tingkat satuan pendidikan", score: 0 },
                { text: "Analisis regresi linear berganda untuk memprediksi skor ujian nasional siswa", score: 0 }
            ]),
            exp: "<strong>Triangulasi teknik</strong> dilakukan dengan mengecek kebenaran data kepada sumber yang sama menggunakan teknik pengumpulan data yang berbeda (tes, observasi, dan wawancara) untuk memastikan temuan PTK kredibel.",
            cat: "Pedagogik SMA - PTK & Refleksi"
        },
        {
            type: "BINARY",
            q: "<strong>PENELITIAN TINDAKAN KELAS (HIPOTESIS TINDAKAN):</strong><br>Sebuah PTK dirancang untuk mengatasi rendahnya kemampuan pemecahan masalah matematis siswa kelas XI SMA pada materi Program Linear melalui penerapan strategi <em>Scaffolding</em> berbantuan GeoGebra. Rumusan <strong>hipotesis tindakan</strong> yang paling tepat untuk rancangan PTK tersebut adalah...",
            ans: "Penerapan strategi scaffolding berbantuan GeoGebra dapat meningkatkan kemampuan pemecahan masalah matematis siswa kelas XI SMA pada materi Program Linear.",
            opts: cleanAndValidateOptions([
                { text: "Penerapan strategi scaffolding berbantuan GeoGebra dapat meningkatkan kemampuan pemecahan masalah matematis siswa kelas XI SMA pada materi Program Linear.", score: 1 },
                { text: "Terdapat korelasi positif yang signifikan antara penguasaan aplikasi GeoGebra dengan nilai rapor matematika siswa.", score: 0 },
                { text: "Kemampuan pemecahan masalah kelas eksperimen lebih tinggi daripada kelas kontrol pada taraf signifikansi \\( \\alpha = 0,05 \\).", score: 0 },
                { text: "Strategi scaffolding berbantuan GeoGebra tidak berpengaruh terhadap motivasi belajar siswa kelas XI SMA.", score: 0 },
                { text: "Semakin sering siswa menggunakan GeoGebra maka semakin tinggi tingkat kecemasan matematis siswa.", score: 0 }
            ]),
            exp: "<strong>Hipotesis tindakan</strong> dalam PTK menyatakan dugaan bahwa tindakan yang dirancang akan membawa perbaikan atau peningkatan terhadap masalah pembelajaran yang dihadapi di kelas.",
            cat: "Pedagogik SMA - PTK & Refleksi"
        },
        {
            type: "BINARY",
            q: "<strong>PENELITIAN TINDAKAN KELAS (ETIKA & PRINSIP PTK):</strong><br>Seorang guru Sosiologi SMA ingin melaksanakan PTK pada semester genap. Agar pelaksanaan PTK memenuhi prinsip metodologis dan etika profesi guru yang benar, pernyataan berikut yang paling tepat adalah...",
            ans: "Pelaksanaan PTK tidak boleh mengganggu jadwal kurikulum reguler dan tetap mengutamakan hak belajar seluruh siswa di kelas",
            opts: cleanAndValidateOptions([
                { text: "Pelaksanaan PTK tidak boleh mengganggu jadwal kurikulum reguler dan tetap mengutamakan hak belajar seluruh siswa di kelas", score: 1 },
                { text: "Guru dapat mengurangi jam pelajaran mata pelajaran lain untuk mempercepat selesainya siklus PTK", score: 0 },
                { text: "Siswa yang nilainya rendah dikeluarkan sementara dari kelas agar data peningkatan siklus terlihat optimal", score: 0 },
                { text: "PTK baru dapat dinyatakan berhasil apabila jumlah siklus yang dilaksanakan minimal sebanyak empat siklus", score: 0 },
                { text: "Instrumen evaluasi pada Siklus II harus dibuat jauh lebih mudah daripada Siklus I agar nilai siswa naik", score: 0 }
            ]),
            exp: "Salah satu prinsip utama PTK adalah <strong>tidak mengganggu komitmen guru sebagai pengajar</strong>; penelitian berjalan menyatu dalam proses pembelajaran normal tanpa mengorbankan hak siswa maupun menurunkan standar soal.",
            cat: "Pedagogik SMA - PTK & Refleksi"
        },
        {
            type: "BINARY",
            q: "<strong>ASESMEN FORMATIF VS SUMATIF (ASSESSMENT AS LEARNING):</strong><br>Dalam pembelajaran Bahasa Indonesia kelas XI pada materi penulisan karya ilmiah, Bu Mega meminta siswa saling menukar draf makalah mereka dan melakukan penilaian sejawat (<em>peer assessment</em>) menggunakan rubrik kriteria yang telah dibahas bersama sebelum draf direvisi. Praktik asesmen yang dilakukan Bu Mega merupakan wujud dari...",
            ans: "Assessment as Learning (asesmen sebagai proses refleksi dan metakognisi belajar siswa)",
            opts: cleanAndValidateOptions([
                { text: "Assessment as Learning (asesmen sebagai proses refleksi dan metakognisi belajar siswa)", score: 1 },
                { text: "Assessment of Learning (asesmen sumatif di akhir semester untuk penentuan nilai rapor)", score: 0 },
                { text: "Asesmen diagnostik kognitif awal sebelum memasuki materi prasyarat", score: 0 },
                { text: "Evaluasi program sekolah untuk pemetaan akreditasi satuan pendidikan", score: 0 },
                { text: "Penilaian acuan norma untuk menentukan peringkat juara umum paralel kelas XI", score: 0 }
            ]),
            exp: "<strong>Assessment as Learning</strong> melibatkan siswa secara aktif dalam kegiatan penilaian (seperti penilaian diri dan penilaian antarteman) sehingga siswa belajar memantau dan merefleksikan kualitas karyanya sendiri.",
            cat: "Pedagogik SMA - Asesmen & Evaluasi"
        },
        {
            type: "BINARY",
            q: "<strong>ANALISIS BUTIR SOAL (TINGKAT KESUKARAN - P):</strong><br>Dari \\( 40 \\) siswa kelas XII SMA yang mengikuti tes diagnostik Fisika, tercatat sebanyak \\( 34 \\) siswa menjawab benar pada butir soal nomor 12. Berdasarkan rumus indeks tingkat kesukaran \\( P = \\frac{B}{J_S} \\), nilai indeks \\( P \\) dan interpretasi kualitas butir soal nomor 12 tersebut adalah...",
            ans: "\\( P = 0,85 \\), termasuk kategori soal mudah dan sebaiknya direvisi atau digunakan hanya untuk soal pembuka/dasar",
            opts: cleanAndValidateOptions([
                { text: "\\( P = 0,85 \\), termasuk kategori soal mudah dan sebaiknya direvisi atau digunakan hanya untuk soal pembuka/dasar", score: 1 },
                { text: "\\( P = 0,15 \\), termasuk kategori soal terlalu sukar dan harus langsung dibuang dari bank soal", score: 0 },
                { text: "\\( P = 0,85 \\), termasuk kategori soal sedang yang sangat ideal untuk mengukur kemampuan HOTS", score: 0 },
                { text: "\\( P = 0,34 \\), termasuk kategori soal sukar karena kurang dari setengah peserta yang menjawab benar", score: 0 },
                { text: "\\( P = 0,85 \\), menunjukkan daya pembeda soal sangat tinggi antara kelompok atas dan kelompok bawah", score: 0 }
            ]),
            exp: "Indeks tingkat kesukaran dihitung dengan \\( P = \\frac{34}{40} = 0,85 \\). Rentang kriteria umum: \\( P > 0,70 \\) dikategorikan <strong>mudah</strong>, \\( 0,30 \\le P \\le 0,70 \\) kategori <strong>sedang</strong>, dan \\( P < 0,30 \\) kategori <strong>sukar</strong>.",
            cat: "Pedagogik SMA - Asesmen & Evaluasi"
        },
        {
            type: "BINARY",
            q: "<strong>ANALISIS BUTIR SOAL (DAYA PEMBEDA - D):</strong><br>Hasil analisis butir soal pilihan ganda Ekonomi kelas XI dengan jumlah peserta \\( 36 \\) siswa dibagi menjadi kelompok atas (\\( J_A = 18 \\)) dan kelompok bawah (\\( J_B = 18 \\)). Pada butir soal nomor 7, terdapat \\( 15 \\) siswa kelompok atas menjawab benar (\\( B_A = 15 \\)) dan \\( 6 \\) siswa kelompok bawah menjawab benar (\\( B_B = 6 \\)). Nilai indeks daya pembeda \\( D = \\frac{B_A}{J_A} - \\frac{B_B}{J_B} \\) dan klasifikasinya adalah...",
            ans: "\\( D = 0,50 \\) (klasifikasi daya pembeda baik, butir soal layak diterima dan disimpan dalam bank soal)",
            opts: cleanAndValidateOptions([
                { text: "\\( D = 0,50 \\) (klasifikasi daya pembeda baik, butir soal layak diterima dan disimpan dalam bank soal)", score: 1 },
                { text: "\\( D = 0,25 \\) (klasifikasi daya pembeda cukup, butir soal wajib direvisi seluruh pengecohnya)", score: 0 },
                { text: "\\( D = 0,83 \\) (klasifikasi daya pembeda sangat baik karena hampir seluruh kelompok atas benar)", score: 0 },
                { text: "\\( D = -0,50 \\) (klasifikasi daya pembeda negatif, kunci jawaban kemungkinan besar tertukar)", score: 0 },
                { text: "\\( D = 0,58 \\) (klasifikasi indeks tingkat kesukaran sedang sehingga tidak perlu dianalisis lagi)", score: 0 }
            ]),
            exp: "Perhitungan daya pembeda: \\( D = \\frac{15}{18} - \\frac{6}{18} = \\frac{9}{18} = 0,50 \\). Nilai \\( 0,40 \\le D \\le 0,70 \\) termasuk kriteria <strong>daya pembeda baik</strong> (mampu membedakan siswa yang menguasai materi dan yang belum).",
            cat: "Pedagogik SMA - Asesmen & Evaluasi"
        },
        {
            type: "BINARY",
            q: "<strong>ANALISIS BUTIR SOAL (DAYA PEMBEDA NEGATIF):</strong><br>Saat menganalisis hasil ulangan harian Matematika Wajib kelas X, Pak Toni menemukan bahwa butir soal nomor 19 memiliki indeks daya pembeda \\( D = -0,22 \\), di mana lebih banyak siswa kelompok bawah yang menjawab benar dibandingkan siswa kelompok atas. Langkah evaluasi yang paling tepat dilakukan Pak Toni terhadap butir soal nomor 19 adalah...",
            ans: "Memeriksa kembali kebenaran kunci jawaban dan kejelasan redaksi pokok soal karena berpotensi menimbulkan ambiguitas bagi siswa berkemampuan tinggi",
            opts: cleanAndValidateOptions([
                { text: "Memeriksa kembali kebenaran kunci jawaban dan kejelasan redaksi pokok soal karena berpotensi menimbulkan ambiguitas bagi siswa berkemampuan tinggi", score: 1 },
                { text: "Mempertahankan soal tersebut karena berhasil membantu siswa kelompok bawah mendapatkan nilai tinggi", score: 0 },
                { text: "Menjadikan soal tersebut sebagai soal utama ujian akhir semester karena tingkat kesukarannya tinggi", score: 0 },
                { text: "Menghapus seluruh pengecoh dan mengubah soal tersebut menjadi tipe benar-salah tanpa telaah", score: 0 },
                { text: "Memberikan skor ganda bagi siswa kelompok atas yang menjawab salah pada nomor tersebut", score: 0 }
            ]),
            exp: "<strong>Daya pembeda negatif</strong> (\\( D < 0 \\)) merupakan tanda bahaya dalam evaluasi tes, biasanya disebabkan oleh kunci jawaban yang keliru atau kalimat soal yang ambigu sehingga siswa cerdas justru terjebak pengecoh.",
            cat: "Pedagogik SMA - Asesmen & Evaluasi"
        },
        {
            type: "BINARY",
            q: "<strong>ANALISIS PENGECOH (DISTRACTOR EFFECTIVENESS):</strong><br>Perhatikan tabel distribusi jawaban siswa pada butir soal pilihan ganda nomor 5 yang diikuti oleh \\( 100 \\) siswa kelas XI SMA (Kunci Jawaban: <strong>C</strong>):<div style='margin: 12px 0; text-align: center;'><svg width='330' height='115' viewBox='0 0 330 115' xmlns='http://www.w3.org/2000/svg'><rect x='15' y='10' width='300' height='25' fill='#1E293B'/><text x='45' y='26' fill='#FFFFFF' font-size='9.5' font-weight='bold' text-anchor='middle'>Opsi A</text><text x='105' y='26' fill='#FFFFFF' font-size='9.5' font-weight='bold' text-anchor='middle'>Opsi B</text><text x='165' y='26' fill='#FDE047' font-size='9.5' font-weight='bold' text-anchor='middle'>Opsi C*</text><text x='225' y='26' fill='#FFFFFF' font-size='9.5' font-weight='bold' text-anchor='middle'>Opsi D</text><text x='285' y='26' fill='#FFFFFF' font-size='9.5' font-weight='bold' text-anchor='middle'>Opsi E</text><rect x='15' y='35' width='300' height='32' fill='#F8FAFC' stroke='#CBD5E1'/><text x='45' y='55' fill='#0F172A' font-size='10' font-weight='bold' text-anchor='middle'>12 siswa</text><text x='105' y='55' fill='#0F172A' font-size='10' font-weight='bold' text-anchor='middle'>14 siswa</text><text x='165' y='55' fill='#059669' font-size='10' font-weight='bold' text-anchor='middle'>58 siswa</text><text x='225' y='55' fill='#DC2626' font-size='10' font-weight='bold' text-anchor='middle'>1 siswa</text><text x='285' y='55' fill='#0F172A' font-size='10' font-weight='bold' text-anchor='middle'>15 siswa</text><text x='165' y='88' fill='#475569' font-size='9' text-anchor='middle'>Keterangan: * merupakan kunci jawaban (N = 100 peserta)</text></svg></div>Berdasarkan kriteria efektivitas pengecoh (minimal dipilih oleh \\( 5\\% \\) peserta tes), kesimpulan analisis butir soal yang paling tepat adalah...",
            ans: "Pengecoh A, B, dan E berfungsi efektif, sedangkan pengecoh D tidak berfungsi sehingga opsi D perlu direvisi",
            opts: cleanAndValidateOptions([
                { text: "Pengecoh A, B, dan E berfungsi efektif, sedangkan pengecoh D tidak berfungsi sehingga opsi D perlu direvisi", score: 1 },
                { text: "Seluruh pengecoh telah berfungsi dengan sangat baik sehingga soal langsung siap digunakan tanpa revisi", score: 0 },
                { text: "Butir soal harus dibuang total karena kunci jawaban C dipilih lebih dari setengah peserta tes", score: 0 },
                { text: "Pengecoh E harus diganti karena jumlah pemilihnya melebihi pemilih pada opsi A dan B", score: 0 },
                { text: "Kunci jawaban C terlalu sukar dipahami sehingga sebagian besar siswa memilih pengecoh", score: 0 }
            ]),
            exp: "Suatu pengecoh (<em>distractor</em>) dikatakan berfungsi efektif jika dipilih oleh minimal \\( 5\\% \\) dari seluruh peserta tes (\\( 5\\% \\times 100 = 5 \\) siswa). Opsi D hanya dipilih \\( 1 \\) siswa (\\( 1\\% \\)), sehingga opsi D tidak efektif dan harus direvisi.",
            cat: "Pedagogik SMA - Asesmen & Evaluasi"
        },
        {
            type: "BINARY",
            q: "<strong>VALIDITAS ISI (CONTENT VALIDITY):</strong><br>Sebelum menyelenggarakan Asesmen Sumatif Akhir Semester (ASAS) mata pelajaran Sejarah kelas XI, Musyawarah Guru Mata Pelajaran (MGMP) melakukan penelaahan soal dengan mencocokkan kesesuaian setiap butir soal terhadap Capaian Pembelajaran (CP), tujuan pembelajaran, indikator soal pada kisi-kisi, serta kebenaran konsep keilmuan. Jenis validitas yang sedang diuji oleh tim MGMP tersebut adalah...",
            ans: "Validitas isi (Content Validity)",
            opts: cleanAndValidateOptions([
                { text: "Validitas isi (Content Validity)", score: 1 },
                { text: "Validitas prediktif (Predictive Validity)", score: 0 },
                { text: "Validitas konkuren (Concurrent Validity)", score: 0 },
                { text: "Validitas konstruk psikometrik berbasis analisis faktor", score: 0 },
                { text: "Reliabilitas konsistensi internal antar butir soal", score: 0 }
            ]),
            exp: "<strong>Validitas isi</strong> (<em>Content Validity</em>) mengukur sejauh mana butir-butir dalam suatu instrumen tes mewakili keseluruhan materi atau domain kompetensi yang tercantum dalam kurikulum dan kisi-kisi.",
            cat: "Pedagogik SMA - Asesmen & Evaluasi"
        },
        {
            type: "BINARY",
            q: "<strong>RELIABILITAS INSTRUMEN TES:</strong><br>Bu Santi menguji coba instrumen tes uraian kemampuan berpikir kritis Biologi yang terdiri atas \\( 10 \\) butir soal berskor politomus (rentang skor \\( 0 \\) sampai \\( 4 \\) per butir) pada siswa kelas XI SMA. Untuk menghitung koefisien reliabilitas konsistensi internal instrumen tes uraian tersebut, formula statistika yang paling tepat digunakan Bu Santi adalah...",
            ans: "Alpha Cronbach (\\( \\alpha \\))",
            opts: cleanAndValidateOptions([
                { text: "Alpha Cronbach (\\( \\alpha \\))", score: 1 },
                { text: "Kuder-Richardson 20 (\\( KR_{20} \\))", score: 0 },
                { text: "Kuder-Richardson 21 (\\( KR_{21} \\))", score: 0 },
                { text: "Indeks kesukaran dikotomi \\( P = B / J_S \\)", score: 0 },
                { text: "Uji korelasi Rank Spearman antar dua peringkat kelas", score: 0 }
            ]),
            exp: "Formula <strong>Alpha Cronbach</strong> (\\( \\alpha = \\frac{k}{k-1} \\left(1 - \\frac{\\sum \\sigma_i^2}{\\sigma_t^2}\\right) \\)) digunakan untuk menguji reliabilitas instrumen dengan skor politomus (seperti tes uraian dengan rubrik penskoran bertingkat atau skala sikap), sedangkan \\( KR_{20} \\) dan \\( KR_{21} \\) khusus untuk skor dikotomi (\\( 0 \\) dan \\( 1 \\)).",
            cat: "Pedagogik SMA - Asesmen & Evaluasi"
        },
        {
            type: "BINARY",
            q: "<strong>HUBUNGAN VALIDITAS DAN RELIABILITAS:</strong><br>Perhatikan diagram ilustrasi sasaran tembak mengenai konsep validitas dan reliabilitas pengukuran berikut:<div style='margin: 12px 0; text-align: center;'><svg width='260' height='120' viewBox='0 0 260 120' xmlns='http://www.w3.org/2000/svg'><circle cx='130' cy='60' r='50' fill='#EEF2FF' stroke='#4F46E5' stroke-width='2'/><circle cx='130' cy='60' r='34' fill='#E0E7FF' stroke='#4F46E5' stroke-width='1.5'/><circle cx='130' cy='60' r='16' fill='#C7D2FE' stroke='#4F46E5' stroke-width='1.5'/><circle cx='130' cy='60' r='4' fill='#1E1B4B'/><circle cx='162' cy='38' r='3.5' fill='#DC2626'/><circle cx='168' cy='43' r='3.5' fill='#DC2626'/><circle cx='159' cy='45' r='3.5' fill='#DC2626'/><circle cx='165' cy='35' r='3.5' fill='#DC2626'/><circle cx='164' cy='41' r='3.5' fill='#DC2626'/></svg></div>Jika titik pusat lingkaran melambangkan tujuan ukur yang sebenarnya dan titik-titik merah melambangkan hasil pengukuran berulang suatu tes, interpretasi yang paling tepat terhadap kualitas tes tersebut adalah...",
            ans: "Tes memiliki reliabilitas tinggi (konsisten), namun validitasnya rendah (tidak tepat sasaran ukur)",
            opts: cleanAndValidateOptions([
                { text: "Tes memiliki reliabilitas tinggi (konsisten), namun validitasnya rendah (tidak tepat sasaran ukur)", score: 1 },
                { text: "Tes memiliki validitas tinggi dan reliabilitas tinggi karena titik pengukuran mengelompok rapat", score: 0 },
                { text: "Tes memiliki validitas tinggi, namun reliabilitasnya rendah karena meleset dari titik pusat", score: 0 },
                { text: "Tes tidak valid dan tidak reliabel karena titik pengukuran tersebar merata di seluruh lingkaran", score: 0 },
                { text: "Tes tidak memerlukan revisi karena konsistensi skor selalu menjamin ketepatan pengukuran", score: 0 }
            ]),
            exp: "Titik-titik yang mengelompok rapat menunjukkan hasil pengukuran yang konsisten dari waktu ke waktu (<strong>reliabilitas tinggi</strong>), tetapi karena jauh dari pusat sasaran berarti tes tersebut mengukur hal yang meleset dari tujuan ukur (<strong>validitas rendah</strong>).",
            cat: "Pedagogik SMA - Asesmen & Evaluasi"
        },
        {
            type: "BINARY",
            q: "<strong>VALIDITAS BUTIR SOAL (KORELASI POINT BISERIAL):</strong><br>Seorang guru Fisika SMA melakukan uji validitas empiris terhadap \\( 25 \\) butir soal pilihan ganda (skor \\( 1 \\) jika benar, \\( 0 \\) jika salah) yang diujikan kepada \\( 32 \\) siswa (\\( r_{\\text{tabel}} = 0,349 \\) pada \\( \\alpha = 0,05 \\)). Hasil perhitungan koefisien korelasi <em>Point Biserial</em> (\\( r_{pbi} \\)) pada butir soal nomor 14 diperoleh sebesar \\( 0,215 \\). Keputusan yang tepat mengenai butir soal nomor 14 adalah...",
            ans: "Butir soal nomor 14 dinyatakan tidak valid secara empiris (\\( r_{pbi} < r_{\\text{tabel}} \\)) sehingga perlu direvisi atau digugurkan",
            opts: cleanAndValidateOptions([
                { text: "Butir soal nomor 14 dinyatakan tidak valid secara empiris (\\( r_{pbi} < r_{\\text{tabel}} \\)) sehingga perlu direvisi atau digugurkan", score: 1 },
                { text: "Butir soal nomor 14 dinyatakan valid karena nilai koefisien korelasinya bertanda positif", score: 0 },
                { text: "Butir soal nomor 14 memiliki reliabilitas sangat tinggi sehingga dapat menggantikan butir lain", score: 0 },
                { text: "Butir soal nomor 14 wajib digunakan karena tidak ada butir soal pilihan ganda yang bisa gugur", score: 0 },
                { text: "Nilai \\( r_{pbi} = 0,215 \\) menunjukkan bahwa soal tersebut terlalu mudah bagi seluruh peserta tes", score: 0 }
            ]),
            exp: "Dalam uji validitas item secara empiris, suatu butir soal dinyatakan valid apabila koefisien korelasi hitung lebih besar daripada nilai kritis tabel (\\( r_{\\text{hitung}} > r_{\\text{tabel}} \\)). Karena \\( 0,215 < 0,349 \\), butir soal nomor 14 tidak valid.",
            cat: "Pedagogik SMA - Asesmen & Evaluasi"
        },
        {
            type: "BINARY",
            q: "<strong>KAIDAH PENULISAN SOAL HOTS:</strong><br>Bu Rina menyusun soal pilihan ganda Sosiologi kelas XII tentang ketimpangan sosial. Agar butir soal tersebut benar-benar mengukur kemampuan berpikir tingkat tinggi (<em>Higher Order Thinking Skills</em> / HOTS) level C4 (Menganalisis) atau C5 (Mengevaluasi), struktur stimulus dan pertanyaan yang paling tepat dirancang oleh Bu Rina adalah...",
            ans: "Menyajikan infografis data rasio Gini dan kasus urbanisasi suatu wilayah, lalu meminta siswa mengevaluasi kebijakan intervensi sosial yang paling tepat",
            opts: cleanAndValidateOptions([
                { text: "Menyajikan infografis data rasio Gini dan kasus urbanisasi suatu wilayah, lalu meminta siswa mengevaluasi kebijakan intervensi sosial yang paling tepat", score: 1 },
                { text: "Menanyakan definisi ketimpangan sosial menurut salah satu tokoh sosiologi klasik secara verbatim", score: 0 },
                { text: "Meminta siswa menyebutkan lima faktor penyebab ketimpangan sosial yang tercantum pada buku paket", score: 0 },
                { text: "Menyajikan tabel angka kemiskinan lalu meminta siswa membaca ulang angka tertinggi pada tahun tertentu", score: 0 },
                { text: "Menggunakan kalimat negatif ganda pada pokok soal agar siswa lebih teliti dalam membaca pilihan jawaban", score: 0 }
            ]),
            exp: "Soal <strong>HOTS</strong> dicirikan oleh penggunaan stimulus kontekstual dan baru (kasus, grafik, data) yang menuntut siswa mentransfer konsep untuk menganalisis, mengevaluasi, atau mencipta, bukan sekadar mengingat fakta (C1) atau memahami teks (C2).",
            cat: "Pedagogik SMA - Asesmen & Evaluasi"
        },
        {
            type: "BINARY",
            q: "<strong>KAIDAH KONSTRUKSI PILIHAN GANDA:</strong><br>Perhatikan draf soal pilihan ganda Geografi kelas X berikut:<br><em>'Lapisan atmosfer yang berfungsi memantulkan gelombang radio sehingga komunikasi jarak jauh dapat berlangsung adalah lapisan ...<br>A. Troposfer<br>B. Stratosfer<br>C. Mesosfer<br>D. Ionosfer yang mengandung partikel bermuatan listrik dan terletak di bagian termosfer<br>E. Eksosfer'</em><br>Pelanggaran kaidah penulisan soal pilihan ganda dari aspek konstruksi pada draf soal di atas adalah...",
            ans: "Panjang rumusan pilihan jawaban tidak relatif sama sehingga memberikan petunjuk tidak langsung menuju kunci jawaban",
            opts: cleanAndValidateOptions([
                { text: "Panjang rumusan pilihan jawaban tidak relatif sama sehingga memberikan petunjuk tidak langsung menuju kunci jawaban", score: 1 },
                { text: "Pokok soal tidak dirumuskan secara jelas dan tegas sesuai indikator pencapaian kompetensi", score: 0 },
                { text: "Pilihan jawaban tidak disusun secara alfabetis dari huruf A hingga huruf E", score: 0 },
                { text: "Menggunakan ungkapan 'semua jawaban di atas benar' pada pilihan terakhir", score: 0 },
                { text: "Materi yang ditanyakan tidak sesuai dengan jenjang perkembangan kognitif siswa SMA", score: 0 }
            ]),
            exp: "Salah satu kaidah konstruksi soal pilihan ganda adalah <strong>panjang rumusan pilihan jawaban harus relatif sama</strong>. Opsi yang jauh lebih panjang dan rinci cenderung ditebak siswa sebagai kunci jawaban.",
            cat: "Pedagogik SMA - Asesmen & Evaluasi"
        },
        {
            type: "BINARY",
            q: "<strong>PENGOLAHAN HASIL ASESMEN (TINDAK LANJUT REMEDIAL):</strong><br>Setelah melaksanakan asesmen sumatif materi Stoikiometri di kelas X SMA yang diikuti \\( 32 \\) siswa, Pak Dedi memperoleh data bahwa sebanyak \\( 22 \\) siswa (\\( 68,75\\% \\)) belum mencapai Kriteria Ketercapaian Tujuan Pembelajaran (KKTP) pada indikator penentuan pereaksi pembatas. Tindak lanjut pembelajaran remedial yang paling tepat secara pedagogis adalah...",
            ans: "Melaksanakan pembelajaran ulang (reteaching) secara klasikal menggunakan metode dan media yang lebih konkret sebelum memberikan tes ulang",
            opts: cleanAndValidateOptions([
                { text: "Melaksanakan pembelajaran ulang (reteaching) secara klasikal menggunakan metode dan media yang lebih konkret sebelum memberikan tes ulang", score: 1 },
                { text: "Langsung memberikan soal ujian ulang dengan tingkat kesulitan lebih rendah tanpa penjelasan ulang", score: 0 },
                { text: "Memberikan bimbingan individu secara bergantian kepada ke-22 siswa di luar jam sekolah", score: 0 },
                { text: "Menugaskan ke-22 siswa menyalin kunci jawaban soal ujian sebanyak tiga kali sebagai syarat tuntas", score: 0 },
                { text: "Menaikkan skor seluruh siswa secara otomatis menggunakan kurva distribusi normal agar tuntas semua", score: 0 }
            ]),
            exp: "Berdasarkan pedoman pembelajaran remedial, apabila jumlah peserta didik yang belum tuntas melebihi \\( 50\\% \\) populasi kelas (\\( 68,75\\% \\)), tindakan yang paling efektif adalah <strong>pembelajaran ulang secara klasikal</strong> dengan strategi mengajar yang diperbaiki.",
            cat: "Pedagogik SMA - Asesmen & Evaluasi"
        },
        {
            type: "BINARY",
            q: "<strong>ASESMEN OTENTIK & RUBRIK ANALITIK:</strong><br>Dalam proyek debat Bahasa Inggris kelas XII SMA, Bu Clara menilai empat aspek terpisah secara rinci, yaitu: (1) kekuatan argumen berbasis bukti, (2) struktur sanggahan (<em>rebuttal</em>), (3) kelancaran dan ketepatan tata bahasa, serta (4) kerja sama tim, masing-masing dengan deskriptor skor \\( 1 \\) hingga \\( 4 \\). Instrumen penilaian yang digunakan Bu Clara adalah...",
            ans: "Rubrik analitik",
            opts: cleanAndValidateOptions([
                { text: "Rubrik analitik", score: 1 },
                { text: "Rubrik holistik", score: 0 },
                { text: "Daftar cek (Checklist) dikotomis", score: 0 },
                { text: "Catatan anekdot (Anecdotal record)", score: 0 },
                { text: "Tes objektif menjodohkan", score: 0 }
            ]),
            exp: "<strong>Rubrik analitik</strong> memecah kinerja siswa ke dalam beberapa kriteria/dimensi terpisah dan memberikan deskripsi tingkat capaian pada setiap kriteria sehingga menghasilkan umpan balik diagnostik yang spesifik.",
            cat: "Pedagogik SMA - Asesmen & Evaluasi"
        },
        {
            type: "BINARY",
            q: "<strong>REFLEKSI PROFESI GURU (SUPERIVISI KLINIS & LESSON STUDY):</strong><br>Kelompok guru Fisika SMA dalam satu sekolah melaksanakan kegiatan <em>Lesson Study</em>. Pada tahap <em>See</em> (Refleksi pasca-pembelajaran), guru model dan para observer berdiskusi mengevaluasi jalannya pembelajaran. Fokus utama diskusi refleksi yang paling mencerminkan prinsip <em>Lesson Study</em> adalah...",
            ans: "Menganalisis bukti-bukti proses belajar siswa (kapan siswa aktif, bingung, atau berkolaborasi) berdasarkan hasil pengamatan observer untuk perbaikan RPP",
            opts: cleanAndValidateOptions([
                { text: "Menganalisis bukti-bukti proses belajar siswa (kapan siswa aktif, bingung, atau berkolaborasi) berdasarkan hasil pengamatan observer untuk perbaikan RPP", score: 1 },
                { text: "Mengkritik secara tajam gaya bicara, penampilan, dan kekurangan personal guru model di depan rekan sejawat", score: 0 },
                { text: "Membandingkan nilai ujian kelas guru model dengan nilai kelas observer untuk menentukan guru terbaik", score: 0 },
                { text: "Menilai kelengkapan administrasi perangkat ajar guru model untuk keperluan penilaian angka kredit tahunan", score: 0 },
                { text: "Menyimpulkan bahwa siswa yang pasif selama pembelajaran disebabkan oleh rendahnya motivasi bawaan siswa", score: 0 }
            ]),
            exp: "Dalam tahap <em>See</em> pada <strong>Lesson Study</strong>, fokus pengamatan dan refleksi tertuju pada <strong>aktivitas dan respon belajar siswa</strong> (bukan menghakimi pribadi guru model) guna menyempurnakan rancangan pembelajaran bersama.",
            cat: "Pedagogik SMA - PTK & Refleksi"
        },
        {
            type: "BINARY",
            q: "<strong>PENGELOLAAN KELAS (KOUNIN - VALENCE & CHALLENGE AROUSAL):</strong><br>Saat membuka pelajaran Sejarah Peminatan kelas XI mengenai Perang Dingin, Pak Reza menampilkan dua tajuk berita surat kabar tahun 1962 yang saling bertentangan mengenai Krisis Rudal Kuba, lalu menantang siswa bertindak sebagai tim penasihat diplomatik untuk memecahkan kebuntuan tersebut. Strategi Kounin yang diterapkan Pak Reza untuk mencegah kebosanan siswa adalah...",
            ans: "Valence and challenge arousal (membangkitkan antusiasme dan tantangan intelektual yang bermakna)",
            opts: cleanAndValidateOptions([
                { text: "Valence and challenge arousal (membangkitkan antusiasme dan tantangan intelektual yang bermakna)", score: 1 },
                { text: "Flip-flop (mengalihkan perhatian siswa dari buku teks ke artikel koran secara mendadak)", score: 0 },
                { text: "Overdwelling (menjelaskan latar belakang sejarah secara berulang-ulang sebelum diskusi)", score: 0 },
                { text: "Fragmentation (memecah skenario diplomasi menjadi langkah prosedural yang lambat)", score: 0 },
                { text: "Dangling (menggantungkan penyelesaian kasus krisis hingga pertemuan bulan depan)", score: 0 }
            ]),
            exp: "<strong>Valence and challenge arousal</strong> adalah kemampuan guru menunjukkan antusiasme, variasi penyajian, dan tantangan intelektual yang memikat sehingga siswa terlibat secara emosional dan kognitif.",
            cat: "Pedagogik SMA - Pengelolaan Kelas"
        },
        {
            type: "BINARY",
            q: "<strong>DISIPLIN POSITIF (RESTITUSI VS PENGHUKUM):</strong><br>Perhatikan dua respons guru SMA berikut terhadap siswa yang tertidur di kelas saat jam pelajaran terakhir:<br><strong>Guru X:</strong> <em>'Cuci mukamu sekarang, lalu berdiri di sudut kelas sampai jam pelajaran selesai supaya kamu tidak malas!'</em><br><strong>Guru Y:</strong> <em>'Kamu tampak sangat kelelahan hari ini. Apa yang membuatmu kurang tidur semalam, dan apa yang bisa kamu lakukan sekarang agar tetap bisa mengikuti inti materi hari ini?'</em><br>Perbedaan mendasar dampak psikologis dari kedua pendekatan tersebut adalah...",
            ans: "Guru X memicu rasa malu dan perlawanan pasif melalui hukuman eksternal, sedangkan Guru Y membangun kesadaran diri dan tanggung jawab melalui dialog restitutif",
            opts: cleanAndValidateOptions([
                { text: "Guru X memicu rasa malu dan perlawanan pasif melalui hukuman eksternal, sedangkan Guru Y membangun kesadaran diri dan tanggung jawab melalui dialog restitutif", score: 1 },
                { text: "Guru X menerapkan disiplin tegas berbasis tata tertib, sedangkan Guru Y bersikap permisif dan membiarkan pelanggaran", score: 0 },
                { text: "Guru X bertindak sebagai manajer kelas, sedangkan Guru Y bertindak sebagai teman yang memanjakan siswa", score: 0 },
                { text: "Kedua guru sama-sama menerapkan konsekuensi logis sesuai kesepakatan keyakinan kelas", score: 0 },
                { text: "Pendekatan Guru X lebih efektif jangka panjang untuk membentuk karakter mandiri siswa SMA", score: 0 }
            ]),
            exp: "Pendekatan <strong>Guru X</strong> merepresentasikan posisi <em>Penghukum</em> yang menghasilkan kepatuhan semu karena takut/malu, sedangkan <strong>Guru Y</strong> menerapkan dialog <em>Restitusi</em> posisi <em>Manajer</em> yang mendorong siswa menemukan solusi mandiri.",
            cat: "Pedagogik SMA - Pengelolaan Kelas"
        },
        {
            type: "BINARY",
            q: "<strong>ASESMEN DIAGNOSTIK KOGNITIF:</strong><br>Sebelum memulai unit pembelajaran Kalkulus Integral pada kelas XII SMA, Pak Farhan memberikan tes diagnostik singkat berisi \\( 5 \\) soal materi prasyarat (aturan turunan fungsi aljabar dan sifat eksponen). Hasilnya menunjukkan \\( 10 \\) siswa belum menguasai aturan pangkat negatif dan pecahan pada turunan. Pemanfaatan hasil asesmen diagnostik yang paling tepat adalah...",
            ans: "Mengelompokkan ke-10 siswa tersebut untuk mendapatkan penguatan konsep prasyarat (scaffolding) di awal pembelajaran sebelum memasuki materi integral",
            opts: cleanAndValidateOptions([
                { text: "Mengelompokkan ke-10 siswa tersebut untuk mendapatkan penguatan konsep prasyarat (scaffolding) di awal pembelajaran sebelum memasuki materi integral", score: 1 },
                { text: "Memasukkan nilai tes diagnostik tersebut sebagai nilai tugas pertama dalam pengolahan nilai rapor", score: 0 },
                { text: "Meminta ke-10 siswa tersebut pindah ke kelas peminatan non-eksakta karena dianggap tidak mampu", score: 0 },
                { text: "Tetap melanjutkan materi integral sesuai jadwal silabus tanpa menghiraukan hasil tes diagnostik", score: 0 },
                { text: "Memberikan soal olimpiade integral kepada seluruh kelas agar siswa termotivasi belajar mandiri", score: 0 }
            ]),
            exp: "Tujuan utama <strong>asesmen diagnostik kognitif</strong> adalah memetakan kesiapan belajar dan penguasaan materi prasyarat siswa sebagai dasar merancang pembelajaran berdiferensiasi (<em>teaching at the right level</em>), bukan untuk nilai rapor.",
            cat: "Pedagogik SMA - Asesmen & Evaluasi"
        },
        {
            type: "BINARY",
            q: "<strong>PENELITIAN TINDAKAN KELAS (INSTRUMEN OBSERVASI):</strong><br>Bu Hana melaksanakan PTK untuk meningkatkan keterampilan kolaborasi siswa kelas X dalam pembelajaran berbasis proyek (PjBL). Ia menyusun lembar observasi dengan skala penilaian \\( 1 - 4 \\) untuk indikator: (a) berkontribusi aktif memberi ide, (b) menghargai pendapat anggota kelompok, dan (c) menyelesaikan bagian tugas tepat waktu. Agar hasil pengamatan antara dua observer memiliki tingkat kesepakatan yang tinggi, langkah yang harus dilakukan sebelum tindakan adalah...",
            ans: "Menyamakan persepsi (kalibrasi) antar observer mengenai rubrik deskriptor setiap skor dan menguji reliabilitas antar-penilai (inter-rater reliability)",
            opts: cleanAndValidateOptions([
                { text: "Menyamakan persepsi (kalibrasi) antar observer mengenai rubrik deskriptor setiap skor dan menguji reliabilitas antar-penilai (inter-rater reliability)", score: 1 },
                { text: "Membagi kelas menjadi dua bagian sehingga observer pertama hanya menilai siswa laki-laki dan observer kedua siswa perempuan", score: 0 },
                { text: "Meminta observer memberikan skor minimal \\( 3 \\) pada Siklus I dan skor \\( 4 \\) pada Siklus II agar terlihat peningkatan", score: 0 },
                { text: "Menghilangkan deskriptor skor pada lembar observasi agar observer bebas memberikan penilaian intuitif", score: 0 },
                { text: "Mengganti lembar observasi dengan angket yang diisi oleh orang tua siswa di rumah", score: 0 }
            ]),
            exp: "Untuk menjamin reliabilitas instrumen observasi dalam PTK, diperlukan kesepakatan definisi operasional setiap indikator dan uji <strong>reliabilitas antar-penilai</strong> (<em>inter-rater reliability</em>) agar standar penilaian konsisten.",
            cat: "Pedagogik SMA - PTK & Refleksi"
        },
        {
            type: "BINARY",
            q: "<strong>RELIABILITAS BELAH DUA (SPLIT-HALF):</strong><br>Seorang guru Ekonomi SMA menguji reliabilitas instrumen tes objektif yang terdiri atas \\( 40 \\) butir soal dengan metode belah dua (<em>split-half</em> ganjil-genap). Setelah dihitung menggunakan korelasi Product Moment Pearson antara skor belahan ganjil dan genap, diperoleh koefisien korelasi setengah tes \\( r_{1/2, 1/2} = 0,60 \\). Menggunakan formula Spearman-Brown \\( r_{11} = \\frac{2 \\cdot r_{1/2, 1/2}}{1 + r_{1/2, 1/2}} \\), koefisien reliabilitas tes secara keseluruhan adalah...",
            ans: "\\( r_{11} = 0,75 \\) (reliabilitas tinggi dan layak digunakan sebagai instrumen evaluasi)",
            opts: cleanAndValidateOptions([
                { text: "\\( r_{11} = 0,75 \\) (reliabilitas tinggi dan layak digunakan sebagai instrumen evaluasi)", score: 1 },
                { text: "\\( r_{11} = 0,60 \\) (reliabilitas sedang karena nilai korelasi setengah tes sama dengan tes penuh)", score: 0 },
                { text: "\\( r_{11} = 0,30 \\) (reliabilitas rendah sehingga seluruh butir soal genap harus dibuang)", score: 0 },
                { text: "\\( r_{11} = 1,20 \\) (reliabilitas sempurna karena melebihi batas maksimal koefisien korelasi)", score: 0 },
                { text: "\\( r_{11} = 0,43 \\) (reliabilitas rendah sehingga tes tidak konsisten mengukur hasil belajar)", score: 0 }
            ]),
            exp: "Berdasarkan rumus koreksi <strong>Spearman-Brown</strong>: \\( r_{11} = \\frac{2(0,60)}{1 + 0,60} = \\frac{1,20}{1,60} = 0,75 \\). Karena \\( r_{11} \\ge 0,70 \\), tes memiliki reliabilitas yang baik.",
            cat: "Pedagogik SMA - Asesmen & Evaluasi"
        },
        {
            type: "BINARY",
            q: "<strong>PENGELOLAAN KELAS (KOUNIN - DANGLING & TRUNCATION):</strong><br>Saat sedang memandu diskusi kelas XI mengenai dampak revolusi industri 4.0, Bu Rina tiba-tiba berhenti dan berkata: <em>'Tunggu sebentar, ibu ingat harus mengecek daftar hadir peserta lomba OSN di ruang TU sekarang, kalian diam dulu di tempat ya'</em>, lalu ia keluar kelas selama \\( 8 \\) menit sebelum kembali melanjutkan diskusi. Perilaku guru ini dalam terminologi Kounin disebut...",
            ans: "Dangling (meninggalkan suatu aktivitas pembelajaran dalam keadaan menggantung di tengah jalan)",
            opts: cleanAndValidateOptions([
                { text: "Dangling (meninggalkan suatu aktivitas pembelajaran dalam keadaan menggantung di tengah jalan)", score: 1 },
                { text: "Truncation (menghentikan suatu kegiatan secara permanen tanpa pernah kembali lagi)", score: 0 },
                { text: "Overlapping (mengelola administrasi OSN secara bersamaan dengan jalannya diskusi kelas)", score: 0 },
                { text: "Group alerting (menjaga fokus siswa selama guru meninggalkan ruang kelas sementara)", score: 0 },
                { text: "Withitness (kepekaan terhadap kebutuhan mendesak di luar ruang kelas)", score: 0 }
            ]),
            exp: "<strong>Dangling</strong> terjadi ketika guru memulai suatu aktivitas atau diskusi, lalu meninggalkannya menggantung di tengah jalan untuk melakukan hal lain, dan baru kembali melanjutkannya beberapa saat kemudian.",
            cat: "Pedagogik SMA - Pengelolaan Kelas"
        },
        {
            type: "BINARY",
            q: "<strong>REFLEKSI PROFESI GURU (JURNAL REFLEKTIF & PENGEMBANGAN KEPROFESIAN BERKELANJUTAN):</strong><br>Setelah selesai mengajar materi Teks Negosiasi di kelas X SMA, Pak Galih menulis jurnal reflektif harian dengan menggunakan kerangka <em>Gibbs' Reflective Cycle</em>. Pada tahap <em>Analysis</em> dan <em>Action Plan</em>, catatan refleksi yang menunjukkan pemikiran kritis dan berorientasi perbaikan berkelanjutan adalah...",
            ans: "Mengidentifikasi bahwa dominasi ceramah guru membuat siswa pasif berargumen, sehingga pada pertemuan berikutnya akan diterapkan simulasi role-play negosiasi berpasangan",
            opts: cleanAndValidateOptions([
                { text: "Mengidentifikasi bahwa dominasi ceramah guru membuat siswa pasif berargumen, sehingga pada pertemuan berikutnya akan diterapkan simulasi role-play negosiasi berpasangan", score: 1 },
                { text: "Mencatat bahwa kelas X-3 memang dikenal sebagai kelas yang paling pasif oleh seluruh guru mata pelajaran sejak awal semester", score: 0 },
                { text: "Menyimpulkan bahwa materi teks negosiasi terlalu sulit bagi siswa kelas X sehingga sebaiknya dipindahkan ke kelas XII", score: 0 },
                { text: "Mengarsipkan daftar hadir dan nilai tugas siswa ke dalam map portofolio tanpa mengevaluasi strategi mengajar", score: 0 },
                { text: "Berencana memberikan ancaman pengurangan nilai bagi siswa yang tidak mau mengajukan pertanyaan pada pertemuan berikutnya", score: 0 }
            ]),
            exp: "Refleksi profesional guru yang bermakna selalu berfokus pada <strong>evaluasi diri terhadap strategi pedagogis</strong> (bukan menyalahkan karakteristik siswa) dan menghasilkan rencana tindakan perbaikan nyata untuk pertemuan selanjutnya.",
            cat: "Pedagogik SMA - PTK & Refleksi"
        },
        {
            type: "BINARY",
            q: "<strong>PENGolahan NILAI RAPOR & KRITERIA KETERCAPAIAN TUJUAN PEMBELAJARAN (KKTP):</strong><br>Dalam Kurikulum Merdeka di jenjang SMA, guru tidak lagi diwajibkan menggunakan satu angka KKM tunggal yang kaku untuk semua indikator, melainkan menggunakan <strong>KKTP</strong> dengan pendekatan interval nilai atau deskripsi kriteria. Jika seorang siswa kelas XI memperoleh skor \\( 68 \\) pada interval \\( 66 - 85 \\) (kategori: <em>Sudah mencapai ketuntasan, tidak perlu remedial, perlu pengayaan atau tantangan lebih</em>), tindakan yang tepat dilakukan guru adalah...",
            ans: "Memberikan pengayaan atau proyek tantangan lanjutan untuk memperdalam kompetensi siswa pada tujuan pembelajaran tersebut",
            opts: cleanAndValidateOptions([
                { text: "Memberikan pengayaan atau proyek tantangan lanjutan untuk memperdalam kompetensi siswa pada tujuan pembelajaran tersebut", score: 1 },
                { text: "Mewajibkan siswa mengikuti tes ulang remedial karena nilainya belum mencapai angka \\( 75 \\)", score: 0 },
                { text: "Menahan kenaikan kelas siswa apabila terdapat dua mata pelajaran dengan skor pada interval tersebut", score: 0 },
                { text: "Mengulang seluruh proses pembelajaran dari awal bab bersama kelompok siswa yang belum tuntas", score: 0 },
                { text: "Mengubah skor siswa menjadi \\( 86 \\) secara otomatis agar laporan hasil belajar terlihat seragam", score: 0 }
            ]),
            exp: "Pada pendekatan interval nilai <strong>KKTP</strong>, peserta didik yang berada pada rentang kategori sudah mencapai ketuntasan berhak mendapatkan layanan <strong>pengayaan</strong> untuk mengoptimalkan potensinya tanpa perlu mengulang tes.",
            cat: "Pedagogik SMA - Asesmen & Evaluasi"
        },
        {
            type: "BINARY",
            q: "<strong>PENELITIAN TINDAKAN KELAS (ANALISIS DATA KUANTITATIF SEDERHANA):</strong><br>Dalam PTK mata pelajaran Matematika kelas XI SMA, diperoleh skor rata-rata tes kemampuan berpikir kreatif siswa pada pra-siklus sebesar \\( 60 \\), meningkat menjadi \\( 72 \\) pada Siklus I, dan mencapai \\( 84 \\) pada Siklus II. Persentase peningkatan skor rata-rata dari kondisi pra-siklus ke Siklus II sebesar...",
            ans: "\\( 40\\% \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 40\\% \\)", score: 1 },
                { text: "\\( 24\\% \\)", score: 0 },
                { text: "\\( 20\\% \\)", score: 0 },
                { text: "\\( 28,57\\% \\)", score: 0 },
                { text: "\\( 16,67\\% \\)", score: 0 }
            ]),
            exp: "Persentase peningkatan dihitung terhadap skor awal (pra-siklus): \\( \\frac{\\text{Skor Siklus II} - \\text{Skor Pra-siklus}}{\\text{Skor Pra-siklus}} \\times 100\\% = \\frac{84 - 60}{60} \\times 100\\% = \\frac{24}{60} \\times 100\\% = 40\\% \\).",
            cat: "Pedagogik SMA - PTK & Refleksi"
        },
        {
            type: "BINARY",
            q: "<strong>DISIPLIN POSITIF (RESTITUSI - MENSTABILKAN IDENTITAS):</strong><br>Seorang siswa kelas X SMA kedapatan merobek lembar catatan temannya karena tersinggung oleh ejekan saat jam istirahat. Saat dipanggil ke ruang konseling oleh guru wali kelas, siswa tersebut tertunduk ketakutan dan bersiap menerima hukuman. Kalimat pembuka yang paling tepat diterapkan guru pada tahap pertama Segitiga Restitusi (<em>Menstabilkan Identitas</em>) adalah...",
            ans: "Bapak mengerti kamu pasti merasa sangat marah saat diejek tadi; setiap orang bisa membuat kesalahan saat emosi, sekarang mari kita bicarakan bersama.",
            opts: cleanAndValidateOptions([
                { text: "Bapak mengerti kamu pasti merasa sangat marah saat diejek tadi; setiap orang bisa membuat kesalahan saat emosi, sekarang mari kita bicarakan bersama.", score: 1 },
                { text: "Mengapa kamu bertindak kekanak-kanakan seperti itu? Sebagai siswa SMA seharusnya kamu bisa menahan emosi!", score: 0 },
                { text: "Kamu tahu tindakan merusak barang milik orang lain itu melanggar pasal berapa di buku tata tertib sekolah?", score: 0 },
                { text: "Bapak sangat kecewa dengan perilakumu hari ini, padahal selama ini Bapak menganggapmu siswa teladan.", score: 0 },
                { text: "Segera ganti buku catatan temanmu besok pagi kalau tidak ingin orang tuamu dipanggil ke sekolah!", score: 0 }
            ]),
            exp: "Tahap <strong>Menstabilkan Identitas</strong> bertujuan mengubah identitas anak dari orang yang gagal karena berbuat salah menjadi orang yang sukses dengan meredakan rasa takut/defensif melalui empati dan penerimaan.",
            cat: "Pedagogik SMA - Pengelolaan Kelas"
        },
        {
            type: "BINARY",
            q: "<strong>PENGELOLAAN KELAS (KOUNIN - ACCOUNTABILITY):</strong><br>Selama kegiatan kerja kelompok menyusun peta konsep materi Sistem Ekskresi di kelas XI Biologi, Pak Budi berkeliling dari satu meja ke meja lain sambil membawa papan klip catatan perkembangan, mengajukan pertanyaan klarifikasi kepada setiap anggota kelompok, dan meminta setiap kelompok menunjukkan progres setiap \\( 10 \\) menit. Strategi Kounin yang diterapkan Pak Budi adalah...",
            ans: "Accountability (menjaga akuntabilitas dan keterlibatan aktif seluruh siswa terhadap tugasnya)",
            opts: cleanAndValidateOptions([
                { text: "Accountability (menjaga akuntabilitas dan keterlibatan aktif seluruh siswa terhadap tugasnya)", score: 1 },
                { text: "Satiation (membuat siswa merasa jenuh karena terlalu sering diawasi selama bekerja)", score: 0 },
                { text: "Thrust (memotong alur kerja kelompok dengan instruksi mendadak tanpa persiapan)", score: 0 },
                { text: "Flip-flop (berpindah dari pemantauan kelompok ke penjelasan klasikal lalu kembali lagi)", score: 0 },
                { text: "Stimulus-boundedness (tertarik mengamati gambar peta konsep yang dibuat kelompok tertentu)", score: 0 }
            ]),
            exp: "<strong>Accountability</strong> dalam manajemen kelas Kounin berarti guru menciptakan sistem pemantauan yang membuat setiap siswa merasa bertanggung jawab dan tahu bahwa hasil kerjanya akan diperhatikan dan dievaluasi.",
            cat: "Pedagogik SMA - Pengelolaan Kelas"
        },
        {
            type: "BINARY",
            q: "<strong>ASESMEN SUMATIF & UMPAN BALIK KONSTRUKTIF:</strong><br>Saat mengembalikan hasil esai argumentatif mata pelajaran PPKn kelas XII, Bu Tika tidak hanya menuliskan angka skor di pojok kanan atas kertas, tetapi juga menuliskan catatan spesifik seperti: <em>'Tesis awalmu sudah tajam dan didukung data BPS yang relevan, namun paragraf ketiga perlu diperkuat dengan argumen kontra agar analisis lebih berimbang.'</em> Praktik umpan balik yang dilakukan Bu Tika disebut...",
            ans: "Umpan balik deskriptif berbasis kriteria (feed-forward) yang mendorong perbaikan kualitas karya",
            opts: cleanAndValidateOptions([
                { text: "Umpan balik deskriptif berbasis kriteria (feed-forward) yang mendorong perbaikan kualitas karya", score: 1 },
                { text: "Umpan balik evaluatif normatif yang membandingkan capaian siswa dengan peringkat kelas", score: 0 },
                { text: "Penilaian sumatif tertutup yang hanya berfungsi sebagai laporan administratif kepada orang tua", score: 0 },
                { text: "Pemberian penguatan ekstrinsik berupa pujian personal untuk meningkatkan harga diri siswa", score: 0 },
                { text: "Asesmen diagnostik non-kognitif untuk memetakan gaya belajar auditori dan visual siswa", score: 0 }
            ]),
            exp: "<strong>Umpan balik deskriptif</strong> menjelaskan secara spesifik kekuatan yang telah dicapai siswa dan langkah konkret yang perlu diperbaiki selanjutnya (<em>feed-forward</em>), bukan sekadar angka atau pujian umum.",
            cat: "Pedagogik SMA - Asesmen & Evaluasi"
        },
        {
            type: "BINARY",
            q: "<strong>ANALISIS BUTIR SOAL (HUBUNGAN TINGKAT KESUKARAN DAN DAYA PEMBEDA):</strong><br>Perhatikan grafik teoretis hubungan antara indeks tingkat kesukaran (\\( P \\)) dan indeks daya pembeda maksimal (\\( D_{\\max} \\)) pada tes objektif berikut:<div style='margin: 12px 0; text-align: center;'><svg width='280' height='125' viewBox='0 0 280 125' xmlns='http://www.w3.org/2000/svg'><line x1='40' y1='100' x2='250' y2='100' stroke='#1E293B' stroke-width='2'/><line x1='40' y1='100' x2='40' y2='15' stroke='#1E293B' stroke-width='2'/><polygon points='40,100 145,25 250,100' fill='rgba(79, 70, 229, 0.2)' stroke='#4F46E5' stroke-width='2'/><line x1='145' y1='25' x2='145' y2='100' stroke='#DC2626' stroke-width='1.5' stroke-dasharray='4'/><text x='40' y='114' fill='#0F172A' font-size='9' text-anchor='middle'>P = 0,0</text><text x='145' y='114' fill='#DC2626' font-size='9' font-weight='bold' text-anchor='middle'>P = 0,50</text><text x='250' y='114' fill='#0F172A' font-size='9' text-anchor='middle'>P = 1,0</text><text x='22' y='28' fill='#0F172A' font-size='9' text-anchor='middle'>D=1,0</text><text x='22' y='100' fill='#0F172A' font-size='9' text-anchor='middle'>D=0,0</text></svg></div>Berdasarkan grafik di atas, implikasi psikometrik yang paling tepat dalam menyusun soal evaluasi pembelajaran SMA adalah...",
            ans: "Butir soal dengan tingkat kesukaran sedang (\\( P = 0,50 \\)) memiliki potensi daya pembeda maksimal (\\( D = 1,00 \\)), sedangkan soal yang terlalu mudah (\\( P = 1,0 \\)) atau terlalu sukar (\\( P = 0,0 \\)) tidak memiliki daya pembeda",
            opts: cleanAndValidateOptions([
                { text: "Butir soal dengan tingkat kesukaran sedang (\\( P = 0,50 \\)) memiliki potensi daya pembeda maksimal (\\( D = 1,00 \\)), sedangkan soal yang terlalu mudah (\\( P = 1,0 \\)) atau terlalu sukar (\\( P = 0,0 \\)) tidak memiliki daya pembeda", score: 1 },
                { text: "Semakin tinggi indeks tingkat kesukaran (\\( P \\) mendekati \\( 1,0 \\)), maka semakin tinggi pula kemampuan soal membedakan kelompok atas dan bawah", score: 0 },
                { text: "Soal yang paling baik untuk seleksi olimpiade sains adalah soal dengan \\( P = 0,0 \\) karena memiliki daya pembeda paling tinggi", score: 0 },
                { text: "Indeks tingkat kesukaran dan daya pembeda bersifat independen sehingga soal mudah tetap dapat memiliki daya pembeda maksimal", score: 0 },
                { text: "Semua butir soal dalam ujian sumatif akhir semester wajib memiliki indeks kesukaran tepat \\( P = 0,50 \\) tanpa variasi", score: 0 }
            ]),
            exp: "Secara matematis, jika \\( P = 1,00 \\) (semua benar) atau \\( P = 0,00 \\) (semua salah), maka selisih proporsi kelompok atas dan bawah adalah \\( D = 0 \\). Daya pembeda maksimal (\\( D = 1,00 \\)) hanya mungkin dicapai pada \\( P = 0,50 \\).",
            cat: "Pedagogik SMA - Asesmen & Evaluasi"
        },
        {
            type: "BINARY",
            q: "<strong>PENELITIAN TINDAKAN KELAS (PENULISAN ARTIKEL ILMIAH & DISEMINASI):</strong><br>Setelah menyelesaikan laporan PTK tentang peningkatan kemampuan literasi numerasi siswa kelas XI SMA melalui pendekatan <em>Realistic Mathematics Education</em> (RME), Pak Wahyu ingin mendiseminasikan hasilnya melalui seminar MGMP dan jurnal ilmiah pendidikan. Bagian paling krusial pada bab <em>Hasil dan Pembahasan</em> yang membedakan artikel PTK bermutu dengan sekadar laporan administratif adalah...",
            ans: "Menyajikan dinamika perubahan proses dan hasil belajar antarsiklus secara reflektif disertai pemaknaan teoretis mengapa tindakan berhasil atau perlu diperbaiki",
            opts: cleanAndValidateOptions([
                { text: "Menyajikan dinamika perubahan proses dan hasil belajar antarsiklus secara reflektif disertai pemaknaan teoretis mengapa tindakan berhasil atau perlu diperbaiki", score: 1 },
                { text: "Melampirkan seluruh fotokopi lembar jawaban ujian siswa dan daftar hadir rapat panitia sekolah secara utuh", score: 0 },
                { text: "Menampilkan tabel nilai mentah seluruh siswa tanpa mengaitkannya dengan kajian pustaka dan temuan penelitian terdahulu", score: 0 },
                { text: "Mengklaim bahwa metode RME adalah satu-satunya metode terbaik yang wajib diterapkan di seluruh sekolah di Indonesia", score: 0 },
                { text: "Menghapus seluruh data kelemahan pada Siklus I agar artikel terlihat sempurna tanpa hambatan selama penelitian", score: 0 }
            ]),
            exp: "Pembahasan PTK yang berkualitas tidak sekadar memaparkan angka kenaikan nilai, melainkan menjelaskan <strong>dinamika proses perubahan antarsiklus</strong> dan mengaitkannya dengan landasan teori pedagogik.",
            cat: "Pedagogik SMA - PTK & Refleksi"
        },
        {
            type: "BINARY",
            q: "<strong>ASESMEN KINERJA & PORTOFOLIO:</strong><br>Selama satu semester pada mata pelajaran Bahasa dan Sastra Indonesia kelas XII, Bu Nia meminta siswa mengumpulkan draf awal puisi, catatan revisi hasil diskusi teman sejawat, versi final puisi, serta esai refleksi perkembangan proses kreatif mereka dalam sebuah folder digital. Teknik asesmen yang diterapkan Bu Nia adalah...",
            ans: "Asesmen portofolio proses (mendokumentasikan perkembangan belajar dan refleksi siswa dari waktu ke waktu)",
            opts: cleanAndValidateOptions([
                { text: "Asesmen portofolio proses (mendokumentasikan perkembangan belajar dan refleksi siswa dari waktu ke waktu)", score: 1 },
                { text: "Asesmen tes tertulis esai terstruktur untuk mengukur daya ingat kaidah kebahasaan", score: 0 },
                { text: "Penilaian proyek akhir tunggal tanpa mempertimbangkan tahapan revisi karya", score: 0 },
                { text: "Asesmen diagnostik awal untuk mengelompokkan minat bakat ekstrakurikuler siswa", score: 0 },
                { text: "Penilaian acuan norma untuk menyeleksi peserta lomba cipta puisi tingkat provinsi", score: 0 }
            ]),
            exp: "<strong>Asesmen portofolio proses</strong> mengumpulkan rangkaian karya dari tahap perencanaan, draf, umpan balik, revisi, hingga refleksi diri untuk melihat pertumbuhan kompetensi siswa secara autentik.",
            cat: "Pedagogik SMA - Asesmen & Evaluasi"
        },
        {
            type: "BINARY",
            q: "<strong>PENGELOLAAN KELAS (KOUNIN - THRUST):</strong><br>Ketika siswa kelas X SMA sedang hening dan berkonsentrasi penuh mengerjakan soal analisis grafik permintaan dan penawaran, Pak Roni tiba-tiba berseru dengan suara keras: <em>'Perhatian semuanya, besok jangan lupa membawa penggaris panjang dan kertas milimeter blok untuk materi elastisitas!'</em> sehingga memecah konsentrasi berpikir siswa. Kesalahan Kounin yang dilakukan Pak Roni adalah...",
            ans: "Thrust (menyela fokus aktivitas siswa dengan pernyataan atau instruksi mendadak tanpa sinyal transisi)",
            opts: cleanAndValidateOptions([
                { text: "Thrust (menyela fokus aktivitas siswa dengan pernyataan atau instruksi mendadak tanpa sinyal transisi)", score: 1 },
                { text: "Smoothness (menjaga transisi antar-topik ekonomi agar tetap mengalir dengan baik)", score: 0 },
                { text: "Withitness (menyadari kebutuhan peralatan belajar siswa untuk pertemuan berikutnya)", score: 0 },
                { text: "Group alerting (menarik perhatian seluruh kelas sebelum memberikan soal latihan)", score: 0 },
                { text: "Ripple effect (dampak pengumuman perlengkapan terhadap kesiapan belajar siswa)", score: 0 }
            ]),
            exp: "<strong>Thrust</strong> terjadi ketika guru melontarkan instruksi atau informasi secara tiba-tiba di saat siswa sedang terfokus pada tugas, tanpa terlebih dahulu memberi tanda kesiapan atau menunggu jeda yang tepat.",
            cat: "Pedagogik SMA - Pengelolaan Kelas"
        },
        {
            type: "BINARY",
            q: "<strong>DISIPLIN POSITIF (PENGHARGAAN / REWARD VS APRESIASI):</strong><br>Dalam prinsip Disiplin Positif Alfie Kohn dan Diane Gossen, pemberian penghargaan (<em>reward</em>) yang berlebihan dan bersifat mengontrol (seperti janji hadiah fisik setiap kali siswa patuh) dapat merusak motivasi belajar jangka panjang karena...",
            ans: "Menghukum siswa yang tidak mendapatkan hadiah, menurunkan kualitas eksplorasi belajar, dan menggeser orientasi siswa menjadi transaksional",
            opts: cleanAndValidateOptions([
                { text: "Menghukum siswa yang tidak mendapatkan hadiah, menurunkan kualitas eksplorasi belajar, dan menggeser orientasi siswa menjadi transaksional", score: 1 },
                { text: "Membuat anggaran kas kelas cepat habis sehingga menyulitkan bendahara kelas", score: 0 },
                { text: "Bertentangan dengan standar penilaian kurikulum yang melarang guru memuji siswa", score: 0 },
                { text: "Menyebabkan siswa berprestasi tinggi menjadi malas belajar karena terlalu sering dipuji", score: 0 },
                { text: "Menghilangkan kewenangan guru dalam menegakkan tata tertib di ruang kelas", score: 0 }
            ]),
            exp: "Menurut Alfie Kohn (<em>Punished by Rewards</em>), sistem penghargaan yang bersifat mengontrol dapat menciptakan kompetisi tidak sehat, terasa seperti hukuman bagi yang tidak mendapatkannya, dan mematikan motivasi intrinsik.",
            cat: "Pedagogik SMA - Pengelolaan Kelas"
        },
        {
            type: "BINARY",
            q: "<strong>VALIDITAS KONSTRUK (CONSTRUCT VALIDITY):</strong><br>Tim pengembang instrumen evaluasi di sebuah SMA menyusun angket untuk mengukur <em>self-efficacy</em> (efikasi diri akademik) siswa kelas XII. Sebelum digunakan secara luas, instrumen tersebut diuji coba dan dianalisis menggunakan <em>Confirmatory Factor Analysis</em> (CFA) untuk membuktikan bahwa butir-butir pertanyaan benar-benar mengelompok sesuai dimensi teoretis efikasi diri (magnitude, strength, generality). Pengujian ini bertujuan membuktikan...",
            ans: "Validitas konstruk (Construct Validity)",
            opts: cleanAndValidateOptions([
                { text: "Validitas konstruk (Construct Validity)", score: 1 },
                { text: "Validitas muka (Face Validity) berdasarkan tampilan tata letak angket", score: 0 },
                { text: "Reliabilitas tes-retes (Test-Retest Reliability) lintas semester", score: 0 },
                { text: "Indeks daya pembeda butir soal pilihan ganda dikotomi", score: 0 },
                { text: "Validitas prediktif terhadap kelulusan seleksi masuk perguruan tinggi", score: 0 }
            ]),
            exp: "<strong>Validitas konstruk</strong> menguji sejauh mana suatu instrumen mampu mengukur konsep atau konstruk psikologis/teoretis yang mendasarinya, yang secara empiris sering dibuktikan melalui analisis faktor.",
            cat: "Pedagogik SMA - Asesmen & Evaluasi"
        },
        {
            type: "BINARY",
            q: "<strong>REFLEKSI PROFESI GURU (BIAS KONFIRMASI & ETIKA EVALUASI):</strong><br>Saat mengoreksi lembar jawaban ujian uraian Sejarah kelas XI, Pak Haryo menyadari bahwa ia cenderung memberikan skor lebih tinggi pada tulisan siswa yang selama ini dikenal aktif dan sopan di kelas dibandingkan tulisan siswa pendiam meskipun substansi jawabannya serupa. Menyadari adanya bias kognitif (<em>Halo Effect</em>) tersebut, langkah reflektif dan etis yang paling tepat dilakukan Pak Haryo adalah...",
            ans: "Melakukan koreksi ulang secara anonim (menutup nama siswa) berdasarkan rubrik penskoran yang objektif per nomor soal",
            opts: cleanAndValidateOptions([
                { text: "Melakukan koreksi ulang secara anonim (menutup nama siswa) berdasarkan rubrik penskoran yang objektif per nomor soal", score: 1 },
                { text: "Mempertahankan skor tersebut karena keaktifan dan kesopanan sehari-hari memang layak menambah nilai ujian tulis", score: 0 },
                { text: "Mengganti seluruh bentuk ujian uraian di masa depan dengan tes pilihan ganda agar guru tidak perlu membaca tulisan siswa", score: 0 },
                { text: "Memberikan tambahan nilai bonus kepada seluruh siswa pendiam agar rata-rata nilai kelas menjadi seimbang", score: 0 },
                { text: "Meminta ketua kelas membantu mengoreksi lembar jawaban teman sekelasnya menggunakan kunci jawaban", score: 0 }
            ]),
            exp: "<strong>Halo Effect</strong> adalah bias penilaian akibat kesan umum guru terhadap siswa. Cara paling efektif mengatasinya adalah <strong>penilaian buta (blind grading)</strong> dengan menutup identitas siswa dan menilai berdasarkan rubrik per nomor soal.",
            cat: "Pedagogik SMA - PTK & Refleksi"
        },
        {
            type: "BINARY",
            q: "<strong>PENELITIAN TINDAKAN KELAS (PERBEDAAN PTK DAN PENELITIAN EKSPERIMEN):</strong><br>Dalam forum diskusi MGMP Kimia SMA, terjadi perdebatan mengenai perbedaan mendasar antara Penelitian Tindakan Kelas (PTK) dan penelitian eksperimen semu (<em>Quasi-Experiment</em>). Pernyataan komparatif berikut yang paling akurat secara metodologis adalah...",
            ans: "PTK bertujuan memperbaiki kualitas praktik pembelajaran secara siklus di kelas sendiri tanpa generalisasi luas, sedangkan eksperimen menguji hipotesis hubungan sebab-akibat dengan kontrol variabel dan kelas pembanding",
            opts: cleanAndValidateOptions([
                { text: "PTK bertujuan memperbaiki kualitas praktik pembelajaran secara siklus di kelas sendiri tanpa generalisasi luas, sedangkan eksperimen menguji hipotesis hubungan sebab-akibat dengan kontrol variabel dan kelas pembanding", score: 1 },
                { text: "PTK wajib menggunakan dua kelas kontrol yang berbeda sekolah, sedangkan penelitian eksperimen cukup menggunakan satu kelas tanpa tes awal", score: 0 },
                { text: "Hasil PTK dapat digeneralisasikan secara nasional untuk seluruh SMA, sedangkan hasil penelitian eksperimen hanya berlaku pada kelas tempat penelitian", score: 0 },
                { text: "PTK tidak memerlukan kajian pustaka dan hipotesis, sedangkan penelitian eksperimen tidak memerlukan instrumen pengumpulan data", score: 0 },
                { text: "Dalam PTK guru dilarang mengubah strategi mengajar antar siklus, sedangkan dalam eksperimen guru bebas mengubah perlakuan setiap minggu", score: 0 }
            ]),
            exp: "Karakteristik utama <strong>PTK</strong> adalah bersifat situasional, kontekstual, bersiklus, dan bertujuan memecahkan masalah nyata di kelas guru sendiri (bukan untuk generalisasi populasi seperti penelitian eksperimen).",
            cat: "Pedagogik SMA - PTK & Refleksi"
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