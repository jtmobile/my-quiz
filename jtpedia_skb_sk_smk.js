function LoadSoalD(){
//teori belajar & perkembangan peserta didik (Piaget, Vygotsky, Bruner, Ausubel, Skinner, Bandura, Maslow, Erikson, Kohlberg, Kolb), perencanaan pembelajaran (Taksonomi Bloom revisi, ABCD, UbD, Constructive Alignment, Gagne)

    const soalPKhususA = [
        // =========================================================================
        // BAGIAN 1: TEORI BELAJAR & PERKEMBANGAN PESERTA DIDIK (SOAL 1 - 28)
        // =========================================================================
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEORI PIAGET):</strong><br>Pada mata pelajaran Dasar-Dasar Teknik Otomotif kelas X SMK, peserta didik diminta merumuskan hipotesis mengapa mesin bensin empat langkah mengalami penurunan kompresi hanya berdasarkan data gejala suara mesin dan pembacaan grafik tekanan silinder tanpa membongkar mesin secara langsung. Menurut teori perkembangan kognitif Jean Piaget, kemampuan berpikir hipotetis-deduktif dan penalaran abstrak yang dituntut pada kegiatan tersebut menunjukkan bahwa peserta didik usia 15–16 tahun sedang berada pada tahap...",
            ans: "Operasional Formal (Formal Operational Stage)",
            opts: cleanAndValidateOptions([
                { text: "Operasional Formal (Formal Operational Stage)", score: 1 },
                { text: "Operasional Konkret (Concrete Operational Stage)", score: 0 },
                { text: "Praoperasional (Preoperational Stage)", score: 0 },
                { text: "Sensorimotor (Sensory-Motor Stage)", score: 0 },
                { text: "Simbolik-Intuitif (Intuitive Thought Substage)", score: 0 }
            ]),
            exp: "Menurut <strong>Jean Piaget</strong>, anak usia 11 tahun ke atas (termasuk usia remaja SMK 15–18 tahun) memasuki tahap <strong>Operasional Formal</strong>, yang ditandai oleh kemampuan berpikir abstrak, penalaran hipotetis-deduktif, serta pemecahan masalah sistematis tanpa harus selalu memanipulasi benda fisik secara langsung.",
            cat: "Pedagogik - Teori Belajar & Perkembangan"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (ASIMILASI & AKOMODASI PIAGET):</strong><br>Siswa kelas XI Teknik Ketenagalistrikan telah memahami skema rangkaian seri-paralel pada arus searah (DC) di mana hambatan total dihitung secara aljabar biasa (\\( R_{\\text{total}} = R_1 + R_2 \\)). Ketika mempelajari rangkaian arus bolak-balik (AC) yang melibatkan induktor dan kapasitor, siswa mengalami kebingungan kognitif (<em>disequilibrium</em>) karena impedansi total harus dihitung secara vektor fasor (\\( Z = \\sqrt{R^2 + (X_L - X_C)^2} \\)). Proses restrukturisasi skema mental lama untuk membentuk pemahaman baru mengenai impedansi AC disebut...",
            ans: "Akomodasi (Accommodation)",
            opts: cleanAndValidateOptions([
                { text: "Akomodasi (Accommodation)", score: 1 },
                { text: "Asimilasi (Assimilation)", score: 0 },
                { text: "Konservasi (Conservation)", score: 0 },
                { text: "Egosentrisme (Egocentrism)", score: 0 },
                { text: "Habituasi (Habituation)", score: 0 }
            ]),
            exp: "Dalam teori Jean Piaget, <strong>Akomodasi</strong> terjadi ketika struktur kognitif (skema) yang sudah ada tidak cukup untuk menjelaskan fenomena baru sehingga peserta didik harus memodifikasi skema lama atau menciptakan skema baru guna mencapai keseimbangan kognitif (<em>equilibration</em>).",
            cat: "Pedagogik - Teori Belajar & Perkembangan"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (ZPD & SCAFFOLDING VYGOTSKY):</strong><br>Di bengkel Teknik Pengelasan SMK, seorang siswa kelas X mampu menyiapkan benda kerja dan menyalakan mesin las SMAW secara mandiri, namun belum mampu menjaga kestabilan busur listrik serta kecepatan ayunan elektroda untuk menghasilkan rigi-rigi las sambungan tumpul (<em>butt joint</em>) yang rata. Guru kemudian mempraktikkan gerakan tangan di samping siswa, memberikan panduan ritme ayunan secara lisan, lalu secara bertahap mengurangi bantuan hingga siswa mampu mengelas secara presisi sendiri. Penerapan konsep Lev Vygotsky yang tampak pada kasus ini adalah...",
            ans: "Pemberian scaffolding dalam Zone of Proximal Development (ZPD) melalui interaksi dengan More Knowledgeable Other (MKO)",
            opts: cleanAndValidateOptions([
                { text: "Pemberian scaffolding dalam Zone of Proximal Development (ZPD) melalui interaksi dengan More Knowledgeable Other (MKO)", score: 1 },
                { text: "Penerapan penguatan negatif (negative reinforcement) untuk menghilangkan perilaku salah pada pengelasan", score: 0 },
                { text: "Pembentukan refleks terkondisi klasik melalui asosiasi bunyi mesin las dengan gerakan tangan", score: 0 },
                { text: "Pematangan biologis fungsi motorik halus secara alami tanpa memerlukan intervensi lingkungan sosial", score: 0 },
                { text: "Penyajian advance organizer deduktif sebelum peserta didik memasuki ruang bengkel las", score: 0 }
            ]),
            exp: "<strong>Lev Vygotsky</strong> menjelaskan bahwa keterampilan yang belum dapat dikuasai secara mandiri namun dapat dicapai dengan bimbingan orang yang lebih ahli (<em>More Knowledgeable Other</em>) berada dalam <strong>Zone of Proximal Development (ZPD)</strong>, dan dukungan bertahap yang dikurangi seiring kemandirian siswa disebut <strong>scaffolding</strong>.",
            cat: "Pedagogik - Teori Belajar & Perkembangan"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (REPRESENTASI BELAJAR BRUNER):</strong><br>Perhatikan bagan tahapan representasi kognitif Jerome Bruner dalam pembelajaran Program Keahlian Desain Pemodelan dan Informasi Bangunan (DPIB) berikut:<div style='margin: 12px 0; text-align: center;'><svg width='350' height='95' viewBox='0 0 350 95' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='22' width='98' height='48' rx='8' fill='#1D4ED8'/><text x='59' y='42' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>1. Enaktif</text><text x='59' y='55' fill='#DBEAFE' font-size='8' text-anchor='middle'>Merakit Maket Fisik</text><path d='M 110 46 L 126 46' stroke='#334155' stroke-width='2'/><rect x='128' y='22' width='98' height='48' rx='8' fill='#047857'/><text x='177' y='42' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>2. Ikonik</text><text x='177' y='55' fill='#D1FAE5' font-size='8' text-anchor='middle'>Gambar Proyeksi 3D</text><path d='M 228 46 L 244 46' stroke='#334155' stroke-width='2'/><rect x='246' y='22' width='96' height='48' rx='8' fill='#B45309'/><text x='294' y='42' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>3. Simbolik</text><text x='294' y='55' fill='#FEF3C7' font-size='8' text-anchor='middle'>Rumus Momen Gaya</text></svg></div>Implikasi pedagogis utama dari urutan tahapan representasi Jerome Bruner tersebut bagi guru SMK adalah...",
            ans: "Pembelajaran konsep teknis baru sebaiknya diawali dengan manipulasi objek nyata (enaktif), dilanjutkan visualisasi diagram/gambar (ikonik), sebelum menuju abstraksi simbolik dan rumus matematis (simbolik)",
            opts: cleanAndValidateOptions([
                { text: "Pembelajaran konsep teknis baru sebaiknya diawali dengan manipulasi objek nyata (enaktif), dilanjutkan visualisasi diagram/gambar (ikonik), sebelum menuju abstraksi simbolik dan rumus matematis (simbolik)", score: 1 },
                { text: "Guru wajib memulai setiap pertemuan dengan menurunkan rumus diferensial abstrak sebelum menunjukkan benda kerja", score: 0 },
                { text: "Peserta didik SMK cukup diajarkan tahap enaktif saja tanpa perlu memahami gambar kerja maupun perhitungan matematis", score: 0 },
                { text: "Tahap ikonik dan simbolik hanya diperuntukkan bagi peserta didik yang berencana melanjutkan kuliah ke perguruan tinggi", score: 0 },
                { text: "Ketiga tahapan representasi tersebut bersifat kaku sehingga siswa kelas XII tidak boleh lagi menggunakan alat peraga konkret", score: 0 }
            ]),
            exp: "Menurut <strong>Jerome Bruner</strong>, pemahaman konseptual yang mendalam terbangun optimal apabila pembelajaran bergerak dari pengalaman manipulatif langsung (<strong>enaktif</strong>), gambaran visual/spasial (<strong>ikonik</strong>), menuju bahasa abstrak dan notasi matematis (<strong>simbolik</strong>).",
            cat: "Pedagogik - Teori Belajar & Perkembangan"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (DISCOVERY LEARNING BRUNER):</strong><br>Dalam mata pelajaran Agribisnis Pengolahan Hasil Pertanian, guru tidak langsung memberitahu konsentrasi larutan garam optimum untuk fermentasi sayuran. Sebaliknya, guru menyediakan beberapa sampel perlakuan kadar garam (\\( 1\\%,\\; 2,5\\%,\\; 5\\%,\\; 8\\% \\)), alat ukur pH, serta lembar pengamatan organoleptik agar peserta didik menyelidiki dan menemukan sendiri hubungan kadar garam terhadap pertumbuhan bakteri asam laktat. Pendekatan yang diterapkan guru tersebut mencerminkan prinsip teori Bruner, yaitu...",
            ans: "Discovery Learning (Pembelajaran Penemuan)",
            opts: cleanAndValidateOptions([
                { text: "Discovery Learning (Pembelajaran Penemuan)", score: 1 },
                { text: "Expository Reception Learning (Pembelajaran Resepsi Ekspositori)", score: 0 },
                { text: "Programmed Instruction (Pembelajaran Terprogram Linier)", score: 0 },
                { text: "Rote Memorization (Pembelajaran Hafalan Mekanis)", score: 0 },
                { text: "Vicarious Punishment (Hukuman Vikarius)", score: 0 }
            ]),
            exp: "<strong>Jerome Bruner</strong> menggagas <strong>Discovery Learning</strong> di mana peserta didik didorong aktif mengorganisasi data, mengeksplorasi variabel, dan menemukan prinsip/konsep keilmuan secara mandiri sehingga ingatan dan kemampuan transfer belajar bertahan lebih lama.",
            cat: "Pedagogik - Teori Belajar & Perkembangan"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (MEANINGFUL LEARNING & ADVANCE ORGANIZER AUSUBEL):</strong><br>Sebelum mengajarkan materi kompleks tentang konfigurasi <em>VLAN (Virtual Local Area Network)</em> dan <em>Inter-VLAN Routing</em> pada kelas XI Teknik Komputer dan Jaringan, guru terlebih dahulu menyajikan peta konsep hierarkis dan analogi pembagian departemen kerja dalam satu gedung perkantoran yang sudah dikenal siswa sebagai jembatan kognitif. Strategi yang diterapkan guru tersebut sesuai dengan teori belajar David Ausubel, yaitu penggunaan...",
            ans: "Advance Organizer untuk memfasilitasi Meaningful Learning (Belajar Bermakna)",
            opts: cleanAndValidateOptions([
                { text: "Advance Organizer untuk memfasilitasi Meaningful Learning (Belajar Bermakna)", score: 1 },
                { text: "Operant Conditioning melalui pemberian token hadiah setiap kali siswa menghafal perintah CLI", score: 0 },
                { text: "Social Modeling dengan meniru gerakan jari teknisi jaringan saat mengetik kode konfigurasi", score: 0 },
                { text: "Cognitive Disequilibrium untuk membingungkan siswa agar meninggalkan konsep jaringan dasar", score: 0 },
                { text: "Rote Learning melalui pengulangan sintaks konfigurasi secara mekanis tanpa pemahaman konsep", score: 0 }
            ]),
            exp: "<strong>David Ausubel</strong> menekankan <strong>Meaningful Learning</strong> (belajar bermakna), yaitu mengaitkan informasi baru dengan konsep relevan yang telah ada dalam struktur kognitif siswa (<em>subsumers</em>) menggunakan kerangka pengantar awal yang disebut <strong>Advance Organizer</strong>.",
            cat: "Pedagogik - Teori Belajar & Perkembangan"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PEMBELAJARAN EKSPOSTORI BERMAKNA AUSUBEL):</strong><br>Dalam pelatihan keselamatan kerja instalasi tegangan menengah yang memiliki risiko kecelakaan fatal jika siswa melakukan coba-coba (<em>trial and error</em>) secara bebas, guru menjelaskan prinsip proteksi rele arus lebih secara sistematis dari konsep umum menuju contoh aplikasi spesifik menggunakan bagan struktur yang jelas, disertai tanya jawab pengecekan pemahaman. Menurut David Ausubel, pembelajaran ekspositori seperti ini tetap tergolong <strong>belajar bermakna</strong> (bukan hafalan) apabila...",
            ans: "Peserta didik mampu menghubungkan secara substantif dan non-arbitrer penjelasan terstruktur guru dengan pengetahuan awal yang sudah dimilikinya",
            opts: cleanAndValidateOptions([
                { text: "Peserta didik mampu menghubungkan secara substantif dan non-arbitrer penjelasan terstruktur guru dengan pengetahuan awal yang sudah dimilikinya", score: 1 },
                { text: "Peserta didik mampu menyalin seluruh catatan di papan tulis kata demi kata tanpa kesalahan ejaan", score: 0 },
                { text: "Guru menyampaikan materi dengan kecepatan tinggi agar seluruh bab selesai dalam satu kali pertemuan", score: 0 },
                { text: "Peserta didik menghafalkan urutan pasal standar kelistrikan tanpa memahami fungsi proteksinya", score: 0 },
                { text: "Evaluasi pembelajaran hanya menguji kemampuan menyebutkan kembali definisi yang diucapkan guru", score: 0 }
            ]),
            exp: "Ausubel membedakan dimensi cara penyajian (<em>reception vs. discovery</em>) dengan cara pemrosesan (<em>rote vs. meaningful</em>). Pembelajaran ekspositori/resepsi menjadi <strong>bermakna</strong> bila materi diorganisasikan secara logis dan dikaitkan secara substantif dengan struktur kognitif siswa.",
            cat: "Pedagogik - Teori Belajar & Perkembangan"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (OPERANT CONDITIONING SKINNER):</strong><br>Di bengkel Tata Busana SMK, sebagian peserta didik sering lupa mencabut steker setrika uap dan membersihkan sisa potongan kain di meja kerja setelah jam praktik usai. Guru kemudian menerapkan kebijakan: kelompok kerja yang menjaga kebersihan area mesin dan mematikan daya listrik sesuai daftar periksa K3 selama lima pertemuan berturut-turut dibebaskan dari tugas piket pembersihan gudang kain pada hari Jumat. Dalam teori behaviorisme B.F. Skinner, konsekuensi yang diterapkan guru tersebut merupakan...",
            ans: "Negative Reinforcement (Penguatan Negatif)",
            opts: cleanAndValidateOptions([
                { text: "Negative Reinforcement (Penguatan Negatif)", score: 1 },
                { text: "Positive Punishment (Hukuman Positif)", score: 0 },
                { text: "Negative Punishment (Hukuman Negatif)", score: 0 },
                { text: "Positive Reinforcement (Penguatan Positif)", score: 0 },
                { text: "Extinction (Pemadaman Perilaku)", score: 0 }
            ]),
            exp: "Dalam teori <strong>B.F. Skinner</strong>, <strong>Negative Reinforcement</strong> bertujuan <em>meningkatkan</em> frekuensi perilaku yang diharapkan (disiplin K3 dan kebersihan) dengan cara <em>menghilangkan</em> stimulus yang kurang disukai siswa (tugas piket gudang hari Jumat).",
            cat: "Pedagogik - Teori Belajar & Perkembangan"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (SHAPING & IMMEDIATE FEEDBACK SKINNER):</strong><br>Seorang guru SMK Program Keahlian Pengembangan Perangkat Lunak dan Gim (PPLG) menggunakan platform latihan koding otomatis (<em>auto-grader</em>) yang memecah proyek pembuatan aplikasi kasir menjadi 15 tahapan kecil. Setiap kali siswa berhasil menyelesaikan satu fungsi kode dengan benar, sistem langsung memberikan umpan balik hijau dan membuka tantangan berikutnya. Prinsip teori belajar B.F. Skinner yang diterapkan adalah...",
            ans: "Shaping (pembentukan perilaku bertahap melalui pendekatan beruntun) dan Immediate Reinforcement (penguatan segera)",
            opts: cleanAndValidateOptions([
                { text: "Shaping (pembentukan perilaku bertahap melalui pendekatan beruntun) dan Immediate Reinforcement (penguatan segera)", score: 1 },
                { text: "Latent Learning (belajar laten tanpa penguatan) melalui observasi lingkungan sekitar", score: 0 },
                { text: "Insight Learning (belajar pemahaman mendadak) melalui perenungan pasif tanpa latihan", score: 0 },
                { text: "Classical Conditioning dengan memasangkan layar hijau dengan refleks fisiologis tak terkendali", score: 0 },
                { text: "Punishment Suppression untuk menekan kreativitas siswa dalam menulis struktur algoritma", score: 0 }
            ]),
            exp: "<strong>B.F. Skinner</strong> menekankan bahwa keterampilan kompleks dibentuk efektif melalui <strong>shaping</strong> (memecah perilaku target menjadi langkah-langkah kecil berurutan) disertai <strong>immediate reinforcement</strong> (umpan balik/penguatan langsung pada setiap keberhasilan langkah).",
            cat: "Pedagogik - Teori Belajar & Perkembangan"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (OBSERVATIONAL LEARNING & SELF-EFFICACY BANDURA):</strong><br>Dalam pembelajaran Praktik Layanan Perbankan dan Keuangan Mikro, guru mengundang alumni SMK yang kini bekerja sebagai <em>customer service</em> terbaik di bank nasional untuk mendemonstrasikan cara menangani keluhan nasabah yang emosional dengan tenang dan empatik, lalu meminta siswa mempraktikkannya dalam simulasi bermain peran (<em>role-play</em>) disertai apresiasi. Menurut Albert Bandura, menghadirkan alumni yang memiliki latar belakang serupa dengan siswa sebagai model bertujuan utama untuk meningkatkan...",
            ans: "Self-Efficacy (efikasi diri) peserta didik melalui Vicarious Experience (pengalaman vikarius)",
            opts: cleanAndValidateOptions([
                { text: "Self-Efficacy (efikasi diri) peserta didik melalui Vicarious Experience (pengalaman vikarius)", score: 1 },
                { text: "External Locus of Control bahwa keberhasilan kerja sepenuhnya bergantung pada keberuntungan", score: 0 },
                { text: "Fixed Mindset bahwa kemampuan komunikasi interpersonal hanya dimiliki orang bertemperamen tertentu", score: 0 },
                { text: "Conditioned Reflex melalui pengulangan kalimat sapaan nasabah tanpa memahami konteks masalah", score: 0 },
                { text: "Role Confusion akibat kebingungan membedakan peran sebagai pelajar dan pegawai bank", score: 0 }
            ]),
            exp: "Menurut <strong>Albert Bandura</strong>, melihat model yang memiliki kesamaan karakteristik (<em>peer/alumni model</em>) berhasil menguasai keterampilan kompleks memberikan <strong>vicarious experience</strong> yang sangat kuat dalam membangun <strong>self-efficacy</strong> (keyakinan diri siswa bahwa ia juga mampu berhasil).",
            cat: "Pedagogik - Teori Belajar & Perkembangan"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (RECIPROCAL DETERMINISM BANDURA):</strong><br>Seorang siswa kelas XI Jurusan Kuliner awalnya kurang percaya diri saat praktik <em>pastry</em> karena sering gagal mengoven adonan. Guru lalu menata ulang alur kerja dapur agar kondusif dan memasangkannya dengan rekan yang suportif (faktor lingkungan), membimbing teknik pengaturan suhu oven (perilaku), sehingga siswa berhasil menghasilkan roti berkualitas baik dan keyakinan dirinya meningkat (faktor personal). Interaksi timbal balik antara faktor personal, perilaku, dan lingkungan dalam teori Albert Bandura disebut...",
            ans: "Reciprocal Determinism (Determinisme Timbal Balik)",
            opts: cleanAndValidateOptions([
                { text: "Reciprocal Determinism (Determinisme Timbal Balik)", score: 1 },
                { text: "Unilateral Environmentalism (Determinisme Lingkungan Sepihak)", score: 0 },
                { text: "Biological Maturationism (Pematangan Biologis Mutlak)", score: 0 },
                { text: "Classical Extinction (Pemadaman Klasik)", score: 0 },
                { text: "Egocentric Speech (Tuturan Egosentris)", score: 0 }
            ]),
            exp: "Konsep <strong>Reciprocal Determinism</strong> dari <strong>Albert Bandura</strong> menyatakan bahwa perkembangan dan pembelajaran manusia merupakan hasil interaksi dinamis tiga arah yang saling memengaruhi: faktor personal/kognitif (keyakinan, ekspektasi), perilaku (tindakan praktik), dan lingkungan (dukungan sosial/fasilitas).",
            cat: "Pedagogik - Teori Belajar & Perkembangan"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (HIERARKI KEBUTUHAN MASLOW):</strong><br>Perhatikan piramida hierarki kebutuhan Abraham Maslow dalam konteks kesejahteraan peserta didik SMK berikut:<div style='margin: 12px 0; text-align: center;'><svg width='300' height='135' viewBox='0 0 300 135' xmlns='http://www.w3.org/2000/svg'><polygon points='150,8 270,126 30,126' fill='#EEF2FF' stroke='#4338CA' stroke-width='2'/><line x1='126' y1='32' x2='174' y2='32' stroke='#4338CA' stroke-width='1.5'/><text x='150' y='27' fill='#1E1B4B' font-size='8' font-weight='bold' text-anchor='middle'>Aktualisasi Diri</text><line x1='102' y1='56' x2='198' y2='56' stroke='#4338CA' stroke-width='1.5'/><text x='150' y='48' fill='#1E1B4B' font-size='8' font-weight='bold' text-anchor='middle'>Penghargaan (Esteem)</text><line x1='78' y1='80' x2='222' y2='80' stroke='#4338CA' stroke-width='1.5'/><text x='150' y='72' fill='#1E1B4B' font-size='8' font-weight='bold' text-anchor='middle'>Kasih Sayang &amp; Rasa Memiliki</text><line x1='54' y1='104' x2='246' y2='104' stroke='#4338CA' stroke-width='1.5'/><text x='150' y='96' fill='#1E1B4B' font-size='8' font-weight='bold' text-anchor='middle'>Rasa Aman (Safety &amp; K3)</text><text x='150' y='119' fill='#1E1B4B' font-size='8' font-weight='bold' text-anchor='middle'>Kebutuhan Fisiologis Dasar</text></svg></div>Seorang siswa kelas XI tampak lesu, sulit berkonsentrasi saat praktik instalasi mesin, dan sering pusing pada jam pelajaran pagi karena berangkat sekolah tanpa sarapan akibat keterbatasan ekonomi keluarga. Berdasarkan teori humanistik Abraham Maslow, tindakan guru yang paling tepat sebelum menuntut capaian prestasi tinggi adalah...",
            ans: "Memastikan pemenuhan kebutuhan dasar (fisiologis dan rasa aman) terlebih dahulu melalui komunikasi empatik, koordinasi dengan guru BK/unit layanan sekolah untuk bantuan konsumsi/kesejahteraan, baru membimbing target akademik",
            opts: cleanAndValidateOptions([
                { text: "Memastikan pemenuhan kebutuhan dasar (fisiologis dan rasa aman) terlebih dahulu melalui komunikasi empatik, koordinasi dengan guru BK/unit layanan sekolah untuk bantuan konsumsi/kesejahteraan, baru membimbing target akademik", score: 1 },
                { text: "Meminta siswa berdiri di depan bengkel agar rasa kantuk dan pusingnya hilang sebelum kembali bekerja", score: 0 },
                { text: "Memberikan ceramah panjang mengenai pentingnya meraih juara lomba kompetensi siswa tingkat nasional", score: 0 },
                { text: "Mengurangi nilai sikap siswa secara langsung karena dianggap tidak memiliki etos kerja industri", score: 0 },
                { text: "Mengabaikan kondisi fisik siswa selama ia tetap hadir mengisi daftar presensi di ruang praktik", score: 0 }
            ]),
            exp: "Menurut <strong>Abraham Maslow</strong>, kebutuhan tingkat bawah (<em>deficiency needs</em>: fisiologis, rasa aman, kasih sayang, dan penghargaan) harus terpenuhi secara memadai agar peserta didik mampu mengoptimalkan kebutuhan pertumbuhan (<em>growth needs</em>: kognitif dan aktualisasi diri).",
            cat: "Pedagogik - Teori Belajar & Perkembangan"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (KEBUTUHAN RASA AMAN & ESTEEM MASLOW):</strong><br>Di bengkel Teknik Pemesinan, seorang peserta didik ragu-ragu mengoperasikan mesin frais karena takut dimarahi guru jika melakukan kesalahan ukuran benda kerja serta khawatir ditertawakan oleh teman sekelasnya. Dalam kerangka teori Abraham Maslow, hambatan belajar peserta didik tersebut berkaitan erat dengan belum terpenuhinya kebutuhan...",
            ans: "Safety Needs (rasa aman psikologis dan fisik) serta Esteem Needs (rasa dihargai dan percaya diri)",
            opts: cleanAndValidateOptions([
                { text: "Safety Needs (rasa aman psikologis dan fisik) serta Esteem Needs (rasa dihargai dan percaya diri)", score: 1 },
                { text: "Physiological Needs (kebutuhan oksigen, air, dan nutrisi dasar)", score: 0 },
                { text: "Self-Transcendence Needs (kebutuhan spiritualitas transendental)", score: 0 },
                { text: "Aesthetic Needs (kebutuhan keindahan tata ruang bengkel)", score: 0 },
                { text: "Biological Homeostasis (keseimbangan suhu tubuh basal)", score: 0 }
            ]),
            exp: "Rasa takut terhadap ancaman fisik mesin maupun ancaman psikologis berupa cemoohan/marah menghambat terpenuhinya <strong>Safety Needs</strong> (keamanan psikologis) dan <strong>Esteem Needs</strong> (harga diri), sehingga menghalangi keberanian bereksplorasi.",
            cat: "Pedagogik - Teori Belajar & Perkembangan"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PERKEMBANGAN PSIKOSOSIAL ERIKSON):</strong><br>Seorang peserta didik kelas XII SMK Jurusan Akuntansi merasa cemas dan bingung menentukan langkah setelah lulus antara langsung melamar kerja sebagai staf keuangan, membuka usaha daring, atau melanjutkan kuliah ke politeknik, sementara teman-temannya sudah memiliki rencana karier yang jelas. Menurut teori perkembangan psikososial Erik Erikson, peserta didik tersebut sedang bergulat menyelesaikan krisis perkembangan...",
            ans: "Identity vs. Role Confusion (Identitas vs. Kebingungan Peran)",
            opts: cleanAndValidateOptions([
                { text: "Identity vs. Role Confusion (Identitas vs. Kebingungan Peran)", score: 1 },
                { text: "Industry vs. Inferiority (Ketekunan vs. Rasa Rendah Diri)", score: 0 },
                { text: "Intimacy vs. Isolation (Keintiman vs. Isolasi)", score: 0 },
                { text: "Generativity vs. Stagnation (Generativitas vs. Stagnasi)", score: 0 },
                { text: "Initiative vs. Guilt (Inisiatif vs. Rasa Bersalah)", score: 0 }
            ]),
            exp: "Menurut <strong>Erik Erikson</strong>, tugas perkembangan utama masa remaja (12–18 tahun) adalah membentuk identitas diri dan arah vokasional yang mantap (<strong>Identity vs. Role Confusion</strong>). Dukungan bimbingan karier dan eksplorasi proyek nyata membantu remaja mencapai <em>identity achievement</em>.",
            cat: "Pedagogik - Teori Belajar & Perkembangan"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PERKEMBANGAN MORAL KOHLBERG):</strong><br>Dalam diskusi etika profesi di kelas XI Farmasi Industri SMK, guru menyajikan dilema mengenai pelaporan penyimpangan takaran bahan baku obat. Siswa A berpendapat: <em>'Penyimpangan itu wajib dilaporkan karena keselamatan nyawa pasien dan integritas kemanusiaan jauh lebih tinggi nilainya daripada sekadar takut ditegur atasan atau kehilangan bonus.'</em> Berdasarkan teori perkembangan moral Lawrence Kohlberg, penalaran moral Siswa A berada pada tingkat...",
            ans: "Pascakonvensional (Post-Conventional) — Orientasi Prinsip Etika Universal",
            opts: cleanAndValidateOptions([
                { text: "Pascakonvensional (Post-Conventional) — Orientasi Prinsip Etika Universal", score: 1 },
                { text: "Prakonvensional (Pre-Conventional) — Orientasi Kepatuhan dan Hukuman", score: 0 },
                { text: "Prakonvensional (Pre-Conventional) — Orientasi Minat Pribadi / Hedonisme Instrumental", score: 0 },
                { text: "Konvensional (Conventional) — Orientasi Anak Manis (Good Boy/Nice Girl)", score: 0 },
                { text: "Konvensional (Conventional) — Orientasi Hukum dan Ketertiban Kaku", score: 0 }
            ]),
            exp: "Pada tingkat <strong>Pascakonvensional (Tahap 6) Lawrence Kohlberg</strong>, keputusan moral didasarkan pada prinsip-prinsip etika universal dan hati nurani mengenai martabat serta keselamatan manusia, melampaui rasa takut akan hukuman (prakonvensional) maupun sekadar kepatuhan sosial (konvensional).",
            cat: "Pedagogik - Teori Belajar & Perkembangan"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PERKEMBANGAN MORAL KOHLBERG DI BENGKEL):</strong><br>Ketika ditanya mengapa ia selalu memakai helm pelindung dan sepatu keselamatan (<em>safety shoes</em>) saat praktik di bengkel konstruksi, Siswa B menjawab: <em>'Supaya tidak dipotong nilai kedisiplinannya oleh guru pengawas dan tidak disuruh membersihkan bengkel.'</em> Berdasarkan teori Lawrence Kohlberg, alasan moral Siswa B termasuk dalam tingkat...",
            ans: "Prakonvensional (Pre-Conventional) — Tahap 1 Orientasi Hukuman dan Kepatuhan",
            opts: cleanAndValidateOptions([
                { text: "Prakonvensional (Pre-Conventional) — Tahap 1 Orientasi Hukuman dan Kepatuhan", score: 1 },
                { text: "Konvensional (Conventional) — Tahap 3 Keserasian Interpersonal", score: 0 },
                { text: "Konvensional (Conventional) — Tahap 4 Pemeliharaan Sistem Sosial", score: 0 },
                { text: "Pascakonvensional (Post-Conventional) — Tahap 5 Kontrak Sosial", score: 0 },
                { text: "Pascakonvensional (Post-Conventional) — Tahap 6 Prinsip Hati Nurani Universal", score: 0 }
            ]),
            exp: "Pada tingkat <strong>Prakonvensional Tahap 1</strong> (<em>Obedience and Punishment Orientation</em>), perilaku patuh aturan semata-mata didorong oleh upaya menghindari hukuman atau konsekuensi negatif langsung dari figur otoritas.",
            cat: "Pedagogik - Teori Belajar & Perkembangan"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (GAYA BELAJAR & SIKLUS KOLB):</strong><br>Dalam pembelajaran praktikum jaringan fiber optik, seorang peserta didik terlihat paling antusias ketika diminta langsung menguji sambungan kabel menggunakan <em>Optical Time Domain Reflectometer</em> (OTDR) di lapangan untuk melihat apakah teorinya bekerja dalam situasi nyata, dibandingkan hanya membaca buku manual atau berdiskusi panjang. Berdasarkan tipologi gaya belajar David Kolb, peserta didik tersebut memiliki kecenderungan belajar...",
            ans: "Active Experimentation (Eksperimentasi Aktif / Doing)",
            opts: cleanAndValidateOptions([
                { text: "Active Experimentation (Eksperimentasi Aktif / Doing)", score: 1 },
                { text: "Reflective Observation (Observasi Reflektif / Watching)", score: 0 },
                { text: "Abstract Conceptualization (Konseptualisasi Abstrak / Thinking)", score: 0 },
                { text: "Passive Memorization (Hafalan Pasif / Reciting)", score: 0 },
                { text: "Auditory Reception (Penerimaan Auditori / Listening)", score: 0 }
            ]),
            exp: "Dalam model <strong>David Kolb</strong>, dimensi pemrosesan informasi terbentang antara <em>Reflective Observation</em> (mengamati dan merenungkan) dan <strong>Active Experimentation</strong> (menguji konsep secara langsung melalui tindakan praktis di lapangan).",
            cat: "Pedagogik - Teori Belajar & Perkembangan"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (SIKLUS EXPERIENTIAL LEARNING KOLB):</strong><br>Setelah seluruh kelompok siswa SMK Perhotelan selesai melaksanakan simulasi pelayanan jamuan makan resmi (<em>table manner & banquet service</em>), guru meminta setiap kelompok menuliskan kejadian penting yang dialami, mengevaluasi bagian pelayanan yang masih lambat, dan mendiskusikan mengapa hal itu terjadi sebelum merumuskan standar perbaikan prosedur. Dalam siklus 4 tahap David Kolb, aktivitas yang difasilitasi guru setelah praktik langsung tersebut adalah tahap...",
            ans: "Reflective Observation (Observasi Reflektif)",
            opts: cleanAndValidateOptions([
                { text: "Reflective Observation (Observasi Reflektif)", score: 1 },
                { text: "Concrete Experience (Pengalaman Konkret)", score: 0 },
                { text: "Abstract Conceptualization (Konseptualisasi Abstrak)", score: 0 },
                { text: "Active Experimentation (Eksperimentasi Aktif)", score: 0 },
                { text: "Operant Conditioning (Pengondisian Operan)", score: 0 }
            ]),
            exp: "Setelah siswa menjalani <em>Concrete Experience</em> (simulasi jamuan makan), langkah kedua dalam siklus <strong>David Kolb</strong> adalah <strong>Reflective Observation</strong>, yakni meninjau kembali pengalaman dari berbagai sudut pandang untuk mengidentifikasi apa yang berjalan baik dan apa yang perlu diperbaiki.",
            cat: "Pedagogik - Teori Belajar & Perkembangan"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (INTEGRASI PIAGET & VYGOTSKY):</strong><br>Seorang guru kimia industri SMK mendapati bahwa sebagian besar siswa kelas X mengalami miskonsepsi bahwa larutan asam kuat selalu memiliki konsentrasi molaritas yang tinggi. Guru lalu merancang eksperimen perbandingan pH antara larutan \\( \\text{HCl}\\; 0,001\\,\\text{M} \\) (asam kuat encer) dan larutan \\( \\text{CH}_3\\text{COOH}\\; 1,0\\,\\text{M} \\) (asam lemah pekat), disertai diskusi kelompok terpandu untuk merekonstruksi pemahaman siswa. Strategi ini memadukan...",
            ans: "Konflik kognitif (disequilibrium Piaget) dan ko-konstruksi pengetahuan melalui interaksi sosial terpandu (Vygotsky)",
            opts: cleanAndValidateOptions([
                { text: "Konflik kognitif (disequilibrium Piaget) dan ko-konstruksi pengetahuan melalui interaksi sosial terpandu (Vygotsky)", score: 1 },
                { text: "Hukuman positif (Skinner) dan ketakutan terhadap kegagalan (Maslow)", score: 0 },
                { text: "Hafalan tabel konstanta ionisasi asam (Ausubel) dan peniruan pasif (Bandura)", score: 0 },
                { text: "Kepatuhan otoritas hukum (Kohlberg) dan kebingungan peran remaja (Erikson)", score: 0 },
                { text: "Penyajian simbolik murni (Bruner) tanpa menggunakan instrumen pengukuran empiris", score: 0 }
            ]),
            exp: "Hasil pengukuran pH yang bertentangan dengan dugaan awal siswa memicu <strong>disequilibrium (Piaget)</strong>, sementara diskusi terpandu bersama teman dan guru memfasilitasi <strong>ko-konstruksi pengetahuan (Vygotsky)</strong> untuk meluruskan miskonsepsi ilmiah.",
            cat: "Pedagogik - Teori Belajar & Perkembangan"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (SUBSUMPTION THEORY AUSUBEL):</strong><br>Peserta didik kelas X Jurusan Teknik Sepeda Motor sudah memahami konsep dasar sistem pelumasan mesin bensin (fungsi oli sebagai pelumas, pendingin, dan pembersih). Pada pertemuan berikutnya, guru mengajarkan spesifikasi kekentalan oli multigrade (misalnya <em>SAE 10W-30</em>) dengan mengaitkannya langsung sebagai rincian dari konsep fungsi pelumasan pada variasi suhu kerja mesin. Dalam teori Ausubel, proses pengaitan informasi baru yang lebih spesifik ke dalam konsep umum yang sudah ada disebut...",
            ans: "Subsumsi Derivatif / Korelatif (Subsumption)",
            opts: cleanAndValidateOptions([
                { text: "Subsumsi Derivatif / Korelatif (Subsumption)", score: 1 },
                { text: "Habituasi Sensorik (Sensory Habituation)", score: 0 },
                { text: "Ekstinksi Operan (Operant Extinction)", score: 0 },
                { text: "Isolasi Psikososial (Psychosocial Isolation)", score: 0 },
                { text: "Egosentrisme Kognitif (Cognitive Egocentrism)", score: 0 }
            ]),
            exp: "Menurut <strong>David Ausubel</strong>, <strong>subsumsi</strong> adalah proses memasukkan dan menambatkan konsep atau rincian baru ke dalam gagasan umum yang lebih inklusif (<em>subsumer</em>) di dalam struktur kognitif peserta didik.",
            cat: "Pedagogik - Teori Belajar & Perkembangan"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PERKEMBANGAN SOSIO-EMOSIONAL REMAJA SMK):</strong><br>Dalam kerja kelompok proyek pembuatan aplikasi web di kelas XI, terjadi konflik antarsiswa karena dua siswa yang populer di kelas mendominasi pembagian tugas sementara siswa yang pendiam tidak diberi peran teknis. Sebagai guru SMK yang memahami karakteristik perkembangan remaja (Erikson & Vygotsky), intervensi pedagogis yang paling tepat adalah...",
            ans: "Memfasilitasi kesepakatan pembagian peran proyek yang jelas dan setara (misalnya analis sistem, desainer UI, pengembang backend, penguji kualitas) serta melatih keterampilan komunikasi asertif dan akuntabilitas individu",
            opts: cleanAndValidateOptions([
                { text: "Memfasilitasi kesepakatan pembagian peran proyek yang jelas dan setara (misalnya analis sistem, desainer UI, pengembang backend, penguji kualitas) serta melatih keterampilan komunikasi asertif dan akuntabilitas individu", score: 1 },
                { text: "Membiarkan dinamika tersebut berlangsung agar siswa yang pendiam terbiasa menerima ketimpangan dunia kerja", score: 0 },
                { text: "Memindahkan siswa yang pendiam untuk mengerjakan proyek sendirian di pojok ruangan hingga semester berakhir", score: 0 },
                { text: "Langsung memberikan nilai nol kepada kedua siswa populer tanpa mendengarkan penjelasan dari seluruh anggota tim", score: 0 },
                { text: "Menunjuk satu siswa populer sebagai pemimpin mutlak yang berhak menentukan nilai akhir rekan-rekannya", score: 0 }
            ]),
            exp: "Remaja sangat dipengaruhi oleh penerimaan teman sebaya (<em>peer acceptance</em>) dan pencarian peran identitas (Erikson). Strukturisasi peran kolaboratif yang adil (Vygotsky) menjamin setiap peserta didik berkontribusi bermakna dan merasa dihargai.",
            cat: "Pedagogik - Teori Belajar & Perkembangan"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (SPIRAL CURRICULUM BRUNER):</strong><br>Pada Kurikulum SMK Program Keahlian Agribisnis Perikanan, konsep kualitas air (pH, oksigen terlarut, suhu, dan amonia) diperkenalkan secara sederhana pada kelas X melalui pengamatan kolam, diperdalam pada kelas XI melalui analisis dinamika kimia perairan dan manajemen pakan, serta diaplikasikan secara kompleks pada kelas XII dalam desain sistem resirkulasi akuakultur (RAS) berskala produksi. Rancangan kurikulum yang mengulang topik inti dengan tingkat kedalaman dan kompleksitas yang meningkat ini merupakan gagasan Jerome Bruner yang dikenal sebagai...",
            ans: "Spiral Curriculum (Kurikulum Spiral)",
            opts: cleanAndValidateOptions([
                { text: "Spiral Curriculum (Kurikulum Spiral)", score: 1 },
                { text: "Hidden Curriculum (Kurikulum Tersembunyi)", score: 0 },
                { text: "Fragmented Curriculum (Kurikulum Terfragmentasi)", score: 0 },
                { text: "Linear Programmed Curriculum (Kurikulum Linier Kaku)", score: 0 },
                { text: "Null Curriculum (Kurikulum Kosong)", score: 0 }
            ]),
            exp: "<strong>Jerome Bruner</strong> mengemukakan konsep <strong>Spiral Curriculum</strong>, yaitu struktur kurikulum di mana gagasan-gagasan fundamental suatu disiplin ilmu dikunjungi kembali secara berulang pada jenjang yang lebih tinggi dengan tingkat abstraksi dan kompleksitas yang terus meningkat.",
            cat: "Pedagogik - Teori Belajar & Perkembangan"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (JADWAL PENGUATAN SKINNER):</strong><br>Dalam pembiasaan budaya kerja 5R (Ringkas, Rapi, Resik, Rawat, Rajin) di bengkel SMK, guru melakukan inspeksi kebersihan dan kelengkapan alat secara acak (tidak selalu di hari yang sama, rata-rata dua kali dalam seminggu) dan memberikan poin apresiasi industri bagi kelompok yang siap setiap saat. Menurut B.F. Skinner, jadwal penguatan tidak terduga seperti ini sangat efektif mempertahankan konsistensi perilaku kerja siswa karena menerapkan...",
            ans: "Variable-Interval Reinforcement Schedule (Jadwal Penguatan Interval Variabel)",
            opts: cleanAndValidateOptions([
                { text: "Variable-Interval Reinforcement Schedule (Jadwal Penguatan Interval Variabel)", score: 1 },
                { text: "Fixed-Interval Reinforcement Schedule (Jadwal Penguatan Interval Tetap)", score: 0 },
                { text: "Continuous Extinction Schedule (Jadwal Pemadaman Berkelanjutan)", score: 0 },
                { text: "Non-Contingent Punishment (Hukuman Tidak Kontingen)", score: 0 },
                { text: "Single-Trial Conditioning (Pengondisian Percobaan Tunggal)", score: 0 }
            ]),
            exp: "Menurut <strong>B.F. Skinner</strong>, jadwal penguatan variabel (<strong>Variable-Interval</strong>) menghasilkan laju perilaku yang stabil, konsisten, dan paling tahan terhadap kepunahan (<em>extinction</em>) karena peserta didik tidak dapat menebak kapan pengecekan akan dilakukan sehingga selalu menjaga standar kerja.",
            cat: "Pedagogik - Teori Belajar & Perkembangan"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (SELF-REGULATED LEARNING BANDURA):</strong><br>Sebelum memulai proyek pembuatan busana pesta pada kelas XII, guru membimbing peserta didik untuk menetapkan target waktu tiap tahapan (membuat pola, memotong bahan, menjahit, hingga <em>fitting</em>), membuat jurnal pemantauan kemajuan harian, dan mengevaluasi sendiri kesesuaian ukuran dengan standar pelanggan. Dalam teori kognitif sosial Albert Bandura, guru sedang melatihkan kompetensi...",
            ans: "Self-Regulation (Regulasi Diri dalam Belajar)",
            opts: cleanAndValidateOptions([
                { text: "Self-Regulation (Regulasi Diri dalam Belajar)", score: 1 },
                { text: "Learned Helplessness (Ketidakberdayaan yang Dipelajari)", score: 0 },
                { text: "External Conditioning (Pengondisian Eksternal Pasif)", score: 0 },
                { text: "Social Loafing (Kemalasan Sosial dalam Kelompok)", score: 0 },
                { text: "Cognitive Overload (Kelebihan Beban Kognitif)", score: 0 }
            ]),
            exp: "<strong>Albert Bandura</strong> menjelaskan <strong>Self-Regulation</strong> melalui tiga subproses utama: <em>self-observation</em> (pemantauan diri), <em>self-judgment</em> (penilaian diri terhadap standar), dan <em>self-reaction</em> (penyesuaian tindakan perbaikan secara mandiri).",
            cat: "Pedagogik - Teori Belajar & Perkembangan"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (AKTUALISASI DIRI MASLOW):</strong><br>Seorang siswa kelas XII Jurusan Desain Komunikasi Visual yang telah menguasai seluruh kompetensi dasar animasi 2D diberikan kebebasan dan bimbingan khusus oleh guru untuk merancang film animasi pendek bertema pelestarian cerita rakyat daerahnya untuk diikutsertakan dalam festival film pelajar nasional. Dalam hierarki Abraham Maslow, dukungan guru tersebut memfasilitasi pemenuhan kebutuhan tertinggi, yaitu...",
            ans: "Self-Actualization (Aktualisasi Diri)",
            opts: cleanAndValidateOptions([
                { text: "Self-Actualization (Aktualisasi Diri)", score: 1 },
                { text: "Safety and Security Needs (Kebutuhan Keamanan)", score: 0 },
                { text: "Belongingness Needs (Kebutuhan Rasa Memiliki)", score: 0 },
                { text: "Physiological Needs (Kebutuhan Fisiologis)", score: 0 },
                { text: "Deficiency Compensation (Kompensasi Kekurangan)", score: 0 }
            ]),
            exp: "<strong>Self-Actualization</strong> pada puncak piramida <strong>Abraham Maslow</strong> adalah dorongan mewujudkan potensi, kreativitas, dan ekspresi diri terbaik secara otonom setelah kebutuhan dasar dan penghargaan terpenuhi.",
            cat: "Pedagogik - Teori Belajar & Perkembangan"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (DIFFERENTIATION & CONSOLIDATION AUSUBEL):</strong><br>Dalam mengajar mata pelajaran Dasar-Dasar Layanan Kesehatan, guru membandingkan secara eksplisit persamaan dan perbedaan antara prosedur sterilisasi alat bedah logam (menggunakan autoklaf uap bertekanan) dengan disinfeksi permukaan instrumen optik sensitif panas agar siswa tidak tertukar dalam penerapannya. Prinsip pengorganisasian materi menurut David Ausubel yang digunakan guru tersebut adalah...",
            ans: "Integrative Reconciliation (Rekonsiliasi Integratif)",
            opts: cleanAndValidateOptions([
                { text: "Integrative Reconciliation (Rekonsiliasi Integratif)", score: 1 },
                { text: "Progressive Differentiation (Diferensiasi Progresif)", score: 0 },
                { text: "Rote Association (Asosiasi Hafalan Mekanis)", score: 0 },
                { text: "Behavioral Extinction (Pemadaman Perilaku)", score: 0 },
                { text: "Motor Reproduction (Reproduksi Motorik)", score: 0 }
            ]),
            exp: "Dalam teori <strong>David Ausubel</strong>, <strong>Integrative Reconciliation</strong> (rekonsiliasi integratif) adalah strategi mengaitkan dan membandingkan secara eksplisit konsep-konsep baru dengan konsep yang sudah dipelajari untuk menghilangkan kebingungan dan memperjelas batas perbedaannya.",
            cat: "Pedagogik - Teori Belajar & Perkembangan"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PERKEMBANGAN KOGNITIF & MORAL REMADA SMK):</strong><br>Ketika membahas kasus pembajakan perangkat lunak komersial di kelas XI Teknik Jaringan Komputer, mayoritas siswa awalnya beranggapan bahwa membajak perangkat lunak tidak masalah selama tidak ketahuan. Guru kemudian memfasilitasi studi kasus dampak ekonomi dan hukum bagi pengembang aplikasi lokal serta mengajak siswa menyusun komitmen penggunaan perangkat lunak <em>open-source</em> berlisensi sah. Pendekatan guru ini bertujuan mendorong transisi perkembangan moral siswa menurut Kohlberg dari tingkat...",
            ans: "Prakonvensional menuju tingkat Konvensional dan Pascakonvensional (penghormatan terhadap hukum, kontrak sosial, dan hak kekayaan intelektual)",
            opts: cleanAndValidateOptions([
                { text: "Prakonvensional menuju tingkat Konvensional dan Pascakonvensional (penghormatan terhadap hukum, kontrak sosial, dan hak kekayaan intelektual)", score: 1 },
                { text: "Pascakonvensional menuju tingkat Prakonvensional berbasis ketakutan fisik semata", score: 0 },
                { text: "Operasional Formal menuju tahap Praoperasional egosentris", score: 0 },
                { text: "Aktualisasi Diri menuju pemenuhan kebutuhan fisiologis dasar", score: 0 },
                { text: "Eksperimentasi Aktif menuju hafalan pasif tanpa refleksi etis", score: 0 }
            ]),
            exp: "Anggapan <em>'tidak masalah selama tidak ketahuan'</em> mencerminkan penalaran moral <strong>Prakonvensional</strong>. Diskusi dilema moral yang menyoroti dampak sosial dan keadilan hak cipta mendorong peningkatan menuju tingkat <strong>Konvensional</strong> dan <strong>Pascakonvensional (Kohlberg)</strong>.",
            cat: "Pedagogik - Teori Belajar & Perkembangan"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (KONSTRUKTIVISME SOSIAL VYGOTSKY - PEER TUTORING):</strong><br>Di bengkel Elektronika Industri, terdapat 6 peserta didik yang sudah sangat mahir membaca skema PCB dan menyolder komponen SMD, sementara 12 peserta didik lainnya masih sering mengalami <em>cold solder joint</em>. Guru merancang sistem tutor sebaya berpasangan (<em>peer tutoring</em>) dengan panduan daftar periksa kualitas solderan. Menurut Vygotsky, kegiatan ini menguntungkan kedua belah pihak karena...",
            ans: "Siswa yang dibimbing memperoleh scaffolding dalam ZPD-nya melalui bahasa teman sebaya yang mudah dipahami, sedangkan tutor sebaya memperdalam penguasaan konsepnya melalui proses verbalisasi dan penjelasan",
            opts: cleanAndValidateOptions([
                { text: "Siswa yang dibimbing memperoleh scaffolding dalam ZPD-nya melalui bahasa teman sebaya yang mudah dipahami, sedangkan tutor sebaya memperdalam penguasaan konsepnya melalui proses verbalisasi dan penjelasan", score: 1 },
                { text: "Guru dapat meninggalkan ruang bengkel sepenuhnya karena seluruh tanggung jawab mengajar telah dialihkan ke siswa mahir", score: 0 },
                { text: "Siswa yang belum mahir cukup mengamati dari jauh tanpa pernah memegang alat solder sendiri", score: 0 },
                { text: "Tutor sebaya berhak menentukan kelulusan akhir semester rekan pasangannya secara mutlak", score: 0 },
                { text: "Kegiatan praktik dapat diselesaikan tanpa perlu memperhatikan standar keselamatan kerja K3", score: 0 }
            ]),
            exp: "Dalam perspektif konstruktivisme sosial <strong>Lev Vygotsky</strong>, bahasa dan interaksi sosial merupakan alat psikologis utama pembentukan kognisi: <em>tutee</em> terbantu melampaui ZPD-nya, sementara <em>tutor</em> mengonsolidasikan skema mentalnya saat menjelaskan langkah kerja.",
            cat: "Pedagogik - Teori Belajar & Perkembangan"
        },

        // =========================================================================
        // BAGIAN 2: PERENCANAAN PEMBELAJARAN (BLOOM REVISI, ABCD, UbD, CONSTRUCTIVE ALIGNMENT, GAGNE) (SOAL 29 - 50)
        // =========================================================================
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TAKSONOMI BLOOM REVISI - DIMENSI PENGETAHUAN & PROSES KOGNITIF):</strong><br>Perhatikan matriks Taksonomi Bloom Revisi (Anderson & Krathwohl) pada tabel berikut:<div style='margin: 12px 0; text-align: center;'><svg width='350' height='125' viewBox='0 0 350 125' xmlns='http://www.w3.org/2000/svg'><rect x='15' y='10' width='320' height='105' rx='6' fill='#F8FAFC' stroke='#334155' stroke-width='1.5'/><line x1='15' y1='35' x2='335' y2='35' stroke='#334155' stroke-width='1.5'/><line x1='125' y1='10' x2='125' y2='115' stroke='#334155' stroke-width='1.5'/><text x='70' y='26' fill='#0F172A' font-size='9' font-weight='bold' text-anchor='middle'>Dimensi Pengetahuan</text><text x='230' y='26' fill='#0F172A' font-size='9' font-weight='bold' text-anchor='middle'>Proses Kognitif (C1 - C6)</text><text x='70' y='52' fill='#334155' font-size='8' text-anchor='middle'>Faktual &amp; Konseptual</text><text x='230' y='52' fill='#475569' font-size='8' text-anchor='middle'>C1 Mengingat | C2 Memahami | C3 Menerapkan</text><line x1='15' y1='62' x2='335' y2='62' stroke='#CBD5E1' stroke-width='1'/><text x='70' y='80' fill='#1D4ED8' font-size='8' font-weight='bold' text-anchor='middle'>Prosedural</text><text x='230' y='80' fill='#1D4ED8' font-size='8' font-weight='bold' text-anchor='middle'>C4 Menganalisis | C5 Mengevaluasi</text><line x1='15' y1='90' x2='335' y2='90' stroke='#CBD5E1' stroke-width='1'/><text x='70' y='107' fill='#047857' font-size='8' font-weight='bold' text-anchor='middle'>Metakognitif</text><text x='230' y='107' fill='#047857' font-size='8' font-weight='bold' text-anchor='middle'>C5 Mengevaluasi | C6 Mencipta</text></svg></div>Seorang guru SMK merumuskan indikator soal: <em>'Disajikan data hasil uji emisi gas buang kendaraan bermotor yang melebihi ambang batas CO dan HC, peserta didik mampu mengevaluasi kemungkinan penyebab kerusakan pada sistem bahan bakar dan merancang langkah kalibrasinya.'</em> Pasangan dimensi pengetahuan dan level proses kognitif menurut Taksonomi Bloom Revisi yang paling tepat untuk indikator tersebut adalah...",
            ans: "Pengetahuan Prosedural & Konseptual pada level Mengevaluasi (C5) hingga Mencipta (C6)",
            opts: cleanAndValidateOptions([
                { text: "Pengetahuan Prosedural & Konseptual pada level Mengevaluasi (C5) hingga Mencipta (C6)", score: 1 },
                { text: "Pengetahuan Faktual pada level Mengingat (C1)", score: 0 },
                { text: "Pengetahuan Faktual pada level Memahami (C2)", score: 0 },
                { text: "Pengetahuan Konseptual sederhana pada level Menerapkan rutin (C3)", score: 0 },
                { text: "Pengetahuan Faktual pada level Menyebutkan istilah (C1)", score: 0 }
            ]),
            exp: "Menilai data uji emisi berdasarkan standar kriteria (<strong>C5 Mengevaluasi</strong>) dan menyusun rancangan langkah kalibrasi perbaikan (<strong>C6 Mencipta</strong>) pada sistem teknis melibatkan kombinasi <strong>pengetahuan konseptual dan prosedural</strong> tingkat tinggi.",
            cat: "Pedagogik - Perencanaan Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PERUMUSAN TUJUAN PEMBELAJARAN ABCD):</strong><br>Dalam modul ajar mata pelajaran Dasar-Dasar Manajemen Perkantoran dan Layanan Bisnis kelas X, tertulis rumusan tujuan pembelajaran: <em>'Peserta didik dapat memahami cara mengarsipkan surat masuk dan keluar sistem abjad dengan baik.'</em> Berdasarkan kaidah perumusan tujuan pembelajaran <strong>ABCD</strong> (<em>Audience, Behavior, Condition, Degree</em>), kelemahan utama rumusan tersebut sehingga perlu diperbaiki adalah...",
            ans: "Kata kerja 'memahami' tidak terukur/tidak operasional untuk observasi unjuk kerja, serta belum mencantumkan Condition (kondisi/sarana praktik) dan Degree (standar ketepatan/waktu yang terukur)",
            opts: cleanAndValidateOptions([
                { text: "Kata kerja 'memahami' tidak terukur/tidak operasional untuk observasi unjuk kerja, serta belum mencantumkan Condition (kondisi/sarana praktik) dan Degree (standar ketepatan/waktu yang terukur)", score: 1 },
                { text: "Subjek 'peserta didik' seharusnya diganti dengan nama kepala program keahlian dan instruktur industri", score: 0 },
                { text: "Materi pengarsipan surat tidak boleh diajarkan pada peserta didik kelas X karena terlalu sulit", score: 0 },
                { text: "Rumusan tujuan pembelajaran di SMK dilarang mencantumkan standar ketepatan waktu maupun akurasi", score: 0 },
                { text: "Kata 'surat masuk dan keluar' seharusnya dihilangkan agar tujuan pembelajaran berlaku untuk semua jurusan", score: 0 }
            ]),
            exp: "Dalam kaidah <strong>ABCD</strong>, komponen <em>Behavior</em> harus menggunakan kata kerja operasional yang dapat diamati dan diukur (misalnya <em>mengklasifikasikan dan menyimpan</em>, bukan <em>memahami</em>), dilengkapi <em>Condition</em> (misalnya <em>disediakan 20 berkas surat dan map ordner</em>) dan <em>Degree</em> (misalnya <em>dengan ketepatan indeks 100% dalam waktu 30 menit</em>).",
            cat: "Pedagogik - Perencanaan Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PERBAIKAN RUMUSAN ABCD):</strong><br>Seorang guru Produktif Teknik Elektronika ingin memperbaiki tujuan pembelajaran praktik menyolder komponen pada papan sirkuit tercetak (PCB) agar memenuhi seluruh komponen <strong>ABCD</strong> secara presisi. Manakah rumusan tujuan pembelajaran berikut yang paling tepat?",
            ans: "Disediakan skema rangkaian penguat audio, komponen elektronika, dan peralatan solder (Condition), peserta didik kelas X Teknik Elektronika (Audience) mampu menyolder seluruh titik sambungan pada PCB (Behavior) tanpa terjadi cold solder maupun hubung singkat sesuai standar IPC-A-610 (Degree)",
            opts: cleanAndValidateOptions([
                { text: "Disediakan skema rangkaian penguat audio, komponen elektronika, dan peralatan solder (Condition), peserta didik kelas X Teknik Elektronika (Audience) mampu menyolder seluruh titik sambungan pada PCB (Behavior) tanpa terjadi cold solder maupun hubung singkat sesuai standar IPC-A-610 (Degree)", score: 1 },
                { text: "Guru mendemonstrasikan teknik menyolder komponen penguat audio di depan peserta didik kelas X agar siswa mengerti", score: 0 },
                { text: "Peserta didik kelas X Teknik Elektronika mengetahui fungsi timah solder, fluks, dan mata solder dengan benar", score: 0 },
                { text: "Melalui kegiatan praktik di bengkel elektronika, peserta didik belajar menyolder rangkaian audio bersama kelompoknya", score: 0 },
                { text: "Peserta didik mampu menjawab sepuluh soal uraian tentang suhu leleh timah solder secara mandiri", score: 0 }
            ]),
            exp: "Rumusan jawaban A secara eksplisit dan terukur memuat seluruh elemen <strong>ABCD</strong>: <em>Condition</em> (fasilitas skema, komponen, solder), <em>Audience</em> (peserta didik kelas X TE), <em>Behavior</em> (menyolder titik sambungan pada PCB), dan <em>Degree</em> (tanpa <em>cold solder</em>/hubung singkat sesuai standar mutu IPC-A-610).",
            cat: "Pedagogik - Perencanaan Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (BACKWARD DESIGN - UNDERSTANDING BY DESIGN / UbD):</strong><br>Perhatikan bagan alur perancangan pembelajaran <em>Understanding by Design</em> (Wiggins & McTighe) berikut:<div style='margin: 12px 0; text-align: center;'><svg width='350' height='95' viewBox='0 0 350 95' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='22' width='100' height='48' rx='8' fill='#312E81'/><text x='60' y='41' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>Tahap 1: Identifikasi</text><text x='60' y='54' fill='#FDE047' font-size='8.5' font-weight='bold' text-anchor='middle'>Hasil Diharapkan</text><path d='M 112 46 L 124 46' stroke='#334155' stroke-width='2'/><rect x='126' y='22' width='100' height='48' rx='8' fill='#0F766E'/><text x='176' y='41' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>Tahap 2: Tentukan</text><text x='176' y='54' fill='#FDE047' font-size='8.5' font-weight='bold' text-anchor='middle'>Bukti Asesmen</text><path d='M 228 46 L 240 46' stroke='#334155' stroke-width='2'/><rect x='242' y='22' width='100' height='48' rx='8' fill='#B45309'/><text x='292' y='41' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>Tahap 3: Rancang</text><text x='292' y='54' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>Kegiatan Belajar</text></svg></div>Seorang guru SMK Jurusan Pemasaran akan merancang modul ajar digital marketing menggunakan prinsip <strong>UbD (Backward Design)</strong>. Setelah menetapkan Capaian Pembelajaran dan pemahaman bermakna (<em>enduring understanding</em>) pada Tahap 1, langkah perencanaan yang harus dilakukan guru pada <strong>Tahap 2 sebelum menyusun skenario aktivitas kelas</strong> adalah...",
            ans: "Menentukan bukti penilaian autentik (seperti tugas kinerja merancang kampanye iklan digital berbasis data analitik dan rubrik penilaiannya) yang menunjukkan siswa benar-benar mencapai pemahaman tersebut",
            opts: cleanAndValidateOptions([
                { text: "Menentukan bukti penilaian autentik (seperti tugas kinerja merancang kampanye iklan digital berbasis data analitik dan rubrik penilaiannya) yang menunjukkan siswa benar-benar mencapai pemahaman tersebut", score: 1 },
                { text: "Memilih permainan pemecah kebekuan (ice breaking) dan video hiburan untuk mengisi menit awal pelajaran", score: 0 },
                { text: "Menyusun daftar halaman buku teks yang akan dirangkum oleh peserta didik pada setiap pertemuan", score: 0 },
                { text: "Membagi kelompok duduk peserta didik berdasarkan urutan nomor induk siswa di buku presensi", score: 0 },
                { text: "Menentukan jumlah soal pilihan ganda hafalan yang akan diujikan pada akhir tahun ajaran", score: 0 }
            ]),
            exp: "Ciri khas <strong>Understanding by Design (UbD)</strong> adalah alur mundur (<em>Backward Design</em>): setelah menetapkan hasil belajar yang diharapkan (Tahap 1), guru menetapkan <strong>bukti asesmen autentik dan rubriknya (Tahap 2)</strong> terlebih dahulu agar seluruh aktivitas pembelajaran (Tahap 3) terarah pada pencapaian bukti kompetensi tersebut.",
            cat: "Pedagogik - Perencanaan Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (ENAM ASPEK PEMAHAMAN UbD):</strong><br>Dalam kerangka <em>Understanding by Design</em> (UbD), peserta didik dikatakan memiliki pemahaman mendalam (<em>deep understanding</em>) apabila mampu menunjukkan enam aspek pemahaman: menjelaskan (<em>explain</em>), menafsirkan (<em>interpret</em>), menerapkan (<em>apply</em>), memiliki perspektif (<em>perspective</em>), berempati (<em>empathy</em>), dan memiliki pengetahuan diri (<em>self-knowledge</em>). Pada program keahlian Layanan Perhotelan, tugas asesmen kinerja yang paling mencerminkan aspek <strong>empati (empathy)</strong> dan <strong>penerapan (apply)</strong> adalah...",
            ans: "Melakukan simulasi penanganan keluhan tamu penyandang disabilitas yang mengalami kendala akses kamar dengan sikap penuh kepedulian, bahasa santun, dan solusi layanan sesuai standar operasional hotel",
            opts: cleanAndValidateOptions([
                { text: "Melakukan simulasi penanganan keluhan tamu penyandang disabilitas yang mengalami kendala akses kamar dengan sikap penuh kepedulian, bahasa santun, dan solusi layanan sesuai standar operasional hotel", score: 1 },
                { text: "Menyebutkan daftar klasifikasi tipe kamar hotel beserta ukuran luasnya dalam satuan meter persegi", score: 0 },
                { text: "Menghafalkan sejarah berdirinya jaringan hotel internasional dari abad ke-19 hingga sekarang", score: 0 },
                { text: "Menyalin struktur organisasi departemen tata graha (housekeeping) ke dalam buku catatan", score: 0 },
                { text: "Menghitung tarif sewa kamar setelah dipotong diskon musiman menggunakan kalkulator", score: 0 }
            ]),
            exp: "Aspek <strong>empathy</strong> dalam UbD menuntut kemampuan merasakan dan memahami sudut pandang/kebutuhan orang lain (tamu berkebutuhan khusus), sementara aspek <strong>apply</strong> menuntut penerapan keterampilan layanan secara nyata dalam situasi autentik.",
            cat: "Pedagogik - Perencanaan Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (CONSTRUCTIVE ALIGNMENT JOHN BIGGS):</strong><br>Dalam penelaahan perangkat ajar mata pelajaran Teknik Sepeda Motor, pengawas sekolah menemukan ketidakselarasan berikut: Tujuan Pembelajaran menuntut siswa <em>'mampu mendiagnosis dan memperbaiki gangguan sistem rem hidrolik ABS'</em>, kegiatan belajar di kelas didominasi ceramah dan menyalin gambar komponen rem, sedangkan asesmen akhir berupa 30 soal pilihan ganda mengenai nama-nama komponen rem. Berdasarkan prinsip <strong>Constructive Alignment</strong> dari John Biggs, kelemahan fatal perencanaan tersebut adalah...",
            ans: "Tidak adanya keselarasan konstruktif antara Tujuan Pembelajaran (level mencipta/memecahkan masalah praktik), Aktivitas Pembelajaran (pasif reseptif), dan Tugas Asesmen (hanya menguji ingatan faktual C1)",
            opts: cleanAndValidateOptions([
                { text: "Tidak adanya keselarasan konstruktif antara Tujuan Pembelajaran (level mencipta/memecahkan masalah praktik), Aktivitas Pembelajaran (pasif reseptif), dan Tugas Asesmen (hanya menguji ingatan faktual C1)", score: 1 },
                { text: "Jumlah soal pilihan ganda terlalu sedikit sehingga seharusnya ditambah menjadi 100 butir soal hafalan", score: 0 },
                { text: "Tujuan pembelajaran di SMK seharusnya diturunkan menjadi sekadar mengenal nama komponen saja", score: 0 },
                { text: "Kegiatan ceramah sudah tepat namun seharusnya siswa dilarang menggambar komponen rem di buku", score: 0 },
                { text: "Asesmen praktik bengkel tidak diperlukan apabila siswa sudah memperoleh nilai tinggi pada tes hafalan", score: 0 }
            ]),
            exp: "<strong>Constructive Alignment (John Biggs)</strong> mensyaratkan keselarasan segitiga antara <em>Intended Learning Outcomes</em> (tujuan pembelajaran), <em>Teaching/Learning Activities</em> (aktivitas belajar siswa), dan <em>Assessment Tasks</em> (instrumen penilaian). Jika tujuannya adalah keterampilan mendiagnosis dan memperbaiki (<em>troubleshooting</em>), maka pembelajaran dan asesmennya wajib berupa praktik pemecahan masalah nyata.",
            cat: "Pedagogik - Perencanaan Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PERBAIKAN CONSTRUCTIVE ALIGNMENT):</strong><br>Seorang guru SMK Jurusan Tata Boga menetapkan Tujuan Pembelajaran: <em>'Peserta didik mampu merancang dan memproduksi menu hidangan pembuka (appetizer) sehat rendah gula yang layak jual sesuai standar higienitas industri kuliner.'</em> Agar memenuhi prinsip <strong>Constructive Alignment (John Biggs)</strong>, pasangan aktivitas pembelajaran dan asesmen yang paling selaras adalah...",
            ans: "Aktivitas berupa eksperimen formulasi resep sehat dan praktik produksi di dapur (PjBL), serta asesmen berupa penilaian unjuk kerja proses higienitas, uji organoleptik produk hidangan, dan portofolio perhitungan harga jual",
            opts: cleanAndValidateOptions([
                { text: "Aktivitas berupa eksperimen formulasi resep sehat dan praktik produksi di dapur (PjBL), serta asesmen berupa penilaian unjuk kerja proses higienitas, uji organoleptik produk hidangan, dan portofolio perhitungan harga jual", score: 1 },
                { text: "Aktivitas berupa menonton video acara memasak di televisi dan asesmen berupa tes menjodohkan nama bumbu dapur", score: 0 },
                { text: "Aktivitas berupa membaca buku gizi kuliner dan asesmen berupa meringkas bab karbohidrat dan pemanis buatan", score: 0 },
                { text: "Aktivitas berupa diskusi kelompok tentang sejarah masakan Eropa dan asesmen berupa presentasi salindia", score: 0 },
                { text: "Aktivitas berupa menghafal takaran gram bahan resep dari guru dan asesmen berupa ujian tulis isian singkat", score: 0 }
            ]),
            exp: "Kata kerja operasional <em>merancang dan memproduksi menu layak jual</em> menuntut aktivitas belajar berbasis produksi (<em>learning by doing</em>) dan asesmen autentik yang menilai proses higienitas, kualitas produk (organoleptik), serta kelayakan usaha.",
            cat: "Pedagogik - Perencanaan Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (NINE EVENTS OF INSTRUCTION ROBERT GAGNE):</strong><br>Pada awal pembelajaran praktik pengoperasian mesin bubut konvensional di kelas X SMK, guru menayangkan rekaman video singkat mengenai produk poros presisi berstandar industri dirgantara serta memperlihatkan simulasi risiko kecelakaan apabila benda kerja tidak tercekam kuat, lalu mengajukan pertanyaan pemantik kepada siswa. Berdasarkan model <strong>Nine Events of Instruction</strong> dari Robert Gagne, langkah pertama yang dilakukan guru tersebut adalah...",
            ans: "Gaining Attention (Menarik Perhatian Peserta Didik)",
            opts: cleanAndValidateOptions([
                { text: "Gaining Attention (Menarik Perhatian Peserta Didik)", score: 1 },
                { text: "Assessing Performance (Menilai Kinerja Akhir)", score: 0 },
                { text: "Enhancing Retention and Transfer (Meningkatkan Retensi dan Transfer)", score: 0 },
                { text: "Eliciting Performance (Memunculkan Kinerja Praktik)", score: 0 },
                { text: "Providing Feedback (Memberikan Umpan Balik)", score: 0 }
            ]),
            exp: "Langkah ke-1 dalam <strong>Nine Events of Instruction (Robert Gagne)</strong> adalah <strong>Gaining Attention</strong> (menarik perhatian dan membangkitkan rasa ingin tahu/kesiapan mental siswa) melalui stimulus visual, demonstrasi, atau kasus relevan sebelum menyampaikan tujuan pembelajaran.",
            cat: "Pedagogik - Perencanaan Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (URUTAN EVENTS OF INSTRUCTION GAGNE):</strong><br>Setelah menarik perhatian siswa (Langkah 1) dan menyampaikan tujuan pembelajaran beserta standar keselamatan kerja pengoperasian mikrometer sekrup (Langkah 2), langkah ke-3 yang sistematis menurut <strong>Robert Gagne</strong> sebelum menyajikan cara pembacaan skala nonius mikrometer adalah...",
            ans: "Stimulating Recall of Prior Learning (Merangsang Ingatan terhadap Pengetahuan Prasyarat, seperti konsep pengukuran jangka sorong dan ketelitian bilangan desimal)",
            opts: cleanAndValidateOptions([
                { text: "Stimulating Recall of Prior Learning (Merangsang Ingatan terhadap Pengetahuan Prasyarat, seperti konsep pengukuran jangka sorong dan ketelitian bilangan desimal)", score: 1 },
                { text: "Assessing Performance (Melaksanakan Ujian Akhir Semester secara Tertulis)", score: 0 },
                { text: "Enhancing Retention and Transfer (Menugaskan Proyek Mandiri di Industri)", score: 0 },
                { text: "Providing Corrective Feedback (Mengoreksi Kesalahan Pengukuran Siswa)", score: 0 },
                { text: "Eliciting Performance (Meminta Siswa Mengukur 20 Benda Kerja Tanpa Panduan)", score: 0 }
            ]),
            exp: "Urutan awal <strong>Nine Events of Instruction (Robert Gagne)</strong> adalah: (1) <em>Gaining attention</em>, (2) <em>Informing learners of the objective</em>, (3) <strong>Stimulating recall of prior learning</strong> (mengaktifkan skema prasyarat), dan (4) <em>Presenting the stimulus/content</em>.",
            cat: "Pedagogik - Perencanaan Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (ENHANCING RETENTION & TRANSFER GAGNE):</strong><br>Pada akhir unit pembelajaran akuntansi perpajakan PPh Pasal 21, setelah siswa berhasil mengerjakan latihan perhitungan pajak pegawai tetap dengan benar dan menerima umpan balik guru, guru memberikan studi kasus baru dengan variasi status tanggungan keluarga, tunjangan lembur, dan skema pegawai tidak tetap untuk dikerjakan pada konteks perusahaan jasa yang berbeda. Menurut Robert Gagne, tahap ke-9 dari <em>Nine Events of Instruction</em> yang sedang difasilitasi guru adalah...",
            ans: "Enhancing Retention and Transfer (Meningkatkan Retensi dan Transfer Pengetahuan ke Situasi Baru)",
            opts: cleanAndValidateOptions([
                { text: "Enhancing Retention and Transfer (Meningkatkan Retensi dan Transfer Pengetahuan ke Situasi Baru)", score: 1 },
                { text: "Gaining Attention (Menarik Perhatian Awal Siswa)", score: 0 },
                { text: "Informing Learners of the Objective (Menyampaikan Tujuan Awal)", score: 0 },
                { text: "Presenting the Content (Menyajikan Definisi Awal)", score: 0 },
                { text: "Stimulating Recall of Prior Learning (Mengingat Materi Prasyarat)", score: 0 }
            ]),
            exp: "Langkah terakhir (ke-9) dalam model <strong>Robert Gagne</strong> adalah <strong>Enhancing Retention and Transfer</strong>, yakni membantu peserta didik menginternalisasi pengetahuan jangka panjang dan menerapkannya pada konteks/permasalahan dunia nyata yang bervariasi.",
            cat: "Pedagogik - Perencanaan Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TAKSONOMI BLOOM REVISI - KATA KERJA OPERASIONAL):</strong><br>Dalam menyusun Modul Ajar Teknik Jaringan Komputer dan Telekomunikasi kelas XI, guru ingin merumuskan tujuan pembelajaran pada level kognitif <strong>Menganalisis (C4)</strong> yang sesuai dengan karakteristik kerja teknisi jaringan. Manakah rumusan tujuan berikut yang paling tepat berada pada level C4?",
            ans: "Peserta didik mampu menguraikan dan mengidentifikasi penyebab terputusnya konektivitas antar-subnet berdasarkan hasil pembacaan tabel routing dan perintah tracert",
            opts: cleanAndValidateOptions([
                { text: "Peserta didik mampu menguraikan dan mengidentifikasi penyebab terputusnya konektivitas antar-subnet berdasarkan hasil pembacaan tabel routing dan perintah tracert", score: 1 },
                { text: "Peserta didik mampu menyebutkan kepanjangan dari istilah DHCP, DNS, dan TCP/IP dengan lancar", score: 0 },
                { text: "Peserta didik mampu menjelaskan kembali pengertian alamat IP versi 4 dengan bahasa sendiri", score: 0 },
                { text: "Peserta didik mampu memasang konektor RJ-45 pada kabel UTP mengikuti urutan warna standar T568B", score: 0 },
                { text: "Peserta didik mampu menghafalkan rentang kelas alamat IP privat yang digunakan di laboratorium", score: 0 }
            ]),
            exp: "Level <strong>Menganalisis (C4)</strong> menurut Anderson & Krathwohl mencakup kemampuan memecah informasi ke dalam bagian-bagian komponen dan menentukan hubungan antarbagian atau akar penyebab masalah (<em>differentiating, organizing, attributing</em>), seperti mendiagnosis penyebab kegagalan <em>routing</em> dari data teknis.",
            cat: "Pedagogik - Perencanaan Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (GRASPS MODEL DALAM UbD):</strong><br>Dalam perencanaan asesmen kinerja berbasis <em>Understanding by Design</em> (UbD), Wiggins dan McTighe memperkenalkan akronim <strong>GRASPS</strong> (<em>Goal, Role, Audience, Situation, Product/Performance, Standards</em>). Seorang guru SMK Agribisnis Tanaman merancang tugas proyek: <em>'Anda bertindak sebagai konsultan agronomi muda (Role) yang diminta oleh kelompok tani hortikultura setempat (Audience) untuk mengatasi serangan layu fusarium pada lahan cabai musim hujan (Situation) dengan merancang paket rekomendasi pengendalian hayati terpadu (Goal) dalam bentuk buku saku praktis dan demonstrasi lapangan (Product) yang dinilai berdasarkan efektivitas ilmiah, keamanan lingkungan, dan keterbacaan bahasa (Standards).'</em> Keunggulan utama rancangan tugas GRASPS tersebut dalam pembelajaran vokasi adalah...",
            ans: "Menghadirkan konteks simulasi profesional yang autentik sehingga peserta didik memahami fungsi nyata ilmu kejuruan dalam memecahkan masalah dunia kerja",
            opts: cleanAndValidateOptions([
                { text: "Menghadirkan konteks simulasi profesional yang autentik sehingga peserta didik memahami fungsi nyata ilmu kejuruan dalam memecahkan masalah dunia kerja", score: 1 },
                { text: "Memudahkan guru memberikan nilai tanpa perlu menyusun rubrik kriteria karena penilaian diserahkan ke petani", score: 0 },
                { text: "Menghilangkan kebutuhan pembelajaran teori biologi tanaman di kelas karena siswa langsung terjun bebas", score: 0 },
                { text: "Menyeragamkan satu jawaban tunggal yang harus dihafal seluruh kelompok dari buku paket lama", score: 0 },
                { text: "Mengurangi tanggung jawab individu siswa karena seluruh pekerjaan cukup diwakili oleh satu ketua kelompok", score: 0 }
            ]),
            exp: "Kerangka <strong>GRASPS dalam UbD</strong> menjadikan asesmen kinerja bermakna dan autentik dengan menempatkan peserta didik dalam peran profesional nyata yang menghadapi tantangan spesifik untuk audiens sesungguhnya.",
            cat: "Pedagogik - Perencanaan Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (ESSENTIAL QUESTIONS DALAM UbD):</strong><br>Pada Tahap 1 perencanaan <em>Understanding by Design</em> (UbD), guru merumuskan <strong>Pertanyaan Pemantik Esensial (Essential Questions)</strong> untuk memicu penyelidikan mendalam siswa kelas XI Desain Komunikasi Visual. Manakah pertanyaan berikut yang paling memenuhi kriteria <em>Essential Question</em> menurut UbD?",
            ans: "Bagaimana komposisi visual dan pemilihan tipografi dapat memengaruhi emosi serta keputusan konsumen tanpa menggunakan kata-kata persuasif secara eksplisit?",
            opts: cleanAndValidateOptions([
                { text: "Bagaimana komposisi visual dan pemilihan tipografi dapat memengaruhi emosi serta keputusan konsumen tanpa menggunakan kata-kata persuasif secara eksplisit?", score: 1 },
                { text: "Siapa nama tokoh pencipta jenis huruf Helvetica dan pada tahun berapa huruf tersebut dirilis?", score: 0 },
                { text: "Apa tombol pintasan (shortcut) untuk menggandakan layer pada perangkat lunak pengolah gambar vektor?", score: 0 },
                { text: "Berapa ukuran dimensi kertas standar A4 dalam satuan milimeter menurut standar ISO 216?", score: 0 },
                { text: "Sebutkan tiga warna primer dalam sistem pencampuran warna subtraktif CMYK!", score: 0 }
            ]),
            exp: "Menurut Wiggins & McTighe, <strong>Essential Question</strong> bersifat terbuka (<em>open-ended</em>), memprovokasi pemikiran tingkat tinggi, tidak memiliki satu jawaban faktual tunggal, dan mengarahkan siswa pada inti gagasan besar (<em>big ideas</em>) disiplin ilmu.",
            cat: "Pedagogik - Perencanaan Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (LIMA KAPABILITAS BELAJAR ROBERT GAGNE):</strong><br>Robert Gagne mengklasifikasikan hasil belajar ke dalam lima kategori kapabilitas: <em>Intellectual Skills</em> (keterampilan intelektual), <em>Cognitive Strategies</em> (strategi kognitif), <em>Verbal Information</em> (informasi verbal), <em>Motor Skills</em> (keterampilan motorik), dan <em>Attitudes</em> (sikap). Ketika seorang siswa SMK Teknik Otomotif mampu mengoordinasikan gerakan tangan dan kaki secara halus serta presisi saat melakukan proses penyetelan celah katup mesin (<em>valve clearance</em>) menggunakan <em>feeler gauge</em> dan kunci ring, kapabilitas hasil belajar yang dominan ditunjukkan adalah...",
            ans: "Motor Skills (Keterampilan Motorik)",
            opts: cleanAndValidateOptions([
                { text: "Motor Skills (Keterampilan Motorik)", score: 1 },
                { text: "Verbal Information (Informasi Verbal)", score: 0 },
                { text: "Attitudes (Sikap Afektif)", score: 0 },
                { text: "Declarative Naming (Penamaan Deklaratif)", score: 0 },
                { text: "Rote Recitation (Pelafalan Hafalan)", score: 0 }
            ]),
            exp: "<strong>Motor Skills</strong> menurut <strong>Robert Gagne</strong> adalah kemampuan melaksanakan rangkaian gerakan otot fisik secara terkoordinasi, halus, akurat, dan tepat waktu melalui latihan praktik berulang.",
            cat: "Pedagogik - Perencanaan Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PENGETAHUAN METAKOGNITIF BLOOM REVISI):</strong><br>Pada akhir pembelajaran proyek pembuatan sistem otomasi berbasis mikrokontroler di kelas XII Teknik Elektronika, guru meminta peserta didik menulis jurnal refleksi mengenai strategi <em>debugging</em> mana yang paling efektif mereka gunakan saat menemukan kegagalan sensor, hambatan berpikir apa yang mereka alami, dan bagaimana mereka akan memperbaiki manajemen waktu pada proyek berikutnya. Aktivitas ini secara khusus mengasah dimensi pengetahuan...",
            ans: "Pengetahuan Metakognitif (Metacognitive Knowledge)",
            opts: cleanAndValidateOptions([
                { text: "Pengetahuan Metakognitif (Metacognitive Knowledge)", score: 1 },
                { text: "Pengetahuan Faktual (Factual Knowledge)", score: 0 },
                { text: "Pengetahuan Terminologis (Terminological Knowledge)", score: 0 },
                { text: "Pengetahuan Sensorimotor (Sensory-Motor Knowledge)", score: 0 },
                { text: "Pengetahuan Deklaratif Dasar (Basic Declarative Knowledge)", score: 0 }
            ]),
            exp: "Dalam Taksonomi Bloom Revisi (Anderson & Krathwohl), <strong>Pengetahuan Metakognitif</strong> meliputi pengetahuan strategis, pengetahuan tentang tugas kognitif, dan pengetahuan diri (kesadaran akan kekuatan, kelemahan, serta strategi belajar diri sendiri).",
            cat: "Pedagogik - Perencanaan Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (CONSTRUCTIVE ALIGNMENT & RUBRIK PENILAIAN):</strong><br>Seorang guru Bahasa Inggris untuk Tujuan Khusus (<em>English for Specific Purposes</em>) di SMK Perhotelan menetapkan tujuan pembelajaran: <em>'Peserta didik mampu menangani proses check-in tamu internasional secara lisan dengan bahasa Inggris yang santun, fasih, dan akurat sesuai SOP resepsionis hotel.'</em> Dalam kerangka <strong>Constructive Alignment</strong>, instrumen asesmen yang paling valid untuk mengukur tujuan tersebut adalah...",
            ans: "Tes unjuk kerja simulasi peran (role-play check-in) yang dinilai menggunakan rubrik observasi komunikasi lisan (kelancaran, kesantunan, ketepatan informasi, dan pemahaman menyimak)",
            opts: cleanAndValidateOptions([
                { text: "Tes unjuk kerja simulasi peran (role-play check-in) yang dinilai menggunakan rubrik observasi komunikasi lisan (kelancaran, kesantunan, ketepatan informasi, dan pemahaman menyimak)", score: 1 },
                { text: "Tes pilihan ganda tata bahasa (grammar) sebanyak 50 soal mengenai perubahan bentuk kata kerja pasif", score: 0 },
                { text: "Tugas menerjemahkan brosur pariwisata sepanjang lima halaman menggunakan kamus digital di rumah", score: 0 },
                { text: "Ujian dikte penulisan ejaan nama-nama negara dan mata uang asing secara tertulis", score: 0 },
                { text: "Tes menjodohkan istilah perlengkapan kamar hotel dalam bahasa Inggris dan bahasa Indonesia", score: 0 }
            ]),
            exp: "Sesuai <strong>Constructive Alignment (John Biggs)</strong>, jika kompetensi targetnya adalah keterampilan komunikasi lisan profesional (<em>speaking & listening in context</em>), maka instrumen asesmennya harus mengukur unjuk kerja lisan secara langsung, bukan tes tulis tata bahasa.",
            cat: "Pedagogik - Perencanaan Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (WHERETO ELEMENT DALAM TAHAP 3 UbD):</strong><br>Pada Tahap 3 kerangka <em>Understanding by Design</em> (Wiggins & McTighe), perancangan pengalaman belajar menggunakan prinsip <strong>WHERETO</strong>. Huruf <strong>R</strong> (<em>Rethink, Reflect, Revise</em>) dalam perencanaan pembelajaran praktik bengkel SMK diwujudkan oleh guru melalui kegiatan...",
            ans: "Memberikan kesempatan dan waktu terstruktur bagi peserta didik untuk meninjau ulang hasil uji coba prototipe mereka berdasarkan umpan balik formatif, merefleksikan kelemahannya, dan melakukan revisi perbaikan sebelum penilaian akhir",
            opts: cleanAndValidateOptions([
                { text: "Memberikan kesempatan dan waktu terstruktur bagi peserta didik untuk meninjau ulang hasil uji coba prototipe mereka berdasarkan umpan balik formatif, merefleksikan kelemahannya, dan melakukan revisi perbaikan sebelum penilaian akhir", score: 1 },
                { text: "Langsung mengunci nilai akhir siswa pada percobaan pertama tanpa memberikan kesempatan memperbaiki kesalahan", score: 0 },
                { text: "Mengulang ceramah materi yang sama persis selama tiga pertemuan berturut-turut", score: 0 },
                { text: "Membatasi akses siswa terhadap rubrik penilaian agar kriteria keberhasilan menjadi rahasia guru", score: 0 },
                { text: "Menyeragamkan kecepatan kerja seluruh siswa tanpa memperhatikan perbedaan kesiapan belajar", score: 0 }
            ]),
            exp: "Dalam elemen <strong>WHERETO (UbD)</strong>, huruf <strong>R</strong> (<em>Rethink, Reflect, Revise</em>) menekankan pentingnya siklus refleksi dan revisi berbasis umpan balik agar pemahaman dan karya peserta didik berkembang semakin matang.",
            cat: "Pedagogik - Perencanaan Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PROVIDING LEARNING GUIDANCE GAGNE):</strong><br>Pada langkah ke-5 model pembelajaran <strong>Robert Gagne</strong>, yaitu <em>Providing Learning Guidance</em> (memberikan bimbingan belajar), tindakan paling efektif yang dilakukan guru SMK saat mengajarkan penyusunan laporan arus kas (<em>cash flow statement</em>) metode tidak langsung adalah...",
            ans: "Menyediakan contoh terpecahkan (worked example), penanda visual alur penyesuaian laba bersih, dan pertanyaan pemandu bertahap saat siswa berlatih menyusun laporan",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan contoh terpecahkan (worked example), penanda visual alur penyesuaian laba bersih, dan pertanyaan pemandu bertahap saat siswa berlatih menyusun laporan", score: 1 },
                { text: "Langsung memberikan ujian akhir berdurasi 90 menit tanpa contoh kasus sebelumnya", score: 0 },
                { text: "Meminta siswa mencari sendiri standar akuntansi internasional tanpa arahan maupun petunjuk", score: 0 },
                { text: "Menyampaikan ucapan selamat datang di awal semester dan membacakan tata tertib sekolah", score: 0 },
                { text: "Membagikan rapor hasil belajar semester lalu kepada orang tua wali murid", score: 0 }
            ]),
            exp: "Langkah ke-5 Gagne (<strong>Providing Learning Guidance</strong>) berfokus pada penyediaan petunjuk, analogi, studi kasus terpandu (<em>worked examples</em>), atau alat bantu visual untuk membantu pengkodean semantik ke memori jangka panjang.",
            cat: "Pedagogik - Perencanaan Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PERUMUSAN DEGREE DALAM ABCD):</strong><br>Seorang guru SMK Jurusan Teknik Geomatika merumuskan tujuan pembelajaran: <em>'Dengan menggunakan alat ukur Total Station dan prisma reflektor di lapangan terbuka (C), peserta didik kelas XI Teknik Geomatika (A) mampu melakukan pengukuran poligon tertutup (B) dengan kesalahan penutup sudut maksimal \\( 10''\\sqrt{n} \\) dan ketelitian linier minimal \\( 1 : 5.000 \\) (D).'</em> Penetapan komponen <strong>Degree (D)</strong> menggunakan rumus toleransi pengukuran survei tersebut berfungsi utama untuk...",
            ans: "Menetapkan standar ambang batas kualitas dan akurasi kinerja yang objektif serta terukur sebagai dasar penentuan ketercapaian kompetensi sesuai standar profesi",
            opts: cleanAndValidateOptions([
                { text: "Menetapkan standar ambang batas kualitas dan akurasi kinerja yang objektif serta terukur sebagai dasar penentuan ketercapaian kompetensi sesuai standar profesi", score: 1 },
                { text: "Mempersulit peserta didik agar hanya sedikit siswa yang dapat dinyatakan lulus praktik lapangan", score: 0 },
                { text: "Menggantikan fungsi lembar kerja peserta didik (LKPD) selama kegiatan pengukuran berlangsung", score: 0 },
                { text: "Menentukan jenis alat ukur yang boleh dipinjam dari laboratorium peralatan survei", score: 0 },
                { text: "Mengelompokkan peserta didik berdasarkan kemampuan menghafal rumus trigonometri", score: 0 }
            ]),
            exp: "Komponen <strong>Degree (D)</strong> dalam kaidah ABCD mendefinisikan tingkat kecakapan minimal (akurasi, kecepatan, toleransi kesalahan, atau standar industri) yang menjadi bukti bahwa <em>Behavior</em> telah dikuasai secara memadai.",
            cat: "Pedagogik - Perencanaan Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (LEVEL MENCIPTA C6 BLOOM REVISI):</strong><br>Dalam pembelajaran Projek Kreatif dan Kewirausahaan (PKK) kelas XII SMK, manakah aktivitas berikut yang paling akurat merepresentasikan proses kognitif tertinggi <strong>Mencipta (C6)</strong> menurut Taksonomi Bloom Revisi?",
            ans: "Merancang model bisnis kanvas, mengembangkan purwarupa produk ramah lingkungan berbahan limbah lokal, dan menyusun strategi pemasaran terpadu berdasarkan hasil riset kebutuhan pasar",
            opts: cleanAndValidateOptions([
                { text: "Merancang model bisnis kanvas, mengembangkan purwarupa produk ramah lingkungan berbahan limbah lokal, dan menyusun strategi pemasaran terpadu berdasarkan hasil riset kebutuhan pasar", score: 1 },
                { text: "Membandingkan kelebihan dan kekurangan dua jenis badan usaha (CV dan PT) berdasarkan literatur hukum bisnis", score: 0 },
                { text: "Menghitung harga pokok produksi (HPP) suatu produk menggunakan rumus yang telah dicontohkan guru di papan tulis", score: 0 },
                { text: "Menjelaskan kembali sembilan blok komponen Business Model Canvas menggunakan bahasa sendiri", score: 0 },
                { text: "Menyebutkan ciri-ciri wirausahawan sukses menurut buku teks kewirausahaan nasional", score: 0 }
            ]),
            exp: "<strong>Mencipta (C6)</strong> dalam Taksonomi Bloom Revisi menuntut kemampuan memadukan berbagai elemen untuk membentuk pola, struktur, rancangan, atau produk baru yang orisinal dan fungsional (<em>generating, planning, producing</em>).",
            cat: "Pedagogik - Perencanaan Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (ELICITING PERFORMANCE & PROVIDING FEEDBACK GAGNE):</strong><br>Dalam siklus pembelajaran keterampilan mengoperasikan perangkat lunak akuntansi komputer, setelah guru mendemonstrasikan cara menginput saldo awal dan transaksi jurnal khusus (Langkah 4 & 5 Gagne), guru meminta setiap siswa mencoba menginput satu set transaksi simulasi perusahaan dagang (Langkah 6: <em>Eliciting Performance</em>). Segera setelah siswa selesai, guru memeriksa neraca saldo percobaan siswa dan menunjukkan letak selisih pencatatan beserta cara menelusurinya (Langkah 7: <em>Providing Feedback</em>). Mengapa jeda waktu antara Langkah 6 dan Langkah 7 harus dibuat sesingkat mungkin?",
            ans: "Agar kesalahan prosedural segera terkoreksi sebelum terinternalisasi menjadi kebiasaan keliru dalam memori jangka panjang peserta didik",
            opts: cleanAndValidateOptions([
                { text: "Agar kesalahan prosedural segera terkoreksi sebelum terinternalisasi menjadi kebiasaan keliru dalam memori jangka panjang peserta didik", score: 1 },
                { text: "Agar guru tidak perlu menyimpan berkas pekerjaan siswa untuk keperluan evaluasi berikutnya", score: 0 },
                { text: "Agar peserta didik yang lambat bekerja segera mendapat hukuman pengurangan nilai harian", score: 0 },
                { text: "Agar waktu pelajaran cepat selesai dan siswa dapat pulang lebih awal dari jadwal sekolah", score: 0 },
                { text: "Agar seluruh siswa menyalin hasil neraca saldo milik teman yang duduk di sebelahnya", score: 0 }
            ]),
            exp: "Menurut <strong>Robert Gagne</strong>, umpan balik informatif yang diberikan segera setelah siswa mempraktikkan kinerja (<em>Eliciting Performance</em>) sangat krusial untuk memperkuat jalur pemrosesan yang benar dan mencegah konsolidasi kesalahan.",
            cat: "Pedagogik - Perencanaan Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (SINTESIS PERENCANAAN PEMBELAJARAN VOKASI):</strong><br>Seorang guru SMK merancang modul ajar lintas elemen dengan alur berikut: (1) Menetapkan kompetensi lulusan dan asesmen kinerja proyek riil berstandar industri terlebih dahulu (<strong>UbD</strong>); (2) Menyelaraskan aktivitas praktik dan rubrik penilaian secara konsisten dengan tujuan (<strong>Constructive Alignment</strong>); (3) Menyusun skenario pembelajaran tiap pertemuan dari menarik perhatian, mengaktifkan pengetahuan awal, bimbingan bertahap, hingga transfer proyek (<strong>Gagne</strong>); serta (4) Memberikan dukungan bertahap sesuai kesiapan siswa (<strong>Vygotsky</strong>). Dampak utama dari integrasi kerangka perencanaan pembelajaran tersebut terhadap kualitas pembelajaran di SMK adalah...",
            ans: "Terciptanya pembelajaran vokasi yang terstruktur secara sistematis, bermakna, berpusat pada peserta didik, dan menjamin ketercapaian kompetensi kerja secara autentik dan terukur",
            opts: cleanAndValidateOptions([
                { text: "Terciptanya pembelajaran vokasi yang terstruktur secara sistematis, bermakna, berpusat pada peserta didik, dan menjamin ketercapaian kompetensi kerja secara autentik dan terukur", score: 1 },
                { text: "Meningkatnya ketebalan dokumen administrasi perangkat ajar guru meskipun tidak pernah diterapkan di kelas", score: 0 },
                { text: "Tergantikannya seluruh kegiatan praktik bengkel dengan kuliah teori abstrak selama tiga tahun penuh", score: 0 },
                { text: "Menyeragamkan kemampuan seluruh peserta didik tanpa mempertimbangkan perbedaan kesiapan maupun gaya belajar", score: 0 },
                { text: "Menghilangkan peran asesmen formatif selama proses pembelajaran karena seluruh fokus diarahkan ke ujian akhir", score: 0 }
            ]),
            exp: "Perpaduan <strong>UbD</strong> (kejelasan tujuan dan bukti hasil), <strong>Constructive Alignment</strong> (keselarasan tujuan-aktivitas-asesmen), <strong>Gagne</strong> (sistematika peristiwa instruksional), dan <strong>Vygotsky</strong> (<em>scaffolding</em> dalam ZPD) menghasilkan rancangan pembelajaran SMK yang utuh, terukur, dan berdampak tinggi bagi kesiapan kerja lulusan.",
            cat: "Pedagogik - Perencanaan Pembelajaran"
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
        // =========================================================================
        // BAGIAN 1: MODEL & STRATEGI PEMBELAJARAN (PBL, PjBL, DISCOVERY, JIGSAW, CTL, FLIPPED, TEMATIK) (SOAL 1 - 32)
        // =========================================================================
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PROBLEM-BASED LEARNING / PBL - ORIENTASI MASALAH):</strong><br>Pada mata pelajaran Konsentrasi Keahlian Teknik Kendaraan Ringan kelas XI, guru membuka pembelajaran dengan membawa peserta didik mengamati sebuah kendaraan praktik yang mesinnya sering mengalami <em>overheating</em> saat berjalan pelan di kemacetan meskipun kipas radiator berputar normal. Guru tidak langsung menyebutkan komponen yang rusak, melainkan meminta kelompok peserta didik merumuskan hipotesis diagnosis, membagi tugas pencarian data teknis, dan melakukan pengujian tekanan sistem pendingin. Langkah pertama yang dilakukan guru dalam sintaks <em>Problem-Based Learning</em> (PBL) tersebut adalah...",
            ans: "Orientasi peserta didik pada masalah autentik yang tidak terstruktur (ill-structured problem) di dunia kerja",
            opts: cleanAndValidateOptions([
                { text: "Orientasi peserta didik pada masalah autentik yang tidak terstruktur (ill-structured problem) di dunia kerja", score: 1 },
                { text: "Menganalisis dan mengevaluasi proses pemecahan masalah setelah perbaikan selesai dilakukan", score: 0 },
                { text: "Mengembangkan dan menyajikan hasil karya berupa laporan perbaikan kepada bengkel mitra", score: 0 },
                { text: "Memberikan ceramah tuntas mengenai cara kerja termostat dan tutup radiator sebelum siswa melihat mesin", score: 0 },
                { text: "Melakukan penilaian sumatif tertulis terhadap hafalan spesifikasi tekanan tutup radiator", score: 0 }
            ]),
            exp: "Sintaks <strong>Problem-Based Learning (PBL)</strong> diawali dengan <strong>Orientasi Peserta Didik pada Masalah</strong>, yaitu menyajikan situasi masalah nyata dan kompleks yang memicu rasa ingin tahu serta mendorong siswa merumuskan pertanyaan investigasi secara mandiri.",
            cat: "Pedagogik - Model & Strategi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PERBEDAAN MENDASAR PBL DAN PjBL DI SMK):</strong><br>Perhatikan perbandingan dua skenario pembelajaran pada Program Keahlian Agribisnis Tanaman Pangan dan Hortikultura berikut:<br>• <strong>Skenario A:</strong> Siswa menyelidiki kasus serangan hama wereng cokelat yang menurunkan panen padi desa mitra sebesar \\( 40\\% \\), menganalisis faktor ekosistem, dan merekomendasikan solusi pengendalian.<br>• <strong>Skenario B:</strong> Selama 6 minggu, siswa merancang, membangun, menguji coba, dan memasarkan instalasi hidroponik sistem <em>Nutrient Film Technique</em> (NFT) bertenaga surya untuk menghasilkan selada organik siap jual.<br>Berdasarkan karakteristik pedagogisnya, perbedaan utama antara Skenario A (PBL) dan Skenario B (PjBL) terletak pada...",
            ans: "Skenario A berfokus pada proses penyelidikan untuk memecahkan suatu permasalahan kompleks, sedangkan Skenario B berfokus pada perancangan hingga penciptaan produk nyata yang memiliki nilai guna dan standar mutu tertentu dalam rentang waktu terstruktur",
            opts: cleanAndValidateOptions([
                { text: "Skenario A berfokus pada proses penyelidikan untuk memecahkan suatu permasalahan kompleks, sedangkan Skenario B berfokus pada perancangan hingga penciptaan produk nyata yang memiliki nilai guna dan standar mutu tertentu dalam rentang waktu terstruktur", score: 1 },
                { text: "Skenario A hanya boleh dilakukan secara individu di ruang kelas, sedangkan Skenario B wajib dikerjakan tanpa bimbingan guru", score: 0 },
                { text: "Skenario A tidak memerlukan pengetahuan ilmiah sama sekali, sedangkan Skenario B hanya menguji keterampilan hafalan", score: 0 },
                { text: "Skenario A selalu menghasilkan barang komersial, sedangkan Skenario B selalu berakhir pada ujian pilihan ganda", score: 0 },
                { text: "Skenario A melarang penggunaan sumber belajar digital, sedangkan Skenario B melarang kerja sama kelompok", score: 0 }
            ]),
            exp: "<strong>Problem-Based Learning (PBL)</strong> berpusat pada investigasi dan solusi atas masalah terbuka (<em>inquiry-driven problem solving</em>), sedangkan <strong>Project-Based Learning (PjBL)</strong> menekankan siklus perancangan, jadwal produksi, dan penciptaan artefak/produk autentik (<em>product-driven learning</em>).",
            cat: "Pedagogik - Model & Strategi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (SINTAKS PROJECT-BASED LEARNING / PjBL):</strong><br>Perhatikan diagram alur 6 langkah <em>Project-Based Learning</em> (Lucas Educational Research / Kemendikbudristek) pada Program Keahlian Teknik Elektronika Industri berikut:<div style='margin: 12px 0; text-align: center;'><svg width='350' height='110' viewBox='0 0 350 110' xmlns='http://www.w3.org/2000/svg'><rect x='8' y='12' width='102' height='36' rx='6' fill='#1E3A8A'/><text x='59' y='28' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>1. Pertanyaan</text><text x='59' y='39' fill='#FDE047' font-size='8' font-weight='bold' text-anchor='middle'>Mendasar</text><path d='M 112 30 L 122 30' stroke='#334155' stroke-width='2'/><rect x='124' y='12' width='102' height='36' rx='6' fill='#1D4ED8'/><text x='175' y='28' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>2. Mendesain</text><text x='175' y='39' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>Perencanaan Proyek</text><path d='M 228 30 L 238 30' stroke='#334155' stroke-width='2'/><rect x='240' y='12' width='102' height='36' rx='6' fill='#0369A1'/><text x='291' y='28' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>3. Menyusun</text><text x='291' y='39' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>Jadwal Pembuatan</text><path d='M 291 50 L 291 60' stroke='#334155' stroke-width='2'/><rect x='240' y='62' width='102' height='36' rx='6' fill='#047857'/><text x='291' y='78' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>4. Memonitor</text><text x='291' y='89' fill='#FDE047' font-size='8' font-weight='bold' text-anchor='middle'>Keaktifan &amp; Progres</text><path d='M 238 80 L 228 80' stroke='#334155' stroke-width='2'/><rect x='124' y='62' width='102' height='36' rx='6' fill='#B45309'/><text x='175' y='78' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>5. Menguji</text><text x='175' y='89' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>Hasil Produk</text><path d='M 122 80 L 112 80' stroke='#334155' stroke-width='2'/><rect x='8' y='62' width='102' height='36' rx='6' fill='#7E22CE'/><text x='59' y='78' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>6. Evaluasi</text><text x='59' y='89' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>Pengalaman Belajar</text></svg></div>Ketika kelompok siswa sedang merakit sistem kendali penyiram tanaman otomatis berbasis IoT di minggu kedua, guru berkeliling menggunakan lembar observasi keterlaksanaan <em>milestone</em>, memeriksa kualitas penyolderan, dan memberikan umpan balik atas kendala kalibrasi sensor kelembapan tanah. Aktivitas guru ini merupakan implementasi langkah ke-4 PjBL, yaitu...",
            ans: "Memonitor keaktifan peserta didik dan perkembangan proyek secara berkala menggunakan rubrik kemajuan",
            opts: cleanAndValidateOptions([
                { text: "Memonitor keaktifan peserta didik dan perkembangan proyek secara berkala menggunakan rubrik kemajuan", score: 1 },
                { text: "Menentukan pertanyaan mendasar yang memicu rasa ingin tahu siswa di awal semester", score: 0 },
                { text: "Menguji hasil akhir produk di hadapan penguji eksternal dari dunia industri", score: 0 },
                { text: "Mengevaluasi pengalaman belajar keseluruhan setelah proyek dipamerkan", score: 0 },
                { text: "Menyusun kesepakatan linimasa dan pembagian tugas awal sebelum alat dibeli", score: 0 }
            ]),
            exp: "Pada langkah ke-4 PjBL (<strong>Memonitor Keaktifan dan Perkembangan Proyek</strong>), guru berperan aktif sebagai fasilitator dan mentor yang memantau kemajuan tiap tahapan (<em>milestones</em>), memastikan prosedur K3 dipatuhi, serta membantu siswa mengatasi hambatan teknis sebelum terlambat.",
            cat: "Pedagogik - Model & Strategi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEACHING FACTORY SEBAGAI IMPLEMENTASI PjBL DI SMK):</strong><br>Sebuah SMK Jurusan Teknik Pemesinan menerima pesanan pembuatan 50 unit poros berulir standar dari bengkel mitra industri lokal. Guru mengintegrasikan pesanan riil tersebut ke dalam pembelajaran kelas XI dengan membagi siswa dalam divisi gambar CAD, divisi persiapan bahan, divisi operator mesin bubut CNC, dan divisi kendali mutu (<em>Quality Control</em>) menggunakan mikrometer dan mal ulir. Keunggulan utama pembelajaran PjBL berbasis <em>Teaching Factory</em> ini adalah...",
            ans: "Menghadirkan standar mutu, tenggat waktu, budaya kerja 5R, dan tekanan akurasi industri sesungguhnya ke dalam proses belajar peserta didik",
            opts: cleanAndValidateOptions([
                { text: "Menghadirkan standar mutu, tenggat waktu, budaya kerja 5R, dan tekanan akurasi industri sesungguhnya ke dalam proses belajar peserta didik", score: 1 },
                { text: "Menjadikan peserta didik sebagai tenaga kerja murah tanpa perlu mengaitkannya dengan Capaian Pembelajaran", score: 0 },
                { text: "Menghapuskan kegiatan refleksi dan evaluasi proses belajar karena fokus utama hanya pada keuntungan finansial", score: 0 },
                { text: "Menugaskan satu jenis pekerjaan yang sama terus-menerus kepada satu siswa tanpa rotasi kompetensi", score: 0 },
                { text: "Menghilangkan asesmen formatif selama proses produksi berlangsung", score: 0 }
            ]),
            exp: "<strong>Teaching Factory (TeFa)</strong> memadukan model PjBL dengan standar produksi/jasa industri nyata sehingga peserta didik memperoleh pengalaman kerja autentik, disiplin mutu, kolaborasi tim, dan kesiapan kerja langsung.",
            cat: "Pedagogik - Model & Strategi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (SINTAKS DISCOVERY LEARNING - VERIFICATION):</strong><br>Dalam pembelajaran Kimia Terapan di kelas X Teknik Kimia Industri, guru menerapkan model <em>Discovery Learning</em> pada topik faktor-faktor yang memengaruhi laju reaksi korosi besi. Setelah siswa merumuskan dugaan sementara (<em>Problem Statement</em>), melakukan percobaan perendaman paku besi pada berbagai larutan selama 3 hari (<em>Data Collection</em>), dan mengolah tabel hasil pengamatan massa paku yang berkarat (<em>Data Processing</em>), langkah selanjutnya yang wajib difasilitasi guru sebelum menarik simpulan umum adalah...",
            ans: "Verification (Pembuktian), yakni membimbing peserta didik memeriksa secara cermat kebenaran hipotesis awal dengan membandingkan hasil pengolahan data percobaan terhadap konsep literatur ilmiah",
            opts: cleanAndValidateOptions([
                { text: "Verification (Pembuktian), yakni membimbing peserta didik memeriksa secara cermat kebenaran hipotesis awal dengan membandingkan hasil pengolahan data percobaan terhadap konsep literatur ilmiah", score: 1 },
                { text: "Stimulation (Pemberian Rangsangan), yakni menayangkan foto jembatan runtuh akibat karat di awal pelajaran", score: 0 },
                { text: "Generalization (Menarik Simpulan), yakni langsung menetapkan hukum kimia tanpa mengecek validitas data", score: 0 },
                { text: "Rote Drilling (Latihan Hafalan), yakni mengulang pembacaan tabel potensial reduksi standar", score: 0 },
                { text: "Summative Testing (Ujian Akhir), yakni menutup laboratorium tanpa pembahasan hasil praktikum", score: 0 }
            ]),
            exp: "Urutan 6 sintaks <strong>Discovery Learning</strong> adalah: (1) <em>Stimulation</em>, (2) <em>Problem Statement</em>, (3) <em>Data Collection</em>, (4) <em>Data Processing</em>, (5) <strong>Verification (Pembuktian)</strong>, dan (6) <em>Generalization</em>. Tahap <em>Verification</em> krusial agar siswa menguji apakah hipotesisnya terbukti atau perlu direvisi berdasarkan bukti empiris dan teori.",
            cat: "Pedagogik - Model & Strategi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (DISCOVERY LEARNING VS INQUIRY TERBIMBING):</strong><br>Seorang guru SMK Jurusan Desain Pemodelan dan Informasi Bangunan (DPIB) meminta siswa menyelidiki hubungan antara rasio campuran air-semen (<em>water-cement ratio</em>) terhadap kuat tekan beton menggunakan benda uji kubus. Guru telah menyiapkan prosedur uji tekan dan tabel variabel yang harus diukur, namun tidak memberi tahu nilai rasio optimal sehingga siswa menemukannya sendiri melalui pengujian. Strategi ini efektif digunakan di SMK karena...",
            ans: "Membantu peserta didik membangun pemahaman konseptual yang mendalam melalui penyelidikan empiris sekaligus tetap menjaga keamanan prosedur penggunaan alat uji laboratorium",
            opts: cleanAndValidateOptions([
                { text: "Membantu peserta didik membangun pemahaman konseptual yang mendalam melalui penyelidikan empiris sekaligus tetap menjaga keamanan prosedur penggunaan alat uji laboratorium", score: 1 },
                { text: "Membiarkan peserta didik mengoperasikan mesin uji tekan hidrolik tanpa panduan keselamatan apa pun", score: 0 },
                { text: "Menjamin seluruh kelompok memperoleh angka kuat tekan yang identik tanpa perlu melakukan pengujian fisik", score: 0 },
                { text: "Menghemat waktu belajar karena guru langsung mendiktekan kesimpulan akhir di papan tulis", score: 0 },
                { text: "Menghilangkan kebutuhan diskusi kelompok karena setiap siswa bekerja secara terpisah", score: 0 }
            ]),
            exp: "Pada lingkungan laboratorium/bengkel SMK yang memiliki standar keselamatan alat berat, <strong>Guided Discovery Learning</strong> memberikan struktur prosedur keselamatan yang jelas sambil tetap memberi ruang bagi siswa untuk menemukan prinsip ilmiah secara mandiri.",
            cat: "Pedagogik - Model & Strategi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (MODEL PEMBELAJARAN KOOPERATIF JIGSAW):</strong><br>Perhatikan skema pengorganisasian kelas dengan model kooperatif <strong>Jigsaw</strong> pada mata pelajaran Anatomi Fisiologi Tubuh Manusia kelas X Asisten Keperawatan berikut:<div style='margin: 12px 0; text-align: center;'><svg width='340' height='120' viewBox='0 0 340 120' xmlns='http://www.w3.org/2000/svg'><rect x='15' y='12' width='125' height='38' rx='6' fill='#4338CA'/><text x='77' y='28' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>Kelompok Asal (Home)</text><text x='77' y='41' fill='#E0E7FF' font-size='7.5' text-anchor='middle'>Anggota A1, A2, A3, A4</text><path d='M 145 31 L 195 31' stroke='#1E293B' stroke-width='2'/><text x='170' y='24' fill='#0F172A' font-size='7.5' font-weight='bold' text-anchor='middle'>Pecah</text><rect x='200' y='12' width='125' height='38' rx='6' fill='#047857'/><text x='262' y='28' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>Kelompok Ahli (Expert)</text><text x='262' y='41' fill='#D1FAE5' font-size='7.5' text-anchor='middle'>Bahas 1 Sistem Organ Spesifik</text><path d='M 262 52 L 262 72 L 77 72 L 77 54' stroke='#B45309' stroke-width='2' fill='none'/><text x='170' y='67' fill='#B45309' font-size='8' font-weight='bold' text-anchor='middle'>Kembali Mengajar Teman di Kelompok Asal</text><rect x='75' y='82' width='190' height='28' rx='6' fill='#FEF3C7' stroke='#D97706' stroke-width='1.5'/><text x='170' y='99' fill='#78350F' font-size='8.5' font-weight='bold' text-anchor='middle'>Kuis Individu &amp; Skor Peningkatan Tim</text></svg></div>Dalam pelaksanaan model <strong>Jigsaw</strong> tersebut, mekanisme utama yang menjamin munculnya <em>positive interdependence</em> (ketergantungan positif) dan <em>individual accountability</em> (akuntabilitas individu) adalah...",
            ans: "Setiap anggota kelompok asal hanya mempelajari satu subtopik mendalam di kelompok ahli sehingga teman satu kelompoknya bergantung pada penjelasannya, lalu setiap siswa tetap diuji secara individual pada kuis seluruh materi",
            opts: cleanAndValidateOptions([
                { text: "Setiap anggota kelompok asal hanya mempelajari satu subtopik mendalam di kelompok ahli sehingga teman satu kelompoknya bergantung pada penjelasannya, lalu setiap siswa tetap diuji secara individual pada kuis seluruh materi", score: 1 },
                { text: "Satu orang ketua kelompok ahli mengerjakan seluruh soal kuis untuk mewakili nilai seluruh anggota kelompok asal", score: 0 },
                { text: "Setiap kelompok asal membahas materi yang berbeda dan tidak pernah saling berbagi informasi", score: 0 },
                { text: "Guru menyampaikan seluruh subtopik melalui ceramah satu arah sementara kelompok ahli hanya mendengarkan", score: 0 },
                { text: "Penilaian akhir hanya diambil dari kecepatan kelompok berpindah tempat duduk tanpa kuis pemahaman", score: 0 }
            ]),
            exp: "Esensi <strong>Jigsaw (Elliot Aronson)</strong> adalah pembagian penguasaan materi di <strong>Kelompok Ahli (Expert Group)</strong> diikuti tanggung jawab mengajarkannya kembali kepada rekan di <strong>Kelompok Asal (Home Group)</strong>, lalu diakhiri kuis individual yang mencakup seluruh bagian materi.",
            cat: "Pedagogik - Model & Strategi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (ANTISIPASI KENDALA JIGSAW DI KELAS SMK):</strong><br>Saat menerapkan model kooperatif <em>Jigsaw</em> pada materi sistem operasi jaringan (Linux Server, Windows Server, Mikrotik RouterOS, dan Keamanan Jaringan), guru mendapati bahwa seorang siswa berkemampuan rendah di kelompok ahli kesulitan memahami konsep dan khawatir salah menjelaskan saat kembali ke kelompok asal. Intervensi pedagogis terbaik yang dapat dilakukan guru sebelum kelompok ahli bubar adalah...",
            ans: "Memfasilitasi penyusunan lembar ringkasan terpandu bersama-sama di dalam setiap kelompok ahli dan melakukan pengecekan pemahaman lintas anggota kelompok ahli sebelum mereka kembali ke kelompok asal",
            opts: cleanAndValidateOptions([
                { text: "Memfasilitasi penyusunan lembar ringkasan terpandu bersama-sama di dalam setiap kelompok ahli dan melakukan pengecekan pemahaman lintas anggota kelompok ahli sebelum mereka kembali ke kelompok asal", score: 1 },
                { text: "Mengeluarkan siswa tersebut dari kelompok ahli dan memintanya menyalin buku paket sendirian di perpustakaan", score: 0 },
                { text: "Menggantikan peran siswa tersebut dengan guru yang berkeliling menjelaskan materi ke seluruh kelompok asal", score: 0 },
                { text: "Membatalkan penggunaan model Jigsaw dan kembali ke metode ceramah klasikal hingga akhir semester", score: 0 },
                { text: "Memberikan pengurangan poin kepada kelompok asal yang memiliki anggota berkemampuan awal rendah", score: 0 }
            ]),
            exp: "Dalam praktik terbaik <strong>Jigsaw</strong>, guru mendampingi diskusi di <strong>kelompok ahli</strong> untuk memastikan setiap anggota ahli (termasuk siswa yang membutuhkan bantuan lebih) memiliki catatan/peta konsep yang akurat sebelum kembali mengajar di kelompok asal.",
            cat: "Pedagogik - Model & Strategi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (CONTEXTUAL TEACHING AND LEARNING / CTL):</strong><br>Seorang guru Matematika SMK kelas X Jurusan Akuntansi mengajarkan konsep baris dan deret aritmetika maupun geometri dengan membawa studi kasus nyata perhitungan penyusutan nilai aset mesin pabrik metode garis lurus (\\( D = \\frac{\\text{Harga Perolehan} - \\text{Nilai Residu}}{n} \\)) dan pertumbuhan bunga majemuk tabungan investasi UMKM lokal (\\( M_n = M_0 (1 + i)^n \\)). Pendekatan ini mencerminkan komponen utama <em>Contextual Teaching and Learning</em> (CTL), yaitu...",
            ans: "Constructivism dan Authentic Assessment dengan mengaitkan konsep abstrak matematika secara langsung pada konteks nyata bidang keahlian dan kehidupan ekonomi peserta didik",
            opts: cleanAndValidateOptions([
                { text: "Constructivism dan Authentic Assessment dengan mengaitkan konsep abstrak matematika secara langsung pada konteks nyata bidang keahlian dan kehidupan ekonomi peserta didik", score: 1 },
                { text: "Drill and Practice mekanis dengan memberikan 50 soal deret angka abstrak tanpa konteks aplikasi", score: 0 },
                { text: "Isolated Disciplinary Teaching yang memisahkan pelajaran matematika sepenuhnya dari kompetensi kejuruan akuntansi", score: 0 },
                { text: "Passive Lecture di mana guru membuktikan teorema aljabar tanpa melibatkan analisis kasus keuangan", score: 0 },
                { text: "Rote Formula Memorization agar siswa menghafal rumus tanpa mengetahui makna variabel ekonomi di dalamnya", score: 0 }
            ]),
            exp: "<strong>Contextual Teaching and Learning (CTL)</strong> membantu guru mengaitkan materi akademik dengan situasi dunia nyata siswa (<em>real-world context</em>) dan bidang keahliannya sehingga siswa menemukan makna dan kegunaan praktis dari pengetahuan yang dipelajari.",
            cat: "Pedagogik - Model & Strategi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TUJUH KOMPONEN UTAMA CTL):</strong><br>Dalam pembelajaran Praktik Pemasaran Ritel di SMK, guru mengajak peserta didik melakukan observasi langsung ke minimarket dan pasar tradisional di sekitar sekolah untuk menganalisis strategi penataan produk (<em>visual merchandising</em>), penetapan harga psikologis, dan pelayanan kasir, kemudian siswa memodelkan tata letak toko mini di sekolah. Tujuh komponen utama <strong>CTL</strong> yang terintegrasi secara utuh dalam kegiatan ini meliputi...",
            ans: "Konstruktivisme, Inkuiri (menemukan), Bertanya (questioning), Masyarakat Belajar (learning community), Pemodelan (modeling), Refleksi, dan Penilaian Autentik",
            opts: cleanAndValidateOptions([
                { text: "Konstruktivisme, Inkuiri (menemukan), Bertanya (questioning), Masyarakat Belajar (learning community), Pemodelan (modeling), Refleksi, dan Penilaian Autentik", score: 1 },
                { text: "Ceramah, Dikte, Menghafal, Menyalin, Ujian Pilihan Ganda, Peringkat Kelas, dan Hukuman", score: 0 },
                { text: "Stimulasi, Pengondisian Klasik, Penguatan Negatif, Pemadaman, Generalisasi Stimulus, dan Diskriminasi", score: 0 },
                { text: "Sensorimotor, Praoperasional, Operasional Konkret, Operasional Formal, Asimilasi, dan Akomodasi", score: 0 },
                { text: "Mengingat, Memahami, Menerapkan, Menganalisis, Mengevaluasi, Mencipta, dan Metakognisi", score: 0 }
            ]),
            exp: "Tujuh pilar/komponen utama dalam <strong>Contextual Teaching and Learning (CTL)</strong> adalah: (1) Konstruktivisme, (2) Inkuiri, (3) Bertanya (<em>Questioning</em>), (4) Masyarakat Belajar (<em>Learning Community</em>), (5) Pemodelan (<em>Modeling</em>), (6) Refleksi (<em>Reflection</em>), dan (7) Penilaian Autentik (<em>Authentic Assessment</em>).",
            cat: "Pedagogik - Model & Strategi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (FLIPPED CLASSROOM DI BENGKEL SMK):</strong><br>Guru mata pelajaran Teknik Pengelasan SMAW sering kehabisan waktu praktik di bengkel karena 60 menit pertama selalu habis dipakai untuk menjelaskan teori jenis elektroda, polaritas arus AC/DC, dan prosedur keselamatan kerja. Guru kemudian menerapkan strategi <strong>Flipped Classroom</strong>: siswa menonton video demonstrasi interaktif berdurasi 12 menit dan menjawab kuis pemahaman konsep di LMS sebelum masuk bengkel, sehingga waktu tatap muka di bengkel sepenuhnya digunakan untuk praktik mengelas dan bimbingan individual. Manfaat pedagogis utama dari penerapan <em>Flipped Classroom</em> pada kasus ini adalah...",
            ans: "Mengoptimalkan waktu tatap muka di bengkel untuk aktivitas kognitif dan psikomotorik tingkat tinggi (aplikasi, analisis cacat las, dan bimbingan personal) karena transfer pengetahuan dasar telah terjadi secara fleksibel sebelum kelas",
            opts: cleanAndValidateOptions([
                { text: "Mengoptimalkan waktu tatap muka di bengkel untuk aktivitas kognitif dan psikomotorik tingkat tinggi (aplikasi, analisis cacat las, dan bimbingan personal) karena transfer pengetahuan dasar telah terjadi secara fleksibel sebelum kelas", score: 1 },
                { text: "Mengurangi beban kerja guru di bengkel karena guru tidak perlu lagi membimbing maupun mengawasi siswa saat mengelas", score: 0 },
                { text: "Menghilangkan kewajiban peserta didik untuk memahami teori dasar keselamatan kerja sebelum menyalakan mesin las", score: 0 },
                { text: "Menggantikan seluruh jam praktik bengkel dengan menonton video pembelajaran dari rumah masing-masing", score: 0 },
                { text: "Menghukum peserta didik yang tidak memiliki kuota internet dengan melarangnya mengikuti ujian praktik", score: 0 }
            ]),
            exp: "Model <strong>Flipped Classroom</strong> membalik struktur tradisional: pemaparan materi konseptual dasar (C1–C2 Bloom) dilakukan secara asinkron sebelum kelas melalui video/bahan ajar digital, sehingga waktu tatap muka berharga di bengkel/kelas difokuskan pada pendampingan aktif tingkat tinggi (C3–C6 dan keterampilan psikomotorik).",
            cat: "Pedagogik - Model & Strategi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (SOLUSI KESENJANGAN AKSES PADA FLIPPED CLASSROOM):</strong><br>Ketika menerapkan <em>Flipped Classroom</em> pada kelas X SMK Perhotelan, guru menemukan bahwa 5 dari 32 peserta didik mengalami keterbatasan akses internet dan gawai di rumah sehingga kesulitan menonton video materi <em>making bed</em> sebelum pertemuan praktik. Tindakan solutif guru agar penerapan <em>Flipped Classroom</em> tetap adil dan efektif adalah...",
            ans: "Menyediakan file video dan bahan bacaan luring (offline) yang dapat disalin di komputer perpustakaan/laboratorium sekolah serta menyediakan waktu 15 menit stasiun belajar mandiri di awal sesi bagi siswa yang terkendala akses rumah",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan file video dan bahan bacaan luring (offline) yang dapat disalin di komputer perpustakaan/laboratorium sekolah serta menyediakan waktu 15 menit stasiun belajar mandiri di awal sesi bagi siswa yang terkendala akses rumah", score: 1 },
                { text: "Langsung memberikan nilai nol pada tugas pra-kelas dan melarang kelima siswa tersebut mengikuti praktik", score: 0 },
                { text: "Memaksa orang tua kelima siswa tersebut membeli paket data berkecepatan tinggi dalam waktu satu hari", score: 0 },
                { text: "Menghentikan seluruh inovasi pembelajaran digital dan kembali ke metode dikte papan tulis untuk semua siswa", score: 0 },
                { text: "Membiarkan kelima siswa tersebut langsung praktik melipat seprai tanpa mengetahui prosedur sama sekali", score: 0 }
            ]),
            exp: "Penerapan <strong>Flipped Classroom</strong> yang inklusif harus mengantisipasi kesenjangan digital (<em>digital divide</em>) dengan menyediakan alternatif akses luring (<em>offline station</em> di sekolah/perpustakaan) sehingga setiap peserta didik memiliki kesiapan awal yang setara.",
            cat: "Pedagogik - Model & Strategi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PEMBELAJARAN TEMATIK / LINTAS ELEMEN DI SMK):</strong><br>Di sebuah SMK Program Keahlian Kuliner, guru mata pelajaran Keamanan Pangan, Pengolahan Makanan Kontinental, Akuntansi Biaya, dan Bahasa Inggris berkolaborasi merancang pembelajaran terpadu bertema <strong>'Sustainable Eco-Cafe & Healthy Gastronomy'</strong>. Peserta didik menghitung harga pokok penjualan, memastikan standar HACCP, mengolah hidangan lokal rendah karbon, dan menyusun menu berbahasa Inggris dalam satu proyek terintegrasi. Landasan filosofis dan pedagogis utama pembelajaran tematik/terpadu lintas mata pelajaran ini adalah...",
            ans: "Membantu peserta didik membangun pemahaman holistik dan bermakna karena permasalahan dunia kerja nyata bersifat lintas disiplin dan tidak terfragmentasi ke dalam sekat-sekat mata pelajaran yang terpisah",
            opts: cleanAndValidateOptions([
                { text: "Membantu peserta didik membangun pemahaman holistik dan bermakna karena permasalahan dunia kerja nyata bersifat lintas disiplin dan tidak terfragmentasi ke dalam sekat-sekat mata pelajaran yang terpisah", score: 1 },
                { text: "Menghapuskan identitas kompetensi tiap mata pelajaran sehingga guru tidak perlu lagi menilai capaian spesifik bidangnya", score: 0 },
                { text: "Mengurangi jam mengajar seluruh guru secara sepihak tanpa perlu menyusun perencanaan kolaboratif", score: 0 },
                { text: "Menyederhanakan materi kejuruan menjadi hafalan umum agar seluruh siswa pasti mendapat nilai maksimal", score: 0 },
                { text: "Memisahkan secara kaku antara teori perhitungan biaya dan praktik produksi makanan di dapur", score: 0 }
            ]),
            exp: "<strong>Pembelajaran Tematik / Terpadu (Integrated Thematic Instruction)</strong> mengikat berbagai kompetensi lintas mata pelajaran/elemen ke dalam satu tema bermakna yang mencerminkan keutuhan proses bisnis dan pemecahan masalah di dunia kerja nyata.",
            cat: "Pedagogik - Model & Strategi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PEMILIHAN MODEL PEMBELAJARAN BERDASARKAN KARAKTERISTIK KOMPETENSI):</strong><br>Perhatikan tabel kecocokan kompetensi kejuruan SMK dan model pembelajaran berikut. Seorang guru Teknik Ketenagalistrikan ingin peserta didik menguasai keterampilan merancang instalasi penerangan dan tenaga gedung bertingkat ramah energi mulai dari gambar kerja <em>AutoCAD</em>, perhitungan kebutuhan daya dan pengaman MCB, perakitan panel, hingga pengujian tahanan isolasi. Model pembelajaran yang paling komprehensif untuk mencapai keseluruhan rangkaian kompetensi tersebut adalah...",
            ans: "Project-Based Learning (PjBL) yang dipadukan dengan scaffolding bertahap dan penilaian unjuk kerja berbasis portofolio produk instalasi",
            opts: cleanAndValidateOptions([
                { text: "Project-Based Learning (PjBL) yang dipadukan dengan scaffolding bertahap dan penilaian unjuk kerja berbasis portofolio produk instalasi", score: 1 },
                { text: "Ceramah ekspositori penuh selama satu semester diikuti ujian pilihan ganda tanpa praktik panel", score: 0 },
                { text: "Kooperatif tipe Snowball Throwing yang berfokus pada lempar pertanyaan hafalan definisi arus listrik", score: 0 },
                { text: "Drill hafalan nama-nama simbol listrik secara individual tanpa pernah merangkai komponen", score: 0 },
                { text: "Debat kompetitif mengenai sejarah penemuan arus searah dan arus bolak-balik", score: 0 }
            ]),
            exp: "Kompetensi yang menuntut rangkaian panjang mulai dari desain gambar teknis, kalkulasi beban, perakitan fisik, hingga pengujian kualitas sangat tepat difasilitasi melalui <strong>Project-Based Learning (PjBL)</strong>.",
            cat: "Pedagogik - Model & Strategi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PERAN GURU SEBAGAI FASILITATOR DALAM PBL):</strong><br>Saat kelompok siswa kelas XI Farmasi sedang berdiskusi memecahkan kasus ketidakstabilan emulsi pada sediaan krim topikal dalam pembelajaran <em>Problem-Based Learning</em> (PBL), salah satu kelompok meminta guru langsung memberitahu bahan pengemulsi (<em>emulsifier</em>) dan nilai HLB yang tepat. Respons fasilitatif guru yang paling sesuai dengan prinsip PBL adalah...",
            ans: "Mengajukan pertanyaan metakognitif dan mengarahkan kelompok untuk memeriksa kembali sifat polaritas fase minyak-air serta menghitung keseimbangan nilai HLB berdasarkan literatur farmakope yang tersedia",
            opts: cleanAndValidateOptions([
                { text: "Mengajukan pertanyaan metakognitif dan mengarahkan kelompok untuk memeriksa kembali sifat polaritas fase minyak-air serta menghitung keseimbangan nilai HLB berdasarkan literatur farmakope yang tersedia", score: 1 },
                { text: "Langsung menuliskan rumus racikan krim yang benar di papan tulis agar diskusi cepat selesai", score: 0 },
                { text: "Memarahi kelompok tersebut karena dianggap tidak mampu membaca buku teks sebelum masuk laboratorium", score: 0 },
                { text: "Meninggalkan kelompok tanpa memberikan petunjuk sama sekali meskipun mereka tampak putus asa", score: 0 },
                { text: "Meminta kelompok tersebut menyalin formula krim milik kelompok lain di sebelahnya", score: 0 }
            ]),
            exp: "Dalam <strong>PBL</strong>, guru berperan sebagai <em>cognitive coach</em> (pelatih kognitif) yang tidak langsung menyuapi jawaban, tetapi memberikan pertanyaan pemandu (<em>probing questions</em>) agar siswa menemukan sendiri alur penalaran ilmiahnya.",
            cat: "Pedagogik - Model & Strategi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (INTEGRASI CTL DAN DISCOVERY DALAM KEJURUAN):</strong><br>Pada Jurusan Teknik Mekatronika, guru membawa komponen sistem pneumatik asli yang mengalami kebocoran tekanan udara dari pabrik mitra ke kelas (konteks nyata), lalu membimbing siswa melakukan eksplorasi terstruktur untuk menemukan hubungan antara diameter silinder, tekanan kerja (\\( P \\)), dan gaya dorong aktuator (\\( F = P \\times A \\)). Integrasi strategi pembelajaran ini memadukan...",
            ans: "Contextual Teaching and Learning (CTL) melalui penggunaan artefak masalah industri nyata dan Discovery Learning melalui penemuan prinsip fisika-pneumatik secara empiris",
            opts: cleanAndValidateOptions([
                { text: "Contextual Teaching and Learning (CTL) melalui penggunaan artefak masalah industri nyata dan Discovery Learning melalui penemuan prinsip fisika-pneumatik secara empiris", score: 1 },
                { text: "Flipped Classroom asinkron dan pembelajaran tematik seni budaya", score: 0 },
                { text: "Kooperatif Jigsaw dan hafalan mekanis tabel konversi satuan tekanan", score: 0 },
                { text: "Pembelajaran ekspositori deduktif murni tanpa penggunaan alat praktik", score: 0 },
                { text: "Pengondisian operan Skinner melalui pemberian hukuman fisik saat salah menghitung gaya", score: 0 }
            ]),
            exp: "Menghadirkan permasalahan dan perangkat nyata dari dunia industri merupakan ciri <strong>CTL</strong>, sedangkan membimbing siswa menyelidiki variabel tekanan dan luas penampang hingga menemukan hukum \\( F = P \\times A \\) merupakan inti <strong>Discovery Learning</strong>.",
            cat: "Pedagogik - Model & Strategi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PENILAIAN SEJAWAT DALAM PROJECT-BASED LEARNING):</strong><br>Pada langkah ke-5 dan ke-6 <em>Project-Based Learning</em> (Menguji Hasil dan Evaluasi Pengalaman Belajar) di kelas XII Multimedia/DKV, guru mengadakan pameran karya <em>motion graphic</em> iklan layanan masyarakat dan mengundang praktisi studio animasi serta teman sejawat untuk memberikan umpan balik terstruktur menggunakan rubrik. Tujuan utama pelibatan umpan balik publik/industri dalam PjBL adalah...",
            ans: "Meningkatkan standar kualitas karya peserta didik karena mereka menyadari karyanya memiliki audiens nyata, sekaligus melatih kemampuan menerima kritik profesional dan melakukan refleksi perbaikan",
            opts: cleanAndValidateOptions([
                { text: "Meningkatkan standar kualitas karya peserta didik karena mereka menyadari karyanya memiliki audiens nyata, sekaligus melatih kemampuan menerima kritik profesional dan melakukan refleksi perbaikan", score: 1 },
                { text: "Mengalihkan seluruh tanggung jawab penentuan nilai rapor kepada praktisi industri sehingga guru tidak perlu menilai", score: 0 },
                { text: "Mempermalukan kelompok yang kualitas animasinya paling sederhana di hadapan tamu undangan", score: 0 },
                { text: "Mengisi waktu luang akhir semester agar guru tidak perlu menyusun soal ujian tulis", score: 0 },
                { text: "Memilih satu karya terbaik saja untuk diberi nilai lulus sementara kelompok lainnya dinyatakan gagal", score: 0 }
            ]),
            exp: "Salah satu elemen kunci <em>Gold Standard PjBL</em> (Buck Institute for Education) adalah <strong>Public Product</strong> dan <strong>Critique & Revision</strong>, yang memotivasi siswa menghasilkan karya berkualitas tinggi untuk audiens otentik.",
            cat: "Pedagogik - Model & Strategi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PERANCANGAN MODUL TEMATIK KEBENCANAAN & K3 SMK):</strong><br>Dalam rangka menguatkan budaya keselamatan kerja dan mitigasi bencana di SMK yang berada di wilayah rawan gempa bumi, guru Fisika, Bahasa Indonesia, Teknik Konstruksi Bangunan, dan Bimbingan Konseling merancang pembelajaran tematik kolaboratif. Setiap mata pelajaran berkontribusi sesuai kompetensinya untuk menghasilkan <em>Peta Jalur Evakuasi Bengkel dan Panduan Tanggap Darurat Sekolah</em>. Langkah awal paling strategis yang harus dilakukan tim guru dalam merancang pembelajaran tematik tersebut adalah...",
            ans: "Memetakan irisan Capaian Pembelajaran (CP) dari masing-masing mata pelajaran yang relevan dengan tema keselamatan dan mitigasi bencana agar setiap aktivitas proyek tetap terukur sesuai target kurikulum tiap mapel",
            opts: cleanAndValidateOptions([
                { text: "Memetakan irisan Capaian Pembelajaran (CP) dari masing-masing mata pelajaran yang relevan dengan tema keselamatan dan mitigasi bencana agar setiap aktivitas proyek tetap terukur sesuai target kurikulum tiap mapel", score: 1 },
                { text: "Menghapus seluruh materi pokok Fisika dan Konstruksi Bangunan selama satu semester penuh", score: 0 },
                { text: "Menyerahkan seluruh pembuatan peta jalur evakuasi kepada tukang bangunan sekolah tanpa melibatkan siswa", score: 0 },
                { text: "Menyusun soal ujian pilihan ganda yang sama persis untuk keempat mata pelajaran tersebut", score: 0 },
                { text: "Melaksanakan proyek secara terpisah tanpa koordinasi jadwal maupun rubrik antar-guru mata pelajaran", score: 0 }
            ]),
            exp: "Dalam <strong>Pembelajaran Tematik Terpadu</strong>, pemetaan (<em>mapping</em>) Capaian Pembelajaran lintas mata pelajaran menjadi fondasi utama agar tema bertindak sebagai pemersatu yang tetap menjamin tercapainya kompetensi esensial masing-masing disiplin ilmu.",
            cat: "Pedagogik - Model & Strategi Pembelajaran"
        },

        // =========================================================================
        // BAGIAN 2: PEMBELAJARAN BERDIFERENSIASI & INKLUSIF (UDL & TaRL) (SOAL 33 - 50)
        // =========================================================================
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (EMPAT ASPEK PEMBELAJARAN BERDIFERENSIASI):</strong><br>Perhatikan bagan empat aspek diferensiasi pembelajaran menurut Carol Ann Tomlinson pada kelas X SMK Jurusan Akuntansi berikut:<div style='margin: 12px 0; text-align: center;'><svg width='350' height='100' viewBox='0 0 350 100' xmlns='http://www.w3.org/2000/svg'><rect x='8' y='18' width='78' height='62' rx='8' fill='#1D4ED8'/><text x='47' y='44' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>1. Konten</text><text x='47' y='57' fill='#DBEAFE' font-size='7' text-anchor='middle'>Apa yang dipelajari</text><rect x='94' y='18' width='78' height='62' rx='8' fill='#047857'/><text x='133' y='44' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>2. Proses</text><text x='133' y='57' fill='#D1FAE5' font-size='7' text-anchor='middle'>Cara memaknai</text><rect x='180' y='18' width='78' height='62' rx='8' fill='#B45309'/><text x='219' y='44' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>3. Produk</text><text x='219' y='57' fill='#FEF3C7' font-size='7' text-anchor='middle'>Unjuk pemahaman</text><rect x='266' y='18' width='76' height='62' rx='8' fill='#6D28D9'/><text x='304' y='44' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>4. Lingkungan</text><text x='304' y='57' fill='#EDE9FE' font-size='7' text-anchor='middle'>Iklim &amp; ruang belajar</text></svg></div>Dalam pembelajaran menyusun laporan keuangan perusahaan jasa, guru membebaskan peserta didik memilih bentuk penyajian akhir analisis kesehatan keuangan UMKM binaan mereka—boleh berupa laporan tertulis komprehensif, dasbor spreadsheet interaktif dengan grafik rasio, atau video presentasi konsultasi bisnis—selama seluruhnya memuat rasio likuiditas, solvabilitas, dan profitabilitas secara akurat. Strategi guru tersebut merupakan wujud dari...",
            ans: "Diferensiasi Produk (Differentiation of Product) berdasarkan minat dan profil belajar peserta didik dengan tetap menjaga standar kriteria kompetensi yang sama",
            opts: cleanAndValidateOptions([
                { text: "Diferensiasi Produk (Differentiation of Product) berdasarkan minat dan profil belajar peserta didik dengan tetap menjaga standar kriteria kompetensi yang sama", score: 1 },
                { text: "Penurunan standar ketuntasan belajar bagi peserta didik yang memilih membuat video presentasi", score: 0 },
                { text: "Diferensiasi Lingkungan Belajar melalui pengaturan pencahayaan dan tata letak meja kelas", score: 0 },
                { text: "Penyeragaman tugas akhir agar guru lebih mudah mengoreksi tanpa menggunakan rubrik penilaian", score: 0 },
                { text: "Pembelajaran individual terisolasi tanpa adanya tujuan pembelajaran bersama di kelas", score: 0 }
            ]),
            exp: "<strong>Diferensiasi Produk</strong> memberikan beragam pilihan cara bagi peserta didik untuk mendemonstrasikan hasil belajar dan pemahamannya sesuai minat/kekuatan mereka, namun tetap dinilai menggunakan rubrik standar kualitas esensial yang setara.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi & Inklusif"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (DIFERENSIASI KONTEN DAN PROSES BERDASARKAN KESIAPAN BELAJAR):</strong><br>Hasil asesmen diagnostik awal pada mata pelajaran Pemrograman Berorientasi Objek (PBO) kelas XI RPL menunjukkan tiga kelompok kesiapan belajar: (1) kelompok belum menguasai logika percabangan dan perulangan dasar; (2) kelompok sudah menguasai dasar prosedural tetapi baru mengenal konsep <em>class</em> dan <em>object</em>; serta (3) kelompok yang sudah mahir membuat aplikasi CRUD sederhana. Penerapan <strong>diferensiasi konten dan proses</strong> yang paling tepat dilakukan guru adalah...",
            ans: "Menyediakan bahan ajar bertingkat (tiered materials) dan pendampingan intensif menggunakan analogi visual bagi kelompok 1, latihan terpandu struktur class bagi kelompok 2, serta tantangan studi kasus desain pola (design pattern) dan enkapsulasi lanjutan bagi kelompok 3",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan bahan ajar bertingkat (tiered materials) dan pendampingan intensif menggunakan analogi visual bagi kelompok 1, latihan terpandu struktur class bagi kelompok 2, serta tantangan studi kasus desain pola (design pattern) dan enkapsulasi lanjutan bagi kelompok 3", score: 1 },
                { text: "Menyusun tiga modul ajar yang sama sekali tidak berkaitan dan memberikan ujian kelulusan dengan standar yang berbeda-beda secara permanen", score: 0 },
                { text: "Hanya mengajar kelompok 3 agar kelas cepat maju ke materi lanjutan dan membiarkan kelompok 1 belajar sendiri", score: 0 },
                { text: "Mengulang materi dasar selama satu semester penuh sehingga kelompok 3 merasa bosan dan tidak tertantang", score: 0 },
                { text: "Memberi label permanen 'kelompok lambat' dan 'kelompok pintar' pada daftar absensi kelas", score: 0 }
            ]),
            exp: "<strong>Diferensiasi Konten dan Proses</strong> berdasarkan kesiapan belajar (<em>readiness</em>) menggunakan pengelompokan fleksibel (<em>flexible grouping</em>) dan tugas bertingkat (<em>tiered assignments</em>) sehingga setiap siswa bekerja pada zona tantangan optimalnya masing-masing.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi & Inklusif"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (TEACHING AT THE RIGHT LEVEL / TaRL DI SMK):</strong><br>Pada awal tahun ajaran kelas X SMK Teknik Mesin, guru menemukan fakta bahwa 11 dari 36 peserta didik belum menguasai operasi pecahan desimal, konversi satuan milimeter ke inci, serta pembacaan garis bilangan negatif, sehingga mereka selalu gagal saat diminta membaca skala nonius jangka sorong dan mikrometer. Menerapkan pendekatan <strong>Teaching at the Right Level (TaRL)</strong>, langkah pedagogis yang paling tepat dilakukan guru adalah...",
            ans: "Mengelompokkan peserta didik secara fleksibel berdasarkan tingkat capaian kompetensi numerasi aktual (bukan berdasarkan usia/kelas semata) untuk memberikan penguatan fondasi konversi satuan dan pembacaan skala bertahap sebelum masuk ke pengukuran presisi kompleks",
            opts: cleanAndValidateOptions([
                { text: "Mengelompokkan peserta didik secara fleksibel berdasarkan tingkat capaian kompetensi numerasi aktual (bukan berdasarkan usia/kelas semata) untuk memberikan penguatan fondasi konversi satuan dan pembacaan skala bertahap sebelum masuk ke pengukuran presisi kompleks", score: 1 },
                { text: "Tetap memaksakan materi toleransi suaian ISO yang rumit karena kurikulum kelas X sudah menjadwalkannya di minggu pertama", score: 0 },
                { text: "Meminta ke-11 peserta didik tersebut pindah jurusan karena dianggap tidak berbakat di bidang teknik", score: 0 },
                { text: "Memberikan kunci jawaban ukuran benda kerja kepada ke-11 siswa tersebut agar nilai praktik mereka tampak tuntas", score: 0 },
                { text: "Mengelompokkan siswa berdasarkan nilai rapor SMP tanpa melakukan asesmen diagnostik kemampuan awal", score: 0 }
            ]),
            exp: "Prinsip utama <strong>Teaching at the Right Level (TaRL)</strong> adalah menyelaraskan pengajaran dengan tingkat kemampuan aktual peserta didik hasil asesmen awal, menutup kesenjangan fondasi keterampilan dasar (<em>foundational skills</em>), dan memantau kemajuan secara berkala.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi & Inklusif"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (SIKLUS IMPLEMENTASI TaRL):</strong><br>Dalam mengimplementasikan <em>Teaching at the Right Level</em> (TaRL) pada mata pelajaran Bahasa Inggris vokasi kelas X, guru telah melaksanakan asesmen awal diagnostik dan membagi siswa ke dalam tiga level penguasaan kosakata serta struktur kalimat dasar (Level Pemula, Level Berkembang, Level Mahir). Setelah 3 minggu pendampingan terfokus pada tiap level, langkah penting berikutnya dalam siklus TaRL adalah...",
            ans: "Melakukan asesmen formatif berkala untuk mengevaluasi perkembangan belajar dan melakukan pengelompokan ulang secara dinamis (regrouping) bagi siswa yang telah melampaui level sebelumnya",
            opts: cleanAndValidateOptions([
                { text: "Melakukan asesmen formatif berkala untuk mengevaluasi perkembangan belajar dan melakukan pengelompokan ulang secara dinamis (regrouping) bagi siswa yang telah melampaui level sebelumnya", score: 1 },
                { text: "Mempertahankan pengelompokan awal secara kaku hingga siswa lulus dari SMK di kelas XII", score: 0 },
                { text: "Menghentikan asesmen formatif agar peserta didik tidak merasa sedang dievaluasi", score: 0 },
                { text: "Menggabungkan kembali seluruh level dengan memberikan satu buku teks sulit yang sama", score: 0 },
                { text: "Memberikan sertifikat kelulusan akhir hanya kepada siswa yang sejak awal berada di Level Mahir", score: 0 }
            ]),
            exp: "Pengelompokan dalam <strong>TaRL</strong> bersifat dinamis dan sementara (<em>fluid grouping</em>). Asesmen formatif berkala digunakan untuk memindahkan peserta didik ke tingkat tantangan berikutnya segera setelah fondasi kompetensinya menguat.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi & Inklusif"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (UNIVERSAL DESIGN FOR LEARNING / UDL - TIGA PRINSIP UTAMA):</strong><br>Perhatikan kerangka <strong>Universal Design for Learning (UDL)</strong> berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='350' height='105' viewBox='0 0 350 105' xmlns='http://www.w3.org/2000/svg'><rect x='8' y='15' width='105' height='74' rx='8' fill='#047857'/><text x='60' y='36' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>1. Engagement</text><text x='60' y='49' fill='#D1FAE5' font-size='7.5' text-anchor='middle'>(The WHY)</text><text x='60' y='63' fill='#FFFFFF' font-size='7' text-anchor='middle'>Beragam cara</text><text x='60' y='73' fill='#FFFFFF' font-size='7' text-anchor='middle'>memotivasi &amp; terlibat</text><rect x='122' y='15' width='106' height='74' rx='8' fill='#4338CA'/><text x='175' y='36' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>2. Representation</text><text x='175' y='49' fill='#E0E7FF' font-size='7.5' text-anchor='middle'>(The WHAT)</text><text x='175' y='63' fill='#FFFFFF' font-size='7' text-anchor='middle'>Beragam cara</text><text x='175' y='73' fill='#FFFFFF' font-size='7' text-anchor='middle'>menyajikan informasi</text><rect x='237' y='15' width='105' height='74' rx='8' fill='#0369A1'/><text x='289' y='36' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>3. Action &amp; Expression</text><text x='289' y='49' fill='#E0F2FE' font-size='7.5' text-anchor='middle'>(The HOW)</text><text x='289' y='63' fill='#FFFFFF' font-size='7' text-anchor='middle'>Beragam cara</text><text x='289' y='73' fill='#FFFFFF' font-size='7' text-anchor='middle'>mengekspresikan hasil</text></svg></div>Di sebuah kelas inklusif SMK Jurusan Tata Busana terdapat seorang peserta didik tunarungu ringan-sedang (<em>hard of hearing</em>) dan beberapa siswa dengan gaya belajar visual-kinestetik. Guru merancang panduan praktik menjahit saku paspoal dalam tiga format sekaligus sejak awal perencanaan: teks berilustrasi langkah demi langkah, video tutorial dengan takarir (<em>closed captions</em>) jelas, serta demonstrasi fisik langsung di meja praktik. Penerapan ini mencerminkan prinsip UDL...",
            ans: "Multiple Means of Representation (menyediakan beragam cara penyajian informasi agar aksesibel bagi seluruh peserta didik sejak awal perancangan kurikulum)",
            opts: cleanAndValidateOptions([
                { text: "Multiple Means of Representation (menyediakan beragam cara penyajian informasi agar aksesibel bagi seluruh peserta didik sejak awal perancangan kurikulum)", score: 1 },
                { text: "Retroactive Accommodation yang hanya dibuat secara mendadak setelah siswa gagal dalam ujian", score: 0 },
                { text: "Segregation Learning dengan memisahkan siswa tunarungu ke ruangan terisolasi", score: 0 },
                { text: "Single-Mode Instruction yang mengandalkan penjelasan lisan guru semata", score: 0 },
                { text: "Medical Deficit Model yang menuntut siswa menyesuaikan diri sendiri tanpa modifikasi lingkungan belajar", score: 0 }
            ]),
            exp: "Prinsip <strong>Multiple Means of Representation (UDL)</strong> menekankan penyajian materi melalui berbagai modalitas (teks, visual, audio dengan takarir, peraga fisik) secara proaktif sejak tahap desain pembelajaran sehingga menghilangkan hambatan akses bagi semua siswa.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi & Inklusif"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PERBEDAAN FILOSOFIS UDL DAN DIFERENSIASI TRADISIONAL):</strong><br>Seorang kepala program keahlian SMK bertanya mengenai perbedaan pendekatan <em>Universal Design for Learning</em> (UDL) dengan penyesuaian pembelajaran reaktif. Jawaban yang paling tepat menjelaskan keunggulan proaktif UDL adalah...",
            ans: "UDL merancang fleksibilitas akses (pilihan keterlibatan, representasi, dan ekspresi) ke dalam kurikulum sejak awal untuk mengantisipasi keragaman semua peserta didik, bukan sekadar melakukan tambal sulam setelah muncul hambatan belajar",
            opts: cleanAndValidateOptions([
                { text: "UDL merancang fleksibilitas akses (pilihan keterlibatan, representasi, dan ekspresi) ke dalam kurikulum sejak awal untuk mengantisipasi keragaman semua peserta didik, bukan sekadar melakukan tambal sulam setelah muncul hambatan belajar", score: 1 },
                { text: "UDL hanya berlaku untuk sekolah luar biasa (SLB) dan tidak relevan diterapkan di sekolah menengah kejuruan reguler", score: 0 },
                { text: "UDL mewajibkan guru membuat rencana pelajaran individual yang terpisah untuk setiap siswa setiap hari", score: 0 },
                { text: "UDL menghilangkan penggunaan teknologi bantu (assistive technology) di dalam kelas inklusif", score: 0 },
                { text: "UDL menurunkan target Capaian Pembelajaran bagi seluruh siswa di kelas agar tidak ada yang kesulitan", score: 0 }
            ]),
            exp: "Seperti analogi jalur landai (<em>ramp</em>) pada arsitektur bangunan yang bermanfaat tidak hanya bagi pengguna kursi roda tetapi juga pembawa troli dan lansia, <strong>UDL</strong> membangun fleksibilitas di dalam desain awal pembelajaran yang menguntungkan seluruh spektrum peserta didik.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi & Inklusif"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PENDIDIKAN INKLUSIF DI BENGKEL SMK - PENYESUAIAN AKOMODASI VS MODIFIKASI):</strong><br>Di kelas XI Jurusan Teknik Komputer dan Jaringan terdapat seorang peserta didik dengan hambatan fisik motorik pada tungkai bawah (menggunakan kursi roda) namun memiliki kemampuan kognitif dan analisis jaringan yang sangat baik. Saat praktik pemasangan jaringan lokal (LAN) dan konfigurasi server, kebijakan inklusif yang paling tepat diterapkan guru adalah...",
            ans: "Memberikan akomodasi aksesibilitas tata letak meja praktik yang ergonomis untuk kursi roda dan peralatan crimping yang mudah dijangkau tanpa menurunkan standar kompetensi analisis maupun konfigurasi jaringan",
            opts: cleanAndValidateOptions([
                { text: "Memberikan akomodasi aksesibilitas tata letak meja praktik yang ergonomis untuk kursi roda dan peralatan crimping yang mudah dijangkau tanpa menurunkan standar kompetensi analisis maupun konfigurasi jaringan", score: 1 },
                { text: "Membebaskan siswa tersebut dari seluruh kegiatan praktik dan hanya memberinya tugas menyalin buku teori di perpustakaan", score: 0 },
                { text: "Menempatkan siswa tersebut di sudut ruangan yang terpisah dari kelompok diskusi teman-temannya", score: 0 },
                { text: "Menurunkan kriteria ketuntasan minimalnya menjadi separuh dari teman sekelas meskipun kemampuan kognitifnya unggul", score: 0 },
                { text: "Menyarankan siswa tersebut pindah ke jurusan non-teknik karena bengkel dianggap tidak ramah kursi roda", score: 0 }
            ]),
            exp: "Dalam pendidikan inklusif, peserta didik dengan hambatan fisik yang tidak memiliki hambatan intelektual memerlukan <strong>akomodasi lingkungan/sarana</strong> (<em>accommodation</em>) agar dapat berpartisipasi penuh mencapai standar kompetensi yang sama, bukan penurunan standar (<em>modification</em>) yang tidak perlu.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi & Inklusif"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (MULTIPLE MEANS OF ACTION & EXPRESSION DALAM UDL):</strong><br>Pada mata pelajaran Sejarah Indonesia atau Projek IPAS di kelas X SMK, terdapat peserta didik dengan disleksia (kesulitan spesifik dalam membaca teks panjang dan mengeja tulisan) yang memiliki kemampuan bernalar kritis dan berkomunikasi lisan sangat baik. Berdasarkan prinsip ketiga UDL (<em>Multiple Means of Action and Expression</em>), bentuk fasilitasi asesmen yang paling adil adalah...",
            ans: "Mengizinkan peserta didik menggunakan teknologi pembaca layar (text-to-speech) saat memahami studi kasus serta menyampaikan hasil analisisnya melalui presentasi lisan, rekaman audio-visual, atau peta pikiran digital",
            opts: cleanAndValidateOptions([
                { text: "Mengizinkan peserta didik menggunakan teknologi pembaca layar (text-to-speech) saat memahami studi kasus serta menyampaikan hasil analisisnya melalui presentasi lisan, rekaman audio-visual, atau peta pikiran digital", score: 1 },
                { text: "Mewajibkan siswa menulis esai tangan sepanjang 1.500 kata dan memotong poin nilai pada setiap kesalahan ejaan", score: 0 },
                { text: "Memberikan nilai tuntas secara otomatis tanpa menguji pemahaman konsep sejarah maupun IPAS siswa tersebut", score: 0 },
                { text: "Melarang penggunaan alat bantu digital apa pun karena dianggap memberikan keuntungan tidak adil bagi siswa disleksia", score: 0 },
                { text: "Meminta teman sebangkunya menuliskan seluruh jawaban ujian atas nama siswa tersebut", score: 0 }
            ]),
            exp: "Prinsip <strong>Multiple Means of Action and Expression (UDL)</strong> memisahkan tujuan utama penguasaan kompetensi (analisis historis/ilmiah) dari hambatan media ekspresi (mekanika menulis pada disleksia) dengan menyediakan opsi penyampaian dan teknologi bantu yang setara.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi & Inklusif"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (MULTIPLE MEANS OF ENGAGEMENT DALAM UDL):</strong><br>Di kelas XI Teknik Otomotif, tingkat keterlibatan siswa pada mata pelajaran Produk Kreatif dan Kewirausahaan (PKK) sempat rendah karena proyek usaha yang ditentukan guru terasa monoton. Guru lalu menerapkan prinsip pertama UDL (<em>Multiple Means of Engagement</em>) dengan memberikan pilihan tema proyek (modifikasi aksesori sepeda motor ramah lingkungan, jasa perawatan kendaraan panggilan, atau daur ulang limbah oli/ban menjadi produk bernilai guna), menyediakan rubrik pemantauan diri (<em>self-monitoring checklist</em>), dan merayakan kemajuan tiap kelompok. Tujuan utama strategi ini adalah...",
            ans: "Membangkitkan motivasi intrinsik, otonomi belajar, ketekunan menghadapi tantangan, dan kemampuan regulasi diri peserta didik melalui pilihan yang relevan dengan minat mereka",
            opts: cleanAndValidateOptions([
                { text: "Membangkitkan motivasi intrinsik, otonomi belajar, ketekunan menghadapi tantangan, dan kemampuan regulasi diri peserta didik melalui pilihan yang relevan dengan minat mereka", score: 1 },
                { text: "Menghilangkan struktur batas waktu proyek agar siswa bebas mengumpulkan tugas kapan saja tanpa target", score: 0 },
                { text: "Mengalihkan seluruh tanggung jawab perencanaan pembelajaran kepada ketua kelas tanpa bimbingan guru", score: 0 },
                { text: "Memastikan seluruh kelompok membuat produk yang seragam agar mudah dijual di koperasi sekolah", score: 0 },
                { text: "Menghindari pemberian umpan balik korektif agar peserta didik tidak merasa tertekan", score: 0 }
            ]),
            exp: "Prinsip <strong>Multiple Means of Engagement (UDL)</strong> berfokus pada aspek afektif belajar (<em>the 'Why' of learning</em>): mengoptimalkan pilihan dan otonomi (<em>recruiting interest</em>), mempertahankan usaha dan ketekunan (<em>sustaining effort & persistence</em>), serta mengembangkan regulasi diri (<em>self-regulation</em>).",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi & Inklusif"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (ASESMEN DIAGNOSTIK KOGNITIF DAN NON-KOGNITIF UNTUK DIFERENSIASI):</strong><br>Sebelum merancang pembelajaran berdiferensiasi pada awal semester di SMK, guru melaksanakan asesmen diagnostik non-kognitif (memetakan minat karier, kondisi dukungan keluarga, gaya belajar, dan hambatan belajar) serta asesmen diagnostik kognitif (memetakan penguasaan kompetensi prasyarat). Prinsip etis dan pedagogis yang wajib dijaga guru dalam memanfaatkan hasil asesmen diagnostik tersebut adalah...",
            ans: "Menggunakan data diagnostik secara rahasia dan konstruktif untuk merancang variasi dukungan, bahan ajar, dan pendampingan yang responsif—bukan untuk memberi stigma, membatasi potensi siswa, atau menyusun peringkat publik yang merendahkan",
            opts: cleanAndValidateOptions([
                { text: "Menggunakan data diagnostik secara rahasia dan konstruktif untuk merancang variasi dukungan, bahan ajar, dan pendampingan yang responsif—bukan untuk memberi stigma, membatasi potensi siswa, atau menyusun peringkat publik yang merendahkan", score: 1 },
                { text: "Menempelkan daftar nilai asesmen diagnostik awal di papan pengumuman bengkel agar siswa yang nilainya rendah merasa malu", score: 0 },
                { text: "Menjadikan nilai asesmen diagnostik awal sebagai 50% komponen nilai akhir rapor semester", score: 0 },
                { text: "Mengelompokkan siswa berkemampuan awal rendah ke meja paling belakang agar tidak mengganggu siswa berprestasi", score: 0 },
                { text: "Mengabaikan hasil asesmen diagnostik apabila ternyata mayoritas siswa belum menguasai materi prasyarat", score: 0 }
            ]),
            exp: "Asesmen diagnostik merupakan <em>assessment for learning</em> (bukan penilaian sumatif rapor) yang berfungsi memetakan titik berangkat belajar peserta didik sehingga guru dapat merancang intervensi diferensiasi dan <em>scaffolding</em> yang tepat sasaran tanpa melabeli siswa.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi & Inklusif"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (PROGRAM PEMBELAJARAN INDIVIDUAL / PPI DI SMK INKLUSIF):</strong><br>Seorang peserta didik berkebutuhan khusus dengan hambatan intelektual ringan (<em>slow learner</em> / tunagrahita ringan) diterima di kelas inklusif SMK Jurusan Agribisnis Pengolahan Hasil Pertanian. Ia mengalami kesulitan memahami perhitungan stoikiometri kimia pangan yang kompleks, namun sangat tekun dan terampil dalam prosedur sortasi bahan baku, pencucian higienis, penimbangan, dan pengemasan produk. Bersama guru pembimbing khusus (GPK) dan orang tua, langkah perencanaan paling tepat yang disusun guru adalah...",
            ans: "Menyusun Program Pembelajaran Individual (PPI) dengan melakukan modifikasi pada kedalaman indikator perhitungan teoretis dan memperkuat kompetensi vokasional fungsional pada tahapan pengolahan serta pengemasan sesuai potensi kemandirian kerjanya",
            opts: cleanAndValidateOptions([
                { text: "Menyusun Program Pembelajaran Individual (PPI) dengan melakukan modifikasi pada kedalaman indikator perhitungan teoretis dan memperkuat kompetensi vokasional fungsional pada tahapan pengolahan serta pengemasan sesuai potensi kemandirian kerjanya", score: 1 },
                { text: "Memaksakan standar perhitungan reaksi kimia yang sama persis dengan siswa reguler hingga siswa tersebut tinggal kelas berulang kali", score: 0 },
                { text: "Menyuruh siswa tersebut duduk diam menonton teman-temannya bekerja selama jam praktik tanpa diberi tugas apa pun", score: 0 },
                { text: "Membuatkan PPI secara sepihak tanpa melibatkan orang tua maupun guru pembimbing khusus", score: 0 },
                { text: "Menghapuskan seluruh mata pelajaran kejuruan bagi siswa tersebut dan hanya memberinya tugas menggambar bebas", score: 0 }
            ]),
            exp: "Bagi peserta didik dengan hambatan intelektual di sekolah inklusif, <strong>Program Pembelajaran Individual (PPI)</strong> memungkinkan penyesuaian (<em>modifikasi</em>) tujuan, materi, dan asesmen agar berfokus pada keterampilan vokasional fungsional yang bermakna bagi kemandirian hidupnya.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi & Inklusif"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS (INTEGRASI MODEL PEMBELAJARAN DAN DIFERENSIASI DI KELAS SMK):</strong><br>Seorang guru SMK Jurusan Desain Komunikasi Visual merancang proyek pembuatan kampanye visual anti-perundungan (<em>anti-bullying</em>) di sekolah dengan alur: (1) Siswa mempelajari tutorial dasar perangkat lunak desain secara mandiri sebelum kelas dengan opsi video bersubtitel atau modul bergambar (<strong>Flipped Classroom + UDL Representation</strong>); (2) Di kelas, guru membentuk kelompok heterogen dan memberikan dukungan terarah sesuai level kesiapan teknis tiap kelompok (<strong>PjBL + TaRL/Scaffolding</strong>); dan (3) Tiap kelompok bebas memilih media akhir kampanye berupa poster cetak, komik digital, atau animasi pendek sesuai minat dan kekuatan tim (<strong>Diferensiasi Produk + UDL Action & Expression</strong>). Simpulan yang paling tepat menggambarkan kualitas rancangan pembelajaran tersebut adalah...",
            ans: "Rancangan pembelajaran tersebut memadukan sintaks PjBL dan Flipped Classroom secara harmonis dengan prinsip UDL dan diferensiasi sehingga menjamin aksesibilitas, keadilan belajar, dan pencapaian kompetensi autentik bagi seluruh peserta didik",
            opts: cleanAndValidateOptions([
                { text: "Rancangan pembelajaran tersebut memadukan sintaks PjBL dan Flipped Classroom secara harmonis dengan prinsip UDL dan diferensiasi sehingga menjamin aksesibilitas, keadilan belajar, dan pencapaian kompetensi autentik bagi seluruh peserta didik", score: 1 },
                { text: "Rancangan tersebut melanggar aturan kurikulum karena mencampurkan lebih dari satu strategi pembelajaran dalam satu unit proyek", score: 0 },
                { text: "Kebebasan memilih media kampanye menyebabkan guru tidak memiliki standar objektif untuk menilai kualitas pesan dan desain siswa", score: 0 },
                { text: "Pemberian bantuan bertingkat sesuai level kesiapan kelompok akan menciptakan kecemburuan sosial yang merusak iklim kelas", score: 0 },
                { text: "Penggunaan video bersubtitel dan modul bergambar hanya membuang waktu persiapan guru untuk siswa reguler", score: 0 }
            ]),
            exp: "Pembelajaran abad ke-21 di SMK yang efektif mengintegrasikan model pembelajaran aktif (seperti <strong>PjBL</strong> dan <strong>Flipped Classroom</strong>) dengan kerangka inklusif <strong>UDL</strong>, <strong>TaRL</strong>, dan <strong>Diferensiasi</strong> untuk mengakomodasi keragaman kesiapan, minat, dan profil belajar setiap individu.",
            cat: "Pedagogik - Pembelajaran Berdiferensiasi & Inklusif"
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
            q: "<strong>STUDI KASUS LITERASI & NUMERASI VOKASI (TEKNIK KENDARAAN RINGAN):</strong><br>Pak Ardi, guru produktif Teknik Kendaraan Ringan (TKR) di SMK Negeri 2, menemukan bahwa siswa kelas XI mahir membongkar komponen sistem bahan bakar injeksi, tetapi kesulitan mendiagnosis kerusakan berdasarkan grafik pembacaan sensor <em>scanner OBD-II</em>. Ketika rasio udara-bahan bakar terbaca \\( \\lambda = 1,25 \\) (campuran miskin) pada putaran stasioner, sebagian besar siswa langsung mengganti injektor tanpa membaca tabel standar spesifikasi pabrik. Langkah pedagogis terbaik yang memadukan penguatan literasi teknis dan numerasi diagnostik adalah...",
            ans: "Membimbing siswa membaca manual servis standar pabrik untuk membandingkan rentang toleransi nilai \\( \\lambda \\) ideal (\\( 0,97 \\le \\lambda \\le 1,03 \\)) dan menganalisis hubungan proporsional tekanan pompa bahan bakar terhadap debit injeksi sebelum menarik kesimpulan.",
            opts: cleanAndValidateOptions([
                { text: "Membimbing siswa membaca manual servis standar pabrik untuk membandingkan rentang toleransi nilai \\( \\lambda \\) ideal (\\( 0,97 \\le \\lambda \\le 1,03 \\)) dan menganalisis hubungan proporsional tekanan pompa bahan bakar terhadap debit injeksi sebelum menarik kesimpulan.", score: 1 },
                { text: "Memberikan daftar urutan komponen yang paling sering rusak agar siswa dapat langsung mengganti suku cadang tanpa perlu membaca grafik sensor yang rumit.", score: 0 },
                { text: "Menugaskan siswa menyalin seluruh isi buku manual servis ke dalam buku catatan bengkel agar mereka menghafal batas normal setiap sensor kendaraan.", score: 0 },
                { text: "Mengambil alih proses pembacaan <em>scanner OBD-II</em> saat praktik berlangsung dan meminta siswa fokus hanya pada keterampilan mekanis pembongkaran komponen.", score: 0 },
                { text: "Mengurangi jam praktik bengkel dan menggantinya dengan latihan soal perhitungan matematika murni tentang perbandingan rasio bilangan bulat selama satu bulan.", score: 0 }
            ]),
            exp: "Penguatan literasi dan numerasi pada konteks SMK/MAK harus terintegrasi dengan pemecahan masalah otentik kejuruan. Membaca manual servis (literasi informasi teknis) dan menafsirkan interval toleransi serta hubungan proporsional variabel sensor (numerasi fungsional) melatih penalaran diagnostik siswa sebelum bertindak.",
            cat: "Pedagogik SMK - Literasi & Numerasi Vokasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS NUMERASI & ANALISIS DATA (AGRIBISNIS TANAMAN):</strong><br>Perhatikan grafik pertumbuhan tinggi tanaman selada hidroponik berdasarkan konsentrasi nutrisi AB Mix (dalam ppm) yang disajikan oleh Bu Ratna kepada siswa kelas X Agribisnis Tanaman Pangan dan Hortikultura (ATPH):<div style='margin: 12px 0; text-align: center;'><svg width='320' height='145' viewBox='0 0 320 145' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='8' width='300' height='130' rx='8' fill='#F8FAFC' stroke='#CBD5E1' stroke-width='1.5'/><line x1='50' y1='110' x2='290' y2='110' stroke='#334155' stroke-width='1.5'/><line x1='50' y1='25' x2='50' y2='110' stroke='#334155' stroke-width='1.5'/><text x='170' y='132' fill='#1E293B' font-size='9' font-weight='bold' text-anchor='middle'>Konsentrasi Nutrisi (ppm)</text><text x='18' y='68' fill='#1E293B' font-size='9' font-weight='bold' text-anchor='middle' transform='rotate(-90 18 68)'>Tinggi (cm)</text><polyline points='65,98 115,78 165,45 215,38 265,68' fill='none' stroke='#059669' stroke-width='2.5'/><circle cx='65' cy='98' r='3.5' fill='#059669'/><circle cx='115' cy='78' r='3.5' fill='#059669'/><circle cx='165' cy='45' r='3.5' fill='#059669'/><circle cx='215' cy='38' r='3.5' fill='#059669'/><circle cx='265' cy='68' r='3.5' fill='#DC2626'/><text x='65' y='121' fill='#475569' font-size='8' text-anchor='middle'>400</text><text x='115' y='121' fill='#475569' font-size='8' text-anchor='middle'>600</text><text x='165' y='121' fill='#475569' font-size='8' text-anchor='middle'>800</text><text x='215' y='121' fill='#475569' font-size='8' text-anchor='middle'>1000</text><text x='265' y='121' fill='#DC2626' font-size='8' font-weight='bold' text-anchor='middle'>1200</text><text x='215' y='30' fill='#065F46' font-size='8' font-weight='bold' text-anchor='middle'>Puncak: 24 cm</text><text x='265' y='60' fill='#991B1B' font-size='8' font-weight='bold' text-anchor='middle'>Layu: 15 cm</text></svg></div>Sebagian siswa beranggapan bahwa semakin tinggi konsentrasi ppm yang diberikan, tanaman akan selalu tumbuh lebih tinggi. Pertanyaan pemantik tingkat tinggi yang paling tepat diajukan Bu Ratna untuk meluruskan miskonsepsi numerasi tersebut adalah...",
            ans: "\"Coba bandingkan laju perubahan tinggi tanaman dari \\( 800 \\) ke \\( 1000\\text{ ppm} \\) dengan perubahan dari \\( 1000 \\) ke \\( 1200\\text{ ppm} \\); mengapa kemiringan grafik berbalik negatif dan apa dampaknya terhadap efisiensi biaya nutrisi?\"",
            opts: cleanAndValidateOptions([
                { text: "\"Coba bandingkan laju perubahan tinggi tanaman dari \\( 800 \\) ke \\( 1000\\text{ ppm} \\) dengan perubahan dari \\( 1000 \\) ke \\( 1200\\text{ ppm} \\); mengapa kemiringan grafik berbalik negatif dan apa dampaknya terhadap efisiensi biaya nutrisi?\"", score: 1 },
                { text: "\"Berapa sentimeter tinggi tanaman selada ketika konsentrasi nutrisi yang diberikan tepat berada pada angka \\( 1000\\text{ ppm} \\) pada sumbu mendatar grafik?\"", score: 0 },
                { text: "\"Apakah kalian setuju bahwa konsentrasi \\( 1200\\text{ ppm} \\) membuat tanaman selada menjadi layu karena kelebihan zat hara di dalam instalasi hidroponik?\"", score: 0 },
                { text: "\"Sebutkan lima angka konsentrasi ppm yang tertera pada sumbu horizontal grafik pertumbuhan tanaman selada hidroponik di papan tulis!\"", score: 0 },
                { text: "\"Hafalkan bahwa dosis maksimum nutrisi selada adalah \\( 1000\\text{ ppm} \\) agar kalian tidak melakukan kesalahan saat ujian praktik nanti!\"", score: 0 }
            ]),
            exp: "Pertanyaan pemantik yang meminta siswa membandingkan laju perubahan (gradien positif vs negatif), menafsirkan titik optimum non-linear, dan mengaitkannya dengan efisiensi biaya melatih penalaran numerasi tingkat tinggi (analisis dan evaluasi) dalam konteks agribisnis.",
            cat: "Pedagogik SMK - Literasi & Numerasi Vokasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI KEUANGAN & NUMERASI (AKUNTANSI DAN KEUANGAN LEMBAGA):</strong><br>Dalam pembelajaran praktikum penyusunan laporan arus kas di kelas XI Akuntansi dan Keuangan Lembaga (AKL), Bu Dewi menyajikan studi kasus UMKM konveksi yang mencatat laba bersih sebesar Rp45.000.000,00 pada laporan laba rugi, tetapi mengalami kesulitan membayar gaji karyawan akibat saldo kas menurun drastis. Banyak siswa bingung karena menganggap laba bersih selalu identik dengan ketersediaan uang tunai. Strategi pembelajaran berbasis literasi finansial dan numerasi yang paling efektif dilakukan Bu Dewi adalah...",
            ans: "Memfasilitasi siswa menelusuri selisih antara pengakuan pendapatan berbasis akrual (piutang usaha dan persediaan menumpuk) dengan arus kas masuk riil menggunakan persamaan \\( \\Delta\\text{Kas} = \\text{Laba Bersih} - \\Delta\\text{Piutang} - \\Delta\\text{Persediaan} + \\Delta\\text{Utang} \\).",
            opts: cleanAndValidateOptions([
                { text: "Memfasilitasi siswa menelusuri selisih antara pengakuan pendapatan berbasis akrual (piutang usaha dan persediaan menumpuk) dengan arus kas masuk riil menggunakan persamaan \\( \\Delta\\text{Kas} = \\text{Laba Bersih} - \\Delta\\text{Piutang} - \\Delta\\text{Persediaan} + \\Delta\\text{Utang} \\).", score: 1 },
                { text: "Meminta siswa memperbaiki angka laba bersih UMKM tersebut menjadi negatif agar sesuai dengan kondisi saldo kas yang sedang mengalami defisit.", score: 0 },
                { text: "Menjelaskan secara ceramah bahwa laporan laba rugi dan laporan arus kas adalah dua dokumen terpisah yang tidak memiliki keterkaitan matematis.", score: 0 },
                { text: "Memberikan templat Excel yang sudah terisi rumus otomatis sehingga siswa cukup memasukkan angka tanpa perlu memahami hubungan antarpos akun.", score: 0 },
                { text: "Menugaskan siswa menghafal definisi standar akuntansi keuangan tentang kas dan setara kas dari buku paket sebelum melanjutkan praktik.", score: 0 }
            ]),
            exp: "Literasi finansial dan numerasi akuntansi menuntut pemahaman konseptual atas rekonsiliasi basis akrual dan basis kas. Dengan menganalisis hubungan matematis perubahan modal kerja terhadap kas, siswa memahami mengapa perusahaan berlaba bisa mengalami krisis likuiditas.",
            cat: "Pedagogik SMK - Literasi & Numerasi Vokasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI DIGITAL & KRITIS (DESAIN KOMUNIKASI VISUAL):</strong><br>Pak Dimas, guru Desain Komunikasi Visual (DKV) di SMK, memberikan proyek pembuatan kampanye visual anti-hoaks bagi pemilih pemula. Saat proses asistensi, ia mendapati sekelompok siswa menggunakan aset ilustrasi berhak cipta penuh dari internet tanpa lisensi serta mencantumkan data statistik survei dari blog anonim yang tidak mencantumkan metodologi maupun sumber kredibel. Tindakan pedagogis yang paling tepat untuk membangun literasi informasi dan etika digital siswa adalah...",
            ans: "Melatih siswa melakukan verifikasi silang sumber data primer dan mengajarkan cara memeriksa serta memanfaatkan aset kreatif berlisensi terbuka (seperti <em>Creative Commons</em>) disertai atribusi yang benar.",
            opts: cleanAndValidateOptions([
                { text: "Melatih siswa melakukan verifikasi silang sumber data primer dan mengajarkan cara memeriksa serta memanfaatkan aset kreatif berlisensi terbuka (seperti <em>Creative Commons</em>) disertai atribusi yang benar.", score: 1 },
                { text: "Membiarkan penggunaan ilustrasi tersebut karena proyek hanya dikumpulkan untuk penilaian internal kelas dan tidak dipublikasikan secara komersial.", score: 0 },
                { text: "Langsung memberikan nilai nol pada kelompok tersebut dan meminta mereka menggambar ulang seluruh ilustrasi secara manual tanpa bantuan komputer.", score: 0 },
                { text: "Menghapus angka statistik pada poster siswa agar desain terlihat lebih minimalis sehingga tidak memicu perdebatan mengenai validitas sumber data.", score: 0 },
                { text: "Menyediakan satu folder berisi gambar dan data yang sudah disiapkan guru agar seluruh kelompok menggunakan bahan yang seragam dan aman.", score: 0 }
            ]),
            exp: "Literasi digital dalam pendidikan vokasi DKV mencakup kemampuan mengevaluasi kredibilitas informasi (literasi data/informasi) serta kepatuhan terhadap hak kekayaan intelektual (etika digital) melalui penerapan lisensi <em>Creative Commons</em> secara bertanggung jawab.",
            cat: "Pedagogik SMK - Literasi & Numerasi Vokasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS NUMERASI SPASIAL & ESTIMASI (DESAIN PEMODELAN DAN INFORMASI BANGUNAN):</strong><br>Siswa kelas XI Desain Pemodelan dan Informasi Bangunan (DPIB) diminta menghitung kebutuhan keramik lantai berukuran \\( 60\\text{ cm} \\times 60\\text{ cm} \\) untuk ruang aula berbentuk L seluas \\( 54\\text{ m}^2 \\) dengan memperhitungkan faktor limbah pemotongan (<em>waste factor</em>) sebesar \\( 10\\% \\). Sebagian besar siswa hanya membagi luas ruangan dengan luas satu keping keramik (\\( 54 / 0,36 = 150 \\) keping) tanpa memperhitungkan <em>waste factor</em> dan kemasan per dus (isi \\( 4 \\) keping/dus). Langkah pembimbingan numerasi terbaik yang dilakukan Pak Hendra adalah...",
            ans: "Mengajak siswa menyimulasikan pola pemasangan ubin pada denah sudut ruang untuk melihat bagian terpotong, lalu menghitung kebutuhan riil \\( \\lceil (150 \\times 1,10) / 4 \\rceil = 42\\text{ dus} \\) melalui pembulatan ke atas berbasis konteks konstruksi.",
            opts: cleanAndValidateOptions([
                { text: "Mengajak siswa menyimulasikan pola pemasangan ubin pada denah sudut ruang untuk melihat bagian terpotong, lalu menghitung kebutuhan riil \\( \\lceil (150 \\times 1,10) / 4 \\rceil = 42\\text{ dus} \\) melalui pembulatan ke atas berbasis konteks konstruksi.", score: 1 },
                { text: "Mengoreksi hasil pekerjaan siswa secara langsung di papan tulis dengan menuliskan angka akhir \\( 42\\text{ dus} \\) agar catatan Rencana Anggaran Biaya (RAB) mereka seragam.", score: 0 },
                { text: "Meminta siswa membulatkan hasil pembagian ke bawah menjadi \\( 41\\text{ dus} \\) agar anggaran proyek terlihat lebih hemat dan kompetitif saat tender.", score: 0 },
                { text: "Menghilangkan perhitungan <em>waste factor</em> \\( 10\\% \\) dalam soal evaluasi karena dianggap menyulitkan siswa yang kemampuan berhitung pecahannya masih rendah.", score: 0 },
                { text: "Menugaskan siswa menghafal rumus cepat pembelian material bangunan tanpa perlu menggambar tata letak pola keramik pada denah ruang.", score: 0 }
            ]),
            exp: "Numerasi vokasi menekankan pemodelan situasi dunia nyata (visualisasi pemotongan keramik di sudut ruang) dan penafsiran hasil perhitungan secara kontekstual (pembulatan ke atas/<em>ceiling function</em> karena toko menjual material per dus dan kekurangan ubin menghambat proyek).",
            cat: "Pedagogik SMK - Literasi & Numerasi Vokasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI PROSEDURAL & NUMERASI DOSIS (ASISTEN KEPERAWATAN):</strong><br>Di laboratorium Asisten Keperawatan dan Caregiver SMK, Bu Nisa melatih siswa membaca instruksi pengenceran larutan disinfektan konsentrat untuk sterilisasi alat non-kritis. Pada label tertera rasio pengenceran \\( 1 : 49 \\) (konsentrat : air) untuk menghasilkan larutan kerja. Ketika siswa diminta menyiapkan \\( 2,5\\text{ liter} \\) larutan siap pakai, banyak siswa mencampurkan \\( 50\\text{ ml} \\) konsentrat ke dalam \\( 2500\\text{ ml} \\) air. Intervensi pedagogis paling tepat untuk memperbaiki pemahaman literasi label dan penalaran proporsi siswa adalah...",
            ans: "Memandu siswa membedah makna rasio bagian-ke-bagian (\\( 1 : 49 \\)) menjadi bagian-ke-keseluruhan (\\( 1/50 \\) dari total volume \\( 2500\\text{ ml} \\)), sehingga diperlukan \\( 50\\text{ ml} \\) konsentrat ditambah \\( 2450\\text{ ml} \\) air.",
            opts: cleanAndValidateOptions([
                { text: "Memandu siswa membedah makna rasio bagian-ke-bagian (\\( 1 : 49 \\)) menjadi bagian-ke-keseluruhan (\\( 1/50 \\) dari total volume \\( 2500\\text{ ml} \\)), sehingga diperlukan \\( 50\\text{ ml} \\) konsentrat ditambah \\( 2450\\text{ ml} \\) air.", score: 1 },
                { text: "Membenarkan tindakan siswa karena selisih volume \\( 50\\text{ ml} \\) air dianggap tidak memengaruhi efektivitas larutan disinfektan di ruang praktik.", score: 0 },
                { text: "Menyiapkan larutan disinfektan sendiri sebelum jam praktikum dimulai agar terhindar dari risiko kesalahan takaran bahan kimia oleh siswa.", score: 0 },
                { text: "Meminta siswa menulis ulang label kemasan botol disinfektan dengan bahasa sehari-hari tanpa menggunakan simbol perbandingan rasio.", score: 0 },
                { text: "Memberikan tabel konversi jadi untuk semua ukuran wadah yang ada di laboratorium sehingga siswa tinggal mencocokkan angka.", score: 0 }
            ]),
            exp: "Kesalahan umum dalam literasi label kimia/kesehatan adalah mengacaukan rasio <em>part-to-part</em> (\\( 1:49 \\)) dengan <em>part-to-whole</em> (\\( 1/50 \\)). Membimbing siswa memahami hubungan keduanya memastikan keselamatan kerja dan akurasi dosis medis/keperawatan.",
            cat: "Pedagogik SMK - Literasi & Numerasi Vokasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI & NUMERASI (KULINER / TATA BOGA):</strong><br>Siswa kelas XI Konsentrasi Keahlian Kuliner sedang mempraktikkan pembuatan adonan roti manis dengan metode <em>baker's percentage</em>, di mana berat tepung terigu ditetapkan sebagai \\( 100\\% \\) (\\( 1.200\\text{ gram} \\)), air \\( 62\\% \\), ragi instan \\( 1,5\\% \\), dan garam \\( 1,8\\% \\). Beberapa siswa menghitung persentase air dan ragi berdasarkan total berat seluruh bahan, bukan berdasarkan berat tepung terigu, sehingga adonan menjadi terlalu lembek. Langkah pembimbingan Bu Sari yang paling tepat adalah...",
            ans: "Menjelaskan konvensi literasi resep industri bakery (<em>baker's percentage</em>) di mana setiap bahan dinyatakan relatif terhadap massa tepung (\\( m_{\\text{bahan}} = \\%_{\\text{bahan}} \\times m_{\\text{tepung}} \\)), lalu meminta siswa menghitung ulang formulasi untuk \\( 1.200\\text{ g} \\) tepung.",
            opts: cleanAndValidateOptions([
                { text: "Menjelaskan konvensi literasi resep industri bakery (<em>baker's percentage</em>) di mana setiap bahan dinyatakan relatif terhadap massa tepung (\\( m_{\\text{bahan}} = \\%_{\\text{bahan}} \\times m_{\\text{tepung}} \\)), lalu meminta siswa menghitung ulang formulasi untuk \\( 1.200\\text{ g} \\) tepung.", score: 1 },
                { text: "Meminta siswa menambahkan tepung terigu secara bertahap sambil diraba sampai adonan tidak lengket di tangan tanpa perlu mencatat ulang takarannya.", score: 0 },
                { text: "Mengubah seluruh resep di buku panduan praktik menjadi satuan gram baku agar siswa tidak perlu berurusan dengan perhitungan persentase.", score: 0 },
                { text: "Membiarkan adonan tersebut dipanggang hingga selesai agar siswa merasakan sendiri kegagalan produk tanpa diberikan penjelasan matematis.", score: 0 },
                { text: "Menugaskan satu siswa yang paling pintar matematika untuk menghitungkan resep bagi seluruh kelompok di kelas.", score: 0 }
            ]),
            exp: "<em>Baker's percentage</em> adalah standar literasi numerasi spesifik dalam industri kuliner/patiseri yang memudahkan penskalaan produksi. Memahami basis acuan persentase (massa tepung = \\( 100\\% \\)) melatih ketelitian matematis sesuai standar industri.",
            cat: "Pedagogik SMK - Literasi & Numerasi Vokasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI GRAFIK & ANALISIS ENERGI (TEKNIK KETENAGALISTRIKAN):</strong><br>Perhatikan diagram beban harian bengkel kelistrikan SMK yang ditampilkan Pak Yoga saat membahas efisiensi energi dan faktor daya (\\( \\cos \\varphi \\)):<div style='margin: 12px 0; text-align: center;'><svg width='320' height='135' viewBox='0 0 320 135' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='8' width='300' height='120' rx='8' fill='#F8FAFC' stroke='#CBD5E1' stroke-width='1.5'/><rect x='45' y='35' width='55' height='70' fill='#3B82F6' rx='3'/><text x='72' y='29' fill='#1E3A8A' font-size='8' font-weight='bold' text-anchor='middle'>08.00-10.00</text><text x='72' y='73' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>cos φ = 0,92</text><text x='72' y='118' fill='#334155' font-size='8' text-anchor='middle'>Penerangan</text><rect x='132' y='20' width='55' height='85' fill='#EF4444' rx='3'/><text x='159' y='16' fill='#7F1D1D' font-size='8' font-weight='bold' text-anchor='middle'>10.00-13.00</text><text x='159' y='65' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>cos φ = 0,68</text><text x='159' y='118' fill='#334155' font-size='8' text-anchor='middle'>Motor Induksi</text><rect x='219' y='50' width='55' height='55' fill='#10B981' rx='3'/><text x='246' y='44' fill='#064E3B' font-size='8' font-weight='bold' text-anchor='middle'>13.00-15.00</text><text x='246' y='80' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>cos φ = 0,95</text><text x='246' y='118' fill='#334155' font-size='8' text-anchor='middle'>Pemanas</text></svg></div>Untuk melatih kemampuan siswa menginterpretasi data teknis dan merancang solusi berbasis numerasi, tugas analisis yang paling tepat diberikan Pak Yoga adalah...",
            ans: "Meminta siswa menganalisis penyebab anjloknya \\( \\cos \\varphi \\) pada pukul \\( 10.00\\text{--}13.00 \\) akibat beban induktif motor listrik serta menghitung kapasitas bank kapasitor (\\( \\text{kVAR} \\)) untuk memperbaikinya menjadi \\( \\ge 0,85 \\).",
            opts: cleanAndValidateOptions([
                { text: "Meminta siswa menganalisis penyebab anjloknya \\( \\cos \\varphi \\) pada pukul \\( 10.00\\text{--}13.00 \\) akibat beban induktif motor listrik serta menghitung kapasitas bank kapasitor (\\( \\text{kVAR} \\)) untuk memperbaikinya menjadi \\( \\ge 0,85 \\).", score: 1 },
                { text: "Meminta siswa melarang penggunaan seluruh motor induksi pada pukul \\( 10.00\\text{--}13.00 \\) agar angka faktor daya pada diagram tetap tinggi.", score: 0 },
                { text: "Menugaskan siswa menyalin ulang diagram batang tersebut ke kertas milimeter blok dengan pewarnaan yang rapi untuk dinilai aspek estetikanya.", score: 0 },
                { text: "Meminta siswa menyebutkan jam berapa nilai \\( \\cos \\varphi \\) tertinggi dan terendah terjadi berdasarkan pembacaan langsung pada diagram.", score: 0 },
                { text: "Menjelaskan bahwa nilai \\( \\cos \\varphi = 0,68 \\) adalah hal wajar di bengkel sekolah sehingga tidak perlu dilakukan perhitungan kompensasi daya reaktif.", score: 0 }
            ]),
            exp: "Menganalisis fenomena kelistrikan dari diagram beban harian dan menghitung kompensasi daya reaktif (\\( Q_c = P (\\tan \\varphi_1 - \\tan \\varphi_2) \\)) mengintegrasikan literasi grafik teknis dan numerasi rekayasa secara otentik.",
            cat: "Pedagogik SMK - Literasi & Numerasi Vokasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI DATA & KOMUNIKASI BISNIS (PEMASARAN / BISNIS DIGITAL):</strong><br>Siswa kelas XI Bisnis Digital melakukan praktik analisis performa kampanye media sosial toko daring sekolah. Data menunjukkan tingkat tayangan (<em>impressions</em>) mencapai \\( 50.000 \\), tingkat klik (<em>CTR</em>) sebesar \\( 4\\% \\), namun tingkat konversi pembelian (<em>conversion rate</em>) dari pengunjung yang mengeklik hanya \\( 0,5\\% \\). Sebagian besar siswa berkesimpulan bahwa iklan mereka sudah sangat sukses karena jumlah tayangannya besar. Strategi pembimbingan Pak Reza yang paling tepat untuk mengasah literasi data dan numerasi bisnis siswa adalah...",
            ans: "Membimbing siswa menghitung corong konversi riil (\\( 50.000 \\times 4\\% \\times 0,5\\% = 10 \\) transaksi) serta mengevaluasi halaman arahan (<em>landing page</em>) dan salinan penawaran (<em>copywriting</em>) yang menyebabkan tingginya rasio pentalan.",
            opts: cleanAndValidateOptions([
                { text: "Membimbing siswa menghitung corong konversi riil (\\( 50.000 \\times 4\\% \\times 0,5\\% = 10 \\) transaksi) serta mengevaluasi halaman arahan (<em>landing page</em>) dan salinan penawaran (<em>copywriting</em>) yang menyebabkan tingginya rasio pentalan.", score: 1 },
                { text: "Menyetujui kesimpulan siswa dan memberikan nilai sempurna karena mencapai \\( 50.000 \\) tayangan merupakan prestasi luar biasa bagi akun sekolah.", score: 0 },
                { text: "Menyarankan siswa menambah anggaran iklan dua kali lipat tanpa mengubah konten maupun halaman produk agar jumlah tayangan mencapai \\( 100.000 \\).", score: 0 },
                { text: "Meminta siswa mengganti metrik penilaian keberhasilan kampanye menjadi jumlah tanda suka (<em>likes</em>) semata agar lebih mudah dihitung.", score: 0 },
                { text: "Memberikan kunci jawaban berupa persentase standar industri agar siswa tinggal membandingkan angkanya tanpa menghitung jumlah transaksi.", score: 0 }
            ]),
            exp: "Literasi data dalam bisnis digital mengharuskan siswa membedakan metrik kesombongan (<em>vanity metrics</em>) dengan metrik dampak bisnis melalui perhitungan berantai (<em>funnel conversion</em>) untuk mengambil keputusan perbaikan strategi pemasaran.",
            cat: "Pedagogik SMK - Literasi & Numerasi Vokasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI STANDAR MUTU & NUMERASI TOLERANSI (TEKNIK PEMESINAN):</strong><br>Pada praktik pembubutan poros bertingkat di bengkel Teknik Pemesinan, gambar kerja mencantumkan ukuran diameter \\( \\varnothing 25,00^{+0,02}_{-0,03}\\text{ mm} \\). Tiga orang siswa mengukur hasil bubutan mereka menggunakan mikrometer sekrup dan memperoleh hasil masing-masing: Andi \\( 25,02\\text{ mm} \\), Budi \\( 24,96\\text{ mm} \\), dan Citra \\( 24,98\\text{ mm} \\). Budi merasa produknya paling mendekati \\( 25,00\\text{ mm} \\) sehingga pasti lolos kendali mutu. Pendekatan pedagogis Pak Wahyu yang paling tepat untuk membangun literasi gambar teknik dan presisi numerasi adalah...",
            ans: "Meminta siswa menentukan interval toleransi yang diizinkan (\\( [24,97\\text{ mm};\\; 25,02\\text{ mm}] \\)), sehingga siswa dapat menyimpulkan secara mandiri bahwa poros Budi (\\( 24,96\\text{ mm} \\)) berada di luar batas bawah toleransi (<em>reject</em>) meskipun selisihnya hanya \\( 0,04\\text{ mm} \\).",
            opts: cleanAndValidateOptions([
                { text: "Meminta siswa menentukan interval toleransi yang diizinkan (\\( [24,97\\text{ mm};\\; 25,02\\text{ mm}] \\)), sehingga siswa dapat menyimpulkan secara mandiri bahwa poros Budi (\\( 24,96\\text{ mm} \\)) berada di luar batas bawah toleransi (<em>reject</em>) meskipun selisihnya hanya \\( 0,04\\text{ mm} \\).", score: 1 },
                { text: "Meloloskan seluruh hasil bubutan Andi, Budi, dan Citra karena perbedaan \\( 0,01\\text{ mm} \\) di bawah batas toleransi tidak akan terlihat oleh mata telanjang.", score: 0 },
                { text: "Menghukum Budi dengan memintanya mengulang pembubutan dari awal tanpa menjelaskan cara membaca simbol toleransi asimetris pada gambar teknik.", score: 0 },
                { text: "Mengubah standar toleransi pada gambar kerja menjadi \\( \\pm 0,10\\text{ mm} \\) agar tingkat kelulusan praktik siswa meningkat menjadi seratus persen.", score: 0 },
                { text: "Mengukur ulang seluruh benda kerja siswa menggunakan alat ukur guru dan langsung menempelkan label lulus atau gagal pada meja kerja masing-masing.", score: 0 }
            ]),
            exp: "Kemampuan membaca simbol toleransi geometrik/dimensi (literasi gambar teknik) dan membandingkan bilangan desimal presisi dalam interval tertutup (numerasi) merupakan kompetensi inti kendali mutu (<em>quality control</em>) pada manufaktur.",
            cat: "Pedagogik SMK - Literasi & Numerasi Vokasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI LINGKUNGAN & NUMERASI KIMIA TERAPAN (TEKNIK KIMIA INDUSTRI):</strong><br>Siswa kelas XII Teknik Kimia Industri menguji sampel air limbah hasil praktik pencelupan tekstil sebelum dibuang ke saluran kota. Baku mutu lingkungan menetapkan \\( \\text{pH} \\) aman berada pada rentang \\( 6,0 \\le \\text{pH} \\le 9,0 \\). Hasil pengukuran menunjukkan \\( \\text{pH} = 4,0 \\). Seorang siswa mengusulkan pengenceran sederhana dengan air bersih perbandingan \\( 1:1 \\) karena mengira \\( \\text{pH} \\) akan langsung naik menjadi \\( 8,0 \\). Langkah pembimbingan Bu Lina yang paling tepat adalah...",
            ans: "Membimbing siswa memahami bahwa skala \\( \\text{pH} = -\\log[\\text{H}^+] \\) bersifat logaritmik sehingga pengenceran \\( 1:1 \\) hanya menaikkan \\( \\text{pH} \\) sebesar \\( \\log 2 \\approx 0,30 \\) (menjadi \\( 4,3 \\)), lalu mengarahkan perhitungan stoikiometri penetralan menggunakan basa lemah.",
            opts: cleanAndValidateOptions([
                { text: "Membimbing siswa memahami bahwa skala \\( \\text{pH} = -\\log[\\text{H}^+] \\) bersifat logaritmik sehingga pengenceran \\( 1:1 \\) hanya menaikkan \\( \\text{pH} \\) sebesar \\( \\log 2 \\approx 0,30 \\) (menjadi \\( 4,3 \\)), lalu mengarahkan perhitungan stoikiometri penetralan menggunakan basa lemah.", score: 1 },
                { text: "Mempersilakan siswa melakukan pengenceran \\( 1:1 \\) terlebih dahulu karena logika perkalian linear dua kali lipat dari \\( 4,0 \\) memang menghasilkan angka \\( 8,0 \\).", score: 0 },
                { text: "Melarang siswa melakukan pengolahan limbah sendiri dan menyerahkan seluruh limbah cair praktikum kepada petugas kebersihan sekolah.", score: 0 },
                { text: "Meminta siswa menuangkan larutan natrium hidroksida pekat secara acak sedikit demi sedikit hingga kertas lakmus berubah menjadi biru tua.", score: 0 },
                { text: "Menugaskan siswa menghafal tabel logaritma basis sepuluh tanpa mengaitkannya dengan konsentrasi ion hidrogen dalam air limbah.", score: 0 }
            ]),
            exp: "Miskonsepsi linearitas pada skala logaritmik sangat umum terjadi. Menghubungkan konsep matematika logaritma dengan perhitungan stoikiometri pengolahan limbah (literasi lingkungan) melatih penalaran ilmiah dan tanggung jawab ekologis lulusan SMK.",
            cat: "Pedagogik SMK - Literasi & Numerasi Vokasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI KONTRAK & NUMERASI GAJI (MANAJEMEN PERKANTORAN):</strong><br>Dalam simulasi administrasi kepegawaian di kelas XI Manajemen Perkantoran dan Layanan Bisnis (MPLB), siswa diminta menghitung upah lembur seorang staf administrasi berdasarkan regulasi ketenagakerjaan: upah sejam adalah \\( \\frac{1}{173} \\times \\text{upah sebulan} \\), dengan tarif jam lembur pertama hari kerja sebesar \\( 1,5 \\times \\text{upah sejam} \\) dan jam lembur berikutnya sebesar \\( 2 \\times \\text{upah sejam} \\). Banyak siswa keliru mengalikan seluruh \\( 3 \\) jam lembur dengan faktor \\( 1,5 \\) karena tidak cermat membaca klausul aturan. Tindakan pedagogis terbaik Bu Rini adalah...",
            ans: "Melatih siswa membedah struktur teks regulasi hukum ketenagakerjaan per klausul syarat waktu dan memodelkannya ke dalam fungsi tangga numerik \\( U_{\\text{lembur}} = (1 \\times 1,5 + 2 \\times 2) \\times \\frac{\\text{Gaji}}{173} \\).",
            opts: cleanAndValidateOptions([
                { text: "Melatih siswa membedah struktur teks regulasi hukum ketenagakerjaan per klausul syarat waktu dan memodelkannya ke dalam fungsi tangga numerik \\( U_{\\text{lembur}} = (1 \\times 1,5 + 2 \\times 2) \\times \\frac{\\text{Gaji}}{173} \\).", score: 1 },
                { text: "Membenarkan perhitungan siswa karena selisih nominal uang lembur dianggap kecil dan tidak terlalu berpengaruh pada simulasi penggajian.", score: 0 },
                { text: "Memberikan templat slip gaji yang sudah dikunci rumusnya agar siswa tidak melakukan kesalahan saat memasukkan jam lembur karyawan.", score: 0 },
                { text: "Menghapus ketentuan perbedaan tarif jam pertama dan jam berikutnya dalam soal agar siswa dapat menghitung dengan perkalian tunggal.", score: 0 },
                { text: "Meminta siswa menghafal angka pembagi \\( 173 \\) beserta seluruh pasal undang-undang ketenagakerjaan di luar kepala.", score: 0 }
            ]),
            exp: "Administrasi perkantoran menuntut literasi dokumen hukum/regulasi yang presisi dan kemampuan menerjemahkan aturan bersyarat ke dalam perhitungan matematis bertingkat (<em>piecewise calculation</em>) agar hak pekerja terpenuhi secara akurat.",
            cat: "Pedagogik SMK - Literasi & Numerasi Vokasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI VISUAL & NUMERASI STOK (PERHOTELAN / HOUSEKEEPING):</strong><br>Pak Bagus, guru Perhotelan, mendapati siswa kelas XI kesulitan mengatur jadwal pembersihan kamar dan pemesanan ulang perlengkapan tamu (<em>guest amenities</em>) saat tingkat hunian hotel (<em>occupancy rate</em>) melonjak dari \\( 45\\% \\) menjadi \\( 90\\% \\) pada akhir pekan untuk hotel berkapasitas \\( 120 \\) kamar. Siswa sering kehabisan stok handuk bersih di tengah jam <em>check-in</em>. Langkah pembimbingan literasi operasional dan numerasi yang paling efektif adalah...",
            ans: "Membimbing siswa membaca laporan prakiraan hunian (<em>occupancy forecast</em>) dan menghitung kebutuhan par stok harian (\\( 120 \\times 90\\% \\times \\text{rasio per kamar} + \\text{cadangan } 15\\% \\)) untuk menyusun jadwal pencucian linen.",
            opts: cleanAndValidateOptions([
                { text: "Membimbing siswa membaca laporan prakiraan hunian (<em>occupancy forecast</em>) dan menghitung kebutuhan par stok harian (\\( 120 \\times 90\\% \\times \\text{rasio per kamar} + \\text{cadangan } 15\\% \\)) untuk menyusun jadwal pencucian linen.", score: 1 },
                { text: "Meminta siswa menumpuk seluruh persediaan handuk dari gudang utama ke dalam troli kamar sejak pagi hari agar tidak perlu bolak-balik.", score: 0 },
                { text: "Menegur siswa di depan tamu simulasi karena lambat bekerja tanpa mengevaluasi perencanaan kebutuhan stok yang mereka buat.", score: 0 },
                { text: "Mengurangi standar jumlah handuk yang disediakan di setiap kamar saat akhir pekan agar persediaan yang ada tetap mencukupi.", score: 0 },
                { text: "Menentukan sendiri jumlah handuk yang harus disiapkan setiap hari agar kegiatan praktik berjalan lancar tanpa hambatan.", score: 0 }
            ]),
            exp: "Dalam industri perhotelan, kemampuan membaca laporan okupansi (literasi dokumen operasional) dan menghitung kebutuhan inventaris proporsional beserta stok pengaman (numerasi logistik) mencegah kegagalan layanan prima.",
            cat: "Pedagogik SMK - Literasi & Numerasi Vokasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI MANUAL & NUMERASI KELISTRIKAN (TEKNIK AUDIO VIDEO):</strong><br>Siswa kelas X Teknik Audio Video (TAV) sedang merakit rangkaian catu daya teregulasi dan diminta memilih nilai resistor pembatas arus untuk dioda pemancar cahaya (LED) indikator yang memiliki spesifikasi tegangan maju \\( V_F = 2,0\\text{ V} \\) dan arus kerja maksimum \\( I_F = 20\\text{ mA} \\) pada sumber tegangan \\( V_S = 12\\text{ V} \\). Sebagian siswa memasang resistor \\( 100\\,\\Omega \\) karena hanya melihat angka pada tabel acak tanpa membaca lembar data (<em>datasheet</em>), sehingga LED langsung terbakar. Intervensi pedagogis paling tepat yang dilakukan Pak Danu adalah...",
            ans: "Membimbing siswa mengekstrak parameter batas aman dari <em>datasheet</em> komponen dan menerapkan Hukum Ohm \\( R = \\frac{V_S - V_F}{I_F} = \\frac{12 - 2}{0,02} = 500\\,\\Omega \\), lalu memilih nilai resistor standar seri E12 terdekat di atasnya (\\( 560\\,\\Omega \\)).",
            opts: cleanAndValidateOptions([
                { text: "Membimbing siswa mengekstrak parameter batas aman dari <em>datasheet</em> komponen dan menerapkan Hukum Ohm \\( R = \\frac{V_S - V_F}{I_F} = \\frac{12 - 2}{0,02} = 500\\,\\Omega \\), lalu memilih nilai resistor standar seri E12 terdekat di atasnya (\\( 560\\,\\Omega \\)).", score: 1 },
                { text: "Memilih resistor \\( 470\\,\\Omega \\) karena lebih dekat ke angka \\( 500\\,\\Omega \\) tanpa memperhatikan bahwa arus yang mengalir akan melebihi batas maksimum \\( 20\\text{ mA} \\).", score: 0 },
                { text: "Menyediakan kit komponen yang sudah dipasangkan resistor oleh teknisi laboratorium sehingga siswa tinggal menyolder sesuai lubang PCB.", score: 0 },
                { text: "Meminta siswa mengganti LED yang terbakar dengan lampu pijar mini agar lebih tahan terhadap lonjakan arus listrik rangkaian.", score: 0 },
                { text: "Menugaskan siswa menghafal kode warna gelang resistor dari 4 gelang hingga 6 gelang sebelum diizinkan menyentuh <em>breadboard</em>.", score: 0 }
            ]),
            exp: "Menggabungkan kemampuan membaca <em>datasheet</em> (literasi teknis elektronika), konversi satuan miliampere ke ampere, penerapan Hukum Ohm, serta pemilihan komponen standar seri E12 ke atas demi keamanan batas arus mencerminkan literasi-numerasi rekayasa yang utuh.",
            cat: "Pedagogik SMK - Literasi & Numerasi Vokasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI GRAFIK & STATISTIKA KUALITAS (TEKNIK INDUSTRI / LOGISTIK):</strong><br>Bu Maya menyajikan peta kendali mutu (<em>Control Chart</em>) jumlah cacat pengemasan produk pada kelas XII Teknik Logistik, di mana rata-rata cacat (\\( \\bar{x} \\)) adalah \\( 4 \\) unit per boks dengan Batas Kendali Atas (\\( \\text{UCL} \\)) sebesar \\( 9 \\) unit. Pada hari ke-12, jumlah cacat tercatat \\( 8 \\) unit (masih di bawah \\( \\text{UCL} \\)), namun selama \\( 7 \\) hari berturut-turut grafik menunjukkan tren naik secara konsisten dari \\( 2 \\) hingga \\( 8 \\) unit. Siswa menganggap proses pengemasan masih aman karena belum menyentuh garis \\( \\text{UCL} \\). Pertanyaan analisis terbaik Bu Maya untuk melatih literasi statistika proses adalah...",
            ans: "\"Meskipun titik ke-12 masih di bawah \\( \\text{UCL} = 9 \\), apa arti pola kenaikan beruntun selama \\( 7 \\) hari tersebut menurut aturan deteksi anomali proses, dan tindakan pencegahan apa yang harus segera diambil sebelum produk melewati batas toleransi?\"",
            opts: cleanAndValidateOptions([
                { text: "\"Meskipun titik ke-12 masih di bawah \\( \\text{UCL} = 9 \\), apa arti pola kenaikan beruntun selama \\( 7 \\) hari tersebut menurut aturan deteksi anomali proses, dan tindakan pencegahan apa yang harus segera diambil sebelum produk melewati batas toleransi?\"", score: 1 },
                { text: "\"Berapakah selisih antara jumlah cacat pada hari ke-12 dengan garis Batas Kendali Atas (\\( \\text{UCL} \\)) yang tertera pada grafik?\"", score: 0 },
                { text: "\"Setujukah kalian bahwa proses pengemasan baru perlu dihentikan apabila jumlah cacat sudah mencapai angka \\( 10 \\) unit per boks?\"", score: 0 },
                { text: "\"Coba hitung rata-rata ulang seluruh data dari hari pertama sampai hari ke-12 agar garis \\( \\bar{x} \\) bergeser ke atas menyesuaikan kondisi terbaru!\"", score: 0 },
                { text: "\"Hafalkan definisi <em>Upper Control Limit</em> dan <em>Lower Control Limit</em> yang ada pada modul pengendalian mutu logistik!\"", score: 0 }
            ]),
            exp: "Dalam <em>Statistical Process Control</em> (SPC), tren naik 7 titik berturut-turut (<em>run rule</em>) merupakan indikator penyimpangan sistematis yang memerlukan tindakan preventif sebelum melampaui batas toleransi. Pertanyaan ini melatih literasi pola data dan pengambilan keputusan proaktif.",
            cat: "Pedagogik SMK - Literasi & Numerasi Vokasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS INOVASI TEKNOLOGI & KERANGKA TPACK (TEKNIK KOMPUTER DAN JARINGAN):</strong><br>Pak Rudi, guru Teknik Komputer dan Jaringan (TKJ), memiliki perangkat router fisik yang jumlahnya terbatas (hanya \\( 2 \\) unit untuk \\( 36 \\) siswa) saat mengajarkan konfigurasi <em>Dynamic Routing OSPF</em> multi-area. Sebelumnya, ia hanya mendemonstrasikan konfigurasi di depan kelas menggunakan proyektor sementara sebagian besar siswa pasif menunggu giliran mencoba alat fisik. Jika Pak Rudi merancang ulang pembelajaran dengan menerapkan kerangka <em>Technological Pedagogical Content Knowledge</em> (TPACK) secara optimal, rancangan yang paling tepat adalah...",
            ans: "Mengombinasikan pendekatan <em>Problem-Based Learning</em> (PK) dengan simulator jaringan <em>Cisco Packet Tracer</em> (TK) untuk melatih perancangan dan <em>troubleshooting</em> topologi OSPF multi-area (CK) secara mandiri di tiap komputer siswa, dilanjutkan uji verifikasi pada router fisik secara bergilir.",
            opts: cleanAndValidateOptions([
                { text: "Mengombinasikan pendekatan <em>Problem-Based Learning</em> (PK) dengan simulator jaringan <em>Cisco Packet Tracer</em> (TK) untuk melatih perancangan dan <em>troubleshooting</em> topologi OSPF multi-area (CK) secara mandiri di tiap komputer siswa, dilanjutkan uji verifikasi pada router fisik secara bergilir.", score: 1 },
                { text: "Menayangkan video tutorial konfigurasi OSPF berdurasi \\( 60 \\) menit dari internet melalui proyektor kelas agar seluruh siswa dapat menonton langkah-langkahnya secara bersamaan tanpa berebut alat.", score: 0 },
                { text: "Meminta siswa mengerjakan kuis pilihan ganda daring melalui aplikasi gim interaktif tentang kepanjangan istilah-istilah protokol jaringan komputer sebelum masuk ke bengkel.", score: 0 },
                { text: "Mengganti seluruh kegiatan praktik jaringan fisik selamanya dengan simulasi virtual agar sekolah tidak perlu lagi menganggarkan biaya perawatan perangkat keras.", score: 0 },
                { text: "Menugaskan siswa membuat presentasi <em>PowerPoint</em> beranimasi menarik mengenai sejarah perkembangan protokol routing dari masa ke masa.", score: 0 }
            ]),
            exp: "Esensi TPACK terletak pada irisan harmonis antara penguasaan materi kejuruan (CK: OSPF multi-area), strategi pedagogik aktif (PK: PBL dan transisi simulasi-ke-nyata), serta pemilihan teknologi yang tepat guna (TK: simulator jaringan untuk mengatasi keterbatasan alat sekaligus memvalidasi pada perangkat fisik).",
            cat: "Pedagogik SMK - Inovasi Teknologi (TPACK & CLT)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS COGNITIVE LOAD THEORY (TEKNIK PENGELASAN):</strong><br>Perhatikan dua desain media pembelajaran digital yang dibuat untuk siswa pemula kelas X Teknik Pengelasan dalam memahami pengaturan parameter mesin las GMAW (MIG):<div style='margin: 12px 0; text-align: center;'><svg width='330' height='115' viewBox='0 0 330 115' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='10' width='145' height='95' rx='8' fill='#FEF2F2' stroke='#EF4444' stroke-width='1.5'/><text x='82' y='28' fill='#991B1B' font-size='9' font-weight='bold' text-anchor='middle'>Desain A (Split-Attention)</text><rect x='22' y='36' width='55' height='45' fill='#FEE2E2' stroke='#F87171'/><text x='49' y='61' fill='#7F1D1D' font-size='8' text-anchor='middle'>Diagram Panel</text><rect x='85' y='36' width='58' height='45' fill='#FEE2E2' stroke='#F87171'/><text x='114' y='56' fill='#7F1D1D' font-size='7' text-anchor='middle'>Teks Panjang</text><text x='114' y='67' fill='#7F1D1D' font-size='7' text-anchor='middle'>di Halaman Lain</text><text x='82' y='96' fill='#B91C1C' font-size='7.5' text-anchor='middle'>+ Musik Latar &amp; Animasi</text><rect x='175' y='10' width='145' height='95' rx='8' fill='#ECFDF5' stroke='#10B981' stroke-width='1.5'/><text x='247' y='28' fill='#065F46' font-size='9' font-weight='bold' text-anchor='middle'>Desain B (Terintegrasi)</text><rect x='190' y='36' width='115' height='45' fill='#D1FAE5' stroke='#34D399'/><text x='247' y='55' fill='#064E3B' font-size='8' font-weight='bold' text-anchor='middle'>Diagram Panel + Callout</text><text x='247' y='67' fill='#064E3B' font-size='7.5' text-anchor='middle'>Penjelasan Singkat Terpadu</text><text x='247' y='96' fill='#047857' font-size='7.5' text-anchor='middle'>Narasi Audio Tanpa Musik</text></svg></div>Berdasarkan <em>Cognitive Load Theory</em> (CLT) dari John Sweller dan prinsip pembelajaran multimedia Richard Mayer, mengapa Desain B jauh lebih efektif daripada Desain A bagi siswa pemula?",
            ans: "Desain B meminimalkan beban kognitif ekstrinsik (<em>extraneous cognitive load</em>) dengan mengatasi efek pemecahan perhatian (<em>split-attention effect</em>), menghilangkan detail seduktif (musik latar), dan memanfaatkan saluran visual-auditori secara komplementer (prinsip modalitas).",
            opts: cleanAndValidateOptions([
                { text: "Desain B meminimalkan beban kognitif ekstrinsik (<em>extraneous cognitive load</em>) dengan mengatasi efek pemecahan perhatian (<em>split-attention effect</em>), menghilangkan detail seduktif (musik latar), dan memanfaatkan saluran visual-auditori secara komplementer (prinsip modalitas).", score: 1 },
                { text: "Desain B meningkatkan beban kognitif intrinsik (<em>intrinsic cognitive load</em>) secara maksimal sehingga memori jangka pendek siswa dipaksa bekerja lebih keras.", score: 0 },
                { text: "Desain A gagal karena menggunakan warna merah yang secara psikologis menghambat pembentukan skema motorik pengelasan pada memori jangka panjang.", score: 0 },
                { text: "Desain B menyatukan teks tertulis panjang yang identik dengan narasi audio (prinsip redundansi) agar siswa dapat membaca sambil mendengarkan kata yang sama.", score: 0 },
                { text: "Desain A memiliki jumlah informasi teknis yang lebih sedikit sehingga tidak memenuhi kapasitas minimum memori kerja siswa SMK.", score: 0 }
            ]),
            exp: "Dalam <em>Cognitive Load Theory</em>, desain instruksional yang buruk (teks terpisah dari gambar, musik latar yang mengganggu/<em>seductive details</em>) menciptakan beban kognitif ekstrinsik yang menyita kapasitas memori kerja (<em>working memory</em>), sehingga menghambat pembentukan skema kognitif (<em>germane load</em>).",
            cat: "Pedagogik SMK - Inovasi Teknologi (TPACK & CLT)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS TPACK & SIMULASI INTERAKTIF (FARMASI KLINIS DAN KOMUNITAS):</strong><br>Bu Santi mengajar mata pelajaran Pelayanan Farmasi di SMK dan ingin melatih siswa kelas XI mengidentifikasi interaksi obat berbahaya (<em>drug-drug interactions</em>) serta memberikan konseling kepada pasien. Jika digunakan simulasi langsung di apotek mitra, kesalahan siswa dapat membahayakan keselamatan pasien nyata. Penerapan TPACK tingkat tinggi yang paling sesuai untuk menjembatani kesenjangan kompetensi ini adalah...",
            ans: "Menggunakan simulasi kasus klinis bercabang (<em>branching scenario</em>) berbasis aplikasi e-resep interaktif yang dipadukan dengan bermain peran (<em>role-play</em>) konseling pasien terstandar serta umpan balik analitik otomatis atas ketepatan skrining resep.",
            opts: cleanAndValidateOptions([
                { text: "Menggunakan simulasi kasus klinis bercabang (<em>branching scenario</em>) berbasis aplikasi e-resep interaktif yang dipadukan dengan bermain peran (<em>role-play</em>) konseling pasien terstandar serta umpan balik analitik otomatis atas ketepatan skrining resep.", score: 1 },
                { text: "Meminta siswa membaca daftar interaksi obat dalam buku ISO (Informasi Spesialite Obat) secara bergantian di depan kelas menggunakan mikrofon.", score: 0 },
                { text: "Menggunakan aplikasi presentasi daring dengan latar belakang animasi bergerak untuk menampilkan ratusan tabel nama generik dan nama dagang obat.", score: 0 },
                { text: "Menugaskan siswa membuat video TikTok berdurasi \\( 15 \\) detik tentang bahaya penyalahgunaan antibiotik tanpa melakukan latihan skrining resep.", score: 0 },
                { text: "Mengadakan ujian daring berbasis pengatur waktu ketat berisi soal hafalan dosis lazim obat tanpa menyediakan konteks keluhan pasien.", score: 0 }
            ]),
            exp: "Skenario bercabang (<em>branching scenario</em>) pada aplikasi e-resep memungkinkan siswa mengalami konsekuensi keputusan klinis secara aman (<em>safe-to-fail environment</em>), memadukan konten farmakologi (CK), pedagogi simulasi peran (PK), dan teknologi simulasi klinis (TK).",
            cat: "Pedagogik SMK - Inovasi Teknologi (TPACK & CLT)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS COGNITIVE LOAD THEORY - SEGMENTING & WORKED EXAMPLES (TEKNIK ELEKTRONIKA):</strong><br>Pak Bima mendapati siswa kelas X Teknik Elektronika Industri mengalami kebingungan berat (<em>cognitive overload</em>) ketika diminta langsung merancang dan memprogram mikrokontroler untuk sistem kendali suhu otomatis berbasis PID dalam satu pertemuan berdurasi \\( 4 \\) jam pelajaran. Berdasarkan prinsip pengelolaan beban kognitif intrinsik dan <em>germane load</em> dalam <em>Cognitive Load Theory</em>, strategi desain pembelajaran paling tepat yang harus diterapkan Pak Bima adalah...",
            ans: "Menerapkan prinsip segmentasi (memecah materi menjadi sub-modul: pembacaan sensor suhu, aktuator pemanas, lalu logika kendali) dan memberikan contoh terbimbing (<em>worked examples</em>) dengan kode beranotasi sebelum beralih ke pemecahan masalah mandiri (<em>fading</em>).",
            opts: cleanAndValidateOptions([
                { text: "Menerapkan prinsip segmentasi (memecah materi menjadi sub-modul: pembacaan sensor suhu, aktuator pemanas, lalu logika kendali) dan memberikan contoh terbimbing (<em>worked examples</em>) dengan kode beranotasi sebelum beralih ke pemecahan masalah mandiri (<em>fading</em>).", score: 1 },
                { text: "Meminta siswa langsung mencari referensi kode program lengkap di internet dan menyalinnya ke IDE agar proyek kendali suhu selesai tepat waktu.", score: 0 },
                { text: "Menjelaskan seluruh teori persamaan diferensial-integral kendali PID secara mendalam selama \\( 3 \\) jam pertama sebelum siswa menyentuh papan mikrokontroler.", score: 0 },
                { text: "Memberikan tantangan pemrograman tanpa panduan apa pun (<em>pure discovery learning</em>) sejak menit pertama agar kemandirian berpikir siswa teruji.", score: 0 },
                { text: "Menambahkan efek suara dan animasi transisi pada setiap baris kode program yang ditampilkan di layar proyektor agar siswa tidak mengantuk.", score: 0 }
            ]),
            exp: "Untuk materi dengan interaktivitas elemen tinggi (<em>high element interactivity</em>) seperti pemrograman kendali PID, pemula membutuhkan segmentasi bertahap dan <em>worked-example effect</em> diikuti teknik <em>fading</em> (pengurangan bantuan bertahap) untuk membangun skema kognitif tanpa membebani memori kerja.",
            cat: "Pedagogik SMK - Inovasi Teknologi (TPACK & CLT)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS INTEGRASI AUGMENTED REALITY & TPACK (TEKNIK ALAT BERAT):</strong><br>Di bengkel Teknik Alat Berat, siswa kelas XI kesulitan memahami mekanisme aliran fluida bertekanan tinggi di dalam katup kontrol hidrolik (<em>main control valve</em>) yang tertutup rapat oleh rumah logam (<em>housing</em>). Bengkel sekolah belum memiliki unit katup potongan (<em>cutaway model</em>). Jika guru ingin mengintegrasikan teknologi sesuai prinsip TPACK untuk mengatasi hambatan visualisasi internal ini, solusi paling tepat adalah...",
            ans: "Memanfaatkan aplikasi <em>Augmented Reality</em> (AR) model \\( 3\\text{D} \\) interaktif yang memungkinkan siswa membedah lapisan katup secara virtual, mengatur arah aliran fluida, dan menghubungkannya dengan skema diagram hidrolik saat praktikum.",
            opts: cleanAndValidateOptions([
                { text: "Memanfaatkan aplikasi <em>Augmented Reality</em> (AR) model \\( 3\\text{D} \\) interaktif yang memungkinkan siswa membedah lapisan katup secara virtual, mengatur arah aliran fluida, dan menghubungkannya dengan skema diagram hidrolik saat praktikum.", score: 1 },
                { text: "Membongkar paksa satu-satunya unit <em>main control valve</em> operasional milik bengkel menggunakan gerinda potong agar siswa bisa melihat bagian dalamnya.", score: 0 },
                { text: "Menampilkan foto dua dimensi komponen luar katup kontrol hidrolik pada salindia presentasi dan meminta siswa membayangkan jalur alirannya.", score: 0 },
                { text: "Menugaskan siswa mengunduh berbagai aplikasi gim balap alat berat di ponsel pintar masing-masing sebagai tugas pengayaan di rumah.", score: 0 },
                { text: "Membacakan deskripsi cara kerja katup kontrol hidrolik dari buku teks terjemahan secara perlahan agar siswa dapat mencatat setiap istilahnya.", score: 0 }
            ]),
            exp: "Teknologi AR \\( 3\\text{D} \\) interaktif memberikan nilai tambah pedagogis yang tidak dapat digantikan oleh media statis biasa (transformasi pada model SAMR/TPACK), karena memvisualisasikan proses internal yang tersembunyi (<em>invisible phenomena</em>) dan mengaitkannya langsung dengan skema teknis.",
            cat: "Pedagogik SMK - Inovasi Teknologi (TPACK & CLT)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS COGNITIVE LOAD THEORY - MODALITY & REDUNDANCY PRINCIPLE (BUSANA / TATA BUSANA):</strong><br>Bu Tari membuat video tutorial digital langkah pembuatan pola pecah model gaun pesta untuk kelas XI Konsentrasi Keahlian Busana. Dalam video tersebut, ia menampilkan animasi garis pola secara bertahap, disertai teks narasi panjang di bagian bawah layar yang dibacakan kata demi kata secara persis oleh suara narator. Setelah menonton, banyak siswa mengeluh pusing dan tertinggal langkah menggambar pola. Berdasarkan <em>Cognitive Load Theory</em>, kesalahan desain video Bu Tari terletak pada...",
            ans: "Terjadinya efek redundansi (<em>redundancy effect</em>) karena saluran visual terbebani secara bersamaan oleh animasi garis pola dan pembacaan teks panjang yang isinya identik dengan narasi audio.",
            opts: cleanAndValidateOptions([
                { text: "Terjadinya efek redundansi (<em>redundancy effect</em>) karena saluran visual terbebani secara bersamaan oleh animasi garis pola dan pembacaan teks panjang yang isinya identik dengan narasi audio.", score: 1 },
                { text: "Kurangnya variasi jenis huruf (<em>font</em>) dan warna-warni berkedip pada teks takarir sehingga siswa kurang tertarik membaca instruksi di layar.", score: 0 },
                { text: "Penggunaan animasi pembuatan pola secara bertahap yang seharusnya ditampilkan sekaligus dalam satu gambar akhir agar menghemat durasi video.", score: 0 },
                { text: "Tidak adanya musik instrumental bertempo cepat yang mengiringi suara narator selama proses penjelasan ukuran garis pola berlangsung.", score: 0 },
                { text: "Terlalu sedikitnya istilah asing bahasa Prancis dalam narasi video sehingga siswa tidak tertantang untuk membuka kamus mode.", score: 0 }
            ]),
            exp: "Prinsip redundansi dalam CLT dan pembelajaran multimedia menyatakan bahwa menyajikan teks tertulis panjang yang persis sama dengan narasi lisan bersamaan dengan animasi visual justru membebani saluran visual secara berlebihan (<em>visual channel overload</em>). Sebaiknya cukup gunakan animasi visual + narasi audio + label kata kunci singkat.",
            cat: "Pedagogik SMK - Inovasi Teknologi (TPACK & CLT)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS TPACK & ASESMEN OTENTIK BERBASIS CLOUD (REKAYASA PERANGKAT LUNAK):</strong><br>Pak Ilham mengajar pemrograman web kolaboratif di kelas XI Rekayasa Perangkat Lunak (RPL). Selama ini, siswa mengumpulkan tugas proyek dengan mengirimkan folder kode sumber terkompresi (<code>.zip</code>) melalui pesan instan, sehingga Pak Ilham kesulitan melacak kontribusi riil setiap anggota kelompok serta menguji fungsionalitas aplikasi secara cepat. Transformasi pembelajaran berbasis TPACK yang paling mencerminkan praktik industri perangkat lunak modern adalah...",
            ans: "Mengintegrasikan sistem kontrol versi kolaboratif (<em>Git/GitHub</em>) dengan alur kerja <em>pull request</em> dan tinjauan kode sejawat (<em>peer code review</em>) serta penyebaran otomatis (<em>CI/CD preview</em>) untuk menilai kualitas kode maupun kontribusi individual secara transparan.",
            opts: cleanAndValidateOptions([
                { text: "Mengintegrasikan sistem kontrol versi kolaboratif (<em>Git/GitHub</em>) dengan alur kerja <em>pull request</em> dan tinjauan kode sejawat (<em>peer code review</em>) serta penyebaran otomatis (<em>CI/CD preview</em>) untuk menilai kualitas kode maupun kontribusi individual secara transparan.", score: 1 },
                { text: "Meminta siswa mencetak seluruh baris kode sumber aplikasi web mereka di atas kertas A4 dan menjilidnya agar mudah diperiksa oleh guru di ruang guru.", score: 0 },
                { text: "Mengubah seluruh proyek pengembangan perangkat lunak menjadi tugas individu murni agar guru tidak perlu repot menilai pembagian kerja antaranggota kelompok.", score: 0 },
                { text: "Meminta setiap kelompok mengirimkan rekaman layar berdurasi \\( 30 \\) menit yang memperlihatkan wajah seluruh anggota kelompok saat mengetik kode.", score: 0 },
                { text: "Menggunakan formulir kuis daring pilihan ganda untuk menguji kemampuan siswa memperbaiki kesalahan sintaks (<em>debugging</em>) aplikasi web.", score: 0 }
            ]),
            exp: "Penggunaan <em>Git/GitHub</em> dengan <em>code review</em> memadukan konten rekayasa perangkat lunak standar industri (CK), pedagogi kolaboratif dan asesmen proses yang adil (PK), serta platform kolaborasi pengembang (TK).",
            cat: "Pedagogik SMK - Inovasi Teknologi (TPACK & CLT)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PEMANFAATAN KECERDASAN ARTIFISIAL / AI SECARA ETIS & PEDAGOGIS (MULTIMEDIA / ANIMASI):</strong><br>Dalam kelas XII Konsentrasi Keahlian Animasi, beberapa siswa mulai menggunakan generator gambar berbasis <em>Artificial Intelligence</em> (AI) untuk membuat seluruh lembar konsep karakter (<em>character sheet</em>) dan latar belakang cerita, lalu mengumpulkannya sebagai karya orisinal mereka. Sikap dan langkah pedagogis guru yang paling bijak dalam menyikapi perkembangan teknologi AI sesuai kerangka TPACK dan literasi etis adalah...",
            ans: "Merancang rubrik penilaian yang mewajibkan siswa mendokumentasikan proses iterasi desain (sketsa awal anatomi, penyusunan <em>prompt</em> sebagai alat eksplorasi ide, serta penyuntingan manual lanjutan) sehingga AI diposisikan sebagai asisten kreatif, bukan pengganti penguasaan kompetensi dasar.",
            opts: cleanAndValidateOptions([
                { text: "Merancang rubrik penilaian yang mewajibkan siswa mendokumentasikan proses iterasi desain (sketsa awal anatomi, penyusunan <em>prompt</em> sebagai alat eksplorasi ide, serta penyuntingan manual lanjutan) sehingga AI diposisikan sebagai asisten kreatif, bukan pengganti penguasaan kompetensi dasar.", score: 1 },
                { text: "Melarang total penggunaan segala bentuk perangkat lunak digital dan mewajibkan seluruh siswa kembali menggambar menggunakan pensil dan cat air sepanjang semester.", score: 0 },
                { text: "Menerima seluruh hasil gambar mentah dari AI tanpa verifikasi proses karena industri kreatif masa depan tidak lagi membutuhkan keterampilan menggambar dasar.", score: 0 },
                { text: "Memberikan sanksi skorsing kepada siswa yang kedapatan membuka situs AI di laboratorium komputer sekolah tanpa memberikan edukasi mengenai batasan penggunaannya.", score: 0 },
                { text: "Mengganti seluruh capaian pembelajaran perancangan karakter menjadi mata pelajaran rekayasa teks perintah AI (<em>prompt engineering</em>) semata.", score: 0 }
            ]),
            exp: "Integrasi AI dalam pendidikan vokasi harus menjaga keseimbangan antara penguasaan keterampilan fundamental (CK) dan pemanfaatan teknologi mutakhir (TK) melalui asesmen berbasis proses (PK) agar siswa tetap membangun kapabilitas kreatif dan integritas akademik.",
            cat: "Pedagogik SMK - Inovasi Teknologi (TPACK & CLT)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS COGNITIVE LOAD THEORY - EXPERTISE REVERSAL EFFECT (TEKNIK SEPEDA MOTOR):</strong><br>Pak Hendri mengajar dua kelompok siswa pada mata pelajaran Perawatan Sistem Kelistrikan Sepeda Motor: siswa kelas X yang baru mengenal simbol diagram kabel (<em>wiring diagram</em>), dan siswa kelas XII yang telah menyelesaikan Praktik Kerja Lapangan (PKL) di bengkel resmi selama \\( 6 \\) bulan. Pak Hendri memberikan lembar kerja dengan panduan langkah demi langkah yang sangat rinci kepada kedua kelompok tersebut. Ternyata siswa kelas XII justru merasa bosan, terhambat, dan performanya menurun dibanding saat diberi studi kasus kerusakan terbuka. Fenomena ini dalam <em>Cognitive Load Theory</em> dikenal sebagai...",
            ans: "<em>Expertise reversal effect</em>, di mana perancah instruksional (<em>scaffolding</em>) terperinci yang sangat efektif bagi pemula justru menjadi beban kognitif ekstrinsik yang redundan dan menghambat pembelajar mahir yang telah memiliki skema kognitif matang.",
            opts: cleanAndValidateOptions([
                { text: "<em>Expertise reversal effect</em>, di mana perancah instruksional (<em>scaffolding</em>) terperinci yang sangat efektif bagi pemula justru menjadi beban kognitif ekstrinsik yang redundan dan menghambat pembelajar mahir yang telah memiliki skema kognitif matang.", score: 1 },
                { text: "<em>Split-attention effect</em>, di mana siswa kelas XII tidak mampu menggabungkan informasi antara panduan teks dengan posisi kabel pada unit sepeda motor.", score: 0 },
                { text: "<em>Modality effect</em>, di mana instruksi yang disajikan secara tertulis jauh lebih sulit dipahami oleh siswa berpengalaman dibandingkan instruksi lisan.", score: 0 },
                { text: "<em>Seductive details effect</em>, di mana pengalaman PKL di bengkel resmi membuat siswa meremehkan aturan keselamatan kerja di bengkel sekolah.", score: 0 },
                { text: "<em>Working memory depletion</em>, di mana kapasitas memori jangka panjang siswa kelas XII telah penuh sehingga tidak mampu menerima informasi baru.", score: 0 }
            ]),
            exp: "<em>Expertise reversal effect</em> (Kalyuga dkk.) menegaskan bahwa desain instruksional harus adaptif terhadap tingkat keahlian awal siswa: pemula memerlukan <em>worked examples</em> dan panduan rinci, sedangkan siswa berpengalaman membutuhkan masalah terbuka (<em>problem-solving</em>) dengan bimbingan minimal.",
            cat: "Pedagogik SMK - Inovasi Teknologi (TPACK & CLT)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS TPACK & LEARNING MANAGEMENT SYSTEM ADAPTIF (TEKNIK GEOMATIKA):</strong><br>Siswa kelas XI Teknik Geomatika memiliki kecepatan penguasaan yang sangat beragam dalam mengolah data poligon tertutup menggunakan perangkat lunak pemetaan digital. Sebagian siswa cepat menyelesaikan perhitungan koreksi sudut dan koordinat, sementara sebagian lainnya masih terkendala pada tahapan koreksi kesalahan penutup jarak. Rancangan pembelajaran berbasis TPACK yang paling efektif untuk memfasilitasi diferensiasi ini adalah...",
            ans: "Menyusun alur belajar bercabang pada <em>Learning Management System</em> (LMS) yang dilengkapi video mikro-tutorial bersegmen, dataset latihan bertingkat, serta forum pendampingan sejawat (<em>peer tutoring</em>) bagi siswa yang telah menuntaskan modul inti untuk membimbing rekannya.",
            opts: cleanAndValidateOptions([
                { text: "Menyusun alur belajar bercabang pada <em>Learning Management System</em> (LMS) yang dilengkapi video mikro-tutorial bersegmen, dataset latihan bertingkat, serta forum pendampingan sejawat (<em>peer tutoring</em>) bagi siswa yang telah menuntaskan modul inti untuk membimbing rekannya.", score: 1 },
                { text: "Menahan seluruh siswa yang sudah selesai agar duduk diam menunggu teman-temannya yang lambat selama sisa jam pelajaran berlangsung.", score: 0 },
                { text: "Melanjutkan materi ke pemetaan topografi kontur meskipun separuh kelas belum mampu menutup poligon dasar agar target silabus tercapai.", score: 0 },
                { text: "Mengunggah satu berkas PDF modul setebal \\( 250 \\) halaman ke grup pesan kelas dan meminta siswa mempelajarinya secara mandiri di rumah.", score: 0 },
                { text: "Memberikan pekerjaan rumah tambahan dua kali lipat kepada siswa yang lambat mengolah data agar mereka terpacu mengejar ketertinggalan.", score: 0 }
            ]),
            exp: "Pemanfaatan LMS dengan alur adaptif, video mikro-tutorial (mengurangi beban kognitif), dan <em>peer tutoring</em> memadukan teknologi pendidikan (TK) dengan pedagogi berdiferensiasi (PK) untuk penguasaan komputasi survei pemetaan (CK).",
            cat: "Pedagogik SMK - Inovasi Teknologi (TPACK & CLT)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS TPACK & TEKNOLOGI IOT DALAM PEMBELAJARAN (AGRIBISNIS PERIKANAN):</strong><br>Siswa kelas XI Agribisnis Perikanan Air Tawar sering gagal menjaga tingkat kelulusan hidup (<em>survival rate</em>) benih ikan nila pada kolam pendederan karena fluktuasi kadar oksigen terlarut (DO) dan suhu air pada dini hari tidak terpantau saat siswa berada di luar jam sekolah. Pak Taufik merancang proyek terintegrasi berbasis teknologi. Pendekatan yang paling mencerminkan penerapan TPACK bermakna adalah...",
            ans: "Membimbing siswa merakit dan mengkalibrasi sensor kualitas air berbasis <em>Internet of Things</em> (IoT) yang mengirimkan data <em>real-time</em> ke dasbor ponsel siswa, lalu menggunakan data historis tersebut untuk menganalisis pola waktu pemberian pakan dan aktivasi aerator.",
            opts: cleanAndValidateOptions([
                { text: "Membimbing siswa merakit dan mengkalibrasi sensor kualitas air berbasis <em>Internet of Things</em> (IoT) yang mengirimkan data <em>real-time</em> ke dasbor ponsel siswa, lalu menggunakan data historis tersebut untuk menganalisis pola waktu pemberian pakan dan aktivasi aerator.", score: 1 },
                { text: "Memasang sistem otomatisasi penuh yang dikendalikan oleh teknisi luar sehingga siswa tidak perlu lagi melakukan pengukuran kualitas air kolam.", score: 0 },
                { text: "Menugaskan jadwal piket begadang bagi siswa secara bergiliran setiap malam di kolam sekolah untuk mengukur suhu air menggunakan termometer raksa.", score: 0 },
                { text: "Mengganti praktik pemeliharaan benih ikan hidup dengan menonton tayangan dokumenter budidaya ikan modern dari luar negeri.", score: 0 },
                { text: "Meminta siswa mencatat perkiraan suhu air berdasarkan perasaan tangan masing-masing setiap pagi sebelum jam pelajaran pertama dimulai.", score: 0 }
            ]),
            exp: "Integrasi sensor IoT dalam budidaya perikanan memadukan penguasaan biologi/kualitas air (CK), pembelajaran berbasis proyek dan analisis data empiris (PK), serta teknologi pemantauan jarak jauh (TK) yang relevan dengan konsep <em>Smart Aquaculture</em>.",
            cat: "Pedagogik SMK - Inovasi Teknologi (TPACK & CLT)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PSIKOLOGI PENDIDIKAN - GROWTH MINDSET (TEKNIK FABRIKASI LOGAM):</strong><br>Saat ujian praktik awal pengelasan pipa posisi 3G, hasil lasan Raka mengalami cacat <em>undercut</em> dan porositas sehingga mendapat skor di bawah standar industri. Raka tampak putus asa dan berkata kepada gurunya, <em>\"Saya memang tidak punya bakat tangan stabil untuk jadi tukang las, Pak. Lebih baik saya pindah jurusan saja.\"</em> Berdasarkan teori <em>Growth Mindset</em> dari Carol Dweck, respons verbal dan tindakan pedagogis guru yang paling tepat adalah...",
            ans: "\"Hasil lasan ini menunjukkan kecepatan ayunan elektroda dan sudut torch-mu <em>belum</em> stabil pada sambungan atas—itu keterampilan teknis yang bisa dilatih. Mari kita analisis rekaman gerakan tanganmu dan latih pola ayunan pada pelat datar terlebih dahulu.\"",
            opts: cleanAndValidateOptions([
                { text: "\"Hasil lasan ini menunjukkan kecepatan ayunan elektroda dan sudut torch-mu <em>belum</em> stabil pada sambungan atas—itu keterampilan teknis yang bisa dilatih. Mari kita analisis rekaman gerakan tanganmu dan latih pola ayunan pada pelat datar terlebih dahulu.\"", score: 1 },
                { text: "\"Jangan berkecil hati, Raka. Nilai teori kamu di kelas sudah sangat bagus kok, jadi tidak masalah kalau keterampilan praktik lasmu memang kurang berbakat.\"", score: 0 },
                { text: "\"Memang tidak semua orang terlahir dengan ketenangan tangan yang cocok untuk pekerjaan pengelasan pipa, tapi kamu harus tetap bertahan sampai lulus.\"", score: 0 },
                { text: "\"Kamu pasti bisa karena kamu adalah salah satu siswa paling cerdas di kelas ini! Coba ulangi saja pengelasan pipa 3G sekarang sampai berhasil.\"", score: 0 },
                { text: "\"Kalau kamu menyerah hanya karena satu kali gagal uji las, bagaimana kamu bisa bersaing saat melamar kerja di industri galangan kapal nanti?\"", score: 0 }
            ]),
            exp: "<em>Growth mindset</em> memandang kegagalan bukan sebagai bukti kurangnya bakat bawaan (<em>fixed mindset</em>), melainkan indikator area keterampilan yang 'belum' dikuasai (<em>the power of yet</em>) dan memerlukan strategi latihan yang terarah dan spesifik.",
            cat: "Pedagogik SMK - Psikologi Pendidikan & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PEMBELAJARAN SOSIAL EMOSIONAL - CASEL (MANAJEMEN KONFLIK KELOMPOK):</strong><br>Perhatikan skema lima kompetensi inti Pembelajaran Sosial Emosional (PSE) menurut kerangka CASEL berikut:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='120' viewBox='0 0 330 120' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='12' width='310' height='96' rx='10' fill='#EEF2FF' stroke='#6366F1' stroke-width='1.5'/><circle cx='165' cy='60' r='24' fill='#4F46E5'/><text x='165' y='63' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>CASEL</text><rect x='22' y='20' width='95' height='24' rx='5' fill='#DBEAFE' stroke='#2563EB'/><text x='69' y='35' fill='#1E3A8A' font-size='8' font-weight='bold' text-anchor='middle'>Self-Awareness</text><rect x='213' y='20' width='95' height='24' rx='5' fill='#FCE7F3' stroke='#DB2777'/><text x='260' y='35' fill='#831843' font-size='8' font-weight='bold' text-anchor='middle'>Self-Management</text><rect x='22' y='76' width='95' height='24' rx='5' fill='#FEF3C7' stroke='#D97706'/><text x='69' y='91' fill='#78350F' font-size='8' font-weight='bold' text-anchor='middle'>Social Awareness</text><rect x='213' y='76' width='95' height='24' rx='5' fill='#D1FAE5' stroke='#059669'/><text x='260' y='91' fill='#064E3B' font-size='8' font-weight='bold' text-anchor='middle'>Relationship Skills</text><rect x='105' y='92' width='120' height='14' rx='4' fill='#E0E7FF'/><text x='165' y='102' fill='#312E81' font-size='7.5' font-weight='bold' text-anchor='middle'>Responsible Decision-Making</text></svg></div>Dalam praktik proyek sistem informasi kasir di kelas XII RPL, dua siswa berselisih tajam hingga saling menyalahkan di depan kelompok karena perbedaan pendekatan arsitektur basis data yang menyebabkan aplikasi galat. Tindakan guru untuk memfasilitasi pengembangan <em>Self-Management</em> dan <em>Relationship Skills</em> siswa adalah...",
            ans: "Mengajak kedua siswa mengambil jeda menenangkan emosi (<em>cooling down</em>), memandu mereka menyampaikan sudut pandang teknis menggunakan pernyataan 'Saya' tanpa menyerang pribadi, lalu menyepakati kriteria objektif untuk menguji kedua opsi desain basis data.",
            opts: cleanAndValidateOptions([
                { text: "Mengajak kedua siswa mengambil jeda menenangkan emosi (<em>cooling down</em>), memandu mereka menyampaikan sudut pandang teknis menggunakan pernyataan 'Saya' tanpa menyerang pribadi, lalu menyepakati kriteria objektif untuk menguji kedua opsi desain basis data.", score: 1 },
                { text: "Langsung memisahkan kedua siswa tersebut ke dalam kelompok yang berbeda agar tidak terjadi keributan lanjutan selama jam praktik di laboratorium.", score: 0 },
                { text: "Menentukan secara sepihak desain basis data mana yang harus dipakai oleh kelompok tersebut agar diskusi yang membuang waktu segera berakhir.", score: 0 },
                { text: "Membiarkan kedua siswa tersebut berdebat keras sampai salah satu mengalah karena dunia kerja teknologi memang menuntut mental yang keras.", score: 0 },
                { text: "Mengurangi nilai sikap kedua siswa pada rapor semester sebagai peringatan keras agar tidak beradu argumen saat bekerja dalam tim.", score: 0 }
            ]),
            exp: "Regulasi emosi sebelum berdialog (<em>Self-Management</em>) serta komunikasi asertif dan resolusi konflik konstruktif berbasis bukti teknis (<em>Relationship Skills</em>) membekali siswa SMK keterampilan kolaborasi krusial di lingkungan kerja profesional.",
            cat: "Pedagogik SMK - Psikologi Pendidikan & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS TEORI FLOW CSIKSZENTMIHALYI (TEKNIK FURNITUR / KRIYA KAYU):</strong><br>Perhatikan matriks kondisi psikologis belajar menurut teori <em>Flow</em> dari Mihaly Csikszentmihalyi berikut:<div style='margin: 12px 0; text-align: center;'><svg width='300' height='130' viewBox='0 0 300 130' xmlns='http://www.w3.org/2000/svg'><rect x='45' y='12' width='220' height='95' fill='#F8FAFC' stroke='#334155' stroke-width='1.5'/><line x1='45' y1='107' x2='265' y2='12' stroke='#10B981' stroke-width='14' stroke-opacity='0.35'/><text x='155' y='63' fill='#065F46' font-size='10' font-weight='bold' text-anchor='middle' transform='rotate(-23 155 63)'>SALURAN FLOW</text><text x='90' y='35' fill='#DC2626' font-size='9' font-weight='bold' text-anchor='middle'>Kecemasan (Anxiety)</text><text x='215' y='92' fill='#2563EB' font-size='9' font-weight='bold' text-anchor='middle'>Kebosanan (Boredom)</text><text x='155' y='122' fill='#1E293B' font-size='9' font-weight='bold' text-anchor='middle'>Tingkat Keterampilan Siswa (Skill) →</text><text x='20' y='60' fill='#1E293B' font-size='9' font-weight='bold' text-anchor='middle' transform='rotate(-90 20 60)'>Tantangan (Challenge) →</text></svg></div>Dalam kelas praktik Kriya Kayu, siswa yang sudah mahir membuat sambungan pasak sederhana tampak bosan dan mengobrol, sedangkan siswa yang baru menguasai alat tangan tampak cemas dan tegang saat diminta membuat sambungan ekor burung (<em>dovetail</em>) kompleks. Langkah guru untuk membawa kedua kelompok siswa masuk ke dalam saluran <em>Flow</em> adalah...",
            ans: "Memberikan tantangan desain sambungan <em>dovetail</em> bersudut majemuk kepada siswa yang sudah mahir agar tantangannya naik sepadan dengan keterampilannya, serta memberikan perancah (<em>jig</em> pemandu gergaji dan tahapan bertingkat) bagi siswa pemula agar kecemasannya turun.",
            opts: cleanAndValidateOptions([
                { text: "Memberikan tantangan desain sambungan <em>dovetail</em> bersudut majemuk kepada siswa yang sudah mahir agar tantangannya naik sepadan dengan keterampilannya, serta memberikan perancah (<em>jig</em> pemandu gergaji dan tahapan bertingkat) bagi siswa pemula agar kecemasannya turun.", score: 1 },
                { text: "Menyeragamkan target tugas seluruh siswa menjadi sambungan pasak sederhana agar semua siswa dapat menyelesaikannya dengan cepat dan merasa senang.", score: 0 },
                { text: "Mewajibkan seluruh siswa langsung mengerjakan sambungan <em>dovetail</em> kompleks tanpa alat bantu agar siswa pemula terbiasa menghadapi tekanan kerja.", score: 0 },
                { text: "Meminta siswa yang sudah mahir membersihkan bengkel kayu sementara guru memberikan ceramah ulang kepada siswa pemula selama dua jam pelajaran.", score: 0 },
                { text: "Memberikan hadiah poin tambahan kepada siswa yang bekerja paling cepat selesai tanpa memperhatikan tingkat kesulitan sambungan yang dipilih.", score: 0 }
            ]),
            exp: "Kondisi <em>Flow</em> tercapai ketika tingkat tantangan tugas (<em>challenge</em>) seimbang dengan tingkat keterampilan (<em>skill</em>) pembelajar, disertai tujuan yang jelas dan umpan balik langsung. Siswa bosan perlu dinaikkan tantangannya, sedangkan siswa cemas perlu diberikan perancah.",
            cat: "Pedagogik SMK - Psikologi Pendidikan & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PSE - RESPONSIBLE DECISION-MAKING & K3 (TEKNIK PEMBANGKIT TENAGA LISTRIK):</strong><br>Menjelang akhir jam praktikum instalasi panel distribusi tegangan menengah di bengkel SMK, kelompok Dika menyadari ada satu baut terminal busbar yang belum dikencangkan menggunakan kunci torsi. Karena bel pulang berbunyi dan mereka terburu-buru mengejar jadwal bus sekolah, Dika mengusulkan untuk langsung menutup pintu panel dan menyalakan sakelar uji coba tanpa pemeriksaan ulang. Tindakan pembimbingan guru yang paling tepat untuk menumbuhkan kompetensi <em>Responsible Decision-Making</em> (pengambilan keputusan yang bertanggung jawab) dan <em>Social Awareness</em> adalah...",
            ans: "Menghentikan prosedur penyalaan panel, mengajak kelompok Dika menganalisis dampak keselamatan fatal (busur api/<em>arc flash</em> dan kebakaran bengkel) bagi diri sendiri maupun orang lain jika standar K3 diabaikan, serta menegakkan budaya keselamatan di atas kecepatan waktu.",
            opts: cleanAndValidateOptions([
                { text: "Menghentikan prosedur penyalaan panel, mengajak kelompok Dika menganalisis dampak keselamatan fatal (busur api/<em>arc flash</em> dan kebakaran bengkel) bagi diri sendiri maupun orang lain jika standar K3 diabaikan, serta menegakkan budaya keselamatan di atas kecepatan waktu.", score: 1 },
                { text: "Membiarkan Dika menyalakan panel tersebut agar terjadi percikan listrik kecil sebagai pelajaran berharga yang tidak akan pernah ia lupakan.", score: 0 },
                { text: "Mengencangkan sendiri baut terminal tersebut setelah siswa pulang tanpa memberi tahu kelompok Dika agar tidak merusak suasana hati mereka.", score: 0 },
                { text: "Memarahi Dika di depan seluruh kelas dengan sebutan ceroboh dan melarangnya mengikuti seluruh kegiatan praktikum selama satu bulan.", score: 0 },
                { text: "Menunda pengujian panel hingga minggu depan dan tetap memberikan nilai penuh pada lembar kerja kelompok Dika karena rangkaian sudah terpasang.", score: 0 }
            ]),
            exp: "<em>Responsible Decision-Making</em> dalam kerangka CASEL mencakup kemampuan mempertimbangkan standar etika, keselamatan (K3), dan kesejahteraan diri serta orang lain sebagai konsekuensi dari setiap pilihan tindakan profesional.",
            cat: "Pedagogik SMK - Psikologi Pendidikan & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PSIKOLOGI PENDIDIKAN - EFIKASI DIRI BANDURA (TATA KECANTIKAN KULIT DAN RAMBUT):</strong><br>Nadia, siswa kelas XI Tata Kecantikan, selalu gemetar dan menolak menjadi penata rias utama saat praktik pelayanan salon sekolah yang melayani tamu eksternal, meskipun hasil riasannya pada boneka latihan (<em>mannequin</em>) sangat rapi. Nadia merasa takut mengecewakan tamu nyata. Berdasarkan sumber-sumber Efikasi Diri (<em>Self-Efficacy</em>) menurut Albert Bandura, intervensi bertahap yang paling efektif membangun kepercayaan diri Nadia adalah...",
            ans: "Memberikan pengalaman penguasaan bertahap (<em>mastery experiences</em>) dimulai dengan merias teman sebaya, lalu tamu internal sekolah dengan pendampingan guru, serta menunjukkan contoh keberhasilan kakak kelas yang dulunya juga gugup (<em>vicarious experiences</em>).",
            opts: cleanAndValidateOptions([
                { text: "Memberikan pengalaman penguasaan bertahap (<em>mastery experiences</em>) dimulai dengan merias teman sebaya, lalu tamu internal sekolah dengan pendampingan guru, serta menunjukkan contoh keberhasilan kakak kelas yang dulunya juga gugup (<em>vicarious experiences</em>).", score: 1 },
                { text: "Langsung menugaskan Nadia menangani tamu VIP eksternal sendirian agar rasa takutnya hilang seketika melalui terapi kejut lapangan.", score: 0 },
                { text: "Membebaskan Nadia dari seluruh tugas praktik melayani tamu sepanjang semester dan hanya memberinya tugas administrasi kasir salon.", score: 0 },
                { text: "Mengatakan kepada Nadia bahwa rasa gugupnya tidak masuk akal karena nilai praktik merias bonekanya selalu mendapatkan angka sembilan puluh.", score: 0 },
                { text: "Meminta Nadia menghafal langkah-langkah standar operasional prosedur (SOP) penyambutan tamu salon di depan cermin setiap pagi.", score: 0 }
            ]),
            exp: "Albert Bandura mengidentifikasi <em>mastery experiences</em> (pengalaman keberhasilan bertahap dari situasi risiko rendah ke tinggi) sebagai sumber paling kuat pembentuk <em>self-efficacy</em>, diperkuat dengan <em>vicarious experiences</em> dan persuasi sosial yang suportif.",
            cat: "Pedagogik SMK - Psikologi Pendidikan & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PSE - SELF-AWARENESS & REFLEKSI KESIAPAN KERJA (PERHOTELAN / FRONT OFFICE):</strong><br>Setelah menjalani simulasi penanganan keluhan tamu hotel yang marah karena kesalahan reservasi kamar, seorang siswa kelas XI Perhotelan tampak sangat tertekan, diam membisu, dan menyalahkan dirinya secara berlebihan saat sesi evaluasi. Guru ingin mengembangkan kompetensi <em>Self-Awareness</em> (kesadaran diri) agar siswa mampu mengenali emosi, kekuatan, dan area pengembangannya secara sehat. Teknik refleksi yang paling tepat digunakan guru adalah...",
            ans: "Memandu refleksi terstruktur menggunakan kerangka <em>'Apa yang saya rasakan saat menghadapi tekanan tadi, respons positif apa yang sudah berhasil saya lakukan, dan strategi regulasi apa yang akan saya gunakan pada situasi serupa berikutnya?'</em>",
            opts: cleanAndValidateOptions([
                { text: "Memandu refleksi terstruktur menggunakan kerangka <em>'Apa yang saya rasakan saat menghadapi tekanan tadi, respons positif apa yang sudah berhasil saya lakukan, dan strategi regulasi apa yang akan saya gunakan pada situasi serupa berikutnya?'</em>", score: 1 },
                { text: "Meminta seluruh teman sekelas mengkritik secara terbuka semua kesalahan gestur dan ekspresi wajah siswa tersebut selama simulasi berlangsung.", score: 0 },
                { text: "Menyarankan siswa agar menekan dan melupakan perasaan tertekannya karena pekerja perhotelan dituntut selalu tersenyum tanpa emosi pribadi.", score: 0 },
                { text: "Mengalihkan pembicaraan ke siswa lain dan langsung menutup kelas agar siswa tersebut tidak semakin malu di hadapan teman-temannya.", score: 0 },
                { text: "Memberikan daftar bacaan psikologi kepribadian dan meminta siswa mengisi tes kepribadian daring untuk mengetahui apakah ia cocok bekerja di hotel.", score: 0 }
            ]),
            exp: "<em>Self-Awareness</em> mencakup kemampuan mengenali dan menamai emosi secara akurat (<em>emotional granularity</em>) tanpa menghakimi diri secara destruktif, sekaligus menilai kekuatan diri secara realistis untuk pengembangan profesional berkelanjutan.",
            cat: "Pedagogik SMK - Psikologi Pendidikan & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS GROWTH MINDSET DALAM UMPAN BALIK ASESMEN (AKUNTANSI):</strong><br>Dalam ujian praktikum penyusunan neraca lajur perusahaan dagang, mayoritas siswa gagal menyeimbangkan kolom neraca akibat ketidaktelitian memindahkan saldo penyesuaian beban dibayar di muka. Alih-alih hanya menuliskan skor angka merah pada lembar jawaban, guru ingin memberikan umpan balik yang menumbuhkan <em>Growth Mindset</em> dan kemandirian koreksi diri (<em>self-correction</em>). Bentuk umpan balik tertulis yang paling efektif adalah...",
            ans: "\"Jumlah total debit dan kreditmu selisih Rp1.500.000,00—periksa kembali arah pemindahan akun beban dibayar di muka pada kolom penyesuaian. Setelah kamu menemukan dan memperbaikinya, jelaskan letak kekeliruannya pada kotak refleksi di bawah.\"",
            opts: cleanAndValidateOptions([
                { text: "\"Jumlah total debit dan kreditmu selisih Rp1.500.000,00—periksa kembali arah pemindahan akun beban dibayar di muka pada kolom penyesuaian. Setelah kamu menemukan dan memperbaikinya, jelaskan letak kekeliruannya pada kotak refleksi di bawah.\"", score: 1 },
                { text: "\"Nilai praktikmu 55 (Tidak Lulus). Kamu kurang teliti dalam berhitung sehingga harus lebih banyak berlatih soal akuntansi di rumah.\"", score: 0 },
                { text: "\"Bagus sekali usahamu sudah menyelesaikan tabel sampai akhir, meskipun hasilnya belum seimbang. Tetap semangat belajar ya!\"", score: 0 },
                { text: "\"Seharusnya akun sewa dibayar di muka dicatat di sisi debit sebesar Rp750.000,00 sehingga neraca seimbang. Salin perbaikan ini dengan rapi.\"", score: 0 },
                { text: "\"Kesalahan seperti ini menunjukkan bahwa kamu belum siap mengikuti uji kompetensi keahlian dari Lembaga Sertifikasi Profesi (LSP).\"", score: 0 }
            ]),
            exp: "Umpan balik berorientasi <em>Growth Mindset</em> (<em>process-oriented feedback</em>) bersifat spesifik, diagnostik tanpa langsung menyuapi jawaban akhir, serta memberi kesempatan siswa memperbaiki kesalahan dan merefleksikan strategi kognitifnya.",
            cat: "Pedagogik SMK - Psikologi Pendidikan & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PSE - SOCIAL AWARENESS & EMPATI KLIEN (DESAIN PRODUK / KRIYA TEKSTIL):</strong><br>Siswa kelas XI Kriya Kreatif Batik dan Tekstil diberi proyek merancang produk fesyen fungsional bagi penyandang disabilitas pengguna kursi roda. Pada tahap awal, sebagian siswa hanya berfokus pada motif batik yang rumit tanpa memikirkan kemudahan pemakaian, posisi kancing, atau kenyamanan bahan saat duduk lama. Langkah guru untuk mengintegrasikan <em>Social Awareness</em> (kesadaran sosial dan empati) dalam proses pembelajaran adalah...",
            ans: "Menerapkan tahapan <em>Empathize</em> dalam <em>Design Thinking</em> dengan mengundang narasumber pengguna kursi roda untuk berbagi pengalaman berpakaian sehari-hari, sehingga siswa merancang solusi desain yang inklusif berdasarkan kebutuhan nyata pengguna.",
            opts: cleanAndValidateOptions([
                { text: "Menerapkan tahapan <em>Empathize</em> dalam <em>Design Thinking</em> dengan mengundang narasumber pengguna kursi roda untuk berbagi pengalaman berpakaian sehari-hari, sehingga siswa merancang solusi desain yang inklusif berdasarkan kebutuhan nyata pengguna.", score: 1 },
                { text: "Memberikan daftar ukuran standar pakaian dewasa biasa kepada siswa agar proses pembuatan pola dan penjahitan dapat selesai lebih cepat.", score: 0 },
                { text: "Meminta siswa meniru gambar pakaian adaptif yang sudah ada di katalog daring luar negeri tanpa perlu melakukan wawancara kebutuhan.", score: 0 },
                { text: "Menilai proyek siswa semata-mata berdasarkan keindahan pewarnaan batik dan kerapian jahitan tepi sesuai rubrik busana umum.", score: 0 },
                { text: "Menceramahi siswa tentang pentingnya berbuat baik dan beramal kepada penyandang disabilitas sebelum mereka mulai menggambar desain.", score: 0 }
            ]),
            exp: "<em>Social Awareness</em> melatih siswa memahami perspektif orang lain dari latar belakang dan kondisi fisik yang beragam. Mengintegrasikan empati pengguna nyata ke dalam proyek desain vokasi menghasilkan karya yang bermakna dan humanis.",
            cat: "Pedagogik SMK - Psikologi Pendidikan & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS INOVASI TEKNOLOGI & COGNITIVE LOAD THEORY (TEKNIK KENDARAAN RINGAN):</strong><br>Pak Dimas membuat panduan perakitan transmisi manual kendaraan ringan berbasis kode QR yang tertempel pada setiap meja kerja bengkel. Ketika dipindai, ponsel siswa menampilkan video animasi langkah demi langkah berdurasi \\( 45 \\) detik per tahapan dengan tombol jeda dan ulang otomatis, tanpa suara musik latar maupun teks paragraf panjang. Rancangan ini secara langsung menerapkan prinsip <em>Cognitive Load Theory</em> yaitu...",
            ans: "<em>Segmenting principle</em> dan <em>just-in-time information</em>, karena informasi prosedural dipecah menjadi unit-unit mikro yang dapat dikendalikan kecepatannya oleh siswa tepat saat dibutuhkan di meja praktik.",
            opts: cleanAndValidateOptions([
                { text: "<em>Segmenting principle</em> dan <em>just-in-time information</em>, karena informasi prosedural dipecah menjadi unit-unit mikro yang dapat dikendalikan kecepatannya oleh siswa tepat saat dibutuhkan di meja praktik.", score: 1 },
                { text: "<em>Expertise reversal effect</em>, karena panduan video mikro hanya boleh dipindai oleh siswa yang sudah ahli membongkar transmisi manual.", score: 0 },
                { text: "<em>Split-attention effect</em>, karena siswa harus mengalihkan pandangan antara layar ponsel pintar dan komponen roda gigi transmisi di meja.", score: 0 },
                { text: "<em>Redundancy principle</em>, karena animasi komponen transmisi ditampilkan bersamaan dengan komponen fisik asli di atas meja kerja.", score: 0 },
                { text: "<em>Germane overload</em>, karena durasi video \\( 45 \\) detik terlalu singkat untuk membangun skema kognitif jangka panjang siswa.", score: 0 }
            ]),
            exp: "Penyajian informasi prosedural secara <em>just-in-time</em> dalam potongan kecil (<em>segmenting</em>) yang berpusat pada kendali pengguna (<em>learner-paced</em>) mencegah luapan memori kerja saat siswa melakukan prosedur motorik kompleks di bengkel.",
            cat: "Pedagogik SMK - Inovasi Teknologi (TPACK & CLT)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI KEUANGAN & NUMERASI (USAHA LAYANAN WISATA):</strong><br>Siswa kelas XI Usaha Layanan Wisata menyusun paket perjalanan wisata edukasi \\( 3 \\) hari \\( 2 \\) malam untuk \\( 40 \\) peserta. Komponen biaya tetap (sewa bus pariwisata dan jasa pemandu) berjumlah Rp12.000.000,00, sedangkan biaya variabel per peserta (akomodasi, konsumsi, dan tiket masuk objek wisata) adalah Rp450.000,00. Jika sekolah menargetkan margin keuntungan bersih sebesar \\( 20\\% \\) dari harga jual, beberapa siswa menetapkan harga jual Rp900.000,00 per peserta karena menghitung margin \\( 20\\% \\) ditambahkan dari biaya pokok (<em>markup</em>), bukan margin dari harga jual (<em>gross margin</em>). Langkah pembimbingan numerasi bisnis yang paling tepat dilakukan Bu Vina adalah...",
            ans: "Membimbing siswa membedakan konsep <em>markup</em> terhadap biaya (\\( P = C \\times 1,20 = \\text{Rp}900.000 \\)) dengan <em>profit margin</em> terhadap harga jual (\\( P = \\frac{C}{1 - 0,20} = \\frac{750.000}{0,80} = \\text{Rp}937.500 \\)) agar target laba bersih \\( 20\\% \\) tercapai akurat.",
            opts: cleanAndValidateOptions([
                { text: "Membimbing siswa membedakan konsep <em>markup</em> terhadap biaya (\\( P = C \\times 1,20 = \\text{Rp}900.000 \\)) dengan <em>profit margin</em> terhadap harga jual (\\( P = \\frac{C}{1 - 0,20} = \\frac{750.000}{0,80} = \\text{Rp}937.500 \\)) agar target laba bersih \\( 20\\% \\) tercapai akurat.", score: 1 },
                { text: "Menyetujui harga Rp900.000,00 karena perbedaan Rp37.500,00 per peserta tidak akan disadari oleh pihak pelanggan maupun biro perjalanan.", score: 0 },
                { text: "Meminta siswa membagi biaya tetap Rp12.000.000,00 dengan \\( 50 \\) peserta meskipun yang berangkat hanya \\( 40 \\) orang agar harga jual lebih murah.", score: 0 },
                { text: "Menghilangkan komponen biaya tetap bus pariwisata dari perhitungan titik impas agar siswa lebih mudah menghitung biaya per peserta.", score: 0 },
                { text: "Memberikan tabel harga paket wisata jadi dari biro perjalanan komersial agar siswa cukup menyalin angkanya ke dalam brosur promosi.", score: 0 }
            ]),
            exp: "Perbedaan antara <em>markup</em> dan <em>profit margin</em> merupakan literasi-numerasi krusial dalam penetapan harga produk/jasa. Memahami rumus \\( P = \\frac{\\text{Biaya Unit}}{1 - \\text{Margin}} \\) menghindarkan pelaku usaha pariwisata dari erosi keuntungan.",
            cat: "Pedagogik SMK - Literasi & Numerasi Vokasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PSIKOLOGI PENDIDIKAN - TEORI FLOW & UMPAN BALIK SEGERA (TEKNIK KOMPUTER / JARINGAN):</strong><br>Salah satu syarat utama tercapainya kondisi <em>Flow</em> dalam aktivitas praktikum adalah adanya umpan balik yang jelas dan segera (<em>clear and immediate feedback</em>) sehingga pembelajar mengetahui apakah tindakannya sudah tepat. Dalam pembelajaran konfigurasi keamanan firewall jaringan di kelas XI TKJ, siswa sering tidak menyadari bahwa aturan <em>firewall</em> yang mereka ketik justru memblokir seluruh akses administratif hingga akhirnya seluruh konfigurasi macet. Desain aktivitas praktik yang paling mendukung terciptanya <em>Flow</em> adalah...",
            ans: "Menyediakan skrip pengujian konektivitas otomatis (<em>automated test suite</em>) berbasis konsol yang memberikan indikator visual hijau/merah secara langsung setiap kali siswa menambahkan satu aturan <em>firewall</em>.",
            opts: cleanAndValidateOptions([
                { text: "Menyediakan skrip pengujian konektivitas otomatis (<em>automated test suite</em>) berbasis konsol yang memberikan indikator visual hijau/merah secara langsung setiap kali siswa menambahkan satu aturan <em>firewall</em>.", score: 1 },
                { text: "Memeriksa seluruh konfigurasi <em>firewall</em> siswa secara manual satu per satu pada pekan berikutnya setelah berkas konfigurasi dikumpulkan.", score: 0 },
                { text: "Memberikan seluruh baris perintah konfigurasi <em>firewall</em> yang sudah jadi agar siswa tidak mengalami kesalahan pemblokiran jaringan.", score: 0 },
                { text: "Meminta siswa mengerjakan latihan soal uraian tentang jenis-jenis serangan siber sebelum mereka menyentuh perangkat jaringan.", score: 0 },
                { text: "Menonaktifkan seluruh fitur pesan kesalahan pada sistem operasi jaringan agar tampilan layar terminal siswa terlihat bersih.", score: 0 }
            ]),
            exp: "Umpan balik instan dari skrip pengujian otomatis memungkinkan siswa segera memperbaiki kesalahan kecil sebelum menumpuk menjadi kegagalan total, sehingga menjaga konsentrasi mendalam dan rasa kendali yang menjadi ciri utama keadaan <em>Flow</em>.",
            cat: "Pedagogik SMK - Psikologi Pendidikan & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS TPACK & VIRTUAL LABORATORY (TEKNIK ENERGI TERBARUKAN):</strong><br>Siswa kelas XI Teknik Energi Terbarukan perlu menganalisis pengaruh sudut kemiringan panel surya (<em>tilt angle</em>) dan intensitas radiasi matahari sepanjang tahun terhadap kurva karakteristik arus-tegangan (<em>I-V curve</em>) dan titik daya maksimum (MPPT). Karena cuaca mendung berkepanjangan dan keterbatasan waktu satu semester untuk mengamati perubahan musim, rancangan TPACK paling tepat yang dapat dilakukan guru adalah...",
            ans: "Memadukan pengambilan data empiris panel surya di atap bengkel sekolah pada kondisi aktual dengan simulasi perangkat lunak <em>PVsyst</em> atau <em>PhET</em> untuk memodelkan variasi sudut kemiringan dan iradiasi lintas bulan, lalu membandingkan kedua hasil analisis tersebut.",
            opts: cleanAndValidateOptions([
                { text: "Memadukan pengambilan data empiris panel surya di atap bengkel sekolah pada kondisi aktual dengan simulasi perangkat lunak <em>PVsyst</em> atau <em>PhET</em> untuk memodelkan variasi sudut kemiringan dan iradiasi lintas bulan, lalu membandingkan kedua hasil analisis tersebut.", score: 1 },
                { text: "Membatalkan seluruh kegiatan praktik pengukuran panel surya hingga musim kemarau tiba beberapa bulan kemudian.", score: 0 },
                { text: "Menyorot panel surya di dalam ruang kelas menggunakan lampu senter ponsel pintar untuk menyimulasikan radiasi matahari sepanjang tahun.", score: 0 },
                { text: "Meminta siswa menyalin kurva karakteristik I-V dari buku teks fisika dasar tanpa melakukan pengukuran maupun simulasi perangkat lunak.", score: 0 },
                { text: "Menggunakan aplikasi kuis daring untuk menguji hafalan rumus efisiensi konversi sel fotovoltaik silikon monokristalin.", score: 0 }
            ]),
            exp: "Mengombinasikan pengukuran fisik aktual (pengalaman otentik bengkel) dengan pemodelan simulasi komputasi untuk variabel skala waktu panjang (lintas bulan/musim) menunjukkan penguasaan TPACK tingkat lanjut yang mengatasi batasan ruang dan waktu.",
            cat: "Pedagogik SMK - Inovasi Teknologi (TPACK & CLT)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PSE - INTEGRASI RUTINITAS KE DALAM PEMBELAJARAN (SEMUA KOMPETENSI KEAHLIAN):</strong><br>Bu Mira ingin membudayakan Pembelajaran Sosial Emosional (PSE) di kelas X SMK tanpa mengurangi jam efektif praktik kejuruan yang padat. Ia menyadari banyak siswa datang ke bengkel dengan kondisi emosi yang lelah atau cemas akibat masalah pribadi, yang berisiko menurunkan fokus dan keselamatan kerja. Strategi integrasi PSE rutin yang paling efektif dan kontekstual dengan budaya kerja industri adalah...",
            ans: "Menerapkan teknik <em>'Safety & Emotional Check-In'</em> berdurasi \\( 3 \\) menit saat <em>briefing</em> pagi sebelum praktik (<em>toolbox meeting</em>), di mana siswa mengecek kesiapan alat K3 sekaligus menandai tingkat kesiapan fokus emosinya serta saling memberi dukungan rekan kerja.",
            opts: cleanAndValidateOptions([
                { text: "Menerapkan teknik <em>'Safety & Emotional Check-In'</em> berdurasi \\( 3 \\) menit saat <em>briefing</em> pagi sebelum praktik (<em>toolbox meeting</em>), di mana siswa mengecek kesiapan alat K3 sekaligus menandai tingkat kesiapan fokus emosinya serta saling memberi dukungan rekan kerja.", score: 1 },
                { text: "Mengurangi jam praktik bengkel sebanyak satu jam pelajaran setiap minggu untuk diisi sesi ceramah motivasi umum di aula sekolah.", score: 0 },
                { text: "Meminta siswa yang sedang merasa cemas atau sedih untuk pulang ke rumah masing-masing agar tidak menularkan suasana negatif di bengkel.", score: 0 },
                { text: "Mewajibkan seluruh siswa menulis buku harian curahan hati setebal lima halaman setiap akhir pekan sebagai syarat mengikuti ujian praktik.", score: 0 },
                { text: "Mengabaikan kondisi emosional siswa karena pelatihan kerja profesional harus melatih siswa memisahkan perasaan pribadi dari pekerjaan.", score: 0 }
            ]),
            exp: "Memadukan <em>emotional check-in</em> ke dalam rutinitas <em>toolbox meeting</em> K3 membangun kesadaran diri (<em>Self-Awareness</em>) dan kepedulian rekan kerja (<em>Social Awareness</em>) secara organik dalam budaya keselamatan industri modern.",
            cat: "Pedagogik SMK - Psikologi Pendidikan & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI & NUMERASI (TEKNIK PENGOLAHAN MIGAS / PETROKIMIA):</strong><br>Siswa kelas XI Teknik Pengolahan Minyak, Gas, dan Petrokimia membaca lembar data keselamatan bahan (MSDS) untuk pelarut organik volatil yang memiliki Nilai Ambang Batas (NAB) paparan uap di udara sebesar \\( 50\\text{ ppm} \\) selama \\( 8 \\) jam kerja. Alat detektor gas di ruang laboratorium menunjukkan konsentrasi uap mencapai \\( 0,008\\% \\) volume udara. Siswa menganggap ruang laboratorium sangat aman karena angka \\( 0,008\\% \\) terlihat jauh lebih kecil daripada angka \\( 50 \\). Langkah pembimbingan literasi dan numerasi keselamatan yang paling tepat adalah...",
            ans: "Membimbing siswa mengonversi satuan persen volume ke <em>parts per million</em> (\\( 0,008\\% = 0,008 \\times 10.000 = 80\\text{ ppm} \\)), sehingga siswa menyadari bahwa paparan telah melampaui NAB \\( 50\\text{ ppm} \\) dan harus segera mengaktifkan sistem ventilasi buang (<em>exhaust</em>).",
            opts: cleanAndValidateOptions([
                { text: "Membimbing siswa mengonversi satuan persen volume ke <em>parts per million</em> (\\( 0,008\\% = 0,008 \\times 10.000 = 80\\text{ ppm} \\)), sehingga siswa menyadari bahwa paparan telah melampaui NAB \\( 50\\text{ ppm} \\) dan harus segera mengaktifkan sistem ventilasi buang (<em>exhaust</em>).", score: 1 },
                { text: "Menyetujui pengamatan siswa karena angka \\( 0,008 \\) memang secara matematis lebih kecil dibandingkan bilangan bulat \\( 50 \\).", score: 0 },
                { text: "Mematikan alarm detektor gas agar tidak mengganggu konsentrasi siswa yang sedang melakukan titrasi sampel hidrokarbon.", score: 0 },
                { text: "Menugaskan siswa menghafal seluruh isi dokumen MSDS yang terdiri dari \\( 16 \\) bagian untuk sepuluh jenis pelarut organik berbeda.", score: 0 },
                { text: "Memindahkan kegiatan praktikum ke luar ruangan terbuka tanpa memberikan penjelasan mengenai cara mengonversi satuan konsentrasi gas.", score: 0 }
            ]),
            exp: "Kemampuan membaca MSDS (literasi keselamatan kimia) dan menyetarakan satuan konsentrasi (\\( 1\\% = 10.000\\text{ ppm} \\)) merupakan keterampilan numerasi vital untuk mencegah keracunan uap bahan kimia di industri.",
            cat: "Pedagogik SMK - Literasi & Numerasi Vokasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS COGNITIVE LOAD THEORY - COHERENCE PRINCIPLE (PEMASARAN / KOMUNIKASI):</strong><br>Dalam menyusun modul digital interaktif materi teknik negosiasi bisnis bagi kelas XI Pemasaran, seorang guru menambahkan banyak ilustrasi kartun lucu yang tidak relevan dengan topik, animasi teks berputar-putar di setiap pergantian paragraf, serta tautan artikel berita hiburan di sisi kanan halaman agar tampilan modul tampak meriah. Hasil evaluasi menunjukkan siswa justru kesulitan mengingat prinsip utama negosiasi menang-menang (<em>win-win negotiation</em>). Berdasarkan <em>Cognitive Load Theory</em>, penyebab utama kegagalan desain modul tersebut adalah...",
            ans: "Pelanggaran prinsip koherensi (<em>coherence principle</em>) akibat penyisipan elemen dekoratif dan detail seduktif (<em>seductive details</em>) yang menguras kapasitas memori kerja untuk memproses informasi yang tidak relevan dengan tujuan belajar.",
            opts: cleanAndValidateOptions([
                { text: "Pelanggaran prinsip koherensi (<em>coherence principle</em>) akibat penyisipan elemen dekoratif dan detail seduktif (<em>seductive details</em>) yang menguras kapasitas memori kerja untuk memproses informasi yang tidak relevan dengan tujuan belajar.", score: 1 },
                { text: "Penerapan prinsip modalitas yang terlalu berlebihan sehingga saluran auditori siswa tidak mendapatkan kesempatan untuk memproses informasi tertulis.", score: 0 },
                { text: "Rendahnya beban kognitif intrinsik materi negosiasi bisnis sehingga otak siswa menolak menyimpan informasi yang dianggap terlalu mudah.", score: 0 },
                { text: "Terjadinya efek pemecahan perhatian karena siswa diminta mempraktikkan negosiasi secara berpasangan setelah membaca modul digital.", score: 0 },
                { text: "Kurangnya variasi warna latar belakang pada setiap halaman modul sehingga mata siswa cepat mengalami kelelahan visual.", score: 0 }
            ]),
            exp: "Prinsip koherensi (Mayer & Sweller) menegaskan bahwa materi pembelajaran menjadi lebih efektif ketika kata-kata, gambar, dan suara yang tidak relevan dihilangkan. Elemen 'pemanis' yang tidak terkait konsep inti justru mengganggu konstruksi skema kognitif.",
            cat: "Pedagogik SMK - Inovasi Teknologi (TPACK & CLT)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS GROWTH MINDSET & BUDAYA KELAS (TEKNIK KOMPUTER / INFORMATIKA):</strong><br>Di kelas X Pengembangan Perangkat Lunak dan Gim (PPLG), banyak siswa merasa malu dan menyembunyikan layar laptop mereka ketika kode program yang ditulis menghasilkan pesan kesalahan (<em>syntax/runtime error</em>), karena menganggap munculnya <em>error</em> berarti mereka tidak berbakat menjadi programmer. Tindakan guru untuk mengubah budaya kelas menjadi berbasis <em>Growth Mindset</em> adalah...",
            ans: "Menciptakan ritual <em>'Favorite Bug of the Day'</em>, di mana guru mengapresiasi siswa yang berani membagikan pesan kesalahan unik yang mereka temui untuk dibedah bersama proses penalarannya sebagai bagian alami dari pembelajaran pemrograman.",
            opts: cleanAndValidateOptions([
                { text: "Menciptakan ritual <em>'Favorite Bug of the Day'</em>, di mana guru mengapresiasi siswa yang berani membagikan pesan kesalahan unik yang mereka temui untuk dibedah bersama proses penalarannya sebagai bagian alami dari pembelajaran pemrograman.", score: 1 },
                { text: "Memberikan poin pengurangan setiap kali program siswa menampilkan pesan <em>error</em> saat guru berkeliling memeriksa hasil pekerjaan di kelas.", score: 0 },
                { text: "Memuji siswa yang programnya langsung berjalan tanpa kesalahan dengan sebutan <em>'anak jenius alami di bidang coding'</em> di depan teman-temannya.", score: 0 },
                { text: "Meminta siswa yang programnya masih mengalami <em>error</em> untuk menyalin kode milik teman sebangkunya agar tidak tertinggal materi berikutnya.", score: 0 },
                { text: "Menutup layar proyektor setiap kali kode yang didemonstrasikan guru sendiri mengalami galat agar wibawa guru tetap terjaga di depan siswa.", score: 0 }
            ]),
            exp: "Menormalisasi kesalahan sebagai sumber data belajar yang berharga (<em>productive failure</em>) dan menghindari pelabelan 'jenius alami' (yang justru memicu <em>fixed mindset</em>) membangun iklim psikologis aman bagi siswa untuk bereksperimen.",
            cat: "Pedagogik SMK - Psikologi Pendidikan & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS TPACK & ASESMEN FORMATIF REAL-TIME (TEKNIK KIMIA / ANALISIS PENGUJIAN LABORATORIUM):</strong><br>Sebelum siswa kelas XI Analisis Pengujian Laboratorium (APL) melakukan praktikum titrasi kompleksometri menggunakan larutan standar EDTA dan indikator EBT, guru ingin memastikan seluruh siswa telah memahami titik akhir perubahan warna dan perhitungan molaritas agar tidak terjadi pemborosan reagen kimia yang mahal. Pemanfaatan teknologi pedagogis yang paling tepat sebelum praktikum basah (<em>wet lab</em>) dimulai adalah...",
            ans: "Melakukan simulasi pra-praktikum interaktif (<em>virtual pre-lab</em>) disertai kuis diagnostik singkat berbasis respons instan untuk mengidentifikasi dan meluruskan miskonsepsi stoikiometri maupun pengamatan warna titik ekivalen sebelum siswa menyentuh reagen asli.",
            opts: cleanAndValidateOptions([
                { text: "Melakukan simulasi pra-praktikum interaktif (<em>virtual pre-lab</em>) disertai kuis diagnostik singkat berbasis respons instan untuk mengidentifikasi dan meluruskan miskonsepsi stoikiometri maupun pengamatan warna titik ekivalen sebelum siswa menyentuh reagen asli.", score: 1 },
                { text: "Meminta siswa mengunduh jurnal penelitian kimia analitik berbahasa Inggris dan membuat ringkasan tertulis sebelum memasuki ruang laboratorium.", score: 0 },
                { text: "Menayangkan film dokumenter sejarah penemuan senyawa pengkelat EDTA selama satu jam pelajaran penuh sebelum praktikum dimulai.", score: 0 },
                { text: "Mengadakan ujian lisan satu per satu di depan pintu laboratorium dan melarang siswa yang salah menjawab untuk masuk ke ruang praktikum.", score: 0 },
                { text: "Meminta siswa menonton video demonstrasi titrasi dengan kecepatan pemutaran dua kali lipat agar waktu praktik laboratorium menjadi lebih panjang.", score: 0 }
            ]),
            exp: "<em>Virtual pre-lab</em> berfungsi sebagai jembatan kognitif antara teori dan praktik basah (TPACK), meminimalkan kecemasan siswa, mencegah pemborosan bahan kimia berbahaya/mahal, serta memberikan asesmen formatif diagnostik yang akurat bagi guru.",
            cat: "Pedagogik SMK - Inovasi Teknologi (TPACK & CLT)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI INFORMASI & NUMERASI (AGRIBISNIS PENGOLAHAN HASIL PERTANIAN):</strong><br>Siswa kelas XI Agribisnis Pengolahan Hasil Pertanian (APHP) merancang label informasi nilai gizi (<em>Nutrition Facts</em>) untuk produk keripik tempe kemasan \\( 100\\text{ gram} \\) dengan takaran saji \\( 25\\text{ gram} \\) (\\( 4 \\) sajian per kemasan). Hasil uji laboratorium menunjukkan dalam \\( 100\\text{ gram} \\) produk terkandung \\( 24\\text{ gram} \\) lemak total dan \\( 480\\text{ mg} \\) natrium. Siswa menuliskan angka \\( 24\\text{ gram} \\) lemak dan \\( 480\\text{ mg} \\) natrium pada kolom per sajian. Langkah pembimbingan literasi regulasi pangan BPOM dan numerasi proporsi yang paling tepat adalah...",
            ans: "Membimbing siswa membaca pedoman pencantuman informasi nilai gizi BPOM dan menghitung ulang kandungan per takaran saji \\( 25\\text{ gram} \\) (\\( \\frac{25}{100} \\times 24\\text{ g} = 6\\text{ g} \\) lemak dan \\( 120\\text{ mg} \\) natrium) beserta persentase Angka Kecukupan Gizi (\\( \\%\\text{AKG} \\)) harian.",
            opts: cleanAndValidateOptions([
                { text: "Membimbing siswa membaca pedoman pencantuman informasi nilai gizi BPOM dan menghitung ulang kandungan per takaran saji \\( 25\\text{ gram} \\) (\\( \\frac{25}{100} \\times 24\\text{ g} = 6\\text{ g} \\) lemak dan \\( 120\\text{ mg} \\) natrium) beserta persentase Angka Kecukupan Gizi (\\( \\%\\text{AKG} \\)) harian.", score: 1 },
                { text: "Membiarkan angka \\( 24\\text{ gram} \\) tetap tercantum pada takaran saji karena konsumen umumnya menghabiskan seluruh isi kemasan dalam sekali makan.", score: 0 },
                { text: "Menghapus tabel informasi nilai gizi dari desain kemasan produk agar tidak melanggar ketentuan pelabelan pangan olahan.", score: 0 },
                { text: "Mengubah berat bersih kemasan menjadi \\( 25\\text{ gram} \\) tanpa mengubah ukuran kantong kemasan yang sudah dicetak oleh kelompok siswa.", score: 0 },
                { text: "Menyalin tabel informasi nilai gizi dari produk keripik singkong komersial yang beredar di minimarket terdekat agar terlihat profesional.", score: 0 }
            ]),
            exp: "Penyusunan label nilai gizi memadukan literasi regulasi keamanan pangan BPOM dengan penalaran proporsional dan persentase (\\( \\%\\text{AKG} \\)) yang melindungi hak konsumen atas informasi produk yang jujur dan akurat.",
            cat: "Pedagogik SMK - Literasi & Numerasi Vokasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS TEORI FLOW & OTONOMI BELAJAR (DESAIN KOMUNIKASI VISUAL):</strong><br>Dalam proyek akhir semester pembuatan identitas visual UMKM lokal di kelas XII DKV, guru memberikan kebebasan penuh kepada siswa untuk memilih klien UMKM mitra mereka sendiri di lingkungan sekitar, menetapkan lini masa produksi, serta mengeksplorasi gaya ilustrasi sesuai karakter merek klien, dengan panduan rubrik standar industri yang jelas. Dampaknya, siswa bekerja dengan antusiasme tinggi bahkan melampaui jam pelajaran tanpa merasa terbebani. Menurut teori <em>Flow</em> dan <em>Self-Determination Theory</em>, keberhasilan rancangan ini terutama dipicu oleh...",
            ans: "Terpenuhinya rasa otonomi (<em>autonomy</em>), tujuan proyek yang bermakna dan nyata (<em>clear & authentic goals</em>), serta keselarasan antara tantangan kreatif dengan kompetensi teknis yang telah dikuasai siswa kelas XII.",
            opts: cleanAndValidateOptions([
                { text: "Terpenuhinya rasa otonomi (<em>autonomy</em>), tujuan proyek yang bermakna dan nyata (<em>clear & authentic goals</em>), serta keselarasan antara tantangan kreatif dengan kompetensi teknis yang telah dikuasai siswa kelas XII.", score: 1 },
                { text: "Ancaman tidak lulus ujian kompetensi keahlian apabila siswa gagal menyerahkan portofolio desain tepat pada hari terakhir semester.", score: 0 },
                { text: "Tidak adanya rubrik penilaian yang mengikat sehingga siswa merasa bebas menggambar apa saja tanpa takut mendapat kritik teknis dari guru.", score: 0 },
                { text: "Persaingan ketat antar-siswa untuk memperebutkan hadiah uang tunai dari pemilik UMKM bagi desain logo yang paling bagus.", score: 0 },
                { text: "Pengurangan beban kerja kognitif karena siswa dapat menggunakan templat logo instan dari internet tanpa perlu merancang konsep.", score: 0 }
            ]),
            exp: "Motivasi intrinsik dan pengalaman <em>Flow</em> tumbuh subur ketika siswa memiliki otonomi memilih tantangan otentik yang bermakna sosial, didukung kejelasan standar keberhasilan dan kompetensi yang memadai.",
            cat: "Pedagogik SMK - Psikologi Pendidikan & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS COGNITIVE LOAD THEORY - SIGNALING PRINCIPLE (TEKNIK MESIN / CNC):</strong><br>Pak Eko mengajarkan pemrograman mesin bubut CNC berbasis kode G dan M kepada siswa kelas XI. Tampilan kode program pada layar simulator terdiri dari ratusan baris perintah yang tampak seragam. Siswa pemula sering kesulitan menemukan blok perintah siklus pemotongan ulir (<code>G76</code>) dan parameter kompensasi radius pahat di tengah ratusan baris tersebut. Berdasarkan <em>Cognitive Load Theory</em>, modifikasi tampilan materi ajar yang paling tepat menerapkan <em>Signaling Principle</em> (prinsip penandaan) adalah...",
            ans: "Memberikan penyorotan warna sintaks (<em>syntax highlighting</em>), penomoran blok terstruktur, serta tanda panah anotasi khusus pada baris parameter kunci (<code>G76</code>) untuk mengarahkan perhatian selektif siswa tanpa menambah informasi baru yang tidak perlu.",
            opts: cleanAndValidateOptions([
                { text: "Memberikan penyorotan warna sintaks (<em>syntax highlighting</em>), penomoran blok terstruktur, serta tanda panah anotasi khusus pada baris parameter kunci (<code>G76</code>) untuk mengarahkan perhatian selektif siswa tanpa menambah informasi baru yang tidak perlu.", score: 1 },
                { text: "Menambahkan penjelasan sejarah penemuan bahasa pemrograman G-Code di sela-sela setiap sepuluh baris kode program mesin CNC.", score: 0 },
                { text: "Mengecilkan ukuran huruf kode program agar seluruh \\( 300 \\) baris dapat muat dalam satu layar tanpa perlu digulir ke bawah.", score: 0 },
                { text: "Menghapus seluruh baris perintah persiapan dan penutup program sehingga siswa hanya melihat satu baris kode <code>G76</code> yang terisolasi.", score: 0 },
                { text: "Meminta siswa mencetak kode program tersebut dan mewarnai setiap barisnya menggunakan spidol warna-warni sebelum menyalakan simulator.", score: 0 }
            ]),
            exp: "<em>Signaling principle</em> (prinsip isyarat/penandaan) dalam CLT membantu pembelajar mengalokasikan sumber daya memori kerja yang terbatas secara efisien menuju elemen struktural yang paling relevan dalam materi kompleks.",
            cat: "Pedagogik SMK - Inovasi Teknologi (TPACK & CLT)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PSE - RELATIONSHIP SKILLS & KOLABORASI LINTAS JURUSAN (TEACHING FACTORY):</strong><br>Dalam program <em>Teaching Factory</em> (TeFa) sekolah, siswa jurusan Teknik Elektronika merakit produk lampu taman tenaga surya pintar, sementara siswa jurusan Bisnis Digital bertugas memasarkannya. Terjadi ketegangan karena tim Bisnis Digital menjanjikan pengiriman \\( 100 \\) unit dalam \\( 3 \\) hari kepada pembeli tanpa berkonsultasi mengenai kapasitas produksi tim Teknik Elektronika. Langkah guru pembimbing untuk membangun <em>Relationship Skills</em> dan komunikasi lintas fungsi adalah...",
            ans: "Memfasilitasi rapat koordinasi lintas divisi (<em>cross-functional standup meeting</em>) di mana kedua tim berlatih mendengarkan aktif, memetakan kapasitas produksi riil bersama, dan menyepakati alur komunikasi standar sebelum menerima pesanan pelanggan.",
            opts: cleanAndValidateOptions([
                { text: "Memfasilitasi rapat koordinasi lintas divisi (<em>cross-functional standup meeting</em>) di mana kedua tim berlatih mendengarkan aktif, memetakan kapasitas produksi riil bersama, dan menyepakati alur komunikasi standar sebelum menerima pesanan pelanggan.", score: 1 },
                { text: "Membatalkan kerja sama proyek <em>Teaching Factory</em> antarjurusan agar masing-masing program keahlian bekerja sendiri-sendiri tanpa ketergantungan.", score: 0 },
                { text: "Mewajibkan tim Teknik Elektronika bekerja lembur hingga malam hari demi memenuhi janji sepihak yang sudah terlanjur dibuat oleh tim Bisnis Digital.", score: 0 },
                { text: "Mengambil alih seluruh komunikasi dengan pembeli dan menetapkan target produksi harian tanpa melibatkan perwakilan siswa dari kedua jurusan.", score: 0 },
                { text: "Memberikan teguran tertulis kepada ketua tim Bisnis Digital di depan seluruh peserta TeFa sebagai bentuk penegakan disiplin organisasi.", score: 0 }
            ]),
            exp: "Kolaborasi lintas divisi dalam <em>Teaching Factory</em> mencerminkan dinamika industri sesungguhnya. Memfasilitasi komunikasi asertif, mendengarkan aktif, dan negosiasi berbasis data kapasitas melatih <em>Relationship Skills</em> dan <em>Responsible Decision-Making</em>.",
            cat: "Pedagogik SMK - Psikologi Pendidikan & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI GRAFIK & NUMERASI KEUANGAN (PERBANKAN SYARIAH / KEUANGAN):</strong><br>Perhatikan grafik perbandingan skema angsuran pembiayaan modal kerja UMKM sebesar Rp24.000.000,00 selama \\( 12 \\) bulan yang disajikan guru kepada siswa kelas XI Perbankan:<div style='margin: 12px 0; text-align: center;'><svg width='320' height='135' viewBox='0 0 320 135' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='8' width='300' height='120' rx='8' fill='#F8FAFC' stroke='#CBD5E1' stroke-width='1.5'/><line x1='45' y1='105' x2='290' y2='105' stroke='#334155' stroke-width='1.5'/><line x1='45' y1='20' x2='45' y2='105' stroke='#334155' stroke-width='1.5'/><line x1='55' y1='55' x2='280' y2='55' stroke='#2563EB' stroke-width='2.5'/><text x='235' y='48' fill='#1E40AF' font-size='8' font-weight='bold'>Skema A: Tetap (Rp2,2 jt/bln)</text><line x1='55' y1='32' x2='280' y2='85' stroke='#D97706' stroke-width='2.5' stroke-dasharray='4,2'/><text x='135' y='30' fill='#92400E' font-size='8' font-weight='bold'>Skema B: Menurun (Rp2,35 jt → Rp2,02 jt)</text><text x='167' y='121' fill='#334155' font-size='8.5' font-weight='bold' text-anchor='middle'>Bulan ke-1 s.d. Bulan ke-12</text></svg></div>Untuk melatih literasi finansial dan kemampuan konsultasi nasabah bagi siswa, pertanyaan analisis yang paling tepat diajukan guru adalah...",
            ans: "\"Bandingkan total akumulasi biaya pembiayaan antara Skema A dan Skema B selama \\( 12 \\) bulan, lalu analisis profil arus kas nasabah UMKM seperti apa yang lebih diuntungkan oleh masing-masing skema tersebut!\"",
            opts: cleanAndValidateOptions([
                { text: "\"Bandingkan total akumulasi biaya pembiayaan antara Skema A dan Skema B selama \\( 12 \\) bulan, lalu analisis profil arus kas nasabah UMKM seperti apa yang lebih diuntungkan oleh masing-masing skema tersebut!\"", score: 1 },
                { text: "\"Berapa besar cicilan bulanan pada Skema A yang ditunjukkan oleh garis biru mendatar pada grafik di atas?\"", score: 0 },
                { text: "\"Pada bulan ke berapa garis putus-putus Skema B berpotongan dengan garis lurus Skema A?\"", score: 0 },
                { text: "\"Skema mana yang memiliki cicilan paling ringan pada bulan ke-12 jika nasabah hanya melihat angka terakhir pada grafik?\"", score: 0 },
                { text: "\"Hafalkan rumus perhitungan anuitas dan margin efektif yang terdapat pada buku paket perbankan dasar!\"", score: 0 }
            ]),
            exp: "Membandingkan akumulasi total (luas di bawah kurva/deret aritmetika) dan mencocokkannya dengan karakteristik arus kas nasabah (stabil vs bertumbuh) melatih literasi finansial aplikatif dan penalaran numerasi tingkat tinggi.",
            cat: "Pedagogik SMK - Literasi & Numerasi Vokasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS TPACK & SIMULASI KEBENCANAAN / K3 (TEKNIK GEOLOGI PERTAMBANGAN):</strong><br>Dalam pembelajaran mitigasi bahaya runtuhan batuan dan ventilasi udara tambang bawah tanah di kelas XI Geologi Pertambangan, guru ingin melatih siswa mengambil keputusan evakuasi cepat berdasarkan perubahan data sensor gas metana (\\( \\text{CH}_4 \\)) dan tekanan penyangga terowongan. Rancangan TPACK yang paling efektif untuk menghadirkan pengalaman belajar imersif tanpa risiko keselamatan nyata adalah...",
            ans: "Menggunakan simulasi skenario krisis berbasis komputer (<em>tabletop & virtual mine simulation</em>) dengan umpan balik data sensor dinamis yang menuntut tim siswa berkolaborasi menentukan jalur evakuasi dan aktivasi sistem ventilasi darurat dalam batas waktu realistis.",
            opts: cleanAndValidateOptions([
                { text: "Menggunakan simulasi skenario krisis berbasis komputer (<em>tabletop & virtual mine simulation</em>) dengan umpan balik data sensor dinamis yang menuntut tim siswa berkolaborasi menentukan jalur evakuasi dan aktivasi sistem ventilasi darurat dalam batas waktu realistis.", score: 1 },
                { text: "Meminta siswa membaca prosedur standar evakuasi tambang dari dokumen PDF di ponsel masing-masing lalu menjawab soal benar-salah.", score: 0 },
                { text: "Menayangkan film aksi bertema kecelakaan tambang komersial selama dua jam pelajaran untuk menumbuhkan kewaspadaan emosional siswa.", score: 0 },
                { text: "Mengadakan latihan lari cepat di lapangan olahraga sekolah sebagai simulasi ketahanan fisik evakuasi pekerja tambang bawah tanah.", score: 0 },
                { text: "Menugaskan siswa menggambar peta jalur evakuasi terowongan menggunakan perangkat lunak pengolah kata tanpa simulasi perubahan kondisi gas.", score: 0 }
            ]),
            exp: "Simulasi krisis dinamis berbasis data sensor memadukan konten keselamatan pertambangan (CK), pedagogi pengambilan keputusan kolaboratif di bawah tekanan (PK), dan teknologi simulasi interaktif (TK).",
            cat: "Pedagogik SMK - Inovasi Teknologi (TPACK & CLT)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS GROWTH MINDSET & KETAHANAN BELAJAR (TEKNIK OTOTRONIK):</strong><br>Siswa kelas XI Teknik Ototronik diminta melacak penyebab putusnya komunikasi jaringan CAN-Bus pada unit kendaraan praktik. Setelah \\( 45 \\) menit memeriksa berbagai konektor, dua kelompok belum menemukan titik kerusakan dan mulai mengeluh bahwa soal praktik tersebut terlalu sulit. Pendekatan guru yang paling efektif untuk memperkuat ketahanan kognitif (<em>academic resilience</em>) dan <em>Growth Mindset</em> adalah...",
            ans: "Mengakui kesulitan proses diagnostik tersebut, memuji ketekunan strategi eliminasi yang sudah mereka lakukan, lalu memberikan pertanyaan pemandu terarah (<em>heuristic prompt</em>) mengenai cara membagi segmen jaringan dengan resistor terminasi agar mereka menemukan titik kerusakan sendiri.",
            opts: cleanAndValidateOptions([
                { text: "Mengakui kesulitan proses diagnostik tersebut, memuji ketekunan strategi eliminasi yang sudah mereka lakukan, lalu memberikan pertanyaan pemandu terarah (<em>heuristic prompt</em>) mengenai cara membagi segmen jaringan dengan resistor terminasi agar mereka menemukan titik kerusakan sendiri.", score: 1 },
                { text: "Langsung menunjuk kabel yang putus di bawah dasbor mobil agar waktu praktikum tidak habis terbuang hanya untuk mencari masalah.", score: 0 },
                { text: "Mengatakan bahwa teknisi otomotif yang andal seharusnya sudah bisa menemukan kerusakan jaringan CAN-Bus hanya dalam waktu sepuluh menit.", score: 0 },
                { text: "Menghentikan kegiatan pelacakan kerusakan dan meminta siswa merangkum cara kerja sistem CAN-Bus dari buku manual bengkel.", score: 0 },
                { text: "Memberikan nilai tambahan besar kepada kelompok pertama yang berhasil menemukan kerusakan sehingga kelompok lain merasa tertinggal.", score: 0 }
            ]),
            exp: "Perancah berbasis pertanyaan heuristik menjaga siswa tetap berada dalam zona perkembangan proksimal (ZPD) dan memperkuat keyakinan bahwa strategi pemecahan masalah yang sistematis akan membuahkan keberhasilan.",
            cat: "Pedagogik SMK - Psikologi Pendidikan & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS COGNITIVE LOAD THEORY - WORKED EXAMPLE TO PROBLEM SOLVING (AKUNTANSI KOMPUTER):</strong><br>Bu Lestari mengajarkan pengoperasian perangkat lunak akuntansi terintegrasi (<em>MYOB/Accurate</em>) untuk siklus manufaktur kepada siswa kelas XII. Pada modul digitalnya, ia menyusun urutan latihan berikut: (1) contoh transaksi pembelian bahan baku lengkap dengan langkah pengisian dan penjelasan logika jurnal otomatis; (2) transaksi pemakaian bahan baku dengan sebagian kolom pengisian dikosongkan untuk dilengkapi siswa; (3) studi kasus produksi lengkap yang dikerjakan siswa secara mandiri dari awal hingga laporan harga pokok produksi. Strategi urutan pembelajaran ini dalam <em>Cognitive Load Theory</em> disebut...",
            ans: "<em>Fading strategy</em> (strategi pemudaran perancah secara bertahap dari <em>worked example</em> penuh menuju <em>completion problem</em> hingga <em>independent problem-solving</em>) untuk mengoptimalkan transfer skema kognitif ke memori jangka panjang.",
            opts: cleanAndValidateOptions([
                { text: "<em>Fading strategy</em> (strategi pemudaran perancah secara bertahap dari <em>worked example</em> penuh menuju <em>completion problem</em> hingga <em>independent problem-solving</em>) untuk mengoptimalkan transfer skema kognitif ke memori jangka panjang.", score: 1 },
                { text: "<em>Split-attention strategy</em>, karena siswa diminta berpindah-pindah antara membaca contoh soal dan mengisi kolom kosong pada perangkat lunak.", score: 0 },
                { text: "<em>Redundancy strategy</em>, karena jenis transaksi manufaktur diulang sebanyak tiga kali dengan tingkat kesulitan yang semakin menurun.", score: 0 },
                { text: "<em>Seductive detail strategy</em>, karena menyisipkan studi kasus perusahaan manufaktur nyata untuk menarik minat belajar siswa.", score: 0 },
                { text: "<em>Extraneous overload strategy</em>, karena memaksa siswa menghafal tampilan antarmuka menu perangkat lunak sebelum memahami siklus akuntansi.", score: 0 }
            ]),
            exp: "Transisi bertahap dari <em>worked example</em> \\( \\rightarrow \\) <em>completion problem</em> \\( \\rightarrow \\) pemecahan masalah mandiri (<em>fading</em>) terbukti secara empiris dalam CLT paling efektif mencegah beban kognitif berlebih sekaligus memastikan kemandirian kompetensi.",
            cat: "Pedagogik SMK - Inovasi Teknologi (TPACK & CLT)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PSE - SELF-MANAGEMENT & REGULASI STRES UJIAN KOMPETENSI (SEMUA JURUSAN):</strong><br>Menjelang pelaksanaan Uji Kompetensi Keahlian (UKK) bersama penguji eksternal dari industri, beberapa siswa kelas XII mengalami gejala kecemasan performa tinggi (tangan berkeringat, sulit berkonsentrasi, dan panik saat melihat daftar rubrik penilaian yang panjang). Langkah pembimbingan guru untuk melatih keterampilan <em>Self-Management</em> siswa menghadapi situasi evaluatif bertekanan tinggi adalah...",
            ans: "Melatih siswa memecah rubrik UKK menjadi target tahapan kerja per blok waktu (<em>chunking</em>), mempraktikkan teknik pernapasan regulasi stres sebelum ujian, serta menyimulasikan kondisi uji dengan penguji tamu agar situasi terasa familiar.",
            opts: cleanAndValidateOptions([
                { text: "Melatih siswa memecah rubrik UKK menjadi target tahapan kerja per blok waktu (<em>chunking</em>), mempraktikkan teknik pernapasan regulasi stres sebelum ujian, serta menyimulasikan kondisi uji dengan penguji tamu agar situasi terasa familiar.", score: 1 },
                { text: "Menyarankan siswa agar tidak usah memikirkan hasil UKK karena nilai kelulusan sekolah tetap bisa dibantu melalui nilai tugas harian.", score: 0 },
                { text: "Menekankan setiap hari bahwa kegagalan pada UKK akan membuat mereka sulit mendapatkan pekerjaan layak setelah lulus dari SMK.", score: 0 },
                { text: "Menyembunyikan kriteria rubrik penilaian UKK hingga hari pelaksanaan ujian tiba agar siswa tidak merasa terbebani sebelumnya.", score: 0 },
                { text: "Meminta siswa meminum suplemen penambah stamina secara rutin selama seminggu menjelang pelaksanaan ujian praktik berlangsung.", score: 0 }
            ]),
            exp: "<em>Self-Management</em> mencakup kemampuan mengelola stres, mengendalikan impuls, dan menetapkan serta memantau pencapaian tujuan bertahap (<em>goal setting & chunking</em>) untuk menjaga performa optimal di bawah tekanan.",
            cat: "Pedagogik SMK - Psikologi Pendidikan & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI & NUMERASI (TEKNIK KONSTRUKSI KAPAL / PERKAPALAN):</strong><br>Siswa kelas XI Teknik Konstruksi Kapal Baja membaca tabel hidrostatik kapal (<em>hydrostatic table</em>) yang menunjukkan nilai <em>Tonnes Per Centimetre Immersion</em> (\\( \\text{TPC} \\)) sebesar \\( 12,5\\text{ ton/cm} \\) pada sarat air (<em>draft</em>) \\( 4,20\\text{ m} \\). Ketika muatan tambahan sebesar \\( 150\\text{ ton} \\) dimuat secara merata ke atas kapal, sebagian siswa memperkirakan sarat air kapal bertambah \\( 150 \\times 12,5 = 1.875\\text{ cm} \\) karena salah mengartikan satuan laju. Langkah pembimbingan literasi maritim dan numerasi satuan yang paling tepat adalah...",
            ans: "Membimbing siswa menganalisis dimensi satuan \\( \\text{TPC} = \\frac{\\text{massa (ton)}}{\\text{perubahan sarat (cm)}} \\), sehingga perubahan sarat air diperoleh melalui pembagian \\( \\Delta T = \\frac{150\\text{ ton}}{12,5\\text{ ton/cm}} = 12\\text{ cm} = 0,12\\text{ m} \\), menjadikan sarat akhir \\( 4,32\\text{ m} \\).",
            opts: cleanAndValidateOptions([
                { text: "Membimbing siswa menganalisis dimensi satuan \\( \\text{TPC} = \\frac{\\text{massa (ton)}}{\\text{perubahan sarat (cm)}} \\), sehingga perubahan sarat air diperoleh melalui pembagian \\( \\Delta T = \\frac{150\\text{ ton}}{12,5\\text{ ton/cm}} = 12\\text{ cm} = 0,12\\text{ m} \\), menjadikan sarat akhir \\( 4,32\\text{ m} \\).", score: 1 },
                { text: "Membenarkan perkalian siswa dan menjelaskan bahwa kapal baja memang akan tenggelam sedalam \\( 18,75\\text{ meter} \\) jika dimuati \\( 150\\text{ ton} \\).", score: 0 },
                { text: "Meminta siswa menghafal bahwa setiap penambahan muatan harus selalu dibagi dengan angka \\( 12,5 \\) untuk semua jenis dan ukuran kapal.", score: 0 },
                { text: "Menghilangkan pembacaan tabel hidrostatik dari materi ajar SMK karena dianggap hanya relevan untuk tingkat pendidikan tinggi maritim.", score: 0 },
                { text: "Menugaskan siswa menyalin seluruh kolom tabel hidrostatik kapal ke dalam buku tulis tanpa memberikan studi kasus pemuatan kargo.", score: 0 }
            ]),
            exp: "Analisis dimensional satuan (<em>unit analysis</em>) dan penafsiran istilah teknis maritim (<em>TPC</em> dan <em>draft</em>) mencegah kesalahan perhitungan stabilitas dan keselamatan pelayaran.",
            cat: "Pedagogik SMK - Literasi & Numerasi Vokasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS TPACK & KREATIVITAS KOLABORATIF (SENI BROADCASTING DAN FILM):</strong><br>Pak Gilang mengajar produksi film dokumenter pendek di kelas XI Broadcasting dan Film. Siswa sering mengalami kendala sinkronisasi naskah (<em>script</em>), papan cerita (<em>storyboard</em>), dan jadwal pengambilan gambar (<em>call sheet</em>) antaranggota tim produksi yang bekerja dari lokasi berbeda saat praproduksi. Integrasi teknologi berbasis kerangka TPACK yang paling tepat untuk meningkatkan efisiensi kolaborasi produksi adalah...",
            ans: "Memanfaatkan ruang kerja kolaboratif berbasis awan (seperti <em>Notion/Celtx/Google Workspace</em>) dengan templat standar praproduksi film yang memungkinkan penulis naskah, sutradara, dan penata kamera menyunting serta memberi komentar sinkron secara <em>real-time</em>.",
            opts: cleanAndValidateOptions([
                { text: "Memanfaatkan ruang kerja kolaboratif berbasis awan (seperti <em>Notion/Celtx/Google Workspace</em>) dengan templat standar praproduksi film yang memungkinkan penulis naskah, sutradara, dan penata kamera menyunting serta memberi komentar sinkron secara <em>real-time</em>.", score: 1 },
                { text: "Mewajibkan seluruh anggota tim produksi berkumpul setiap hari di sekolah hingga malam hari untuk menulis naskah dan menggambar <em>storyboard</em> di kertas karton.", score: 0 },
                { text: "Menghapus tahapan pembuatan <em>storyboard</em> dan <em>call sheet</em> agar tim produksi dapat langsung merekam video menggunakan kamera ponsel.", score: 0 },
                { text: "Meminta setiap anggota tim mengirimkan berkas dokumen terpisah melalui pesan teks pribadi kepada guru agar guru yang menggabungkannya.", score: 0 },
                { text: "Menggunakan aplikasi pembuat kuis daring untuk menguji hafalan siswa mengenai istilah-istilah ukuran pengambilan gambar (<em>shot size</em>).", score: 0 }
            ]),
            exp: "Platform kolaborasi praproduksi berbasis awan menyelaraskan alur kerja standar industri perfilman (CK), kolaborasi tim terdistribusi (PK), dan teknologi sinkronisasi dokumen (TK).",
            cat: "Pedagogik SMK - Inovasi Teknologi (TPACK & CLT)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS TEORI FLOW & UMPAN BALIK PROGRESIF (TEKNIK KENDARAAN / BODY REPAIR):</strong><br>Pada praktik pendempulan dan pengamplasan permukaan bodi kendaraan (<em>body repair</em>), siswa sering kehilangan fokus dan merasa bosan karena proses meratakan permukaan membutuhkan ketelitian berulang dan hasilnya sulit terlihat kasat mata sebelum dicat. Teknik sederhana namun berdampak besar yang dapat diterapkan guru untuk membantu siswa merasakan kemajuan langsung dan mencapai kondisi <em>Flow</em> adalah...",
            ans: "Mengajarkan penggunaan lapisan bubuk penuntun (<em>guide coat</em>) kontras di atas dempul sehingga setiap kali siswa mengamplas, area cekung dan rata langsung terlihat secara visual sebagai umpan balik seketika atas presisi gerakan tangannya.",
            opts: cleanAndValidateOptions([
                { text: "Mengajarkan penggunaan lapisan bubuk penuntun (<em>guide coat</em>) kontras di atas dempul sehingga setiap kali siswa mengamplas, area cekung dan rata langsung terlihat secara visual sebagai umpan balik seketika atas presisi gerakan tangannya.", score: 1 },
                { text: "Meminta siswa mengamplas permukaan bodi mobil selama tepat \\( 60 \\) menit menggunakan pengatur waktu tanpa boleh berhenti memeriksa permukaan.", score: 0 },
                { text: "Langsung menyemprotkan cat dasar (<em>primer</em>) di atas dempul yang belum rata agar siswa cepat berpindah ke tahapan pengecatan warna.", score: 0 },
                { text: "Memutar musik konser dengan volume sangat keras di dalam bengkel pengecatan agar siswa tidak merasa mengantuk saat mengamplas.", score: 0 },
                { text: "Menilai hasil pengamplasan siswa baru pada akhir minggu setelah seluruh panel pintu kendaraan selesai dikerjakan.", score: 0 }
            ]),
            exp: "<em>Guide coat</em> berfungsi sebagai mekanisme umpan balik visual instan (<em>immediate visual feedback</em>) dalam standar industri <em>body repair</em>, memungkinkan pembelajar segera mengoreksi tekanan dan arah pengamplasan sehingga tetap fokus dalam keadaan <em>Flow</em>.",
            cat: "Pedagogik SMK - Psikologi Pendidikan & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS LITERASI DATA & NUMERASI (TEKNIK TELEKOMUNIKASI / FIBER OPTIK):</strong><br>Siswa kelas XI Teknik Jaringan Akses Telekomunikasi melakukan pengukuran redaman saluran kabel serat optik sepanjang \\( 4\\text{ km} \\) menggunakan OTDR (<em>Optical Time Domain Reflectometer</em>). Standar spesifikasi menetapkan redaman maksimum serat adalah \\( 0,35\\text{ dB/km} \\), ditambah maksimum \\( 0,10\\text{ dB} \\) untuk setiap titik sambungan (<em>splicing</em>). Jika pada jalur tersebut terdapat \\( 3 \\) titik sambungan dan hasil ukur total menunjukkan redaman \\( 2,15\\text{ dB} \\), siswa bingung menentukan apakah saluran tersebut layak operasi. Langkah pembimbingan literasi spesifikasi dan numerasi paling tepat adalah...",
            ans: "Membimbing siswa menghitung anggaran daya/redaman maksimum yang diizinkan (\\( (4 \\times 0,35) + (3 \\times 0,10) = 1,70\\text{ dB} \\)), lalu membandingkannya dengan hasil ukur \\( 2,15\\text{ dB} \\) serta membaca jejak grafik OTDR untuk menemukan titik sambungan yang mengalami lonjakan redaman.",
            opts: cleanAndValidateOptions([
                { text: "Membimbing siswa menganalisis anggaran daya/redaman maksimum yang diizinkan (\\( (4 \\times 0,35) + (3 \\times 0,10) = 1,70\\text{ dB} \\)), lalu membandingkannya dengan hasil ukur \\( 2,15\\text{ dB} \\) serta membaca jejak grafik OTDR untuk menemukan titik sambungan yang mengalami lonjakan redaman.", score: 1 },
                { text: "Meloloskan saluran serat optik tersebut karena angka \\( 2,15\\text{ dB} \\) masih dianggap cukup kecil untuk mentransmisikan sinyal cahaya laser.", score: 0 },
                { text: "Meminta siswa memotong ulang seluruh kabel sepanjang \\( 4\\text{ km} \\) tanpa membaca grafik lokasi titik sambungan pada layar OTDR.", score: 0 },
                { text: "Mengabaikan redaman pada titik sambungan (<em>splicing</em>) dalam perhitungan karena panjang fisik sambungan kurang dari satu sentimeter.", score: 0 },
                { text: "Menugaskan siswa menghafal bagian-bagian perangkat OTDR dari buku manual tanpa mempraktikkan pembacaan kurva <em>backscatter</em>.", score: 0 }
            ]),
            exp: "Perhitungan <em>link loss budget</em> dan interpretasi grafik refleksi OTDR menggabungkan numerasi linear bertingkat dengan literasi pembacaan instrumen diagnostik telekomunikasi.",
            cat: "Pedagogik SMK - Literasi & Numerasi Vokasi"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS COGNITIVE LOAD THEORY - MODALITY & TEMPORAL CONTIGUITY (TEKNIK OTOMASI INDUSTRI):</strong><br>Dalam menjelaskan prinsip kerja sistem pneumatik elektro pada kelas XI Teknik Otomasi Industri, Pak Agus ingin membuat bahan ajar digital. Ia memiliki pilihan antara: (Opsi 1) menampilkan seluruh penjelasan tertulis di awal halaman dan animasi pergerakan silinder pneumatik di halaman berikutnya; atau (Opsi 2) menampilkan animasi pergerakan katup dan silinder secara sinkron bersamaan dengan narasi suara yang menjelaskan aliran udara bertekanan pada saat katup bergeser. Berdasarkan <em>Cognitive Load Theory</em>, keunggulan Opsi 2 adalah...",
            ans: "Memenuhi prinsip kedekatan temporal (<em>temporal contiguity</em>) dan prinsip modalitas (<em>modality principle</em>) sehingga siswa tidak perlu menahan informasi verbal di memori kerja sambil berpindah halaman untuk mencocokkannya dengan gerakan visual silinder.",
            opts: cleanAndValidateOptions([
                { text: "Memenuhi prinsip kedekatan temporal (<em>temporal contiguity</em>) dan prinsip modalitas (<em>modality principle</em>) sehingga siswa tidak perlu menahan informasi verbal di memori kerja sambil berpindah halaman untuk mencocokkannya dengan gerakan visual silinder.", score: 1 },
                { text: "Menghilangkan kebutuhan siswa untuk memahami simbol skematik katup arah pneumatik karena semuanya sudah dijelaskan melalui suara.", score: 0 },
                { text: "Meningkatkan beban kognitif ekstrinsik agar siswa terbiasa memproses dua sumber informasi yang bertentangan secara bersamaan.", score: 0 },
                { text: "Memungkinkan siswa mendengarkan bahan ajar sambil melakukan pekerjaan lain tanpa perlu melihat layar animasi sama sekali.", score: 0 },
                { text: "Mengurangi durasi waktu belajar menjadi separuh sehingga guru tidak perlu lagi melaksanakan praktikum perakitan sirkuit pneumatik.", score: 0 }
            ]),
            exp: "Prinsip kedekatan temporal menyatakan bahwa siswa belajar lebih mendalam ketika animasi visual dan narasi auditori disajikan secara serempak (sinkron), bukan berurutan terpisah, sehingga integrasi mental di memori kerja berlangsung efisien.",
            cat: "Pedagogik SMK - Inovasi Teknologi (TPACK & CLT)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PSE & GROWTH MINDSET - TRANSISI PRAKTIK KERJA LAPANGAN (PKL):</strong><br>Pada minggu kedua pelaksanaan Praktik Kerja Lapangan (PKL) di industri manufaktur, seorang siswa menghubungi guru pembimbing sekolah dengan nada putus asa karena ditegur supervisor industri akibat salah membaca gambar kerja dan merasa kemampuannya jauh di bawah standar industri. Respons pembimbingan guru yang memadukan empati PSE dan penguatan <em>Growth Mindset</em> adalah...",
            ans: "Memvalidasi perasaan tertekan siswa dengan penuh empati, menormalkan bahwa masa awal adaptasi industri memang penuh kurva belajar, lalu memandu siswa menyusun daftar pertanyaan klarifikasi kepada supervisor serta catatan evaluasi harian untuk mencegah kesalahan berulang.",
            opts: cleanAndValidateOptions([
                { text: "Memvalidasi perasaan tertekan siswa dengan penuh empati, menormalkan bahwa masa awal adaptasi industri memang penuh kurva belajar, lalu memandu siswa menyusun daftar pertanyaan klarifikasi kepada supervisor serta catatan evaluasi harian untuk mencegah kesalahan berulang.", score: 1 },
                { text: "Segera menarik siswa tersebut dari tempat PKL dan memindahkannya ke bagian administrasi sekolah agar ia tidak mengalami tekanan mental.", score: 0 },
                { text: "Memarahi siswa melalui telepon karena dianggap telah mencoreng nama baik sekolah di hadapan mitra industri tempat PKL.", score: 0 },
                { text: "Menyarankan siswa agar diam saja dan tidak banyak bertanya kepada supervisor industri supaya tidak terlihat kurang kompeten.", score: 0 },
                { text: "Mengatakan bahwa teguran tersebut membuktikan siswa kurang serius belajar saat di sekolah sehingga sekarang harus menanggung akibatnya.", score: 0 }
            ]),
            exp: "Validasi emosional (PSE) menurunkan kecemasan akut siswa, sementara pembimbingan strategi proaktif (bertanya klarifikasi dan refleksi harian) menumbuhkan <em>Growth Mindset</em> dan kemandirian profesional di lingkungan kerja nyata.",
            cat: "Pedagogik SMK - Psikologi Pendidikan & PSE"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS SINTESIS TERPADU - TPACK, LITERASI-NUMERASI, & PSE (KEWIRAUSAHAAN / PKK):</strong><br>Pada mata pelajaran Projek Kreatif dan Kewirausahaan (PKK) kelas XII SMK, kelompok usaha siswa mengalami penurunan penjualan produk olahan pangan lokal. Guru merancang sesi evaluasi terpadu yang mencakup: (1) analisis tabel data penjualan dan perhitungan titik impas (<em>break-even point</em>) menggunakan lembar kerja digital; (2) perancangan ulang kampanye konten digital berbasis umpan balik pelanggan; dan (3) refleksi pembagian peran serta saling apresiasi ketangguhan anggota tim. Rancangan pembelajaran guru tersebut merupakan wujud nyata dari...",
            ans: "Integrasi holistik kompetensi pedagogik vokasi yang memadukan penguatan literasi-numerasi bisnis berbasis data, pemanfaatan teknologi digital secara bermakna (TPACK), serta pengembangan keterampilan sosial emosional dan <em>Growth Mindset</em> dalam konteks kewirausahaan otentik.",
            opts: cleanAndValidateOptions([
                { text: "Integrasi holistik kompetensi pedagogik vokasi yang memadukan penguatan literasi-numerasi bisnis berbasis data, pemanfaatan teknologi digital secara bermakna (TPACK), serta pengembangan keterampilan sosial emosional dan <em>Growth Mindset</em> dalam konteks kewirausahaan otentik.", score: 1 },
                { text: "Pengalihan tanggung jawab pencapaian target omzet sekolah sepenuhnya kepada siswa tanpa adanya perancah pedagogis maupun dukungan psikologis.", score: 0 },
                { text: "Pemisahan tegas antara aspek perhitungan matematis, penggunaan perangkat lunak komputer, dan pembinaan karakter ke dalam tiga mata pelajaran berbeda.", score: 0 },
                { text: "Penerapan metode ceramah satu arah mengenai teori manajemen pemasaran klasik yang diikuti ujian tertulis pilihan ganda di akhir semester.", score: 0 },
                { text: "Penilaian hasil belajar yang semata-mata diukur dari besarnya laba bersih dalam rupiah tanpa memperhatikan proses analisis dan kolaborasi tim.", score: 0 }
            ]),
            exp: "Pembelajaran vokasi abad ke-21 pada mata pelajaran PKK menuntut sinergi utuh antara pengambilan keputusan berbasis data (literasi-numerasi), pemanfaatan perangkat digital (TPACK), serta ketahanan dan kolaborasi tim (PSE & <em>Growth Mindset</em>) untuk menyiapkan lulusan BMW (Bekerja, Melanjutkan, Wirausaha).",
            cat: "Pedagogik SMK - Integrasi Holistik Vokasi"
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
    
    
    //pengelolaan kelas (Disiplin Positif, Kounin), hingga asesmen, evaluasi, dan refleksi profesi guru (PTK, analisis butir soal, validitas & reliabilitas)
    const soalPKhususD = [
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENGELOLAAN KELAS KOUNIN - WITHITNESS & OVERLAPPING (BENGKEL TEKNIK PEMESINAN):</strong><br>Saat Pak Arman sedang membimbing kelompok siswa di mesin bubut nomor 2, ia tetap memosisikan tubuhnya menyamping sehingga sudut pandangnya mencakup seluruh area bengkel. Tanpa menghentikan penjelasannya di mesin bubut nomor 2, ia melihat siswa di mesin frais nomor 5 mulai mengoperasikan mesin tanpa mengenakan kacamata pelindung (<em>safety goggles</em>), lalu segera memberi isyarat tangan dan peringatan singkat agar siswa tersebut memasang pelindung mata sebelum menyalakan spindel. Dalam teori manajemen kelas Jacob Kounin, dua keterampilan utama yang ditunjukkan Pak Arman secara bersamaan adalah...",
            ans: "<em>Withitness</em> (kesadaran penuh terhadap seluruh aktivitas kelas secara menyeluruh) dan <em>Overlapping</em> (kemampuan menangani dua peristiwa berbeda secara simultan tanpa memutus alur pembelajaran).",
            opts: cleanAndValidateOptions([
                { text: "<em>Withitness</em> (kesadaran penuh terhadap seluruh aktivitas kelas secara menyeluruh) dan <em>Overlapping</em> (kemampuan menangani dua peristiwa berbeda secara simultan tanpa memutus alur pembelajaran).", score: 1 },
                { text: "<em>Dangling</em> (menggantungkan aktivitas bimbingan) dan <em>Truncation</em> (memutus penjelasan secara tiba-tiba demi menegur pelanggaran tata tertib bengkel).", score: 0 },
                { text: "<em>Flip-flopping</em> (berpindah-pindah topik secara acak) dan <em>Fragmentation</em> (memecah instruksi keselamatan kerja menjadi bagian-bagian kecil yang terpisah).", score: 0 },
                { text: "<em>Overdwelling</em> (membahas kesalahan siswa secara berlarut-larut) dan <em>Satiation</em> (membuat siswa jenuh karena pengulangan peringatan keselamatan kerja).", score: 0 },
                { text: "<em>Thrust</em> (memaksakan instruksi secara mendadak) dan <em>Stimulus-bound</em> (teralih perhatiannya secara total oleh gangguan kecil di sudut ruangan).", score: 0 }
            ]),
            exp: "Menurut Jacob Kounin, <em>withitness</em> adalah kemampuan guru mengetahui apa yang terjadi di seluruh bagian ruang belajar (seolah memiliki 'mata di belakang kepala'), sedangkan <em>overlapping</em> adalah kemampuan menangani dua situasi secara bersamaan tanpa menghentikan aktivitas yang sedang berlangsung.",
            cat: "Pedagogik SMK - Pengelolaan Kelas (Kounin & Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS DISIPLIN POSITIF - KONSEKUENSI LOGIS VS HUKUMAN (LABORATORIUM KULINER):</strong><br>Pada jam praktikum pengolahan kue kontinental di kelas XI Kuliner, Dita dan kelompoknya lalai membersihkan sisa adonan mentega dan tepung di meja kerja serta bak cuci hingga jam pelajaran berakhir, sehingga meja menjadi lengket dan berisiko mengundang hama. Jika Bu Sari menerapkan pendekatan <strong>Disiplin Positif</strong> berbasis konsekuensi logis (<em>logical consequences</em>) yang menghormati martabat siswa sekaligus membangun tanggung jawab profesional, tindakan paling tepat adalah...",
            ans: "Meminta kelompok Dita membersihkan dan mensterilkan kembali meja kerja serta peralatan sesuai standar sanitasi dapur sebelum meninggalkan laboratorium, disertai refleksi singkat mengenai dampak kebersihan dapur terhadap keamanan pangan (<em>food safety</em>).",
            opts: cleanAndValidateOptions([
                { text: "Meminta kelompok Dita membersihkan dan mensterilkan kembali meja kerja serta peralatan sesuai standar sanitasi dapur sebelum meninggalkan laboratorium, disertai refleksi singkat mengenai dampak kebersihan dapur terhadap keamanan pangan (<em>food safety</em>).", score: 1 },
                { text: "Menghukum kelompok Dita berlari mengelilingi lapangan olahraga sekolah sebanyak lima putaran agar mereka jera dan tidak mengulangi kelalaian serupa.", score: 0 },
                { text: "Memotong nilai keterampilan memasak kue mereka sebesar \\( 30 \\) poin meskipun kualitas rasa dan tekstur kue yang dihasilkan sudah memenuhi standar industri.", score: 0 },
                { text: "Memarahi kelompok Dita di depan adik kelas yang akan memakai laboratorium berikutnya sambil menyebut mereka sebagai calon koki yang pemalas.", score: 0 },
                { text: "Membersihkan sendiri meja kerja yang kotor tersebut agar laboratorium cepat siap dipakai kelas berikutnya tanpa perlu menegur kelompok Dita.", score: 0 }
            ]),
            exp: "Dalam Disiplin Positif (Jane Nelsen), konsekuensi logis harus memenuhi prinsip 3R1H: <em>Related</em> (berkaitan langsung dengan perilaku—meja kotor dibersihkan), <em>Respectful</em> (disampaikan tanpa mempermalukan), <em>Reasonable</em> (masuk akal), dan <em>Helpful</em> (mendidik tanggung jawab).",
            cat: "Pedagogik SMK - Pengelolaan Kelas (Kounin & Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENGELOLAAN KELAS KOUNIN - RIPPLE EFFECT (BENGKEL TEKNIK KENDARAAN RINGAN):</strong><br>Di bengkel TKR, seorang siswa bernama Reno mengencangkan baut kepala silinder tanpa menggunakan kunci momen (<em>torque wrench</em>) dan sambil bercanda dengan temannya. Pak Hendra menegur Reno dengan tenang, tegas, dan spesifik pada perilakunya: <em>\"Reno, hentikan penggunaan kunci pas biasa pada baut kepala silinder; gunakan kunci momen sesuai spesifikasi \\( 65\\text{ Nm} \\) pada manual agar blok mesin tidak melengkung.\"</em> Seketika, siswa-siswa lain di meja kerja sebelahnya langsung mengambil kunci momen dan mengecek manual servis masing-masing. Fenomena psikologis dalam teori Kounin yang terjadi di bengkel tersebut adalah...",
            ans: "<em>Ripple effect</em> (efek riak), yaitu dampak positif meluas ketika koreksi guru yang jelas, tenang, dan berfokus pada tugas terhadap satu siswa mendorong perbaikan perilaku siswa lain di sekitarnya.",
            opts: cleanAndValidateOptions([
                { text: "<em>Ripple effect</em> (efek riak), yaitu dampak positif meluas ketika koreksi guru yang jelas, tenang, dan berfokus pada tugas terhadap satu siswa mendorong perbaikan perilaku siswa lain di sekitarnya.", score: 1 },
                { text: "<em>Group alerting</em>, yaitu teknik mengumpulkan seluruh siswa di tengah bengkel untuk mendengarkan ceramah ulang mengenai prosedur perakitan mesin.", score: 0 },
                { text: "<em>Satiation effect</em>, yaitu kejenuhan kognitif yang dialami siswa akibat terlalu sering diingatkan mengenai standar keselamatan kerja bengkel.", score: 0 },
                { text: "<em>Desist ambiguity</em>, yaitu teguran yang bersifat umum dan tidak menyebutkan nama siswa sehingga seluruh kelas merasa bersalah secara bersamaan.", score: 0 },
                { text: "<em>Momentum disruption</em>, yaitu terhentinya alur kerja seluruh bengkel karena guru terlalu fokus mengawasi kesalahan satu orang siswa.", score: 0 }
            ]),
            exp: "<em>Ripple effect</em> terjadi ketika intervensi guru yang tegas, jelas, dan berorientasi tugas (bukan menyerang pribadi) menular secara positif kepada siswa lain yang menyaksikan interaksi tersebut.",
            cat: "Pedagogik SMK - Pengelolaan Kelas (Kounin & Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS DISIPLIN POSITIF - SEGITIGA RESTITUSI (TEKNIK KOMPUTER DAN JARINGAN):</strong><br>Perhatikan diagram alur tahapan Segitiga Restitusi (<em>Restitution Triangle</em>) dalam pendekatan Disiplin Positif berikut:<div style='margin: 12px 0; text-align: center;'><svg width='310' height='130' viewBox='0 0 310 130' xmlns='http://www.w3.org/2000/svg'><polygon points='155,12 45,112 265,112' fill='#EEF2FF' stroke='#4F46E5' stroke-width='2'/><rect x='95' y='22' width='120' height='22' rx='5' fill='#4F46E5'/><text x='155' y='36' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>1. Menstabilkan Identitas</text><rect x='20' y='88' width='125' height='22' rx='5' fill='#059669'/><text x='82' y='102' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>2. Validasi Tindakan</text><rect x='165' y='88' width='125' height='22' rx='5' fill='#D97706'/><text x='227' y='102' fill='#FFFFFF' font-size='8.5' font-weight='bold' text-anchor='middle'>3. Menanyakan Keyakinan</text></svg></div>Bayu ketahuan membuka gim daring di komputer laboratorium saat teman-teman kelompoknya sedang berjibaku mengonfigurasi server Linux. Setelah guru menstabilkan identitas dan memvalidasi alasan Bayu (merasa bosan karena menunggu proses instalasi paket selesai), kalimat pertanyaan yang paling tepat pada tahap <strong>3 (Menanyakan Keyakinan)</strong> adalah...",
            ans: "\"Bayu, keyakinan kelas dan nilai profesionalisme kerja apa yang sudah kita sepakati bersama saat bekerja dalam tim proyek, dan bagaimana cara kamu memperbaiki kontribusimu kepada kelompok hari ini?\"",
            opts: cleanAndValidateOptions([
                { text: "\"Bayu, keyakinan kelas dan nilai profesionalisme kerja apa yang sudah kita sepakati bersama saat bekerja dalam tim proyek, dan bagaimana cara kamu memperbaiki kontribusimu kepada kelompok hari ini?\"", score: 1 },
                { text: "\"Mengapa kamu selalu menjadi anggota kelompok yang paling tidak bisa diandalkan setiap kali kita mengadakan praktikum jaringan di laboratorium?\"", score: 0 },
                { text: "\"Apakah kamu sadar bahwa tindakanmu bermain gim saat jam pelajaran melanggar pasal tata tertib sekolah dan terancam poin pelanggaran?\"", score: 0 },
                { text: "\"Mulai sekarang kamu dilarang duduk di dekat teman akrabmu dan harus mengerjakan seluruh konfigurasi server sendirian di pojok ruangan!\"", score: 0 },
                { text: "\"Coba minta maaf sekarang juga di depan seluruh kelas dan berjanjilah kamu tidak akan pernah menyentuh gim daring lagi selamanya!\"", score: 0 }
            ]),
            exp: "Tahap <em>Menanyakan Keyakinan</em> menghubungkan perilaku siswa dengan nilai-nilai kebajikan universal atau keyakinan kelas yang disepakati bersama, serta memberdayakan siswa merancang solusi perbaikan diri secara intrinsik.",
            cat: "Pedagogik SMK - Pengelolaan Kelas (Kounin & Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENGELOLAAN KELAS KOUNIN - SMOOTHNESS & MOMENTUM (PERHOTELAN / FRONT OFFICE):</strong><br>Dalam pembelajaran simulasi <em>check-in</em> tamu hotel di kelas XI Perhotelan, Bu Rina baru saja memulai praktik peran di meja resepsionis. Tiba-tiba ia teringat bahwa ia lupa membagikan lembar rubrik observasi, sehingga ia menghentikan simulasi. Setelah lembar dibagikan dan simulasi berjalan dua menit, ia kembali menghentikan kelas untuk bercerita panjang lebar mengenai pengalamannya bekerja di hotel bintang lima sepuluh tahun lalu, lalu kembali meminta siswa melanjutkan simulasi. Menurut Jacob Kounin, kelemahan manajemen kelas Bu Rina yang merusak alur fokus siswa adalah...",
            ans: "<em>Flip-flopping</em> (melompat-lompat memutus aktivitas yang sedang berjalan dengan sisipan hal lain) dan <em>Overdwelling</em> (membahas suatu hal secara berlebihan hingga memperlambat momentum belajar).",
            opts: cleanAndValidateOptions([
                { text: "<em>Flip-flopping</em> (melompat-lompat memutus aktivitas yang sedang berjalan dengan sisipan hal lain) dan <em>Overdwelling</em> (membahas suatu hal secara berlebihan hingga memperlambat momentum belajar).", score: 1 },
                { text: "<em>Withitness</em> (terlalu peka terhadap detail kecil di ruang kelas) dan <em>Ripple effect</em> (terlalu sering memberikan contoh keberhasilan masa lalu).", score: 0 },
                { text: "<em>Group alerting</em> (menarik perhatian seluruh anggota kelas) dan <em>Accountability</em> (meminta pertanggungjawaban pengamatan seluruh siswa).", score: 0 },
                { text: "<em>Overlapping</em> (menangani dua kegiatan sekaligus) dan <em>Antiseptic bouncing</em> (mengalihkan perhatian siswa yang mulai kehilangan fokus).", score: 0 },
                { text: "<em>Satiation</em> (memberikan variasi tugas terlalu cepat) dan <em>Pacing</em> (mengatur tempo transisi antar-aktivitas dengan sangat ringkas).", score: 0 }
            ]),
            exp: "Kounin menekankan pentingnya <em>smoothness</em> (kelancaran tanpa gangguan mendadak dari guru sendiri) dan <em>momentum</em> (laju pembelajaran yang terjaga). Memutus kegiatan untuk hal yang terlupa (<em>flip-flop</em>) dan bercerita terlalu lama (<em>overdwelling</em>) merusak konsentrasi siswa.",
            cat: "Pedagogik SMK - Pengelolaan Kelas (Kounin & Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS DISIPLIN POSITIF - KESEPAKATAN KELAS VS PERATURAN OTORITER (BUSANA / TATA BUSANA):</strong><br>Pada awal tahun ajaran baru di kelas X Konsentrasi Keahlian Busana, Bu Ratna mengamati bahwa aturan bengkel jahit tahun lalu yang ditempel di dinding dalam bentuk daftar larangan (<em>'Dilarang keras...'</em>) sering dilanggar siswa karena dianggap sebagai paksaan sepihak. Untuk membangun disiplin internal (<em>self-discipline</em>) berbasis Disiplin Positif, strategi perumusan tata tertib bengkel yang paling efektif dilakukan Bu Ratna adalah...",
            ans: "Memfasilitasi musyawarah kelas untuk merumuskan <strong>Keyakinan Kelas</strong> (<em>class beliefs</em>) berbasis nilai positif (misalnya: saling menjaga keselamatan kerja, menghargai peralatan bersama, dan disiplin waktu produksi) beserta konsekuensi logis yang disepakati bersama.",
            opts: cleanAndValidateOptions([
                { text: "Memfasilitasi musyawarah kelas untuk merumuskan <strong>Keyakinan Kelas</strong> (<em>class beliefs</em>) berbasis nilai positif (misalnya: saling menjaga keselamatan kerja, menghargai peralatan bersama, dan disiplin waktu produksi) beserta konsekuensi logis yang disepakati bersama.", score: 1 },
                { text: "Memperbanyak jumlah pasal larangan di dinding bengkel disertai daftar denda uang tunai dan pengurangan poin sikap bagi setiap pelanggaran.", score: 0 },
                { text: "Menyerahkan sepenuhnya penyusunan aturan kepada ketua kelas tanpa bimbingan guru agar siswa merasakan kebebasan mutlak di ruang praktik.", score: 0 },
                { text: "Mewajibkan orang tua siswa menandatangani surat perjanjian bermeterai di atas kertas segel sebelum siswa diizinkan menggunakan mesin jahit industri.", score: 0 },
                { text: "Tidak membuat kesepakatan apa pun di awal semester dan baru memberikan sanksi mendadak ketika ada siswa yang merusak mesin jahit.", score: 0 }
            ]),
            exp: "Keyakinan kelas yang dirumuskan secara partisipatif dan dinyatakan dalam bahasa nilai positif menumbuhkan rasa memiliki (<em>sense of ownership</em>) dan motivasi intrinsik siswa untuk menaatinya tanpa perlu diawasi terus-menerus.",
            cat: "Pedagogik SMK - Pengelolaan Kelas (Kounin & Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENGELOLAAN KELAS KOUNIN - GROUP ALERTING & ACCOUNTABILITY (AKUNTANSI):</strong><br>Dalam pembelajaran diskusi kelompok penyusunan jurnal penyesuaian di kelas XI Akuntansi, Pak Bima melihat hanya satu perwakilan siswa per kelompok yang aktif menghitung, sementara anggota lainnya mengobrol atau melamun karena merasa tidak akan ditunjuk mempresentasikan hasil. Teknik pengelolaan kelas Kounin yang paling tepat diterapkan Pak Bima untuk menjaga keterlibatan kognitif seluruh siswa adalah...",
            ans: "Menerapkan <em>Group Alerting</em> dan <em>Accountability</em> dengan mengumumkan sebelum diskusi dimulai bahwa penunjuk presentasi dan penjawab pertanyaan klarifikasi akan diundi secara acak dari seluruh anggota kelompok, serta meminta tiap anggota mencatat poin kunci pembagian tugasnya.",
            opts: cleanAndValidateOptions([
                { text: "Menerapkan <em>Group Alerting</em> dan <em>Accountability</em> dengan mengumumkan sebelum diskusi dimulai bahwa penunjuk presentasi dan penjawab pertanyaan klarifikasi akan diundi secara acak dari seluruh anggota kelompok, serta meminta tiap anggota mencatat poin kunci pembagian tugasnya.", score: 1 },
                { text: "Selalu menunjuk siswa yang paling pintar di setiap kelompok untuk maju ke depan kelas agar presentasi berjalan cepat dan jawaban selalu benar.", score: 0 },
                { text: "Memarahi siswa yang mengobrol di akhir jam pelajaran dan memberikan nilai nol kepada seluruh anggota kelompok tanpa memeriksa lembar kerjanya.", score: 0 },
                { text: "Menghentikan metode diskusi kelompok selamanya dan menggantinya dengan latihan soal individu dengan tempat duduk berjarak dua meter.", score: 0 },
                { text: "Meminta ketua kelompok melaporkan nama-nama anggota yang malas bekerja agar guru dapat memberikan hukuman menulis ulang materi.", score: 0 }
            ]),
            exp: "<em>Group alerting</em> (menciptakan antisipasi bahwa siapa pun bisa dipanggil kapan saja) dan <em>accountability</em> (memastikan setiap individu memiliki tanggung jawab kinerja yang terpantau) mencegah fenomena <em>social loafing</em> dalam kerja kelompok.",
            cat: "Pedagogik SMK - Pengelolaan Kelas (Kounin & Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS DISIPLIN POSITIF - MENGATASI PERILAKU MENCARI PERHATIAN (DESAIN KOMUNIKASI VISUAL):</strong><br>Rian, siswa kelas X DKV, sering melontarkan celetukan jenaka yang memancing tawa sekelas setiap kali guru sedang menjelaskan prinsip tipografi, sehingga mengganggu konsentrasi teman-temannya. Menurut Rudolf Dreikurs (salah satu pelopor Disiplin Positif), tujuan keliru di balik perilaku Rian adalah pencarian perhatian berlebih (<em>undue attention</em>). Tindakan paling konstruktif yang dapat dilakukan guru adalah...",
            ans: "Mengalihkan kebutuhan perhatian Rian ke kontribusi positif dengan memberinya peran bermakna (misalnya menjadi moderator sesi kritik karya atau pemimpin <em>ice breaking</em> kreatif terstruktur) sambil memberikan perhatian tulus ketika ia berperilaku kooperatif.",
            opts: cleanAndValidateOptions([
                { text: "Mengalihkan kebutuhan perhatian Rian ke kontribusi positif dengan memberinya peran bermakna (misalnya menjadi moderator sesi kritik karya atau pemimpin <em>ice breaking</em> kreatif terstruktur) sambil memberikan perhatian tulus ketika ia berperilaku kooperatif.", score: 1 },
                { text: "Menyuruh Rian berdiri di depan papan tulis sambil memegang telinga selama sisa jam pelajaran agar seluruh kelas menertawakannya balik.", score: 0 },
                { text: "Terus-menerus meneriakkan nama Rian setiap dua menit sekali untuk memperingatkannya agar diam dan tidak melucu di dalam kelas.", score: 0 },
                { text: "Mengeluarkan Rian dari ruang kelas setiap kali ia melontarkan celetukan dan memintanya menunggu di ruang bimbingan konseling.", score: 0 },
                { text: "Mengabaikan sama sekali keberadaan Rian sepanjang semester termasuk ketika ia mengajukan pertanyaan serius mengenai tugas desain.", score: 0 }
            ]),
            exp: "Dalam Disiplin Positif, perilaku <em>undue attention</em> diatasi dengan tidak memberi imbalan perhatian pada perilaku mengganggu, melainkan menyalurkan kebutuhan rasa memiliki dan keberartian siswa melalui peran kontributif yang positif.",
            cat: "Pedagogik SMK - Pengelolaan Kelas (Kounin & Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENGELOLAAN KELAS KOUNIN - ANTICIPATORY TRANSITION MANAGEMENT (TEKNIK ELEKTRONIKA):</strong><br>Setiap kali terjadi perpindahan aktivitas dari sesi penjelasan teori di ruang kelas menuju praktik penyolderan di meja bengkel elektronika, kelas X TEI selalu mengalami kekacauan selama \\( 15 \\) menit akibat siswa berebut mengambil stasiun solder, timah, dan komponen. Untuk memperbaiki transisi antar-aktivitas sesuai prinsip manajemen kelas Kounin, langkah guru yang paling efektif adalah...",
            ans: "Menetapkan prosedur transisi terstruktur sebelum siswa beranjak dari kursi: membagi nomor stasiun kerja, menyiapkan kit komponen per nomor meja sebelumnya, serta memberikan aba-aba perpindahan bertahap per baris dengan target waktu \\( 3 \\) menit.",
            opts: cleanAndValidateOptions([
                { text: "Menetapkan prosedur transisi terstruktur sebelum siswa beranjak dari kursi: membagi nomor stasiun kerja, menyiapkan kit komponen per nomor meja sebelumnya, serta memberikan aba-aba perpindahan bertahap per baris dengan target waktu \\( 3 \\) menit.", score: 1 },
                { text: "Langsung mempersilakan seluruh \\( 36 \\) siswa berlari menuju lemari alat secara bersamaan begitu penjelasan teori selesai agar melatih ketangkasan.", score: 0 },
                { text: "Memotong waktu praktik penyolderan sebanyak \\( 20 \\) menit setiap pertemuan sebagai hukuman atas lambatnya siswa berpindah ke meja kerja.", score: 0 },
                { text: "Menunda pemberian instruksi tugas praktik sampai seluruh siswa berkumpul berdesakan di depan meja guru di tengah bengkel.", score: 0 },
                { text: "Menggunakan peluit olahraga dengan tiupan keras berulang kali setiap kali siswa terlihat berkerumun di depan lemari penyimpanan komponen.", score: 0 }
            ]),
            exp: "Kounin mengidentifikasi bahwa sebagian besar gangguan perilaku terjadi pada masa transisi. Instruksi pra-transisi yang jelas, penyiapan logistik, dan perpindahan bertahap menjaga kelancaran (<em>smoothness</em>) pembelajaran.",
            cat: "Pedagogik SMK - Pengelolaan Kelas (Kounin & Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS DISIPLIN POSITIF - MENGHINDARI PERANG KEKUASAAN / POWER STRUGGLE (TEKNIK PENGELASAN):</strong><br>Saat diingatkan untuk merapikan kabel mesin las yang melintang di jalur evakuasi bengkel, seorang siswa kelas XI menjawab dengan nada ketus, <em>\"Sebentar lagi juga mau dipakai lagi, Pak! Kenapa Bapak selalu mempermasalahkan hal sepele seperti ini?\"</em> Guru menyadari bahwa berdebat keras di depan kelas hanya akan memicu perang kekuasaan (<em>power struggle</em>). Respons berwibawa berbasis Disiplin Positif yang paling tepat adalah...",
            ans: "Menjaga nada suara tetap tenang dan rendah, tidak terpancing perdebatan emosional, memvalidasi niat kerjanya lalu menegaskan batas keamanan secara singkat (<em>\"Saya tahu kamu ingin cepat melanjutkan pengelasan, namun jalur evakuasi harus bebas hambatan demi keselamatan bersama. Silakan gulung kabelnya sekarang, setelah itu kita cek hasil sambunganmu.\"</em>).",
            opts: cleanAndValidateOptions([
                { text: "Menjaga nada suara tetap tenang dan rendah, tidak terpancing perdebatan emosional, memvalidasi niat kerjanya lalu menegaskan batas keamanan secara singkat (<em>\"Saya tahu kamu ingin cepat melanjutkan pengelasan, namun jalur evakuasi harus bebas hambatan demi keselamatan bersama. Silakan gulung kabelnya sekarang, setelah itu kita cek hasil sambunganmu.\"</em>).", score: 1 },
                { text: "Membentak siswa tersebut dengan suara lebih keras agar ia menyadari siapa yang berkuasa di bengkel dan segera menundukkan kepala.", score: 0 },
                { text: "Mencabut paksa steker mesin las siswa tersebut saat itu juga dan mengusirnya keluar dari area bengkel di hadapan teman-temannya.", score: 0 },
                { text: "Berdebat panjang lebar selama sepuluh menit di tengah bengkel untuk membuktikan bahwa argumen siswa tersebut salah secara hukum K3.", score: 0 },
                { text: "Membiarkan kabel las tetap melintang di jalur evakuasi agar tidak terjadi konflik terbuka dengan siswa yang bersikap menantang.", score: 0 }
            ]),
            exp: "Dalam Disiplin Positif (<em>kind and firm at the same time</em>), guru menghindari <em>power struggle</em> dengan tetap bersikap tenang, menghormati siswa, namun teguh menegakkan standar keselamatan kerja tanpa kompromi.",
            cat: "Pedagogik SMK - Pengelolaan Kelas (Kounin & Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENGELOLAAN KELAS KOUNIN - MENCEGAH SATIATION / KEJENUHAN LATIHAN (MANAJEMEN PERKANTORAN):</strong><br>Dalam pembelajaran mengetik cepat sepuluh jari (<em>keyboarding</em>) di kelas X MPLB, guru meminta siswa mengetik paragraf yang sama berulang-ulang selama \\( 90 \\) menit penuh tanpa jeda maupun variasi tantangan. Memasuki menit ke-50, banyak siswa mulai mengeluh pegal, kehilangan konsentrasi, dan melakukan kesalahan ketik lebih banyak daripada di awal pelajaran. Fenomena ini dalam teori Kounin disebut...",
            ans: "<em>Satiation</em> (kejenuhan intelektual dan fisik akibat pengulangan aktivitas monoton yang berlebihan), yang seharusnya diatasi dengan memberikan variasi tantangan bertingkat, target kecepatan progresif, dan jeda peregangan ergonomis.",
            opts: cleanAndValidateOptions([
                { text: "<em>Satiation</em> (kejenuhan intelektual dan fisik akibat pengulangan aktivitas monoton yang berlebihan), yang seharusnya diatasi dengan memberikan variasi tantangan bertingkat, target kecepatan progresif, dan jeda peregangan ergonomis.", score: 1 },
                { text: "<em>Withitness</em>, karena siswa menjadi terlalu sadar akan kesalahan pengetikan huruf yang mereka lakukan sendiri di layar monitor.", score: 0 },
                { text: "<em>Ripple effect</em>, karena rasa lelah satu siswa menular secara psikologis kepada seluruh teman di laboratorium komputer.", score: 0 },
                { text: "<em>Overlapping</em>, karena siswa diminta memproses teks bacaan sekaligus menggerakkan kesepuluh jari secara bersamaan.", score: 0 },
                { text: "<em>Group alerting</em>, karena guru terus mengumumkan skor kecepatan ketik siswa setiap lima menit sekali melalui pengeras suara.", score: 0 }
            ]),
            exp: "Kounin menjelaskan bahwa <em>satiation</em> (kejenuhan) menurunkan motivasi dan memicu perilaku menyimpang. Guru mencegahnya dengan menghadirkan variasi bermakna (<em>variety and challenge</em>) dan penataan tempo kerja yang sehat.",
            cat: "Pedagogik SMK - Pengelolaan Kelas (Kounin & Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS DISIPLIN POSITIF - PEMULIHAN HUBUNGAN PASCA KONFLIK (AGRIBISNIS TERNAK):</strong><br>Kemarin sore terjadi insiden ketegangan antara Pak Rudi dan seorang siswa kelas XI Agribisnis Ternak Unggas yang terlambat memberi pakan broiler sehingga ayam mengalami stres panas. Pak Rudi sempat menegur dengan nada tinggi karena panik melihat kondisi kandang. Keesokan paginya, siswa tersebut tampak murung dan menjauh saat berpapasan dengan Pak Rudi. Langkah guru yang mencerminkan keteladanan karakter dan Disiplin Positif adalah...",
            ans: "Mengajak siswa berbicara empat mata secara hangat, mengakui dengan rendah hati bahwa nada bicara guru kemarin terlalu tinggi karena khawatir terhadap kondisi ternak, serta mendiskusikan langkah pencegahan keterlambatan jadwal pakan ke depan.",
            opts: cleanAndValidateOptions([
                { text: "Mengajak siswa berbicara empat mata secara hangat, mengakui dengan rendah hati bahwa nada bicara guru kemarin terlalu tinggi karena khawatir terhadap kondisi ternak, serta mendiskusikan langkah pencegahan keterlambatan jadwal pakan ke depan.", score: 1 },
                { text: "Berpura-pura tidak terjadi apa-apa dan terus bersikap dingin kepada siswa tersebut agar ia menyadari kesalahan fatal yang telah diperbuatnya.", score: 0 },
                { text: "Mengulangi kembali teguran keras kemarin di depan apel pagi jurusan agar siswa tersebut tidak merasa dibela setelah melakukan kelalaian.", score: 0 },
                { text: "Meminta siswa tersebut meminta maaf terlebih dahulu secara tertulis di atas kertas bermeterai sebelum guru mau menyapanya kembali.", score: 0 },
                { text: "Memindahkan jadwal piket kandang siswa tersebut ke tugas pembersihan gudang selama satu semester penuh tanpa dialog.", score: 0 }
            ]),
            exp: "Permintaan maaf tulus guru atas cara penyampaian yang emosional (tanpa membenarkan kelalaian tugas siswa) memodelkan kecerdasan emosional, kerendahan hati, dan pemulihan relasi kepercayaan (<em>connection before correction</em>).",
            cat: "Pedagogik SMK - Pengelolaan Kelas (Kounin & Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS ASESMEN VOKASI - PERANCANGAN RUBRIK ANALITIK VS HOLISTIK (TATA BOGA / KULINER):</strong><br>Dalam Uji Kompetensi Keahlian (UKK) pembuatan hidangan utama (<em>main course</em>) kontinental di kelas XII Kuliner, guru dan penguji eksternal perlu menilai proses persiapan sanitasi, teknik pemotongan (<em>cutting techniques</em>), tingkat kematangan daging, suhu penyajian, serta estetika penataan piring (<em>plating</em>) agar siswa memperoleh umpan balik diagnostik yang rinci mengenai aspek mana yang sudah kompeten dan mana yang belum. Jenis instrumen penilaian yang paling tepat digunakan adalah...",
            ans: "<strong>Rubrik Analitik</strong> yang merinci setiap dimensi kriteria unjuk kerja (sanitasi, teknik potong, kematangan, suhu, <em>plating</em>) beserta deskriptor level capaian yang terukur dan objektif untuk masing-masing kriteria.",
            opts: cleanAndValidateOptions([
                { text: "<strong>Rubrik Analitik</strong> yang merinci setiap dimensi kriteria unjuk kerja (sanitasi, teknik potong, kematangan, suhu, <em>plating</em>) beserta deskriptor level capaian yang terukur dan objektif untuk masing-masing kriteria.", score: 1 },
                { text: "<strong>Rubrik Holistik</strong> dengan satu skor tunggal \\( 1\\text{--}100 \\) berdasarkan kesan umum penguji saat mencicipi hidangan akhir di meja saji.", score: 0 },
                { text: "<strong>Tes Tertulis Pilihan Ganda</strong> berisi \\( 50 \\) butir soal mengenai sejarah kuliner Eropa dan suhu penyimpanan bahan makanan di lemari pendingin.", score: 0 },
                { text: "<strong>Skala Likert Persepsi Diri</strong> di mana siswa menilai sendiri tingkat kelezatan masakannya dari skala sangat tidak enak hingga sangat enak.", score: 0 },
                { text: "<strong>Daftar Cek Biner Sederhana</strong> yang hanya memuat dua kolom penilaian yaitu 'Selesai Tepat Waktu' dan 'Terlambat Mengumpulkan'.", score: 0 }
            ]),
            exp: "Rubrik analitik memecah performa kompleks menjadi dimensi-dimensi terpisah dengan deskriptor spesifik, sehingga menghasilkan penilaian yang objektif, reliabel antar-penguji (<em>inter-rater reliability</em>), serta memberikan umpan balik diagnostik yang jelas.",
            cat: "Pedagogik SMK - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS ASESMEN OTENTIK & PORTOFOLIO DIGITAL (REKAYASA PERANGKAT LUNAK):</strong><br>Pak Dimas ingin menilai perkembangan kompetensi pemrograman aplikasi bergerak (<em>mobile apps</em>) siswa kelas XI RPL selama satu semester secara komprehensif, tidak hanya melihat aplikasi akhir yang dikumpulkan pada pekan ujian, tetapi juga evolusi arsitektur kode, kemampuan memperbaiki <em>bug</em>, dokumentasi teknis, serta refleksi pembelajaran siswa. Bentuk asesmen otentik yang paling sesuai adalah...",
            ans: "<strong>Asesmen Portofolio Berbasis Proses dan Produk</strong> (<em>developmental & showcase portfolio</em>) melalui repositori kode terstruktur yang memuat artefak draf awal, log perbaikan galat, dokumentasi API, serta jurnal refleksi tiap iterasi proyek.",
            opts: cleanAndValidateOptions([
                { text: "<strong>Asesmen Portofolio Berbasis Proses dan Produk</strong> (<em>developmental & showcase portfolio</em>) melalui repositori kode terstruktur yang memuat artefak draf awal, log perbaikan galat, dokumentasi API, serta jurnal refleksi tiap iterasi proyek.", score: 1 },
                { text: "<strong>Ujian Sumatif Tertulis</strong> di mana siswa menuliskan baris-baris kode bahasa pemrograman Kotlin di atas kertas folio bergaris tanpa komputer.", score: 0 },
                { text: "<strong>Penilaian Produk Akhir Tunggal</strong> di mana guru hanya menginstal berkas <code>.apk</code> akhir pada hari terakhir semester tanpa memeriksa proses pembuatannya.", score: 0 },
                { text: "<strong>Kuis Daring Harian</strong> berisi soal menjodohkan nama-nama komponen antarmuka pengguna dengan fungsinya dalam pengembangan aplikasi.", score: 0 },
                { text: "<strong>Penilaian Antar-Teman Tanpa Rubrik</strong> di mana setiap siswa diminta memberikan skor \\( 1\\text{--}10 \\) terhadap tampilan aplikasi milik teman sebangkunya.", score: 0 }
            ]),
            exp: "Asesmen portofolio menangkap jejak pertumbuhan kompetensi secara longitudinal, memungkinkan evaluasi terhadap proses pemecahan masalah, orisinalitas karya, dan metakognisi siswa.",
            cat: "Pedagogik SMK - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS ASESMEN DIAGNOSTIK AWAL / NON-KOGNITIF & KOGNITIF (TEKNIK KETENAGALISTRIKAN):</strong><br>Pada awal semester di kelas XI Teknik Instalasi Tenaga Listrik (TITL), Bu Maya akan memulai topik perancangan instalasi motor listrik \\( 3 \\) fasa dengan kendali kontaktor magnetik. Ia menyadari bahwa beberapa siswa masih belum menguasai pembacaan diagram kontrol dasar \\( 1 \\) fasa dan penggunaan multimeter untuk uji kontinuitas. Tindakan asesmen yang paling tepat dilakukan Bu Maya pada pertemuan pertama adalah...",
            ans: "Melaksanakan <strong>Asesmen Diagnostik Kognitif dan Keterampilan Prasyarat</strong> melalui tes singkat pembacaan simbol komponen serta uji praktik cepat penggunaan multimeter, kemudian menggunakan hasilnya untuk mengelompokkan perancah (<em>scaffolding</em>) belajar.",
            opts: cleanAndValidateOptions([
                { text: "Melaksanakan <strong>Asesmen Diagnostik Kognitif dan Keterampilan Prasyarat</strong> melalui tes singkat pembacaan simbol komponen serta uji praktik cepat penggunaan multimeter, kemudian menggunakan hasilnya untuk mengelompokkan perancah (<em>scaffolding</em>) belajar.", score: 1 },
                { text: "Langsung membagikan panel rangkaian motor \\( 3 \\) fasa bertegangan \\( 380\\text{ V} \\) dan menilai kemampuan siswa berdasarkan siapa yang paling cepat menyalakan motor.", score: 0 },
                { text: "Memasukkan skor tes prasyarat hari pertama tersebut ke dalam nilai rapor akhir semester agar siswa merasa terpacu untuk belajar lebih giat.", score: 0 },
                { text: "Mengulang seluruh materi kelas X selama dua bulan pertama tanpa melakukan pemetaan siapa saja siswa yang sebenarnya sudah menguasai materi.", score: 0 },
                { text: "Mengelompokkan seluruh siswa yang nilai prasyaratnya rendah ke satu sudut bengkel khusus dan memberi label kelompok 'tidak siap praktik'.", score: 0 }
            ]),
            exp: "Asesmen diagnostik awal (<em>assessment for learning</em>) bertujuan memetakan kesiapan belajar (<em>readiness</em>) siswa terhadap kompetensi prasyarat tanpa diberi skor sumatif yang menghukum, sebagai dasar diferensiasi pembelajaran.",
            cat: "Pedagogik SMK - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS KRITERIA KETERCAPAIAN TUJUAN PEMBELAJARAN / KKTP (KURIKULUM MERDEKA SMK):</strong><br>Dalam Kurikulum Merdeka di SMK, Pak Reza menyusun Kriteria Ketercapaian Tujuan Pembelajaran (KKTP) untuk elemen perakitan jaringan fiber optik (<em>fusion splicing</em>). Ia menetapkan \\( 4 \\) kriteria: (1) pengupasan selubung kabel tanpa menggores inti serat; (2) pemotongan ujung serat dengan sudut \\( \\le 0,5^\\circ \\); (3) penyambungan dengan nilai redaman estimasi \\( \\le 0,05\\text{ dB} \\); dan (4) pemasangan pelindung sambungan (<em>protection sleeve</em>) secara presisi. Seorang siswa mendapatkan nilai kuantitatif rata-rata \\( 80 \\) karena tiga kriteria sangat sempurna, namun gagal total pada kriteria ke-3 (redaman \\( 0,45\\text{ dB} \\)). Keputusan evaluasi berbasis KKTP vokasi yang paling tepat adalah...",
            ans: "Menyatakan siswa tersebut <strong>belum mencapai ketuntasan</strong> pada tujuan pembelajaran perakitan fiber optik karena dalam kompetensi vokasi seluruh kriteria kritis mutu dan fungsi harus terpenuhi (prinsip <em>mastery/competent</em>), sehingga siswa diberikan intervensi bimbingan dan uji ulang pada aspek penyambungan.",
            opts: cleanAndValidateOptions([
                { text: "Menyatakan siswa tersebut <strong>belum mencapai ketuntasan</strong> pada tujuan pembelajaran perakitan fiber optik karena dalam kompetensi vokasi seluruh kriteria kritis mutu dan fungsi harus terpenuhi (prinsip <em>mastery/competent</em>), sehingga siswa diberikan intervensi bimbingan dan uji ulang pada aspek penyambungan.", score: 1 },
                { text: "Langsung meluluskan siswa tersebut karena skor rata-rata angkanya sudah melampaui batas angka \\( 75 \\) yang tercantum pada sistem pengolahan nilai.", score: 0 },
                { text: "Mengulang seluruh rangkaian ujian dari tahap pengupasan kabel hingga pemasangan selongsong pelindung meskipun tiga tahap lainnya sudah sempurna.", score: 0 },
                { text: "Menurunkan standar batas redaman sambungan menjadi \\( 0,50\\text{ dB} \\) khusus untuk siswa tersebut sebagai bentuk kebijakan toleransi pendidik.", score: 0 },
                { text: "Memberikan tugas tambahan berupa merangkum bab gelombang elektromagnetik untuk menggantikan kekurangan skor pada kriteria penyambungan.", score: 0 }
            ]),
            exp: "Dalam pendidikan kejuruan berbasis kompetensi (<em>Competency-Based Assessment</em>), rata-rata angka tidak boleh menutupi kegagalan pada kriteria kritis (<em>critical point</em>). Siswa dinyatakan kompeten hanya jika semua indikator kunci terpenuhi, dan remidi difokuskan secara spesifik pada bagian yang belum tuntas.",
            cat: "Pedagogik SMK - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS ASESMEN FORMATIF - ASSESSMENT AS LEARNING (DESAIN PEMODELAN BANGUNAN):</strong><br>Bu Nisa ingin membiasakan siswa kelas XI DPIB mampu mengevaluasi kualitas gambar kerja denah rumah tinggal mereka sendiri sebelum diserahkan kepada guru pembimbing, sehingga mereka tidak bergantung sepenuhnya pada koreksi guru. Instrumen asesmen yang paling tepat diterapkan untuk mengembangkan keterampilan metakognitif (<em>Assessment as Learning</em>) tersebut adalah...",
            ans: "<strong>Daftar Cek Evaluasi Diri dan Sejawat (<em>Self & Peer-Assessment Checklist</em>)</strong> berbasis standar penggambaran arsitektur (kelengkapan notasi elevasi, garis potongan, skala dimensi, dan simbol bukaan) yang wajib diisi dan ditandatangani siswa sebelum konsultasi karya.",
            opts: cleanAndValidateOptions([
                { text: "<strong>Daftar Cek Evaluasi Diri dan Sejawat (<em>Self & Peer-Assessment Checklist</em>)</strong> berbasis standar penggambaran arsitektur (kelengkapan notasi elevasi, garis potongan, skala dimensi, dan simbol bukaan) yang wajib diisi dan ditandatangani siswa sebelum konsultasi karya.", score: 1 },
                { text: "<strong>Ujian Tengah Semester Tertulis</strong> yang menguji hafalan nama-nama perintah pintasan (<em>shortcut</em>) pada perangkat lunak AutoCAD.", score: 0 },
                { text: "<strong>Penilaian Sumatif Akhir</strong> di mana guru langsung mencoret bagian gambar yang salah dengan tinta merah tanpa diskusi bersama siswa.", score: 0 },
                { text: "<strong>Angket Kepuasan Siswa</strong> mengenai kenyamanan fasilitas studio gambar dan pencahayaan meja kerja di ruang praktik DPIB.", score: 0 },
                { text: "<strong>Kuis Cepat Lisan</strong> di akhir pelajaran untuk menanyakan berapa jumlah luas bangunan yang tercantum pada gambar kerja masing-masing.", score: 0 }
            ]),
            exp: "<em>Assessment as Learning</em> melibatkan siswa secara aktif sebagai penilai bagi proses belajarnya sendiri melalui instrumen refleksi dan daftar cek kriteria yang transparan, sehingga menumbuhkan kemandirian dan kendali mutu diri.",
            cat: "Pedagogik SMK - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS KESELARASAN ASESMEN DENGAN TAKSONOMI SOLO / BLOOM (AGRIBISNIS TANAMAN):</strong><br>Tujuan pembelajaran pada elemen Pengendalian Organisme Pengganggu Tanaman (OPT) di kelas XI ATPH berbunyi: <em>'Peserta didik mampu merancang strategi pengendalian hama terpadu (PHT) yang ramah lingkungan berdasarkan analisis tingkat kerusakan ekonomi tanaman cabai.'</em> Namun, pada soal evaluasi akhir, guru membuat butir soal: <em>'Sebutkan 4 jenis pestisida kimia sintetis beserta merek dagangnya yang digunakan untuk membasmi hama trips pada cabai!'</em> Kelemahan fatal instrumen asesmen tersebut adalah...",
            ans: "Ketidakselarasan konstruktif (<em>constructive alignment</em>) antara tuntutan level kognitif tujuan pembelajaran (C6/<em>Extended Abstract</em>: merancang strategi PHT ramah lingkungan) dengan butir asesmen yang hanya mengukur hafalan faktual (C1/<em>Unistructural</em>) dan bertentangan dengan konteks ramah lingkungan.",
            opts: cleanAndValidateOptions([
                { text: "Ketidakselarasan konstruktif (<em>constructive alignment</em>) antara tuntutan level kognitif tujuan pembelajaran (C6/<em>Extended Abstract</em>: merancang strategi PHT ramah lingkungan) dengan butir asesmen yang hanya mengukur hafalan faktual (C1/<em>Unistructural</em>) dan bertentangan dengan konteks ramah lingkungan.", score: 1 },
                { text: "Jumlah contoh pestisida yang diminta terlalu sedikit sehingga siswa yang rajin menghafal katalog toko pertanian tidak dapat menunjukkan keunggulannya.", score: 0 },
                { text: "Penggunaan bentuk soal uraian terbuka yang seharusnya diganti menjadi soal menjodohkan agar proses koreksi guru menjadi lebih cepat.", score: 0 },
                { text: "Tidak dicantumkannya rumus dosis penyemprotan pestisida dalam satuan mililiter per liter air pada bagian pokok soal evaluasi.", score: 0 },
                { text: "Terlalu spesifiknya komoditas tanaman cabai yang digunakan sebagai konteks soal sehingga tidak mewakili seluruh tanaman hortikultura.", score: 0 }
            ]),
            exp: "Prinsip <em>Constructive Alignment</em> (John Biggs) mensyaratkan bahwa instrumen asesmen harus mengukur secara langsung kata kerja operasional dan kompleksitas kognitif yang ditetapkan dalam tujuan pembelajaran.",
            cat: "Pedagogik SMK - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS ASESMEN PROYEK TEACHING FACTORY & PENILAIAN 360 DERAJAT (BISNIS DIGITAL):</strong><br>Dalam program <em>Teaching Factory</em> pengelolaan layanan pemasaran digital bagi UMKM mitra di kelas XII Bisnis Digital, siswa bekerja dalam agensi simulasi yang terdiri dari manajer akun, pembuat konten, dan analis iklan. Untuk mendapatkan gambaran kinerja yang adil, menyeluruh, dan mencerminkan standar dunia kerja, desain sistem evaluasi yang paling komprehensif adalah...",
            ans: "Menerapkan <strong>Asesmen Multi-Sumber (360 Derajat)</strong> yang memadukan penilaian portofolio kampanye oleh guru, umpan balik kepuasan klien UMKM mitra, penilaian sejawat antaranggota tim agensi, serta refleksi kontribusi diri berbasis bukti kinerja.",
            opts: cleanAndValidateOptions([
                { text: "Menerapkan <strong>Asesmen Multi-Sumber (360 Derajat)</strong> yang memadukan penilaian portofolio kampanye oleh guru, umpan balik kepuasan klien UMKM mitra, penilaian sejawat antaranggota tim agensi, serta refleksi kontribusi diri berbasis bukti kinerja.", score: 1 },
                { text: "Memberikan satu nilai kelompok yang sama rata kepada seluruh anggota tim semata-mata berdasarkan jumlah pengikut baru akun media sosial klien.", score: 0 },
                { text: "Mengadakan ujian pilihan ganda berbasis kertas mengenai istilah-istilah pemasaran digital pada akhir semester sebagai penentu tunggal nilai akhir.", score: 0 },
                { text: "Meminta pemilik UMKM mitra memberikan skor angka \\( 1\\text{--}100 \\) secara subjektif tanpa disertai rubrik kriteria layanan yang jelas dari sekolah.", score: 0 },
                { text: "Menilai siswa hanya berdasarkan ketepatan waktu kehadiran mereka di ruang laboratorium pemasaran setiap pagi selama proyek berlangsung.", score: 0 }
            ]),
            exp: "Asesmen multi-sumber (360 derajat) dalam pembelajaran berbasis industri/TeFa meningkatkan validitas ekologis dan keadilan penilaian dengan menangkap dimensi teknis, layanan pelanggan, dan kolaborasi tim.",
            cat: "Pedagogik SMK - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENELITIAN TINDAKAN KELAS / PTK - IDENTIFIKASI MASALAH & RENCANA SIKLUS (TEKNIK OTOTRONIK):</strong><br>Pak Taufik mengamati bahwa \\( 68\\% \\) siswa kelas XI Teknik Ototronik mengalami kesulitan mendiagnosis kerusakan sensor sistem injeksi elektronik menggunakan osiloskop otomotif karena pembelajaran sebelumnya hanya berfokus pada ceramah membaca gambar gelombang statis di papan tulis. Ia berencana melakukan Penelitian Tindakan Kelas (PTK). Rumusan judul dan tindakan intervensi siklus I yang paling tepat sesuai kaidah metodologi PTK adalah...",
            ans: "<em>'Penerapan Pembelajaran Berbasis Masalah (PBL) Berbantuan Simulator Sinyal Sensor Interaktif untuk Meningkatkan Keterampilan Diagnostik Osiloskop Siswa Kelas XI Teknik Ototronik'</em>, dengan merancang dua siklus yang masing-masing meliputi tahap perencanaan, pelaksanaan tindakan, observasi terstruktur, dan refleksi.",
            opts: cleanAndValidateOptions([
                { text: "<em>'Penerapan Pembelajaran Berbasis Masalah (PBL) Berbantuan Simulator Sinyal Sensor Interaktif untuk Meningkatkan Keterampilan Diagnostik Osiloskop Siswa Kelas XI Teknik Ototronik'</em>, dengan merancang dua siklus yang masing-masing meliputi tahap perencanaan, pelaksanaan tindakan, observasi terstruktur, dan refleksi.", score: 1 },
                { text: "<em>'Pengaruh Penggunaan Osiloskop Digital terhadap Nilai Ujian Akhir Semester Siswa SMK di Seluruh Kabupaten'</em>, dengan membandingkan kelas eksperimen dan kelas kontrol secara acak.", score: 0 },
                { text: "<em>'Hubungan Antara Tingkat Kecerdasan Logis-Matematis dengan Kemampuan Membaca Gelombang Sensor pada Siswa Kelas XI'</em>, dengan menyebarkan angket korelasional satu kali pengambilan data.", score: 0 },
                { text: "<em>'Survei Tingkat Kepuasan Siswa terhadap Fasilitas Bengkel Otomotif dan Kelengkapan Alat Ukur Elektronik di SMK Negeri 1'</em>, dengan metode wawancara mendalam kepada kepala bengkel.", score: 0 },
                { text: "<em>'Upaya Meningkatkan Nilai Kognitif Siswa Melalui Pemberian Tugas Merangkum Buku Manual Servis Setiap Pekan'</em>, tanpa memerlukan tahapan refleksi antarsiklus.", score: 0 }
            ]),
            exp: "PTK (model Kemmis & McTaggart) bertujuan memperbaiki praktik pembelajaran di kelas guru sendiri melalui tindakan reflektif bersiklus (<em>Plan - Act - Observe - Reflect</em>), bukan penelitian eksperimen murni pembanding antarsekolah ataupun survei korelasional.",
            cat: "Pedagogik SMK - Refleksi Profesi & PTK"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PTK - TAHAP REFLEKSI & PERBAIKAN SIKLUS II (FARMASI KLINIS):</strong><br>Perhatikan diagram spiral Penelitian Tindakan Kelas (PTK) yang sedang dijalankan Bu Dewi pada kelas XI Farmasi:<div style='margin: 12px 0; text-align: center;'><svg width='320' height='115' viewBox='0 0 320 115' xmlns='http://www.w3.org/2000/svg'><rect x='15' y='20' width='125' height='75' rx='8' fill='#EFF6FF' stroke='#2563EB' stroke-width='1.5'/><text x='77' y='38' fill='#1E40AF' font-size='9' font-weight='bold' text-anchor='middle'>SIKLUS I (Tuntas 62%)</text><text x='77' y='54' fill='#334155' font-size='8' text-anchor='middle'>Role-Play Skrining Resep</text><text x='77' y='67' fill='#B91C1C' font-size='7.5' text-anchor='middle'>Kendala: Waktu habis saat</text><text x='77' y='78' fill='#B91C1C' font-size='7.5' text-anchor='middle'>cek dosis pediatrik</text><path d='M 145 57 L 175 57' stroke='#059669' stroke-width='2.5'/><polygon points='175,52 183,57 175,62' fill='#059669'/><rect x='185' y='20' width='120' height='75' rx='8' fill='#ECFDF5' stroke='#059669' stroke-width='1.5'/><text x='245' y='38' fill='#065F46' font-size='9' font-weight='bold' text-anchor='middle'>PERENCANAAN SIKLUS II</text><text x='245' y='55' fill='#334155' font-size='8' text-anchor='middle'>Target Tuntas ≥ 85%</text><text x='245' y='68' fill='#047857' font-size='7.5' font-weight='bold' text-anchor='middle'>Revisi Tindakan Berbasis</text><text x='245' y='79' fill='#047857' font-size='7.5' font-weight='bold' text-anchor='middle'>Temuan Refleksi Siklus I</text></svg></div>Berdasarkan hasil refleksi Siklus I di mana ketuntasan baru mencapai \\( 62\\% \\) (target \\( \\ge 85\\% \\)) akibat siswa lambat menghitung dosis anak (pediatrik) saat simulasi peran, modifikasi tindakan pada perencanaan Siklus II yang paling tepat adalah...",
            ans: "Menyisipkan kartu panduan cepat rumus perhitungan dosis pediatrik (<em>Young, Clark, Dilling</em>) sebagai perancah awal (<em>scaffolding</em>) dan alokasi \\( 10 \\) menit latihan kalkulasi pra-simulasi sebelum siswa melakukan <em>role-play</em> konseling pasien.",
            opts: cleanAndValidateOptions([
                { text: "Menyisipkan kartu panduan cepat rumus perhitungan dosis pediatrik (<em>Young, Clark, Dilling</em>) sebagai perancah awal (<em>scaffolding</em>) dan alokasi \\( 10 \\) menit latihan kalkulasi pra-simulasi sebelum siswa melakukan <em>role-play</em> konseling pasien.", score: 1 },
                { text: "Menghapus seluruh resep pasien anak (pediatrik) dari skenario ujian Siklus II agar persentase ketuntasan kelas langsung melonjak di atas \\( 85\\% \\).", score: 0 },
                { text: "Mengulang persis skenario dan langkah pembelajaran Siklus I tanpa perubahan apa pun karena siswa dianggap hanya butuh pengulangan.", score: 0 },
                { text: "Menghentikan penelitian tindakan kelas pada Siklus I dan menyimpulkan bahwa metode <em>role-play</em> tidak cocok diterapkan di SMK Farmasi.", score: 0 },
                { text: "Mengganti topik penelitian menjadi materi manajemen penyimpanan obat di gudang farmasi yang tidak melibatkan perhitungan dosis.", score: 0 }
            ]),
            exp: "Esensi PTK adalah perbaikan tindakan berbasis temuan refleksi empiris pada siklus sebelumnya. Karena hambatan teridentifikasi pada kecepatan kalkulasi dosis pediatrik, maka intervensi Siklus II harus menargetkan perancah spesifik pada aspek tersebut.",
            cat: "Pedagogik SMK - Refleksi Profesi & PTK"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS ANALISIS BUTIR SOAL - TINGKAT KESUKARAN & DAYA PEMBEDA (EVALUASI TEORI KEJURUAN):</strong><br>Pak Hendri melakukan analisis kuantitatif terhadap \\( 40 \\) butir soal pilihan ganda ujian akhir teori kejuruan Teknik Elektronika dengan jumlah peserta \\( N = 36 \\) siswa. Pada butir soal nomor 14, diperoleh indeks tingkat kesukaran \\( P = 0,88 \\) dan indeks daya pembeda \\( D = 0,04 \\), serta pengecoh (<em>distractor</em>) opsi D tidak dipilih oleh satu pun siswa (\\( 0\\% \\)). Interpretasi dan tindak lanjut profesional terhadap butir soal nomor 14 tersebut adalah...",
            ans: "Butir soal tergolong sangat mudah (\\( P > 0,70 \\)) dan memiliki daya pembeda sangat buruk (\\( D < 0,20 \\)) karena gagal membedakan siswa kelompok atas dan bawah, sehingga butir soal dan opsi pengecoh D harus direvisi total atau didrop dari bank soal.",
            opts: cleanAndValidateOptions([
                { text: "Butir soal tergolong sangat mudah (\\( P > 0,70 \\)) dan memiliki daya pembeda sangat buruk (\\( D < 0,20 \\)) karena gagal membedakan siswa kelompok atas dan bawah, sehingga butir soal dan opsi pengecoh D harus direvisi total atau didrop dari bank soal.", score: 1 },
                { text: "Butir soal tersebut memiliki kualitas sangat baik karena hampir seluruh siswa (\\( 88\\% \\)) berhasil menjawab dengan benar sehingga pembelajaran dinilai sukses.", score: 0 },
                { text: "Butir soal tergolong sangat sukar sehingga seluruh siswa harus diberikan tambahan skor bonus sebesar \\( 5 \\) poin pada nilai akhir.", score: 0 },
                { text: "Opsi pengecoh D harus dipertahankan karena keberadaannya terbukti tidak mengecoh siswa yang sudah memahami konsep elektronika.", score: 0 },
                { text: "Indeks daya pembeda \\( D = 0,04 \\) menunjukkan bahwa soal tersebut memiliki tingkat keajegan (reliabilitas) internal yang sangat tinggi.", score: 0 }
            ]),
            exp: "Dalam teori tes klasik: tingkat kesukaran \\( P = 0,88 \\) masuk kategori terlalu mudah (\\( 0,71\\text{--}1,00 \\)), daya pembeda \\( D = 0,04 \\) masuk kategori jelek (\\( < 0,20 \\)), dan pengecoh yang dipilih \\( 0\\% \\) peserta tidak berfungsi efektif sehingga wajib direvisi atau dibuang.",
            cat: "Pedagogik SMK - Analisis Butir Soal, Validitas & Reliabilitas"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS ANALISIS BUTIR SOAL - DAYA PEMBEDA NEGATIF (PEMASARAN / BISNIS DIGITAL):</strong><br>Pada analisis butir soal pilihan ganda mata pelajaran Strategi Pemasaran, butir soal nomor 22 menghasilkan proporsi jawaban benar pada kelompok siswa berkemampuan tinggi (<em>upper group</em>) sebesar \\( P_A = 0,25 \\), sedangkan pada kelompok siswa berkemampuan rendah (<em>lower group</em>) sebesar \\( P_B = 0,65 \\), sehingga diperoleh indeks daya pembeda \\( D = P_A - P_B = -0,40 \\). Langkah pertama yang harus segera diperiksa oleh guru adalah...",
            ans: "Memeriksa kemungkinan adanya <strong>kesalahan penentuan kunci jawaban</strong> pada sistem koreksi atau adanya ambiguitas redaksi soal yang menjebak siswa pandai berpikir terlalu mendalam ke arah opsi pengecoh.",
            opts: cleanAndValidateOptions([
                { text: "Memeriksa kemungkinan adanya <strong>kesalahan penentuan kunci jawaban</strong> pada sistem koreksi atau adanya ambiguitas redaksi soal yang menjebak siswa pandai berpikir terlalu mendalam ke arah opsi pengecoh.", score: 1 },
                { text: "Menyimpulkan bahwa siswa kelompok atas malas belajar materi pemasaran sehingga nilainya lebih rendah dibandingkan kelompok bawah.", score: 0 },
                { text: "Langsung memasukkan butir soal nomor 22 ke dalam bank soal unggulan karena mampu membalikkan peringkat siswa di kelas.", score: 0 },
                { text: "Mengubah rumus perhitungan daya pembeda menjadi \\( D = P_B - P_A \\) agar nilai indeksnya berubah menjadi positif \\( +0,40 \\).", score: 0 },
                { text: "Menghapus seluruh hasil ujian siswa kelompok atas dan meminta mereka mengikuti ujian ulang dengan paket soal yang sama.", score: 0 }
            ]),
            exp: "Daya pembeda bernilai negatif (\\( D < 0 \\)) berarti siswa kelompok bawah lebih banyak menjawab benar daripada kelompok atas. Hal ini hampir selalu mengindikasikan kesalahan kunci jawaban atau pokok soal yang ambigu/menyesatkan.",
            cat: "Pedagogik SMK - Analisis Butir Soal, Validitas & Reliabilitas"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS VALIDITAS ISI & VALIDITAS KONSTRUK ASESMEN VOKASI (TEKNIK KENDARAAN RINGAN):</strong><br>Sebelum melaksanakan Uji Kompetensi Keahlian (UKK) mandiri di bengkel sekolah, tim guru produktif TKR menyusun kisi-kisi soal praktik dan meminta dua orang asesor bersertifikat BNSP dari bengkel resmi mitra industri untuk menelaah kesesuaian antara indikator kompetensi pada SKKNI, skenario tugas diagnostik kendaraan, serta kriteria penilaian pada rubrik. Prosedur penjaminan mutu instrumen evaluasi yang sedang dilakukan tim guru tersebut bertujuan menguji...",
            ans: "<strong>Validitas Isi (<em>Content Validity</em>) dan Validitas Konstrak (<em>Construct Validity</em>)</strong> melalui penilaian ahli (<em>expert judgment</em>) untuk memastikan instrumen benar-benar mengukur kompetensi kerja otentik sesuai standar industri.",
            opts: cleanAndValidateOptions([
                { text: "<strong>Validitas Isi (<em>Content Validity</em>) dan Validitas Konstrak (<em>Construct Validity</em>)</strong> melalui penilaian ahli (<em>expert judgment</em>) untuk memastikan instrumen benar-benar mengukur kompetensi kerja otentik sesuai standar industri.", score: 1 },
                { text: "<strong>Reliabilitas Belah Dua (<em>Split-Half Reliability</em>)</strong> dengan membagi durasi ujian praktik menjadi dua sesi pagi dan siang hari.", score: 0 },
                { text: "<strong>Validitas Prediktif Empiris</strong> dengan menghitung koefisien korelasi antara nilai ujian praktik sekolah dan gaji pertama lulusan lima tahun mendatang.", score: 0 },
                { text: "<strong>Reliabilitas Tes Ulang (<em>Test-Retest Reliability</em>)</strong> dengan mengujikan soal praktik yang sama persis kepada siswa sebanyak tiga kali berturut-turut.", score: 0 },
                { text: "<strong>Tingkat Kesukaran Butir</strong> dengan memastikan bahwa minimal separuh peserta ujian gagal menyelesaikan perakitan komponen mesin.", score: 0 }
            ]),
            exp: "Penelaahan instrumen asesmen oleh pakar/praktisi industri berdasarkan kesesuaian dengan kisi-kisi dan standar kompetensi (SKKNI) merupakan metode baku untuk memvalidasi isi dan konstrak instrumen penilaian vokasi.",
            cat: "Pedagogik SMK - Analisis Butir Soal, Validitas & Reliabilitas"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS RELIABILITAS ANTAR-PENILAI / INTER-RATER RELIABILITY (DESAIN KOMUNIKASI VISUAL):</strong><br>Dalam penilaian pameran karya tugas akhir siswa kelas XII DKV, tiga orang guru penguji menilai \\( 30 \\) karya kampanye visual menggunakan lembar penilaian terbuka tanpa deskriptor skor yang terperinci. Hasilnya menunjukkan selisih skor yang sangat tajam antar-penguji untuk karya yang sama (misalnya karya A diberi skor \\( 92 \\) oleh Penguji 1, namun diberi skor \\( 64 \\) oleh Penguji 2). Masalah psikometrik yang terjadi dan solusi paling tepat untuk mengatasinya adalah...",
            ans: "Rendahnya <strong>Reliabilitas Antar-Penilai (<em>Inter-Rater Reliability</em>)</strong>; solusinya adalah menyusun rubrik analitik dengan deskriptor perilaku teramati pada setiap rentang skor serta melaksanakan sesi kalibrasi/moderasi penilaian (<em>rater calibration</em>) menggunakan sampel karya acuan sebelum menilai seluruh peserta.",
            opts: cleanAndValidateOptions([
                { text: "Rendahnya <strong>Reliabilitas Antar-Penilai (<em>Inter-Rater Reliability</em>)</strong>; solusinya adalah menyusun rubrik analitik dengan deskriptor perilaku teramati pada setiap rentang skor serta melaksanakan sesi kalibrasi/moderasi penilaian (<em>rater calibration</em>) menggunakan sampel karya acuan sebelum menilai seluruh peserta.", score: 1 },
                { text: "Rendahnya <strong>Validitas Muka (<em>Face Validity</em>)</strong>; solusinya adalah mengganti format pameran karya menjadi ujian tertulis pilihan ganda serentak di aula.", score: 0 },
                { text: "Tingginya <strong>Kesalahan Pengukuran Acak Siswa</strong>; solusinya adalah meminta seluruh siswa membuat ulang karya desain mereka dengan tema yang seragam.", score: 0 },
                { text: "Rendahnya <strong>Konsistensi Internal Alpha Cronbach</strong>; solusinya adalah menghapus penilaian dari Penguji 2 dan hanya memakai skor tertinggi dari Penguji 1.", score: 0 },
                { text: "Terjadinya <strong>Efek Halo Positif</strong>; solusinya adalah menugaskan hanya satu orang guru saja untuk menilai seluruh \\( 30 \\) karya tanpa penguji pendamping.", score: 0 }
            ]),
            exp: "Ketika beberapa penilai memberikan skor yang tidak konsisten pada objek yang sama, terjadi masalah <em>inter-rater reliability</em>. Kalibrasi penguji (<em>moderation</em>) menggunakan rubrik berdeskriptor jelas menyamakan persepsi standar penilaian.",
            cat: "Pedagogik SMK - Analisis Butir Soal, Validitas & Reliabilitas"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENAFSIRAN KOEFISIEN RELIABILITAS INSTRUMEN TES (TEKNIK KOMPUTER / INFORMATIKA):</strong><br>Bu Sari menyusun instrumen tes diagnostik pilihan ganda sebanyak \\( 30 \\) butir untuk mengukur penguasaan logika pemrograman dasar siswa kelas X PPLG. Setelah diujicobakan dan dihitung menggunakan rumus Kuder-Richardson 20 (\\( \\text{KR-20} \\)), diperoleh koefisien reliabilitas \\( r_{11} = 0,42 \\). Langkah tindak lanjut paling tepat sebelum tes tersebut digunakan untuk pengambilan keputusan pemetaan siswa adalah...",
            ans: "Melakukan analisis butir soal untuk mengidentifikasi dan merevisi atau membuang butir-butir yang memiliki daya pembeda rendah/negatif serta pengecoh tidak berfungsi, serta menambah jumlah butir berkualitas untuk meningkatkan konsistensi internal menjadi \\( r_{11} \\ge 0,70 \\).",
            opts: cleanAndValidateOptions([
                { text: "Melakukan analisis butir soal untuk mengidentifikasi dan merevisi atau membuang butir-butir yang memiliki daya pembeda rendah/negatif serta pengecoh tidak berfungsi, serta menambah jumlah butir berkualitas untuk meningkatkan konsistensi internal menjadi \\( r_{11} \\ge 0,70 \\).", score: 1 },
                { text: "Tetap menggunakan instrumen tes tersebut karena nilai \\( r_{11} = 0,42 \\) sudah berada di atas angka nol sehingga dianggap cukup konsisten.", score: 0 },
                { text: "Mengurangi jumlah butir soal dari \\( 30 \\) butir menjadi \\( 10 \\) butir acak agar waktu pengerjaan siswa menjadi lebih singkat dan nilai reliabilitas naik.", score: 0 },
                { text: "Mengulang pengujian soal yang sama persis keesokan harinya kepada siswa yang sama tanpa melakukan revisi pada redaksi butir soal.", score: 0 },
                { text: "Mengubah skala penilaian tes dari skala \\( 0\\text{--}100 \\) menjadi skala \\( 1\\text{--}4 \\) agar koefisien reliabilitas \\( \\text{KR-20} \\) meningkat secara otomatis.", score: 0 }
            ]),
            exp: "Koefisien reliabilitas \\( r_{11} = 0,42 \\) tergolong rendah (ambang batas kelayakan instrumen evaluasi kelas umumnya \\( \\ge 0,70 \\)). Reliabilitas internal ditingkatkan dengan membuang butir soal bermasalah (daya pembeda rendah) dan menambah butir homogen yang valid.",
            cat: "Pedagogik SMK - Analisis Butir Soal, Validitas & Reliabilitas"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS REFLEKSI PROFESI GURU - MODEL REFLEKSI GIBBS (TEKNIK FURNITUR):</strong><br>Setelah menerapkan metode pembelajaran berbasis proyek pembuatan kursi lipat kayu di kelas XI Teknik Furnitur, Pak Agus mendapati hasil produk sebagian besar kelompok mengalami ketidakpresisian sambungan sudut dan melampaui alokasi waktu dua minggu. Ia melakukan refleksi diri secara sistematis dengan menuliskan: (1) deskripsi kejadian; (2) perasaan kecewa namun tertantang yang ia alami; (3) evaluasi hal yang berjalan baik dan buruk; (4) analisis penyebab kegagalan (kurangnya pelatihan penggunaan mal/<em>jig</em> pemotong sudut di awal); (5) kesimpulan perbaikan; dan (6) rencana aksi untuk proyek berikutnya. Siklus refleksi profesional yang diterapkan Pak Agus merujuk pada model...",
            ans: "<strong>Siklus Reflektif Gibbs (<em>Gibbs' Reflective Cycle</em>)</strong> yang memadukan refleksi pengalaman, dimensi emosional guru, analisis akar masalah pedagogis, hingga rencana tindak lanjut yang terukur.",
            opts: cleanAndValidateOptions([
                { text: "<strong>Siklus Reflektif Gibbs (<em>Gibbs' Reflective Cycle</em>)</strong> yang memadukan refleksi pengalaman, dimensi emosional guru, analisis akar masalah pedagogis, hingga rencana tindak lanjut yang terukur.", score: 1 },
                { text: "<strong>Taksonomi Afektif Krathwohl</strong> yang mengklasifikasikan tingkat penerimaan nilai karakter siswa selama mengikuti praktikum di bengkel kayu.", score: 0 },
                { text: "<strong>Model Evaluasi CIPP Stufflebeam</strong> yang berfokus pada audit anggaran pengadaan bahan baku kayu dan mesin gergaji sekolah.", score: 0 },
                { text: "<strong>Teori Perkembangan Kognitif Piaget</strong> yang memetakan tahap berpikir operasional formal siswa sekolah menengah kejuruan.", score: 0 },
                { text: "<strong>Hierarki Kebutuhan Maslow</strong> yang menganalisis pemenuhan kebutuhan rasa aman fisik siswa selama berada di lingkungan bengkel.", score: 0 }
            ]),
            exp: "<em>Gibbs' Reflective Cycle</em> terdiri dari enam tahapan terstruktur: <em>Description, Feelings, Evaluation, Analysis, Conclusion,</em> dan <em>Action Plan</em>, yang membantu pendidik melakukan refleksi mendalam atas praktik mengajarnya.",
            cat: "Pedagogik SMK - Refleksi Profesi & PTK"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS REFLEKSI KOLABORATIF GURU - LESSON STUDY (AKUNTANSI DAN KEUANGAN LEMBAGA):</strong><br>Tim guru produktif Akuntansi di SMK Negeri 3 membentuk kelompok kerja untuk meningkatkan kualitas pembelajaran materi rekonsiliasi bank. Mereka bersama-sama menyusun rancangan pembelajaran (<em>Plan</em>), lalu satu orang guru mengajar di kelas sementara rekan guru lainnya mengamati secara cermat bagaimana reaksi, diskusi, dan kesulitan belajar siswa pada tiap tahapan (<em>Do</em>), dilanjutkan diskusi bedah hasil pengamatan yang berfokus pada respons belajar siswa bukan mengkritik pribadi guru model (<em>See</em>). Kegiatan pengembangan keprofesian berkelanjutan ini dikenal sebagai...",
            ans: "<strong><em>Lesson Study</em></strong> berbasis komunitas belajar (<em>Professional Learning Community</em>) yang berorientasi pada peningkatan kualitas proses belajar siswa melalui observasi kolaboratif.",
            opts: cleanAndValidateOptions([
                { text: "<strong><em>Lesson Study</em></strong> berbasis komunitas belajar (<em>Professional Learning Community</em>) yang berorientasi pada peningkatan kualitas proses belajar siswa melalui observasi kolaboratif.", score: 1 },
                { text: "<strong>Supervisi Klinis Inspeksi</strong> yang bertujuan menilai kelengkapan administrasi mengajar guru untuk keperluan kenaikan pangkat.", score: 0 },
                { text: "<strong><em>Microteaching</em> Remedial</strong> yang diwajibkan bagi guru baru yang mendapatkan nilai evaluasi kinerja di bawah standar minimal.", score: 0 },
                { text: "<strong>Penelitian Eksperimen Kuasi</strong> yang membandingkan efektivitas dua kurikulum nasional yang berbeda pada dua sekolah mitra.", score: 0 },
                { text: "<strong><em>Team Teaching</em> Paralel</strong> di mana dua orang guru bergantian menyampaikan materi ceramah secara berurutan dalam satu kelas besar.", score: 0 }
            ]),
            exp: "<em>Lesson Study</em> memiliki tiga tahapan utama: <em>Plan</em> (perencanaan kolaboratif), <em>Do</em> (pelaksanaan dan observasi aktivitas belajar siswa), dan <em>See</em> (refleksi bersama berbasis bukti pengamatan siswa).",
            cat: "Pedagogik SMK - Refleksi Profesi & PTK"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENGELOLAAN KELAS - PREVENTIF VS REAKTIF DALAM K3 BENGKEL (TEKNIK KENDARAAN RINGAN):</strong><br>Pada awal jam praktikum penyetelan celah katup mesin bensin, Pak Yoga menerapkan prosedur <em>'5R/5S'</em> (Ringkas, Rapi, Resik, Rawat, Rajin) dan menata nampan magnetik khusus untuk menyimpan mur dan baut kecil di setiap stasiun kerja sebelum siswa membongkar penutup kepala silinder. Hasilnya, tidak ada satu pun baut yang hilang dan suasana bengkel tetap tertib hingga selesai. Strategi pengelolaan kelas yang diterapkan Pak Yoga mencerminkan prinsip...",
            ans: "<strong>Manajemen Kelas Preventif dan Proaktif</strong> (<em>preventive classroom management</em>), yaitu menata lingkungan fisik, alur logistik alat, dan rutinitas kerja sebelum masalah ketertiban atau kehilangan komponen muncul.",
            opts: cleanAndValidateOptions([
                { text: "<strong>Manajemen Kelas Preventif dan Proaktif</strong> (<em>preventive classroom management</em>), yaitu menata lingkungan fisik, alur logistik alat, dan rutinitas kerja sebelum masalah ketertiban atau kehilangan komponen muncul.", score: 1 },
                { text: "<strong>Manajemen Kelas Korektif-Punitif</strong>, yaitu memberikan sanksi penggantian suku cadang apabila siswa menghilangkan baut saat praktikum.", score: 0 },
                { text: "<strong>Manajemen Kelas Permisif</strong>, yaitu memberikan kebebasan penuh kepada siswa untuk meletakkan peralatan sesuai kenyamanan masing-masing.", score: 0 },
                { text: "<strong>Manajemen Kelas Reaktif</strong>, yaitu baru menyusun aturan penyimpanan komponen setelah terjadi insiden baut masuk ke dalam ruang bakar mesin.", score: 0 },
                { text: "<strong>Manajemen Kelas Otoriter</strong>, yaitu mewajibkan siswa bekerja dalam keheningan total tanpa boleh berkomunikasi dengan anggota kelompoknya.", score: 0 }
            ]),
            exp: "Penelitian manajemen kelas (Kounin, Emmer & Evertson) membuktikan bahwa pengelola kelas paling efektif bukan yang paling ahli menghukum pelanggaran, melainkan yang paling cermat mencegah kekacauan melalui penataan lingkungan dan prosedur kerja sejak awal.",
            cat: "Pedagogik SMK - Pengelolaan Kelas (Kounin & Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS ASESMEN - PEMBERIAN UMPAN BALIK FORMATIF BERKELANJUTAN (TATA BUSANA):</strong><br>Dalam proyek pembuatan jas almamater sekolah di kelas XII Busana, Bu Tari menetapkan tiga titik pemeriksaan kualitas (<em>quality gate</em>) selama proses produksi: (1) saat pemotongan pola di atas kain; (2) saat pemasangan kerah dan lengan; dan (3) saat penyetrikaan akhir (<em>pressing</em>). Pada setiap titik, Bu Tari memberikan umpan balik langsung tanpa memberi angka hukuman sehingga siswa dapat memperbaiki kesalahan jahitan sebelum lanjut ke tahap berikutnya. Praktik asesmen ini merupakan penerapan dari...",
            ans: "<strong><em>Assessment for Learning</em> (Asesmen Formatif Berjenjang)</strong> yang berfungsi memantau kemajuan belajar selama proses berlangsung dan memberikan informasi diagnostik segera untuk perbaikan produk sebelum penilaian sumatif akhir.",
            opts: cleanAndValidateOptions([
                { text: "<strong><em>Assessment for Learning</em> (Asesmen Formatif Berjenjang)</strong> yang berfungsi memantau kemajuan belajar selama proses berlangsung dan memberikan informasi diagnostik segera untuk perbaikan produk sebelum penilaian sumatif akhir.", score: 1 },
                { text: "<strong><em>Assessment of Learning</em> (Asesmen Sumatif)</strong> yang bertujuan menentukan peringkat kelulusan siswa dan melaporkan capaian akhir kepada orang tua.", score: 0 },
                { text: "<strong><em>Norm-Referenced Assessment</em> (Penilaian Acuan Norma)</strong> yang membandingkan kecepatan menjahit seorang siswa terhadap rata-rata teman sekelasnya.", score: 0 },
                { text: "<strong><em>Placement Assessment</em> (Asesmen Penempatan)</strong> yang digunakan untuk menyeleksi siswa mana yang layak ditempatkan di industri garmen besar.", score: 0 },
                { text: "<strong><em>High-Stakes Standardized Testing</em></strong> yang mengukur penguasaan teori sejarah perkembangan busana nasional secara serentak.", score: 0 }
            ]),
            exp: "Asesmen formatif (<em>Assessment for Learning</em>) dilakukan sepanjang proses pembelajaran berlangsung untuk mengidentifikasi kesenjangan kompetensi secara dini dan membimbing perbaikan langsung.",
            cat: "Pedagogik SMK - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PTK - TRIANGULASI DATA OBSERVASI (PERHOTELAN / HOUSEKEEPING):</strong><br>Pak Bagus melaksanakan Penelitian Tindakan Kelas untuk meningkatkan kecepatan dan ketelitian siswa kelas XI Perhotelan dalam menata tempat tidur (<em>making bed</em>) sesuai standar waktu hotel bintang empat (maksimal \\( 3 \\) menit). Untuk menjamin keabsahan (validitas) data hasil tindakan pada setiap siklus agar tidak bias oleh penilaian subjektif dirinya sendiri, langkah metodologis terbaik yang dilakukan Pak Bagus adalah...",
            ans: "Melakukan <strong>Triangulasi Metode dan Sumber Data</strong> dengan memadukan catatan observasi terstruktur oleh guru kolaborator, rekaman video proses kerja siswa dengan <em>stopwatch</em>, serta lembar refleksi kesulitan siswa setelah praktik.",
            opts: cleanAndValidateOptions([
                { text: "Melakukan <strong>Triangulasi Metode dan Sumber Data</strong> dengan memadukan catatan observasi terstruktur oleh guru kolaborator, rekaman video proses kerja siswa dengan <em>stopwatch</em>, serta lembar refleksi kesulitan siswa setelah praktik.", score: 1 },
                { text: "Mengandalkan ingatan pribadi guru setelah jam pelajaran berakhir untuk menuliskan catatan lapangan mengenai perkembangan seluruh \\( 32 \\) siswa.", score: 0 },
                { text: "Meminta siswa menilai sendiri waktu pengerjaan masing-masing tanpa pengawasan pengamat agar suasana kelas terasa lebih santai.", score: 0 },
                { text: "Hanya mengambil data dari lima orang siswa terbaik di kelas sebagai sampel representatif untuk membuktikan keberhasilan tindakan PTK.", score: 0 },
                { text: "Menghentikan pengukuran waktu menggunakan <em>stopwatch</em> pada Siklus II agar siswa tidak merasa tertekan dan hasil tindakan terlihat meningkat.", score: 0 }
            ]),
            exp: "Triangulasi (membandingkan data dari berbagai instrumen/pengamat berbeda) merupakan teknik utama penjaminan kredibilitas dan validitas temuan dalam Penelitian Tindakan Kelas.",
            cat: "Pedagogik SMK - Refleksi Profesi & PTK"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS ANALISIS BUTIR SOAL - EFEKTIVITAS PENGECOH / DISTRACTOR (TEKNIK KIMIA):</strong><br>Perhatikan tabel distribusi pilihan jawaban \\( 40 \\) siswa pada butir soal nomor 18 mata pelajaran Kimia Terapan (Kunci Jawaban: <strong>C</strong>):<div style='margin: 12px 0; text-align: center;'><svg width='310' height='95' viewBox='0 0 310 95' xmlns='http://www.w3.org/2000/svg'><rect x='15' y='10' width='280' height='75' rx='6' fill='#F8FAFC' stroke='#94A3B8' stroke-width='1.5'/><line x1='15' y1='42' x2='295' y2='42' stroke='#94A3B8' stroke-width='1'/><line x1='71' y1='10' x2='71' y2='85' stroke='#CBD5E1'/><line x1='127' y1='10' x2='127' y2='85' stroke='#CBD5E1'/><line x1='183' y1='10' x2='183' y2='85' stroke='#CBD5E1'/><line x1='239' y1='10' x2='239' y2='85' stroke='#CBD5E1'/><text x='43' y='30' fill='#1E293B' font-size='9' font-weight='bold' text-anchor='middle'>Opsi A</text><text x='99' y='30' fill='#1E293B' font-size='9' font-weight='bold' text-anchor='middle'>Opsi B</text><text x='155' y='30' fill='#059669' font-size='9' font-weight='bold' text-anchor='middle'>Opsi C*</text><text x='211' y='30' fill='#1E293B' font-size='9' font-weight='bold' text-anchor='middle'>Opsi D</text><text x='267' y='30' fill='#1E293B' font-size='9' font-weight='bold' text-anchor='middle'>Opsi E</text><text x='43' y='66' fill='#DC2626' font-size='9' font-weight='bold' text-anchor='middle'>1 siswa</text><text x='99' y='66' fill='#0F172A' font-size='9' text-anchor='middle'>5 siswa</text><text x='155' y='66' fill='#059669' font-size='9' font-weight='bold' text-anchor='middle'>24 siswa</text><text x='211' y='66' fill='#0F172A' font-size='9' text-anchor='middle'>4 siswa</text><text x='267' y='66' fill='#0F172A' font-size='9' text-anchor='middle'>6 siswa</text></svg></div>Berdasarkan kriteria standar analisis kualitas pengecoh (sebuah pengecoh dinyatakan berfungsi efektif apabila dipilih oleh minimal \\( 5\\% \\) dari total peserta tes), evaluasi yang paling tepat terhadap opsi-opsi jawaban pada butir soal nomor 18 adalah...",
            ans: "Tingkat kesukaran soal tergolong sedang (\\( P = 24/40 = 0,60 \\)); opsi B (\\( 12,5\\% \\)), D (\\( 10\\% \\)), dan E (\\( 15\\% \\)) berfungsi efektif sebagai pengecoh, sedangkan <strong>Opsi A tidak berfungsi efektif</strong> karena hanya dipilih oleh \\( 2,5\\% \\) peserta (\\( < 5\\% \\)) sehingga perlu direvisi.",
            opts: cleanAndValidateOptions([
                { text: "Tingkat kesukaran soal tergolong sedang (\\( P = 24/40 = 0,60 \\)); opsi B (\\( 12,5\\% \\)), D (\\( 10\\% \\)), dan E (\\( 15\\% \\)) berfungsi efektif sebagai pengecoh, sedangkan <strong>Opsi A tidak berfungsi efektif</strong> karena hanya dipilih oleh \\( 2,5\\% \\) peserta (\\( < 5\\% \\)) sehingga perlu direvisi.", score: 1 },
                { text: "Seluruh opsi pengecoh telah berfungsi sempurna karena tidak ada satu pun opsi jawaban yang memiliki jumlah pemilih nol siswa.", score: 0 },
                { text: "Opsi E harus dibuang karena terlalu banyak dipilih oleh siswa (\\( 15\\% \\)) sehingga menyaingi kekuatan kunci jawaban C.", score: 0 },
                { text: "Butir soal nomor 18 tergolong sangat sukar karena kurang dari \\( 75\\% \\) peserta tes berhasil memilih kunci jawaban C.", score: 0 },
                { text: "Opsi A merupakan pengecoh terbaik karena paling mudah dikenali kesalahannya oleh siswa yang belum belajar.", score: 0 }
            ]),
            exp: "Ambang batas minimal efektivitas pengecoh (<em>distractor</em>) adalah dipilih oleh \\( \\ge 5\\% \\) peserta (dalam kasus \\( N = 40 \\), minimal \\( 2 \\) siswa). Karena Opsi A hanya dipilih \\( 1 \\) siswa (\\( 2,5\\% \\)), Opsi A terlalu mencolok salahnya dan wajib direvisi agar homogen dengan opsi lain.",
            cat: "Pedagogik SMK - Analisis Butir Soal, Validitas & Reliabilitas"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS DISIPLIN POSITIF - MENGATASI PERILAKU MENARIK DIRI / ASSUMED INADEQUACY (TEKNIK KOMPUTER):</strong><br>Fajar, siswa kelas X TKJ, selalu duduk di bangku paling belakang, menunduk, dan langsung menulis <em>'Saya tidak bisa'</em> di lembar kerja setiap kali diminta merakit kabel jaringan UTP <em>straight-through</em>. Menurut kerangka Disiplin Positif Dreikurs, Fajar menunjukkan perilaku putus asa/menyerah (<em>assumed inadequacy</em>) akibat keyakinan keliru bahwa dirinya tidak mampu. Langkah pembimbingan guru yang paling empatik dan efektif adalah...",
            ans: "Membagi tugas perakitan menjadi langkah-langkah mikro yang sangat kecil dan tercapai (misalnya hanya mengurutkan warna kabel terlebih dahulu), mendampingi di sampingnya tanpa mengambil alih pekerjaan, serta mengakui kemajuan sekecil apa pun yang berhasil ia lakukan.",
            opts: cleanAndValidateOptions([
                { text: "Membagi tugas perakitan menjadi langkah-langkah mikro yang sangat kecil dan tercapai (misalnya hanya mengurutkan warna kabel terlebih dahulu), mendampingi di sampingnya tanpa mengambil alih pekerjaan, serta mengakui kemajuan sekecil apa pun yang berhasil ia lakukan.", score: 1 },
                { text: "Mengumumkan di depan kelas bahwa Fajar perlu dibantu oleh teman-temannya karena ia paling lambat memahami urutan warna kabel jaringan.", score: 0 },
                { text: "Merakitkan kabel jaringan milik Fajar dari awal sampai selesai agar ia tetap mendapatkan nilai praktik dan tidak tertinggal dari kelas.", score: 0 },
                { text: "Membiarkan Fajar tetap duduk diam di bangku belakang karena memaksanya maju justru akan membuatnya semakin tertekan dan menangis.", score: 0 },
                { text: "Memberikan teguran keras bahwa siswa SMK yang cepat menyerah tidak akan pernah diterima bekerja di perusahaan telekomunikasi mana pun.", score: 0 }
            ]),
            exp: "Untuk siswa dengan <em>assumed inadequacy</em>, guru tidak boleh menyerah pada siswa maupun mengambil alih tugasnya (yang justru mengonfirmasi ketidakmampuan siswa), melainkan memecah tugas menjadi keberhasilan mikro yang membangun kembali rasa mampu.",
            cat: "Pedagogik SMK - Pengelolaan Kelas (Kounin & Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENGELOLAAN KELAS KOUNIN - MENGHINDARI DANGLING & TRUNCATION (TEKNIK SEPEDA MOTOR):</strong><br>Saat menjelaskan prosedur pemeriksaan tekanan kompresi silinder sepeda motor, Pak Eko berhenti di tengah kalimat karena melihat ada paket kiriman kurir di depan pintu bengkel, berjalan mengambil paket tersebut, lalu beralih membahas jadwal lomba keterampilan siswa minggu depan, dan lupa melanjutkan penjelasan pemeriksaan tekanan kompresi hingga bel pergantian jam berbunyi. Dalam istilah Kounin, tindakan Pak Eko yang meninggalkan topik instruksi menggantung tanpa penyelesaian disebut...",
            ans: "<em>Truncation</em> (memutus aktivitas atau penjelasan secara permanen sebelum tuntas akibat teralih oleh stimulus luar yang tidak relevan).",
            opts: cleanAndValidateOptions([
                { text: "<em>Truncation</em> (memutus aktivitas atau penjelasan secara permanen sebelum tuntas akibat teralih oleh stimulus luar yang tidak relevan).", score: 1 },
                { text: "<em>Overlapping</em> (kemampuan mengelola dua tugas administrasi dan instruksi praktik secara harmonis dalam waktu bersamaan).", score: 0 },
                { text: "<em>Group alerting</em> (teknik mengalihkan fokus perhatian siswa agar tidak jenuh mendengarkan penjelasan teknis yang panjang).", score: 0 },
                { text: "<em>Withitness</em> (kepekaan guru terhadap segala hal yang terjadi di dalam maupun di luar ambang pintu ruang praktik).", score: 0 },
                { text: "<em>Ripple effect</em> (dampak berantai positif dari ketertiban administrasi guru terhadap kedisiplinan kerja siswa di bengkel).", score: 0 }
            ]),
            exp: "Kounin membedakan <em>dangling</em> (meninggalkan topik sementara lalu kembali lagi) dengan <em>truncation</em> (memutus topik secara permanen tanpa pernah kembali menyelesaikannya). Keduanya merusak <em>smoothness</em> dan keutuhan pemahaman siswa.",
            cat: "Pedagogik SMK - Pengelolaan Kelas (Kounin & Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS ASESMEN - PENGOLAHAN NILAI & UJI ULANG / REMIDIAL VOKASI (ASISTEN KEPERAWATAN):</strong><br>Pada ujian praktik pengukuran tanda-tanda vital (tekanan darah, nadi, laju pernapasan, dan suhu tubuh) di kelas XI Asisten Keperawatan, dari \\( 32 \\) siswa terdapat \\( 26 \\) siswa dinyatakan kompeten dan \\( 6 \\) siswa belum kompeten karena keliru menentukan posisi arteri brakialis saat memasang manset sfigmomanometer. Kebijakan pembelajaran remedial dan asesmen ulang yang paling sesuai dengan prinsip pendidikan vokasi adalah...",
            ans: "Memberikan bimbingan klinis terfokus (<em>coaching</em>) pada teknik palpasi arteri brakialis dan pemasangan manset khusus bagi ke-\\( 6 \\) siswa tersebut, lalu melaksanakan uji ulang hanya pada indikator yang belum kompeten hingga mereka mencapai standar kompetensi.",
            opts: cleanAndValidateOptions([
                { text: "Memberikan bimbingan klinis terfokus (<em>coaching</em>) pada teknik palpasi arteri brakialis dan pemasangan manset khusus bagi ke-\\( 6 \\) siswa tersebut, lalu melaksanakan uji ulang hanya pada indikator yang belum kompeten hingga mereka mencapai standar kompetensi.", score: 1 },
                { text: "Memberikan tugas membuat makalah tertulis sebanyak \\( 15 \\) halaman tentang anatomi sistem kardiovaskular untuk menaikkan nilai praktik mereka menjadi tuntas.", score: 0 },
                { text: "Menghitung rata-rata nilai ujian praktik dengan nilai ujian tengah semester teori sehingga keenam siswa tersebut otomatis dinyatakan lulus tanpa uji ulang.", score: 0 },
                { text: "Mengulang pembelajaran dan pengujian seluruh materi tanda-tanda vital secara klasikal bagi seluruh \\( 32 \\) siswa selama dua minggu ke depan.", score: 0 },
                { text: "Langsung memberikan ujian ulang pada sore hari itu juga dengan instrumen yang sama tanpa memberikan bimbingan perbaikan kesalahan terlebih dahulu.", score: 0 }
            ]),
            exp: "Pembelajaran remedial harus sesuai dengan hakikat kompetensi yang belum tuntas (keterampilan psikomotorik klinis tidak dapat diremidi dengan makalah teori) dan didahului oleh bimbingan perbaikan sebelum uji ulang dilakukan.",
            cat: "Pedagogik SMK - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS VALIDITAS PREDIKTIF & KONKUREN ASESMEN SMK (TEKNIK PEMESINAN):</strong><br>Lembaga Sertifikasi Profesi (LSP-P1) SMK melakukan evaluasi jangka panjang untuk mengetahui sejauh mana skor Uji Kompetensi Keahlian (UKK) siswa kelas XII Teknik Pemesinan berkorelasi positif dengan penilaian kinerja teknis mereka saat bekerja di perusahaan manufaktur mitra \\( 6 \\) bulan setelah lulus. Jenis validitas instrumen penilaian yang sedang diuji melalui kajian korelasional tersebut adalah...",
            ans: "<strong>Validitas Prediktif (<em>Predictive Validity</em>)</strong>, karena mengukur kemampuan skor tes saat ini dalam memprediksi performa kerja nyata individu di masa mendatang.",
            opts: cleanAndValidateOptions([
                { text: "<strong>Validitas Prediktif (<em>Predictive Validity</em>)</strong>, karena mengukur kemampuan skor tes saat ini dalam memprediksi performa kerja nyata individu di masa mendatang.", score: 1 },
                { text: "<strong>Validitas Muka (<em>Face Validity</em>)</strong>, karena hanya menilai tampilan fisik lembar soal dan tata letak bengkel uji kompetensi.", score: 0 },
                { text: "<strong>Reliabilitas Konsistensi Internal</strong>, karena menguji kesamaan tingkat kesulitan antar-butir soal teori kejuruan pemesinan.", score: 0 },
                { text: "<strong>Validitas Konkuren (<em>Concurrent Validity</em>)</strong>, karena dua tes yang berbeda diujikan pada hari yang sama kepada kelompok siswa yang sama.", score: 0 },
                { text: "<strong>Objektivitas Skoring</strong>, karena penilaian dilakukan oleh dua asesor industri yang berasal dari perusahaan manufaktur berbeda.", score: 0 }
            ]),
            exp: "Validitas berbasis kriteria (<em>criterion-related validity</em>) terbagi dua: <em>concurrent validity</em> (korelasi dengan kriteria yang diukur pada waktu bersamaan) dan <em>predictive validity</em> (korelasi dengan kriteria performa di masa depan).",
            cat: "Pedagogik SMK - Analisis Butir Soal, Validitas & Reliabilitas"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PTK - ETIKA PENELITIAN & PERSETUJUAN PESERTA (MANAJEMEN PERKANTORAN):</strong><br>Dalam melaksanakan Penelitian Tindakan Kelas yang melibatkan perekaman video simulasi pelayanan pelanggan (<em>customer service</em>) siswa kelas XI MPLB untuk dianalisis gestur dan intonasi bicaranya, Pak Ilham berencana mempublikasikan hasil penelitian beserta tangkapan layar video tersebut dalam jurnal pendidikan vokasi nasional. Kewajiban etis utama yang harus dipenuhi Pak Ilham sebagai peneliti dan pendidik profesional adalah...",
            ans: "Meminta persetujuan tertulis (<em>informed consent</em>) dari siswa dan orang tua/wali sebelum perekaman, menjamin kerahasiaan identitas siswa (anonimisasi nama dan pemburaman wajah pada publikasi), serta memastikan partisipasi tidak memengaruhi objektivitas penilaian rapor.",
            opts: cleanAndValidateOptions([
                { text: "Meminta persetujuan tertulis (<em>informed consent</em>) dari siswa dan orang tua/wali sebelum perekaman, menjamin kerahasiaan identitas siswa (anonimisasi nama dan pemburaman wajah pada publikasi), serta memastikan partisipasi tidak memengaruhi objektivitas penilaian rapor.", score: 1 },
                { text: "Langsung mengunggah rekaman video wajah siswa beserta nama lengkap mereka di jurnal daring karena guru memiliki hak penuh atas dokumentasi kelas.", score: 0 },
                { text: "Mewajibkan seluruh siswa menandatangani surat persetujuan publikasi dengan ancaman pengurangan nilai sikap bagi siswa yang menolak direkam.", score: 0 },
                { text: "Memanipulasi data persentase ketuntasan Siklus II agar terlihat meningkat tajam sehingga artikel jurnal lebih mudah diterima oleh dewan penyunting.", score: 0 },
                { text: "Menyembunyikan tujuan perekaman video dari siswa agar perilaku mereka di depan kamera terlihat lebih alami dan tidak dibuat-buat.", score: 0 }
            ]),
            exp: "Etika penelitian pendidikan yang melibatkan peserta didik di bawah umur menuntut <em>informed consent</em> tanpa paksaan, perlindungan privasi/anonimitas subjek, serta kejujuran pelaporan data empiris.",
            cat: "Pedagogik SMK - Refleksi Profesi & PTK"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS REFLEKSI PROFESI GURU - DATA-DRIVEN INSTRUCTIONAL REFLECTION (TEKNIK GEOMATIKA):</strong><br>Setelah mengoreksi hasil asesmen sumatif tengah semester pada mata pelajaran Ilmu Ukur Tanah, Bu Rini membuat peta sebaran kesalahan per indikator dan menemukan bahwa \\( 82\\% \\) siswa mampu mengoperasikan alat <em>Total Station</em> di lapangan dengan benar, namun \\( 75\\% \\) siswa gagal pada soal perhitungan koreksi kelengkungan bumi dan refraksi udara. Refleksi profesional yang paling konstruktif dari temuan data evaluasi tersebut adalah...",
            ans: "Mengevaluasi bahwa strategi pembelajaran praktik lapangan sudah sangat efektif, namun pembelajaran konsep matematis koreksi atmosferik perlu dirancang ulang menggunakan visualisasi grafis dan latihan kontekstual bertahap sebelum diterapkan ke data lapangan.",
            opts: cleanAndValidateOptions([
                { text: "Mengevaluasi bahwa strategi pembelajaran praktik lapangan sudah sangat efektif, namun pembelajaran konsep matematis koreksi atmosferik perlu dirancang ulang menggunakan visualisasi grafis dan latihan kontekstual bertahap sebelum diterapkan ke data lapangan.", score: 1 },
                { text: "Menyimpulkan bahwa generasi siswa SMK saat ini memiliki kemampuan berhitung yang lemah sehingga materi koreksi kelengkungan bumi sebaiknya dihilangkan.", score: 0 },
                { text: "Menaikkan seluruh nilai siswa secara proporsional sebesar \\( 20 \\) poin (katrol nilai) agar laporan capaian ketuntasan kelas terlihat baik di mata kepala sekolah.", score: 0 },
                { text: "Menyalahkan guru matematika kelas X karena dianggap tidak berhasil menanamkan dasar-dasar trigonometri kepada siswa sebelum masuk ke kelas XI.", score: 0 },
                { text: "Memberikan hukuman berupa latihan \\( 50 \\) soal perhitungan koreksi refraksi udara sebagai tugas akhir pekan tanpa mengubah cara penjelasan guru di kelas.", score: 0 }
            ]),
            exp: "Evaluasi hasil belajar berfungsi bukan sekadar memberi label nilai pada siswa, melainkan menjadi cermin diagnostik bagi guru untuk merefleksikan efektivitas desain instruksionalnya per kompetensi.",
            cat: "Pedagogik SMK - Refleksi Profesi & PTK"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS DISIPLIN POSITIF - PEMBERIAN PUJIAN DESKRIPTIF VS PUJIAN EVALUATIF (KRIYA KREATIF KAYU):</strong><br>Dalam kelas Kriya Kayu, seorang siswa yang biasanya terburu-buru bekerja kali ini meluangkan waktu memeriksa kesikuan sudut rangka lemari berkali-kali sebelum melakukan pengeleman permanen. Guru ingin memperkuat perilaku positif tersebut sesuai prinsip Disiplin Positif (<em>encouragement vs praise</em>). Kalimat umpan balik yang paling tepat adalah...",
            ans: "\"Saya perhatikan kamu memeriksa kesikuan keempat sudut rangka dengan penggaris siku sebelum mengelemnya; ketelitian memeriksa presisi di awal seperti itu mencegah rangka melintir saat kering.\"",
            opts: cleanAndValidateOptions([
                { text: "\"Saya perhatikan kamu memeriksa kesikuan keempat sudut rangka dengan penggaris siku sebelum mengelemnya; ketelitian memeriksa presisi di awal seperti itu mencegah rangka melintir saat kering.\"", score: 1 },
                { text: "\"Wah, kamu anak yang paling pintar dan hebat di bengkel hari ini! Bapak bangga sekali punya murid sepintar kamu!\"", score: 0 },
                { text: "\"Akhirnya kamu mau bekerja dengan teliti juga ya, tidak ceroboh dan asal-asalan seperti minggu lalu saat membuat sambungan!\"", score: 0 },
                { text: "\"Coba teman-teman semua lihat contoh siswa teladan ini, kalian harus meniru dia kalau mau dapat nilai A dari Bapak!\"", score: 0 },
                { text: "\"Bagus, pertahankan terus sikap patuhmu seperti ini supaya Bapak tidak perlu sering-sering menegurmu di bengkel.\"", score: 0 }
            ]),
            exp: "Dorongan positif (<em>encouragement</em>) mendeskripsikan secara spesifik tindakan baik yang dilakukan siswa dan dampak positifnya terhadap kualitas kerja, tanpa menghakimi karakter pribadi atau membandingkan antar-siswa.",
            cat: "Pedagogik SMK - Pengelolaan Kelas (Kounin & Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENGELOLAAN KELAS KOUNIN - PACING & STIMULUS-BOUND PREVENTION (AGRIBISNIS PENGOLAHAN HASIL PERTANIAN):</strong><br>Saat memandu praktikum pasteurisasi susu segar di laboratorium APHP, suhu pemanasan harus dijaga tepat pada \\( 72^\\circ\\text{C} \\) selama \\( 15 \\) detik. Tiba-tiba seorang petugas tata usaha mengetuk pintu kelas untuk meminta tanda tangan berkas administrasi. Agar tidak terjebak perilaku <em>stimulus-bound</em> yang dapat menyebabkan susu gosong atau rusak akibat terhentinya pengawasan suhu, tindakan pengelolaan kelas yang paling bijak adalah...",
            ans: "Memberi isyarat sopan kepada petugas tata usaha untuk menunggu sejenak di meja depan hingga proses pendinginan cepat (<em>rapid cooling</em>) susu selesai diamankan oleh siswa, baru kemudian menandatangani berkas tersebut.",
            opts: cleanAndValidateOptions([
                { text: "Memberi isyarat sopan kepada petugas tata usaha untuk menunggu sejenak di meja depan hingga proses pendinginan cepat (<em>rapid cooling</em>) susu selesai diamankan oleh siswa, baru kemudian menandatangani berkas tersebut.", score: 1 },
                { text: "Langsung meninggalkan meja kompor pasteurisasi menuju pintu depan untuk mengobrol dan menandatangani berkas administrasi selama sepuluh menit.", score: 0 },
                { text: "Meminta petugas tata usaha masuk ke tengah area sterilisasi pengolahan pangan tanpa pakaian pelindung untuk menyerahkan berkas di dekat kompor.", score: 0 },
                { text: "Mematikan kompor secara mendadak di tengah proses pemanasan pasteurisasi agar guru bisa segera melayani urusan administrasi tata usaha.", score: 0 },
                { text: "Menegur petugas tata usaha dengan nada kesal di depan siswa karena datang mengganggu jalannya kegiatan praktikum di laboratorium.", score: 0 }
            ]),
            exp: "Guru yang terhindar dari <em>stimulus-bound behavior</em> mampu memprioritaskan keselamatan dan momentum kritis pembelajaran di atas gangguan eksternal mendadak dengan tetap bersikap santun.",
            cat: "Pedagogik SMK - Pengelolaan Kelas (Kounin & Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS ASESMEN - PENILAIAN KETERAMPILAN SOFT SKILLS / BUDAYA KERJA INDUSTRI (TEKNIK ALAT BERAT):</strong><br>Industri mitra sering mengeluhkan bahwa lulusan SMK memiliki keterampilan teknis yang baik, namun kurang konsisten dalam menerapkan budaya kerja 5R (Ringkas, Rapi, Resik, Rawat, Rajin) dan komunikasi laporan serah terima pekerjaan (<em>handover</em>). Untuk menilai perkembangan kompetensi budaya kerja tersebut secara autentik sepanjang semester, instrumen evaluasi yang paling tepat dirancang oleh guru adalah...",
            ans: "<strong>Lembar Observasi Perilaku Berbasis Indikator Teramati (<em>Behavioral Observation Scale</em>)</strong> yang diisi secara berkala pada setiap sesi praktik dengan indikator spesifik (kelengkapan APD, kerapian penataan alat pasca-kerja, dan ketepatan isi logbook serah terima).",
            opts: cleanAndValidateOptions([
                { text: "<strong>Lembar Observasi Perilaku Berbasis Indikator Teramati (<em>Behavioral Observation Scale</em>)</strong> yang diisi secara berkala pada setiap sesi praktik dengan indikator spesifik (kelengkapan APD, kerapian penataan alat pasca-kerja, dan ketepatan isi logbook serah terima).", score: 1 },
                { text: "<strong>Soal Uraian Terbuka</strong> pada ujian akhir semester yang meminta siswa menjelaskan kepanjangan dan definisi 5R dalam bahasa Jepang dan Indonesia.", score: 0 },
                { text: "<strong>Penilaian Kesan Umum Akhir Semester</strong> di mana guru memberikan nilai sikap A kepada seluruh siswa yang tidak pernah membolos pelajaran.", score: 0 },
                { text: "<strong>Angket Persetujuan Sikap</strong> di mana siswa mencentang pernyataan 'Saya selalu merapikan alat setelah praktik' pada skala sangat setuju.", score: 0 },
                { text: "<strong>Tes Lisan Mendadak</strong> mengenai sanksi hukum ketenagakerjaan bagi karyawan yang lalai menggunakan alat pelindung diri di bengkel.", score: 0 }
            ]),
            exp: "Kompetensi sikap dan budaya kerja profesional tidak cukup diukur lewat tes pengetahuan atau angket klaim diri, melainkan melalui observasi sistematis terhadap perilaku nyata (<em>observable behaviors</em>) secara berulang.",
            cat: "Pedagogik SMK - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS ANALISIS BUTIR SOAL - KORELASI BISERIAL TITIK / POINT-BISERIAL (EVALUASI SUMATIF):</strong><br>Dalam analisis butir soal ujian akhir teori kejuruan menggunakan perangkat lunak analisis tes, butir soal nomor 9 menunjukkan indeks korelasi <em>point-biserial</em> \\( r_{pbis} = +0,58 \\) dengan taraf signifikansi \\( p < 0,01 \\), sedangkan butir soal nomor 27 menunjukkan \\( r_{pbis} = +0,03 \\). Makna psikometrik dari perbandingan kedua nilai tersebut adalah...",
            ans: "Butir soal nomor 9 memiliki konsistensi internal dan daya diskriminasi yang kuat karena siswa yang menjawab benar pada butir tersebut cenderung memperoleh skor total tes yang tinggi, sedangkan butir soal nomor 27 tidak berkorelasi dengan kemampuan keseluruhan yang diukur tes.",
            opts: cleanAndValidateOptions([
                { text: "Butir soal nomor 9 memiliki konsistensi internal dan daya diskriminasi yang kuat karena siswa yang menjawab benar pada butir tersebut cenderung memperoleh skor total tes yang tinggi, sedangkan butir soal nomor 27 tidak berkorelasi dengan kemampuan keseluruhan yang diukur tes.", score: 1 },
                { text: "Butir soal nomor 27 lebih baik daripada butir soal nomor 9 karena nilai \\( 0,03 \\) menunjukkan tingkat kesalahan baku pengukuran yang sangat kecil.", score: 0 },
                { text: "Butir soal nomor 9 dijawab benar oleh \\( 58\\% \\) peserta ujian, sedangkan butir soal nomor 27 hanya dijawab benar oleh \\( 3\\% \\) peserta ujian.", score: 0 },
                { text: "Kedua butir soal tersebut harus dibuang karena indeks korelasi butir yang layak digunakan harus bernilai tepat sama dengan \\( +1,00 \\).", score: 0 },
                { text: "Butir soal nomor 27 mengukur kompetensi tingkat tinggi (HOTS) sehingga wajar jika tidak memiliki korelasi dengan skor total ujian.", score: 0 }
            ]),
            exp: "Koefisien korelasi <em>point-biserial</em> (\\( r_{pbis} \\)) mengukur hubungan antara skor dikotomis butir soal (\\( 0 \\) atau \\( 1 \\)) dengan skor total tes. Nilai \\( r_{pbis} \\ge 0,30 \\) menunjukkan daya diskriminasi butir yang baik.",
            cat: "Pedagogik SMK - Analisis Butir Soal, Validitas & Reliabilitas"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PTK - PENENTUAN INDIKATOR KEBERHASILAN TINDAKAN (TEKNIK AUDIO VIDEO):</strong><br>Pak Danu merancang Penelitian Tindakan Kelas untuk mengatasi rendahnya kemampuan siswa kelas X TAV dalam membaca kode warna resistor dan mengukur nilainya menggunakan multimeter analog. Agar penelitiannya memiliki tolok ukur keberhasilan yang objektif dan terukur pada akhir siklus, perumusan indikator keberhasilan tindakan yang paling tepat adalah...",
            ans: "Penelitian dinyatakan berhasil apabila sekurang-kurangnya \\( 85\\% \\) siswa mencapai skor unjuk kerja minimal \\( 80 \\) pada rubrik pembacaan dan pengukuran \\( 10 \\) variasi resistor serta terjadi peningkatan rata-rata keaktifan bertanya dan ketelitian kalibrasi alat selama proses praktik.",
            opts: cleanAndValidateOptions([
                { text: "Penelitian dinyatakan berhasil apabila sekurang-kurangnya \\( 85\\% \\) siswa mencapai skor unjuk kerja minimal \\( 80 \\) pada rubrik pembacaan dan pengukuran \\( 10 \\) variasi resistor serta terjadi peningkatan rata-rata keaktifan bertanya dan ketelitian kalibrasi alat selama proses praktik.", score: 1 },
                { text: "Penelitian dinyatakan berhasil apabila suasana kelas terlihat lebih ramai dan sebagian besar siswa mengaku senang dengan media baru yang digunakan guru.", score: 0 },
                { text: "Penelitian dinyatakan berhasil apabila guru telah menyelesaikan seluruh perangkat RPP dan menyebarkan lembar angket kepada seluruh siswa kelas X.", score: 0 },
                { text: "Penelitian dinyatakan berhasil apabila nilai rata-rata kelas meningkat sebesar \\( 1 \\) poin dari Siklus I ke Siklus II tanpa memperhatikan ketuntasan individual.", score: 0 },
                { text: "Penelitian dinyatakan berhasil apabila seluruh siswa menghafal tabel urutan warna resistor dari hitam hingga putih dalam waktu kurang dari satu menit.", score: 0 }
            ]),
            exp: "Indikator keberhasilan PTK harus mencakup kriteria hasil belajar (ketuntasan klasikal dan individual yang terukur) sekaligus kriteria kualitas proses belajar (perubahan perilaku belajar aktif siswa).",
            cat: "Pedagogik SMK - Refleksi Profesi & PTK"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS REFLEKSI PROFESI GURU - PENGEMBANGAN KEPROFESIAN BERKELANJUTAN / PKB (INOVASI INDUSTRI):</strong><br>Pak Ardi, guru Teknik Kendaraan Ringan yang telah mengajar selama \\( 12 \\) tahun, menyadari bahwa kurikulum terbaru menuntut penguasaan diagnostik kendaraan listrik berbasis baterai (<em>Battery Electric Vehicle / BEV</em>), sementara latar belakang pengalaman praktiknya selama ini berfokus pada mesin pembakaran internal konvensional. Langkah refleksi diri dan pengembangan keprofesian berkelanjutan (PKB) yang paling strategis dilakukan Pak Ardi adalah...",
            ans: "Melakukan pemetaan kesenjangan kompetensi pribadi (<em>self-audit</em>), mengikuti program magang guru produktif (<em>upskilling & reskilling</em>) di industri kendaraan listrik mitra, serta mengimbaskan modul praktik BEV hasil magang kepada rekan sejawat di MGMP.",
            opts: cleanAndValidateOptions([
                { text: "Melakukan pemetaan kesenjangan kompetensi pribadi (<em>self-audit</em>), mengikuti program magang guru produktif (<em>upskilling & reskilling</em>) di industri kendaraan listrik mitra, serta mengimbaskan modul praktik BEV hasil magang kepada rekan sejawat di MGMP.", score: 1 },
                { text: "Tetap mengajarkan materi mesin bensin karburator dan injeksi konvensional karena komponen tersebut masih banyak digunakan di bengkel pinggir jalan.", score: 0 },
                { text: "Menyerahkan seluruh jam mengajar materi kendaraan listrik kepada guru muda yang baru lulus tanpa berupaya mempelajari teknologi baru tersebut.", score: 0 },
                { text: "Menugaskan siswa mencari sendiri video tentang mobil listrik di internet dan mempresentasikannya di depan kelas sebagai pengganti penjelasan guru.", score: 0 },
                { text: "Mengusulkan kepada kepala sekolah agar materi kendaraan listrik dihapus dari struktur kurikulum sekolah karena belum tersedianya unit mobil listrik.", score: 0 }
            ]),
            exp: "Guru SMK profesional harus menjadi pembelajar sepanjang hayat yang adaptif terhadap disrupsi teknologi industri melalui pemetaan kesenjangan kompetensi, <em>upskilling/reskilling</em> industri, dan berbagi praktik baik dalam komunitas MGMP.",
            cat: "Pedagogik SMK - Refleksi Profesi & PTK"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS ASESMEN - VALIDITAS EKOLOGIS & OTENTISITAS UJIAN PRAKTIK (USAHA LAYANAN WISATA):</strong><br>Dalam evaluasi akhir semester mata pelajaran Pemanduan Perjalanan Wisata (<em>Tour Guiding</em>) di kelas XI Usaha Layanan Wisata, guru sebelumnya hanya meminta siswa berdiri di depan papan tulis kelas dan membacakan teks penjelasan objek wisata selama \\( 5 \\) menit. Untuk meningkatkan validitas ekologis dan otentisitas asesmen agar mendekati situasi kerja nyata pramuwisata, desain evaluasi yang paling tepat adalah...",
            ans: "Menyelenggarakan simulasi tur lapangan nyata (atau tur kampus/wisata kota terstruktur) di mana siswa memandu rombongan tamu simulasi secara langsung, mengelola waktu perjalanan, merespons pertanyaan spontan tamu, dan menangani skenario perubahan rute mendadak.",
            opts: cleanAndValidateOptions([
                { text: "Menyelenggarakan simulasi tur lapangan nyata (atau tur kampus/wisata kota terstruktur) di mana siswa memandu rombongan tamu simulasi secara langsung, mengelola waktu perjalanan, merespons pertanyaan spontan tamu, dan menangani skenario perubahan rute mendadak.", score: 1 },
                { text: "Meminta siswa merekam suara pembacaan naskah pemanduan wisata menggunakan ponsel pintar di kamar masing-masing dan mengirimkan berkas audionya.", score: 0 },
                { text: "Mengadakan ujian tertulis esai mengenai sejarah berdirinya sepuluh destinasi wisata prioritas nasional beserta kode pos masing-masing lokasi.", score: 0 },
                { text: "Menilai kemampuan pemanduan wisata siswa berdasarkan kerapian pengetikan naskah <em>tour commentary</em> yang dikumpulkan dalam map plastik.", score: 0 },
                { text: "Mengadakan lomba pidato bahasa Inggris di aula sekolah dengan tema promosi pariwisata daerah tanpa melibatkan interaksi dengan tamu.", score: 0 }
            ]),
            exp: "Validitas ekologis dalam asesmen vokasi menuntut kondisi pengujian yang mereplikasi lingkungan, tuntutan interaksi, dan pemecahan masalah lapangan kerja yang sesungguhnya.",
            cat: "Pedagogik SMK - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS DISIPLIN POSITIF - RAPAT KELAS / CLASS MEETING PENYELESAIAN MASALAH (TEKNIK LOGISTIK):</strong><br>Selama dua minggu terakhir, suasana kelas XI Teknik Logistik terasa kurang harmonis akibat sering hilangnya alat tulis dan penggaris skala dari meja praktik serta saling curiga antarkelompok. Alih-alih melakukan penggeledahan tas siswa secara paksa, guru memfasilitasi <strong>Rapat Kelas (<em>Class Meeting</em>)</strong> berbasis Disiplin Positif. Urutan langkah rapat kelas yang paling demokratis dan membangun empati adalah...",
            ans: "Membuka sesi dengan apresiasi positif, menyampaikan masalah hilangnya alat secara objektif tanpa menuduh individu tertentu, mengajak seluruh siswa bertukar pikiran mengenai dampak saling curiga serta solusi sistem peminjaman alat bersama, lalu menyepakati komitmen kolektif.",
            opts: cleanAndValidateOptions([
                { text: "Membuka sesi dengan apresiasi positif, menyampaikan masalah hilangnya alat secara objektif tanpa menuduh individu tertentu, mengajak seluruh siswa bertukar pikiran mengenai dampak saling curiga serta solusi sistem peminjaman alat bersama, lalu menyepakati komitmen kolektif.", score: 1 },
                { text: "Mengunci pintu kelas dan mewajibkan siswa yang merasa mengambil penggaris untuk mengangkat tangan di depan seluruh teman sekelasnya.", score: 0 },
                { text: "Membatalkan seluruh kegiatan praktik gudang logistik hingga barang-barang yang hilang dikembalikan secara diam-diam ke meja guru.", score: 0 },
                { text: "Mewajibkan seluruh \\( 34 \\) siswa patungan uang saku untuk membeli satu set penggaris skala baru sebagai bentuk tanggung renteng hukuman.", score: 0 },
                { text: "Meminta ketua kelas mencatat nama-nama siswa yang dicurigai sering meminjam barang tanpa izin untuk dilaporkan kepada wakil kepala sekolah.", score: 0 }
            ]),
            exp: "<em>Class Meeting</em> dalam Disiplin Positif melatih kemampuan pemecahan masalah kolektif, empati, dan tanggung jawab sosial tanpa mempermalukan atau melanggar hak privasi peserta didik.",
            cat: "Pedagogik SMK - Pengelolaan Kelas (Kounin & Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PENGELOLAAN KELAS KOUNIN - ACCOUNTABILITY & MONITORING INDIVIDU (TEKNIK KIMIA INDUSTRI):</strong><br>Saat siswa bekerja berpasangan melakukan titrasi asam-basa di laboratorium kimia, Bu Lina memperhatikan bahwa pada beberapa pasangan, hanya satu siswa yang melakukan pembilasan buret, pembacaan meniskus, dan penetesan titran, sementara pasangannya hanya duduk mencatat angka. Untuk memastikan kedua siswa menguasai keterampilan psikomotorik dan terpantau akuntabilitasnya sesuai prinsip Kounin, langkah Bu Lina yang paling tepat adalah...",
            ans: "Menerapkan rotasi peran wajib dengan dua sampel uji berbeda (Sampel A dikerjakan penuh oleh Siswa 1 sementara Siswa 2 menjadi auditor K3/pencatat, lalu bertukar peran penuh pada Sampel B) disertai verifikasi tanda tangan pengamatan langsung oleh guru pada kedua sesi.",
            opts: cleanAndValidateOptions([
                { text: "Menerapkan rotasi peran wajib dengan dua sampel uji berbeda (Sampel A dikerjakan penuh oleh Siswa 1 sementara Siswa 2 menjadi auditor K3/pencatat, lalu bertukar peran penuh pada Sampel B) disertai verifikasi tanda tangan pengamatan langsung oleh guru pada kedua sesi.", score: 1 },
                { text: "Memberikan satu nilai pasangan yang sama rata bagi kedua siswa asalkan hasil perhitungan konsentrasi akhir pada laporan tertulis sudah benar.", score: 0 },
                { text: "Menegur siswa yang duduk mencatat dan memintanya berdiri di sebelah temannya sampai seluruh proses titrasi sampel selesai.", score: 0 },
                { text: "Mengganti kerja berpasangan menjadi pekerjaan individu murni meskipun jumlah buret dan statif di laboratorium hanya tersedia separuh dari jumlah siswa.", score: 0 },
                { text: "Meminta setiap pasangan mengumpulkan satu foto swafoto (<em>selfie</em>) saat memegang buret sebagai bukti bahwa keduanya ikut bekerja.", score: 0 }
            ]),
            exp: "Rotasi peran terstruktur dengan sampel berbeda menjamin akuntabilitas kinerja individual (<em>individual accountability</em>) bahkan ketika keterbatasan peralatan mengharuskan siswa bekerja secara berpasangan.",
            cat: "Pedagogik SMK - Pengelolaan Kelas (Kounin & Disiplin Positif)"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS ANALISIS SOAL URAIAN & RUBRIK PENYEKORAN (EVALUASI PEMECAHAN MASALAH):</strong><br>Pak Reza menyusun soal uraian studi kasus analisis kelayakan usaha (perhitungan <em>NPV</em>, <em>IRR</em>, dan <em>Payback Period</em>) pada ujian akhir mata pelajaran Projek Kreatif dan Kewirausahaan. Ia menyadari bahwa beberapa siswa benar dalam menyusun rumus dan langkah arus kas bersih, tetapi melakukan kesalahan aritmetika kecil di baris akhir perhitungan. Agar penilaian bersifat adil, objektif, dan memiliki reliabilitas tinggi, pedoman penyekoran (<em>scoring rubric</em>) yang harus disusun Pak Reza adalah...",
            ans: "<strong>Pedoman Penyekoran Analitik Bertahap (<em>Partial Credit Scoring</em>)</strong> yang mengalokasikan bobot skor terpisah untuk ketepatan identifikasi arus kas, ketepatan pemilihan rumus kriteria investasi, akurasi langkah perhitungan, dan ketepatan interpretasi keputusan kelayakan usaha.",
            opts: cleanAndValidateOptions([
                { text: "<strong>Pedoman Penyekoran Analitik Bertahap (<em>Partial Credit Scoring</em>)</strong> yang mengalokasikan bobot skor terpisah untuk ketepatan identifikasi arus kas, ketepatan pemilihan rumus kriteria investasi, akurasi langkah perhitungan, dan ketepatan interpretasi keputusan kelayakan usaha.", score: 1 },
                { text: "<strong>Penyekoran Dikotomis Mutlak (Skor Penuh atau Nol)</strong> di mana jawaban dengan angka akhir yang meleset satu desimal langsung diberi skor nol tanpa melihat langkah kerjanya.", score: 0 },
                { text: "<strong>Penyekoran Berbasis Kesan Kerapian Tulisan</strong> di mana siswa yang menulis dengan rapi dan menggunakan penggaris mendapat tambahan sepuluh poin.", score: 0 },
                { text: "<strong>Penyekoran Relatif Peringkat Kelas</strong> di mana lima lembar jawaban terbaik diberi skor seratus dan lembar jawaban lainnya disesuaikan di bawahnya.", score: 0 },
                { text: "<strong>Penyekoran Tanpa Kunci Jawaban Baku</strong> agar guru memiliki fleksibilitas penuh dalam menghargai berbagai gaya penulisan argumen siswa.", score: 0 }
            ]),
            exp: "<em>Partial credit scoring</em> dalam rubrik analitik meningkatkan validitas konstruk dan reliabilitas penyekoran soal uraian pemecahan masalah karena menghargai penguasaan proses konseptual di samping ketelitian hasil akhir.",
            cat: "Pedagogik SMK - Analisis Butir Soal, Validitas & Reliabilitas"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS PTK - MEMBEDAKAN PTK DENGAN BEST PRACTICE GURU (INOVASI PEMBELAJARAN):</strong><br>Bu Sari telah berhasil menciptakan media permainan kartu simulasi rantai pasok (<em>supply chain card game</em>) yang terbukti efektif meningkatkan pemahaman siswa kelas XI Teknik Logistik tahun lalu. Tahun ini, ia ingin menulis karya tulis ilmiah untuk pengembangan profesi. Jika ia menulis laporan berbasis pengalaman keberhasilan yang sudah terjadi di masa lalu tanpa merancang siklus perbaikan tindakan baru yang diamati secara kolaboratif, maka karya ilmiah yang paling tepat disusun Bu Sari adalah...",
            ans: "<strong>Laporan Praktik Baik (<em>Best Practice</em>)</strong> yang mendeskripsikan situasi tantangan awal, strategi kreatif penerapan media kartu simulasi, hasil dampak yang dicapai, serta refleksi pembelajaran yang dapat direplikasi guru lain—bukan memaksakannya menjadi laporan PTK.",
            opts: cleanAndValidateOptions([
                { text: "<strong>Laporan Praktik Baik (<em>Best Practice</em>)</strong> yang mendeskripsikan situasi tantangan awal, strategi kreatif penerapan media kartu simulasi, hasil dampak yang dicapai, serta refleksi pembelajaran yang dapat direplikasi guru lain—bukan memaksakannya menjadi laporan PTK.", score: 1 },
                { text: "<strong>Laporan Penelitian Tindakan Kelas (PTK)</strong> dengan mengarang data observasi Siklus I dan Siklus II secara retrospektif agar memenuhi syarat format bab metodologi.", score: 0 },
                { text: "<strong>Tesis Penelitian Eksperimen Murni</strong> dengan mengklaim bahwa media kartu simulasi tersebut berlaku universal bagi seluruh jenjang pendidikan dasar hingga tinggi.", score: 0 },
                { text: "<strong>Modul Ajar Diktat</strong> yang hanya berisi aturan permainan kartu tanpa menyertakan analisis dampak pedagogis maupun refleksi keterbatasan media.", score: 0 },
                { text: "<strong>Artikel Opini Populer</strong> yang mengkritik rendahnya minat baca siswa SMK tanpa memaparkan bukti empiris keberhasilan media pembelajaran yang dibuat.", score: 0 }
            ]),
            exp: "Integritas ilmiah guru menuntut pemahaman perbedaan metodologis: PTK dilakukan secara prospektif melalui siklus perbaikan tindakan nyata di kelas, sedangkan pengalaman inovasi pembelajaran yang telah berhasil dilakukan didokumentasikan sebagai <em>Best Practice</em> (metode STAR: <em>Situation, Task, Action, Result</em>).",
            cat: "Pedagogik SMK - Refleksi Profesi & PTK"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS ASESMEN - PENCEGAHAN BIAS PENILAIAN / HALO EFFECT (PERHOTELAN):</strong><br>Saat menguji praktik tata hidang (<em>table manner & food service</em>) di kelas XI Perhotelan, Pak Hendra menyadari kecenderungan dirinya memberikan skor lebih tinggi pada aspek teknik membawa nampan (<em>carrying tray</em>) kepada siswa yang berpenampilan rapi dan ramah, meskipun posisi pegangan jari dan keseimbangan nampan siswa tersebut sebenarnya kurang tepat. Bias psikologis dalam penilaian yang disadari Pak Hendra dan cara mengendalikannya adalah...",
            ans: "<strong><em>Halo Effect</em></strong> (kesan positif pada satu atribut memengaruhi penilaian atribut lain yang tidak berkaitan); cara mengendalikannya adalah menilai secara terpisah per indikator rubrik analitik dan menutup identitas/kesan umum saat mengevaluasi aspek teknis spesifik.",
            opts: cleanAndValidateOptions([
                { text: "<strong><em>Halo Effect</em></strong> (kesan positif pada satu atribut memengaruhi penilaian atribut lain yang tidak berkaitan); cara mengendalikannya adalah menilai secara terpisah per indikator rubrik analitik dan menutup identitas/kesan umum saat mengevaluasi aspek teknis spesifik.", score: 1 },
                { text: "<strong><em>Central Tendency Bias</em></strong> (kecenderungan memberi nilai rata-rata tengah kepada semua siswa); cara mengendalikannya adalah memaksa sebaran nilai mengikuti kurva normal.", score: 0 },
                { text: "<strong><em>Severity Bias</em></strong> (kecenderungan memberi nilai terlalu rendah secara merata); cara mengendalikannya adalah menambahkan sepuluh poin bonus pada seluruh peserta ujian.", score: 0 },
                { text: "<strong><em>Recency Effect</em></strong> (hanya mengingat performa siswa yang tampil di urutan paling akhir); cara mengendalikannya adalah menguji siswa berdasarkan urutan abjad terbalik.", score: 0 },
                { text: "<strong><em>Contrast Effect</em></strong> (membandingkan siswa secara langsung dengan peserta sebelumnya); cara mengendalikannya adalah menguji seluruh siswa dalam satu waktu serentak.", score: 0 }
            ]),
            exp: "<em>Halo effect</em> terjadi ketika kesan umum (seperti keramahan atau kerapian) membiaskan penilaian objektivitas kriteria teknis lainnya. Penggunaan rubrik analitik berbasis deskriptor perilaku meminimalkan bias subjektif penilai.",
            cat: "Pedagogik SMK - Asesmen & Evaluasi Pembelajaran"
        },
        {
            type: "BINARY",
            q: "<strong>STUDI KASUS SINTESIS HOLISTIK - PENGELOLAAN KELAS, ASESMEN, & REFLEKSI PROFESI (TEKNIK OTOMASI INDUSTRI):</strong><br>Pada akhir semester, Bu Ratna melakukan evaluasi menyeluruh terhadap pembelajaran pemrograman PLC (<em>Programmable Logic Controller</em>) di kelas XI Teknik Otomasi Industri. Ia memadukan: (1) penataan prosedur kerja bengkel berbasis kesepakatan positif dan pemantauan aktif <em>withitness</em> selama praktik; (2) asesmen autentik berbasis rubrik analitik kinerja dan validasi instrumen bersama praktisi industri; serta (3) pelaksanaan Penelitian Tindakan Kelas kolaboratif bersama rekan MGMP untuk mengatasi miskonsepsi pengkabelan sensor input-output. Praktik profesional Bu Ratna tersebut mencerminkan...",
            ans: "Kompetensi pedagogik dan profesional guru SMK yang utuh, di mana pengelolaan kelas yang kondusif, asesmen autentik yang valid dan reliabel, serta refleksi berbasis riset tindakan saling bersinergi menjamin mutu lulusan vokasi.",
            opts: cleanAndValidateOptions([
                { text: "Kompetensi pedagogik dan profesional guru SMK yang utuh, di mana pengelolaan kelas yang kondusif, asesmen autentik yang valid dan reliabel, serta refleksi berbasis riset tindakan saling bersinergi menjamin mutu lulusan vokasi.", score: 1 },
                { text: "Beban administratif berlebih yang menghambat fokus utama guru dalam menyampaikan materi teori kelistrikan industri di depan kelas.", score: 0 },
                { text: "Penerapan standar evaluasi normatif yang bertujuan menyaring hanya sepuluh persen siswa terbaik untuk diluluskan pada uji kompetensi.", score: 0 },
                { text: "Ketergantungan penuh guru sekolah terhadap asesor eksternal industri dalam merancang perangkat ajar dan menegakkan disiplin bengkel.", score: 0 },
                { text: "Pemisahan tegas antara kegiatan pengelolaan ketertiban kelas, pengukuran hasil belajar, dan pengembangan keprofesian guru.", score: 0 }
            ]),
            exp: "Keunggulan pendidikan vokasi bertumpu pada ekosistem pembelajaran yang aman dan berbudaya industri (pengelolaan kelas), pengukuran kompetensi yang akurat dan adil (asesmen valid-reliabel), serta budaya perbaikan berkelanjutan oleh guru reflektif (PTK & komunitas belajar).",
            cat: "Pedagogik SMK - Sintesis Pedagogik & Profesional"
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
