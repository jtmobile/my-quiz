        function loadTWK(){ 
        // SOAL TWK PANCASILA: Penilaian Benar = 1, Salah = 0
            const soalpancasila = [
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Sila 1)",
                    q: `Sebagai seorang Guru ASN di daerah multikultural, Pak Ahmad mendapati beberapa peserta didik meminta izin untuk beribadah di tengah pelaksanaan kegiatan pembelajaran ekstrakurikuler. Sikap Pak Ahmad yang mencerminkan pengamalan Pancasila Sila Pertama adalah...`,
                    ans: "Memberikan izin serta menyesuaikan jadwal penutupan kegiatan agar semua siswa dapat beribadah tepat waktu",
                    opts: [
                        { text: "Memberikan izin serta menyesuaikan jadwal penutupan kegiatan agar semua siswa dapat beribadah tepat waktu", score: 1 },
                        { text: "Menolak izin karena kegiatan ekstrakurikuler telah disepakati bersama seluruh orang tua", score: 0 },
                        { text: "Meminta peserta didik menunda ibadahnya sampai seluruh rangkaian ekstrakurikuler selesai", score: 0 },
                        { text: "Menyerahkan keputusan kepada ketua OSIS tanpa memberikan bimbingan toleransi beragama", score: 0 },
                        { text: "Meminta peserta didik memilih antara melanjutkan ekstrakurikuler atau menjalankan kewajiban ibadah", score: 0 }
                    ],
                    exp: `Sila Pertama (Ketuhanan Yang Maha Esa) menjamin kebebasan beragama dan menjalankan ibadah sesuai keyakinan masing-masing. Sikap akomodatif Pak Ahmad menunjukkan penghormatan atas hak beribadah tanpa mengorbankan ketertiban kegiatan.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Sila 2)",
                    q: `Seorang Tenaga Kependidikan (Tendik) bertugas mengelola sistem keuangan operasional sekolah. Ketika terjadi krisis finansial internal, ia menolak usulan komite sekolah untuk menaikkan sumbangan secara sepihak dan memilih melakukan penghematan serta transparansi anggaran. Tindakan ini merupakan cerminan Sila Kedua Pancasila dalam hal...`,
                    ans: "Menjelmakan keadilan kemanusiaan dan menjunjung tinggi norma moralitas dalam mengelola hak publik",
                    opts: [
                        { text: "Menjelmakan keadilan kemanusiaan dan menjunjung tinggi norma moralitas dalam mengelola hak publik", score: 1 },
                        { text: "Memperkuat posisi tawar tendik di depan kepala sekolah demi stabilitas operasional", score: 0 },
                        { text: "Mengutamakan kepentingan pemangku kepentingan utama di atas kepuasan orang tua murid", score: 0 },
                        { text: "Menunjukkan supremasi birokrasi sekolah atas komite dan masyarakat sekitar", score: 0 },
                        { text: "Menghindari konflik personal dengan rekan kerja dalam penyusunan Laporan Pertanggungjawaban (LPJ)", score: 0 }
                    ],
                    exp: `Sila Kedua (Kemanusiaan yang Adil dan Beradab) menekankan perlakuan manusiawi, adil, moralitas tinggi, serta pencegahan tindakan sewenang-wenang yang memberatkan masyarakat.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Sila 3)",
                    q: `Dalam memperingati Hari Pendidikan Nasional, sebuah sekolah negeri mewajibkan seluruh jajaran guru dan staf memperagakan pakaian adat dari berbagai provinsi di Indonesia. Pengadaan kostum tidak dibebankan kepada masing-masing individu melainkan memanfaatkan kas kebudayaan sekolah. Kegiatan ini merupakan wujud Sila Ketiga Pancasila yang bertujuan...`,
                    ans: "Menumbuhkan rasa bangga terhadap keberagaman budaya bangsa dan mempererat persatuan nasional",
                    opts: [
                        { text: "Menumbuhkan rasa bangga terhadap keberagaman budaya bangsa dan mempererat persatuan nasional", score: 1 },
                        { text: "Meningkatkan persaingan antar daerah dalam memamerkan kemewahan pakaian adat tradisional", score: 0 },
                        { text: "Mengikuti instruksi kedinasan pusat tanpa memperhatikan konteks kearifan lokal sekolah", score: 0 },
                        { text: "Mempromosikan industri pariwisata daerah agar pendapatan sekolah meningkat", score: 0 },
                        { text: "Mengganti pakaian seragam dinas harian agar penampilan instansi terlihat lebih segar", score: 0 }
                    ],
                    exp: `Sila Ketiga (Persatuan Indonesia) menggarisbawahi penghargaan terhadap keberagaman budaya (Bhinneka Tunggal Ika) sebagai perekat kebangsaan dan identitas nasional.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Sila 4)",
                    q: `Dalam rapat penyusunan Kurikulum Operasional Satuan Pendidikan (KOSP), tim perumus mengalami perbedaan pendapat secara tajam mengenai metode penilaian akhir. Kepala sekolah menghentikan perdebatan dengan membuka sesi dialog interaktif dan musyawarah hingga tercapai kesepakatan bersama. Tindakan ini memuat nilai Sila Keempat Pancasila yaitu...`,
                    ans: "Mengutamakan musyawarah mufakat dengan asas kebersamaan dan menghargai pendapat anggota",
                    opts: [
                        { text: "Mengutamakan musyawarah mufakat dengan asas kebersamaan dan menghargai pendapat anggota", score: 1 },
                        { text: "Menggunakan kewenangan mutlak kepala sekolah untuk memutus perkara secara sepihak", score: 0 },
                        { text: "Mengambil suara terbanyak (voting) secara terburu-buru tanpa mendengar argumen minoritas", score: 0 },
                        { text: "Menyerahkan keputusan rapat kepada instansi dinas pendidikan tingkat daerah", score: 0 },
                        { text: "Menunda penetapan kurikulum hingga waktu yang tidak ditentukan demi menghindari konflik", score: 0 }
                    ],
                    exp: `Sila Keempat menekankan pengambilan keputusan bersama melalui musyawarah mufakat, menghormati setiap gagasan tanpa adanya pemaksaan kehendak.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Sila 5)",
                    q: `Seorang Tendik di bagian laboratorium komputer sekolah memastikan seluruh siswa, baik yang mampu maupun kurang mampu secara ekonomi, mendapatkan durasi akses fasilitas internet dan perangkat komputer yang sama tanpa diskriminasi. Prinsip keberadaan fasilitas ini selaras dengan Sila Kelima Pancasila yaitu...`,
                    ans: "Mewujudkan keadilan sosial dengan menjamin kesetaraan hak akses pelayanan publik bagi seluruh warga",
                    opts: [
                        { text: "Mewujudkan keadilan sosial dengan menjamin kesetaraan hak akses pelayanan publik bagi seluruh warga", score: 1 },
                        { text: "Memberikan keistimewaan kepada siswa berprestasi untuk menguasai laboratorium secara penuh", score: 0 },
                        { text: "Membatasi akses siswa tertentu guna menghemat pengeluaran daya listrik dan internet sekolah", score: 0 },
                        { text: "Menyerahkan operasional lab kepada pihak ketiga agar biaya perawatan dapat diminimalkan", score: 0 },
                        { text: "Mewajibkan siswa membayar biaya sewa tambahan untuk menutupi biaya operasional laboratorium", score: 0 }
                    ],
                    exp: `Sila Kelima (Keadilan Sosial bagi Seluruh Rakyat Indonesia) menuntut keadilan, kesetaraan hak, dan ketiadaan perlakuan diskriminatif dalam pelayanan publik pendidikan.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Sila 2)",
                    q: `Ketika terjadi bencana alam gempa bumi di suatu daerah, persatuan guru se-kabupaten menggalang dana bantuan kemanusiaan serta mengirimkan tenaga sukarelawan untuk mengajar di pengungsian. Sikap solider ini mengintegrasikan nilai Pancasila khususnya persaudaraan kemanusiaan yang berlandaskan Sila...`,
                    ans: "Kedua, karena berorientasi pada nilai kemanusiaan, empati, dan penanggulangan penderitaan sesama",
                    opts: [
                        { text: "Kedua, karena berorientasi pada nilai kemanusiaan, empati, dan penanggulangan penderitaan sesama", score: 1 },
                        { text: "Pertama, karena penggalangan dana dilakukan di lingkungan tempat ibadah saja", score: 0 },
                        { text: "Keempat, karena keputusan mengirimkan relawan ditetapkan berdasarkan keputusan dewan pengawas", score: 0 },
                        { text: "Kelima, karena bantuan dialokasikan khusus untuk membangun infrastruktur fisik gedung", score: 0 },
                        { text: "Ketiga, karena bantuan hanya ditujukan kepada warga yang beretnis sama", score: 0 }
                    ],
                    exp: `Aksi kemanusiaan, empati terhadap bencana, dan upaya meringankan beban sesama manusia merupakan inti dari Sila Kedua Pancasila.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Integritas)",
                    q: `Seorang ASN Guru menolak keras tawaran gratifikasi dari orang tua murid yang menginginkan anaknya dinaikkan nilainya agar bisa lolos ke perguruan tinggi negeri. Sikap guru tersebut berpegang teguh pada prinsip integritas Pancasila yang mencerminkan...`,
                    ans: "Kejujuran moral serta pemenuhan kewajiban adil tanpa mencederai hak siswa lain (Sila 2 & 5)",
                    opts: [
                        { text: "Kejujuran moral serta pemenuhan kewajiban adil tanpa mencederai hak siswa lain (Sila 2 & 5)", score: 1 },
                        { text: "Upaya menjaga nama baik pribadi agar terhindar dari sanksi administratif kedinasan semata", score: 0 },
                        { text: "Ketakutan akan dilaporkan oleh rekan kerja sesama guru ke inspektorat daerah", score: 0 },
                        { text: "Kepatuhan pasif terhadap imbauan edaran kepala sekolah mengenai larangan korupsi", score: 0 },
                        { text: "Keinginan untuk menaikkan reputasi pribadi di mata kepala dinas pendidikan", score: 0 }
                    ],
                    exp: `Menolak gratifikasi dan menjaga keadilan evaluasi siswa mencerminkan kebiasaan moral yang adil (Sila 2) dan pemberian hak belajar yang setara tanpa kecurangan (Sila 5).`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Sila 4)",
                    q: `Penyusunan visi dan misi satuan pendidikan yang melibatkan peran aktif tokoh masyarakat, alumni, organisasi pemuda, dan orang tua murid tanpa memandang latar belakang sosial merupakan implementasi Sila...`,
                    ans: "Keempat, karena mengedepankan partisipasi inklusif dan kebebasan berpendapat dalam musyawarah",
                    opts: [
                        { text: "Keempat, karena mengedepankan partisipasi inklusif dan kebebasan berpendapat dalam musyawarah", score: 1 },
                        { text: "Pertama, karena rapat diawali dan diakhiri dengan doa bersama lintas agama", score: 0 },
                        { text: "Ketiga, karena penggunaan bahasa resmi Indonesia diwajibkan sepanjang sesi acara", score: 0 },
                        { text: "Kedua, karena panitia memberikan penataan tempat duduk yang nyaman bagi seluruh peserta", score: 0 },
                        { text: "Kelima, karena seluruh peserta rapat mendapatkan cinderamata dari pihak sekolah", score: 0 }
                    ],
                    exp: `Partisipasi publik, inklusivitas suara warga, dan perumusan arah kebijakan lewat dialog merupakan manifestasi esensial Sila Keempat Pancasila.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Sila 3)",
                    q: `Dalam pembelajaran Bahasa Indonesia, Ibu Rita mewajibkan murid-muridnya mengutamakan penggunaan bahasa Indonesia yang baik dan benar sebelum mempelajari bahasa asing. Kebijakan pembelajaran ini memupuk semangat Sila Ketiga Pancasila yaitu...`,
                    ans: "Menjaga bahasa nasional sebagai sarana pemersatu bangsa dan kebanggaan identitas nasional",
                    opts: [
                        { text: "Menjaga bahasa nasional sebagai sarana pemersatu bangsa dan kebanggaan identitas nasional", score: 1 },
                        { text: "Menutup diri dari perkembangan pergaulan internasional dan ilmu pengetahuan global", score: 0 },
                        { text: "Menilai bahasa daerah kurang memiliki nilai estetika dibandingkan bahasa nasional", score: 0 },
                        { text: "Membatasi daya saing peserta didik dalam menghadapi kompetisi global di masa depan", score: 0 },
                        { text: "Menjalankan kurikulum formal secara kaku tanpa mempertimbangkan variasi metode", score: 0 }
                    ],
                    exp: `Bahasa Indonesia merupakan salah satu identitas pemersatu bangsa. Mengutamakannya di atas bahasa asing adalah wujud kecintaan tanah air (Sila 3).`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Sila 5)",
                    q: `Seorang Tendik perpustakaan menyusun program keliling baca gratis ke desa-desa terisolasi di sekitar sekolah pada hari libur. Program ini terinspirasi dari semangat pengabdian Pancasila untuk...`,
                    ans: "Pemerataan kesempatan memperoleh ilmu pengetahuan dan pemerataan keadilan sosial (Sila 5)",
                    opts: [
                        { text: "Pemerataan kesempatan memperoleh ilmu pengetahuan dan pemerataan keadilan sosial (Sila 5)", score: 1 },
                        { text: "Mencari simpati masyarakat agar terliput oleh media massa nasional", score: 0 },
                        { text: "Memenuhi jam kerja tambahan demi mendapatkan insentif finansial dari dinas", score: 0 },
                        { text: "Mengurangi stok buku tua di perpustakaan agar ruangan terlihat lebih luas", score: 0 },
                        { text: "Mengganti tugas pokok administrasi harian yang belum terselesaikan di kantor", score: 0 }
                    ],
                    exp: `Memberikan akses literasi merata bagi warga kurang terjangkau merupakan wujud nyata keadilan sosial bagi seluruh rakyat Indonesia (Sila 5).`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Sila 4)",
                    q: `Ketika terjadi sengketa hasil pemilihan ketua OSIS, para calon guru pendamping tidak langsung membatalkan hasil suara, melainkan mengundang seluruh calon untuk berdiskusi secara terbuka dan transparan. Tindakan ini menjunjung nilai Pancasila Sila...`,
                    ans: "Keempat, yaitu menyelesaikan perbedaan pendapat secara damai melalui musyawarah",
                    opts: [
                        { text: "Keempat, yaitu menyelesaikan perbedaan pendapat secara damai melalui musyawarah", score: 1 },
                        { text: "Pertama, yaitu mempercayakan hasil akhir pada takdir dan ketetapan Tuhan semata", score: 0 },
                        { text: "Kedua, yaitu memberikan pengampunan atas pelanggaran aturan pemilihan yang terjadi", score: 0 },
                        { text: "Ketiga, yaitu memaksa salah satu calon mengalah demi menghentikan kegaduhan sekolah", score: 0 },
                        { text: "Kelima, yaitu membagi masa jabatan OSIS secara bergantian di antara para calon", score: 0 }
                    ],
                    exp: `Musyawarah secara terbuka dan transparan untuk menyelesaikan sengketa merupakan pengamalan prinsip demokrasi Pancasila pada Sila Keempat.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Sila 2 & 5)",
                    q: `Seorang guru matematika mengajarkan konsep persamaan kuadrat \\( ax^2 + bx + c = 0 \\) dengan memberikan bimbingan ekstra bagi siswa yang mengalami hambatan belajar tanpa dipungut biaya tambahan. Sikap dedikasi guru ini mencerminkan Sila...`,
                    ans: "Kedua dan Kelima, yaitu sikap perlakuan adil beradab dan pemerataan hak bimbingan belajar",
                    opts: [
                        { text: "Kedua dan Kelima, yaitu sikap perlakuan adil beradab dan pemerataan hak bimbingan belajar", score: 1 },
                        { text: "Pertama dan Ketiga, yaitu kepatuhan pada dogma serta pembauran budaya kelas", score: 0 },
                        { text: "Keempat, yaitu penentuan nilai lulus berdasar hasil pemungutan suara kelas", score: 0 },
                        { text: "Pertama, yaitu meyakini bahwa kecerdasan siswa sepenuhnya murni takdir", score: 0 },
                        { text: "Ketiga, yaitu memprioritaskan siswa yang berasal dari suku daerah yang sama", score: 0 }
                    ],
                    exp: `Memberikan perhatian beradab sesuai kebutuhan siswa (Sila 2) serta memastikan setiap siswa berhak mendapatkan pemahaman ilmu secara setara (Sila 5).`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Integritas ASN)",
                    q: `Sikap ASN Tendik yang selalu menjaga rahasia negara, dokumen privasi siswa, serta integritas data ujian nasional dari kebocoran merupakan penerapan Pancasila dalam ranah...`,
                    ans: "Tanggung jawab moral dan integritas jabatan demi keadilan dan ketertiban nasional",
                    opts: [
                        { text: "Tanggung jawab moral dan integritas jabatan demi keadilan dan ketertiban nasional", score: 1 },
                        { text: "Formalitas pekerjaan guna menghindari sanksi pidana UU ITE", score: 0 },
                        { text: "Usaha menyembunyikan kelemahan tata kelola administrasi internal sekolah", score: 0 },
                        { text: "Sikap acuh tak acuh terhadap permintaan informasi terbuka dari masyarakat", score: 0 },
                        { text: "Persaingan antar instansi sekolah dalam perebutan predikat terbaik", score: 0 }
                    ],
                    exp: `Menjaga kerahasiaan dan integritas dokumen publik menunjukkan kesadaran berbangsa, bermoral (Sila 2), dan menjaga keadilan tata kelola hukum (Sila 5).`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Sila 2 & 5)",
                    q: `Penerapan kurikulum berbasis inklusi yang menerima peserta didik berkebutuhan khusus (ABK) untuk belajar bersama siswa regular di sekolah umum merupakan manifestasi Sila...`,
                    ans: "Kemanusiaan yang Adil dan Beradab (Sila 2) dan Keadilan Sosial (Sila 5)",
                    opts: [
                        { text: "Kemanusiaan yang Adil dan Beradab (Sila 2) dan Keadilan Sosial (Sila 5)", score: 1 },
                        { text: "Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan (Sila 4) saja", score: 0 },
                        { text: "Ketuhanan Yang Maha Esa (Sila 1) dan Persatuan Indonesia (Sila 3)", score: 0 },
                        { text: "Persatuan Indonesia (Sila 3) tanpa melibatkan aspek keadilan sosial", score: 0 },
                        { text: "Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan (Sila 4) dan Sila 1", score: 0 }
                    ],
                    exp: `Pendidikan inklusif menghargai martabat manusia tanpa diskriminasi (Sila 2) dan memberikan hak pendidikan yang setara bagi seluruh warga (Sila 5).`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Sila 3)",
                    q: `Ketika terjadi perselisihan pendapat di media sosial mengenai isu SARA yang memicu ketegangan antar warga sekolah, tindakan Guru ASN yang paling tepat sesuai nilai Pancasila adalah...`,
                    ans: "Menginisiasi literasi digital damai dan mengajak seluruh warga sekolah menjaga persatuan serta tidak menyebar hoaks",
                    opts: [
                        { text: "Menginisiasi literasi digital damai dan mengajak seluruh warga sekolah menjaga persatuan serta tidak menyebar hoaks", score: 1 },
                        { text: "Mendukung salah satu pihak yang berasal dari kelompok mayoritas demi ketenangan", score: 0 },
                        { text: "Melaporkan semua akun siswa ke pihak kepolisian tanpa ada tindakan edukasi awal", score: 0 },
                        { text: "Membisaukan diri dan berpura-pura tidak tahu karena hal itu terjadi di luar jam sekolah", score: 0 },
                        { text: "Membuat unggahan tandingan yang menyudutkan salah satu kelompok etnis", score: 0 }
                    ],
                    exp: `Menjaga kedamaian, persatuan (Sila 3), serta memberikan edukasi beradab (Sila 2) di media sosial merupakan bentuk pengamalan Pancasila masa kini.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Sila 5)",
                    q: `Upaya pembentukan koperasi sekolah yang dikelola secara kekeluargaan oleh para guru dan tendik guna kesejahteraan bersama adalah bentuk pengamalan Pancasila khususnya Sila...`,
                    ans: "Kelima, yaitu usaha bersama berazas kekeluargaan untuk keadilan ekonomi seluruh anggota",
                    opts: [
                        { text: "Kelima, yaitu usaha bersama berazas kekeluargaan untuk keadilan ekonomi seluruh anggota", score: 1 },
                        { text: "Pertama, karena kegiatan transaksi diawali dengan doa bersama", score: 0 },
                        { text: "Kedua, karena barang yang dijual hanya produk-produk buatan luar negeri", score: 0 },
                        { text: "Ketiga, karena anggota koperasi dibatasi untuk suku tertentu saja", score: 0 },
                        { text: "Keempat, karena keuntungan koperasi seluruhnya diserahkan kepada pimpinan", score: 0 }
                    ],
                    exp: `Koperasi sebagai wujud perekonomian berazas kekeluargaan dan gotong royong mencerminkan nilai utama Sila Kelima Pancasila.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Sila 4)",
                    q: `Seorang kepala sekolah senantiasa mendengarkan aspirasi dari para guru honorer terkait perbaikan sarana kerja sebelum menetapkan Anggaran Pendapatan dan Belanja Sekolah (RAPBS). Sikap kepala sekolah ini memuat prinsip Pancasila yaitu...`,
                    ans: "Kepemimpinan yang demokratis dan menghargai kesetaraan suara dalam musyawarah (Sila 4)",
                    opts: [
                        { text: "Kepemimpinan yang demokratis dan menghargai kesetaraan suara dalam musyawarah (Sila 4)", score: 1 },
                        { text: "Pencitraan pribadi demi memperpanjang masa jabatan sebagai kepala sekolah", score: 0 },
                        { text: "Sikap ragu-ragu dalam mengambil keputusan eksekutif organisasi", score: 0 },
                        { text: "Upaya menghindari penolakan laporan keuangan dari pihak dinas daerah", score: 0 },
                        { text: "Tindakan formalitas agar proses akreditasi sekolah mendapatkan nilai A", score: 0 }
                    ],
                    exp: `Mendengarkan aspirasi bawahan dan mengedepankan keterbukaan musyawarah merupakan wujud kepemimpinan demokratis berlandaskan Sila Keempat.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Sila 3)",
                    q: `Sikap bangga dan utuh terhadap penggunaan produk karya anak bangsa, seperti menggunakan batik lokal saat mengajar dan membeli bahan ajar terbitan dalam negeri, merupakan representasi dari Sila...`,
                    ans: "Ketiga, sebagai wujud nasionalisme dan cinta tanah air",
                    opts: [
                        { text: "Ketiga, sebagai wujud nasionalisme dan cinta tanah air", score: 1 },
                        { text: "Pertama, sebagai wujud rasa syukur atas karunia keanekaragaman alam", score: 0 },
                        { text: "Kedua, sebagai perlakuan adil terhadap produsen lokal semata", score: 0 },
                        { text: "Keempat, sebagai pelaksanaan hasil keputusan rapat dewan guru", score: 0 },
                        { text: "Kelima, sebagai bentuk pembatasan atas hak transaksi barang asing", score: 0 }
                    ],
                    exp: `Mencintai dan mengutamakan produk dalam negeri adalah bentuk konkret dari semangat nasionalisme yang terkandung pada Sila Ketiga Pancasila.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Musyawarah & Persatuan)",
                    q: `Seorang Tendik di bagian kesiswaan mendapati dua kelompok siswa berselisih paham karena perbedaan latar belakang budaya. Langkah penyelesaian berlandaskan Pancasila yang paling tepat adalah...`,
                    ans: "Memfasilitasi ruang mediasi yang adil, menanamkan pentingnya tenggang rasa dan persatuan bangsa",
                    opts: [
                        { text: "Memfasilitasi ruang mediasi yang adil, menanamkan pentingnya tenggang rasa dan persatuan bangsa", score: 1 },
                        { text: "Memberikan sanksi keluarnya kedua kelompok siswa dari sekolah tanpa klarifikasi", score: 0 },
                        { text: "Membela kelompok siswa yang berasal dari daerah yang sama dengan tendik tersebut", score: 0 },
                        { text: "Membiarkan perselisihan tersebut mereda dengan sendirinya tanpa intervensi", score: 0 },
                        { text: "Menyerahkan seluruh kasus pertikaian kepada aparat kepolisian tanpa penanganan sekolah", score: 0 }
                    ],
                    exp: `Mediasi yang adil (Sila 4), berperilaku santun beradab (Sila 2), dan merekatkan persatuan (Sila 3) merupakan penyelesaian komprehensif berdasar Pancasila.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Sila 2)",
                    q: `Dalam sebuah ujian tengah semester, seorang guru mendapati salah satu siswa berbuat curang dengan menggunakan bantuan kecerdasan buatan. Tindakan edukatif guru yang mencerminkan pembinaan moral Pancasila adalah...`,
                    ans: "Memberikan pembinaan integritas, menjelaskan dampak ketidakjujuran, serta memberikan kesempatan ujian susulan secara jujur",
                    opts: [
                        { text: "Memberikan pembinaan integritas, menjelaskan dampak ketidakjujuran, serta memberikan kesempatan ujian susulan secara jujur", score: 1 },
                        { text: "Mengumumkan kecurangan siswa di hadapan seluruh peserta upacara bendera", score: 0 },
                        { text: "Langsung memberikan nilai nol permanent tanpa memberikan hak klarifikasi siswa", score: 0 },
                        { text: "Mendiamkan kejadian tersebut karena takut mendapatkan protes dari orang tua siswa", score: 0 },
                        { text: "Meminta siswa tersebut membayar denda berupa peralatan kebersihan kelas", score: 0 }
                    ],
                    exp: `Pembinaan moral beradab (Sila 2) yang memadukan ketegasan integritas dengan edukasi mendidik selaras dengan jiwa Pancasila.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Gotong Royong)",
                    q: `Seorang Tendik senior rela meluangkan waktu setelah jam kerja untuk memberikan pelatihan sistem pengisian Rapor Digital kepada guru-guru sepuh yang belum terbiasa dengan teknologi. Tindakan ini mencerminkan semangat Pancasila yaitu...`,
                    ans: "Gotong royong, kepedulian sosial, dan perlakuan saling menghormati (Sila 2 & 5)",
                    opts: [
                        { text: "Gotong royong, kepedulian sosial, dan perlakuan saling menghormati (Sila 2 & 5)", score: 1 },
                        { text: "Upaya mencari perhatian pimpinan demi kenaikan pangkat lebih cepat", score: 0 },
                        { text: "Pelaksanaan kewajiban tertulis sesuai dokumen Standar Operasional Prosedur (SOP)", score: 0 },
                        { text: "Bentuk persaingan antar staf tendik dalam penguasaan aplikasi sekolah", score: 0 },
                        { text: "Tindakan formalitas demi memenuhi jam kehadiran di kantor", score: 0 }
                    ],
                    exp: `Saling membantu rekan kerja (gotong royong) dan memfasilitasi pemahaman teknologi secara inklusif merupakan manifestasi Sila Kedua dan Kelima.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Sila 3)",
                    q: `Pernyataan di bawah ini yang PALING MENCOCOKKAN antara nilai luhur Sila Ketiga Pancasila dengan tindakan nyata seorang ASN Guru di dalam kelas adalah...`,
                    ans: "Menggunakan contoh-contoh keberagaman budaya dari seluruh pelosok Nusantara dalam materi pembelajaran",
                    opts: [
                        { text: "Menggunakan contoh-contoh keberagaman budaya dari seluruh pelosok Nusantara dalam materi pembelajaran", score: 1 },
                        { text: "Mewajibkan siswa berdoa menurut keyakinan agama mayoritas sebelum pelajaran dimulai", score: 0 },
                        { text: "Mengadakan pemungutan suara untuk menentukan tempat duduk siswa setiap minggu", score: 0 },
                        { text: "Memberikan nilai tinggi hanya kepada siswa yang paling aktif bertanya di kelas", score: 0 },
                        { text: "Menyusun tata tertib kelas secara mandiri tanpa melibatkan aspirasi para murid", score: 0 }
                    ],
                    exp: `Memasukkan nilai keberagaman Nusantara ke dalam ruang kelas menumbuhkan semangat kebhinekaan dan persatuan Indonesia (Sila 3).`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Sila 3)",
                    q: `Seorang Guru Sekolah Dasar mengajarkan lagu-lagu daerah dan lagu nasional kepada siswa dari berbagai latar belakang budaya. Tujuan utama kegiatan ini dalam konteks pengukuhan wawasan kebangsaan adalah...`,
                    ans: "Memupuk kecintaan terhadap tanah air serta memperkuat integrasi nasional sejak dini",
                    opts: [
                        { text: "Memupuk kecintaan terhadap tanah air serta memperkuat integrasi nasional sejak dini", score: 1 },
                        { text: "Menyiapkan kelompok paduan suara untuk perlombaan tingkat kecamatan semata", score: 0 },
                        { text: "Mengisi waktu luang jam pelajaran yang kosong karena perubahan jadwal", score: 0 },
                        { text: "Menggantikan materi pelajaran seni budaya yang dirasa terlalu sulit bagi siswa", score: 0 },
                        { text: "Menunjukkan keunggulan lagu daerah tempat sekolah berdiri di banding daerah lain", score: 0 }
                    ],
                    exp: `Pengenalan seni budaya nasional membentuk fondasi kecintaan tanah air dan integrasi bangsa (Sila 3).`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Sila 4)",
                    q: `Ketika menyusun rancangan Anggaran Kegiatan Sekolah, terjadi perdebatan mengenai prioritas alokasi dana antara renovasi perpustakaan dan perbaikan lapangan olahraga. Langkah berlandaskan Sila Keempat yang diambil adalah...`,
                    ans: "Mengadakan musyawarah terbuka bersama dewan guru, tendik, dan perwakilan orang tua untuk menyepakati alokasi prioritas",
                    opts: [
                        { text: "Mengadakan musyawarah terbuka bersama dewan guru, tendik, dan perwakilan orang tua untuk menyepakati alokasi prioritas", score: 1 },
                        { text: "Menentukan alokasi dana berdasarkan selera pribadi kepala sekolah", score: 0 },
                        { text: "Membagi dua dana secara rata tanpa mempertimbangkan urgensi kebutuhan sekolah", score: 0 },
                        { text: "Membatalkan kedua program pembangunan tersebut demi menghindari ketegangan", score: 0 },
                        { text: "Menyerahkan seluruh dana kepada komite sekolah untuk dikelola secara independen", score: 0 }
                    ],
                    exp: `Pengambilan keputusan berbasis musyawarah bersama seluruh pemangku kepentingan merupakan esensi Sila Keempat Pancasila.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Patriotisme)",
                    q: `Seorang Guru ASN di daerah perbatasan menolak tawaran mengajar di sekolah swasta elit luar negeri dengan gaji berlipat ganda karena merasa bertanggung jawab membina anak-anak bangsa di pelosok negeri. Sikap ini berlandaskan Sila...`,
                    ans: "Ketiga, yaitu wujud pengabdian, jiwa patriotisme, dan kebanggaan membela tanah air",
                    opts: [
                        { text: "Ketiga, yaitu wujud pengabdian, jiwa patriotisme, dan kebanggaan membela tanah air", score: 1 },
                        { text: "Pertama, karena keyakinan bahwa bekerja di luar negeri melanggar ketetapan agama", score: 0 },
                        { text: "Kedua, karena rasa takut tidak mampu beradaptasi dengan budaya asing", score: 0 },
                        { text: "Keempat, karena adanya larangan mutlak dari instruksi dinas pendidikan lokal", score: 0 },
                        { text: "Kelima, karena ketidakpastian jaminan pensiun di sekolah swasta luar negeri", score: 0 }
                    ],
                    exp: `Mengutamakan kepentingan pengabdian bangsa dan negara di atas keuntungan pribadi merupakan manifestasi patriotisme (Sila 3).`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Bhinneka Tunggal Ika)",
                    q: `Prinsip 'Bhinneka Tunggal Ika' yang tercantum pada lambang negara Garuda Pancasila berfungsi sebagai pilar pendukung Sila Ketiga. Tindakan Tendik dalam menerapkan prinsip ini di area pelayanan publik sekolah adalah...`,
                    ans: "Melayani setiap tamu dan orang tua siswa dengan keramahan dan kualitas yang sama tanpa melihat latar belakang",
                    opts: [
                        { text: "Melayani setiap tamu dan orang tua siswa dengan keramahan dan kualitas yang sama tanpa melihat latar belakang", score: 1 },
                        { text: "Mendahulukan pelayanan kepada tokoh masyarakat yang memiliki pengaruh politik lokal", score: 0 },
                        { text: "Memberikan syarat administrasi yang lebih rumit bagi pendatang dari luar daerah", score: 0 },
                        { text: "Membatasi jumlah pelayanan harian khusus untuk warga dari kelompok etnis minoritas", score: 0 },
                        { text: "Meminta biaya administrasi tambahan kepada orang tua yang mampu secara ekonomi", score: 0 }
                    ],
                    exp: `Bhinneka Tunggal Ika dalam Sila Ketiga mewajibkan pelayanan publik yang inklusif, adil, dan nondiskriminatif bagi seluruh komponen bangsa.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Nilai Kerakyatan)",
                    q: `Pancasila sebagai dasar negara mengandung nilai kerakyatan. Manakah dari pernyataan berikut yang PALING TEPAT menggambarkan pelaksanaan nilai kerakyatan dalam lingkungan organisasi sekolah?`,
                    ans: "Setiap kebijakan sekolah dirumuskan melalui dialog interaktif dan menghargai masukan minoritas",
                    opts: [
                        { text: "Setiap kebijakan sekolah dirumuskan melalui dialog interaktif dan menghargai masukan minoritas", score: 1 },
                        { text: "Keputusan akhir sekolah ditentukan oleh suara terbanyak tanpa mempertimbangkan argumen pembanding", score: 0 },
                        { text: "Kepala sekolah memiliki kewenangan tak terbatas dalam menentukan tata tertib tanpa rapat", score: 0 },
                        { text: "Guru dibebaskan membuat aturan sendiri-sendiri di dalam kelas tanpa koordinasi", score: 0 },
                        { text: "Kebijakan sekolah sepenuhnya diserahkan kepada keputusan wali murid melalui grup percakapan", score: 0 }
                    ],
                    exp: `Nilai kerakyatan Pancasila mengutamakan musyawarah mufakat, perwakilan, serta penghormatan atas kebebasan pendapat yang bertanggung jawab.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Integritas ASN)",
                    q: `Seorang Tendik di bagian administrasi kepegawaian menemukan adanya pemotongan dana bantuan operasional secara tidak sah oleh oknum pimpinan. Tindakan yang paling mencerminkan keberanian moral Pancasila adalah...`,
                    ans: "Melaporkan tindakan penyelewengan tersebut melalui saluran resmi wistleblowing system dengan bukti yang sahih",
                    opts: [
                        { text: "Melaporkan tindakan penyelewengan tersebut melalui saluran resmi wistleblowing system dengan bukti yang sahih", score: 1 },
                        { text: "Membocorkan informasi tersebut ke media sosial menggunakan akun palsu agar viral", score: 0 },
                        { text: "Ikut serta menikmati hasil pemotongan dana demi menjaga solidaritas rekan kerja", score: 0 },
                        { text: "Membisu dan pura-pura tidak tahu demi keselamatan posisi pekerjaan pribadi", score: 0 },
                        { text: "Mengancam oknum pimpinan tersebut untuk mendapatkan bagian uang yang lebih besar", score: 0 }
                    ],
                    exp: `Melaporkan penyelewengan dana publik lewat jalur resmi berlandaskan hukum dan bukti merupakan wujud integritas dan kejujuran moral Pancasila.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Sila 1)",
                    q: `Sikap saling menghormati kebiasaan berpuasa siswa antar-umat beragama di lingkungan sekolah pada bulan Ramadan mencerminkan pengamalan Sila...`,
                    ans: "Pertama, yaitu toleransi antar umat beragama demi kerukunan hidup",
                    opts: [
                        { text: "Pertama, yaitu toleransi antar umat beragama demi kerukunan hidup", score: 1 },
                        { text: "Kedua, yaitu bentuk bantuan fisik antar sesama manusia", score: 0 },
                        { text: "Ketiga, yaitu penyeragaman budaya ibadah di tempat publik", score: 0 },
                        { text: "Keempat, yaitu hasil kesepakatan dalam keputusan perundang-undangan", score: 0 },
                        { text: "Kelima, yaitu kewajiban pembagian bantuan sosial dari pemerintah", score: 0 }
                    ],
                    exp: `Toleransi beragama dan saling menghormati pelaksanaan ritual ibadah merupakan esensi pengamalan Sila Pertama Pancasila.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Pengabdian)",
                    q: `Seorang Guru ASN ditugaskan di daerah terpencil yang minim akses infrastruktur digital. Sikap ideal guru tersebut yang mencerminkan ketangguhan nilai Pancasila adalah...`,
                    ans: "Kreatif memanfaatkan media pembelajaran berbasis kearifan lokal tanpa mengurangi mutu edukasi",
                    opts: [
                        { text: "Kreatif memanfaatkan media pembelajaran berbasis kearifan lokal tanpa mengurangi mutu edukasi", score: 1 },
                        { text: "Mengajukan permohonan pindah tugas secara mendadak ke kota besar tempat asalnya", score: 0 },
                        { text: "Menghentikan kegiatan belajar mengajar sampai instansi mengirimkan fasilitas komputer modern", score: 0 },
                        { text: "Mengeluhkan kondisi fasilitas sekolah di media sosial agar mendapatkan simpati netizen", score: 0 },
                        { text: "Mengajar seadanya hanya sekadar memenuhi syarat presensi kehadiran dinas harian", score: 0 }
                    ],
                    exp: `Semangat pantang menyerah, pengabdian tulus, dan inovasi di daerah terpencil merupakan cerminan pengamalan Pancasila dalam wujud kerja keras (Sila 5) dan pengabdian bangsa (Sila 3).`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Sila 5)",
                    q: `Perwujudan Keadilan Sosial bagi Seluruh Rakyat Indonesia (Sila 5) dalam sistem penilaian hasil belajar peserta didik oleh Guru ASN ditandai dengan...`,
                    ans: "Pemberian nilai objektif berdasarkan rubrik kriteria ketuntasan minimal yang berlaku untuk seluruh siswa",
                    opts: [
                        { text: "Pemberian nilai objektif berdasarkan rubrik kriteria ketuntasan minimal yang berlaku untuk seluruh siswa", score: 1 },
                        { text: "Pemberian nilai tambah khusus bagi siswa yang orang tuanya memberikan kontribusi sarana ke sekolah", score: 0 },
                        { text: "Penetapan nilai batas lulus yang fleksibel berdasarkan tingkat kekerabatan siswa dengan guru", score: 0 },
                        { text: "Pengurangan nilai bagi siswa yang memiliki pandangan politik berbeda dengan dewan guru", score: 0 },
                        { text: "Penyeragaman nilai akhir seluruh siswa di kelas tanpa membedakan hasil ujian asli", score: 0 }
                    ],
                    exp: `Penilaian yang objektif, adil, transparan, dan terukur tanpa diskriminasi merupakan penerapan nilai keadilan sosial pada ranah evaluasi pendidikan.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Anti-Korupsi)",
                    q: `Seorang Tendik Pengelola Keuangan Sekolah diamanahkan memegang anggaran dana bantuan siswa miskin. Tindakan yang bertentangan dengan Sila Kedua dan Kelima Pancasila adalah...`,
                    ans: "Memotong sebagian dana bantuan dengan alasan administrasi internal tanpa persetujuan penerima",
                    opts: [
                        { text: "Memotong sebagian dana bantuan dengan alasan administrasi internal tanpa persetujuan penerima", score: 1 },
                        { text: "Menyalurkan dana bantuan secara utuh dan tepat waktu sesuai data verifikasi", score: 0 },
                        { text: "Membuat laporan pembukuan transparan yang dapat diakses oleh dewan komite", score: 0 },
                        { text: "Mendampingi siswa penerima bantuan saat mencairkan dana di bank persepsi", score: 0 },
                        { text: "Melakukan verifikasi faktual ke rumah siswa agar bantuan tepat sasaran", score: 0 }
                    ],
                    exp: `Memotong dana bantuan hak siswa miskin mencederai kemanusiaan (Sila 2) dan merenggut keadilan sosial hak warga rentan (Sila 5).`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Sila 3)",
                    q: `Pelaksanaan upacara bendera setiap hari Senin yang diikuti oleh seluruh siswa, guru, dan tenaga kependidikan secara tertib bertujuan untuk memperkuat Sila...`,
                    ans: "Ketiga, melalui pemupukan kedisiplinan dan penghormatan terhadap simbol-simbol negara",
                    opts: [
                        { text: "Ketiga, melalui pemupukan kedisiplinan dan penghormatan terhadap simbol-simbol negara", score: 1 },
                        { text: "Pertama, sebagai bentuk latihan olah fisik dan ketahanan tubuh", score: 0 },
                        { text: "Kedua, sebagai wahana pengumuman sanksi kedisiplinan bagi murid", score: 0 },
                        { text: "Keempat, sebagai sarana pemungutan suara untuk kegiatan OSIS", score: 0 },
                        { text: "Kelima, sebagai bentuk pembagian tugas piket harian kebersihan sekolah", score: 0 }
                    ],
                    exp: `Upacara bendera menanamkan rasa cinta tanah air, penghormatan kepada bendera Merah Putih, dan rasa persatuan nasional (Sila 3).`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Netralitas ASN)",
                    q: `Dalam menghadapi perbedaan keyakinan politik di antara sesama rekan guru menjelang Pemilu, sikap ASN yang berpegang teguh pada Pancasila dan netralitas ASN adalah...`,
                    ans: "Menjaga sikap netral, saling menghargai perbedaan pilihan, dan tidak memicu perpecahan di sekolah",
                    opts: [
                        { text: "Menjaga sikap netral, saling menghargai perbedaan pilihan, dan tidak memicu perpecahan di sekolah", score: 1 },
                        { text: "Menggunakan fasilitas laboratorium komputer sekolah untuk berkampanye mendukung salah satu paslon", score: 0 },
                        { text: "Mengajak peserta didik ikut menyebarkan brosur politik partai tertentu di lingkungan sekolah", score: 0 },
                        { text: "Mengintimidasi rekan kerja yang memiliki kecenderungan pilihan politik berbeda", score: 0 },
                        { text: "Membuat grup WhatsApp sekolah yang khusus diperuntukkan bagi pendukung salah satu calon", score: 0 }
                    ],
                    exp: `Netralitas ASN dan penghormatan atas hak politik orang lain merupakan cerminan pengamalan persatuan (Sila 3) dan kebebasan demokrasi yang beradab (Sila 4).`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Sila 3)",
                    q: `Seorang guru memfasilitasi kegiatan perkemahan Pramuka di mana siswa dibagi dalam kelompok acak dari berbagai latar belakang etnis dan status ekonomi. Tujuan pengamalan Pancasila dari kegiatan ini adalah...`,
                    ans: "Melatih solidaritas, kerja sama, dan mengikis prasangka suku serta strata sosial (Sila 3)",
                    opts: [
                        { text: "Melatih solidaritas, kerja sama, dan mengikis prasangka suku serta strata sosial (Sila 3)", score: 1 },
                        { text: "Menentukan kelompok mana yang paling kaya dan mampu membeli peralatan kemping mewah", score: 0 },
                        { text: "Menguji ketahanan fisik siswa secara berlebihan tanpa memperhatikan kesehatan", score: 0 },
                        { text: "Memisahkan siswa berdasarkan tingkat kemampuan akademik di kelas", score: 0 },
                        { text: "Membatasi interaksi sosial siswa agar hanya berkomunikasi dengan kelompoknya saja", score: 0 }
                    ],
                    exp: `Perkemahan Pramuka dalam kelompok heterogen memupuk rasa persaudaraan, persatuan, dan gotong royong tanpa membeda-bedakan asal-usul (Sila 3).`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Gotong Royong)",
                    q: `Gotong royong membersihkan lingkungan sekolah secara berkala oleh guru, siswa, dan tendik merupakan contoh pengamalan Pancasila yang menggabungkan nilai Sila...`,
                    ans: "Ketiga (Persatuan) dan Kelima (Usaha bersama demi kepentingan umum)",
                    opts: [
                        { text: "Ketiga (Persatuan) dan Kelima (Usaha bersama demi kepentingan umum)", score: 1 },
                        { text: "Pertama (Ketuhanan) dan Keempat (Demokrasi voting) saja", score: 0 },
                        { text: "Kedua (Kemanusiaan) dan Pertama (Ketuhanan) saja", score: 0 },
                        { text: "Keempat (Kerakyatan) dan Kedua (Kemanusiaan) tanpa Sila Kelima", score: 0 },
                        { text: "Hanya Sila Pertama tanpa ada keterkaitan dengan sila-sila lainnya", score: 0 }
                    ],
                    exp: `Gotong royong membersihkan fasilitas umum menggabungkan semangat kebersamaan persatuan (Sila 3) dan kerja keras bersama demi kebaikan publik (Sila 5).`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Sila 4)",
                    q: `Seorang Tendik perpustakaan menyusun urutan prioritas pengadaan buku baru berdasarkan masukan dari survei minat baca seluruh murid dan guru. Langkah ini sesuai dengan Pancasila karena...`,
                    ans: "Menerapkan prinsip kebebasan berpendapat dan keterbukaan informasi dalam pelayanan publik",
                    opts: [
                        { text: "Menerapkan prinsip kebebasan berpendapat dan keterbukaan informasi dalam pelayanan publik", score: 1 },
                        { text: "Memilih buku berdasarkan komisi terbesar yang ditawarkan oleh penerbit tertentu", score: 0 },
                        { text: "Membeli buku hanya yang disukai oleh tendik perpustakaan secara pribadi", score: 0 },
                        { text: "Menolak usulan buku baru dari murid dan fokus pada buku koleksi tua", score: 0 },
                        { text: "Mengabaikan hasil survei dan membiarkan anggaran pengadaan buku tidak terserap", score: 0 }
                    ],
                    exp: `Mengumpulkan masukan pengguna dan mengambil keputusan berdasarkan aspirasi bersama merupakan wujud pengamalan Sila Keempat.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Sila 1)",
                    q: `Nilai luhur Sila Pertama 'Ketuhanan Yang Maha Esa' dalam konteks kehidupan sekolah negeri tercermin pada sikap...`,
                    ans: "Memberikan kesempatan yang sama bagi seluruh siswa untuk berdoa sesuai keyakinan masing-masing",
                    opts: [
                        { text: "Memberikan kesempatan yang sama bagi seluruh siswa untuk berdoa sesuai keyakinan masing-masing", score: 1 },
                        { text: "Memaksa seluruh siswa mengikuti tata cara doa agama mayoritas di sekolah", score: 0 },
                        { text: "Melarang adanya kegiatan keagamaan apapun di lingkungan sekolah negeri", score: 0 },
                        { text: "Menilai prestasi akademik siswa berdasarkan tingkat ketaatan ibadah pribadinya", score: 0 },
                        { text: "Membatasi pendaftaran siswa baru hanya untuk satu penganut agama tertentu", score: 0 }
                    ],
                    exp: `Sekolah negeri sebagai lembaga publik wajib menjamin kebebasan tiap peserta didik untuk berdoa dan beribadah sesuai keyakinan agamanya (Sila 1).`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Sila 5)",
                    q: "Seorang guru fisika mengajarkan hukum Newton F = m.a dan menghubungkannya dengan pentingnya aksi nyata (usaha) dalam mencapai cita-cita hidup berbangsa. Pendekatan pembelajaran ini mengintegrasikan nilai...",
                    ans: "Kerja keras, ketekunan, dan rasionalitas ilmiah dalam mengabdi kepada bangsa",
                    opts: [
                        { text: "Kerja keras, ketekunan, dan rasionalitas ilmiah dalam mengabdi kepada bangsa", score: 1 },
                        { text: "Doktrin pasif bahwa nasib manusia tidak dapat diubah oleh usaha fisik", score: 0 },
                        { text: "Kepatuhan tanpa kritis terhadap teori ilmuwan dari luar negeri", score: 0 },
                        { text: "Pemisahan total antara ilmu pengetahuan eksak dengan nilai-nilai moral kebangsaan", score: 0 },
                        { text: "Penekanan bahwa hasil nilai ujian lebih penting daripada proses belajar siswa", score: 0 }
                    ],
                    exp: `Menghubungkan sains dengan karakter kerja keras, ketekunan, dan kemajuan bersama mencerminkan semangat Sila Kelima Pancasila.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Pancasila (Klarifikasi & Musyawarah)",
                    q: `Apabila terjadi konflik antar-warga sekolah yang dipicu oleh kesalahpahaman informasi di media sosial, langkah pertama seorang ASN Guru sesuai jiwa Pancasila adalah...`,
                    ans: "Tabayyun (klarifikasi faktual), mengajak para pihak berdialog secara adil dan mengutamakan kekeluargaan",
                    opts: [
                        { text: "Tabayyun (klarifikasi faktual), mengajak para pihak berdialog secara adil dan mengutamakan kekeluargaan", score: 1 },
                        { text: "Menambah minyak pada api perdebatan dengan ikut mengkritik salah satu pihak secara terbuka", score: 0 },
                        { text: "Langsung mengeluarkan salah satu pihak dari keanggotaan kelas tanpa verifikasi", score: 0 },
                        { text: "Membiarkan masalah berkembang luas hingga mengganggu kestabilan kegiatan belajar mengajar", score: 0 },
                        { text: "Melaporkan masalah kecil ke tingkat kementerian tanpa penanganan internal sekolah terlebih dahulu", score: 0 }
                    ],
                    exp: `Klarifikasi faktual yang dipadukan dengan dialog adil berlandaskan kekeluargaan adalah cerminan utuh pengamalan Sila Kedua dan Sila Keempat Pancasila.`
                }
            ];

            soalpancasila.forEach((item) => {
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

            // SOAL TWK UUD 1945: Penilaian Benar = 1, Salah = 0
            const soaluud = [
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Sebagai seorang guru sekolah negeri, Anda memfasilitasi siswa dari berbagai latar belakang agama untuk menjalankan ibadah sesuai keyakinannya di lingkungan sekolah. Tindakan ini merupakan implementasi langsung dari amanat UUD 1945 Pasal...`,
                    ans: "Pasal 29 Ayat (2)",
                    opts: [
                        { text: "Pasal 29 Ayat (2)", score: 1 },
                        { text: "Pasal 28E Ayat (3)", score: 0 },
                        { text: "Pasal 31 Ayat (1)", score: 0 },
                        { text: "Pasal 27 Ayat (1)", score: 0 },
                        { text: "Pasal 30 Ayat (1)", score: 0 }
                    ],
                    exp: `Pasal 29 Ayat (2) UUD 1945 menyatakan bahwa Negara menjamin kemerdekaan tiap-tiap penduduk untuk memeluk agamanya masing-masing dan untuk beribadat menurut agamanya dan kepercayaannya itu.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: "Dalam penyusunan Rencana Anggaran Pendapatan dan Belanja Negara (APBN), pemerintah wajib memprioritaskan anggaran pendidikan sekurang-kurangnya \\( 20\% \\) dari APBN dan APBD. Ketentuan konstitusional ini diatur secara tegas dalam UUD 1945 Pasal...",
                    ans: "Pasal 31 Ayat (4)",
                    opts: [
                        { text: "Pasal 31 Ayat (4)", score: 1 },
                        { text: "Pasal 31 Ayat (2)", score: 0 },
                        { text: "Pasal 32 Ayat (1)", score: 0 },
                        { text: "Pasal 23 Ayat (1)", score: 0 },
                        { text: "Pasal 33 Ayat (3)", score: 0 }
                    ],
                    exp: "Pasal 31 Ayat (4) UUD 1945 mengamanatkan negara memprioritaskan anggaran pendidikan sekurang-kurangnya dua puluh persen (\\( 20\\% \\)) dari APBN serta dari APBD untuk memenuhi kebutuhan penyelenggaraan pendidikan nasional."
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Pembukaan UUD 1945 memiliki kedudukan sebagai Staatsfundamentalnorm (pokok kaidah negara yang fundamental). Konsekuensi yuridis dari kedudukan tersebut terhadap pasal-pasal UUD 1945 adalah...`,
                    ans: "Pembukaan UUD 1945 tidak dapat diubah oleh lembaga negara mana pun termasuk MPR",
                    opts: [
                        { text: "Pembukaan UUD 1945 tidak dapat diubah oleh lembaga negara mana pun termasuk MPR", score: 1 },
                        { text: "Pembukaan UUD 1945 dapat diamendemen apabila disetujui oleh \\( \\frac{2}{3} \\) anggota DPR", score: 0 },
                        { text: "Pasal-pasal UUD 1945 memiliki kedudukan hukum lebih tinggi daripada Pembukaan", score: 0 },
                        { text: "Pembukaan UUD 1945 hanya bersifat seremonial dan tidak mengikat secara hukum", score: 0 },
                        { text: "MPR berwenang mengubah Pembukaan UUD 1945 melalui sidang istimewa tahunan", score: 0 }
                    ],
                    exp: `Mengubah Pembukaan UUD 1945 sama halnya dengan membubarkan Negara Kesatuan Republik Indonesia yang diproklamasikan pada 17 Agustus 1945, sehingga berdasarkan kesepakatan dasar MPR, Pembukaan tidak dapat diubah.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Perhatikan bagan hubungan kelembagaan negara pasca-amendemen UUD 1945 berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='320' height='120' viewBox='0 0 320 120' xmlns='http://www.w3.org/2000/svg'><rect x='110' y='8' width='100' height='26' rx='6' fill='#4F46E5'/><text x='160' y='25' fill='#FFFFFF' font-size='11' font-weight='bold' text-anchor='middle'>UUD 1945</text><line x1='160' y1='34' x2='160' y2='55' stroke='#64748B' stroke-width='2'/><line x1='55' y1='55' x2='265' y2='55' stroke='#64748B' stroke-width='2'/><line x1='55' y1='55' x2='55' y2='70' stroke='#64748B' stroke-width='2'/><line x1='160' y1='55' x2='160' y2='70' stroke='#64748B' stroke-width='2'/><line x1='265' y1='55' x2='265' y2='70' stroke='#64748B' stroke-width='2'/><rect x='15' y='70' width='80' height='32' rx='6' fill='#EC4899'/><text x='55' y='90' fill='#FFFFFF' font-size='10' font-weight='bold' text-anchor='middle'>Presiden</text><rect x='120' y='70' width='80' height='32' rx='6' fill='#059669'/><text x='160' y='90' fill='#FFFFFF' font-size='10' font-weight='bold' text-anchor='middle'>DPR &amp; DPD</text><rect x='225' y='70' width='80' height='32' rx='6' fill='#D97706'/><text x='265' y='90' fill='#FFFFFF' font-size='10' font-weight='bold' text-anchor='middle'>MA &amp; MK</text></svg></div>Berdasarkan ilustrasi struktur ketatanegaraan tersebut, perubahan mendasar pada Pasal 1 Ayat (2) UUD 1945 adalah...`,
                    ans: "Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar",
                    opts: [
                        { text: "Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar", score: 1 },
                        { text: "Kedaulatan berada di tangan rakyat dan dilaksanakan sepenuhnya oleh MPR", score: 0 },
                        { text: "MPR berkedudukan sebagai lembaga tertinggi yang membawahi Presiden dan MA", score: 0 },
                        { text: "Presiden memegang kekuasaan membentuk undang-undang secara mutlak", score: 0 },
                        { text: "Mahkamah Konstitusi bertanggung jawab secara administratif kepada DPR", score: 0 }
                    ],
                    exp: `Setelah amendemen ketiga UUD 1945, Pasal 1 Ayat (2) berubah menjadi 'Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar', sehingga menghapus supremasi MPR sebagai lembaga tertinggi negara.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Tenaga Kependidikan di sebuah sekolah negeri mendapati adanya pungutan liar yang dilakukan oleh oknum tertentu dengan dalih biaya administrasi wajib bagi siswa kurang mampu. Hal ini bertentangan dengan kewajiban pemerintah membiayai pendidikan dasar yang diatur pada...`,
                    ans: "Pasal 31 Ayat (2) UUD 1945",
                    opts: [
                        { text: "Pasal 31 Ayat (2) UUD 1945", score: 1 },
                        { text: "Pasal 31 Ayat (5) UUD 1945", score: 0 },
                        { text: "Pasal 34 Ayat (1) UUD 1945", score: 0 },
                        { text: "Pasal 28C Ayat (1) UUD 1945", score: 0 },
                        { text: "Pasal 32 Ayat (2) UUD 1945", score: 0 }
                    ],
                    exp: `Pasal 31 Ayat (2) UUD 1945 berbunyi: 'Setiap warga negara wajib mengikuti pendidikan dasar dan pemerintah wajib membiayainya.'`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Alinea keempat Pembukaan UUD 1945 memuat tujuan negara Indonesia, ketentuan mengenai Undang-Undang Dasar, bentuk negara, serta dasar negara. Salah satu tujuan negara yang berkaitan langsung dengan profesi guru dan tendik adalah...`,
                    ans: "Mencerdaskan kehidupan bangsa",
                    opts: [
                        { text: "Mencerdaskan kehidupan bangsa", score: 1 },
                        { text: "Melindungi segenap bangsa Indonesia dan seluruh tumpah darah Indonesia", score: 0 },
                        { text: "Memajukan kesejahteraan umum bagi seluruh aparatur sipil negara", score: 0 },
                        { text: "Ikut melaksanakan ketertiban dunia yang berdasarkan kemerdekaan", score: 0 },
                        { text: "Mewujudkan keadilan sosial bagi seluruh lapisan masyarakat", score: 0 }
                    ],
                    exp: `Alinea keempat Pembukaan UUD 1945 mencantumkan empat tujuan negara, salah satunya adalah 'mencerdaskan kehidupan bangsa' yang menjadi ruh utama penyelenggaraan pendidikan nasional.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Menurut Pasal 37 UUD 1945, usul perubahan pasal-pasal Undang-Undang Dasar dapat diagendakan dalam sidang Majelis Permusyawaratan Rakyat apabila diajukan oleh sekurang-kurangnya...`,
                    ans: "\\( \\frac{1}{3} \\) dari jumlah anggota Majelis Permusyawaratan Rakyat",
                    opts: [
                        { text: "\\( \\frac{1}{3} \\) dari jumlah anggota Majelis Permusyawaratan Rakyat", score: 1 },
                        { text: "\\( \\frac{1}{2} \\) ditambah satu dari jumlah anggota MPR", score: 0 },
                        { text: "\\( \\frac{2}{3} \\) dari jumlah anggota Majelis Permusyawaratan Rakyat", score: 0 },
                        { text: "\\( \\frac{3}{4} \\) dari jumlah anggota DPR dan DPD yang hadir", score: 0 },
                        { text: "\\( 50\\% \\) dari seluruh anggota Dewan Perwakilan Rakyat", score: 0 }
                    ],
                    exp: `Berdasarkan Pasal 37 Ayat (1) UUD 1945, usul perubahan pasal-pasal UUD dapat diagendakan dalam sidang MPR apabila diajukan oleh sekurang-kurangnya \( \frac{1}{3} \) dari jumlah anggota MPR.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Dalam mekanisme pengambilan keputusan untuk mengubah pasal-pasal UUD 1945 sesuai Pasal 37 Ayat (4), putusan dianggap sah apabila disetujui oleh sekurang-kurangnya...`,
                    ans: "Lima puluh persen ditambah satu anggota dari seluruh anggota MPR",
                    opts: [
                        { text: "Lima puluh persen ditambah satu anggota dari seluruh anggota MPR", score: 1 },
                        { text: "Dua pertiga dari jumlah anggota MPR yang hadir dalam sidang", score: 0 },
                        { text: "Sepertiga dari seluruh anggota Dewan Perwakilan Rakyat", score: 0 },
                        { text: "Tiga perempat dari jumlah anggota MPR yang hadir", score: 0 },
                        { text: "Seluruh fraksi di DPR tanpa terkecuali secara aklamasi", score: 0 }
                    ],
                    exp: `Pasal 37 Ayat (4) UUD 1945 menegaskan bahwa putusan untuk mengubah pasal-pasal Undang-Undang Dasar dilakukan dengan persetujuan sekurang-kurangnya lima puluh persen ditambah satu anggota (\( 50\% + 1 \)) dari seluruh anggota MPR.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Apabila Presiden dan Wakil Presiden mangkat, berhenti, diberhentikan, atau tidak dapat melakukan kewajibannya dalam masa jabatannya secara bersamaan, pelaksana tugas kepresidenan menurut Pasal 8 Ayat (3) UUD 1945 adalah...`,
                    ans: "Menteri Luar Negeri, Menteri Dalam Negeri, dan Menteri Pertahanan secara bersama-sama",
                    opts: [
                        { text: "Menteri Luar Negeri, Menteri Dalam Negeri, dan Menteri Pertahanan secara bersama-sama", score: 1 },
                        { text: "Ketua MPR, Ketua DPR, dan Ketua Mahkamah Konstitusi secara kolektif", score: 0 },
                        { text: "Menteri Koordinator Bidang Politik, Hukum, dan Keamanan", score: 0 },
                        { text: "Ketua Mahkamah Agung bersama Menteri Sekretaris Negara", score: 0 },
                        { text: "Panglima TNI, Kapolri, dan Jaksa Agung hingga terpilih Presiden baru", score: 0 }
                    ],
                    exp: `Pasal 8 Ayat (3) UUD 1945 menyebutkan jika Presiden dan Wakil Presiden berhalangan tetap secara bersamaan, pelaksana tugas kepresidenan adalah Menteri Luar Negeri, Menteri Dalam Negeri, dan Menteri Pertahanan secara bersama-sama.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Dalam proses pemberhentian Presiden dan/atau Wakil Presiden dalam masa jabatannya (impeachment), lembaga negara yang wajib memeriksa, mengadili, dan memutus pendapat DPR bahwa Presiden telah melakukan pelanggaran hukum adalah...`,
                    ans: "Mahkamah Konstitusi",
                    opts: [
                        { text: "Mahkamah Konstitusi", score: 1 },
                        { text: "Mahkamah Agung", score: 0 },
                        { text: "Komisi Yudisial", score: 0 },
                        { text: "Majelis Permusyawaratan Rakyat", score: 0 },
                        { text: "Dewan Perwakilan Daerah", score: 0 }
                    ],
                    exp: `Sesuai Pasal 7B Ayat (4) UUD 1945, Mahkamah Konstitusi wajib memeriksa, mengadili, dan memutus dengan seadil-adilnya terhadap pendapat DPR tersebut paling lama sembilan puluh hari setelah permintaan DPR diterima.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Hak asasi manusia untuk tidak dituntut atas dasar hukum yang berlaku surut (non-retroaktif) merupakan hak yang tidak dapat dikurangi dalam keadaan apa pun (non-derogable rights). Ketentuan ini tercantum dalam UUD 1945 Pasal...`,
                    ans: "Pasal 28I Ayat (1)",
                    opts: [
                        { text: "Pasal 28I Ayat (1)", score: 1 },
                        { text: "Pasal 28A", score: 0 },
                        { text: "Pasal 28D Ayat (2)", score: 0 },
                        { text: "Pasal 28G Ayat (1)", score: 0 },
                        { text: "Pasal 28J Ayat (2)", score: 0 }
                    ],
                    exp: `Pasal 28I Ayat (1) UUD 1945 menjamin hak untuk hidup, hak tidak disiksa, hak kemerdekaan pikiran dan hati nurani, hak beragama, hak tidak diperbudak, hak diakui sebagai pribadi di hadapan hukum, dan hak tidak dituntut atas dasar hukum yang berlaku surut.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Dalam menjalankan kebebasan berpendapat di lingkungan sekolah maupun media sosial, setiap guru dan tenaga kependidikan wajib menghormati hak asasi orang lain serta tunduk pada pembatasan yang ditetapkan undang-undang. Hal ini selaras dengan...`,
                    ans: "Pasal 28J Ayat (2) UUD 1945",
                    opts: [
                        { text: "Pasal 28J Ayat (2) UUD 1945", score: 1 },
                        { text: "Pasal 28B Ayat (2) UUD 1945", score: 0 },
                        { text: "Pasal 28F UUD 1945", score: 0 },
                        { text: "Pasal 27 Ayat (3) UUD 1945", score: 0 },
                        { text: "Pasal 30 Ayat (2) UUD 1945", score: 0 }
                    ],
                    exp: `Pasal 28J Ayat (2) UUD 1945 mengatur bahwa dalam menjalankan hak dan kebebasannya, setiap orang wajib tunduk kepada pembatasan yang ditetapkan dengan undang-undang demi menjamin pengakuan serta penghormatan atas hak dan kebebasan orang lain.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Sistem pertahanan dan keamanan negara Indonesia yang diatur dalam Pasal 30 Ayat (2) UUD 1945 dilaksanakan melalui sistem pertahanan dan keamanan rakyat semesta dengan pembagian peran yaitu...`,
                    ans: "TNI dan Kepolisian Negara RI sebagai kekuatan utama, dan rakyat sebagai kekuatan pendukung",
                    opts: [
                        { text: "TNI dan Kepolisian Negara RI sebagai kekuatan utama, dan rakyat sebagai kekuatan pendukung", score: 1 },
                        { text: "Rakyat sebagai kekuatan utama, sedangkan TNI dan Polri sebagai kekuatan cadangan", score: 0 },
                        { text: "TNI sebagai kekuatan utama pertahanan dan keamanan, serta Polri sebagai kekuatan pendukung", score: 0 },
                        { text: "Pemerintah daerah dan masyarakat sipil sebagai garda terdepan pertahanan negara", score: 0 },
                        { text: "Komponen cadangan nasional sebagai kekuatan utama di wilayah perbatasan", score: 0 }
                    ],
                    exp: `Pasal 30 Ayat (2) UUD 1945 menyatakan usaha pertahanan dan keamanan negara dilaksanakan melalui sistem pertahanan dan keamanan rakyat semesta oleh TNI dan Kepolisian Negara RI, sebagai kekuatan utama, dan rakyat, sebagai kekuatan pendukung.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Perhatikan pernyataan mengenai rancangan undang-undang (RUU) berikut:<br>1) RUU disetujui bersama oleh DPR dan Presiden.<br>2) Presiden tidak mengesahkan RUU tersebut dalam waktu \( 30 \) hari sejak disetujui.<br>Berdasarkan Pasal 20 Ayat (5) UUD 1945, status hukum RUU tersebut adalah...`,
                    ans: "Sah menjadi undang-undang dan wajib diundangkan",
                    opts: [
                        { text: "Sah menjadi undang-undang dan wajib diundangkan", score: 1 },
                        { text: "Batal demi hukum dan tidak boleh diajukan lagi pada masa sidang yang sama", score: 0 },
                        { text: "Dikembalikan kepada DPR untuk dibahas ulang dari awal", score: 0 },
                        { text: "Menunggu persetujuan Mahkamah Konstitusi sebelum diberlakukan", score: 0 },
                        { text: "Berlaku sementara sebagai Peraturan Pemerintah Pengganti Undang-Undang", score: 0 }
                    ],
                    exp: `Pasal 20 Ayat (5) UUD 1945 menegaskan bahwa dalam hal rancangan undang-undang yang telah disetujui bersama tersebut tidak disahkan oleh Presiden dalam waktu tiga puluh hari semenjak RUU tersebut disetujui, RUU tersebut sah menjadi undang-undang dan wajib diundangkan.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Presiden selaku kepala negara memiliki hak prerogatif untuk memberikan grasi dan rehabilitasi. Berdasarkan Pasal 14 Ayat (1) UUD 1945, dalam memberikan grasi dan rehabilitasi Presiden wajib memperhatikan pertimbangan dari...`,
                    ans: "Mahkamah Agung",
                    opts: [
                        { text: "Mahkamah Agung", score: 1 },
                        { text: "Dewan Perwakilan Rakyat", score: 0 },
                        { text: "Mahkamah Konstitusi", score: 0 },
                        { text: "Komisi Yudisial", score: 0 },
                        { text: "Jaksa Agung", score: 0 }
                    ],
                    exp: `Pasal 14 Ayat (1) UUD 1945 mengatur bahwa Presiden memberi grasi dan rehabilitasi dengan memperhatikan pertimbangan Mahkamah Agung, sedangkan amnesti dan abolisi memperhatikan pertimbangan DPR (Ayat 2).`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Perhatikan diagram alur pengajuan Rancangan Undang-Undang (RUU) yang berkaitan dengan otonomi daerah dan pendidikan daerah berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='95' viewBox='0 0 330 95' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='28' width='80' height='36' rx='6' fill='#4F46E5'/><text x='50' y='50' fill='#FFFFFF' font-size='11' font-weight='bold' text-anchor='middle'>DPD</text><line x1='90' y1='46' x2='120' y2='46' stroke='#1E293B' stroke-width='2'/><polygon points='120,42 128,46 120,50' fill='#1E293B'/><rect x='128' y='28' width='80' height='36' rx='6' fill='#EC4899'/><text x='168' y='50' fill='#FFFFFF' font-size='11' font-weight='bold' text-anchor='middle'>DPR</text><line x1='208' y1='46' x2='238' y2='46' stroke='#1E293B' stroke-width='2'/><polygon points='238,42 246,46 238,50' fill='#1E293B'/><rect x='246' y='28' width='74' height='36' rx='6' fill='#059669'/><text x='283' y='50' fill='#FFFFFF' font-size='10' font-weight='bold' text-anchor='middle'>Presiden</text></svg></div>Kewenangan Dewan Perwakilan Daerah (DPD) dalam proses legislasi nasional sesuai Pasal 22D UUD 1945 adalah...`,
                    ans: "Mengajukan RUU tertentu kepada DPR dan ikut membahas RUU tersebut bersama DPR dan Presiden",
                    opts: [
                        { text: "Mengajukan RUU tertentu kepada DPR dan ikut membahas RUU tersebut bersama DPR dan Presiden", score: 1 },
                        { text: "Mengesahkan RUU yang berkaitan dengan perimbangan keuangan pusat dan daerah", score: 0 },
                        { text: "Membatalkan peraturan daerah yang bertentangan dengan kepentingan daerah", score: 0 },
                        { text: "Memberikan persetujuan akhir terhadap seluruh RUU APBN bersama Presiden", score: 0 },
                        { text: "Menetapkan Peraturan Pemerintah Pengganti Undang-Undang di bidang otonomi", score: 0 }
                    ],
                    exp: `Menurut Pasal 22D Ayat (1) dan (2) UUD 1945, DPD dapat mengajukan kepada DPR RUU yang berkaitan dengan otonomi daerah, hubungan pusat dan daerah, serta ikut membahasnya bersama DPR dan Presiden, namun tidak ikut mengesahkan.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Dalam penyelenggaraan pemerintahan daerah, gubernur, bupati, dan walikota masing-masing sebagai kepala pemerintah daerah provinsi, kabupaten, dan kota dipilih secara demokratis. Ketentuan tersebut merupakan bunyi dari UUD 1945 Pasal...`,
                    ans: "Pasal 18 Ayat (4)",
                    opts: [
                        { text: "Pasal 18 Ayat (4)", score: 1 },
                        { text: "Pasal 18A Ayat (1)", score: 0 },
                        { text: "Pasal 18B Ayat (2)", score: 0 },
                        { text: "Pasal 19 Ayat (1)", score: 0 },
                        { text: "Pasal 22E Ayat (2)", score: 0 }
                    ],
                    exp: `Pasal 18 Ayat (4) UUD 1945 menyatakan bahwa Gubernur, Bupati, dan Walikota masing-masing sebagai kepala pemerintah daerah provinsi, kabupaten, dan kota dipilih secara demokratis.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Pemerintah memajukan ilmu pengetahuan dan teknologi dengan menjunjung tinggi nilai-nilai agama dan persatuan bangsa untuk kemajuan peradaban serta kesejahteraan umat manusia. Amanat konstitusi yang menjadi landasan transformasi digital pendidikan ini terdapat pada...`,
                    ans: "Pasal 31 Ayat (5) UUD 1945",
                    opts: [
                        { text: "Pasal 31 Ayat (5) UUD 1945", score: 1 },
                        { text: "Pasal 31 Ayat (3) UUD 1945", score: 0 },
                        { text: "Pasal 32 Ayat (1) UUD 1945", score: 0 },
                        { text: "Pasal 28C Ayat (2) UUD 1945", score: 0 },
                        { text: "Pasal 33 Ayat (4) UUD 1945", score: 0 }
                    ],
                    exp: `Pasal 31 Ayat (5) UUD 1945 secara eksplisit menyebutkan kewajiban pemerintah untuk memajukan ilmu pengetahuan dan teknologi dengan menjunjung tinggi nilai-nilai agama dan persatuan bangsa.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Hasil pemeriksaan pengelolaan dan tanggung jawab keuangan negara (termasuk dana bantuan operasional sekolah) yang dilakukan oleh Badan Pemeriksa Keuangan (BPK) diserahkan kepada lembaga-lembaga berikut sesuai Pasal 23E Ayat (2) UUD 1945, yaitu...`,
                    ans: "DPR, DPD, dan DPRD sesuai dengan kewenangannya",
                    opts: [
                        { text: "DPR, DPD, dan DPRD sesuai dengan kewenangannya", score: 1 },
                        { text: "Presiden, Mahkamah Agung, dan Komisi Pemberantasan Korupsi", score: 0 },
                        { text: "Menteri Keuangan, Presiden, dan Majelis Permusyawaratan Rakyat", score: 0 },
                        { text: "Mahkamah Konstitusi, DPR, dan Inspektorat Jenderal Kementerian", score: 0 },
                        { text: "Kejaksaan Agung, Kepolisian RI, dan Dewan Perwakilan Rakyat", score: 0 }
                    ],
                    exp: `Pasal 23E Ayat (2) UUD 1945 menetapkan bahwa hasil pemeriksaan keuangan negara diserahkan kepada Dewan Perwakilan Rakyat, Dewan Perwakilan Daerah, dan Dewan Perwakilan Rakyat Daerah, sesuai dengan kewenangannya.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Hak konstitusional warga negara untuk memperoleh kesempatan yang sama dalam pemerintahan (termasuk mengikuti seleksi CPNS Guru dan Tendik secara adil dan transparan) dijamin secara tegas dalam UUD 1945...`,
                    ans: "Pasal 28D Ayat (3)",
                    opts: [
                        { text: "Pasal 28D Ayat (3)", score: 1 },
                        { text: "Pasal 28B Ayat (1)", score: 0 },
                        { text: "Pasal 28H Ayat (2)", score: 0 },
                        { text: "Pasal 29 Ayat (1)", score: 0 },
                        { text: "Pasal 30 Ayat (3)", score: 0 }
                    ],
                    exp: `Pasal 28D Ayat (3) UUD 1945 berbunyi: 'Setiap warga negara berhak memperoleh kesempatan yang sama dalam pemerintahan.'`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Dalam struktur kekuasaan kehakiman di Indonesia, lembaga yang berwenang mengusulkan pengangkatan hakim agung serta mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim adalah...`,
                    ans: "Komisi Yudisial",
                    opts: [
                        { text: "Komisi Yudisial", score: 1 },
                        { text: "Mahkamah Konstitusi", score: 0 },
                        { text: "Dewan Pertimbangan Agung", score: 0 },
                        { text: "Mahkamah Agung", score: 0 },
                        { text: "Kementerian Hukum dan Hak Asasi Manusia", score: 0 }
                    ],
                    exp: `Berdasarkan Pasal 24B Ayat (1) UUD 1945, Komisi Yudisial bersifat mandiri yang berwenang mengusulkan pengangkatan hakim agung dan menjaga serta menegakkan kehormatan, keluhuran martabat, serta perilaku hakim.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Susunan keanggotaan Mahkamah Konstitusi terdiri atas \( 9 \) orang anggota hakim konstitusi yang ditetapkan oleh Presiden. Berdasarkan Pasal 24C Ayat (3) UUD 1945, komposisi pengajuan hakim konstitusi tersebut adalah...`,
                    ans: "3 orang diajukan oleh Mahkamah Agung, 3 orang oleh DPR, dan 3 orang oleh Presiden",
                    opts: [
                        { text: "3 orang diajukan oleh Mahkamah Agung, 3 orang oleh DPR, dan 3 orang oleh Presiden", score: 1 },
                        { text: "3 orang diajukan oleh Komisi Yudisial, 3 orang oleh MPR, dan 3 orang oleh Presiden", score: 0 },
                        { text: "4 orang diajukan oleh DPR, 3 orang oleh Mahkamah Agung, dan 2 orang oleh DPD", score: 0 },
                        { text: "5 orang diajukan oleh Presiden dan 4 orang diajukan oleh Dewan Perwakilan Rakyat", score: 0 },
                        { text: "3 orang diajukan oleh Mahkamah Agung, 3 orang oleh DPD, dan 3 orang oleh MPR", score: 0 }
                    ],
                    exp: `Pasal 24C Ayat (3) UUD 1945 mengatur bahwa Mahkamah Konstitusi mempunyai sembilan orang anggota hakim konstitusi yang ditetapkan oleh Presiden, yang diajukan masing-masing tiga orang oleh Mahkamah Agung, tiga orang oleh DPR, dan tiga orang oleh Presiden.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Apabila DPR tidak menyetujui rancangan anggaran pendapatan dan belanja negara yang diusulkan oleh Presiden, maka berdasarkan Pasal 23 Ayat (3) UUD 1945 pemerintah menjalankan...`,
                    ans: "Anggaran Pendapatan dan Belanja Negara tahun yang lalu",
                    opts: [
                        { text: "Anggaran Pendapatan dan Belanja Negara tahun yang lalu", score: 1 },
                        { text: "Anggaran darurat yang ditetapkan melalui Peraturan Presiden", score: 0 },
                        { text: "Pemotongan seluruh belanja pegawai dan belanja modal secara merata", score: 0 },
                        { text: "Rancangan APBN baru yang disusun sepenuhnya oleh Badan Anggaran DPR", score: 0 },
                        { text: "Pinjaman luar negeri darurat atas persetujuan Bank Indonesia", score: 0 }
                    ],
                    exp: `Pasal 23 Ayat (3) UUD 1945 menyatakan: 'Apabila Dewan Perwakilan Rakyat tidak menyetujui rancangan anggaran pendapatan dan belanja negara yang diusulkan oleh Presiden, Pemerintah menjalankan Anggaran Pendapatan dan Belanja Negara tahun yang lalu.'`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Pasal 32 Ayat (2) UUD 1945 menegaskan bahwa negara menghormati dan memelihara bahasa daerah sebagai kekayaan budaya nasional. Di sekolah, implementasi terbaik oleh guru untuk mendukung pasal tersebut tanpa mengabaikan Pasal 36 UUD 1945 adalah...`,
                    ans: "Mengajarkan muatan lokal bahasa daerah sembari tetap mewajibkan Bahasa Indonesia sebagai bahasa pengantar utama",
                    opts: [
                        { text: "Mengajarkan muatan lokal bahasa daerah sembari tetap mewajibkan Bahasa Indonesia sebagai bahasa pengantar utama", score: 1 },
                        { text: "Mengganti seluruh bahasa pengantar pelajaran eksakta menggunakan bahasa daerah setempat", score: 0 },
                        { text: "Melarang siswa berkomunikasi menggunakan bahasa daerah pada jam istirahat sekolah", score: 0 },
                        { text: "Mewajibkan penggunaan bahasa asing sebagai bahasa pengantar utama di semua jenjang", score: 0 },
                        { text: "Menghapus pelajaran bahasa daerah agar siswa fokus pada ujian nasional", score: 0 }
                    ],
                    exp: `Pasal 32 Ayat (2) melindungi bahasa daerah sebagai kekayaan budaya, sedangkan Pasal 36 menetapkan Bahasa Negara ialah Bahasa Indonesia. Keduanya berjalan harmonis melalui pengajaran muatan lokal.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Dalam hal ihwal kegentingan yang memaksa, Presiden berhak menetapkan peraturan pemerintah sebagai pengganti undang-undang (Perppu). Berdasarkan Pasal 22 Ayat (2) dan (3) UUD 1945, ketentuan mengenai Perppu tersebut adalah...`,
                    ans: "Harus mendapat persetujuan DPR dalam persidangan yang berikut, dan jika tidak mendapat persetujuan harus dicabut",
                    opts: [
                        { text: "Harus mendapat persetujuan DPR dalam persidangan yang berikut, dan jika tidak mendapat persetujuan harus dicabut", score: 1 },
                        { text: "Berlaku tetap selamanya tanpa memerlukan persetujuan dari lembaga legislatif", score: 0 },
                        { text: "Harus diuji terlebih dahulu oleh Mahkamah Agung sebelum dapat diberlakukan", score: 0 },
                        { text: "Otomatis berubah menjadi Undang-Undang setelah berlaku selama \( 60 \) hari", score: 0 },
                        { text: "Hanya dapat dicabut apabila diajukan uji materi oleh sekurang-kurangnya \( 100 \) warga negara", score: 0 }
                    ],
                    exp: `Pasal 22 Ayat (2) dan (3) UUD 1945 mengatur bahwa Perppu harus mendapat persetujuan DPR dalam persidangan yang berikut; jika tidak mendapat persetujuan, maka peraturan pemerintah itu harus dicabut.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Calon Presiden dan Wakil Presiden yang terpilih dalam pemilihan umum adalah pasangan calon yang mendapatkan suara lebih dari \( 50\% \) dari jumlah suara dalam pemilihan umum dengan sedikitnya...`,
                    ans: "\\( 20\\% \\) suara di setiap provinsi yang tersebar di lebih dari setengah jumlah provinsi di Indonesia",
                    opts: [
                        { text: "\\( 20\\% \\) suara di setiap provinsi yang tersebar di lebih dari setengah jumlah provinsi di Indonesia", score: 1 },
                        { text: "\\( 30\\% \\) suara di setiap provinsi yang tersebar di seluruh pulau besar di Indonesia", score: 0 },
                        { text: "\\( 15\\% \\) suara di setiap kabupaten/kota di seluruh wilayah Negara Kesatuan Republik Indonesia", score: 0 },
                        { text: "\\( 25\\% \\) suara sah nasional tanpa memperhatikan sebaran wilayah provinsi", score: 0 },
                        { text: "\\( 10\\% \\) suara di setiap provinsi yang tersebar di sekurang-kurangnya dua pertiga provinsi", score: 0 }
                    ],
                    exp: `Pasal 6A Ayat (3) UUD 1945 mensyaratkan pasangan calon Presiden dan Wakil Presiden mendapatkan suara lebih dari \( 50\% \) dengan sedikitnya \( 20\% \) suara di setiap provinsi yang tersebar di lebih dari setengah jumlah provinsi di Indonesia.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Perlindungan anak dari kekerasan dan diskriminasi di lingkungan satuan pendidikan merupakan mandat konstitusi yang secara spesifik tercantum dalam UUD 1945...`,
                    ans: "Pasal 28B Ayat (2)",
                    opts: [
                        { text: "Pasal 28B Ayat (2)", score: 1 },
                        { text: "Pasal 28A", score: 0 },
                        { text: "Pasal 28E Ayat (1)", score: 0 },
                        { text: "Pasal 27 Ayat (2)", score: 0 },
                        { text: "Pasal 34 Ayat (2)", score: 0 }
                    ],
                    exp: `Pasal 28B Ayat (2) UUD 1945 menyatakan: 'Setiap anak berhak atas kelangsungan hidup, tumbuh, dan berkembang serta berhak atas perlindungan dari kekerasan dan diskriminasi.'`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Berdasarkan Pasal 33 Ayat (4) UUD 1945, perekonomian nasional diselenggarakan berdasar atas demokrasi ekonomi dengan prinsip-prinsip berikut, KECUALI...`,
                    ans: "Liberalisasi pasar bebas",
                    opts: [
                        { text: "Liberalisasi pasar bebas", score: 1 },
                        { text: "Kebersamaan dan efisiensi berkeadilan", score: 0 },
                        { text: "Berkelanjutan dan berwawasan lingkungan", score: 0 },
                        { text: "Kemandirian", score: 0 },
                        { text: "Menjaga keseimbangan kemajuan dan kesatuan ekonomi nasional", score: 0 }
                    ],
                    exp: `Pasal 33 Ayat (4) UUD 1945 menyebutkan prinsip kebersamaan, efisiensi berkeadilan, berkelanjutan, berwawasan lingkungan, kemandirian, serta menjaga keseimbangan kemajuan dan kesatuan ekonomi nasional. Liberalisasi pasar bebas tidak termasuk di dalamnya.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Dalam menjalankan fungsi pengawasan terhadap pemerintah, Dewan Perwakilan Rakyat (DPR) memiliki beberapa hak konstitusional yang diatur dalam Pasal 20A Ayat (2) UUD 1945, yaitu...`,
                    ans: "Hak interpelasi, hak angket, dan hak menyatakan pendapat",
                    opts: [
                        { text: "Hak interpelasi, hak angket, dan hak menyatakan pendapat", score: 1 },
                        { text: "Hak budget, hak prerogatif, dan hak imunitas hukum mutlak", score: 0 },
                        { text: "Hak grasi, hak amnesti, dan hak rehabilitasi", score: 0 },
                        { text: "Hak uji materiil, hak inisiatif daerah, dan hak veto", score: 0 },
                        { text: "Hak petisi, hak mosi tidak percaya, dan hak membubarkan kabinet", score: 0 }
                    ],
                    exp: `Pasal 20A Ayat (2) UUD 1945 menyatakan bahwa dalam melaksanakan fungsinya, selain hak yang diatur dalam pasal-pasal lain UUD ini, DPR mempunyai hak interpelasi, hak angket, dan hak menyatakan pendapat.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Presiden tidak dapat membekukan dan/atau membubarkan Dewan Perwakilan Rakyat. Ketentuan konstitusional ini ditegaskan dalam Pasal 7C UUD 1945 dengan tujuan untuk...`,
                    ans: "Menjamin stabilitas sistem pemerintahan presidensial dan mekanisme checks and balances",
                    opts: [
                        { text: "Menjamin stabilitas sistem pemerintahan presidensial dan mekanisme checks and balances", score: 1 },
                        { text: "Menempatkan kedudukan lembaga legislatif jauh di atas lembaga eksekutif", score: 0 },
                        { text: "Menghapuskan seluruh kewenangan Presiden dalam proses pembentukan undang-undang", score: 0 },
                        { text: "Memberikan kekuasaan absolut kepada DPR untuk memberhentikan menteri kapan saja", score: 0 },
                        { text: "Mengubah sistem pemerintahan Indonesia menjadi sistem parlementer murni", score: 0 }
                    ],
                    exp: `Pasal 7C UUD 1945 memperkuat sistem presidensial agar Presiden dan DPR memiliki kedudukan sejajar (tidak saling menjatuhkan secara politis) demi menjaga mekanisme checks and balances.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Menurut Pasal 17 Ayat (2) dan (3) UUD 1945, menteri-menteri negara diangkat dan diberhentikan oleh Presiden, serta setiap menteri membidangi urusan tertentu dalam pemerintahan. Ketentuan ini menegaskan bahwa...`,
                    ans: "Menteri bertanggung jawab secara langsung kepada Presiden sebagai pembantu Presiden",
                    opts: [
                        { text: "Menteri bertanggung jawab secara langsung kepada Presiden sebagai pembantu Presiden", score: 1 },
                        { text: "Menteri bertanggung jawab secara kolektif kepada Dewan Perwakilan Rakyat", score: 0 },
                        { text: "Pengangkatan menteri harus mendapatkan persetujuan tertulis dari MPR", score: 0 },
                        { text: "Menteri memiliki masa jabatan tetap yang tidak dapat diberhentikan di tengah periode", score: 0 },
                        { text: "Jumlah kementerian negara tidak diatur dan tidak dibatasi oleh undang-undang", score: 0 }
                    ],
                    exp: `Dalam sistem presidensial berdasarkan Pasal 17 UUD 1945, menteri adalah pembantu Presiden yang diangkat dan diberhentikan oleh Presiden serta bertanggung jawab kepada Presiden.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Negara mengakui dan menghormati kesatuan-kesatuan masyarakat hukum adat beserta hak-hak tradisionalnya sepanjang masih hidup dan sesuai dengan perkembangan masyarakat dan prinsip Negara Kesatuan Republik Indonesia. Hal ini diatur dalam...`,
                    ans: "Pasal 18B Ayat (2) UUD 1945",
                    opts: [
                        { text: "Pasal 18B Ayat (2) UUD 1945", score: 1 },
                        { text: "Pasal 18A Ayat (2) UUD 1945", score: 0 },
                        { text: "Pasal 25A UUD 1945", score: 0 },
                        { text: "Pasal 26 Ayat (1) UUD 1945", score: 0 },
                        { text: "Pasal 33 Ayat (1) UUD 1945", score: 0 }
                    ],
                    exp: `Pasal 18B Ayat (2) UUD 1945 memberikan pengakuan dan penghormatan konstitusional terhadap kesatuan-kesatuan masyarakat hukum adat beserta hak-hak tradisionalnya yang diatur dalam undang-undang.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Wilayah Negara Kesatuan Republik Indonesia ditegaskan dalam Pasal 25A UUD 1945 sebagai...`,
                    ans: "Sebuah negara kepulauan yang berciri Nusantara dengan wilayah yang batas-batas dan hak-haknya ditetapkan dengan undang-undang",
                    opts: [
                        { text: "Sebuah negara kepulauan yang berciri Nusantara dengan wilayah yang batas-batas dan hak-haknya ditetapkan dengan undang-undang", score: 1 },
                        { text: "Sebuah negara kontinental dengan pembagian wilayah otonom berdasarkan batas kolonial", score: 0 },
                        { text: "Kesatuan wilayah daratan yang dikelilingi oleh perairan internasional bebas", score: 0 },
                        { text: "Wilayah federasi dari negara-negara bagian yang bergabung dalam Republik Indonesia", score: 0 },
                        { text: "Kawasan maritim yang pengelolaannya diserahkan sepenuhnya kepada pemerintah provinsi", score: 0 }
                    ],
                    exp: `Pasal 25A UUD 1945 berbunyi: 'Negara Kesatuan Republik Indonesia adalah sebuah negara kepulauan yang berciri Nusantara dengan wilayah yang batas-batas dan hak-haknya ditetapkan dengan undang-undang.'`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Perhatikan pernyataan mengenai kewarganegaraan menurut Pasal 26 Ayat (1) UUD 1945 berikut:<br>Yang menjadi warga negara ialah orang-orang bangsa Indonesia asli dan orang-orang bangsa lain yang...`,
                    ans: "Disahkan dengan undang-undang sebagai warga negara",
                    opts: [
                        { text: "Disahkan dengan undang-undang sebagai warga negara", score: 1 },
                        { text: "Telah bertempat tinggal di Indonesia sekurang-kurangnya \( 2 \) tahun berturut-turut", score: 0 },
                        { text: "Memiliki kartu izin tinggal tetap dari Kementerian Luar Negeri", score: 0 },
                        { text: "Menguasai Bahasa Indonesia serta hafal Pembukaan UUD 1945", score: 0 },
                        { text: "Menikah dengan warga negara Indonesia dan bekerja di instansi pemerintah", score: 0 }
                    ],
                    exp: `Pasal 26 Ayat (1) UUD 1945 menyatakan bahwa yang menjadi warga negara ialah orang-orang bangsa Indonesia asli dan orang-orang bangsa lain yang disahkan dengan undang-undang sebagai warga negara.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Fakir miskin dan anak-anak yang terlantar dipelihara oleh negara (Pasal 34 Ayat 1 UUD 1945). Wujud nyata kebijakan negara di sektor pendidikan yang sejalan dengan pasal tersebut dan Pasal 31 UUD 1945 adalah...`,
                    ans: "Penyelenggaraan program bantuan pendidikan seperti Kartu Indonesia Pintar (KIP) dan sekolah gratis wajib belajar",
                    opts: [
                        { text: "Penyelenggaraan program bantuan pendidikan seperti Kartu Indonesia Pintar (KIP) dan sekolah gratis wajib belajar", score: 1 },
                        { text: "Pemberian beasiswa eksklusif hanya bagi siswa dari keluarga aparatur negara", score: 0 },
                        { text: "Penyerahan seluruh pembiayaan sekolah dasar kepada pihak swasta dan komite orang tua", score: 0 },
                        { text: "Pembatasan kuota penerimaan siswa kurang mampu di sekolah negeri unggulan", score: 0 },
                        { text: "Pengalihan anggaran pendidikan untuk pembangunan infrastruktur komersial", score: 0 }
                    ],
                    exp: `Pasal 34 Ayat (1) mewajibkan negara memelihara fakir miskin dan anak terlantar, yang dalam bidang pendidikan diwujudkan melalui jaminan pembiayaan pendidikan dasar dan program afirmasi seperti KIP.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Pemilihan umum dilaksanakan secara langsung, umum, bebas, rahasia, jujur, dan adil setiap lima tahun sekali untuk memilih anggota DPR, DPD, Presiden dan Wakil Presiden, serta DPRD. Penyelenggara pemilihan umum menurut Pasal 22E Ayat (5) UUD 1945 adalah...`,
                    ans: "Suatu komisi pemilihan umum yang bersifat nasional, tetap, dan mandiri",
                    opts: [
                        { text: "Suatu komisi pemilihan umum yang bersifat nasional, tetap, dan mandiri", score: 1 },
                        { text: "Kementerian Dalam Negeri bersama pemerintah daerah provinsi dan kabupaten/kota", score: 0 },
                        { text: "Panitia pemilihan ad-hoc yang dibentuk oleh Presiden menjelang pemilu", score: 0 },
                        { text: "Majelis Permusyawaratan Rakyat bekerja sama dengan Mahkamah Konstitusi", score: 0 },
                        { text: "Dewan Perwakilan Rakyat bersama unsur perwakilan partai politik peserta pemilu", score: 0 }
                    ],
                    exp: `Pasal 22E Ayat (5) UUD 1945 menegaskan bahwa pemilihan umum diselenggarakan oleh suatu komisi pemilihan umum yang bersifat nasional, tetap, dan mandiri.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Dalam Aturan Tambahan Pasal II UUD 1945 hasil amendemen keempat ditegaskan bahwa dengan ditetapkannya perubahan Undang-Undang Dasar ini, Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 terdiri atas...`,
                    ans: "Pembukaan dan pasal-pasal",
                    opts: [
                        { text: "Pembukaan dan pasal-pasal", score: 1 },
                        { text: "Pembukaan, Batang Tubuh, dan Penjelasan", score: 0 },
                        { text: "Mukadimah, Pasal-pasal, dan Ketetapan MPR", score: 0 },
                        { text: "Pembukaan, Pasal-pasal, dan Aturan Peralihan yang terpisah", score: 0 },
                        { text: "Pancasila, Pembukaan, Batang Tubuh, dan Lampiran Resmi", score: 0 }
                    ],
                    exp: `Pasal II Aturan Tambahan UUD 1945 menyatakan: 'Dengan ditetapkannya perubahan Undang-Undang Dasar ini, Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 terdiri atas Pembukaan dan pasal-pasal.' (Penjelasan resmi tidak lagi menjadi bagian dari UUD 1945).`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Menurut Pasal 24A Ayat (1) UUD 1945, Mahkamah Agung memiliki kewenangan untuk mengadili pada tingkat kasasi, menguji peraturan perundang-undangan di bawah undang-undang terhadap...`,
                    ans: "Undang-undang",
                    opts: [
                        { text: "Undang-undang", score: 1 },
                        { text: "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945", score: 0 },
                        { text: "Ketetapan Majelis Permusyawaratan Rakyat", score: 0 },
                        { text: "Peraturan Daerah Provinsi dan Kabupaten/Kota", score: 0 },
                        { text: "Keputusan Tata Usaha Negara tingkat kementerian", score: 0 }
                    ],
                    exp: `Pasal 24A Ayat (1) UUD 1945 membagi kewenangan uji materiil: Mahkamah Agung menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang, sedangkan Mahkamah Konstitusi menguji undang-undang terhadap UUD 1945.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Atribut kenegaraan Republik Indonesia yang diatur dalam Bab XV UUD 1945 meliputi Bendera Negara, Bahasa Negara, Lambang Negara, serta Lagu Kebangsaan. Menurut Pasal 36A UUD 1945, Lambang Negara ialah...`,
                    ans: "Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika",
                    opts: [
                        { text: "Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika", score: 1 },
                        { text: "Sang Merah Putih dengan semboyan Tan Hana Dharma Mangrwa", score: 0 },
                        { text: "Burung Garuda dengan pita bertuliskan Tut Wuri Handayani", score: 0 },
                        { text: "Perisai Pancasila dengan semboyan Negara Kertagama", score: 0 },
                        { text: "Garuda Pancasila dengan lagu kebangsaan Indonesia Raya", score: 0 }
                    ],
                    exp: `Pasal 36A UUD 1945 menyatakan secara tegas bahwa Lambang Negara ialah Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - UUD 1945",
                    q: `Pemerintah mengusahakan dan menyelenggarakan satu sistem pendidikan nasional yang meningkatkan keimanan dan ketakwaan serta akhlak mulia dalam rangka mencerdaskan kehidupan bangsa. Pengaturan lebih lanjut mengenai sistem pendidikan nasional menurut Pasal 31 Ayat (3) UUD 1945 ditetapkan dengan...`,
                    ans: "Undang-undang",
                    opts: [
                        { text: "Undang-undang", score: 1 },
                        { text: "Peraturan Pemerintah", score: 0 },
                        { text: "Peraturan Presiden", score: 0 },
                        { text: "Peraturan Menteri Pendidikan", score: 0 },
                        { text: "Ketetapan MPR", score: 0 }
                    ],
                    exp: `Pasal 31 Ayat (3) UUD 1945 berbunyi: 'Pemerintah mengusahakan dan menyelenggarakan satu sistem pendidikan nasional, yang meningkatkan keimanan dan ketakwaan serta akhlak mulia dalam rangka mencerdaskan kehidupan bangsa, yang diatur dengan undang-undang.'`
                }
            ];

            soaluud.forEach((item) => {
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

            // SOAL TWK NKRI & BHINNEKA TUNGGAL IKA: Penilaian Benar = 1, Salah = 0
            const soalnkri = [
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Semboyan 'Bhinneka Tunggal Ika' pertama kali ditemukan dalam Kitab Sutasoma karya Mpu Tantular pada masa Kerajaan Majapahit. Makna filosofis utama dari kalimat 'Bhinneka Tunggal Ika Tan Hana Dharma Mangrwa' dalam konteks pendidikan multikultural di sekolah adalah...`,
                    ans: "Meskipun peserta didik berbeda suku, agama, dan budaya, hakikatnya tetap satu bangsa Indonesia dan tidak ada pengabdian yang mendua",
                    opts: [
                        { text: "Meskipun peserta didik berbeda suku, agama, dan budaya, hakikatnya tetap satu bangsa Indonesia dan tidak ada pengabdian yang mendua", score: 1 },
                        { text: "Menyeragamkan seluruh tradisi dan bahasa daerah siswa agar tercipta satu kebudayaan nasional yang homogen", score: 0 },
                        { text: "Memisahkan kelas pembelajaran berdasarkan latar belakang etnis untuk mencegah gesekan sosial di sekolah", score: 0 },
                        { text: "Mengutamakan budaya mayoritas di daerah setempat sebagai standar tunggal tata tertib peserta didik", score: 0 },
                        { text: "Membebaskan setiap kelompok siswa membentuk aturan sekolah sendiri sesuai adat istiadat daerah asalnya", score: 0 }
                    ],
                    exp: `Secara harfiah, 'Bhinneka Tunggal Ika Tan Hana Dharma Mangrwa' berarti berbeda-beda tetapi tetap satu jua, tidak ada pengabdian yang mendua. Dalam pendidikan, keberagaman siswa dikelola sebagai kekuatan pemersatu bangsa.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Perhatikan ilustrasi pembagian zona laut Indonesia berdasarkan Konvensi Hukum Laut PBB (UNCLOS 1982) berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='340' height='115' viewBox='0 0 340 115' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='20' width='65' height='70' rx='6' fill='#059669'/><text x='42' y='52' fill='#FFFFFF' font-size='10' font-weight='bold' text-anchor='middle'>Daratan</text><text x='42' y='65' fill='#FFFFFF' font-size='9' text-anchor='middle'>Pulau</text><rect x='75' y='20' width='85' height='70' fill='#4F46E5'/><text x='117' y='50' fill='#FFFFFF' font-size='10' font-weight='bold' text-anchor='middle'>Laut Teritorial</text><text x='117' y='65' fill='#FDE047' font-size='10' font-weight='bold' text-anchor='middle'>12 Mil</text><rect x='160' y='20' width='85' height='70' fill='#EC4899'/><text x='202' y='50' fill='#FFFFFF' font-size='10' font-weight='bold' text-anchor='middle'>Zona Tambahan</text><text x='202' y='65' fill='#FDE047' font-size='10' font-weight='bold' text-anchor='middle'>24 Mil</text><rect x='245' y='20' width='85' height='70' rx='6' fill='#D97706'/><text x='287' y='50' fill='#FFFFFF' font-size='10' font-weight='bold' text-anchor='middle'>ZEE</text><text x='287' y='65' fill='#FDE047' font-size='10' font-weight='bold' text-anchor='middle'>200 Mil</text></svg></div>Berdasarkan diagram batas maritim NKRI tersebut, lebar Zona Ekonomi Eksklusif (ZEE) Indonesia yang diukur dari garis pangkal laut wilayah adalah sejauh...`,
                    ans: "\\( 200 \\) mil laut",
                    opts: [
                        { text: "\\( 200 \\) mil laut", score: 1 },
                        { text: "\\( 12 \\) mil laut", score: 0 },
                        { text: "\\( 24 \\) mil laut", score: 0 },
                        { text: "\\( 350 \\) mil laut", score: 0 },
                        { text: "\\( 100 \\) mil laut", score: 0 }
                    ],
                    exp: `Sesuai UNCLOS 1982 dan UU No. 5 Tahun 1983, Zona Ekonomi Eksklusif (ZEE) Indonesia adalah jalur di luar dan berbatasan dengan laut wilayah Indonesia selebar \( 200 \) mil laut diukur dari garis pangkal.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Deklarasi Djuanda pada tanggal 13 Desember 1957 merupakan tonggak sejarah penting bagi keutuhan wilayah NKRI karena mengubah konsep wilayah laut Indonesia dari Ordonansi 1939 menjadi negara kepulauan. Dampak utama Deklarasi Djuanda terhadap luas wilayah Indonesia adalah...`,
                    ans: "Laut di antara pulau-pulau bukan lagi pemisah, melainkan penghubung yang menyatukan seluruh wilayah Indonesia",
                    opts: [
                        { text: "Laut di antara pulau-pulau bukan lagi pemisah, melainkan penghubung yang menyatukan seluruh wilayah Indonesia", score: 1 },
                        { text: "Setiap pulau besar di Indonesia memiliki kedaulatan laut teritorial masing-masing selebar \( 3 \) mil laut", score: 0 },
                        { text: "Kapal perang asing bebas melintasi perairan pedalaman Indonesia tanpa izin pemerintah pusat", score: 0 },
                        { text: "Wilayah perairan Indonesia dibagi menjadi wilayah otonomi maritim yang dikelola secara terpisah oleh provinsi", score: 0 },
                        { text: "Indonesia melepaskan klaim atas perairan antarpulau demi memperlancar jalur perdagangan internasional", score: 0 }
                    ],
                    exp: `Deklarasi Djuanda 1957 menegaskan bahwa segala perairan di sekitar, di antara, dan yang menghubungkan pulau-pulau yang termasuk daratan NKRI adalah bagian wajar dari wilayah daratan NKRI.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Sebagai seorang guru di sekolah yang memiliki peserta didik dari beragam latar belakang sosial ekonomi dan budaya, Anda merancang proyek kolaborasi lintas kelas untuk mempromosikan nilai-nilai Bhinneka Tunggal Ika. Prinsip utama Bhinneka Tunggal Ika yang tidak bersifat sektarian dan eksklusif bermakna bahwa...`,
                    ans: "Tidak ada kelompok yang merasa paling benar sendiri sehingga menutup diri dari dialog dan kerja sama dengan kelompok lain",
                    opts: [
                        { text: "Tidak ada kelompok yang merasa paling benar sendiri sehingga menutup diri dari dialog dan kerja sama dengan kelompok lain", score: 1 },
                        { text: "Setiap kelompok budaya berhak membentuk komunitas tertutup agar kemurnian tradisinya tidak terpengaruh budaya lain", score: 0 },
                        { text: "Kelompok mayoritas wajib menentukan arah kebijakan sekolah tanpa perlu mempertimbangkan aspirasi minoritas", score: 0 },
                        { text: "Perbedaan latar belakang budaya harus dihilangkan sepenuhnya melalui program asimilasi paksa di sekolah", score: 0 },
                        { text: "Identitas kedaerahan tidak boleh ditampilkan dalam kegiatan ekstrakurikuler maupun perayaan hari besar nasional", score: 0 }
                    ],
                    exp: `Bhinneka Tunggal Ika bersifat inklusif, tidak sektarian, dan tidak eksklusif, artinya tidak ada kelompok yang menganggap dirinya paling unggul atau menutup diri dari keberagaman bangsa.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Wawasan Nusantara merupakan cara pandang dan sikap bangsa Indonesia mengenai diri dan bentuk geografinya berdasarkan Pancasila dan UUD 1945. Perwujudan Kepulauan Nusantara sebagai satu kesatuan politik mengandung makna bahwa...`,
                    ans: "Seluruh kepulauan Nusantara merupakan satu kesatuan hukum dalam arti hanya ada satu hukum nasional yang mengabdi kepada kepentingan nasional",
                    opts: [
                        { text: "Seluruh kepulauan Nusantara merupakan satu kesatuan hukum dalam arti hanya ada satu hukum nasional yang mengabdi kepada kepentingan nasional", score: 1 },
                        { text: "Setiap provinsi berhak membentuk sistem peradilan pidana dan perdata tersendiri sesuai hukum adat setempat", score: 0 },
                        { text: "Kekayaan alam di suatu daerah hanya diperuntukkan bagi kesejahteraan penduduk asli di provinsi penghasil tersebut", score: 0 },
                        { text: "Ancaman keamanan terhadap satu pulau terluar menjadi tanggung jawab pemerintah daerah setempat secara mandiri", score: 0 },
                        { text: "Kebudayaan daerah yang berkembang di Nusantara berdiri terpisah tanpa memiliki keterkaitan sebagai budaya bangsa", score: 0 }
                    ],
                    exp: `Perwujudan Kepulauan Nusantara sebagai satu kesatuan politik menegaskan bahwa seluruh wilayah Nusantara dengan segala isi dan kekayaannya merupakan satu kesatuan wilayah, wadah, ruang hidup, serta satu kesatuan hukum nasional.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Konflik horizontal di masyarakat sering kali dipicu oleh penyebaran berita bohong (hoaks) bernuansa SARA di media sosial. Peran strategis ASN Guru dan Tenaga Kependidikan dalam menjaga keutuhan NKRI menghadapi ancaman nirmiliter tersebut adalah...`,
                    ans: "Mengintegrasikan literasi digital, verifikasi informasi, dan moderasi beragama dalam ekosistem pembelajaran di sekolah",
                    opts: [
                        { text: "Mengintegrasikan literasi digital, verifikasi informasi, dan moderasi beragama dalam ekosistem pembelajaran di sekolah", score: 1 },
                        { text: "Melarang seluruh peserta didik menggunakan perangkat digital dan akses internet selama masa pendidikan", score: 0 },
                        { text: "Membiarkan peserta didik berdebat bebas mengenai isu SARA di grup kelas tanpa pendampingan edukatif", score: 0 },
                        { text: "Menghapus seluruh materi sejarah perjuangan bangsa agar siswa tidak mengingat konflik masa lalu", score: 0 },
                        { text: "Membatasi interaksi sosial siswa hanya dengan teman yang berasal dari latar belakang suku yang sama", score: 0 }
                    ],
                    exp: `Ancaman nirmiliter di bidang sosial budaya dan informasi dihadapi dengan memperkuat ketahanan ideologi, literasi digital, serta moderasi beragama di lingkungan pendidikan.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Bentuk negara Indonesia adalah Negara Kesatuan yang berbentuk Republik (Pasal 1 Ayat 1 UUD 1945). Sistem penyelenggaraan pemerintahan daerah di dalam kerangka NKRI menerapkan asas desentralisasi, dekonsentrasi, dan tugas pembantuan. Urusan pemerintahan yang tetap menjadi kewenangan absolut pemerintah pusat meliputi...`,
                    ans: "Politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, serta agama",
                    opts: [
                        { text: "Politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, serta agama", score: 1 },
                        { text: "Pendidikan dasar dan menengah, kesehatan masyarakat, pekerjaan umum, serta penataan ruang", score: 0 },
                        { text: "Pengelolaan pariwisata daerah, koperasi, usaha mikro kecil menengah, dan kebudayaan lokal", score: 0 },
                        { text: "Perizinan mendirikan bangunan, pengelolaan sampah kota, dan transportasi umum antarkecamatan", score: 0 },
                        { text: "Pemberdayaan masyarakat desa, ketahanan pangan lokal, dan pelayanan administrasi kependudukan", score: 0 }
                    ],
                    exp: `Berdasarkan UU Pemerintahan Daerah, enam urusan pemerintahan absolut yang sepenuhnya menjadi kewenangan Pemerintah Pusat adalah politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, serta agama.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Sumpah Pemuda tanggal 28 Oktober 1928 merupakan kristalisasi semangat persatuan yang melampaui sekat-sekat kedaerahan (primordialisme). Nilai utama Sumpah Pemuda yang relevan bagi penempatan CPNS Guru dan Tendik di seluruh pelosok Nusantara adalah...`,
                    ans: "Kesediaan mengabdi dan mencerdaskan generasi bangsa di mana pun ditempatkan dalam wilayah NKRI tanpa memandang daerah asal",
                    opts: [
                        { text: "Kesediaan mengabdi dan mencerdaskan generasi bangsa di mana pun ditempatkan dalam wilayah NKRI tanpa memandang daerah asal", score: 1 },
                        { text: "Menuntut penempatan tugas hanya di daerah kelahiran agar tidak perlu beradaptasi dengan bahasa daerah baru", score: 0 },
                        { text: "Menggunakan bahasa daerah asal sebagai bahasa pengantar resmi di sekolah tempat bertugas", score: 0 },
                        { text: "Mengutamakan pelayanan administrasi pendidikan bagi masyarakat yang memiliki kesamaan marga atau suku", score: 0 },
                        { text: "Menolak mutasi tugas ke wilayah tertinggal, terdepan, dan terluar (3T) demi kenyamanan pribadi", score: 0 }
                    ],
                    exp: `Sumpah Pemuda menegaskan satu tanah air, satu bangsa, dan satu bahasa persatuan. ASN sebagai perekat dan pemersatu bangsa wajib siap mengabdi di seluruh wilayah NKRI.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Perhatikan diagram konsep ketahanan nasional berbasis Astagatra berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='100' viewBox='0 0 330 100' xmlns='http://www.w3.org/2000/svg'><rect x='15' y='25' width='125' height='50' rx='8' fill='#4F46E5'/><text x='77' y='47' fill='#FFFFFF' font-size='11' font-weight='bold' text-anchor='middle'>Trigatra (Alamiah)</text><text x='77' y='63' fill='#FDE047' font-size='10' text-anchor='middle'>3 Aspek Statis</text><text x='165' y='55' fill='#1E293B' font-size='16' font-weight='bold' text-anchor='middle'>+</text><rect x='190' y='25' width='125' height='50' rx='8' fill='#EC4899'/><text x='252' y='47' fill='#FFFFFF' font-size='11' font-weight='bold' text-anchor='middle'>Pancagatra (Sosial)</text><text x='252' y='63' fill='#FDE047' font-size='10' text-anchor='middle'>5 Aspek Dinamis</text></svg></div>Dalam konsep Ketahanan Nasional Indonesia, tiga aspek alamiah yang termasuk dalam Trigatra adalah...`,
                    ans: "Letak dan kondisi geografis, keadaan dan kekayaan alam, serta keadaan dan kemampuan penduduk",
                    opts: [
                        { text: "Letak dan kondisi geografis, keadaan dan kekayaan alam, serta keadaan dan kemampuan penduduk", score: 1 },
                        { text: "Ideologi, politik, dan ekonomi yang berkembang dalam kehidupan berbangsa dan bernegara", score: 0 },
                        { text: "Sosial budaya, pertahanan keamanan, dan sistem pendidikan nasional di seluruh wilayah", score: 0 },
                        { text: "Kedaulatan hukum, stabilitas moneter, dan hubungan diplomatik dengan negara tetangga", score: 0 },
                        { text: "Bahasa persatuan, lambang negara, dan lagu kebangsaan sebagai identitas nasional", score: 0 }
                    ],
                    exp: `Astagatra terdiri atas Trigatra (aspek alamiah: geografi, kekayaan alam, dan kependudukan) serta Pancagatra (aspek sosial: ideologi, politik, ekonomi, sosial budaya, dan pertahanan keamanan).`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Indonesia memiliki letak geografis yang sangat strategis pada posisi silang dunia, yakni di antara dua benua (Asia dan Australia) serta dua samudra (Hindia dan Pasifik). Implikasi positif posisi silang ini bagi pembangunan sektor pendidikan dan kebudayaan nasional adalah...`,
                    ans: "Mempermudah pertukaran ilmu pengetahuan, teknologi, dan diplomasi budaya dengan tetap menyaringnya berdasarkan nilai Pancasila",
                    opts: [
                        { text: "Mempermudah pertukaran ilmu pengetahuan, teknologi, dan diplomasi budaya dengan tetap menyaringnya berdasarkan nilai Pancasila", score: 1 },
                        { text: "Mengganti seluruh kurikulum pendidikan nasional dengan kurikulum negara-negara maju di kawasan Pasifik", score: 0 },
                        { text: "Menutup seluruh akses pertukaran pelajar internasional untuk mencegah masuknya budaya asing", score: 0 },
                        { text: "Menjadikan budaya asing sebagai tolok ukur utama keberhasilan pembentukan karakter peserta didik", score: 0 },
                        { text: "Menghapus pelajaran seni budaya tradisional karena dianggap tidak relevan dengan persaingan global", score: 0 }
                    ],
                    exp: `Posisi silang Indonesia memberikan peluang besar dalam pertukaran iptek dan kebudayaan global, yang harus dikelola secara selektif dengan filter nilai Pancasila dan Bhinneka Tunggal Ika.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Pada masa Agresi Militer Belanda II tanggal 19 Desember 1948, Ibu Kota Yogyakarta diduduki Belanda dan Presiden Soekarno beserta Wakil Presiden Mohammad Hatta ditawan. Untuk menjaga eksistensi dan kedaulatan NKRI di mata dunia internasional, dibentuklah Pemerintahan Darurat Republik Indonesia (PDRI) di Bukittinggi yang dipimpin oleh...`,
                    ans: "Sjafruddin Prawiranegara",
                    opts: [
                        { text: "Sjafruddin Prawiranegara", score: 1 },
                        { text: "Sri Sultan Hamengkubuwono IX", score: 0 },
                        { text: "Amir Sjarifuddin", score: 0 },
                        { text: "Mohammad Natsir", score: 0 },
                        { text: "Soetan Sjahrir", score: 0 }
                    ],
                    exp: `Sebelum ditawan Belanda, Presiden Soekarno memberikan mandat melalui radiogram kepada Menteri Kemakmuran Sjafruddin Prawiranegara untuk membentuk PDRI di Bukittinggi, Sumatra Barat, guna membuktikan NKRI tetap berdiri.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Setelah Konferensi Meja Bundar (KMB) tahun 1949, bentuk negara Indonesia sempat berubah menjadi Republik Indonesia Serikat (RIS). Namun, pada tanggal 17 Agustus 1950, Indonesia kembali ke bentuk Negara Kesatuan Republik Indonesia (NKRI) melalui proses...`,
                    ans: "Kesepakatan negara-negara bagian RIS untuk meleburkan diri kembali ke dalam Negara Kesatuan Republik Indonesia atas dorongan rakyat",
                    opts: [
                        { text: "Kesepakatan negara-negara bagian RIS untuk meleburkan diri kembali ke dalam Negara Kesatuan Republik Indonesia atas dorongan rakyat", score: 1 },
                        { text: "Intervensi militer Perserikatan Bangsa-Bangsa yang membubarkan seluruh pemerintahan negara bagian", score: 0 },
                        { text: "Dekrit Presiden yang membatalkan hasil Konferensi Meja Bundar secara sepihak tanpa persetujuan parlemen", score: 0 },
                        { text: "Referendum nasional yang diselenggarakan oleh Komisi Tiga Negara di seluruh wilayah kepulauan", score: 0 },
                        { text: "Penyerahan kedaulatan ulang dari Kerajaan Belanda kepada Dewan Perwakilan Rakyat Sementara", score: 0 }
                    ],
                    exp: `Bentuk negara serikat (RIS) tidak sesuai dengan cita-cita proklamasi dan kehendak rakyat, sehingga negara-negara bagian satu per satu menggabungkan diri kembali hingga akhirnya resmi menjadi NKRI pada 17 Agustus 1950.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Dalam upaya menjaga kerukunan umat beragama di Indonesia, dikenal konsep 'Tri Kerukunan Umat Beragama'. Berikut ini yang merupakan tiga pilar dalam Tri Kerukunan Umat Beragama adalah...`,
                    ans: "Kerukunan intern umat beragama, kerukunan antarumat beragama, dan kerukunan antara umat beragama dengan pemerintah",
                    opts: [
                        { text: "Kerukunan intern umat beragama, kerukunan antarumat beragama, dan kerukunan antara umat beragama dengan pemerintah", score: 1 },
                        { text: "Kerukunan antarsuku bangsa, kerukunan antargolongan politik, dan kerukunan antarwilayah otonom", score: 0 },
                        { text: "Kerukunan di lingkungan keluarga, kerukunan di lingkungan sekolah, dan kerukunan di lingkungan kerja", score: 0 },
                        { text: "Kerukunan antara guru dan siswa, kerukunan antarpegawai tata usaha, dan kerukunan dengan komite sekolah", score: 0 },
                        { text: "Kerukunan dalam bidang ekonomi, kerukunan dalam bidang hukum, dan kerukunan dalam bidang pertahanan", score: 0 }
                    ],
                    exp: `Tri Kerukunan Umat Beragama mencakup: (1) kerukunan intern umat beragama, (2) kerukunan antarumat beragama, dan (3) kerukunan antara umat beragama dengan pemerintah.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Sikap etnosentrisme yang berlebihan dalam kehidupan bermasyarakat dapat mengancam keutuhan NKRI karena...`,
                    ans: "Menilai kebudayaan kelompok lain dengan menggunakan standar kebudayaan sendiri serta menganggap budayanya paling tinggi",
                    opts: [
                        { text: "Menilai kebudayaan kelompok lain dengan menggunakan standar kebudayaan sendiri serta menganggap budayanya paling tinggi", score: 1 },
                        { text: "Mendorong pelestarian kesenian tradisional daerah agar dikenal oleh generasi muda di seluruh Indonesia", score: 0 },
                        { text: "Mengajarkan bahasa daerah kepada anak-anak sejak usia dini sebagai bentuk penghormatan terhadap leluhur", score: 0 },
                        { text: "Mengadakan festival budaya nusantara untuk memperkenalkan keragaman pakaian adat dari berbagai provinsi", score: 0 },
                        { text: "Menghargai perbedaan adat istiadat masyarakat setempat ketika bertugas sebagai ASN di daerah perantauan", score: 0 }
                    ],
                    exp: `Etnosentrisme adalah kecenderungan memandang budaya sendiri sebagai pusat segalanya dan merendahkan budaya lain, sehingga memicu prasangka sosial dan disintegrasi bangsa.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Sebuah satuan pendidikan menyelenggarakan peringatan Hari Sumpah Pemuda dengan menampilkan tarian daerah, pakaian adat, dan kuliner tradisional dari berbagai provinsi di Indonesia. Kegiatan ini mencerminkan asas Bhinneka Tunggal Ika yang bersifat...`,
                    ans: "Konvergen (menuju satu titik temu persatuan dalam keberagaman)",
                    opts: [
                        { text: "Konvergen (menuju satu titik temu persatuan dalam keberagaman)", score: 1 },
                        { text: "Divergen (memperlebar perbedaan identitas antarkelompok)", score: 0 },
                        { text: "Asimilatif (menghilangkan ciri khas budaya daerah tertentu)", score: 0 },
                        { text: "Eksklusif (membatasi partisipasi hanya untuk budaya mayoritas)", score: 0 },
                        { text: "Separatis (memisahkan kelompok budaya berdasarkan asal wilayah)", score: 0 }
                    ],
                    exp: `Bhinneka Tunggal Ika bersifat konvergen, artinya perbedaan yang ada tidak untuk dibesar-besarkan, melainkan dicari titik temunya guna memperkuat persatuan dan kesatuan bangsa.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: "Negara Kesatuan Republik Indonesia menganut prinsip negara kepulauan (archipelagic state). Jika luas seluruh wilayah perairan Indonesia sekitar \\( 3{,}25 \\) juta \\( \\text{km}^2 \\) dan luas daratannya sekitar \\( 1{,}90 \\) juta \\( \\text{km}^2 \\), maka rasio perkiraan luas perairan terhadap total luas wilayah NKRI adalah sekitar...",
                    ans: "\\( 63\\% \\) perairan dan \\( 37\\% \\) daratan",
                    opts: [
                        { text: "\\( 63\\% \\) perairan dan \\( 37\\% \\) daratan", score: 1 },
                        { text: "\\( 37\\% \\) perairan dan \\( 63\\% \\) daratan", score: 0 },
                        { text: "\\( 50\\% \\) perairan dan \\( 50\\% \\) daratan", score: 0 },
                        { text: "\\( 80\\% \\) perairan dan \\( 20\\% \\) daratan", score: 0 },
                        { text: "\\( 25\\% \\) perairan dan \\( 75\\% \\) daratan", score: 0 }
                    ],
                    exp: "Total luas wilayah Indonesia sekitar \\( 3{,}25 + 1{,}90 = 5{,}15 \\) juta \\( \\text{km}^2 \\). Proporsi perairan adalah \\( \\frac{3{,}25}{5{,}15} \\times 100\\% \\approx 63{,}1\\% \\) (sekitar \\( 63\\% \\)) dan daratan sekitar \\( 37\\% \\), menegaskan karakter negara maritim.",
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Peristiwa Pertempuran Surabaya pada tanggal 10 November 1945 yang dipicu oleh ultimatum tentara Sekutu setelah tewasnya Brigadir Jenderal A.W.S. Mallaby menjadi simbol heroik mempertahankan kedaulatan NKRI. Tokoh pemuda yang membakar semangat perlawanan rakyat Surabaya melalui pidato radio adalah...`,
                    ans: "Bung Tomo (Sutomo)",
                    opts: [
                        { text: "Bung Tomo (Sutomo)", score: 1 },
                        { text: "Bung Hatta (Mohammad Hatta)", score: 0 },
                        { text: "Jenderal Soedirman", score: 0 },
                        { text: "I Gusti Ngurah Rai", score: 0 },
                        { text: "Sultan Hasanuddin", score: 0 }
                    ],
                    exp: `Sutomo atau Bung Tomo membakar semangat juang arek-arek Suroboyo melalui siaran radio pemberontakan untuk mempertahankan kemerdekaan NKRI dari ancaman penjajahan kembali.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Dalam mengelola kelas yang heterogen, seorang guru menemukan adanya kecenderungan siswa berkelompok hanya berdasarkan asal daerah dan mengejek logat bicara siswa pindahan dari provinsi lain. Langkah pedagogis yang paling tepat berdasarkan nilai Bhinneka Tunggal Ika adalah...`,
                    ans: "Membentuk kelompok belajar heterogen, memfasilitasi pengenalan budaya daerah secara positif, dan menegakkan aturan anti-perundungan",
                    opts: [
                        { text: "Membentuk kelompok belajar heterogen, memfasilitasi pengenalan budaya daerah secara positif, dan menegakkan aturan anti-perundungan", score: 1 },
                        { text: "Memindahkan siswa pindahan tersebut ke kelas lain yang memiliki kesamaan latar belakang budaya", score: 0 },
                        { text: "Mengabaikan ejekan tersebut karena dianggap sebagai candaan wajar di kalangan peserta didik", score: 0 },
                        { text: "Melarang siswa pindahan berbicara di depan kelas agar tidak memicu reaksi dari siswa lainnya", score: 0 },
                        { text: "Memberikan sanksi skorsing massal kepada seluruh kelas tanpa melakukan dialog pembinaan karakter", score: 0 }
                    ],
                    exp: `Guru berperan membangun inklusivitas dengan membiasakan kerja sama lintas latar belakang, menumbuhkan empati terhadap keragaman logat/budaya, dan mencegah perundungan (bullying).`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Undang-Undang Nomor 24 Tahun 2009 mengatur tentang Bendera, Bahasa, dan Lambang Negara, serta Lagu Kebangsaan sebagai sarana pemersatu, identitas, dan wujud eksistensi bangsa. Berdasarkan ketentuan tersebut, posisi Bendera Negara Sang Merah Putih apabila dikibarkan bersama bendera negara lain dalam pertemuan internasional di Indonesia adalah...`,
                    ans: "Bendera Negara ditempatkan di sebelah kanan dari bendera negara lain atau di tempat yang paling utama",
                    opts: [
                        { text: "Bendera Negara ditempatkan di sebelah kanan dari bendera negara lain atau di tempat yang paling utama", score: 1 },
                        { text: "Bendera Negara ditempatkan di sebelah kiri dengan ukuran tiang lebih rendah sebagai bentuk penghormatan tamu", score: 0 },
                        { text: "Bendera Negara dikibarkan setelah seluruh bendera negara tamu terpasang sempurna di tiang utama", score: 0 },
                        { text: "Bendera Negara diletakkan di bagian belakang podium sedangkan bendera tamu berada di barisan depan", score: 0 },
                        { text: "Bendera Negara diganti dengan bendera organisasi internasional yang menyelenggarakan pertemuan", score: 0 }
                    ],
                    exp: `Menurut UU No. 24 Tahun 2009, apabila Bendera Negara dikibarkan bersama bendera negara lain, Bendera Negara ditempatkan di sebelah kanan (dari sudut pandang yang menghadap ke depan/audiens) atau di tempat yang paling utama.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Perwujudan Kepulauan Nusantara sebagai satu kesatuan ekonomi dalam konsep Wawasan Nusantara memiliki arti bahwa...`,
                    ans: "Tingkat perkembangan ekonomi harus serasi dan seimbang di seluruh daerah tanpa meninggalkan ciri khas yang dimiliki oleh daerah-daerah dalam pengembangan kehidupan ekonominya",
                    opts: [
                        { text: "Tingkat perkembangan ekonomi harus serasi dan seimbang di seluruh daerah tanpa meninggalkan ciri khas yang dimiliki oleh daerah-daerah dalam pengembangan kehidupan ekonominya", score: 1 },
                        { text: "Seluruh kegiatan perdagangan antarpulau harus menggunakan sistem barter agar tidak bergantung pada mata uang nasional", score: 0 },
                        { text: "Daerah yang memiliki sumber daya alam melimpah berhak membatasi distribusi barang pokok ke provinsi lain", score: 0 },
                        { text: "Pembangunan infrastruktur pendidikan dan ekonomi hanya dipusatkan di wilayah dengan kepadatan penduduk tertinggi", score: 0 },
                        { text: "Setiap pemerintah daerah diperbolehkan menerbitkan mata uang lokal untuk mempercepat transaksi di wilayahnya", score: 0 }
                    ],
                    exp: `Satu kesatuan ekonomi bermakna kekayaan wilayah Nusantara adalah modal dan milik bersama bangsa, serta tingkat perkembangan ekonomi harus serasi dan seimbang di seluruh daerah.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Salah satu ancaman serius terhadap keutuhan Negara Kesatuan Republik Indonesia adalah gerakan separatisme bersenjata maupun politik yang ingin memisahkan diri dari wilayah NKRI. Sikap tegas ASN Guru dan Tendik terhadap paham separatisme adalah...`,
                    ans: "Menolak segala bentuk propaganda separatisme, menanamkan cinta tanah air kepada peserta didik, dan setia kepada NKRI",
                    opts: [
                        { text: "Menolak segala bentuk propaganda separatisme, menanamkan cinta tanah air kepada peserta didik, dan setia kepada NKRI", score: 1 },
                        { text: "Bersikap netral dengan tidak memihak NKRI maupun gerakan separatisme demi menjaga keamanan pribadi", score: 0 },
                        { text: "Memfasilitasi diskusi terbuka yang mempromosikan pemisahan wilayah sebagai bentuk kebebasan akademik", score: 0 },
                        { text: "Menyebarkan pamflet gerakan separatisme di grup komunikasi guru sebagai bahan kajian alternatif", score: 0 },
                        { text: "Menghindari pengajaran sejarah integrasi nasional agar tidak menyinggung kelompok simpatisan separatisme", score: 0 }
                    ],
                    exp: `Setiap ASN terikat sumpah setia kepada Pancasila, UUD 1945, Negara, dan Pemerintah, serta wajib menjadi garda terdepan dalam menjaga keutuhan wilayah NKRI dari separatisme.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Bhinneka Tunggal Ika mengajarkan prinsip 'common denominator' dalam kehidupan berbangsa, yaitu...`,
                    ans: "Mencari persamaan dalam perbedaan sebagai landasan hidup bersama dalam satu negara kesatuan",
                    opts: [
                        { text: "Mencari persamaan dalam perbedaan sebagai landasan hidup bersama dalam satu negara kesatuan", score: 1 },
                        { text: "Menghapus seluruh perbedaan tradisi agar masyarakat memiliki pola pikir yang seragam", score: 0 },
                        { text: "Mempertajam perbedaan identitas kelompok untuk menunjukkan keunikan masing-masing daerah", score: 0 },
                        { text: "Menyerahkan penyelesaian seluruh konflik sosial kepada lembaga internasional di luar negeri", score: 0 },
                        { text: "Membentuk wilayah otonomi khusus bagi setiap suku bangsa agar tidak saling berinteraksi", score: 0 }
                    ],
                    exp: `Prinsip common denominator berarti mencari dan memperkuat titik persamaan (nilai kemanusiaan, kebangsaan, dan persatuan) di tengah beragam perbedaan suku, agama, ras, dan antargolongan.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Perhatikan ilustrasi pilar-pilar kebangsaan Indonesia berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='340' height='105' viewBox='0 0 340 105' xmlns='http://www.w3.org/2000/svg'><rect x='20' y='10' width='300' height='22' rx='4' fill='#1E293B'/><text x='170' y='25' fill='#FDE047' font-size='10' font-weight='bold' text-anchor='middle'>EMPAT KONSENSUS DASAR BERBANGSA</text><rect x='25' y='36' width='62' height='54' rx='4' fill='#4F46E5'/><text x='56' y='66' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Pancasila</text><rect x='99' y='36' width='62' height='54' rx='4' fill='#EC4899'/><text x='130' y='66' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>UUD 1945</text><rect x='173' y='36' width='62' height='54' rx='4' fill='#059669'/><text x='204' y='66' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>NKRI</text><rect x='247' y='36' width='68' height='54' rx='4' fill='#D97706'/><text x='281' y='62' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>Bhinneka</text><text x='281' y='73' fill='#FFFFFF' font-size='8' font-weight='bold' text-anchor='middle'>Tunggal Ika</text></svg></div>Hubungan fungsional antara NKRI sebagai bentuk negara dan Bhinneka Tunggal Ika sebagai semboyan negara adalah...`,
                    ans: "NKRI menjadi wadah tunggal bernegara, sedangkan Bhinneka Tunggal Ika menjadi perekat sosial yang menjaga keutuhan wadah tersebut dari perpecahan",
                    opts: [
                        { text: "NKRI menjadi wadah tunggal bernegara, sedangkan Bhinneka Tunggal Ika menjadi perekat sosial yang menjaga keutuhan wadah tersebut dari perpecahan", score: 1 },
                        { text: "NKRI mengatur pembagian kekuasaan daerah, sedangkan Bhinneka Tunggal Ika menggantikan kedudukan UUD 1945", score: 0 },
                        { text: "Bhinneka Tunggal Ika menuntut pembentukan negara bagian, sedangkan NKRI membatasi kebebasan berbudaya", score: 0 },
                        { text: "Keduanya hanya berlaku pada masa perjuangan kemerdekaan sebelum berlakunya otonomi daerah", score: 0 },
                        { text: "NKRI berfokus pada hubungan luar negeri, sedangkan Bhinneka Tunggal Ika hanya mengatur tata bahasa resmi", score: 0 }
                    ],
                    exp: `Dalam Empat Konsensus Dasar Berbangsa dan Bernegara, Pancasila adalah dasar/ideologi, UUD 1945 adalah konstitusi, NKRI adalah bentuk negara (wadah), dan Bhinneka Tunggal Ika adalah semboyan pemersatu.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Pada tanggal 1 Mei 1963, wilayah Irian Barat secara resmi kembali ke pangkuan Negara Kesatuan Republik Indonesia setelah melalui masa administrasi sementara PBB (UNTEA) dan dilanjutkan dengan Penentuan Pendapat Rakyat (Pepera) tahun 1969. Peristiwa ini menegaskan prinsip hukum internasional yang dianut NKRI, yaitu...`,
                    ans: "Uti possidetis juris (batas wilayah negara baru mengikuti batas wilayah administratif bekas penjajahnya)",
                    opts: [
                        { text: "Uti possidetis juris (batas wilayah negara baru mengikuti batas wilayah administratif bekas penjajahnya)", score: 1 },
                        { text: "Terra nullius (wilayah tidak bertuan yang dapat diklaim bebas oleh negara mana pun)", score: 0 },
                        { text: "Mare liberum (laut bebas yang tidak dapat dimiliki oleh negara kepulauan)", score: 0 },
                        { text: "Pacta sunt servanda (perjanjian antarnegara tidak boleh dibatalkan oleh parlemen)", score: 0 },
                        { text: "Jus soli (penentuan kewarganegaraan berdasarkan tempat kelahiran seseorang)", score: 0 }
                    ],
                    exp: `Prinsip uti possidetis juris menyatakan bahwa negara yang merdeka mewarisi batas wilayah administratif bekas penjajahnya (Hindia Belanda, termasuk seluruh wilayah Papua/Irian Barat).`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Sebagai Tenaga Kependidikan yang bertugas melayani administrasi penerimaan peserta didik baru (PPDB) di sekolah negeri, Anda melihat ada panitia yang berupaya meloloskan calon siswa tertentu karena kesamaan ikatan kedaerahan (nepotisme primordial). Tindakan yang harus Anda lakukan untuk menegakkan integritas dan keadilan dalam kerangka NKRI adalah...`,
                    ans: "Menolak praktik tersebut dengan tegas dan memastikan seleksi berjalan objektif sesuai aturan zonasi, afirmasi, dan prestasi yang berlaku",
                    opts: [
                        { text: "Menolak praktik tersebut dengan tegas dan memastikan seleksi berjalan objektif sesuai aturan zonasi, afirmasi, dan prestasi yang berlaku", score: 1 },
                        { text: "Menyetujui permintaan tersebut selama calon siswa berasal dari daerah yang sama dengan kepala sekolah", score: 0 },
                        { text: "Membiarkan pelanggaran tersebut terjadi agar hubungan kerja antarpanitia tetap harmonis", score: 0 },
                        { text: "Meminta imbalan biaya administrasi tambahan sebagai kompensasi atas kelulusan jalur khusus tersebut", score: 0 },
                        { text: "Mengalihkan berkas pendaftaran siswa dari luar daerah ke urutan paling bawah tanpa verifikasi", score: 0 }
                    ],
                    exp: `Primordialisme sempit dan nepotisme merusak keadilan sosial serta persatuan bangsa. ASN wajib melayani seluruh warga negara secara adil tanpa diskriminasi asal daerah.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Integrasi nasional Indonesia dapat terwujud secara kokoh apabila didukung oleh berbagai faktor pendorong. Berikut ini yang merupakan faktor pendorong utama integrasi nasional bangsa Indonesia adalah...`,
                    ans: "Adanya rasa senasib dan seperjuangan akibat pengalaman sejarah serta penggunaan Bahasa Indonesia sebagai bahasa persatuan",
                    opts: [
                        { text: "Adanya rasa senasib dan seperjuangan akibat pengalaman sejarah serta penggunaan Bahasa Indonesia sebagai bahasa persatuan", score: 1 },
                        { text: "Ketimpangan pembangunan infrastruktur antara wilayah perkotaan dan daerah tertinggal", score: 0 },
                        { text: "Sikap fanatisme berlebihan terhadap kelompok dan budaya lokal masing-masing", score: 0 },
                        { text: "Lemahnya penegakan hukum terhadap penyebar ujaran kebencian di ruang publik", score: 0 },
                        { text: "Kurangnya penghargaan terhadap keragaman adat istiadat masyarakat minoritas", score: 0 }
                    ],
                    exp: `Faktor pendorong integrasi nasional meliputi faktor sejarah yang menimbulkan rasa senasib seperjuangan, keinginan untuk bersatu (Sumpah Pemuda), rasa cinta tanah air, dan bahasa persatuan.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Dalam kerangka Negara Kesatuan Republik Indonesia, pemberian otonomi khusus kepada daerah tertentu seperti Provinsi Aceh, Provinsi Papua, Daerah Khusus Jakarta, dan Daerah Istimewa Yogyakarta bertujuan untuk...`,
                    ans: "Mengakomodasi kekhususan sejarah, budaya, dan aspirasi daerah guna mempererat integrasi dalam bingkai NKRI",
                    opts: [
                        { text: "Mengakomodasi kekhususan sejarah, budaya, dan aspirasi daerah guna mempererat integrasi dalam bingkai NKRI", score: 1 },
                        { text: "Mempersiapkan daerah-daerah tersebut menjadi negara federasi yang terpisah dari pemerintah pusat", score: 0 },
                        { text: "Menghapuskan berlakunya Undang-Undang Dasar 1945 di wilayah yang berstatus otonomi khusus", score: 0 },
                        { text: "Membebaskan pemerintah daerah khusus dari kewajiban pemeriksaan keuangan oleh BPK", score: 0 },
                        { text: "Melarang warga negara dari provinsi lain untuk bekerja sebagai ASN di daerah otonomi khusus", score: 0 }
                    ],
                    exp: `Pasal 18B Ayat (1) UUD 1945 mengakui dan menghormati satuan-satuan pemerintahan daerah yang bersifat khusus atau bersifat istimewa sebagai wujud fleksibilitas NKRI dalam merawat persatuan.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Perhatikan beberapa sikap dalam kehidupan bermasyarakat berikut:<br>1) Menghormati tetangga yang merayakan hari besar keagamaan.<br>2) Mempelajari kesenian daerah lain sebagai bagian dari kekayaan budaya nasional.<br>3) Menganggap adat istiadat daerah sendiri paling beradab dibandingkan daerah lain.<br>4) Mengutamakan musyawarah dalam menyelesaikan perbedaan pendapat di sekolah.<br>Sikap yang mencerminkan penghayatan terhadap semboyan Bhinneka Tunggal Ika ditunjukkan oleh nomor...`,
                    ans: "\\( 1 \\), \\( 2 \\), dan \\( 4 \\)",
                    opts: [
                        { text: "\\( 1 \\), \\( 2 \\), dan \\( 4 \\)", score: 1 },
                        { text: "\\( 1 \\), \\( 2 \\), dan \\( 3 \\)", score: 0 },
                        { text: "\\( 2 \\), \\( 3 \\), dan \\( 4 \\)", score: 0 },
                        { text: "\\( 1 \\), \\( 3 \\), dan \\( 4 \\)", score: 0 },
                        { text: "\\( 1 \\), \\( 2 \\), \\( 3 \\), dan \\( 4 \\)", score: 0 }
                    ],
                    exp: `Pernyataan nomor \( 1 \), \( 2 \), dan \( 4 \) menunjukkan toleransi, apresiasi budaya, dan musyawarah. Sedangkan nomor \( 3 \) merupakan sikap etnosentrisme yang bertentangan dengan Bhinneka Tunggal Ika.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Bahasa Indonesia berkedudukan sebagai Bahasa Nasional sekaligus Bahasa Negara. Fungsi Bahasa Indonesia sebagai Bahasa Negara dalam penyelenggaraan pendidikan nasional adalah...`,
                    ans: "Sebagai bahasa pengantar resmi di lembaga pendidikan dan sarana pengembangan kebudayaan serta ilmu pengetahuan nasional",
                    opts: [
                        { text: "Sebagai bahasa pengantar resmi di lembaga pendidikan dan sarana pengembangan kebudayaan serta ilmu pengetahuan nasional", score: 1 },
                        { text: "Sebagai satu-satunya bahasa yang boleh digunakan dalam percakapan keluarga di rumah", score: 0 },
                        { text: "Untuk menggantikan seluruh kosakata bahasa daerah yang terdapat dalam kamus budaya lokal", score: 0 },
                        { text: "Sebagai bahasa diplomatik eksklusif yang hanya digunakan oleh pejabat tinggi negara", score: 0 },
                        { text: "Untuk membatasi penggunaan bahasa asing dalam penelitian ilmiah di perguruan tinggi", score: 0 }
                    ],
                    exp: `Sebagai Bahasa Negara (Pasal 36 UUD 1945 & UU No. 24 Tahun 2009), Bahasa Indonesia berfungsi sebagai bahasa resmi kenegaraan, bahasa pengantar pendidikan, komunikasi tingkat nasional, dan pengembangan iptek.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Konsep 'Bela Negara' dalam upaya mempertahankan kedaulatan dan keutuhan NKRI tidak hanya dilakukan melalui perjuangan fisik mengangkat senjata, tetapi juga melalui pengabdian sesuai profesi. Wujud konkret bela negara bagi seorang ASN Guru adalah...`,
                    ans: "Melaksanakan pembelajaran berkualitas secara disiplin, menanamkan karakter kebangsaan, dan menolak paham radikalisme di sekolah",
                    opts: [
                        { text: "Melaksanakan pembelajaran berkualitas secara disiplin, menanamkan karakter kebangsaan, dan menolak paham radikalisme di sekolah", score: 1 },
                        { text: "Meninggalkan tugas mengajar di kelas untuk mengikuti latihan militer sukarela sepanjang tahun ajaran", score: 0 },
                        { text: "Mewajibkan seluruh siswa menghafal nama-nama alutsista militer sebagai syarat kelulusan mata pelajaran", score: 0 },
                        { text: "Menutup diri dari perkembangan teknologi pembelajaran global demi menjaga tradisi lama", score: 0 },
                        { text: "Mengutamakan kegiatan organisasi di luar sekolah dibandingkan tugas utama mendidik peserta didik", score: 0 }
                    ],
                    exp: `Sesuai UU Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara, pengabdian sesuai profesi merupakan salah satu bentuk keikutsertaan warga negara dalam upaya bela negara.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Perwujudan Kepulauan Nusantara sebagai satu kesatuan pertahanan dan keamanan dalam konsep Wawasan Nusantara mengandung makna bahwa...`,
                    ans: "Ancaman terhadap satu pulau atau satu daerah pada hakikatnya merupakan ancaman terhadap seluruh bangsa dan negara",
                    opts: [
                        { text: "Ancaman terhadap satu pulau atau satu daerah pada hakikatnya merupakan ancaman terhadap seluruh bangsa dan negara", score: 1 },
                        { text: "Setiap provinsi wajib membentuk angkatan bersenjata daerah sendiri untuk menjaga wilayah perbatasannya", score: 0 },
                        { text: "Pertahanan wilayah kepulauan sepenuhnya diserahkan kepada kerja sama keamanan dengan negara tetangga", score: 0 },
                        { text: "Hanya penduduk yang tinggal di wilayah perbatasan yang berkewajiban menjaga kedaulatan NKRI", score: 0 },
                        { text: "Gangguan keamanan di pulau terluar tidak memengaruhi stabilitas nasional di pusat pemerintahan", score: 0 }
                    ],
                    exp: `Satu kesatuan pertahanan dan keamanan menegaskan bahwa ancaman terhadap satu bagian wilayah NKRI adalah ancaman terhadap seluruh bangsa dan negara, sehingga setiap warga negara memiliki hak dan kewajiban yang sama dalam pembelaan negara.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Serangan Umum 1 Maret 1949 di Yogyakarta yang dipimpin oleh Letnan Kolonel Soeharto atas gagasan Sri Sultan Hamengkubuwono IX memiliki arti strategis yang sangat vital bagi eksistensi NKRI, yaitu...`,
                    ans: "Membuktikan kepada dunia internasional dan Dewan Keamanan PBB bahwa TNI dan Republik Indonesia masih ada dan berdaulat",
                    opts: [
                        { text: "Membuktikan kepada dunia internasional dan Dewan Keamanan PBB bahwa TNI dan Republik Indonesia masih ada dan berdaulat", score: 1 },
                        { text: "Mengakhiri secara permanen seluruh kehadiran militer Belanda di wilayah Irian Barat", score: 0 },
                        { text: "Menetapkan Yogyakarta sebagai ibu kota permanen Negara Kesatuan Republik Indonesia selamanya", score: 0 },
                        { text: "Membubarkan pemerintahan sipil dan memberlakukan pemerintahan militer di seluruh Pulau Jawa", score: 0 },
                        { text: "Menolak seluruh jalur diplomasi perundingan dengan pihak Kerajaan Belanda di forum PBB", score: 0 }
                    ],
                    exp: `Belanda menyebarkan propaganda bahwa TNI dan RI telah hancur pasca-Agresi Militer II. Serangan Umum 1 Maret 1949 mematahkan propaganda tersebut dan memperkuat posisi tawar diplomasi RI di PBB.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Dalam masyarakat majemuk seperti Indonesia, terdapat dua jenis diferensiasi sosial, yaitu diferensiasi horizontal (suku, agama, ras) dan diferensiasi vertikal (stratifikasi ekonomi/pendidikan). Sikap moderat yang harus dikembangkan di satuan pendidikan dalam menyikapi kemajemukan tersebut adalah...`,
                    ans: "Menghargai kesetaraan martabat setiap warga sekolah tanpa membedakan status sosial maupun latar belakang kultural",
                    opts: [
                        { text: "Menghargai kesetaraan martabat setiap warga sekolah tanpa membedakan status sosial maupun latar belakang kultural", score: 1 },
                        { text: "Memberikan perlakuan istimewa kepada siswa dari keluarga pejabat dan pengusaha besar", score: 0 },
                        { text: "Mengelompokkan ruang tunggu orang tua siswa berdasarkan tingkat pendapatan ekonomi keluarga", score: 0 },
                        { text: "Menilai kecerdasan akademik siswa berdasarkan asal daerah dan bahasa ibu yang digunakannya", score: 0 },
                        { text: "Membatasi kesempatan menjadi ketua OSIS hanya bagi siswa yang berasal dari suku mayoritas", score: 0 }
                    ],
                    exp: `Kemajemukan sosial menuntut sikap egaliter (kesetaraan) dan penghormatan terhadap martabat manusia sebagaimana diamanatkan oleh Pancasila dan Bhinneka Tunggal Ika.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Lagu Kebangsaan Indonesia Raya yang diciptakan oleh Wage Rudolf Supratman pertama kali diperdengarkan secara instrumental pada penutupan Kongres Pemuda II tanggal 28 Oktober 1928. Berdasarkan UU No. 24 Tahun 2009, sikap yang wajib dilakukan oleh setiap orang yang hadir pada saat Lagu Kebangsaan diperdengarkan dan/atau dinyanyikan adalah...`,
                    ans: "Berdiri tegak dengan sikap hormat",
                    opts: [
                        { text: "Berdiri tegak dengan sikap hormat", score: 1 },
                        { text: "Duduk tenang sambil menyilangkan kedua tangan di depan dada", score: 0 },
                        { text: "Melanjutkan aktivitas administrasi seperti biasa selama tidak bersuara keras", score: 0 },
                        { text: "Bertepuk tangan meriah di tengah-tengah bait lagu sedang dinyanyikan", score: 0 },
                        { text: "Merekam video sambil berbicara dengan rekan di sebelahnya", score: 0 }
                    ],
                    exp: `Pasal 62 UU No. 24 Tahun 2009 menetapkan bahwa setiap orang yang hadir pada saat Lagu Kebangsaan diperdengarkan dan/atau dinyanyikan, wajib berdiri tegak dengan sikap hormat.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Salah satu prinsip utama Bhinneka Tunggal Ika adalah tidak bersifat formalistis yang hanya menunjukkan perilaku semu. Contoh perilaku guru yang mencerminkan penghayatan Bhinneka Tunggal Ika secara substantif (bukan formalistis) adalah...`,
                    ans: "Konsisten bersikap adil, empatik, dan inklusif dalam setiap interaksi keseharian dengan siswa maupun rekan kerja lintas budaya",
                    opts: [
                        { text: "Konsisten bersikap adil, empatik, dan inklusif dalam setiap interaksi keseharian dengan siswa maupun rekan kerja lintas budaya", score: 1 },
                        { text: "Mengenakan pakaian adat hanya saat upacara hari besar nasional namun tetap mendiskriminasi siswa minoritas di kelas", score: 0 },
                        { text: "Memasang poster semboyan Bhinneka Tunggal Ika di dinding kelas tetapi membiarkan perundungan antarsiswa", score: 0 },
                        { text: "Mengucapkan salam lintas agama di depan pengawas sekolah namun bersikap intoleran dalam rapat internal", score: 0 },
                        { text: "Menghafalkan sejarah Kitab Sutasoma untuk ujian kenaikan pangkat tanpa menerapkannya dalam pelayanan publik", score: 0 }
                    ],
                    exp: `Bhinneka Tunggal Ika menuntut ketulusan sikap substantif dalam kehidupan sehari-hari, bukan sekadar simbolisme atau pencitraan formalistis semata.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Wilayah perbatasan darat Negara Kesatuan Republik Indonesia berbatasan langsung dengan tiga negara tetangga. Ketiga negara yang memiliki batas darat langsung dengan wilayah NKRI adalah...`,
                    ans: "Malaysia, Papua Nugini, dan Timor Leste",
                    opts: [
                        { text: "Malaysia, Papua Nugini, dan Timor Leste", score: 1 },
                        { text: "Malaysia, Singapura, dan Brunei Darussalam", score: 0 },
                        { text: "Australia, Papua Nugini, dan Filipina", score: 0 },
                        { text: "Thailand, Malaysia, dan Timor Leste", score: 0 },
                        { text: "Vietnam, Filipina, dan Papua Nugini", score: 0 }
                    ],
                    exp: `NKRI memiliki batas darat langsung dengan tiga negara: Malaysia (di Pulau Kalimantan), Papua Nugini (di Pulau Papua), dan Timor Leste (di Pulau Timor).`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Konferensi Asia-Afrika (KAA) yang diselenggarakan di Bandung pada tanggal 18–24 April 1955 menghasilkan Dasasila Bandung. Peran penting penyelenggaraan KAA bagi kedaulatan NKRI pada masa itu adalah...`,
                    ans: "Memperoleh dukungan solidaritas internasional negara-negara Asia-Afrika terhadap perjuangan Indonesia membebaskan Irian Barat",
                    opts: [
                        { text: "Memperoleh dukungan solidaritas internasional negara-negara Asia-Afrika terhadap perjuangan Indonesia membebaskan Irian Barat", score: 1 },
                        { text: "Membentuk pakta pertahanan militer bersama negara-negara blok Barat untuk menghadapi perang dingin", score: 0 },
                        { text: "Menyerahkan pengelolaan wilayah perairan Nusantara kepada sekretariat tetap Konferensi Asia-Afrika", score: 0 },
                        { text: "Menghapuskan prinsip politik luar negeri bebas aktif yang dianut oleh Pemerintah Indonesia", score: 0 },
                        { text: "Mengubah bentuk negara kesatuan menjadi konfederasi negara-negara Asia Tenggara", score: 0 }
                    ],
                    exp: `KAA 1955 di Bandung meningkatkan martabat diplomasi Indonesia di dunia dan menggalang dukungan internasional atas hak kedaulatan NKRI terhadap Irian Barat.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Dalam menghadapi arus globalisasi dan masuknya budaya populer asing yang sangat masif di kalangan pelajar, strategi kebudayaan yang paling selaras dengan semangat Wawasan Nusantara dan Bhinneka Tunggal Ika adalah...`,
                    ans: "Mengembangkan kreativitas siswa untuk mengaktualisasikan nilai budaya lokal dalam kemasan modern tanpa kehilangan jati diri bangsa",
                    opts: [
                        { text: "Mengembangkan kreativitas siswa untuk mengaktualisasikan nilai budaya lokal dalam kemasan modern tanpa kehilangan jati diri bangsa", score: 1 },
                        { text: "Melarang seluruh bentuk karya seni modern agar siswa hanya mengonsumsi kesenian tradisional kuno", score: 0 },
                        { text: "Meninggalkan kesenian daerah karena dianggap tidak mampu bersaing di era digital", score: 0 },
                        { text: "Meniru sepenuhnya gaya hidup individualistis negara maju demi mempercepat modernisasi sekolah", score: 0 },
                        { text: "Memisahkan siswa yang menyukai budaya populer dengan siswa yang menyukai kesenian tradisional", score: 0 }
                    ],
                    exp: `Ketahanan sosial budaya diwujudkan dengan merawat jati diri dan kearifan lokal Nusantara sekaligus adaptif berinovasi mengikuti perkembangan zaman.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Salah satu fungsi utama Aparatur Sipil Negara (ASN), termasuk Guru dan Tenaga Kependidikan, menurut Undang-Undang ASN adalah sebagai perekat dan pemersatu bangsa. Implementasi fungsi ini ketika terjadi perbedaan pilihan politik di lingkungan kerja menjelang pemilihan umum adalah...`,
                    ans: "Menjaga netralitas ASN, tidak membawa atribut atau kampanye politik ke sekolah, serta tetap menjaga kekompakan tim kerja",
                    opts: [
                        { text: "Menjaga netralitas ASN, tidak membawa atribut atau kampanye politik ke sekolah, serta tetap menjaga kekompakan tim kerja", score: 1 },
                        { text: "Mengarahkan peserta didik dan orang tua siswa untuk memilih pasangan calon tertentu yang didukung pimpinan", score: 0 },
                        { text: "Membentuk grup diskusi politik praktis di ruang guru yang memicu polarisasi antarpegawai", score: 0 },
                        { text: "Menolak bekerja sama dengan rekan guru yang memiliki preferensi politik berbeda", score: 0 },
                        { text: "Menggunakan fasilitas percetakan sekolah untuk menggandakan materi sosialisasi partai politik", score: 0 }
                    ],
                    exp: `Netralitas ASN adalah syarat mutlak agar birokrasi dan layanan pendidikan tetap profesional, objektif, dan mampu menjadi perekat persatuan bangsa di tengah perbedaan pilihan politik masyarakat.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - NKRI & Bhinneka",
                    q: `Komitmen kebangsaan untuk menjaga keutuhan Negara Kesatuan Republik Indonesia berdiri di atas prinsip bahwa negara melindungi segenap bangsa Indonesia dan seluruh tumpah darah Indonesia. Apabila terdapat daerah tertinggal yang mengalami keterbatasan akses pendidikan, wujud nyata keadilan dalam kerangka NKRI adalah...`,
                    ans: "Pemerintah pusat dan daerah bersinergi melakukan pemerataan distribusi guru, infrastruktur sekolah, serta afirmasi anggaran pendidikan",
                    opts: [
                        { text: "Pemerintah pusat dan daerah bersinergi melakukan pemerataan distribusi guru, infrastruktur sekolah, serta afirmasi anggaran pendidikan", score: 1 },
                        { text: "Membiarkan daerah tertinggal tersebut mengelola pendidikannya sendiri sesuai kemampuan anggaran lokal yang terbatas", score: 0 },
                        { text: "Memusatkan seluruh anggaran pendidikan nasional hanya pada sekolah-sekolah unggulan di ibu kota provinsi", score: 0 },
                        { text: "Menutup sekolah-sekolah di wilayah kepulauan terpencil karena biaya operasionalnya dianggap tidak efisien", score: 0 },
                        { text: "Mewajibkan masyarakat di daerah tertinggal membiayai pembangunan gedung sekolah secara swadaya penuh", score: 0 }
                    ],
                    exp: `Keutuhan NKRI dijaga melalui keadilan sosial dan pemerataan pembangunan di seluruh pelosok Nusantara (dari Sabang sampai Merauke, dari Miangas sampai Pulau Rote) agar tidak terjadi kecemburuan sosial antarwilayah.`
                }
            ];

            soalnkri.forEach((item) => {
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

            // SOAL TWK BAHASA INDONESIA: Penilaian Benar = 1, Salah = 0
            const soalbahasa = [
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Berdasarkan Ejaan Bahasa Indonesia yang Disempurnakan (EYD) Edisi V, penulisan gelar akademik dan sapaan pada kepala surat dinas sekolah yang paling tepat adalah...`,
                    ans: "Yth. Prof. Dr. H. Ahmad Fauzi, M.Pd.",
                    opts: [
                        { text: "Yth. Prof. Dr. H. Ahmad Fauzi, M.Pd.", score: 1 },
                        { text: "Kepada Yth. Prof. Dr. H. Ahmad Fauzi, M.Pd.", score: 0 },
                        { text: "Yth. Prof. DR. H. Ahmad Fauzi, M.Pd", score: 0 },
                        { text: "Yth: Prof. Dr. H. Ahmad Fauzi, M.Pd.", score: 0 },
                        { text: "Kepada Yth: Prof. Dr. H. Ahmad Fauzi, M.Pd.", score: 0 }
                    ],
                    exp: `Menurut EYD Edisi V dan Pedoman Tata Naskah Dinas, sapaan 'Yth.' tidak didahului kata 'Kepada' agar tidak mubazir, singkatan gelar doktor ditulis 'Dr.', dan gelar di belakang nama dipisahkan tanda koma serta diakhiri tanda titik.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Perhatikan kalimat dalam laporan evaluasi kinerja guru berikut:<br><em>'Bagi para bapak-bapak dan ibu-ibu guru yang mana belum mengumpulkan perangkat pembelajaran diharapkan segera menyerahkannya ke ruang tata usaha.'</em><br>Perbaikan kalimat tersebut agar menjadi kalimat efektif sesuai kaidah Bahasa Indonesia baku adalah...`,
                    ans: "Bapak dan Ibu guru yang belum mengumpulkan perangkat pembelajaran diharapkan segera menyerahkannya ke ruang tata usaha.",
                    opts: [
                        { text: "Bapak dan Ibu guru yang belum mengumpulkan perangkat pembelajaran diharapkan segera menyerahkannya ke ruang tata usaha.", score: 1 },
                        { text: "Bagi Bapak-bapak dan Ibu-ibu guru yang belum mengumpulkan perangkat pembelajaran diharapkan segera menyerahkannya ke ruang tata usaha.", score: 0 },
                        { text: "Para bapak-bapak dan ibu-ibu guru yang mana belum mengumpulkan perangkat pembelajaran agar segera menyerahkannya.", score: 0 },
                        { text: "Kepada Bapak dan Ibu guru yang belum mengumpulkan perangkat pembelajaran diharapkan segera menyerahkannya.", score: 0 },
                        { text: "Bapak dan Ibu guru yang mana belum mengumpulkan perangkat pembelajaran diharapkan untuk segera menyerahkannya.", score: 0 }
                    ],
                    exp: `Kalimat efektif menghindari pleonasme ('para bapak-bapak' cukup 'Bapak dan Ibu'), menghilangkan preposisi 'Bagi' di awal subjek, serta mengganti kata penghubung 'yang mana' menjadi 'yang'.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: "Perhatikan diagram struktur pembentukan kata berimbuhan gabungan (konfiks) dalam Bahasa Indonesia berikut:<div style='margin: 12px 0; text-align: center;'><svg width='340' height='100' viewBox='0 0 340 100' xmlns='http://www.w3.org/2000/svg'><rect x='15' y='28' width='75' height='44' rx='8' fill='#4F46E5'/><text x='52' y='54' fill='#FFFFFF' font-size='11' font-weight='bold' text-anchor='middle'>meN- + -kan</text><text x='108' y='55' fill='#1E293B' font-size='16' font-weight='bold' text-anchor='middle'>+</text><rect x='125' y='28' width='85' height='44' rx='8' fill='#EC4899'/><text x='167' y='54' fill='#FFFFFF' font-size='11' font-weight='bold' text-anchor='middle'>ubah (dasar)</text><text x='228' y='55' fill='#1E293B' font-size='16' font-weight='bold' text-anchor='middle'>=</text><rect x='245' y='28' width='80' height='44' rx='8' fill='#059669'/><text x='285' y='54' fill='#FDE047' font-size='11' font-weight='bold' text-anchor='middle'>?</text></svg></div>Hasil penggabungan morfem terikat \\( \\text{meN-} + \\text{ubah} + \\text{-kan} \\) yang baku sesuai kaidah morfologi Bahasa Indonesia adalah...",
                    ans: "mengubahkan (atau mengubah untuk makna menjadikan berubah)",
                    opts: [
                        { text: "mengubahkan (atau mengubah untuk makna menjadikan berubah)", score: 1 },
                        { text: "merubah dan merubahkan", score: 0 },
                        { text: "menyubah dan menyubahkan", score: 0 },
                        { text: "mengrobah dan mengrobahkan", score: 0 },
                        { text: "memubah dan memubahkan", score: 0 }
                    ],
                    exp: "Kata dasarnya adalah 'ubah' (bukan 'rubah'). Jika mendapat prefiks \\( \\text{meN-} \\) menjadi 'mengubah', dan dengan konfiks \\( \\text{meN-} + \\text{-kan} \\) menjadi 'mengubahkan' (bukan 'merubah')."
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Dalam penyusunan surat undangan rapat komite sekolah, penulisan tempat dan tanggal surat yang sesuai dengan kaidah EYD Edisi V adalah...`,
                    ans: "Bandung, 17 Agustus 2026",
                    opts: [
                        { text: "Bandung, 17 Agustus 2026", score: 1 },
                        { text: "Bandung, 17 Agustus 2026.", score: 0 },
                        { text: "Bandung: 17 Agustus 2026", score: 0 },
                        { text: "Bandung, 17-08-2026.", score: 0 },
                        { text: "Bandung 17 Agustus 2026", score: 0 }
                    ],
                    exp: `Penulisan tempat dan tanggal surat dipisahkan oleh tanda koma (,), nama bulan ditulis dengan huruf kapital penuh, dan tidak diakhiri tanda titik (.).`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Manakah di antara kelompok kata berikut yang seluruhnya merupakan kata baku menurut Kamus Besar Bahasa Indonesia (KBBI) Edisi VI?`,
                    ans: "Analisis, apotek, diagnosis, hierarki, sistem",
                    opts: [
                        { text: "Analisis, apotek, diagnosis, hierarki, sistem", score: 1 },
                        { text: "Analisa, apotik, diagnosa, hirarki, sistim", score: 0 },
                        { text: "Analisis, apotek, diagnosa, hirarki, sistem", score: 0 },
                        { text: "Analisa, apotek, diagnosis, hierarki, sistim", score: 0 },
                        { text: "Analisis, apotik, diagnosis, hierarki, sistem", score: 0 }
                    ],
                    exp: `Bentuk baku dalam KBBI adalah 'analisis' (bukan analisa), 'apotek' (bukan apotik), 'diagnosis' (bukan diagnosa), 'hierarki' (bukan hirarki), dan 'sistem' (bukan sistim).`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Cermati paragraf berikut:<br><em>'Peningkatan literasi numerasi di sekolah dasar memerlukan sinergi antara guru, tenaga kependidikan, dan orang tua. Guru merancang pembelajaran kontekstual yang dekat dengan kehidupan sehari-hari siswa. Tenaga kependidikan menyediakan sarana pojok baca dan alat peraga edukatif di perpustakaan. Sementara itu, orang tua mendampingi kebiasaan membaca anak di rumah secara konsisten.'</em><br>Berdasarkan letak kalimat utamanya, jenis paragraf tersebut adalah...`,
                    ans: "Paragraf deduktif",
                    opts: [
                        { text: "Paragraf deduktif", score: 1 },
                        { text: "Paragraf induktif", score: 0 },
                        { text: "Paragraf ineratif", score: 0 },
                        { text: "Paragraf campuran", score: 0 },
                        { text: "Paragraf naratif", score: 0 }
                    ],
                    exp: `Kalimat utama terletak pada awal paragraf ('Peningkatan literasi numerasi di sekolah dasar memerlukan sinergi antara guru, tenaga kependidikan, dan orang tua'), kemudian diikuti kalimat-kalimat penjelas. Pola umum-khusus ini disebut paragraf deduktif.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Penulisan gabungan kata (kata majemuk) yang mendapatkan awalan dan akhiran sekaligus (konfiks) harus ditulis serangkai. Manakah penulisan kata berimbuhan berikut yang tepat?`,
                    ans: "Pertanggungjawaban dan menyebarluaskan",
                    opts: [
                        { text: "Pertanggungjawaban dan menyebarluaskan", score: 1 },
                        { text: "Pertanggung jawaban dan menyebar luaskan", score: 0 },
                        { text: "Per-tanggung-jawaban dan menyebar-luaskan", score: 0 },
                        { text: "Pertanggungjawaban dan menyebar luaskan", score: 0 },
                        { text: "Pertanggung jawaban dan menyebarluaskan", score: 0 }
                    ],
                    exp: `Gabungan kata yang mendapat awalan dan akhiran sekaligus (seperti per-...-an pada 'tanggung jawab' dan me-...-kan pada 'sebar luas') ditulis serangkai menjadi 'pertanggungjawaban' dan 'menyebarluaskan'.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Perhatikan kalimat berikut:<br><em>'Pelatihan penyusunan modul ajar Kurikulum Merdeka dilaksanakan ... tanggal 10 ... 12 November 2026 di aula dinas pendidikan.'</em><br>Kata depan yang tepat untuk melengkapi bagian rumpang kalimat tersebut adalah...`,
                    ans: "pada; sampai dengan",
                    opts: [
                        { text: "pada; sampai dengan", score: 1 },
                        { text: "di; hingga ke", score: 0 },
                        { text: "dari; sampai ke", score: 0 },
                        { text: "pada; daripada", score: 0 },
                        { text: "di; sampai dengan", score: 0 }
                    ],
                    exp: `Kata depan 'pada' digunakan untuk menunjukkan keterangan waktu (tanggal), sedangkan rentang tanggal yang mencakup hari terakhir menggunakan ungkapan 'sampai dengan' (s.d.).`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Penulisan bilangan dalam teks dokumen resmi yang dapat dinyatakan dengan satu atau dua kata ditulis dengan huruf, kecuali jika dipakai secara berurutan seperti dalam perincian. Manakah penulisan bilangan berikut yang sesuai dengan EYD Edisi V?`,
                    ans: "Sekolah kami menerima bantuan 15 unit komputer, 20 meja belajar, dan 40 kursi siswa.",
                    opts: [
                        { text: "Sekolah kami menerima bantuan 15 unit komputer, 20 meja belajar, dan 40 kursi siswa.", score: 1 },
                        { text: "Sekolah kami menerima bantuan lima belas unit komputer, dua puluh meja belajar, dan empat puluh kursi siswa.", score: 0 },
                        { text: "15 orang guru mengikuti bimbingan teknis asesmen nasional di tingkat provinsi.", score: 0 },
                        { text: "Rapat pleno kelulusan peserta didik dihadiri oleh 3 orang pengawas sekolah.", score: 0 },
                        { text: "Perpustakaan sekolah menambah koleksi sebanyak dua ratus lima puluh buku referensi baru.", score: 0 }
                    ],
                    exp: `Bilangan dalam perincian ditulis menggunakan angka ('15 unit..., 20 meja..., dan 40 kursi...'). Bilangan di awal kalimat harus ditulis dengan huruf ('Lima belas orang guru...'), sedangkan bilangan satu/dua kata di tengah kalimat ditulis dengan huruf ('tiga orang pengawas').`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Perhatikan diagram hubungan makna kata (relasi semantik) berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='100' viewBox='0 0 330 100' xmlns='http://www.w3.org/2000/svg'><rect x='110' y='10' width='110' height='30' rx='6' fill='#4F46E5'/><text x='165' y='29' fill='#FFFFFF' font-size='10' font-weight='bold' text-anchor='middle'>Karya Sastra</text><line x1='165' y1='40' x2='65' y2='60' stroke='#64748B' stroke-width='2'/><line x1='165' y1='40' x2='165' y2='60' stroke='#64748B' stroke-width='2'/><line x1='165' y1='40' x2='265' y2='60' stroke='#64748B' stroke-width='2'/><rect x='25' y='60' width='80' height='28' rx='6' fill='#EC4899'/><text x='65' y='78' fill='#FFFFFF' font-size='10' font-weight='bold' text-anchor='middle'>Puisi</text><rect x='125' y='60' width='80' height='28' rx='6' fill='#059669'/><text x='165' y='78' fill='#FFFFFF' font-size='10' font-weight='bold' text-anchor='middle'>Prosa</text><rect x='225' y='60' width='80' height='28' rx='6' fill='#D97706'/><text x='265' y='78' fill='#FFFFFF' font-size='10' font-weight='bold' text-anchor='middle'>Drama</text></svg></div>Dalam kajian semantik Bahasa Indonesia, hubungan antara kata umum 'Karya Sastra' terhadap kata-kata khusus di bawahnya ('Puisi', 'Prosa', 'Drama') disebut...`,
                    ans: "Hipernim terhadap hiponim",
                    opts: [
                        { text: "Hipernim terhadap hiponim", score: 1 },
                        { text: "Homonim terhadap homograf", score: 0 },
                        { text: "Sinonim terhadap antonim", score: 0 },
                        { text: "Polisemi terhadap homofon", score: 0 },
                        { text: "Metonimia terhadap sinekdoke", score: 0 }
                    ],
                    exp: `Hipernim adalah kata umum yang maknanya mencakup makna kata-kata khusus di bawahnya (hiponim). 'Karya Sastra' merupakan hipernim, sedangkan 'Puisi', 'Prosa', dan 'Drama' adalah hiponim.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Penggunaan partikel 'pun' yang ditulis terpisah dari kata yang mendahuluinya karena bermakna 'juga' atau 'saja' terdapat pada kalimat...`,
                    ans: "Apa pun permasalahan yang dihadapi peserta didik, guru harus mendampinginya dengan empati.",
                    opts: [
                        { text: "Apa pun permasalahan yang dihadapi peserta didik, guru harus mendampinginya dengan empati.", score: 1 },
                        { text: "Walaupun hujan turun sangat lebat, upacara bendera tetap berlangsung khidmat di aula.", score: 0 },
                        { text: "Adapun rincian anggaran dana bantuan operasional sekolah terlampir dalam dokumen ini.", score: 0 },
                        { text: "Meskipun tugas administrasi cukup padat, tenaga kependidikan tetap melayani warga dengan ramah.", score: 0 },
                        { text: "Bagaimanapun kondisi geografis wilayah tugas, ASN harus siap mengabdi sepenuh hati.", score: 0 }
                    ],
                    exp: `Partikel 'pun' ditulis terpisah dari kata yang mendahuluinya (seperti 'apa pun', 'satu kali pun', 'siapa pun'), kecuali pada kata penghubung yang sudah padu seperti 'walaupun', 'adapun', 'meskipun', dan 'bagaimanapun'.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: "Cermati kalimat berikut:<br><em>'Kepala sekolah mengimbau agar seluruh wali kelas memantau kehadiran siswa secara berkala.'</em><br>Makna imbuhan \\( \\text{meN-} \\) pada kata 'memantau' dalam kalimat tersebut adalah...",
                    ans: "Melakukan suatu tindakan atau pekerjaan",
                    opts: [
                        { text: "Melakukan suatu tindakan atau pekerjaan", score: 1 },
                        { text: "Menjadi seperti keadaan yang disebut kata dasar", score: 0 },
                        { text: "Menghasilkan atau mengeluarkan sesuatu", score: 0 },
                        { text: "Menuju ke suatu arah atau tempat tertentu", score: 0 },
                        { text: "Mencari atau mengumpulkan benda tertentu", score: 0 }
                    ],
                    exp: "Prefiks \\( \\text{meN-} \\) pada verba transitif 'memantau' (dari kata dasar 'pantau') bermakna melakukan suatu tindakan atau pekerjaan terhadap objek ('kehadiran siswa')."
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Penulisan tanda baca pada pemerincian ke bawah dalam surat dinas yang benar sesuai EYD Edisi V adalah...`,
                    ans: "Setiap peserta ujian wajib membawa:<br>a. kartu tanda peserta;<br>b. kartu identitas diri yang sah; dan<br>c. alat tulis lengkap.",
                    opts: [
                        { text: "Setiap peserta ujian wajib membawa:<br>a. kartu tanda peserta;<br>b. kartu identitas diri yang sah; dan<br>c. alat tulis lengkap.", score: 1 },
                        { text: "Setiap peserta ujian wajib membawa:<br>a. Kartu tanda peserta,<br>b. Kartu identitas diri yang sah, dan<br>c. Alat tulis lengkap.", score: 0 },
                        { text: "Setiap peserta ujian wajib membawa;<br>a. kartu tanda peserta:<br>b. kartu identitas diri yang sah: dan<br>c. alat tulis lengkap.", score: 0 },
                        { text: "Setiap peserta ujian wajib membawa:<br>a. kartu tanda peserta;<br>b. kartu identitas diri yang sah;<br>c. alat tulis lengkap;", score: 0 },
                        { text: "Setiap peserta ujian wajib membawa:<br>a. Kartu Tanda Peserta;<br>b. Kartu Identitas Diri Yang Sah; dan<br>c. Alat Tulis Lengkap.", score: 0 }
                    ],
                    exp: `Pada pemerincian ke bawah yang berupa frasa (bukan kalimat lengkap), setiap butir diawali huruf kecil, diakhiri tanda titik koma (;), diberi kata 'dan' sebelum butir terakhir, serta diakhiri tanda titik (.).`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Kalimat berikut ini yang mengalami kesalahan penalaran (ketidaklogisan kalimat) adalah...`,
                    ans: "Untuk mempersingkat waktu, kami persilakan Bapak Kepala Dinas memberikan sambutan.",
                    opts: [
                        { text: "Untuk mempersingkat waktu, kami persilakan Bapak Kepala Dinas memberikan sambutan.", score: 1 },
                        { text: "Untuk menghemat waktu, kami persilakan Bapak Kepala Dinas menyampaikan sambutan.", score: 0 },
                        { text: "Penyelenggara seminar membagikan sertifikat kepada seluruh peserta yang hadir.", score: 0 },
                        { text: "Sekolah meraih peringkat pertama dalam lomba kebersihan lingkungan tingkat kabupaten.", score: 0 },
                        { text: "Para siswa menyimak penjelasan guru mengenai dampak perubahan iklim dengan saksama.", score: 0 }
                    ],
                    exp: `Waktu tidak dapat dipersingkat atau diperpanjang karena durasinya tetap; ungkapan yang logis dalam Bahasa Indonesia adalah 'untuk menghemat waktu' atau 'untuk memanfaatkan waktu'.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Penulisan unsur serapan dari bahasa asing yang telah disesuaikan dengan kaidah ejaan Bahasa Indonesia secara tepat terdapat pada kalimat...`,
                    ans: "Kualitas pembelajaran meningkat setelah sekolah menerapkan metode evaluasi berbasis proyek.",
                    opts: [
                        { text: "Kualitas pembelajaran meningkat setelah sekolah menerapkan metode evaluasi berbasis proyek.", score: 1 },
                        { text: "Kwalitas pembelajaran meningkat setelah sekolah menerapkan metoda evaluasi berbasis projek.", score: 0 },
                        { text: "Kualitas pembelajaran meningkat setelah sekolah menerapkan metoda evaluasi berbasis projek.", score: 0 },
                        { text: "Kwalitas pembelajaran meningkat setelah sekolah menerapkan metode evaluasi berbasis proyek.", score: 0 },
                        { text: "Kualitas pembelajaran meningkat setelah sekolah menerapkan metode ewaluasi berbasis proyek.", score: 0 }
                    ],
                    exp: `Berdasarkan pedoman penulisan unsur serapan dalam EYD Edisi V, kata baku yang tepat adalah 'kualitas' (bukan kwalitas), 'metode' (bukan metoda), dan 'proyek' (bukan projek).`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Perhatikan kalimat majemuk berikut:<br><em>'Meskipun fasilitas laboratorium komputer di sekolah tersebut masih terbatas, para siswa tetap bersemangat mengikuti praktikum pemrograman dasar.'</em><br>Hubungan makna antarklausa yang ditandai oleh konjungsi 'meskipun' pada kalimat tersebut menyatakan hubungan...`,
                    ans: "Konsesif (pertentangan yang tidak menghalangi perbuatan)",
                    opts: [
                        { text: "Konsesif (pertentangan yang tidak menghalangi perbuatan)", score: 1 },
                        { text: "Kausalitas (sebab akibat langsung)", score: 0 },
                        { text: "Kondisional (syarat terjadinya peristiwa)", score: 0 },
                        { text: "Final (tujuan pelaksanaan kegiatan)", score: 0 },
                        { text: "Komparatif (perbandingan dua keadaan)", score: 0 }
                    ],
                    exp: `Konjungsi 'meskipun', 'walaupun', dan 'kendatipun' menyatakan hubungan konsesif, yaitu keadaan pada anak kalimat tidak menghalangi terjadinya peristiwa pada induk kalimat.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Penulisan judul karya tulis ilmiah guru yang paling tepat sesuai aturan huruf kapital dalam EYD Edisi V adalah...`,
                    ans: "Penerapan Model Pembelajaran Berbasis Masalah untuk Meningkatkan Bernalar Kritis Siswa",
                    opts: [
                        { text: "Penerapan Model Pembelajaran Berbasis Masalah untuk Meningkatkan Bernalar Kritis Siswa", score: 1 },
                        { text: "Penerapan Model Pembelajaran Berbasis Masalah Untuk Meningkatkan Bernalar Kritis Siswa", score: 0 },
                        { text: "Penerapan model pembelajaran berbasis masalah untuk meningkatkan bernalar kritis siswa", score: 0 },
                        { text: "PENERAPAN MODEL PEMBELAJARAN BERBASIS MASALAH UNTUK MENINGKATKAN BERNALAR KRITIS SISWA", score: 0 },
                        { text: "Penerapan Model Pembelajaran Berbasis Masalah Untuk meningkatkan Bernalar Kritis Siswa", score: 0 }
                    ],
                    exp: `Huruf kapital dipakai sebagai huruf pertama semua kata dalam judul buku, karangan, atau makalah, kecuali kata tugas seperti 'di', 'ke', 'dari', 'dan', 'yang', dan 'untuk' yang tidak terletak pada posisi awal.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: "Perhatikan penulisan kata berimbuhan dengan huruf awal konsonan \\( \\text{k, p, t, s} \\) berikut:<br>1) \\( \\text{meN-} + \\text{pesona} \\rightarrow \\text{memesona} \\)<br>2) \\( \\text{meN-} + \\text{kritik} \\rightarrow \\text{mengkritik} \\)<br>3) \\( \\text{meN-} + \\text{sukseskan} \\rightarrow \\text{menyukseskan} \\)<br>4) \\( \\text{meN-} + \\text{terjemahkan} \\rightarrow \\text{menterjemahkan} \\)<br>Bentuk kata berimbuhan yang sesuai dengan kaidah peluluhan fonem Bahasa Indonesia ditunjukkan oleh nomor...",
                    ans: "\\( 1 \\), \\( 2 \\), dan \\( 3 \\)",
                    opts: [
                        { text: "\\( 1 \\), \\( 2 \\), dan \\( 3 \\)", score: 1 },
                        { text: "\\( 1 \\), \\( 2 \\), dan \\( 4 \\)", score: 0 },
                        { text: "\\( 2 \\), \\( 3 \\), dan \\( 4 \\)", score: 0 },
                        { text: "\\( 1 \\), \\( 3 \\), dan \\( 4 \\)", score: 0 },
                        { text: "\\( 1 \\), \\( 2 \\), \\( 3 \\), dan \\( 4 \\)", score: 0 }
                    ],
                    exp: "Fonem awal \\( \\text{k, p, t, s} \\) luluh jika diikuti vokal ('memesona', 'menyukseskan', 'menerjemahkan'), dan tidak luluh jika diikuti gugus konsonan ('mengkritik'). Jadi nomor \\( 4 \\) salah karena seharusnya 'menerjemahkan'."
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Dalam sebuah diskusi rapat dewan guru, terdapat perbedaan pendapat mengenai jadwal pelaksanaan studi wisata. Kalimat sanggahan yang santun dan sesuai dengan etika berbahasa Indonesia baku adalah...`,
                    ans: "Saya sependapat bahwa studi wisata bermanfaat bagi siswa, namun pelaksanaannya sebaiknya dijadwalkan setelah ujian akhir agar tidak mengganggu persiapan akademik.",
                    opts: [
                        { text: "Saya sependapat bahwa studi wisata bermanfaat bagi siswa, namun pelaksanaannya sebaiknya dijadwalkan setelah ujian akhir agar tidak mengganggu persiapan akademik.", score: 1 },
                        { text: "Usulan jadwal studi wisata itu sangat tidak masuk akal karena akan mengacaukan seluruh agenda belajar siswa di kelas.", score: 0 },
                        { text: "Saya menolak keras rencana tersebut karena panitia sama sekali tidak mempertimbangkan kesiapan guru mata pelajaran.", score: 0 },
                        { text: "Pendapat saudara terlalu terburu-buru dan menunjukkan kurangnya pemahaman terhadap kalender pendidikan sekolah.", score: 0 },
                        { text: "Kalau jadwal itu tetap dipaksakan, saya tidak bertanggung jawab apabila nilai ujian siswa menurun drastis.", score: 0 }
                    ],
                    exp: `Sanggahan yang santun diawali dengan apresiasi atau titik kesepahaman terlebih dahulu, kemudian diikuti alasan objektif dan solusi konstruktif tanpa menyerang pribadi.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Cermati kalimat berikut:<br><em>'Buku panduan kurikulum itu sudah saya baca kemarin sore di perpustakaan.'</em><br>Pola struktur sintaksis kalimat tersebut adalah...`,
                    ans: "\\( \\text{S} - \\text{P} - \\text{K}_{\\text{waktu}} - \\text{K}_{\\text{tempat}} \\)",
                    opts: [
                        { text: "\\( \\text{S} - \\text{P} - \\text{K}_{\\text{waktu}} - \\text{K}_{\\text{tempat}} \\)", score: 1 },
                        { text: "\\( \\text{S} - \\text{P} - \\text{O} - \\text{K}_{\\text{waktu}} \\)", score: 0 },
                        { text: "\\( \\text{O} - \\text{S} - \\text{P} - \\text{K}_{\\text{tempat}} \\)", score: 0 },
                        { text: "\\( \\text{S} - \\text{P} - \\text{Pel} - \\text{K}_{\\text{waktu}} \\)", score: 0 },
                        { text: "\\( \\text{K}_{\\text{tempat}} - \\text{S} - \\text{P} - \\text{O} \\)", score: 0 }
                    ],
                    exp: `Kalimat tersebut merupakan kalimat pasif persona dengan struktur: 'Buku panduan kurikulum itu' (Subjek), 'sudah saya baca' (Predikat pasif), 'kemarin sore' (Keterangan waktu), dan 'di perpustakaan' (Keterangan tempat).`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Penggunaan tanda hubung (-) yang paling tepat sesuai ketentuan EYD Edisi V terdapat pada kalimat...`,
                    ans: "Lomba cerdas cermat wawasan kebangsaan tingkat SMA se-Jawa Barat akan diselenggarakan bulan depan.",
                    opts: [
                        { text: "Lomba cerdas cermat wawasan kebangsaan tingkat SMA se-Jawa Barat akan diselenggarakan bulan depan.", score: 1 },
                        { text: "Seluruh guru wajib mengikuti pelatihan pada tahun ajaran 2026-2027 di kota Bandung.", score: 0 },
                        { text: "Peserta didik kelas XII-A sedang melaksanakan simulasi ujian berbasis komputer.", score: 0 },
                        { text: "Acara peringatan hari pendidikan nasional berlangsung dari pukul 07.30-10.00 WIB.", score: 0 },
                        { text: "Kerja sama antar-lembaga pendidikan perlu terus ditingkatkan secara berkelanjutan.", score: 0 }
                    ],
                    exp: `Tanda hubung (-) dipakai untuk merangkai unsur 'se-' dengan kata berikutnya yang dimulai dengan huruf kapital ('se-Jawa Barat'). Untuk rentang tahun atau pukul ('2026–2027', '07.30–10.00') digunakan tanda pisah (–), sedangkan 'antarlembaga' ditulis serangkai.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Manakah kalimat berikut yang mengandung kata mengalami perubahan makna meluas (generalisasi)?`,
                    ans: "Ibu guru membimbing peserta didik dengan penuh kesabaran selama kegiatan praktikum berlangsung.",
                    opts: [
                        { text: "Ibu guru membimbing peserta didik dengan penuh kesabaran selama kegiatan praktikum berlangsung.", score: 1 },
                        { text: "Beberapa oknum pegawai dinas ditangkap karena menyalahgunakan wewenang jabatan.", score: 0 },
                        { text: "Sarjana pendidikan diharapkan mampu berinovasi dalam mengembangkan media ajar digital.", score: 0 },
                        { text: "Bau harum bunga melati di taman sekolah tercium hingga ke ruang kepala sekolah.", score: 0 },
                        { text: "Para pendaki gunung mulai menuruni lereng sebelum kabut tebal menyelimuti puncak.", score: 0 }
                    ],
                    exp: `Kata 'ibu' mengalami perluasan makna (generalisasi): dahulu hanya bermakna orang tua perempuan kandung, kini meluas menjadi sapaan hormat bagi perempuan dewasa atau guru perempuan ('Ibu guru').`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Perhatikan diagram klasifikasi jenis kalimat berdasarkan struktur klausanya berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='340' height='100' viewBox='0 0 340 100' xmlns='http://www.w3.org/2000/svg'><rect x='95' y='10' width='150' height='28' rx='6' fill='#1E293B'/><text x='170' y='28' fill='#FDE047' font-size='10' font-weight='bold' text-anchor='middle'>Kalimat Majemuk</text><line x1='130' y1='38' x2='80' y2='58' stroke='#64748B' stroke-width='2'/><line x1='210' y1='38' x2='260' y2='58' stroke='#64748B' stroke-width='2'/><rect x='15' y='58' width='130' height='32' rx='6' fill='#4F46E5'/><text x='80' y='78' fill='#FFFFFF' font-size='10' font-weight='bold' text-anchor='middle'>Setara (Koordinatif)</text><rect x='195' y='58' width='130' height='32' rx='6' fill='#EC4899'/><text x='260' y='78' fill='#FFFFFF' font-size='10' font-weight='bold' text-anchor='middle'>Bertingkat (Subordinatif)</text></svg></div>Manakah di antara kalimat berikut yang merupakan contoh kalimat majemuk setara?`,
                    ans: "Guru menjelaskan materi di depan kelas, sedangkan siswa mencatat poin-poin penting di buku tulis.",
                    opts: [
                        { text: "Guru menjelaskan materi di depan kelas, sedangkan siswa mencatat poin-poin penting di buku tulis.", score: 1 },
                        { text: "Ketika bel tanda istirahat berbunyi, para siswa segera menuju kantin sekolah dengan tertib.", score: 0 },
                        { text: "Peserta didik akan memperoleh nilai maksimal apabila mengerjakan seluruh tugas dengan jujur.", score: 0 },
                        { text: "Kepala sekolah memberikan penghargaan kepada guru yang berhasil menyusun buku ajar ber-ISBN.", score: 0 },
                        { text: "Karena hujan mengguyur kota sejak pagi, kegiatan senam bersama dialihkan ke aula tertutup.", score: 0 }
                    ],
                    exp: `Kalimat majemuk setara menghubungkan dua klausa yang kedudukannya sejajar menggunakan konjungsi koordinatif seperti 'dan', 'atau', 'tetapi', 'melainkan', dan 'sedangkan'.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Penulisan singkatan nama lembaga pemerintah, badan atau organisasi, serta nama dokumen resmi yang terdiri atas huruf awal setiap kata ditulis dengan huruf kapital tanpa tanda titik. Manakah penulisan singkatan berikut yang salah?`,
                    ans: "S.K.B. Tiga Menteri",
                    opts: [
                        { text: "S.K.B. Tiga Menteri", score: 1 },
                        { text: "NKRI", score: 0 },
                        { text: "UUD 1945", score: 0 },
                        { text: "BKN", score: 0 },
                        { text: "Kemendikdasmen", score: 0 }
                    ],
                    exp: `Singkatan nama dokumen resmi atau lembaga yang terdiri atas huruf awal kata ditulis dengan huruf kapital tanpa tanda titik, sehingga seharusnya ditulis 'SKB Tiga Menteri' (bukan S.K.B.).`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Cermati penggalan teks berita pendidikan berikut:<br><em>'Kementerian Pendidikan menggelar lokakarya nasional guna meningkatkan kompetensi digital para pendidik di daerah tertinggal. Kegiatan ini diikuti oleh \( 250 \) guru perwakilan dari \( 38 \) provinsi.'</em><br>Makna kata 'lokakarya' dalam teks tersebut adalah...`,
                    ans: "Pertemuan ilmiah untuk membahas suatu masalah praktis dan menghasilkan produk atau rumusan kerja",
                    opts: [
                        { text: "Pertemuan ilmiah untuk membahas suatu masalah praktis dan menghasilkan produk atau rumusan kerja", score: 1 },
                        { text: "Upacara peresmian gedung sekolah baru yang dihadiri oleh pejabat pemerintah daerah", score: 0 },
                        { text: "Pameran hasil kerajinan tangan siswa yang diselenggarakan pada akhir semester", score: 0 },
                        { text: "Perlombaan pidato berbahasa Indonesia antarperwakilan sekolah menengah atas", score: 0 },
                        { text: "Rapat tertutup dewan pengawas untuk menentukan sanksi pelanggaran disiplin", score: 0 }
                    ],
                    exp: `Menurut KBBI, 'lokakarya' (padanan kata bahasa Inggris: workshop) adalah pertemuan antara para ahli (praktisi) untuk membahas masalah praktis atau yang bersangkutan dengan pelaksanaan dalam bidang keahliannya.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Penggunaan huruf miring dalam penulisan karya ilmiah atau dokumen resmi diatur dalam EYD Edisi V. Manakah penggunaan huruf miring berikut yang paling tepat?`,
                    ans: "Kata <em>bhinneka</em> berasal dari bahasa Jawa Kuno yang berarti beragam atau beraneka.",
                    opts: [
                        { text: "Kata <em>bhinneka</em> berasal dari bahasa Jawa Kuno yang berarti beragam atau beraneka.", score: 1 },
                        { text: "Presiden membacakan naskah <em>Proklamasi Kemerdekaan Indonesia</em> pada tanggal 17 Agustus 1945.", score: 0 },
                        { text: "Seluruh pegawai negeri sipil wajib mematuhi <em>Undang-Undang Dasar Negara Republik Indonesia Tahun 1945</em>.", score: 0 },
                        { text: "Kota <em>Bandung</em> menjadi tuan rumah penyelenggaraan Konferensi Asia-Afrika tahun 1955.", score: 0 },
                        { text: "Seminar nasional pendidikan karakter diselenggarakan oleh <em>Universitas Pendidikan Indonesia</em>.", score: 0 }
                    ],
                    exp: `Huruf miring dipakai untuk menuliskan kata atau ungkapan dalam bahasa daerah atau bahasa asing ('bhinneka'), serta untuk menegaskan bagian kata/kalimat dan judul buku/surat kabar. Nama dokumen resmi negara dan nama kota/lembaga tidak ditulis miring.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Perhatikan kalimat berikut:<br><em>'Pembangunan gedung perpustakaan baru itu memakan biaya yang sangat besar sekali sehingga memerlukan pengawasan ketat.'</em><br>Ketidakefektifan kalimat tersebut disebabkan oleh...`,
                    ans: "Pemborosan kata (pleonasme) pada penggunaan kata 'sangat' dan 'sekali' secara bersamaan",
                    opts: [
                        { text: "Pemborosan kata (pleonasme) pada penggunaan kata 'sangat' dan 'sekali' secara bersamaan", score: 1 },
                        { text: "Ketidaktepatan penggunaan konjungsi antarkalimat di tengah kalimat majemuk", score: 0 },
                        { text: "Ketiadaan unsur subjek dan predikat yang jelas dalam klausa utama", score: 0 },
                        { text: "Penggunaan istilah asing yang belum diterjemahkan ke dalam Bahasa Indonesia", score: 0 },
                        { text: "Kesalahan penulisan kata dasar berimbuhan pada kata 'pembangunan' dan 'pengawasan'", score: 0 }
                    ],
                    exp: `Kata 'sangat' dan 'sekali' sama-sama berfungsi sebagai adverbia penguat tingkat superlatif. Penggunaannya secara bersamaan ('sangat besar sekali') menimbulkan pleonasme; cukup ditulis 'sangat besar' atau 'besar sekali'.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Manakah kalimat berikut yang menggunakan kata berpasangan tetap (idiomatik) secara tepat sesuai kaidah Bahasa Indonesia?`,
                    ans: "Keberhasilan program literasi sekolah bergantung pada komitmen seluruh warga satuan pendidikan.",
                    opts: [
                        { text: "Keberhasilan program literasi sekolah bergantung pada komitmen seluruh warga satuan pendidikan.", score: 1 },
                        { text: "Keberhasilan program literasi sekolah tergantung dari komitmen seluruh warga satuan pendidikan.", score: 0 },
                        { text: "Guru dan orang tua harus saling bahu-membahu dalam mendidik karakter generasi muda.", score: 0 },
                        { text: "Hasil evaluasi belajar siswa tahun ini berbeda dengan standar yang ditetapkan pada tahun lalu.", score: 0 },
                        { text: "Seluruh panitia ujian bertanggung jawab atas kelancaran distribusi naskah soal ke ruang kelas.", score: 0 }
                    ],
                    exp: `Pasangan kata idiomatik yang baku adalah 'bergantung pada' (bukan tergantung dari), 'bahu-membahu' (tanpa 'saling' karena sudah bermakna resiprokal), 'berbeda dari' (bukan berbeda dengan), dan 'bertanggung jawab atas'. (Catatan: opsi A adalah bentuk paling baku dan tepat).`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Penulisan daftar pustaka dari sumber buku yang ditulis oleh satu orang pengarang sesuai kaidah penulisan ilmiah Bahasa Indonesia yang benar adalah...`,
                    ans: "Keraf, Gorys. 2004. <em>Komposisi: Sebuah Pengantar Kemahiran Bahasa</em>. Flores: Nusa Indah.",
                    opts: [
                        { text: "Keraf, Gorys. 2004. <em>Komposisi: Sebuah Pengantar Kemahiran Bahasa</em>. Flores: Nusa Indah.", score: 1 },
                        { text: "Gorys Keraf. 2004. <em>Komposisi: Sebuah Pengantar Kemahiran Bahasa</em>. Flores: Nusa Indah.", score: 0 },
                        { text: "Keraf, Gorys, 2004, <em>Komposisi: Sebuah Pengantar Kemahiran Bahasa</em>, Flores, Nusa Indah.", score: 0 },
                        { text: "Keraf, Gorys. (2004). Komposisi: Sebuah Pengantar Kemahiran Bahasa. Flores; Nusa Indah.", score: 0 },
                        { text: "Keraf, G. 2004. <em>Komposisi: Sebuah Pengantar Kemahiran Bahasa</em>. Nusa Indah: Flores.", score: 0 }
                    ],
                    exp: `Urutan penulisan daftar pustaka buku yang baku adalah: Nama belakang, Nama depan. Tahun terbit. <em>Judul Buku</em> (dicetak miring). Kota terbit: Nama penerbit.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Perhatikan paragraf rumpang berikut:<br><em>' Kurikulum pendidikan nasional terus disempurnakan agar selaras dengan perkembangan ilmu pengetahuan dan kebutuhan zaman. ..., substansi nilai-nilai luhur Pancasila dan karakter kebangsaan tetap menjadi fondasi utama yang tidak tergantikan dalam setiap jenjang pembelajaran.'</em><br>Konjungsi antarkalimat yang paling tepat untuk melengkapi paragraf tersebut adalah...`,
                    ans: "Meskipun demikian",
                    opts: [
                        { text: "Meskipun demikian", score: 1 },
                        { text: "Oleh karena itu", score: 0 },
                        { text: "Dengan demikian", score: 0 },
                        { text: "Selain itu", score: 0 },
                        { text: "Akibatnya", score: 0 }
                    ],
                    exp: `Kalimat kedua menyatakan pertentangan/pengecualian terhadap perubahan pada kalimat pertama (kurikulum berubah, namun fondasi Pancasila tetap). Konjungsi antarkalimat yang tepat adalah 'Meskipun demikian' atau 'Walaupun demikian'.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Dalam kalimat aktif transitif, objek dapat berubah menjadi subjek apabila kalimat tersebut diubah menjadi kalimat pasif. Manakah di antara kalimat berikut yang merupakan kalimat aktif transitif?`,
                    ans: "Tenaga kependidikan mengarsipkan seluruh dokumen akreditasi sekolah secara digital.",
                    opts: [
                        { text: "Tenaga kependidikan mengarsipkan seluruh dokumen akreditasi sekolah secara digital.", score: 1 },
                        { text: "Para peserta didik berbaris dengan rapi di lapangan upacara setiap hari Senin pagi.", score: 0 },
                        { text: "Rapat koordinasi persiapan ujian akhir berlangsung selama dua jam di ruang guru.", score: 0 },
                        { text: "Seluruh warga sekolah berpartisipasi aktif dalam gerakan penghijauan lingkungan.", score: 0 },
                        { text: "Air hujan mengalir deras melalui saluran drainase di depan gerbang utama sekolah.", score: 0 }
                    ],
                    exp: "Kalimat aktif transitif memiliki predikat verba berimbuhan \( \text{meN-} \) yang memerlukan objek ('mengarsipkan seluruh dokumen akreditasi sekolah') sehingga dapat dipasifkan menjadi 'Seluruh dokumen akreditasi sekolah diarsipkan oleh tenaga kependidikan secara digital'."
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Penulisan gabungan kata 'di' sebagai kata depan (preposisi) harus dibedakan dengan 'di-' sebagai awalan (prefiks) pembentuk kata kerja pasif. Manakah penulisan berikut yang seluruhnya benar?`,
                    ans: "Buku catatan rapat diletakkan di atas meja kepala sekolah di ruang pimpinan.",
                    opts: [
                        { text: "Buku catatan rapat diletakkan di atas meja kepala sekolah di ruang pimpinan.", score: 1 },
                        { text: "Buku catatan rapat di letakkan diatas meja kepala sekolah diruang pimpinan.", score: 0 },
                        { text: "Buku catatan rapat diletakkan diatas meja kepala sekolah di ruang pimpinan.", score: 0 },
                        { text: "Buku catatan rapat di letakkan di atas meja kepala sekolah di ruang pimpinan.", score: 0 },
                        { text: "Buku catatan rapat diletakkan di atas meja kepala sekolah diruang pimpinan.", score: 0 }
                    ],
                    exp: `Awalan 'di-' pada kata kerja pasif ('diletakkan') ditulis serangkai, sedangkan kata depan 'di' yang menunjukkan tempat ('di atas', 'di ruang') ditulis terpisah dari kata yang mengikutinya.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Cermati kalimat kutipan langsung berikut:<br><em>'Ibu Kepala Sekolah berpesan, "Jadikanlah sekolah ini sebagai rumah kedua yang aman dan nyaman bagi seluruh peserta didik."'</em><br>Jika kalimat langsung tersebut diubah menjadi kalimat tidak langsung yang baku, bentuknya adalah...`,
                    ans: "Ibu Kepala Sekolah berpesan agar kita menjadikan sekolah itu sebagai rumah kedua yang aman dan nyaman bagi seluruh peserta didik.",
                    opts: [
                        { text: "Ibu Kepala Sekolah berpesan agar kita menjadikan sekolah itu sebagai rumah kedua yang aman dan nyaman bagi seluruh peserta didik.", score: 1 },
                        { text: "Ibu Kepala Sekolah berpesan bahwa \"Jadikanlah sekolah ini sebagai rumah kedua yang aman dan nyaman.\"", score: 0 },
                        { text: "Ibu Kepala Sekolah berpesan agar jadikanlah sekolah ini sebagai rumah kedua yang aman dan nyaman.", score: 0 },
                        { text: "Ibu Kepala Sekolah berpesan supaya menjadikan sekolah ini sebagai rumah kedua yang aman dan nyaman bagi seluruh peserta didik.", score: 0 },
                        { text: "Ibu Kepala Sekolah berpesan kalau sekolah ini dijadikan rumah kedua yang aman dan nyaman bagi seluruh peserta didik.", score: 0 }
                    ],
                    exp: `Perubahan kalimat langsung berjenis kalimat perintah menjadi kalimat tidak langsung menggunakan kata penghubung 'agar' atau 'supaya', menghilangkan tanda petik ganda, serta menyesuaikan kata ganti penunjuk ('ini' menjadi 'itu').`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Perhatikan kelompok kata berikut:<br>1) Ekstrakurikuler<br>2) Pascasarjana<br>3) Nonformal<br>4) Subbagian<br>5) Antarprovinsi<br>Berdasarkan aturan penulisan bentuk terikat dalam EYD Edisi V, status kebakuan kelima kata tersebut adalah...`,
                    ans: "Semua bentuk terikat tersebut ditulis serangkai dengan kata yang mengikutinya dan sudah baku",
                    opts: [
                        { text: "Semua bentuk terikat tersebut ditulis serangkai dengan kata yang mengikutinya dan sudah baku", score: 1 },
                        { text: "Semua bentuk terikat tersebut seharusnya ditulis terpisah menggunakan spasi", score: 0 },
                        { text: "Hanya nomor 1 dan 2 yang ditulis serangkai, sedangkan nomor 3, 4, dan 5 harus diberi tanda hubung", score: 0 },
                        { text: "Nomor 3 dan 5 salah karena seharusnya ditulis 'non-formal' dan 'antar provinsi'", score: 0 },
                        { text: "Nomor 4 salah karena pertemuan dua huruf konsonan 'b' harus dipisahkan tanda hubung", score: 0 }
                    ],
                    exp: `Bentuk terikat seperti 'ekstra-', 'pasca-', 'non-', 'sub-', dan 'antar-' ditulis serangkai dengan kata yang mengikutinya apabila kata tersebut bukan huruf kapital ('ekstrakurikuler', 'pascasarjana', 'nonformal', 'subbagian', 'antarprovinsi').`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Kalimat berikut ini yang memenuhi syarat kesejajaran bentuk (paralelisme) dalam kalimat efektif adalah...`,
                    ans: "Tugas utama seorang pendidik meliputi merencanakan pembelajaran, melaksanakan proses belajar mengajar, dan mengevaluasi hasil belajar siswa.",
                    opts: [
                        { text: "Tugas utama seorang pendidik meliputi merencanakan pembelajaran, melaksanakan proses belajar mengajar, dan mengevaluasi hasil belajar siswa.", score: 1 },
                        { text: "Tugas utama seorang pendidik meliputi perencanaan pembelajaran, melaksanakan proses belajar mengajar, dan pengevaluasian hasil belajar siswa.", score: 0 },
                        { text: "Tugas utama seorang pendidik meliputi merencanakan pembelajaran, pelaksanaan proses belajar mengajar, dan mengevaluasi hasil belajar siswa.", score: 0 },
                        { text: "Tugas utama seorang pendidik meliputi direncanakannya pembelajaran, melaksanakan proses belajar mengajar, dan evaluasi hasil belajar siswa.", score: 0 },
                        { text: "Tugas utama seorang pendidik meliputi merencanakan pembelajaran, melaksanakan proses belajar mengajar, serta hasil belajar siswa dievaluasi.", score: 0 }
                    ],
                    exp: "Kesejajaran (paralelisme) menuntut penggunaan bentuk kata yang sama dalam satu rangkaian pemerincian, yakni sama-sama menggunakan verba aktif berimbuhan \\( \\text{meN-} + \\text{-kan} \\) atau \\( \\text{meN-} + \\text{-i} \\) ('merencanakan', 'melaksanakan', 'mengevaluasi')."
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Cermati kalimat berikut:<br><em>'Pihak sekolah memberikan sanksi tegas kepada siswa yang melanggar tata tertib, sedangkan seluruh warga sekolah tetap menjunjung tinggi asas keadilan.'</em><br>Kata 'sanksi' dalam kalimat tersebut berhomofon dengan kata 'sangsi'. Perbedaan makna antara kedua kata tersebut adalah...`,
                    ans: "'Sanksi' berarti tanggungan atau hukuman akibat pelanggaran, sedangkan 'sangsi' berarti bimbang atau ragu-ragu",
                    opts: [
                        { text: "'Sanksi' berarti tanggungan atau hukuman akibat pelanggaran, sedangkan 'sangsi' berarti bimbang atau ragu-ragu", score: 1 },
                        { text: "'Sanksi' berarti ragu-ragu dalam mengambil keputusan, sedangkan 'sangsi' berarti denda administratif", score: 0 },
                        { text: "'Sanksi' merupakan kata tidak baku dari 'sangsi' yang sama-sama bermakna peringatan keras", score: 0 },
                        { text: "'Sanksi' digunakan dalam bidang hukum pidana, sedangkan 'sangsi' digunakan dalam hukum perdata", score: 0 },
                        { text: "'Sanksi' berarti penghargaan atas prestasi, sedangkan 'sangsi' berarti hukuman disiplin", score: 0 }
                    ],
                    exp: `'Sanksi' dan 'sangsi' adalah pasangan homofon (lafal mirip, ejaan dan makna berbeda). 'Sanksi' bermakna hukuman/tindakan paksa untuk menaati aturan, sedangkan 'sangsi' bermakna ragu-ragu.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Penulisan tanda petik tunggal ('...') yang tepat sesuai ketentuan EYD Edisi V terdapat pada kalimat...`,
                    ans: "Istilah <em>nirmala</em> dalam sastra klasik bermakna 'suci, bersih, atau tidak bernoda'.",
                    opts: [
                        { text: "Istilah <em>nirmala</em> dalam sastra klasik bermakna 'suci, bersih, atau tidak bernoda'.", score: 1 },
                        { text: "Ketua panitia mengumumkan, 'Pelaksanaan ujian susulan akan dimulai pukul 08.00 WIB.'", score: 0 },
                        { text: "Kami membaca artikel berjudul 'Strategi Penguatan Numerasi di Sekolah Dasar' di jurnal pendidikan.", score: 0 },
                        { text: "Setiap siswa wajib membawa 'kartu peserta ujian' sebelum memasuki ruangan seleksi.", score: 0 },
                        { text: "Semboyan 'Bhinneka Tunggal Ika' tertulis pada pita yang dicengkeram burung Garuda.", score: 0 }
                    ],
                    exp: `Tanda petik tunggal ('...') dipakai untuk mengapit makna, terjemahan, atau penjelasan kata/ungkapan, serta mengapit petikan yang terdapat di dalam petikan lain. Petikan langsung dan judul artikel menggunakan tanda petik ganda ("...").`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: "Perhatikan penggalan laporan penelitian tindakan kelas (PTK) berikut:<br><em>'Berdasarkan hasil observasi pada siklus I, persentase ketuntasan belajar siswa baru mencapai \\( 62{,}5\\% \\). Setelah dilakukan perbaikan strategi diskusi kelompok pada siklus II, ketuntasan belajar meningkat menjadi \\( 87{,}5\\% \\).'</em><br>Simpulan yang paling tepat dan logis berdasarkan data paragraf tersebut adalah...",
                    ans: "Perbaikan strategi diskusi kelompok pada siklus II meningkatkan ketuntasan belajar siswa sebesar \\( 25\\% \\).",
                    opts: [
                        { text: "Perbaikan strategi diskusi kelompok pada siklus II meningkatkan ketuntasan belajar siswa sebesar \\( 25\\% \\).", score: 1 },
                        { text: "Seluruh siswa di kelas tersebut telah mencapai nilai sempurna pada akhir pelaksanaan siklus II.", score: 0 },
                        { text: "Strategi diskusi kelompok tidak memberikan pengaruh terhadap hasil belajar siswa pada siklus II.", score: 0 },
                        { text: "Ketuntasan belajar siswa pada siklus I lebih tinggi dibandingkan hasil pada siklus II.", score: 0 },
                        { text: "Penelitian tindakan kelas harus dihentikan karena \\( 12{,}5\\% \\) siswa tidak mengikuti ujian akhir.", score: 0 }
                    ],
                    exp: "Selisih peningkatan ketuntasan belajar dari siklus I ke siklus II adalah \\( 87{,}5\\% - 62{,}5\\% = 25\\% \\). Simpulan yang tepat merangkum hubungan sebab-akibat peningkatan tersebut secara akurat."
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Manakah di antara kalimat berikut yang menggunakan majas personifikasi secara tepat dalam teks deskripsi lingkungan sekolah?`,
                    ans: "Angin pagi berbisik lembut di antara dedaunan pohon mahoni yang menaungi halaman sekolah.",
                    opts: [
                        { text: "Angin pagi berbisik lembut di antara dedaunan pohon mahoni yang menaungi halaman sekolah.", score: 1 },
                        { text: "Perpustakaan sekolah itu menjadi gudang ilmu bagi seluruh peserta didik yang gemar membaca.", score: 0 },
                        { text: "Suara sorak-sorai pendukung tim basket sekolah menggema membelah angkasa saat gol tercipta.", score: 0 },
                        { text: "Kepala sekolah menyampaikan pidato pembukaan dengan suara yang sangat lantang dan tegas.", score: 0 },
                        { text: "Gedung laboratorium IPA yang baru diresmikan tersebut memiliki luas bangunan \\( 240 \\text{ m}^2 \\).", score: 0 }
                    ],
                    exp: `Majas personifikasi melekatkan sifat atau perilaku insani (manusia) pada benda mati atau alam, seperti 'angin pagi berbisik lembut'.`
                },
                {
                    type: "BINARY",
                    cat: "TWK - Bahasa Indonesia",
                    q: `Kedudukan Bahasa Indonesia sebagai Bahasa Negara tercantum secara tegas dalam Pasal 36 Undang-Undang Dasar Negara Republik Indonesia Tahun 1945. Salah satu kewajiban penggunaan Bahasa Indonesia menurut Undang-Undang Nomor 24 Tahun 2009 dalam lingkungan instansi pemerintah dan satuan pendidikan adalah...`,
                    ans: "Wajib digunakan dalam peraturan perundang-undangan, dokumen resmi negara, pidato resmi pejabat, dan bahasa pengantar dalam pendidikan nasional",
                    opts: [
                        { text: "Wajib digunakan dalam peraturan perundang-undangan, dokumen resmi negara, pidato resmi pejabat, dan bahasa pengantar dalam pendidikan nasional", score: 1 },
                        { text: "Wajib digunakan untuk menggantikan seluruh nama bangunan bersejarah dan situs adat daerah di seluruh Nusantara", score: 0 },
                        { text: "Hanya digunakan dalam surat-menyurat antara pemerintah pusat dan pemerintah daerah tingkat provinsi", score: 0 },
                        { text: "Boleh diabaikan dalam penulisan rambu-rambu petunjuk arah di fasilitas pelayanan publik daerah wisata", score: 0 },
                        { text: "Digunakan sebagai bahasa tunggal dalam penelitian ilmiah internasional tanpa perlu menyertakan abstrak bahasa asing", score: 0 }
                    ],
                    exp: `UU No. 24 Tahun 2009 mewajibkan penggunaan Bahasa Indonesia dalam peraturan perundang-undangan, dokumen resmi negara, pidato resmi pejabat, bahasa pengantar pendidikan nasional, pelayanan administrasi publik, serta rambu umum.`
                }
            ];

            soalbahasa.forEach((item) => {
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