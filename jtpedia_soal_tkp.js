function loadTKP(){    
    const soalPelayananProfesionalisme = [
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Seorang wali murid mendatangi kantor sekolah saat jam istirahat siang untuk meminta surat keterangan aktif belajar anak yang sangat mendesak demi keperluan administrasi beasiswa. Sikap Anda sebagai ASN petugas pelayanan publik adalah...",
            ans: "Menyambut dengan sopan, mempelajari tingkat kedaruratan berkas, dan memprosesnya secara efektif tanpa mengabaikan SOP",
            opts: [
                { text: "Menyambut dengan sopan, mempelajari tingkat kedaruratan berkas, dan memprosesnya secara efektif tanpa mengabaikan SOP", score: 5 },
                { text: "Meminta staf honorer untuk mengerjakan surat tersebut sementara Anda tetap melanjutkan istirahat", score: 4 },
                { text: "Menolak secara tegas dan menyuruh wali murid tersebut menunggu hingga jam istirahat selesai tanpa pengecualian", score: 3 },
                { text: "Meninggalkan tempat pelayanan tanpa memberi penjelasan bahwa Anda sedang istirahat", score: 2 },
                { text: "Melayani dengan baik namun meminta imbalan uang lelah karena diproses di luar jam pelayanan formal", score: 1 }
            ],
            exp: "ASN yang berorientasi pelayanan publik dituntut untuk cepat responsif, memiliki empati, komunikatif, serta solutif terhadap kebutuhan masyarakat tanpa melakukan pungutan liar.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Sistem antrean digital pelayanan administrasi pendidikan di instansi Anda mengalami kendala teknis (gangguan server). Puluhan warga mulai menumpuk dan berisik di ruang tunggu. Tindakan terbaik Anda adalah...",
            ans: "Segera berkoordinasi dengan tim IT, membagikan nomor antrean manual secara tertib, dan mengedukasi warga terkait estimasi waktu penanganan",
            opts: [
                { text: "Segera berkoordinasi dengan tim IT, membagikan nomor antrean manual secara tertib, dan mengedukasi warga terkait estimasi waktu penanganan", score: 5 },
                { text: "Tetap membuka loket tetapi bekerja sangat lambat sambil menunggu sistem pulih sendiri", score: 4 },
                { text: "Mengarahkan warga untuk pulang dan datang kembali esok hari saja", score: 3 },
                { text: "Menyalahkan tim teknis IT secara terbuka di depan warga yang sedang mengantre", score: 2 },
                { text: "Menutup loket pelayanan sampai server kembali normal tanpa memberikan kepastian informasi", score: 1 }
            ],
            exp: "Dalam situasi darurat atau kendala teknis, ASN profesional harus cekatan mencari alternatif solusi (manual fallback) serta menenangkan publik dengan komunikasi transparan.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Di loket pelayanan instansi tempat Anda bekerja, seorang warga difabel kesulitan menaiki tangga ruang pelayanan karena belum tersedianya fasilitas *ramp* (bidang miring). Tindakan langsung yang Anda lakukan adalah...",
            ans: "Mendatangi warga tersebut secara proaktif, mendampingi hingga ruang pelayanan, dan mengusulkan pembangunan akses disabilitas ke pimpinan",
            opts: [
                { text: "Mendatangi warga tersebut secara proaktif, mendampingi hingga ruang pelayanan, dan mengusulkan pembangunan akses disabilitas ke pimpinan", score: 5 },
                { text: "Menyuruh satpam untuk mengangkat kursi roda warga tersebut tanpa Anda ikut membantu", score: 4 },
                { text: "Melayani warga tersebut di luar gedung di area parkir seadanya tanpa memberikan rasa nyaman", score: 3 },
                { text: "Mengkritik sarana prasarana gedung di depan warga difabel tersebut", score: 2 },
                { text: "Melihat dan membiarkan warga tersebut berusaha sendiri karena bukan tugas pokok Anda", score: 1 }
            ],
            exp: "Pelayanan publik inklusif menuntut kepekaan ASN terhadap kelompok rentan (disabilitas, lansia, wanita hamil) dengan respons bantuan prima dan advokasi perbaikan sarpras.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Seorang pemohon dokumen sekolah bersikap emosional dan marah-marah di depan umum karena merasa proses verifikasi berkasnya terlalu berbelit-belit. Sebagai ASN profesional, sikap Anda adalah...",
            ans: "Tetap tenang dan tidak terpancing emosi, mendengarkan keluhan dengan empati, lalu menjelaskan rincian alur SOP secara rasional dan santun",
            opts: [
                { text: "Tetap tenang dan tidak terpancing emosi, mendengarkan keluhan melek empati, lalu menjelaskan rincian alur SOP secara rasional dan santun", score: 5 },
                { text: "Diam saja dan mengacuhkan pernyataan pemohon sampai emosinya mereda sendiri", score: 4 },
                { text: "Memberikan pelayanan kebal hukum khusus untuknya agar ia cepat pergi dan tidak membuat keributan", score: 3 },
                { text: "Memanggil satpam untuk langsung mengusir pemohon tersebut dari area kantor", score: 2 },
                { text: "Membalas membentak warga tersebut agar menyadari kesalahannya dalam memahami aturan", score: 1 }
            ],
            exp: "Pengendalian diri (self-control) dan resiliensi emosional adalah indikator utama profesionalisme ASN dalam menangani komplain publik yang kompleks.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Saat Anda sedang menyelesaikan tugas penyusunan laporan keuangan dinas yang mendekati tenggang waktu, seorang masyarakat awam datang bertanya tentang alur pendaftaran izin operasional sekolah. Yang akan Anda lakukan adalah...",
            ans: "Menyapa ramah, memberikan penjelasan petunjuk alur secara singkat dan jelas atau mengarahkannya ke petugas informasi resmi",
            opts: [
                { text: "Menyapa ramah, memberikan penjelasan petunjuk alur secara singkat dan jelas atau mengarahkannya ke petugas informasi resmi", score: 5 },
                { text: "Menyuruh pemohon bertanya ke instansi lain karena Anda sedang dikejar *deadline*", score: 4 },
                { text: "Menghentikan seluruh pekerjaan laporan dan melayaninya hingga selesai walaupun laporan dinas menjadi terbengkalai", score: 3 },
                { text: "Menolak melayani dan menyuruhnya membaca papan pengumuman di luar gedung", score: 2 },
                { text: "Pura-pura sibuk dan tidak menoleh sama sekali ke arah pemohon", score: 1 }
            ],
            exp: "ASN yang profesional mampu mengelola manajemen waktu antara pemenuhan tugas administratif intisari dan kewajiban membantu publik secara etis dan proporsional.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Seorang pengusaha lokal memberikan amplop berisi uang tunai kepada Anda setelah Anda membantu memverifikasi dokumen izin kelayakan fasilitas sekolahnya sesuai prosedur baku. Sikap Anda adalah...",
            ans: "Menolak pemberian tersebut secara halus namun tegas, serta menjelaskan bahwa seluruh layanan baku diinstansikan bersifat bebas biaya/gratifikasi",
            opts: [
                { text: "Menolak pemberian tersebut secara halus namun tegas, serta menjelaskan bahwa seluruh layanan baku diinstansikan bersifat bebas biaya/gratifikasi", score: 5 },
                { text: "Menolak amplop tersebut di depan umum sambil memarahi pengusaha tersebut", score: 4 },
                { text: "Menerima amplop tersebut namun melaporkannya dan menyerahkannya ke kas operasional kantor", score: 3 },
                { text: "Meminta pengusaha tersebut mengganti amplop uang dengan barang konsumsi untuk staf kantor", score: 2 },
                { text: "Menerima uang tersebut karena menganggapnya sebagai bentuk ucapan terima kasih sukarela", score: 1 }
            ],
            exp: "Integritas dan sikap antikorupsi merupakan fondasi integritas pelayanan publik. Segala bentuk gratifikasi harus ditolak tegas demi menjaga komitmen *Clean Governance*.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Sebagai pengelola sistem pendaftaran siswa/peserta didik baru (PPDB) online, Anda menemukan indikasi kesalahan input data kuota wilayah pada salah satu sekolah. Sikap Anda adalah...",
            ans: "Melakukan verifikasi ulang secara teliti, mengoreksi data sesuai fakta acuan hukum, dan melaporkan pembaruan ke atasan langsung",
            opts: [
                { text: "Melakukan verifikasi ulang secara teliti, mengoreksi data sesuai fakta acuan hukum, dan melaporkan pembaruan ke atasan langsung", score: 5 },
                { text: "Melaporkan kesalahan kepada media massa sebelum berkoordinasi internal", score: 4 },
                { text: "Menunggu hingga ada protes masyarakat baru bertindak memperbaiki data", score: 3 },
                { text: "Mengubah data kuota secara sepihak untuk mengakomodasi kepentingan kerabat dekat", score: 2 },
                { text: "Membiarkan kesalahan input tersebut karena menganggapnya bukan kesalahan disengaja", score: 1 }
            ],
            exp: "Profesionalisme ASN tercermin dari sikap akuntabel, proaktif menanggulangi kekeliruan sistemik, serta menjaga integritas validitas data publik.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Anda ditugaskan melayani konsultasi administrasi di daerah terpencil yang memiliki keterbatasan sinyal internet dan fasilitas teknis. Langkah adaptif yang Anda ambil adalah...",
            ans: "Mempersiapkan formulir cetak offline pendukung, mencatat data pemohon secara cermat, dan mensinkronisasikan ke sistem saat menemukan sinyal",
            opts: [
                { text: "Mempersiapkan formulir cetak offline pendukung, mencatat data pemohon secara cermat, dan mensinkronisasikan ke sistem saat menemukan sinyal", score: 5 },
                { text: "Meminta masyarakat membayar biaya tambahan rental modem internet", score: 4 },
                { text: "Menyuruh masyarakat daerah tersebut pergi ke pusat kota jika ingin mengurus administrasi", score: 3 },
                { text: "Melayani seadanya tanpa melakukan pencatatan resmi", score: 2 },
                { text: "Menghentikan layanan konsultasi sampai infrastruktur jaringan internet dibangun oleh pemerintah", score: 1 }
            ],
            exp: "Orientasi pelayanan tinggi menuntut ASN untuk tanggap dan inovatif menghadapi keterbatasan geografis maupun teknis demi pemerataan akses layanan.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Dalam sebuah instansi pendidikan, Anda melihat rekan kerja di loket sebelah sering memainkan *game online* di ponselnya saat warga sedang mengantre pelayanan. Sikap Anda adalah...",
            ans: "Mengingatkan rekan tersebut secara santun di ruang pribadi agar kembali fokus melayani warga",
            opts: [
                { text: "Mengingatkan rekan tersebut secara santun di ruang pribadi agar kembali fokus melayani warga", score: 5 },
                { text: "Langsung melaporkan ke pimpinan puncak tanpa terlebih dahulu mengingatkan yang bersangkutan", score: 4 },
                { text: "Membiarkan hal tersebut karena merasa bukan kewenangan atau urusan Anda", score: 3 },
                { text: "Mengambil foto rekan tersebut secara diam-diam lalu menyebarkannya di media sosial", score: 2 },
                { text: "Ikut memainkan game online karena melihat situasi loket tampak santai", score: 1 }
            ],
            exp: "Sikap profesional mencakup kepedulian terhadap standar etika kerja tim serta keberanian menegur rekan secara etis untuk menjaga citra instansi.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Suatu hari atasan Anda meminta Anda meloloskan berkas verifikasi kelayakan sertifikasi tenaga pendidik milik saudaranya yang sebenarnya tidak memenuhi syarat administratif. Sikap Anda adalah...",
            ans: "Menolak perintah tersebut secara sopan dengan menunjukkan regulasi resmi yang berlaku serta menjaga netralitas",
            opts: [
                { text: "Menolak perintah tersebut secara sopan dengan menunjukkan regulasi resmi yang berlaku serta menjaga netralitas", score: 5 },
                { text: "Membocorkan perintah atasan tersebut kepada media massa tanpa bukti otentik", score: 4 },
                { text: "Pura-pura lupa memproses berkas tersebut sampai kasusnya menguap sendiri", score: 3 },
                { text: "Meloloskan berkas tersebut tetapi meminta pembagian imbalan dari atasan", score: 2 },
                { text: "Menuruti perintah atasan karena takut dipindahkan atau mendapatkan penilaian kinerja buruk", score: 1 }
            ],
            exp: "Prinsip akuntabilitas dan profesionalisme ASN mewajibkan kepatuhan terhadap aturan hukum di atas hierarki perintah atasan yang melanggar hukum.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Berikut adalah ilustrasi alur penyelesaian sertifikasi administrasi bagi Guru & Tendik:\n<div style='text-align:center; margin:10px 0;'><svg width='280' height='70' viewBox='0 0 280 70'><rect x='5' y='15' width='75' height='40' rx='8' fill='#e0e7ff' stroke='#4f46e5' stroke-width='2'/><text x='42' y='40' font-size='10' text-anchor='middle' font-weight='bold' fill='#312e81'>Verifikasi</text><path d='M85 35 L105 35' stroke='#4f46e5' stroke-width='2' marker-end='url(#arr)'/><rect x='110' y='15' width='75' height='40' rx='8' fill='#fce7f3' stroke='#ec4899' stroke-width='2'/><text x='147' y='40' font-size='10' text-anchor='middle' font-weight='bold' fill='#831843'>Validasi</text><path d='M190 35 L210 35' stroke='#ec4899' stroke-width='2'/><rect x='215' y='15' width='60' height='40' rx='8' fill='#fef3c7' stroke='#d97706' stroke-width='2'/><text x='245' y='40' font-size='10' text-anchor='middle' font-weight='bold' fill='#78350f'>Penerbitan</text></svg></div>\nJika tahap Validasi mengalami kendala penumpukan berkas kuantitatif sebesar \\( N > 100 \\) berkas per hari, langkah efisiensi yang Anda tempuh adalah...",
            ans: "Mengusulkan simplifikasi verifikasi digital dan pembagian tugas verifikator paralel sesuai SOP",
            opts: [
                { text: "Mengusulkan simplifikasi verifikasi digital dan pembagian tugas verifikator paralel sesuai SOP", score: 5 },
                { text: "Bekerja lembur seorang diri tanpa melibatkan perbaikan koordinasi tim", score: 4 },
                { text: "Meminta masyarakat membayar biaya ekstra kilat untuk pemrosesan prioritas", score: 3 },
                { text: "Membatasi jumlah pendaftar maksimal 10 berkas saja per hari", score: 2 },
                { text: "Melewati tahap Validasi dan langsung menerbitkan sertifikat untuk mempercepat target", score: 1 }
            ],
            exp: "Peningkatan mutu pelayanan publik berbasis skema alur proses kerja membutuhkan inovasi tata kelola sistematis dan optimalisasi kerja tim.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Ketika instansi Anda menerapkan standar mutu pelayanan baru berpola ISO 9001:2015 yang menuntut rekapitulasi data serba digital, Anda belum menguasai perangkat lunak pendukungnya. Yang Anda lakukan adalah...",
            ans: "Mengikuti pelatihan secara proaktif, mempelajari panduan perangkat lunak, dan berdiskusi dengan rekan yang ahli",
            opts: [
                { text: "Mengikuti pelatihan secara proaktif, mempelajari panduan perangkat lunak, dan berdiskusi dengan rekan yang ahli", score: 5 },
                { text: "Bekerja seadanya tanpa memedulikan akurasi data sistem baru", score: 4 },
                { text: "Mengkritik kebijakan instansi di media sosial pribadi", score: 3 },
                { text: "Pasrah dan menyerahkan seluruh pekerjaan digital Anda kepada rekan kerja lain", score: 2 },
                { text: "Mengeluhkan standar baru tersebut dan tetap menggunakan metode pencatatan kertas lama", score: 1 }
            ],
            exp: "Kompetensi profesionalisme ASN diwujudkan melalui semangat pemelajaran berkelanjutan (*continuous learning*) dan adaptabilitas tinggi terhadap perubahan standar mutu.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Seorang guru senior yang akan pensiun mendatangi meja kerja Anda untuk mengurus dokumen pensiun. Beliau tampak kebingungan memahami aplikasi formulir *online*. Sikap pelayanan Anda adalah...",
            ans: "Membimbing beliau langkah demi langkah dengan sabar dan bahasa yang mudah dipahami hingga dokumen selesai diunggah",
            opts: [
                { text: "Membimbing beliau langkah demi langkah dengan sabar dan bahasa yang mudah dipahami hingga dokumen selesai diunggah", score: 5 },
                { text: "Mengisi seluruh formulir tersebut tanpa memberi penjelasan edukatif apapun kepada beliau", score: 4 },
                { text: "Meninggalkan beliau sendiri dengan petunjuk panduan cetak yang tebal", score: 3 },
                { text: "Menyuruh beliau meminta bantuan anak atau kerabatnya di rumah saja", score: 2 },
                { text: "Menunjukkan rasa jengkel karena proses bimbingan memakan waktu cukup lama", score: 1 }
            ],
            exp: "Sikap ramah, sabar, serta empati kepada kelompok senior/lansia merupakan bentuk nyata penghormatan dan kualitas pelayanan publik prima.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Dalam rangka transparansi anggaran publik, instansi Anda mewajibkan pemublikasian data serapan anggaran pendidikan. Rekan Anda khawatir hal tersebut akan memicu kritik masyarakat. Pandangan Anda adalah...",
            ans: "Mendukung transparansi penuh karena publik berhak tahu dan kritik konstruktif akan memacu perbaikan kinerja instansi",
            opts: [
                { text: "Mendukung transparansi penuh karena publik berhak tahu dan kritik konstruktif akan memacu perbaikan kinerja instansi", score: 5 },
                { text: "Mengikuti suara mayoritas rekan tanpa memiliki pendirian etis yang jelas", score: 4 },
                { text: "Hanya mempublikasikan data yang bagus dan menyembunyikan data yang berpotensi memicu kritik", score: 3 },
                { text: "Mengusulkan pemalsuan angka serapan anggaran agar terlihat selalu berkinerja sempurna", score: 2 },
                { text: "Menolak publikasi data agar citra instansi tetap aman dari sorotan media", score: 1 }
            ],
            exp: "Prinsip akuntabilitas publik dan transparansi informasi adalah fondasi kepercayaan publik (*public trust*) terhadap kinerja birokrasi pemerintahan.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Instansi Anda mengadakan forum konsultasi publik publikasi standar pelayanan. Saat forum berlangsung, salah satu LSM memberikan kritik pedas terkait lamanya durasi layanan di unit Anda. Sikap Anda adalah...",
            ans: "Menerima masukan tersebut secara terbuka, mencatat fakta lapangan, dan menjadikan kritik sebagai bahan evaluasi perbaikan SOP",
            opts: [
                { text: "Menerima masukan tersebut secara terbuka, mencatat fakta lapangan, dan menjadikan kritik sebagai bahan evaluasi perbaikan SOP", score: 5 },
                { text: "Menyerahkan jawaban sepenuhnya kepada atasan tanpa mencatat perbaikan internal", score: 4 },
                { text: "Mencari-cari kesalahan LSM tersebut untuk menjatuhkan kredibilitasnya", score: 3 },
                { text: "Mengacuhkan kritik tersebut karena merasa LSM tersebut tidak paham kondisi internal birokrasi", score: 2 },
                { text: "Memotong pembicaraan LSM tersebut dan membela diri secara emosional", score: 1 }
            ],
            exp: "Respons positif terhadap umpan balik (*feedback*) publik mencerminkan kedewasaan profesional dan komitmen perbaikan mutu pelayanan yang berkesinambungan.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Setiap harinya, Anda mengelola indeks tingkat kepuasan masyarakat \\( IKM \\) yang dihitung dengan formula matematis rerata terbobot: \\( IKM = \\sum_{i=1}^{n} (N_i \\times w_i) \\). Jika salah satu unsur pelayanan mendapat nilai rendah \\( N_k < 2.0 \\), tindakan profesional Anda adalah...",
            ans: "Menganalisis akar penyebab rendahnya unsur tersebut, lalu merumuskan rekomendasi aksi perbaikan konkret kepada tim",
            opts: [
                { text: "Menganalisis akar penyebab rendahnya unsur tersebut, lalu merumuskan rekomendasi aksi perbaikan konkret kepada tim", score: 5 },
                { text: "Menunggu instruksi perbaikan dari atasan tanpa inisiatif analisis mandiri", score: 4 },
                { text: "Menyalahkan pengguna layanan yang dianggap terlalu menuntut tinggi", score: 3 },
                { text: "Mengabaikan hasil indikator rendah tersebut dan berfokus hanya pada indikator yang bernilai tinggi", score: 2 },
                { text: "Manipulasi data survei agar nilai indeks akhir tampak memenuhi standar instansi", score: 1 }
            ],
            exp: "Penggunaan data survei kepuasan publik sebagai acuan berbasis bukti (*evidence-based decision*) adalah wujud nyata profesionalisme ASN.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Anda mendapati adanya antrean fisik yang panjang di luar gedung pelayanan pada musim pendaftaran sekolah. Sikap empati pelayanan yang tepat Anda tunjukkan adalah...",
            ans: "Menyediakan kursi tambahan, peneduh, fasilitas air minum, serta merapikan barisan antrean agar warga merasa dihormati",
            opts: [
                { text: "Menyediakan kursi tambahan, peneduh, fasilitas air minum, serta merapikan barisan antrean agar warga merasa dihormati", score: 5 },
                { text: "Memberikan prioritas pemrosesan kepada kenalan pribadi agar antrean berkurang sedikit", score: 4 },
                { text: "Menyuruh warga pulang dan mendaftar secara online saja tanpa mengecek apakah mereka paham caranya", score: 3 },
                { text: "Menutup pintu pagar gedung agar kerumunan warga tidak terlihat dari ruang kerja Anda", score: 2 },
                { text: "Membiarkan warga berdiri kepanasan karena menganggap hal tersebut adalah risiko mereka sendiri", score: 1 }
            ],
            exp: "Penyediaan fasilitas kenyamanan pelayanan (*humanistic service environment*) merupakan bentuk apresiasi integritas atas hak-hak dasar publik.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Sebagai ASN yang bertugas di bagian pengaduan masyarakat, Anda menerima laporan adanya dugaan Pungli di salah satu unit kerja internal. Langkah objektif yang Anda tempuh adalah...",
            ans: "Mencatat laporan secara detail, mengumpulkan bukti awal secara rahasia, dan meneruskannya ke Inspektorat/Tim Pengawas Internal",
            opts: [
                { text: "Mencatat laporan secara detail, mengumpulkan bukti awal secara rahasia, dan meneruskannya ke Inspektorat/Tim Pengawas Internal", score: 5 },
                { text: "Menghubungi oknum yang dilaporkan untuk meminta bagian dari hasil Pungli tersebut", score: 4 },
                { text: "Langsung menyebarkan berita dugaan Pungli tersebut ke media jejaring sosial", score: 3 },
                { text: "Membocorkan identitas pelapor kepada unit kerja yang dilaporkan", score: 2 },
                { text: "Mengabaikan laporan tersebut untuk melindungi nama baik instansi tempat Anda bekerja", score: 1 }
            ],
            exp: "Sistem pengaduan masyarakat (*whistleblowing system*) harus dikelola secara profesional, objektif, dan terjamin kerahasiaannya demi keadilan birokrasi.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Saat melayani permohonan rekomendasi kegiatan sekolah, Anda dihubungi oleh anggota keluarga yang meminta agar berkas temannya diprioritaskan melebihi pemohon lain. Sikap Anda adalah...",
            ans: "Menolak permintaan tersebut secara sopan dan memproses seluruh berkas secara adil sesuai urutan kedatangan (*first come, first served*)",
            opts: [
                { text: "Menolak permintaan tersebut secara sopan dan memproses seluruh berkas secara adil sesuai urutan kedatangan (*first come, first served*)", score: 5 },
                { text: "Memarahi anggota keluarga tersebut di depan umum", score: 4 },
                { text: "Pura-pura memprosesnya padahal berkas tersebut disembunyikan di tumpukan bawah", score: 3 },
                { text: "Meminta imbalan uang tambahan dari teman keluarga tersebut sebagai syarat percepatan", score: 2 },
                { text: "Langsung menuruti permintaan tersebut demi menjaga hubungan baik keluarga", score: 1 }
            ],
            exp: "ASN diwajibkan untuk bebas dari konflik kepentingan (*conflict of interest*) dan menjunjung tinggi prinsip kesetaraan perlakuan hukum dalam pelayanan.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Instansi Anda berencana meluncurkan portal layanan mandiri *self-service* untuk publik. Sebagai ASN profesional, peran aktif yang dapat Anda berikan adalah...",
            ans: "Memberikan masukan tata letak menu yang ramah pengguna (*user-friendly*) serta menyusun buku panduan petunjuk pengisian yang mudah dipahami",
            opts: [
                { text: "Memberikan masukan tata letak menu yang ramah pengguna (*user-friendly*) serta menyusun buku panduan petunjuk pengisian yang mudah dipahami", score: 5 },
                { text: "Mengikuti sosialisasi penggunaan portal tanpa ada niat membagikan informasinya ke publik", score: 4 },
                { text: "Membiarkan tim IT bekerja sendiri tanpa memberikan masukan kebutuhan riil masyarakat di lapangan", score: 3 },
                { text: "Menyebarkan isu bahwa portal digital tersebut pasti akan gagal diterapkan", score: 2 },
                { text: "Menolak pengembangan portal karena khawatir posisi pekerjaan Anda menjadi tidak dibutuhkan lagi", score: 1 }
            ],
            exp: "Inovasi pelayanan berbasis teknologi butuh partisipasi aktif seluruh lini ASN agar aplikasi dirancang tepat guna sesuai perspektif kebutuhan pengguna.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Ketika pelayanan di kantor sedang berlangsung sangat padat, jam kerja resmi telah berakhir 15 menit yang lalu, namun masih ada 5 pemohon tersisa di ruang tunggu. Sikap Anda adalah...",
            ans: "Melanjutkan pelayanan dengan ramah hingga 5 pemohon tersisa selesai dilayani sebelum menutup kantor",
            opts: [
                { text: "Melanjutkan pelayanan dengan ramah hingga 5 pemohon tersisa selesai dilayani sebelum menutup kantor", score: 5 },
                { text: "Menyerahkan sisa pemohon kepada satpam tanpa arahan yang jelas", score: 4 },
                { text: "Melayani 5 pemohon tersebut tetapi dengan wajah cemberut dan marah-marah", score: 3 },
                { text: "Meminta biaya tambahan lembur dari 5 pemohon tersebut jika ingin dilayani", score: 2 },
                { text: "Langsung mengunci loket dan menyuruh 5 pemohon tersebut pulang karena jam kerja sudah selesai", score: 1 }
            ],
            exp: "Prinsip tuntas melayani dan kerelaan berkorban waktu demi kenyamanan masyarakat merupakan cerminan pengabdian totalitas seorang ASN.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Seorang warga asing yang belum lancar berbahasa Indonesia mendatangi unit pelayanan Anda untuk mengurus perizinan riset pendidikan. Langkah pelayanan yang Anda berikan adalah...",
            ans: "Melayani dengan ramah menggunakan bahasa Inggris yang komunikatif atau memanfaatkan aplikasi penerjemah digital secara efektif",
            opts: [
                { text: "Melayani dengan ramah menggunakan bahasa Inggris yang komunikatif atau memanfaatkan aplikasi penerjemah digital secara efektif", score: 5 },
                { text: "Mengalihkan tanggung jawab pelayanan ke rekan kerja lain tanpa mendampingi", score: 4 },
                { text: "Berbicara dengan bahasa lokal secara keras dengan asumsi dia akan mengerti", score: 3 },
                { text: "Menolak melayani sebelum warga asing tersebut membawa penerjemah tersumpah sendiri", score: 2 },
                { text: "Membiarkan warga asing tersebut kebingungan di ruang tunggu tanpa sapaan", score: 1 }
            ],
            exp: "Kemampuan komunikasi adaptif dan pemanfaatan alat bantu teknologi menjamin pelayanan inklusif lintas budaya dan warga.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Anda menemukan fakta bahwa standar waktu penyelesaian izin perizinan di unit kerja Anda sering meleset dari kriteria baku \\( t_{real} > t_{SOP} \\). Langkah solutif yang tepat Anda usulkan adalah...",
            ans: "Melakukan pemetaan kemacetan alur kerja (*bottleneck analysis*), memotong birokrasi yang tidak perlu, dan mengusulkan digitalisasi verifikasi",
            opts: [
                { text: "Melakukan pemetaan kemacetan alur kerja (*bottleneck analysis*), memotong birokrasi yang tidak perlu, dan mengusulkan digitalisasi verifikasi", score: 5 },
                { text: "Meminta masyarakat memaklumi lambatnya kinerja birokrasi", score: 4 },
                { text: "Menyalahkan kelambatan pada keterbatasan jumlah pegawai di unit kerja", score: 3 },
                { text: "Mengubah standar baku SOP waktu penyelesaian menjadi lebih lama agar tidak dianggap terlambat lagi", score: 2 },
                { text: "Membiarkan kondisi keterlambatan tersebut berlarut-larut", score: 1 }
            ],
            exp: "Pendekatan evaluatif terhadap penyempurnaan durasi waktu pelayanan membuktikan komitmen ASN dalam mewujudkan tata kelola yang efisien dan kompetitif.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Di loket penerimaan bantuan operasional sekolah, seorang warga berusaha menyela antrean dengan alasan mengenal dekat pimpinan instansi Anda. Tindakan Anda adalah...",
            ans: "Menegur warga tersebut secara sopan, menegaskan aturan antrean yang adil bagi semua orang, dan memintanya mengambil nomor urut",
            opts: [
                { text: "Menegur warga tersebut secara sopan, menegaskan aturan antrean yang adil bagi semua orang, dan memintanya mengambil nomor urut", score: 5 },
                { text: "Meminta persetujuan warga lain dalam antrean sebelum melayaninya", score: 4 },
                { text: "Memarahi warga tersebut di depan umum hingga membuatnya malu", score: 3 },
                { text: "Mengabaikan warga tersebut tanpa memberikan penjelasan aturan antrean", score: 2 },
                { text: "Langsung melayaninya terlebih dahulu karena takut dilaporkan ke pimpinan", score: 1 }
            ],
            exp: "Ketegasan bersikap adil tanpa membeda-bedakan latar belakang atau relasi kekuasaan adalah bentuk perlakuan adil (*fair treatment*) dalam pelayanan publik.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Anda diutus menjadi wakil instansi dalam pameran inovasi pelayanan publik tingkat nasional. Penampilan profesionalisme yang seharusnya Anda tunjukkan adalah...",
            ans: "Hadir tepat waktu, menguasai seluruh materi inovasi instansi, serta melayani pengunjung pameran secara antusias dan ramah",
            opts: [
                { text: "Hadir tepat waktu, menguasai seluruh materi inovasi instansi, serta melayani pengunjung pameran secara antusias dan ramah", score: 5 },
                { text: "Meninggalkan stan pameran sebelum acara selesai untuk berbelanja pribadi", score: 4 },
                { text: "Mencela inovasi dari stan instansi lain untuk mempromosikan instansi sendiri", score: 3 },
                { text: "Datang terlambat dan menyerahkan penjelasan materi pameran sepenuhnya ke brosur cetak", score: 2 },
                { text: "Hanya duduk santai di stan pameran sambil bermain media sosial pribadi", score: 1 }
            ],
            exp: "ASN bertindak sebagai duta profesional (*brand ambassador*) pemerintah yang mencerminkan etos kerja tinggi dan penguasaan pengetahuan penuh.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Suatu hari sarana fasilitas pendingin ruangan (AC) di hall ruang tunggu pelayanan rusak sehingga ruangan terasa panas. Tindakan taktis Anda demi kenyamanan publik adalah...",
            ans: "Menyediakan kipas angin portabel darurat, membuka ventilasi udara, serta membagikan air mineral kepada warga sembari menunggu perbaikan",
            opts: [
                { text: "Menyediakan kipas angin portabel darurat, membuka ventilasi udara, serta membagikan air mineral kepada warga sembari menunggu perbaikan", score: 5 },
                { text: "Membiarkan kondisi panas tersebut sampai ada yang pingsan baru bertindak", score: 4 },
                { text: "Menyalahkan teknisi pemeliharaan gedung di depan khalayak umum", score: 3 },
                { text: "Menyarankan warga tidak usah mengantre hari ini dan datang esok hari saja", score: 2 },
                { text: "Mengunci diri di ruang kerja pribadi yang masih ber-AC dingin", score: 1 }
            ],
            exp: "Inisiatif tanggap situasi darurat kenyamanan tempat pelayanan menunjukkan tingginya komitmen *hospitality* dan kepedulian publik ASN.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Seorang masyarakat mengirimkan kritik tajam dan cenderung memojokkan kinerja pelayanan kantor Anda melalui kolom komentar media sosial resmi instansi. Langkah Anda sebagai admin adalah...",
            ans: "Menjawab komentar tersebut dengan bahasa yang santun, menyampaikan permohonan maaf atas ketidaknyamanan, dan memberikan saluran tindak lanjut resmi",
            opts: [
                { text: "Menjawab komentar tersebut dengan bahasa yang santun, menyampaikan permohonan maaf atas ketidaknyamanan, dan memberikan saluran tindak lanjut resmi", score: 5 },
                { text: "Melaporkan akun media sosial warga tersebut ke pihak kepolisian", score: 4 },
                { text: "Mengabaikan komentar tersebut dan membiarkan warganet lain berdebat panas", score: 3 },
                { text: "Membalas komentar dengan kalimat sarkastik untuk menjatuhkan pemohon tersebut", score: 2 },
                { text: "Menghapus komentar tersebut dan memblokir akun warga yang mengkritik", score: 1 }
            ],
            exp: "Komunikasi publik di era digital menuntut kesantunan, keterbukaan, serta penanganan krisis media sosial yang responsif dan tidak defensif.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Dalam membuat keputusan penetapan kelayakan bantuan beasiswa sekolah, Anda menemukan kriteria kualitatif yang bernilai seimbang antara dua calon penerima. Langkah profesional berkeadilan adalah...",
            ans: "Melakukan verifikasi faktual lapangan (*field check*) secara objektif untuk menilai kondisi nyata yang paling membutuhkan",
            opts: [
                { text: "Melakukan verifikasi faktual lapangan (*field check*) secara objektif untuk menilai kondisi nyata yang paling membutuhkan", score: 5 },
                { text: "Menyerahkan keputusan sepenuhnya kepada intuisi pribadi tanpa acuan parameter", score: 4 },
                { text: "Membatalkan beasiswa bagi kedua calon tersebut daripada memicu kecemburuan", score: 3 },
                { text: "Melakukan pengundian acak tanpa melakukan kaji ulang berkas fakta", score: 2 },
                { text: "Memilih calon penerima yang memiliki hubungan kekerabatan dengan rekan kantor", score: 1 }
            ],
            exp: "Pengambilan keputusan publik harus berlandaskan asas kecermatan, data faktual yang sahih, serta kepatuhan terhadap keadilan objektif.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Ketika Anda baru saja dipindahtugaskan ke unit pelayanan yang memiliki budaya kerja lambat dan pasif, tindakan profesional awal Anda adalah...",
            ans: "Menunjukkan etos kerja tinggi secara konsisten, membangun komunikasi positif, dan menginspirasi rekan kerja melalui keteladanan",
            opts: [
                { text: "Menunjukkan etos kerja tinggi secara konsisten, membangun komunikasi positif, dan menginspirasi rekan kerja melalui keteladanan", score: 5 },
                { text: "Melaporkan keburukan budaya kerja baru ke media sosial pribadi", score: 4 },
                { text: "Mengajukan permohonan pindah instansi kembali karena tidak betah", score: 3 },
                { text: "Langsung memusuhi seluruh rekan kerja dan mengkritik kinerja mereka secara tajam", score: 2 },
                { text: "Ikut-ikutan bekerja lambat agar tidak dimusuhi oleh lingkungan kerja baru", score: 1 }
            ],
            exp: "ASN yang berintegritas tinggi bertindak sebagai agen perubahan (*agent of change*) yang membawa dampak positif dan menularkan etos kerja unggul.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Seorang warga lansia tidak membawa kelengkapan dokumen fotokopi KTP saat mengurus surat izin pelayanan. Padahal syarat SOP mewajibkan lampiran tersebut. Tindakan solutif Anda adalah...",
            ans: "Bantu memfotokopi KTP lansia tersebut menggunakan fasilitas mesin fotokopi kantor secara gratis demi kelancaran berkasnya",
            opts: [
                { text: "Bantu memfotokopi KTP lansia tersebut menggunakan fasilitas mesin fotokopi kantor secara gratis demi kelancaran berkasnya", score: 5 },
                { text: "Menyuruh lansia tersebut meminjam KTP warga lain yang ada di sekitar", score: 4 },
                { text: "Membiarkan lansia tersebut bingung terluntang-luntang di ruang tunggu", score: 3 },
                { text: "Meminta imbalan uang tunai kepada lansia tersebut sebagai biaya fotokopi kantor", score: 2 },
                { text: "Menolak berkasnya dan menyuruh lansia tersebut mencari tempat fotokopi di luar kantor yang jauh", score: 1 }
            ],
            exp: "Fleksibilitas solutif (*problem solving*) tanpa melanggar substansi regulasi adalah wujud empati pelayanan prima terhadap masyarakat rentan.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Bagaimana sikap Anda apabila menemukan adanya celah prosedur dalam sistem pelayanan online yang berpotensi dimanfaatkan oleh oknum calo administrasi?",
            ans: "Segera memetakan celah tersebut, menyusun usulan penguatan sistem keamanan/verifikasi dua langkah, dan melaporkannya ke tim pengembang",
            opts: [
                { text: "Segera memetakan celah tersebut, menyusun usulan penguatan sistem keamanan/verifikasi dua langkah, dan melaporkannya ke tim pengembang", score: 5 },
                { text: "Menutup seluruh sistem layanan online sehingga pelayanan kembali manual secara permanen", score: 4 },
                { text: "Membiarkan celah tersebut karena merasa itu adalah tugas tim IT keamanan cyber", score: 3 },
                { text: "Membocorkan celah tersebut kepada teman agar mereka bisa menggunakan jasa calo", score: 2 },
                { text: "Memanfaatkan celah tersebut untuk keuntungan finansial pribadi", score: 1 }
            ],
            exp: "Sikap proaktif dan mitigasi risiko kejahatan birokrasi menunjukkan komitmen tinggi ASN dalam melindungi kualitas pelayanan dari praktik culas.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Di masa pandemi atau krisis kesehatan, instansi Anda diharuskan menerapkan protokol kesehatan ketat pada area pelayanan langsung. Yang Anda lakukan adalah...",
            ans: "Mematuhi protokol kesehatan secara disiplin, menyediakan fasilitas sterilisasi, serta melayani masyarakat dengan aman dan ramah",
            opts: [
                { text: "Mematuhi protokol kesehatan secara disiplin, menyediakan fasilitas sterilisasi, serta melayani masyarakat dengan aman dan ramah", score: 5 },
                { text: "Memarahi warga yang lupa membawa masker tanpa memberikan solusi masker cadangan kantor", score: 4 },
                { text: "Menggunakan alih prokes untuk memperlambat tempo pemrosesan dokumen warga", score: 3 },
                { text: "Apatis dan mengacuhkan aturan protokol kesehatan di ruang pelayanan", score: 2 },
                { text: "Menolak melayani warga karena takut tertular penyakit", score: 1 }
            ],
            exp: "ASN profesional bertindak adaptif menjaga keselamatan bersama tanpa mengurangi standar keramahan mutu layanan publik.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Saat bertugas di loket pendaftaran, rekan sejawat Anda tiba-tiba pingsan karena sakit. Sementara itu antrean warga sangat padat. Tindakan respons cepat Anda adalah...",
            ans: "Segera menolong rekan dan membawanya ke ruang kesehatan, lalu mengendalikan antrean dan meminta bantuan staf cadangan untuk mengisi loket",
            opts: [
                { text: "Segera menolong rekan dan membawanya ke ruang kesehatan, lalu mengendalikan antrean dan meminta bantuan staf cadangan untuk mengisi loket", score: 5 },
                { text: "Foto kejadian tersebut untuk diunggah di grup obrolan kantor", score: 4 },
                { text: "Menutup seluruh pelayanan loket dan menyuruh warga membubarkan diri", score: 3 },
                { text: "Meninggalkan loket pelayanan begitu saja dan ikut panik di ruang kesehatan dalam waktu lama", score: 2 },
                { text: "Tetap melayani warga di loket Anda tanpa memedulikan rekan yang pingsan di sebelah Anda", score: 1 }
            ],
            exp: "Keterampilan manajemen krisis (*crisis management*) membutuhkan keseimbangan empati kemanusiaan dan kepastian keberlanjutan pelayanan publik.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Sebagai pengelola perpustakaan instansi pendidikan, Anda mendapati tingkat kunjungan publik sangat rendah. Inovasi profesionalisme yang tepat Anda lakukan adalah...",
            ans: "Melakukan digitalisasi katalog buku, menyediakan ruang baca modern yang nyaman, dan membuat program literasi menarik berbasis komunitas",
            opts: [
                { text: "Melakukan digitalisasi katalog buku, menyediakan ruang baca modern yang nyaman, dan membuat program literasi menarik berbasis komunitas", score: 5 },
                { text: "Mengusulkan penutupan fasilitas perpustakaan ke pimpinan", score: 4 },
                { text: "Mewajibkan warga membayar denda jika tidak berkunjung ke perpustakaan", score: 3 },
                { text: "Menyalahkan kemajuan teknologi jejaring sosial sebagai pemicu malas membaca", score: 2 },
                { text: "Pasrah dan menggunakan waktu luang perpustakaan untuk bersantai pribadi", score: 1 }
            ],
            exp: "Inisiatif pembaruan dan daya cipta (*creativity*) merupakan modal penting ASN dalam mendongkrak kegunaan fasilitas publik bagi masyarakat.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Seorang wartawan mendatangi unit pelayanan Anda dan menanyakan informasi sensasi yang belum terverifikasi kebenarannya mengenai kinerja instansi. Sikap Anda adalah...",
            ans: "Menyambut wartawan dengan sopan, menjelaskan informasi sesuai batas kewenangan resmi, atau mengarahkannya ke Humas/Juru Bicara",
            opts: [
                { text: "Menyambut wartawan dengan sopan, menjelaskan informasi sesuai batas kewenangan resmi, atau mengarahkannya ke Humas/Juru Bicara", score: 5 },
                { text: "Meminta imbalan uang kepada wartawan jika ingin mendapatkan bocoran berita", score: 4 },
                { text: "Marah-marah dan mengusir wartawan dari area kantor", score: 3 },
                { text: "Kabur dan bersembunyi dari kejaran wartawan secara tidak profesional", score: 2 },
                { text: "Memberikan asumsi pribadi yang belum pasti dan memicu spekulasi publik", score: 1 }
            ],
            exp: "Keterampilan keterbukaan informasi publik (*public relation*) menuntut kehati-hatian, kepatuhan struktur komunikasi resmi, dan transparansi beretika.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Anda mendapatkan tugas melakukan evaluasi kepuasan masyarakat ke lapangan di daerah pesisir. Di sana Anda ditawari jamuan makan malam mewah oleh tokoh lokal yang instansinya sedang Anda evaluasi. Sikap Anda adalah...",
            ans: "Menolak penawaran jamuan secara halus untuk menjaga independensi penilaian evaluasi publik",
            opts: [
                { text: "Menolak penawaran jamuan secara halus untuk menjaga independensi penilaian evaluasi publik", score: 5 },
                { text: "Menolak penawaran tersebut dengan cara memarahi tokoh lokal tersebut", score: 4 },
                { text: "Menerima jamuan tersebut namun tetap memberikan penilaian objektif di belakang", score: 3 },
                { text: "Meminta hadiah tambahan selain jamuan makan malam", score: 2 },
                { text: "Menerima fasilitas jamuan mewah tersebut dan memberikan nilai evaluasi yang selalu sempurna", score: 1 }
            ],
            exp: "Menjaga independensi audit/evaluasi serta menghindari potensi *benturan kepentingan* adalah perwujudan ketegasan integritas profesional.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Dalam alur pelayanan publik berpola grafik jaringan berikut:\n<div style='text-align:center; margin:10px 0;'><svg width='240' height='70' viewBox='0 0 240 70'><circle cx='40' cy='35' r='20' fill='#e0e7ff' stroke='#4f46e5' stroke-width='2'/><text x='40' y='40' font-size='12' text-anchor='middle' font-weight='bold' fill='#4f46e5'>A</text><line x1='60' y1='35' x2='100' y2='35' stroke='#94a3b8' stroke-width='2' marker-end='url(#arr)'/><circle cx='120' cy='35' r='20' fill='#fce7f3' stroke='#ec4899' stroke-width='2'/><text x='120' y='40' font-size='12' text-anchor='middle' font-weight='bold' fill='#ec4899'>B</text><line x1='140' y1='35' x2='180' y2='35' stroke='#94a3b8' stroke-width='2'/><circle cx='200' cy='35' r='20' fill='#fef3c7' stroke='#d97706' stroke-width='2'/><text x='200' y='40' font-size='12' text-anchor='middle' font-weight='bold' fill='#d97706'>C</text></svg></div>\nJika simpul \\( B \\) merupakan tahapan verifikasi berkas yang sering mengalami penumpukan (*bottleneck*), upaya profesionalisme Anda adalah...",
            ans: "Mengusulkan otomasisasi verifikasi data pada simpul \\( B \\) dan merestrukturisasi alur menjadi lebih fleksibel",
            opts: [
                { text: "Mengusulkan otomasisasi verifikasi data pada simpul \\( B \\) dan merestrukturisasi alur menjadi lebih fleksibel", score: 5 },
                { text: "Memindahkan beban verifikasi simpul \\( B \\) ke masyarakat", score: 4 },
                { text: "Menyalahkan petugas di simpul \\( B \\) secara personal", score: 3 },
                { text: "Membiarkan penumpukan berkas pada simpul \\( B \\) karena menganggap itu hal biasa", score: 2 },
                { text: "Menghapus simpul \\( B \\) tanpa memedulikan keamanan validasi dokumen", score: 1 }
            ],
            exp: "Pengembangan efisiensi sistem birokrasi dilakukan melalui rekayasa ulang proses bisnis (*business process re-engineering*) untuk eliminasi keterlambatan.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Ketika atasan memberikan penghargaan (*reward*) kepada Anda atas pencapaian indeks pelayanan publik tertinggi di kantor, sikap profesional Anda adalah...",
            ans: "Menerima dengan rendah hati, bersyukur, dan menjadikan penghargaan sebagai motivasi meningkatkan kualitas pelayanan bersama tim",
            opts: [
                { text: "Menerima dengan rendah hati, bersyukur, dan menjadikan penghargaan sebagai motivasi meningkatkan kualitas pelayanan bersama tim", score: 5 },
                { text: "Memamerkan penghargaan di media sosial dengan narasi merendahkan instansi", score: 4 },
                { text: "Menolak penghargaan tersebut karena merasa tidak dipedulikan oleh tim", score: 3 },
                { text: "Menuntut kenaikan gaji secara mendadak kepada atasan", score: 2 },
                { text: "Menjadi sombong dan meremehkan pencapaian rekan kerja yang lain", score: 1 }
            ],
            exp: "Menjaga kerendahan hati (*humility*) dan semangat kolaboratif pasca-prestasi merupakan ciri kepribadian ASN yang matang dan profesional.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Seorang masyarakat mengajukan permohonan sertifikasi yang datanya terbukti tidak valid secara hukum. Yang harus Anda sampaikan adalah...",
            ans: "Menyampaikan penolakan secara tertulis dan lisan dengan kalimat yang sopan, jelas, beserta penunjukan pasal/aturan yang menjadi acuan",
            opts: [
                { text: "Menyampaikan penolakan secara tertulis dan lisan dengan kalimat yang sopan, jelas, beserta penunjukan pasal/aturan yang menjadi acuan", score: 5 },
                { text: "Menyuruh satpam untuk mengusir pemohon dari ruangan", score: 4 },
                { text: "Meminta uang damai agar berkas tidak valid tersebut tetap diloloskan", score: 3 },
                { text: "Menggantung status permohonan tanpa memberi kepastian kejelasan", score: 2 },
                { text: "Langsung melempar berkas tersebut di depan pemohon", score: 1 }
            ],
            exp: "Ketegasan menegakkan hukum dan SOP wajib dibarengi kesantunan komunikasi publik agar tidak menimbulkan prasangka negatif.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Pelayanan Publik & Profesionalisme",
            q: "Prinsip utama yang paling mendasari filosofi profesionalisme seorang ASN dalam menjalankan pelayanan publik modern adalah...",
            ans: "Mewujudkan pelayanan prima (*service excellence*) berorientasi pada kepuasan publik, efisiensi, serta integritas bebas korupsi",
            opts: [
                { text: "Mewujudkan pelayanan prima (*service excellence*) berorientasi pada kepuasan publik, efisiensi, serta integritas bebas korupsi", score: 5 },
                { text: "Mengutamakan kepentingan pribadi di atas kepentingan bangsa dan negara", score: 4 },
                { text: "Mempertahankan gaya birokrasi lama yang kaku dan lambat", score: 3 },
                { text: "Melayani hanya jika ada perintah atau pengawasan langsung dari atasan", score: 2 },
                { text: "Mencari keuntungan finansial pribadi sebanyak-banyaknya dari jabatan birokrasi", score: 1 }
            ],
            exp: "Core Values ASN BerAKHLAK (Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif) merupakan fondasi utama profesionalisme aparatur sipil negara.",
            maxScore: 5
        }
    ];

    soalPelayananProfesionalisme.forEach((item) => {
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
                maxScore: 5
            });
        }
    });

    const soalJejaringKerjaTim = [
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Tim kerja Anda mendapatkan tugas mendadak dari pimpinan dengan tenggang waktu yang sangat ketat, sementara anggota tim memiliki latar belakang keahlian yang beragam. Tindakan pertama Anda adalah...",
            ans: "Menginisiasi diskusi cepat untuk memetakan keahlian masing-masing anggota dan membagi peran secara adil sesuai kompetensi",
            opts: [
                { text: "Menginisiasi diskusi cepat untuk memetakan keahlian masing-masing anggota dan membagi peran secara adil sesuai kompetensi", score: 5 },
                { text: "Menunggu keputusan dan pembagian tugas formal dari ketua tim saja tanpa memberikan usulan", score: 4 },
                { text: "Mengerjakan bagian yang Anda sukai saja dan menyerahkan sisanya untuk dibagi oleh anggota lain", score: 3 },
                { text: "Mengambil alih seluruh pengerjaan tugas agar selesai tepat waktu tanpa memikirkan anggota lain", score: 2 },
                { text: "Meminta pimpinan memperpanjang tenggang waktu karena menganggap tugas terlalu berat bagi tim", score: 1 }
            ],
            exp: "Pemetaan kompetensi dan pembagian peran berbasis kolaborasi cepat menunjukkan efektivitas sinergi dalam Jejaring Kerja & Kerja Sama Tim.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Salah satu rekan satu tim Anda terlihat mengalami kesulitan mengoperasikan software analisis data yang dibutuhkan dalam penyusunan laporan bersama. Sikap Anda...",
            ans: "Mendampingi dan mengajarinya cara penggunaan software tersebut di sela-sela waktu luang agar ia dapat mandiri",
            opts: [
                { text: "Mendampingi dan mengajarinya cara penggunaan software tersebut di sela-sela waktu luang agar ia dapat mandiri", score: 5 },
                { text: "Menyarankan rekan tersebut untuk mencari bantuan dari unit kerja lain yang tidak terlibat", score: 4 },
                { text: "Mengerjakan bagian tugas rekan tersebut sepenuhnya tanpa mengajarinya", score: 3 },
                { text: "Membiarkan rekan tersebut berusaha sendiri karena setiap orang harus bertanggung jawab atas bagiannya", score: 2 },
                { text: "Melaporkan ketidakmampuan rekan tersebut kepada atasan agar posisinya digantikan orang lain", score: 1 }
            ],
            exp: "Dukungan antar-anggota tim untuk meningkatkan kapasitas kolektif merupakan pondasi utama solidaritas jejaring kerja ASN.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Terjadi perbedaan pendapat yang tajam di antara dua rekan tim Anda mengenai rancangan program kegiatan tahunan. Situasi rapat menjadi tidak kondusif. Tindakan Anda...",
            ans: "Menenangkan suasana rapat dan mengajak tim mencari titik tengah yang mengomodasi keunggulan dari kedua gagasan",
            opts: [
                { text: "Menenangkan suasana rapat dan mengajak tim mencari titik tengah yang mengomodasi keunggulan dari kedua gagasan", score: 5 },
                { text: "Mengajukan pemungutan suara (voting) langsung tanpa mencoba mendiskusikan integrasi gagasan terlebih dahulu", score: 4 },
                { text: "Meminta ketua tim untuk menyetujui pendapat Anda sendiri saja agar rapat cepat selesai", score: 3 },
                { text: "Memilih memihak pada rekan yang berstatus lebih senior di dalam rapat", score: 2 },
                { text: "Meninggalkan ruangan rapat karena tidak nyaman dengan suasana konflik yang terjadi", score: 1 }
            ],
            exp: "Fasilitasi penyelesaian konflik secara konstruktif menjaga keharmonisan dan kualitas output keputusan tim.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Instansi Anda membentuk tim lintas bidang untuk mengintegrasikan layanan administrasi publik. Anda diposisikan sebagai perwakilan dari unit sekolah/tendik. Langkah awal Anda...",
            ans: "Aktif membangun komunikasi dengan perwakilan unit lain untuk memahami kebutuhan mereka serta membagikan perspektif bidang Anda",
            opts: [
                { text: "Aktif membangun komunikasi dengan perwakilan unit lain untuk memahami kebutuhan mereka serta membagikan perspektif bidang Anda", score: 5 },
                { text: "Menunggu perwakilan dari unit lain mendatangi Anda terlebih dahulu untuk berkoordinasi", score: 4 },
                { text: "Pasif dalam diskusi dan hanya menyetujui apapun yang disepakati oleh mayoritas perwakilan", score: 3 },
                { text: "Meminta atasan menggantikan Anda dengan staf lain yang memiliki jam kerja lebih longgar", score: 2 },
                { text: "Hanya fokus mempertahankan kepentingan unit sekolah tanpa memedulikan integrasi dengan unit lain", score: 1 }
            ],
            exp: "Proaktif membangun jembatan komunikasi antar-unit (cross-functional communication) memperluas jejaring kerja dan mempercepat pencapaian sasaran instansi.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Seorang anggota tim Anda berulang kali terlambat mengumpulkan bagian tugasnya yang menjadi prasyarat pekerjaan Anda. Tindakan terbaik Anda adalah...",
            ans: "Mengajaknya berkomunikasi secara personal untuk mengetahui kendalanya dan menawarkan bantuan jika diperlukan",
            opts: [
                { text: "Mengajaknya berkomunikasi secara personal untuk mengetahui kendalanya dan menawarkan bantuan jika diperlukan", score: 5 },
                { text: "Mengambil alih tugasnya tanpa memberitahukannya agar pekerjaan Anda tidak terhambat", score: 4 },
                { text: "Mendiamkannya dan melaporkannya secara tertulis langsung kepada atasan puncak", score: 3 },
                { text: "Menolak mengerjakan tugas bagian Anda selama bagian rekan tersebut belum selesai", score: 2 },
                { text: "Mengkritiknya secara terbuka di depan grup percakapan tim agar ia merasa malu", score: 1 }
            ],
            exp: "Komunikasi asertif dan empati dalam tim menyelesaikan masalah kinerja tanpa merusak hubungan interpersonal.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Tim Anda berhasil meraih penghargaan sebagai unit kerja berkinerja terbaik tingkat daerah. Sikap Anda saat menerima apresiasi tersebut...",
            ans: "Menekankan bahwa keberhasilan tersebut adalah hasil kerja keras dan kontribusi bersama seluruh anggota tim",
            opts: [
                { text: "Menekankan bahwa keberhasilan tersebut adalah hasil kerja keras dan kontribusi bersama seluruh anggota tim", score: 5 },
                { text: "Membagikan bonus penghargaan hanya kepada anggota tim yang Anda sukai saja", score: 4 },
                { text: "Bersikap biasa saja dan menganggap penghargaan tersebut tidak terlalu penting", score: 3 },
                { text: "Menikmati pujian tersebut secara pribadi tanpa menyebutkan peran anggota tim lain", score: 2 },
                { text: "Mengklaim bahwa pencapaian tersebut sebagian besar berkat ide dan kepemimpinan Anda", score: 1 }
            ],
            exp: "Pengakuan terhadap kontribusi kolektif memperkuat kebanggaan tim (team pride) dan motivasi keberlanjutan.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Untuk meningkatkan kualitas koordinasi, tim Anda sepakat menggunakan aplikasi manajemen tugas digital. Namun, salah satu staf senior keberatan. Respons Anda...",
            ans: "Memberikan penjelasan manfaat aplikasi tersebut dengan ramah dan memandu staf senior menggunakannya secara bertahap",
            opts: [
                { text: "Memberikan penjelasan manfaat aplikasi tersebut dengan ramah dan memandu staf senior menggunakannya secara bertahap", score: 5 },
                { text: "Meminta ketua tim memindahkan staf senior tersebut ke kelompok lain", score: 4 },
                { text: "Mengabaikan keberatan staf senior dan membiarkannya tertinggal informasi di aplikasi", score: 3 },
                { text: "Membatalkan penggunaan aplikasi digital dan kembali ke cara manual demi staf senior", score: 2 },
                { text: "Menuntut staf senior tersebut mematuhi keputusan tim tanpa perlu banyak alasan", score: 1 }
            ],
            exp: "Pendampingan humanis mendorong adopsi teknologi secara inklusif tanpa mengesampingkan anggota tim.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Saat memimpin sebuah proyek kerja, Anda menyadari salah satu opsi strategi yang diusulkan oleh anggota junior ternyata lebih efisien daripada rencana Anda. Sikap Anda...",
            ans: "Mengapresiasi usulan anggota junior tersebut dan menyesuaikan rencana kerja tim menggunakan strategi baru yang lebih efisien",
            opts: [
                { text: "Mengapresiasi usulan anggota junior tersebut dan menyesuaikan rencana kerja tim menggunakan strategi baru yang lebih efisien", score: 5 },
                { text: "Meminta tim tetap menggunakan rencana awal Anda agar tidak perlu mengubah skema kerja", score: 4 },
                { text: "Menerima ide tersebut tetapi tidak memberikan apresiasi kepada anggota junior yang mengusulkannya", score: 3 },
                { text: "Mengambil usulan junior tersebut dan mengklaimnya sebagai ide pribadi Anda dalam rapat", score: 2 },
                { text: "Menolak usulan tersebut karena merasa gengsi sebagai ketua tim jika mengikuti ide anggota junior", score: 1 }
            ],
            exp: "Keterbukaan terhadap ide terbaik tanpa memandang hierarki merupakan ciri kepemimpinan tim yang matang dan berorientasi hasil.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Anda diundang dalam konsorsium jejaring pendidik antar-sekolah untuk menyusun modul kurikulum bersama. Bentuk kontribusi yang Anda berikan adalah...",
            ans: "Rutin menghadiri pertemuan, aktif menyumbang gagasan praktis, dan berkomitmen menyelesaikan bagian modul yang menjadi tanggung jawab Anda",
            opts: [
                { text: "Rutin menghadiri pertemuan, aktif menyumbang gagasan praktis, dan berkomitmen menyelesaikan bagian modul yang menjadi tanggung jawab Anda", score: 5 },
                { text: "Menyelesaikan tugas modul bagian Anda dengan hasil seadanya mendekati hari pengumpulan", score: 4 },
                { text: "Mengkritik rancangan modul yang dibuat perwakilan sekolah lain tanpa memberikan solusi perbaikan", score: 3 },
                { text: "Hadir sekadar memenuhi daftar presensi tanpa memberikan masukan apapun selama diskusi", score: 2 },
                { text: "Sering absen dalam pertemuan dan menyerahkan pengerjaan modul kepada anggota sekolah lain", score: 1 }
            ],
            exp: "Kehadiran aktif dan komitmen tinggi pada tugas bersama menjaga kepercayaan diri dalam jejaring kemitraan.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Divisi Anda kedatangan beberapa staf baru dari hasil rekrutmen CPNS. Langkah Anda untuk membantu mereka menyatu dengan tim kerja adalah...",
            ans: "Menyambut ramah, memperkenalkan kultur kerja tim, serta membuka diri untuk tempat berdiskusi dan bertanya",
            opts: [
                { text: "Menyambut ramah, memperkenalkan kultur kerja tim, serta membuka diri untuk tempat berdiskusi dan bertanya", score: 5 },
                { text: "Menunggu atasan memerintahkan Anda untuk menjadi mentor bagi staf baru", score: 4 },
                { text: "Meminta staf baru mengikuti semua perintah Anda tanpa perlu mempertanyakannya", score: 3 },
                { text: "Membiarkan mereka beradaptasi sendiri tanpa perlu dibantu agar mereka tangguh", score: 2 },
                { text: "Memberikan seluruh pekerjaan menumpuk yang tidak Anda sukai kepada para staf baru tersebut", score: 1 }
            ],
            exp: "Inisiatif menyambut staf baru mempercepat proses penyesuaian (onboarding) dan memperkuat ikatan kerja sama kelompok.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Dalam sebuah proyek penulisan buku panduan, terjadi pembagian tugas yang menurut Anda tidak seimbang di mana beban Anda terasa lebih banyak. Sikap Anda...",
            ans: "Menyampaikan keberatan secara rasional kepada ketua tim dan mengusulkan redistribusi beban kerja secara proporsional",
            opts: [
                { text: "Menyampaikan keberatan secara rasional kepada ketua tim dan mengusulkan redistribusi beban kerja secara proporsional", score: 5 },
                { text: "Membayar orang luar untuk mengerjakan sebagian porsi tugas Anda", score: 4 },
                { text: "Menerima saja beban tugas tersebut tetapi sengaja memperlambat waktu pengerjaannya", score: 3 },
                { text: "Tetap menggerutu di belakang tim sambil mengerjakan tugas dengan setengah hati", score: 2 },
                { text: "Menolak bekerja dan mengancam keluar dari tim penulisan buku", score: 1 }
            ],
            exp: "Komunikasi terbuka dan penyelesaian masalah secara konstruktif menjamin keadilan beban kerja tanpa merusak dinamika tim.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Rekan satu tim Anda harus mengambil cuti mendesak karena keluarga terdekatnya sakit keras saat jadwal presentasi penting. Tindakan Anda adalah...",
            ans: "Sukarela mengambil alih bagian presentasi rekan tersebut dan menguasai materinya sebaik mungkin",
            opts: [
                { text: "Sukarela mengambil alih bagian presentasi rekan tersebut dan menguasai materinya sebaik mungkin", score: 5 },
                { text: "Menyuruh rekan lain yang mengurus bagian presentasi tersebut", score: 4 },
                { text: "Membawakan presentasi bagian rekan tersebut seadanya tanpa persiapan materi", score: 3 },
                { text: "Meminta acara presentasi ditunda sampai rekan tersebut kembali bekerja", score: 2 },
                { text: "Protes kepada atasan karena pergantian pembawa materi dilakukan secara mendadak", score: 1 }
            ],
            exp: "Empati dan kesiapan saling menopang dalam situasi darurat menunjukkan tingginya solidaritas jejaring tim.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Instansi Anda sedang membangun kolaborasi dengan lembaga non-pemerintah (NGO) untuk program literasi. Rekan Anda ragu bekerja sama dengan pihak luar. Respons Anda...",
            ans: "Menjelaskan potensi nilai tambah kolaborasi dan membantu merumuskan batas koordinasi yang saling menguntungkan",
            opts: [
                { text: "Menjelaskan potensi nilai tambah kolaborasi dan membantu merumuskan batas koordinasi yang saling menguntungkan", score: 5 },
                { text: "Mendukung kerja sama hanya jika ada keuntungan finansial pribadi bagi tim", score: 4 },
                { text: "Menyerahkan seluruh pengelolaan program kepada pihak NGO tanpa pengawasan instansi", score: 3 },
                { text: "Membiarkan rekan Anda menangani sendiri keraguan tersebut tanpa campur tangan", score: 2 },
                { text: "Ikut menolak kerja sama karena menganggap pihak luar akan merepotkan instansi", score: 1 }
            ],
            exp: "Kemampuan memfasilitasi kemitraan strategis eksternal merupakan aspek penting dari pengembangan jejaring kerja instansi modern.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Anda menemukan adanya hambatan komunikasi antarsub-unit di tempat kerja yang menyebabkan sering terjadi miskomunikasi berkas. Inisiatif Anda...",
            ans: "Mengusulkan pembuatan jalur komunikasi formal yang terstruktur dan ruang koordinasi rutin antar-admin sub-unit",
            opts: [
                { text: "Mengusulkan pembuatan jalur komunikasi formal yang terstruktur dan ruang koordinasi rutin antar-admin sub-unit", score: 5 },
                { text: "Menciptakan alur koordinasi sendiri hanya untuk keperluan berkas pribadi Anda", score: 4 },
                { text: "Menyampaikan keluhan tersebut di media sosial pribadi", score: 3 },
                { text: "Mendiamkan masalah tersebut karena bukan tanggung jawab langsung posisi Anda", score: 2 },
                { text: "Menyalahkan para admin sub-unit yang dianggap tidak kompeten mengelola dokumen", score: 1 }
            ],
            exp: "Perbaikan sistem komunikasi institusional secara proaktif meningkatkan efisiensi dan keharmonisan seluruh jejaring organisasi.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Ketika tim kerja Anda dihadapkan pada kegagalan target proyek kegiatan, langkah pertama yang disepakati untuk dilakukan adalah...",
            ans: "Melakukan evaluasi bersama secara objektif tanpa saling menyalahkan untuk mengidentifikasi penyebab dan solusinya",
            opts: [
                { text: "Melakukan evaluasi bersama secara objektif tanpa saling menyalahkan untuk mengidentifikasi penyebab dan solusinya", score: 5 },
                { text: "Melupakan kegagalan tersebut dan berpura-pura tidak pernah terjadi apa-apa", score: 4 },
                { text: "Menyusun alasan pengelakan untuk disampaikan saat rapat konfirmasi dengan atasan", score: 3 },
                { text: "Segera membubarkan tim agar tidak terus disalahkan oleh pimpinan instansi", score: 2 },
                { text: "Mencari anggota tim yang paling bertanggung jawab dan memintanya menanggung kegagalan tersebut", score: 1 }
            ],
            exp: "Akuntabilitas kolektif dan orientasi pada pembelajaran dari kegagalan memperkuat ketahanan (resilience) tim kerja.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Anda ditunjuk sebagai ketua panitia peringatan hari besar di sekolah. Cara Anda menggerakkan anggota panitia yang kurang aktif adalah...",
            ans: "Mengajaknya berdiskusi secara pribadi, memahami kendalanya, dan memberinya tanggung jawab tugas yang sesuai kelebihannya",
            opts: [
                { text: "Mengajaknya berdiskusi secara pribadi, memahami kendalanya, dan memberinya tanggung jawab tugas yang sesuai kelebihannya", score: 5 },
                { text: "Melaporkannya kepada kepala sekolah agar diberikan sanksi administratif", score: 4 },
                { text: "Menegurnya di depan umum saat rapat panitia berlangsung", score: 3 },
                { text: "Membiarkannya pasif dan membagikan tugasnya kepada anggota lain yang sudah sibuk", score: 2 },
                { text: "Mengeluarkannya dari kepanitiaan secara sepihak tanpa memberikan pemberitahuan", score: 1 }
            ],
            exp: "Kepemimpinan inklusif mampu merangkul seluruh potensi anggota melalui pendekatan interpersonal yang tepat.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Dalam sesi curah pendapat (brainstorming), seorang rekan menyampaikan ide yang sangat tidak biasa dan dinilai berisiko oleh anggota lain. Sikap Anda...",
            ans: "Mendengarkan gagasan tersebut dengan teliti, mengapresiasi keberaniannya, dan mendiskusikan mitigasi risikonya bersama",
            opts: [
                { text: "Mendengarkan gagasan tersebut dengan teliti, mengapresiasi keberaniannya, dan mendiskusikan mitigasi risikonya bersama", score: 5 },
                { text: "Menerima ide tersebut begitu saja tanpa mempertimbangkan risiko batas dampaknya", score: 4 },
                { text: "Diam saja dan membiarkan anggota lain memojokkan pemikir ide tersebut", score: 3 },
                { text: "Langsung menolak ide tersebut tanpa memberikan kesempatan penjelasan", score: 2 },
                { text: "Memotong pembicaraannya dan mengolok-olok ide tersebut di depan peserta rapat", score: 1 }
            ],
            exp: "Menghargai keberagaman gagasan menciptakan psikologi ruang aman (psychological safety) yang memicu inovasi tim.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Instansi Anda sedang merancang jaringan kerja sama alumni sekolah untuk program beasiswa peserta didik. Peran yang paling tepat Anda ambil...",
            ans: "Aktif mendata kontak alumni, memfasilitasi forum komunikasi, dan menjembatani kebutuhan sekolah dengan wadah alumni",
            opts: [
                { text: "Aktif mendata kontak alumni, memfasilitasi forum komunikasi, dan menjembatani kebutuhan sekolah dengan wadah alumni", score: 5 },
                { text: "Menunggu alumni yang mendatangi sekolah secara mandiri untuk berdonasi", score: 4 },
                { text: "Membantu mendata alumni hanya jika dijanjikan honorarium tambahan", score: 3 },
                { text: "Menyerahkan seluruh urusan alumni kepada pengurus komite sekolah saja", score: 2 },
                { text: "Menolak terlibat karena menganggap urusan alumni berada di luar tugas pengajaran", score: 1 }
            ],
            exp: "Mengembangkan jejaring alumni memperluas ekosistem pendukung kemajuan layanan pendidikan sekolah.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Tim Anda bekerja dalam sistem shifting (pergantian jam). Sikap Anda saat melakukan serah terima tugas dengan tim shift berikutnya adalah...",
            ans: "Menyusun catatan serah terima secara detail, menyampaikan poin kritis yang menggantung, dan memastikan tim penerima paham",
            opts: [
                { text: "Menyusun catatan serah terima secara detail, menyampaikan poin kritis yang menggantung, dan memastikan tim penerima paham", score: 5 },
                { text: "Meminta tim berikutnya membaca sendiri berkas laporan di meja kerja Anda", score: 4 },
                { text: "Memberikan catatan serah terima seadanya di atas lembar kertas tanpa penjelasan lisan", score: 3 },
                { text: "Hanya menyampaikan hal-hal yang menyenangkan dan menyembunyikan masalah yang belum selesai", score: 2 },
                { text: "Pulang langsung saat jam kerja habis tanpa melakukan koordinasi serah terima", score: 1 }
            ],
            exp: "Kecermatan dalam operasional serah terima (handover) menjaga kontinuitas dan kualitas standar pelayanan publik.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Dua sub-unit di tempat kerja Anda saling melempar tanggung jawab terkait penanganan keluhan fasilitas yang rusak. Sebagai bagian dari jejaring kerja, tindakan Anda...",
            ans: "Menginisiasi pertemuan bersama kedua sub-unit untuk menyepakati pembagian batas batas kewenangan penanganan",
            opts: [
                { text: "Menginisiasi pertemuan bersama kedua sub-unit untuk menyepakati pembagian batas batas kewenangan penanganan", score: 5 },
                { text: "Melaporkan keburukan kedua sub-unit tersebut ke layanan aduan publik", score: 4 },
                { text: "Membiarkan konflik lempar tanggung jawab tersebut sampai pimpinan turun tangan", score: 3 },
                { text: "Memperbaiki fasilitas tersebut sendiri menggunakan dana pribadi tanpa koordinasi", score: 2 },
                { text: "Ikut menyalahkan salah satu sub-unit agar masalah cepat berjarak dari unit Anda", score: 1 }
            ],
            exp: "Inisiatif lintas unit memecahkan kebuntuan koordinasi (bottleneck) demi kepentingan efisiensi institusi.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Anda ditugaskan mendampingi tim studi banding dari instansi luar daerah. Sikap Anda dalam menyambut dan memfasilitasi mereka adalah...",
            ans: "Menyambut dengan ramah, membagikan informasi praktek baik instansi secara transparan, dan membangun jejaring komunikasi lanjutan",
            opts: [
                { text: "Menyambut dengan ramah, membagikan informasi praktek baik instansi secara transparan, dan membangun jejaring komunikasi lanjutan", score: 5 },
                { text: "Mendampingi tamu hanya pada saat jam acara seremoni pembukaan saja", score: 4 },
                { text: "Membiarkan tim tamu berkeliling sendiri tanpa pendampingan yang memadai", score: 3 },
                { text: "Menyembunyikan informasi penting instansi karena menganggap mereka sebagai pesaing", score: 2 },
                { text: "Melayani secara dingin karena merasa tugas mendampingi studi banding menyita waktu", score: 1 }
            ],
            exp: "Keterbukaan membagikan praktik baik (best practices) membangun reputasi positif dan memperluas kemitraan antar-instansi.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Dalam sebuah proyek kelompok, Anda ditunjuk menjadi anggota biasa meskipun Anda memiliki masa kerja yang lebih senior daripada ketua tim. Sikap Anda...",
            ans: "Menghormati kepemimpinan ketua tim yang ditunjuk, mendukung keputusannya, dan memberikan masukan secara santun jika diminta",
            opts: [
                { text: "Menghormati kepemimpinan ketua tim yang ditunjuk, mendukung keputusannya, dan memberikan masukan secara santun jika diminta", score: 5 },
                { text: "Menjalankan tugas bagian Anda sendiri tanpa perlu berkoordinasi dengan ketua tim", score: 4 },
                { text: "Mengarahkan anggota lain untuk hanya menuruti nasihat Anda ketimbang ketua tim", score: 3 },
                { text: "Bekerja secara pasif sebagai bentuk protes karena tidak terpilih menjadi ketua tim", score: 2 },
                { text: "Mencoba mendominasi setiap diskusi dan meremehkan instruksi dari ketua tim", score: 1 }
            ],
            exp: "Profesionalisme dalam hierarki tugas menunjukkan keluwesan beradaptasi dan penghormatan pada struktur organisasi.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Tim Anda harus menyusun laporan evaluasi kinerja akhir tahun dalam waktu dua hari. Rekan Anda mengajak Anda untuk memanipulasi data agar terlihat bagus. Sikap Anda...",
            ans: "Menolak dengan tegas ajakan manipulasi data dan mengimbau tim untuk menyajikan data secara jujur serta akuntabel",
            opts: [
                { text: "Menolak dengan tegas ajakan manipulasi data dan mengimbau tim untuk menyajikan data secara jujur serta akuntabel", score: 5 },
                { text: "Mengubah sebagian kecil data saja sebagai bentuk kompromi keinginan tim", score: 4 },
                { text: "Melaporkan rekan tersebut ke polisi tanpa menegurnya terlebih dahulu", score: 3 },
                { text: "Diam saja dan membiarkan rekan Anda mengubah data tersebut tanpa ikut campur", score: 2 },
                { text: "Menyetujui manipulasi data demi menjaga nama baik dan pencapaian nilai tim", score: 1 }
            ],
            exp: "Integritas kelompok harus menjaga kebenaran objektif; kerja sama tim tidak boleh mengorbankan norma dan hukum.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Instansi Anda menyelenggarakan acara bakti sosial yang melibatkan partisipasi masyarakat sekitar. Peran Anda dalam menggalang kebersamaan adalah...",
            ans: "Aktif membaur dengan warga, menyapa dengan ramah, dan melibatkan pemuda setempat dalam pengelolaan kepanitiaan",
            opts: [
                { text: "Aktif membaur dengan warga, menyapa dengan ramah, dan melibatkan pemuda setempat dalam pengelolaan kepanitiaan", score: 5 },
                { text: "Mengikuti acara bakti sosial dari awal hingga akhir tanpa banyak berkomunikasi", score: 4 },
                { text: "Memerintah warga sekitar untuk merapikan lokasi acara setelah selesai", score: 3 },
                { text: "Hanya mau berbicara dengan tokoh masyarakat yang berpangkat tinggi di area tersebut", score: 2 },
                { text: "Tetap duduk di area khusus pejabat/pegawai dan enggan berinteraksi langsung dengan warga", score: 1 }
            ],
            exp: "Keterlibatan inklusif dengan masyarakat lokal memperkuat akar jejaring sosial pemerintah di tengah publik.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Salah satu anggota tim Anda memiliki tipe kepribadian introvert dan jarang berbicara saat rapat. Upaya Anda untuk melibatkannya adalah...",
            ans: "Memberinya kesempatan berbicara secara khusus atau meminta masukannya melalui media tulisan yang membuatnya nyaman",
            opts: [
                { text: "Memberinya kesempatan berbicara secara khusus atau meminta masukannya melalui media tulisan yang membuatnya nyaman", score: 5 },
                { text: "Menyarankan ketua tim untuk tidak mengikutsertakannya dalam proyek berikutnya", score: 4 },
                { text: "Mengejek sifat pendiamnya di depan anggota tim yang lain", score: 3 },
                { text: "Memaksanya berbicara secara mendadak di depan forum rapat besar", score: 2 },
                { text: "Mengabaikannya karena menganggap dia tidak memiliki kontribusi gagasan", score: 1 }
            ],
            exp: "Memahami dan mengakomodasi keberagaman kepribadian anggota mengoptimalkan potensi seluruh elemen dalam tim.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Anda mendapatkan tawaran untuk bergabung dalam konsorsium riset antar-kementerian. Namun, tugas tersebut akan menambah jam kerja Anda. Sikap Anda...",
            ans: "Menerima tawaran tersebut setelah mengatur ulang manajemen waktu dan mendapat persetujuan izin dari atasan langsung",
            opts: [
                { text: "Menerima tawaran tersebut setelah mengatur ulang manajemen waktu dan mendapat persetujuan izin dari atasan langsung", score: 5 },
                { text: "Meminta rekan lain untuk menggantikan posisi Anda dalam konsorsium riset tersebut", score: 4 },
                { text: "Menerima tawaran tersebut tetapi mengabaikan tugas-tugas utama di instansi asal Anda", score: 3 },
                { text: "Menerima tawaran tersebut secara diam-diam tanpa memberitahukan atasan langsung Anda", score: 2 },
                { text: "Menolak langsung tawaran tersebut karena tidak ingin repot bekerja lebih keras", score: 1 }
            ],
            exp: "Pengembangan jejaring kerja strategis harus diimbangi dengan akuntabilitas tata kelola tugas utama dan izin kedinasan.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Dalam kelompok kerja, terjadi situasi di mana dua anggota tim saling melempar kesalahan atas keterlambatan dokumen proyek. Tindakan Anda sebagai rekan kerja...",
            ans: "Mengajak keduanya fokus pada perbaikan dokumen yang terlambat ketimbang memperpanjang perdebatan mencari kesalahan",
            opts: [
                { text: "Mengajak keduanya fokus pada perbaikan dokumen yang terlambat ketimbang memperpanjang perdebatan mencari kesalahan", score: 5 },
                { text: "Melaporkan pertengkaran mereka langsung kepada kepala instansi", score: 4 },
                { text: "Mengambil posisi netral tetapi enggan membantu menyelesaikan dokumen tersebut", score: 3 },
                { text: "Membiarkan mereka berdebat sampai salah satu pihak mengalah", score: 2 },
                { text: "Ikut memanaskan suasana dengan membenarkan salah satu pihak di media sosial", score: 1 }
            ],
            exp: "Fokus pada solusi (solution-oriented focus) meredakan tensi emosional dan mengembalikan efektivitas kerja kelompok.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Pimpinan meminta tim Anda membuat video profil instansi. Anda tidak memiliki keterampilan mengedit video, namun rekan Anda sangat mahir. Pembagian peran yang tepat...",
            ans: "Mendukung penyusunan skrip dan alur cerita video, sementara rekan Anda fokus pada proses penyuntingan teknis",
            opts: [
                { text: "Mendukung penyusunan skrip dan alur cerita video, sementara rekan Anda fokus pada proses penyuntingan teknis", score: 5 },
                { text: "Meminta pimpinan menyewa jasa agensi luar untuk membuatkan video profil", score: 4 },
                { text: "Mengabaikan tugas pembuatan video karena merasa tidak memiliki keahlian terkait", score: 3 },
                { text: "Paksakan diri mengedit video sendiri walaupun hasilnya berkualitas buruk", score: 2 },
                { text: "Menyerahkan seluruh pengerjaan video kepada rekan Anda yang mahir tersebut", score: 1 }
            ],
            exp: "Saling melengkapi peran berdasarkan diferensiasi keahlian (complementary roles) mengoptimalkan hasil karya tim.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Tim Anda menerima anggota baru yang merupakan seorang penyandang disabilitas fisik. Sikap tim dalam memfasilitasi lingkungan kerjanya adalah...",
            ans: "Memastikan aksesibilitas fisik ruang kerja kondusif dan memperlakukannya secara setara serta profesional",
            opts: [
                { text: "Memastikan aksesibilitas fisik ruang kerja kondusif dan memperlakukannya secara setara serta profesional", score: 5 },
                { text: "Meminta atasan memindahkannya ke unit kerja lain yang memiliki fasilitas khusus", score: 4 },
                { text: "Menunjukkan rasa simpati berlebihan yang membuatnya merasa tidak nyaman", score: 3 },
                { text: "Memberikannya tugas-tugas yang sangat ringan karena merasa kasihan padanya", score: 2 },
                { text: "Mengabaikan keberadaannya dan tidak mengikutsertakannya dalam proyek utama", score: 1 }
            ],
            exp: "Inklusivitas dan kesetaraan perlakuan menciptakan iklim kerja tim yang bermartabat dan menghargai hak asasi.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Dalam penyusunan rencana anggaran kegiatan tim, terjadi kenaikan harga barang yang menyebabkan anggaran tidak mencukupi. Langkah kerja sama tim...",
            ans: "Bersama-sama mendiskusikan efisiensi pos anggaran lain atau mencari alternatif penyedia barang yang lebih terjangkau",
            opts: [
                { text: "Bersama-sama mendiskusikan efisiensi pos anggaran lain atau mencari alternatif penyedia barang yang lebih terjangkau", score: 5 },
                { text: "Meminta anggota tim menggunakan uang pribadi untuk menutup kekurangan anggaran", score: 4 },
                { text: "Mengurangi volume kegiatan secara drastis tanpa memberitahukan kepada pimpinan", score: 3 },
                { text: "Membatalkan seluruh rencana kegiatan tanpa berupaya mencari alternatif solusi", score: 2 },
                { text: "Menyalahkan bendahara tim karena tidak mengantisipasi kenaikan harga barang", score: 1 }
            ],
            exp: "Pemecahan masalah finansial bersama secara kreatif menjaga ketercapaian sasaran program kerja instansi.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Saat bertugas di unit pelayanan publik, Anda mendapati instansi mitra sering lambat dalam mengirimkan data verifikasi berkas warga. Langkah Anda...",
            ans: "Membangun komunikasi persuasif dengan penanggung jawab instansi mitra untuk menyepakati standar waktu pelayanan (SLA) bersama",
            opts: [
                { text: "Membangun komunikasi persuasif dengan penanggung jawab instansi mitra untuk menyepakati standar waktu pelayanan (SLA) bersama", score: 5 },
                { text: "Melaporkan keterlambatan tersebut ke media massa lokal", score: 4 },
                { text: "Memutuskan hubungan kerja sama dengan instansi mitra secara sepihak", score: 3 },
                { text: "Mendiamkan keterlambatan tersebut dan membiarkan warga menunggu tanpa kepastian", score: 2 },
                { text: "Menyalahkan instansi mitra di depan warga yang sedang antre menunggu layanan", score: 1 }
            ],
            exp: "Penguatan koordinasi antar-lembaga melalui kesepakatan standar operasional (SLA) memperbaiki kualitas rantai jejaring pelayanan.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Di lingkungan kerja Anda, terdapat kebiasaan saling memberikan masukan (feedback) antar-rekan sekerja setiap akhir bulan. Sikap Anda saat menerima kritik...",
            ans: "Mendengarkan kritik dengan lapang dada, mengucapkan terima kasih, dan menjadikannya bahan evaluasi diri",
            opts: [
                { text: "Mendengarkan kritik dengan lapang dada, mengucapkan terima kasih, dan menjadikannya bahan evaluasi diri", score: 5 },
                { text: "Menerima masukan tetapi menyimpan rasa dendam kepada rekan tersebut", score: 4 },
                { text: "Bersikap acuh tak acuh dan mengabaikan semua masukan yang diberikan", score: 3 },
                { text: "Membela diri secara berlebihan dan menolak mengakui kekurangan yang disampaikan", score: 2 },
                { text: "Marah dan membalas memberikan kritik pedas kepada rekan yang memberi masukan", score: 1 }
            ],
            exp: "Kematangan menerima ulasan konstruktif (constructive feedback) mempercepat pertumbuhan kapasitas pribadi dan kesehatan dinamika kelompok.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Proyek yang sedang dikerjakan tim Anda tiba-tiba mengalami perubahan regulasi dari pusat yang mengubah skema pengerjaan. Sikap tim...",
            ans: "Segera menggelar konsolidasi tim untuk mempelajari aturan baru dan menyesuaikan strategi pengerjaan secara adaptif",
            opts: [
                { text: "Segera menggelar konsolidasi tim untuk mempelajari aturan baru dan menyesuaikan strategi pengerjaan secara adaptif", score: 5 },
                { text: "Menyerahkan penyesuaian regulasi tersebut kepada ketua tim seorang diri", score: 4 },
                { text: "Menunggu instruksi detail dari pimpinan tanpa berusaha mempelajari aturan baru tersebut", score: 3 },
                { text: "Tetap melanjutkan skema lama dan mengabaikan aturan regulasi yang baru", score: 2 },
                { text: "Menghentikan pengerjaan proyek dan mengeluhkan perubahan aturan pemerintah", score: 1 }
            ],
            exp: "Kelincahan beradaptasi (agility) secara kolektif memastikan kepatuhan tim terhadap pembaharuan regulasi pemerintah.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Anda melihat adanya potensi sinergi antara kegiatan ekstrakurikuler sekolah dengan program komunitas lingkungan di sekitar instansi. Tindakan Anda...",
            ans: "Mengusulkan konsep kemitraan program kepada pimpinan sekolah dan menghubungkannya dengan pengurus komunitas",
            opts: [
                { text: "Mengusulkan konsep kemitraan program kepada pimpinan sekolah dan menghubungkannya dengan pengurus komunitas", score: 5 },
                { text: "Membicarakan ide tersebut dengan rekan sekerja tanpa membuat usulan resmi", score: 4 },
                { text: "Melaksanakan kegiatan tersebut secara pribadi tanpa membawa nama instansi sekolah", score: 3 },
                { text: "Menyimpan ide tersebut sendiri karena merasa tidak akan didukung oleh pimpinan", score: 2 },
                { text: "Meminta komunitas lingkungan mengerjakan seluruh kegiatan sekolah tersebut", score: 1 }
            ],
            exp: "Inisiatif membangun kemitraan komunitas perlu disinergikan secara resmi agar memberikan dampak luas bagi institusi.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Salah satu anggota tim kerja Anda sering bersikap dominan dan memotong pembicaraan anggota lain saat diskusi. Upaya Anda menjaga iklim diskusi...",
            ans: "Mengusulkan aturan tata tertib rapat yang memberikan alokasi waktu bicara seimbang bagi setiap peserta",
            opts: [
                { text: "Mengusulkan aturan tata tertib rapat yang memberikan alokasi waktu bicara seimbang bagi setiap peserta", score: 5 },
                { text: "Menyarankan pimpinan untuk tidak mengundang anggota tersebut dalam rapat berikutnya", score: 4 },
                { text: "Menggalang kekuatan dengan anggota lain untuk menyudutkan anggota dominan tersebut", score: 3 },
                { text: "Pilih diam dan tidak ikut berpendapat selama anggota tersebut masih dominan", score: 2 },
                { text: "Memarahi dan mengusir anggota yang dominan tersebut keluar dari ruang rapat", score: 1 }
            ],
            exp: "Penataan norma diskusi secara struktural menjamin kesetaraan partisipasi tanpa menimbulkan persepsi penyerangan pribadi.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Ketika mendapat tugas kelompok, Anda merasa kurang cocok dengan salah satu anggota tim karena pernah berbeda pandangan politik. Sikap Anda...",
            ans: "Menyampingkan perbedaan personal/politik dan berfokus penuh pada profesionalisme pencapaian target tim",
            opts: [
                { text: "Menyampingkan perbedaan personal/politik dan berfokus penuh pada profesionalisme pencapaian target tim", score: 5 },
                { text: "Mengerjakan bagian tugas masing-masing tanpa mau berkoordinasi satu sama lain", score: 4 },
                { text: "Menunjukkan sikap tidak suka selama proses pengerjaan tugas berlangsung", score: 3 },
                { text: "Enggan berkomunikasi dengannya dan hanya menyapa anggota tim yang lainnya", score: 2 },
                { text: "Meminta pimpinan memindahkan Anda atau orang tersebut ke kelompok kerja lain", score: 1 }
            ],
            exp: "ASN harus mampu memisahkan urusan subjektif/politik pribadi dari kewajiban profesionalisme dan kerja sama tim.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Instansi tempat Anda bertugas akan menyelenggarakan kegiatan webinar nasional. Anda ditunjuk sebagai koordinator perlengkapan. Tindakan Anda...",
            ans: "Melakukan koordinasi intensif dengan tim acara dan IT untuk memastikan seluruh kebutuhan teknis dan cadangannya siap",
            opts: [
                { text: "Melakukan koordinasi intensif dengan tim acara dan IT untuk memastikan seluruh kebutuhan teknis dan cadangannya siap", score: 5 },
                { text: "Memastikan perlengkapan utama siap tanpa menyiapkan opsi perlengkapan cadangan", score: 4 },
                { text: "Menyerahkan seluruh urusan teknis kepada tim IT tanpa ikut memantau kesiapannya", score: 3 },
                { text: "Membeli perlengkapan baru yang mahal tanpa persetujuan anggaran dari ketua panitia", score: 2 },
                { text: "Menyiapkan perlengkapan pada hari-H beberapa menit sebelum acara dimulai", score: 1 }
            ],
            exp: "Manajemen koordinasi detail dan pengantisipasian risiko teknis menjamin kelancaran eksekusi kegiatan besar.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Tim Anda diminta oleh atasan untuk menyusun ide inovasi pelayanan publik dalam kurun waktu satu minggu. Cara Anda memacu kreativitas tim adalah...",
            ans: "Mengajak tim melakukan sesi riset lapangan, mempelajari studi komparatif instansi lain, dan mendiskusikan idenya bersama",
            opts: [
                { text: "Mengajak tim melakukan sesi riset lapangan, mempelajari studi komparatif instansi lain, dan mendiskusikan idenya bersama", score: 5 },
                { text: "Mengajukan ide sederhana yang sudah biasa dilakukan tahun-tahun sebelumnya", score: 4 },
                { text: "Meminta atasan memberikan petunjuk ide inovasi karena tim malas berpikir", score: 3 },
                { text: "Menyerahkan pencarian ide inovasi kepada satu orang anggota tim saja", score: 2 },
                { text: "Menyalin (copy-paste) sepenuhnya inovasi dari instansi lain tanpa penyesuaian", score: 1 }
            ],
            exp: "Kolaborasi riset dan amati-tiru-modifikasi (ATM) memperkaya gagasan inovasi pelayanan publik yang relevan.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Rekan kerja satu tim Anda mengalami musibah kebakaran rumah sehingga tidak fokus bekerja. Langkah kepedulian tim yang paling tepat...",
            ans: "Menggalang bantuan tanggap darurat internal tim serta membagi sementara beban tugasnya agar ia dapat fokus konsolidasi",
            opts: [
                { text: "Menggalang bantuan tanggap darurat internal tim serta membagi sementara beban tugasnya agar ia dapat fokus konsolidasi", score: 5 },
                { text: "Memberikan bantuan keuangan tetapi menolak mengambil alih tugas-tugas kerjanya", score: 4 },
                { text: "Melaporkan penurunan kinerjanya kepada bagian kepegawaian agar dipotong gajinya", score: 3 },
                { text: "Membiarkannya tanpa memberikan bantuan apapun karena menganggap itu masalah pribadi", score: 2 },
                { text: "Menegurnya karena tidak profesional dalam menyelesaikan tugas kantor", score: 1 }
            ],
            exp: "Keseimbangan empati kemanusiaan dan penyesuaian operasional sementara menjaga keutuhan serta ketahanan mental tim.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Jejaring Kerja / Kerja Sama Tim",
            q: "Setelah menyelesaikan sebuah proyek besar bersama tim lintas instansi, langkah penting yang sebaiknya dilakukan untuk menjaga jejaring adalah...",
            ans: "Mengirimkan ucapan terima kasih apresiatif dan tetap menjaga saluran komunikasi jejaring untuk potensi kerja sama mendatang",
            opts: [
                { text: "Mengirimkan ucapan terima kasih apresiatif dan tetap menjaga saluran komunikasi jejaring untuk potensi kerja sama mendatang", score: 5 },
                { text: "Menunggu pihak instansi mitra yang mendatangi Anda terlebih dahulu untuk menjaga silaturahmi", score: 4 },
                { text: "Menghubungi mereka hanya jika Anda membutuhkan bantuan pekerjaan di lain waktu", score: 3 },
                { text: "Mengkritik kekurangan instansi mitra setelah proyek tersebut berakhir", score: 2 },
                { text: "Langsung keluar dari grup jejaring percakapan dan memutuskan kontak setelah proyek selesai", score: 1 }
            ],
            exp: "Merawat relasi pasca-proyek (relationship maintenance) memastikan kesinambungan jejaring kerja sama jangka panjang.",
            maxScore: 5
        }
    ];

    soalJejaringKerjaTim.forEach((item) => {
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
                maxScore: 5
            });
        }
    });

    const soalSosbudAdaptasiTeknologi = [
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Instansi tempat Anda bekerja mulai mengimplementasikan sistem presensi dan sistem manajemen dokumen berbasis Aplikasi Digital baru. Beberapa pegawai senior merasa kesulitan mengoperasikannya. Sikap Anda adalah...",
            ans: "Antusias mempelajari sistem baru, mengikuti pelatihan, serta sukarela membantu membimbing pegawai lain yang mengalami kesulitan",
            opts: [
                { text: "Antusias mempelajari sistem baru, mengikuti pelatihan, serta sukarela membantu membimbing pegawai lain yang mengalami kesulitan", score: 5 },
                { text: "Mempelajari sistem seperlunya saja agar tidak tertinggal dari rekan sekerja", score: 4 },
                { text: "Pasrah dan meminta staf junior untuk mengoperasikan akun aplikasi milik Anda", score: 3 },
                { text: "Menggunakan aplikasi hanya jika ditegur oleh pimpinan", score: 2 },
                { text: "Menolak menggunakan aplikasi baru dan tetap menyerahkan berkas administrasi secara manual", score: 1 }
            ],
            exp: "Adaptasi teknologi mengukur kelincahan (agility) ASN dalam menerima inovasi sistem digital modern sekaligus menunjukkan kepedulian sosial untuk saling mendampingi di lingkungan kerja.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Dinas Pendidikan tempat Anda bertugas meluncurkan platform pembelajaran berbasis kecerdasan buatan (AI) untuk proses belajar mengajar. Tanggapan Anda terhadap kebijakan ini adalah...",
            ans: "Mempelajari fitur-fitur platform AI tersebut secara mendalam untuk diintegrasikan dalam penyusunan modul materi pengajaran",
            opts: [
                { text: "Mempelajari fitur-fitur platform AI tersebut secara mendalam untuk diintegrasikan dalam penyusunan modul materi pengajaran", score: 5 },
                { text: "Menunggu rekomendasi rekan kerja lain sebelum memutuskan mencoba platform tersebut", score: 4 },
                { text: "Menggunakan platform AI hanya pada saat ada kunjungan pengawasan dari tim asesor", score: 3 },
                { text: "Membiarkan platform tersebut dan tetap menggunakan metode mengajar ceramah konvensional", score: 2 },
                { text: "Menolak penggunaan AI karena menganggapnya akan menggantikan peran profesional pendidik sepenuhnya", score: 1 }
            ],
            exp: "ASN yang progresif harus tanggap memanfaatkan teknologi canggih seperti kecerdasan buatan untuk meningkatkan efektivitas serta mutu layanan pendidikan publik.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Anda ditempatkan pada instansi sekolah yang berada di pemukiman suku minoritas dengan norma adat lokal yang sangat kuat. Langkah pertama Anda dalam berinteraksi adalah...",
            ans: "Mempelajari dan menghormati norma adat lokal serta menyesuaikan cara berkomunikasi tanpa menghilangkan identitas profesional ASN",
            opts: [
                { text: "Mempelajari dan menghormati norma adat lokal serta menyesuaikan cara berkomunikasi tanpa menghilangkan identitas profesional ASN", score: 5 },
                { text: "Meminta atasan untuk segera merelokasi Anda ke daerah asal Anda", score: 4 },
                { text: "Acuh tak acuh terhadap tradisi lokal selama tidak mengganggu jadwal mengajar", score: 3 },
                { text: "Membatasi diri untuk berinteraksi hanya di dalam lingkungan gedung instansi saja", score: 2 },
                { text: "Menuntut masyarakat lokal untuk mengikuti tata cara dan budaya asal Anda", score: 1 }
            ],
            exp: "Kompetensi sosial budaya mengharuskan ASN fleksibel dan peka terhadap keanekaragaman tradisi lokal guna membangun hubungan kerja harmonis dengan masyarakat.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Rapat kerja instansi yang biasanya dilaksanakan secara tatap muka tiba-tiba diubah menjadi rapat virtual menggunakan platform video conference karena situasi darurat. Respon Anda adalah...",
            ans: "Segera menyiapkan perangkat keras, koneksi internet, serta mengunduh platform terkait agar dapat bergabung tepat waktu",
            opts: [
                { text: "Segera menyiapkan perangkat keras, koneksi internet, serta mengunduh platform terkait agar dapat bergabung tepat waktu", score: 5 },
                { text: "Bergabung dalam rapat virtual tetapi mematikan kamera dan suara tanpa alasan jelas", score: 4 },
                { text: "Mengikuti rapat virtual sambil melakukan aktivitas pribadi lainnya di rumah", score: 3 },
                { text: "Izin tidak mengikuti rapat dengan alasan tidak memiliki paket data internet", score: 2 },
                { text: "Protes kepada panitia karena perubahan platform rapat dilakukan secara mendadak", score: 1 }
            ],
            exp: "ASN modern harus siap menghadapi fleksibilitas pola kerja digital (work from anywhere) dan mengantisipasi perubahan medium kerja secara sigap.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Di tempat kerja Anda terdapat siswa dan staf dari berbagai latar belakang keyakinan agama yang berbeda. Saat hari besar keagamaan salah satu kelompok, sikap Anda adalah...",
            ans: "Mengucapkan selamat dan ikut menjaga ketertiban serta rasa aman selama perayaan berlangsung",
            opts: [
                { text: "Mengucapkan selamat dan ikut menjaga ketertiban serta rasa aman selama perayaan berlangsung", score: 5 },
                { text: "Menghindari kontak interaksi dengan pegawai yang merayakan hari besar tersebut", score: 4 },
                { text: "Bersikap biasa saja dan pura-pura tidak tahu adanya acara perayaan keagamaan tersebut", score: 3 },
                { text: "Memilih untuk meliburkan diri tanpa izin resmi pada hari perayaan tersebut", score: 2 },
                { text: "Menunjukkan sikap sinis dan mempertanyakan kebiasaan perayaan keagamaan tersebut", score: 1 }
            ],
            exp: "Penghormatan terhadap kebebasan beragama merupakan pilar harmoni sosial budaya yang wajib dijaga oleh setiap ASN sebagai perekat bangsa.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Instansi Anda beralih menggunakan e-office untuk pengarsipan surat-menyurat. Rekan kerja seruangan Anda sering meminta bantuan Anda untuk mengetikkan draf suratnya. Sikap Anda...",
            ans: "Mengajarinya langkah-langkah penggunaan e-office hingga mandiri, sambil tetap membantu apabila ada kendala teknis",
            opts: [
                { text: "Mengajarinya langkah-langkah penggunaan e-office hingga mandiri, sambil tetap membantu apabila ada kendala teknis", score: 5 },
                { text: "Melaporkan ketidakmampuan rekan tersebut kepada atasan agar dia ditegur", score: 4 },
                { text: "Mengerjakan seluruh tugas surat rekannya secara terus-menerus tanpa mengajarinya", score: 3 },
                { text: "Menolak membantunya sama sekali karena merasa itu bukan bagian dari deskripsi tugas Anda", score: 2 },
                { text: "Menyarankan rekan tersebut kembali menggunakan mesin ketik konvensional saja", score: 1 }
            ],
            exp: "Edukasi berkelanjutan sesama rekan kerja mempercepat proses migrasi digital instansi serta membangun iklim saling mendukung dalam tim.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Saat bertugas dalam program edukasi masyarakat, Anda mendapati sebagian besar warga di wilayah rintisan belum mahir mengoperasikan Smartphone. Pendekatan Anda adalah...",
            ans: "Menyusun metode sosialisasi yang sederhana, komunikatif, dan memadukan alat peraga visual yang mudah dipahami warga",
            opts: [
                { text: "Menyusun metode sosialisasi yang sederhana, komunikatif, dan memadukan alat peraga visual yang mudah dipahami warga", score: 5 },
                { text: "Melakukan sosialisasi secara terburu-buru asal kewajiban program terpenuhi", score: 4 },
                { text: "Menyerahkan seluruh pelaksanaan sosialisasi kepada aparat desa setempat", score: 3 },
                { text: "Tetap menyampaikan materi menggunakan istilah-istilah teknis komputer yang rumit", score: 2 },
                { text: "Membatalkan program sosialisasi digital karena menganggap warga tidak responsif", score: 1 }
            ],
            exp: "Pengemasan materi sosialisasi teknologi harus disesuaikan dengan literasi digital sasaran masyarakat agar pesan dapat tersampaikan secara efektif.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Terjadi pembaruan fitur pada database kepegawaian nasional yang menyebabkan beberapa data entri Anda mengalami eror. Langkah yang Anda ambil...",
            ans: "Mempelajari manual petunjuk pembaruan, memeriksa log eror, serta menghubungi helpdesk teknis jika diperlukan solusi",
            opts: [
                { text: "Mempelajari manual petunjuk pembaruan, memeriksa log eror, serta menghubungi helpdesk teknis jika diperlukan solusi", score: 5 },
                { text: "Menunggu hingga ada pemberitahuan perbaikan resmi tanpa melakukan tindakan apa-apa", score: 4 },
                { text: "Meminta bantuan rekan kerja tanpa mencoba membaca manual petunjuk terlebih dahulu", score: 3 },
                { text: "Mengabaikan pesannya eror dan membiarkan data kepegawaian Anda tidak lengkap", score: 2 },
                { text: "Menyalahkan tim pengembang aplikasi dan menghentikan pengisian data kepegawaian", score: 1 }
            ],
            exp: "Kemampuan problem solving pada masalah teknis digital merupakan manifestasi kemandirian dan daya adaptasi ASN di era transformasi informasi.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Anda dipindahkan ke unit kerja baru yang memiliki kultur kerja berbasis kolaborasi digital yang sangat cepat dan transparan melalui aplikasi manajemen proyek. Sikap Anda...",
            ans: "Menyesuaikan diri dengan irama kerja cepat, aktif memperbarui status tugas di aplikasi, dan terbuka terhadap masukan tim",
            opts: [
                { text: "Menyesuaikan diri dengan irama kerja cepat, aktif memperbarui status tugas di aplikasi, dan terbuka terhadap masukan tim", score: 5 },
                { text: "Memerlukan waktu berbulan-bulan untuk membiasakan diri menggunakan aplikasi proyek tersebut", score: 4 },
                { text: "Mengikuti pola kerja baru tetapi pasif dalam memberikan pembaruan status tugas di aplikasi", score: 3 },
                { text: "Mengeluhkan ritme kerja yang terlalu cepat di lingkungan baru kepada rekan di instansi lama", score: 2 },
                { text: "Meminta izin agar tugas Anda dilaporkan secara manual lewat kertas setiap akhir pekan", score: 1 }
            ],
            exp: "Kelincahan beradaptasi dengan budaya kerja instansi modern menunjukkan kesiapan mental ASN dalam mewujudkan tata kelola berkinerja tinggi.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Sekolah tempat Anda mengajar mengadakan pameran budaya yang menampilkan tarian dan makanan tradisional dari berbagai provinsi. Peran aktif Anda adalah...",
            ans: "Berpartisipasi aktif mendukung acara dan memperkenalkan kebudayaan daerah lain kepada siswa untuk memupuk kebhinekaan",
            opts: [
                { text: "Berpartisipasi aktif mendukung acara dan memperkenalkan kebudayaan daerah lain kepada siswa untuk memupuk kebhinekaan", score: 5 },
                { text: "Membantu persiapan acara seadanya hanya saat diminta oleh panitia pelaksana", score: 4 },
                { text: "Hadir sebagai penonton pasif tanpa ikut serta dalam kepanitiaan atau pendampingan siswa", score: 3 },
                { text: "Menyarankan agar acara pameran budaya diganti dengan kegiatan kompetisi mata pelajaran saja", score: 2 },
                { text: "Hanya mau berpartisipasi jika kebudayaan dari daerah asal Anda sendiri yang ditampilkan", score: 1 }
            ],
            exp: "Kegiatan inklusi budaya merupakan sarana internalisasi nilai Bhinneka Tunggal Ika yang perlu disokong secara proaktif oleh pendidik/tendik.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Pimpinan instansi meminta seluruh staf menyusun laporan kinerja harian melalui aplikasi mobile baru yang terkoneksi GPS lokasi. Sikap Anda...",
            ans: "Mematuhi instruksi dengan disiplin mengunduh aplikasi dan rutin mengisinya sesuai jadwal jam kerja",
            opts: [
                { text: "Mematuhi instruksi dengan disiplin mengunduh aplikasi dan rutin mengisinya sesuai jadwal jam kerja", score: 5 },
                { text: "Mengisi aplikasi laporan hanya pada saat sedang berada di kantor saja", score: 4 },
                { text: "Mengunduh aplikasi tetapi sering lupa mengisi laporan kinerja harian", score: 3 },
                { text: "Mengisi laporan kinerja di akhir bulan secara rapelan", score: 2 },
                { text: "Menolak mengunduh aplikasi karena menganggap koneksi GPS melanggar privasi pribadi", score: 1 }
            ],
            exp: "Kepatuhan terhadap pemanfaatan teknologi pengawasan kinerja digital mencerminkan disiplin serta akuntabilitas kerja seorang pegawai negeri.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Anda menemukan banyaknya informasi hoaks berunsur SARA yang beredar di grup komunitas warga tempat Anda tinggal. Sebagai ASN, sikap Anda adalah...",
            ans: "Menyampaikan klarifikasi berdasar data fakta resmi secara sopan dan mengajak warga memverifikasi berita sebelum membagikannya",
            opts: [
                { text: "Menyampaikan klarifikasi berdasar data fakta resmi secara sopan dan mengajak warga memverifikasi berita sebelum membagikannya", score: 5 },
                { text: "Memarahi anggota grup yang menyebarkan hoaks dengan kata-kata kasar", score: 4 },
                { text: "Mendiamkan berita hoaks tersebut agar tidak menimbulkan keributan di dalam grup", score: 3 },
                { text: "Keluar dari grup komunitas warga tanpa memberikan penjelasan apapun", score: 2 },
                { text: "Ikut menyebarkan berita tersebut karena merasa ingin memperingatkan warga lain", score: 1 }
            ],
            exp: "ASN bertindak sebagai agen literasi digital dan penjaga kondusivitas suasana sosial dari bahaya penyebaran provokasi misinformasi/hoaks.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Instansi Anda menyelenggarakan pelatihan literasi digital dasar untuk masyarakat umum. Anda ditunjuk menjadi instruktur pendamping. Langkah Anda...",
            ans: "Menyusun panduan pengajaran yang praktis, sabar membimbing peserta, dan merespons pertanyaan peserta dengan ramah",
            opts: [
                { text: "Menyusun panduan pengajaran yang praktis, sabar membimbing peserta, dan merespons pertanyaan peserta dengan ramah", score: 5 },
                { text: "Mengajar sesuai modul tanpa memedulikan apakah peserta sudah paham atau belum", score: 4 },
                { text: "Menyerahkan bimbingan praktek peserta sepenuhnya kepada rekan instruktur lain", score: 3 },
                { text: "Menyampaikan materi pelatihan secara cepat agar durasi kelas segera selesai", score: 2 },
                { text: "Mengeluh karena tugas menjadi instruktur mengganggu jam istirahat Anda", score: 1 }
            ],
            exp: "Orientasi pelayanan publik yang dipadukan dengan penguatan teknologi mewujudkan dedikasi ASN sebagai pengabdi masyarakat yang inklusif.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Sekolah Anda akan menerapkan pembayaran iuran sekolah secara cashless menggunakan QRIS dan dompet digital. Sebagian wali murid merasa kebingungan. Tindakan Anda...",
            ans: "Menyediakan meja layanan konsultasi panduan pembayaran digital untuk mendampingi wali murid secara sabar",
            opts: [
                { text: "Menyediakan meja layanan konsultasi panduan pembayaran digital untuk mendampingi wali murid secara sabar", score: 5 },
                { text: "Menyarankan wali murid meminta bantuan transaksi kepada tetangga mereka", score: 4 },
                { text: "Menutup ruang komunikasi dan mewajibkan transaksi digital tanpa memberi bantuan petunjuk", score: 3 },
                { text: "Menyarankan wali murid membawa uang tunai saja dan mengabaikan sistem transaksi cashless", score: 2 },
                { text: "Meminta wali murid yang bingung untuk belajar sendiri melalui media pencarian internet", score: 1 }
            ],
            exp: "Sosialisasi inovasi digital memerlukan pendekatan empati dan pendampingan humanis agar transisi teknologi dapat berjalan mulus tanpa hambatan sosial.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Dalam sesi diskusi antarsuku di instansi, timbul perbedaan pandangan tentang cara penyelesaian masalah komunitas setempat. Sikap Anda dalam diskusi tersebut...",
            ans: "Mendengarkan semua pandangan dengan terbuka, menghargai perspektif lokal, dan memfasilitasi titik temu jalan keluar",
            opts: [
                { text: "Mendengarkan semua pandangan dengan terbuka, menghargai perspektif lokal, dan memfasilitasi titik temu jalan keluar", score: 5 },
                { text: "Meninggalkan ruang diskusi saat terjadi perbedaan pendapat yang tajam", score: 4 },
                { text: "Memilih memihak pada argumen kelompok yang mendominasi jumlah peserta", score: 3 },
                { text: "Acuh tak acuh dan membiarkan perdebatan berlangsung tanpa arah penyelesaian", score: 2 },
                { text: "Memaksa semua peserta diskusi untuk menerima sudut pandang dari kelompok suku Anda saja", score: 1 }
            ],
            exp: "Kepemimpinan inklusif dan penghargaan terhadap kearifan lokal menjadi kunci dalam merajut konsensus sosial di lingkungan kerja majemuk.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Pimpinan meminta Anda membuat paparan presentasi laporan analisis kerja menggunakan perangkat lunak visual modern yang belum pernah Anda pakai. Sikap Anda...",
            ans: "Mempelajari fitur perangkat lunak visual tersebut melalui tutorial daring dan berusaha menampilkan paparan analisis terbaik",
            opts: [
                { text: "Mempelajari fitur perangkat lunak visual tersebut melalui tutorial daring dan berusaha menampilkan paparan analisis terbaik", score: 5 },
                { text: "Membuat presentasi seadanya tanpa memanfaatkan keunggulan visual fitur aplikasi baru", score: 4 },
                { text: "Menggunakan aplikasi lama yang biasa dipakai walaupun tampilannya sudah usang", score: 3 },
                { text: "Meminta rekan kerja lain membuatkan presentasi tersebut untuk Anda", score: 2 },
                { text: "Menolak tugas tersebut dan meminta membuat presentasi dengan papan tulis biasa", score: 1 }
            ],
            exp: "Inisiatif belajar mandiri (self-directed learning) dalam penguasaan perangkat lunak baru merupakan keunggulan kompetensi adaptif pegawai.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Seorang warga lansia kesulitan melakukan pendaftaran layanan publik online di aplikasi instansi karena tidak memiliki gawai pintar. Tindakan Anda adalah...",
            ans: "Membantu mengisikan form pendaftaran online lansia tersebut menggunakan komputer perbantuan di loket pelayanan",
            opts: [
                { text: "Membantu mengisikan form pendaftaran online lansia tersebut menggunakan komputer perbantuan di loket pelayanan", score: 5 },
                { text: "Meminta warga lansia tersebut menunggu hingga ada petugas lain yang senggang", score: 4 },
                { text: "Menyerahkan penanganan warga lansia tersebut kepada satpam kantor", score: 3 },
                { text: "Menyarankan warga lansia tersebut menyewa jasa orang lain untuk mendaftarkan", score: 2 },
                { text: "Menolak melayani dan menyuruh warga lansia tersebut pulang mengambil gawai pintar", score: 1 }
            ],
            exp: "Inovasi digital pelayanan publik tidak boleh menghilangkan prinsip kesetaraan aksesibilitas bagi kelompok rentan seperti lansia.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Anda melihat tren penggunaan media sosial short video di kalangan peserta didik semakin meningkat. Respons Anda sebagai tenaga pendidik/tendik...",
            ans: "Memanfaatkan media sosial pendek tersebut sebagai sarana kreatif untuk menyampaikan pesan edukatif dan konten pembelajaran",
            opts: [
                { text: "Memanfaatkan media sosial pendek tersebut sebagai sarana kreatif untuk menyampaikan pesan edukatif dan konten pembelajaran", score: 5 },
                { text: "Menegur siswa yang kedapatan membuat konten media sosial di waktu luang mereka", score: 4 },
                { text: "Menggunakan media sosial hanya untuk hiburan pribadi tanpa mengaitkannya dengan tugas edukasi", score: 3 },
                { text: "Mengabaikan tren tersebut karena merasa media sosial tidak relevan dengan dunia pendidikan", score: 2 },
                { text: "Melarang keras seluruh siswa menggunakan media sosial di dalam maupun di luar sekolah", score: 1 }
            ],
            exp: "Kreativitas mengintegrasikan media populer ke dalam media edukasi mencerminkan kemampuan adaptasi konteks zaman (relevansi generasi Z/Alpha).",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Instansi Anda menerima pegawai magang dari luar pulau dengan kebiasaan bertutur kata yang lugas dan bertekanan tinggi. Sikap Anda dalam berkomunikasi...",
            ans: "Memahami perbedaan gaya komunikasi antarbudaya dan tetap merespons dengan sopan, santun, serta inklusif",
            opts: [
                { text: "Memahami perbedaan gaya komunikasi antarbudaya dan tetap merespons dengan sopan, santun, serta inklusif", score: 5 },
                { text: "Meminta pegawai magang tersebut mengubah gaya bicaranya seketika itu juga", score: 4 },
                { text: "Membicarakan gaya komunikasi pegawai magang tersebut di belakangnya", score: 3 },
                { text: "Menjauhi dan enggan berbicara dengan pegawai magang tersebut", score: 2 },
                { text: "Menegur pegawai magang tersebut dengan nada marah karena menganggapnya tidak beretika", score: 1 }
            ],
            exp: "Kesadaran antarbudaya (cross-cultural awareness) menghindarkan ASN dari prasangka buruk dan memuluskan integrasi keragaman sosial.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Aplikasi penyimpanan data berbasis awan (cloud storage) instansi mengalami kendala akses (down) saat batas waktu pengumpulan tugas. Respon Anda...",
            ans: "Tetap tenang, mencari alternatif media pengiriman sementara yang aman, dan menginfokan situasi tersebut kepada pimpinan",
            opts: [
                { text: "Tetap tenang, mencari alternatif media pengiriman sementara yang aman, dan menginfokan situasi tersebut kepada pimpinan", score: 5 },
                { text: "Pasrah dan menunggu instruksi susulan tanpa melakukan tindakan kontingensi", score: 4 },
                { text: "Mengirimkan tugas melalui media tidak aman yang rentan kebocoran data", score: 3 },
                { text: "Meninggalkan tugas dan tidak berusaha mengirimkannya sampai sistem kembali normal", score: 2 },
                { text: "Panik dan menyalahkan tim IT atas kegagalan sistem penyimpanan data", score: 1 }
            ],
            exp: "Kematangan emosional dan fleksibilitas tindak kontingensi saat terjadi gangguan teknologi menandakan profesionalisme kerja ASN.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Pemerintah daerah menggalakkan program gerakan efisiensi kertas (paperless office) di lingkungan sekolah. Langkah konkret yang Anda lakukan...",
            ans: "Mendorong penggunaan dokumen digital, formulir online, dan email resmi untuk tata kelola administrasi sehari-hari",
            opts: [
                { text: "Mendorong penggunaan dokumen digital, formulir online, dan email resmi untuk tata kelola administrasi sehari-hari", score: 5 },
                { text: "Mengurangi penggunaan kertas hanya pada tugas-tugas yang berukuran kecil", score: 4 },
                { text: "Menerapkan sistem paperless hanya jika diperiksa oleh tim penilai kinerja", score: 3 },
                { text: "Mencetak seluruh berkas digital ke dalam bentuk kertas untuk arsip cadangan pribadi", score: 2 },
                { text: "Menolak program paperless karena merasa lebih nyaman memeriksa berkas di atas kertas fisik", score: 1 }
            ],
            exp: "Dukungan terhadap efisiensi digital berwawasan lingkungan (green governance) merupakan bentuk perwujudan kesadaran ekologi dan adaptasi teknologi.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Saat bertugas di lapangan, Anda menyaksikan pertunjukan seni tradisional lokal yang kurang begitu familiar bagi Anda. Sikap yang Anda tunjukkan...",
            ans: "Menyaksikan dengan khidmat, menghargai ekspresi seni lokal, dan mempelajari nilai budaya yang terkandung di dalamnya",
            opts: [
                { text: "Menyaksikan dengan khidmat, menghargai ekspresi seni lokal, dan mempelajari nilai budaya yang terkandung di dalamnya", score: 5 },
                { text: "Menonton pertunjukan sekadar untuk menggugurkan kewajiban hadir di lokasi", score: 4 },
                { text: "Acuh tak acuh dan sibuk bermain gawai selama pertunjukan berlangsung", score: 3 },
                { text: "Langsung pergi meninggalkan lokasi pertunjukan karena merasa bosan", score: 2 },
                { text: "Ejekan atau mengkritik pertunjukan seni tradisional tersebut di depan umum", score: 1 }
            ],
            exp: "Apresiasi terhadap karya seni dan budaya lokal mengokohkan peran ASN sebagai pengayom serta pelestari keberagaman warisan nusantara.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Sistem informasi manajemen sekolah yang baru mewajibkan verifikasi ganda (two-factor authentication) yang membutuhkan beberapa langkah keamanan ekstra. Sikap Anda...",
            ans: "Mengikuti aturan keamanan data dengan baik demi menjaga kerahasiaan dan keamanan informasi instansi",
            opts: [
                { text: "Mengikuti aturan keamanan data dengan baik demi menjaga kerahasiaan dan keamanan informasi instansi", score: 5 },
                { text: "Menunda-nunda mengaktifkan fitur autentikasi ganda pada akun Anda", score: 4 },
                { text: "Membagikan kode autentikasi kepada orang lain agar bantu membukakan akun", score: 3 },
                { text: "Mencatat kode verifikasi di tempat umum yang mudah dilihat orang lain", score: 2 },
                { text: "Protes dan meminta fitur keamanan ganda tersebut dimatikan karena merepotkan", score: 1 }
            ],
            exp: "Kesadaran akan keamanan siber (cyber security awareness) adalah elemen krusial dalam adaptasi teknologi digital bagi aparatur negara.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Seorang siswa di kelas Anda menunjukkan minat tinggi pada bidang coding dan pemrograman komputer, namun kurikulum reguler belum memfasilitasinya. Langkah Anda...",
            ans: "Memberikan arahan rujukan sumber belajar mandiri terbuka dan menyalurkan potensinya pada ekstrakurikuler/kompetensi terkait",
            opts: [
                { text: "Memberikan arahan rujukan sumber belajar mandiri terbuka dan menyalurkan potensinya pada ekstrakurikuler/kompetensi terkait", score: 5 },
                { text: "Memuji bakat siswa tersebut tanpa memberikan fasilitasi pengembangan lebih lanjut", score: 4 },
                { text: "Meminta siswa tersebut belajar sendiri tanpa memberikan petunjuk rujukan", score: 3 },
                { text: "Mengabaikan minat siswa tersebut dan memintanya fokus pada materi hafalan saja", score: 2 },
                { text: "Melarang siswa mempelajari coding karena tidak tercantum dalam buku teks pelajaran wajib", score: 1 }
            ],
            exp: "Pendidik yang adaptif harus mampu memetakan serta memfasilitasi talenta digital peserta didik sesuai dengan arah perkembangan zaman.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Dalam sebuah kelompok kerja instansi, terdapat perbedaan pendapat tajam antara generasi senior dan generasi muda terkait cara penyelesaian laporan. Peran Anda...",
            ans: "Menjadi jembatan komunikasi yang mengintegrasikan pengalaman senior dengan inovasi teknologi generasi muda",
            opts: [
                { text: "Menjadi jembatan komunikasi yang mengintegrasikan pengalaman senior megarahkan inovasi teknologi generasi muda", score: 5 },
                { text: "Meminta atasan membubarkan kelompok kerja dan membaginya berdasarkan usia", score: 4 },
                { text: "Mendukung pandangan senior semata-mata karena senioritas tanpa melihat efisiensi", score: 3 },
                { text: "Memilih diam dan membiarkan konflik antargenerasi memicu kemacetan kerja", score: 2 },
                { text: "Memihak sepenuhnya pada generasi muda dan menyudutkan pendapat pegawai senior", score: 1 }
            ],
            exp: "Pengelolaan kolaborasi lintas generasi (intergenerational synergy) memperkuat keharmonisan sosial budaya dan mempercepat adopsi teknologi di tempat kerja.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Koneksi jaringan internet di wilayah tempat instansi Anda bertugas mengalami gangguan total selama beberapa hari. Tindakan Anda untuk menjaga kelancaran tugas...",
            ans: "Mengalihkan sementara moda kerja ke metode offline yang telah disiapkan sebelumnya agar pelayanan tidak terhenti",
            opts: [
                { text: "Mengalihkan sementara moda kerja ke metode offline yang telah disiapkan sebelumnya agar pelayanan tidak terhenti", score: 5 },
                { text: "Membatasi jumlah warga yang dilayani hanya separuh dari kapasitas normal", score: 4 },
                { text: "Menunggu di kantor tanpa melakukan usaha alternatif pemecahan masalah", score: 3 },
                { text: "Menyalahkan pihak penyedia jasa internet dan tidak melakukan pekerjaan apapun", score: 2 },
                { text: "Meliburkan pelayanan publik sampai koneksi internet kembali menyala", score: 1 }
            ],
            exp: "Kesiapsiagaan rencana cadangan (contingency plan) menjamin kontinuitas pelayanan publik dalam kondisi kendala infrastruktur teknologi.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Instansi Anda mengadakan program pertukaran budaya antar-daerah bagi para pegawai/tendik. Sikap Anda terhadap peluang program tersebut adalah...",
            ans: "Mendaftarkan diri secara antusias untuk memperluas wawasan kebangsaan dan memperkaya pengalaman sosial budaya",
            opts: [
                { text: "Mendaftarkan diri secara antusias untuk memperluas wawasan kebangsaan dan memperkaya pengalaman sosial budaya", score: 5 },
                { text: "Mendaftar hanya jika ada teman dekat yang ikut menemani", score: 4 },
                { text: "Mendorong orang lain untuk ikut agar Anda tidak perlu mendaftar", score: 3 },
                { text: "Ikut serta hanya jika dijanjikan insentif keuangan tambahan yang besar", score: 2 },
                { text: "Menolak ikut karena enggan keluar dari zona nyaman daerah asal", score: 1 }
            ],
            exp: "Keterbukaan terhadap pengalaman baru di berbagai pelosok nusantara memupuk jiwa kebangsaan dan ketahanan sosial budaya ASN.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Pimpinan instansi menginstruksikan penggunaan sarana media sosial resmi untuk mempublikasikan kegiatan pelayanan publik secara berkala. Tindakan Anda...",
            ans: "Mendukung pembuatan konten publikasi yang informatif, menarik, transparan, dan sesuai etika komunikasi publik",
            opts: [
                { text: "Mendukung pembuatan konten publikasi yang informatif, menarik, transparan, dan sesuai etika komunikasi publik", score: 5 },
                { text: "Mengunggah kegiatan publikasi hanya saat diingatkan oleh pimpinan", score: 4 },
                { text: "Menyerahkan seluruh tugas pengelolaan media sosial kepada tenaga honorer", score: 3 },
                { text: "Membuat konten asal jadi tanpa memperhatikan kualitas visual dan kebenaran data", score: 2 },
                { text: "Menolak tugas tersebut karena menganggap media sosial tidak pantas untuk instansi pemerintah", score: 1 }
            ],
            exp: "Pemanfaatan media sosial instansi secara bijak dan profesional meningkatkan transparansi serta reputasi publik pemerintah di mata masyarakat.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Saat menghadiri acara musyawarah warga desa, Anda mendapati tata cara pengambilan keputusan dilakukan dengan tradisi lokal yang unik. Sikap Anda...",
            ans: "Mengikuti proses tradisi lokal tersebut dengan penuh rasa hormat serta mendukung keputusan mufakat yang dihasilkan",
            opts: [
                { text: "Mengikuti proses tradisi lokal tersebut dengan penuh rasa hormat serta mendukung keputusan mufakat yang dihasilkan", score: 5 },
                { text: "Mengikuti musyawarah namun membicarakan keunikan tradisi tersebut secara negatif di luar", score: 4 },
                { text: "Menjadi pengamat pasif tanpa bersedia memberikan pandangan positif", score: 3 },
                { text: "Meninggalkan ruangan musyawarah sebelum proses pengambilan keputusan selesai", score: 2 },
                { text: "Interupsi dan mengkritik tradisi tersebut karena dianggap tidak sesuai dengan kaidah modern", score: 1 }
            ],
            exp: "Menghargai tradisi kearifan lokal dalam pengambilan mufakat menunjukkan sikap kebhinekaan dan kerendahan hati seorang aparatur sipil.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Aplikasi e-learning di sekolah Anda dilengkapi fitur forum diskusi interaktif. Namun, beberapa siswa tampak canggung berpendapat di dalamnya. Langkah Anda...",
            ans: "Memberikan pemantik diskusi yang menarik, menciptakan iklim berpendapat yang aman, serta mengapresiasi setiap partisipasi siswa",
            opts: [
                { text: "Memberikan pemantik diskusi yang menarik, menciptakan iklim berpendapat yang aman, serta mengapresiasi setiap partisipasi siswa", score: 5 },
                { text: "Hanya merespons tanggapan siswa-siswa yang aktif saja di dalam forum", score: 4 },
                { text: "Membiarkan forum diskusi sepi tanpa memberikan stimulus pemantik pembicaraan", score: 3 },
                { text: "Menutup fitur forum diskusi dan menggantinya dengan tugas ujian tertulis", score: 2 },
                { text: "Memberikan sanksi nilai buruk bagi siswa yang canggung berpendapat di forum digital", score: 1 }
            ],
            exp: "Fasilitasi interaktif dalam ruang digital memerlukan dorongan psikologis positif agar partisipasi aktif seluruh peserta didik dapat terbangun.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Anda menemukan adanya perangkat keras komputer tua di sekolah yang sudah tidak terpakai namun masih berfungsi baik. Langkah inovatif Anda...",
            ans: "Mengusulkan optimalisasi perangkat tersebut menjadi stasion pembelajaran mandiri atau perpustakaan digital sederhana",
            opts: [
                { text: "Mengusulkan optimalisasi perangkat tersebut menjadi stasion pembelajaran mandiri atau perpustakaan digital sederhana", score: 5 },
                { text: "Mengusulkan pembuangan perangkat tersebut ke penampungan sampah elektronik", score: 4 },
                { text: "Menjual perangkat komputer tua tersebut tanpa izin resmi pengelola barang", score: 3 },
                { text: "Bawa pulang perangkat komputer tersebut untuk kepentingan penggunaan pribadi", score: 2 },
                { text: "Membiarkan perangkat komputer tua tersebut menumpuk dan berdebu di gudang", score: 1 }
            ],
            exp: "Daya cipta dalam memanfaatkan aset teknologi tepat guna memperlihatkan efisiensi sumber daya dan kepedulian terhadap kemajuan sarana instansi.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Rekan kerja Anda secara tidak sengaja membagikan data internal yang bersifat rahasia ke grup percakapan umum. Langkah tanggap Anda...",
            ans: "Segera mengingatkan rekan tersebut untuk menghapus pesan dan memberitahukan tim admin keamanan informasi",
            opts: [
                { text: "Segera mengingatkan rekan tersebut untuk menghapus pesan dan memberitahukan tim admin keamanan informasi", score: 5 },
                { text: "Menunggu reaksi dari pimpinan instansi sebelum mengambil tindakan apapun", score: 4 },
                { text: "Dimarahi rekan tersebut di depan anggota grup percakapan umum", score: 3 },
                { text: "Purapura tidak tahu dan membiarkan data rahasia tersebut tetap terbaca di grup umum", score: 2 },
                { text: "Menyebar ulang pesan data rahasia tersebut ke grup jejaring lainnya", score: 1 }
            ],
            exp: "Kepedulian terhadap pelindungan data dan mitagasi risiko kejahatan siber merupakan kewajiban etik setiap pengguna sistem informasi.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Masyarakat di tempat tugas Anda memiliki kebiasaan gotong royong membersihkan lingkungan setiap akhir pekan. Sikap Anda sebagai ASN...",
            ans: "Ikut serta bergotong royong bersama warga untuk mempererat tali silaturahmi dan menumbuhkan kebersamaan",
            opts: [
                { text: "Ikut serta bergotong royong bersama warga untuk mempererat tali silaturahmi dan menumbuhkan kebersamaan", score: 5 },
                { text: "Mengikuti gotong royong jika dipanggil atau diawasi oleh kepala desa setempat", score: 4 },
                { text: "Hanya memberikan sumbangan konsumsi tanpa mau turun langsung bergotong royong", score: 3 },
                { text: "Datang sebentar hanya untuk berfoto lalu kembali pulang ke rumah", score: 2 },
                { text: "Mengurung diri di rumah karena menganggap kegiatan gotong royong bukan tugas kedinasan", score: 1 }
            ],
            exp: "Kehadiran aktif ASN dalam kegiatan kemasyarakatan memperkokoh kerekatan sosial budaya antara pemerintah dan warga negara.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Di masa transisi digital, sebagian berkas pelayanan instansi belum terdigitalisasi sepenuhnya sehingga terjadi sistem ganda (hibrida). Sikap Anda...",
            ans: "Menjalankan sistem hibrida dengan cermat serta membantu mempercepat proses migrasi sisa berkas fisik ke digital",
            opts: [
                { text: "Menjalankan sistem hibrida dengan cermat serta membantu mempercepat proses migrasi sisa berkas fisik ke digital", score: 5 },
                { text: "Melakukan pekerjaan dengan lambat karena merasa terbebani oleh dua jalur sistem", score: 4 },
                { text: "Mengerjakan pelayanan fisik saja karena menganggapnya lebih mudah dikontrol", score: 3 },
                { text: "Hanya mengerjakan pelayanan yang berbasis digital dan mengabaikan pelayanan fisik", score: 2 },
                { text: "Mengeluh dan menolak bekerja sampai salah satu sistem dihentikan sepenuhnya", score: 1 }
            ],
            exp: "Ketahanan dan ketelitian mengelola kondisi transisi sistem (hybrid workflow) menunjukkan fleksibilitas kerja tinggi di masa transformasi digital.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Anda ditugaskan mendampingi kelompok siswa inklusif (penyandang disabilitas) dalam mengakses perpustakaan digital. Pendekatan Anda...",
            ans: "Memastikan ketersediaan fitur aksesibilitas (seperti pembaca layar/teks alternatif) dan mendampingi dengan penuh kesabaran",
            opts: [
                { text: "Memastikan ketersediaan fitur aksesibilitas (seperti pembaca layar/teks alternatif) dan mendampingi dengan penuh kesabaran", score: 5 },
                { text: "Memberikan pendampingan sekadarnya tanpa memeriksa kelayakan fitur aksesibilitas", score: 4 },
                { text: "Meminta siswa lain untuk mengambil alih seluruh pendampingan tersebut", score: 3 },
                { text: "Membiarkan siswa inklusif berusaha sendiri tanpa memberikan fasilitasi alat bantu", score: 2 },
                { text: "Menyarankan siswa inklusif untuk tidak perlu menggunakan perpustakaan digital", score: 1 }
            ],
            exp: "Prinsip inklusivitas sosial menjamin bahwa perkembangan teknologi digital dapat dirasakan kemfaatannya secara adil oleh seluruh lapisan masyarakat.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Penggunaan tanda tangan elektronik (TTE) mulai diberlakukan untuk pengesahan surat resmi di instansi Anda. Respon Anda terhadap regulasi ini...",
            ans: "Segera mendaftarkan sertifikat digital TTE pribadi dan memanfaatkannya untuk mempercepat verifikasi dokumen",
            opts: [
                { text: "Segera mendaftarkan sertifikat digital TTE pribadi dan memanfaatkannya untuk mempercepat verifikasi dokumen", score: 5 },
                { text: "Menggunakan TTE hanya untuk surat-surat yang bersifat tidak penting", score: 4 },
                { text: "Menunda pendaftaran sertifikat TTE hingga batas waktu akhir perpanjangan", score: 3 },
                { text: "Meminta staf lain untuk mengunggah tanda tangan scan tanpa prosedur TTE resmi", score: 2 },
                { text: "Menolak TTE dan tetap meminta tanda tangan basah menggunakan pulpen di atas kertas", score: 1 }
            ],
            exp: "Pemanfaatan tanda tangan elektronik resmi (TTE) menjamin keabsahan hukum, efisiensi waktu, dan keamanan otentikasi dokumen publik.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Rekan sekerja Anda mengusulkan pembuatan grup jejaring sosial antar-guru/tendik se-kabupaten untuk saling berbagi praktik baik pengajaran. Sikap Anda...",
            ans: "Menyambut positif, bergabung aktif, serta membagikan pengalaman bermanfaat dalam pengajaran di grup tersebut",
            opts: [
                { text: "Menyambut positif, bergabung aktif, serta membagikan pengalaman bermanfaat dalam pengajaran di grup tersebut", score: 5 },
                { text: "Bergabung hanya untuk mempromosikan produk jualan pribadi", score: 4 },
                { text: "Bergabung dalam grup tetapi hanya menjadi pengamat tanpa pernah berbagi pengalaman", score: 3 },
                { text: "Mengkritik ide pembuatan grup jejaring tersebut di depan rekan-rekan kerja", score: 2 },
                { text: "Menolak bergabung karena menganggap grup jejaring hanya membuang-buang waktu", score: 1 }
            ],
            exp: "Komunitas pembelajar (community of practice) berbasis digital meningkatkan kapasitas kolektif ASN melalui saling berbagi pengetahuan dan inovasi.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Saat melakukan survei lapangan, Anda mendapati masyarakat lokal memiliki pantangan adat untuk memfoto area bangunan suci mereka. Tindakan Anda...",
            ans: "Menghormati aturan pantangan adat tersebut dengan tidak mengambil foto dan meminta izin sebelum mendokumentasikan hal lain",
            opts: [
                { text: "Menghormati aturan pantangan adat tersebut dengan tidak mengambil foto dan meminta izin sebelum mendokumentasikan hal lain", score: 5 },
                { text: "Membatalkan seluruh kegiatan survei lapangan karena merasa dibatasi aturan", score: 4 },
                { text: "Memfoto area suci dari jarak jauh tanpa meminta izin terlebih dahulu", score: 3 },
                { text: "Debat dengan tokoh adat agar mengizinkan pengambil gambar demi kepentingan laporan", score: 2 },
                { text: "Pura-pura tidak tahu dan mengambil foto area suci tersebut secara sembunyi-sembunyi", score: 1 }
            ],
            exp: "Penghormatan terhadap nilai budaya dan privasi adat lokal merupakan cermin kepekaan etis ASN dalam menjalankan tugas kemasyarakatan.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Instansi Anda menerapkan pembaruan sistem operasi pada seluruh unit komputer secara serentak. Antarmuka (interface) sistem baru tampak sangat berbeda. Sikap Anda...",
            ans: "Eksplorasi navigasi sistem operasi baru, mempelajari letak menu kerja, dan membiasakan diri dengan tampilan baru",
            opts: [
                { text: "Eksplorasi navigasi sistem operasi baru, mempelajari letak menu kerja, dan membiasakan diri dengan tampilan baru", score: 5 },
                { text: "Menunggu arahan rekan seruangan untuk menunjukkan cara mengoperasikan menu", score: 4 },
                { text: "Bekerja dengan sangat lambat karena enggan mempelajari tata letak menu baru", score: 3 },
                { text: "Mengeluhkan perubahan antarmuka baru yang dianggap menyulitkan pekerjaan", score: 2 },
                { text: "Meminta tim teknis mengembalikan sistem operasi komputer Anda ke versi lama", score: 1 }
            ],
            exp: "Kemampuan adaptasi antarmuka digital (UI/UX adaptability) mempercepat penyesuaian diri pegawai saat terjadi pembaruan teknologi di tempat kerja.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Sosial Budaya & Adaptasi Teknologi",
            q: "Dalam sebuah forum seminar budaya nasional, terdapat perbedaan pendapat mengenai interpretasi sejarah lokal. Sikap Anda sebagai ASN pendidik...",
            ans: "Menghargai keberagaman perspektif sejarah secara ilmiah, bersikap objektif, serta menjunjung tinggi persatuan bangsa",
            opts: [
                { text: "Menghargai keberagaman perspektif sejarah secara ilmiah, bersikap objektif, serta menjunjung tinggi persatuan bangsa", score: 5 },
                { text: "Menerima semua pendapat tanpa melakukan penelaahan kritis berdasar data ilmiah", score: 4 },
                { text: "Pilih tidak peduli pada hasil diskusi seminar budaya tersebut", score: 3 },
                { text: "Memicu perdebatan emosional untuk memenangkan versi sejarah daerah asal Anda", score: 2 },
                { text: "Menyebut pandangan sejarah daerah lain sebagai narasi sesat atau keliru", score: 1 }
            ],
            exp: "Kematangan akademik dan sikap arsitek persatuan tegap berdiri di atas objektivitas ilmiah serta penghargaan tinggi atas kekayaan histori bangsa.",
            maxScore: 5
        }
    ];

    soalSosbudAdaptasiTeknologi.forEach((item) => {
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
                maxScore: 5
            });
        }
    });

    const soalIntegritasAntiRadikalisme = [
        {
            type: "WEIGHTED",
            cat: "TKP - Integritas & Anti-Radikalisme",
            q: "Anda menemukan bahwa seorang rekan kerja di sekolah/instansi menyebarkan pamflet yang berisi ajakan untuk menolak Pancasila dan menggantinya dengan sistem ideologi radikal. Sikap Anda yang paling tepat adalah...",
            ans: "Melaporkan penemuan tersebut secara tertulis beserta bukti pendukung kepada kepala instansi/pihak berwenang",
            opts: [
                { text: "Melaporkan penemuan tersebut secara tertulis beserta bukti pendukung kepada kepala instansi/pihak berwenang", score: 5 },
                { text: "Menegur rekan tersebut dan memintanya membuang pamflet tanpa memberitahu atasan", score: 4 },
                { text: "Mendiskusikan pamflet tersebut dengan rekan kerja lainnya untuk mencari tahu kebenarannya", score: 3 },
                { text: "Mengunggah foto pamflet ke media sosial pribadi agar publik memberi penilaian", score: 2 },
                { text: "Membiarkannya karena hal tersebut merupakan hak kebebasan berpendapat setiap individu", score: 1 }
            ],
            exp: "Integritas ASN menuntut kepekaan tinggi terhadap ancaman ideologi negara. Tindakan resmi dan berjenjang adalah prosedur paling memadai sesuai norma anti-radikalisme birokrasi.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Integritas & Anti-Radikalisme",
            q: "Dalam sebuah diskusi internal antar tendik, seorang staf melontarkan kritik keras yang menghasut pegawai lain untuk melakukan pembangkangan sipil terhadap pemerintah sah. Tindakan Anda adalah...",
            ans: "Menyanggah pernyataan tersebut dengan cara santun berdasarkan argumen kebangsaan dan melaporkannya ke tim kepegawaian",
            opts: [
                { text: "Menyanggah pernyataan tersebut dengan cara santun berdasarkan argumen kebangsaan dan melaporkannya ke tim kepegawaian", score: 5 },
                { text: "Mengalihkan topik pembicaraan agar suasana tidak menjadi semakin panas", score: 4 },
                { text: "Menjauhi staf tersebut dan menyuruh rekan lain untuk tidak lagi berbicara dengannya", score: 3 },
                { text: "Diam saja karena tidak ingin terlibat konflik internal dengan sesama rekan", score: 2 },
                { text: "Mendukung pernyataan tersebut karena merasa ada poin kritik yang benar", score: 1 }
            ],
            exp: "ASN harus memiliki sikap tegas terhadap paham radikalisme/pembangkangan serta menunjukkan loyalitas penuh kepada NKRI dan konstitusi.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Integritas & Anti-Radikalisme",
            q: "Saat menyusun anggaran pengadaan alat tulis kantor di sekolah, Anda diminta oleh atas langsung untuk menaikkan harga satuan (mark-up) sebesar 15%. Respon Anda adalah...",
            ans: "Menolak permintaan tersebut secara tegas dan sopan serta menyusun rincian anggaran sesuai kuitansi riil",
            opts: [
                { text: "Menolak permintaan tersebut secara tegas dan sopan serta menyusun rincian anggaran sesuai kuitansi riil", score: 5 },
                { text: "Mencoba mencari jalan tengah dengan menaikkan harga sebesar 5% saja", score: 4 },
                { text: "Menolak instruksi namun menyerahkan penyusunan laporan anggaran kepada pegawai lain", score: 3 },
                { text: "Melaporkan atasan langsung ke Inspektorat setelah menerima persentase bagian", score: 2 },
                { text: "Mengikuti instruksi atasan karena menganggap hal tersebut sudah menjadi tradisi instansi", score: 1 }
            ],
            exp: "Integritas moral ASN diuji pada komitmen anti-korupsi. Menolak manipulasi anggaran adalah bukti kejujuran dan profesionalisme tata kelola publik.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Integritas & Anti-Radikalisme",
            q: "Anda ditawari sejumlah uang oleh wali murid agar putra mereka yang tidak memenuhi kriteria penerimaan dapat diloloskan masuk sekolah. Tindakan yang Anda ambil adalah...",
            ans: "Menolak hadiah/suap tersebut secara sopan dan menjelaskan prosedur PPDB yang berbasis transparansi objektif",
            opts: [
                { text: "Menolak hadiah/suap tersebut secara sopan dan menjelaskan prosedur PPDB yang berbasis transparansi objektif", score: 5 },
                { text: "Meminta wali murid tersebut berbicara langsung dengan kepala sekolah saja", score: 4 },
                { text: "Menerima uang tersebut dan melaporkannya sebagai gratifikasi ke KPK tanpa pengembalian", score: 3 },
                { text: "Menolak uang tersebut setelah mempertimbangkan risiko yang mungkin terjadi di kemudian hari", score: 2 },
                { text: "Menerima uang tersebut tetapi tidak membantu proses pencalonan murid", score: 1 }
            ],
            exp: "Sikap menolak korupsi, kolusi, dan nepotisme (KKN) merupakan nilai utama integritas ASN dalam menjaga keadilan bagi seluruh calon peserta didik.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Integritas & Anti-Radikalisme",
            q: "Di grup percakapan digital instansi, beredar narasi propaganda yang mengajak seluruh pegawai memboikot upacara bendera memperingati Hari Kemerdekaan RI. Sikap Anda adalah...",
            ans: "Mengingatkan anggota grup tentang kewajiban nasionalisme ASN dan melaporkan penyebar pesan kepada unit penegak disiplin",
            opts: [
                { text: "Mengingatkan anggota grup tentang kewajiban nasionalisme ASN dan melaporkan penyebar pesan kepada unit penegak disiplin", score: 5 },
                { text: "Menghapus pesan propaganda tersebut dari ponsel pribadi saja", score: 4 },
                { text: "Keluar dari grup percakapan digital agar tidak ikut terseret isu negatif", score: 3 },
                { text: "Mengabaikan narasi pesan tersebut karena menganggapnya sebatas obrolan santai", score: 2 },
                { text: "Meneruskan pesan ke grup lain untuk menanyakan tanggapan pihak luar", score: 1 }
            ],
            exp: "Keikutsertaan dalam perayaan kebangsaan adalah indikator jiwa nasionalisme. ASN wajib memutus rantai narasi pembangkangan terhadap simbol negara.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Integritas & Anti-Radikalisme",
            q: "Seorang warga yang mengurus verifikasi ijazah memberi bingkisan kue dan amplop sebagai ungkapan terima kasih setelah pelayanan selesai. Tindakan Anda adalah...",
            ans: "Mengucapkan terima kasih atas apresiasinya namun menolak amplop uang sesuai aturan larangan gratifikasi",
            opts: [
                { text: "Mengucapkan terima kasih atas apresiasinya namun menolak amplop uang sesuai aturan larangan gratifikasi", score: 5 },
                { text: "Menerima kue untuk dikonsumsi bersama di kantor tetapi mengembalikan amplop uang", score: 4 },
                { text: "Mengabaikan pemberian tersebut dan berpura-pura tidak melihatnya", score: 3 },
                { text: "Meminta warga tersebut memasukkan amplop ke kotak saran kantor", score: 2 },
                { text: "Menerima bingkisan kue dan amplop karena merasa tidak memintanya", score: 1 }
            ],
            exp: "ASN diwajibkan bebas dari gratifikasi dalam bentuk apa pun yang berkaitan dengan penyelenggaraan tugas fungsi pelayanan umum.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Integritas & Anti-Radikalisme",
            q: "Anda mengetahui ada oknum guru yang sering mengajarkan materi berisi kebencian terhadap kelompok etnis tertentu kepada para siswa. Sikap Anda yang paling tepat adalah...",
            ans: "Melaporkan fakta pengajaran sektarian tersebut kepada pihak sekolah dan dinas pendidikan terkait",
            opts: [
                { text: "Melaporkan fakta pengajaran sektarian tersebut kepada pihak sekolah dan dinas pendidikan terkait", score: 5 },
                { text: "Menasihati oknum guru tersebut secara pribadi agar membatasi topik pengajarannya", score: 4 },
                { text: "Menyarankan para siswa untuk tidak mendengarkan bagian materi yang bermasalah", score: 3 },
                { text: "Membicarakan perilaku oknum guru tersebut dengan orang tua siswa saat pembagian rapor", score: 2 },
                { text: "Membiarkan hal tersebut karena setiap guru memiliki kemerdekaan akademik", score: 1 }
            ],
            exp: "Dunia pendidikan harus bersih dari doktrin intoleransi dan sikap diskriminatif demi menjaga persatuan serta keutuhan generasi muda.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Integritas & Anti-Radikalisme",
            q: "Saat mengerjakan tugas pemeriksaan dokumen kelengkapan tendik, Anda menemukan adanya pemalsuan tanda tangan pejabat pada berkas rekan dekat Anda. Respon Anda adalah...",
            ans: "Menolak memproses dokumen ilegal tersebut dan menyampaikan temuan sesuai prosedur penegakan aturan",
            opts: [
                { text: "Menolak memproses dokumen ilegal tersebut dan menyampaikan temuan sesuai prosedur penegakan aturan", score: 5 },
                { text: "Meminta teman dekat Anda membetulkan tanda tangan tanpa melaporkannya sebagai pelanggaran", score: 4 },
                { text: "Menyimpan berkas tersebut di lemari penyimpanan tanpa ditindaklanjuti", score: 3 },
                { text: "Pura-pura tidak tahu dan meloloskan berkas tersebut ke tahap berikutnya", score: 2 },
                { text: "Membantu merapikan pemalsuan tersebut agar teman dekat Anda tidak mendapat sanksi", score: 1 }
            ],
            exp: "Integritas tidak mengenal kompromi nepotisme atau persahabatan. Pemalsuan dokumen adalah tindakan melanggar hukum yang harus ditolak.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Integritas & Anti-Radikalisme",
            q: "Anda diajak menghadiri pertemuan tertutup sebuah organisasi yang menyuarakan gerakan separatisme daerah. Sikap yang harus Anda ambil adalah...",
            ans: "Menolak hadir secara tegas dan melaporkan indikasi keberadaan gerakan tersebut kepada pihak keamanan",
            opts: [
                { text: "Menolak hadir secara tegas dan melaporkan indikasi keberadaan gerakan tersebut kepada pihak keamanan", score: 5 },
                { text: "Menolak hadir dengan alasan sedang ada acara keluarga di rumah", score: 4 },
                { text: "Membiarkan undangan tersebut tanpa memberikan konfirmasi", score: 3 },
                { text: "Hadir sekadar ingin tahu isi pembahasan tanpa aktif berbicara", score: 2 },
                { text: "Mengajak rekan kerja lain untuk ikut menghadiri acara tersebut", score: 1 }
            ],
            exp: "ASN wajib menunjukkan kesetiaan mutlak kepada NKRI serta aktif memfortifikasi diri dan lingkungan dari ajakan gerakan separatis.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Integritas & Anti-Radikalisme",
            q: "Dalam pengadaan laboratorium komputer sekolah, terdapat sisa dana tak terduga yang tidak tercantum dalam laporan resmi. Bendahara mengajak Anda membaginya. Sikap Anda adalah...",
            ans: "Menolak pembagian dana dan mendesak agar sisa anggaran dikembalikan ke kas negara/lembaga secara resmi",
            opts: [
                { text: "Menolak pembagian dana dan mendesak agar sisa anggaran dikembalikan ke kas negara/lembaga secara resmi", score: 5 },
                { text: "Menerima bagian dana dan menggunakannya untuk membeli peralatan kelas", score: 4 },
                { text: "Menolak menerima bagian namun menyetujui jika dana disimpan untuk kas rahasia instansi", score: 3 },
                { text: "Menerima bagian dana tersebut untuk kegiatan sosial para pegawai", score: 2 },
                { text: "Menyetujui pembagian dana tersebut asal semua pihak yang terlibat menjaga rahasia", score: 1 }
            ],
            exp: "Setiap sen keuangan negara harus dipertanggungjawabkan secara sah. Penggunaan dana tanpa prosedur resmi tergolong tindak pidana korupsi.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Integritas & Anti-Radikalisme",
            q: "Anda menemukan bahwa akun media sosial milik seorang siswa aktif membagikan konten yang mengajak pada tindakan terorisme dan radikalisme. Tindakan pertama Anda adalah...",
            ans: "Melakukan pendekatan pembinaan bersama guru BK serta mengonsultasikannya kepada kepala sekolah dan pihak berwenang",
            opts: [
                { text: "Melakukan pendekatan pembinaan bersama guru BK serta mengonsultasikannya kepada kepala sekolah dan pihak berwenang", score: 5 },
                { text: "Menegur siswa di depan kelas agar murid lainnya melihat contoh hukuman", score: 4 },
                { text: "Memblokir akun siswa tersebut dari pertemanan media sosial pribadi", score: 3 },
                { text: "Langsung mengeluarkan siswa tersebut dari sekolah tanpa proses konfirmasi", score: 2 },
                { text: "Mengabaikannya karena itu merupakan urusan kehidupan pribadi siswa di luar jam sekolah", score: 1 }
            ],
            exp: "Pencegahan radikalisme pada peserta didik membutuhkan edukasi, pembinaan terukur, serta koordinasi terpadu dengan penanggung jawab terkait.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Integritas & Anti-Radikalisme",
            q: "Sebagai tim penilai sertifikasi pegawai, Anda dihubungi oleh seorang kerabat dekat yang meminta bantuan agar diloloskan dengan imbalan bantuan keuangan. Sikap Anda adalah...",
            ans: "Menolak permintaan dan penawaran imbalan secara objektif serta menilai berkas sesuai kriteria baku",
            opts: [
                { text: "Menolak permintaan dan penawaran imbalan secara objektif serta menilai berkas sesuai kriteria baku", score: 5 },
                { text: "Mengalihkan tugas penilaian kerabat tersebut kepada rekan penilai lain tanpa memberikan catatan khusus", score: 4 },
                { text: "Menolak imbalan uang tetapi tetap memberikan bocoran kriteria penilaian", score: 3 },
                { text: "Menerima imbalan tetapi menilai berkas dengan standar fleksibel", score: 2 },
                { text: "Membantu kerabat tersebut karena merasa iba terhadap kondisi ekonominya", score: 1 }
            ],
            exp: "Objektivitas dan profesionalisme mengharuskan ASN terbebas dari konflik kepentingan internal keluarga/kerabat dalam penilaian publik.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Integritas & Anti-Radikalisme",
            q: "Anda ditugaskan di daerah terpencil yang mayoritas penduduknya memiliki keyakinan agama dan adat berbeda dari Anda. Langkah terbaik Anda dalam beradaptasi adalah...",
            ans: "Menghormati budaya lokal, bersikap ramah, serta menjalankan tugas pengabdian secara profesional tanpa diskriminasi",
            opts: [
                { text: "Menghormati budaya lokal, bersikap ramah, serta menjalankan tugas pengabdian secara profesional tanpa diskriminasi", score: 5 },
                { text: "Menyesuaikan diri hanya jika diawasi oleh pimpinan instansi", score: 4 },
                { text: "Membatasi interaksi hanya pada jam dinas kantor saja", score: 3 },
                { text: "Mencoba mengubah kebiasaan warga lokal agar sesuai dengan budaya asal Anda", score: 2 },
                { text: "Meminta pindah tugas segera ke daerah yang memiliki kesamaan identitas budaya", score: 1 }
            ],
            exp: "Toleransi dan keberagaman adalah pilar Bhinneka Tunggal Ika. ASN harus siap mengabdi di seluruh pelosok tanah air dengan integritas tinggi.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Integritas & Anti-Radikalisme",
            q: "Seorang oknum staf administrasi menawarkan kemudahan pengurusan kenaikan pangkat dengan syarat membayar dana pelicin. Tindakan Anda adalah...",
            ans: "Menolak penawaran tersebut dan mengurus prosedur kenaikan pangkat melalui jalur resmi yang transparan",
            opts: [
                { text: "Menolak penawaran tersebut dan mengurus prosedur kenaikan pangkat melalui jalur resmi yang transparan", score: 5 },
                { text: "Menunda pengurusan kenaikan pangkat sampai oknum staf tersebut dimutasi", score: 4 },
                { text: "Melaporkan hal tersebut ke media sosial anonim untuk memviralkannya", score: 3 },
                { text: "Mencoba menawar besaran dana pelicin yang diminta oleh oknum", score: 2 },
                { text: "Membayar dana pelicin agar proses kenaikan pangkat tidak dipersulit", score: 1 }
            ],
            exp: "Integritas birokrasi dijaga dengan cara menolak keterlibatan dalam praktik pungutan liar dan tetap patuh pada mekanisme regulasi.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Integritas & Anti-Radikalisme",
            q: "Anda melihat adanya upaya sistematis dari kelompok tertentu untuk mengubah lambang dan lagu kebangsaan di lingkungan instansi. Respon Anda yang paling tepat adalah...",
            ans: "Melakukan tindakan pencegahan serta melaporkan kejahatan terhadap simbol negara tersebut ke pihak berwenang",
            opts: [
                { text: "Melakukan tindakan pencegahan serta melaporkan kejahatan terhadap simbol negara tersebut ke pihak berwenang", score: 5 },
                { text: "Menegur anggota kelompok tersebut melalui perdebatan emosional di tempat umum", score: 4 },
                { text: "Mendokumentasikan perubahan tersebut tanpa melaporkannya ke siapapun", score: 3 },
                { text: "Ikut serta mendukung perubahan apabila disetujui oleh mayoritas warga sekitar", score: 2 },
                { text: "Membiarkannya karena menganggap perubahan tersebut sebatas seni kreasi baru", score: 1 }
            ],
            exp: "Simbol-simbol negara (Lambang, Bendera, Lagu Kebangsaan) dilindungi oleh undang-undang. ASN wajib membela kehormatan simbol negara.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Integritas & Anti-Radikalisme",
            q: "Rekan kerja Anda kedapatan menggunakan fasilitas bus sekolah dan bahan bakar dinas untuk kepentingan liburan pribadi keluarganya. Sikap Anda adalah...",
            ans: "Mengingatkan rekan tersebut mengenai aturan penggunaan aset negara dan melaporkannya jika pelanggaran berulang",
            opts: [
                { text: "Mengingatkan rekan tersebut mengenai aturan penggunaan aset negara dan melaporkannya jika pelanggaran berulang", score: 5 },
                { text: "Melaporkan kejadian tersebut secara diam-diam tanpa mengingatkan yang bersangkutan", score: 4 },
                { text: "Menyarankan rekan tersebut mengganti bahan bakar yang terpakai tanpa melaporkan ke atasan", score: 3 },
                { text: "Ikut serta dalam liburan tersebut agar mendapatkan keuntungan fasilitas gratis", score: 2 },
                { text: "Diam saja karena Anda juga ingin meminjam fasilitas dinas di lain waktu", score: 1 }
            ],
            exp: "Aset negara diperuntukkan khusus bagi penunjang tugas dinas. Penyalahgunaan barang milik negara merupakan bentuk pelanggaran integritas.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Integritas & Anti-Radikalisme",
            q: "Anda mendapati bahwa fasilitas perpustakaan sekolah sering digunakan untuk menyimpan buku-buku berunsur intoleransi ekstrim. Tindakan Anda adalah...",
            ans: "Mengamankan buku-buku tersebut dan berkoordinasi dengan pimpinan perpustakaan serta instansi terkait",
            opts: [
                { text: "Mengamankan buku-buku tersebut dan berkoordinasi dengan pimpinan perpustakaan serta instansi terkait", score: 5 },
                { text: "Menyembunyikan buku-buku tersebut di dalam ruang pribadi Anda", score: 4 },
                { text: "Membakar buku-buku tersebut secara sepihak di halaman sekolah", score: 3 },
                { text: "Menjual buku-buku tersebut ke penampung kertas bekas", score: 2 },
                { text: "Membiarkan buku tersebut tetap tersimpan selama tidak ada murid yang membacanya", score: 1 }
            ],
            exp: "Penyebaran materi intoleran melalui literatur perpustakaan harus ditindaklanjuti secara prosedural agar tidak mencemari ekosistem pendidikan.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Integritas & Anti-Radikalisme",
            q: "Pada saat jam kerja, Anda diminta atasan membantu pekerjaan proyek pribadi yang tidak ada hubungannya dengan tugas dinas instansi. Sikap Anda adalah...",
            ans: "Menolak dengan sopan dan menjelaskan fokus kewajiban Anda pada penyelesaian tugas kantor di jam dinas",
            opts: [
                { text: "Menolak dengan sopan dan menjelaskan fokus kewajiban Anda pada penyelesaian tugas kantor di jam dinas", score: 5 },
                { text: "Mengerjakan proyek tersebut di luar jam kerja dengan meminta imbalan finansial", score: 4 },
                { text: "Mengerjakannya sambil mengeluhkan beban kerja kepada kawan seruangan", score: 3 },
                { text: "Mengabaikan perintah atasan dan pura-pura sakit", score: 2 },
                { text: "Mengerjakan proyek pribadi atasan demi mengamankan posisi kenaikan karier Anda", score: 1 }
            ],
            exp: "Waktu kerja ASN dibayar oleh negara untuk kepentingan publik, bukan untuk melayani kepentingan bisnis/pribadi atasan secara ilegal.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Integritas & Anti-Radikalisme",
            q: "Seorang oknum pendidik terbukti menyebarkan hoaks yang bermuatan ujaran kebencian di media sosial. Sebagai rekan kerja, sikap Anda adalah...",
            ans: "Menasihati untuk menghapus unggahan hoaks serta mendukung langkah tegas penegakan disiplin ASN",
            opts: [
                { text: "Menasihati untuk menghapus unggahan hoaks serta mendukung langkah tegas penegakan disiplin ASN", score: 5 },
                { text: "Mengirimkan komentar sindiran pedas di kolom komentar publik", score: 4 },
                { text: "Membiarkan unggahan tersebut karena merupakan hak pribadi di luar tugas sekolah", score: 3 },
                { text: "Mendukung unggahan tersebut selama tidak menyebutkan nama instansi", score: 2 },
                { text: "Menyukai (like) dan membagikan (share) unggahan tersebut sebagai bentuk solidaritas rekan kerja", score: 1 }
            ],
            exp: "ASN diikat oleh Kode Etik dan Peraturan Disiplin. Penyebaran hoaks dan ujaran kebencian dapat merusak citra Korps Pegawai Republik Indonesia.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Integritas & Anti-Radikalisme",
            q: "Anda menemukan celah pada sistem aplikasi absensi elektronik yang memungkinkan pegawai memanipulasi lokasi kehadiran. Sikap Anda adalah...",
            ans: "Melaporkan kelemahan sistem tersebut kepada tim IT/pengelola agar segera diperbaiki",
            opts: [
                { text: "Melaporkan kelemahan sistem tersebut kepada tim IT/pengelola agar segera diperbaiki", score: 5 },
                { text: "Diam saja dan berpura-pura tidak tahu adanya celah tersebut", score: 4 },
                { text: "Menunggu hingga ada orang lain yang melaporkan masalah sistem itu", score: 3 },
                { text: "Memberitahukan celah tersebut kepada teman dekat agar bisa digunakan bersama", score: 2 },
                { text: "Memanfaatkan celah tersebut sesekali saat Anda datang terlambat", score: 1 }
            ],
            exp: "Integritas adalah melakukan hal yang benar meskipun tidak ada orang yang melihat. Melaporkan bug/celah absensi mencegah kecurangan sistemik.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Integritas & Anti-Radikalisme",
            q: "Anda ditawari untuk bergabung dalam organisasi kemasyarakatan yang belum terdaftar dan menolak asas Pancasila. Sikap Anda adalah...",
            ans: "Menolak secara tegas bergabung dan menjaga komitmen setia pada persatuan NKRI dan Pancasila",
            opts: [
                { text: "Menolak secara tegas bergabung dan menjaga komitmen setia pada persatuan NKRI dan Pancasila", score: 5 },
                { text: "Meminta saran pimpinan sebelum memutuskan untuk bergabung", score: 4 },
                { text: "Menolak secara ambigu agar tidak dimusuhi oleh pengajaknya", score: 3 },
                { text: "Menghindari pengajaknya tanpa memberikan kejelasan alasan", score: 2 },
                { text: "Menerima tawaran bergabung sebagai anggota pasif untuk menambah jaringan", score: 1 }
            ],
            exp: "ASN dilarang menjadi anggota atau pengurus organisasi yang bertentangan dengan Pancasila dan Undang-Undang Dasar 1945.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Integritas & Anti-Radikalisme",
            q: "Saat pelaksanaan ujian seleksi pegawai honorer, Anda melihat anggota panitia lain memberikan lembar kunci jawaban kepada salah satu peserta. Tindakan Anda...",
            ans: "Melaporkan kecurangan tersebut secara langsung kepada Penanggung Jawab Seleksi/Panitia Pengawas",
            opts: [
                { text: "Melaporkan kecurangan tersebut secara langsung kepada Penanggung Jawab Seleksi/Panitia Pengawas", score: 5 },
                { text: "Menegur anggota panitia tersebut setelah proses seleksi selesai", score: 4 },
                { text: "Mengambil kembali kunci jawaban dari peserta secara paksa tanpa melapor", score: 3 },
                { text: "Meminta bagian dari imbalan yang diterima oleh oknum panitia tersebut", score: 2 },
                { text: "Mendiamkan hal tersebut demi menjaga keharmonisan internal sesama panitia", score: 1 }
            ],
            exp: "Prinsip transparansi dan keadilan dalam seleksi merupakan bagian integritas publik. Kecurangan harus ditindak sesuai aturan seleksi resmi.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Integritas & Anti-Radikalisme",
            q: "Anda diminta mengisi form penilaian kinerja tahunan rekan kerja. Rekan tersebut adalah sahabat dekat Anda, namun kinerjanya buruk. Sikap Anda...",
            ans: "Memberikan penilaian secara objektif dan jujur sesuai data indikator kinerja riil",
            opts: [
                { text: "Memberikan penilaian secara objektif dan jujur sesuai data indikator kinerja riil", score: 5 },
                { text: "Menyerahkan form penilaian tersebut untuk diisi oleh orang lain", score: 4 },
                { text: "Mengisi nilai sedang saja agar tidak merusak persahabatan", score: 3 },
                { text: "Meminta sahabat Anda mengisi sendiri form penilaian kinerjanya", score: 2 },
                { text: "Memberikan nilai sangat baik untuk mengamankan karier sahabat Anda", score: 1 }
            ],
            exp: "Penilaian kinerja objektif menjamin efektivitas organisasi. Integritas menuntut kejujuran di atas kepentingan persahabatan pribadi.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Integritas & Anti-Radikalisme",
            q: "Suatu hari Anda mendengar sekelompok oknum merencanakan aksi provokasi untuk merusak rumah ibadah di wilayah tempat tinggal Anda. Sikap Anda...",
            ans: "Segera melapor ke pihak kepolisian dan tokoh masyarakat setempat untuk mencegah tindak anarki",
            opts: [
                { text: "Segera melapor ke pihak kepolisian dan tokoh masyarakat setempat untuk mencegah tindak anarki", score: 5 },
                { text: "Mengingatkan oknum tersebut secara pribadi tanpa melibatkan aparat keamanan", score: 4 },
                { text: "Merekam aksi provokasi tersebut untuk diunggah ke media sosial", score: 3 },
                { text: "Mengunci rumah dan mengamankan keluarga saja", score: 2 },
                { text: "Memilih tidak ikut campur karena lokasi rumah ibadah bukan milik agama Anda", score: 1 }
            ],
            exp: "Perlindungan terhadap kerukunan beragama adalah tanggung jawab setiap warga negara, terlebih ASN yang memegang peran sebagai pemersatu bangsa.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Integritas & Anti-Radikalisme",
            q: "Sebagai pengelola kas keuangan sekolah, Anda menemukan kelebihan pencairan dana dari bank yang tidak tercatat dalam dokumen. Sikap Anda...",
            ans: "Menyetorkan kembali seluruh uang kelebihan tersebut ke pihak bank pengirim secara resmi",
            opts: [
                { text: "Menyetorkan kembali seluruh uang kelebihan tersebut ke pihak bank pengirim secara resmi", score: 5 },
                { text: "Menggunakan uang kelebihan tersebut untuk membeli barang kebutuhan operasional kantor", score: 4 },
                { text: "Menyimpan uang kelebihan tersebut di dalam kas rahasia untuk keperluan darurat", score: 3 },
                { text: "Menunggu sampai pihak bank menyadari kelalaiannya dan meminta kembali", score: 2 },
                { text: "Membagi uang kelebihan tersebut dengan staf keuangan lainnya", score: 1 }
            ],
            exp: "Setiap dana yang bukan merupakan hak instansi wajib dikembalikan. Menguasai uang kelebihan pencairan tergolong pelanggaran integritas.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Integritas & Anti-Radikalisme",
            q: "Anda diutus mengikuti diklat luar daerah. Panitia memberikan fasilitas uang harian penuh, namun Anda mempercepat kepulangan 1 hari tanpa mengurangi tugas. Respon Anda...",
            ans: "Melaporkan pengembalian sisa uang harian 1 hari yang tidak terpakai kepada bendahara instansi",
            opts: [
                { text: "Melaporkan pengembalian sisa uang harian 1 hari yang tidak terpakai kepada bendahara instansi", score: 5 },
                { text: "Menggunakan sisa uang harian untuk membeli oleh-oleh bagi rekan kantor", score: 4 },
                { text: "Meminta nasihat bendahara apakah uang tersebut boleh diambil", score: 3 },
                { text: "Menyimpan sisa uang harian tersebut sebagai bonus efisiensi kerja", score: 2 },
                { text: "Mengubah tanggal laporan tiket kepulangan agar sesuai dengan jadwal awal", score: 1 }
            ],
            exp: "Pertanggungjawaban keuangan perjalanan dinas harus sesuai dengan durasi riil di lapangan. Sisa dana wajib dikembalikan ke kas negara.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Integritas & Anti-Radikalisme",
            q: "Seorang calon penyedia barang/jasa mendatangi rumah Anda malam hari untuk memberikan hadiah menjelang pengumuman pemenang tender sekolah. Sikap Anda...",
            ans: "Menolak kedatangan dan hadiah tersebut serta menegaskan komitmen proses lelang bersih",
            opts: [
                { text: "Menolak kedatangan dan hadiah tersebut serta menegaskan komitmen proses lelang bersih", score: 5 },
                { text: "Menolak hadiah namun memberikan bocoran dokumen penawaran pesaing", score: 4 },
                { text: "Meminta penyedia tersebut meletakkan hadiah di halaman rumah tanpa menyentuhnya", score: 3 },
                { text: "Menerima hadiah tetapi tetap memenangkan penyedia lain yang harganya lebih murah", score: 2 },
                { text: "Menerima hadiah tersebut karena diberikan di luar jam kerja resmi", score: 1 }
            ],
            exp: "Indikasi penyuapan/gratifikasi wajib ditolak secara tegas. ASN harus menjaga jarak profesional dengan pihak yang berpotensi menimbulkan konflik kepentingan.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Integritas & Anti-Radikalisme",
            q: "Anda menemukan fakta bahwa salah satu rekan kerja sesama pendidik menggunakan gelar akademik palsu pada dokumen kepegawaian. Tindakan Anda adalah...",
            ans: "Melaporkan temuan pelanggaran administrasi tersebut ke bagian kepegawaian dan Inspektorat",
            opts: [
                { text: "Melaporkan temuan pelanggaran administrasi tersebut ke bagian kepegawaian dan Inspektorat", score: 5 },
                { text: "Menasihati rekan Anda agar segera mengakui kebohongannya kepada pimpinan", score: 4 },
                { text: "Membicarakan kebohongan gelar tersebut kepada rekan kerja yang lain", score: 3 },
                { text: "Mendiamkan hal tersebut selama rekan Anda tidak merugikan proses pengajaran", score: 2 },
                { text: "Menjadikan temuan tersebut sebagai alat untuk menekan rekan Anda", score: 1 }
            ],
            exp: "Penggunaan gelar akademik palsu melanggar etika publik dan aturan hukum kepegawaian. Laporan resmi diperlukan demi menjaga kredibilitas instansi.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Integritas & Anti-Radikalisme",
            q: "Di wilayah Anda terjadi konflik horizontal berbasis SARA. Sebagai ASN Guru/Tendik, langkah proaktif yang dapat Anda ambil adalah...",
            ans: "Menginisiasi ruang dialog damai, menyebarkan narasi kerukunan, serta membantu korban tanpa membedakan latar belakang",
            opts: [
                { text: "Menginisiasi ruang dialog damai, menyebarkan narasi kerukunan, serta membantu korban tanpa membedakan latar belakang", score: 5 },
                { text: "Mengevakuasi keluarga pribadi dan menyerahkan urusan konflik sepenuhnya kepada aparat", score: 4 },
                { text: "Menyalahkan salah satu pihak di media sosial atas terjadinya bentrok", score: 3 },
                { text: "Menutup diri dan tidak mau terlibat dalam aksi kemanusiaan di lingkungan sekitar", score: 2 },
                { text: "Membela kelompok yang memiliki kesamaan keyakinan/suku dengan Anda", score: 1 }
            ],
            exp: "ASN berperan sebagai pemersatu bangsa dan pelayan masyarakat universal. Dalam situasi konflik, ASN harus berdiri di atas semua golongan.",
            maxScore: 5
        },
        {
            type: "WEIGHTED",
            cat: "TKP - Integritas & Anti-Radikalisme",
            q: "Anda mengetahui bahwa atasan Anda menggunakan anggaran pemeliharaan gedung sekolah untuk keperluan perbaikan kendaraan pribadinya. Sikap Anda...",
            ans: "Melaporkan dugaan tindak pidana korupsi tersebut melalui saluran resmi Whistleblowing System (WBS)",
            opts: [
                { text: "Melaporkan dugaan tindak pidana korupsi tersebut melalui saluran resmi Whistleblowing System (WBS)", score: 5 },
                { text: "Membocorkan informasi tersebut ke media massa secara anonim tanpa bukti", score: 4 },
                { text: "Menegur atasan secara langsung di depan rapat internal seluruh staf", score: 3 },
                { text: "Membiarkannya karena takut diintimidasi atau dipindahkan tugas ke daerah terpencil", score: 2 },
                { text: "Membantu membuat laporan keuangan fiktif agar tindakan atasan tidak terdeteksi", score: 1 }
            ],
            exp: "Pelaporan dugaan korupsi melalui mekanisme Whistleblowing System (WBS) melindungi pelapor sekaligus menjamin penanganan laporan secara profesional.",
            maxScore: 5
        }
    ];

    soalIntegritasAntiRadikalisme.forEach((item) => {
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
                maxScore: 5
            });
        }
    });
}    