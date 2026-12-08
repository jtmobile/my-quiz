function LoadSoalA(){    
    const soalPumumSDa = [
        {
            type: "BINARY",
            q: "Seorang guru kelas II SD melakukan percobaan di depan kelas dengan menuangkan air dari gelas pendek lebar ke dalam gelas tinggi ramping. Sebagian besar siswa meyakini bahwa volume air di gelas tinggi lebih banyak karena permukaannya lebih tinggi. Berdasarkan teori perkembangan kognitif <strong>Jean Piaget</strong>, siswa tersebut masih berada pada tahap...",
            ans: "Praoperasional (belum menguasai hukum konservasi volume)",
            opts: cleanAndValidateOptions([
                { text: "Praoperasional (belum menguasai hukum konservasi volume)", score: 1 },
                { text: "Operasional konkret (sudah memahami prinsip reversibilitas)", score: 0 },
                { text: "Sensorimotor (berpikir melalui koordinasi indra dan gerak)", score: 0 },
                { text: "Operasional formal (mampu bernalar secara hipotetis-deduktif)", score: 0 },
                { text: "Pascaoperasional (mampu melakukan abstraksi tingkat tinggi)", score: 0 }
            ]),
            exp: "Menurut <strong>Jean Piaget</strong>, anak usia sekitar 7 tahun yang masih terpengaruh oleh persepsi visual tunggal (<em>centration</em>) dan belum memahami bahwa perubahan bentuk wadah tidak mengubah volume (<em>conservation</em>) berada pada masa transisi akhir tahap <strong>Praoperasional</strong>.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Piaget)"
        },
        {
            type: "BINARY",
            q: "Perhatikan diagram konsep <em>Zone of Proximal Development</em> (ZPD) menurut <strong>Lev Vygotsky</strong> berikut:<div style='margin: 12px 0; text-align: center;'><svg width='300' height='130' viewBox='0 0 300 130' xmlns='http://www.w3.org/2000/svg'><circle cx='150' cy='65' r='58' fill='#FEF2F2' stroke='#EF4444' stroke-width='2' stroke-dasharray='4'/><text x='150' y='21' fill='#991B1B' font-size='9' font-weight='bold' text-anchor='middle'>Belum Dapat Dilakukan Walau Dibantu</text><circle cx='150' cy='72' r='41' fill='#EEF2FF' stroke='#4F46E5' stroke-width='2'/><text x='150' y='44' fill='#312E81' font-size='9' font-weight='bold' text-anchor='middle'>Area ZPD (Perlu Scaffolding)</text><circle cx='150' cy='82' r='23' fill='#ECFDF5' stroke='#059669' stroke-width='2'/><text x='150' y='80' fill='#065F46' font-size='8' font-weight='bold' text-anchor='middle'>Mampu</text><text x='150' y='90' fill='#065F46' font-size='8' font-weight='bold' text-anchor='middle'>Mandiri</text></svg></div>Penerapan strategi <em>scaffolding</em> yang paling tepat oleh guru kelas IV SD saat siswa kesulitan menyelesaikan soal cerita pecahan campuran adalah...",
            ans: "Memberikan pertanyaan pemantik dan pemodelan langkah awal secara bertahap, lalu mengurangi bantuan saat siswa mulai menguasai.",
            opts: cleanAndValidateOptions([
                { text: "Memberikan pertanyaan pemantik dan pemodelan langkah awal secara bertahap, lalu mengurangi bantuan saat siswa mulai menguasai.", score: 1 },
                { text: "Menuliskan seluruh langkah penyelesaian di papan tulis agar siswa langsung menyalin jawaban yang benar.", score: 0 },
                { text: "Membiarkan siswa memecahkan soal tersebut sendirian tanpa petunjuk apa pun demi melatih kemandirian penuh.", score: 0 },
                { text: "Mengganti soal cerita pecahan campuran dengan soal penjumlahan bilangan bulat sederhana yang sudah dikuasai siswa.", score: 0 },
                { text: "Memberikan hukuman pengurangan nilai bagi siswa yang bertanya sebelum mencoba selama 30 menit.", score: 0 }
            ]),
            exp: "Dalam teori sosiokultural <strong>Lev Vygotsky</strong>, <em>scaffolding</em> adalah pemberian dukungan belajar terstruktur di dalam area ZPD (antara kemampuan mandiri dan batas kemampuan dengan bantuan), yang secara bertahap dikurangi (<em>fading</em>) seiring meningkatnya kompetensi mandiri peserta didik.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Vygotsky)"
        },
        {
            type: "BINARY",
            q: "Dalam pembelajaran matematika materi konsep luas persegi panjang di kelas III SD, Bu Rina memulai dengan meminta siswa menyusun potongan kertas persegi satuan (<em>enactive</em>), kemudian menggambar petak-petak persegi di buku berpetak (<em>iconic</em>), dan akhirnya merumuskan \\( L = p \\times l \\) (<em>symbolic</em>). Urutan penyajian materi tersebut menerapkan teori belajar dari...",
            ans: "Jerome Bruner",
            opts: cleanAndValidateOptions([
                { text: "Jerome Bruner", score: 1 },
                { text: "David Ausubel", score: 0 },
                { text: "B.F. Skinner", score: 0 },
                { text: "Albert Bandura", score: 0 },
                { text: "Lawrence Kohlberg", score: 0 }
            ]),
            exp: "<strong>Jerome Bruner</strong> mengemukakan tiga tahap representasi kognitif dalam belajar, yaitu: (1) <strong>Enaktif</strong> (manipulasi benda konkret), (2) <strong>Ikonik</strong> (visualisasi gambar/diagram), dan (3) <strong>Simbolik</strong> (penggunaan lambang/notasi abstrak seperti \\( L = p \\times l \\)).",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Bruner)"
        },
        {
            type: "BINARY",
            q: "Sebelum mengajarkan konsep perubahan wujud benda (menyublim dan mengkristal) di kelas V SD, Pak Budi menyajikan peta konsep pengait (<em>advance organizer</em>) yang menghubungkan pengalaman sehari-hari siswa melihat kapur barus mengecil dengan struktur pengetahuan wujud zat yang telah mereka miliki. Praktik ini merupakan inti dari teori belajar bermakna (<em>meaningful learning</em>) yang digagas oleh...",
            ans: "David Ausubel",
            opts: cleanAndValidateOptions([
                { text: "David Ausubel", score: 1 },
                { text: "Ivan Pavlov", score: 0 },
                { text: "Abraham Maslow", score: 0 },
                { text: "Erik Erikson", score: 0 },
                { text: "Edward Thorndike", score: 0 }
            ]),
            exp: "Menurut <strong>David Ausubel</strong>, belajar bermakna terjadi ketika informasi baru diasimilasikan ke dalam struktur kognitif yang sudah ada (<em>subsumption</em>), yang difasilitasi melalui penggunaan <em>advance organizer</em> sebagai jembatan konseptual.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Ausubel)"
        },
        {
            type: "BINARY",
            q: "Di kelas I SD, guru memberikan stiker bintang setiap kali siswa berhasil merapikan alat tulis setelah selesai belajar, serta meniadakan waktu bermain bebas selama 5 menit bagi siswa yang membuang sampah sembarangan. Dalam perspektif <em>operant conditioning</em> <strong>B.F. Skinner</strong>, kedua tindakan guru tersebut secara berurutan merupakan contoh...",
            ans: "Positive reinforcement dan negative punishment",
            opts: cleanAndValidateOptions([
                { text: "Positive reinforcement dan negative punishment", score: 1 },
                { text: "Negative reinforcement dan positive punishment", score: 0 },
                { text: "Extinction dan classical conditioning", score: 0 },
                { text: "Vicarious reinforcement dan self-efficacy", score: 0 },
                { text: "Positive punishment dan negative reinforcement", score: 0 }
            ]),
            exp: "Dalam teori <strong>B.F. Skinner</strong>: (1) Memberikan stimulus menyenangkan (stiker bintang) untuk meningkatkan perilaku disiplin adalah <strong>positive reinforcement</strong>; (2) Menghilangkan stimulus menyenangkan (5 menit waktu bermain) untuk menurunkan perilaku membuang sampah sembarangan adalah <strong>negative punishment</strong> (<em>response cost</em>).",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Skinner)"
        },
        {
            type: "BINARY",
            q: "Seorang siswa kelas IV SD awalnya takut maju membacakan puisi di depan kelas. Setelah mengamati teman sebangkunya yang tampil percaya diri dan mendapat apresiasi positif dari guru, siswa tersebut mulai berani mengangkat tangan untuk tampil. Menurut teori belajar sosial <strong>Albert Bandura</strong>, proses yang dialami siswa tersebut melibatkan mekanisme...",
            ans: "Observational learning dan vicarious reinforcement",
            opts: cleanAndValidateOptions([
                { text: "Observational learning dan vicarious reinforcement", score: 1 },
                { text: "Trial and error dan law of readiness", score: 0 },
                { text: "Asimilasi skema dan ekuilibrasi kognitif", score: 0 },
                { text: "Subsumsi korelatif dan diferensiasi progresif", score: 0 },
                { text: "Krisis identitas dan difusi peran sosial", score: 0 }
            ]),
            exp: "<strong>Albert Bandura</strong> menjelaskan bahwa individu dapat belajar melalui pengamatan terhadap model (<em>observational learning</em>) dan termotivasi meniru perilaku ketika melihat model menerima penguatan (<em>vicarious reinforcement</em>).",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Bandura)"
        },
        {
            type: "BINARY",
            q: "Perhatikan piramida hierarki kebutuhan manusia menurut <strong>Abraham Maslow</strong> berikut:<div style='margin: 12px 0; text-align: center;'><svg width='300' height='135' viewBox='0 0 300 135' xmlns='http://www.w3.org/2000/svg'><polygon points='150,10 45,125 255,125' fill='#EEF2FF' stroke='#4F46E5' stroke-width='2'/><line x1='129' y1='33' x2='171' y2='33' stroke='#4F46E5' stroke-width='1.5'/><line x1='108' y1='56' x2='192' y2='56' stroke='#4F46E5' stroke-width='1.5'/><line x1='87' y1='79' x2='213' y2='79' stroke='#4F46E5' stroke-width='1.5'/><line x1='66' y1='102' x2='234' y2='102' stroke='#4F46E5' stroke-width='1.5'/><text x='150' y='28' fill='#1E1B4B' font-size='8' font-weight='bold' text-anchor='middle'>Aktualisasi Diri</text><text x='150' y='48' fill='#1E1B4B' font-size='8' font-weight='bold' text-anchor='middle'>Penghargaan</text><text x='150' y='71' fill='#1E1B4B' font-size='8' font-weight='bold' text-anchor='middle'>Kasih Sayang &amp; Sosial</text><text x='150' y='94' fill='#1E1B4B' font-size='8' font-weight='bold' text-anchor='middle'>Rasa Aman</text><text x='150' y='117' fill='#1E1B4B' font-size='8' font-weight='bold' text-anchor='middle'>Kebutuhan Fisiologis</text></svg></div>Seorang siswa kelas III SD sering tampak lesu, tidak fokus menyimak pelajaran, dan mengeluh pusing karena belum sarapan pagi akibat keterbatasan ekonomi keluarga. Tindakan pedagogis awal yang paling tepat sesuai teori Maslow adalah...",
            ans: "Berkoordinasi dengan pihak sekolah untuk menyediakan makanan ringan sehat bagi siswa sebelum pembelajaran dimulai.",
            opts: cleanAndValidateOptions([
                { text: "Berkoordinasi dengan pihak sekolah untuk menyediakan makanan ringan sehat bagi siswa sebelum pembelajaran dimulai.", score: 1 },
                { text: "Memberikan pujian di depan kelas agar harga diri siswa meningkat sehingga rasa laparnya terlupakan.", score: 0 },
                { text: "Menunjuk siswa tersebut menjadi ketua kelompok diskusi agar kebutuhan aktualisasi dirinya terpenuhi.", score: 0 },
                { text: "Meminta siswa mengerjakan soal latihan tambahan agar pikirannya teralihkan dari kondisi fisiknya.", score: 0 },
                { text: "Menegur siswa secara tegas karena tidak mempersiapkan kondisi fisik sebelum berangkat ke sekolah.", score: 0 }
            ]),
            exp: "Menurut <strong>Abraham Maslow</strong>, kebutuhan tingkat dasar (<em>deficiency needs</em>), khususnya <strong>kebutuhan fisiologis</strong> (makan, minum, istirahat), harus dipenuhi terlebih dahulu sebelum individu dapat termotivasi mencapai kebutuhan kognitif maupun aktualisasi diri.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Maslow)"
        },
        {
            type: "BINARY",
            q: "Peserta didik usia SD (6–12 tahun) berada pada fase perkembangan psikososial <em>Industry vs. Inferiority</em> (ketekunan vs. rendah diri) menurut <strong>Erik Erikson</strong>. Implikasi paling krusial bagi guru SD dalam mengelola asesmen dan umpan balik di kelas adalah...",
            ans: "Merancang tugas yang menantang secara proporsional serta memberikan umpan balik spesifik atas usaha dan kemajuan setiap siswa.",
            opts: cleanAndValidateOptions([
                { text: "Merancang tugas yang menantang secara proporsional serta memberikan umpan balik spesifik atas usaha dan kemajuan setiap siswa.", score: 1 },
                { text: "Memajang peringkat nilai tertinggi hingga terendah di dinding kelas agar memicu persaingan ketat antarsiswa.", score: 0 },
                { text: "Memberikan tugas yang sangat mudah kepada seluruh siswa agar tidak ada satu pun yang mengalami kegagalan.", score: 0 },
                { text: "Menyerahkan seluruh keputusan aturan kelas tanpa bimbingan agar siswa menemukan identitas dirinya secara bebas.", score: 0 },
                { text: "Membandingkan hasil karya siswa yang kurang rapi dengan karya siswa paling berprestasi di kelas.", score: 0 }
            ]),
            exp: "Pada tahap <strong>Industry vs. Inferiority</strong> (<strong>Erik Erikson</strong>), anak mengembangkan rasa kompeten melalui penguasaan keterampilan akademik dan sosial. Tugas yang proporsional serta umpan balik apresiatif menumbuhkan rasa tekun (<em>industry</em>), sedangkan perbandingan sosial yang menjatuhkan memicu rasa rendah diri (<em>inferiority</em>).",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Erikson)"
        },
        {
            type: "BINARY",
            q: "Ketika ditanya mengapa tidak menyontek saat ulangan harian, seorang siswa kelas V SD menjawab, <em>'Karena kalau ketahuan ibu guru, saya akan dimarahi dan nilai saya langsung dicoret nol.'</em> Berdasarkan teori perkembangan moral <strong>Lawrence Kohlberg</strong>, penalaran moral siswa tersebut berada pada tingkat dan tahap...",
            ans: "Prakonvensional – Tahap 1 (Orientasi hukuman dan kepatuhan)",
            opts: cleanAndValidateOptions([
                { text: "Prakonvensional – Tahap 1 (Orientasi hukuman dan kepatuhan)", score: 1 },
                { text: "Prakonvensional – Tahap 2 (Orientasi relativis-instrumental)", score: 0 },
                { text: "Konvensional – Tahap 3 (Orientasi anak manis / interpersonal concordance)", score: 0 },
                { text: "Konvensional – Tahap 4 (Orientasi hukum dan ketertiban)", score: 0 },
                { text: "Pascakonvensional – Tahap 6 (Orientasi prinsip etika universal)", score: 0 }
            ]),
            exp: "Pada tingkat <strong>Prakonvensional Tahap 1</strong> (<strong>Lawrence Kohlberg</strong>), baik atau buruknya suatu tindakan dinilai semata-mata berdasarkan konsekuensi fisik langsung berupa penghindaran terhadap hukuman dari figur otoritas.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Kohlberg)"
        },
        {
            type: "BINARY",
            q: "Perhatikan siklus belajar eksperiensial (<em>Experiential Learning Cycle</em>) menurut <strong>David Kolb</strong> berikut:<div style='margin: 12px 0; text-align: center;'><svg width='320' height='115' viewBox='0 0 320 115' xmlns='http://www.w3.org/2000/svg'><rect x='110' y='8' width='100' height='26' rx='6' fill='#4F46E5'/><text x='160' y='24' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>Concrete Experience</text><rect x='215' y='45' width='100' height='26' rx='6' fill='#0284C7'/><text x='265' y='61' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>Reflective Observation</text><rect x='105' y='82' width='110' height='26' rx='6' fill='#059669'/><text x='160' y='98' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>Abstract Conceptualization</text><rect x='5' y='45' width='100' height='26' rx='6' fill='#D97706'/><text x='55' y='61' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>Active Experimentation</text><path d='M 212 22 Q 255 22 262 42' fill='none' stroke='#334155' stroke-width='1.5'/><path d='M 262 73 Q 255 95 218 95' fill='none' stroke='#334155' stroke-width='1.5'/><path d='M 102 95 Q 60 95 55 73' fill='none' stroke='#334155' stroke-width='1.5'/><path d='M 55 42 Q 60 22 107 22' fill='none' stroke='#334155' stroke-width='1.5'/></svg></div>Dalam pembelajaran IPAS kelas IV SD tentang rangkaian listrik seri dan paralel, kegiatan siswa merumuskan kesimpulan prinsip aliran arus listrik berdasarkan hasil pengamatan nyala lampu berada pada tahap...",
            ans: "Abstract Conceptualization (Konseptualisasi Abstrak)",
            opts: cleanAndValidateOptions([
                { text: "Abstract Conceptualization (Konseptualisasi Abstrak)", score: 1 },
                { text: "Concrete Experience (Pengalaman Konkret)", score: 0 },
                { text: "Reflective Observation (Observasi Reflektif)", score: 0 },
                { text: "Active Experimentation (Eksperimentasi Aktif)", score: 0 },
                { text: "Sensory Registration (Registrasi Sensoris)", score: 0 }
            ]),
            exp: "Dalam siklus <strong>David Kolb</strong>: (1) <em>Concrete Experience</em> adalah merakit rangkaian langsung; (2) <em>Reflective Observation</em> adalah mengamati dan mencatat perbedaan nyala lampu; (3) <strong>Abstract Conceptualization</strong> adalah menyusun teori/kesimpulan prinsip aliran arus listrik; dan (4) <em>Active Experimentation</em> adalah menguji konsep tersebut untuk merancang rangkaian baru.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Kolb)"
        },
        {
            type: "BINARY",
            q: "Dalam penyusunan tujuan pembelajaran berdasarkan <strong>Taksonomi Bloom Revisi (Anderson & Krathwohl)</strong>, seorang guru kelas V SD merumuskan tujuan: <em>'Peserta didik mampu membandingkan keunggulan dan kelemahan dua jenis energi alternatif berdasarkan data konsumsi listrik rumah tangga.'</em> Kata kerja operasional dan dimensi pengetahuan pada rumusan tersebut adalah...",
            ans: "Menganalisis (C4) – Pengetahuan Konseptual",
            opts: cleanAndValidateOptions([
                { text: "Menganalisis (C4) – Pengetahuan Konseptual", score: 1 },
                { text: "Memahami (C2) – Pengetahuan Faktual", score: 0 },
                { text: "Menerapkan (C3) – Pengetahuan Prosedural", score: 0 },
                { text: "Mengingat (C1) – Pengetahuan Metakognitif", score: 0 },
                { text: "Mencipta (C6) – Pengetahuan Faktual", score: 0 }
            ]),
            exp: "Pada <strong>Taksonomi Bloom Revisi</strong>, kata kerja <em>membandingkan</em> (<em>differentiating/comparing</em> dalam struktur masalah) untuk menelaah hubungan antarbagian keunggulan dan kelemahan suatu kategori ilmu termasuk proses kognitif <strong>Menganalisis (C4)</strong> pada <strong>Pengetahuan Konseptual</strong>.",
            cat: "Pedagogik - Perencanaan Pembelajaran (Taksonomi Bloom Revisi)"
        },
        {
            type: "BINARY",
            q: "Perhatikan rumusan tujuan pembelajaran berikut: <em>'Melalui percobaan menyaring air keruh menggunakan bahan alam (C), peserta didik kelas V (A) dapat merancang alat penjernih air sederhana (B) dengan tingkat kejernihan air hasil saringan minimal baik sesuai rubrik (D).'</em> Dalam format perumusan tujuan pembelajaran model <strong>ABCD</strong>, komponen yang tertulis pada bagian pertama kalimat tersebut adalah...",
            ans: "Condition (C)",
            opts: cleanAndValidateOptions([
                { text: "Condition (C)", score: 1 },
                { text: "Audience (A)", score: 0 },
                { text: "Behavior (B)", score: 0 },
                { text: "Degree (D)", score: 0 },
                { text: "Assessment (A)", score: 0 }
            ]),
            exp: "Dalam kaidah perumusan tujuan pembelajaran <strong>ABCD</strong>, urutan penulisan tidak harus kaku A-B-C-D selama keempat unsur lengkap: <em>'Melalui percobaan menyaring air keruh menggunakan bahan alam'</em> adalah kondisi/aktivitas belajar yang diberikan guru, yakni <strong>Condition (C)</strong>.",
            cat: "Pedagogik - Perencanaan Pembelajaran (ABCD)"
        },
        {
            type: "BINARY",
            q: "Perhatikan alur perencanaan pembelajaran kerangka <em>Understanding by Design</em> (<strong>UbD / Backward Design</strong>) Wiggins & McTighe berikut:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='75' viewBox='0 0 330 75' xmlns='http://www.w3.org/2000/svg'><rect x='8' y='18' width='95' height='38' rx='6' fill='#4F46E5'/><text x='55' y='35' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>Tahap 1: Identifikasi</text><text x='55' y='47' fill='#FDE047' font-size='8' font-weight='bold' text-anchor='middle'>Hasil yang Diinginkan</text><path d='M 105 37 L 118 37' stroke='#1E293B' stroke-width='2'/><rect x='120' y='18' width='90' height='38' rx='6' fill='#059669'/><text x='165' y='35' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>Tahap 2: Tentukan</text><text x='165' y='47' fill='#FDE047' font-size='8' font-weight='bold' text-anchor='middle'>Bukti Asesmen</text><path d='M 212 37 L 225 37' stroke='#1E293B' stroke-width='2'/><rect x='227' y='18' width='95' height='38' rx='6' fill='#D97706'/><text x='274' y='35' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>Tahap 3: Rancang</text><text x='274' y='47' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>Pengalaman Belajar</text></svg></div>Mengapa dalam kerangka <strong>UbD</strong> penentuan bukti asesmen (Tahap 2) harus dirumuskan sebelum guru memilih metode dan aktivitas pembelajaran harian (Tahap 3)?",
            ans: "Agar setiap aktivitas belajar dan media ajar yang dipilih benar-benar terarah untuk membekali siswa menunjukkan bukti pemahaman yang ditargetkan.",
            opts: cleanAndValidateOptions([
                { text: "Agar setiap aktivitas belajar dan media ajar yang dipilih benar-benar terarah untuk membekali siswa menunjukkan bukti pemahaman yang ditargetkan.", score: 1 },
                { text: "Agar guru dapat menyusun soal ujian pilihan ganda terlebih dahulu tanpa perlu memperhatikan capaian pembelajaran.", score: 0 },
                { text: "Agar waktu pembelajaran di kelas habis digunakan untuk latihan soal ujian nasional secara berulang.", score: 0 },
                { text: "Agar guru tidak perlu menyusun modul ajar maupun rencana pelaksanaan pembelajaran di awal semester.", score: 0 },
                { text: "Agar asesmen hanya dilakukan di akhir tahun ajaran tanpa adanya penilaian formatif selama proses belajar.", score: 0 }
            ]),
            exp: "Prinsip utama <em>Backward Design</em> pada <strong>Understanding by Design (UbD)</strong> adalah berpikir seperti asesor sebelum merancang aktivitas: menetapkan tujuan pemahaman (Tahap 1) dan bukti kinerja/asesmen autentik (Tahap 2) lebih dulu mencegah fenomena pembelajaran yang sekadar 'sibuk beraktivitas' tanpa arah capaian yang jelas.",
            cat: "Pedagogik - Perencanaan Pembelajaran (UbD)"
        },
        {
            type: "BINARY",
            q: "Dalam perencanaan pembelajaran berbasis prinsip <em>Constructive Alignment</em> (<strong>John Biggs</strong>), tujuan pembelajaran matematika kelas IV SD menyatakan: <em>'Peserta didik mampu memecahkan masalah kontekstual yang berkaitan dengan keliling bangun datar gabungan.'</em> Namun pada asesmen sumatif, guru hanya memberikan 20 soal pilihan ganda berupa menghafal rumus keliling persegi dan segitiga. Ketidakselarasan pada rancangan tersebut terletak pada aspek...",
            ans: "Ketidaksesuaian antara kata kerja operasional pada tujuan pembelajaran (C3/C4 pemecahan masalah) dengan tugas asesmen yang hanya mengukur ingatan (C1).",
            opts: cleanAndValidateOptions([
                { text: "Ketidaksesuaian antara kata kerja operasional pada tujuan pembelajaran (C3/C4 pemecahan masalah) dengan tugas asesmen yang hanya mengukur ingatan (C1).", score: 1 },
                { text: "Terlalu banyaknya jumlah soal pilihan ganda yang diberikan untuk mengukur kemampuan pemecahan masalah.", score: 0 },
                { text: "Penggunaan materi bangun datar gabungan yang terlalu sulit bagi peserta didik kelas IV sekolah dasar.", score: 0 },
                { text: "Tidak dicantumkannya metode ceramah sebagai aktivitas utama sebelum pelaksanaan asesmen sumatif.", score: 0 },
                { text: "Ketiadaan soal uraian terbuka tentang sejarah penemuan rumus luas dan keliling bangun datar.", score: 0 }
            ]),
            exp: "<strong>Constructive Alignment</strong> (John Biggs) menuntut keselarasan segitiga antara: (1) <em>Intended Learning Outcomes</em> (tujuan), (2) <em>Teaching/Learning Activities</em> (aktivitas belajar), dan (3) <em>Assessment Tasks</em> (tugas asesmen). Menguji tujuan pemecahan masalah kontekstual hanya dengan soal hafalan rumus melanggar keselarasan konstruktif.",
            cat: "Pedagogik - Perencanaan Pembelajaran (Constructive Alignment)"
        },
        {
            type: "BINARY",
            q: "Menurut <strong>Robert Gagne</strong> dalam <em>Nine Events of Instruction</em>, setelah guru menarik perhatian siswa (<em>gaining attention</em>) dan menyampaikan tujuan pembelajaran (<em>informing learners of the objective</em>), langkah ketiga yang wajib dilakukan sebelum menyajikan materi baru adalah...",
            ans: "Merangsang ingatan kembali atas pengetahuan prasyarat (stimulating recall of prior learning)",
            opts: cleanAndValidateOptions([
                { text: "Merangsang ingatan kembali atas pengetahuan prasyarat (stimulating recall of prior learning)", score: 1 },
                { text: "Memberikan umpan balik sumatif atas hasil ujian akhir (providing feedback)", score: 0 },
                { text: "Meningkatkan retensi dan transfer pengetahuan ke konteks baru (enhancing retention and transfer)", score: 0 },
                { text: "Menilai kinerja akhir peserta didik secara mandiri (assessing performance)", score: 0 },
                { text: "Meminta siswa mempresentasikan proyek akhir di depan orang tua (eliciting performance)", score: 0 }
            ]),
            exp: "Tiga langkah pertama dalam <em>Nine Events of Instruction</em> <strong>Robert Gagne</strong> secara berurutan adalah: (1) <em>Gain attention</em>, (2) <em>Inform learners of objectives</em>, dan (3) <strong>Stimulate recall of prior learning</strong> (apersepsi untuk mengaktifkan skema awal sebelum masuk ke langkah ke-4 <em>Present the content</em>).",
            cat: "Pedagogik - Perencanaan Pembelajaran (Gagne)"
        },
        {
            type: "BINARY",
            q: "Seorang guru kelas I SD mengajarkan konsep penjumlahan \\( 4 + 3 = 7 \\) dengan menggunakan kancing warna-warni karena siswa belum mampu membayangkan operasi bilangan abstrak di dalam pikirannya. Menurut <strong>Jean Piaget</strong>, hal ini disebabkan oleh karakteristik anak tahap operasional konkret (usia 7–11 tahun), yaitu...",
            ans: "Mampu berpikir logis secara sistematis hanya apabila didukung oleh objek nyata atau situasi yang dapat diamati langsung.",
            opts: cleanAndValidateOptions([
                { text: "Mampu berpikir logis secara sistematis hanya apabila didukung oleh objek nyata atau situasi yang dapat diamati langsung.", score: 1 },
                { text: "Belum memiliki kemampuan representasi simbolik bahasa maupun angka sama sekali.", score: 0 },
                { text: "Sudah mampu menguji hipotesis abstrak dan proposisi aljabar tanpa bantuan benda konkret.", score: 0 },
                { text: "Hanya mampu belajar melalui refleks motorik tanpa melibatkan proses penalaran logis.", score: 0 },
                { text: "Mengalami egosentrisme ekstrem sehingga tidak dapat memahami sudut pandang teman.", score: 0 }
            ]),
            exp: "Pada tahap <strong>Operasional Konkret</strong> (<strong>Jean Piaget</strong>), anak SD sudah mampu melakukan operasi logis (seperti klasifikasi, seriasi, dan konservasi), tetapi penalaran tersebut masih terikat pada objek atau pengalaman konkret yang nyata.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Piaget)"
        },
        {
            type: "BINARY",
            q: "Dalam pembelajaran Bahasa Indonesia kelas IV SD, guru membentuk kelompok heterogen yang terdiri atas siswa berkemampuan membaca tinggi, sedang, dan rendah untuk berdiskusi menemukan ide pokok paragraf. Menurut <strong>Lev Vygotsky</strong>, interaksi teman sebaya (<em>peer tutoring</em>) dalam kelompok heterogen tersebut efektif karena...",
            ans: "Siswa yang lebih mahir berperan sebagai More Knowledgeable Other (MKO) yang membantu teman sebaya melampaui ZPD-nya.",
            opts: cleanAndValidateOptions([
                { text: "Siswa yang lebih mahir berperan sebagai More Knowledgeable Other (MKO) yang membantu teman sebaya melampaui ZPD-nya.", score: 1 },
                { text: "Siswa berkemampuan tinggi dapat menyelesaikan seluruh tugas kelompok tanpa perlu melibatkan anggota lain.", score: 0 },
                { text: "Interaksi sosial dapat menggantikan sepenuhnya proses internalisasi kognitif individu.", score: 0 },
                { text: "Kelompok heterogen menghilangkan kebutuhan guru untuk melakukan asesmen formatif.", score: 0 },
                { text: "Siswa berkemampuan rendah hanya meniru jawaban tanpa perlu memahami proses berpikirnya.", score: 0 }
            ]),
            exp: "Dalam teori <strong>Lev Vygotsky</strong>, <em>More Knowledgeable Other</em> (MKO) tidak harus selalu guru, melainkan dapat berupa teman sebaya yang memiliki pemahaman lebih baik untuk menjembatani dialog kognitif dalam area ZPD.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Vygotsky)"
        },
        {
            type: "BINARY",
            q: "Bu Sari menerapkan pembelajaran penemuan terbimbing (<em>guided discovery learning</em>) di kelas V SD pada topik sifat-sifat magnet. Alih-alih langsung membacakan daftar benda magnetis dan nonmagnetis, Bu Sari menyediakan berbagai benda logam dan nonlogam serta magnet batang agar siswa menguji dan mengelompokkannya sendiri. Gagasan utama yang melandasi praktik <strong>Jerome Bruner</strong> ini adalah...",
            ans: "Pengetahuan yang ditemukan sendiri melalui eksplorasi aktif akan lebih bermakna, mudah diingat, dan memicu motivasi intrinsik.",
            opts: cleanAndValidateOptions([
                { text: "Pengetahuan yang ditemukan sendiri melalui eksplorasi aktif akan lebih bermakna, mudah diingat, dan memicu motivasi intrinsik.", score: 1 },
                { text: "Siswa SD tidak mampu memahami penjelasan verbal guru sehingga semua materi harus diberikan tanpa panduan.", score: 0 },
                { text: "Pembelajaran penemuan tidak memerlukan perencanaan tujuan maupun lembar kerja dari guru.", score: 0 },
                { text: "Hafalan definisi ilmiah merupakan satu-satunya indikator keberhasilan belajar sains di sekolah dasar.", score: 0 },
                { text: "Penguatan ekstrinsik berupa hadiah fisik adalah faktor tunggal penentu keberhasilan eksplorasi.", score: 0 }
            ]),
            exp: "<strong>Jerome Bruner</strong> menekankan <em>discovery learning</em> di mana siswa secara aktif mengorganisasi dan menemukan pola/konsep melalui keterlibatan langsung, sehingga meningkatkan daya ingat (retensi), kemampuan transfer, serta motivasi intrinsik.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Bruner)"
        },
        {
            type: "BINARY",
            q: "Perhatikan tabel perbedaan dikotomi dimensi belajar menurut <strong>David Ausubel</strong> berikut:<div style='margin: 12px 0; text-align: center;'><svg width='320' height='115' viewBox='0 0 320 115' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='10' width='300' height='95' rx='6' fill='#F8FAFC' stroke='#94A3B8' stroke-width='1.5'/><line x1='160' y1='10' x2='160' y2='105' stroke='#94A3B8' stroke-width='1.5'/><line x1='10' y1='57' x2='310' y2='57' stroke='#94A3B8' stroke-width='1.5'/><text x='85' y='30' fill='#0F172A' font-size='8' font-weight='bold' text-anchor='middle'>1. Belajar Bermakna (Penerimaan)</text><text x='85' y='43' fill='#475569' font-size='7' text-anchor='middle'>Peta konsep + penjelasan terstruktur</text><text x='235' y='30' fill='#0F172A' font-size='8' font-weight='bold' text-anchor='middle'>2. Belajar Bermakna (Penemuan)</text><text x='235' y='43' fill='#475569' font-size='7' text-anchor='middle'>Eksperimen IPA mengaitkan konsep lama</text><text x='85' y='77' fill='#0F172A' font-size='8' font-weight='bold' text-anchor='middle'>3. Belajar Hafalan (Penerimaan)</text><text x='85' y='90' fill='#475569' font-size='7' text-anchor='middle'>Menghafal daftar perkalian tanpa makna</text><text x='235' y='77' fill='#0F172A' font-size='8' font-weight='bold' text-anchor='middle'>4. Belajar Hafalan (Penemuan)</text><text x='235' y='90' fill='#475569' font-size='7' text-anchor='middle'>Menebak solusi teka-teki secara acak</text></svg></div>Berdasarkan kerangka pemikiran <strong>David Ausubel</strong>, kesimpulan yang paling tepat mengenai hubungan antara belajar penerimaan (<em>reception learning</em>) dan belajar bermakna adalah...",
            ans: "Belajar penerimaan dapat menjadi sangat bermakna apabila guru menyajikan materi secara terstruktur dan mengaitkannya dengan pengetahuan awal siswa.",
            opts: cleanAndValidateOptions([
                { text: "Belajar penerimaan dapat menjadi sangat bermakna apabila guru menyajikan materi secara terstruktur dan mengaitkannya dengan pengetahuan awal siswa.", score: 1 },
                { text: "Semua bentuk belajar penerimaan melalui penjelasan guru pasti menghasilkan belajar hafalan (rote learning).", score: 0 },
                { text: "Belajar bermakna hanya dapat dicapai melalui metode penemuan bebas tanpa penjelasan guru.", score: 0 },
                { text: "Belajar hafalan lebih efektif dibandingkan belajar bermakna untuk membangun struktur kognitif jangka panjang.", score: 0 },
                { text: "Dimensi penerimaan-penemuan identik secara makna dengan dimensi hafalan-bermakna.", score: 0 }
            ]),
            exp: "<strong>David Ausubel</strong> menegaskan bahwa dimensi <em>penerimaan vs. penemuan</em> berbeda dengan dimensi <em>bermakna vs. hafalan</em>. Melalui pembelajaran ekspositori yang dirancang dengan <em>advance organizer</em>, belajar penerimaan menghasilkan pemahaman bermakna yang tinggi.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Ausubel)"
        },
        {
            type: "BINARY",
            q: "Dalam melatih siswa kelas II SD membaca lancar, guru awalnya memberikan pujian setiap kali siswa berhasil membaca satu kata dengan benar. Setelah siswa mulai terbiasa, guru hanya memberikan pujian setiap kali siswa berhasil menyelesaikan satu paragraf utuh. Dalam teori <strong>B.F. Skinner</strong>, perubahan pola pemberian penguatan dari setiap respons menjadi setelah sejumlah respons tertentu disebut...",
            ans: "Dari continuous reinforcement menuju fixed-ratio schedule reinforcement",
            opts: cleanAndValidateOptions([
                { text: "Dari continuous reinforcement menuju fixed-ratio schedule reinforcement", score: 1 },
                { text: "Dari extinction menuju classical conditioning", score: 0 },
                { text: "Dari negative punishment menuju positive punishment", score: 0 },
                { text: "Dari variable-interval menuju extinction", score: 0 },
                { text: "Dari vicarious reinforcement menuju self-regulation", score: 0 }
            ]),
            exp: "Menurut <strong>B.F. Skinner</strong>, pada tahap awal pembentukan perilaku (<em>acquisition</em>) digunakan penguatan berkelanjutan (<em>continuous reinforcement</em>), kemudian dialihkan ke jadwal penguatan berselang seperti <strong>fixed-ratio schedule</strong> (setelah jumlah respons tertentu, misal 1 paragraf) agar perilaku lebih tahan terhadap kepunahan (<em>extinction</em>).",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Skinner)"
        },
        {
            type: "BINARY",
            q: "Untuk meningkatkan efikasi diri (<em>self-efficacy</em>) siswa kelas VI SD yang sering merasa tidak mampu mengerjakan soal pecahan desimal, tindakan guru yang paling sesuai dengan empat sumber efikasi diri <strong>Albert Bandura</strong> adalah...",
            ans: "Memberikan soal berjenjang dari tingkat mudah ke sedang agar siswa mengalami keberhasilan nyata (mastery experiences).",
            opts: cleanAndValidateOptions([
                { text: "Memberikan soal berjenjang dari tingkat mudah ke sedang agar siswa mengalami keberhasilan nyata (mastery experiences).", score: 1 },
                { text: "Langsung memberikan soal olimpiade yang sangat sulit agar siswa terbiasa menghadapi tantangan berat.", score: 0 },
                { text: "Mengumumkan nilai terendah di papan pengumuman kelas sebagai peringatan keras bagi seluruh siswa.", score: 0 },
                { text: "Mengurangi seluruh tugas matematika siswa tersebut agar ia tidak pernah merasakan tekanan belajar.", score: 0 },
                { text: "Meminta orang tua mengerjakan seluruh pekerjaan rumah siswa hingga nilainya meningkat.", score: 0 }
            ]),
            exp: "<strong>Albert Bandura</strong> mengidentifikasi bahwa sumber terkuat pembentukan <em>self-efficacy</em> adalah <strong>mastery experiences</strong> (pengalaman keberhasilan langsung secara bertahap), diikuti oleh <em>vicarious experiences</em>, <em>social persuasion</em>, dan kondisi fisiologis/emosional.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Bandura)"
        },
        {
            type: "BINARY",
            q: "Seorang siswa pindahan di kelas IV SD tampak pendiam, enggan bergabung saat kerja kelompok, dan sering duduk menyendiri di pojok kelas karena khawatir ditertawakan teman-teman barunya. Menurut hierarki kebutuhan <strong>Abraham Maslow</strong>, kebutuhan yang sedang terhambat pada siswa tersebut adalah...",
            ans: "Kebutuhan akan rasa aman dan rasa memiliki-kasih sayang (safety & belongingness needs)",
            opts: cleanAndValidateOptions([
                { text: "Kebutuhan akan rasa aman dan rasa memiliki-kasih sayang (safety & belongingness needs)", score: 1 },
                { text: "Kebutuhan fisiologis dasar (physiological needs)", score: 0 },
                { text: "Kebutuhan aktualisasi diri tertinggi (self-actualization needs)", score: 0 },
                { text: "Kebutuhan estetika dan transendensi diri", score: 0 },
                { text: "Kebutuhan otonomi profesional", score: 0 }
            ]),
            exp: "Berdasarkan teori <strong>Abraham Maslow</strong>, kecemasan terhadap penolakan sosial dan rasa terasing menunjukkan belum terpenuhinya <strong>kebutuhan rasa aman psikologis (safety)</strong> dan <strong>kebutuhan sosial/rasa memiliki (love and belongingness)</strong>.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Maslow)"
        },
        {
            type: "BINARY",
            q: "Menurut teori perkembangan psikososial <strong>Erik Erikson</strong>, apabila anak pada masa prasekolah (tahap <em>Initiative vs. Guilt</em>) terlalu sering dilarang dan dimarahi saat mencoba bereksplorasi, maka dampak yang dapat terbawa hingga ia memasuki jenjang sekolah dasar adalah...",
            ans: "Munculnya perasaan bersalah yang berlebihan dan keraguan untuk mengambil inisiatif dalam kegiatan belajar maupun bermain.",
            opts: cleanAndValidateOptions([
                { text: "Munculnya perasaan bersalah yang berlebihan dan keraguan untuk mengambil inisiatif dalam kegiatan belajar maupun bermain.", score: 1 },
                { text: "Meningkatnya kepercayaan diri dan kemandirian ekstrem dalam memimpin teman sebaya.", score: 0 },
                { text: "Terbentuknya kematangan identitas diri dan arah karier sejak kelas I sekolah dasar.", score: 0 },
                { text: "Hilangnya kemampuan berbahasa reseptif serta kemampuan motorik halus.", score: 0 },
                { text: "Munculnya orientasi moral pascakonvensional secara lebih dini dibandingkan teman sebayanya.", score: 0 }
            ]),
            exp: "Dalam teori <strong>Erik Erikson</strong>, kegagalan menyelesaikan krisis tahap sebelumnya (<em>Initiative vs. Guilt</em>) menimbulkan rasa bersalah (<em>guilt</em>) yang menghambat keberanian anak untuk berinisiatif saat memasuki tahap berikutnya (<em>Industry vs. Inferiority</em>) di SD.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Erikson)"
        },
        {
            type: "BINARY",
            q: "Dalam musyawarah penyusunan kesepakatan kelas VI SD, seorang siswa berkata, <em>'Kita harus menaati jadwal piket kebersihan karena aturan itu sudah kita sepakati bersama demi kenyamanan seluruh warga kelas, dan bisa kita evaluasi bersama jika kurang efektif.'</em> Menurut <strong>Lawrence Kohlberg</strong>, pernyataan tersebut mencerminkan orientasi moral tahap...",
            ans: "Tahap 5 – Orientasi kontrak sosial dan hak individu (Pascakonvensional)",
            opts: cleanAndValidateOptions([
                { text: "Tahap 5 – Orientasi kontrak sosial dan hak individu (Pascakonvensional)", score: 1 },
                { text: "Tahap 1 – Orientasi kepatuhan dan hukuman (Prakonvensional)", score: 0 },
                { text: "Tahap 2 – Orientasi hedonisme instrumental (Prakonvensional)", score: 0 },
                { text: "Tahap 3 – Orientasi keselarasan interpersonal / anak baik (Konvensional)", score: 0 },
                { text: "Tahap 4 – Orientasi otoritas dan ketertiban mutlak (Konvensional)", score: 0 }
            ]),
            exp: "Pada <strong>Tahap 5 (Kontrak Sosial)</strong> teori <strong>Lawrence Kohlberg</strong>, aturan dipandang sebagai kesepakatan demokratis untuk kesejahteraan bersama yang bersifat fleksibel dan dapat ditinjau ulang secara rasional melalui konsensus.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Kohlberg)"
        },
        {
            type: "BINARY",
            q: "Dalam model gaya belajar <strong>David Kolb</strong>, peserta didik yang memiliki kombinasi dimensi belajar <em>Abstract Conceptualization</em> (AC) dan <em>Active Experimentation</em> (AE) serta unggul dalam menerapkan teori ke pemecahan masalah praktis termasuk tipe gaya belajar...",
            ans: "Converger",
            opts: cleanAndValidateOptions([
                { text: "Converger", score: 1 },
                { text: "Diverger", score: 0 },
                { text: "Assimilator", score: 0 },
                { text: "Accommodator", score: 0 },
                { text: "Reflector", score: 0 }
            ]),
            exp: "<strong>David Kolb</strong> membagi empat gaya belajar berdasarkan kombinasi tahapan siklus: (1) <em>Diverger</em> (CE + RO), (2) <em>Assimilator</em> (AC + RO), (3) <strong>Converger</strong> (AC + AE: kuat dalam aplikasi praktis ide/teori), dan (4) <em>Accommodator</em> (CE + AE).",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Kolb)"
        },
        {
            type: "BINARY",
            q: "Perhatikan pasangan dimensi proses kognitif dan contoh aktivitas belajar IPAS kelas VI SD berikut:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='115' viewBox='0 0 330 115' xmlns='http://www.w3.org/2000/svg'><rect x='8' y='10' width='95' height='95' rx='6' fill='#EEF2FF' stroke='#4F46E5' stroke-width='1.5'/><text x='55' y='30' fill='#312E81' font-size='9' font-weight='bold' text-anchor='middle'>Level C4</text><text x='55' y='45' fill='#1E293B' font-size='8' text-anchor='middle'>Menganalisis</text><text x='55' y='65' fill='#475569' font-size='7' text-anchor='middle'>Mengurai faktor</text><text x='55' y='76' fill='#475569' font-size='7' text-anchor='middle'>penyebab gerhana</text><rect x='117' y='10' width='95' height='95' rx='6' fill='#ECFDF5' stroke='#059669' stroke-width='1.5'/><text x='164' y='30' fill='#065F46' font-size='9' font-weight='bold' text-anchor='middle'>Level C5</text><text x='164' y='45' fill='#1E293B' font-size='8' text-anchor='middle'>Mengevaluasi</text><text x='164' y='65' fill='#475569' font-size='7' text-anchor='middle'>Menilai akurasi</text><text x='164' y='76' fill='#475569' font-size='7' text-anchor='middle'>model tata surya</text><rect x='226' y='10' width='95' height='95' rx='6' fill='#FEF3C7' stroke='#D97706' stroke-width='1.5'/><text x='273' y='30' fill='#78350F' font-size='9' font-weight='bold' text-anchor='middle'>Level C6</text><text x='273' y='45' fill='#1E293B' font-size='8' text-anchor='middle'>Mencipta</text><text x='273' y='65' fill='#475569' font-size='7' text-anchor='middle'>Merancang purwarupa</text><text x='273' y='76' fill='#475569' font-size='7' text-anchor='middle'>alat peraga rotasi</text></svg></div>Jika guru meminta siswa kelas VI SD memeriksa dan mengkritisi kelayakan argumen dalam sebuah artikel berita tentang dampak pemanasan global berdasarkan kriteria bukti ilmiah, aktivitas tersebut berada pada level...",
            ans: "C5 (Mengevaluasi / Evaluating)",
            opts: cleanAndValidateOptions([
                { text: "C5 (Mengevaluasi / Evaluating)", score: 1 },
                { text: "C2 (Memahami / Understanding)", score: 0 },
                { text: "C3 (Menerapkan / Applying)", score: 0 },
                { text: "C4 (Menganalisis / Analyzing)", score: 0 },
                { text: "C6 (Mencipta / Creating)", score: 0 }
            ]),
            exp: "Dalam <strong>Taksonomi Bloom Revisi</strong>, membuat keputusan penilaian (<em>checking</em> dan <em>critiquing</em>) berdasarkan kriteria serta standar bukti ilmiah tertentu termasuk kategori kognitif <strong>Mengevaluasi (C5)</strong>.",
            cat: "Pedagogik - Perencanaan Pembelajaran (Taksonomi Bloom Revisi)"
        },
        {
            type: "BINARY",
            q: "Perhatikan rumusan tujuan pembelajaran berikut: <em>'Peserta didik kelas III mampu mengurutkan pecahan berpenyebut sama dari yang terkecil ke terbesar setelah mengamati kartu pecahan.'</em> Komponen <strong>ABCD</strong> yang belum tercantum dalam rumusan tujuan pembelajaran tersebut adalah...",
            ans: "Degree (D) – tingkat keberhasilan atau kriteria ketepatan kinerja",
            opts: cleanAndValidateOptions([
                { text: "Degree (D) – tingkat keberhasilan atau kriteria ketepatan kinerja", score: 1 },
                { text: "Audience (A) – subjek peserta didik yang belajar", score: 0 },
                { text: "Behavior (B) – perilaku atau kemampuan terukur yang diharapkan", score: 0 },
                { text: "Condition (C) – kondisi atau media yang digunakan saat belajar", score: 0 },
                { text: "Content (C) – pokok bahasan materi pelajaran", score: 0 }
            ]),
            exp: "Pada kalimat tersebut terdapat <em>Audience</em> (peserta didik kelas III), <em>Behavior</em> (mampu mengurutkan pecahan berpenyebut sama), dan <em>Condition</em> (setelah mengamati kartu pecahan), namun belum mencantumkan <strong>Degree (D)</strong> seperti <em>'dengan tepat'</em> atau <em>'minimal 4 dari 5 soal benar'</em>.",
            cat: "Pedagogik - Perencanaan Pembelajaran (ABCD)"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka <em>Understanding by Design</em> (<strong>UbD</strong>), pemahaman mendalam peserta didik diklasifikasikan ke dalam enam sisi pemahaman (<em>Six Facets of Understanding</em>). Ketika siswa kelas V SD mampu menempatkan diri dan merasakan kesulitan masyarakat daerah kekeringan saat menulis surat ajakan hemat air, siswa tersebut menunjukkan sisi pemahaman...",
            ans: "Berempati (Empathy)",
            opts: cleanAndValidateOptions([
                { text: "Berempati (Empathy)", score: 1 },
                { text: "Menjelaskan (Explanation)", score: 0 },
                { text: "Menafsirkan (Interpretation)", score: 0 },
                { text: "Menerapkan (Application)", score: 0 },
                { text: "Pengetahuan Diri (Self-Knowledge)", score: 0 }
            ]),
            exp: "Enam sisi pemahaman dalam <strong>UbD</strong> (Wiggins & McTighe) meliputi: (1) <em>Explanation</em>, (2) <em>Interpretation</em>, (3) <em>Application</em>, (4) <em>Perspective</em>, (5) <strong>Empathy</strong> (kemampuan merasakan sudut pandang dan perasaan orang lain secara mendalam), dan (6) <em>Self-Knowledge</em>.",
            cat: "Pedagogik - Perencanaan Pembelajaran (UbD)"
        },
        {
            type: "BINARY",
            q: "Seorang guru kelas IV SD merancang pembelajaran dengan prinsip <em>Constructive Alignment</em> untuk tujuan: <em>'Peserta didik mampu menyajikan laporan hasil wawancara sederhana tentang keragaman profesi di lingkungan sekitar secara lisan.'</em> Aktivitas pembelajaran dan bentuk asesmen yang paling selaras dengan tujuan tersebut adalah...",
            ans: "Siswa berlatih menyusun daftar pertanyaan dan melakukan wawancara nyata, lalu dinilai menggunakan rubrik presentasi lisan.",
            opts: cleanAndValidateOptions([
                { text: "Siswa berlatih menyusun daftar pertanyaan dan melakukan wawancara nyata, lalu dinilai menggunakan rubrik presentasi lisan.", score: 1 },
                { text: "Siswa menyalin definisi wawancara dari buku paket, lalu mengerjakan soal isian singkat tentang jenis-jenis profesi.", score: 0 },
                { text: "Guru berceramah tentang etika mewawancarai narasumber, lalu siswa mengerjakan tes pilihan ganda tentang tanda baca.", score: 0 },
                { text: "Siswa menonton video wawancara di televisi, lalu membuat poster gambar cita-cita tanpa presentasi lisan.", score: 0 },
                { text: "Siswa menghafal teks dialog wawancara yang ditulis guru, lalu dinilai berdasarkan kerapian tulisan tangan.", score: 0 }
            ]),
            exp: "Sesuai prinsip <strong>Constructive Alignment</strong>, jika hasil belajar yang diharapkan adalah <em>menyajikan laporan hasil wawancara secara lisan</em>, maka aktivitas belajar harus memberi kesempatan praktik wawancara dan presentasi, sementara asesmennya harus mengukur unjuk kerja presentasi lisan tersebut.",
            cat: "Pedagogik - Perencanaan Pembelajaran (Constructive Alignment)"
        },
        {
            type: "BINARY",
            q: "Pada akhir pembelajaran matematika kelas III SD tentang pengukuran panjang dengan penggaris, guru memberikan soal latihan baru tentang mengukur keliling sampul buku tulis menggunakan penggaris dan mengaitkannya dengan keterampilan mengukur bingkai foto di rumah. Menurut <strong>Robert Gagne</strong>, kegiatan ini merupakan peristiwa pembelajaran ke-9, yaitu...",
            ans: "Enhancing retention and transfer (meningkatkan retensi dan transfer belajar)",
            opts: cleanAndValidateOptions([
                { text: "Enhancing retention and transfer (meningkatkan retensi dan transfer belajar)", score: 1 },
                { text: "Gaining attention (menarik perhatian peserta didik)", score: 0 },
                { text: "Presenting the stimulus (menyajikan materi pembelajaran)", score: 0 },
                { text: "Providing learning guidance (memberikan bimbingan belajar)", score: 0 },
                { text: "Informing learners of the objective (menyampaikan tujuan pembelajaran)", score: 0 }
            ]),
            exp: "Peristiwa ke-9 dalam <em>Nine Events of Instruction</em> <strong>Robert Gagne</strong> adalah <strong>enhancing retention and transfer</strong>, yakni membantu peserta didik menggeneralisasikan dan menerapkan pengetahuan atau keterampilan yang baru dikuasai ke dalam situasi maupun konteks kehidupan nyata yang berbeda.",
            cat: "Pedagogik - Perencanaan Pembelajaran (Gagne)"
        },
        {
            type: "BINARY",
            q: "Ketika siswa kelas I SD mengelompokkan balok kayu berdasarkan warna terlebih dahulu, kemudian mengelompokkan ulang balok yang sama berdasarkan bentuk (segitiga, persegi, lingkaran), kemampuan kognitif menurut <strong>Jean Piaget</strong> yang telah dikuasai siswa tersebut adalah...",
            ans: "Klasifikasi berganda dan reversibilitas (multiple classification & reversibility)",
            opts: cleanAndValidateOptions([
                { text: "Klasifikasi berganda dan reversibilitas (multiple classification & reversibility)", score: 1 },
                { text: "Animisme dan pemikiran magis (animism & magical thinking)", score: 0 },
                { text: "Permanensi objek dasar (object permanence)", score: 0 },
                { text: "Penalaran proporsional abstrak (abstract proportional reasoning)", score: 0 },
                { text: "Sentralisasi persepsi tunggal (perceptual centration)", score: 0 }
            ]),
            exp: "Kemampuan mengklasifikasikan objek berdasarkan lebih dari satu atribut (warna lalu bentuk) serta membalikkan proses pengelompokan mental (<em>reversibility</em>) menandai dimulainya tahap <strong>Operasional Konkret</strong> pada teori <strong>Jean Piaget</strong>.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Piaget)"
        },
        {
            type: "BINARY",
            q: "Seorang siswa kelas II SD sering berbicara pelan kepada dirinya sendiri (<em>private speech</em>) saat menyusun langkah-langkah menyelesaikan soal cerita penjumlahan bersusun. Berdasarkan perspektif <strong>Lev Vygotsky</strong>, sikap yang paling tepat dilakukan oleh guru adalah...",
            ans: "Membiarkan dan menghargai perilaku tersebut karena private speech merupakan alat regulasi diri kognitif yang sehat.",
            opts: cleanAndValidateOptions([
                { text: "Membiarkan dan menghargai perilaku tersebut karena private speech merupakan alat regulasi diri kognitif yang sehat.", score: 1 },
                { text: "Melarang siswa berbicara sendiri karena dianggap mengganggu konsentrasi dan menunjukkan keterlambatan berpikir.", score: 0 },
                { text: "Memindahkan tempat duduk siswa ke luar kelas hingga ia mampu berpikir dalam diam sepenuhnya.", score: 0 },
                { text: "Memberikan peringatan lisan bahwa berbicara sendiri saat mengerjakan tugas merupakan pelanggaran tata tertib.", score: 0 },
                { text: "Segera merujuk siswa ke klinik psikologi karena diduga mengalami gangguan komunikasi sosial.", score: 0 }
            ]),
            exp: "Menurut <strong>Lev Vygotsky</strong>, <em>private speech</em> (berbicara kepada diri sendiri) adalah jembatan penting dalam perkembangan kognitif anak untuk merencanakan, memandu, dan mengatur perilakunya sebelum terinternalisasi menjadi <em>inner speech</em>.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Vygotsky)"
        },
        {
            type: "BINARY",
            q: "Kurikulum spiral (<em>spiral curriculum</em>) di sekolah dasar dirancang agar konsep-konsep dasar IPAS seperti 'energi' dikenalkan secara sederhana di kelas I, diperdalam dengan eksperimen perubahan energi di kelas IV, dan dianalisis efisiensinya di kelas VI. Konsep kurikulum spiral ini dikembangkan oleh...",
            ans: "Jerome Bruner",
            opts: cleanAndValidateOptions([
                { text: "Jerome Bruner", score: 1 },
                { text: "B.F. Skinner", score: 0 },
                { text: "Abraham Maslow", score: 0 },
                { text: "Lawrence Kohlberg", score: 0 },
                { text: "Robert Gagne", score: 0 }
            ]),
            exp: "<strong>Jerome Bruner</strong> menggagas <strong>spiral curriculum</strong> berdasarkan keyakinan bahwa materi apa pun dapat diajarkan secara jujur secara intelektual kepada anak pada tahap perkembangan mana pun, dengan cara mengunjungi kembali ide-ide dasar secara berulang pada tingkat kompleksitas yang semakin tinggi.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Bruner)"
        },
        {
            type: "BINARY",
            q: "Dalam menyusun bahan ajar IPAS kelas V SD tentang ekosistem, guru menyajikan konsep umum 'Komponen Ekosistem (Biotik dan Abiotik)' terlebih dahulu, kemudian merincinya menjadi produsen, konsumen, dan pengurai, hingga contoh spesifik di ekosistem sawah. Prinsip pengorganisasian materi dari umum ke khusus menurut <strong>David Ausubel</strong> disebut...",
            ans: "Diferensiasi progresif (progressive differentiation)",
            opts: cleanAndValidateOptions([
                { text: "Diferensiasi progresif (progressive differentiation)", score: 1 },
                { text: "Rekonsiliasi integratif (integrative reconciliation)", score: 0 },
                { text: "Pengkondisian klasik (classical conditioning)", score: 0 },
                { text: "Ekuilibrasi asimilatif (assimilative equilibration)", score: 0 },
                { text: "Konseptualisasi abstrak (abstract conceptualization)", score: 0 }
            ]),
            exp: "Dalam teori belajar bermakna <strong>David Ausubel</strong>, <strong>diferensiasi progresif</strong> adalah prinsip pengembangan materi yang dimulai dari gagasan paling umum dan inklusif menuju rincian-rincian yang lebih spesifik.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Ausubel)"
        },
        {
            type: "BINARY",
            q: "Dalam pembelajaran menulis tegak bersambung di kelas II SD, guru memecah keterampilan kompleks menjadi langkah-langkah kecil: (1) memegang pensil dengan benar, (2) menulis huruf lepas rapi, (3) merangkai dua huruf, hingga (4) menulis satu kalimat lengkap, serta memberikan penguatan pada setiap tahap kemajuan. Teknik modifikasi perilaku menurut <strong>B.F. Skinner</strong> ini dikenal sebagai...",
            ans: "Shaping (pembentukan perilaku bertahap)",
            opts: cleanAndValidateOptions([
                { text: "Shaping (pembentukan perilaku bertahap)", score: 1 },
                { text: "Extinction (penghapusan perilaku)", score: 0 },
                { text: "Generalization (generalisasi stimulus)", score: 0 },
                { text: "Spontaneous recovery (pemulihan spontan)", score: 0 },
                { text: "Time-out (pengasingan sementara)", score: 0 }
            ]),
            exp: "<strong>Shaping</strong> (<em>method of successive approximations</em>) dalam teori <strong>B.F. Skinner</strong> adalah strategi mengajarkan perilaku kompleks dengan memperkuat setiap langkah kecil yang semakin mendekati perilaku target akhir.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Skinner)"
        },
        {
            type: "BINARY",
            q: "Perhatikan skema determinisme timbal balik (<em>Reciprocal Determinism</em>) menurut <strong>Albert Bandura</strong> berikut:<div style='margin: 12px 0; text-align: center;'><svg width='300' height='120' viewBox='0 0 300 120' xmlns='http://www.w3.org/2000/svg'><rect x='100' y='8' width='100' height='28' rx='6' fill='#4F46E5'/><text x='150' y='25' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>Faktor Personal (P)</text><rect x='15' y='80' width='105' height='28' rx='6' fill='#059669'/><text x='67' y='97' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>Perilaku (B)</text><rect x='180' y='80' width='105' height='28' rx='6' fill='#D97706'/><text x='232' y='97' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>Lingkungan (E)</text><line x1='115' y1='38' x2='75' y2='78' stroke='#334155' stroke-width='1.8'/><line x1='185' y1='38' x2='225' y2='78' stroke='#334155' stroke-width='1.8'/><line x1='122' y1='94' x2='178' y2='94' stroke='#334155' stroke-width='1.8'/></svg></div>Implikasi utama konsep <em>reciprocal determinism</em> <strong>Albert Bandura</strong> bagi guru SD dalam menumbuhkan budaya literasi membaca di kelas adalah...",
            ans: "Menyediakan pojok baca yang menarik (lingkungan), menumbuhkan keyakinan diri membaca (personal), dan membiasakan jadwal membaca rutin (perilaku) secara simultan.",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan pojok baca yang menarik (lingkungan), menumbuhkan keyakinan diri membaca (personal), dan membiasakan jadwal membaca rutin (perilaku) secara simultan.", score: 1 },
                { text: "Hanya berfokus memperbanyak koleksi buku di perpustakaan tanpa memperhatikan minat maupun kebiasaan membaca siswa.", score: 0 },
                { text: "Menyerahkan sepenuhnya minat membaca pada bakat bawaan siswa karena lingkungan tidak memengaruhi perilaku.", score: 0 },
                { text: "Mewajibkan siswa merangkum 10 buku per minggu tanpa menyediakan buku yang sesuai tingkat perkembangan mereka.", score: 0 },
                { text: "Menghilangkan kegiatan membaca bersama karena perilaku belajar hanya ditentukan oleh faktor genetik.", score: 0 }
            ]),
            exp: "<strong>Albert Bandura</strong> menjelaskan bahwa perkembangan dan perilaku manusia merupakan hasil interaksi tiga arah yang saling memengaruhi antara <strong>Faktor Personal</strong> (kognisi, keyakinan), <strong>Perilaku</strong>, dan <strong>Lingkungan</strong>.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Bandura)"
        },
        {
            type: "BINARY",
            q: "Dalam pembelajaran proyek (<em>Project-Based Learning</em>) di kelas VI SD, guru memberi kebebasan kepada siswa memilih media penyajian kampanye pelestarian lingkungan (poster digital, komik, atau lagu) sesuai bakat masing-masing, serta memberikan ruang apresiasi karya. Menurut <strong>Abraham Maslow</strong>, fasilitasi ini mendukung pemenuhan kebutuhan tingkat...",
            ans: "Penghargaan dan aktualisasi diri (esteem & self-actualization needs)",
            opts: cleanAndValidateOptions([
                { text: "Penghargaan dan aktualisasi diri (esteem & self-actualization needs)", score: 1 },
                { text: "Fisiologis dan perlindungan fisik dasar (physiological & safety needs)", score: 0 },
                { text: "Kepatuhan otoritas dan penghindaran hukuman", score: 0 },
                { text: "Asimilasi sensorimotor dan konservasi massa", score: 0 },
                { text: "Penguatan jadwal rasio tetap", score: 0 }
            ]),
            exp: "Ketika kebutuhan dasar siswa telah terpenuhi, pemberian otonomi berkarya sesuai potensi unik dan pengakuan atas prestasi memfasilitasi <strong>kebutuhan penghargaan (esteem)</strong> dan <strong>aktualisasi diri (self-actualization)</strong> dalam piramida <strong>Abraham Maslow</strong>.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Maslow)"
        },
        {
            type: "BINARY",
            q: "Seorang siswa kelas VI SD yang mulai memasuki masa pubertas awal tampak sangat sensitif terhadap penampilan fisiknya dan sering bertanya-tanya mengenai peran serta minat dirinya di masa depan. Menurut teori psikososial <strong>Erik Erikson</strong>, siswa tersebut mulai memasuki transisi menuju tahap krisis...",
            ans: "Identity vs. Role Confusion (Identitas vs. Kebingungan Peran)",
            opts: cleanAndValidateOptions([
                { text: "Identity vs. Role Confusion (Identitas vs. Kebingungan Peran)", score: 1 },
                { text: "Trust vs. Mistrust (Kepercayaan vs. Ketidakpercayaan)", score: 0 },
                { text: "Autonomy vs. Shame and Doubt (Otonomi vs. Rasa Malu dan Ragu)", score: 0 },
                { text: "Intimacy vs. Isolation (Keintiman vs. Isolasi)", score: 0 },
                { text: "Generativity vs. Stagnation (Generativitas vs. Stagnasi)", score: 0 }
            ]),
            exp: "Memasuki usia 12 tahun ke atas (akhir SD menuju SMP/remaja), peserta didik mulai bertransisi dari <em>Industry vs. Inferiority</em> ke tahap <strong>Identity vs. Role Confusion</strong> (<strong>Erik Erikson</strong>), yang ditandai pencarian jati diri, minat, dan peran sosial.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Erikson)"
        },
        {
            type: "BINARY",
            q: "Seorang siswa kelas IV SD mau membantu temannya membawakan buku ke ruang guru hanya karena berharap besok temannya tersebut mau meminjamkan pensil warna kepadanya. Dalam teori perkembangan moral <strong>Lawrence Kohlberg</strong>, motivasi tersebut termasuk pada...",
            ans: "Prakonvensional – Tahap 2 (Orientasi relativis-instrumental / pertukaran timbal balik)",
            opts: cleanAndValidateOptions([
                { text: "Prakonvensional – Tahap 2 (Orientasi relativis-instrumental / pertukaran timbal balik)", score: 1 },
                { text: "Prakonvensional – Tahap 1 (Orientasi kepatuhan dan hukuman)", score: 0 },
                { text: "Konvensional – Tahap 3 (Orientasi interpersonal / anak manis)", score: 0 },
                { text: "Konvensional – Tahap 4 (Orientasi hukum dan ketertiban)", score: 0 },
                { text: "Pascakonvensional – Tahap 5 (Orientasi kontrak sosial)", score: 0 }
            ]),
            exp: "Pada <strong>Tahap 2 (Instrumental-Relativist Orientation)</strong> teori <strong>Lawrence Kohlberg</strong>, tindakan dinilai benar apabila memenuhi kebutuhan pribadi dan didasari prinsip pertukaran timbal balik yang pragmatis (<em>'jika saya membantumu, kamu akan membalas membantu saya'</em>).",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Kohlberg)"
        },
        {
            type: "BINARY",
            q: "Dalam perencanaan pembelajaran menggunakan <strong>Taksonomi Bloom Revisi</strong>, guru kelas IV SD ingin merancang tujuan pembelajaran pada dimensi <strong>Pengetahuan Metakognitif</strong> (<em>Metacognitive Knowledge</em>). Rumusan tujuan pembelajaran yang paling tepat adalah...",
            ans: "Peserta didik mampu mengevaluasi strategi membaca pemahaman yang paling efektif bagi dirinya saat menemukan kosakata sulit.",
            opts: cleanAndValidateOptions([
                { text: "Peserta didik mampu mengevaluasi strategi membaca pemahaman yang paling efektif bagi dirinya saat menemukan kosakata sulit.", score: 1 },
                { text: "Peserta didik mampu menyebutkan nama-nama ibu kota provinsi di Pulau Jawa secara berurutan.", score: 0 },
                { text: "Peserta didik mampu menghitung luas segitiga menggunakan rumus \\( L = \\frac{1}{2} \\times a \\times t \\).", score: 0 },
                { text: "Peserta didik mampu mengklasifikasikan hewan berdasarkan jenis makanannya menjadi herbivora, karnivora, dan omnivora.", score: 0 },
                { text: "Peserta didik mampu mempraktikkan langkah-langkah mencangkok tanaman mangga sesuai urutan prosedur.", score: 0 }
            ]),
            exp: "<strong>Pengetahuan Metakognitif</strong> dalam Taksonomi Bloom Revisi mencakup pengetahuan tentang kognisi secara umum serta kesadaran dan pengaturan strategi belajar diri sendiri (seperti mengevaluasi efektivitas strategi membaca milik sendiri).",
            cat: "Pedagogik - Perencanaan Pembelajaran (Taksonomi Bloom Revisi)"
        },
        {
            type: "BINARY",
            q: "Perhatikan rumusan tujuan pembelajaran berikut: <em>'Setelah melakukan pengamatan terhadap gambar rantai makanan (C), peserta didik kelas V (A) dapat menganalisis dampak kepunahan salah satu komponen biotik terhadap keseimbangan ekosistem (B) secara logis dan lengkap sesuai rubrik (D).'</em> Frasa yang berfungsi sebagai <strong>Behavior (B)</strong> pada tujuan tersebut adalah...",
            ans: "Dapat menganalisis dampak kepunahan salah satu komponen biotik terhadap keseimbangan ekosistem",
            opts: cleanAndValidateOptions([
                { text: "Dapat menganalisis dampak kepunahan salah satu komponen biotik terhadap keseimbangan ekosistem", score: 1 },
                { text: "Setelah melakukan pengamatan terhadap gambar rantai makanan", score: 0 },
                { text: "Peserta didik kelas V", score: 0 },
                { text: "Secara logis dan lengkap sesuai rubrik", score: 0 },
                { text: "Gambar rantai makanan dan komponen biotik", score: 0 }
            ]),
            exp: "Komponen <strong>Behavior (B)</strong> dalam format ABCD merupakan kombinasi kata kerja operasional terukur (<em>menganalisis</em>) dan objek materi (<em>dampak kepunahan salah satu komponen biotik terhadap keseimbangan ekosistem</em>).",
            cat: "Pedagogik - Perencanaan Pembelajaran (ABCD)"
        },
        {
            type: "BINARY",
            q: "Dalam tahap 1 kerangka <em>Understanding by Design</em> (<strong>UbD</strong>), guru merumuskan <em>Essential Questions</em> (pertanyaan esensial) untuk unit pembelajaran pecahan di kelas IV SD. Contoh pertanyaan esensial yang paling tepat sesuai kriteria <strong>UbD</strong> adalah...",
            ans: "Mengapa kita membutuhkan bilangan pecahan dalam kehidupan sehari-hari ketika bilangan bulat saja tidak cukup?",
            opts: cleanAndValidateOptions([
                { text: "Mengapa kita membutuhkan bilangan pecahan dalam kehidupan sehari-hari ketika bilangan bulat saja tidak cukup?", score: 1 },
                { text: "Berapakah hasil penjumlahan dari \\( \\frac{1}{4} + \\frac{2}{4} \\)?", score: 0 },
                { text: "Apa nama bilangan yang terletak di bagian atas tanda garis pecahan?", score: 0 },
                { text: "Bagaimana cara menyamakan penyebut dua pecahan menggunakan KPK?", score: 0 },
                { text: "Berapa banyak potongan pizza jika satu loyang dibagi menjadi 8 bagian sama besar?", score: 0 }
            ]),
            exp: "Dalam <strong>UbD</strong>, <em>Essential Questions</em> bersifat terbuka, menggugah rasa ingin tahu mendalam, tidak memiliki satu jawaban faktual singkat, serta mendorong transfer pemahaman konseptual lintas situasi.",
            cat: "Pedagogik - Perencanaan Pembelajaran (UbD)"
        },
        {
            type: "BINARY",
            q: "Pada tahap 3 <em>Understanding by Design</em> (<strong>UbD</strong>), Wiggins & McTighe memperkenalkan prinsip <strong>WHERETO</strong> untuk merancang pengalaman belajar. Huruf <strong>'H'</strong> (<em>Hook and Hold</em>) dalam prinsip tersebut diwujudkan oleh guru SD melalui kegiatan...",
            ans: "Menyajikan fenomena unik atau teka-teki kontekstual di awal pelajaran untuk memancing rasa ingin tahu dan mempertahankan keterlibatan siswa.",
            opts: cleanAndValidateOptions([
                { text: "Menyajikan fenomena unik atau teka-teki kontekstual di awal pelajaran untuk memancing rasa ingin tahu dan mempertahankan keterlibatan siswa.", score: 1 },
                { text: "Memberikan pekerjaan rumah sebanyak 30 soal setiap hari agar siswa menghafal rumus di rumah.", score: 0 },
                { text: "Membacakan daftar tata tertib ujian akhir semester sebelum menyampaikan materi baru.", score: 0 },
                { text: "Mengelompokkan siswa berdasarkan nilai rapor semester lalu tanpa memberi kesempatan refleksi.", score: 0 },
                { text: "Menyampaikan seluruh ringkasan materi secara cepat agar jam pelajaran segera berakhir.", score: 0 }
            ]),
            exp: "Dalam akronim <strong>WHERETO</strong> pada tahap 3 <strong>UbD</strong>: <strong>W</strong> (<em>Where & Why</em>), <strong>H</strong> (<em>Hook and Hold</em>: memikat dan mempertahankan perhatian siswa sejak awal), <strong>E</strong> (<em>Equip</em>), <strong>R</strong> (<em>Rethink & Revise</em>), <strong>E</strong> (<em>Evaluate</em>), <strong>T</strong> (<em>Tailored</em>), dan <strong>O</strong> (<em>Organized</em>).",
            cat: "Pedagogik - Perencanaan Pembelajaran (UbD)"
        },
        {
            type: "BINARY",
            q: "Perhatikan segitiga keselarasan <em>Constructive Alignment</em> (<strong>John Biggs</strong>) berikut:<div style='margin: 12px 0; text-align: center;'><svg width='310' height='120' viewBox='0 0 310 120' xmlns='http://www.w3.org/2000/svg'><rect x='95' y='8' width='120' height='26' rx='6' fill='#4F46E5'/><text x='155' y='24' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>Tujuan Pembelajaran (ILO)</text><rect x='10' y='82' width='125' height='26' rx='6' fill='#059669'/><text x='72' y='98' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>Aktivitas Belajar (TLA)</text><rect x='175' y='82' width='125' height='26' rx='6' fill='#D97706'/><text x='237' y='98' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>Tugas Asesmen (AT)</text><line x1='125' y1='36' x2='80' y2='80' stroke='#334155' stroke-width='2'/><line x1='185' y1='36' x2='230' y2='80' stroke='#334155' stroke-width='2'/><line x1='137' y1='95' x2='173' y2='95' stroke='#334155' stroke-width='2'/></svg></div>Menurut <strong>John Biggs</strong>, mengapa komponen ini disebut <em>'Constructive'</em> dan <em>'Alignment'</em>?",
            ans: "Constructive berarti siswa membangun sendiri maknanya melalui aktivitas belajar aktif, sedangkan alignment berarti guru menyelaraskan aktivitas dan asesmen dengan kata kerja pada tujuan.",
            opts: cleanAndValidateOptions([
                { text: "Constructive berarti siswa membangun sendiri maknanya melalui aktivitas belajar aktif, sedangkan alignment berarti guru menyelaraskan aktivitas dan asesmen dengan kata kerja pada tujuan.", score: 1 },
                { text: "Constructive berarti guru membangun gedung sekolah baru, sedangkan alignment berarti penataan barisan meja siswa secara lurus.", score: 0 },
                { text: "Constructive berarti penyusunan soal pilihan ganda bertingkat, sedangkan alignment berarti penyeragaman nilai seluruh siswa.", score: 0 },
                { text: "Constructive berarti guru menyampaikan ceramah terstruktur, sedangkan alignment berarti siswa mencatat seluruh ucapan guru.", score: 0 },
                { text: "Constructive berarti pemberian penguatan positif, sedangkan alignment berarti penghapusan asesmen formatif di kelas.", score: 0 }
            ]),
            exp: "<strong>John Biggs</strong> memadukan teori konstruktivisme (<strong>Constructive</strong>: peserta didik mengonstruksi pemahaman melalui apa yang mereka lakukan) dengan desain kurikulum sistemik (<strong>Alignment</strong>: keselarasan kata kerja operasional antara tujuan, proses belajar, dan asesmen).",
            cat: "Pedagogik - Perencanaan Pembelajaran (Constructive Alignment)"
        },
        {
            type: "BINARY",
            q: "Dalam <em>Nine Events of Instruction</em> <strong>Robert Gagne</strong>, setelah guru menyajikan materi pelajaran (<em>presenting the stimulus</em>) pada pembelajaran cara menentukan keliling lingkaran di kelas VI SD, langkah ke-5 (<em>providing learning guidance</em>) yang tepat dilakukan guru adalah...",
            ans: "Memberikan contoh langkah pengerjaan beranotasi, petunjuk visual jari-jari dan diameter, serta strategi menghindari kesalahan umum.",
            opts: cleanAndValidateOptions([
                { text: "Memberikan contoh langkah pengerjaan beranotasi, petunjuk visual jari-jari dan diameter, serta strategi menghindari kesalahan umum.", score: 1 },
                { text: "Langsung membagikan lembar ujian sumatif tanpa memberi kesempatan siswa berlatih terlebih dahulu.", score: 0 },
                { text: "Menutup pelajaran dengan berdoa dan meminta siswa mempelajari bab berikutnya di rumah.", score: 0 },
                { text: "Menampilkan video animasi pembuka yang tidak berkaitan dengan materi untuk menarik perhatian awal.", score: 0 },
                { text: "Memberikan nilai rapor akhir semester berdasarkan kehadiran siswa selama satu bulan.", score: 0 }
            ]),
            exp: "Peristiwa ke-5 dalam urutan <strong>Robert Gagne</strong> adalah <strong>providing learning guidance</strong> (memberikan bimbingan belajar/<em>scaffolding</em> berupa contoh terpandu, analogi, atau petunjuk strategi) sebelum meminta siswa mempraktikkan kinerja pada peristiwa ke-6 (<em>eliciting performance</em>).",
            cat: "Pedagogik - Perencanaan Pembelajaran (Gagne)"
        },
        {
            type: "BINARY",
            q: "Ketika siswa kelas IV SD mempelajari topik baru tentang siklus air yang bertentangan dengan anggapan awalnya bahwa air hujan berasal dari tangki raksasa di langit, terjadi ketidakseimbangan kognitif dalam pikirannya hingga ia menyesuaikan struktur pengetahuannya dengan konsep evaporasi dan kondensasi. Menurut <strong>Jean Piaget</strong>, proses penyesuaian struktur kognitif tersebut adalah...",
            ans: "Akomodasi dan ekuilibrasi (accommodation & equilibration)",
            opts: cleanAndValidateOptions([
                { text: "Akomodasi dan ekuilibrasi (accommodation & equilibration)", score: 1 },
                { text: "Asimilasi murni tanpa perubahan skema", score: 0 },
                { text: "Pengkondisian operan dan penguatan negatif", score: 0 },
                { text: "Imitasi motorik dan observasi vikarius", score: 0 },
                { text: "Diferensiasi progresif dan subsumsi derivatif", score: 0 }
            ]),
            exp: "Menurut <strong>Jean Piaget</strong>, ketika skema lama tidak memadai untuk menjelaskan fenomena baru, timbul konflik kognitif (<em>disequilibrium</em>) yang mendorong proses <strong>akomodasi</strong> (memodifikasi skema lama atau membentuk skema baru) hingga tercapai keseimbangan kognitif baru (<strong>ekuilibrasi</strong>).",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Piaget)"
        },
        {
            type: "BINARY",
            q: "Seorang guru kelas III SD menggunakan permainan tradisional daerah dan cerita rakyat setempat sebagai konteks pembelajaran berhitung dan budi pekerti. Pilihan pedagogis ini sangat selaras dengan pandangan <strong>Lev Vygotsky</strong> karena...",
            ans: "Perkembangan kognitif anak tidak dapat dipisahkan dari konteks sosial, budaya, dan perangkat simbolik di lingkungannya.",
            opts: cleanAndValidateOptions([
                { text: "Perkembangan kognitif anak tidak dapat dipisahkan dari konteks sosial, budaya, dan perangkat simbolik di lingkungannya.", score: 1 },
                { text: "Kematangan biologis otak merupakan satu-satunya faktor yang menentukan kemampuan berhitung anak.", score: 0 },
                { text: "Permainan tradisional menghilangkan kebutuhan akan bimbingan bahasa dari orang dewasa.", score: 0 },
                { text: "Belajar terjadi secara optimal apabila anak diisolasi dari interaksi budaya di sekitarnya.", score: 0 },
                { text: "Stimulus dan respons mekanis bekerja identik tanpa dipengaruhi latar belakang budaya siswa.", score: 0 }
            ]),
            exp: "Teori sosiokultural <strong>Lev Vygotsky</strong> menegaskan bahwa fungsi mental tingkat tinggi berawal dari interaksi sosial dan dimediasi oleh alat-alat budaya (bahasa, artefak budaya, permainan lokal).",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Vygotsky)"
        },
        {
            type: "BINARY",
            q: "Dalam teori belajar <strong>Jerome Bruner</strong>, terdapat empat tema utama dalam proses pendidikan, salah satunya adalah pentingnya <strong>struktur pengetahuan</strong> (<em>structure of knowledge</em>). Makna utama tema tersebut bagi guru SD adalah...",
            ans: "Guru perlu membantu siswa memahami ide-ide pokok dan hubungan antar-konsep fundamental daripada sekadar menghafal fakta terpisah.",
            opts: cleanAndValidateOptions([
                { text: "Guru perlu membantu siswa memahami ide-ide pokok dan hubungan antar-konsep fundamental daripada sekadar menghafal fakta terpisah.", score: 1 },
                { text: "Guru harus mengajarkan istilah-istilah teknis perguruan tinggi sejak kelas I sekolah dasar.", score: 0 },
                { text: "Guru sebaiknya menghindari penggunaan alat peraga visual agar siswa langsung berpikir simbolik.", score: 0 },
                { text: "Struktur pengetahuan hanya relevan untuk mata pelajaran matematika dan tidak berlaku untuk seni atau bahasa.", score: 0 },
                { text: "Fakta-fakta terpisah lebih mudah ditransfer ke masalah baru dibandingkan prinsip dasar suatu disiplin ilmu.", score: 0 }
            ]),
            exp: "<strong>Jerome Bruner</strong> menyatakan bahwa penguasaan <strong>struktur fundamental</strong> suatu bidang ilmu membuat materi lebih mudah dipahami, mencegah lupa (memperkuat retensi), serta memungkinkan transfer belajar ke situasi baru.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Bruner)"
        },
        {
            type: "BINARY",
            q: "Sebelum memulai pembelajaran tema 'Pahlawanku' di kelas IV SD, guru melakukan asesmen diagnostik awal untuk memetakan pengetahuan awal siswa. Menurut <strong>David Ausubel</strong>, langkah ini merupakan faktor tunggal terpenting yang memengaruhi belajar karena...",
            ans: "Apa yang sudah diketahui peserta didik menjadi titik jangkar utama bagi asimilasi informasi baru yang akan dipelajari.",
            opts: cleanAndValidateOptions([
                { text: "Apa yang sudah diketahui peserta didik menjadi titik jangkar utama bagi asimilasi informasi baru yang akan dipelajari.", score: 1 },
                { text: "Nilai asesmen awal dapat langsung dijadikan nilai akhir rapor tanpa perlu proses pembelajaran.", score: 0 },
                { text: "Siswa yang belum memiliki pengetahuan awal harus dikembalikan ke tingkat kelas sebelumnya.", score: 0 },
                { text: "Pengetahuan awal menentukan tipe jadwal penguatan rasio variabel yang akan diberikan guru.", score: 0 },
                { text: "Asesmen diagnostik bertujuan menyamakan seluruh latar belakang keluarga peserta didik.", score: 0 }
            ]),
            exp: "<strong>David Ausubel</strong> terkenal dengan pernyataannya: <em>'Faktor tunggal yang paling penting yang memengaruhi belajar adalah apa yang sudah diketahui oleh peserta didik; pastikan hal itu dan ajarlah ia sesuai dengan itu.'</em>",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Ausubel)"
        },
        {
            type: "BINARY",
            q: "Saat siswa kelas I SD mulai terbiasa mengacungkan tangan sebelum berbicara di kelas setelah sebelumnya selalu mendapat penguatan pujian dari guru, guru kemudian menghentikan pemberian pujian sama sekali selama berminggu-minggu sehingga perilaku mengacungkan tangan perlahan menurun. Dalam teori <strong>B.F. Skinner</strong>, fenomena penurunan perilaku akibat dihentikannya penguatan disebut...",
            ans: "Extinction (pemadaman / kepunahan perilaku)",
            opts: cleanAndValidateOptions([
                { text: "Extinction (pemadaman / kepunahan perilaku)", score: 1 },
                { text: "Positive reinforcement (penguatan positif)", score: 0 },
                { text: "Negative reinforcement (penguatan negatif)", score: 0 },
                { text: "Stimulus discrimination (diskriminasi stimulus)", score: 0 },
                { text: "Observational modeling (pemodelan observasional)", score: 0 }
            ]),
            exp: "Dalam <em>operant conditioning</em> <strong>B.F. Skinner</strong>, <strong>extinction</strong> terjadi ketika suatu perilaku yang sebelumnya diperkuat tidak lagi diikuti oleh konsekuensi penguat, sehingga frekuensi perilaku tersebut berangsur-angsur berkurang hingga hilang.",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Skinner)"
        },
        {
            type: "BINARY",
            q: "Menurut <strong>Albert Bandura</strong>, agar pembelajaran melalui pemodelan (<em>observational learning</em>) berhasil mengubah perilaku siswa SD secara efektif, peserta didik harus melewati empat proses kognitif secara berurutan, yaitu...",
            ans: "Attention (perhatian) – Retention (penyimpanan ingatan) – Reproduction (reproduksi motorik) – Motivation (motivasi)",
            opts: cleanAndValidateOptions([
                { text: "Attention (perhatian) – Retention (penyimpanan ingatan) – Reproduction (reproduksi motorik) – Motivation (motivasi)", score: 1 },
                { text: "Motivation (motivasi) – Reproduction (reproduksi) – Attention (perhatian) – Extinction (pemadaman)", score: 0 },
                { text: "Enactive (enaktif) – Iconic (ikonik) – Symbolic (simbolik) – Equilibration (ekuilibrasi)", score: 0 },
                { text: "Concrete Experience – Reflective Observation – Abstract Conceptualization – Active Experimentation", score: 0 },
                { text: "Sensory – Preoperational – Concrete Operational – Formal Operational", score: 0 }
            ]),
            exp: "<strong>Albert Bandura</strong> merumuskan empat sub-proses dalam <em>observational learning</em>: (1) <strong>Attention</strong> (memperhatikan model), (2) <strong>Retention</strong> (menyimpan representasi perilaku dalam memori), (3) <strong>Reproduction</strong> (mampu mempraktikkan perilaku), dan (4) <strong>Motivation</strong> (dorongan untuk menampilkan perilaku tersebut).",
            cat: "Pedagogik - Teori Belajar & Perkembangan (Bandura)"
        },
        {
            type: "BINARY",
            q: "Perhatikan pernyataan tujuan pembelajaran berikut: <em>'Peserta didik kelas VI mampu menyusun teks eksplanasi ilmiah tentang terjadinya gerhana bulan berdasarkan hasil pengamatan simulasi dengan struktur pernyataan umum, deretan penjelas, dan interpretasi secara runtut.'</em> Dalam <strong>Taksonomi Bloom Revisi</strong>, proses kognitif tertinggi yang dituntut oleh rumusan tersebut berada pada level...",
            ans: "C6 (Mencipta / Creating)",
            opts: cleanAndValidateOptions([
                { text: "C6 (Mencipta / Creating)", score: 1 },
                { text: "C1 (Mengingat / Remembering)", score: 0 },
                { text: "C2 (Memahami / Understanding)", score: 0 },
                { text: "C3 (Menerapkan / Applying)", score: 0 },
                { text: "C4 (Menganalisis / Analyzing)", score: 0 }
            ]),
            exp: "Menyusun atau memproduksi sebuah karya tulis utuh yang terorganisasi berdasarkan hasil pengamatan (<em>producing/constructing</em>) dalam <strong>Taksonomi Bloom Revisi</strong> berada pada tingkat kognitif puncak, yaitu <strong>Mencipta (C6)</strong>.",
            cat: "Pedagogik - Perencanaan Pembelajaran (Taksonomi Bloom Revisi)"
        },
        {
            type: "BINARY",
            q: "Dalam penyusunan RPP/Modul Ajar dengan kaidah <strong>ABCD</strong>, mengapa penggunaan kata kerja seperti <em>'memahami'</em> atau <em>'mengetahui'</em> pada komponen <strong>Behavior (B)</strong> sebaiknya dihindari?",
            ans: "Karena kata kerja tersebut bersifat abstrak dan tidak dapat diamati maupun diukur secara langsung melalui asesmen kinerja siswa.",
            opts: cleanAndValidateOptions([
                { text: "Karena kata kerja tersebut bersifat abstrak dan tidak dapat diamati maupun diukur secara langsung melalui asesmen kinerja siswa.", score: 1 },
                { text: "Karena kata kerja tersebut hanya boleh digunakan untuk mata pelajaran pendidikan jasmani dan seni budaya.", score: 0 },
                { text: "Karena kata kerja tersebut sudah mencakup komponen Condition dan Degree secara otomatis.", score: 0 },
                { text: "Karena kata kerja tersebut melanggar aturan penulisan kalimat efektif dalam bahasa Indonesia.", score: 0 },
                { text: "Karena kata kerja tersebut hanya berlaku untuk peserta didik jenjang sekolah menengah atas.", score: 0 }
            ]),
            exp: "Prinsip utama komponen <strong>Behavior (B)</strong> dalam model <strong>ABCD</strong> adalah <em>observable and measurable</em> (dapat diamati dan diukur). Kata kerja non-operasional seperti <em>memahami</em> harus dijabarkan menjadi kata kerja operasional seperti <em>menjelaskan</em>, <em>mengklasifikasikan</em>, atau <em>membandingkan</em>.",
            cat: "Pedagogik - Perencanaan Pembelajaran (ABCD)"
        },
        {
            type: "BINARY",
            q: "Pada tahap 2 kerangka <em>Understanding by Design</em> (<strong>UbD</strong>), Wiggins & McTighe menyarankan perancangan tugas kinerja autentik menggunakan kerangka <strong>GRASPS</strong>. Jika guru kelas V SD merancang proyek pembuatan buklet panduan evakuasi bencana gempa bumi untuk warga sekolah, komponen <strong>'A'</strong> (<em>Audience</em>) dalam GRASPS merujuk pada...",
            ans: "Seluruh warga sekolah (siswa, guru, dan tenaga kependidikan) yang akan membaca dan menggunakan buklet panduan tersebut.",
            opts: cleanAndValidateOptions([
                { text: "Seluruh warga sekolah (siswa, guru, dan tenaga kependidikan) yang akan membaca dan menggunakan buklet panduan tersebut.", score: 1 },
                { text: "Peran siswa sebagai anggota tim siaga bencana cilik sekolah.", score: 0 },
                { text: "Situasi simulasi terjadinya gempa bumi saat jam pelajaran berlangsung.", score: 0 },
                { text: "Produk berupa buklet bergambar langkah penyelamatan diri saat gempa.", score: 0 },
                { text: "Standar kelengkapan informasi dan kejelasan ilustrasi pada rubrik penilaian.", score: 0 }
            ]),
            exp: "Akronim <strong>GRASPS</strong> dalam asesmen autentik <strong>UbD</strong> terdiri atas: <strong>G</strong>oal (tujuan), <strong>R</strong>ole (peran), <strong>A</strong>udience (sasaran/khalayak pengguna karya), <strong>S</strong>ituation (situasi/konteks), <strong>P</strong>roduct/Performance (produk/kinerja), dan <strong>S</strong>tandards (kriteria keberhasilan).",
            cat: "Pedagogik - Perencanaan Pembelajaran (UbD)"
        },
        {
            type: "BINARY",
            q: "Dalam sebuah kelas IV SD yang menerapkan prinsip <em>Constructive Alignment</em>, guru mendapati bahwa seluruh aktivitas belajar sudah mengajak siswa melakukan percobaan menguji sifat cahaya merambat lurus dan menembus benda bening. Namun pada saat ulangan, guru memberi soal esai yang meminta siswa menghafal nama ilmuwan penemu teori gelombang cahaya. Langkah perbaikan yang paling tepat agar terjadi keselarasan konstruktif adalah...",
            ans: "Mengganti soal hafalan tokoh dengan tugas asesmen berbasis kasus atau eksperimen prediksi lintasan cahaya pada berbagai medium.",
            opts: cleanAndValidateOptions([
                { text: "Mengganti soal hafalan tokoh dengan tugas asesmen berbasis kasus atau eksperimen prediksi lintasan cahaya pada berbagai medium.", score: 1 },
                { text: "Menghapus kegiatan percobaan sifat cahaya di kelas dan menggantinya dengan membaca biografi ilmuwan fisika.", score: 0 },
                { text: "Tetap mempertahankan soal hafalan tokoh karena lebih mudah dikoreksi oleh guru secara objektif.", score: 0 },
                { text: "Menambahkan bonus nilai bagi siswa yang hafal tanggal lahir ilmuwan penemu teori cahaya.", score: 0 },
                { text: "Menghilangkan seluruh bentuk asesmen sumatif agar siswa tidak merasa terbebani saat belajar sains.", score: 0 }
            ]),
            exp: "Berdasarkan prinsip <strong>Constructive Alignment</strong> (John Biggs), tugas asesmen harus langsung mengukur kemampuan yang dilatihkan dalam aktivitas belajar dan dirumuskan dalam tujuan pembelajaran (yakni menganalisis/memprediksi sifat cahaya, bukan menghafal biografi tokoh).",
            cat: "Pedagogik - Perencanaan Pembelajaran (Constructive Alignment)"
        },
        {
            type: "BINARY",
            q: "Dalam <em>Nine Events of Instruction</em> <strong>Robert Gagne</strong>, guru kelas II SD memberikan kesempatan kepada siswa untuk mempraktikkan langsung cara membaca jam analog pada pukul setengah sembilan (peristiwa ke-6: <em>eliciting performance</em>), lalu segera memberikan konfirmasi atas ketepatan posisi jarum jam pendek dan panjang serta membimbing perbaikan bila masih keliru. Tindakan segera guru tersebut adalah peristiwa ke-7, yakni...",
            ans: "Providing feedback (memberikan umpan balik informatif dan korektif)",
            opts: cleanAndValidateOptions([
                { text: "Providing feedback (memberikan umpan balik informatif dan korektif)", score: 1 },
                { text: "Gaining attention (menarik perhatian awal)", score: 0 },
                { text: "Stimulating recall of prior learning (merangsang ingatan prasyarat)", score: 0 },
                { text: "Informing learners of the objective (menyampaikan tujuan)", score: 0 },
                { text: "Presenting the stimulus (menyajikan materi baru)", score: 0 }
            ]),
            exp: "Urutan peristiwa ke-6, ke-7, dan ke-8 menurut <strong>Robert Gagne</strong> adalah: (6) <em>Eliciting performance</em> (meminta siswa unjuk kinerja/latihan), (7) <strong>Providing feedback</strong> (memberikan umpan balik formatif segera untuk menguatkan atau mengoreksi), dan (8) <em>Assessing performance</em> (menilai penguasaan akhir).",
            cat: "Pedagogik - Perencanaan Pembelajaran (Gagne)"
        }
    ];

    soalPumumSDa.forEach((item) => {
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

    const soalPumumSDb = [
        {
            type: "BINARY",
            q: "Seorang guru kelas V SD memulai pembelajaran IPAS dengan menyajikan berita lokal tentang menumpuknya sampah plastik di selokan sekolah yang menyebabkan genangan air saat hujan. Guru meminta siswa mengidentifikasi akar masalah, merumuskan pertanyaan penyelidikan, mengumpulkan data, dan mengusulkan solusi nyata. Sintaks pertama dalam model <strong>Problem-Based Learning (PBL)</strong> yang sedang diterapkan guru tersebut adalah...",
            ans: "Orientasi peserta didik pada masalah autentik",
            opts: cleanAndValidateOptions([
                { text: "Orientasi peserta didik pada masalah autentik", score: 1 },
                { text: "Mengorganisasikan peserta didik untuk belajar dalam kelompok", score: 0 },
                { text: "Membimbing penyelidikan individu maupun kelompok", score: 0 },
                { text: "Mengembangkan dan menyajikan hasil karya solusi", score: 0 },
                { text: "Menganalisis dan mengevaluasi proses pemecahan masalah", score: 0 }
            ]),
            exp: "Sintaks <strong>Problem-Based Learning (PBL)</strong> terdiri atas 5 fase: (1) <strong>Orientasi peserta didik pada masalah</strong> (menyajikan fenomena nyata/autentik untuk memicu rasa ingin tahu), (2) Mengorganisasikan peserta didik belajar, (3) Membimbing penyelidikan, (4) Mengembangkan dan menyajikan hasil karya, serta (5) Menganalisis dan mengevaluasi proses pemecahan masalah.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (PBL)"
        },
        {
            type: "BINARY",
            q: "Perhatikan diagram alur <strong>Project-Based Learning (PjBL)</strong> berikut:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='115' viewBox='0 0 330 115' xmlns='http://www.w3.org/2000/svg'><rect x='8' y='12' width='95' height='36' rx='6' fill='#4F46E5'/><text x='55' y='28' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>1. Pertanyaan</text><text x='55' y='40' fill='#FDE047' font-size='8' font-weight='bold' text-anchor='middle'>Mendasar</text><path d='M 105 30 L 116 30' stroke='#334155' stroke-width='1.8'/><rect x='118' y='12' width='95' height='36' rx='6' fill='#0284C7'/><text x='165' y='28' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>2. Mendesain</text><text x='165' y='40' fill='#FDE047' font-size='8' font-weight='bold' text-anchor='middle'>Perencanaan Proyek</text><path d='M 215 30 L 226 30' stroke='#334155' stroke-width='1.8'/><rect x='228' y='12' width='95' height='36' rx='6' fill='#059669'/><text x='275' y='28' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>3. Menyusun</text><text x='275' y='40' fill='#FDE047' font-size='8' font-weight='bold' text-anchor='middle'>Jadwal Proyek</text><rect x='228' y='68' width='95' height='36' rx='6' fill='#D97706'/><text x='275' y='84' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>4. Memonitor</text><text x='275' y='96' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>Kemajuan Proyek</text><path d='M 226 86 L 215 86' stroke='#334155' stroke-width='1.8'/><rect x='118' y='68' width='95' height='36' rx='6' fill='#7C3AED'/><text x='165' y='84' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>5. Menguji</text><text x='165' y='96' fill='#FDE047' font-size='8' font-weight='bold' text-anchor='middle'>Hasil Produk</text><path d='M 116 86 L 105 86' stroke='#334155' stroke-width='1.8'/><rect x='8' y='68' width='95' height='36' rx='6' fill='#DC2626'/><text x='55' y='84' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>6. Mengevaluasi</text><text x='55' y='96' fill='#FDE047' font-size='8' font-weight='bold' text-anchor='middle'>Pengalaman Belajar</text><path d='M 275 50 L 275 66' stroke='#334155' stroke-width='1.8'/></svg></div>Dalam pembelajaran PjBL pembuatan kompos organik di kelas VI SD, alasan pedagogis mengapa siswa harus dilibatkan langsung dalam fase 2 dan fase 3 (merancang rencana serta menyusun lini masa proyek) adalah...",
            ans: "Menumbuhkan rasa kepemilikan (sense of ownership), kemandirian, dan tanggung jawab regulasi diri peserta didik atas proses kerjanya.",
            opts: cleanAndValidateOptions([
                { text: "Menumbuhkan rasa kepemilikan (sense of ownership), kemandirian, dan tanggung jawab regulasi diri peserta didik atas proses kerjanya.", score: 1 },
                { text: "Mengalihkan seluruh beban administrasi perencanaan modul ajar dari guru kepada peserta didik.", score: 0 },
                { text: "Memastikan semua kelompok menghasilkan produk kompos dengan bentuk kemasan dan warna yang seragam.", score: 0 },
                { text: "Menghilangkan kewajiban guru melakukan pemantauan dan asesmen formatif selama proyek berlangsung.", score: 0 },
                { text: "Mempercepat waktu penyelesaian materi sehingga jam pelajaran IPAS dapat diganti mata pelajaran lain.", score: 0 }
            ]),
            exp: "Dalam <strong>Project-Based Learning (PjBL)</strong>, keterlibatan siswa dalam merancang langkah kerja dan menyusun jadwal (<em>voice and choice</em>) membangun rasa memiliki (<em>sense of ownership</em>) serta keterampilan manajemen waktu dan kolaborasi.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (PjBL)"
        },
        {
            type: "BINARY",
            q: "Dalam penerapan model <strong>Discovery Learning</strong> pada materi konduktor dan isolator panas di kelas V SD, siswa telah melakukan pengamatan (<em>stimulation</em>), merumuskan dugaan sementara (<em>problem statement</em>), mengumpulkan data percobaan sendok logam dan kayu (<em>data collection</em>), serta mengolah tabel hasil (<em>data processing</em>). Tahap krusial selanjutnya sebelum menarik simpulan adalah...",
            ans: "Verification (pembuktian hipotesis dengan membandingkan hasil pengolahan data terhadap teori/sumber belajar)",
            opts: cleanAndValidateOptions([
                { text: "Verification (pembuktian hipotesis dengan membandingkan hasil pengolahan data terhadap teori/sumber belajar)", score: 1 },
                { text: "Generalization (menarik kesimpulan umum yang berlaku untuk semua benda)", score: 0 },
                { text: "Stimulation (memberikan rangsangan fenomena awal untuk memancing kebingungan)", score: 0 },
                { text: "Expository lecturing (guru mendiktekan definisi konduktor di papan tulis sejak awal)", score: 0 },
                { text: "Summative testing (memberikan ulangan harian pilihan ganda sebelum diskusi selesai)", score: 0 }
            ]),
            exp: "Urutan 6 sintaks <strong>Discovery Learning</strong> (Syah/Bruner) adalah: (1) <em>Stimulation</em>, (2) <em>Problem Statement</em>, (3) <em>Data Collection</em>, (4) <em>Data Processing</em>, (5) <strong>Verification</strong> (memverifikasi ketepatan hipotesis dengan data dan literatur), dan (6) <em>Generalization</em>.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (Discovery Learning)"
        },
        {
            type: "BINARY",
            q: "Perhatikan skema dinamika kelompok kooperatif tipe <strong>Jigsaw</strong> berikut:<div style='margin: 12px 0; text-align: center;'><svg width='320' height='115' viewBox='0 0 320 115' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='15' width='120' height='35' rx='6' fill='#EEF2FF' stroke='#4F46E5' stroke-width='1.5'/><text x='70' y='30' fill='#312E81' font-size='8' font-weight='bold' text-anchor='middle'>Kelompok Asal (Home)</text><text x='70' y='42' fill='#475569' font-size='7' text-anchor='middle'>Anggota: A1, B1, C1, D1</text><path d='M 134 32 L 184 32' stroke='#334155' stroke-width='1.8'/><text x='159' y='26' fill='#0F172A' font-size='7' font-weight='bold' text-anchor='middle'>Fokus Topik</text><rect x='188' y='15' width='122' height='35' rx='6' fill='#ECFDF5' stroke='#059669' stroke-width='1.5'/><text x='249' y='30' fill='#065F46' font-size='8' font-weight='bold' text-anchor='middle'>Kelompok Ahli (Expert)</text><text x='249' y='42' fill='#475569' font-size='7' text-anchor='middle'>A1-A2-A3 bahas Topik A</text><path d='M 249 52 L 249 78 L 134 78' fill='none' stroke='#D97706' stroke-width='1.8'/><text x='192' y='73' fill='#B45309' font-size='7' font-weight='bold' text-anchor='middle'>Kembali Mengajar Teman</text><rect x='10' y='62' width='120' height='35' rx='6' fill='#FEF3C7' stroke='#D97706' stroke-width='1.5'/><text x='70' y='77' fill='#78350F' font-size='8' font-weight='bold' text-anchor='middle'>Kelompok Asal (Home)</text><text x='70' y='89' fill='#475569' font-size='7' text-anchor='middle'>Sintesis Topik A+B+C+D</text></svg></div>Dalam pembelajaran IPS kelas IV SD tentang keragaman budaya empat pulau besar di Indonesia dengan model <strong>Jigsaw</strong>, keunggulan utama mekanisme perpindahan dari kelompok ahli kembali ke kelompok asal adalah...",
            ans: "Menciptakan ketergantungan positif (positive interdependence) dan akuntabilitas individu karena setiap anggota memegang bagian materi yang esensial bagi kelompoknya.",
            opts: cleanAndValidateOptions([
                { text: "Menciptakan ketergantungan positif (positive interdependence) dan akuntabilitas individu karena setiap anggota memegang bagian materi yang esensial bagi kelompoknya.", score: 1 },
                { text: "Memungkinkan siswa yang paling pandai mengerjakan seluruh bagian tugas kelompok agar cepat selesai.", score: 0 },
                { text: "Menghilangkan peran guru dalam memantau miskonsepsi konsep budaya selama diskusi berlangsung.", score: 0 },
                { text: "Membuat siswa hanya perlu mempelajari satu subtopik saja tanpa perlu memahami tiga subtopik lainnya.", score: 0 },
                { text: "Mendorong kompetisi individual ekstrem agar anggota dalam satu kelompok asal saling mengalahkan.", score: 0 }
            ]),
            exp: "Model kooperatif <strong>Jigsaw</strong> (Elliot Aronson) dirancang untuk membangun <em>positive interdependence</em> (saling membutuhkan) dan <em>individual accountability</em> (tanggung jawab pribadi), karena keberhasilan anggota kelompok asal memahami keseluruhan materi bergantung pada kualitas penjelasan tiap anggota dari kelompok ahli.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (Jigsaw)"
        },
        {
            type: "BINARY",
            q: "Dalam pembelajaran matematika materi aritmetika sosial (untung, rugi, dan diskon sederhana) di kelas VI SD, Bu Maya mengajak siswa melakukan simulasi transaksi jual beli di 'Kantin Kejujuran Kelas' menggunakan uang mainan dan barang nyata. Pendekatan <strong>Contextual Teaching and Learning (CTL)</strong> tersebut paling menonjolkan komponen utama...",
            ans: "Pemodelan (modeling) dan masyarakat belajar (learning community) dalam situasi dunia nyata",
            opts: cleanAndValidateOptions([
                { text: "Pemodelan (modeling) dan masyarakat belajar (learning community) dalam situasi dunia nyata", score: 1 },
                { text: "Latihan hafalan rumus persentase secara mekanis melalui lembar kerja abstrak", score: 0 },
                { text: "Ceramah satu arah mengenai sejarah perkembangan sistem mata uang dunia", score: 0 },
                { text: "Penilaian sumatif berbasis tes tertulis pilihan ganda tanpa interaksi antarsiswa", score: 0 },
                { text: "Pengkondisian perilaku melalui pengurangan poin setiap kali siswa salah menghitung kembalian", score: 0 }
            ]),
            exp: "Tujuh komponen utama <strong>CTL</strong> meliputi: <em>Constructivism, Inquiry, Questioning, Learning Community, Modeling, Reflection</em>, dan <em>Authentic Assessment</em>. Simulasi jual beli nyata mengintegrasikan pemodelan transaksi, masyarakat belajar kolaboratif, dan konstruksi makna dari konteks kehidupan sehari-hari.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (CTL)"
        },
        {
            type: "BINARY",
            q: "Seorang guru kelas V SD menerapkan model <strong>Flipped Classroom</strong> pada materi volume kubus dan balok. Sehari sebelum pertemuan tatap muka, guru membagikan video penjelasan berdurasi 6 menit beserta 3 pertanyaan pemantik melalui grup komunikasi orang tua. Aktivitas yang paling tepat dilakukan saat tatap muka di kelas adalah...",
            ans: "Memfasilitasi diskusi kelompok pemecahan masalah terapan, praktik menyusun kubus satuan, dan bimbingan individual bagi siswa yang masih kesulitan.",
            opts: cleanAndValidateOptions([
                { text: "Memfasilitasi diskusi kelompok pemecahan masalah terapan, praktik menyusun kubus satuan, dan bimbingan individual bagi siswa yang masih kesulitan.", score: 1 },
                { text: "Memutar ulang video yang sama selama satu jam penuh lalu meminta siswa menyalin seluruh teks narasi video.", score: 0 },
                { text: "Langsung mengadakan ujian akhir bab tanpa memberikan kesempatan siswa bertanya atau berlatih.", score: 0 },
                { text: "Menghukum siswa yang belum menonton video di rumah dengan melarang mereka mengikuti pelajaran hari itu.", score: 0 },
                { text: "Memberikan ceramah ulang dari awal seolah-olah siswa belum pernah mengakses materi sebelumnya.", score: 0 }
            ]),
            exp: "Esensi <strong>Flipped Classroom</strong> adalah membalik alokasi waktu: aktivitas kognitif tingkat rendah (mengingat/memahami konsep dasar) dipelajari secara fleksibel di luar kelas melalui media singkat, sehingga waktu tatap muka di kelas dioptimalkan untuk pembelajaran aktif tingkat tinggi (aplikasi, analisis, kolaborasi, dan pendampingan personal).",
            cat: "Pedagogik - Model & Strategi Pembelajaran (Flipped Classroom)"
        },
        {
            type: "BINARY",
            q: "Dalam perencanaan <strong>Pembelajaran Tematik Terpadu</strong> di kelas II SD dengan tema 'Merawat Hewan dan Tumbuhan', guru mengaitkan kompetensi Bahasa Indonesia (menulis huruf kapital pada nama hari dan bulan), Matematika (mengukur berat pakan hewan dalam ons dan kilogram), dan SBdP (membuat karya tiga dimensi bentuk hewan dari plastisin). Karakteristik utama pembelajaran tematik yang tercermin pada rancangan tersebut adalah...",
            ans: "Holistik, bermakna, dan berpusat pada peserta didik dengan pemisahan antar-mata pelajaran yang tidak kaku",
            opts: cleanAndValidateOptions([
                { text: "Holistik, bermakna, dan berpusat pada peserta didik dengan pemisahan antar-mata pelajaran yang tidak kaku", score: 1 },
                { text: "Mengajarkan setiap mata pelajaran secara terpisah dengan pergantian bel setiap 35 menit tanpa benang merah tema", score: 0 },
                { text: "Menghilangkan tujuan spesifik masing-masing mata pelajaran demi memperbanyak kegiatan bermain bebas", score: 0 },
                { text: "Menyeragamkan seluruh karya plastisin siswa menggunakan satu cetakan pabrik yang sama", score: 0 },
                { text: "Memprioritaskan hafalan definisi tata bahasa di atas pengalaman konkret siswa merawat makhluk hidup", score: 0 }
            ]),
            exp: "<strong>Pembelajaran Tematik Terpadu</strong> di SD mengintegrasikan berbagai mata pelajaran ke dalam satu tema payung yang dekat dengan dunia anak sehingga pembelajaran bersifat holistik, kontekstual, bermakna, dan sesuai tahap berpikir operasional konkret siswa SD.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (Pembelajaran Tematik)"
        },
        {
            type: "BINARY",
            q: "Perhatikan tiga prinsip utama <strong>Universal Design for Learning (UDL)</strong> berikut:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='100' viewBox='0 0 330 100' xmlns='http://www.w3.org/2000/svg'><rect x='8' y='12' width='98' height='76' rx='6' fill='#EEF2FF' stroke='#4F46E5' stroke-width='1.5'/><text x='57' y='30' fill='#312E81' font-size='8' font-weight='bold' text-anchor='middle'>Engagement</text><text x='57' y='44' fill='#4F46E5' font-size='7' font-weight='bold' text-anchor='middle'>(The WHY)</text><text x='57' y='60' fill='#334155' font-size='7' text-anchor='middle'>Pilihan motivasi &amp;</text><text x='57' y='71' fill='#334155' font-size='7' text-anchor='middle'>keterlibatan minat</text><rect x='116' y='12' width='98' height='76' rx='6' fill='#ECFDF5' stroke='#059669' stroke-width='1.5'/><text x='165' y='30' fill='#065F46' font-size='8' font-weight='bold' text-anchor='middle'>Representation</text><text x='165' y='44' fill='#059669' font-size='7' font-weight='bold' text-anchor='middle'>(The WHAT)</text><text x='165' y='60' fill='#334155' font-size='7' text-anchor='middle'>Teks, audio, visual,</text><text x='165' y='71' fill='#334155' font-size='7' text-anchor='middle'>&amp; benda manipulatif</text><rect x='224' y='12' width='98' height='76' rx='6' fill='#FEF3C7' stroke='#D97706' stroke-width='1.5'/><text x='273' y='30' fill='#78350F' font-size='8' font-weight='bold' text-anchor='middle'>Action &amp; Expression</text><text x='273' y='44' fill='#D97706' font-size='7' font-weight='bold' text-anchor='middle'>(The HOW)</text><text x='273' y='60' fill='#334155' font-size='7' text-anchor='middle'>Beragam cara unjuk</text><text x='273' y='71' fill='#334155' font-size='7' text-anchor='middle'>pemahaman/produk</text></svg></div>Dalam kelas inklusif kelas IV SD yang memiliki siswa dengan hambatan pendengaran ringan (<em>hard of hearing</em>) dan siswa dengan disleksia, guru menyediakan bahan ajar tentang siklus hidup kupu-kupu dalam bentuk buku bergambar berhuruf besar dengan spasi lebar, video bersubtitel (<em>closed caption</em>), serta model tiga dimensi tahapan metamorfosis. Langkah guru ini menerapkan prinsip UDL...",
            ans: "Multiple Means of Representation (beragam cara penyajian informasi)",
            opts: cleanAndValidateOptions([
                { text: "Multiple Means of Representation (beragam cara penyajian informasi)", score: 1 },
                { text: "Multiple Means of Action and Expression (beragam cara unjuk kinerja)", score: 0 },
                { text: "Multiple Means of Engagement (beragam cara pelibatan motivasi)", score: 0 },
                { text: "Segregation of Special Needs Learners (pemisahan peserta didik berkebutuhan khusus)", score: 0 },
                { text: "Standardized Uniform Testing (penyeragaman format ujian tertulis tunggal)", score: 0 }
            ]),
            exp: "Prinsip <strong>Multiple Means of Representation</strong> dalam <strong>Universal Design for Learning (UDL)</strong> memastikan guru menyajikan informasi dan konten materi melalui berbagai modalitas (visual, auditori dengan teks/subtitel, taktil/konkret) sejak awal perencanaan agar dapat diakses seluruh keragaman peserta didik.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi & Inklusif (UDL)"
        },
        {
            type: "BINARY",
            q: "Setelah melakukan asesmen diagnostik awal kemampuan literasi membaca di kelas IV SD yang berjumlah 28 siswa, Bu Rina menemukan bahwa: 6 siswa masih mengeja suku kata, 15 siswa sudah lancar membaca kalimat namun kesulitan menemukan ide pokok paragraf, dan 7 siswa sudah mampu menganalisis pesan tersirat cerita. Berdasarkan pendekatan <strong>Teaching at the Right Level (TaRL)</strong>, langkah pengorganisasian pembelajaran yang paling tepat adalah...",
            ans: "Mengelompokkan siswa secara fleksibel berdasarkan tingkat capaian kompetensi membaca saat ini (bukan berdasarkan usia atau peringkat rapor) untuk diberikan pendampingan sesuai levelnya.",
            opts: cleanAndValidateOptions([
                { text: "Mengelompokkan siswa secara fleksibel berdasarkan tingkat capaian kompetensi membaca saat ini (bukan berdasarkan usia atau peringkat rapor) untuk diberikan pendampingan sesuai levelnya.", score: 1 },
                { text: "Memaksa keenam siswa yang masih mengeja langsung menganalisis teks sastra panjang kelas IV agar mengejar ketertinggalan kurikulum.", score: 0 },
                { text: "Menurunkan seluruh materi membaca kelas IV menjadi latihan mengeja suku kata demi menyamaratakan kecepatan kelas.", score: 0 },
                { text: "Memindahkan keenam siswa yang masih mengeja ke kelas I SD secara permanen hingga mereka lulus ujian membaca.", score: 0 },
                { text: "Memberikan tugas mandiri yang sama persis kepada seluruh 28 siswa tanpa intervensi kelompok kecil.", score: 0 }
            ]),
            exp: "Inti pendekatan <strong>Teaching at the Right Level (TaRL)</strong> adalah melakukan asesmen awal untuk mengetahui level kemampuan aktual peserta didik, mengelompokkan siswa secara dinamis berdasarkan tingkat kemampuan tersebut, dan memberikan aktivitas belajar bertahap sesuai titik kesiapan mereka.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi & Inklusif (TaRL)"
        },
        {
            type: "BINARY",
            q: "Dalam menerapkan <strong>Pembelajaran Berdiferensiasi</strong> (Carol Ann Tomlinson) pada materi penyajian data (diagram batang dan piktogram) di kelas V SD, Pak Andi memetakan profil belajar dan minat siswa. Siswa yang gemar olahraga mengolah data skor pertandingan sepak bola, siswa yang gemar membaca mengolah data peminjaman buku perpustakaan, dan siswa yang gemar berkebun mengolah data pertumbuhan tinggi tanaman cabai. Strategi diferensiasi yang dilakukan Pak Andi berfokus pada aspek...",
            ans: "Diferensiasi konten berdasarkan minat peserta didik",
            opts: cleanAndValidateOptions([
                { text: "Diferensiasi konten berdasarkan minat peserta didik", score: 1 },
                { text: "Diferensiasi lingkungan belajar berdasarkan kondisi pencahayaan ruang kelas", score: 0 },
                { text: "Penurunan standar ketuntasan minimal bagi kelompok siswa tertentu", score: 0 },
                { text: "Pengelompokan permanen berdasarkan tingkat kecerdasan intelektual", score: 0 },
                { text: "Penyeragaman sumber data tunggal agar guru mudah memeriksa kunci jawaban", score: 0 }
            ]),
            exp: "Dalam <strong>Pembelajaran Berdiferensiasi</strong>, guru dapat mendiferensiasi empat elemen: <em>Konten, Proses, Produk</em>, dan <em>Lingkungan Belajar</em> berdasarkan <em>Kesiapan Belajar (Readiness), Minat (Interest)</em>, dan <em>Profil Belajar (Learning Profile)</em>. Menyediakan topik/bahan data yang bervariasi sesuai hobi siswa adalah <strong>diferensiasi konten berdasarkan minat</strong>.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi & Inklusif"
        },
        {
            type: "BINARY",
            q: "Seorang guru kelas IV SD merancang pembelajaran <strong>Problem-Based Learning (PBL)</strong> pada materi perubahan wujud benda. Saat siswa berdiskusi dalam kelompok kecil untuk menyelidiki mengapa es batu di wadah logam mencair lebih cepat dibandingkan di wadah plastik, peran fasilitatif guru yang paling tepat pada fase membimbing penyelidikan adalah...",
            ans: "Berkeliling mengajukan pertanyaan pemantik, memastikan setiap anggota berkontribusi, dan menyediakan sumber rujukan tanpa langsung memberitahu jawaban akhir.",
            opts: cleanAndValidateOptions([
                { text: "Berkeliling mengajukan pertanyaan pemantik, memastikan setiap anggota berkontribusi, dan menyediakan sumber rujukan tanpa langsung memberitahu jawaban akhir.", score: 1 },
                { text: "Duduk di meja guru menunggu hingga semua kelompok selesai menyusun laporan presentasi.", score: 0 },
                { text: "Langsung mendiktekan konsep konduktivitas termal logam kepada kelompok yang tampak bingung.", score: 0 },
                { text: "Mengambil alih percobaan di setiap kelompok agar tidak terjadi kesalahan pengukuran waktu mencairnya es.", score: 0 },
                { text: "Memberikan skor penalti kepada kelompok yang mengajukan pertanyaan klarifikasi kepada guru.", score: 0 }
            ]),
            exp: "Pada fase ke-3 <strong>PBL</strong> (membimbing penyelidikan individu maupun kelompok), guru berperan sebagai fasilitator dan metakognitif coach: mendorong siswa mengumpulkan bukti eksperimen, mengajukan pertanyaan pendorong berpikir kritis, serta mencegah dominasi satu anggota dalam kelompok.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (PBL)"
        },
        {
            type: "BINARY",
            q: "Dalam pelaksanaan <strong>Project-Based Learning (PjBL)</strong> pembuatan maket tata surya dari bahan daur ulang di kelas VI SD, perbedaan mendasar antara proyek dalam kerangka PjBL yang sejati dengan sekadar 'tugas membuat kerajinan tangan di akhir bab' adalah...",
            ans: "Pada PjBL, proses penyelidikan dan pembuatan proyek menjadi wahana utama untuk menguasai konsep sains (perbandingan ukuran dan jarak planet) sejak awal hingga akhir unit.",
            opts: cleanAndValidateOptions([
                { text: "Pada PjBL, proses penyelidikan dan pembuatan proyek menjadi wahana utama untuk menguasai konsep sains (perbandingan ukuran dan jarak planet) sejak awal hingga akhir unit.", score: 1 },
                { text: "Pada PjBL, proyek dikerjakan sepenuhnya oleh orang tua di rumah setelah seluruh materi bab selesai diujikan.", score: 0 },
                { text: "Pada PjBL, penilaian hanya didasarkan pada keindahan cat dan kerapian lem tanpa menguji pemahaman konsep astronomi.", score: 0 },
                { text: "Pada PjBL, guru tidak perlu merumuskan pertanyaan mendasar maupun rubrik kriteria produk.", score: 0 },
                { text: "Pada PjBL, seluruh tahapan proyek wajib diselesaikan dalam satu kali pertemuan berdurasi 35 menit.", score: 0 }
            ]),
            exp: "Dalam <strong>Project-Based Learning (PjBL)</strong>, proyek bukanlah hidangan penutup (<em>dessert project</em>) setelah materi diajarkan secara konvensional, melainkan hidangan utama (<em>main course</em>) di mana siswa mempelajari konsep inti melalui inkuiri dan pemecahan masalah selama proses merancang produk.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (PjBL)"
        },
        {
            type: "BINARY",
            q: "Dalam penerapan <strong>Discovery Learning</strong> di kelas III SD pada materi sifat-sifat bangun datar (persegi dan persegi panjang), seorang siswa berhipotesis bahwa <em>'Semua bangun datar yang memiliki empat sisi pasti memiliki empat sudut siku-siku.'</em> Respons guru yang paling tepat sesuai prinsip <em>guided discovery</em> adalah...",
            ans: "Menyediakan contoh penyangkal (counter-example) berupa potongan kertas berbentuk jajargenjang dan trapesium agar siswa menguji ulang hipotesisnya.",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan contoh penyangkal (counter-example) berupa potongan kertas berbentuk jajargenjang dan trapesium agar siswa menguji ulang hipotesisnya.", score: 1 },
                { text: "Langsung menyatakan jawaban siswa salah besar dan meminta siswa menghafal definisi persegi di buku paket.", score: 0 },
                { text: "Membenarkan hipotesis siswa agar kepercayaan dirinya tidak menurun saat berpendapat di depan kelas.", score: 0 },
                { text: "Menghentikan kegiatan eksplorasi dan menggantinya dengan ceramah tentang jenis-jenis sudut.", score: 0 },
                { text: "Meminta teman sekelas menertawakan kekeliruan hipotesis tersebut sebagai pelajaran bersama.", score: 0 }
            ]),
            exp: "Dalam <strong>Guided Discovery Learning</strong>, miskonsepsi atau hipotesis awal yang belum tepat merupakan peluang emas untuk belajar. Dengan menghadirkan contoh penyangkal (<em>counter-example</em>) konkret, siswa mengalami konflik kognitif dan memperbaiki kesimpulannya secara mandiri melalui pembuktian.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (Discovery Learning)"
        },
        {
            type: "BINARY",
            q: "Saat menerapkan pembelajaran kooperatif tipe <strong>Jigsaw</strong> di kelas V SD, guru mendapati bahwa dua siswa yang biasanya kurang percaya diri tampak ragu ketika harus menjelaskan materi dari kelompok ahli kepada teman-teman di kelompok asalnya. Langkah antisipatif yang paling efektif dilakukan guru sebelum siswa kembali ke kelompok asal adalah...",
            ans: "Memfasilitasi latihan simulasi presentasi singkat dan menyusun ringkasan poin kunci bersama di dalam kelompok ahli sebelum kembali ke kelompok asal.",
            opts: cleanAndValidateOptions([
                { text: "Memfasilitasi latihan simulasi presentasi singkat dan menyusun ringkasan poin kunci bersama di dalam kelompok ahli sebelum kembali ke kelompok asal.", score: 1 },
                { text: "Menggantikan peran kedua siswa tersebut dan meminta guru sendiri yang menjelaskan materi kepada kelompok asal mereka.", score: 0 },
                { text: "Mengecualikan kedua siswa tersebut dari kelompok ahli sehingga mereka hanya perlu duduk mendengarkan.", score: 0 },
                { text: "Membubarkan model Jigsaw dan menggantinya dengan tugas menyalin buku teks secara individual.", score: 0 },
                { text: "Memberikan nilai nol kepada kelompok asal apabila anggota yang kurang percaya diri gagal menjelaskan materi.", score: 0 }
            ]),
            exp: "Fungsi utama <strong>Kelompok Ahli (Expert Group)</strong> dalam <strong>Jigsaw</strong> bukan sekadar membaca bersama, melainkan memastikan setiap anggota benar-benar menguasai materi dan berlatih cara mengajarkannya kembali (<em>peer teaching rehearsal</em>) sehingga semua siswa siap berperan di kelompok asal.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (Jigsaw)"
        },
        {
            type: "BINARY",
            q: "Dalam pembelajaran IPAS kelas IV SD tentang pemanfaatan energi matahari dengan pendekatan <strong>Contextual Teaching and Learning (CTL)</strong>, guru mengajak siswa mengamati proses penjemuran ikan asin atau kerupuk di lingkungan sekitar sekolah, mewawancarai pelaku usaha rumahan, lalu merefleksikan cara meningkatkan higienitas penjemuran. Komponen <strong>CTL</strong> yang tampak pada kegiatan siswa meninjau kembali apa yang baru dipelajari dan menghubungkannya dengan pengalaman pribadi adalah...",
            ans: "Reflection (refleksi)",
            opts: cleanAndValidateOptions([
                { text: "Reflection (refleksi)", score: 1 },
                { text: "Questioning (bertanya)", score: 0 },
                { text: "Modeling (pemodelan)", score: 0 },
                { text: "Inquiry (inkuiri)", score: 0 },
                { text: "Conditioning (pengkondisian)", score: 0 }
            ]),
            exp: "Komponen <strong>Reflection</strong> dalam <strong>CTL</strong> adalah cara berpikir tentang apa yang baru dipelajari atau berpikir ke belakang tentang apa yang sudah dilakukan di masa lalu, lalu merespons kejadian, aktivitas, atau pengetahuan yang baru diterima melalui jurnal belajar, diskusi kesan, maupun tindak lanjut perbaikan.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (CTL)"
        },
        {
            type: "BINARY",
            q: "Seorang guru SD di daerah dengan akses internet rumah yang terbatas ingin tetap menerapkan semangat <strong>Flipped Classroom</strong> untuk materi operasi hitung pecahan kelas V SD. Solusi adaptif yang paling tepat agar prinsip <em>Flipped Classroom</em> tetap berjalan inklusif tanpa membebani kuota internet siswa adalah...",
            ans: "Membagikan lembar bacaan bergambar singkat (infografis cetak) atau video luring yang dapat disalin ke perangkat orang tua di sekolah untuk dipelajari sebelum pertemuan kelas.",
            opts: cleanAndValidateOptions([
                { text: "Membagikan lembar bacaan bergambar singkat (infografis cetak) atau video luring yang dapat disalin ke perangkat orang tua di sekolah untuk dipelajari sebelum pertemuan kelas.", score: 1 },
                { text: "Mewajibkan seluruh orang tua membeli paket internet berkecepatan tinggi agar siswa dapat mengikuti siaran langsung.", score: 0 },
                { text: "Membatalkan seluruh rencana pembelajaran aktif dan kembali menggunakan metode dikte penuh setiap hari.", score: 0 },
                { text: "Memberikan pengurangan nilai bagi siswa yang tidak memiliki gawai pribadi di rumah.", score: 0 },
                { text: "Menugaskan siswa pergi ke warung internet setiap malam untuk mengunduh materi berdurasi 1 jam.", score: 0 }
            ]),
            exp: "Esensi <strong>Flipped Classroom</strong> terletak pada pemindahan paparan materi awal ke luar jam tatap muka agar waktu kelas fokus pada latihan aktif, bukan pada keharusan daring. Penggunaan infografis cetak atau berkas luring adalah adaptasi pedagogis yang sangat tepat untuk kondisi infrastruktur terbatas.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (Flipped Classroom)"
        },
        {
            type: "BINARY",
            q: "Perhatikan jaring-jaring tema (<em>webbed model</em>) dalam <strong>Pembelajaran Tematik Terpadu</strong> kelas I SD berikut:<div style='margin: 12px 0; text-align: center;'><svg width='310' height='120' viewBox='0 0 310 120' xmlns='http://www.w3.org/2000/svg'><ellipse cx='155' cy='60' rx='55' ry='22' fill='#4F46E5'/><text x='155' y='57' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>TEMA:</text><text x='155' y='68' fill='#FDE047' font-size='8' font-weight='bold' text-anchor='middle'>Kegemaranku</text><rect x='10' y='12' width='90' height='28' rx='6' fill='#ECFDF5' stroke='#059669' stroke-width='1.5'/><text x='55' y='29' fill='#065F46' font-size='8' font-weight='bold' text-anchor='middle'>Bahasa Indonesia</text><rect x='210' y='12' width='90' height='28' rx='6' fill='#FEF3C7' stroke='#D97706' stroke-width='1.5'/><text x='255' y='29' fill='#78350F' font-size='8' font-weight='bold' text-anchor='middle'>Matematika</text><rect x='10' y='80' width='90' height='28' rx='6' fill='#FCE7F3' stroke='#DB2777' stroke-width='1.5'/><text x='55' y='97' fill='#831843' font-size='8' font-weight='bold' text-anchor='middle'>PPKn</text><rect x='210' y='80' width='90' height='28' rx='6' fill='#E0F2FE' stroke='#0284C7' stroke-width='1.5'/><text x='255' y='97' fill='#075985' font-size='8' font-weight='bold' text-anchor='middle'>SBdP</text><line x1='100' y1='32' x2='118' y2='44' stroke='#334155' stroke-width='1.5'/><line x1='210' y1='32' x2='192' y2='44' stroke='#334155' stroke-width='1.5'/><line x1='100' y1='88' x2='118' y2='76' stroke='#334155' stroke-width='1.5'/><line x1='210' y1='88' x2='192' y2='76' stroke='#334155' stroke-width='1.5'/></svg></div>Dalam memetakan capaian pembelajaran ke dalam jaringan tema seperti pada diagram di atas, prinsip yang harus dihindari oleh guru SD agar tidak terjadi 'pemaksaan tema' (<em>forced integration</em>) adalah...",
            ans: "Memaksakan pengaitan materi mata pelajaran yang secara konseptual tidak relevan dengan tema hanya demi memenuhi seluruh kotak jaring tema dalam satu hari.",
            opts: cleanAndValidateOptions([
                { text: "Memaksakan pengaitan materi mata pelajaran yang secara konseptual tidak relevan dengan tema hanya demi memenuhi seluruh kotak jaring tema dalam satu hari.", score: 1 },
                { text: "Memilih tema yang dekat dengan pengalaman sehari-hari peserta didik usia kelas I sekolah dasar.", score: 0 },
                { text: "Mengintegrasikan keterampilan berbahasa lisan dan tulisan ke dalam kegiatan eksplorasi sains maupun sosial.", score: 0 },
                { text: "Menyusun transisi antar-aktivitas belajar secara mengalir melalui pertanyaan pemantik yang bermakna.", score: 0 },
                { text: "Menggunakan asesmen autentik yang menilai keterpaduan pengetahuan, sikap, dan keterampilan siswa.", score: 0 }
            ]),
            exp: "Dalam <strong>Pembelajaran Tematik</strong>, keterpaduan harus bersifat alami dan bermakna (<em>natural integration</em>). Jika suatu kompetensi mata pelajaran tidak memiliki keterkaitan konseptual yang logis dengan tema, materi tersebut tidak boleh dipaksakan masuk agar tidak merusak esensi keilmuan.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (Pembelajaran Tematik)"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka <strong>Universal Design for Learning (UDL)</strong>, guru kelas V SD memberikan kebebasan kepada siswa untuk mendemonstrasikan pemahaman mereka mengenai hak dan kewajiban warga negara melalui pilihan produk: membuat komik strip 6 panel, merekam podcast singkat berdua, menyusun poster infografis, atau menulis esai reflektif. Praktik ini merupakan penerapan prinsip UDL...",
            ans: "Multiple Means of Action and Expression (beragam cara bertindak dan mengekspresikan pemahaman)",
            opts: cleanAndValidateOptions([
                { text: "Multiple Means of Action and Expression (beragam cara bertindak dan mengekspresikan pemahaman)", score: 1 },
                { text: "Multiple Means of Representation (beragam cara penyajian informasi)", score: 0 },
                { text: "Multiple Means of Engagement (beragam cara pelibatan motivasi)", score: 0 },
                { text: "Differential Grading Standards (pembedaan kriteria ketuntasan minimal)", score: 0 },
                { text: "Ability Tracking System (pemisahan kelas berdasarkan skor tes IQ)", score: 0 }
            ]),
            exp: "Prinsip <strong>Multiple Means of Action and Expression</strong> (<em>The HOW of Learning</em>) dalam <strong>UDL</strong> memberikan berbagai alternatif jalur dan media bagi peserta didik untuk menavigasi lingkungan belajar dan mengekspresikan apa yang mereka ketahui sesuai kekuatan motorik, komunikasi, dan kognitifnya.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi & Inklusif (UDL)"
        },
        {
            type: "BINARY",
            q: "Dalam implementasi pendekatan <strong>Teaching at the Right Level (TaRL)</strong> pada pembelajaran numerasi kelas III SD, guru menemukan sebagian siswa sudah menguasai nilai tempat ribuan, sementara sekelompok siswa lainnya masih keliru membedakan nilai tempat puluhan dan satuan (misalnya menulis dua puluh lima sebagai \\( 205 \\)). Karakteristik pengelompokan siswa dalam <strong>TaRL</strong> yang membedakannya dari pengelompokan permanen (<em>tracking</em>) adalah...",
            ans: "Pengelompokan bersifat sementara dan fleksibel; siswa berpindah ke kelompok tingkat berikutnya segera setelah menguasai kompetensi dasar pada levelnya.",
            opts: cleanAndValidateOptions([
                { text: "Pengelompokan bersifat sementara dan fleksibel; siswa berpindah ke kelompok tingkat berikutnya segera setelah menguasai kompetensi dasar pada levelnya.", score: 1 },
                { text: "Pengelompokan ditetapkan satu kali di awal tahun ajaran dan berlaku tetap hingga siswa lulus kelas VI SD.", score: 0 },
                { text: "Siswa di kelompok dasar diberi label khusus pada seragamnya agar mudah dikenali seluruh warga sekolah.", score: 0 },
                { text: "Kelompok siswa tingkat lanjut tidak perlu didampingi guru karena dianggap sudah mampu belajar tanpa tujuan.", score: 0 },
                { text: "Asesmen hanya dilakukan pada akhir semester tanpa pemantauan kemajuan berkala antar-level.", score: 0 }
            ]),
            exp: "Dalam <strong>TaRL</strong>, pengelompokan berdasarkan level capaian (bukan kelas/usia) bersifat <strong>dinamis, sementara, dan berbasis asesmen formatif berkala</strong>. Begitu siswa menuntaskan fondasi nilai tempat puluhan-satuan, ia segera bergerak maju ke level ratusan dan ribuan.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi & Inklusif (TaRL)"
        },
        {
            type: "BINARY",
            q: "Di sebuah kelas inklusif kelas II SD terdapat seorang peserta didik dengan gangguan spektrum autisme (<em>Autism Spectrum Disorder / ASD</em>) ringan yang mudah mengalami kelebihan beban sensorik (<em>sensory overload</em>) ketika suasana kelas terlalu bising dan jadwal kegiatan berubah mendadak. Strategi akomodasi lingkungan belajar inklusif yang paling tepat dilakukan guru adalah...",
            ans: "Menyediakan jadwal visual rutinitas harian di papan kelas, memberi pemberitahuan transisi kegiatan lebih awal, serta menyediakan sudut tenang (quiet corner) di kelas.",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan jadwal visual rutinitas harian di papan kelas, memberi pemberitahuan transisi kegiatan lebih awal, serta menyediakan sudut tenang (quiet corner) di kelas.", score: 1 },
                { text: "Menempatkan siswa tersebut di ruang terpisah di luar gedung kelas utama sepanjang jam pelajaran berlangsung.", score: 0 },
                { text: "Mengubah jadwal pelajaran secara mendadak setiap hari agar siswa terlatih menghadapi kejutan.", score: 0 },
                { text: "Meminta siswa tersebut memakai penutup mata sepanjang hari agar tidak terganggu rangsangan visual kelas.", score: 0 },
                { text: "Menghilangkan seluruh kegiatan diskusi kelompok untuk semua siswa di kelas selama satu tahun penuh.", score: 0 }
            ]),
            exp: "Peserta didik dengan <strong>ASD</strong> membutuhkan prediktabilitas dan dukungan sensorik. Penggunaan <strong>jadwal visual (visual schedule)</strong>, peringatan transisi (<em>transition warnings</em>), dan akses ke <em>quiet corner</em> merupakan akomodasi ramah inklusi yang menjaga rasa aman tanpa mengucilkan siswa dari komunitas kelas.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi & Inklusif"
        },
        {
            type: "BINARY",
            q: "Pada tahap akhir model <strong>Problem-Based Learning (PBL)</strong> di kelas VI SD, seluruh kelompok telah selesai mempresentasikan rancangan kampanye hemat energi listrik di sekolah. Aktivitas esensial yang wajib difasilitasi guru pada fase ke-5 (<em>Menganalisis dan Mengevaluasi Proses Pemecahan Masalah</em>) adalah...",
            ans: "Mengajak siswa merefleksikan efektivitas strategi penyelidikan yang digunakan, membandingkan kelebihan berbagai solusi kelompok, serta mengidentifikasi perbaikan untuk masalah serupa.",
            opts: cleanAndValidateOptions([
                { text: "Mengajak siswa merefleksikan efektivitas strategi penyelidikan yang digunakan, membandingkan kelebihan berbagai solusi kelompok, serta mengidentifikasi perbaikan untuk masalah serupa.", score: 1 },
                { text: "Segera menutup buku pelajaran dan memberikan tugas menyalin soal latihan pilihan ganda dari LKS.", score: 0 },
                { text: "Hanya mengumumkan satu kelompok pemenang terbaik tanpa memberikan umpan balik konstruktif kepada kelompok lain.", score: 0 },
                { text: "Menghapus seluruh catatan papan tulis agar siswa tidak mengingat kesalahan prosedur selama percobaan.", score: 0 },
                { text: "Memberikan ulangan harian tentang definisi PBL dan nama tokoh pencetus model pembelajaran tersebut.", score: 0 }
            ]),
            exp: "Fase ke-5 <strong>PBL</strong> berfokus pada metakognisi: membantu peserta didik menganalisis proses berpikir mereka sendiri, mengevaluasi keandalan bukti dan solusi yang dihasilkan, serta menyimpulkan konsep inti yang dipelajari dari pemecahan masalah tersebut.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (PBL)"
        },
        {
            type: "BINARY",
            q: "Dalam merancang <strong>Project-Based Learning (PjBL)</strong> di kelas IV SD dengan topik 'Pemanfaatan Lahan Sempit Sekolah untuk Apotek Hidup', guru dan siswa menyepakati bahwa proyek berlangsung selama 3 minggu. Fungsi utama fase ke-4 (<em>Memonitor Keaktifan dan Perkembangan Proyek</em>) bagi guru adalah...",
            ans: "Melakukan cek poin berkala menggunakan jurnal kemajuan proyek untuk mendeteksi kendala teknis, memastikan kolaborasi adil, dan memberi umpan balik formatif sebelum tenggat akhir.",
            opts: cleanAndValidateOptions([
                { text: "Melakukan cek poin berkala menggunakan jurnal kemajuan proyek untuk mendeteksi kendala teknis, memastikan kolaborasi adil, dan memberi umpan balik formatif sebelum tenggat akhir.", score: 1 },
                { text: "Menunggu hingga minggu ke-3 berakhir lalu langsung memberi nilai akhir berdasarkan hidup atau matinya tanaman.", score: 0 },
                { text: "Menyiram dan merawat seluruh tanaman siswa setiap sore agar proyek semua kelompok berhasil sempurna.", score: 0 },
                { text: "Mengganti jenis tanaman setiap minggu apabila kelompok mengalami kesulitan merawat bibit awal.", score: 0 },
                { text: "Menyerahkan tugas pemantauan sepenuhnya kepada petugas kebersihan sekolah tanpa keterlibatan guru kelas.", score: 0 }
            ]),
            exp: "Pada fase ke-4 <strong>PjBL</strong> (<em>monitoring the students and the progress of the project</em>), guru berfungsi sebagai mentor yang memantau <em>milestones</em> secara berkala sehingga hambatan belajar dapat diintervensi sejak dini sebelum tahap pengujian hasil.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (PjBL)"
        },
        {
            type: "BINARY",
            q: "Perhatikan perbandingan antara <strong>Pure Discovery Learning</strong> (penemuan murni tanpa bimbingan) dan <strong>Guided Discovery Learning</strong> (penemuan terbimbing) dalam pembelajaran matematika SD berikut:<div style='margin: 12px 0; text-align: center;'><svg width='320' height='100' viewBox='0 0 320 100' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='12' width='140' height='76' rx='6' fill='#FEF2F2' stroke='#EF4444' stroke-width='1.5'/><text x='80' y='28' fill='#991B1B' font-size='8' font-weight='bold' text-anchor='middle'>Pure Discovery</text><text x='80' y='44' fill='#334155' font-size='7' text-anchor='middle'>• Tanpa struktur/petunjuk guru</text><text x='80' y='57' fill='#334155' font-size='7' text-anchor='middle'>• Beban kognitif tinggi (overload)</text><text x='80' y='70' fill='#334155' font-size='7' text-anchor='middle'>• Risiko miskonsepsi besar</text><rect x='170' y='12' width='140' height='76' rx='6' fill='#ECFDF5' stroke='#059669' stroke-width='1.5'/><text x='240' y='28' fill='#065F46' font-size='8' font-weight='bold' text-anchor='middle'>Guided Discovery</text><text x='240' y='44' fill='#334155' font-size='7' text-anchor='middle'>• Ada pertanyaan pemantik/LKPD</text><text x='240' y='57' fill='#334155' font-size='7' text-anchor='middle'>• Scaffolding terarah</text><text x='240' y='70' fill='#334155' font-size='7' text-anchor='middle'>• Penemuan konsep akurat</text></svg></div>Mengapa penelitian psikologi kognitif (seperti Mayer dan Kirschner) merekomendasikan <strong>Guided Discovery Learning</strong> dibandingkan <em>Pure Discovery</em> bagi peserta didik sekolah dasar?",
            ans: "Kapasitas memori kerja (working memory) anak SD masih terbatas sehingga tanpa bimbingan terstruktur siswa rentan mengalami beban kognitif berlebih dan membentuk miskonsepsi.",
            opts: cleanAndValidateOptions([
                { text: "Kapasitas memori kerja (working memory) anak SD masih terbatas sehingga tanpa bimbingan terstruktur siswa rentan mengalami beban kognitif berlebih dan membentuk miskonsepsi.", score: 1 },
                { text: "Siswa SD tidak memiliki rasa ingin tahu alami sehingga mereka harus selalu diberi ceramah penuh.", score: 0 },
                { text: "Guided Discovery tidak memerlukan alat peraga maupun aktivitas pengumpulan data oleh siswa.", score: 0 },
                { text: "Pure Discovery hanya boleh digunakan untuk mata pelajaran olahraga dan keterampilan tangan.", score: 0 },
                { text: "Guided Discovery menghilangkan seluruh peran aktif siswa dalam merumuskan simpulan.", score: 0 }
            ]),
            exp: "Berdasarkan teori beban kognitif (<em>Cognitive Load Theory</em>), siswa pemula di jenjang SD memiliki keterbatasan kapasitas <em>working memory</em>. <strong>Guided Discovery Learning</strong> menyediakan perancah (<em>scaffolding</em>) dan struktur penyelidikan yang memfokuskan perhatian siswa pada pola konsep yang tepat.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (Discovery Learning)"
        },
        {
            type: "BINARY",
            q: "Dalam pembelajaran kooperatif tipe <strong>Jigsaw</strong> di kelas VI SD, bagaimana cara guru melakukan evaluasi pembelajaran agar mencerminkan prinsip keseimbangan antara <strong>akuntabilitas individu</strong> dan <strong>penghargaan kelompok</strong>?",
            ans: "Setiap siswa mengikuti kuis individual yang mencakup seluruh subtopik, lalu skor peningkatan individu digabungkan untuk menentukan penghargaan tim.",
            opts: cleanAndValidateOptions([
                { text: "Setiap siswa mengikuti kuis individual yang mencakup seluruh subtopik, lalu skor peningkatan individu digabungkan untuk menentukan penghargaan tim.", score: 1 },
                { text: "Guru hanya memberikan satu lembar kuis untuk dikerjakan bersama-sama oleh seluruh anggota kelompok asal.", score: 0 },
                { text: "Setiap siswa hanya diuji pada satu subtopik yang ia pelajari di kelompok ahli tanpa menguji subtopik lainnya.", score: 0 },
                { text: "Nilai tertinggi di kelompok asal otomatis disalin menjadi nilai akhir seluruh anggota kelompok tersebut.", score: 0 },
                { text: "Evaluasi hanya dilakukan melalui observasi keaktifan bicara tanpa mengukur penguasaan konsep setiap siswa.", score: 0 }
            ]),
            exp: "Dalam struktur <strong>Jigsaw</strong> (Slavin/Aronson), kuis individual yang menguji <strong>keseluruhan materi</strong> wajib diberikan agar setiap siswa bertanggung jawab mempelajari seluruh topik dari rekan kelompoknya (<em>individual accountability</em>), sementara agregasi skor mendorong kerja sama saling membantu (<em>team recognition</em>).",
            cat: "Pedagogik - Model & Strategi Pembelajaran (Jigsaw)"
        },
        {
            type: "BINARY",
            q: "Seorang guru kelas III SD menggunakan pendekatan <strong>Contextual Teaching and Learning (CTL)</strong> untuk mengajarkan konsep pecahan sederhana \\( \\frac{1}{2}, \\frac{1}{4}, \\text{ dan } \\frac{1}{8} \\). Guru membawa kue bolu dan buah apel asli yang dipotong sama besar di depan kelas, lalu meminta siswa membagi dan membandingkan potongan tersebut dalam kelompok. Landasan filosofis belajar yang mendasari pendekatan <strong>CTL</strong> adalah...",
            ans: "Konstruktivisme (pengetahuan dibangun secara aktif oleh siswa melalui pengaitan konsep dengan pengalaman nyata)",
            opts: cleanAndValidateOptions([
                { text: "Konstruktivisme (pengetahuan dibangun secara aktif oleh siswa melalui pengaitan konsep dengan pengalaman nyata)", score: 1 },
                { text: "Behaviorisme radikal (belajar semata-mata merupakan respons refleks terhadap stimulus berulang)", score: 0 },
                { text: "Nativisme biologis (kemampuan matematika bersifat bawaan lahir yang tidak dipengaruhi lingkungan)", score: 0 },
                { text: "Esensialisme klasik (penguasaan ilmu hanya dicapai melalui penghafalan teks klasik secara pasif)", score: 0 },
                { text: "Tabula rasa mekanistik (pikiran siswa adalah kertas kosong yang diisi penuh melalui ceramah guru)", score: 0 }
            ]),
            exp: "Landasan filosofis utama <strong>Contextual Teaching and Learning (CTL)</strong> adalah <strong>Konstruktivisme</strong>: peserta didik mengonstruksi pemahaman sendiri secara bermakna ketika konsep abstrak dihubungkan langsung dengan konteks kehidupan nyata yang dialami.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (CTL)"
        },
        {
            type: "BINARY",
            q: "Salah satu tantangan yang sering muncul saat pertama kali menerapkan <strong>Flipped Classroom</strong> di kelas VI SD adalah adanya beberapa siswa yang belum sempat mempelajari materi pra-kelas di rumah. Penanganan pedagogis yang paling konstruktif saat sesi tatap muka dimulai adalah...",
            ans: "Menyediakan stasiun belajar singkat (5–7 menit) di sudut kelas bagi siswa tersebut untuk mengakses ringkasan materi sambil kelompok lain memulai diskusi awal, lalu menggabungkan mereka ke kegiatan kolaboratif.",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan stasiun belajar singkat (5–7 menit) di sudut kelas bagi siswa tersebut untuk mengakses ringkasan materi sambil kelompok lain memulai diskusi awal, lalu menggabungkan mereka ke kegiatan kolaboratif.", score: 1 },
                { text: "Meminta siswa yang belum belajar di rumah untuk berdiri di depan kelas sebagai efek jera bagi teman lainnya.", score: 0 },
                { text: "Membatalkan seluruh rencana kegiatan diskusi kelompok dan kembali berceramah dari awal untuk seluruh kelas.", score: 0 },
                { text: "Melarang siswa tersebut bergabung dalam kelompok dan menyuruh mereka menyalin buku selama jam pelajaran.", score: 0 },
                { text: "Langsung memberikan nilai nol pada rapor tengah semester sebagai sanksi ketidakdisiplinan.", score: 0 }
            ]),
            exp: "Dalam praktik <strong>Flipped Classroom</strong> yang inklusif, guru selalu menyiapkan mekanisme <em>in-class flip</em> atau stasiun tinjauan singkat bagi siswa yang mengalami kendala akses di rumah, sehingga mereka tetap siap berpartisipasi aktif tanpa menghambat kemajuan siswa yang sudah siap.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (Flipped Classroom)"
        },
        {
            type: "BINARY",
            q: "Dalam penyusunan asesmen pada <strong>Pembelajaran Tematik Terpadu</strong> di SD, setelah siswa menyelesaikan rangkaian kegiatan belajar terpadu yang mencakup Bahasa Indonesia, IPAS, dan Seni Rupa, bagaimana cara guru mengolah dan melaporkan hasil penilaian kepada orang tua sesuai kaidah kurikulum?",
            ans: "Penilaian dilakukan secara autentik selama proses belajar terpadu, namun hasil capaian tetap dipetakan dan diolah sesuai tujuan pembelajaran masing-masing mata pelajaran untuk pelaporan rapor.",
            opts: cleanAndValidateOptions([
                { text: "Penilaian dilakukan secara autentik selama proses belajar terpadu, namun hasil capaian tetap dipetakan dan diolah sesuai tujuan pembelajaran masing-masing mata pelajaran untuk pelaporan rapor.", score: 1 },
                { text: "Seluruh nilai mata pelajaran digabungkan menjadi satu angka tunggal bernama 'Nilai Tema' pada rapor akhir semester.", score: 0 },
                { text: "Guru hanya menilai mata pelajaran yang paling dominan dalam tema dan mengabaikan mata pelajaran lainnya.", score: 0 },
                { text: "Penilaian tematik tidak boleh menggunakan rubrik unjuk kerja dan wajib menggunakan tes pilihan ganda terpisah.", score: 0 },
                { text: "Nilai sikap dan keterampilan tidak perlu diamati selama proses pembelajaran tematik berlangsung.", score: 0 }
            ]),
            exp: "Prinsip asesmen dalam <strong>Pembelajaran Tematik Terpadu</strong> adalah <em>integrated in process, disaggregated in reporting</em>: kegiatan belajar dan instrumen asesmen dapat terpadu lintas muatan pelajaran, tetapi pemetaan indikator rubrik tetap merujuk pada capaian tiap mata pelajaran agar akurat saat dilaporkan.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (Pembelajaran Tematik)"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka <strong>Universal Design for Learning (UDL)</strong>, guru kelas III SD menyediakan pilihan tingkat tantangan soal latihan perkalian (level dasar dengan bantuan gambar kelompok benda, level menengah soal cerita satu langkah, dan level tantangan soal cerita dua langkah) serta mengajak siswa menetapkan target capaian belajarnya sendiri. Tindakan ini memperkuat prinsip UDL...",
            ans: "Multiple Means of Engagement (beragam cara membangun motivasi, minat, dan regulasi diri belajar)",
            opts: cleanAndValidateOptions([
                { text: "Multiple Means of Engagement (beragam cara membangun motivasi, minat, dan regulasi diri belajar)", score: 1 },
                { text: "Multiple Means of Representation (beragam cara penyajian teks dan audio)", score: 0 },
                { text: "Multiple Means of Action and Expression (beragam cara penulisan laporan)", score: 0 },
                { text: "Physical Accessibility Compliance (penyediaan jalur landai kursi roda)", score: 0 },
                { text: "Uniform Pacing Instruction (penyeragaman kecepatan pengerjaan seluruh kelas)", score: 0 }
            ]),
            exp: "Prinsip <strong>Multiple Means of Engagement</strong> (<em>The WHY of Learning</em>) dalam <strong>UDL</strong> berfokus pada cara mengoptimalkan relevansi, otonomi pilihan, tantangan yang tepat, serta keterampilan regulasi diri agar setiap peserta didik termotivasi dan gigih dalam belajar.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi & Inklusif (UDL)"
        },
        {
            type: "BINARY",
            q: "Perhatikan alur siklus implementasi <strong>Teaching at the Right Level (TaRL)</strong> berikut:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='78' viewBox='0 0 330 78' xmlns='http://www.w3.org/2000/svg'><rect x='8' y='18' width='92' height='40' rx='6' fill='#4F46E5'/><text x='54' y='35' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>1. Asesmen</text><text x='54' y='47' fill='#FDE047' font-size='8' font-weight='bold' text-anchor='middle'>Diagnostik Awal</text><path d='M 102 38 L 116 38' stroke='#334155' stroke-width='2'/><rect x='118' y='18' width='94' height='40' rx='6' fill='#059669'/><text x='165' y='35' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>2. Pengelompokan</text><text x='165' y='47' fill='#FDE047' font-size='8' font-weight='bold' text-anchor='middle'>Sesuai Level</text><path d='M 214 38 L 228 38' stroke='#334155' stroke-width='2'/><rect x='230' y='18' width='92' height='40' rx='6' fill='#D97706'/><text x='276' y='35' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>3. Pembelajaran</text><text x='276' y='47' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>Terarah &amp; Evaluasi</text></svg></div>Mengapa pendekatan <strong>TaRL</strong> dinilai sangat efektif mengatasi krisis pembelajaran (<em>learning loss</em>) literasi dan numerasi dasar di sekolah dasar?",
            ans: "Karena TaRL memastikan fondasi kompetensi dasar setiap siswa benar-benar dikuasai sesuai kesiapannya sebelum melangkah ke materi kurikulum yang lebih kompleks.",
            opts: cleanAndValidateOptions([
                { text: "Karena TaRL memastikan fondasi kompetensi dasar setiap siswa benar-benar dikuasai sesuai kesiapannya sebelum melangkah ke materi kurikulum yang lebih kompleks.", score: 1 },
                { text: "Karena TaRL menghapus seluruh target capaian pembelajaran nasional dan menggantinya dengan kegiatan bermain bebas.", score: 0 },
                { text: "Karena TaRL menaikkan seluruh siswa ke kelas berikutnya tanpa perlu melakukan asesmen diagnostik.", score: 0 },
                { text: "Karena TaRL hanya berfokus melatih siswa yang berbakat olimpiade agar sekolah meraih banyak piala.", score: 0 },
                { text: "Karena TaRL mewajibkan setiap kelas memiliki tiga orang guru pendamping khusus setiap hari.", score: 0 }
            ]),
            exp: "<strong>Teaching at the Right Level (TaRL)</strong> mengatasi kesenjangan antara tingkat kelas administratif siswa dengan kemampuan aktualnya. Dengan mengajar tepat pada titik kesiapan belajar siswa, fondasi literasi dan numerasi terbangun kokoh.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi & Inklusif (TaRL)"
        },
        {
            type: "BINARY",
            q: "Dalam kelas inklusif kelas V SD, terdapat seorang peserta didik <em>slow learner</em> (lamban belajar) yang membutuhkan waktu lebih lama untuk memproses instruksi abstrak serta kesulitan menyalin catatan panjang dari papan tulis. Bentuk <strong>akomodasi kurikulum (modifikasi proses dan asesmen)</strong> yang paling tepat dalam Program Pembelajaran Individual (PPI) siswa tersebut adalah...",
            ans: "Memecah instruksi kompleks menjadi langkah-langkah pendek bertahap, menyediakan kerangka catatan terpandu (guided notes), dan memberikan perpanjangan waktu saat asesmen.",
            opts: cleanAndValidateOptions([
                { text: "Memecah instruksi kompleks menjadi langkah-langkah pendek bertahap, menyediakan kerangka catatan terpandu (guided notes), dan memberikan perpanjangan waktu saat asesmen.", score: 1 },
                { text: "Memberikan soal ujian yang identik dengan batas waktu lebih singkat agar siswa terlatih bekerja di bawah tekanan.", score: 0 },
                { text: "Membebaskan siswa tersebut dari seluruh kegiatan belajar dan otomatis memberinya nilai tertinggi setiap semester.", score: 0 },
                { text: "Meminta siswa menyalin ulang seluruh halaman buku paket dua kali lipat sebagai latihan kecepatan menulis.", score: 0 },
                { text: "Melarang siswa tersebut mengikuti kegiatan olahraga dan seni budaya agar waktunya habis untuk les tambahan.", score: 0 }
            ]),
            exp: "Peserta didik <em>slow learner</em> memiliki potensi kognitif di bawah rata-rata namun tetap mampu belajar bersama teman sebaya apabila diberikan dukungan bertahap (<em>chunking instructions</em>), <em>guided notes</em> untuk mengurangi beban menyalin, serta akomodasi perpanjangan waktu (<em>extended time</em>).",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi & Inklusif"
        },
        {
            type: "BINARY",
            q: "Seorang guru kelas V SD merancang pembelajaran berbasis masalah (<strong>PBL</strong>) dengan topik 'Pencegahan Demam Berdarah Dengue (DBD) di Lingkungan Sekolah'. Agar masalah yang diajukan benar-benar memenuhi kriteria <em>ill-structured problem</em> (masalah terbuka yang menantang berpikir kritis), rumusan masalah yang paling tepat adalah...",
            ans: "Bagaimana strategi paling efektif dan berkelanjutan untuk memutus siklus hidup nyamuk Aedes aegypti di area sekolah kita dengan melibatkan seluruh warga sekolah?",
            opts: cleanAndValidateOptions([
                { text: "Bagaimana strategi paling efektif dan berkelanjutan untuk memutus siklus hidup nyamuk Aedes aegypti di area sekolah kita dengan melibatkan seluruh warga sekolah?", score: 1 },
                { text: "Apa nama ilmiah spesies nyamuk yang menularkan virus penyebab penyakit demam berdarah?", score: 0 },
                { text: "Sebutkan tiga kepanjangan dari gerakan 3M Plus yang tertulis pada buku paket IPAS halaman 42!", score: 0 },
                { text: "Berapa hari waktu yang dibutuhkan telur nyamuk untuk menetas menjadi jentik di dalam air bersih?", score: 0 },
                { text: "Siapa nama menteri kesehatan yang mencanangkan program pemberantasan sarang nyamuk?", score: 0 }
            ]),
            exp: "Masalah dalam <strong>PBL</strong> harus bersifat <em>ill-structured</em> (tidak memiliki satu jawaban hafalan tunggal dari buku teks), kontekstual, kompleks, dan menuntut siswa menganalisis data lingkungan sekolah serta merumuskan alternatif solusi.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (PBL)"
        },
        {
            type: "BINARY",
            q: "Dalam fase ke-6 <strong>Project-Based Learning (PjBL)</strong>, yaitu <em>Evaluasi Pengalaman Belajar (Evaluate the Experience)</em>, guru kelas IV SD mengajak siswa berdiskusi setelah pameran poster kampanye hemat air selesai. Pertanyaan refleksi guru yang paling tepat untuk memfasilitasi fase tersebut adalah...",
            ans: "Apa tantangan tersulit yang kelompok kalian hadapi saat merancang poster ini, bagaimana cara kalian mengatasinya, dan apa yang akan kalian perbaiki pada proyek berikutnya?",
            opts: cleanAndValidateOptions([
                { text: "Apa tantangan tersulit yang kelompok kalian hadapi saat merancang poster ini, bagaimana cara kalian mengatasinya, dan apa yang akan kalian perbaiki pada proyek berikutnya?", score: 1 },
                { text: "Berapa rupiah total biaya pembelian kertas karton dan spidol warna yang kalian keluarkan?", score: 0 },
                { text: "Siapa anggota kelompok yang paling pandai menggambar sehingga poster kalian terlihat bagus?", score: 0 },
                { text: "Apakah kalian lebih suka mengerjakan proyek seperti ini atau tidak belajar sama sekali?", score: 0 },
                { text: "Berapa jumlah warna primer yang digunakan dalam pembuatan ilustrasi tetesan air pada poster?", score: 0 }
            ]),
            exp: "Fase ke-6 <strong>PjBL</strong> berfokus pada refleksi mendalam atas pengalaman belajar (<em>metacognitive reflection</em>), dinamika kerja sama tim, pemecahan kendala selama proses berkarya, dan transfer pembelajaran untuk proyek masa depan.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (PjBL)"
        },
        {
            type: "BINARY",
            q: "Dalam pembelajaran matematika kelas IV SD menggunakan model <strong>Discovery Learning</strong>, siswa mengukur keliling (\\( K \\)) dan diameter (\\( d \\)) berbagai benda berbentuk lingkaran (tutup kaleng, koin, piring plastik) menggunakan benang dan penggaris, lalu menghitung perbandingan \\( \\frac{K}{d} \\) pada tabel pengamatan. Ketika sebagian besar kelompok memperoleh hasil berkisar antara \\( 3,12 \\) hingga \\( 3,16 \\), langkah <strong>Generalization</strong> yang tepat dibimbing guru adalah...",
            ans: "Membimbing siswa menyimpulkan bahwa perbandingan keliling terhadap diameter pada setiap lingkaran selalu mendekati suatu bilangan tetap (konstanta \\( \\pi \\approx 3,14 \\)), sehingga \\( K = \\pi \\times d \\).",
            opts: cleanAndValidateOptions([
                { text: "Membimbing siswa menyimpulkan bahwa perbandingan keliling terhadap diameter pada setiap lingkaran selalu mendekati suatu bilangan tetap (konstanta \\( \\pi \\approx 3,14 \\)), sehingga \\( K = \\pi \\times d \\).", score: 1 },
                { text: "Menyalahkan pengukuran seluruh kelompok karena hasil pembagian mereka tidak tepat \\( 3,14159265 \\).", score: 0 },
                { text: "Meminta siswa menghafal 20 digit angka di belakang koma dari nilai \\( \\pi \\) tanpa mengaitkannya dengan percobaan.", score: 0 },
                { text: "Menyimpulkan bahwa setiap benda lingkaran memiliki rasio keliling dan diameter yang berbeda-beda tergantung bahannya.", score: 0 },
                { text: "Mengabaikan tabel data siswa dan langsung memberikan 50 soal hitungan mekanis tentang luas lingkaran.", score: 0 }
            ]),
            exp: "Tahap <strong>Generalization</strong> dalam <strong>Discovery Learning</strong> merupakan proses merumuskan prinsip atau aturan umum berdasarkan pola empiris yang telah diverifikasi pada tahap sebelumnya, dengan tetap mempertimbangkan toleransi galat pengukuran benda nyata.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (Discovery Learning)"
        },
        {
            type: "BINARY",
            q: "Seorang guru kelas V SD menerapkan strategi pembelajaran kooperatif tipe <strong>Jigsaw</strong> pada materi sistem organ pernapasan manusia (hidung-faring, laring-trakea, bronkus-bronkiolus, dan alveolus). Jumlah siswa di kelas adalah 24 orang. Pengaturan formasi kelompok yang paling ideal agar struktur <strong>Jigsaw</strong> berjalan efektif adalah...",
            ans: "Membentuk 6 Kelompok Asal yang masing-masing beranggotakan 4 siswa heterogen, serta 4 Kelompok Ahli yang masing-masing beranggotakan 6 siswa untuk mendalami 1 organ spesifik.",
            opts: cleanAndValidateOptions([
                { text: "Membentuk 6 Kelompok Asal yang masing-masing beranggotakan 4 siswa heterogen, serta 4 Kelompok Ahli yang masing-masing beranggotakan 6 siswa untuk mendalami 1 organ spesifik.", score: 1 },
                { text: "Membentuk 2 kelompok besar berisi 12 siswa tanpa pembagian subtopik agar semua siswa membaca bab yang sama.", score: 0 },
                { text: "Mengelompokkan seluruh siswa perempuan dalam satu kelompok ahli dan seluruh siswa laki-laki di kelompok lainnya.", score: 0 },
                { text: "Menunjuk 4 siswa paling pintar sebagai ahli seluruh materi sementara 20 siswa lainnya hanya menyimak.", score: 0 },
                { text: "Membentuk 12 kelompok berpasangan di mana setiap pasangan membahas topik yang sama persis.", score: 0 }
            ]),
            exp: "Dalam <strong>Jigsaw</strong>, jumlah anggota dalam setiap <strong>Kelompok Asal (Home Group)</strong> disesuaikan dengan jumlah segmen materi (4 segmen organ pernapasan \\( \\rightarrow \\) 4 orang per kelompok asal, sehingga \\( 24 \\div 4 = 6 \\) kelompok asal). Perwakilan dari tiap kelompok asal kemudian berkumpul menjadi 4 <strong>Kelompok Ahli</strong> berisi masing-masing 6 siswa.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (Jigsaw)"
        },
        {
            type: "BINARY",
            q: "Dalam pembelajaran Bahasa Indonesia kelas III SD tentang kalimat saran menggunakan pendekatan <strong>Contextual Teaching and Learning (CTL)</strong>, guru memfasilitasi kegiatan <strong>Inquiry (Inkuiri)</strong> dengan langkah-langkah...",
            ans: "Mengamati masalah kebersihan kantin sekolah, merumuskan pertanyaan masalah, mengumpulkan fakta lapangan, menganalisis penyebab, dan merumuskan kalimat saran yang santun dan solutif.",
            opts: cleanAndValidateOptions([
                { text: "Mengamati masalah kebersihan kantin sekolah, merumuskan pertanyaan masalah, mengumpulkan fakta lapangan, menganalisis penyebab, dan merumuskan kalimat saran yang santun dan solutif.", score: 1 },
                { text: "Menyalin contoh-contoh kalimat saran berawalan kata 'sebaiknya' dan 'seharusnya' dari papan tulis.", score: 0 },
                { text: "Menghafal ciri-ciri kalimat saran dan kalimat perintah secara berulang-ulang sebelum bel istirahat.", score: 0 },
                { text: "Mengerjakan soal pilihan ganda melengkapi kalimat rumpang pada lembar kerja siswa secara diam.", score: 0 },
                { text: "Mendengarkan ceramah guru selama 40 menit tentang pentingnya menjaga sopan santun dalam berbicara.", score: 0 }
            ]),
            exp: "Komponen <strong>Inquiry</strong> dalam <strong>CTL</strong> menekankan siklus penemuan pengetahuan melalui observasi fenomena nyata, bertanya, mengumpulkan bukti/data, menganalisis, dan mengomunikasikan kesimpulan, bukan sekadar menghafal definisi atau contoh jadi.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (CTL)"
        },
        {
            type: "BINARY",
            q: "Untuk memastikan siswa kelas VI SD benar-benar menyimak materi pra-kelas sebelum pembelajaran <strong>Flipped Classroom</strong> tentang tata cara menyajikan data diagram lingkaran, teknik asesmen formatif ringan yang paling efektif disematkan pada bahan ajar pra-kelas adalah...",
            ans: "Menyisipkan 2–3 pertanyaan cek pemahaman singkat atau meminta siswa menuliskan satu hal yang sudah dipahami dan satu pertanyaan yang masih membingungkan (ticket-to-enter).",
            opts: cleanAndValidateOptions([
                { text: "Menyisipkan 2–3 pertanyaan cek pemahaman singkat atau meminta siswa menuliskan satu hal yang sudah dipahami dan satu pertanyaan yang masih membingungkan (ticket-to-enter).", score: 1 },
                { text: "Memberikan ujian daring berdurasi 60 menit dengan 40 soal esai kompleks pada malam hari sebelum pelajaran.", score: 0 },
                { text: "Mewajibkan orang tua menandatangani surat pernyataan bermeterai bahwa anaknya telah menonton video.", score: 0 },
                { text: "Tidak memberikan umpan balik atau tindak lanjut apa pun atas pertanyaan pra-kelas saat masuk ke ruang kelas.", score: 0 },
                { text: "Menggunakan skor kuis pra-kelas sebagai komponen utama penentu kenaikan kelas siswa.", score: 0 }
            ]),
            exp: "Dalam <strong>Flipped Classroom</strong>, strategi <em>ticket-to-enter</em> atau kuis diagnostik mikro membantu guru memetakan miskonsepsi awal siswa sebelum jam pelajaran dimulai, sehingga diskusi kelas dapat langsung menyasar bagian yang paling membutuhkan pendalaman.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (Flipped Classroom)"
        },
        {
            type: "BINARY",
            q: "Seorang guru kelas I SD merancang kegiatan awal pembelajaran tematik dengan menyanyikan lagu 'Bangun Tidur' bersama-sama, lalu mengajak siswa menceritakan kebiasaan merapikan tempat tidur sebelum berangkat sekolah, mengaitkannya dengan aturan di rumah (PPKn), kosakata kegiatan pagi hari (Bahasa Indonesia), dan urutan waktu (Matematika). Kegiatan pembuka ini menunjukkan fungsi tema sebagai...",
            ans: "Pemersatu dan pengikat konteks pengalaman konkret anak sehingga perpindahan fokus antar-muatan pelajaran terasa alami dan bermakna.",
            opts: cleanAndValidateOptions([
                { text: "Pemersatu dan pengikat konteks pengalaman konkret anak sehingga perpindahan fokus antar-muatan pelajaran terasa alami dan bermakna.", score: 1 },
                { text: "Pengganti seluruh capaian kompetensi dasar matematika dan bahasa menjadi pelajaran seni musik semata.", score: 0 },
                { text: "Alat untuk membatasi rasa ingin tahu siswa agar tidak bertanya di luar lirik lagu yang dinyanyikan.", score: 0 },
                { text: "Metode menghafal urutan mata pelajaran harian agar siswa tidak salah membawa buku paket.", score: 0 },
                { text: "Strategi mengurangi jam tatap muka guru di kelas rendah dengan memperbanyak kegiatan bernyanyi.", score: 0 }
            ]),
            exp: "Dalam <strong>Pembelajaran Tematik Terpadu</strong>, tema berfungsi sebagai benang merah kontekstual yang mengikat berbagai konsep dari beragam disiplin ilmu sehingga sesuai dengan cara pandang anak usia dini/SD awal yang masih bersifat holistik (utuh).",
            cat: "Pedagogik - Model & Strategi Pembelajaran (Pembelajaran Tematik)"
        },
        {
            type: "BINARY",
            q: "Perhatikan perbedaan mendasar antara <strong>Pembelajaran Berdiferensiasi (Differentiated Instruction)</strong> dan <strong>Universal Design for Learning (UDL)</strong> berikut:<div style='margin: 12px 0; text-align: center;'><svg width='320' height='100' viewBox='0 0 320 100' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='12' width='140' height='76' rx='6' fill='#EEF2FF' stroke='#4F46E5' stroke-width='1.5'/><text x='80' y='28' fill='#312E81' font-size='8' font-weight='bold' text-anchor='middle'>Universal Design (UDL)</text><text x='80' y='44' fill='#334155' font-size='7' text-anchor='middle'>• Proaktif sejak awal desain</text><text x='80' y='57' fill='#334155' font-size='7' text-anchor='middle'>• Menghapus hambatan kurikulum</text><text x='80' y='70' fill='#334155' font-size='7' text-anchor='middle'>• Fleksibel untuk semua sejak awal</text><rect x='170' y='12' width='140' height='76' rx='6' fill='#ECFDF5' stroke='#059669' stroke-width='1.5'/><text x='240' y='28' fill='#065F46' font-size='8' font-weight='bold' text-anchor='middle'>Diferensiasi (DI)</text><text x='240' y='44' fill='#334155' font-size='7' text-anchor='middle'>• Responsif terhadap data asesmen</text><text x='240' y='57' fill='#334155' font-size='7' text-anchor='middle'>• Penyesuaian konten/proses/produk</text><text x='240' y='70' fill='#334155' font-size='7' text-anchor='middle'>• Berbasis kesiapan, minat, profil</text></svg></div>Bagaimana kedua pendekatan ini saling melengkapi ketika diterapkan oleh guru SD dalam satu ekosistem kelas inklusif?",
            ans: "UDL membangun lingkungan dan kurikulum yang fleksibel serta aksesibel sejak tahap perencanaan awal, sementara diferensiasi menyesuaikan intervensi secara responsif berdasarkan hasil asesmen formatif kebutuhan spesifik tiap siswa.",
            opts: cleanAndValidateOptions([
                { text: "UDL membangun lingkungan dan kurikulum yang fleksibel serta aksesibel sejak tahap perencanaan awal, sementara diferensiasi menyesuaikan intervensi secara responsif berdasarkan hasil asesmen formatif kebutuhan spesifik tiap siswa.", score: 1 },
                { text: "UDL hanya digunakan untuk siswa penyandang disabilitas berat, sedangkan diferensiasi hanya digunakan untuk siswa berbakat akademik.", score: 0 },
                { text: "UDL menuntut penyeragaman media ajar tunggal, sedangkan diferensiasi mengharuskan pembuatan 30 RPP berbeda setiap hari.", score: 0 },
                { text: "UDL berfokus pada penilaian akhir semester, sedangkan diferensiasi hanya mengatur tata letak kursi dan meja kelas.", score: 0 },
                { text: "Keduanya merupakan pendekatan yang saling bertentangan sehingga tidak boleh digunakan bersama dalam satu sekolah.", score: 0 }
            ]),
            exp: "<strong>UDL</strong> bersifat <em>proaktif dan sistemik</em> (merancang opsi beragam sejak awal sehingga meminimalkan hambatan belajar bagi semua), sedangkan <strong>Pembelajaran Berdiferensiasi</strong> bersifat <em>responsif</em> terhadap bukti asesmen kesiapan, minat, dan profil belajar aktual peserta didik di kelas.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi & Inklusif (UDL)"
        },
        {
            type: "BINARY",
            q: "Dalam implementasi <strong>Teaching at the Right Level (TaRL)</strong> pada kelas IV SD untuk materi operasi hitung bilangan cacah, seorang guru menyusun aktivitas bermain kartu bilangan untuk kelompok level pemula (mengenal nilai tempat dan penjumlahan tanpa menyimpan), latihan menggunakan blok Dienes untuk kelompok level berkembang (penjumlahan dengan menyimpan), dan pemecahan soal cerita multi-langkah untuk kelompok level mahir. Strategi diferensiasi dalam kerangka <strong>TaRL</strong> tersebut terutama menyasar aspek...",
            ans: "Diferensiasi proses dan konten berdasarkan tingkat kesiapan belajar (readiness level) peserta didik",
            opts: cleanAndValidateOptions([
                { text: "Diferensiasi proses dan konten berdasarkan tingkat kesiapan belajar (readiness level) peserta didik", score: 1 },
                { text: "Diferensiasi lingkungan fisik berdasarkan preferensi warna dinding kelas", score: 0 },
                { text: "Penurunan permanen standar kelulusan bagi kelompok level pemula", score: 0 },
                { text: "Pengelompokan berdasarkan latar belakang pekerjaan orang tua siswa", score: 0 },
                { text: "Penyeragaman tingkat kesulitan soal tanpa mempertimbangkan penguasaan prasyarat", score: 0 }
            ]),
            exp: "Dalam <strong>TaRL</strong>, guru menyesuaikan kompleksitas materi (<em>konten</em>) dan bentuk perancah aktivitas belajar (<em>proses</em>) agar selaras dengan zona kesiapan belajar (<em>readiness</em>) masing-masing kelompok siswa.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi & Inklusif (TaRL)"
        },
        {
            type: "BINARY",
            q: "Di sebuah kelas III SD terdapat peserta didik dengan hambatan penglihatan sebagian (<em>low vision</em>). Agar siswa tersebut dapat berpartisipasi setara bersama teman-teman sekelasnya tanpa diskriminasi, penyesuaian pedagogis yang paling tepat dilakukan oleh guru adalah...",
            ans: "Menempatkan siswa di bangku barisan depan dekat papan tulis, menyediakan lembar kerja dengan ukuran huruf diperbesar (large print) dan kontras tinggi, serta mendeskripsikan materi visual secara verbal.",
            opts: cleanAndValidateOptions([
                { text: "Menempatkan siswa di bangku barisan depan dekat papan tulis, menyediakan lembar kerja dengan ukuran huruf diperbesar (large print) dan kontras tinggi, serta mendeskripsikan materi visual secara verbal.", score: 1 },
                { text: "Meminta siswa tersebut hanya mendengarkan dari bangku paling belakang tanpa perlu diberi lembar kerja.", score: 0 },
                { text: "Menyarankan orang tua memindahkan anaknya ke sekolah terpisah meskipun siswa mampu mengikuti kurikulum reguler dengan akomodasi.", score: 0 },
                { text: "Menggunakan spidol berwarna kuning muda di atas papan tulis putih agar terlihat lebih estetik.", score: 0 },
                { text: "Membebaskan siswa tersebut dari seluruh tugas membaca dan menulis di semua mata pelajaran.", score: 0 }
            ]),
            exp: "Prinsip pendidikan inklusif menjamin hak setiap anak belajar di lingkungan yang paling tidak membatasi (<em>least restrictive environment</em>) dengan menyediakan <strong>akomodasi yang layak (reasonable accommodation)</strong> seperti <em>large print</em>, kontras warna tinggi, pengaturan posisi duduk optimal, dan deskripsi verbal.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi & Inklusif"
        },
        {
            type: "BINARY",
            q: "Seorang guru kelas IV SD sering kali tertukar dalam memilih antara model <strong>Problem-Based Learning (PBL)</strong> dan <strong>Project-Based Learning (PjBL)</strong>. Perbedaan karakteristik luaran (<em>output</em>) utama antara kedua model tersebut dalam pembelajaran SD adalah...",
            ans: "PBL berfokus pada proses penyelidikan untuk merumuskan alternatif pemecahan masalah (bisa berupa rekomendasi, rencana solusi, atau argumen), sedangkan PjBL menuntut terciptanya suatu produk atau artefak nyata yang dirancang, diuji, dan dipamerkan.",
            opts: cleanAndValidateOptions([
                { text: "PBL berfokus pada proses penyelidikan untuk merumuskan alternatif pemecahan masalah (bisa berupa rekomendasi, rencana solusi, atau argumen), sedangkan PjBL menuntut terciptanya suatu produk atau artefak nyata yang dirancang, diuji, dan dipamerkan.", score: 1 },
                { text: "PBL hanya boleh diterapkan pada mata pelajaran IPAS, sedangkan PjBL hanya boleh diterapkan pada mata pelajaran Seni Budaya.", score: 0 },
                { text: "PBL tidak membutuhkan kerja kelompok siswa, sedangkan PjBL wajib dikerjakan secara individual tanpa diskusi.", score: 0 },
                { text: "PBL selalu diselesaikan dalam waktu 15 menit, sedangkan PjBL wajib berlangsung selama satu tahun penuh.", score: 0 },
                { text: "PBL menggunakan masalah fiktif dari buku teks lama, sedangkan PjBL tidak memerlukan pertanyaan pemantik awal.", score: 0 }
            ]),
            exp: "Meskipun keduanya berakar pada konstruktivisme dan pembelajaran berbasis inkuiri, <strong>PBL</strong> berpusat pada analisis dan resolusi masalah terbuka (<em>ill-structured problem</em>), sementara <strong>PjBL</strong> berorientasi pada siklus perancangan, produksi, pengujian, dan publikasi sebuah <strong>produk/artefak nyata</strong>.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (PBL & PjBL)"
        },
        {
            type: "BINARY",
            q: "Dalam pembelajaran matematika kelas V SD tentang jaring-jaring kubus dengan model <strong>Discovery Learning</strong>, guru membagikan berbagai bentuk potongan kardus terdiri atas 6 persegi yang tersambung secara berbeda. Siswa diminta melipat setiap pola untuk menemukan mana yang membentuk kubus sempurna dan mana yang gagal. Manfaat kognitif langsung dari tahap <em>Data Collection</em> dan <em>Data Processing</em> ini adalah...",
            ans: "Siswa membangun pemahaman spasial secara konkret mengenai posisi sisi alas, tutup, dan sisi tegak yang saling berhadapan tanpa sekadar menghafal 11 gambar pola di buku.",
            opts: cleanAndValidateOptions([
                { text: "Siswa membangun pemahaman spasial secara konkret mengenai posisi sisi alas, tutup, dan sisi tegak yang saling berhadapan tanpa sekadar menghafal 11 gambar pola di buku.", score: 1 },
                { text: "Siswa terlatih memotong kardus dengan cepat sehingga siap menjadi pengrajin kotak kemasan.", score: 0 },
                { text: "Guru tidak perlu lagi mengecek pemahaman siswa karena semua pola kardus pasti membentuk kubus.", score: 0 },
                { text: "Siswa menghindari penggunaan penalaran logis karena cukup menebak pola yang benar secara acak.", score: 0 },
                { text: "Pembelajaran menjadi lebih singkat dibandingkan guru langsung menggambar pola kubus di papan tulis.", score: 0 }
            ]),
            exp: "Melalui manipulasi langsung pada <strong>Discovery Learning</strong>, siswa menguji hipotesis spasial secara empiris (melihat sisi mana yang bertumpuk dan sisi mana yang kosong), sehingga konsep jaring-jaring kubus tersimpan kuat dalam memori jangka panjang.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (Discovery Learning)"
        },
        {
            type: "BINARY",
            q: "Dalam penerapan model kooperatif <strong>Jigsaw</strong> di kelas IV SD, seorang guru menemukan bahwa kualitas penjelasan siswa dalam kelompok asal masih kurang merata karena beberapa siswa di kelompok ahli hanya menyalin kalimat buku teks tanpa memahaminya. Perbaikan desain lembar kerja pada <strong>Kelompok Ahli</strong> yang paling tepat dilakukan guru adalah...",
            ans: "Menyediakan panduan pertanyaan pemandu analisis dan meminta kelompok ahli membuat bagan visual atau contoh konkret dengan bahasa mereka sendiri sebelum kembali ke kelompok asal.",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan panduan pertanyaan pemandu analisis dan meminta kelompok ahli membuat bagan visual atau contoh konkret dengan bahasa mereka sendiri sebelum kembali ke kelompok asal.", score: 1 },
                { text: "Meminta kelompok ahli menghafal seluruh paragraf buku paket kata demi kata lalu mengucapkannya dengan cepat.", score: 0 },
                { text: "Mengganti bacaan siswa dengan teks berbahasa asing agar siswa tidak menyalin kalimat buku teks.", score: 0 },
                { text: "Menghapus sesi diskusi kelompok ahli dan menyuruh siswa langsung mengerjakan soal ujian mandiri.", score: 0 },
                { text: "Memberikan kunci jawaban lengkap kepada kelompok ahli untuk dibacakan di kelompok asal.", score: 0 }
            ]),
            exp: "Agar siswa di <strong>Kelompok Ahli</strong> benar-benar mengolah informasi (<em>deep processing</em>) dan bukan sekadar membacakan ulang teks, guru perlu memberikan pertanyaan pemantik konseptual serta tugas membuat representasi visual/contoh sendiri untuk diajarkan kepada rekan kelompok asalnya.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (Jigsaw)"
        },
        {
            type: "BINARY",
            q: "Dalam pendekatan <strong>Contextual Teaching and Learning (CTL)</strong>, asesmen autentik (<em>Authentic Assessment</em>) memiliki peran krusial untuk mengukur capaian belajar siswa SD. Contoh asesmen autentik yang paling tepat untuk pembelajaran Bahasa Indonesia kelas V SD materi menulis surat undangan resmi kegiatan sekolah adalah...",
            ans: "Menilai draf dan hasil akhir surat undangan kegiatan perkemahan atau pentas seni sekolah yang benar-benar akan dikirimkan kepada orang tua menggunakan rubrik struktur surat, ejaan, dan kesantunan bahasa.",
            opts: cleanAndValidateOptions([
                { text: "Menilai draf dan hasil akhir surat undangan kegiatan perkemahan atau pentas seni sekolah yang benar-benar akan dikirimkan kepada orang tua menggunakan rubrik struktur surat, ejaan, dan kesantunan bahasa.", score: 1 },
                { text: "Memberikan 30 soal pilihan ganda mengenai pengertian kepala surat, nomor surat, dan tembusan.", score: 0 },
                { text: "Meminta siswa menghafal ukuran margin kertas surat resmi dalam satuan sentimeter.", score: 0 },
                { text: "Menilai tulisan siswa hanya berdasarkan jenis merek pulpen dan warna kertas yang digunakan.", score: 0 },
                { text: "Menguji siswa dengan soal menjodohkan istilah bagian-bagian surat dari buku paket.", score: 0 }
            ]),
            exp: "<strong>Authentic Assessment</strong> dalam <strong>CTL</strong> menilai pengetahuan dan keterampilan siswa dalam konteks tugas dunia nyata yang bermakna, berfokus pada proses maupun produk nyata, serta menggunakan rubrik kriteria yang jelas.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (CTL)"
        },
        {
            type: "BINARY",
            q: "Dalam merancang video atau bahan ajar pra-kelas untuk <strong>Flipped Classroom</strong> bagi peserta didik sekolah dasar (usia 7–12 tahun), prinsip desain multimedia yang paling penting diperhatikan guru agar retensi dan perhatian siswa tetap optimal adalah...",
            ans: "Menjaga durasi tetap singkat (sekitar 4–7 menit per konsep inti), menggunakan visualisasi konkret yang jelas, serta menghindari teks layar yang terlalu padat.",
            opts: cleanAndValidateOptions([
                { text: "Menjaga durasi tetap singkat (sekitar 4–7 menit per konsep inti), menggunakan visualisasi konkret yang jelas, serta menghindari teks layar yang terlalu padat.", score: 1 },
                { text: "Merekam ceramah guru selama 45 menit penuh tanpa jeda agar seluruh isi satu bab tersampaikan sekaligus.", score: 0 },
                { text: "Menambahkan musik latar yang sangat keras dan animasi berkedip terus-menerus agar terlihat meriah.", score: 0 },
                { text: "Menampilkan seluruh halaman buku teks dalam ukuran huruf kecil di layar tanpa narasi penjelasan.", score: 0 },
                { text: "Menggunakan istilah akademik abstrak tingkat tinggi tanpa contoh ilustrasi kehidupan sehari-hari.", score: 0 }
            ]),
            exp: "Sesuai rentang atensi anak usia SD dan prinsip pembelajaran multimedia (Richard Mayer), materi pra-kelas <strong>Flipped Classroom</strong> harus bersifat <em>micro-learning</em> (4–7 menit), berfokus pada satu ide pokok, memadukan narasi dan visual relevan, serta menghindari beban kognitif ekstrinsik.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (Flipped Classroom)"
        },
        {
            type: "BINARY",
            q: "Dalam pelaksanaan <strong>Pembelajaran Tematik Terpadu</strong> di kelas II SD, guru menerapkan metode bermain peran (<em>role playing</em>) transaksi di pasar tradisional untuk memadukan muatan PPKn (sikap jujur dan santun), Matematika (kesetaraan nilai pecahan uang rupiah), dan Bahasa Indonesia (ungkapan permintaan tolong dan terima kasih). Dampak positif utama dari keterpaduan aktivitas tersebut adalah...",
            ans: "Efisiensi waktu belajar sekaligus penguatan transfer konsep karena siswa mengalami langsung keterkaitan antar-ilmu dalam satu situasi utuh.",
            opts: cleanAndValidateOptions([
                { text: "Efisiensi waktu belajar sekaligus penguatan transfer konsep karena siswa mengalami langsung keterkaitan antar-ilmu dalam satu situasi utuh.", score: 1 },
                { text: "Siswa tidak perlu lagi berlatih menghitung penjumlahan nilai uang karena sudah diwakili oleh aktivitas bermain.", score: 0 },
                { text: "Guru dapat menghapus seluruh instrumen penilaian matematika karena sudah tergabung dalam pelajaran bahasa.", score: 0 },
                { text: "Pembelajaran menjadi tidak terstruktur karena siswa bebas bermain tanpa tujuan kompetensi yang jelas.", score: 0 },
                { text: "Materi PPKn dan Matematika kehilangan karakteristik keilmuannya karena melebur tanpa indikator capaian.", score: 0 }
            ]),
            exp: "<strong>Pembelajaran Tematik Terpadu</strong> mencegah tumpang tindih materi yang terfragmentasi, menghemat waktu pembelajaran, serta membantu siswa SD memahami bahwa keterampilan berhitung, berbahasa, dan bersikap bekerja bersama dalam kehidupan nyata.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (Pembelajaran Tematik)"
        },
        {
            type: "BINARY",
            q: "Perhatikan pernyataan berikut terkait miskonsepsi yang sering terjadi dalam penerapan <strong>Pembelajaran Berdiferensiasi</strong> di sekolah dasar. Manakah praktik guru yang merupakan penerapan diferensiasi yang <strong>tepat</strong> dan bukan miskonsepsi?",
            ans: "Guru merancang 2–3 variasi jalur tugas berjenjang berdasarkan data asesmen formatif kesiapan siswa untuk mencapai tujuan pembelajaran inti yang sama, disertai pengelompokan yang dinamis.",
            opts: cleanAndValidateOptions([
                { text: "Guru merancang 2–3 variasi jalur tugas berjenjang berdasarkan data asesmen formatif kesiapan siswa untuk mencapai tujuan pembelajaran inti yang sama, disertai pengelompokan yang dinamis.", score: 1 },
                { text: "Guru menyusun 25 rencana pembelajaran yang berbeda setiap hari untuk masing-masing dari 25 siswa di kelasnya.", score: 0 },
                { text: "Guru selalu membiarkan siswa memilih tugas yang paling mudah sepanjang semester tanpa pernah menantang mereka naik level.", score: 0 },
                { text: "Guru memberikan jumlah soal dua kali lebih banyak kepada siswa yang cepat selesai sebagai bentuk diferensiasi.", score: 0 },
                { text: "Guru menetapkan kelompok 'pintar', 'sedang', dan 'kurang' secara permanen sejak hari pertama masuk sekolah hingga akhir tahun.", score: 0 }
            ]),
            exp: "<strong>Pembelajaran Berdiferensiasi</strong> bukanlah pengajaran individual 1-on-1 untuk setiap siswa maupun pemberian soal lebih banyak (kuantitas) bagi siswa cepat, melainkan penyesuaian kualitas proses, konten, atau produk secara terkelola (2–3 variasi jalur) berdasarkan asesmen formatif yang dinamis.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi & Inklusif"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka <strong>Universal Design for Learning (UDL)</strong>, guru kelas VI SD menyediakan glosarium kosakata sulit dengan dukungan gambar dan pelafalan audio pada teks bacaan IPAS digital, serta memperbolehkan siswa menggunakan fitur <em>speech-to-text</em> atau peta pikiran saat menyusun draf awal laporan pengamatan. Tujuan utama dari penyediaan dukungan teknologi dan non-teknologi tersebut dalam UDL adalah...",
            ans: "Menghilangkan hambatan akses (barriers) pada mekanisme penyajian maupun pengerjaan tugas sehingga asesmen benar-benar mengukur pemahaman konsep sains siswa, bukan hambatan teknis menulis atau membaca.",
            opts: cleanAndValidateOptions([
                { text: "Menghilangkan hambatan akses (barriers) pada mekanisme penyajian maupun pengerjaan tugas sehingga asesmen benar-benar mengukur pemahaman konsep sains siswa, bukan hambatan teknis menulis atau membaca.", score: 1 },
                { text: "Menggantikan seluruh kemampuan berpikir kritis siswa dengan kecerdasan buatan yang mengerjakan laporan secara otomatis.", score: 0 },
                { text: "Menurunkan ekspektasi capaian ilmiah bagi siswa yang membutuhkan dukungan aksesibilitas.", score: 0 },
                { text: "Mewajibkan seluruh sekolah dasar membeli perangkat komputer tablet mahal sebelum menerapkan kurikulum.", score: 0 },
                { text: "Menghapus pelajaran menulis tangan dan membaca nyaring dari struktur kurikulum sekolah dasar.", score: 0 }
            ]),
            exp: "Filosofi inti <strong>UDL</strong> adalah bahwa hambatan belajar sering kali terletak pada desain kurikulum yang kaku (<em>disabling curriculum</em>), bukan pada diri peserta didik. Dengan menyediakan perancah aksesibilitas yang tepat, siswa dapat menunjukkan penguasaan konsep inti secara adil.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi & Inklusif (UDL)"
        },
        {
            type: "BINARY",
            q: "Dalam pelaksanaan program <strong>Teaching at the Right Level (TaRL)</strong> di kelas II SD, hasil asesmen awal menunjukkan kelompok siswa pada level 'Kata' (sudah mampu membaca kata sederhana seperti <em>buku, meja, bola</em>, namun masih terbata-bata saat membaca kalimat utuh 5–7 kata). Aktivitas pembelajaran terarah yang paling sesuai untuk membantu kelompok ini naik ke level 'Kalimat/Paragraf' adalah...",
            ans: "Permainan menyusun kartu kata menjadi kalimat bermakna disertai latihan membaca berpasangan (paired reading) cerita pendek bergambar dengan intonasi dan jeda.",
            opts: cleanAndValidateOptions([
                { text: "Permainan menyusun kartu kata menjadi kalimat bermakna disertai latihan membaca berpasangan (paired reading) cerita pendek bergambar dengan intonasi dan jeda.", score: 1 },
                { text: "Kembali mengulang latihan mengenal bentuk dan bunyi huruf vokal tunggal selama satu bulan penuh.", score: 0 },
                { text: "Langsung menugaskan siswa membaca buku ensiklopedia sains tanpa ilustrasi sepanjang tiga halaman.", score: 0 },
                { text: "Menyuruh siswa menyalin kamus bahasa Indonesia tanpa melatih kelancaran membaca lisan.", score: 0 },
                { text: "Memberikan tes pilihan ganda mengenai unsur intrinsik novel remaja untuk melatih pemahaman bacaan.", score: 0 }
            ]),
            exp: "Dalam metodologi <strong>TaRL</strong> (seperti klasifikasi level <em>Pemula – Huruf – Kata – Paragraf – Cerita</em>), aktivitas pembelajaran dirancang tepat satu tingkat di atas penguasaan saat ini: dari level <em>Kata</em> menuju <em>Paragraf</em> melalui permainan merangkai kata dan membaca terpandu.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi & Inklusif (TaRL)"
        },
        {
            type: "BINARY",
            q: "Dalam sebuah kelas inklusif kelas IV SD, guru mengajak seluruh siswa melakukan simulasi sederhana untuk memahami keragaman cara belajar dan kebutuhan teman, serta menetapkan kesepakatan kelas anti-perundungan (<em>anti-bullying</em>). Tindakan guru ini membangun dimensi utama pendidikan inklusif menurut Booth & Ainscow (<em>Index for Inclusion</em>), yaitu...",
            ans: "Menciptakan budaya inklusif (creating inclusive cultures) yang aman, saling menghargai, dan menerima keberagaman setiap warga kelas",
            opts: cleanAndValidateOptions([
                { text: "Menciptakan budaya inklusif (creating inclusive cultures) yang aman, saling menghargai, dan menerima keberagaman setiap warga kelas", score: 1 },
                { text: "Menerapkan kebijakan segregasi kelas khusus bagi siswa yang berbeda kemampuan", score: 0 },
                { text: "Menyeragamkan gaya belajar seluruh siswa agar mengikuti satu standar tunggal", score: 0 },
                { text: "Membatasi interaksi sosial antara siswa reguler dan siswa berkebutuhan khusus saat jam istirahat", score: 0 },
                { text: "Menghilangkan asesmen diagnostik demi mencegah identifikasi kebutuhan belajar siswa", score: 0 }
            ]),
            exp: "Menurut <em>Index for Inclusion</em> (Booth & Ainscow), pendidikan inklusif bertumpu pada tiga dimensi yang saling terkait: (1) <strong>Menciptakan Budaya Inklusif</strong> (nilai kebersamaan dan penerimaan), (2) <em>Menghasilkan Kebijakan Inklusif</em>, dan (3) <em>Mengembangkan Praktik Inklusif</em>.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi & Inklusif"
        },
        {
            type: "BINARY",
            q: "Ketika merancang integrasi antara model <strong>Problem-Based Learning (PBL)</strong> dan <strong>Pembelajaran Berdiferensiasi</strong> pada materi pengolahan sampah di kelas V SD, cara guru mendiferensiasi proses penyelidikan bagi kelompok dengan tingkat kesiapan belajar yang beragam adalah...",
            ans: "Menyediakan panduan langkah penyelidikan terstruktur dan daftar sumber bacaan terkurasi bagi kelompok yang memerlukan bimbingan lebih, sementara kelompok yang siap diberi kebebasan merancang instrumen observasi mandiri.",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan panduan langkah penyelidikan terstruktur dan daftar sumber bacaan terkurasi bagi kelompok yang memerlukan bimbingan lebih, sementara kelompok yang siap diberi kebebasan merancang instrumen observasi mandiri.", score: 1 },
                { text: "Memberikan topik masalah pengolahan sampah hanya kepada kelompok siswa berprestasi, sedangkan kelompok lain diberi tugas mewarnai gambar.", score: 0 },
                { text: "Membiarkan seluruh kelompok tanpa panduan apa pun meskipun sebagian siswa belum memahami cara mengumpulkan data.", score: 0 },
                { text: "Menyuruh kelompok siswa yang lebih mahir mengerjakan seluruh laporan penelitian milik kelompok lain.", score: 0 },
                { text: "Membatalkan diskusi pemecahan masalah dan menggantinya dengan ceramah satu arah agar semua siswa selesai bersamaan.", score: 0 }
            ]),
            exp: "Integrasi <strong>PBL</strong> dan <strong>Diferensiasi Proses</strong> terwujud melalui pemberian <em>scaffolding</em> berjenjang (<em>tiered scaffolding</em>): semua kelompok memecahkan masalah inti yang sama, namun tingkat struktur panduan penyelidikan disesuaikan dengan kesiapan belajar masing-masing kelompok.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (PBL)"
        },
        {
            type: "BINARY",
            q: "Dalam sebuah unit <strong>Project-Based Learning (PjBL)</strong> bertema 'Kewirausahaan Cilik: Mengolah Produk Pangan Lokal Sehat' di kelas VI SD yang memadukan IPAS, Matematika (perhitungan modal dan laba \\( \\text{Laba} = \\text{Harga Jual} - \\text{Modal} \\)), serta Bahasa Indonesia (teks iklan), keterlibatan mitra luar seperti pelaku UMKM pangan sekitar sekolah sebagai narasumber memberikan nilai tambah utama berupa...",
            ans: "Menghadirkan autentisitas dunia nyata dan standar kualitas profesional sehingga siswa melihat relevansi langsung antara pelajaran sekolah dan kehidupan masyarakat.",
            opts: cleanAndValidateOptions([
                { text: "Menghadirkan autentisitas dunia nyata dan standar kualitas profesional sehingga siswa melihat relevansi langsung antara pelajaran sekolah dan kehidupan masyarakat.", score: 1 },
                { text: "Menggantikan tugas guru kelas sepenuhnya sehingga guru tidak perlu merancang rubrik penilaian proyek.", score: 0 },
                { text: "Menjadikan siswa sebagai tenaga kerja produksi untuk menjualkan barang dagangan milik narasumber.", score: 0 },
                { text: "Menghilangkan kebutuhan siswa untuk melakukan perhitungan modal dan analisis kelayakan produk.", score: 0 },
                { text: "Memfokuskan penilaian semata-mata pada besarnya keuntungan uang tunai yang dikumpulkan siswa.", score: 0 }
            ]),
            exp: "Salah satu kriteria emas dalam <strong>Gold Standard PjBL</strong> (Buck Institute for Education) adalah <em>Authenticity</em> dan <em>Public Product</em>: menghubungkan proyek kelas dengan konteks nyata masyarakat serta melibatkan pakar/praktisi lokal untuk memperkaya wawasan dan umpan balik autentik.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (PjBL)"
        },
        {
            type: "BINARY",
            q: "Seorang guru kelas V SD menggabungkan model <strong>Flipped Classroom</strong> dengan strategi kooperatif <strong>Jigsaw</strong> pada materi sejarah perjuangan mempertahankan kemerdekaan Indonesia. Setelah siswa menyimak video pengantar di rumah, saat di kelas siswa dibagi ke dalam kelompok ahli untuk membedah peristiwa pertempuran daerah yang berbeda. Alasan pedagogis yang menjadikan kombinasi kedua model ini sangat efektif adalah...",
            ans: "Pemahaman gambaran besar kronologi di rumah menghemat waktu tatap muka, sehingga jam pelajaran di kelas dapat dimaksimalkan untuk pendalaman analisis di kelompok ahli dan diskusi silang di kelompok asal.",
            opts: cleanAndValidateOptions([
                { text: "Pemahaman gambaran besar kronologi di rumah menghemat waktu tatap muka, sehingga jam pelajaran di kelas dapat dimaksimalkan untuk pendalaman analisis di kelompok ahli dan diskusi silang di kelompok asal.", score: 1 },
                { text: "Guru tidak perlu lagi memfasilitasi diskusi kelas karena seluruh kegiatan belajar sudah selesai di rumah.", score: 0 },
                { text: "Siswa dapat menghindari kerja sama kelompok karena masing-masing sudah menonton video sendiri di rumah.", score: 0 },
                { text: "Kombinasi ini menghilangkan kebutuhan adanya evaluasi pemahaman individual di akhir pembelajaran.", score: 0 },
                { text: "Materi sejarah tidak lagi memerlukan sumber bacaan tekstual karena sepenuhnya digantikan video.", score: 0 }
            ]),
            exp: "Sinergi <strong>Flipped Classroom</strong> dan <strong>Jigsaw</strong> mengatasi kendala klasik keterbatasan waktu dalam diskusi kooperatif: fondasi pengetahuan faktual dibangun sebelum kelas, sehingga waktu kelas didedikasikan penuh untuk kolaborasi mendalam, argumentasi, dan <em>peer teaching</em>.",
            cat: "Pedagogik - Model & Strategi Pembelajaran (Flipped Classroom & Jigsaw)"
        },
        {
            type: "BINARY",
            q: "Perhatikan skema keterkaitan antara asesmen diagnostik, perencanaan pembelajaran, dan tindak lanjut pada kelas SD yang menerapkan <strong>Teaching at the Right Level (TaRL)</strong> dan <strong>Pembelajaran Berdiferensiasi</strong> berikut:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='85' viewBox='0 0 330 85' xmlns='http://www.w3.org/2000/svg'><rect x='8' y='20' width='72' height='42' rx='6' fill='#4F46E5'/><text x='44' y='38' fill='#FFFFFF' font-size='7.5' font-weight='bold' text-anchor='middle'>Asesmen</text><text x='44' y='49' fill='#FDE047' font-size='7.5' font-weight='bold' text-anchor='middle'>Awal</text><path d='M 82 41 L 92 41' stroke='#334155' stroke-width='1.8'/><rect x='94' y='20' width='72' height='42' rx='6' fill='#0284C7'/><text x='130' y='38' fill='#FFFFFF' font-size='7.5' font-weight='bold' text-anchor='middle'>Pemetaan</text><text x='130' y='49' fill='#FDE047' font-size='7.5' font-weight='bold' text-anchor='middle'>Kebutuhan</text><path d='M 168 41 L 178 41' stroke='#334155' stroke-width='1.8'/><rect x='180' y='20' width='72' height='42' rx='6' fill='#059669'/><text x='216' y='38' fill='#FFFFFF' font-size='7.5' font-weight='bold' text-anchor='middle'>Diferensiasi</text><text x='216' y='49' fill='#FDE047' font-size='7.5' font-weight='bold' text-anchor='middle'>&amp; UDL</text><path d='M 254 41 L 264 41' stroke='#334155' stroke-width='1.8'/><rect x='266' y='20' width='56' height='42' rx='6' fill='#D97706'/><text x='294' y='38' fill='#FFFFFF' font-size='7.5' font-weight='bold' text-anchor='middle'>Refleksi</text><text x='294' y='49' fill='#FFFFFF' font-size='7.5' font-weight='bold' text-anchor='middle'>&amp; Ulang</text></svg></div>Berdasarkan siklus di atas, prinsip utama yang harus dipegang guru SD agar setiap peserta didik dalam kelas yang beragam mencapai perkembangan optimal adalah...",
            ans: "Kesetaraan akses dan keadilan pedagogis (equity): memberikan dukungan dan tantangan yang sesuai kebutuhan masing-masing anak daripada memperlakukan semua anak secara seragam.",
            opts: cleanAndValidateOptions([
                { text: "Kesetaraan akses dan keadilan pedagogis (equity): memberikan dukungan dan tantangan yang sesuai kebutuhan masing-masing anak daripada memperlakukan semua anak secara seragam.", score: 1 },
                { text: "Keseragaman mutlak (uniformity): memberikan materi, kecepatan, dan instrumen ujian yang persis sama kepada seluruh siswa tanpa kecuali.", score: 0 },
                { text: "Seleksi alamiah akademik: hanya membimbing siswa yang cepat memahami materi agar target kurikulum selesai lebih awal.", score: 0 },
                { text: "Pelabelan tetap: mengelompokkan siswa berdasarkan hasil tes awal dan mempertahankan pengelompokan tersebut tanpa evaluasi ulang.", score: 0 },
                { text: "Penyederhanaan menyeluruh: menurunkan standar seluruh kelas ke tingkat paling dasar agar tidak ada siswa yang merasa kesulitan.", score: 0 }
            ]),
            exp: "Baik <strong>Pembelajaran Berdiferensiasi</strong>, <strong>UDL</strong>, maupun <strong>TaRL</strong> berlandaskan prinsip <strong>keadilan pedagogis (equity)</strong> dan <em>growth mindset</em>: setiap anak dapat bertumbuh secara optimal apabila guru merancang lingkungan yang menghilangkan hambatan dan memberikan tantangan serta dukungan tepat pada titik kesiapannya.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi & Inklusif"
        }
    ];

    soalPumumSDb.forEach((item) => {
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

    const soalPumumSDc = [
        {
            type: "BINARY",
            q: "Dalam asesmen literasi membaca siswa kelas III SD, guru menemukan beberapa siswa mampu melafalkan kata-kata pada teks bacaan dengan tepat, namun berhenti sejenak di setiap kata tanpa intonasi dan kesulitan menceritakan kembali isi paragraf. Berdasarkan komponen <em>Science of Reading</em> (Scarborough's Reading Rope), intervensi pembelajaran yang paling tepat difokuskan guru adalah...",
            ans: "Kelancaran membaca (reading fluency) dan penguatan kosakata serta strategi pemahaman bacaan agar memori kerja tidak habis hanya untuk mengeja kata.",
            opts: cleanAndValidateOptions([
                { text: "Kelancaran membaca (reading fluency) dan penguatan kosakata serta strategi pemahaman bacaan agar memori kerja tidak habis hanya untuk mengeja kata.", score: 1 },
                { text: "Latihan menyalin ulang seluruh halaman buku teks ke dalam buku tulis sebanyak lima kali setiap hari.", score: 0 },
                { text: "Menghafal daftar istilah tata bahasa baku seperti klausa subordinatif dan konjungsi korelatif.", score: 0 },
                { text: "Memberikan teks bacaan tanpa ilustrasi dengan ukuran huruf sangat kecil untuk melatih ketajaman mata.", score: 0 },
                { text: "Melarang siswa membaca bersuara dan memaksa mereka langsung mengerjakan 40 soal pilihan ganda.", score: 0 }
            ]),
            exp: "Menurut kerangka <em>Science of Reading</em>, kelancaran membaca (<strong>reading fluency</strong>: akurasi, kecepatan wajar, dan prosodi/intonasi) merupakan jembatan antara pengenalan kata (<em>decoding</em>) dan pemahaman bacaan (<em>reading comprehension</em>). Ketika <em>decoding</em> belum otomatis, kapasitas memori kerja terserap penuh sehingga pemahaman terhambat.",
            cat: "Pedagogik - Literasi & Numerasi SD"
        },
        {
            type: "BINARY",
            q: "Perhatikan kerangka kerja <strong>Technological Pedagogical Content Knowledge (TPACK)</strong> berikut:<div style='margin: 12px 0; text-align: center;'><svg width='280' height='155' viewBox='0 0 280 155' xmlns='http://www.w3.org/2000/svg'><circle cx='140' cy='55' r='44' fill='rgba(79, 70, 229, 0.22)' stroke='#4F46E5' stroke-width='2'/><text x='140' y='30' fill='#1E1B4B' font-size='8' font-weight='bold' text-anchor='middle'>Technological (TK)</text><circle cx='110' cy='102' r='44' fill='rgba(5, 150, 105, 0.22)' stroke='#059669' stroke-width='2'/><text x='82' y='125' fill='#064E3B' font-size='8' font-weight='bold' text-anchor='middle'>Pedagogical (PK)</text><circle cx='170' cy='102' r='44' fill='rgba(217, 119, 6, 0.22)' stroke='#D97706' stroke-width='2'/><text x='198' y='125' fill='#78350F' font-size='8' font-weight='bold' text-anchor='middle'>Content (CK)</text><text x='140' y='88' fill='#0F172A' font-size='8.5' font-weight='bold' text-anchor='middle'>TPACK</text></svg></div>Seorang guru kelas V SD merancang pembelajaran IPAS materi rangkaian listrik seri dan paralel menggunakan simulasi interaktif PhET Circuit Construction Kit dipadukan dengan model <em>Guided Inquiry</em> agar siswa dapat menguji hipotesis nyala lampu tanpa risiko korsleting listrik nyata. Keputusan guru tersebut mencerminkan irisan kompetensi...",
            ans: "TPACK (integrasi selaras antara materi rangkaian listrik, strategi inkuiri terbimbing, dan simulasi digital yang tepat guna)",
            opts: cleanAndValidateOptions([
                { text: "TPACK (integrasi selaras antara materi rangkaian listrik, strategi inkuiri terbimbing, dan simulasi digital yang tepat guna)", score: 1 },
                { text: "Technological Knowledge (TK) murni karena hanya menekankan keterampilan teknis mengoperasikan komputer", score: 0 },
                { text: "Content Knowledge (CK) murni karena hanya berfokus pada hafalan rumus hukum Ohm", score: 0 },
                { text: "Pedagogical Knowledge (PK) murni karena tidak melibatkan karakteristik spesifik konsep listrik", score: 0 },
                { text: "Substitusi mekanis tanpa nilai tambah pedagogis dalam eksplorasi konsep sains", score: 0 }
            ]),
            exp: "<strong>TPACK</strong> (Mishra & Koehler) terwujud ketika guru memadukan pemahaman mendalam atas materi ajar (<strong>CK</strong>: rangkaian seri-paralel), strategi mengajar yang efektif (<strong>PK</strong>: inkuiri terbimbing), dan pemilihan teknologi (<strong>TK</strong>: simulasi PhET) untuk mengatasi keterbatasan/risiko praktik konkret.",
            cat: "Pedagogik - Inovasi Teknologi (TPACK)"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka <strong>Cognitive Load Theory (CLT)</strong> yang dikembangkan oleh John Sweller, terdapat tiga jenis beban kognitif dalam memori kerja peserta didik: <em>Intrinsic Load</em>, <em>Extraneous Load</em>, dan <em>Germane Load</em>. Saat guru kelas IV SD membuat salindia (<em>slide</em>) presentasi materi siklus air, tindakan desain mana yang paling efektif untuk <strong>mengurangi Extraneous Cognitive Load</strong> (beban kognitif yang tidak relevan)?",
            ans: "Menghilangkan animasi dekoratif yang bergerak terus-menerus, musik latar yang mengganggu, serta meletakkan label teks langsung di samping bagian diagram siklus air (prinsip kedekatan spasial).",
            opts: cleanAndValidateOptions([
                { text: "Menghilangkan animasi dekoratif yang bergerak terus-menerus, musik latar yang mengganggu, serta meletakkan label teks langsung di samping bagian diagram siklus air (prinsip kedekatan spasial).", score: 1 },
                { text: "Menambahkan efek suara tepuk tangan dan gambar kartun berkedip di setiap sudut layar agar tampilan meriah.", score: 0 },
                { text: "Menuliskan seluruh paragraf penjelasan panjang di satu salindia dan memisahkan gambar di salindia terakhir.", score: 0 },
                { text: "Membacakan kata demi kata teks panjang di layar sambil memutar video berbeda di sisi kanan layar.", score: 0 },
                { text: "Menghapus seluruh ilustrasi visual dan menggantinya dengan daftar istilah ilmiah berbahasa Latin.", score: 0 }
            ]),
            exp: "<strong>Extraneous Cognitive Load</strong> ditimbulkan oleh cara penyajian materi yang buruk (efek perhatian terpecah / <em>split-attention effect</em> dan elemen dekoratif tidak relevan). Prinsip <em>coherence</em> dan <em>spatial contiguity</em> memangkas beban ekstrinsik sehingga memori kerja fokus membangun skema pengetahuan (<em>germane load</em>).",
            cat: "Pedagogik - Inovasi Teknologi (Cognitive Load Theory)"
        },
        {
            type: "BINARY",
            q: "Perhatikan lima kompetensi inti Pembelajaran Sosial Emosional (PSE) menurut kerangka <strong>CASEL</strong> berikut:<div style='margin: 12px 0; text-align: center;'><svg width='320' height='95' viewBox='0 0 320 95' xmlns='http://www.w3.org/2000/svg'><rect x='6' y='20' width='58' height='52' rx='6' fill='#4F46E5'/><text x='35' y='42' fill='#FFFFFF' font-size='7' font-weight='bold' text-anchor='middle'>Self-</text><text x='35' y='53' fill='#FDE047' font-size='7' font-weight='bold' text-anchor='middle'>Awareness</text><rect x='68' y='20' width='58' height='52' rx='6' fill='#0284C7'/><text x='97' y='42' fill='#FFFFFF' font-size='7' font-weight='bold' text-anchor='middle'>Self-</text><text x='97' y='53' fill='#FDE047' font-size='7' font-weight='bold' text-anchor='middle'>Management</text><rect x='130' y='20' width='58' height='52' rx='6' fill='#059669'/><text x='159' y='42' fill='#FFFFFF' font-size='7' font-weight='bold' text-anchor='middle'>Social</text><text x='159' y='53' fill='#FDE047' font-size='7' font-weight='bold' text-anchor='middle'>Awareness</text><rect x='192' y='20' width='58' height='52' rx='6' fill='#D97706'/><text x='221' y='42' fill='#FFFFFF' font-size='7' font-weight='bold' text-anchor='middle'>Relationship</text><text x='221' y='53' fill='#FDE047' font-size='7' font-weight='bold' text-anchor='middle'>Skills</text><rect x='254' y='20' width='60' height='52' rx='6' fill='#7C3AED'/><text x='284' y='42' fill='#FFFFFF' font-size='7' font-weight='bold' text-anchor='middle'>Responsible</text><text x='284' y='53' fill='#FDE047' font-size='7' font-weight='bold' text-anchor='middle'>Decision</text></svg></div>Sebelum memulai ulangan matematika, beberapa siswa kelas IV SD tampak cemas dan tegang. Guru memandu teknik pernapasan sadar <strong>STOP</strong> (<em>Stop, Take a deep breath, Observe, Proceed</em>) selama dua menit untuk membantu siswa mengenali rasa cemasnya lalu menenangkan diri agar fokus kembali. Praktik PSE ini secara langsung melatih kompetensi CASEL...",
            ans: "Kesadaran diri (self-awareness) dan pengelolaan diri (self-management)",
            opts: cleanAndValidateOptions([
                { text: "Kesadaran diri (self-awareness) dan pengelolaan diri (self-management)", score: 1 },
                { text: "Kesadaran sosial (social awareness) dan keterampilan berelasi (relationship skills)", score: 0 },
                { text: "Pengambilan keputusan yang bertanggung jawab (responsible decision-making) semata", score: 0 },
                { text: "Kompetisi akademik individual dan kepatuhan mekanis tanpa regulasi emosi", score: 0 },
                { text: "Penghindaran tugas kognitif yang menantang demi menjaga kenyamanan emosional", score: 0 }
            ]),
            exp: "Teknik <strong>STOP</strong> mengajak siswa menyadari emosi dan sensasi tubuh saat itu (<strong>Self-Awareness</strong>), kemudian menerapkan strategi regulasi diri untuk mengelola stres dan memusatkan perhatian (<strong>Self-Management</strong>).",
            cat: "Pedagogik - Psikologi Pendidikan & PSE (CASEL)"
        },
        {
            type: "BINARY",
            q: "Seorang siswa kelas V SD berkata dengan nada putus asa setelah gagal menyelesaikan soal pecahan campuran: <em>'Aku memang tidak punya bakat matematika, Bu, dari dulu aku selalu bodoh berhitung.'</em> Berdasarkan teori <strong>Growth Mindset</strong> (Carol Dweck), respons umpan balik guru yang paling tepat untuk menumbuhkan pola pikir bertumbuh adalah...",
            ans: "Kamu belum menguasai langkah menyamakan penyebut pecahan hari ini, tetapi otakmu terus membangun koneksi baru setiap kali kamu berlatih dengan strategi yang tepat. Mari kita cek bagian mana yang perlu diperbaiki.",
            opts: cleanAndValidateOptions([
                { text: "Kamu belum menguasai langkah menyamakan penyebut pecahan hari ini, tetapi otakmu terus membangun koneksi baru setiap kali kamu berlatih dengan strategi yang tepat. Mari kita cek bagian mana yang perlu diperbaiki.", score: 1 },
                { text: "Tidak apa-apa, memang setiap anak punya bakat berbeda; mungkin bakatmu memang bukan di pelajaran berhitung.", score: 0 },
                { text: "Kamu memang kurang pintar dibandingkan teman sebangkumu yang sudah selesai sejak sepuluh menit lalu.", score: 0 },
                { text: "Sudah, tidak usah dikerjakan lagi soal pecahannya, Ibu langsung beri nilai tuntas saja supaya kamu senang.", score: 0 },
                { text: "Kalau kamu terus berkata tidak bisa, kamu tidak akan pernah naik kelas tahun ini.", score: 0 }
            ]),
            exp: "Dalam kerangka <strong>Growth Mindset</strong> (Carol Dweck), kekuatan kata <strong>'belum' (the power of yet)</strong> dipadukan dengan pujian pada proses/strategi belajar dan pemahaman plastisitas otak membantu siswa mengubah keyakinan <em>fixed mindset</em> ('tidak berbakat') menjadi keyakinan bahwa kemampuan dapat dikembangkan melalui usaha efektif.",
            cat: "Pedagogik - Psikologi Pendidikan & PSE (Growth Mindset)"
        },
        {
            type: "BINARY",
            q: "Dalam penguatan <strong>numerasi</strong> kelas IV SD, guru tidak hanya melatih operasi hitung abstrak, tetapi menyajikan konteks nyata: <em>'Sebuah wadah air berkapasitas \\( 2,5 \\text{ liter} \\) berisi air sebanyak \\( \\frac{3}{5} \\) bagian. Jika air tersebut dituangkan ke dalam gelas-gelas kecil berukuran \\( 250 \\text{ ml} \\), berapa banyak gelas yang terisi penuh?'</em> Kemampuan inti numerasi yang sedang diukur melalui soal konteks tersebut adalah...",
            ans: "Kemampuan merumuskan, menerapkan, dan menafsirkan konsep bilangan rasional serta konversi satuan pengukuran dalam situasi kehidupan sehari-hari.",
            opts: cleanAndValidateOptions([
                { text: "Kemampuan merumuskan, menerapkan, dan menafsirkan konsep bilangan rasional serta konversi satuan pengukuran dalam situasi kehidupan sehari-hari.", score: 1 },
                { text: "Kemampuan menghafal tabel konversi satuan volume secara mekanis tanpa memahami makna kapasitas wadah.", score: 0 },
                { text: "Kemampuan melakukan perkalian bersusun lima digit angka tanpa konteks satuan pengukuran.", score: 0 },
                { text: "Kemampuan menggambar bentuk gelas dan teko air secara simetris pada buku gambar.", score: 0 },
                { text: "Kemampuan menyalin ulang rumus volume tabung tanpa melakukan penalaran proporsional.", score: 0 }
            ]),
            exp: "Esensi <strong>numerasi</strong> (berbeda dari sekadar berhitung mekanis) adalah kemampuan mengaplikasikan konsep bilangan, operasi hitung, dan pengukuran (\\( 2,5 \\text{ L} = 2.500 \\text{ ml} \\); \\( \\frac{3}{5} \\times 2.500 = 1.500 \\text{ ml} \\); \\( 1.500 \\div 250 = 6 \\text{ gelas} \\)) untuk memecahkan masalah nyata secara bernalar.",
            cat: "Pedagogik - Literasi & Numerasi SD"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka <strong>TPACK</strong>, komponen <strong>Technological Pedagogical Knowledge (TPK)</strong> merujuk pada pemahaman guru tentang bagaimana proses pembelajaran berubah ketika teknologi tertentu digunakan secara strategis. Contoh penerapan <strong>TPK</strong> yang tepat di kelas VI SD adalah...",
            ans: "Memanfaatkan papan tulis kolaboratif daring (seperti Padlet/Jamboard) untuk memfasilitasi curah pendapat serentak sehingga siswa yang pemalu tetap berani menyampaikan gagasannya.",
            opts: cleanAndValidateOptions([
                { text: "Memanfaatkan papan tulis kolaboratif daring (seperti Padlet/Jamboard) untuk memfasilitasi curah pendapat serentak sehingga siswa yang pemalu tetap berani menyampaikan gagasannya.", score: 1 },
                { text: "Mengetahui cara memasang kabel proyektor HDMI ke laptop guru sebelum jam pelajaran dimulai.", score: 0 },
                { text: "Menguasai secara mendalam konsep siklus metamorfosis sempurna dan tidak sempurna pada serangga.", score: 0 },
                { text: "Menerapkan teknik ice breaking tepuk semangat tanpa menggunakan perangkat digital apa pun.", score: 0 },
                { text: "Mengganti buku paket cetak dengan file PDF statis yang dibaca siswa dalam diam sepanjang jam pelajaran.", score: 0 }
            ]),
            exp: "<strong>TPK (Technological Pedagogical Knowledge)</strong> berfokus pada keterkaitan antara teknologi dan strategi pedagogis (misalnya meningkatkan partisipasi merata, kolaborasi, dan umpan balik cepat) terlepas dari satu konten mata pelajaran spesifik.",
            cat: "Pedagogik - Inovasi Teknologi (TPACK)"
        },
        {
            type: "BINARY",
            q: "Perhatikan grafik zona kondisi psikologis <strong>Flow</strong> (Mihaly Csikszentmihalyi) berikut:<div style='margin: 12px 0; text-align: center;'><svg width='260' height='145' viewBox='0 0 260 145' xmlns='http://www.w3.org/2000/svg'><line x1='45' y1='120' x2='235' y2='120' stroke='#334155' stroke-width='2'/><line x1='45' y1='120' x2='45' y2='15' stroke='#334155' stroke-width='2'/><text x='140' y='138' fill='#1E293B' font-size='8' font-weight='bold' text-anchor='middle'>Tingkat Keterampilan Siswa (Skill)</text><text x='16' y='68' fill='#1E293B' font-size='8' font-weight='bold' text-anchor='middle' transform='rotate(-90 16 68)'>Tingkat Tantangan</text><polygon points='45,120 195,15 235,15 235,45 85,120' fill='rgba(16, 185, 129, 0.25)' stroke='#059669' stroke-width='1.5'/><text x='150' y='65' fill='#065F46' font-size='9' font-weight='bold' text-anchor='middle' transform='rotate(-32 150 65)'>SALURAN FLOW</text><text x='85' y='42' fill='#DC2626' font-size='8' font-weight='bold' text-anchor='middle'>Kecemasan (Anxiety)</text><text x='185' y='105' fill='#D97706' font-size='8' font-weight='bold' text-anchor='middle'>Kebosanan (Boredom)</text></svg></div>Berdasarkan model <strong>Flow</strong> di atas, apabila guru kelas V SD memberikan tugas pemecahan masalah matematika yang jauh melampaui tingkat keterampilan awal siswa tanpa dukungan <em>scaffolding</em> memadai, kondisi psikologis yang dialami siswa adalah...",
            ans: "Kecemasan (anxiety) dan frustrasi yang menurunkan keterlibatan intrinsik belajar.",
            opts: cleanAndValidateOptions([
                { text: "Kecemasan (anxiety) dan frustrasi yang menurunkan keterlibatan intrinsik belajar.", score: 1 },
                { text: "Kebosanan (boredom) karena tugas terasa terlalu mudah dan monoton.", score: 0 },
                { text: "Pengalaman optimal (flow) di mana siswa larut penuh dalam konsentrasi tinggi.", score: 0 },
                { text: "Apati total akibat ketiadaan tujuan pembelajaran dan ketiadaan aktivitas tugas.", score: 0 },
                { text: "Relaksasi mendalam karena tantangan dan keterampilan berada pada titik rendah.", score: 0 }
            ]),
            exp: "Menurut teori <strong>Flow</strong> (Csikszentmihalyi), kondisi <em>flow</em> (konsentrasi penuh, kenikmatan intrinsik) tercipta ketika <strong>tantangan tugas seimbang dengan tingkat keterampilan siswa</strong>. Jika tantangan tinggi namun keterampilan rendah, siswa masuk ke zona <strong>kecemasan (anxiety)</strong>; sebaliknya jika keterampilan tinggi namun tantangan rendah, siswa mengalami <strong>kebosanan (boredom)</strong>.",
            cat: "Pedagogik - Psikologi Pendidikan & PSE (Flow)"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka Pembelajaran Sosial Emosional (<strong>CASEL</strong>), saat terjadi perselisihan antarsiswa kelas IV SD mengenai pembagian tugas kelompok pembuatan mading, guru membimbing mereka menggunakan kalimat <em>'I-Message'</em> (misalnya: <em>'Aku merasa kecewa ketika bagianku tidak didiskusikan dulu, aku ingin kita membagi tugas secara adil'</em>) dan saling mendengarkan aktif. Kegiatan ini mengembangkan kompetensi CASEL...",
            ans: "Keterampilan berelasi (relationship skills) dan kesadaran sosial (social awareness)",
            opts: cleanAndValidateOptions([
                { text: "Keterampilan berelasi (relationship skills) dan kesadaran sosial (social awareness)", score: 1 },
                { text: "Pengelolaan emosi pribadi melalui isolasi diri dari seluruh kegiatan kelompok", score: 0 },
                { text: "Penguasaan konsep tata bahasa baku tanpa melibatkan empati antarteman", score: 0 },
                { text: "Kepatuhan satu arah terhadap keputusan ketua kelompok tanpa musyawarah", score: 0 },
                { text: "Kemampuan menghafal peraturan tata tertib sekolah secara individual", score: 0 }
            ]),
            exp: "Mengomunikasikan kebutuhan secara asertif dengan <em>I-Message</em>, bernegosiasi, dan menyelesaikan konflik secara konstruktif merupakan inti dari <strong>Relationship Skills</strong> yang ditopang oleh kemampuan berempati dan memahami perspektif orang lain (<strong>Social Awareness</strong>).",
            cat: "Pedagogik - Psikologi Pendidikan & PSE (CASEL)"
        },
        {
            type: "BINARY",
            q: "Untuk mengembangkan budaya <strong>literasi informasi dan membaca kritis</strong> di kelas VI SD pada era digital, guru menyajikan dua artikel pendek bertopik sama mengenai manfaat dan dampak konsumsi minuman kemasan manis, namun berasal dari sumber berbeda (satu dari poster iklan produk dan satu dari infografis Kementerian Kesehatan). Pertanyaan pemantik yang paling tepat untuk melatih keterampilan literasi kritis siswa adalah...",
            ans: "Siapa penulis masing-masing teks ini, apa tujuan pembuatannya, dan bukti fakta apa yang mendukung atau membedakan informasi di kedua sumber tersebut?",
            opts: cleanAndValidateOptions([
                { text: "Siapa penulis masing-masing teks ini, apa tujuan pembuatannya, dan bukti fakta apa yang mendukung atau membedakan informasi di kedua sumber tersebut?", score: 1 },
                { text: "Berapa jumlah kata benda berimbuhan yang terdapat pada paragraf pertama poster iklan tersebut?", score: 0 },
                { text: "Warna latar belakang manakah yang paling menarik perhatianmu dari kedua gambar bacaan itu?", score: 0 },
                { text: "Sebutkan kembali secara berurutan lima merek minuman manis yang sering dijual di warung!", score: 0 },
                { text: "Apakah judul kedua artikel tersebut ditulis menggunakan huruf kapital di setiap awal kata?", score: 0 }
            ]),
            exp: "<strong>Literasi kritis (critical literacy)</strong> pada jenjang SD kelas tinggi melatih siswa mengevaluasi kredibilitas sumber informasi, mengidentifikasi bias atau tujuan persuasif penulis (iklan vs edukasi kesehatan), serta membandingkan bukti antar-teks.",
            cat: "Pedagogik - Literasi & Numerasi SD"
        },
        {
            type: "BINARY",
            q: "Dalam menerapkan prinsip <strong>Cognitive Load Theory (CLT)</strong> saat mengajarkan algoritma pembagian bersusun (porogapit) kepada siswa kelas IV SD yang baru mengenal konsep tersebut, strategi pembelajaran yang paling direkomendasikan Sweller adalah...",
            ans: "Menggunakan Worked Examples (contoh soal yang disertai langkah penyelesaian bertahap yang dijelaskan) sebelum memberikan soal latihan mandiri secara bertahap (completion problems).",
            opts: cleanAndValidateOptions([
                { text: "Menggunakan Worked Examples (contoh soal yang disertai langkah penyelesaian bertahap yang dijelaskan) sebelum memberikan soal latihan mandiri secara bertahap (completion problems).", score: 1 },
                { text: "Langsung memberikan 25 soal pembagian bilangan ribuan tanpa contoh sama sekali agar siswa menemukan sendiri aturannya.", score: 0 },
                { text: "Meminta siswa menghafal seluruh hasil pembagian dari 1 sampai 1.000 di luar kepala sebelum memahami konsep bagi.", score: 0 },
                { text: "Menjelaskan enam metode pembagian yang berbeda sekaligus dalam satu pertemuan berdurasi 35 menit.", score: 0 },
                { text: "Menyembunyikan langkah-langkah antara pada contoh papan tulis agar siswa menebak proses perhitungannya.", score: 0 }
            ]),
            exp: "<strong>Worked-Example Effect</strong> dalam <strong>Cognitive Load Theory</strong> membuktikan bahwa bagi pembelajar pemula (<em>novice learners</em>), mempelajari contoh penyelesaian langkah demi langkah membebaskan memori kerja dari pencarian acak (<em>means-ends analysis</em>) sehingga energi kognitif fokus membangun skema prosedur yang benar.",
            cat: "Pedagogik - Inovasi Teknologi (Cognitive Load Theory)"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka <strong>TPACK</strong>, pengetahuan guru mengenai cara merepresentasikan konsep abstrak pecahan senilai \\( \\frac{1}{2} = \\frac{2}{4} = \\frac{4}{8} \\) menggunakan alat peraga digital interaktif (seperti batang pecahan virtual) agar miskonsepsi bahwa <em>'penyebut lebih besar berarti nilainya lebih besar'</em> dapat teratasi merupakan wujud spesifik dari...",
            ans: "Technological Content Knowledge (TCK) yang terintegrasi dengan Pedagogical Content Knowledge (PCK)",
            opts: cleanAndValidateOptions([
                { text: "Technological Content Knowledge (TCK) yang terintegrasi dengan Pedagogical Content Knowledge (PCK)", score: 1 },
                { text: "Technological Knowledge (TK) umum tentang cara memperbarui sistem operasi perangkat lunak", score: 0 },
                { text: "Manajemen administrasi kelas berbasis lembar kerja luring tanpa visualisasi konsep", score: 0 },
                { text: "Hafalan definisi pembilang dan penyebut tanpa representasi proporsi luas", score: 0 },
                { text: "Penggunaan aplikasi pengolah kata untuk mengetik soal ulangan akhir semester", score: 0 }
            ]),
            exp: "<strong>TCK</strong> adalah pemahaman tentang bagaimana teknologi dapat menciptakan representasi baru bagi konten materi spesifik (misalnya visualisasi luas area pecahan senilai secara dinamis), sedangkan <strong>PCK</strong> mengatasi miskonsepsi spesifik siswa pada materi tersebut.",
            cat: "Pedagogik - Inovasi Teknologi (TPACK)"
        },
        {
            type: "BINARY",
            q: "Seorang guru kelas VI SD ingin memperkuat hubungan antara <strong>Growth Mindset</strong> dan budaya belajar di kelas saat mengembalikan hasil asesmen formatif IPA. Praktik umpan balik tertulis pada lembar kerja siswa yang paling mencerminkan <em>Growth Mindset</em> adalah...",
            ans: "Memberikan komentar spesifik tentang kekuatan argumen siswa, menandai bagian konsep yang masih keliru dengan pertanyaan pemandu perbaikan, serta memberi kesempatan revisi untuk meningkatkan pemahaman.",
            opts: cleanAndValidateOptions([
                { text: "Memberikan komentar spesifik tentang kekuatan argumen siswa, menandai bagian konsep yang masih keliru dengan pertanyaan pemandu perbaikan, serta memberi kesempatan revisi untuk meningkatkan pemahaman.", score: 1 },
                { text: "Hanya menuliskan nilai angka merah besar di pojok kanan atas tanpa penjelasan letak kesalahan maupun cara memperbaikinya.", score: 0 },
                { text: "Menuliskan pujian 'Kamu memang anak jenius alami' pada lembar kerja siswa yang mendapat nilai 100.", score: 0 },
                { text: "Memajang daftar peringkat nilai siswa dari tertinggi hingga terendah di papan pengumuman pintu kelas.", score: 0 },
                { text: "Menuliskan catatan 'Usahamu sudah maksimal, memang kemampuanmu hanya sampai di sini' pada siswa bernilai rendah.", score: 0 }
            ]),
            exp: "Umpan balik berorientasi <strong>Growth Mindset</strong> memandang kesalahan sebagai data diagnostik untuk bertumbuh (<em>mistake-friendly classroom</em>). Memberikan umpan balik proses yang dapat ditindaklanjuti (<em>actionable feedback</em>) dan peluang revisi jauh lebih efektif daripada pujian kecerdasan bawaan (<em>person praise</em>).",
            cat: "Pedagogik - Psikologi Pendidikan & PSE (Growth Mindset)"
        },
        {
            type: "BINARY",
            q: "Dalam pembelajaran <strong>numerasi</strong> kelas II SD pada domain aljabar awal (pola bilangan dan pola gambar), guru menyajikan barisan manik-manik berulang: <em>Merah, Biru, Biru, Merah, Biru, Biru, Merah, ...</em> Guru bertanya kepada siswa: <em>'Manik-manik warna apa yang akan muncul pada urutan ke-11 dan bagaimana kalian mengetahuinya tanpa menghitung satu per satu?'</em> Tujuan pedagogis pertanyaan ini adalah...",
            ans: "Melatih penalaran pola berulang (repeating pattern) dan kemampuan generalisasi aturan matematis sejak dini.",
            opts: cleanAndValidateOptions([
                { text: "Melatih penalaran pola berulang (repeating pattern) dan kemampuan generalisasi aturan matematis sejak dini.", score: 1 },
                { text: "Melatih kemampuan motorik halus meronce manik-manik agar cepat selesai dalam waktu 5 menit.", score: 0 },
                { text: "Menghafal nama-nama warna primer dan sekunder dalam pelajaran seni rupa.", score: 0 },
                { text: "Membatasi siswa agar hanya boleh menggunakan teknik membilang satu per satu dengan jari.", score: 0 },
                { text: "Menguji kecepatan siswa menyalin gambar manik-manik ke dalam buku kotak.", score: 0 }
            ]),
            exp: "Pengenalan unit berulang (<em>core unit</em>: Merah-Biru-Biru = 3 manik) dan prediksi suku ke-\\( n \\) (\\( 11 = 3 \\times 3 + 2 \\), sehingga urutan ke-11 adalah Biru) merupakan fondasi berpikir aljabar (<em>algebraic thinking</em>) dan penalaran numerasi di kelas awal SD.",
            cat: "Pedagogik - Literasi & Numerasi SD"
        },
        {
            type: "BINARY",
            q: "Perhatikan prinsip <strong>Modality Effect</strong> dalam <em>Cognitive Load Theory</em> dan pembelajaran multimedia (Mayer) berikut:<div style='margin: 12px 0; text-align: center;'><svg width='320' height='95' viewBox='0 0 320 95' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='15' width='135' height='65' rx='6' fill='#FEF2F2' stroke='#EF4444' stroke-width='1.5'/><text x='77' y='32' fill='#991B1B' font-size='8' font-weight='bold' text-anchor='middle'>Kelebihan Kanal Visual</text><text x='77' y='47' fill='#334155' font-size='7' text-anchor='middle'>Animasi kompleks +</text><text x='77' y='59' fill='#334155' font-size='7' text-anchor='middle'>Teks panjang di layar</text><text x='77' y='71' fill='#DC2626' font-size='7' font-weight='bold' text-anchor='middle'>(Visual Overload)</text><rect x='175' y='15' width='135' height='65' rx='6' fill='#ECFDF5' stroke='#059669' stroke-width='1.5'/><text x='242' y='32' fill='#065F46' font-size='8' font-weight='bold' text-anchor='middle'>Modality Principle</text><text x='242' y='47' fill='#334155' font-size='7' text-anchor='middle'>Animasi/Diagram visual +</text><text x='242' y='59' fill='#334155' font-size='7' text-anchor='middle'>Narasi lisan (audio)</text><text x='242' y='71' fill='#059669' font-size='7' font-weight='bold' text-anchor='middle'>(Dual-Channel Optimal)</text></svg></div>Berdasarkan diagram prinsip di atas, saat guru menjelaskan diagram sistem peredaran darah manusia melalui proyektor di kelas V SD, cara penyampaian yang paling efektif memaksimalkan kapasitas memori kerja siswa adalah...",
            ans: "Menampilkan diagram alur peredaran darah dengan label kata kunci singkat sambil guru menjelaskan prosesnya secara lisan (narasi audio).",
            opts: cleanAndValidateOptions([
                { text: "Menampilkan diagram alur peredaran darah dengan label kata kunci singkat sambil guru menjelaskan prosesnya secara lisan (narasi audio).", score: 1 },
                { text: "Menampilkan diagram sekaligus menuliskan tiga paragraf penjelasan penuh di samping gambar agar siswa membaca sambil melihat animasi.", score: 0 },
                { text: "Mematikan proyektor seluruhnya dan meminta siswa membayangkan bentuk jantung hanya dari penjelasan suara guru.", score: 0 },
                { text: "Menampilkan teks penuh tanpa gambar sama sekali lalu membacakannya dengan cepat.", score: 0 },
                { text: "Menampilkan teks penjelasan panjang, narasi audio yang berbeda isinya, dan musik instrumental secara bersamaan.", score: 0 }
            ]),
            exp: "Menurut teori pemrosesan ganda (Paivio & Mayer), memori kerja memiliki dua saluran terpisah: <strong>visuospasial</strong> dan <strong>fonologis/auditori</strong>. Memadukan grafik visual dengan narasi lisan (<em>Modality Principle</em>) mendistribusikan beban ke kedua saluran secara seimbang sehingga mencegah <em>visual overload</em>.",
            cat: "Pedagogik - Inovasi Teknologi (Cognitive Load Theory)"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka Pembelajaran Sosial Emosional (<strong>CASEL</strong>), kompetensi <strong>Pengambilan Keputusan yang Bertanggung Jawab (Responsible Decision-Making)</strong> pada peserta didik kelas V SD dapat dilatihkan secara terintegrasi dalam pembelajaran IPAS melalui kegiatan...",
            ans: "Menganalisis dampak jangka pendek dan jangka panjang dari pilihan penggunaan kantong plastik sekali pakai vs wadah guna ulang bagi lingkungan sekolah dan kesehatan masyarakat sebelum menyepakati aksi kelas.",
            opts: cleanAndValidateOptions([
                { text: "Menganalisis dampak jangka pendek dan jangka panjang dari pilihan penggunaan kantong plastik sekali pakai vs wadah guna ulang bagi lingkungan sekolah dan kesehatan masyarakat sebelum menyepakati aksi kelas.", score: 1 },
                { text: "Menyuruh siswa mengikuti seluruh pilihan ketua kelas tanpa boleh mempertanyakan alasan maupun konsekuensinya.", score: 0 },
                { text: "Menghafal pasal-pasal undang-undang lingkungan hidup tanpa mengaitkannya dengan perilaku sehari-hari di kantin.", score: 0 },
                { text: "Memilih tindakan yang paling cepat menghasilkan uang tanpa mempertimbangkan keselamatan dan kebersihan sekolah.", score: 0 },
                { text: "Menyerahkan seluruh keputusan aturan kebersihan kelas kepada penjaga sekolah agar siswa tidak terbebani.", score: 0 }
            ]),
            exp: "<strong>Responsible Decision-Making</strong> dalam <strong>CASEL</strong> mencakup kemampuan membuat pilihan konstruktif tentang perilaku pribadi dan interaksi sosial berdasarkan pertimbangan etika, keamanan, norma sosial, serta evaluasi konsekuensi bagi kesejahteraan diri sendiri dan orang lain.",
            cat: "Pedagogik - Psikologi Pendidikan & PSE (CASEL)"
        },
        {
            type: "BINARY",
            q: "Untuk menumbuhkan motivasi intrinsik dan kondisi <strong>Flow</strong> (Csikszentmihalyi) saat pembelajaran membaca mandiri (<em>independent reading</em>) di kelas IV SD, tiga syarat utama situasi belajar yang perlu dihadirkan guru adalah...",
            ans: "Tujuan membaca yang jelas, kebebasan memilih buku sesuai tingkat tantangan yang pas (tidak terlalu mudah maupun terlalu sukar), serta umpan balik langsung atas pemahaman siswa.",
            opts: cleanAndValidateOptions([
                { text: "Tujuan membaca yang jelas, kebebasan memilih buku sesuai tingkat tantangan yang pas (tidak terlalu mudah maupun terlalu sukar), serta umpan balik langsung atas pemahaman siswa.", score: 1 },
                { text: "Ancaman hukuman berdiri di depan kelas, batas waktu membaca yang sangat sempit, dan buku teks yang jauh di atas level baca siswa.", score: 0 },
                { text: "Pemberian hadiah uang tunai setiap selesai membaca satu halaman tanpa mengecek pemahaman isi bacaan.", score: 0 },
                { text: "Penyeragaman satu judul buku yang sama bagi seluruh kelas tanpa mempertimbangkan minat maupun kemampuan baca.", score: 0 },
                { text: "Suasana kelas yang penuh interupsi pengumuman pengeras suara setiap lima menit sekali.", score: 0 }
            ]),
            exp: "Csikszentmihalyi mengidentifikasi tiga kondisi inti pemicu <strong>Flow</strong>: (1) <em>Clear goals</em> (tujuan jelas), (2) <em>Balance between perceived challenge and skill</em> (keseimbangan tantangan dan kemampuan), dan (3) <em>Immediate feedback</em> (umpan balik langsung atas kemajuan tindakan).",
            cat: "Pedagogik - Psikologi Pendidikan & PSE (Flow)"
        },
        {
            type: "BINARY",
            q: "Dalam mengembangkan kemampuan <strong>literasi multimodal</strong> peserta didik kelas V SD, guru mengajak siswa membaca buku cerita bergambar (<em>picture book</em>) dan komik edukasi sejarah. Pertanyaan diskusi yang paling tepat untuk melatih pemahaman multimodal siswa adalah...",
            ans: "Bagaimana ekspresi wajah tokoh, pilihan warna latar, dan sudut pandang gambar pada halaman ini membantu kalian memahami perasaan tokoh yang tidak dituliskan secara tersurat dalam dialog?",
            opts: cleanAndValidateOptions([
                { text: "Bagaimana ekspresi wajah tokoh, pilihan warna latar, dan sudut pandang gambar pada halaman ini membantu kalian memahami perasaan tokoh yang tidak dituliskan secara tersurat dalam dialog?", score: 1 },
                { text: "Berapa jumlah halaman total yang tercetak pada bagian daftar isi buku cerita bergambar tersebut?", score: 0 },
                { text: "Siapa nama penerbit dan kota tempat pencetakan buku komik edukasi sejarah ini?", score: 0 },
                { text: "Sebutkan semua kata kerja transitif yang terdapat pada balon dialog halaman pertama!", score: 0 },
                { text: "Berapa sentimeter ukuran panjang dan lebar sampul depan buku bacaan tersebut?", score: 0 }
            ]),
            exp: "<strong>Literasi multimodal</strong> (mengacu pada kerangka literasi modern/PIRLS) melatih siswa memaknai dan mengintegrasikan informasi dari berbagai moda komunikasi—teks tertulis, ilustrasi visual, tata letak, warna, dan simbol—untuk membangun pemahaman mendalam.",
            cat: "Pedagogik - Literasi & Numerasi SD"
        },
        {
            type: "BINARY",
            q: "Seorang guru kelas III SD menggunakan aplikasi kuis interaktif digital (seperti Quizizz/Kahoot) di akhir pembelajaran matematika. Namun, guru mengamati beberapa siswa menjawab secara asal-asalan dengan sangat cepat hanya demi mengejar poin peringkat teratas (<em>leaderboard</em>) dan merasa cemas akibat hitung mundur waktu yang terlalu singkat. Penyesuaian <strong>TPACK</strong> yang paling bijak dilakukan guru adalah...",
            ans: "Menonaktifkan fitur penghitung waktu mundur yang menekan (timer) serta menyembunyikan peringkat sementara agar siswa fokus pada ketelitian bernalar dan umpan balik pembahasan tiap soal.",
            opts: cleanAndValidateOptions([
                { text: "Menonaktifkan fitur penghitung waktu mundur yang menekan (timer) serta menyembunyikan peringkat sementara agar siswa fokus pada ketelitian bernalar dan umpan balik pembahasan tiap soal.", score: 1 },
                { text: "Mengurangi batas waktu setiap soal menjadi 5 detik agar siswa terbiasa menebak jawaban dengan cepat.", score: 0 },
                { text: "Mengumumkan tiga siswa dengan skor terendah di depan seluruh kelas sebagai motivasi tambahan.", score: 0 },
                { text: "Melarang penggunaan segala bentuk teknologi digital di sekolah selamanya karena dianggap merusak konsentrasi.", score: 0 },
                { text: "Mengganti seluruh soal penalaran numerasi menjadi soal tebak-tebakan umum tanpa hitungan.", score: 0 }
            ]),
            exp: "Dalam perspektif <strong>TPACK</strong>, guru memegang kendali pedagogis atas fitur teknologi (<em>pedagogical affordances</em>). Menyesuaikan pengaturan aplikasi (mematikan <em>timer</em> dan <em>leaderboard</em>) mencegah kecemasan matematika (<em>math anxiety</em>) dan perilaku menebak impulsif.",
            cat: "Pedagogik - Inovasi Teknologi (TPACK)"
        },
        {
            type: "BINARY",
            q: "Perhatikan fenomena <strong>Expertise Reversal Effect</strong> dalam kerangka <em>Cognitive Load Theory</em>: ketika siswa kelas VI SD sudah sangat mahir menyelesaikan soal luas bangun datar gabungan, pemberian panduan langkah demi langkah yang terlalu rinci justru dapat menurunkan efisiensi belajar mereka. Tindakan pedagogis yang tepat berdasarkan prinsip tersebut adalah...",
            ans: "Mengurangi perancah (fading guidance) secara bertahap dan mengalihkan siswa yang sudah mahir ke masalah pemecahan terbuka yang lebih kompleks dan menantang.",
            opts: cleanAndValidateOptions([
                { text: "Mengurangi perancah (fading guidance) secara bertahap dan mengalihkan siswa yang sudah mahir ke masalah pemecahan terbuka yang lebih kompleks dan menantang.", score: 1 },
                { text: "Tetap mewajibkan siswa yang mahir mengisi setiap kotak isian langkah dasar yang sama seperti siswa pemula.", score: 0 },
                { text: "Memberikan ulang materi pengenalan satuan panjang sentimeter dan meter dari awal kepada seluruh kelas.", score: 0 },
                { text: "Menambah panjang teks petunjuk pengerjaan menjadi dua halaman penuh untuk setiap satu soal latihan.", score: 0 },
                { text: "Menghentikan pemberian tantangan baru agar siswa merasa nyaman mengerjakan soal rutin yang sudah dikuasainya.", score: 0 }
            ]),
            exp: "<strong>Expertise Reversal Effect</strong> dalam <strong>CLT</strong> menjelaskan bahwa panduan rinci (<em>worked examples</em>) sangat membantu pemula, tetapi menjadi informasi redundan yang membebani memori kerja pembelajar mahir. Oleh karena itu, dukungan harus dikurangi bertahap (<em>guidance fading</em>).",
            cat: "Pedagogik - Inovasi Teknologi (Cognitive Load Theory)"
        },
        {
            type: "BINARY",
            q: "Dalam membangun iklim kelas yang mendukung <strong>Kesadaran Sosial (Social Awareness)</strong> sesuai kerangka <strong>CASEL</strong>, guru kelas IV SD mengajak siswa membaca cerita tentang kehidupan anak-anak di daerah kepulauan terpencil yang harus menyeberangi laut untuk bersekolah, lalu mendiskusikan perasaan, tantangan, serta kekuatan karakter tokoh dalam cerita tersebut. Strategi PSE yang diterapkan guru ini disebut...",
            ans: "Pengambilan perspektif (perspective-taking) dan pengembangan empati melalui literatur reflektif",
            opts: cleanAndValidateOptions([
                { text: "Pengambilan perspektif (perspective-taking) dan pengembangan empati melalui literatur reflektif", score: 1 },
                { text: "Pengkondisian perilaku melalui sistem poin hukuman dan hadiah harian", score: 0 },
                { text: "Latihan regulasi pernapasan individual untuk meredakan kemarahan sesaat", score: 0 },
                { text: "Pemetaan kemampuan kognitif numerasi untuk pengelompokan remedial", score: 0 },
                { text: "Evaluasi sumatif tata bahasa baku pada teks narasi nonfiksi", score: 0 }
            ]),
            exp: "Kompetensi <strong>Social Awareness</strong> dalam <strong>CASEL</strong> meliputi kemampuan memahami perspektif dan berempati terhadap orang lain, termasuk mereka yang berasal dari latar belakang, budaya, dan kondisi geografis yang beragam.",
            cat: "Pedagogik - Psikologi Pendidikan & PSE (CASEL)"
        },
        {
            type: "BINARY",
            q: "Dalam mengintegrasikan <strong>literasi lintas mata pelajaran (literacy across the curriculum)</strong> pada pembelajaran IPAS kelas V SD materi ekosistem, strategi membaca aktif yang paling membantu siswa memahami teks eksplanasi ilmiah sebelum melakukan pengamatan lapangan adalah...",
            ans: "Strategi K-W-L (Know – Want to Know – Learned) untuk mengaktifkan pengetahuan awal, merumuskan pertanyaan bacaan, dan merekam temuan konsep baru.",
            opts: cleanAndValidateOptions([
                { text: "Strategi K-W-L (Know – Want to Know – Learned) untuk mengaktifkan pengetahuan awal, merumuskan pertanyaan bacaan, dan merekam temuan konsep baru.", score: 1 },
                { text: "Membaca memindai (scanning) hanya untuk menghitung berapa kali kata 'ekosistem' muncul pada bab tersebut.", score: 0 },
                { text: "Menghafal urutan nomor halaman buku paket dari bab pertama hingga bab terakhir.", score: 0 },
                { text: "Menyalin seluruh isi glosarium di bagian belakang buku tanpa mengaitkannya dengan bacaan.", score: 0 },
                { text: "Membaca teks secara bergiliran per satu kata dengan kecepatan tinggi tanpa jeda tanda baca.", score: 0 }
            ]),
            exp: "Strategi literasi <strong>K-W-L</strong> (Ogle) merupakan metode metakognitif efektif dalam literasi lintas kurikulum: siswa menggali skema awal (<em>What I Know</em>), menetapkan tujuan membaca (<em>What I Want to Know</em>), dan menyintesis pemahaman setelah membaca (<em>What I Learned</em>).",
            cat: "Pedagogik - Literasi & Numerasi SD"
        },
        {
            type: "BINARY",
            q: "Perhatikan keterkaitan antara <strong>Number Sense (Kepekaan Bilangan)</strong> dan strategi berhitung mental pada siswa kelas III SD berikut: ketika diminta menghitung \\( 48 + 37 \\), seorang siswa berpikir: <em>'Aku ambil 2 dari 37 untuk ditambahkan ke 48 supaya jadi 50, lalu 50 ditambah sisa 35 hasilnya 85.'</em> Kemampuan matematis yang ditunjukkan siswa tersebut adalah...",
            ans: "Komposisi dan dekomposisi bilangan (kompensasi) yang mencerminkan fleksibilitas berpikir numerasi yang kuat.",
            opts: cleanAndValidateOptions([
                { text: "Komposisi dan dekomposisi bilangan (kompensasi) yang mencerminkan fleksibilitas berpikir numerasi yang kuat.", score: 1 },
                { text: "Kesalahan prosedur karena siswa tidak menggunakan cara penjumlahan bersusun ke bawah dari kanan ke kiri.", score: 0 },
                { text: "Ketergantungan pada hafalan tabel penjumlahan tanpa memahami konsep nilai tempat puluhan.", score: 0 },
                { text: "Penebakan angka secara acak yang kebetulan menghasilkan jawaban benar.", score: 0 },
                { text: "Ketidakmampuan mengikuti aturan baku operasi hitung bilangan cacah.", score: 0 }
            ]),
            exp: "<strong>Number sense</strong> ditandai oleh pemahaman mendalam atas struktur bilangan dan fleksibilitas dalam mengurai/menyusun kembali bilangan (komposisi-dekomposisi, seperti membuat kelipatan puluhan terdekat \\( 48 + 2 = 50 \\)) alih-alih terpaku pada satu algoritma mekanis.",
            cat: "Pedagogik - Literasi & Numerasi SD"
        },
        {
            type: "BINARY",
            q: "Seorang guru kelas IV SD ingin memanfaatkan teknologi digital secara aman dan bermakna dalam pembelajaran Bahasa Indonesia materi menulis cerita pendek. Guru memandu siswa menggunakan aplikasi pembuat buku cerita digital bergambar, sekaligus mendiskusikan etika mencantumkan sumber ilustrasi dan menjaga privasi data pribadi saat memublikasikan karya di portal majalah dinding daring sekolah. Selain aspek TPACK, kompetensi penting abad ke-21 yang sedang ditanamkan guru adalah...",
            ans: "Kewargaan digital (digital citizenship) dan literasi etika bermedia",
            opts: cleanAndValidateOptions([
                { text: "Kewargaan digital (digital citizenship) dan literasi etika bermedia", score: 1 },
                { text: "Pemrograman algoritma kecerdasan buatan tingkat lanjut", score: 0 },
                { text: "Keterampilan teknis merakit komponen perangkat keras komputer", score: 0 },
                { text: "Strategi pemasaran komersial untuk memonetisasi karya tulis siswa", score: 0 },
                { text: "Penghafalan undang-undang hak cipta internasional secara tekstual", score: 0 }
            ]),
            exp: "Inovasi teknologi pendidikan di SD harus dibarengi penanaman <strong>Digital Citizenship</strong> (kewargaan digital), yakni kesadaran akan keamanan data pribadi, penghormatan terhadap hak kekayaan intelektual (etika atribusi sumber), serta perilaku santun di ruang digital.",
            cat: "Pedagogik - Inovasi Teknologi (TPACK)"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka <strong>Cognitive Load Theory</strong>, mengapa memberikan instruksi tugas yang terpecah antara lembar petunjuk teks di halaman 1 dan gambar alat percobaan di halaman 4 menyebabkan siswa kelas IV SD sering bertanya ulang tentang cara kerja praktikum?",
            ans: "Terjadi Split-Attention Effect (efek perhatian terpecah) yang memaksa memori kerja mengintegrasikan dua sumber informasi terpisah secara mental sehingga kapasitas belajar terkuras.",
            opts: cleanAndValidateOptions([
                { text: "Terjadi Split-Attention Effect (efek perhatian terpecah) yang memaksa memori kerja mengintegrasikan dua sumber informasi terpisah secara mental sehingga kapasitas belajar terkuras.", score: 1 },
                { text: "Terjadi Modality Effect karena siswa menggunakan indra penglihatan dan pendengaran secara bersamaan.", score: 0 },
                { text: "Siswa kelas IV SD secara alami belum memiliki kemampuan membaca petunjuk tertulis.", score: 0 },
                { text: "Terjadi Germane Load berlebih akibat siswa terlalu fokus merancang hipotesis penelitian.", score: 0 },
                { text: "Jumlah alat percobaan terlalu sedikit sehingga siswa berebut membaca lembar petunjuk.", score: 0 }
            ]),
            exp: "<strong>Split-Attention Effect</strong> terjadi ketika pembelajar harus membagi perhatian dan bolak-balik memadukan informasi yang saling bergantung (misalnya teks prosedur dan diagram alat) yang terpisah secara ruang atau waktu, sehingga menimbulkan beban kognitif ekstrinsik yang tinggi.",
            cat: "Pedagogik - Inovasi Teknologi (Cognitive Load Theory)"
        },
        {
            type: "BINARY",
            q: "Dalam pembelajaran matematika kelas VI SD, guru memberikan masalah terbuka: <em>'Pak Budi memiliki pagar sepanjang \\( 24 \\text{ meter} \\) untuk memagari kebun sayur berbentuk persegi panjang di samping tembok rumahnya (sehingga hanya 3 sisi yang perlu dipagari). Tentukan ukuran panjang dan lebar kebun yang menghasilkan luas paling besar!'</em> Aktivitas numerasi ini melatih siswa mengintegrasikan...",
            ans: "Penalaran spasial-geometris (keliling dan luas), pemodelan aljabar sederhana, serta optimasi pemecahan masalah nyata.",
            opts: cleanAndValidateOptions([
                { text: "Penalaran spasial-geometris (keliling dan luas), pemodelan aljabar sederhana, serta optimasi pemecahan masalah nyata.", score: 1 },
                { text: "Hafalan rumus keliling persegi panjang \\( K = 2(p + l) \\) secara kaku tanpa memperhatikan kondisi 3 sisi.", score: 0 },
                { text: "Keterampilan mengukur panjang lapangan sekolah menggunakan langkah kaki secara langsung.", score: 0 },
                { text: "Pengurutan bilangan desimal dari yang terkecil hingga terbesar tanpa konteks bangun datar.", score: 0 },
                { text: "Penghitungan biaya pembelian bibit sayuran berdasarkan daftar harga pasar.", score: 0 }
            ]),
            exp: "Soal kontekstual ini menguji fleksibilitas <strong>numerasi</strong>: siswa tidak bisa langsung memakai rumus hafalan \\( 2(p+l)=24 \\), melainkan harus memodelkan \\( p + 2l = 24 \\) dan menguji kombinasi ukuran (misalnya \\( l=6 \\text{ m}, p=12 \\text{ m} \\Rightarrow L = 72 \\text{ m}^2 \\)) melalui penalaran terstruktur.",
            cat: "Pedagogik - Literasi & Numerasi SD"
        },
        {
            type: "BINARY",
            q: "Perhatikan pernyataan psikologis mengenai <strong>Growth Mindset</strong> dan respons otak terhadap tantangan belajar berikut. Ketika guru mengajarkan kepada siswa kelas V SD bahwa <em>'Rasa bingung dan kesulitan saat mempelajari konsep baru adalah tanda bahwa neuron di otak sedang bekerja membentuk sambungan baru yang lebih kuat'</em>, tujuan utama edukasi neuroplastisitas sederhana ini adalah...",
            ans: "Mengubah pemaknaan siswa terhadap kesulitan (struggle) dari tanda ketidakmampuan menjadi indikator proses pertumbuhan kognitif yang wajar dan positif.",
            opts: cleanAndValidateOptions([
                { text: "Mengubah pemaknaan siswa terhadap kesulitan (struggle) dari tanda ketidakmampuan menjadi indikator proses pertumbuhan kognitif yang wajar dan positif.", score: 1 },
                { text: "Mempersiapkan siswa kelas V SD agar lulus ujian masuk fakultas kedokteran spesialis saraf.", score: 0 },
                { text: "Menghilangkan kebutuhan guru memberikan bimbingan perancah ketika siswa mengalami kebuntuan belajar.", score: 0 },
                { text: "Meyakinkan siswa bahwa mereka tidak perlu berusaha keras karena otak akan berkembang sendiri saat tidur.", score: 0 },
                { text: "Menggantikan seluruh pelajaran IPA dengan pelajaran anatomi sistem saraf manusia.", score: 0 }
            ]),
            exp: "Intervensi psikologis berbasis <strong>Growth Mindset</strong> (Dweck & Yeager) menunjukkan bahwa memahami konsep <strong>neuroplastisitas</strong> membantu siswa SD membingkai ulang rasa frustrasi atau kesulitan belajar (<em>productive struggle</em>) sebagai proses penguatan otak, bukan bukti kebodohan.",
            cat: "Pedagogik - Psikologi Pendidikan & PSE (Growth Mindset)"
        },
        {
            type: "BINARY",
            q: "Untuk memelihara kondisi <strong>Flow</strong> dan mencegah kelelahan kognitif pada peserta didik kelas I dan II SD selama pembelajaran tematik berdurasi panjang, strategi pengelolaan ritme belajar yang paling tepat diterapkan guru adalah...",
            ans: "Membagi kegiatan menjadi segmen-segmen terfokus berdurasi singkat (10–15 menit) dengan tujuan mikro yang jelas, diselingi transisi gerak aktif (brain break) yang relevan.",
            opts: cleanAndValidateOptions([
                { text: "Membagi kegiatan menjadi segmen-segmen terfokus berdurasi singkat (10–15 menit) dengan tujuan mikro yang jelas, diselingi transisi gerak aktif (brain break) yang relevan.", score: 1 },
                { text: "Mewajibkan siswa duduk tegak tanpa bersuara selama 105 menit penuh agar terlatih berdisiplin tinggi.", score: 0 },
                { text: "Mengganti topik pelajaran setiap 2 menit sekali tanpa menyelesaikan satu pun aktivitas secara tuntas.", score: 0 },
                { text: "Memberikan tugas menyalin 10 paragraf panjang agar tangan siswa sibuk menulis hingga bel pulang.", score: 0 },
                { text: "Memutar film animasi hiburan selama dua jam pelajaran penuh setiap hari Jumat.", score: 0 }
            ]),
            exp: "Rentang konsentrasi terfokus anak kelas awal SD berkisar antara 10–15 menit. Merancang <em>chunked learning</em> dengan target jelas dan jeda penyegaran otak (<em>brain breaks</em>) menjaga keseimbangan energi mental agar siswa tetap berada dalam zona keterlibatan optimal (<strong>Flow</strong>).",
            cat: "Pedagogik - Psikologi Pendidikan & PSE (Flow)"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka Pembelajaran Sosial Emosional (<strong>CASEL</strong>), pembiasaan rutin pagi <em>'Lingkaran Pagi / Check-in Emosi'</em> di mana siswa kelas III SD menempelkan kartu nama mereka pada papan termometer perasaan (senang, bersemangat, lelah, cemas, atau sedih) dan boleh berbagi cerita singkat jika berkenan, berfungsi utama untuk...",
            ans: "Melatih siswa mengenali dan menamai emosinya secara akurat (emotional literacy) sekaligus membantu guru memetakan kesiapan emosional kelas sebelum belajar dimulai.",
            opts: cleanAndValidateOptions([
                { text: "Melatih siswa mengenali dan menamai emosinya secara akurat (emotional literacy) sekaligus membantu guru memetakan kesiapan emosional kelas sebelum belajar dimulai.", score: 1 },
                { text: "Memaksa setiap siswa menceritakan masalah pribadi keluarganya di depan teman-teman sekelas.", score: 0 },
                { text: "Menilai kepribadian siswa sebagai bahan pengurangan nilai sikap pada rapor tengah semester.", score: 0 },
                { text: "Memisahkan siswa yang sedang merasa sedih agar belajar di luar ruang kelas sepanjang hari.", score: 0 },
                { text: "Menggantikan seluruh jam pelajaran Pendidikan Pancasila menjadi sesi konseling kelompok.", score: 0 }
            ]),
            exp: "<em>Emotional check-in</em> merupakan praktik eksplisit <strong>PSE (CASEL)</strong> yang membangun kosakata emosi (<em>Self-Awareness</em>), menumbuhkan empati teman sebaya (<em>Social Awareness</em>), dan memberi informasi penting bagi guru untuk merespons kebutuhan siswa secara suportif.",
            cat: "Pedagogik - Psikologi Pendidikan & PSE (CASEL)"
        },
        {
            type: "BINARY",
            q: "Perhatikan diagram alur pengembangan <strong>Literasi Data dan Numerasi</strong> pada siswa kelas V SD berikut:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='80' viewBox='0 0 330 80' xmlns='http://www.w3.org/2000/svg'><rect x='6' y='18' width='74' height='42' rx='6' fill='#4F46E5'/><text x='43' y='36' fill='#FFFFFF' font-size='7.5' font-weight='bold' text-anchor='middle'>1. Rumuskan</text><text x='43' y='47' fill='#FDE047' font-size='7.5' font-weight='bold' text-anchor='middle'>Pertanyaan</text><path d='M 82 39 L 92 39' stroke='#334155' stroke-width='1.8'/><rect x='94' y='18' width='74' height='42' rx='6' fill='#0284C7'/><text x='131' y='36' fill='#FFFFFF' font-size='7.5' font-weight='bold' text-anchor='middle'>2. Kumpulkan</text><text x='131' y='47' fill='#FDE047' font-size='7.5' font-weight='bold' text-anchor='middle'>&amp; Olah Data</text><path d='M 170 39 L 180 39' stroke='#334155' stroke-width='1.8'/><rect x='182' y='18' width='74' height='42' rx='6' fill='#059669'/><text x='219' y='36' fill='#FFFFFF' font-size='7.5' font-weight='bold' text-anchor='middle'>3. Sajikan</text><text x='219' y='47' fill='#FDE047' font-size='7.5' font-weight='bold' text-anchor='middle'>Visualisasi</text><path d='M 258 39 L 268 39' stroke='#334155' stroke-width='1.8'/><rect x='270' y='18' width='54' height='42' rx='6' fill='#D97706'/><text x='297' y='36' fill='#FFFFFF' font-size='7.5' font-weight='bold' text-anchor='middle'>4. Tarik</text><text x='297' y='47' fill='#FFFFFF' font-size='7.5' font-weight='bold' text-anchor='middle'>Inferensi</text></svg></div>Dalam pembelajaran proyek mini pencatatan jenis sampah harian di sekolah, aktivitas yang mencerminkan tahap ke-4 (<strong>Menarik Inferensi / Interpretasi Data</strong>) adalah...",
            ans: "Menyimpulkan bahwa volume sampah botol plastik meningkat dua kali lipat setiap hari Jumat setelah kegiatan olahraga, lalu mengusulkan penyediaan galon air isi ulang di lapangan.",
            opts: cleanAndValidateOptions([
                { text: "Menyimpulkan bahwa volume sampah botol plastik meningkat dua kali lipat setiap hari Jumat setelah kegiatan olahraga, lalu mengusulkan penyediaan galon air isi ulang di lapangan.", score: 1 },
                { text: "Menghitung total jumlah turus pada tabel frekuensi dari hari Senin sampai Sabtu.", score: 0 },
                { text: "Mewarnai batang diagram dengan warna merah, kuning, dan hijau menggunakan penggaris.", score: 0 },
                { text: "Menuliskan judul diagram batang dan menamai sumbu mendatar serta sumbu tegak.", score: 0 },
                { text: "Membagikan lembar survei jenis jajanan kepada teman-teman saat jam istirahat pertama.", score: 0 }
            ]),
            exp: "Tahap tertinggi dalam literasi statistika/numerasi data di SD bukanlah sekadar menggambar grafik (tahap 3) atau menghitung frekuensi (tahap 2), melainkan <strong>membaca di balik data (reading beyond the data)</strong>: menafsirkan pola sebab-akibat dan mengambil keputusan berbasis bukti.",
            cat: "Pedagogik - Literasi & Numerasi SD"
        },
        {
            type: "BINARY",
            q: "Seorang guru SD kelas VI ingin memanfaatkan teknologi <em>Augmented Reality (AR)</em> berbasis aplikasi ponsel pintar untuk memvisualisasikan struktur lapisan bumi (kerak, mantel, inti luar, inti dalam) dalam bentuk objek 3D interaktif yang dapat diputar dan dibedah secara virtual. Ditinjau dari kerangka <strong>TPACK</strong> dan <strong>Cognitive Load Theory</strong>, keunggulan utama pemanfaatan teknologi AR ini dibandingkan gambar penampang 2D statis adalah...",
            ans: "Mengurangi beban kognitif spasial dalam membayangkan bentuk tiga dimensi dari gambar datar sehingga pemahaman struktur ruang lapisan bumi terbentuk lebih akurat.",
            opts: cleanAndValidateOptions([
                { text: "Mengurangi beban kognitif spasial dalam membayangkan bentuk tiga dimensi dari gambar datar sehingga pemahaman struktur ruang lapisan bumi terbentuk lebih akurat.", score: 1 },
                { text: "Menghilangkan kebutuhan guru untuk memandu pertanyaan analisis maupun mengecek miskonsepsi konsep siswa.", score: 0 },
                { text: "Membuat siswa terhibur bermain efek kamera ponsel tanpa perlu memahami perbedaan sifat tiap lapisan bumi.", score: 0 },
                { text: "Menggantikan seluruh kegiatan membaca literatur sains dengan tontonan animasi pasif berdurasi panjang.", score: 0 },
                { text: "Mewajibkan setiap siswa kelas VI membeli ponsel pintar berfitur kamera canggih secara mandiri.", score: 0 }
            ]),
            exp: "Teknologi <strong>Augmented Reality (AR)</strong> memberikan dukungan <em>visuospasial</em> eksternal (<em>cognitive offloading</em>) untuk objek abstrak atau tak kasatmata (seperti bagian dalam bumi), sehingga memori kerja siswa tidak terbebani melakukan rotasi mental yang rumit.",
            cat: "Pedagogik - Inovasi Teknologi (TPACK & CLT)"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka <strong>Cognitive Load Theory</strong>, salah satu prinsip desain bahan ajar adalah <strong>Segmenting Principle (Prinsip Segmentasi)</strong>. Contoh penerapan prinsip segmentasi saat guru membuat modul digital atau video tutorial langkah-langkah membuat diagram garis di kelas V SD adalah...",
            ans: "Memecah tutorial menjadi beberapa bagian pendek berdasarkan tahapan logis (menentukan sumbu, memplot titik data, menghubungkan garis) dengan tombol jeda/lanjut yang dikendalikan kecepatan siswa.",
            opts: cleanAndValidateOptions([
                { text: "Memecah tutorial menjadi beberapa bagian pendek berdasarkan tahapan logis (menentukan sumbu, memplot titik data, menghubungkan garis) dengan tombol jeda/lanjut yang dikendalikan kecepatan siswa.", score: 1 },
                { text: "Menayangkan seluruh proses pembuatan diagram dari awal sampai selesai dalam satu aliran cepat tanpa jeda.", score: 0 },
                { text: "Menggabungkan tutorial diagram garis, diagram lingkaran, dan perhitungan rata-rata dalam satu video 30 menit.", score: 0 },
                { text: "Menghilangkan seluruh tanda panah penunjuk arah pada video agar siswa mencari sendiri letak kursor.", score: 0 },
                { text: "Menampilkan teks penjelasan yang sama persis dengan suara narator di seluruh permukaan layar.", score: 0 }
            ]),
            exp: "<strong>Segmenting Principle</strong> (Mayer & Sweller) menyatakan bahwa materi kompleks dipelajari jauh lebih baik apabila disajikan dalam segmen-segmen kecil bermakna yang dikendalikan pembelajar (<em>learner-paced segments</em>), sehingga setiap segmen sempat dikonsolidasikan ke dalam skema memori sebelum lanjut ke segmen berikutnya.",
            cat: "Pedagogik - Inovasi Teknologi (Cognitive Load Theory)"
        },
        {
            type: "BINARY",
            q: "Dalam pembelajaran membaca pemahaman di kelas IV SD, seorang siswa mampu menjawab pertanyaan literal (<em>'Siapa nama tokoh utama?'</em>), namun kesulitan menjawab pertanyaan inferensial (<em>'Mengapa tokoh utama memutuskan mengembalikan dompet itu meskipun ia sedang sangat membutuhkan uang?'</em>). Strategi eksplisit yang paling tepat diajarkan guru untuk melatih kemampuan <strong>inferensi bacaan</strong> adalah...",
            ans: "Strategi 'Petunjuk Teks + Pengetahuan Awal = Simpulan' (Think-Aloud modeling) dengan mengajak siswa menandai kalimat petunjuk tindakan tokoh lalu menghubungkannya dengan pengalaman nilai moral.",
            opts: cleanAndValidateOptions([
                { text: "Strategi 'Petunjuk Teks + Pengetahuan Awal = Simpulan' (Think-Aloud modeling) dengan mengajak siswa menandai kalimat petunjuk tindakan tokoh lalu menghubungkannya dengan pengalaman nilai moral.", score: 1 },
                { text: "Menyuruh siswa mencari kata kunci yang sama persis pada teks karena semua jawaban pasti tertulis tersurat.", score: 0 },
                { text: "Menghukum siswa yang jawabannya tidak persis sama kata demi kata dengan kunci jawaban buku guru.", score: 0 },
                { text: "Mengganti seluruh bacaan cerita dengan soal hitungan perkalian agar siswa tidak perlu menafsirkan teks.", score: 0 },
                { text: "Melatih kecepatan membaca 300 kata per menit menggunakan stopwatch tanpa diskusi isi cerita.", score: 0 }
            ]),
            exp: "Pemahaman <strong>inferensial</strong> menuntut pembaca memadukan petunjuk implisit dalam teks (<em>text clues</em>) dengan skema pengetahuan dunia (<em>background knowledge</em>). Guru memodelkannya melalui <em>Think-Aloud</em> agar proses berpikir yang tak tampak menjadi eksplisit bagi siswa.",
            cat: "Pedagogik - Literasi & Numerasi SD"
        },
        {
            type: "BINARY",
            q: "Perhatikan pernyataan berikut mengenai perbandingan pola pikir <strong>Fixed Mindset</strong> dan <strong>Growth Mindset</strong> pada peserta didik SD dalam menghadapi umpan balik korektif dari guru:<div style='margin: 12px 0; text-align: center;'><svg width='320' height='95' viewBox='0 0 320 95' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='14' width='140' height='68' rx='6' fill='#FEF2F2' stroke='#EF4444' stroke-width='1.5'/><text x='80' y='30' fill='#991B1B' font-size='8' font-weight='bold' text-anchor='middle'>Fixed Mindset</text><text x='80' y='45' fill='#334155' font-size='7' text-anchor='middle'>• Menghindari tantangan sulit</text><text x='80' y='57' fill='#334155' font-size='7' text-anchor='middle'>• Kritik dianggap serangan diri</text><text x='80' y='69' fill='#334155' font-size='7' text-anchor='middle'>• Terancam kesuksesan teman</text><rect x='170' y='14' width='140' height='68' rx='6' fill='#ECFDF5' stroke='#059669' stroke-width='1.5'/><text x='240' y='30' fill='#065F46' font-size='8' font-weight='bold' text-anchor='middle'>Growth Mindset</text><text x='240' y='45' fill='#334155' font-size='7' text-anchor='middle'>• Merangkul tantangan baru</text><text x='240' y='57' fill='#334155' font-size='7' text-anchor='middle'>• Belajar dari umpan balik</text><text x='240' y='69' fill='#334155' font-size='7' text-anchor='middle'>• Terinspirasi keberhasilan teman</text></svg></div>Berdasarkan karakteristik di atas, ketika seorang siswa kelas V SD menolak mencoba soal tantangan pengayaan karena takut gagal dan terlihat tidak pintar di depan teman-temannya, langkah pembimbingan guru yang paling tepat adalah...",
            ans: "Menormalisasi kesalahan sebagai bagian alami belajar, memuji keberanian mencoba strategi baru, serta menyediakan pilihan tingkat tantangan bertahap yang aman secara psikologis.",
            opts: cleanAndValidateOptions([
                { text: "Menormalisasi kesalahan sebagai bagian alami belajar, memuji keberanian mencoba strategi baru, serta menyediakan pilihan tingkat tantangan bertahap yang aman secara psikologis.", score: 1 },
                { text: "Membandingkan keberanian siswa tersebut dengan siswa lain yang selalu mendapat nilai sempurna di kelas.", score: 0 },
                { text: "Memberikan pujian 'Kamu memang anak paling cerdas di kelas ini' setiap kali ia mengerjakan soal yang sangat mudah.", score: 0 },
                { text: "Membiarkan siswa tersebut selamanya hanya mengerjakan soal tingkat dasar tanpa pernah diberi dorongan maju.", score: 0 },
                { text: "Menegur siswa di depan kelas karena dianggap tidak memiliki mental juara.", score: 0 }
            ]),
            exp: "Siswa dengan <strong>Fixed Mindset</strong> menghindari tantangan untuk melindungi citra 'pintar'. Menciptakan keamanan psikologis (<em>psychological safety</em>), memuji keberanian berusaha/strategi, dan memberikan tantangan bertahap membantu mereka bertransisi menuju <strong>Growth Mindset</strong>.",
            cat: "Pedagogik - Psikologi Pendidikan & PSE (Growth Mindset)"
        },
        {
            type: "BINARY",
            q: "Dalam merancang integrasi teknologi berbasis kerangka <strong>TPACK</strong> di sekolah dasar, manakah indikator utama yang menunjukkan bahwa penggunaan teknologi oleh guru sudah mencapai tahap <strong>transformasi bermakna</strong> (bukan sekadar penggantian media konvensional)?",
            ans: "Teknologi memungkinkan siswa melakukan eksplorasi kolaboratif, simulasi fenomena abstrak, atau penciptaan artefak multimodal yang tidak mungkin dilakukan secara efektif hanya dengan kertas dan papan tulis.",
            opts: cleanAndValidateOptions([
                { text: "Teknologi memungkinkan siswa melakukan eksplorasi kolaboratif, simulasi fenomena abstrak, atau penciptaan artefak multimodal yang tidak mungkin dilakukan secara efektif hanya dengan kertas dan papan tulis.", score: 1 },
                { text: "Guru memindahkan seluruh soal pilihan ganda dari buku LKS cetak ke dalam dokumen pengolah kata tanpa perubahan aktivitas belajar.", score: 0 },
                { text: "Guru menggunakan aplikasi presentasi berharga mahal hanya untuk menampilkan daftar aturan hukuman kelas.", score: 0 },
                { text: "Siswa menonton video rekaman guru menulis di papan tulis selama satu jam penuh tanpa interaksi apa pun.", score: 0 },
                { text: "Sekolah mewajibkan penggunaan gawai dalam setiap menit pelajaran meskipun tersedia benda konkret nyata di halaman sekolah.", score: 0 }
            ]),
            exp: "Integrasi <strong>TPACK</strong> yang transformatif (selaras dengan level <em>Modification/Redefinition</em> pada model SAMR) menghadirkan nilai tambah pedagogis dan kognitif yang nyata, bukan sekadar digitalisasi pasif (<em>substitusi</em>) dari lembar kerja cetak.",
            cat: "Pedagogik - Inovasi Teknologi (TPACK)"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka Pembelajaran Sosial Emosional (<strong>CASEL</strong>), kompetensi <strong>Pengelolaan Diri (Self-Management)</strong> tidak hanya berkaitan dengan menenangkan emosi marah atau cemas, tetapi juga mencakup keterampilan eksekutif berupa...",
            ans: "Menetapkan tujuan belajar pribadi, mengelola waktu pengerjaan tugas secara mandiri, serta menunjukkan disiplin diri dan ketekunan saat menghadapi hambatan.",
            opts: cleanAndValidateOptions([
                { text: "Menetapkan tujuan belajar pribadi, mengelola waktu pengerjaan tugas secara mandiri, serta menunjukkan disiplin diri dan ketekunan saat menghadapi hambatan.", score: 1 },
                { text: "Mengidentifikasi perbedaan adat istiadat dan bahasa daerah teman-teman di lingkungan sekolah.", score: 0 },
                { text: "Menghafal daftar kosakata perasaan senang, sedih, takut, dan terkejut pada kamus bahasa.", score: 0 },
                { text: "Menganalisis dampak pencemaran limbah pabrik terhadap ekosistem sungai di wilayah hilir.", score: 0 },
                { text: "Memimpin upacara bendera hari Senin dengan suara lantang di lapangan utama.", score: 0 }
            ]),
            exp: "Dalam kerangka <strong>CASEL</strong>, <strong>Self-Management</strong> mencakup regulasi emosi, pengendalian impuls, manajemen stres, serta penetapan tujuan dan pengorganisasian diri (<em>goal setting & self-discipline</em>) untuk mencapai sasaran pribadi dan akademik.",
            cat: "Pedagogik - Psikologi Pendidikan & PSE (CASEL)"
        },
        {
            type: "BINARY",
            q: "Pada pembelajaran <strong>numerasi</strong> kelas V SD materi pengukuran kecepatan rata-rata (\\( v = \\frac{s}{t} \\)), guru mengajak siswa melakukan percobaan sederhana mengukur waktu tempuh (\\( t \\)) berjalan santai dan berlari kecil pada lintasan lurus sepanjang \\( s = 30 \\text{ meter} \\) di halaman sekolah. Setelah memperoleh data waktu, guru bertanya: <em>'Jika temanmu menempuh jarak yang sama dalam waktu lebih singkat, bagaimana perbandingan kecepatannya? Mengapa demikian?'</em> Fokus pertanyaan guru tersebut adalah membangun...",
            ans: "Penalaran proporsional dan pemahaman konseptual hubungan berbalik nilai antara waktu tempuh dan kecepatan pada jarak tetap.",
            opts: cleanAndValidateOptions([
                { text: "Penalaran proporsional dan pemahaman konseptual hubungan berbalik nilai antara waktu tempuh dan kecepatan pada jarak tetap.", score: 1 },
                { text: "Keterampilan menghafal segitiga rumus kecepatan-jarak-waktu tanpa memahami arti satuan meter per detik.", score: 0 },
                { text: "Seleksi bibit atlet lari cepat tingkat kecamatan pada jam pelajaran matematika.", score: 0 },
                { text: "Kemampuan melakukan pembagian bilangan desimal lima angka di belakang koma secara manual.", score: 0 },
                { text: "Penyeragaman waktu tempuh seluruh siswa agar perhitungan tabel menjadi seragam.", score: 0 }
            ]),
            exp: "<strong>Penalaran proporsional (proportional reasoning)</strong> adalah pilar utama numerasi di kelas tinggi SD. Memahami secara kualitatif dan kuantitatif bahwa untuk jarak \\( s \\) tetap, waktu \\( t \\) yang lebih kecil menghasilkan kecepatan \\( v \\) yang lebih besar mencegah siswa sekadar memanipulasi rumus secara buta.",
            cat: "Pedagogik - Literasi & Numerasi SD"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka <strong>Cognitive Load Theory</strong>, ketika guru kelas VI SD merancang bahan ajar visual untuk menjelaskan proses terjadinya gerhana matahari, tindakan manakah yang menerapkan <strong>Signaling / Cueing Principle (Prinsip Penandaan)</strong> untuk membantu memori kerja siswa?",
            ans: "Memberikan sorotan warna kontras, panah penunjuk arah cahaya, dan penebalan istilah kunci pada bagian daerah umbra dan penumbra agar perhatian visual siswa langsung terarah pada elemen esensial.",
            opts: cleanAndValidateOptions([
                { text: "Memberikan sorotan warna kontras, panah penunjuk arah cahaya, dan penebalan istilah kunci pada bagian daerah umbra dan penumbra agar perhatian visual siswa langsung terarah pada elemen esensial.", score: 1 },
                { text: "Mewarnai seluruh permukaan diagram dengan dua puluh warna gradasi mencolok yang sama besar ukurannya.", score: 0 },
                { text: "Menghilangkan seluruh garis sinar cahaya matahari agar siswa menebak sendiri batas bayangan bulan.", score: 0 },
                { text: "Menuliskan seluruh penjelasan materi dalam huruf kapital tebal dari awal hingga akhir halaman.", score: 0 },
                { text: "Menambahkan cerita fiksi panjang tentang legenda raksasa pemakan matahari di tengah diagram astronomi.", score: 0 }
            ]),
            exp: "<strong>Signaling Principle</strong> dalam <strong>CLT</strong> & pembelajaran multimedia membantu mengarahkan atensi selektif pembelajar pada informasi paling relevan (mengurangi pencarian visual yang sia-sia / <em>extraneous load</em>) serta memperjelas struktur hubungan antar-konsep.",
            cat: "Pedagogik - Inovasi Teknologi (Cognitive Load Theory)"
        },
        {
            type: "BINARY",
            q: "Untuk mendorong keterlibatan mendalam (<strong>Flow</strong>) dan rasa memiliki pada program <strong>literasi sekolah</strong> di kelas V SD, strategi pengelolaan pojok baca kelas yang paling efektif dilakukan guru adalah...",
            ans: "Melibatkan siswa mengurasi koleksi buku sesuai minat beragam, mengadakan diskusi rekomendasi buku antarteman (book talk) secara santai, dan menyediakan waktu membaca nikmat tanpa beban ringkasan panjang yang kaku.",
            opts: cleanAndValidateOptions([
                { text: "Melibatkan siswa mengurasi koleksi buku sesuai minat beragam, mengadakan diskusi rekomendasi buku antarteman (book talk) secara santai, dan menyediakan waktu membaca nikmat tanpa beban ringkasan panjang yang kaku.", score: 1 },
                { text: "Mengunci lemari buku pojok baca agar buku tetap rapi dan tidak rusak disentuh siswa.", score: 0 },
                { text: "Mewajibkan siswa membuat resensi tulis sepanjang tiga halaman folio setiap selesai membaca satu buku cerita tipis.", score: 0 },
                { text: "Hanya menyediakan buku kumpulan soal ujian nasional tahun-tahun sebelumnya di rak pojok baca.", score: 0 },
                { text: "Menghukum siswa yang membaca buku cerita bergambar dengan menyuruh mereka membaca kamus tebal.", score: 0 }
            ]),
            exp: "Budaya membaca tumbuh subur ketika anak mengalami kenikmatan intrinsik (<strong>Flow</strong>) saat berinteraksi dengan bacaan yang sesuai minat dan levelnya. Tugas pelaporan yang terlalu birokratis justru mematikan motivasi intrinsik membaca.",
            cat: "Pedagogik - Literasi & Numerasi SD"
        },
        {
            type: "BINARY",
            q: "Dalam pembelajaran berbasis proyek digital di kelas VI SD, guru mengintegrasikan <strong>TPACK</strong> dan <strong>PSE (CASEL)</strong> dengan meminta kelompok siswa membuat kampanye poster digital pencegahan perundungan siber (<em>cyberbullying</em>) menggunakan aplikasi desain grafis ramah anak. Penilaian yang paling mencerminkan keterpaduan kedua kerangka tersebut adalah...",
            ans: "Menggunakan rubrik holistik yang menilai akurasi pesan empati/etika digital (konten & PSE), kejelasan komposisi visual poster (teknologi & literasi multimodal), serta refleksi kerja sama kelompok (pedagogi & PSE).",
            opts: cleanAndValidateOptions([
                { text: "Menggunakan rubrik holistik yang menilai akurasi pesan empati/etika digital (konten & PSE), kejelasan komposisi visual poster (teknologi & literasi multimodal), serta refleksi kerja sama kelompok (pedagogi & PSE).", score: 1 },
                { text: "Menilai karya siswa semata-mata berdasarkan kecanggihan fitur berbayar pada aplikasi desain yang digunakan.", score: 0 },
                { text: "Memberikan nilai tertinggi kepada siswa yang mengerjakan proyek sendirian tanpa berdiskusi dengan anggota kelompoknya.", score: 0 },
                { text: "Menguji siswa dengan soal hafalan mengenai sejarah berdirinya perusahaan pembuat perangkat lunak desain.", score: 0 },
                { text: "Mengabaikan isi pesan moral poster selama warna latar belakangnya sesuai dengan warna kesukaan guru.", score: 0 }
            ]),
            exp: "Asesmen terpadu yang selaras dengan <strong>TPACK</strong> dan <strong>PSE</strong> mengevaluasi bagaimana teknologi dimanfaatkan secara bermakna untuk mengomunikasikan substansi konten, keterampilan sosial-emosional, dan kolaborasi autentik.",
            cat: "Pedagogik - Inovasi Teknologi (TPACK) & PSE"
        },
        {
            type: "BINARY",
            q: "Dalam sebuah kelas IV SD, guru mengamati bahwa ketika memberikan tugas latihan matematika yang memiliki rentang kesulitan bertahap (mulai dari soal pemanasan hingga soal tantangan teka-teki logika), siswa tampak sangat antusias, saling bertukar strategi tanpa cemas, dan tidak menyadari waktu pelajaran hampir berakhir. Fenomena psikologis yang sedang berlangsung pada kelas tersebut adalah...",
            ans: "Terciptanya pengalaman optimal (Flow) karena adanya keseimbangan antara tantangan tugas bertahap dengan peningkatan keterampilan siswa dalam lingkungan belajar yang suportif.",
            opts: cleanAndValidateOptions([
                { text: "Terciptanya pengalaman optimal (Flow) karena adanya keseimbangan antara tantangan tugas bertahap dengan peningkatan keterampilan siswa dalam lingkungan belajar yang suportif.", score: 1 },
                { text: "Terjadinya kelelahan mental akibat beban kognitif intrinsik yang melampaui batas kapasitas otak.", score: 0 },
                { text: "Munculnya ketergantungan pada imbalan ekstrinsik berupa hadiah nilai sempurna.", score: 0 },
                { text: "Terjadinya disorientasi waktu akibat kurangnya disiplin dan tata tertib pengelolaan kelas.", score: 0 },
                { text: "Dominasi pola pikir tetap (fixed mindset) yang menghambat keberanian siswa mencoba soal baru.", score: 0 }
            ]),
            exp: "Perasaan larut sepenuhnya dalam aktivitas (<em>time distortion</em> / waktu terasa berjalan cepat), fokus tinggi, dan kepuasan intrinsik saat menaklukkan tantangan bertahap adalah ciri khas keadaan <strong>Flow</strong> (Csikszentmihalyi).",
            cat: "Pedagogik - Psikologi Pendidikan & PSE (Flow)"
        },
        {
            type: "BINARY",
            q: "Dalam pembelajaran <strong>numerasi</strong> kelas I SD, guru menggunakan bingkai sepuluh (<em>Ten-Frame</em>) berisi kancing warna untuk mengenalkan konsep penjumlahan \\( 8 + 5 \\):<div style='margin: 12px 0; text-align: center;'><svg width='260' height='70' viewBox='0 0 260 70' xmlns='http://www.w3.org/2000/svg'><rect x='15' y='12' width='100' height='42' fill='none' stroke='#334155' stroke-width='1.5'/><line x1='15' y1='33' x2='115' y2='33' stroke='#334155' stroke-width='1'/><line x1='35' y1='12' x2='35' y2='54' stroke='#334155' stroke-width='1'/><line x1='55' y1='12' x2='55' y2='54' stroke='#334155' stroke-width='1'/><line x1='75' y1='12' x2='75' y2='54' stroke='#334155' stroke-width='1'/><line x1='95' y1='12' x2='95' y2='54' stroke='#334155' stroke-width='1'/><circle cx='25' cy='22' r='6' fill='#4F46E5'/><circle cx='45' cy='22' r='6' fill='#4F46E5'/><circle cx='65' cy='22' r='6' fill='#4F46E5'/><circle cx='85' cy='22' r='6' fill='#4F46E5'/><circle cx='105' cy='22' r='6' fill='#4F46E5'/><circle cx='25' cy='43' r='6' fill='#4F46E5'/><circle cx='45' cy='43' r='6' fill='#4F46E5'/><circle cx='65' cy='43' r='6' fill='#4F46E5'/><circle cx='85' cy='43' r='6' fill='#F59E0B'/><circle cx='105' cy='43' r='6' fill='#F59E0B'/><rect x='140' y='12' width='100' height='42' fill='none' stroke='#334155' stroke-width='1.5'/><line x1='140' y1='33' x2='240' y2='33' stroke='#334155' stroke-width='1'/><line x1='160' y1='12' x2='160' y2='54' stroke='#334155' stroke-width='1'/><line x1='180' y1='12' x2='180' y2='54' stroke='#334155' stroke-width='1'/><line x1='200' y1='12' x2='200' y2='54' stroke='#334155' stroke-width='1'/><line x1='220' y1='12' x2='220' y2='54' stroke='#334155' stroke-width='1'/><circle cx='150' cy='22' r='6' fill='#F59E0B'/><circle cx='170' cy='22' r='6' fill='#F59E0B'/><circle cx='190' cy='22' r='6' fill='#F59E0B'/></svg></div>Manfaat kognitif utama penggunaan representasi visual <em>Ten-Frame</em> seperti pada gambar di atas adalah...",
            ans: "Membantu siswa membangun strategi 'membuat sepuluh' (making ten: \\( 8 + 2 + 3 = 10 + 3 = 13 \\)) dan kemampuan subitizing (mengenali jumlah secara visual tanpa membilang satu per satu).",
            opts: cleanAndValidateOptions([
                { text: "Membantu siswa membangun strategi 'membuat sepuluh' (making ten: \\( 8 + 2 + 3 = 10 + 3 = 13 \\)) dan kemampuan subitizing (mengenali jumlah secara visual tanpa membilang satu per satu).", score: 1 },
                { text: "Melatih siswa menghafal simbol angka Romawi I hingga X dengan cepat.", score: 0 },
                { text: "Membiasakan siswa selalu menghitung ulang mulai dari angka satu menggunakan jari kaki.", score: 0 },
                { text: "Mengajarkan konsep perkalian pecahan desimal sebelum siswa mengenal bilangan asli.", score: 0 },
                { text: "Menghilangkan kebutuhan siswa memahami konsep nilai tempat puluhan dan satuan.", score: 0 }
            ]),
            exp: "<strong>Ten-Frame</strong> merupakan alat representasi numerasi awal yang sangat efektif untuk mengembangkan <strong>subitizing</strong> konseptual dan strategi <em>making ten</em> (patokan basis 10), yang menjadi fondasi kuat bagi pemahaman nilai tempat dan penjumlahan/pengurangan bilangan besar.",
            cat: "Pedagogik - Literasi & Numerasi SD"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka <strong>Cognitive Load Theory</strong>, ketika siswa SD mempelajari materi baru yang memiliki interaktivitas elemen tinggi (<em>high element interactivity</em>), misalnya menyusun rangkaian kalimat efektif sekaligus memperhatikan tanda baca dan ejaan kata baku secara bersamaan, cara terbaik mengelola <strong>Intrinsic Cognitive Load</strong> tanpa merusak makna belajar adalah...",
            ans: "Menerapkan strategi Isolated-Interacting Elements: melatih elemen penyusun secara terpisah terlebih dahulu dalam konteks bermakna sebelum memadukannya dalam tugas menulis utuh.",
            opts: cleanAndValidateOptions([
                { text: "Menerapkan strategi Isolated-Interacting Elements: melatih elemen penyusun secara terpisah terlebih dahulu dalam konteks bermakna sebelum memadukannya dalam tugas menulis utuh.", score: 1 },
                { text: "Menuntut seluruh standar penyuntingan tata bahasa sempurna sejak draf kalimat pertama ditulis.", score: 0 },
                { text: "Menghapus seluruh aturan ejaan dan tanda baca selamanya agar beban pikiran siswa berkurang.", score: 0 },
                { text: "Memberikan tiga tugas mengarang dengan topik berbeda untuk dikerjakan dalam waktu bersamaan.", score: 0 },
                { text: "Meminta siswa menyalin kamus ejaan bahasa Indonesia sebelum menulis satu kalimat pun.", score: 0 }
            ]),
            exp: "Menurut Sweller, <strong>Intrinsic Cognitive Load</strong> ditentukan oleh tingkat interaksi antar-elemen konsep. Untuk materi berinteraktivitas tinggi, pendekatan bertahap (<em>isolated elements followed by interacting elements</em>) mencegah memori kerja kewalahan di awal proses belajar.",
            cat: "Pedagogik - Inovasi Teknologi (Cognitive Load Theory)"
        },
        {
            type: "BINARY",
            q: "Sebagai guru SD yang mengintegrasikan <strong>TPACK</strong>, <strong>PSE (CASEL)</strong>, <strong>Growth Mindset</strong>, serta penguatan <strong>Literasi dan Numerasi</strong> secara holistik, prinsip utama yang menyatukan seluruh kerangka pedagogis tersebut dalam praktik keseharian di kelas adalah...",
            ans: "Menempatkan peserta didik sebagai subjek aktif yang utuh (kognitif, sosial, dan emosional), serta merancang lingkungan belajar berbasis bukti yang suportif, inklusif, dan menantang sesuai perkembangan mereka.",
            opts: cleanAndValidateOptions([
                { text: "Menempatkan peserta didik sebagai subjek aktif yang utuh (kognitif, sosial, dan emosional), serta merancang lingkungan belajar berbasis bukti yang suportif, inklusif, dan menantang sesuai perkembangan mereka.", score: 1 },
                { text: "Memprioritaskan kecanggihan perangkat teknologi terbaru di atas kebutuhan perkembangan sosial-emosional dan pemahaman konsep anak.", score: 0 },
                { text: "Memisahkan secara kaku antara pengembangan karakter sosial-emosional dengan pembelajaran literasi dan numerasi harian.", score: 0 },
                { text: "Menyeragamkan kecepatan dan metode belajar seluruh siswa demi mencapai target ketuntasan administrasi kurikulum.", score: 0 },
                { text: "Menggunakan asesmen semata-mata untuk memberi label peringkat kemampuan bawaan setiap peserta didik.", score: 0 }
            ]),
            exp: "Seluruh kerangka pedagogik modern—<strong>Literasi & Numerasi</strong>, <strong>TPACK</strong>, <strong>Cognitive Load Theory</strong>, <strong>CASEL</strong>, <strong>Growth Mindset</strong>, dan <strong>Flow</strong>—bermuara pada pembelajaran berpusat pada peserta didik (<em>student-centered learning</em>) yang selaras dengan cara kerja otak manusia serta kesejahteraan sosial-emosional anak.",
            cat: "Pedagogik - Integrasi Literasi, Numerasi, TPACK & PSE"
        }
    ];

    soalPumumSDc.forEach((item) => {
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

    const soalPumumSDd = [
        {
            type: "BINARY",
            q: "Dalam teori manajemen kelas yang dikemukakan oleh <strong>Jacob Kounin</strong>, ketika guru kelas IV SD sedang membimbing satu kelompok kecil di meja sudut, tiba-tiba dua siswa di barisan belakang mulai saling melempar gulungan kertas. Tanpa menghentikan penjelasan kepada kelompok kecil, guru menoleh sekilas ke belakang, melakukan kontak mata tegas, dan memberi isyarat jari agar mereka kembali fokus pada lembar kerja. Keterampilan manajemen kelas Kounin yang ditunjukkan guru tersebut adalah...",
            ans: "Withitness (kepekaan dan kesadaran menyeluruh terhadap segala peristiwa di kelas) dan Overlapping (kemampuan menangani dua situasi kelas secara bersamaan).",
            opts: cleanAndValidateOptions([
                { text: "Withitness (kepekaan dan kesadaran menyeluruh terhadap segala peristiwa di kelas) dan Overlapping (kemampuan menangani dua situasi kelas secara bersamaan).", score: 1 },
                { text: "Flip-flop (menghentikan aktivitas belajar yang sedang berjalan secara tiba-tiba untuk beralih ke topik lain).", score: 0 },
                { text: "Thrust (menyampaikan instruksi baru secara mendadak saat siswa belum siap menerima informasi).", score: 0 },
                { text: "Dangle (meninggalkan suatu topik pembelajaran menggantung tanpa penyelesaian lalu melompat ke kegiatan baru).", score: 0 },
                { text: "Overdwelling (menjelaskan aturan perilaku secara bertele-tele hingga menyita waktu inti pelajaran).", score: 0 }
            ]),
            exp: "Menurut <strong>Jacob Kounin</strong>, <strong>Withitness</strong> ('memiliki mata di belakang kepala') adalah kesadaran guru atas apa yang terjadi di seluruh penjuru kelas dan menanganinya tepat waktu, sedangkan <strong>Overlapping</strong> adalah kemampuan menangani gangguan perilaku tanpa memutus alur pembelajaran utama yang sedang berlangsung.",
            cat: "Pedagogik - Pengelolaan Kelas (Kounin)"
        },
        {
            type: "BINARY",
            q: "Prinsip <strong>Disiplin Positif</strong> (berlandaskan pemikiran Jane Nelsen & Rudolf Dreikurs) membedakan secara tegas antara <em>konsekuensi logis</em> (logical consequences) dan <em>hukuman</em> (punishment). Saat seorang siswa kelas III SD menumpahkan cat air di meja kelompok karena bercanda berlebihan saat melukis, tindakan guru yang mencerminkan <strong>konsekuensi logis</strong> yang mendidik adalah...",
            ans: "Meminta siswa tersebut mengambil kain lap untuk membersihkan meja dan alat lukis yang kotor dengan tenang sebelum melanjutkan kegiatan melukisnya.",
            opts: cleanAndValidateOptions([
                { text: "Meminta siswa tersebut mengambil kain lap untuk membersihkan meja dan alat lukis yang kotor dengan tenang sebelum melanjutkan kegiatan melukisnya.", score: 1 },
                { text: "Melarang siswa tersebut mengikuti jam istirahat selama tiga hari berturut-turut dan menyuruhnya berdiri di depan papan tulis.", score: 0 },
                { text: "Mengurangi nilai ulangan matematika siswa tersebut sebesar 20 poin sebagai efek jera atas kecerobohannya.", score: 0 },
                { text: "Memarahi siswa dengan suara keras di depan kelas agar teman-temannya menertawakan kelalaiannya.", score: 0 },
                { text: "Menyuruh siswa menyalin kalimat 'Saya berjanji tidak akan ceroboh lagi' sebanyak 100 kali di buku tulis.", score: 0 }
            ]),
            exp: "Dalam <strong>Disiplin Positif</strong>, <strong>konsekuensi logis</strong> harus memenuhi prinsip <strong>3R + H</strong> (<em>Related</em> / berhubungan langsung dengan perilaku, <em>Respectful</em> / disampaikan penuh hormat tanpa mempermalukan, <em>Reasonable</em> / masuk akal, dan <em>Helpful</em> / membantu anak belajar bertanggung jawab memperbaiki dampak tindakannya).",
            cat: "Pedagogik - Pengelolaan Kelas (Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "Perhatikan grafik hasil <strong>analisis butir soal</strong> pilihan ganda mata pelajaran IPAS kelas V SD pada 40 peserta didik berikut:<div style='margin: 12px 0; text-align: center;'><svg width='310' height='135' viewBox='0 0 310 135' xmlns='http://www.w3.org/2000/svg'><line x1='45' y1='110' x2='290' y2='110' stroke='#334155' stroke-width='1.8'/><line x1='45' y1='110' x2='45' y2='15' stroke='#334155' stroke-width='1.8'/><text x='168' y='128' fill='#1E293B' font-size='8' font-weight='bold' text-anchor='middle'>Nomor Butir Soal</text><text x='14' y='62' fill='#1E293B' font-size='8' font-weight='bold' text-anchor='middle' transform='rotate(-90 14 62)'>Indeks Kesukaran (P)</text><line x1='45' y1='42' x2='290' y2='42' stroke='#94A3B8' stroke-dasharray='3,3' stroke-width='1'/><text x='38' y='45' fill='#475569' font-size='7' text-anchor='end'>0,70</text><line x1='45' y1='82' x2='290' y2='82' stroke='#94A3B8' stroke-dasharray='3,3' stroke-width='1'/><text x='38' y='85' fill='#475569' font-size='7' text-anchor='end'>0,30</text><rect x='65' y='22' width='32' height='88' fill='#F59E0B'/><text x='81' y='19' fill='#92400E' font-size='7' font-weight='bold' text-anchor='middle'>0,92</text><text x='81' y='120' fill='#1E293B' font-size='7.5' text-anchor='middle'>Soal 1</text><rect x='125' y='55' width='32' height='55' fill='#10B981'/><text x='141' y='52' fill='#065F46' font-size='7' font-weight='bold' text-anchor='middle'>0,55</text><text x='141' y='120' fill='#1E293B' font-size='7.5' text-anchor='middle'>Soal 2</text><rect x='185' y='96' width='32' height='14' fill='#EF4444'/><text x='201' y='92' fill='#991B1B' font-size='7' font-weight='bold' text-anchor='middle'>0,14</text><text x='185' y='120' fill='#1E293B' font-size='7.5' text-anchor='middle'>Soal 3</text><rect x='245' y='62' width='32' height='48' fill='#10B981'/><text x='261' y='59' fill='#065F46' font-size='7' font-weight='bold' text-anchor='middle'>0,48</text><text x='261' y='120' fill='#1E293B' font-size='7.5' text-anchor='middle'>Soal 4</text></svg></div>Berdasarkan standar klasifikasi indeks kesukaran butir tes (\\( P = \\frac{B}{J_S} \\)), interpretasi yang paling tepat terhadap kualitas butir soal pada grafik di atas adalah...",
            ans: "Soal 2 (\\( P = 0,55 \\)) dan Soal 4 (\\( P = 0,48 \\)) berada pada kategori sedang (ideal), sedangkan Soal 1 terlalu mudah dan Soal 3 terlalu sukar.",
            opts: cleanAndValidateOptions([
                { text: "Soal 2 (\\( P = 0,55 \\)) dan Soal 4 (\\( P = 0,48 \\)) berada pada kategori sedang (ideal), sedangkan Soal 1 terlalu mudah dan Soal 3 terlalu sukar.", score: 1 },
                { text: "Soal 3 (\\( P = 0,14 \\)) adalah butir soal terbaik karena berhasil membuat hampir seluruh siswa gagal menjawab benar.", score: 0 },
                { text: "Soal 1 (\\( P = 0,92 \\)) memiliki tingkat kesukaran paling tinggi sehingga layak dijadikan soal olimpiade.", score: 0 },
                { text: "Seluruh butir soal wajib dibuang karena tidak ada satu pun butir yang memiliki indeks kesukaran \\( P = 1,00 \\).", score: 0 },
                { text: "Indeks kesukaran \\( P = 0,55 \\) menunjukkan bahwa 55% peserta didik tidak mengumpulkan lembar jawaban.", score: 0 }
            ]),
            exp: "Indeks kesukaran butir soal dirumuskan \\( P = \\frac{B}{J_S} \\) (proporsi peserta menjawab benar). Kriteria umum: \\( P < 0,30 \\) (sukar), \\( 0,30 \\le P \\le 0,70 \\) (sedang/ideal untuk tes formatif-sumatif umum), dan \\( P > 0,70 \\) (mudah). Dengan demikian Soal 2 dan Soal 4 berada pada rentang ideal.",
            cat: "Pedagogik - Analisis Butir Soal"
        },
        {
            type: "BINARY",
            q: "Perhatikan siklus spiral <strong>Penelitian Tindakan Kelas (PTK)</strong> menurut model Kemmis & McTaggart berikut:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='85' viewBox='0 0 330 85' xmlns='http://www.w3.org/2000/svg'><rect x='8' y='20' width='72' height='42' rx='6' fill='#4F46E5'/><text x='44' y='38' fill='#FFFFFF' font-size='7.5' font-weight='bold' text-anchor='middle'>1. Perencanaan</text><text x='44' y='49' fill='#FDE047' font-size='7' text-anchor='middle'>(Planning)</text><path d='M 82 41 L 92 41' stroke='#334155' stroke-width='1.8'/><rect x='94' y='20' width='72' height='42' rx='6' fill='#0284C7'/><text x='130' y='38' fill='#FFFFFF' font-size='7.5' font-weight='bold' text-anchor='middle'>2. Pelaksanaan</text><text x='130' y='49' fill='#FDE047' font-size='7' text-anchor='middle'>(Acting)</text><path d='M 168 41 L 178 41' stroke='#334155' stroke-width='1.8'/><rect x='180' y='20' width='72' height='42' rx='6' fill='#059669'/><text x='216' y='38' fill='#FFFFFF' font-size='7.5' font-weight='bold' text-anchor='middle'>3. Pengamatan</text><text x='216' y='49' fill='#FDE047' font-size='7' text-anchor='middle'>(Observing)</text><path d='M 254 41 L 264 41' stroke='#334155' stroke-width='1.8'/><rect x='266' y='20' width='58' height='42' rx='6' fill='#D97706'/><text x='295' y='38' fill='#FFFFFF' font-size='7.5' font-weight='bold' text-anchor='middle'>4. Refleksi</text><text x='295' y='49' fill='#FFFFFF' font-size='7' text-anchor='middle'>(Reflecting)</text></svg></div>Dalam pelaksanaan PTK untuk meningkatkan kemampuan pemecahan masalah pecahan di kelas V SD, indikator utama yang menentukan apakah penelitian perlu dilanjutkan ke <strong>Siklus II</strong> atau dapat dihentikan adalah...",
            ans: "Hasil evaluasi pada tahap refleksi Siklus I dibandingkan dengan indikator keberhasilan (kriteria ketuntasan) yang telah ditetapkan peneliti di awal; jika belum tercapai, kelemahan tindakan diperbaiki pada rencana Siklus II.",
            opts: cleanAndValidateOptions([
                { text: "Hasil evaluasi pada tahap refleksi Siklus I dibandingkan dengan indikator keberhasilan (kriteria ketuntasan) yang telah ditetapkan peneliti di awal; jika belum tercapai, kelemahan tindakan diperbaiki pada rencana Siklus II.", score: 1 },
                { text: "Jumlah halaman laporan penelitian sudah mencapai minimal 100 halaman meskipun nilai belajar siswa tidak mengalami peningkatan.", score: 0 },
                { text: "Kepala sekolah meminta guru mengganti judul penelitian dan subjek kelas pada setiap siklus yang berbeda.", score: 0 },
                { text: "Seluruh penelitian tindakan kelas wajib dilaksanakan tepat sepuluh siklus tanpa memperhatikan ketercapaian target.", score: 0 },
                { text: "Guru merasa lelah menyusun lembar observasi sehingga memutuskan menghentikan tindakan di tengah siklus pertama.", score: 0 }
            ]),
            exp: "Karakteristik esensial <strong>PTK (Classroom Action Research)</strong> adalah perbaikan praktik pembelajaran secara bersiklus berbasis refleksi kritis. Siklus dilanjutkan apabila <strong>indikator kinerja/keberhasilan</strong> belum tercapai, dengan melakukan revisi rencana tindakan berdasarkan temuan kendala pada tahap refleksi sebelumnya.",
            cat: "Pedagogik - Refleksi Profesi Guru (PTK)"
        },
        {
            type: "BINARY",
            q: "Dalam konsep <strong>Asesmen Pembelajaran</strong> modern (Kurikulum Merdeka), perbedaan mendasar antara <em>Assessment for Learning</em> (asesmen untuk pembelajaran), <em>Assessment as Learning</em> (asesmen sebagai pembelajaran), dan <em>Assessment of Learning</em> (asesmen atas hasil pembelajaran) perlu dipahami guru SD. Aktivitas manakah yang merupakan contoh spesifik dari <strong>Assessment as Learning</strong>?",
            ans: "Siswa kelas IV SD menggunakan daftar periksa (checklist) kriteria keberhasilan untuk menilai draf paragraf deskripsinya sendiri (self-assessment) dan bertukar umpan balik dengan teman sebangku sebelum dikumpulkan ke guru.",
            opts: cleanAndValidateOptions([
                { text: "Siswa kelas IV SD menggunakan daftar periksa (checklist) kriteria keberhasilan untuk menilai draf paragraf deskripsinya sendiri (self-assessment) dan bertukar umpan balik dengan teman sebangku sebelum dikumpulkan ke guru.", score: 1 },
                { text: "Guru melaksanakan ujian sumatif akhir semester untuk menentukan nilai rapor kenaikan kelas.", score: 0 },
                { text: "Dinas Pendidikan menyelenggarakan asesmen terstandar daerah di akhir jenjang kelas VI SD.", score: 0 },
                { text: "Guru mencatat skor kuis harian di buku daftar nilai tanpa pernah mengembalikannya kepada siswa.", score: 0 },
                { text: "Pengawas sekolah melakukan supervisi administrasi perangkat ajar guru pada awal tahun ajaran.", score: 0 }
            ]),
            exp: "<strong>Assessment as Learning</strong> melibatkan peserta didik secara aktif dalam proses penilaian melalui <strong>penilaian diri (self-assessment)</strong> dan <strong>penilaian antarteman (peer-assessment)</strong> sehingga siswa membangun kesadaran metakognitif untuk memantau dan memperbaiki belajarnya sendiri.",
            cat: "Pedagogik - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "Dalam teori manajemen kelas <strong>Jacob Kounin</strong>, istilah <strong>Momentum</strong> dan <strong>Smoothness (Kelancaran)</strong> sangat menentukan keterlibatan belajar siswa SD. Perilaku mengajar manakah yang justru merusak kelancaran aliran pembelajaran (tergolong kesalahan <em>Thrust</em> atau <em>Flip-flop</em> menurut Kounin)?",
            ans: "Saat siswa kelas III sedang khusyuk mengerjakan latihan mengukur panjang benda, guru tiba-tiba berseru keras menyuruh mereka berhenti untuk mengumpulkan uang kas kelas, lalu kembali menyuruh mereka melanjutkan pengukuran.",
            opts: cleanAndValidateOptions([
                { text: "Saat siswa kelas III sedang khusyuk mengerjakan latihan mengukur panjang benda, guru tiba-tiba berseru keras menyuruh mereka berhenti untuk mengumpulkan uang kas kelas, lalu kembali menyuruh mereka melanjutkan pengukuran.", score: 1 },
                { text: "Guru memberikan isyarat bel lembut dua menit sebelum waktu diskusi kelompok berakhir agar siswa bersiap merapikan alat.", score: 0 },
                { text: "Guru menyusun transisi antar-kegiatan secara terstruktur dengan instruksi singkat sebelum membagikan lembar kerja.", score: 0 },
                { text: "Guru berkeliling memantau kemajuan tiap kelompok sambil memberikan petunjuk singkat bagi kelompok yang buntu.", score: 0 },
                { text: "Guru menuliskan agenda kegiatan hari ini di sudut papan tulis sehingga siswa mengetahui urutan alur belajar.", score: 0 }
            ]),
            exp: "Menurut Kounin, <strong>Flip-flop</strong> terjadi ketika guru menghentikan suatu kegiatan yang sedang berjalan untuk beralih ke hal lain lalu kembali lagi ke kegiatan semula secara mendadak, yang memutus konsentrasi (<em>momentum</em>) dan memicu gangguan perilaku di kelas.",
            cat: "Pedagogik - Pengelolaan Kelas (Kounin)"
        },
        {
            type: "BINARY",
            q: "Dalam menghitung <strong>Indeks Daya Pembeda (Discrimination Index / \\( D \\))</strong> suatu butir soal pilihan ganda pada ujian kelas VI SD yang diikuti \\( 30 \\) siswa, guru membagi peserta menjadi kelompok atas (\\( n_A = 15 \\) siswa skor tertinggi) dan kelompok bawah (\\( n_B = 15 \\) siswa skor terendah). Pada butir soal nomor 8, terdapat \\( 12 \\) siswa kelompok atas menjawab benar (\\( B_A = 12 \\)) dan \\( 3 \\) siswa kelompok bawah menjawab benar (\\( B_B = 3 \\)). Nilai indeks daya pembeda \\( D = \\frac{B_A}{n_A} - \\frac{B_B}{n_B} \\) dan kualitas butir soal tersebut adalah...",
            ans: "\\( D = 0,60 \\) (kategori baik/sangat memuaskan karena mampu membedakan secara efektif antara siswa yang menguasai materi dan yang belum).",
            opts: cleanAndValidateOptions([
                { text: "\\( D = 0,60 \\) (kategori baik/sangat memuaskan karena mampu membedakan secara efektif antara siswa yang menguasai materi dan yang belum).", score: 1 },
                { text: "\\( D = -0,60 \\) (butir soal wajib dibuang karena menyesatkan siswa berkemampuan tinggi).", score: 0 },
                { text: "\\( D = 0,15 \\) (kategori jelek sehingga seluruh pilihan jawaban harus diganti total).", score: 0 },
                { text: "\\( D = 0,80 \\) (butir soal terlalu mudah sehingga tidak memiliki daya beda sama sekali).", score: 0 },
                { text: "\\( D = 0,30 \\) (kategori sangat buruk karena kelompok bawah lebih banyak menjawab benar).", score: 0 }
            ]),
            exp: "Dengan rumus daya pembeda: \\( D = P_A - P_B = \\frac{12}{15} - \\frac{3}{15} = 0,80 - 0,20 = 0,60 \\). Menurut klasifikasi Crocker & Algina / Ebel, nilai \\( D \\ge 0,40 \\) menunjukkan butir soal memiliki <strong>daya pembeda sangat baik</strong> dan layak disimpan dalam bank soal.",
            cat: "Pedagogik - Analisis Butir Soal"
        },
        {
            type: "BINARY",
            q: "Dalam penerapan <strong>Disiplin Positif</strong> di sekolah dasar, guru mengajak peserta didik menyusun <strong>Keyakinan Kelas (Class Beliefs)</strong> di awal semester alih-alih sekadar membacakan daftar panjang larangan yang dibuat sepihak oleh guru. Mengapa perumusan <em>Keyakinan Kelas</em> secara partisipatif lebih efektif menumbuhkan disiplin internal siswa?",
            ans: "Karena berlandaskan nilai kebajikan universal yang diyakini bersama (seperti saling menghormati dan tanggung jawab), sehingga siswa mematuhinya atas kesadaran intrinsik, bukan karena takut dihukum atau mengejar hadiah.",
            opts: cleanAndValidateOptions([
                { text: "Karena berlandaskan nilai kebajikan universal yang diyakini bersama (seperti saling menghormati dan tanggung jawab), sehingga siswa mematuhinya atas kesadaran intrinsik, bukan karena takut dihukum atau mengejar hadiah.", score: 1 },
                { text: "Karena guru tidak perlu lagi mengawasi perilaku siswa maupun melakukan pembinaan apabila terjadi pelanggaran di kelas.", score: 0 },
                { text: "Karena siswa dapat bebas melakukan tindakan apa pun di kelas tanpa ada batasan norma sosial.", score: 0 },
                { text: "Karena daftar keyakinan kelas dapat dijadikan dasar untuk memberikan sanksi denda uang kepada siswa yang terlambat.", score: 0 },
                { text: "Karena penyusunan keyakinan kelas menggantikan seluruh kewajiban menyusun modul ajar kurikulum.", score: 0 }
            ]),
            exp: "Menurut Diane Gossen (<em>Restitution</em>) dan kerangka <strong>Disiplin Positif</strong>, peraturan eksternal memicu motivasi ekstrinsik (takut hukuman/ingin hadiah), sedangkan <strong>Keyakinan Kelas</strong> menggali nilai-nilai kebajikan intrinsik (<em>intrinsic motivation</em>) yang disepakati bersama sehingga perilaku positif bertahan jangka panjang.",
            cat: "Pedagogik - Pengelolaan Kelas (Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "Dalam teori pengukuran dan evaluasi pendidikan, hubungan antara <strong>Validitas (Validity)</strong> dan <strong>Reliabilitas (Reliability)</strong> suatu instrumen tes hasil belajar dapat diilustrasikan dengan target panahan berikut:<div style='margin: 12px 0; text-align: center;'><svg width='310' height='100' viewBox='0 0 310 100' xmlns='http://www.w3.org/2000/svg'><circle cx='55' cy='45' r='32' fill='#F8FAFC' stroke='#64748B' stroke-width='1.5'/><circle cx='55' cy='45' r='18' fill='#E2E8F0' stroke='#64748B' stroke-width='1'/><circle cx='55' cy='45' r='6' fill='#EF4444'/><circle cx='35' cy='28' r='2.5' fill='#1E293B'/><circle cx='38' cy='26' r='2.5' fill='#1E293B'/><circle cx='36' cy='31' r='2.5' fill='#1E293B'/><circle cx='40' cy='29' r='2.5' fill='#1E293B'/><text x='55' y='90' fill='#1E293B' font-size='7.5' font-weight='bold' text-anchor='middle'>Target A</text><circle cx='155' cy='45' r='32' fill='#F8FAFC' stroke='#64748B' stroke-width='1.5'/><circle cx='155' cy='45' r='18' fill='#E2E8F0' stroke='#64748B' stroke-width='1'/><circle cx='155' cy='45' r='6' fill='#EF4444'/><circle cx='138' cy='30' r='2.5' fill='#1E293B'/><circle cx='172' cy='58' r='2.5' fill='#1E293B'/><circle cx='142' cy='60' r='2.5' fill='#1E293B'/><circle cx='169' cy='29' r='2.5' fill='#1E293B'/><text x='155' y='90' fill='#1E293B' font-size='7.5' font-weight='bold' text-anchor='middle'>Target B</text><circle cx='255' cy='45' r='32' fill='#F8FAFC' stroke='#64748B' stroke-width='1.5'/><circle cx='255' cy='45' r='18' fill='#E2E8F0' stroke='#64748B' stroke-width='1'/><circle cx='255' cy='45' r='6' fill='#EF4444'/><circle cx='254' cy='44' r='2.5' fill='#059669'/><circle cx='256' cy='45' r='2.5' fill='#059669'/><circle cx='255' cy='46' r='2.5' fill='#059669'/><circle cx='253' cy='46' r='2.5' fill='#059669'/><text x='255' y='90' fill='#1E293B' font-size='7.5' font-weight='bold' text-anchor='middle'>Target C</text></svg></div>Interpretasi yang tepat mengenai kondisi psikometrik pada <strong>Target A</strong> adalah...",
            ans: "Reliabel tetapi tidak valid (hasil pengukuran konsisten/mengelompok rapat pada satu titik, namun meleset dari sasaran kompetensi yang seharusnya diukur).",
            opts: cleanAndValidateOptions([
                { text: "Reliabel tetapi tidak valid (hasil pengukuran konsisten/mengelompok rapat pada satu titik, namun meleset dari sasaran kompetensi yang seharusnya diukur).", score: 1 },
                { text: "Valid dan reliabel karena seluruh titik tembakan berada di dalam lingkaran terluar sasaran.", score: 0 },
                { text: "Valid tetapi tidak reliabel karena ketepatan sasaran tercapai meski tersebar acak.", score: 0 },
                { text: "Tidak reliabel dan tidak valid karena titik pengukuran menyebar ke seluruh arah mata angin.", score: 0 },
                { text: "Memiliki validitas isi (content validity) sempurna namun tidak dapat dihitung skor akhirnya.", score: 0 }
            ]),
            exp: "Pada <strong>Target A</strong>, tembakan mengumpul rapat pada satu area (menunjukkan konsistensi/<strong>reliabilitas tinggi</strong>), tetapi melenceng dari pusat sasaran tujuan ukur (<strong>tidak valid</strong>). Misalnya, soal matematika berisi kalimat sangat panjang dan rumit sehingga konsisten mengukur kemampuan baca-paham bahasa, bukan kompetensi berhitung yang dituju.",
            cat: "Pedagogik - Evaluasi (Validitas & Reliabilitas)"
        },
        {
            type: "BINARY",
            q: "Seorang guru kelas II SD merancang asesmen keterampilan berbicara (bercerita pengalaman membantu orang tua di rumah). Agar penilaian objektif, adil, dan memberikan informasi jelas tentang capaian tiap anak, instrumen asesmen yang paling tepat disusun guru adalah...",
            ans: "Rubrik analitik dengan kriteria terukur (kelancaran pengucapan, keruntutan alur cerita, kesesuaian kosakata, dan ekspresi/percaya diri) beserta deskriptor tiap tingkat capaian.",
            opts: cleanAndValidateOptions([
                { text: "Rubrik analitik dengan kriteria terukur (kelancaran pengucapan, keruntutan alur cerita, kesesuaian kosakata, dan ekspresi/percaya diri) beserta deskriptor tiap tingkat capaian.", score: 1 },
                { text: "Tes pilihan ganda tertulis 30 butir tentang definisi cerita narasi dan jenis-jenis kata kerja.", score: 0 },
                { text: "Pemberian nilai angka bulat secara spontan berdasarkan kesan umum guru terhadap kerapian seragam siswa.", score: 0 },
                { text: "Daftar hadir kehadiran siswa selama satu bulan penuh sebagai pengganti nilai praktik berbicara.", score: 0 },
                { text: "Rubrik holistik tanpa deskriptor yang hanya berisi label 'Bagus', 'Cukup', dan 'Kurang'.", score: 0 }
            ]),
            exp: "Untuk asesmen kinerja/praktik (<em>performance assessment</em>), <strong>rubrik analitik</strong> yang memuat dimensi kriteria jelas dan deskriptor kualitas berjenjang menjamin <strong>objektivitas penilaian</strong> (mengurangi bias penilai) sekaligus berfungsi sebagai panduan umpan balik spesifik bagi siswa.",
            cat: "Pedagogik - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "Dalam praktik <strong>Segitiga Restitusi (Restitution Triangle)</strong> pada pendekatan <strong>Disiplin Positif</strong>, ketika dua siswa kelas V SD terlibat pertengkaran karena salah satu merusak karya maket milik temannya, urutan tahapan dialog restoratif yang paling tepat dilakukan guru adalah...",
            ans: "Menstabilkan identitas (meredakan emosi dan menegaskan bahwa berbuat salah itu manusiawi) → Memvalidasi tindakan yang salah (memahami alasan/kebutuhan di balik perilaku) → Menanyakan keyakinan (mengaitkan dengan nilai kelas dan cara memperbaiki keadaan).",
            opts: cleanAndValidateOptions([
                { text: "Menstabilkan identitas (meredakan emosi dan menegaskan bahwa berbuat salah itu manusiawi) → Memvalidasi tindakan yang salah (memahami alasan/kebutuhan di balik perilaku) → Menanyakan keyakinan (mengaitkan dengan nilai kelas dan cara memperbaiki keadaan).", score: 1 },
                { text: "Menginterogasi pelaku di depan seluruh kelas → Membacakan pasal pelanggaran tata tertib → Memanggil orang tua untuk memberikan surat peringatan tertulis.", score: 0 },
                { text: "Memaksa pelaku meminta maaf sambil bersalaman secara terpaksa → Memberi hukuman membersihkan toilet sekolah → Menurunkan nilai sikap di rapor.", score: 0 },
                { text: "Mengabaikan konflik agar siswa menyelesaikannya sendiri → Memberi hadiah permen kepada korban → Menghukum pelaku berdiri di luar kelas.", score: 0 },
                { text: "Menyalahkan kedua belah pihak secara merata → Menyita hasil karya maket → Melarang kegiatan kerja kelompok selama satu semester.", score: 0 }
            ]),
            exp: "<strong>Segitiga Restitusi</strong> (Diane Gossen) terdiri atas tiga sisi: (1) <em>Stabilize the Identity</em> (mengubah anak dari 'orang gagal' menjadi 'orang yang sedang belajar dari kesalahan'), (2) <em>Validate the Misbehavior</em> (memahami kebutuhan dasar di balik perilaku tanpa membenarkan kesalahannya), dan (3) <em>Seek the Belief</em> (menghubungkan kembali dengan keyakinan kelas dan solusi pemulihan).",
            cat: "Pedagogik - Pengelolaan Kelas (Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "Seorang guru kelas VI SD melakukan analisis <strong>efektivitas pengecoh (distractor efficiency)</strong> pada butir soal pilihan ganda nomor 12 yang diikuti oleh \\( 40 \\) peserta didik dengan distribusi jawaban berikut (kunci jawaban adalah <strong>C</strong>):<br>• Opsi A dipilih oleh \\( 8 \\) siswa<br>• Opsi B dipilih oleh \\( 7 \\) siswa<br>• Opsi C (Kunci) dipilih oleh \\( 25 \\) siswa<br>• Opsi D dipilih oleh \\( 0 \\) siswa<br>Berdasarkan kriteria standar analisis pengecoh (pengecoh berfungsi baik jika dipilih minimal \\( 5\\% \\) dari seluruh peserta tes), kesimpulan dan tindak lanjut yang tepat adalah...",
            ans: "Opsi A (\\( 20\\% \\)) dan Opsi B (\\( 17,5\\% \\)) berfungsi efektif sebagai pengecoh, sedangkan Opsi D (\\( 0\\% \\)) tidak berfungsi sama sekali sehingga perlu direvisi agar lebih homogen dan masuk akal.",
            opts: cleanAndValidateOptions([
                { text: "Opsi A (\\( 20\\% \\)) dan Opsi B (\\( 17,5\\% \\)) berfungsi efektif sebagai pengecoh, sedangkan Opsi D (\\( 0\\% \\)) tidak berfungsi sama sekali sehingga perlu direvisi agar lebih homogen dan masuk akal.", score: 1 },
                { text: "Opsi D merupakan pengecoh terbaik karena tidak ada satu pun siswa yang terkecoh memilihnya.", score: 0 },
                { text: "Kunci jawaban C harus diganti menjadi D agar distribusi jawaban peserta menjadi merata.", score: 0 },
                { text: "Seluruh pengecoh berfungsi dengan sempurna karena indeks kesukaran soal mencapai \\( 0,625 \\).", score: 0 },
                { text: "Opsi A dan Opsi B harus dihapus karena terlalu banyak mengecoh peserta didik.", score: 0 }
            ]),
            exp: "Batas minimal efektivitas pengecoh adalah \\( 5\\% \\times 40 = 2 \\text{ peserta} \\). Opsi A (\\( 8/40 = 20\\% \\)) dan B (\\( 7/40 = 17,5\\% \\)) berfungsi baik. Opsi D dipilih \\( 0 \\) peserta (\\( 0\\% < 5\\% \\)), menandakan pengecoh tersebut terlalu mencolok salahnya sehingga perlu direvisi.",
            cat: "Pedagogik - Analisis Butir Soal"
        },
        {
            type: "BINARY",
            q: "Dalam penyusunan proposal <strong>Penelitian Tindakan Kelas (PTK)</strong>, seorang guru kelas IV SD merumuskan masalah: <em>'Apakah penerapan model kooperatif tipe Think-Pair-Share berbantuan kartu soal konteks dapat meningkatkan keaktifan bertanya dan hasil belajar IPS siswa kelas IV SD Negeri Harapan?'</em> Berdasarkan rumusan masalah tersebut, variabel <strong>tindakan (variabel X)</strong> dan variabel <strong>hasil/dampak (variabel Y)</strong> secara berturut-turut adalah...",
            ans: "Variabel tindakan: model kooperatif tipe Think-Pair-Share berbantuan kartu soal konteks; Variabel hasil: keaktifan bertanya dan hasil belajar IPS.",
            opts: cleanAndValidateOptions([
                { text: "Variabel tindakan: model kooperatif tipe Think-Pair-Share berbantuan kartu soal konteks; Variabel hasil: keaktifan bertanya dan hasil belajar IPS.", score: 1 },
                { text: "Variabel tindakan: keaktifan bertanya siswa; Variabel hasil: penerapan model Think-Pair-Share.", score: 0 },
                { text: "Variabel tindakan: siswa kelas IV SD Negeri Harapan; Variabel hasil: mata pelajaran IPS.", score: 0 },
                { text: "Variabel tindakan: hasil belajar IPS siswa; Variabel hasil: kartu soal konteks yang dibuat guru.", score: 0 },
                { text: "Variabel tindakan: kepala sekolah dan pengawas; Variabel hasil: nilai akreditasi SD Negeri Harapan.", score: 0 }
            ]),
            exp: "Dalam <strong>PTK</strong>, <strong>variabel tindakan (X)</strong> adalah intervensi/strategi pedagogis yang dirancang dan diterapkan guru untuk memecahkan masalah kelas (<em>Think-Pair-Share berbantuan kartu soal konteks</em>), sedangkan <strong>variabel hasil/masalah (Y)</strong> adalah aspek proses dan produk belajar siswa yang ingin ditingkatkan (<em>keaktifan bertanya dan hasil belajar IPS</em>).",
            cat: "Pedagogik - Refleksi Profesi Guru (PTK)"
        },
        {
            type: "BINARY",
            q: "Untuk menjaga <strong>Group Focus (Fokus Kelompok)</strong> dalam teori manajemen kelas <strong>Jacob Kounin</strong> saat sesi tanya jawab klasikal di kelas V SD, teknik mana yang paling efektif mencegah siswa lain melamun atau mengobrol sambil menunggu giliran?",
            ans: "Mengajukan pertanyaan terlebih dahulu kepada seluruh kelas, memberikan waktu tunggu (wait time 3–5 detik) agar semua siswa berpikir, lalu menunjuk nama siswa secara acak (tidak berurutan sesuai absen/bangku).",
            opts: cleanAndValidateOptions([
                { text: "Mengajukan pertanyaan terlebih dahulu kepada seluruh kelas, memberikan waktu tunggu (wait time 3–5 detik) agar semua siswa berpikir, lalu menunjuk nama siswa secara acak (tidak berurutan sesuai absen/bangku).", score: 1 },
                { text: "Memanggil nama satu siswa terlebih dahulu di awal kalimat baru kemudian membacakan pertanyaannya.", score: 0 },
                { text: "Menunjuk siswa secara berurutan dari bangku paling depan kiri hingga bangku paling belakang kanan.", score: 0 },
                { text: "Hanya menunjuk tiga siswa yang paling cepat mengacungkan tangan di setiap pertemuan.", score: 0 },
                { text: "Langsung menjawab sendiri pertanyaan yang diajukan apabila dalam satu detik belum ada yang bersuara.", score: 0 }
            ]),
            exp: "Kounin menyebut teknik ini sebagai <strong>Group Alerting</strong> dan <strong>Accountability</strong>: mengajukan pertanyaan ke seluruh kelas sebelum menyebut nama (<em>pose, pause, pounce</em>) menciptakan ketegangan positif (<em>suspense</em>) sehingga semua siswa merasa berkepentingan memikirkan jawaban.",
            cat: "Pedagogik - Pengelolaan Kelas (Kounin)"
        },
        {
            type: "BINARY",
            q: "Dalam mengevaluasi kualitas soal tes uraian (<em>essay</em>) matematika kelas VI SD, guru ingin mengetahui tingkat konsistensi internal butir soal menggunakan rumus koefisien <strong>Alpha Cronbach (\\( r_{11} \\))</strong>. Jika hasil perhitungan menunjukkan \\( r_{11} = 0,84 \\), interpretasi psikometrik yang tepat adalah...",
            ans: "Instrumen tes uraian memiliki reliabilitas tinggi sehingga hasil pengukurannya ajeg dan dapat dipercaya untuk memotret capaian belajar siswa.",
            opts: cleanAndValidateOptions([
                { text: "Instrumen tes uraian memiliki reliabilitas tinggi sehingga hasil pengukurannya ajeg dan dapat dipercaya untuk memotret capaian belajar siswa.", score: 1 },
                { text: "Instrumen tes tidak reliabel karena nilai koefisien tidak mencapai angka bulat \\( 1,00 \\).", score: 0 },
                { text: "Sebanyak \\( 84\\% \\) peserta didik dipastikan lulus melampaui kriteria ketuntasan minimal.", score: 0 },
                { text: "Instrumen tes otomatis memiliki validitas konstruk sempurna tanpa perlu ditelaah kesesuaiannya dengan tujuan pembelajaran.", score: 0 },
                { text: "Butir-butir soal uraian memiliki daya pembeda negatif dan harus segera diganti dengan pilihan ganda.", score: 0 }
            ]),
            exp: "Koefisien reliabilitas <strong>Alpha Cronbach</strong> berkisar antara \\( 0 \\) hingga \\( 1 \\). Nilai \\( r_{11} \\ge 0,70 \\) (apalagi \\( 0,84 \\)) menunjukkan <strong>konsistensi internal/reliabilitas yang tinggi</strong>. Namun perlu diingat bahwa reliabilitas adalah syarat perlu (<em>necessary condition</em>), bukan syarat cukup bagi validitas.",
            cat: "Pedagogik - Evaluasi (Validitas & Reliabilitas)"
        },
        {
            type: "BINARY",
            q: "Dalam penyelenggaraan <strong>Asesmen Awal (Asesmen Diagnostik Kognitif)</strong> sebelum memulai unit pembelajaran perkalian bilangan cacah di kelas III SD, tujuan utama guru menganalisis hasil asesmen tersebut adalah...",
            ans: "Memetakan tingkat kesiapan belajar (readiness) dan mengidentifikasi miskonsepsi prasyarat siswa (seperti konsep penjumlahan berulang dan nilai tempat) untuk merancang kelompok belajar serta perancah (scaffolding) yang sesuai.",
            opts: cleanAndValidateOptions([
                { text: "Memetakan tingkat kesiapan belajar (readiness) dan mengidentifikasi miskonsepsi prasyarat siswa (seperti konsep penjumlahan berulang dan nilai tempat) untuk merancang kelompok belajar serta perancah (scaffolding) yang sesuai.", score: 1 },
                { text: "Menentukan peringkat nilai rapor semester ganjil sejak minggu pertama tahun ajaran baru dimulai.", score: 0 },
                { text: "Menyeleksi siswa yang boleh mengikuti pelajaran di kelas utama dan siswa yang dipindahkan ke sekolah lain.", score: 0 },
                { text: "Melaporkan daftar siswa berkemampuan rendah kepada kepala sekolah sebagai bahan teguran kepada guru kelas II.", score: 0 },
                { text: "Menggantikan seluruh fungsi asesmen sumatif di akhir bab agar guru tidak perlu menyusun soal ujian lagi.", score: 0 }
            ]),
            exp: "<strong>Asesmen Diagnostik / Awal Pembelajaran</strong> bersifat <em>low-stakes</em> (tidak masuk nilai rapor) dan berfungsi memetakan titik awal kemampuan (<em>zone of proximal development</em>) serta miskonsepsi tiap siswa sebagai dasar penyesuaian rencana pembelajaran.",
            cat: "Pedagogik - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "Perhatikan tabel hasil <strong>Validitas Isi (Content Validity)</strong> menggunakan kisi-kisi soal ujian akhir semester mata pelajaran IPA kelas V SD berikut:<br>• Tujuan Pembelajaran 1 (Organ gerak hewan & manusia): 2 JP → Jumlah soal: 12 butir<br>• Tujuan Pembelajaran 2 (Sistem pernapasan manusia): 4 JP → Jumlah soal: 3 butir<br>• Tujuan Pembelajaran 3 (Sistem pencernaan manusia): 4 JP → Jumlah soal: 15 butir<br>Berdasarkan prinsip <strong>validitas isi (representasi kurikuler)</strong>, kelemahan utama pada perencanaan tes tersebut adalah...",
            ans: "Proporsi jumlah butir soal tidak seimbang dengan bobot alokasi waktu dan kedalaman materi (Tujuan Pembelajaran 2 dengan 4 JP hanya diwakili 3 soal), sehingga sampel domain materi kurang representatif.",
            opts: cleanAndValidateOptions([
                { text: "Proporsi jumlah butir soal tidak seimbang dengan bobot alokasi waktu dan kedalaman materi (Tujuan Pembelajaran 2 dengan 4 JP hanya diwakili 3 soal), sehingga sampel domain materi kurang representatif.", score: 1 },
                { text: "Total jumlah soal sebanyak 30 butir melanggar aturan baku evaluasi pendidikan sekolah dasar.", score: 0 },
                { text: "Setiap tujuan pembelajaran seharusnya diuji menggunakan jumlah soal yang persis sama tanpa memandang JP.", score: 0 },
                { text: "Validitas isi hanya dapat dihitung menggunakan korelasi Product Moment Pearson setelah tes diujikan.", score: 0 },
                { text: "Materi sistem pernapasan manusia tidak perlu diujikan karena sudah dipelajari pada kelas I SD.", score: 0 }
            ]),
            exp: "<strong>Validitas Isi (Content Validity)</strong> menilai sejauh mana butir-butir tes mewakili secara proporsional seluruh domain materi dan tujuan pembelajaran yang diajarkan. Kisi-kisi (<em>table of specifications</em>) memastikan keseimbangan proporsi soal berdasarkan alokasi JP dan tingkat kognitif.",
            cat: "Pedagogik - Evaluasi (Validitas & Reliabilitas)"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka <strong>Disiplin Positif</strong>, guru kelas IV SD menyadari bahwa perilaku mengganggu yang dilakukan seorang siswa (seperti sering berteriak melontarkan lelucon saat pelajaran berlangsung) sering kali didorong oleh kebutuhan psikologis dasar (menurut teori Rudolf Dreikurs: <em>undue attention</em> / mencari perhatian). Respons guru yang konstruktif untuk memenuhi kebutuhan siswa tersebut secara positif adalah...",
            ans: "Mengabaikan perilaku mencari perhatian yang tidak berbahaya secara tenang (minimal intervention), lalu memberikan peran tanggung jawab positif yang bermakna (seperti pemimpin ice breaking atau pencatat poin diskusi) saat siswa berperilaku sesuai kesepakatan.",
            opts: cleanAndValidateOptions([
                { text: "Mengabaikan perilaku mencari perhatian yang tidak berbahaya secara tenang (minimal intervention), lalu memberikan peran tanggung jawab positif yang bermakna (seperti pemimpin ice breaking atau pencatat poin diskusi) saat siswa berperilaku sesuai kesepakatan.", score: 1 },
                { text: "Terus-menerus meneriakkan nama siswa tersebut di depan kelas setiap kali ia membuat lelucon kecil.", score: 0 },
                { text: "Mengeluarkan siswa dari kelas setiap hari agar ia belajar terisolasi di perpustakaan sendirian.", score: 0 },
                { text: "Menjadikan siswa tersebut bahan ejekan bersama agar ia merasa malu dan kehilangan kepercayaan diri.", score: 0 },
                { text: "Memberikan permen setiap kali ia berhenti berteriak selama satu menit.", score: 0 }
            ]),
            exp: "Menurut <strong>Rudolf Dreikurs</strong>, anak dengan tujuan keliru <em>undue attention</em> merasa memiliki nilai hanya ketika mendapat perhatian terus-menerus. Teguran berulang justru memberi 'hadiah perhatian' yang mereka cari. Solusinya adalah meredakan respons emosional dan menyalurkan kebutuhan kontribusi mereka ke peran positif.",
            cat: "Pedagogik - Pengelolaan Kelas (Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "Dalam <strong>Penelitian Tindakan Kelas (PTK)</strong>, teknik pengumpulan data yang menerapkan prinsip <strong>Triangulasi Metode dan Triangulasi Sumber</strong> sangat penting untuk menjamin keabsahan (kredibilitas) data temuan. Contoh penerapan triangulasi yang tepat dalam PTK di kelas V SD adalah...",
            ans: "Membandingkan data peningkatan keterampilan diskusi siswa yang diperoleh melalui lembar observasi rekan sejawat (observer), rekaman catatan lapangan guru peneliti, serta hasil penilaian produk diskusi kelompok siswa.",
            opts: cleanAndValidateOptions([
                { text: "Membandingkan data peningkatan keterampilan diskusi siswa yang diperoleh melalui lembar observasi rekan sejawat (observer), rekaman catatan lapangan guru peneliti, serta hasil penilaian produk diskusi kelompok siswa.", score: 1 },
                { text: "Hanya menggunakan satu lembar angket kepuasan yang diisi oleh tiga siswa perwakilan kelas di akhir penelitian.", score: 0 },
                { text: "Mengubah angka skor observasi agar terlihat meningkat tajam dari Siklus I ke Siklus II.", score: 0 },
                { text: "Mengandalkan ingatan subjektif guru semata tanpa membuat catatan lapangan maupun instrumen observasi.", score: 0 },
                { text: "Menggunakan soal tes akhir yang sama persis dengan soal prates tanpa mengubah urutan maupun angkanya.", score: 0 }
            ]),
            exp: "<strong>Triangulasi</strong> (Denzin & Patton) dalam <strong>PTK</strong> memverifikasi temuan dengan memadukan beragam teknik pengumpulan data (observasi, tes/produk, wawancara/catatan lapangan) dan berbagai sudut pandang sumber (guru peneliti, kolaborator/observer, siswa) sehingga subjektivitas berkurang drastis.",
            cat: "Pedagogik - Refleksi Profesi Guru (PTK)"
        },
        {
            type: "BINARY",
            q: "Perhatikan kurva distribusi frekuensi nilai ujian sumatif akhir semester pada dua kelas V SD (masing-masing berjumlah 32 siswa) berikut:<div style='margin: 12px 0; text-align: center;'><svg width='310' height='115' viewBox='0 0 310 115' xmlns='http://www.w3.org/2000/svg'><line x1='25' y1='90' x2='145' y2='90' stroke='#334155' stroke-width='1.5'/><path d='M 30 90 Q 85 15 140 90' fill='rgba(79, 70, 229, 0.2)' stroke='#4F46E5' stroke-width='2'/><text x='85' y='105' fill='#1E293B' font-size='7.5' font-weight='bold' text-anchor='middle'>Kelas V-A (Simetris)</text><line x1='165' y1='90' x2='285' y2='90' stroke='#334155' stroke-width='1.5'/><path d='M 170 90 Q 255 85 275 20 Q 280 65 282 90' fill='rgba(16, 185, 129, 0.2)' stroke='#059669' stroke-width='2'/><text x='225' y='105' fill='#1E293B' font-size='7.5' font-weight='bold' text-anchor='middle'>Kelas V-B (Juluran Kiri)</text></svg></div>Berdasarkan bentuk sebaran data pada grafik di atas, interpretasi yang paling tepat mengenai capaian belajar siswa di <strong>Kelas V-B (kurva menjulur ke kiri / negatively skewed)</strong> adalah...",
            ans: "Sebagian besar peserta didik di Kelas V-B memperoleh nilai tinggi (mengelompok di sisi kanan dekat skor maksimum), hanya sebagian kecil siswa yang memperoleh nilai rendah sehingga memerlukan program remedial terarah.",
            opts: cleanAndValidateOptions([
                { text: "Sebagian besar peserta didik di Kelas V-B memperoleh nilai tinggi (mengelompok di sisi kanan dekat skor maksimum), hanya sebagian kecil siswa yang memperoleh nilai rendah sehingga memerlukan program remedial terarah.", score: 1 },
                { text: "Hampir seluruh siswa di Kelas V-B gagal mencapai ketuntasan belajar karena nilai menumpuk di bawah KKM.", score: 0 },
                { text: "Nilai rata-rata (mean) pada Kelas V-B jauh lebih besar daripada nilai median dan modusnya.", score: 0 },
                { text: "Pembelajaran di Kelas V-B gagal total sehingga guru wajib mengulang seluruh materi dari awal semester.", score: 0 },
                { text: "Tidak ada perbedaan variasi kemampuan antara siswa di Kelas V-A dan Kelas V-B.", score: 0 }
            ]),
            exp: "Dalam evaluasi berbasis kriteria (<em>criterion-referenced assessment</em>), distribusi yang <strong>menjulur ke kiri (negatively skewed)</strong> menunjukkan bahwa mayoritas siswa berhasil menguasai tujuan pembelajaran dengan skor tinggi, dan hanya segelintir siswa berada di ekor kiri yang memerlukan bimbingan remedial individual.",
            cat: "Pedagogik - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka <strong>Refleksi Profesi Guru</strong> menurut model siklus reflektif <strong>Graham Gibbs</strong> (<em>Description, Feelings, Evaluation, Analysis, Conclusion, Action Plan</em>), ketika seorang guru kelas III SD menyadari bahwa diskusi kelompok pada pelajaran IPAS hari ini berjalan kacau dan didominasi oleh dua anak saja, pertanyaan refleksi yang tepat pada tahap <strong>Analysis (Analisis)</strong> adalah...",
            ans: "Mengapa pembagian peran dalam kelompok tidak berjalan efektif hari ini, faktor desain tugas atau instruksi apa yang menyebabkan dua anak mendominasi, dan teori pembelajaran kooperatif mana yang dapat menjelaskan hal ini?",
            opts: cleanAndValidateOptions([
                { text: "Mengapa pembagian peran dalam kelompok tidak berjalan efektif hari ini, faktor desain tugas atau instruksi apa yang menyebabkan dua anak mendominasi, dan teori pembelajaran kooperatif mana yang dapat menjelaskan hal ini?", score: 1 },
                { text: "Siapa saja nama siswa yang duduk di kelompok dua dan pukul berapa bel istirahat berbunyi?", score: 0 },
                { text: "Betapa kesalnya perasaanku melihat kelas menjadi sangat gaduh dan tidak tertib siang ini!", score: 0 },
                { text: "Mulai besok aku akan menghapus seluruh kegiatan diskusi kelompok dan kembali menggunakan metode ceramah penuh.", score: 0 },
                { text: "Apakah kepala sekolah melihat kekacauan diskusi di kelasku melalui jendela koridor tadi?", score: 0 }
            ]),
            exp: "Pada siklus refleksi <strong>Gibbs</strong>, tahap <strong>Analysis</strong> melampaui sekadar deskripsi kejadian atau luapan emosi; guru membedah akar penyebab (<em>root cause</em>) dari sudut pandang pedagogis dan teoretis sebelum merumuskan rencana perbaikan (<em>Action Plan</em>).",
            cat: "Pedagogik - Refleksi Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Seorang guru kelas VI SD menguji <strong>validitas butir soal</strong> pilihan ganda dengan mengorelasikan skor tiap butir soal (dikotomi \\( 1 \\) untuk benar dan \\( 0 \\) untuk salah) dengan skor total tes menggunakan rumus korelasi <strong>Point-Biserial (\\( r_{pbis} \\))</strong>. Jika nilai \\( r_{pbis} \\) hitung untuk butir nomor 14 adalah \\( 0,46 \\) sementara nilai \\( r_{\\text{tabel}} \\) pada taraf signifikansi \\( \\alpha = 0,05 \\) adalah \\( 0,34 \\), kesimpulan yang tepat adalah...",
            ans: "Butir soal nomor 14 dinyatakan valid (\\( r_{pbis} > r_{\\text{tabel}} \\)) karena memiliki korelasi positif yang signifikan dengan skor total tes.",
            opts: cleanAndValidateOptions([
                { text: "Butir soal nomor 14 dinyatakan valid (\\( r_{pbis} > r_{\\text{tabel}} \\)) karena memiliki korelasi positif yang signifikan dengan skor total tes.", score: 1 },
                { text: "Butir soal nomor 14 dinyatakan gugur (tidak valid) karena nilainya kurang dari \\( 0,50 \\).", score: 0 },
                { text: "Butir soal nomor 14 memiliki tingkat kesukaran sangat sukar sehingga harus dibuang.", score: 0 },
                { text: "Kunci jawaban pada butir soal nomor 14 tertukar dengan pilihan pengecoh.", score: 0 },
                { text: "Seluruh siswa kelas VI mendapatkan skor \\( 46 \\) pada ujian tersebut.", score: 0 }
            ]),
            exp: "Dalam analisis psikometrik klasik, butir soal dikotomi dikatakan <strong>valid</strong> apabila koefisien korelasi <strong>Point-Biserial</strong> hitung lebih besar daripada nilai kritis tabel (\\( r_{pbis} > r_{\\text{tabel}} \\), yakni \\( 0,46 > 0,34 \\)), yang berarti skor pada butir tersebut selaras dengan konstruk keseluruhan tes.",
            cat: "Pedagogik - Evaluasi (Validitas & Reliabilitas)"
        },
        {
            type: "BINARY",
            q: "Dalam manajemen kelas preventif menurut <strong>Jacob Kounin</strong>, saat siswa kelas IV SD menyelesaikan tugas mandiri di kelas dengan kecepatan yang berbeda-beda (sebagian selesai dalam 10 menit, sebagian lainnya membutuhkan 20 menit), langkah pengaturan kelas yang paling efektif untuk mencegah munculnya perilaku mengganggu dari siswa yang selesai lebih awal adalah...",
            ans: "Menyediakan aktivitas lanjutan yang bermakna dan menantang (seperti pojok tantangan teka-teki logika, kartu bacaan pengayaan, atau jurnal refleksi) yang sudah diketahui prosedurnya oleh siswa sejak awal tanpa perlu bertanya kepada guru.",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan aktivitas lanjutan yang bermakna dan menantang (seperti pojok tantangan teka-teki logika, kartu bacaan pengayaan, atau jurnal refleksi) yang sudah diketahui prosedurnya oleh siswa sejak awal tanpa perlu bertanya kepada guru.", score: 1 },
                { text: "Menyuruh siswa yang selesai lebih awal duduk diam mematung dengan tangan terlipat di atas meja tanpa boleh bergerak sampai semua teman selesai.", score: 0 },
                { text: "Membiarkan siswa yang selesai lebih awal berjalan-jalan mengelilingi kelas dan mengomentari pekerjaan temannya.", score: 0 },
                { text: "Memberikan hukuman soal tambahan yang sama persis berjumlah 50 nomor agar mereka tidak cepat selesai.", score: 0 },
                { text: "Langsung menghentikan waktu pengerjaan bagi seluruh kelas meskipun separuh siswa baru mengerjakan dua nomor.", score: 0 }
            ]),
            exp: "Kekosongan waktu (<em>dead time</em>) merupakan pemicu utama gangguan kelas. Menyediakan rutinitas <em>anchor activities / sponge activities</em> (kegiatan pengayaan mandiri) mempertahankan <strong>momentum</strong> dan keterlibatan siswa cepat tanpa mengganggu pendampingan guru bagi siswa yang masih bekerja.",
            cat: "Pedagogik - Pengelolaan Kelas (Kounin)"
        },
        {
            type: "BINARY",
            q: "Dalam pelaksanaan <strong>Asesmen Sumatif</strong> dan pengolahan hasil belajar pada Kurikulum Merdeka di SD, prinsip etis dan pedagogis yang wajib dipegang guru ketika menemukan beberapa peserta didik belum mencapai kriteria ketercapaian tujuan pembelajaran (KKTP) adalah...",
            ans: "Mengidentifikasi tujuan pembelajaran spesifik yang belum dikuasai siswa tersebut, memberikan pembelajaran remedial dengan pendekatan/strategi berbeda yang sesuai kebutuhannya, lalu memberikan kesempatan asesmen ulang.",
            opts: cleanAndValidateOptions([
                { text: "Mengidentifikasi tujuan pembelajaran spesifik yang belum dikuasai siswa tersebut, memberikan pembelajaran remedial dengan pendekatan/strategi berbeda yang sesuai kebutuhannya, lalu memberikan kesempatan asesmen ulang.", score: 1 },
                { text: "Langsung memberikan soal ujian ulang yang sama persis keesokan harinya tanpa memberikan bimbingan belajar tambahan.", score: 0 },
                { text: "Mengkatrol (menaikkan) nilai seluruh siswa secara otomatis menjadi 75 tanpa tindak lanjut pembelajaran agar laporan terlihat baik.", score: 0 },
                { text: "Membiarkan nilai rendah siswa apa adanya sebagai peringatan agar orang tua segera memanggil guru les privat.", score: 0 },
                { text: "Mengulang penjelasan dengan metode ceramah yang persis sama sebanyak tiga kali hingga siswa bosan.", score: 0 }
            ]),
            exp: "Prinsip utama <strong>pembelajaran remedial</strong> adalah memberikan perlakuan pedagogis yang berbeda (penyesuaian metode, media konkret, atau bimbingan kelompok kecil) berdasarkan analisis letak kesulitan spesifik siswa, bukan sekadar mengulang tes tanpa intervensi belajar.",
            cat: "Pedagogik - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "Perhatikan perbedaan mendasar antara <strong>Penelitian Tindakan Kelas (PTK)</strong> dan <strong>Penelitian Eksperimen Kuantitatif Formal</strong> berikut:<div style='margin: 12px 0; text-align: center;'><svg width='320' height='95' viewBox='0 0 320 95' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='14' width='140' height='68' rx='6' fill='#EEF2FF' stroke='#4F46E5' stroke-width='1.5'/><text x='80' y='30' fill='#1E1B4B' font-size='8' font-weight='bold' text-anchor='middle'>PTK (Classroom Action)</text><text x='80' y='45' fill='#334155' font-size='7' text-anchor='middle'>• Memecahkan masalah kelas nyata</text><text x='80' y='57' fill='#334155' font-size='7' text-anchor='middle'>• Desain bersiklus &amp; fleksibel</text><text x='80' y='69' fill='#334155' font-size='7' text-anchor='middle'>• Guru sebagai peneliti langsung</text><rect x='170' y='14' width='140' height='68' rx='6' fill='#FEF3C7' stroke='#D97706' stroke-width='1.5'/><text x='240' y='30' fill='#78350F' font-size='8' font-weight='bold' text-anchor='middle'>Eksperimen Formal</text><text x='240' y='45' fill='#334155' font-size='7' text-anchor='middle'>• Menguji hipotesis &amp; generalisasi</text><text x='240' y='57' fill='#334155' font-size='7' text-anchor='middle'>• Kontrol variabel sangat ketat</text><text x='240' y='69' fill='#334155' font-size='7' text-anchor='middle'>• Kelas kontrol vs eksperimen</text></svg></div>Berdasarkan karakteristik di atas, manakah pernyataan yang paling tepat mengenai ruang lingkup generalisasi hasil <strong>PTK</strong> yang dilakukan seorang guru di kelas IV-A SD?",
            ans: "Temuan PTK bersifat kontekstual untuk memperbaiki kualitas pembelajaran di kelas IV-A tersebut dan tidak dimaksudkan untuk digeneralisasikan secara statistik ke seluruh sekolah dasar, meskipun dapat menjadi referensi praktik baik yang diadaptasi guru lain.",
            opts: cleanAndValidateOptions([
                { text: "Temuan PTK bersifat kontekstual untuk memperbaiki kualitas pembelajaran di kelas IV-A tersebut dan tidak dimaksudkan untuk digeneralisasikan secara statistik ke seluruh sekolah dasar, meskipun dapat menjadi referensi praktik baik yang diadaptasi guru lain.", score: 1 },
                { text: "Hasil PTK di satu kelas otomatis berlaku mutlak secara nasional untuk seluruh jenjang SD hingga SMA.", score: 0 },
                { text: "PTK wajib menggunakan kelas kontrol yang sengaja tidak diajarkan materi agar perbedaannya terlihat signifikan.", score: 0 },
                { text: "PTK tidak memerlukan landasan teori maupun instrumen pengumpulan data yang sistematis.", score: 0 },
                { text: "Guru dilarang mengubah langkah-langkah pada RPP/Modul Ajar meskipun tindakan di Siklus I terbukti gagal.", score: 0 }
            ]),
            exp: "<strong>PTK</strong> berorientasi pada perbaikan mutu proses dan hasil belajar di kelas tempat guru bertugas (<em>situational & contextual</em>), sehingga tidak menuntut generalisasi populasi luas maupun kelas kontrol yang dirugikan secara etis.",
            cat: "Pedagogik - Refleksi Profesi Guru (PTK)"
        },
        {
            type: "BINARY",
            q: "Dalam membangun budaya <strong>Disiplin Positif</strong> di kelas I SD, guru menghadapi kebiasaan siswa yang sering berebut berbicara bersamaan saat diskusi pagi sehingga suasana kelas menjadi bising dan tidak saling mendengar. Cara penetapan prosedur komunikasi yang selaras dengan pendekatan <strong>Disiplin Positif</strong> adalah...",
            ans: "Menggunakan benda simbol giliran bicara (talking piece, seperti boneka tangan kecil) yang disepakati bersama kelas bahwa hanya pemegang benda tersebut yang berbicara sementara teman lainnya menyimak dengan penuh hormat.",
            opts: cleanAndValidateOptions([
                { text: "Menggunakan benda simbol giliran bicara (talking piece, seperti boneka tangan kecil) yang disepakati bersama kelas bahwa hanya pemegang benda tersebut yang berbicara sementara teman lainnya menyimak dengan penuh hormat.", score: 1 },
                { text: "Menempelkan plester kertas pada mulut siswa yang kedapatan menyela pembicaraan temannya.", score: 0 },
                { text: "Menuliskan nama siswa yang berisik di papan tulis dengan tanda silang merah besar setiap hari.", score: 0 },
                { text: "Membatalkan seluruh kegiatan bercerita pagi selama satu bulan penuh sebagai hukuman kolektif.", score: 0 },
                { text: "Berteriak lebih keras mengalahkan suara siswa hingga seluruh anak terdiam karena ketakutan.", score: 0 }
            ]),
            exp: "Penggunaan <strong>talking piece</strong> adalah praktik restoratif dalam <strong>Disiplin Positif</strong> yang konkret dan sesuai perkembangan anak usia kelas awal SD, melatih pengendalian impuls, empati mendengarkan, dan rasa hormat timbal balik secara bermartabat.",
            cat: "Pedagogik - Pengelolaan Kelas (Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka <strong>Asesmen Formatif</strong> di kelas V SD, guru menerapkan teknik <em>Exit Ticket</em> (tiket keluar) berupa dua pertanyaan singkat di kartu kecil pada 5 menit terakhir pelajaran sebelum siswa pulang. Fungsi utama data yang terkumpul dari <em>Exit Ticket</em> tersebut bagi guru adalah...",
            ans: "Sebagai bahan diagnostik cepat untuk mengecek tingkat pemahaman hari ini dan menyesuaikan rencana kegiatan pembuka serta pengelompokan belajar pada pertemuan berikutnya.",
            opts: cleanAndValidateOptions([
                { text: "Sebagai bahan diagnostik cepat untuk mengecek tingkat pemahaman hari ini dan menyesuaikan rencana kegiatan pembuka serta pengelompokan belajar pada pertemuan berikutnya.", score: 1 },
                { text: "Sebagai syarat administratif untuk mengizinkan atau menahan siswa pulang ke rumah.", score: 0 },
                { text: "Sebagai komponen nilai utama yang menentukan kelulusan siswa pada akhir tahun ajaran.", score: 0 },
                { text: "Sebagai bukti laporan keuangan penggunaan dana BOS untuk pembelian kertas kartu.", score: 0 },
                { text: "Sebagai alat seleksi siswa yang berhak mendapatkan piala siswa teladan mingguan.", score: 0 }
            ]),
            exp: "<strong>Exit Ticket</strong> adalah teknik klasik <strong>Asesmen Formatif</strong> (Black & Wiliam) yang memberikan umpan balik langsung bagi guru mengenai apa yang sudah dipahami dan miskonsepsi apa yang masih tersisa, sehingga pembelajaran esok hari dapat langsung diadaptasi secara responsif.",
            cat: "Pedagogik - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "Seorang guru kelas VI SD menyusun kisi-kisi asesmen sumatif akhir jenjang untuk mata pelajaran Pendidikan Pancasila. Agar <strong>reliabilitas antar-penilai (inter-rater reliability)</strong> pada soal uraian terbuka tetap tinggi ketika dikoreksi oleh dua guru kelas VI yang berbeda, langkah teknis yang paling krusial dilakukan adalah...",
            ans: "Menyusun pedoman penskoran analitik (rubrik) yang eksplisit dengan kriteria skor yang jelas, serta melakukan kalibrasi (penyamaaan persepsi) menggunakan beberapa sampel jawaban siswa sebelum mengoreksi keseluruhan berkas.",
            opts: cleanAndValidateOptions([
                { text: "Menyusun pedoman penskoran analitik (rubrik) yang eksplisit dengan kriteria skor yang jelas, serta melakukan kalibrasi (penyamaaan persepsi) menggunakan beberapa sampel jawaban siswa sebelum mengoreksi keseluruhan berkas.", score: 1 },
                { text: "Meminta kedua guru mengoreksi seluruh lembar jawaban secara terpisah tanpa pedoman skor berdasarkan intuisi masing-masing.", score: 0 },
                { text: "Mengurutkan lembar jawaban berdasarkan nama siswa yang paling dikenal aktif di kelas sebelum memberi nilai.", score: 0 },
                { text: "Memberikan skor penuh kepada setiap jawaban yang tulisannya panjang minimal satu halaman penuh tanpa membaca isinya.", score: 0 },
                { text: "Menghapus seluruh soal uraian dan menggantinya dengan soal tebak benar-salah 10 butir.", score: 0 }
            ]),
            exp: "<strong>Inter-rater reliability</strong> mengukur konsistensi pemberian skor oleh dua atau lebih penilai berbeda. Pedoman penskoran rinci (<em>scoring rubric</em>) dan sesi <em>moderation/calibration</em> meminimalkan <em>halo effect</em> dan subjektivitas penilai.",
            cat: "Pedagogik - Evaluasi (Validitas & Reliabilitas)"
        },
        {
            type: "BINARY",
            q: "Dalam teori manajemen kelas <strong>Jacob Kounin</strong>, perilaku mengajar berupa <strong>Overdwelling</strong> (bertele-tele menjelaskan suatu prosedur atau menegur perilaku terlalu lama) dan <strong>Fragmentation</strong> (memecah kegiatan menjadi langkah-langkah kecil yang tidak perlu seperti menyuruh siswa mengeluarkan buku satu per satu per baris bangku) berdampak negatif terhadap kelas karena...",
            ans: "Menimbulkan kejenuhan, memperlambat laju pembelajaran (slowdown), dan membuka peluang munculnya perilaku menyimpang akibat siswa terlalu lama menunggu tanpa aktivitas bermakna.",
            opts: cleanAndValidateOptions([
                { text: "Menimbulkan kejenuhan, memperlambat laju pembelajaran (slowdown), dan membuka peluang munculnya perilaku menyimpang akibat siswa terlalu lama menunggu tanpa aktivitas bermakna.", score: 1 },
                { text: "Meningkatkan kecepatan berpikir kritis siswa secara eksponensial melalui pengulangan instruksi.", score: 0 },
                { text: "Menciptakan efisiensi waktu belajar sehingga materi satu semester dapat selesai dalam dua minggu.", score: 0 },
                { text: "Memperkuat kemandirian belajar siswa dalam mengatur tempo kerjanya sendiri.", score: 0 },
                { text: "Menumbuhkan empati sosial antarsiswa saat saling menunggu giliran menyiapkan alat tulis.", score: 0 }
            ]),
            exp: "Kounin mengidentifikasi <strong>Overdwelling</strong> dan <strong>Fragmentation</strong> sebagai dua penghambat utama <strong>Smoothness & Momentum</strong>. Instruksi yang berlarut-larut atau dipecah secara tidak efisien memicu <em>satiation</em> (kejenuhan) dan gangguan ketertiban kelas.",
            cat: "Pedagogik - Pengelolaan Kelas (Kounin)"
        },
        {
            type: "BINARY",
            q: "Dalam proses <strong>Pengembangan Keprofesian Berkelanjutan (PKB)</strong> dan refleksi diri guru SD, partisipasi aktif dalam komunitas belajar (<strong>KomBel / KKG</strong>) melalui kegiatan <strong>Lesson Study</strong> (<em>Plan – Do – See</em>) memberikan manfaat utama bagi peningkatan mutu pembelajaran berupa...",
            ans: "Terbangunnya budaya kolaboratif untuk merancang pembelajaran secara bersama, mengamati secara objektif respons dan proses belajar siswa di kelas nyata, serta merefleksikan perbaikan pedagogik berbasis bukti tanpa menghakimi guru model.",
            opts: cleanAndValidateOptions([
                { text: "Terbangunnya budaya kolaboratif untuk merancang pembelajaran secara bersama, mengamati secara objektif respons dan proses belajar siswa di kelas nyata, serta merefleksikan perbaikan pedagogik berbasis bukti tanpa menghakimi guru model.", score: 1 },
                { text: "Mencari-cari kesalahan pribadi guru yang tampil mengajar untuk dilaporkan dalam penilaian kinerja tahunan.", score: 0 },
                { text: "Menggantikan kewajiban mengajar di sekolah masing-masing dengan kegiatan rapat rutin di luar sekolah.", score: 0 },
                { text: "Menyeragamkan satu metode mengajar tunggal yang kaku untuk diterapkan pada seluruh mata pelajaran.", score: 0 },
                { text: "Mengumpulkan sertifikat kehadiran seminar daring sebanyak-banyaknya tanpa menerapkan perubahan di kelas.", score: 0 }
            ]),
            exp: "Esensi <strong>Lesson Study</strong> (<em>Jugyou Kenkyuu</em>) adalah pembelajaran kolegial yang berfokus pada <strong>bagaimana siswa belajar</strong> (<em>student learning</em>), bukan mengadili guru model. Siklus <em>Plan–Do–See</em> menjadikan kelas sebagai laboratorium refleksi profesional.",
            cat: "Pedagogik - Refleksi Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Dalam melakukan <strong>analisis kuantitatif butir soal</strong> secara menyeluruh (menggabungkan aspek tingkat kesukaran \\( P \\), daya pembeda \\( D \\), dan efektivitas pengecoh), seorang guru kelas V SD menemukan data berikut untuk <strong>Butir Soal Nomor 19</strong>:<br>• Indeks Kesukaran \\( P = 0,52 \\)<br>• Indeks Daya Pembeda \\( D = -0,25 \\)<br>• Kelompok bawah jauh lebih banyak memilih kunci jawaban dibandingkan kelompok atas.<br>Keputusan evaluasi yang paling tepat terhadap Butir Soal Nomor 19 tersebut adalah...",
            ans: "Butir soal wajib ditolak/dibuang atau diperiksa ulang kunci jawabannya secara menyeluruh karena memiliki daya pembeda negatif (\\( D < 0 \\)) yang mengindikasikan kemungkinan kunci jawaban salah atau redaksi soal ambigu bagi siswa pandai.",
            opts: cleanAndValidateOptions([
                { text: "Butir soal wajib ditolak/dibuang atau diperiksa ulang kunci jawabannya secara menyeluruh karena memiliki daya pembeda negatif (\\( D < 0 \\)) yang mengindikasikan kemungkinan kunci jawaban salah atau redaksi soal ambigu bagi siswa pandai.", score: 1 },
                { text: "Butir soal langsung disimpan ke dalam bank soal unggulan karena indeks kesukarannya ideal (\\( P = 0,52 \\)).", score: 0 },
                { text: "Butir soal digunakan untuk seleksi olimpiade karena hanya siswa kelompok bawah yang mampu menjawabnya.", score: 0 },
                { text: "Skor siswa kelompok atas dikurangi agar nilai daya pembedanya berubah menjadi positif.", score: 0 },
                { text: "Butir soal tidak perlu diperbaiki karena daya pembeda negatif merupakan hal wajar pada tes SD.", score: 0 }
            ]),
            exp: "Meskipun indeks kesukarannya sedang (\\( P = 0,52 \\)), nilai <strong>daya pembeda negatif (\\( D = -0,25 \\))</strong> berarti siswa berkemampuan rendah lebih banyak menjawab benar daripada siswa berkemampuan tinggi. Hal ini biasanya disebabkan oleh kesalahan kunci jawaban atau soal jebakan yang ambigu, sehingga butir tersebut harus ditolak/direvisi total.",
            cat: "Pedagogik - Analisis Butir Soal"
        },
        {
            type: "BINARY",
            q: "Dalam penerapan <strong>Disiplin Positif</strong>, guru perlu berhati-hati dalam memberikan pujian (<em>praise</em>) kepada peserta didik SD. Menurut Alfie Kohn dan Jane Nelsen, pujian evaluatif yang berlebihan seperti <em>'Kamu anak paling pintar dan terbaik di kelas ini!'</em> dapat menimbulkan dampak samping psikologis berupa ketergantungan pada validasi eksternal. Bentuk <strong>dorongan (encouragement)</strong> yang lebih sehat dalam Disiplin Positif adalah...",
            ans: "Mendeskripsikan usaha konkret dan dampak positif tindakan siswa secara spesifik, misalnya: 'Ibu melihat kamu menyusun langkah penyelesaian soal ini dengan sangat teliti dan mau membantu menjelaskan kepada teman kelompokmu.'",
            opts: cleanAndValidateOptions([
                { text: "Mendeskripsikan usaha konkret dan dampak positif tindakan siswa secara spesifik, misalnya: 'Ibu melihat kamu menyusun langkah penyelesaian soal ini dengan sangat teliti dan mau membantu menjelaskan kepada teman kelompokmu.'", score: 1 },
                { text: "Memberikan stiker bintang emas di dahi siswa setiap kali ia duduk diam tanpa bertanya selama pelajaran.", score: 0 },
                { text: "Memuji satu siswa secara berlebihan sambil membandingkannya dengan teman-temannya yang belum selesai.", score: 0 },
                { text: "Tidak pernah memberikan apresiasi maupun pengakuan apa pun atas usaha siswa agar mereka tidak sombong.", score: 0 },
                { text: "Menjanjikan pembebasan tugas rumah apabila siswa mau menuruti semua perintah guru.", score: 0 }
            ]),
            exp: "Dalam <strong>Disiplin Positif</strong>, <strong>Encouragement (dorongan)</strong> berfokus pada proses, usaha, dan kontribusi sosial anak (<em>'Aku melihat usahamu...'</em>), sehingga menumbuhkan evaluasi diri internal dan rasa percaya diri tanpa menciptakan hierarki 'anak pintar vs anak bodoh'.",
            cat: "Pedagogik - Pengelolaan Kelas (Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "Perhatikan keterkaitan antara <strong>Validitas Konstruk (Construct Validity)</strong> dan penyusunan instrumen asesmen di SD berikut: seorang guru kelas IV SD ingin mengukur kompetensi <strong>berpikir kritis dalam literasi sains</strong> (kemampuan mengevaluasi bukti dan menarik kesimpulan dari data percobaan pertumbuhan tanaman). Namun, seluruh 25 butir soal yang dibuat guru hanya meminta siswa menyebutkan kembali definisi fotosintesis, klorofil, dan stomata dari buku paket. Masalah utama instrumen penilaian tersebut adalah...",
            ans: "Rendahnya validitas konstruk dan ketidakselarasan dengan tujuan asesmen karena soal hanya mengukur ingatan faktual (C1), bukan proses kognitif berpikir kritis yang hendak diukur.",
            opts: cleanAndValidateOptions([
                { text: "Rendahnya validitas konstruk dan ketidakselarasan dengan tujuan asesmen karena soal hanya mengukur ingatan faktual (C1), bukan proses kognitif berpikir kritis yang hendak diukur.", score: 1 },
                { text: "Terlalu tingginya tingkat reliabilitas soal sehingga siswa mudah menebak kunci jawaban.", score: 0 },
                { text: "Jumlah soal sebanyak 25 butir tidak dapat diolah menggunakan skala penilaian 0 hingga 100.", score: 0 },
                { text: "Materi pertumbuhan tanaman tidak termasuk dalam capaian pembelajaran IPAS sekolah dasar.", score: 0 },
                { text: "Instrumen soal uraian tidak pernah boleh digunakan untuk mengukur keterampilan proses sains.", score: 0 }
            ]),
            exp: "<strong>Validitas Konstruk (Construct Validity)</strong> berkaitan dengan sejauh mana instrumen tes benar-benar mengukur konstruk teoretis atau kemampuan kognitif yang dimaksud (misalnya penalaran/berpikir kritis, bukan sekadar hafalan terminologi).",
            cat: "Pedagogik - Evaluasi (Validitas & Reliabilitas)"
        },
        {
            type: "BINARY",
            q: "Dalam sebuah <strong>Penelitian Tindakan Kelas (PTK)</strong> di kelas III SD, guru ingin meningkatkan keterampilan menulis permulaan yang rapi dan terbaca melalui penerapan media buku bergaris tiga berbantuan kartu huruf bertekstur. Pada saat merumuskan <strong>hipotesis tindakan</strong>, rumusan manakah yang paling tepat dan sesuai kaidah metodologi PTK?",
            ans: "Jika pembelajaran menulis permulaan menerapkan media buku bergaris tiga berbantuan kartu huruf bertekstur secara bertahap, maka keterampilan menulis rapi dan terbaca siswa kelas III SD akan meningkat.",
            opts: cleanAndValidateOptions([
                { text: "Jika pembelajaran menulis permulaan menerapkan media buku bergaris tiga berbantuan kartu huruf bertekstur secara bertahap, maka keterampilan menulis rapi dan terbaca siswa kelas III SD akan meningkat.", score: 1 },
                { text: "Terdapat hubungan korelasional yang signifikan antara tinggi badan orang tua dengan kerapian tulisan siswa kelas III SD.", score: 0 },
                { text: "Media buku bergaris tiga terbukti secara mutlak lebih unggul daripada seluruh media pembelajaran di dunia.", score: 0 },
                { text: "Siswa kelas III SD yang tulisannya kurang rapi disebabkan oleh kurangnya jam pelajaran olahraga di sekolah.", score: 0 },
                { text: "Tidak ada perbedaan hasil belajar menulis antara siswa laki-laki dan siswa perempuan di seluruh kabupaten.", score: 0 }
            ]),
            exp: "<strong>Hipotesis tindakan</strong> dalam PTK berbentuk pernyataan kondisional prediktif ('Jika dilakukan tindakan X..., maka akan terjadi peningkatan pada aspek Y...'), yang menjadi arah pengujian dalam siklus perencanaan, pelaksanaan, pengamatan, dan refleksi.",
            cat: "Pedagogik - Refleksi Profesi Guru (PTK)"
        },
        {
            type: "BINARY",
            q: "Sebagai penutup evaluasi pembelajaran yang komprehensif di sekolah dasar, bagaimana seharusnya guru mengintegrasikan <strong>Pengelolaan Kelas (Disiplin Positif & Kounin)</strong>, <strong>Asesmen Berkualitas (Valid & Reliabel)</strong>, serta <strong>Refleksi Profesi Berkelanjutan (PTK & Lesson Study)</strong> dalam ekosistem sekolah?",
            ans: "Menciptakan iklim kelas yang aman dan terkelola lancar sebagai fondasi belajar, menggunakan asesmen yang adil dan sahih untuk memandu keputusan pedagogis, serta menjadikan data hasil belajar sebagai bahan refleksi kolaboratif untuk terus menyempurnakan praktik mengajar.",
            opts: cleanAndValidateOptions([
                { text: "Menciptakan iklim kelas yang aman dan terkelola lancar sebagai fondasi belajar, menggunakan asesmen yang adil dan sahih untuk memandu keputusan pedagogis, serta menjadikan data hasil belajar sebagai bahan refleksi kolaboratif untuk terus menyempurnakan praktik mengajar.", score: 1 },
                { text: "Memfokuskan seluruh energi guru hanya pada penegakan tata tertib ketat dan penghukuman agar nilai ujian sumatif meningkat drastis.", score: 0 },
                { text: "Menggunakan hasil asesmen yang belum teruji validitasnya sebagai alat seleksi dan pelabelan kemampuan permanen peserta didik.", score: 0 },
                { text: "Melaksanakan penelitian tindakan kelas hanya ketika menjelang pengajuan kenaikan pangkat tanpa berdampak pada pembelajaran harian.", score: 0 },
                { text: "Mempertahankan metode mengajar rutin bertahun-tahun tanpa evaluasi karena dianggap sudah paling sesuai dengan kebiasaan guru.", score: 0 }
            ]),
            exp: "Profesionalisme guru SD yang utuh memadukan manajemen kelas yang memanusiakan (<strong>Disiplin Positif</strong> & kelancaran aliran belajar <strong>Kounin</strong>), asesmen berbasis bukti yang sahih dan ajeg (<strong>validitas & reliabilitas</strong>), serta sikap pembelajar sepanjang hayat melalui <strong>refleksi dan PTK</strong>.",
            cat: "Pedagogik - Integrasi Pengelolaan Kelas, Asesmen & Refleksi"
        },
        {
            type: "BINARY",
            q: "Dalam perspektif manajemen kelas <strong>Jacob Kounin</strong>, ketika guru mengakhiri diskusi kelompok lalu memberikan transisi berupa tepuk pola ritmis yang diikuti seluruh siswa sebelum membagikan lembar refleksi individu, praktik tersebut bertujuan utama mencegah gangguan perilaku pada fase kritis yang disebut...",
            ans: "Transisi antar-aktivitas (activity transitions), yaitu momen perpindahan kegiatan di mana kekacauan paling sering muncul apabila tidak dipandu dengan sinyal dan struktur yang jelas.",
            opts: cleanAndValidateOptions([
                { text: "Transisi antar-aktivitas (activity transitions), yaitu momen perpindahan kegiatan di mana kekacauan paling sering muncul apabila tidak dipandu dengan sinyal dan struktur yang jelas.", score: 1 },
                { text: "Satiation (kejenuhan ekstrem akibat mengulang-ulang latihan yang sama selama berjam-jam).", score: 0 },
                { text: "Evaluasi sumatif akhir semester untuk pemeringkatan prestasi akademik siswa.", score: 0 },
                { text: "Penanganan krisis perundungan berat di luar jam pelajaran sekolah.", score: 0 },
                { text: "Penilaian validitas prediktif instrumen tes kesiapan masuk sekolah menengah.", score: 0 }
            ]),
            exp: "Penelitian Kounin menunjukkan bahwa sebagian besar perilaku mengganggu di kelas SD terjadi pada <strong>masa transisi antar-kegiatan</strong>. Penggunaan sinyal transisi yang konsisten dan rutinitas terstruktur menjaga <strong>smoothness</strong> dan mencegah kekosongan aktivitas.",
            cat: "Pedagogik - Pengelolaan Kelas (Kounin)"
        },
        {
            type: "BINARY",
            q: "Dalam penyusunan <strong>Portofolio Belajar</strong> sebagai salah satu teknik asesmen autentik di kelas V SD, prinsip utama yang membedakan portofolio bermakna dari sekadar map kumpulan lembar kerja siswa adalah...",
            ans: "Adanya proses seleksi artefak karya terbaik maupun karya yang menunjukkan perkembangan dari waktu ke waktu disertai catatan refleksi diri siswa mengenai proses belajar dan kemajuan yang dicapainya.",
            opts: cleanAndValidateOptions([
                { text: "Adanya proses seleksi artefak karya terbaik maupun karya yang menunjukkan perkembangan dari waktu ke waktu disertai catatan refleksi diri siswa mengenai proses belajar dan kemajuan yang dicapainya.", score: 1 },
                { text: "Ketebalan map plastik dan keindahan hiasan sampul depan yang dibuatkan oleh orang tua di rumah.", score: 0 },
                { text: "Penyimpanan seluruh kertas coretan ujian harian tanpa pernah ditinjau kembali oleh guru maupun siswa.", score: 0 },
                { text: "Penyeragaman satu jenis tugas fotokopi yang sama persis di dalam map seluruh siswa.", score: 0 },
                { text: "Penghitungan jumlah lembar kertas di dalam map sebagai satu-satunya penentu nilai rapor.", score: 0 }
            ]),
            exp: "<strong>Asesmen Portofolio</strong> (<em>collect, select, reflect</em>) menekankan rekaman pertumbuhan longitudinal peserta didik dan keterlibatan metakognitif siswa melalui refleksi atas karya-karya yang dipilihnya.",
            cat: "Pedagogik - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "Seorang guru kelas IV SD ingin menumbuhkan tanggung jawab kolektif di dalam kelas melalui pendekatan <strong>Disiplin Positif</strong> saat mendapati lantai kelas kotor setelah kegiatan membuat kolase kertas. Kalimat ajakan guru yang paling mencerminkan komunikasi asertif dan pemberdayaan adalah...",
            ans: "'Waktu kegiatan kolase tinggal 3 menit lagi. Mari kita lihat sekeliling meja masing-masing, bagian mana yang masih perlu dirapikan agar kelas kita kembali nyaman untuk pelajaran berikutnya?'",
            opts: cleanAndValidateOptions([
                { text: "'Waktu kegiatan kolase tinggal 3 menit lagi. Mari kita lihat sekeliling meja masing-masing, bagian mana yang masih perlu dirapikan agar kelas kita kembali nyaman untuk pelajaran berikutnya?'", score: 1 },
                { text: "'Kelas ini selalu saja berantakan seperti kapal pecah! Siapa yang membuang potongan kertas di bawah kursi itu, cepat mengaku sekarang!'", score: 0 },
                { text: "'Karena kalian malas membersihkan sampah kertas, hari ini tidak ada yang boleh pulang tepat waktu!'", score: 0 },
                { text: "'Lihat kelompok 1, mereka sangat rajin dan bersih, tidak seperti kelompok 3 yang selalu jorok.'", score: 0 },
                { text: "'Sudah biar saja sampahnya berserakan, nanti biar petugas kebersihan sekolah yang menyapu semuanya.'", score: 0 }
            ]),
            exp: "Komunikasi <strong>Disiplin Positif</strong> menghindari menyalahkan, melabeli, atau mengancam; sebaliknya menggunakan pertanyaan kuriositas (<em>curiosity questions</em>) dan pengingat waktu yang mengajak siswa berpikir dan mengambil inisiatif bertanggung jawab atas lingkungan bersama.",
            cat: "Pedagogik - Pengelolaan Kelas (Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "Dalam mengevaluasi kualitas tes hasil belajar menggunakan pendekatan <strong>Penilaian Acuan Patokan (PAP / Criterion-Referenced Evaluation)</strong> dibandingkan <strong>Penilaian Acuan Norma (PAN / Norm-Referenced Evaluation)</strong>, keputusan penentuan ketuntasan belajar siswa SD pada kurikulum berbasis kompetensi seharusnya didasarkan pada...",
            ans: "Penilaian Acuan Patokan (PAP), yaitu membandingkan capaian kinerja setiap peserta didik terhadap kriteria ketercapaian tujuan pembelajaran (KKTP) yang telah ditetapkan, bukan membandingkan siswa satu dengan siswa lainnya.",
            opts: cleanAndValidateOptions([
                { text: "Penilaian Acuan Patokan (PAP), yaitu membandingkan capaian kinerja setiap peserta didik terhadap kriteria ketercapaian tujuan pembelajaran (KKTP) yang telah ditetapkan, bukan membandingkan siswa satu dengan siswa lainnya.", score: 1 },
                { text: "Penilaian Acuan Norma (PAN) dengan kuota ketat bahwa maksimal hanya 20% siswa dalam satu kelas yang boleh dinyatakan tuntas.", score: 0 },
                { text: "Perbandingan skor siswa dengan rata-rata nilai kelas tahun sebelumnya sehingga jika rata-rata kelas rendah, standar kompetensi diturunkan.", score: 0 },
                { text: "Pemberian peringkat nomor 1 sampai 30 di papan pengumuman sekolah sebagai dasar penentuan bantuan pendidikan.", score: 0 },
                { text: "Penentuan kelulusan berdasarkan kurva normal baku yang mewajibkan adanya siswa yang tidak naik kelas.", score: 0 }
            ]),
            exp: "Dalam pendidikan dasar berbasis kompetensi, <strong>Penilaian Acuan Patokan (PAP)</strong> menjamin keadilan dan standar kualitas: setiap anak berpeluang mencapai ketuntasan penuh apabila mampu memenuhi kriteria tujuan pembelajaran yang ditetapkan, tanpa dibatasi kuota kurva normal (PAN).",
            cat: "Pedagogik - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "Perhatikan sistematika laporan <strong>Penelitian Tindakan Kelas (PTK)</strong> yang disusun oleh guru SD setelah menyelesaikan Siklus I dan Siklus II. Pada bagian <strong>Bab IV (Hasil Penelitian dan Pembahasan)</strong>, kualitas ilmiah pembahasan guru tampak paling kuat apabila...",
            ans: "Memaparkan data kuantitatif dan kualitatif tiap siklus secara objektif, membandingkan capaian antar-siklus dengan indikator keberhasilan, menganalisis faktor penyebab keberhasilan maupun kendala tindakan, serta mendialogkannya dengan teori belajar yang relevan.",
            opts: cleanAndValidateOptions([
                { text: "Memaparkan data kuantitatif dan kualitatif tiap siklus secara objektif, membandingkan capaian antar-siklus dengan indikator keberhasilan, menganalisis faktor penyebab keberhasilan maupun kendala tindakan, serta mendialogkannya dengan teori belajar yang relevan.", score: 1 },
                { text: "Hanya menampilkan foto-foto dokumentasi kegiatan mengajar tanpa disertai analisis data observasi maupun hasil evaluasi siswa.", score: 0 },
                { text: "Menyalin ulang seluruh isi Bab II (Kajian Pustaka) secara utuh ke dalam bagian pembahasan hasil penelitian.", score: 0 },
                { text: "Menyembunyikan data siswa yang nilainya menurun pada Siklus I agar grafik peningkatan terlihat mulus sempurna.", score: 0 },
                { text: "Menyimpulkan bahwa metode yang digunakan pasti berhasil di seluruh Indonesia hanya berdasarkan satu kali pertemuan.", score: 0 }
            ]),
            exp: "Pembahasan dalam laporan <strong>PTK</strong> yang bermutu mengintegrasikan bukti empiris lapangan (data proses dan hasil antar-siklus), refleksi kritis atas dinamika kelas (mengapa tindakan berhasil atau terkendala), serta konfirmasi/dialog dengan kerangka teoretis di kajian pustaka.",
            cat: "Pedagogik - Refleksi Profesi Guru (PTK)"
        },
        {
            type: "BINARY",
            q: "Dalam teori <strong>Disiplin Positif</strong>, ketika terjadi pelanggaran kesepakatan kelas yang berulang oleh seorang siswa kelas V SD (misalnya sering terlambat mengumpulkan tugas proyek), pendekatan <strong>Pemecahan Masalah Bersama (Collaborative Problem Solving)</strong> dilakukan guru melalui langkah...",
            ans: "Mengajak siswa berdialog empat mata secara tenang untuk mendengarkan hambatan yang dialaminya, menyampaikan kepedulian guru secara jujur, lalu bersama-sama merumuskan rencana solusi konkret beserta jadwal pemantauan kemajuannya.",
            opts: cleanAndValidateOptions([
                { text: "Mengajak siswa berdialog empat mata secara tenang untuk mendengarkan hambatan yang dialaminya, menyampaikan kepedulian guru secara jujur, lalu bersama-sama merumuskan rencana solusi konkret beserta jadwal pemantauan kemajuannya.", score: 1 },
                { text: "Memarahi siswa di hadapan orang tuanya saat jam penjemputan di gerbang sekolah.", score: 0 },
                { text: "Memberikan nilai nol secara langsung tanpa memberi kesempatan perbaikan maupun mencari tahu penyebab keterlambatan.", score: 0 },
                { text: "Menyuruh siswa berdiri di sudut kelas sambil memegang papan bertuliskan 'Saya Anak Pemalas'.", score: 0 },
                { text: "Memindahkan tempat duduk siswa ke barisan paling belakang dan mengabaikannya selama sisa semester.", score: 0 }
            ]),
            exp: "<strong>Collaborative Problem Solving</strong> (Ross Greene & Jane Nelsen) memandang perilaku bermasalah sebagai sinyal keterampilan yang belum terasah (<em>lagging skills</em>), bukan sekadar niat membangkang. Dialog empatik dan penyusunan solusi bersama melatih tanggung jawab dan kemandirian anak.",
            cat: "Pedagogik - Pengelolaan Kelas (Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "Dalam menentukan <strong>Kriteria Ketercapaian Tujuan Pembelajaran (KKTP)</strong> pada Kurikulum Merdeka di SD, pendidik diberikan keleluasaan memilih beberapa pendekatan (deskripsi kriteria, rubrik, atau interval nilai). Apabila guru menggunakan <strong>pendekatan interval nilai</strong> untuk suatu tujuan pembelajaran dan menetapkan interval:<br>• \\( 0 - 40\\% \\): Belum mencapai, remedial di seluruh bagian<br>• \\( 41 - 65\\% \\): Belum mencapai ketuntasan, remedial di bagian yang diperlukan<br>• \\( 66 - 85\\% \\): Sudah mencapai ketuntasan, tidak perlu remedial<br>• \\( 86 - 100\\% \\): Sudah mencapai ketuntasan, perlu pengayaan atau tantangan lebih<br>Keunggulan pedagogis pendekatan interval nilai ini dibandingkan satu angka KKM tunggal (misalnya angka kaku 75) adalah...",
            ans: "Memberikan gambaran gradasi penguasaan kompetensi yang lebih bermakna sehingga guru dapat menentukan tindak lanjut diferensiasi (remedial total, remedial parsial, atau pengayaan) secara tepat sasaran, bukan sekadar label 'tuntas' atau 'tidak tuntas'.",
            opts: cleanAndValidateOptions([
                { text: "Memberikan gambaran gradasi penguasaan kompetensi yang lebih bermakna sehingga guru dapat menentukan tindak lanjut diferensiasi (remedial total, remedial parsial, atau pengayaan) secara tepat sasaran, bukan sekadar label 'tuntas' atau 'tidak tuntas'.", score: 1 },
                { text: "Memudahkan guru meluluskan seluruh siswa secara otomatis tanpa perlu mengoreksi lembar jawaban ujian.", score: 0 },
                { text: "Menghilangkan kebutuhan menyusun tujuan pembelajaran maupun instrumen asesmen formatif.", score: 0 },
                { text: "Memastikan bahwa setiap mata pelajaran di seluruh sekolah wajib menggunakan angka batas minimal 75.", score: 0 },
                { text: "Membuat siswa yang mendapat nilai 85 tidak perlu lagi mengikuti kegiatan belajar di kelas.", score: 0 }
            ]),
            exp: "<strong>KKTP dengan interval nilai</strong> menggeser paradigma penilaian dari sekadar penghakiman biner 'lulus/gagal' (angka tunggal KKM) menjadi <strong>peta diagnostik tindak lanjut pembelajaran</strong> yang jelas bagi remedial terarah maupun pengayaan.",
            cat: "Pedagogik - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "Dalam kerangka <strong>Evaluasi Program Pembelajaran</strong> (seperti model <strong>CIPP: Context, Input, Process, Product</strong> oleh Stufflebeam), ketika tim guru SD mengevaluasi ketersediaan media pembelajaran konkret, kesiapan kompetensi guru, dan kesesuaian alokasi anggaran sebelum melaksanakan program penguatan literasi-numerasi sekolah, dimensi evaluasi yang sedang dilakukan adalah...",
            ans: "Evaluasi Input (Masukan), yaitu menilai sumber daya, strategi, sarana prasarana, dan rencana kerja yang disiapkan untuk mencapai tujuan program.",
            opts: cleanAndValidateOptions([
                { text: "Evaluasi Input (Masukan), yaitu menilai sumber daya, strategi, sarana prasarana, dan rencana kerja yang disiapkan untuk mencapai tujuan program.", score: 1 },
                { text: "Evaluasi Product (Produk/Hasil), yaitu mengukur dampak akhir kenaikan skor asesmen nasional setelah program selesai.", score: 0 },
                { text: "Evaluasi Process (Proses), yaitu memantau keterlaksanaan jadwal harian dan hambatan teknis selama program berlangsung.", score: 0 },
                { text: "Evaluasi Context (Konteks), yaitu mengidentifikasi kebutuhan awal dan permasalahan lingkungan sebelum merumuskan tujuan.", score: 0 },
                { text: "Evaluasi Sumatif Individu, yaitu menentukan nilai rapor akhir tahun setiap peserta didik.", score: 0 }
            ]),
            exp: "Dalam model evaluasi <strong>CIPP</strong> (Stufflebeam): <strong>Context</strong> (analisis kebutuhan/tujuan), <strong>Input</strong> (evaluasi kesiapan sumber daya, SDM, sarana, strategi, dan anggaran), <strong>Process</strong> (evaluasi implementasi kegiatan), dan <strong>Product</strong> (evaluasi hasil dan dampak program).",
            cat: "Pedagogik - Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "Dalam teori manajemen kelas <strong>Jacob Kounin</strong>, ketika guru mengakhiri pembahasan suatu konsep di tengah-tengah tanpa kesimpulan yang tuntas lalu tiba-tiba berpindah ke kegiatan lain (misalnya berkata: <em>'Baik, soal pecahan tadi nanti saja kita bahas lagi entah kapan, sekarang keluarkan buku gambar!'</em>), kesalahan manajemen alur pembelajaran ini disebut...",
            ans: "Dangle (menggantungkan topik/aktivitas tanpa penutupan yang tuntas sehingga menimbulkan kebingungan kognitif dan menurunkan rasa keteraturan siswa).",
            opts: cleanAndValidateOptions([
                { text: "Dangle (menggantungkan topik/aktivitas tanpa penutupan yang tuntas sehingga menimbulkan kebingungan kognitif dan menurunkan rasa keteraturan siswa).", score: 1 },
                { text: "Withitness (kepekaan tinggi terhadap situasi seluruh sudut ruang kelas secara serentak).", score: 0 },
                { text: "Group Alerting (teknik menarik perhatian seluruh anggota kelas sebelum mengajukan pertanyaan).", score: 0 },
                { text: "Ripple Effect (dampak berantai positif ketika koreksi perilaku pada satu siswa membuat siswa lain ikut tertib).", score: 0 },
                { text: "Accountability (meminta pertanggungjawaban keterlibatan seluruh siswa selama pelajaran berlangsung).", score: 0 }
            ]),
            exp: "<strong>Dangle</strong> terjadi ketika guru meninggalkan suatu topik atau instruksi menggantung di udara tanpa penyelesaian yang jelas untuk beralih ke hal lain. Jika guru kemudian kembali ke topik yang ditinggalkan tadi, hal itu berubah menjadi <strong>Flip-flop</strong>.",
            cat: "Pedagogik - Pengelolaan Kelas (Kounin)"
        },
        {
            type: "BINARY",
            q: "Sebagai guru SD yang berkomitmen pada <strong>praktik reflektif berbasis bukti (evidence-based reflective practice)</strong>, sumber data manakah yang paling komprehensif untuk mengevaluasi efektivitas pembelajaran selama satu semester dan merancang perbaikan pada semester berikutnya?",
            ans: "Triangulasi dari hasil analisis asesmen formatif dan sumatif siswa, catatan jurnal refleksi harian guru, umpan balik suara murid (student voice), serta catatan observasi rekan sejawat/kepala sekolah.",
            opts: cleanAndValidateOptions([
                { text: "Triangulasi dari hasil analisis asesmen formatif dan sumatif siswa, catatan jurnal refleksi harian guru, umpan balik suara murid (student voice), serta catatan observasi rekan sejawat/kepala sekolah.", score: 1 },
                { text: "Hanya mengandalkan perasaan puas pribadi guru karena seluruh bab di buku paket berhasil selesai diajarkan tepat waktu.", score: 0 },
                { text: "Hanya melihat nilai rata-rata ujian akhir tanpa memeriksa proses belajar maupun tingkat partisipasi siswa di kelas.", score: 0 },
                { text: "Mengikuti tren metode mengajar yang sedang viral di media sosial tanpa menyesuaikannya dengan karakteristik siswa di kelas.", score: 0 },
                { text: "Menyalahkan rendahnya motivasi belajar siswa dan kurangnya dukungan orang tua sebagai satu-satunya penyebab kegagalan.", score: 0 }
            ]),
            exp: "Kerangka refleksi kritis Stephen Brookfield (<strong>Four Lenses of Reflection</strong>) menekankan empat lensa refleksi guru profesional: (1) <em>Autobiographical lens</em> (jurnal diri), (2) <em>Students' eyes</em> (umpan balik & data belajar siswa), (3) <em>Colleagues' perceptions</em> (observasi sejawat), dan (4) <em>Theoretical literature</em>.",
            cat: "Pedagogik - Refleksi Profesi Guru"
        },
        {
            type: "BINARY",
            q: "Dalam penyusunan butir soal pilihan ganda yang berkualitas tinggi untuk siswa SD, kaidah penulisan pokok soal (<em>stem</em>) dan pilihan jawaban (<em>options</em>) yang wajib dipenuhi agar tidak memberikan petunjuk tidak sengaja (<em>test-wiseness clues</em>) adalah...",
            ans: "Panjang rumusan pilihan jawaban harus relatif sama dan homogen (sejenis), serta pokok soal dirumuskan secara jelas tanpa menggunakan kalimat negatif ganda.",
            opts: cleanAndValidateOptions([
                { text: "Panjang rumusan pilihan jawaban harus relatif sama dan homogen (sejenis), serta pokok soal dirumuskan secara jelas tanpa menggunakan kalimat negatif ganda.", score: 1 },
                { text: "Kunci jawaban dibuat jauh lebih panjang dan paling rinci dibandingkan keempat pengecohnya agar siswa mudah memilihnya.", score: 0 },
                { text: "Menggunakan kata 'selalu', 'tidak pernah', atau 'pasti' pada semua opsi pengecoh dan kata 'kadang-kadang' pada kunci jawaban.", score: 0 },
                { text: "Menempatkan kunci jawaban secara berpola tetap (misalnya A, B, C, D, A, B, C, D) agar memudahkan guru mengoreksi manual.", score: 0 },
                { text: "Menuliskan pilihan 'Semua jawaban di atas benar' dan 'Semua jawaban di atas salah' pada setiap nomor soal.", score: 0 }
            ]),
            exp: "Kaidah konstruksi tes (Haladyna & Downing) menegaskan bahwa pengecoh harus <strong>homogen</strong> dan memiliki panjang/struktur kalimat setara dengan kunci jawaban, menghindari kata petunjuk mutlak (<em>specific determiners</em>), serta menghindari kalimat negatif ganda yang mengaburkan pemahaman siswa SD.",
            cat: "Pedagogik - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "Perhatikan fenomena <strong>Ripple Effect (Efek Riak)</strong> yang ditemukan oleh <strong>Jacob Kounin</strong> dalam penelitian manajemen kelas SD berikut:<div style='margin: 12px 0; text-align: center;'><svg width='300' height='90' viewBox='0 0 300 90' xmlns='http://www.w3.org/2000/svg'><circle cx='65' cy='45' r='22' fill='#4F46E5'/><text x='65' y='43' fill='#FFFFFF' font-size='7' font-weight='bold' text-anchor='middle'>Koreksi</text><text x='65' y='52' fill='#FDE047' font-size='7' font-weight='bold' text-anchor='middle'>Jelas &amp; Tegas</text><path d='M 90 45 L 122 45' stroke='#334155' stroke-width='2'/><circle cx='155' cy='45' r='26' fill='none' stroke='#0284C7' stroke-width='1.5' stroke-dasharray='3,2'/><circle cx='155' cy='45' r='36' fill='none' stroke='#0284C7' stroke-width='1.2' stroke-dasharray='3,2'/><text x='155' y='43' fill='#0369A1' font-size='7.5' font-weight='bold' text-anchor='middle'>Ripple Effect</text><text x='155' y='53' fill='#334155' font-size='6.5' text-anchor='middle'>(Menular ke Kelas)</text><path d='M 194 45 L 222 45' stroke='#334155' stroke-width='2'/><rect x='225' y='24' width='68' height='42' rx='6' fill='#059669'/><text x='259' y='42' fill='#FFFFFF' font-size='7' font-weight='bold' text-anchor='middle'>Kelas Kembali</text><text x='259' y='53' fill='#FDE047' font-size='7' font-weight='bold' text-anchor='middle'>Fokus Belajar</text></svg></div>Berdasarkan temuan Kounin mengenai <strong>Ripple Effect</strong>, karakteristik teguran/koreksi guru terhadap satu siswa yang paling efektif menciptakan efek riak positif bagi siswa-siswa di sekitarnya adalah...",
            ans: "Koreksi yang jelas (menyebutkan perilaku spesifik yang diharapkan), tegas namun tenang (tidak kasar/emosional), serta difokuskan pada tugas belajar yang sedang dikerjakan.",
            opts: cleanAndValidateOptions([
                { text: "Koreksi yang jelas (menyebutkan perilaku spesifik yang diharapkan), tegas namun tenang (tidak kasar/emosional), serta difokuskan pada tugas belajar yang sedang dikerjakan.", score: 1 },
                { text: "Teguran yang disertai kemarahan meledak-ledak dan ancaman hukuman fisik agar seluruh siswa ketakutan.", score: 0 },
                { text: "Sindiran sarkastis yang merendahkan harga diri siswa sehingga memicu tawa atau ketegangan di kelas.", score: 0 },
                { text: "Teguran samar-samar tanpa kejelasan perilaku apa yang salah maupun tindakan perbaikan apa yang diharapkan.", score: 0 },
                { text: "Menghentikan seluruh pelajaran selama 15 menit untuk menceramahi satu siswa yang lupa membawa penggaris.", score: 0 }
            ]),
            exp: "Kounin menemukan bahwa ketika guru mengoreksi perilaku satu siswa dengan <strong>kejelasan (clarity)</strong> dan <strong>ketegasan tenang (firmness without roughness)</strong> yang berfokus pada tugas, siswa lain di sekitarnya ikut menyesuaikan perilaku mereka secara positif (<em>Ripple Effect</em>). Sebaliknya, kemarahan kasar (<em>roughness</em>) memicu kecemasan dan gangguan baru.",
            cat: "Pedagogik - Pengelolaan Kelas (Kounin)"
        },
        {
            type: "BINARY",
            q: "Dalam melakukan <strong>Refleksi Etis dan Pengembangan Profesionalisme</strong>, seorang guru SD menyadari bahwa ia sering secara tidak sadar memberikan waktu tunggu (<em>wait time</em>) lebih lama dan pertanyaan yang lebih menantang kepada siswa yang duduk di barisan depan dibandingkan siswa di barisan belakang. Langkah refleksi diri yang paling tepat untuk mengatasi bias pengajaran tersebut adalah...",
            ans: "Mengakui adanya bias tak sadar tersebut secara jujur, meminta rekan sejawat mengamati pola interaksi tanya jawab di kelas, serta menerapkan strategi pemerataan partisipasi (seperti stik nama acak dan rotasi posisi tempat duduk).",
            opts: cleanAndValidateOptions([
                { text: "Mengakui adanya bias tak sadar tersebut secara jujur, meminta rekan sejawat mengamati pola interaksi tanya jawab di kelas, serta menerapkan strategi pemerataan partisipasi (seperti stik nama acak dan rotasi posisi tempat duduk).", score: 1 },
                { text: "Membenarkan kebiasaan tersebut dengan alasan siswa yang duduk di belakang memang tidak memiliki minat belajar.", score: 0 },
                { text: "Melarang seluruh siswa di barisan depan menjawab pertanyaan selama satu bulan penuh.", score: 0 },
                { text: "Menghentikan seluruh sesi tanya jawab di kelas agar tidak terjadi ketidakadilan kesempatan berbicara.", score: 0 },
                { text: "Menyalahkan ukuran ruang kelas yang terlalu panjang sebagai penyebab utama ketimpangan interaksi.", score: 0 }
            ]),
            exp: "Kesadaran terhadap <strong>unconscious bias (bias tak sadar)</strong> dalam interaksi kelas merupakan ciri guru reflektif tingkat lanjut. Menggunakan bantuan rekan sejawat sebagai cermin objektif dan menerapkan teknik pemerataan kesempatan (<em>equity sticks</em>) mewujudkan keadilan pedagogis bagi seluruh peserta didik.",
            cat: "Pedagogik - Refleksi Profesi Guru"
        }
    ];

    soalPumumSDd.forEach((item) => {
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