function loadTIU(){    
    const soalverbal = [
        {
            type: "BINARY",
            q: "<strong>ANALOGI:</strong><br>SILABUS : PEMBELAJARAN = ... : ...",
            ans: "Cetak biru : Pembangunan gedung",
            opts: cleanAndValidateOptions([
                { text: "Cetak biru : Pembangunan gedung", score: 1 },
                { text: "Rapor : Kelulusan siswa", score: 0 },
                { text: "Kapal : Pelabuhan laut", score: 0 },
                { text: "Kamera : Fotografer profesional", score: 0 },
                { text: "Obat : Apoteker rumah sakit", score: 0 }
            ]),
            exp: "Hubungan analogi: <strong>Silabus</strong> merupakan pedoman perencanaan sebelum melaksanakan <strong>pembelajaran</strong>, sebagaimana <strong>cetak biru</strong> (blueprint) merupakan pedoman perencanaan sebelum melaksanakan <strong>pembangunan gedung</strong>.",
            cat: "TIU - Verbal (Analogi)"
        },
        {
            type: "BINARY",
            q: "<strong>SILOGISME:</strong><br>Premis 1: Semua guru ASN wajib menyusun perangkat pembelajaran sebelum semester dimulai (\\( \\forall x (G(x) \\rightarrow P(x)) \\)).<br>Premis 2: Sebagian peserta pelatihan di balai diklat adalah guru ASN (\\( \\exists x (D(x) \\land G(x)) \\)).<br>Simpulan yang paling tepat adalah...",
            ans: "Sebagian peserta pelatihan di balai diklat wajib menyusun perangkat pembelajaran sebelum semester dimulai.",
            opts: cleanAndValidateOptions([
                { text: "Sebagian peserta pelatihan di balai diklat wajib menyusun perangkat pembelajaran sebelum semester dimulai.", score: 1 },
                { text: "Semua peserta pelatihan di balai diklat wajib menyusun perangkat pembelajaran sebelum semester dimulai.", score: 0 },
                { text: "Semua guru ASN adalah peserta pelatihan di balai diklat.", score: 0 },
                { text: "Tidak ada peserta pelatihan di balai diklat yang menyusun perangkat pembelajaran.", score: 0 },
                { text: "Sebagian guru ASN tidak wajib menyusun perangkat pembelajaran sebelum semester dimulai.", score: 0 }
            ]),
            exp: "Berdasarkan aturan silogisme kategorik \\( \\forall x (G(x) \\rightarrow P(x)) \\) dan \\( \\exists x (D(x) \\land G(x)) \\), maka dapat disimpulkan \\( \\exists x (D(x) \\land P(x)) \\), yakni sebagian peserta pelatihan wajib menyusun perangkat pembelajaran.",
            cat: "TIU - Verbal (Silogisme)"
        },
        {
            type: "BINARY",
            q: "<strong>ANALOGI:</strong><br>MIKROSKOP : BIOLOGI = ... : ...",
            ans: "Teleskop : Astronomi",
            opts: cleanAndValidateOptions([
                { text: "Teleskop : Astronomi", score: 1 },
                { text: "Stetoskop : Apotek", score: 0 },
                { text: "Termometer : Cuaca", score: 0 },
                { text: "Kompas : Nahkoda", score: 0 },
                { text: "Barometer : Ketinggian", score: 0 }
            ]),
            exp: "Hubungan fungsi alat dan bidang ilmu: <strong>Mikroskop</strong> adalah instrumen utama dalam bidang ilmu <strong>biologi</strong>, sebagaimana <strong>teleskop</strong> adalah instrumen utama dalam bidang ilmu <strong>astronomi</strong>.",
            cat: "TIU - Verbal (Analogi)"
        },
        {
            type: "BINARY",
            q: "<strong>SILOGISME IMPLIKASI:</strong><br>Premis 1: Jika sekolah menerapkan sistem arsip digital, maka pencarian dokumen akreditasi berlangsung cepat (\\( p \\rightarrow q \\)).<br>Premis 2: Pencarian dokumen akreditasi di sekolah X tidak berlangsung cepat (\\( \\neg q \\)).<br>Simpulan yang sah menurut kaidah <em>Modus Tollens</em> adalah...",
            ans: "Sekolah X tidak menerapkan sistem arsip digital.",
            opts: cleanAndValidateOptions([
                { text: "Sekolah X tidak menerapkan sistem arsip digital.", score: 1 },
                { text: "Sekolah X menerapkan sistem arsip digital secara bertahap.", score: 0 },
                { text: "Dokumen akreditasi sekolah X hilang akibat kesalahan sistem.", score: 0 },
                { text: "Jika pencarian dokumen lambat, sekolah X pasti menggunakan arsip manual.", score: 0 },
                { text: "Sebagian dokumen akreditasi sekolah X sudah terdigitalisasi.", score: 0 }
            ]),
            exp: "Menurut hukum penarikan simpulan <em>Modus Tollens</em>: \\( [(p \\rightarrow q) \\land \\neg q] \\Rightarrow \\neg p \\). Karena akibat (\\( q \\)) diingkari, maka sebab (\\( p \\)) juga diingkari.",
            cat: "TIU - Verbal (Silogisme)"
        },
        {
            type: "BINARY",
            q: "<strong>ANALOGI:</strong><br>PROLOG : EPILOG = ... : ...",
            ans: "Fajar : Senja",
            opts: cleanAndValidateOptions([
                { text: "Fajar : Senja", score: 1 },
                { text: "Bab : Halaman", score: 0 },
                { text: "Penulis : Penerbit", score: 0 },
                { text: "Puisi : Bait", score: 0 },
                { text: "Judul : Daftar isi", score: 0 }
            ]),
            exp: "Hubungan urutan posisi awal dan akhir: <strong>Prolog</strong> merupakan bagian pembuka, sedangkan <strong>epilog</strong> merupakan bagian penutup sebuah karya; analog dengan <strong>fajar</strong> (awal hari) dan <strong>senja</strong> (akhir hari).",
            cat: "TIU - Verbal (Analogi)"
        },
        {
            type: "BINARY",
            q: "Perhatikan diagram himpunan Euler berikut ini:<div style='margin: 12px 0; text-align: center;'><svg width='300' height='125' viewBox='0 0 300 125' xmlns='http://www.w3.org/2000/svg'><ellipse cx='150' cy='62' rx='130' ry='52' fill='#EEF2FF' stroke='#4F46E5' stroke-width='2'/><text x='150' y='26' fill='#312E81' font-size='10' font-weight='bold' text-anchor='middle'>Aparatur Sipil Negara (ASN)</text><ellipse cx='150' cy='70' rx='85' ry='34' fill='#FCE7F3' stroke='#DB2777' stroke-width='2'/><text x='150' y='52' fill='#831843' font-size='10' font-weight='bold' text-anchor='middle'>Tenaga Kependidikan</text><ellipse cx='150' cy='78' rx='42' ry='16' fill='#FEF3C7' stroke='#D97706' stroke-width='2'/><text x='150' y='82' fill='#78350F' font-size='10' font-weight='bold' text-anchor='middle'>Pustakawan</text></svg></div>Berdasarkan diagram himpunan di atas, pernyataan simpulan logis yang paling tepat adalah...",
            ans: "Semua pustakawan merupakan Aparatur Sipil Negara (ASN).",
            opts: cleanAndValidateOptions([
                { text: "Semua pustakawan merupakan Aparatur Sipil Negara (ASN).", score: 1 },
                { text: "Semua Aparatur Sipil Negara (ASN) berprofesi sebagai pustakawan.", score: 0 },
                { text: "Sebagian pustakawan bukan merupakan tenaga kependidikan.", score: 0 },
                { text: "Semua tenaga kependidikan adalah pustakawan.", score: 0 },
                { text: "Tidak ada hubungan antara pustakawan dan Aparatur Sipil Negara.", score: 0 }
            ]),
            exp: "Secara matematis himpunan bagian: \\( \\text{Pustakawan} \\subset \\text{Tenaga Kependidikan} \\subset \\text{ASN} \\). Dengan sifat transitif himpunan bagian, setiap anggota himpunan terdalam (pustakawan) pasti menjadi anggota himpunan terluar (ASN).",
            cat: "TIU - Verbal (Silogisme)"
        },
        {
            type: "BINARY",
            q: "<strong>ANALOGI:</strong><br>HUKUM : HAKIM = ... : ...",
            ans: "Pendidikan : Guru",
            opts: cleanAndValidateOptions([
                { text: "Pendidikan : Guru", score: 1 },
                { text: "Penjara : Sipir", score: 0 },
                { text: "Keadilan : Pengacara", score: 0 },
                { text: "Undang-undang : Tersangka", score: 0 },
                { text: "Sidang : Saksi", score: 0 }
            ]),
            exp: "Hubungan bidang dan pelaksana utama: <strong>Hakim</strong> adalah penegak dan pelaksana langsung dalam bidang <strong>hukum</strong>, sebagaimana <strong>guru</strong> adalah pelaksana utama dalam bidang <strong>pendidikan</strong>.",
            cat: "TIU - Verbal (Analogi)"
        },
        {
            type: "BINARY",
            q: "<strong>SILOGISME DISJUNGTIF:</strong><br>Premis 1: Rapat evaluasi kinerja semester dilaksanakan secara luring di aula atau secara daring melalui konferensi video (\\( p \\lor q \\)).<br>Premis 2: Aula sekolah sedang direnovasi sehingga rapat tidak dapat dilaksanakan secara luring (\\( \\neg p \\)).<br>Simpulan yang valid adalah...",
            ans: "Rapat evaluasi kinerja semester dilaksanakan secara daring melalui konferensi video.",
            opts: cleanAndValidateOptions([
                { text: "Rapat evaluasi kinerja semester dilaksanakan secara daring melalui konferensi video.", score: 1 },
                { text: "Rapat evaluasi kinerja semester dibatalkan hingga renovasi aula selesai.", score: 0 },
                { text: "Rapat evaluasi kinerja semester dilaksanakan secara luring di ruang guru.", score: 0 },
                { text: "Sebagian peserta mengikuti rapat di aula dan sebagian lainnya daring.", score: 0 },
                { text: "Renovasi aula sekolah tidak memengaruhi jadwal rapat luring.", score: 0 }
            ]),
            exp: "Berdasarkan kaidah Silogisme Disjungtif: \\( [(p \\lor q) \\land \\neg p] \\Rightarrow q \\). Karena alternatif pertama (\\( p \\)) tidak terpenuhi, maka alternatif kedua (\\( q \\)) pasti terjadi.",
            cat: "TIU - Verbal (Silogisme)"
        },
        {
            type: "BINARY",
            q: "<strong>ANALOGI:</strong><br>REBOISASI : GUNDUL = ... : ...",
            ans: "Remedial : Tidak tuntas",
            opts: cleanAndValidateOptions([
                { text: "Remedial : Tidak tuntas", score: 1 },
                { text: "Irigasi : Banjir", score: 0 },
                { text: "Abolisi : Penjara", score: 0 },
                { text: "Evakuasi : Selamat", score: 0 },
                { text: "Inovasi : Modern", score: 0 }
            ]),
            exp: "Hubungan tindakan perbaikan terhadap kondisi bermasalah: <strong>Reboisasi</strong> dilakukan untuk mengatasi lahan yang <strong>gundul</strong>, sebagaimana pembelajaran <strong>remedial</strong> dilakukan untuk mengatasi nilai siswa yang <strong>tidak tuntas</strong>.",
            cat: "TIU - Verbal (Analogi)"
        },
        {
            type: "BINARY",
            q: "<strong>SILOGISME HIPOTETIK:</strong><br>Premis 1: Jika literasi numerasi siswa meningkat, maka skor asesmen nasional sekolah naik (\\( p \\rightarrow q \\)).<br>Premis 2: Jika skor asesmen nasional sekolah naik, maka sekolah memperoleh penghargaan kinerja terbaik (\\( q \\rightarrow r \\)).<br>Simpulan yang paling tepat adalah...",
            ans: "Jika literasi numerasi siswa meningkat, maka sekolah memperoleh penghargaan kinerja terbaik.",
            opts: cleanAndValidateOptions([
                { text: "Jika literasi numerasi siswa meningkat, maka sekolah memperoleh penghargaan kinerja terbaik.", score: 1 },
                { text: "Jika sekolah memperoleh penghargaan kinerja terbaik, maka literasi numerasi siswa pasti meningkat.", score: 0 },
                { text: "Skor asesmen nasional sekolah naik meskipun literasi numerasi siswa menurun.", score: 0 },
                { text: "Jika literasi numerasi siswa tidak meningkat, sekolah tetap memperoleh penghargaan.", score: 0 },
                { text: "Penghargaan kinerja terbaik hanya diberikan kepada sekolah dengan skor asesmen rendah.", score: 0 }
            ]),
            exp: "Menurut hukum Silogisme Hipotetik (transitivitas implikasi): \\( [(p \\rightarrow q) \\land (q \\rightarrow r)] \\Rightarrow (p \\rightarrow r) \\).",
            cat: "TIU - Verbal (Silogisme)"
        },
        {
            type: "BINARY",
            q: "<strong>ANALOGI:</strong><br>KOROSI : BESI = ... : ...",
            ans: "Pelapukan : Kayu",
            opts: cleanAndValidateOptions([
                { text: "Pelapukan : Kayu", score: 1 },
                { text: "Pemanasan : Air", score: 0 },
                { text: "Pembekuan : Es", score: 0 },
                { text: "Penguapan : Awan", score: 0 },
                { text: "Pemuaian : Rel", score: 0 }
            ]),
            exp: "Hubungan proses kerusakan alami pada material: <strong>Korosi</strong> (perkaratan) adalah proses kerusakan alami pada <strong>besi</strong>, sebagaimana <strong>pelapukan</strong> adalah proses kerusakan alami pada <strong>kayu</strong>.",
            cat: "TIU - Verbal (Analogi)"
        },
        {
            type: "BINARY",
            q: "<strong>NEGASI PERNYATAAN BERKUANTOR:</strong><br>Diberikan pernyataan: <em>'Semua tenaga kependidikan hadir tepat waktu pada upacara Hari Pendidikan Nasional.'</em> (\\( \\forall x \\, H(x) \\)).<br>Ingkaran (negasi) yang paling tepat dari pernyataan tersebut adalah...",
            ans: "Ada tenaga kependidikan yang tidak hadir tepat waktu pada upacara Hari Pendidikan Nasional.",
            opts: cleanAndValidateOptions([
                { text: "Ada tenaga kependidikan yang tidak hadir tepat waktu pada upacara Hari Pendidikan Nasional.", score: 1 },
                { text: "Semua tenaga kependidikan tidak hadir tepat waktu pada upacara Hari Pendidikan Nasional.", score: 0 },
                { text: "Tidak ada tenaga kependidikan yang hadir tepat waktu pada upacara Hari Pendidikan Nasional.", score: 0 },
                { text: "Semua peserta upacara hadir terlambat pada Hari Pendidikan Nasional.", score: 0 },
                { text: "Hanya kepala sekolah yang hadir tepat waktu pada upacara Hari Pendidikan Nasional.", score: 0 }
            ]),
            exp: "Negasi dari kuantor universal adalah kuantor eksistensial dengan predikat diingkari: \\( \\neg (\\forall x \\, H(x)) \\equiv \\exists x \\, \\neg H(x) \\), yaitu 'Ada/beberapa tenaga kependidikan yang tidak hadir tepat waktu'.",
            cat: "TIU - Verbal (Silogisme)"
        },
        {
            type: "BINARY",
            q: "<strong>ANALOGI:</strong><br>KOMPONIS : SIMFONI = ... : ...",
            ans: "Koreografer : Tari",
            opts: cleanAndValidateOptions([
                { text: "Koreografer : Tari", score: 1 },
                { text: "Konduktor : Orkestra", score: 0 },
                { text: "Aktor : Panggung", score: 0 },
                { text: "Kurator : Museum", score: 0 },
                { text: "Penyiar : Radio", score: 0 }
            ]),
            exp: "Hubungan pencipta dan karya seni yang diciptakan: <strong>Komponis</strong> menciptakan karya musik <strong>simfoni</strong>, sebagaimana <strong>koreografer</strong> menciptakan karya gerak <strong>tari</strong>.",
            cat: "TIU - Verbal (Analogi)"
        },
        {
            type: "BINARY",
            q: "<strong>SILOGISME:</strong><br>Premis 1: Tidak ada ASN berintegritas yang melakukan pungutan liar dalam pelayanan pendidikan (\\( \\forall x (I(x) \\rightarrow \\neg L(x)) \\)).<br>Premis 2: Sebagian pegawai di instansi Z melakukan pungutan liar (\\( \\exists x (Z(x) \\land L(x)) \\)).<br>Simpulan yang valid adalah...",
            ans: "Sebagian pegawai di instansi Z bukan ASN berintegritas.",
            opts: cleanAndValidateOptions([
                { text: "Sebagian pegawai di instansi Z bukan ASN berintegritas.", score: 1 },
                { text: "Semua pegawai di instansi Z adalah ASN berintegritas.", score: 0 },
                { text: "Tidak ada pegawai di instansi Z yang berintegritas.", score: 0 },
                { text: "Semua ASN berintegritas bekerja di instansi Z.", score: 0 },
                { text: "Sebagian ASN berintegritas melakukan pungutan liar di instansi Z.", score: 0 }
            ]),
            exp: "Dari Premis 1 diperoleh kontraposisi \\( \\forall x (L(x) \\rightarrow \\neg I(x)) \\). Digabungkan dengan Premis 2 \\( \\exists x (Z(x) \\land L(x)) \\), maka disimpulkan \\( \\exists x (Z(x) \\land \\neg I(x)) \\), yakni sebagian pegawai di instansi Z bukan ASN berintegritas.",
            cat: "TIU - Verbal (Silogisme)"
        },
        {
            type: "BINARY",
            q: "<strong>ANALOGI:</strong><br>BENANG : KAIN : BAJU = ... : ... : ...",
            ans: "Kata : Kalimat : Paragraf",
            opts: cleanAndValidateOptions([
                { text: "Kata : Kalimat : Paragraf", score: 1 },
                { text: "Kertas : Buku : Perpustakaan", score: 0 },
                { text: "Kayu : Pohon : Hutan", score: 0 },
                { text: "Tepung : Roti : Toko", score: 0 },
                { text: "Batu : Pasir : Semen", score: 0 }
            ]),
            exp: "Hubungan tingkatan penyusunan satuan dari terkecil hingga menjadi produk utuh: <strong>Benang</strong> ditenun menjadi <strong>kain</strong>, lalu dijahit menjadi <strong>baju</strong>; analog dengan <strong>kata</strong> disusun menjadi <strong>kalimat</strong>, lalu dirangkai menjadi <strong>paragraf</strong>.",
            cat: "TIU - Verbal (Analogi)"
        },
        {
            type: "BINARY",
            q: "<strong>EKUIVALENSI LOGIKA:</strong><br>Pernyataan: <em>'Jika guru menguasai teknologi pembelajaran, maka kelas menjadi lebih interaktif.'</em> (\\( p \\rightarrow q \\)).<br>Pernyataan berikut yang memiliki nilai kebenaran setara (ekuivalen) dengan pernyataan di atas adalah...",
            ans: "Jika kelas tidak menjadi lebih interaktif, maka guru tidak menguasai teknologi pembelajaran.",
            opts: cleanAndValidateOptions([
                { text: "Jika kelas tidak menjadi lebih interaktif, maka guru tidak menguasai teknologi pembelajaran.", score: 1 },
                { text: "Jika kelas menjadi lebih interaktif, maka guru pasti menguasai teknologi pembelajaran.", score: 0 },
                { text: "Jika guru tidak menguasai teknologi pembelajaran, maka kelas tidak menjadi lebih interaktif.", score: 0 },
                { text: "Guru menguasai teknologi pembelajaran dan kelas tidak menjadi lebih interaktif.", score: 0 },
                { text: "Guru tidak menguasai teknologi pembelajaran atau kelas tidak interaktif.", score: 0 }
            ]),
            exp: "Suatu implikasi selalu ekuivalen dengan bentuk kontraposisinya: \\( (p \\rightarrow q) \\equiv (\\neg q \\rightarrow \\neg p) \\).",
            cat: "TIU - Verbal (Silogisme)"
        },
        {
            type: "BINARY",
            q: "<strong>ANALOGI:</strong><br>ANTISEPTIK : KUMAN = ... : ...",
            ans: "Antidotum : Racun",
            opts: cleanAndValidateOptions([
                { text: "Antidotum : Racun", score: 1 },
                { text: "Antibiotik : Virus", score: 0 },
                { text: "Analgesik : Demam", score: 0 },
                { text: "Antipiretik : Nyeri", score: 0 },
                { text: "Antihistamin : Bakteri", score: 0 }
            ]),
            exp: "Hubungan zat penawar/pembasmi dan targetnya: <strong>Antiseptik</strong> berfungsi membasmi/menetralkan <strong>kuman</strong>, sebagaimana <strong>antidotum</strong> berfungsi menetralkan <strong>racun</strong>.",
            cat: "TIU - Verbal (Analogi)"
        },
        {
            type: "BINARY",
            q: "Perhatikan diagram hubungan himpunan antara Guru Bersertifikat (\\( A \\)) dan Pembina Ekstrakurikuler (\\( B \\)) berikut:<div style='margin: 12px 0; text-align: center;'><svg width='280' height='115' viewBox='0 0 280 115' xmlns='http://www.w3.org/2000/svg'><circle cx='110' cy='58' r='44' fill='rgba(79, 70, 229, 0.25)' stroke='#4F46E5' stroke-width='2'/><text x='85' y='55' fill='#1E1B4B' font-size='10' font-weight='bold' text-anchor='middle'>Guru</text><text x='85' y='68' fill='#1E1B4B' font-size='10' font-weight='bold' text-anchor='middle'>Sertifikat (A)</text><circle cx='170' cy='58' r='44' fill='rgba(236, 72, 153, 0.25)' stroke='#DB2777' stroke-width='2'/><text x='195' y='55' fill='#831843' font-size='10' font-weight='bold' text-anchor='middle'>Pembina</text><text x='195' y='68' fill='#831843' font-size='10' font-weight='bold' text-anchor='middle'>Ekskul (B)</text><text x='140' y='62' fill='#0F172A' font-size='11' font-weight='bold' text-anchor='middle'>A ∩ B</text></svg></div>Jika diketahui semua anggota \\( B \\) wajib mengikuti kemah bakti akhir tahun (\\( \\forall x (B(x) \\rightarrow K(x)) \\)), simpulan yang pasti benar dari irisan \\( A \\cap B \\neq \\emptyset \\) adalah...",
            ans: "Sebagian guru bersertifikat wajib mengikuti kemah bakti akhir tahun.",
            opts: cleanAndValidateOptions([
                { text: "Sebagian guru bersertifikat wajib mengikuti kemah bakti akhir tahun.", score: 1 },
                { text: "Semua guru bersertifikat wajib mengikuti kemah bakti akhir tahun.", score: 0 },
                { text: "Tidak ada guru bersertifikat yang mengikuti kemah bakti akhir tahun.", score: 0 },
                { text: "Semua peserta kemah bakti akhir tahun adalah guru bersertifikat.", score: 0 },
                { text: "Sebagian pembina ekstrakurikuler tidak mengikuti kemah bakti akhir tahun.", score: 0 }
            ]),
            exp: "Karena \\( A \\cap B \\neq \\emptyset \\) (sebagian guru bersertifikat adalah pembina ekstrakurikuler) dan seluruh \\( B \\) wajib mengikuti kemah bakti, maka irisan \\( A \\cap B \\) pasti mengikuti kemah bakti.",
            cat: "TIU - Verbal (Silogisme)"
        },
        {
            type: "BINARY",
            q: "<strong>ANALOGI:</strong><br>DEMOKRASI : RAKYAT = ... : ...",
            ans: "Teokrasi : Agama",
            opts: cleanAndValidateOptions([
                { text: "Teokrasi : Agama", score: 1 },
                { text: "Monarki : Parlemen", score: 0 },
                { text: "Oligarki : Buruh", score: 0 },
                { text: "Plutokrasi : Militer", score: 0 },
                { text: "Birokrasi : Mahasiswa", score: 0 }
            ]),
            exp: "Hubungan sistem pemerintahan dan pemegang kedaulatan/dasar kekuasaan: <strong>Demokrasi</strong> bersumber pada kedaulatan <strong>rakyat</strong>, sebagaimana <strong>teokrasi</strong> bersumber pada hukum dan otoritas <strong>agama</strong>.",
            cat: "TIU - Verbal (Analogi)"
        },
        {
            type: "BINARY",
            q: "<strong>SILOGISME:</strong><br>Premis 1: Semua buku referensi di rak khusus hanya boleh dibaca di ruang perpustakaan.<br>Premis 2: Kamus Besar Bahasa Indonesia edisi cetak berada di rak khusus.<br>Premis 3: Andi adalah siswa kelas XI yang sedang mengerjakan tugas bahasa di perpustakaan.<br>Simpulan yang paling tepat adalah...",
            ans: "Kamus Besar Bahasa Indonesia edisi cetak hanya boleh dibaca di ruang perpustakaan.",
            opts: cleanAndValidateOptions([
                { text: "Kamus Besar Bahasa Indonesia edisi cetak hanya boleh dibaca di ruang perpustakaan.", score: 1 },
                { text: "Andi diperbolehkan meminjam Kamus Besar Bahasa Indonesia edisi cetak untuk dibawa pulang.", score: 0 },
                { text: "Semua buku di ruang perpustakaan dilarang dipinjam oleh siswa kelas XI.", score: 0 },
                { text: "Andi sedang membaca buku referensi di luar ruang perpustakaan.", score: 0 },
                { text: "Hanya siswa kelas XI yang boleh membaca buku di rak khusus.", score: 0 }
            ]),
            exp: "Berdasarkan Premis 1 dan Premis 2, Kamus Besar Bahasa Indonesia edisi cetak termasuk anggota himpunan buku referensi di rak khusus, sehingga berlaku ketentuan hanya boleh dibaca di ruang perpustakaan.",
            cat: "TIU - Verbal (Silogisme)"
        },
        {
            type: "BINARY",
            q: "<strong>ANALOGI:</strong><br>METEOROLOGI : CUACA = ... : ...",
            ans: "Seismologi : Gempa bumi",
            opts: cleanAndValidateOptions([
                { text: "Seismologi : Gempa bumi", score: 1 },
                { text: "Entomologi : Tumbuhan", score: 0 },
                { text: "Ornitologi : Ikan", score: 0 },
                { text: "Petrologin : Bintang", score: 0 },
                { text: "Klimatologi : Gunung api", score: 0 }
            ]),
            exp: "Hubungan cabang ilmu dan objek kajiannya: <strong>Meteorologi</strong> adalah ilmu yang mempelajari tentang <strong>cuaca</strong>, sebagaimana <strong>seismologi</strong> adalah ilmu yang mempelajari tentang <strong>gempa bumi</strong>.",
            cat: "TIU - Verbal (Analogi)"
        },
        {
            type: "BINARY",
            q: "<strong>SILOGISME:</strong><br>Premis 1: Setiap peserta seleksi CPNS yang lolos tahap SKD berhak mengikuti tahap SKB.<br>Premis 2: Sebagian peserta yang mengikuti tahap SKB Formasi Guru dinyatakan lulus sebagai ASN.<br>Simpulan yang paling sah adalah...",
            ans: "Sebagian peserta seleksi CPNS yang lolos tahap SKD dinyatakan lulus sebagai ASN.",
            opts: cleanAndValidateOptions([
                { text: "Sebagian peserta seleksi CPNS yang lolos tahap SKD dinyatakan lulus sebagai ASN.", score: 1 },
                { text: "Semua peserta seleksi CPNS yang lolos tahap SKD pasti lulus sebagai ASN.", score: 0 },
                { text: "Semua peserta yang mengikuti tahap SKB dinyatakan lulus sebagai ASN.", score: 0 },
                { text: "Tidak ada peserta tahap SKD yang lulus sebagai ASN Formasi Guru.", score: 0 },
                { text: "Peserta yang tidak lolos tahap SKD tetap dapat mengikuti tahap SKB.", score: 0 }
            ]),
            exp: "Peserta yang lulus sebagai ASN berasal dari himpunan peserta SKB, dan seluruh peserta SKB merupakan bagian dari peserta yang lolos SKD. Maka sebagian peserta yang lolos SKD lulus sebagai ASN.",
            cat: "TIU - Verbal (Silogisme)"
        },
        {
            type: "BINARY",
            q: "<strong>ANALOGI:</strong><br>DELIK : PIDANA = ... : ...",
            ans: "Wanprestasi : Perdata",
            opts: cleanAndValidateOptions([
                { text: "Wanprestasi : Perdata", score: 1 },
                { text: "Vonis : Jaksa", score: 0 },
                { text: "Kasasi : Kepolisian", score: 0 },
                { text: "Grasi : Kejaksaan", score: 0 },
                { text: "Alibi : Hakim", score: 0 }
            ]),
            exp: "Hubungan istilah pelanggaran dan ranah hukumnya: <strong>Delik</strong> adalah perbuatan pelanggaran dalam ranah hukum <strong>pidana</strong>, sebagaimana <strong>wanprestasi</strong> adalah pelanggaran perjanjian dalam ranah hukum <strong>perdata</strong>.",
            cat: "TIU - Verbal (Analogi)"
        },
        {
            type: "BINARY",
            q: "<strong>SILOGISME RANTAI:</strong><br>Premis 1: Jika anggaran perawatan fasilitas sekolah cair tepat waktu, maka proyektor di seluruh kelas berfungsi optimal (\\( A \\rightarrow B \\)).<br>Premis 2: Jika proyektor di seluruh kelas berfungsi optimal, maka media ajar interaktif dapat ditayangkan dengan lancar (\\( B \\rightarrow C \\)).<br>Premis 3: Media ajar interaktif di kelas X belum dapat ditayangkan dengan lancar (\\( \\neg C \\)).<br>Simpulan yang pasti benar adalah...",
            ans: "Anggaran perawatan fasilitas sekolah belum cair tepat waktu.",
            opts: cleanAndValidateOptions([
                { text: "Anggaran perawatan fasilitas sekolah belum cair tepat waktu.", score: 1 },
                { text: "Proyektor di seluruh kelas sudah berfungsi optimal.", score: 0 },
                { text: "Guru kelas X tidak menyiapkan media ajar interaktif.", score: 0 },
                { text: "Anggaran perawatan fasilitas sekolah sudah cair namun proyektor rusak.", score: 0 },
                { text: "Jika anggaran cair tepat waktu, media ajar tetap tidak dapat ditayangkan.", score: 0 }
            ]),
            exp: "Dari Premis 1 dan 2 diperoleh \\( A \\rightarrow C \\). Dengan Premis 3 (\\( \\neg C \\)) menggunakan <em>Modus Tollens</em>, maka disimpulkan \\( \\neg A \\) (anggaran perawatan fasilitas sekolah belum cair tepat waktu).",
            cat: "TIU - Verbal (Silogisme)"
        },
        {
            type: "BINARY",
            q: "<strong>ANALOGI:</strong><br>PENA : TINTA : KERTAS = ... : ... : ...",
            ans: "Kuas : Cat : Kanvas",
            opts: cleanAndValidateOptions([
                { text: "Kuas : Cat : Kanvas", score: 1 },
                { text: "Palu : Paku : Kayu", score: 0 },
                { text: "Jarum : Benang : Mesin", score: 0 },
                { text: "Kapak : Pohon : Hutan", score: 0 },
                { text: "Sendok : Piring : Nasi", score: 0 }
            ]),
            exp: "Hubungan alat, bahan cair pewarna, dan media permukaan: <strong>Pena</strong> menggunakan <strong>tinta</strong> untuk menulis di atas <strong>kertas</strong>; analog dengan <strong>kuas</strong> menggunakan <strong>cat</strong> untuk melukis di atas <strong>kanvas</strong>.",
            cat: "TIU - Verbal (Analogi)"
        },
        {
            type: "BINARY",
            q: "<strong>SILOGISME:</strong><br>Premis 1: Semua warga negara yang memiliki nomor pokok wajib pajak (NPWP) wajib melaporkan surat pemberitahuan tahunan (SPT).<br>Premis 2: Seluruh ASN di lingkungan Dinas Pendidikan memiliki NPWP.<br>Premis 3: Budi adalah salah seorang staf tata usaha berstatus ASN di Dinas Pendidikan.<br>Simpulan yang paling tepat adalah...",
            ans: "Budi wajib melaporkan surat pemberitahuan tahunan (SPT).",
            opts: cleanAndValidateOptions([
                { text: "Budi wajib melaporkan surat pemberitahuan tahunan (SPT).", score: 1 },
                { text: "Budi tidak wajib melaporkan SPT karena berstatus staf tata usaha.", score: 0 },
                { text: "Sebagian ASN di lingkungan Dinas Pendidikan tidak memiliki NPWP.", score: 0 },
                { text: "Hanya kepala dinas pendidikan yang wajib melaporkan SPT.", score: 0 },
                { text: "Budi memiliki NPWP namun dibebaskan dari kewajiban lapor SPT.", score: 0 }
            ]),
            exp: "Dengan penalaran deduktif: Budi adalah ASN Dinas Pendidikan \\( \\rightarrow \\) Budi memiliki NPWP \\( \\rightarrow \\) Budi wajib melaporkan SPT.",
            cat: "TIU - Verbal (Silogisme)"
        },
        {
            type: "BINARY",
            q: "<strong>ANALOGI:</strong><br>FOTOGRAFI : CAHAYA = ... : ...",
            ans: "Akustik : Bunyi",
            opts: cleanAndValidateOptions([
                { text: "Akustik : Bunyi", score: 1 },
                { text: "Geografi : Peta", score: 0 },
                { text: "Kaligrafi : Tulisan", score: 0 },
                { text: "Tipografi : Warna", score: 0 },
                { text: "Koreografi : Musik", score: 0 }
            ]),
            exp: "Hubungan disiplin/teknik dan elemen fisika utamanya: <strong>Fotografi</strong> sangat bergantung pada pengaturan <strong>cahaya</strong>, sebagaimana <strong>akustik</strong> berkaitan langsung dengan sifat dan pengaturan <strong>bunyi</strong>.",
            cat: "TIU - Verbal (Analogi)"
        },
        {
            type: "BINARY",
            q: "<strong>SILOGISME:</strong><br>Premis 1: Sebagian besar guru matematika di SMA Negeri 1 menguasai pemrograman Python.<br>Premis 2: Semua guru yang menguasai pemrograman Python ditunjuk menjadi pembina olimpiade informatika.<br>Simpulan yang sah adalah...",
            ans: "Sebagian besar guru matematika di SMA Negeri 1 ditunjuk menjadi pembina olimpiade informatika.",
            opts: cleanAndValidateOptions([
                { text: "Sebagian besar guru matematika di SMA Negeri 1 ditunjuk menjadi pembina olimpiade informatika.", score: 1 },
                { text: "Semua guru matematika di SMA Negeri 1 menjadi pembina olimpiade informatika.", score: 0 },
                { text: "Semua pembina olimpiade informatika adalah guru matematika di SMA Negeri 1.", score: 0 },
                { text: "Tidak ada guru matematika di SMA Negeri 1 yang menguasai pemrograman Python.", score: 0 },
                { text: "Sebagian pembina olimpiade informatika tidak menguasai pemrograman Python.", score: 0 }
            ]),
            exp: "Jika \\( \\text{Sebagian besar } M \\text{ adalah } P \\) dan \\( \\forall x (P(x) \\rightarrow O(x)) \\), maka \\( \\text{Sebagian besar } M \\text{ adalah } O \\).",
            cat: "TIU - Verbal (Silogisme)"
        },
        {
            type: "BINARY",
            q: "<strong>ANALOGI:</strong><br>INFLASI : DAYA BELI = ... : ...",
            ans: "Erosi : Kesuburan tanah",
            opts: cleanAndValidateOptions([
                { text: "Erosi : Kesuburan tanah", score: 1 },
                { text: "Investasi : Keuntungan", score: 0 },
                { text: "Irigasi : Hasil panen", score: 0 },
                { text: "Literasi : Pengetahuan", score: 0 },
                { text: "Imunisasi : Kekebalan tubuh", score: 0 }
            ]),
            exp: "Hubungan fenomena dan dampak penurunan yang ditimbulkannya: <strong>Inflasi</strong> yang tinggi menurunkan <strong>daya beli</strong> masyarakat, sebagaimana <strong>erosi</strong> yang terjadi terus-menerus menurunkan <strong>kesuburan tanah</strong>.",
            cat: "TIU - Verbal (Analogi)"
        },
        {
            type: "BINARY",
            q: "Perhatikan diagram hubungan syarat kelulusan mata pelajaran berikut:<div style='margin: 12px 0; text-align: center;'><svg width='330' height='95' viewBox='0 0 330 95' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='25' width='85' height='42' rx='8' fill='#4F46E5'/><text x='52' y='44' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Kehadiran</text><text x='52' y='57' fill='#FDE047' font-size='9' font-weight='bold' text-anchor='middle'>≥ 85%</text><path d='M 98 46 L 122 46' stroke='#1E293B' stroke-width='2' marker-end='url(#arrow)'/><rect x='125' y='25' width='85' height='42' rx='8' fill='#EC4899'/><text x='167' y='44' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Boleh Ikut</text><text x='167' y='57' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Ujian Akhir</text><path d='M 213 46 L 237 46' stroke='#1E293B' stroke-width='2'/><rect x='240' y='25' width='80' height='42' rx='8' fill='#059669'/><text x='280' y='44' fill='#FFFFFF' font-size='9' font-weight='bold' text-anchor='middle'>Lulus</text><text x='280' y='57' fill='#FDE047' font-size='9' font-weight='bold' text-anchor='middle'>Mata Pelajaran</text></svg></div>Diketahui Rina dinyatakan <strong>lulus mata pelajaran</strong> tersebut. Berdasarkan alur implikasi pada diagram di atas, simpulan yang pasti benar adalah...",
            ans: "Kehadiran Rina mencapai minimal \\( 85\\% \\) dan Rina mengikuti ujian akhir.",
            opts: cleanAndValidateOptions([
                { text: "Kehadiran Rina mencapai minimal \\( 85\\% \\) dan Rina mengikuti ujian akhir.", score: 1 },
                { text: "Kehadiran Rina kurang dari \\( 85\\% \\) namun mendapat dispensasi khusus.", score: 0 },
                { text: "Rina tidak mengikuti ujian akhir karena nilainya sudah tinggi.", score: 0 },
                { text: "Semua siswa yang kehadirannya \\( 85\\% \\) pasti lulus mata pelajaran.", score: 0 },
                { text: "Rina mengikuti ujian akhir tanpa memenuhi syarat kehadiran.", score: 0 }
            ]),
            exp: "Dari diagram berlaku rantai implikasi: \\( \\text{Lulus} \\rightarrow \\text{Ikut Ujian Akhir} \\rightarrow \\text{Kehadiran } \\ge 85\\% \\). Karena Rina lulus, maka kedua syarat sebelumnya pasti terpenuhi.",
            cat: "TIU - Verbal (Silogisme)"
        },
        {
            type: "BINARY",
            q: "<strong>ANALOGI:</strong><br>EPISTEMOLOGI : PENGETAHUAN = ... : ...",
            ans: "Estetika : Keindahan",
            opts: cleanAndValidateOptions([
                { text: "Estetika : Keindahan", score: 1 },
                { text: "Etika : Kekuasaan", score: 0 },
                { text: "Logika : Perasaan", score: 0 },
                { text: "Metafisika : Keuangan", score: 0 },
                { text: "Aksiologi : Kesehatan", score: 0 }
            ]),
            exp: "Hubungan cabang filsafat dan objek kajiannya: <strong>Epistemologi</strong> adalah cabang filsafat yang mengkaji hakikat <strong>pengetahuan</strong>, sebagaimana <strong>estetika</strong> adalah cabang filsafat yang mengkaji hakikat <strong>keindahan</strong>.",
            cat: "TIU - Verbal (Analogi)"
        },
        {
            type: "BINARY",
            q: "<strong>SILOGISME:</strong><br>Premis 1: Jika cuaca cerah, maka upacara bendera dilaksanakan di lapangan utama.<br>Premis 2: Jika hujan turun, maka upacara bendera dilaksanakan di aula sekolah.<br>Premis 3: Hari ini cuaca cerah atau hujan turun.<br>Simpulan yang sah berdasarkan kaidah <em>Dilema Konstruktif</em> adalah...",
            ans: "Upacara bendera hari ini dilaksanakan di lapangan utama atau di aula sekolah.",
            opts: cleanAndValidateOptions([
                { text: "Upacara bendera hari ini dilaksanakan di lapangan utama atau di aula sekolah.", score: 1 },
                { text: "Upacara bendera hari ini dibatalkan karena cuaca tidak menentu.", score: 0 },
                { text: "Upacara bendera hari ini pasti dilaksanakan di lapangan utama.", score: 0 },
                { text: "Upacara bendera hari ini dilaksanakan di ruang kelas masing-masing.", score: 0 },
                { text: "Jika upacara dilaksanakan di aula, maka cuaca hari ini cerah.", score: 0 }
            ]),
            exp: "Menurut aturan Dilema Konstruktif: \\( [(p \\rightarrow q) \\land (r \\rightarrow s) \\land (p \\lor r)] \\Rightarrow (q \\lor s) \\).",
            cat: "TIU - Verbal (Silogisme)"
        },
        {
            type: "BINARY",
            q: "<strong>ANALOGI:</strong><br>DERMAWAN : KIKIR = ... : ...",
            ans: "Tawaduk : Angkuh",
            opts: cleanAndValidateOptions([
                { text: "Tawaduk : Angkuh", score: 1 },
                { text: "Rajin : Tekun", score: 0 },
                { text: "Cerdas : Pandai", score: 0 },
                { text: "Jujur : Amanah", score: 0 },
                { text: "Sabar : Tabah", score: 0 }
            ]),
            exp: "Hubungan antonim (lawan kata) sifat manusia: <strong>Dermawan</strong> (suka memberi) berlawanan makna dengan <strong>kikir</strong> (pelit), sebagaimana <strong>tawaduk</strong> (rendah hati) berlawanan makna dengan <strong>angkuh</strong> (sombong).",
            cat: "TIU - Verbal (Analogi)"
        },
        {
            type: "BINARY",
            q: "<strong>SILOGISME:</strong><br>Premis 1: Tidak seorang pun pegawai yang melanggar kode etik ASN akan menerima penghargaan Satyalancana Karya Satya.<br>Premis 2: Pak Darmawan menerima penghargaan Satyalancana Karya Satya pada peringatan HUT KORPRI.<br>Simpulan yang paling tepat adalah...",
            ans: "Pak Darmawan tidak pernah melanggar kode etik ASN.",
            opts: cleanAndValidateOptions([
                { text: "Pak Darmawan tidak pernah melanggar kode etik ASN.", score: 1 },
                { text: "Pak Darmawan pernah melanggar kode etik ASN namun sudah dimaafkan.", score: 0 },
                { text: "Semua pegawai yang tidak melanggar kode etik pasti menerima Satyalancana.", score: 0 },
                { text: "Penghargaan Satyalancana diberikan kepada seluruh pegawai negeri sipil.", score: 0 },
                { text: "Sebagian penerima Satyalancana pernah melanggar kode etik ASN.", score: 0 }
            ]),
            exp: "Premis 1 menyatakan \\( \\forall x (E(x) \\rightarrow \\neg S(x)) \\). Karena Pak Darmawan menerima Satyalancana (\\( S(\\text{Darmawan}) \\)), maka menurut kontraposisi \\( \\neg E(\\text{Darmawan}) \\), Pak Darmawan tidak melanggar kode etik ASN.",
            cat: "TIU - Verbal (Silogisme)"
        },
        {
            type: "BINARY",
            q: "<strong>ANALOGI:</strong><br>KURATOR : PAMERAN = ... : ...",
            ans: "Moderator : Diskusi",
            opts: cleanAndValidateOptions([
                { text: "Moderator : Diskusi", score: 1 },
                { text: "Penonton : Bioskop", score: 0 },
                { text: "Pelukis : Kuas", score: 0 },
                { text: "Penari : Kostum", score: 0 },
                { text: "Pustakawan : Penulis", score: 0 }
            ]),
            exp: "Hubungan peran pengelola/pengarah jalannya kegiatan: <strong>Kurator</strong> bertugas mengurasi dan mengatur materi dalam sebuah <strong>pameran</strong>, sebagaimana <strong>moderator</strong> bertugas mengatur jalannya sebuah <strong>diskusi</strong>.",
            cat: "TIU - Verbal (Analogi)"
        },
        {
            type: "BINARY",
            q: "<strong>SILOGISME:</strong><br>Premis 1: Semua mahasiswa Pendidikan Profesi Guru (PPG) wajib mengikuti praktik pengalaman lapangan (PPL) di sekolah mitra.<br>Premis 2: Sebagian mahasiswa PPG mendapatkan penempatan PPL di daerah terdepan, terluar, dan tertinggal (3T).<br>Simpulan yang paling tepat adalah...",
            ans: "Sebagian mahasiswa yang mengikuti PPL di daerah 3T adalah mahasiswa PPG.",
            opts: cleanAndValidateOptions([
                { text: "Sebagian mahasiswa yang mengikuti PPL di daerah 3T adalah mahasiswa PPG.", score: 1 },
                { text: "Semua mahasiswa PPG ditempatkan di daerah 3T.", score: 0 },
                { text: "Mahasiswa PPG yang ditempatkan di daerah 3T tidak wajib mengikuti PPL.", score: 0 },
                { text: "Semua sekolah mitra PPL berada di wilayah 3T.", score: 0 },
                { text: "Tidak ada mahasiswa PPG yang mengikuti PPL di wilayah perkotaan.", score: 0 }
            ]),
            exp: "Dari Premis 2 (\\( \\exists x (\\text{PPG}(x) \\land \\text{3T}(x)) \\)) dan Premis 1 (\\( \\forall x (\\text{PPG}(x) \\rightarrow \\text{PPL}(x)) \\)), disimpulkan bahwa sebagian peserta PPL di daerah 3T adalah mahasiswa PPG.",
            cat: "TIU - Verbal (Silogisme)"
        },
        {
            type: "BINARY",
            q: "<strong>ANALOGI:</strong><br>KUBUS : PERSEGI = ... : ...",
            ans: "Bola : Lingkaran",
            opts: cleanAndValidateOptions([
                { text: "Bola : Lingkaran", score: 1 },
                { text: "Kerucut : Persegi panjang", score: 0 },
                { text: "Tabung : Segitiga", score: 0 },
                { text: "Limas : Elips", score: 0 },
                { text: "Prisma : Trapesium", score: 0 }
            ]),
            exp: "Hubungan bangun ruang tiga dimensi (\\( 3\\text{D} \\)) dan bangun datar pembentuk/proyeksinya (\\( 2\\text{D} \\)): <strong>Kubus</strong> dibentuk oleh sisi-sisi berbentuk <strong>persegi</strong>, sebagaimana <strong>bola</strong> memiliki proyeksi penampang berbentuk <strong>lingkaran</strong>.",
            cat: "TIU - Verbal (Analogi)"
        },
        {
            type: "BINARY",
            q: "<strong>SILOGISME KONDISIONAL:</strong><br>Premis 1: Seorang siswa dapat mengikuti lomba karya ilmiah remaja (LKIR) hanya jika ia telah menyerahkan proposal penelitian yang disetujui guru pembimbing.<br>Premis 2: Sinta mengikuti lomba karya ilmiah remaja (LKIR) tingkat nasional.<br>Simpulan yang pasti benar adalah...",
            ans: "Sinta telah menyerahkan proposal penelitian yang disetujui guru pembimbing.",
            opts: cleanAndValidateOptions([
                { text: "Sinta telah menyerahkan proposal penelitian yang disetujui guru pembimbing.", score: 1 },
                { text: "Sinta memenangkan juara pertama dalam lomba karya ilmiah remaja.", score: 0 },
                { text: "Guru pembimbing Sinta menjadi juri dalam lomba karya ilmiah remaja.", score: 0 },
                { text: "Sinta mengikuti LKIR tanpa menyerahkan proposal penelitian.", score: 0 },
                { text: "Semua siswa yang menyerahkan proposal pasti lolos tingkat nasional.", score: 0 }
            ]),
            exp: "Ungkapan '\\( p \\) hanya jika \\( q \\)' secara logika formal ditulis \\( p \\rightarrow q \\). Karena Sinta mengikuti LKIR (\\( p \\)), berdasarkan <em>Modus Ponens</em> maka \\( q \\) pasti terjadi.",
            cat: "TIU - Verbal (Silogisme)"
        },
        {
            type: "BINARY",
            q: "<strong>ANALOGI:</strong><br>PEDAGOGI : MENGAJAR = ... : ...",
            ans: "Retorika : Berpidato",
            opts: cleanAndValidateOptions([
                { text: "Retorika : Berpidato", score: 1 },
                { text: "Filologi : Menghitung", score: 0 },
                { text: "Sosiologi : Menggambar", score: 0 },
                { text: "Botani : Memasak", score: 0 },
                { text: "Geologi : Menjahit", score: 0 }
            ]),
            exp: "Hubungan ilmu/seni dan keterampilan utamanya: <strong>Pedagogi</strong> adalah ilmu dan seni dalam <strong>mengajar</strong>, sebagaimana <strong>retorika</strong> adalah ilmu dan seni dalam <strong>berpidato</strong> (berbicara di depan umum).",
            cat: "TIU - Verbal (Analogi)"
        },
        {
            type: "BINARY",
            q: "<strong>SILOGISME:</strong><br>Premis 1: Semua ruangan di gedung perpustakaan baru dilengkapi pendingin udara dan akses internet nirkabel.<br>Premis 2: Ruang baca anak terletak di lantai satu gedung perpustakaan baru.<br>Simpulan yang sah adalah...",
            ans: "Ruang baca anak dilengkapi pendingin udara dan akses internet nirkabel.",
            opts: cleanAndValidateOptions([
                { text: "Ruang baca anak dilengkapi pendingin udara dan akses internet nirkabel.", score: 1 },
                { text: "Hanya ruang baca anak yang memiliki akses internet nirkabel.", score: 0 },
                { text: "Gedung perpustakaan lama tidak memiliki pendingin udara.", score: 0 },
                { text: "Ruang baca anak hanya dilengkapi pendingin udara tanpa akses internet.", score: 0 },
                { text: "Semua ruangan yang memiliki akses internet adalah ruang baca anak.", score: 0 }
            ]),
            exp: "Ruang baca anak merupakan bagian dari ruangan di gedung perpustakaan baru, sehingga seluruh atribut umum gedung baru (pendingin udara dan akses internet nirkabel) melekat pada ruang baca anak.",
            cat: "TIU - Verbal (Silogisme)"
        },
        {
            type: "BINARY",
            q: "<strong>ANALOGI:</strong><br>KARANTINA : WABAH = ... : ...",
            ans: "Isolasi : Penularan",
            opts: cleanAndValidateOptions([
                { text: "Isolasi : Penularan", score: 1 },
                { text: "Evakuasi : Gempa", score: 0 },
                { text: "Migrasi : Penduduk", score: 0 },
                { text: "Transmigrasi : Lahan", score: 0 },
                { text: "Urbanisasi : Kota", score: 0 }
            ]),
            exp: "Hubungan tindakan pembatasan untuk mencegah penyebaran: <strong>Karantina</strong> dilakukan untuk mencegah meluasnya <strong>wabah</strong>, sebagaimana <strong>isolasi</strong> dilakukan untuk mencegah terjadinya <strong>penularan</strong>.",
            cat: "TIU - Verbal (Analogi)"
        },
        {
            type: "BINARY",
            q: "<strong>SILOGISME:</strong><br>Premis 1: Sebagian buku di lemari arsip adalah laporan keuangan tahun 2025.<br>Premis 2: Semua laporan keuangan tahun 2025 telah diaudit oleh inspektorat daerah.<br>Simpulan yang paling tepat adalah...",
            ans: "Sebagian buku di lemari arsip telah diaudit oleh inspektorat daerah.",
            opts: cleanAndValidateOptions([
                { text: "Sebagian buku di lemari arsip telah diaudit oleh inspektorat daerah.", score: 1 },
                { text: "Semua buku di lemari arsip adalah laporan keuangan tahun 2025.", score: 0 },
                { text: "Semua buku yang diaudit inspektorat disimpan di lemari arsip.", score: 0 },
                { text: "Tidak ada buku di lemari arsip yang telah diaudit oleh inspektorat.", score: 0 },
                { text: "Sebagian laporan keuangan tahun 2025 belum diaudit inspektorat.", score: 0 }
            ]),
            exp: "Dengan rumus silogisme \\( \\exists x (B(x) \\land K(x)) \\) dan \\( \\forall x (K(x) \\rightarrow A(x)) \\), maka disimpulkan \\( \\exists x (B(x) \\land A(x)) \\) (sebagian buku di lemari arsip telah diaudit).",
            cat: "TIU - Verbal (Silogisme)"
        },
        {
            type: "BINARY",
            q: "<strong>ANALOGI:</strong><br>HIPOTESIS : PENELITIAN = ... : ...",
            ans: "Premis : Silogisme",
            opts: cleanAndValidateOptions([
                { text: "Premis : Silogisme", score: 1 },
                { text: "Simpulan : Masalah", score: 0 },
                { text: "Daftar pustaka : Judul", score: 0 },
                { text: "Lampiran : Abstrak", score: 0 },
                { text: "Sampul : Halaman", score: 0 }
            ]),
            exp: "Hubungan dasar pijakan awal dalam suatu proses penalaran/kajian: <strong>Hipotesis</strong> merupakan dugaan dasar yang diuji dalam <strong>penelitian</strong>, sebagaimana <strong>premis</strong> merupakan pernyataan dasar yang diolah dalam <strong>silogisme</strong>.",
            cat: "TIU - Verbal (Analogi)"
        },
        {
            type: "BINARY",
            q: "<strong>SILOGISME:</strong><br>Premis 1: Jika guru memberikan umpan balik yang konstruktif, maka motivasi belajar siswa meningkat.<br>Premis 2: Jika motivasi belajar siswa meningkat, maka suasana kelas menjadi kondusif.<br>Premis 3: Guru memberikan umpan balik yang konstruktif kepada seluruh siswa.<br>Simpulan yang paling sah adalah...",
            ans: "Suasana kelas menjadi kondusif.",
            opts: cleanAndValidateOptions([
                { text: "Suasana kelas menjadi kondusif.", score: 1 },
                { text: "Motivasi belajar siswa menurun meskipun mendapat umpan balik.", score: 0 },
                { text: "Suasana kelas menjadi kondusif tanpa adanya motivasi belajar siswa.", score: 0 },
                { text: "Guru tidak perlu memberikan umpan balik apabila kelas sudah kondusif.", score: 0 },
                { text: "Sebagian siswa tidak menerima umpan balik yang konstruktif.", score: 0 }
            ]),
            exp: "Dari rantai implikasi \\( p \\rightarrow q \\) dan \\( q \\rightarrow r \\), diketahui \\( p \\) benar (guru memberikan umpan balik konstruktif). Maka melalui dua kali penerapan <em>Modus Ponens</em> diperoleh simpulan akhir \\( r \\) (suasana kelas menjadi kondusif).",
            cat: "TIU - Verbal (Silogisme)"
        },
        {
            type: "BINARY",
            q: "<strong>ANALOGI:</strong><br>KATALISATOR : REAKSI = ... : ...",
            ans: "Motivator : Semangat",
            opts: cleanAndValidateOptions([
                { text: "Motivator : Semangat", score: 1 },
                { text: "Inhibitor : Kecepatan", score: 0 },
                { text: "Konduktor : Hambatan", score: 0 },
                { text: "Isolator : Listrik", score: 0 },
                { text: "Moderator : Konflik", score: 0 }
            ]),
            exp: "Hubungan pemacu percepatan/peningkatan: <strong>Katalisator</strong> berfungsi mempercepat laju <strong>reaksi</strong> kimia, sebagaimana <strong>motivator</strong> berfungsi meningkatkan dan memacu <strong>semangat</strong> seseorang.",
            cat: "TIU - Verbal (Analogi)"
        },
        {
            type: "BINARY",
            q: "<strong>SILOGISME:</strong><br>Premis 1: Semua peserta seminar nasional pendidikan wajib melakukan registrasi ulang sebelum pukul \\( 08.00 \\) WIB.<br>Premis 2: Peserta yang terlambat melakukan registrasi ulang tidak mendapatkan paket seminar cetak.<br>Premis 3: Rendra adalah peserta seminar nasional yang baru tiba di meja panitia pukul \\( 08.30 \\) WIB.<br>Simpulan yang paling tepat adalah...",
            ans: "Rendra tidak mendapatkan paket seminar cetak.",
            opts: cleanAndValidateOptions([
                { text: "Rendra tidak mendapatkan paket seminar cetak.", score: 1 },
                { text: "Rendra tetap mendapatkan paket seminar cetak karena sudah mendaftar daring.", score: 0 },
                { text: "Semua peserta seminar nasional tidak mendapatkan paket seminar cetak.", score: 0 },
                { text: "Panitia memperpanjang waktu registrasi ulang hingga pukul \\( 09.00 \\) WIB.", score: 0 },
                { text: "Rendra bukan merupakan peserta seminar nasional pendidikan.", score: 0 }
            ]),
            exp: "Rendra tiba pukul \\( 08.30 \\) WIB (melewati batas pukul \\( 08.00 \\) WIB), sehingga Rendra termasuk kategori peserta yang terlambat registrasi ulang dan konsekuensinya tidak mendapatkan paket seminar cetak.",
            cat: "TIU - Verbal (Silogisme)"
        },
        {
            type: "BINARY",
            q: "<strong>ANALOGI:</strong><br>APOTEKER : RESEP = ... : ...",
            ans: "Koki : Menu",
            opts: cleanAndValidateOptions([
                { text: "Koki : Menu", score: 1 },
                { text: "Dokter : Pasien", score: 0 },
                { text: "Perawat : Rumah sakit", score: 0 },
                { text: "Kasir : Nota", score: 0 },
                { text: "Kurir : Paket", score: 0 }
            ]),
            exp: "Hubungan profesi peracik dan panduan takaran pembuatannya: <strong>Apoteker</strong> meracik obat berdasarkan <strong>resep</strong>, sebagaimana <strong>koki</strong> mengolah masakan berdasarkan daftar/panduan <strong>menu</strong>.",
            cat: "TIU - Verbal (Analogi)"
        },
        {
            type: "BINARY",
            q: "<strong>SILOGISME:</strong><br>Premis 1: Tidak ada buah apel yang rasanya asin.<br>Premis 2: Sebagian buah di keranjang meja guru adalah buah apel.<br>Simpulan yang pasti benar adalah...",
            ans: "Sebagian buah di keranjang meja guru rasanya tidak asin.",
            opts: cleanAndValidateOptions([
                { text: "Sebagian buah di keranjang meja guru rasanya tidak asin.", score: 1 },
                { text: "Semua buah di keranjang meja guru adalah buah apel.", score: 0 },
                { text: "Semua buah di keranjang meja guru rasanya tidak asin.", score: 0 },
                { text: "Sebagian buah apel di keranjang rasanya asin.", score: 0 },
                { text: "Tidak ada buah di keranjang meja guru yang rasanya manis.", score: 0 }
            ]),
            exp: "Buah yang merupakan buah apel di dalam keranjang pasti tidak berasa asin. Karena apel hanya sebagian dari isi keranjang, maka simpulan yang valid adalah sebagian buah di keranjang rasanya tidak asin.",
            cat: "TIU - Verbal (Silogisme)"
        },
        {
            type: "BINARY",
            q: "<strong>ANALOGI:</strong><br>KRONOLOGI : WAKTU = ... : ...",
            ans: "Topografi : Wilayah",
            opts: cleanAndValidateOptions([
                { text: "Topografi : Wilayah", score: 1 },
                { text: "Biografi : Jabatan", score: 0 },
                { text: "Bibliografi : Penerbit", score: 0 },
                { text: "Demografi : Iklim", score: 0 },
                { text: "Kartografi : Angka", score: 0 }
            ]),
            exp: "Hubungan pemetaan/urutan dan aspek dasarnya: <strong>Kronologi</strong> adalah urutan peristiwa berdasarkan dimensi <strong>waktu</strong>, sebagaimana <strong>topografi</strong> adalah pemetaan bentuk permukaan berdasarkan dimensi <strong>wilayah</strong>.",
            cat: "TIU - Verbal (Analogi)"
        },
        {
            type: "BINARY",
            q: "<strong>SILOGISME:</strong><br>Premis 1: Setiap sekolah penggerak menerapkan pembelajaran berdiferensiasi sesuai kebutuhan murid.<br>Premis 2: Sekolah yang menerapkan pembelajaran berdiferensiasi mampu memfasilitasi keragaman gaya belajar siswa.<br>Premis 3: SMP Negeri Nusantara merupakan salah satu sekolah penggerak di provinsi ini.<br>Simpulan yang paling tepat adalah...",
            ans: "SMP Negeri Nusantara mampu memfasilitasi keragaman gaya belajar siswa.",
            opts: cleanAndValidateOptions([
                { text: "SMP Negeri Nusantara mampu memfasilitasi keragaman gaya belajar siswa.", score: 1 },
                { text: "Hanya SMP Negeri Nusantara yang menerapkan pembelajaran berdiferensiasi.", score: 0 },
                { text: "Semua sekolah di provinsi ini adalah sekolah penggerak.", score: 0 },
                { text: "SMP Negeri Nusantara tidak memfasilitasi keragaman gaya belajar siswa.", score: 0 },
                { text: "Pembelajaran berdiferensiasi hanya berlaku bagi siswa berprestasi.", score: 0 }
            ]),
            exp: "Dengan penalaran deduktif transitif: SMP Negeri Nusantara adalah sekolah penggerak \\( \\rightarrow \\) menerapkan pembelajaran berdiferensiasi \\( \\rightarrow \\) mampu memfasilitasi keragaman gaya belajar siswa.",
            cat: "TIU - Verbal (Silogisme)"
        }
    ];

    soalverbal.forEach((item) => {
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

    const soalnumerik = [
        {
            type: "BINARY",
            q: "<strong>DERET ANGKA:</strong><br>Tentukan dua suku berikutnya dari barisan bilangan berikut:<br>\\( 3, 7, 15, 31, 63, \\dots, \\dots \\)",
            ans: "\\( 127 \\) dan \\( 255 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 127 \\) dan \\( 255 \\)", score: 1 },
                { text: "\\( 125 \\) dan \\( 251 \\)", score: 0 },
                { text: "\\( 126 \\) dan \\( 252 \\)", score: 0 },
                { text: "\\( 129 \\) dan \\( 257 \\)", score: 0 },
                { text: "\\( 120 \\) dan \\( 240 \\)", score: 0 }
            ]),
            exp: "Pola barisan memenuhi rumus suku ke-\\( n \\): \\( U_n = 2^{n+1} - 1 \\) atau \\( U_{n} = 2U_{n-1} + 1 \\).<br>Suku ke-\\( 6 \\): \\( 2(63) + 1 = 127 \\).<br>Suku ke-\\( 7 \\): \\( 2(127) + 1 = 255 \\).",
            cat: "TIU - Numerik (Deret)"
        },
        {
            type: "BINARY",
            q: "<strong>ALJABAR EKSAK:</strong><br>Hitunglah nilai eksak dari bentuk aljabar berikut:<br>\\( \\frac{2027^2 - 2023^2}{2027 + 2023} \\)",
            ans: "\\( 4 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 4 \\)", score: 1 },
                { text: "\\( 2 \\)", score: 0 },
                { text: "\\( 8 \\)", score: 0 },
                { text: "\\( 4050 \\)", score: 0 },
                { text: "\\( 16 \\)", score: 0 }
            ]),
            exp: "Gunakan identitas selisih dua kuadrat \\( a^2 - b^2 = (a - b)(a + b) \\):<br>\\( \\frac{(2027 - 2023)(2027 + 2023)}{2027 + 2023} = 2027 - 2023 = 4 \\).",
            cat: "TIU - Numerik (Aljabar)"
        },
        {
            type: "BINARY",
            q: "<strong>ARITMETIKA SOSIAL:</strong><br>Sebuah koperasi guru membeli \\( 40 \\) rim kertas HVS dengan harga total \\( \\text{Rp}2.000.000,00 \\). Jika seluruh kertas tersebut dijual kembali dengan keuntungan \\( 15\\% \\), berapakah harga jual per rim kertas tersebut?",
            ans: "\\( \\text{Rp}57.500,00 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( \\text{Rp}57.500,00 \\)", score: 1 },
                { text: "\\( \\text{Rp}55.000,00 \\)", score: 0 },
                { text: "\\( \\text{Rp}52.500,00 \\)", score: 0 },
                { text: "\\( \\text{Rp}60.000,00 \\)", score: 0 },
                { text: "\\( \\text{Rp}56.000,00 \\)", score: 0 }
            ]),
            exp: "Harga beli per rim: \\( \\frac{\\text{Rp}2.000.000,00}{40} = \\text{Rp}50.000,00 \\).<br>Keuntungan \\( 15\\% \\): \\( \\frac{15}{100} \\times \\text{Rp}50.000,00 = \\text{Rp}7.500,00 \\).<br>Harga jual per rim: \\( \\text{Rp}50.000,00 + \\text{Rp}7.500,00 = \\text{Rp}57.500,00 \\).",
            cat: "TIU - Numerik (Aritmetika)"
        },
        {
            type: "BINARY",
            q: "<strong>DERET FIBONACCI VARIASI:</strong><br>Tentukan bilangan yang tepat untuk melengkapi titik-titik berikut:<br>\\( 2, 3, 5, 8, 13, 21, \\dots, 55 \\)",
            ans: "\\( 34 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 34 \\)", score: 1 },
                { text: "\\( 32 \\)", score: 0 },
                { text: "\\( 35 \\)", score: 0 },
                { text: "\\( 33 \\)", score: 0 },
                { text: "\\( 36 \\)", score: 0 }
            ]),
            exp: "Barisan mengikuti aturan Fibonacci \\( U_n = U_{n-1} + U_{n-2} \\).<br>Maka suku yang hilang adalah \\( 13 + 21 = 34 \\) (dan terbukti \\( 21 + 34 = 55 \\)).",
            cat: "TIU - Numerik (Deret)"
        },
        {
            type: "BINARY",
            q: "<strong>ALJABAR EKSPONEN:</strong><br>Jika \\( 3^{2x - 1} = 243 \\), maka nilai dari \\( x^2 + 2x \\) adalah...",
            ans: "\\( 15 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 15 \\)", score: 1 },
                { text: "\\( 8 \\)", score: 0 },
                { text: "\\( 24 \\)", score: 0 },
                { text: "\\( 12 \\)", score: 0 },
                { text: "\\( 18 \\)", score: 0 }
            ]),
            exp: "Diketahui \\( 243 = 3^5 \\), sehingga \\( 3^{2x - 1} = 3^5 \\Rightarrow 2x - 1 = 5 \\Rightarrow 2x = 6 \\Rightarrow x = 3 \\).<br>Substitusikan \\( x = 3 \\): \\( 3^2 + 2(3) = 9 + 6 = 15 \\).",
            cat: "TIU - Numerik (Aljabar)"
        },
        {
            type: "BINARY",
            q: "<strong>ARITMETIKA KECEPATAN:</strong><br>Seorang ASN berangkat menuju kantor dinas sejauh \\( 45\\text{ km} \\) pada pukul \\( 06.30 \\) WIB dengan kecepatan rata-rata \\( 60\\text{ km/jam} \\). Pukul berapakah ia tiba di kantor dinas?",
            ans: "\\( 07.15 \\) WIB",
            opts: cleanAndValidateOptions([
                { text: "\\( 07.15 \\) WIB", score: 1 },
                { text: "\\( 07.20 \\) WIB", score: 0 },
                { text: "\\( 07.10 \\) WIB", score: 0 },
                { text: "\\( 07.30 \\) WIB", score: 0 },
                { text: "\\( 07.25 \\) WIB", score: 0 }
            ]),
            exp: "Waktu tempuh \\( t = \\frac{s}{v} = \\frac{45}{60}\\text{ jam} = \\frac{3}{4}\\text{ jam} = 45\\text{ menit} \\).<br>Waktu tiba: \\( 06.30 + 00.45 = 07.15 \\) WIB.",
            cat: "TIU - Numerik (Aritmetika)"
        },
        {
            type: "BINARY",
            q: "<strong>DERET LARIK DUA:</strong><br>Tentukan nilai \\( X \\) dan \\( Y \\) pada deret berikut:<br>\\( 4, 100, 9, 90, 16, 80, 25, 70, X, Y \\)",
            ans: "\\( X = 36 \\) dan \\( Y = 60 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( X = 36 \\) dan \\( Y = 60 \\)", score: 1 },
                { text: "\\( X = 34 \\) dan \\( Y = 60 \\)", score: 0 },
                { text: "\\( X = 36 \\) dan \\( Y = 65 \\)", score: 0 },
                { text: "\\( X = 35 \\) dan \\( Y = 55 \\)", score: 0 },
                { text: "\\( X = 49 \\) dan \\( Y = 60 \\)", score: 0 }
            ]),
            exp: "Larik ganjil merupakan barisan kuadrat: \\( 2^2=4, 3^2=9, 4^2=16, 5^2=25, X = 6^2 = 36 \\).<br>Larik genap berkurang \\( 10 \\): \\( 100, 90, 80, 70, Y = 60 \\).",
            cat: "TIU - Numerik (Deret)"
        },
        {
            type: "BINARY",
            q: "<strong>ALJABAR SISTEM PERSAMAAN:</strong><br>Jika \\( 2x + 3y = 19 \\) dan \\( 4x - y = 3 \\), maka nilai dari \\( 5x + 2y \\) adalah...",
            ans: "\\( 20 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 20 \\)", score: 1 },
                { text: "\\( 18 \\)", score: 0 },
                { text: "\\( 22 \\)", score: 0 },
                { text: "\\( 16 \\)", score: 0 },
                { text: "\\( 24 \\)", score: 0 }
            ]),
            exp: "Dari persamaan kedua diperoleh \\( y = 4x - 3 \\). Substitusikan ke persamaan pertama:<br>\\( 2x + 3(4x - 3) = 19 \\Rightarrow 14x - 9 = 19 \\Rightarrow 14x = 28 \\Rightarrow x = 2 \\).<br>Maka \\( y = 4(2) - 3 = 5 \\). Sehingga \\( 5(2) + 2(5) = 10 + 10 = 20 \\).",
            cat: "TIU - Numerik (Aljabar)"
        },
        {
            type: "BINARY",
            q: "<strong>ARITMETIKA PEKERJAAN (PERBANDINGAN BERBALIK NILAI):</strong><br>Renovasi gedung perpustakaan sekolah direncanakan selesai dalam \\( 24\\text{ hari} \\) oleh \\( 15\\text{ pekerja} \\). Setelah bekerja \\( 8\\text{ hari} \\), pekerjaan terhenti selama \\( 4\\text{ hari} \\). Berapa banyak pekerja tambahan yang diperlukan agar renovasi selesai tepat waktu?",
            ans: "\\( 5\\text{ pekerja} \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 5\\text{ pekerja} \\)", score: 1 },
                { text: "\\( 4\\text{ pekerja} \\)", score: 0 },
                { text: "\\( 6\\text{ pekerja} \\)", score: 0 },
                { text: "\\( 3\\text{ pekerja} \\)", score: 0 },
                { text: "\\( 20\\text{ pekerja} \\)", score: 0 }
            ]),
            exp: "Sisa waktu rencana: \\( 24 - 8 = 16\\text{ hari} \\). Sisa waktu efektif setelah libur: \\( 16 - 4 = 12\\text{ hari} \\).<br>\\( 15 \\times 16 = P_{\\text{total}} \\times 12 \\Rightarrow P_{\\text{total}} = \\frac{240}{12} = 20\\text{ pekerja} \\).<br>Tambahan pekerja: \\( 20 - 15 = 5\\text{ pekerja} \\).",
            cat: "TIU - Numerik (Aritmetika)"
        },
        {
            type: "BINARY",
            q: "Perhatikan grafik diagram lingkaran alokasi dana Bantuan Operasional Sekolah (BOS) total \\( \\text{Rp}120.000.000,00 \\) berikut:<div style='margin: 12px 0; text-align: center;'><svg width='260' height='140' viewBox='0 0 260 140' xmlns='http://www.w3.org/2000/svg'><circle cx='75' cy='70' r='55' fill='#E0E7FF' stroke='#4F46E5' stroke-width='2'/><path d='M 75 70 L 75 15 A 55 55 0 0 1 130 70 Z' fill='#4F46E5'/><path d='M 75 70 L 130 70 A 55 55 0 0 1 42.6 114.5 Z' fill='#EC4899'/><rect x='145' y='30' width='12' height='12' fill='#4F46E5'/><text x='163' y='40' fill='#1E293B' font-size='10' font-weight='bold'>Buku (25%)</text><rect x='145' y='55' width='12' height='12' fill='#EC4899'/><text x='163' y='65' fill='#1E293B' font-size='10' font-weight='bold'>Sarpras (35%)</text><rect x='145' y='80' width='12' height='12' fill='#E0E7FF' stroke='#4F46E5'/><text x='163' y='90' fill='#1E293B' font-size='10' font-weight='bold'>Operasional (Sisanya)</text></svg></div>Berapakah selisih dana antara alokasi <strong>Operasional</strong> dengan alokasi <strong>Buku</strong>?",
            ans: "\\( \\text{Rp}18.000.000,00 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( \\text{Rp}18.000.000,00 \\)", score: 1 },
                { text: "\\( \\text{Rp}12.000.000,00 \\)", score: 0 },
                { text: "\\( \\text{Rp}48.000.000,00 \\)", score: 0 },
                { text: "\\( \\text{Rp}30.000.000,00 \\)", score: 0 },
                { text: "\\( \\text{Rp}24.000.000,00 \\)", score: 0 }
            ]),
            exp: "Persentase Operasional: \\( 100\\% - (25\\% + 35\\%) = 40\\% \\).<br>Selisih persentase Operasional dan Buku: \\( 40\\% - 25\\% = 15\\% \\).<br>Nilai selisih: \\( \\frac{15}{100} \\times \\text{Rp}120.000.000,00 = \\text{Rp}18.000.000,00 \\).",
            cat: "TIU - Numerik (Aritmetika)"
        },
        {
            type: "BINARY",
            q: "<strong>DERET BERTINGKAT:</strong><br>Carilah suku ke-\\( 7 \\) dari barisan bilangan berikut:<br>\\( 5, 8, 14, 23, 35, \\dots \\)",
            ans: "\\( 68 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 68 \\)", score: 1 },
                { text: "\\( 50 \\)", score: 0 },
                { text: "\\( 65 \\)", score: 0 },
                { text: "\\( 71 \\)", score: 0 },
                { text: "\\( 62 \\)", score: 0 }
            ]),
            exp: "Selisih tingkat pertama: \\( +3, +6, +9, +12, +15, +18 \\) (kelipatan \\( 3 \\)).<br>Suku ke-\\( 6 \\): \\( 35 + 15 = 50 \\).<br>Suku ke-\\( 7 \\): \\( 50 + 18 = 68 \\).",
            cat: "TIU - Numerik (Deret)"
        },
        {
            type: "BINARY",
            q: "<strong>ALJABAR BENTUK AKAR:</strong><br>Nilai eksak dari \\( \\sqrt{75} + 2\\sqrt{48} - \\sqrt{147} \\) adalah...",
            ans: "\\( 6\\sqrt{3} \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 6\\sqrt{3} \\)", score: 1 },
                { text: "\\( 4\\sqrt{3} \\)", score: 0 },
                { text: "\\( 8\\sqrt{3} \\)", score: 0 },
                { text: "\\( 5\\sqrt{3} \\)", score: 0 },
                { text: "\\( 13\\sqrt{3} \\)", score: 0 }
            ]),
            exp: "Sederhanakan tiap bentuk akar:<br>\\( \\sqrt{75} = \\sqrt{25 \\times 3} = 5\\sqrt{3} \\)<br>\\( 2\\sqrt{48} = 2\\sqrt{16 \\times 3} = 8\\sqrt{3} \\)<br>\\( \\sqrt{147} = \\sqrt{49 \\times 3} = 7\\sqrt{3} \\)<br>Total: \\( (5 + 8 - 7)\\sqrt{3} = 6\\sqrt{3} \\).",
            cat: "TIU - Numerik (Aljabar)"
        },
        {
            type: "BINARY",
            q: "<strong>ARITMETIKA RATA-RATA GABUNGAN:</strong><br>Nilai rata-rata ujian matematika \\( 28\\text{ siswa} \\) kelas XII adalah \\( 78,5 \\). Setelah \\( 2\\text{ siswa} \\) mengikuti ujian susulan, rata-rata kelas menjadi \\( 79,0 \\). Berapakah nilai rata-rata kedua siswa yang mengikuti ujian susulan tersebut?",
            ans: "\\( 86,0 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 86,0 \\)", score: 1 },
                { text: "\\( 85,5 \\)", score: 0 },
                { text: "\\( 84,0 \\)", score: 0 },
                { text: "\\( 87,5 \\)", score: 0 },
                { text: "\\( 82,0 \\)", score: 0 }
            ]),
            exp: "Jumlah nilai awal: \\( 28 \\times 78,5 = 2198 \\).<br>Jumlah nilai akhir (\\( 30\\text{ siswa} \\)): \\( 30 \\times 79,0 = 2370 \\).<br>Jumlah nilai \\( 2\\text{ siswa} \\): \\( 2370 - 2198 = 172 \\).<br>Rata-rata \\( 2\\text{ siswa} \\): \\( \\frac{172}{2} = 86,0 \\).",
            cat: "TIU - Numerik (Aritmetika)"
        },
        {
            type: "BINARY",
            q: "<strong>DERET PECAHAN:</strong><br>Tentukan suku berikutnya dari barisan pecahan berikut:<br>\\( \\frac{1}{2}, \\frac{3}{5}, \\frac{5}{8}, \\frac{7}{11}, \\dots \\)",
            ans: "\\( \\frac{9}{14} \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( \\frac{9}{14} \\)", score: 1 },
                { text: "\\( \\frac{9}{13} \\)", score: 0 },
                { text: "\\( \\frac{8}{14} \\)", score: 0 },
                { text: "\\( \\frac{11}{14} \\)", score: 0 },
                { text: "\\( \\frac{9}{15} \\)", score: 0 }
            ]),
            exp: "Pembilang membentuk barisan ganjil (\\( +2 \\)): \\( 1, 3, 5, 7, 9 \\).<br>Penyebut membentuk barisan aritmetika (\\( +3 \\)): \\( 2, 5, 8, 11, 14 \\).<br>Jadi suku berikutnya adalah \\( \\frac{9}{14} \\).",
            cat: "TIU - Numerik (Deret)"
        },
        {
            type: "BINARY",
            q: "<strong>ALJABAR PERTIDAKSAMAAN:</strong><br>Jika \\( -3 < x < 5 \\) dan \\( -2 < y < 4 \\), maka batas nilai yang tepat untuk \\( x - y \\) adalah...",
            ans: "\\( -7 < x - y < 7 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( -7 < x - y < 7 \\)", score: 1 },
                { text: "\\( -1 < x - y < 1 \\)", score: 0 },
                { text: "\\( -5 < x - y < 9 \\)", score: 0 },
                { text: "\\( -7 < x - y < 1 \\)", score: 0 },
                { text: "\\( -1 < x - y < 7 \\)", score: 0 }
            ]),
            exp: "Nilai minimum \\( x - y \\) diperoleh saat \\( x \\) minimum dan \\( y \\) maksimum: \\( -3 - 4 = -7 \\).<br>Nilai maksimum \\( x - y \\) diperoleh saat \\( x \\) maksimum dan \\( y \\) minimum: \\( 5 - (-2) = 7 \\).<br>Jadi \\( -7 < x - y < 7 \\).",
            cat: "TIU - Numerik (Aljabar)"
        },
        {
            type: "BINARY",
            q: "<strong>ARITMETIKA HIMPUNAN:</strong><br>Dari \\( 45\\text{ guru} \\) yang mengikuti lokakarya, \\( 28\\text{ guru} \\) mahir menggunakan aplikasi GeoGebra, \\( 24\\text{ guru} \\) mahir menggunakan Canva Edu, dan \\( 5\\text{ guru} \\) belum menguasai keduanya. Berapa banyak guru yang mahir menggunakan kedua aplikasi tersebut?",
            ans: "\\( 12\\text{ guru} \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 12\\text{ guru} \\)", score: 1 },
                { text: "\\( 7\\text{ guru} \\)", score: 0 },
                { text: "\\( 17\\text{ guru} \\)", score: 0 },
                { text: "\\( 10\\text{ guru} \\)", score: 0 },
                { text: "\\( 15\\text{ guru} \\)", score: 0 }
            ]),
            exp: "Gunakan rumus inklusi-eksklusi: \\( n(S) = n(A) + n(B) - n(A \\cap B) + n(A \\cup B)^c \\).<br>\\( 45 = 28 + 24 - x + 5 \\Rightarrow 45 = 57 - x \\Rightarrow x = 12\\text{ guru} \\).",
            cat: "TIU - Numerik (Aritmetika)"
        },
        {
            type: "BINARY",
            q: "<strong>DERET HURUF & ANGKA:</strong><br>Tentukan pasangan yang tepat untuk melengkapi pola berikut:<br>\\( A, 2, C, 6, F, 12, J, 20, \\dots, \\dots \\)",
            ans: "\\( O \\) dan \\( 30 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( O \\) dan \\( 30 \\)", score: 1 },
                { text: "\\( N \\) dan \\( 30 \\)", score: 0 },
                { text: "\\( O \\) dan \\( 28 \\)", score: 0 },
                { text: "\\( P \\) dan \\( 32 \\)", score: 0 },
                { text: "\\( M \\) dan \\( 26 \\)", score: 0 }
            ]),
            exp: "Urutan huruf: \\( A(1) \\xrightarrow{+2} C(3) \\xrightarrow{+3} F(6) \\xrightarrow{+4} J(10) \\xrightarrow{+5} O(15) \\).<br>Urutan angka: \\( 2 \\xrightarrow{+4} 6 \\xrightarrow{+6} 12 \\xrightarrow{+8} 20 \\xrightarrow{+10} 30 \\).",
            cat: "TIU - Numerik (Deret)"
        },
        {
            type: "BINARY",
            q: "<strong>ALJABAR KUADRAT:</strong><br>Diketahui \\( a + b = 11 \\) dan \\( ab = 24 \\). Nilai eksak dari \\( a^2 + b^2 \\) adalah...",
            ans: "\\( 73 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 73 \\)", score: 1 },
                { text: "\\( 121 \\)", score: 0 },
                { text: "\\( 97 \\)", score: 0 },
                { text: "\\( 49 \\)", score: 0 },
                { text: "\\( 65 \\)", score: 0 }
            ]),
            exp: "Gunakan penjabaran kuadrat \\( (a + b)^2 = a^2 + 2ab + b^2 \\):<br>\\( a^2 + b^2 = (a + b)^2 - 2ab = 11^2 - 2(24) = 121 - 48 = 73 \\).",
            cat: "TIU - Numerik (Aljabar)"
        },
        {
            type: "BINARY",
            q: "<strong>ARITMETIKA DISKON BERTINGKAT:</strong><br>Sebuah laptop laboratorium dijual dengan harga awal \\( \\text{Rp}10.000.000,00 \\). Toko memberikan diskon \\( 20\\% \\) dan tambahan diskon \\( 10\\% \\) untuk pembelian instansi pendidikan. Berapakah harga akhir yang harus dibayar sekolah?",
            ans: "\\( \\text{Rp}7.200.000,00 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( \\text{Rp}7.200.000,00 \\)", score: 1 },
                { text: "\\( \\text{Rp}7.000.000,00 \\)", score: 0 },
                { text: "\\( \\text{Rp}7.500.000,00 \\)", score: 0 },
                { text: "\\( \\text{Rp}6.800.000,00 \\)", score: 0 },
                { text: "\\( \\text{Rp}8.000.000,00 \\)", score: 0 }
            ]),
            exp: "Harga setelah diskon pertama \\( 20\\% \\): \\( 80\\% \\times \\text{Rp}10.000.000,00 = \\text{Rp}8.000.000,00 \\).<br>Harga setelah diskon kedua \\( 10\\% \\): \\( 90\\% \\times \\text{Rp}8.000.000,00 = \\text{Rp}7.200.000,00 \\).",
            cat: "TIU - Numerik (Aritmetika)"
        },
        {
            type: "BINARY",
            q: "Perhatikan denah taman literasi sekolah berbentuk trapesium siku-siku berikut:<div style='margin: 12px 0; text-align: center;'><svg width='260' height='120' viewBox='0 0 260 120' xmlns='http://www.w3.org/2000/svg'><polygon points='50,20 150,20 210,100 50,100' fill='#FEF3C7' stroke='#D97706' stroke-width='2'/><line x1='150' y1='20' x2='150' y2='100' stroke='#D97706' stroke-width='1.5' stroke-dasharray='4'/><text x='100' y='15' fill='#1E293B' font-size='10' font-weight='bold' text-anchor='middle'>10 m</text><text x='130' y='114' fill='#1E293B' font-size='10' font-weight='bold' text-anchor='middle'>16 m</text><text x='32' y='65' fill='#1E293B' font-size='10' font-weight='bold' text-anchor='middle'>8 m</text></svg></div>Berapakah keliling taman literasi tersebut?",
            ans: "\\( 44\\text{ m} \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 44\\text{ m} \\)", score: 1 },
                { text: "\\( 42\\text{ m} \\)", score: 0 },
                { text: "\\( 46\\text{ m} \\)", score: 0 },
                { text: "\\( 40\\text{ m} \\)", score: 0 },
                { text: "\\( 48\\text{ m} \\)", score: 0 }
            ]),
            exp: "Alas segitiga siku-siku di kanan: \\( 16 - 10 = 6\\text{ m} \\), tinggi \\( 8\\text{ m} \\).<br>Dengan Teorema Pythagoras, sisi miring \\( c = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = 10\\text{ m} \\).<br>Keliling total: \\( 10 + 16 + 8 + 10 = 44\\text{ m} \\).",
            cat: "TIU - Numerik (Aritmetika)"
        },
        {
            type: "BINARY",
            q: "<strong>DERET CAMPURAN OPERASI:</strong><br>Tentukan bilangan berikutnya pada deret:<br>\\( 4, 8, 6, 12, 10, 20, 18, \\dots \\)",
            ans: "\\( 36 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 36 \\)", score: 1 },
                { text: "\\( 16 \\)", score: 0 },
                { text: "\\( 22 \\)", score: 0 },
                { text: "\\( 34 \\)", score: 0 },
                { text: "\\( 38 \\)", score: 0 }
            ]),
            exp: "Pola operasi bergantian: \\( \\times 2, -2, \\times 2, -2, \\times 2, -2, \\times 2 \\).<br>Setelah \\( 18 \\), operasi berikutnya adalah \\( 18 \\times 2 = 36 \\).",
            cat: "TIU - Numerik (Deret)"
        },
        {
            type: "BINARY",
            q: "<strong>ALJABAR FUNGSI KOMPOSISI:</strong><br>Diketahui fungsi \\( f(x) = 3x - 4 \\) dan \\( g(x) = 2x + 1 \\). Nilai dari \\( (f \\circ g)(3) \\) adalah...",
            ans: "\\( 17 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 17 \\)", score: 1 },
                { text: "\\( 11 \\)", score: 0 },
                { text: "\\( 19 \\)", score: 0 },
                { text: "\\( 15 \\)", score: 0 },
                { text: "\\( 21 \\)", score: 0 }
            ]),
            exp: "Hitung terlebih dahulu \\( g(3) = 2(3) + 1 = 7 \\).<br>Kemudian substitusikan ke \\( f \\): \\( f(7) = 3(7) - 4 = 21 - 4 = 17 \\).",
            cat: "TIU - Numerik (Aljabar)"
        },
        {
            type: "BINARY",
            q: "<strong>ARITMETIKA PEKERJAAN BERSAMA:</strong><br>Bu Ani dapat menyelesaikan input nilai rapor dalam \\( 6\\text{ jam} \\), sedangkan Pak Budi dapat menyelesaikan pekerjaan yang sama dalam \\( 3\\text{ jam} \\). Jika keduanya bekerja sama, berapa lama waktu yang dibutuhkan?",
            ans: "\\( 2\\text{ jam} \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 2\\text{ jam} \\)", score: 1 },
                { text: "\\( 4,5\\text{ jam} \\)", score: 0 },
                { text: "\\( 1,5\\text{ jam} \\)", score: 0 },
                { text: "\\( 3\\text{ jam} \\)", score: 0 },
                { text: "\\( 2,5\\text{ jam} \\)", score: 0 }
            ]),
            exp: "Gunakan rumus gabungan laju kerja: \\( \\frac{1}{t_{\\text{gab}}} = \\frac{1}{6} + \\frac{1}{3} = \\frac{1 + 2}{6} = \\frac{3}{6} = \\frac{1}{2} \\).<br>Maka \\( t_{\\text{gab}} = 2\\text{ jam} \\).",
            cat: "TIU - Numerik (Aritmetika)"
        },
        {
            type: "BINARY",
            q: "<strong>DERET GEOMETRI:</strong><br>Suku ke-\\( 2 \\) suatu barisan geometri adalah \\( 12 \\) dan suku ke-\\( 5 \\) adalah \\( 324 \\). Suku pertama barisan tersebut adalah...",
            ans: "\\( 4 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 4 \\)", score: 1 },
                { text: "\\( 3 \\)", score: 0 },
                { text: "\\( 6 \\)", score: 0 },
                { text: "\\( 2 \\)", score: 0 },
                { text: "\\( 9 \\)", score: 0 }
            ]),
            exp: "Rasio \\( r^3 = \\frac{U_5}{U_2} = \\frac{324}{12} = 27 \\Rightarrow r = 3 \\).<br>Suku pertama \\( a = \\frac{U_2}{r} = \\frac{12}{3} = 4 \\).",
            cat: "TIU - Numerik (Deret)"
        },
        {
            type: "BINARY",
            q: "<strong>ALJABAR PERSENTASE EKSAK:</strong><br>Jika \\( 35\\% \\) dari suatu bilangan adalah \\( 84 \\), maka berapakah \\( \\frac{3}{4} \\) dari bilangan tersebut?",
            ans: "\\( 180 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 180 \\)", score: 1 },
                { text: "\\( 240 \\)", score: 0 },
                { text: "\\( 160 \\)", score: 0 },
                { text: "\\( 210 \\)", score: 0 },
                { text: "\\( 150 \\)", score: 0 }
            ]),
            exp: "Misalkan bilangan tersebut \\( N \\): \\( \\frac{35}{100} N = 84 \\Rightarrow N = \\frac{84 \\times 100}{35} = 240 \\).<br>Maka \\( \\frac{3}{4} \\times 240 = 180 \\).",
            cat: "TIU - Numerik (Aljabar)"
        },
        {
            type: "BINARY",
            q: "<strong>ARITMETIKA PERBANDINGAN UMUR:</strong><br>Lima tahun yang lalu, umur Pak Hendra adalah \\( 3 \\) kali umur anaknya. Jika jumlah umur mereka sekarang adalah \\( 58\\text{ tahun} \\), berapakah umur Pak Hendra sekarang?",
            ans: "\\( 41\\text{ tahun} \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 41\\text{ tahun} \\)", score: 1 },
                { text: "\\( 39\\text{ tahun} \\)", score: 0 },
                { text: "\\( 44\\text{ tahun} \\)", score: 0 },
                { text: "\\( 36\\text{ tahun} \\)", score: 0 },
                { text: "\\( 42\\text{ tahun} \\)", score: 0 }
            ]),
            exp: "Jumlah umur \\( 5\\text{ tahun} \\) lalu: \\( 58 - 10 = 48\\text{ tahun} \\).<br>Perbandingan \\( 5\\text{ tahun} \\) lalu \\( H : A = 3 : 1 \\), sehingga \\( H_{\\text{lalu}} = \\frac{3}{4} \\times 48 = 36\\text{ tahun} \\).<br>Umur Pak Hendra sekarang: \\( 36 + 5 = 41\\text{ tahun} \\).",
            cat: "TIU - Numerik (Aritmetika)"
        },
        {
            type: "BINARY",
            q: "<strong>DERET ARITMETIKA:</strong><br>Jumlah \\( 20 \\) suku pertama dari deret aritmetika \\( 4 + 9 + 14 + 19 + \\dots \\) adalah...",
            ans: "\\( 1.030 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 1.030 \\)", score: 1 },
                { text: "\\( 980 \\)", score: 0 },
                { text: "\\( 1.050 \\)", score: 0 },
                { text: "\\( 1.010 \\)", score: 0 },
                { text: "\\( 990 \\)", score: 0 }
            ]),
            exp: "Diketahui \\( a = 4 \\), beda \\( b = 5 \\), dan \\( n = 20 \\).<br>\\( S_{20} = \\frac{20}{2} [2(4) + (20 - 1)(5)] = 10 [8 + 95] = 10 \\times 103 = 1.030 \\).",
            cat: "TIU - Numerik (Deret)"
        },
        {
            type: "BINARY",
            q: "<strong>ALJABAR PECAHAN EKSAK:</strong><br>Hitunglah nilai eksak dari:<br>\\( \\left(1 - \\frac{1}{2}\\right)\\left(1 - \\frac{1}{3}\\right)\\left(1 - \\frac{1}{4}\\right) \\cdots \\left(1 - \\frac{1}{50}\\right) \\)",
            ans: "\\( \\frac{1}{50} \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( \\frac{1}{50} \\)", score: 1 },
                { text: "\\( \\frac{49}{50} \\)", score: 0 },
                { text: "\\( \\frac{1}{25} \\)", score: 0 },
                { text: "\\( \\frac{1}{100} \\)", score: 0 },
                { text: "\\( \\frac{2}{50} \\)", score: 0 }
            ]),
            exp: "Perkalian teleskopik: \\( \\frac{1}{2} \\times \\frac{2}{3} \\times \\frac{3}{4} \\times \\cdots \\times \\frac{49}{50} \\).<br>Semua pembilang dan penyebut berurutan saling mencoret menyisakan \\( \\frac{1}{50} \\).",
            cat: "TIU - Numerik (Aljabar)"
        },
        {
            type: "BINARY",
            q: "<strong>ARITMETIKA PELUANG:</strong><br>Dalam sebuah kotak terdapat \\( 5\\text{ spidol merah} \\), \\( 3\\text{ spidol biru} \\), dan \\( 2\\text{ spidol hitam} \\). Jika diambil \\( 2\\text{ spidol} \\) sekaligus secara acak, berapakah peluang terambilnya keduanya spidol merah?",
            ans: "\\( \\frac{2}{9} \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( \\frac{2}{9} \\)", score: 1 },
                { text: "\\( \\frac{1}{5} \\)", score: 0 },
                { text: "\\( \\frac{1}{4} \\)", score: 0 },
                { text: "\\( \\frac{5}{18} \\)", score: 0 },
                { text: "\\( \\frac{1}{3} \\)", score: 0 }
            ]),
            exp: "Banyak cara memilih \\( 2 \\) merah dari \\( 5 \\): \\( \\binom{5}{2} = \\frac{5 \\times 4}{2} = 10 \\).<br>Ruang sampel memilih \\( 2 \\) dari \\( 10 \\): \\( \\binom{10}{2} = \\frac{10 \\times 9}{2} = 45 \\).<br>Peluang: \\( P = \\frac{10}{45} = \\frac{2}{9} \\).",
            cat: "TIU - Numerik (Aritmetika)"
        },
        {
            type: "BINARY",
            q: "Perhatikan grafik batang jumlah pendaftar PPPK dan CPNS Guru pada empat kecamatan berikut:<div style='margin: 12px 0; text-align: center;'><svg width='290' height='135' viewBox='0 0 290 135' xmlns='http://www.w3.org/2000/svg'><line x1='35' y1='110' x2='275' y2='110' stroke='#334155' stroke-width='2'/><line x1='35' y1='15' x2='35' y2='110' stroke='#334155' stroke-width='2'/><rect x='50' y='50' width='35' height='60' fill='#4F46E5'/><text x='67' y='45' fill='#1E293B' font-size='9' font-weight='bold' text-anchor='middle'>120</text><text x='67' y='123' fill='#334155' font-size='9' text-anchor='middle'>Kec. A</text><rect x='105' y='35' width='35' height='75' fill='#EC4899'/><text x='122' y='30' fill='#1E293B' font-size='9' font-weight='bold' text-anchor='middle'>150</text><text x='122' y='123' fill='#334155' font-size='9' text-anchor='middle'>Kec. B</text><rect x='160' y='65' width='35' height='45' fill='#F59E0B'/><text x='177' y='60' fill='#1E293B' font-size='9' font-weight='bold' text-anchor='middle'>90</text><text x='177' y='123' fill='#334155' font-size='9' text-anchor='middle'>Kec. C</text><rect x='215' y='20' width='35' height='90' fill='#059669'/><text x='232' y='15' fill='#1E293B' font-size='9' font-weight='bold' text-anchor='middle'>180</text><text x='232' y='123' fill='#334155' font-size='9' text-anchor='middle'>Kec. D</text></svg></div>Berapakah rata-rata jumlah pendaftar dari keempat kecamatan tersebut?",
            ans: "\\( 135\\text{ orang} \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 135\\text{ orang} \\)", score: 1 },
                { text: "\\( 130\\text{ orang} \\)", score: 0 },
                { text: "\\( 140\\text{ orang} \\)", score: 0 },
                { text: "\\( 125\\text{ orang} \\)", score: 0 },
                { text: "\\( 145\\text{ orang} \\)", score: 0 }
            ]),
            exp: "Jumlah total pendaftar: \\( 120 + 150 + 90 + 180 = 540\\text{ orang} \\).<br>Rata-rata: \\( \\bar{x} = \\frac{540}{4} = 135\\text{ orang} \\).",
            cat: "TIU - Numerik (Aritmetika)"
        },
        {
            type: "BINARY",
            q: "<strong>DERET KELIPATAN & PENJUMLAHAN:</strong><br>Tentukan bilangan yang tepat untuk mengisi titik-titik:<br>\\( 1, 1, 2, 6, 24, 120, \\dots \\)",
            ans: "\\( 720 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 720 \\)", score: 1 },
                { text: "\\( 600 \\)", score: 0 },
                { text: "\\( 840 \\)", score: 0 },
                { text: "\\( 480 \\)", score: 0 },
                { text: "\\( 240 \\)", score: 0 }
            ]),
            exp: "Barisan faktorial \\( (n-1)! \\): \\( 0!=1, 1!=1, 2!=2, 3!=6, 4!=24, 5!=120, 6! = 120 \\times 6 = 720 \\).",
            cat: "TIU - Numerik (Deret)"
        },
        {
            type: "BINARY",
            q: "<strong>ALJABAR LOGARITMA EKSAK:</strong><br>Nilai eksak dari \\( ^2\\log 24 + ^2\\log 12 - ^2\\log 9 \\) adalah...",
            ans: "\\( 5 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 5 \\)", score: 1 },
                { text: "\\( 4 \\)", score: 0 },
                { text: "\\( 6 \\)", score: 0 },
                { text: "\\( 3 \\)", score: 0 },
                { text: "\\( 8 \\)", score: 0 }
            ]),
            exp: "Gunakan sifat logaritma \\( ^a\\log b + ^a\\log c - ^a\\log d = ^a\\log\\left(\\frac{b \\times c}{d}\\right) \\):<br>\\( ^2\\log\\left(\\frac{24 \\times 12}{9}\\right) = ^2\\log(8 \\times 4) = ^2\\log 32 = ^2\\log 2^5 = 5 \\).",
            cat: "TIU - Numerik (Aljabar)"
        },
        {
            type: "BINARY",
            q: "<strong>ARITMETIKA SKALA PETA:</strong><br>Jarak antara dua sekolah pada peta dengan skala \\( 1 : 250.000 \\) adalah \\( 6,4\\text{ cm} \\). Berapakah jarak sebenarnya kedua sekolah tersebut?",
            ans: "\\( 16\\text{ km} \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 16\\text{ km} \\)", score: 1 },
                { text: "\\( 1,6\\text{ km} \\)", score: 0 },
                { text: "\\( 160\\text{ km} \\)", score: 0 },
                { text: "\\( 14,5\\text{ km} \\)", score: 0 },
                { text: "\\( 18\\text{ km} \\)", score: 0 }
            ]),
            exp: "Jarak sebenarnya \\( = 6,4\\text{ cm} \\times 250.000 = 1.600.000\\text{ cm} = 16.000\\text{ m} = 16\\text{ km} \\).",
            cat: "TIU - Numerik (Aritmetika)"
        },
        {
            type: "BINARY",
            q: "<strong>DERET TIGA LARIK:</strong><br>Tentukan bilangan berikutnya pada deret:<br>\\( 10, 20, 30, 13, 25, 27, 16, 30, 24, \\dots \\)",
            ans: "\\( 19 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 19 \\)", score: 1 },
                { text: "\\( 35 \\)", score: 0 },
                { text: "\\( 21 \\)", score: 0 },
                { text: "\\( 18 \\)", score: 0 },
                { text: "\\( 20 \\)", score: 0 }
            ]),
            exp: "Terdapat tiga larik:<br>Larik 1 (suku 1, 4, 7, 10): \\( 10, 13, 16, 19 \\) (pola \\( +3 \\)).<br>Larik 2: \\( 20, 25, 30 \\) (pola \\( +5 \\)).<br>Larik 3: \\( 30, 27, 24 \\) (pola \\( -3 \\)).",
            cat: "TIU - Numerik (Deret)"
        },
        {
            type: "BINARY",
            q: "<strong>ALJABAR PERBANDINGAN KUANTITATIF:</strong><br>Diketahui \\( x > 0 \\) dan \\( y > 0 \\). Jika \\( P = \\frac{x + y}{2} \\) dan \\( Q = \\sqrt{xy} \\) dengan \\( x \\neq y \\), maka hubungan yang paling tepat antara \\( P \\) dan \\( Q \\) adalah...",
            ans: "\\( P > Q \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( P > Q \\)", score: 1 },
                { text: "\\( P < Q \\)", score: 0 },
                { text: "\\( P = Q \\)", score: 0 },
                { text: "\\( P = 2Q \\)", score: 0 },
                { text: "Hubungan \\( P \\) dan \\( Q \\) tidak dapat ditentukan", score: 0 }
            ]),
            exp: "Berdasarkan ketaksamaan rata-rata aritmetika dan geometrik (AM-GM), untuk dua bilangan positif berbeda \\( x \\neq y \\) selalu berlaku \\( \\frac{x+y}{2} > \\sqrt{xy} \\), sehingga \\( P > Q \\).",
            cat: "TIU - Numerik (Aljabar)"
        },
        {
            type: "BINARY",
            q: "<strong>ARITMETIKA BUNGA TUNGGAL:</strong><br>Seorang tenaga kependidikan menabung di koperasi sebesar \\( \\text{Rp}6.000.000,00 \\) dengan suku bunga tunggal \\( 8\\% \\) per tahun. Setelah \\( 9\\text{ bulan} \\), berapakah total tabungan beserta bunganya?",
            ans: "\\( \\text{Rp}6.360.000,00 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( \\text{Rp}6.360.000,00 \\)", score: 1 },
                { text: "\\( \\text{Rp}6.480.000,00 \\)", score: 0 },
                { text: "\\( \\text{Rp}6.300.000,00 \\)", score: 0 },
                { text: "\\( \\text{Rp}6.420.000,00 \\)", score: 0 },
                { text: "\\( \\text{Rp}6.240.000,00 \\)", score: 0 }
            ]),
            exp: "Bunga \\( 9\\text{ bulan} \\): \\( B = \\frac{9}{12} \\times \\frac{8}{100} \\times \\text{Rp}6.000.000,00 = \\frac{3}{4} \\times \\text{Rp}480.000,00 = \\text{Rp}360.000,00 \\).<br>Total tabungan: \\( \\text{Rp}6.000.000,00 + \\text{Rp}360.000,00 = \\text{Rp}6.360.000,00 \\).",
            cat: "TIU - Numerik (Aritmetika)"
        },
        {
            type: "BINARY",
            q: "<strong>DERET BILANGAN PRIMA:</strong><br>Tentukan bilangan berikutnya pada barisan:<br>\\( 4, 6, 10, 14, 22, 26, \\dots \\)",
            ans: "\\( 34 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 34 \\)", score: 1 },
                { text: "\\( 30 \\)", score: 0 },
                { text: "\\( 32 \\)", score: 0 },
                { text: "\\( 38 \\)", score: 0 },
                { text: "\\( 28 \\)", score: 0 }
            ]),
            exp: "Setiap suku merupakan hasil kali bilangan prima dengan \\( 2 \\):<br>\\( 2\\times 2=4, 2\\times 3=6, 2\\times 5=10, 2\\times 7=14, 2\\times 11=22, 2\\times 13=26 \\).<br>Bilangan prima berikutnya adalah \\( 17 \\), sehingga \\( 2 \\times 17 = 34 \\).",
            cat: "TIU - Numerik (Deret)"
        },
        {
            type: "BINARY",
            q: "<strong>ALJABAR PERSAMAAN KUADRAT:</strong><br>Jika \\( x_1 \\) dan \\( x_2 \\) adalah akar-akar persamaan kuadrat \\( 2x^2 - 10x + 7 = 0 \\), maka nilai dari \\( \\frac{1}{x_1} + \\frac{1}{x_2} \\) adalah...",
            ans: "\\( \\frac{10}{7} \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( \\frac{10}{7} \\)", score: 1 },
                { text: "\\( \\frac{7}{10} \\)", score: 0 },
                { text: "\\( -\\frac{10}{7} \\)", score: 0 },
                { text: "\\( \\frac{5}{7} \\)", score: 0 },
                { text: "\\( \\frac{10}{14} \\)", score: 0 }
            ]),
            exp: "Menurut rumus Vieta: \\( x_1 + x_2 = -\\frac{b}{a} = \\frac{10}{2} = 5 \\) dan \\( x_1 x_2 = \\frac{c}{a} = \\frac{7}{2} \\).<br>Maka \\( \\frac{1}{x_1} + \\frac{1}{x_2} = \\frac{x_1 + x_2}{x_1 x_2} = \\frac{5}{7/2} = \\frac{10}{7} \\).",
            cat: "TIU - Numerik (Aljabar)"
        },
        {
            type: "BINARY",
            q: "<strong>ARITMETIKA DEBIT & VOLUME:</strong><br>Sebuah tandon air asrama sekolah berkapasitas \\( 2.400\\text{ liter} \\) diisi melalui keran dengan debit \\( 40\\text{ liter/menit} \\). Jika pengisian dimulai pukul \\( 05.45 \\) WIB, pukul berapakah tandon penuh?",
            ans: "\\( 06.45 \\) WIB",
            opts: cleanAndValidateOptions([
                { text: "\\( 06.45 \\) WIB", score: 1 },
                { text: "\\( 06.35 \\) WIB", score: 0 },
                { text: "\\( 06.55 \\) WIB", score: 0 },
                { text: "\\( 06.25 \\) WIB", score: 0 },
                { text: "\\( 07.05 \\) WIB", score: 0 }
            ]),
            exp: "Waktu pengisian: \\( t = \\frac{V}{Q} = \\frac{2.400}{40} = 60\\text{ menit} = 1\\text{ jam} \\).<br>Waktu tandon penuh: \\( 05.45 + 01.00 = 06.45 \\) WIB.",
            cat: "TIU - Numerik (Aritmetika)"
        },
        {
            type: "BINARY",
            q: "Perhatikan bangun gabungan persegi panjang dan setengah lingkaran pada lapangan upacara berikut:<div style='margin: 12px 0; text-align: center;'><svg width='260' height='120' viewBox='0 0 260 120' xmlns='http://www.w3.org/2000/svg'><rect x='45' y='25' width='120' height='70' fill='#EEF2FF' stroke='#4F46E5' stroke-width='2'/><path d='M 165 25 A 35 35 0 0 1 165 95 Z' fill='#FCE7F3' stroke='#DB2777' stroke-width='2'/><text x='105' y='63' fill='#1E293B' font-size='10' font-weight='bold' text-anchor='middle'>20 m × 14 m</text><text x='215' y='63' fill='#831843' font-size='9' font-weight='bold'>d = 14 m</text></svg></div>Dengan menggunakan \\( \\pi = \\frac{22}{7} \\), berapakah luas total daerah yang diarsir tersebut?",
            ans: "\\( 357\\text{ m}^2 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 357\\text{ m}^2 \\)", score: 1 },
                { text: "\\( 434\\text{ m}^2 \\)", score: 0 },
                { text: "\\( 318,5\\text{ m}^2 \\)", score: 0 },
                { text: "\\( 385\\text{ m}^2 \\)", score: 0 },
                { text: "\\( 342\\text{ m}^2 \\)", score: 0 }
            ]),
            exp: "Luas persegi panjang: \\( 20 \\times 14 = 280\\text{ m}^2 \\).<br>Luas setengah lingkaran (\\( r = 7\\text{ m} \\)): \\( \\frac{1}{2} \\times \\frac{22}{7} \\times 7^2 = 77\\text{ m}^2 \\).<br>Luas total: \\( 280 + 77 = 357\\text{ m}^2 \\).",
            cat: "TIU - Numerik (Aritmetika)"
        },
        {
            type: "BINARY",
            q: "<strong>DERET SELISIH KUADRAT:</strong><br>Tentukan suku berikutnya dari barisan:<br>\\( 2, 3, 7, 16, 32, 57, \\dots \\)",
            ans: "\\( 93 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 93 \\)", score: 1 },
                { text: "\\( 89 \\)", score: 0 },
                { text: "\\( 95 \\)", score: 0 },
                { text: "\\( 82 \\)", score: 0 },
                { text: "\\( 98 \\)", score: 0 }
            ]),
            exp: "Selisih antar suku adalah bilangan kuadrat berurutan: \\( +1^2, +2^2, +3^2, +4^2, +5^2, +6^2 \\).<br>Suku berikutnya: \\( 57 + 6^2 = 57 + 36 = 93 \\).",
            cat: "TIU - Numerik (Deret)"
        },
        {
            type: "BINARY",
            q: "<strong>ALJABAR RASIO:</strong><br>Jika \\( \\frac{3x - y}{x + 2y} = \\frac{5}{4} \\), maka nilai perbandingan \\( \\frac{x}{y} \\) adalah...",
            ans: "\\( \\frac{14}{7} = 2 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( \\frac{14}{7} = 2 \\)", score: 1 },
                { text: "\\( \\frac{7}{14} = \\frac{1}{2} \\)", score: 0 },
                { text: "\\( \\frac{6}{7} \\)", score: 0 },
                { text: "\\( \\frac{3}{2} \\)", score: 0 },
                { text: "\\( \\frac{5}{2} \\)", score: 0 }
            ]),
            exp: "Kali silang persamaan: \\( 4(3x - y) = 5(x + 2y) \\Rightarrow 12x - 4y = 5x + 10y \\).<br>Kelompokkan suku sejenis: \\( 7x = 14y \\Rightarrow \\frac{x}{y} = \\frac{14}{7} = 2 \\).",
            cat: "TIU - Numerik (Aljabar)"
        },
        {
            type: "BINARY",
            q: "<strong>ARITMETIKA KOMBINATORIKA:</strong><br>Dari \\( 7\\text{ orang} \\) guru senior akan dipilih \\( 3\\text{ orang} \\) untuk menjadi Ketua, Sekretaris, dan Bendahara panitia ujian sekolah. Berapa banyak susunan pengurus yang berbeda yang dapat dibentuk?",
            ans: "\\( 210\\text{ susunan} \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 210\\text{ susunan} \\)", score: 1 },
                { text: "\\( 35\\text{ susunan} \\)", score: 0 },
                { text: "\\( 42\\text{ susunan} \\)", score: 0 },
                { text: "\\( 120\\text{ susunan} \\)", score: 0 },
                { text: "\\( 504\\text{ susunan} \\)", score: 0 }
            ]),
            exp: "Karena memperhatikan urutan jabatan, gunakan permutasi \\( P(7,3) \\):<br>\\( P(7,3) = \\frac{7!}{(7-3)!} = 7 \\times 6 \\times 5 = 210\\text{ susunan} \\).",
            cat: "TIU - Numerik (Aritmetika)"
        },
        {
            type: "BINARY",
            q: "<strong>DERET GEOMETRI TAK HINGGA:</strong><br>Jumlah tak hingga dari deret geometri \\( 36 + 24 + 16 + \\frac{32}{3} + \\dots \\) adalah...",
            ans: "\\( 108 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 108 \\)", score: 1 },
                { text: "\\( 96 \\)", score: 0 },
                { text: "\\( 112 \\)", score: 0 },
                { text: "\\( 72 \\)", score: 0 },
                { text: "\\( 120 \\)", score: 0 }
            ]),
            exp: "Diketahui \\( a = 36 \\) dan rasio \\( r = \\frac{24}{36} = \\frac{2}{3} \\).<br>\\( S_\\infty = \\frac{a}{1 - r} = \\frac{36}{1 - 2/3} = \\frac{36}{1/3} = 108 \\).",
            cat: "TIU - Numerik (Deret)"
        },
        {
            type: "BINARY",
            q: "<strong>ALJABAR NILAI MUTLAK:</strong><br>Jumlah semua nilai \\( x \\) yang memenuhi persamaan \\( |2x - 5| = 9 \\) adalah...",
            ans: "\\( 5 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 5 \\)", score: 1 },
                { text: "\\( 7 \\)", score: 0 },
                { text: "\\( -2 \\)", score: 0 },
                { text: "\\( 9 \\)", score: 0 },
                { text: "\\( 10 \\)", score: 0 }
            ]),
            exp: "Kasus 1: \\( 2x - 5 = 9 \\Rightarrow 2x = 14 \\Rightarrow x_1 = 7 \\).<br>Kasus 2: \\( 2x - 5 = -9 \\Rightarrow 2x = -4 \\Rightarrow x_2 = -2 \\).<br>Jumlah akar: \\( x_1 + x_2 = 7 + (-2) = 5 \\).",
            cat: "TIU - Numerik (Aljabar)"
        },
        {
            type: "BINARY",
            q: "<strong>ARITMETIKA KECEPATAN BERPAPASAN:</strong><br>Jarak Kota A dan Kota B adalah \\( 180\\text{ km} \\). Pada pukul \\( 07.00 \\) WIB, Pak Roni berangkat dari Kota A menuju Kota B dengan kecepatan \\( 50\\text{ km/jam} \\). Pada saat yang sama, Bu Dina berangkat dari Kota B menuju Kota A dengan kecepatan \\( 40\\text{ km/jam} \\) melalui jalan yang sama. Pukul berapakah mereka berpapasan?",
            ans: "\\( 09.00 \\) WIB",
            opts: cleanAndValidateOptions([
                { text: "\\( 09.00 \\) WIB", score: 1 },
                { text: "\\( 08.30 \\) WIB", score: 0 },
                { text: "\\( 09.30 \\) WIB", score: 0 },
                { text: "\\( 08.45 \\) WIB", score: 0 },
                { text: "\\( 10.00 \\) WIB", score: 0 }
            ]),
            exp: "Waktu berpapasan: \\( t = \\frac{s}{v_1 + v_2} = \\frac{180}{50 + 40} = \\frac{180}{90} = 2\\text{ jam} \\).<br>Mereka berpapasan pada pukul \\( 07.00 + 02.00 = 09.00 \\) WIB.",
            cat: "TIU - Numerik (Aritmetika)"
        },
        {
            type: "BINARY",
            q: "<strong>DERET POLA HURUF:</strong><br>Tentukan dua huruf berikutnya dari susunan berikut:<br>\\( Z, W, S, N, H, \\dots, \\dots \\)",
            ans: "\\( A \\) dan \\( S \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( A \\) dan \\( S \\)", score: 1 },
                { text: "\\( B \\) dan \\( T \\)", score: 0 },
                { text: "\\( A \\) dan \\( T \\)", score: 0 },
                { text: "\\( C \\) dan \\( U \\)", score: 0 },
                { text: "\\( Z \\) dan \\( R \\)", score: 0 }
            ]),
            exp: "Posisi huruf mundur bertingkat: \\( Z(26) \\xrightarrow{-3} W(23) \\xrightarrow{-4} S(19) \\xrightarrow{-5} N(14) \\xrightarrow{-6} H(8) \\xrightarrow{-7} A(1) \\).<br>Dari \\( A(1) \\) mundur \\( 8 \\) langkah (siklik \\( 26 \\)): \\( 1 - 8 + 26 = 19 \\), yaitu huruf \\( S \\).",
            cat: "TIU - Numerik (Deret)"
        },
        {
            type: "BINARY",
            q: "<strong>ALJABAR DETERMINAN MATRIKS:</strong><br>Diketahui matriks \\( A = \\begin{pmatrix} 4 & 3 \\\\ 5 & 2 \\end{pmatrix} \\) dan \\( B = \\begin{pmatrix} 1 & -2 \\\\ 3 & 4 \\end{pmatrix} \\). Nilai dari \\( \\det(A) + \\det(B) \\) adalah...",
            ans: "\\( 3 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 3 \\)", score: 1 },
                { text: "\\( 17 \\)", score: 0 },
                { text: "\\( -3 \\)", score: 0 },
                { text: "\\( 10 \\)", score: 0 },
                { text: "\\( 7 \\)", score: 0 }
            ]),
            exp: "\\( \\det(A) = (4)(2) - (3)(5) = 8 - 15 = -7 \\).<br>\\( \\det(B) = (1)(4) - (-2)(3) = 4 + 6 = 10 \\).<br>Jadi \\( \\det(A) + \\det(B) = -7 + 10 = 3 \\).",
            cat: "TIU - Numerik (Aljabar)"
        },
        {
            type: "BINARY",
            q: "<strong>ARITMETIKA CAMPURAN LARUTAN:</strong><br>Di laboratorium kimia sekolah terdapat \\( 300\\text{ mL} \\) larutan alkohol berkadar \\( 20\\% \\). Berapa mililiter alkohol murni (\\( 100\\% \\)) yang harus ditambahkan agar kadar larutan menjadi \\( 40\\% \\)?",
            ans: "\\( 100\\text{ mL} \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 100\\text{ mL} \\)", score: 1 },
                { text: "\\( 80\\text{ mL} \\)", score: 0 },
                { text: "\\( 120\\text{ mL} \\)", score: 0 },
                { text: "\\( 150\\text{ mL} \\)", score: 0 },
                { text: "\\( 60\\text{ mL} \\)", score: 0 }
            ]),
            exp: "Volume alkohol awal: \\( 20\\% \\times 300 = 60\\text{ mL} \\). Misal tambahan alkohol murni \\( x\\text{ mL} \\):<br>\\( \\frac{60 + x}{300 + x} = 0,4 \\Rightarrow 60 + x = 120 + 0,4x \\Rightarrow 0,6x = 60 \\Rightarrow x = 100\\text{ mL} \\).",
            cat: "TIU - Numerik (Aritmetika)"
        },
        {
            type: "BINARY",
            q: "<strong>DERET KUBIK VARIASI:</strong><br>Tentukan bilangan yang hilang pada barisan berikut:<br>\\( 0, 7, 26, 63, \\dots, 215 \\)",
            ans: "\\( 124 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 124 \\)", score: 1 },
                { text: "\\( 125 \\)", score: 0 },
                { text: "\\( 126 \\)", score: 0 },
                { text: "\\( 120 \\)", score: 0 },
                { text: "\\( 130 \\)", score: 0 }
            ]),
            exp: "Pola suku ke-\\( n \\) memenuhi \\( U_n = n^3 - 1 \\):<br>\\( 1^3-1=0, 2^3-1=7, 3^3-1=26, 4^3-1=63, 5^3-1 = 124, 6^3-1=215 \\).",
            cat: "TIU - Numerik (Deret)"
        },
        {
            type: "BINARY",
            q: "<strong>ALJABAR EKSAK PECAHAN BERSUSUN:</strong><br>Hitunglah nilai eksak dari bentuk pecahan berikut:<br>\\( \\frac{1}{1 + \\frac{1}{2 + \\frac{1}{3}}} \\)",
            ans: "\\( \\frac{7}{10} \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( \\frac{7}{10} \\)", score: 1 },
                { text: "\\( \\frac{10}{7} \\)", score: 0 },
                { text: "\\( \\frac{3}{10} \\)", score: 0 },
                { text: "\\( \\frac{7}{9} \\)", score: 0 },
                { text: "\\( \\frac{5}{7} \\)", score: 0 }
            ]),
            exp: "Hitung dari penyebut terbawah: \\( 2 + \\frac{1}{3} = \\frac{7}{3} \\).<br>Lalu \\( 1 + \\frac{1}{7/3} = 1 + \\frac{3}{7} = \\frac{10}{7} \\).<br>Terakhir \\( \\frac{1}{10/7} = \\frac{7}{10} \\).",
            cat: "TIU - Numerik (Aljabar)"
        },
        {
            type: "BINARY",
            q: "<strong>ARITMETIKA PERBANDINGAN SENILAI:</strong><br>Untuk menjamu \\( 36\\text{ peserta} \\) rapat dinas dibutuhkan anggaran konsumsi sebesar \\( \\text{Rp}1.260.000,00 \\). Jika jumlah peserta bertambah menjadi \\( 48\\text{ orang} \\) dengan standar konsumsi yang sama, berapakah anggaran yang diperlukan?",
            ans: "\\( \\text{Rp}1.680.000,00 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( \\text{Rp}1.680.000,00 \\)", score: 1 },
                { text: "\\( \\text{Rp}1.540.000,00 \\)", score: 0 },
                { text: "\\( \\text{Rp}1.720.000,00 \\)", score: 0 },
                { text: "\\( \\text{Rp}1.620.000,00 \\)", score: 0 },
                { text: "\\( \\text{Rp}1.800.000,00 \\)", score: 0 }
            ]),
            exp: "Biaya per peserta: \\( \\frac{\\text{Rp}1.260.000,00}{36} = \\text{Rp}35.000,00 \\).<br>Anggaran untuk \\( 48\\text{ orang} \\): \\( 48 \\times \\text{Rp}35.000,00 = \\text{Rp}1.680.000,00 \\).",
            cat: "TIU - Numerik (Aritmetika)"
        },
        {
            type: "BINARY",
            q: "<strong>DERET CAMPURAN POLA:</strong><br>Tentukan bilangan berikutnya pada deret:<br>\\( 81, 27, 30, 10, 13, \\frac{13}{3}, \\dots \\)",
            ans: "\\( \\frac{22}{3} \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( \\frac{22}{3} \\)", score: 1 },
                { text: "\\( \\frac{16}{3} \\)", score: 0 },
                { text: "\\( \\frac{13}{9} \\)", score: 0 },
                { text: "\\( 7 \\)", score: 0 },
                { text: "\\( \\frac{25}{3} \\)", score: 0 }
            ]),
            exp: "Pola operasi bergantian: \\( \\div 3, +3, \\div 3, +3, \\div 3, +3 \\).<br>Setelah \\( \\frac{13}{3} \\), operasi selanjutnya adalah \\( \\frac{13}{3} + 3 = \\frac{13 + 9}{3} = \\frac{22}{3} \\).",
            cat: "TIU - Numerik (Deret)"
        },
        {
            type: "BINARY",
            q: "<strong>ALJABAR BENTUK EKSAK:</strong><br>Diketahui \\( x - \\frac{1}{x} = 4 \\). Berapakah nilai eksak dari \\( x^2 + \\frac{1}{x^2} \\)?",
            ans: "\\( 18 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 18 \\)", score: 1 },
                { text: "\\( 14 \\)", score: 0 },
                { text: "\\( 16 \\)", score: 0 },
                { text: "\\( 20 \\)", score: 0 },
                { text: "\\( 12 \\)", score: 0 }
            ]),
            exp: "Kuadratkan kedua ruas: \\( \\left(x - \\frac{1}{x}\\right)^2 = 4^2 \\Rightarrow x^2 - 2(x)\\left(\\frac{1}{x}\\right) + \\frac{1}{x^2} = 16 \\).<br>\\( x^2 - 2 + \\frac{1}{x^2} = 16 \\Rightarrow x^2 + \\frac{1}{x^2} = 18 \\).",
            cat: "TIU - Numerik (Aljabar)"
        },
        {
            type: "BINARY",
            q: "<strong>ARITMETIKA GEOMETRI RUANG:</strong><br>Sebuah bak penampungan air berbentuk balok dengan ukuran panjang \\( 1,5\\text{ m} \\), lebar \\( 1\\text{ m} \\), dan tinggi \\( 0,8\\text{ m} \\) terisi air sebanyak \\( \\frac{3}{4} \\) bagian. Berapa liter volume air di dalam bak tersebut?",
            ans: "\\( 900\\text{ liter} \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 900\\text{ liter} \\)", score: 1 },
                { text: "\\( 1.200\\text{ liter} \\)", score: 0 },
                { text: "\\( 800\\text{ liter} \\)", score: 0 },
                { text: "\\( 950\\text{ liter} \\)", score: 0 },
                { text: "\\( 750\\text{ liter} \\)", score: 0 }
            ]),
            exp: "Volume penuh bak: \\( 1,5 \\times 1 \\times 0,8 = 1,2\\text{ m}^3 = 1.200\\text{ liter} \\).<br>Volume air \\( \\frac{3}{4} \\) bagian: \\( \\frac{3}{4} \\times 1.200 = 900\\text{ liter} \\).",
            cat: "TIU - Numerik (Aritmetika)"
        },
        {
            type: "BINARY",
            q: "<strong>DERET ARITMETIKA TINGKAT DUA:</strong><br>Tentukan nilai suku ke-\\( 8 \\) dari barisan:<br>\\( 3, 7, 13, 21, 31, \\dots \\)",
            ans: "\\( 73 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 73 \\)", score: 1 },
                { text: "\\( 57 \\)", score: 0 },
                { text: "\\( 63 \\)", score: 0 },
                { text: "\\( 43 \\)", score: 0 },
                { text: "\\( 81 \\)", score: 0 }
            ]),
            exp: "Rumus suku ke-\\( n \\): \\( U_n = n^2 + n + 1 \\).<br>Cek: \\( U_1=3, U_2=7, U_3=13, U_4=21, U_5=31 \\).<br>Maka \\( U_8 = 8^2 + 8 + 1 = 64 + 8 + 1 = 73 \\).",
            cat: "TIU - Numerik (Deret)"
        },
        {
            type: "BINARY",
            q: "<strong>ALJABAR LOGIKA KUANTITATIF:</strong><br>Jika \\( p = 33\\frac{1}{3}\\% \\times 270 \\) dan \\( q = \\frac{3}{8} \\times 240 \\), maka hubungan yang benar antara \\( p \\) dan \\( q \\) adalah...",
            ans: "\\( p = q \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( p = q \\)", score: 1 },
                { text: "\\( p > q \\)", score: 0 },
                { text: "\\( p < q \\)", score: 0 },
                { text: "\\( p = q + 10 \\)", score: 0 },
                { text: "\\( 2p = q \\)", score: 0 }
            ]),
            exp: "Ingat \\( 33\\frac{1}{3}\\% = \\frac{1}{3} \\), sehingga \\( p = \\frac{1}{3} \\times 270 = 90 \\).<br>Sementara \\( q = \\frac{3}{8} \\times 240 = 3 \\times 30 = 90 \\).<br>Jadi \\( p = q \\).",
            cat: "TIU - Numerik (Aljabar)"
        },
        {
            type: "BINARY",
            q: "<strong>ARITMETIKA KONVERSI SATUAN & WAKTU:</strong><br>Sebuah mesin fotokopi tata usaha sekolah mampu mencetak \\( 45\\text{ lembar} \\) dokumen setiap \\( 30\\text{ detik} \\). Berapa banyak dokumen yang dapat dicetak selama \\( 12\\text{ menit} \\)?",
            ans: "\\( 1.080\\text{ lembar} \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 1.080\\text{ lembar} \\)", score: 1 },
                { text: "\\( 540\\text{ lembar} \\)", score: 0 },
                { text: "\\( 900\\text{ lembar} \\)", score: 0 },
                { text: "\\( 1.200\\text{ lembar} \\)", score: 0 },
                { text: "\\( 960\\text{ lembar} \\)", score: 0 }
            ]),
            exp: "Kecepatan per menit: \\( 45 \\times 2 = 90\\text{ lembar/menit} \\).<br>Selama \\( 12\\text{ menit} \\): \\( 90 \\times 12 = 1.080\\text{ lembar} \\).",
            cat: "TIU - Numerik (Aritmetika)"
        },
        {
            type: "BINARY",
            q: "<strong>DERET KOMBINASI DUA POLA:</strong><br>Tentukan bilangan berikutnya pada deret:<br>\\( 12, 15, 13, 17, 14, 19, 15, \\dots \\)",
            ans: "\\( 21 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( 21 \\)", score: 1 },
                { text: "\\( 16 \\)", score: 0 },
                { text: "\\( 20 \\)", score: 0 },
                { text: "\\( 22 \\)", score: 0 },
                { text: "\\( 18 \\)", score: 0 }
            ]),
            exp: "Larik ganjil: \\( 12, 13, 14, 15 \\) (pola \\( +1 \\)).<br>Larik genap: \\( 15, 17, 19, 21 \\) (pola \\( +2 \\)).",
            cat: "TIU - Numerik (Deret)"
        },
        {
            type: "BINARY",
            q: "<strong>ALJABAR SISTEM TIGA VARIABEL:</strong><br>Harga \\( 2\\text{ spidol} \\), \\( 1\\text{ penghapus papan} \\), dan \\( 1\\text{ penggaris} \\) adalah \\( \\text{Rp}23.000,00 \\). Harga \\( 1\\text{ spidol} \\), \\( 2\\text{ penghapus papan} \\), dan \\( 1\\text{ penggaris} \\) adalah \\( \\text{Rp}22.000,00 \\). Sedangkan harga \\( 1\\text{ spidol} \\), \\( 1\\text{ penghapus papan} \\), dan \\( 2\\text{ penggaris} \\) adalah \\( \\text{Rp}19.000,00 \\). Berapakah harga \\( 1\\text{ spidol} + 1\\text{ penghapus papan} + 1\\text{ penggaris} \\)?",
            ans: "\\( \\text{Rp}16.000,00 \\)",
            opts: cleanAndValidateOptions([
                { text: "\\( \\text{Rp}16.000,00 \\)", score: 1 },
                { text: "\\( \\text{Rp}15.000,00 \\)", score: 0 },
                { text: "\\( \\text{Rp}18.000,00 \\)", score: 0 },
                { text: "\\( \\text{Rp}14.000,00 \\)", score: 0 },
                { text: "\\( \\text{Rp}17.000,00 \\)", score: 0 }
            ]),
            exp: "Jumlahkan ketiga persamaan:<br>\\( (2s + p + g) + (s + 2p + g) + (s + p + 2g) = 23.000 + 22.000 + 19.000 \\)<br>\\( 4(s + p + g) = 64.000 \\Rightarrow s + p + g = \\frac{64.000}{4} = \\text{Rp}16.000,00 \\).",
            cat: "TIU - Numerik (Aljabar)"
        }
    ];

    soalnumerik.forEach((item) => {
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
    
    //numerik looping
    for (let a = 15; a <= 40; a++) {
        let b = a - 5;
        let qText = `Hitunglah nilai eksak dari persamaan aritmetika berikut: \\( X = ${a}^2 - ${b}^2 \\)!`;
        if (!questionTracker.has(qText)) {
            questionTracker.add(qText);
            let val = (a - b) * (a + b);
            let correctAns = `\\( ${val} \\)`;
            bank.push({
                id: idCounter++,
                type: "BINARY",
                q: qText,
                ans: correctAns,
                opts: cleanAndValidateOptions([
                    { text: correctAns, score: 1 },
                    { text: `\\( ${val + 10} \\)`, score: 0 },
                    { text: `\\( ${val - 15} \\)`, score: 0 },
                    { text: `\\( ${val * 2} \\)`, score: 0 },
                    { text: `\\( ${val + 25} \\)`, score: 0 }
                ]),
                exp: `Gunakan rumus identitas eksak \\( a^2 - b^2 = (a-b)(a+b) \\). Maka \\( (${a} - ${b})(${a} + ${b}) = 5 \\times ${a+b} = ${val} \\).`,
                maxScore: 1,
                cat: "TIU - Numerik (Persamaan Kuadrat)"
            });
        }
    }

    for (let start = 3; start <= 30; start += 3) {
        for (let diff = 4; diff <= 10; diff += 2) {
            let n1 = start;
            let n2 = n1 + diff;
            let n3 = n2 + diff;
            let n4 = n3 + diff;
            let nextVal = n4 + diff;
            let qText = `Tentukan angka berikutnya dari barisan deret angka berikut: \\( ${n1}, ${n2}, ${n3}, ${n4}, \\dots \\)!`;
            if (!questionTracker.has(qText)) {
                questionTracker.add(qText);
                let correctAns = `\\( ${nextVal} \\)`;
                bank.push({
                    id: idCounter++,
                    type: "BINARY",
                    q: qText,
                    ans: correctAns,
                    opts: cleanAndValidateOptions([
                        { text: correctAns, score: 1 },
                        { text: `\\( ${nextVal + 2} \\)`, score: 0 },
                        { text: `\\( ${nextVal - 3} \\)`, score: 0 },
                        { text: `\\( ${nextVal + diff} \\)`, score: 0 },
                        { text: `\\( ${nextVal - 1} \\)`, score: 0 }
                    ]),
                    exp: `Pola deret memiliki beda konstan \\( b = +${diff} \\). Sehingga suku berikutnya adalah \\( ${n4} + ${diff} = ${nextVal} \\).`,
                    maxScore: 1,
                    cat: "TIU - Numerik (Deret)"
                });
            }
        }
    }

    for (let v = 40; v <= 90; v += 10) {
        for (let t = 2; t <= 6; t++) {
            let s = v * t;
            let qText = `Sebuah mobil dinas bergerak dengan kecepatan rata-rata \\( v = ${v} \\text{ km/jam} \\) selama \\( t = ${t} \\text{ jam} \\). Jarak total \\( S \\) yang ditempuh adalah...`;
            if (!questionTracker.has(qText)) {
                questionTracker.add(qText);
                let correctAns = `\\( ${s} \\text{ km} \\)`;
                bank.push({
                    id: idCounter++,
                    type: "BINARY",
                    q: qText,
                    ans: correctAns,
                    opts: cleanAndValidateOptions([
                        { text: correctAns, score: 1 },
                        { text: `\\( ${s + 20} \\text{ km} \\)`, score: 0 },
                        { text: `\\( ${s - 15} \\text{ km} \\)`, score: 0 },
                        { text: `\\( ${s + 40} \\text{ km} \\)`, score: 0 },
                        { text: `\\( ${s - 30} \\text{ km} \\)`, score: 0 }
                    ]),
                    exp: `Rumus fisika/aritmetika dasar: \\( S = v \\times t \\). Maka \\( S = ${v} \\times ${t} = ${s} \\text{ km} \\).`,
                    maxScore: 1,
                    cat: "TIU - Numerik (Aritmetika Dasar)"
                });
            }
        }
    }

            const soalfigural = [
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Analogi)",
                    q: `Perhatikan pasangan gambar berikut. Jika segitiga samasisi di dalam lingkaran berubah menjadi persegi di luar lingkaran, maka hubungan yang sepadan untuk segilima beraturan di dalam belah ketupat adalah...
                    <div class="figural-svg-box">
                        <svg width="360" height="80" viewBox="0 0 360 80">
                            <circle cx="40" cy="40" r="28" fill="none" stroke="#334155" stroke-width="2.5"/>
                            <polygon points="40,20 23,50 57,50" fill="#4f46e5"/>
                            <text x="82" y="45" font-size="20" font-weight="bold" fill="#64748b">→</text>
                            <rect x="115" y="14" width="52" height="52" fill="none" stroke="#334155" stroke-width="2.5"/>
                            <circle cx="141" cy="40" r="16" fill="#4f46e5"/>
                            <text x="185" y="45" font-size="20" font-weight="bold" fill="#0f172a">::</text>
                            <polygon points="240,10 270,40 240,70 210,40" fill="none" stroke="#334155" stroke-width="2.5"/>
                            <polygon points="240,24 255,35 249,53 231,53 225,35" fill="#ec4899"/>
                            <text x="285" y="45" font-size="20" font-weight="bold" fill="#64748b">→</text>
                            <rect x="312" y="14" width="42" height="52" rx="6" fill="#f1f5f9" stroke="#94a3b8" stroke-dasharray="4"/>
                            <text x="328" y="46" font-size="22" font-weight="bold" fill="#4f46e5">?</text>
                        </svg>
                    </div>`,
                    ans: "Segienam beraturan di luar dengan belah ketupat terarsir di dalamnya",
                    opts: cleanAndValidateOptions([
                        { text: "Segienam beraturan di luar dengan belah ketupat terarsir di dalamnya", score: 1 },
                        { text: "Segilima beraturan di luar dengan belah ketupat terarsir di dalamnya", score: 0 },
                        { text: "Belah ketupat di luar dengan segienam beraturan kosong di dalamnya", score: 0 },
                        { text: "Segempat beraturan di luar dengan segilima terarsir di dalamnya", score: 0 },
                        { text: "Lingkaran di luar dengan segienam terarsir di dalamnya", score: 0 }
                    ]),
                    exp: `Aturan transformasi analogi adalah: (1) Bangun dalam pindah ke luar dengan penambahan jumlah sisi \\( n \\rightarrow n + 1 \\) (segitiga \\( n=3 \\) menjadi persegi \\( n=4 \\), sehingga segilima \\( n=5 \\) menjadi segienam \\( n=6 \\)); (2) Bangun luar berpindah ke dalam dan menjadi terarsir penuh (belah ketupat di dalam).`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Analogi)",
                    q: `Perhatikan pola rotasi jarum penunjuk berikut. Jika jarum pada arah Utara (\\( 0^\\circ \\)) berotasi menjadi Timur Tenggara (\\( 135^\\circ \\)), maka jarum pada arah Barat (\\( 270^\\circ \\)) akan berotasi menjadi arah...
                    <div class="figural-svg-box">
                        <svg width="340" height="76" viewBox="0 0 340 76">
                            <circle cx="38" cy="38" r="26" fill="#fff" stroke="#334155" stroke-width="2"/>
                            <line x1="38" y1="38" x2="38" y2="16" stroke="#4f46e5" stroke-width="3" stroke-linecap="round"/>
                            <circle cx="38" cy="16" r="3.5" fill="#4f46e5"/>
                            <text x="76" y="43" font-size="18" font-weight="bold" fill="#64748b">→</text>
                            <circle cx="130" cy="38" r="26" fill="#fff" stroke="#334155" stroke-width="2"/>
                            <line x1="130" y1="38" x2="146" y2="54" stroke="#4f46e5" stroke-width="3" stroke-linecap="round"/>
                            <circle cx="146" cy="54" r="3.5" fill="#4f46e5"/>
                            <text x="172" y="43" font-size="18" font-weight="bold" fill="#0f172a">::</text>
                            <circle cx="226" cy="38" r="26" fill="#fff" stroke="#334155" stroke-width="2"/>
                            <line x1="226" y1="38" x2="204" y2="38" stroke="#ec4899" stroke-width="3" stroke-linecap="round"/>
                            <circle cx="204" cy="38" r="3.5" fill="#ec4899"/>
                            <text x="264" y="43" font-size="18" font-weight="bold" fill="#64748b">→</text>
                            <circle cx="308" cy="38" r="24" fill="#f1f5f9" stroke="#94a3b8" stroke-dasharray="4"/>
                            <text x="303" y="44" font-size="18" font-weight="bold" fill="#4f46e5">?</text>
                        </svg>
                    </div>`,
                    ans: "Timur Laut (sudut 45 derajat searah jarum jam dari Utara)",
                    opts: cleanAndValidateOptions([
                        { text: "Timur Laut (sudut 45 derajat searah jarum jam dari Utara)", score: 1 },
                        { text: "Barat Laut (sudut 315 derajat searah jarum jam dari Utara)", score: 0 },
                        { text: "Selatan (sudut 180 derajat searah jarum jam dari Utara)", score: 0 },
                        { text: "Barat Daya (sudut 225 derajat searah jarum jam dari Utara)", score: 0 },
                        { text: "Timur (sudut 90 derajat searah jarum jam dari Utara)", score: 0 }
                    ]),
                    exp: `Besar sudut rotasi searah jarum jam adalah \\( \\Delta \\theta = 135^\\circ - 0^\\circ = +135^\\circ \\). Diterapkan pada posisi awal \\( \\theta_0 = 270^\\circ \\) (Barat): \\( \\theta_{\\text{akhir}} = (270^\\circ + 135^\\circ) \\bmod 360^\\circ = 405^\\circ \\bmod 360^\\circ = 45^\\circ \\) (arah Timur Laut).`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Analogi)",
                    q: `Jika huruf kapital asimetris <strong>F</strong> mengalami pencerminan horizontal terhadap sumbu vertikal \\( x = 0 \\), lalu diputar \\( 180^\\circ \\), maka transformasi yang sama pada angka <strong>7</strong> menghasilkan konfigurasi...
                    <div class="figural-svg-box">
                        <svg width="330" height="72" viewBox="0 0 330 72">
                            <rect x="14" y="12" width="48" height="48" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
                            <text x="30" y="46" font-size="28" font-weight="bold" fill="#1e293b">F</text>
                            <text x="74" y="42" font-size="18" font-weight="bold" fill="#64748b">→</text>
                            <rect x="104" y="12" width="48" height="48" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
                            <g transform="translate(128,36) scale(-1,1) rotate(180)">
                                <text x="-8" y="10" font-size="28" font-weight="bold" fill="#4f46e5">F</text>
                            </g>
                            <text x="168" y="42" font-size="18" font-weight="bold" fill="#0f172a">::</text>
                            <rect x="198" y="12" width="48" height="48" rx="8" fill="#fdf2f8" stroke="#ec4899" stroke-width="2"/>
                            <text x="214" y="46" font-size="28" font-weight="bold" fill="#1e293b">7</text>
                            <text x="256" y="42" font-size="18" font-weight="bold" fill="#64748b">→</text>
                            <rect x="280" y="12" width="42" height="48" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-dasharray="4"/>
                            <text x="296" y="43" font-size="20" font-weight="bold" fill="#ec4899">?</text>
                        </svg>
                    </div>`,
                    ans: "Angka 7 terbalik secara vertikal (palang horizontal berada di bawah menghadap ke kanan)",
                    opts: cleanAndValidateOptions([
                        { text: "Angka 7 terbalik secara vertikal (palang horizontal berada di bawah menghadap ke kanan)", score: 1 },
                        { text: "Angka 7 terbalik secara vertikal dengan palang horizontal menghadap ke kiri", score: 0 },
                        { text: "Angka 7 bercermin kiri-kanan dengan palang horizontal tetap di atas", score: 0 },
                        { text: "Angka 7 diputar 90 derajat berlawanan arah jarum jam", score: 0 },
                        { text: "Angka 7 identik tanpa perubahan orientasi", score: 0 }
                    ]),
                    exp: `Komposisi pencerminan terhadap sumbu-Y \\( M_y(x,y) = (-x,y) \\) diikuti rotasi \\( R_{180^\\circ}(-x,y) = (x,-y) \\) ekuivalen dengan pencerminan terhadap sumbu horizontal \\( M_x \\). Akibatnya, bagian atas angka 7 berpindah ke bawah sementara arah kanan-kirinya tetap (palang bawah menghadap ke kanan).`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Analogi)",
                    q: `Perhatikan pasangan kotak berikut: kotak pertama berisi 2 titik hitam di kiri atas dan 1 lingkaran putih di kanan bawah, berubah menjadi 4 titik hitam di kanan atas dan 2 lingkaran putih di kiri bawah. Jika kotak ketiga berisi 3 titik hitam di kiri bawah dan 2 lingkaran putih di kanan atas, maka pasangannya adalah...`,
                    ans: "6 titik hitam di kanan bawah dan 4 lingkaran putih di kiri atas",
                    opts: cleanAndValidateOptions([
                        { text: "6 titik hitam di kanan bawah dan 4 lingkaran putih di kiri atas", score: 1 },
                        { text: "6 titik hitam di kiri atas dan 4 lingkaran putih di kanan bawah", score: 0 },
                        { text: "5 titik hitam di kanan bawah dan 3 lingkaran putih di kiri atas", score: 0 },
                        { text: "4 titik hitam di kanan atas dan 6 lingkaran putih di kiri bawah", score: 0 },
                        { text: "3 titik hitam di kanan bawah dan 2 lingkaran putih di kiri atas", score: 0 }
                    ]),
                    exp: `Terdapat dua aturan simultan: (1) Kuantitas setiap elemen dikalikan \\( 2 \\) (sehingga \\( 3 \\times 2 = 6 \\) titik hitam dan \\( 2 \\times 2 = 4 \\) lingkaran putih); (2) Posisi setiap elemen dicerminkan secara horizontal (kiri menjadi kanan, dan kanan menjadi kiri, sementara posisi atas/bawah tetap).`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Analogi)",
                    q: `Sebuah persegi dibagi menjadi 4 kuadran sama besar. Pada gambar pertama, kuadran I dan III diarsir; pada gambar kedua, hanya kuadran II dan IV yang diarsir dengan tambahan garis diagonal utama. Jika gambar ketiga mengarsir kuadran I dan II, maka gambar keempat seharusnya menampilkan...`,
                    ans: "Kuadran III dan IV terarsir disertai garis diagonal utama",
                    opts: cleanAndValidateOptions([
                        { text: "Kuadran III dan IV terarsir disertai garis diagonal utama", score: 1 },
                        { text: "Kuadran I dan II terarsir disertai garis diagonal utama", score: 0 },
                        { text: "Kuadran I dan IV terarsir tanpa garis diagonal utama", score: 0 },
                        { text: "Seluruh kuadran terarsir penuh tanpa garis diagonal", score: 0 },
                        { text: "Kuadran II dan III terarsir disertai dua garis vertikal", score: 0 }
                    ]),
                    exp: `Transformasi menggunakan komplemen himpunan arsiran \\( A' = U \\setminus A \\) disertai penambahan 1 garis diagonal utama. Komplemen dari kuadran \\( \\{\\text{I}, \\text{II}\\} \\) dalam semesta \\( \\{\\text{I}, \\text{II}, \\text{III}, \\text{IV}\\} \\) adalah kuadran \\( \\{\\text{III}, \\text{IV}\\} \\) dengan tambahan garis diagonal.`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Analogi)",
                    q: `Perhatikan jaring-jaring kubus berikut: sisi atas berlabel huruf A, sisi depan berlabel B, dan sisi kanan berlabel C. Apabila kubus digulingkan sekali ke arah depan (\\( 90^\\circ \\) ke arah pengamat), maka sisi yang berada pada posisi atas adalah...
                    <div class="figural-svg-box">
                        <svg width="160" height="90" viewBox="0 0 160 90">
                            <polygon points="45,30 85,15 125,30 85,45" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/>
                            <polygon points="45,30 85,45 85,80 45,65" fill="#fce7f3" stroke="#ec4899" stroke-width="2"/>
                            <polygon points="85,45 125,30 125,65 85,80" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
                            <text x="80" y="34" font-size="13" font-weight="bold" fill="#1e293b">A</text>
                            <text x="60" y="60" font-size="13" font-weight="bold" fill="#1e293b">B</text>
                            <text x="100" y="60" font-size="13" font-weight="bold" fill="#1e293b">C</text>
                        </svg>
                    </div>`,
                    ans: "Sisi belakang kubus (sisi yang berhadapan langsung dengan sisi B)",
                    opts: cleanAndValidateOptions([
                        { text: "Sisi belakang kubus (sisi yang berhadapan langsung dengan sisi B)", score: 1 },
                        { text: "Sisi depan kubus (sisi berlabel B)", score: 0 },
                        { text: "Sisi kanan kubus (sisi berlabel C)", score: 0 },
                        { text: "Sisi bawah kubus (sisi yang berhadapan langsung dengan sisi A)", score: 0 },
                        { text: "Sisi kiri kubus (sisi yang berhadapan langsung dengan sisi C)", score: 0 }
                    ]),
                    exp: `Ketika kubus digulingkan \\( 90^\\circ \\) ke arah depan (sumbu putar horizontal sejajar lebar kubus): sisi Atas (A) berpindah ke Depan, sisi Depan (B) berpindah ke Bawah, sisi Bawah berpindah ke Belakang, dan sisi Belakang naik menempati posisi Atas.`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Analogi)",
                    q: `Pada pasangan pertama, dua buah lingkaran saling beririsan menghasilkan \\( 3 \\) daerah terpisah. Pada pasangan kedua, dua buah persegi panjang saling berpotongan tegak lurus membentuk tanda tambah (\\( + \\)). Banyaknya daerah tertutup yang terbentuk pada konfigurasi kedua adalah...`,
                    ans: "5 daerah tertutup di dalam gabungan kedua persegi panjang",
                    opts: cleanAndValidateOptions([
                        { text: "5 daerah tertutup di dalam gabungan kedua persegi panjang", score: 1 },
                        { text: "4 daerah tertutup di dalam gabungan kedua persegi panjang", score: 0 },
                        { text: "3 daerah tertutup di dalam gabungan kedua persegi panjang", score: 0 },
                        { text: "6 daerah tertutup di dalam gabungan kedua persegi panjang", score: 0 },
                        { text: "9 daerah tertutup di dalam gabungan kedua persegi panjang", score: 0 }
                    ]),
                    exp: `Dua persegi panjang yang saling berpotongan tegak lurus membentuk tanda tambah membagi interior bangun menjadi 1 daerah pusat (irisan) dan 4 lengan di luar irisan, sehingga total terdapat \\( 1 + 4 = 5 \\) daerah tertutup.`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Analogi)",
                    q: `Sebuah panah bercabang dua di ujung atas berubah menjadi panah bercabang tiga di ujung bawah dengan warna terbalik (putih menjadi hitam). Jika gambar ketiga berupa garis vertikal dengan satu lingkaran hitam di ujung kiri, maka pasangannya adalah...`,
                    ans: "Garis vertikal dengan dua lingkaran putih di ujung kanan",
                    opts: cleanAndValidateOptions([
                        { text: "Garis vertikal dengan dua lingkaran putih di ujung kanan", score: 1 },
                        { text: "Garis vertikal dengan dua lingkaran hitam di ujung kanan", score: 0 },
                        { text: "Garis horizontal dengan dua lingkaran putih di ujung kiri", score: 0 },
                        { text: "Garis vertikal dengan satu lingkaran putih di ujung kanan", score: 0 },
                        { text: "Garis vertikal dengan tiga lingkaran putih di ujung kiri", score: 0 }
                    ]),
                    exp: `Pola transformasi meliputi 3 operasi: (1) Penambahan cabang/elemen \\( +1 \\) (dari 1 lingkaran menjadi 2 lingkaran); (2) Pembalikan posisi ujung (kiri menjadi kanan); dan (3) Inversi warna (hitam menjadi putih).`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Analogi)",
                    q: `Perhatikan analogi bangun berikut: bangun beraturan bersisi \\( 4 \\) (persegi) di dalam bangun bersisi \\( 3 \\) (segitiga) berpasangan dengan bangun bersisi \\( 5 \\) (segilima) di dalam bangun bersisi \\( 4 \\). Maka bangun bersisi \\( 6 \\) (segienam) di dalam bangun bersisi \\( 5 \\) berpasangan dengan...`,
                    ans: "Bangun bersisi 7 (heptagon) di dalam bangun bersisi 6 (heksagon)",
                    opts: cleanAndValidateOptions([
                        { text: "Bangun bersisi 7 (heptagon) di dalam bangun bersisi 6 (heksagon)", score: 1 },
                        { text: "Bangun bersisi 6 (heksagon) di dalam bangun bersisi 7 (heptagon)", score: 0 },
                        { text: "Bangun bersisi 8 (oktagon) di dalam bangun bersisi 7 (heptagon)", score: 0 },
                        { text: "Bangun bersisi 5 (pentagon) di dalam bangun bersisi 6 (heksagon)", score: 0 },
                        { text: "Bangun bersisi 7 (heptagon) di dalam bangun bersisi 8 (oktagon)", score: 0 }
                    ]),
                    exp: `Jika pasangan dinyatakan sebagai \\( (n_{\\text{dalam}}, n_{\\text{luar}}) \\), maka aturan pemetaannya adalah \\( (n_{\\text{dalam}}, n_{\\text{luar}}) \\mapsto (n_{\\text{dalam}} + 1, n_{\\text{luar}} + 1) \\). Untuk \\( (6, 5) \\), hasilnya adalah \\( (6+1, 5+1) = (7, 6) \\).`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Analogi)",
                    q: `Sebuah jam analog menunjukkan pukul 02.00, lalu pada gambar pasangannya jarum panjang dan jarum pendek membentuk sudut \\( 120^\\circ \\) pada pukul 04.00. Jika gambar ketiga menunjukkan pukul 01.30, maka perubahan sudut dengan kelipatan yang sama (\\( \\times 2 \\)) menghasilkan sudut jarum jam sebesar...`,
                    ans: "270 derajat (atau sudut terkecil sebesar 90 derajat)",
                    opts: cleanAndValidateOptions([
                        { text: "270 derajat (atau sudut terkecil sebesar 90 derajat)", score: 1 },
                        { text: "135 derajat (sudut tumpul antara kedua jarum)", score: 0 },
                        { text: "180 derajat (kedua jarum membentuk garis lurus)", score: 0 },
                        { text: "60 derajat (sudut lancip antara kedua jarum)", score: 0 },
                        { text: "150 derajat (kedua jarum berjarak lima angka)", score: 0 }
                    ]),
                    exp: `Pada pukul 02.00 sudut antar jarum adalah \\( 60^\\circ \\), dan pada pukul 04.00 menjadi \\( 120^\\circ \\) (faktor pengali \\( 2 \\)). Pada pukul 01.30 sudut terkecilnya adalah \\( |30(1) - 5{,}5(30)| = |30 - 165| = 135^\\circ \\). Jika dikalikan \\( 2 \\) menjadi \\( 270^\\circ \\), yang setara dengan sudut refleks \\( 360^\\circ - 270^\\circ = 90^\\circ \\).`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Analogi)",
                    q: `Sebuah persegi panjang dipotong sepanjang satu garis diagonal sehingga terbentuk 2 segitiga siku-siku kongruen yang digeser saling menjauh. Jika analogi ini diterapkan pada sebuah segienam beraturan yang dipotong sepanjang garis simetri terpanjangnya, maka terbentuk...`,
                    ans: "Dua trapesium sama kaki kongruen yang saling bergeser menjauh",
                    opts: cleanAndValidateOptions([
                        { text: "Dua trapesium sama kaki kongruen yang saling bergeser menjauh", score: 1 },
                        { text: "Dua segitiga samasisi kongruen yang saling bergeser menjauh", score: 0 },
                        { text: "Dua jajargenjang tidak beraturan yang saling berimpit", score: 0 },
                        { text: "Dua segilima beraturan yang saling bertolak belakang", score: 0 },
                        { text: "Empat segitiga siku-siku yang saling berpotongan di pusat", score: 0 }
                    ]),
                    exp: `Garis simetri terpanjang pada segienam beraturan menghubungkan dua titik sudut yang berhadapan (diagonal utama sepanjang \\( 2s \\)), sehingga membagi segienam tepat menjadi \\( 2 \\) buah trapesium sama kaki yang kongruen.`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Analogi)",
                    q: `Pada gambar pertama terdapat 3 garis sejajar horizontal yang dipotong oleh 1 garis vertikal sehingga terbentuk \\( 3 \\times 1 = 3 \\) titik potong. Pada gambar kedua terdapat 4 garis horizontal dipotong 2 garis vertikal (\\( 8 \\) titik potong). Maka gambar ketiga dengan 5 garis horizontal dipotong 2 garis vertikal berpasangan dengan...`,
                    ans: "6 garis horizontal dipotong 3 garis vertikal (menghasilkan 18 titik potong)",
                    opts: cleanAndValidateOptions([
                        { text: "6 garis horizontal dipotong 3 garis vertikal (menghasilkan 18 titik potong)", score: 1 },
                        { text: "5 garis horizontal dipotong 3 garis vertikal (menghasilkan 15 titik potong)", score: 0 },
                        { text: "6 garis horizontal dipotong 2 garis vertikal (menghasilkan 12 titik potong)", score: 0 },
                        { text: "7 garis horizontal dipotong 4 garis vertikal (menghasilkan 28 titik potong)", score: 0 },
                        { text: "4 garis horizontal dipotong 3 garis vertikal (menghasilkan 12 titik potong)", score: 0 }
                    ]),
                    exp: `Aturan penambahan garis adalah \\( (h, v) \\mapsto (h + 1, v + 1) \\). Untuk \\( (5, 2) \\), pasangannya adalah \\( (5+1, 2+1) = (6, 3) \\) dengan jumlah titik potong \\( 6 \\times 3 = 18 \\).`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Analogi)",
                    q: `Sebuah huruf <strong>L</strong> besar tersusun dari 4 persegi satuan kecil berwarna putih, berubah menjadi huruf <strong>L</strong> terbalik horizontal dengan 4 persegi satuan berwarna abu-abu. Jika gambar ketiga adalah huruf <strong>T</strong> tersusun dari 5 persegi satuan putih, maka pasangannya adalah...`,
                    ans: "Huruf T tetap simetris kiri-kanan tersusun dari 5 persegi satuan abu-abu",
                    opts: cleanAndValidateOptions([
                        { text: "Huruf T tetap simetris kiri-kanan tersusun dari 5 persegi satuan abu-abu", score: 1 },
                        { text: "Huruf T terbalik atas-bawah tersusun dari 5 persegi satuan abu-abu", score: 0 },
                        { text: "Huruf T diputar 90 derajat ke kanan tersusun dari 4 persegi satuan abu-abu", score: 0 },
                        { text: "Huruf T tetap simetris kiri-kanan tersusun dari 6 persegi satuan putih", score: 0 },
                        { text: "Huruf T miring 45 derajat tersusun dari 5 persegi satuan hitam", score: 0 }
                    ]),
                    exp: `Transformasi terdiri dari pencerminan horizontal \\( M_y \\) dan perubahan warna putih menjadi abu-abu. Karena huruf <strong>T</strong> memiliki sumbu simetri vertikal \\( M_y(T) = T \\), bentuknya tetap sama dengan 5 persegi satuan berwarna abu-abu.`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Analogi)",
                    q: `Sebuah lingkaran penuh dibagi menjadi 8 juring sama besar dengan 3 juring terarsir (\\( \\frac{3}{8} \\)), berpasangan dengan lingkaran yang memiliki 5 juring terarsir (\\( \\frac{5}{8} \\)). Jika lingkaran ketiga dibagi menjadi 12 juring sama besar dengan 5 juring terarsir (\\( \\frac{5}{12} \\)), maka pasangannya adalah...`,
                    ans: "Lingkaran 12 juring dengan 7 juring terarsir (proporsi 7/12)",
                    opts: cleanAndValidateOptions([
                        { text: "Lingkaran 12 juring dengan 7 juring terarsir (proporsi 7/12)", score: 1 },
                        { text: "Lingkaran 12 juring dengan 5 juring terarsir (proporsi 5/12)", score: 0 },
                        { text: "Lingkaran 12 juring dengan 8 juring terarsir (proporsi 8/12)", score: 0 },
                        { text: "Lingkaran 8 juring dengan 7 juring terarsir (proporsi 7/8)", score: 0 },
                        { text: "Lingkaran 12 juring dengan 6 juring terarsir (proporsi 6/12)", score: 0 }
                    ]),
                    exp: `Pasangan gambar menunjukkan komplemen luas arsiran terhadap \\( 1 \\) lingkaran penuh: \\( 1 - \\frac{3}{8} = \\frac{5}{8} \\). Maka komplemen dari \\( \\frac{5}{12} \\) adalah \\( 1 - \\frac{5}{12} = \\frac{7}{12} \\) (7 juring terarsir dari 12 juring).`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Analogi)",
                    q: `Perhatikan pola lipatan kertas: selembar persegi dilipat sekali tepat di tengah secara vertikal, lalu dilubangi 1 titik di tengah bagian lipatan. Ketika dibuka kembali, terlihat 2 lubang sejajar horizontal. Jika kertas dilipat dua kali (vertikal lalu horizontal) dan dilubangi 1 titik di kuadran tengah, maka saat dibuka akan terlihat...`,
                    ans: "4 lubang simetris membentuk titik-titik sudut persegi",
                    opts: cleanAndValidateOptions([
                        { text: "4 lubang simetris membentuk titik-titik sudut persegi", score: 1 },
                        { text: "2 lubang sejajar vertikal di sepanjang garis lipatan tengah", score: 0 },
                        { text: "8 lubang melingkar di sepanjang tepi kertas persegi", score: 0 },
                        { text: "3 lubang membentuk segitiga samasisi di pusat kertas", score: 0 },
                        { text: "1 lubang besar tepat di perpotongan diagonal kertas", score: 0 }
                    ]),
                    exp: `Setiap lipatan menggandakan jumlah lapisan kertas menjadi \\( 2^k \\), di mana \\( k \\) adalah banyaknya lipatan. Untuk \\( k = 2 \\) lipatan saling tegak lurus, \\( 1 \\) tusukan menghasilkan \\( 2^2 = 4 \\) lubang simetris.`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Analogi)",
                    q: `Dua vektor panah dari titik pusat masing-masing mengarah ke sudut \\( 30^\\circ \\) dan \\( 90^\\circ \\) (sudut apit \\( 60^\\circ \\)). Pada gambar pasangannya, kedua panah berotasi sehingga mengarah ke \\( 75^\\circ \\) dan \\( 135^\\circ \\). Jika gambar ketiga memiliki panah pada sudut \\( 120^\\circ \\) dan \\( 200^\\circ \\), maka gambar keempatnya memiliki panah pada sudut...`,
                    ans: "165 derajat dan 245 derajat",
                    opts: cleanAndValidateOptions([
                        { text: "165 derajat dan 245 derajat", score: 1 },
                        { text: "150 derajat dan 230 derajat", score: 0 },
                        { text: "180 derajat dan 260 derajat", score: 0 },
                        { text: "165 derajat dan 235 derajat", score: 0 },
                        { text: "145 derajat dan 225 derajat", score: 0 }
                    ]),
                    exp: `Kedua vektor mengalami rotasi kaku (rigid rotation) sebesar \\( \\Delta \\theta = 75^\\circ - 30^\\circ = +45^\\circ \\). Diterapkan pada sudut \\( 120^\\circ \\) dan \\( 200^\\circ \\) menghasilkan \\( 120^\\circ + 45^\\circ = 165^\\circ \\) dan \\( 200^\\circ + 45^\\circ = 245^\\circ \\).`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Analogi)",
                    q: `Sebuah balok pejal berlubang silinder tembus dari atas ke bawah berpasangan dengan proyeksi tampak atas berupa persegi panjang dengan lingkaran di tengahnya. Maka sebuah kerucut pejal terpotong (frustum) yang berdiri tegak berpasangan dengan proyeksi tampak atas berupa...`,
                    ans: "Dua lingkaran sepusat (konsentris) dengan jari-jari berbeda",
                    opts: cleanAndValidateOptions([
                        { text: "Dua lingkaran sepusat (konsentris) dengan jari-jari berbeda", score: 1 },
                        { text: "Satu lingkaran tunggal dengan garis tengah horizontal", score: 0 },
                        { text: "Trapesium sama kaki dengan garis tinggi di tengahnya", score: 0 },
                        { text: "Segitiga samakaki dengan alas mendatar di bagian bawah", score: 0 },
                        { text: "Dua lingkaran yang saling bersinggungan di bagian dalam", score: 0 }
                    ]),
                    exp: `Proyeksi ortogonal tampak atas dari kerucut terpancung (frustum) tegak memproyeksikan bidang tutup atas (lingkaran berjari-jari \\( r_1 \\)) dan bidang alas bawah (lingkaran berjari-jari \\( r_2 > r_1 \\)) sebagai dua lingkaran konsentris.`
                },
        
                // ================= BAGIAN B: KETIDAKSAMAAN FIGURAL (SOAL 18 - 34) =================
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Ketidaksamaan)",
                    q: `Perhatikan lima konfigurasi panah di dalam segienam berikut. Empat gambar merupakan hasil rotasi dari pola yang sama, sedangkan <strong>satu gambar berbeda</strong> karena merupakan hasil pencerminan. Manakah gambar yang berbeda tersebut?
                    <div class="figural-svg-box">
                        <svg width="390" height="74" viewBox="0 0 390 74">
                            <!-- 1 -->
                            <g transform="translate(38,37)">
                                <polygon points="0,-26 23,-13 23,13 0,26 -23,13 -23,-13" fill="none" stroke="#334155" stroke-width="2"/>
                                <line x1="0" y1="12" x2="0" y2="-12" stroke="#4f46e5" stroke-width="2.5"/>
                                <circle cx="8" cy="-6" r="3" fill="#ec4899"/>
                                <text x="-4" y="36" font-size="11" font-weight="bold" fill="#475569">(1)</text>
                            </g>
                            <!-- 2 (rot 90) -->
                            <g transform="translate(114,37)">
                                <polygon points="0,-26 23,-13 23,13 0,26 -23,13 -23,-13" fill="none" stroke="#334155" stroke-width="2"/>
                                <g transform="rotate(90)">
                                    <line x1="0" y1="12" x2="0" y2="-12" stroke="#4f46e5" stroke-width="2.5"/>
                                    <circle cx="8" cy="-6" r="3" fill="#ec4899"/>
                                </g>
                                <text x="-4" y="36" font-size="11" font-weight="bold" fill="#475569">(2)</text>
                            </g>
                            <!-- 3 (mirror - berbeda) -->
                            <g transform="translate(190,37)">
                                <polygon points="0,-26 23,-13 23,13 0,26 -23,13 -23,-13" fill="none" stroke="#334155" stroke-width="2"/>
                                <line x1="0" y1="12" x2="0" y2="-12" stroke="#4f46e5" stroke-width="2.5"/>
                                <circle cx="-8" cy="-6" r="3" fill="#ec4899"/>
                                <text x="-4" y="36" font-size="11" font-weight="bold" fill="#475569">(3)</text>
                            </g>
                            <!-- 4 (rot 180) -->
                            <g transform="translate(266,37)">
                                <polygon points="0,-26 23,-13 23,13 0,26 -23,13 -23,-13" fill="none" stroke="#334155" stroke-width="2"/>
                                <g transform="rotate(180)">
                                    <line x1="0" y1="12" x2="0" y2="-12" stroke="#4f46e5" stroke-width="2.5"/>
                                    <circle cx="8" cy="-6" r="3" fill="#ec4899"/>
                                </g>
                                <text x="-4" y="36" font-size="11" font-weight="bold" fill="#475569">(4)</text>
                            </g>
                            <!-- 5 (rot 270) -->
                            <g transform="translate(342,37)">
                                <polygon points="0,-26 23,-13 23,13 0,26 -23,13 -23,-13" fill="none" stroke="#334155" stroke-width="2"/>
                                <g transform="rotate(270)">
                                    <line x1="0" y1="12" x2="0" y2="-12" stroke="#4f46e5" stroke-width="2.5"/>
                                    <circle cx="8" cy="-6" r="3" fill="#ec4899"/>
                                </g>
                                <text x="-4" y="36" font-size="11" font-weight="bold" fill="#475569">(5)</text>
                            </g>
                        </svg>
                    </div>`,
                    ans: "Gambar (3), karena titik merah berada di sisi kiri garis apabila diposisikan tegak",
                    opts: cleanAndValidateOptions([
                        { text: "Gambar (3), karena titik merah berada di sisi kiri garis apabila diposisikan tegak", score: 1 },
                        { text: "Gambar (1), karena garis vertikal tepat sejajar dengan sumbu simetri atas-bawah", score: 0 },
                        { text: "Gambar (2), karena garis berorientasi horizontal menghadap ke arah kanan", score: 0 },
                        { text: "Gambar (4), karena titik merah berada di bagian bawah garis vertikal", score: 0 },
                        { text: "Gambar (5), karena garis mengarah ke kiri dengan titik di bagian atas", score: 0 }
                    ]),
                    exp: `Pada gambar (1), (2), (4), dan (5), jika garis diputar agar ujung dekat titik mengarah ke atas, titik merah selalu berada di sebelah <strong>kanan</strong> garis (rotasi \\( 0^\\circ, 90^\\circ, 180^\\circ, 270^\\circ \\)). Hanya gambar (3) yang memiliki titik di sebelah <strong>kiri</strong> (hasil pencerminan).`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Ketidaksamaan)",
                    q: `Dari lima pasangan bangun datar bersinggungan berikut, manakah yang <strong>tidak memenuhi</strong> aturan hubungan jumlah sisi kedua bangun?`,
                    ans: "Segitiga (3 sisi) bersinggungan dengan segienam (6 sisi)",
                    opts: cleanAndValidateOptions([
                        { text: "Segitiga (3 sisi) bersinggungan dengan segienam (6 sisi)", score: 1 },
                        { text: "Segitiga (3 sisi) bersinggungan dengan persegi (4 sisi)", score: 0 },
                        { text: "Persegi (4 sisi) bersinggungan dengan segilima (5 sisi)", score: 0 },
                        { text: "Segilima (5 sisi) bersinggungan dengan segienam (6 sisi)", score: 0 },
                        { text: "Segienam (6 sisi) bersinggungan dengan segitujuh (7 sisi)", score: 0 }
                    ]),
                    exp: `Empat pasangan lainnya memiliki selisih jumlah sisi tepat \\( |n_2 - n_1| = 1 \\) (sisi berurutan). Pasangan segitiga dan segienam memiliki selisih sisi \\( |6 - 3| = 3 \\neq 1 \\), sehingga menyimpang dari kelompok.`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Ketidaksamaan)",
                    q: `Terdapat lima gambar yang masing-masing memuat kombinasi titik hitam dan garis lurus di dalam kotak. Empat di antaranya mengikuti rumus \\( \\text{Jumlah Titik} = \\text{Jumlah Garis} + 2 \\). Manakah gambar yang <strong>tidak sesuai</strong>?`,
                    ans: "Gambar berisi 4 garis lurus dan 5 titik hitam",
                    opts: cleanAndValidateOptions([
                        { text: "Gambar berisi 4 garis lurus dan 5 titik hitam", score: 1 },
                        { text: "Gambar berisi 1 garis lurus dan 3 titik hitam", score: 0 },
                        { text: "Gambar berisi 2 garis lurus dan 4 titik hitam", score: 0 },
                        { text: "Gambar berisi 3 garis lurus dan 5 titik hitam", score: 0 },
                        { text: "Gambar berisi 5 garis lurus dan 7 titik hitam", score: 0 }
                    ]),
                    exp: `Berdasarkan invariant kuantitatif \\( T = G + 2 \\): untuk \\( G = 4 \\) seharusnya terdapat \\( T = 4 + 2 = 6 \\) titik hitam, bukan \\( 5 \\) titik hitam.`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Ketidaksamaan)",
                    q: `Perhatikan lima huruf kapital berikut: <strong>A, H, M, N, W</strong>. Ditinjau dari sifat simetri lipat dan simetri putar geometrisnya, huruf manakah yang <strong>berbeda</strong> dari keempat huruf lainnya?`,
                    ans: "Huruf N, karena tidak memiliki simetri lipat (hanya memiliki simetri putar 180 derajat)",
                    opts: cleanAndValidateOptions([
                        { text: "Huruf N, karena tidak memiliki simetri lipat (hanya memiliki simetri putar 180 derajat)", score: 1 },
                        { text: "Huruf A, karena hanya memiliki satu sumbu simetri lipat vertikal", score: 0 },
                        { text: "Huruf H, karena memiliki dua sumbu simetri lipat saling tegak lurus", score: 0 },
                        { text: "Huruf M, karena memiliki satu sumbu simetri lipat di tengah", score: 0 },
                        { text: "Huruf W, karena memiliki sumbu simetri lipat vertikal yang membagi dua sama besar", score: 0 }
                    ]),
                    exp: `Huruf <strong>A, H, M,</strong> dan <strong>W</strong> semuanya memiliki minimal satu sumbu simetri refleksi vertikal \\( M_y \\). Sebaliknya, huruf <strong>N</strong> bersifat kiral (tidak memiliki simetri lipat sama sekali) dan hanya simetris terhadap rotasi \\( 180^\\circ \\).`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Ketidaksamaan)",
                    q: `Lima gambar masing-masing menampilkan dua bangun yang saling berpotongan (irisan). Pada empat gambar, daerah irisannya membentuk bangun bersisi \\( 4 \\) (segiempat). Manakah gambar yang irisannya <strong>tidak mungkin</strong> membentuk segiempat?`,
                    ans: "Dua buah lingkaran yang saling berpotongan sebagian",
                    opts: cleanAndValidateOptions([
                        { text: "Dua buah lingkaran yang saling berpotongan sebagian", score: 1 },
                        { text: "Dua buah persegi panjang yang saling berpotongan tegak lurus", score: 0 },
                        { text: "Sebuah segitiga dan sebuah persegi yang saling berpotongan di dua sisi", score: 0 },
                        { text: "Dua buah jajargenjang yang saling berpotongan menyilang", score: 0 },
                        { text: "Sebuah trapesium dan sebuah persegi panjang yang berpotongan tegak lurus", score: 0 }
                    ]),
                    exp: `Irisan dua buah lingkaran yang berpotongan sebagian dibatasi oleh dua busur lengkung (berbentuk lensa/vesica piscis) yang hanya memiliki \\( 2 \\) titik sudut, sehingga tidak dapat membentuk poligon bersisi \\( 4 \\).`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Ketidaksamaan)",
                    q: `Dari lima jaring-jaring kubus bersisi 6 berikut, empat di antaranya dapat dilipat menjadi kubus tertutup sempurna tanpa ada sisi yang bertumpuk, sedangkan <strong>satu jaring-jaring gagal</strong> membentuk kubus. Manakah pola yang dimaksud?`,
                    ans: "Pola 6 persegi yang tersusun lurus memanjang dalam 1 baris (1 × 6)",
                    opts: cleanAndValidateOptions([
                        { text: "Pola 6 persegi yang tersusun lurus memanjang dalam 1 baris (1 × 6)", score: 1 },
                        { text: "Pola huruf T dengan 4 persegi vertikal dan 2 persegi di sayap kiri-kanan atas", score: 0 },
                        { text: "Pola tangga 2-2-2 (tiga pasangan persegi yang bergeser satu langkah)", score: 0 },
                        { text: "Pola 1-4-1 dengan 4 persegi di tengah dan masing-masing 1 persegi di sisi berlawanan", score: 0 },
                        { text: "Pola 1-3-2 dengan 3 persegi di tengah, 1 di atas, dan 2 di bawah", score: 0 }
                    ]),
                    exp: `Dalam geometri jaring-jaring kubus (11 heksomino valid), maksimal hanya boleh ada \\( 4 \\) persegi segaris lurus karena ke-4 sisi tersebut melingkari keliling kubus (\\( 4 \\times 90^\\circ = 360^\\circ \\)). Susunan \\( 1 \\times 6 \\) menyebabkan sisi ke-5 dan ke-6 saling bertumpuk.`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Ketidaksamaan)",
                    q: `Lima kotak masing-masing memuat gambar bangun ruang tiga dimensi. Empat gambar merupakan polihedron (bidang banyak dengan seluruh sisi berupa poligon datar), sedangkan <strong>satu gambar berbeda</strong>. Manakah bangun tersebut?`,
                    ans: "Tabung (silinder) dengan alas dan tutup berbentuk lingkaran",
                    opts: cleanAndValidateOptions([
                        { text: "Tabung (silinder) dengan alas dan tutup berbentuk lingkaran", score: 1 },
                        { text: "Prisma segienam beraturan dengan sisi tegak persegi panjang", score: 0 },
                        { text: "Limas segiempat beraturan dengan sisi tegak segitiga", score: 0 },
                        { text: "Kubus satuan dengan enam sisi persegi kongruen", score: 0 },
                        { text: "Bidang empat beraturan (tetrahedron) dengan empat sisi segitiga", score: 0 }
                    ]),
                    exp: `Kubus, prisma segienam, limas segiempat, dan tetrahedron semuanya termasuk kelompok <strong>polihedron</strong> (memiliki rusuk lurus dan permukaan datar). Tabung memiliki selimut lengkung dan rusuk melingkar sehingga bukan polihedron.`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Ketidaksamaan)",
                    q: `Perhatikan lima konfigurasi garis berpotongan berikut. Empat gambar memiliki derajat titik simpul (banyaknya ruas garis yang bertemu di titik pusat) berupa bilangan <strong>genap</strong> (lintasan Euler tertutup), sedangkan satu gambar memiliki simpul berderajat <strong>ganjil</strong>. Manakah gambar itu?`,
                    ans: "Tiga ruas garis yang memancar dari satu titik pusat membentuk huruf Y",
                    opts: cleanAndValidateOptions([
                        { text: "Tiga ruas garis yang memancar dari satu titik pusat membentuk huruf Y", score: 1 },
                        { text: "Dua garis lurus saling berpotongan menyilang membentuk huruf X", score: 0 },
                        { text: "Tiga garis lurus saling berpotongan melewati satu titik pusat membentuk bintang 6", score: 0 },
                        { text: "Empat garis lurus saling berpotongan melewati satu titik pusat membentuk bintang 8", score: 0 },
                        { text: "Dua garis saling tegak lurus membentuk tanda tambah (+)", score: 0 }
                    ]),
                    exp: `Pada huruf X dan tanda \\( + \\), titik pusat memiliki derajat \\( 4 \\) (genap). Pada bintang 6 berderajat \\( 6 \\), dan bintang 8 berderajat \\( 8 \\). Hanya bentuk huruf Y yang memiliki simpul pusat berderajat \\( 3 \\) (ganjil).`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Ketidaksamaan)",
                    q: `Dalam lima gambar berikut terdapat lingkaran besar yang di dalamnya memuat beberapa lingkaran kecil. Empat gambar memenuhi aturan bahwa <strong>semua lingkaran kecil saling bersinggungan luar satu sama lain</strong> tanpa saling tumpang tindih. Manakah yang menyimpang?`,
                    ans: "Dua lingkaran kecil yang salah satunya berada sepenuhnya di dalam lingkaran kecil lainnya",
                    opts: cleanAndValidateOptions([
                        { text: "Dua lingkaran kecil yang salah satunya berada sepenuhnya di dalam lingkaran kecil lainnya", score: 1 },
                        { text: "Tiga lingkaran kecil identik yang masing-masing menyentuh dua lingkaran kecil lainnya", score: 0 },
                        { text: "Dua lingkaran kecil identik yang bertemu tepat di satu titik tengah lingkaran besar", score: 0 },
                        { text: "Empat lingkaran kecil simetris yang saling bersinggungan membentuk cincin", score: 0 },
                        { text: "Tiga lingkaran kecil berbeda ukuran yang saling bersinggungan di tepi luarnya", score: 0 }
                    ]),
                    exp: `Lingkaran yang berada di dalam lingkaran lain memiliki hubungan <em>bersinggungan dalam</em> atau <em>termuat</em> (jarak pusat \\( d < |r_1 - r_2| \\)), berbeda dengan keempat gambar lain yang semuanya memenuhi syarat bersinggungan luar (\\( d = r_1 + r_2 \\)).`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Ketidaksamaan)",
                    q: `Lima gambar masing-masing menampilkan sebuah persegi yang dibagi menjadi beberapa bagian dengan luas daerah terarsir tertentu. Empat gambar memiliki luas daerah terarsir tepat sebesar \\( 50\\% \\) (\\( \\frac{1}{2} \\) luas persegi), sedangkan <strong>satu gambar tidak sama dengan \\( 50\\% \\)</strong>. Manakah gambar itu?`,
                    ans: "Persegi yang dibagi menjadi 9 petak kecil (3 × 3) dengan 4 petak terarsir",
                    opts: cleanAndValidateOptions([
                        { text: "Persegi yang dibagi menjadi 9 petak kecil (3 × 3) dengan 4 petak terarsir", score: 1 },
                        { text: "Persegi yang dibagi oleh satu garis diagonal menjadi 2 segitiga dengan 1 segitiga terarsir", score: 0 },
                        { text: "Persegi yang dibagi menjadi 4 kuadran sama besar dengan 2 kuadran berseberangan terarsir", score: 0 },
                        { text: "Persegi yang dibagi menjadi 8 segitiga oleh kedua diagonal dan garis tengah dengan 4 segitiga terarsir", score: 0 },
                        { text: "Persegi yang dibagi menjadi 6 persegi panjang kongruen dengan 3 bagian terarsir", score: 0 }
                    ]),
                    exp: `Proporsi arsiran pada keempat gambar lain adalah \\( \\frac{1}{2} = \\frac{2}{4} = \\frac{4}{8} = \\frac{3}{6} = 50\\% \\). Pada kisi \\( 3 \\times 3 \\) dengan \\( 4 \\) petak terarsir, proporsinya adalah \\( \\frac{4}{9} \\approx 44{,}4\\% \\neq 50\\% \\).`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Ketidaksamaan)",
                    q: `Perhatikan arah putaran spiral pada lima gambar berikut. Empat gambar berputar melebar keluar mengikuti arah jarum jam (<em>clockwise</em>), sedangkan <strong>satu gambar berputar berlawanan arah jarum jam</strong>. Bagaimana ciri gambar yang berbeda tersebut?`,
                    ans: "Dari titik pusat menuju ujung luar, lengkungan bergerak ke kiri (berlawanan jarum jam)",
                    opts: cleanAndValidateOptions([
                        { text: "Dari titik pusat menuju ujung luar, lengkungan bergerak ke kiri (berlawanan jarum jam)", score: 1 },
                        { text: "Dari titik pusat menuju ujung luar, lengkungan bergerak ke kanan (searah jarum jam)", score: 0 },
                        { text: "Dari ujung luar menuju titik pusat, lengkungan bergerak berlawanan jarum jam", score: 0 },
                        { text: "Spiral memiliki tepat 3 putaran penuh dengan ujung luar mengarah ke bawah", score: 0 },
                        { text: "Spiral memiliki titik pusat tepat di perpotongan diagonal kotak", score: 0 }
                    ]),
                    exp: `Jika ditelusuri dari titik pusat keluar, spiral searah jarum jam membelok ke kanan. Spiral yang berputar ke kiri dari pusat keluar merupakan kiralitas berlawanan (<em>counter-clockwise</em>), sehingga berbeda dari keempat lainnya.`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Ketidaksamaan)",
                    q: `Lima gambar masing-masing menampilkan satu poligon dengan sejumlah titik sudut yang diberi bulatan hitam. Pada empat gambar, bulatan hitam hanya ditempatkan pada titik sudut yang membentuk <strong>sudut lancip (\\( < 90^\\circ \\))</strong>. Manakah gambar yang menyimpang?`,
                    ans: "Segienam beraturan dengan bulatan hitam di salah satu titik sudutnya",
                    opts: cleanAndValidateOptions([
                        { text: "Segienam beraturan dengan bulatan hitam di salah satu titik sudutnya", score: 1 },
                        { text: "Segitiga samasisi dengan bulatan hitam di ketiga titik sudutnya", score: 0 },
                        { text: "Belah ketupat dengan sudut 60° dan 120° yang diberi bulatan pada dua sudut 60°", score: 0 },
                        { text: "Segitiga siku-siku dengan bulatan hitam pada dua sudut selain sudut siku-siku", score: 0 },
                        { text: "Bintang segilima dengan bulatan hitam pada kelima ujung lancipnya", score: 0 }
                    ]),
                    exp: `Besar setiap sudut dalam segienam beraturan adalah \\( \\frac{(6-2) \\times 180^\\circ}{6} = 120^\\circ \\) (sudut tumpul), sehingga penempatan bulatan pada sudut segienam beraturan melanggar syarat sudut lancip (\\( < 90^\\circ \\)).`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Ketidaksamaan)",
                    q: `Dari lima gambar yang berisi kumpulan simbol bangun datar berikut, empat gambar memiliki sifat bahwa <strong>banyaknya bangun berwarna hitam selalu lebih banyak daripada bangun berwarna putih</strong>. Manakah gambar yang tidak memenuhi sifat tersebut?`,
                    ans: "Gambar berisi 3 segitiga hitam, 1 persegi hitam, dan 4 lingkaran putih",
                    opts: cleanAndValidateOptions([
                        { text: "Gambar berisi 3 segitiga hitam, 1 persegi hitam, dan 4 lingkaran putih", score: 1 },
                        { text: "Gambar berisi 4 segitiga hitam, 1 lingkaran hitam, dan 3 persegi putih", score: 0 },
                        { text: "Gambar berisi 2 persegi hitam, 2 segitiga hitam, dan 2 lingkaran putih", score: 0 },
                        { text: "Gambar berisi 5 lingkaran hitam dan 3 segitiga putih", score: 0 },
                        { text: "Gambar berisi 3 persegi hitam dan 1 lingkaran putih", score: 0 }
                    ]),
                    exp: `Pada gambar tersebut, total bangun hitam adalah \\( 3 + 1 = 4 \\) dan bangun putih adalah \\( 4 \\). Karena \\( 4 = 4 \\) (tidak lebih banyak, \\( n_{\\text{hitam}} \\not> n_{\\text{putih}} \\)), gambar ini berbeda dari yang lain.`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Ketidaksamaan)",
                    q: `Lima gambar menampilkan pasangan jarum jam yang membentuk sudut tertentu. Empat gambar menampilkan pasangan jam yang saling <strong>pencerminan vertikal (simetri sumbu pukul 12–6)</strong>, seperti pukul 02.00 dan pukul 10.00. Manakah pasangan pukul yang <strong>bukan</strong> pencerminan vertikal?`,
                    ans: "Pukul 03.00 dan pukul 06.00",
                    opts: cleanAndValidateOptions([
                        { text: "Pukul 03.00 dan pukul 06.00", score: 1 },
                        { text: "Pukul 01.00 dan pukul 11.00", score: 0 },
                        { text: "Pukul 04.00 dan pukul 08.00", score: 0 },
                        { text: "Pukul 05.00 dan pukul 07.00", score: 0 },
                        { text: "Pukul 02.30 dan pukul 09.30", score: 0 }
                    ]),
                    exp: `Dua waktu pada jam analog saling mencerminkan terhadap sumbu vertikal 12–6 apabila jumlah keduanya tepat \\( 12\\text{ jam} \\) (\\( t_1 + t_2 = 12.00 \\)). Pasangan \\( 03.00 + 06.00 = 09.00 \\neq 12.00 \\), sehingga bukan pencerminan vertikal.`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Ketidaksamaan)",
                    q: `Perhatikan lima konfigurasi batang korek api berikut. Empat gambar membentuk bangun datar tertutup yang <strong>kaku (rigid secara struktural)</strong> sehingga bentuknya tidak berubah jika titik sudutnya ditekan, sedangkan satu gambar <strong>tidak kaku</strong>. Manakah bangun itu?`,
                    ans: "Persegi yang tersusun dari 4 batang korek api tanpa garis diagonal",
                    opts: cleanAndValidateOptions([
                        { text: "Persegi yang tersusun dari 4 batang korek api tanpa garis diagonal", score: 1 },
                        { text: "Segitiga samasisi yang tersusun dari 3 batang korek api", score: 0 },
                        { text: "Persegi yang diperkuat dengan 1 batang diagonal membentuk 2 segitiga", score: 0 },
                        { text: "Segilima yang dibagi oleh 2 batang diagonal dari satu titik sudut menjadi 3 segitiga", score: 0 },
                        { text: "Belah ketupat yang dilengkapi 1 batang diagonal pendek", score: 0 }
                    ]),
                    exp: `Dalam geometri struktur (teorema kekakuan Laman), segitiga adalah satu-satunya poligon dasar yang kaku tanpa penyangga tambahan. Persegi tanpa diagonal memiliki \\( 1 \\) derajat kebebasan (dapat berubah menjadi belah ketupat saat ditekan).`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Ketidaksamaan)",
                    q: `Lima gambar masing-masing menampilkan koordinat titik sudut sebuah bangun pada bidang Kartesius. Empat bangun memiliki luas tepat sebesar \\( 12\\text{ satuan luas} \\), sedangkan <strong>satu bangun memiliki luas berbeda</strong>. Manakah bangun tersebut?`,
                    ans: "Belah ketupat dengan panjang diagonal masing-masing 4 satuan dan 5 satuan",
                    opts: cleanAndValidateOptions([
                        { text: "Belah ketupat dengan panjang diagonal masing-masing 4 satuan dan 5 satuan", score: 1 },
                        { text: "Persegi panjang berukuran panjang 4 satuan dan lebar 3 satuan", score: 0 },
                        { text: "Segitiga siku-siku dengan panjang alas 6 satuan dan tinggi 4 satuan", score: 0 },
                        { text: "Jajargenjang dengan panjang alas 4 satuan dan tinggi 3 satuan", score: 0 },
                        { text: "Trapesium dengan sisi sejajar 3 satuan dan 5 satuan serta tinggi 3 satuan", score: 0 }
                    ]),
                    exp: `Luas belah ketupat adalah \\( L = \\frac{1}{2} \\times d_1 \\times d_2 = \\frac{1}{2} \\times 4 \\times 5 = 10\\text{ satuan luas} \\). Keempat bangun lainnya masing-masing memiliki luas tepat \\( 12\\text{ satuan luas} \\).`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Ketidaksamaan)",
                    q: `Dari lima gambar kubus berpola berikut, empat gambar memiliki posisi tiga motif (bintang, bulan, matahari) yang <strong>konsisten</strong> apabila diputar dalam ruang 3D, sedangkan <strong>satu gambar mustahil</strong> dibentuk dari kubus yang sama. Ciri gambar yang mustahil tersebut adalah...`,
                    ans: "Sisi bintang dan sisi matahari saling bersebelahan, padahal pada kubus asli keduanya berhadapan",
                    opts: cleanAndValidateOptions([
                        { text: "Sisi bintang dan sisi matahari saling bersebelahan, padahal pada kubus asli keduanya berhadapan", score: 1 },
                        { text: "Sisi bintang berada di atas sementara sisi bulan berada di bagian depan", score: 0 },
                        { text: "Sisi matahari berada di kanan sementara sisi bulan berada di bagian atas", score: 0 },
                        { text: "Kubus diputar 90 derajat ke kanan sehingga sisi depan berpindah ke sisi kanan", score: 0 },
                        { text: "Kubus diputar 180 derajat pada sumbu vertikal sehingga sisi belakang tampil di depan", score: 0 }
                    ]),
                    exp: `Dalam rotasi benda tegar 3D (isometri), dua sisi kubus yang saling berhadapan (jarak antar sisi \\( 180^\\circ \\)) tidak akan pernah dapat terlihat secara bersamaan maupun saling bersinggungan rusuk pada sudut pandang mana pun.`
                },
        
                // ================= BAGIAN C: SERIAL / DERET FIGURAL (SOAL 35 - 50) =================
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Serial)",
                    q: `Perhatikan deret perubahan jumlah sisi bangun beraturan berikut: Gambar 1 adalah segitiga (\\( 3 \\)), Gambar 2 adalah persegi (\\( 4 \\)), Gambar 3 adalah segilima (\\( 5 \\)), dan Gambar 4 adalah segienam (\\( 6 \\)) dengan warna arsiran bergantian (Hitam, Putih, Hitam, Putih). Maka Gambar 5 adalah...
                    <div class="figural-svg-box">
                        <svg width="360" height="72" viewBox="0 0 360 72">
                            <polygon points="35,14 14,54 56,54" fill="#1e293b"/>
                            <rect x="85" y="16" width="38" height="38" fill="#ffffff" stroke="#1e293b" stroke-width="2.5"/>
                            <polygon points="175,14 196,29 188,54 162,54 154,29" fill="#1e293b"/>
                            <polygon points="245,14 265,25 265,47 245,58 225,47 225,25" fill="#ffffff" stroke="#1e293b" stroke-width="2.5"/>
                            <rect x="295" y="14" width="44" height="44" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-dasharray="4"/>
                            <text x="311" y="43" font-size="22" font-weight="bold" fill="#4f46e5">?</text>
                        </svg>
                    </div>`,
                    ans: "Segitujuh beraturan (heptagon, n = 7) berwarna hitam",
                    opts: cleanAndValidateOptions([
                        { text: "Segitujuh beraturan (heptagon, n = 7) berwarna hitam", score: 1 },
                        { text: "Segitujuh beraturan (heptagon, n = 7) berwarna putih", score: 0 },
                        { text: "Segidelapan beraturan (oktagon, n = 8) berwarna hitam", score: 0 },
                        { text: "Segienam beraturan (heksagon, n = 6) berwarna hitam", score: 0 },
                        { text: "Lingkaran penuh berwarna putih tanpa sudut", score: 0 }
                    ]),
                    exp: `Deret memiliki dua pola terpadu: (1) Banyaknya sisi bertambah \\( +1 \\) setiap suku (\\( 3, 4, 5, 6, \\mathbf{7} \\)); (2) Warna arsiran bergantian dengan periode \\( 2 \\) (Hitam pada suku ganjil \\( 1, 3, \\mathbf{5} \\) dan Putih pada suku genap).`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Serial)",
                    q: `Sebuah titik hitam bergerak mengelilingi 8 posisi tepi sebuah persegi (4 titik sudut dan 4 titik tengah sisi) searah jarum jam. Pada Langkah 1 berada di sudut kiri atas, Langkah 2 di tengah atas, Langkah 3 di sudut kanan bawah (melompat \\( 3 \\) posisi), dan Langkah 4 di tengah kiri (melompat \\( 3 \\) posisi). Pada Langkah 5 titik tersebut berada di...`,
                    ans: "Sudut kanan atas persegi",
                    opts: cleanAndValidateOptions([
                        { text: "Sudut kanan atas persegi", score: 1 },
                        { text: "Tengah bawah persegi", score: 0 },
                        { text: "Sudut kiri bawah persegi", score: 0 },
                        { text: "Tengah kanan persegi", score: 0 },
                        { text: "Sudut kiri atas persegi", score: 0 }
                    ]),
                    exp: `Jika 8 posisi searah jarum jam diberi indeks \\( 0, 1, 2, 3, 4, 5, 6, 7 \\) mulai dari sudut kiri atas: Langkah 1 = \\( 0 \\), Langkah 2 = \\( 1 \\) (\\( +1 \\)), Langkah 3 = \\( 4 \\) (\\( +3 \\)), Langkah 4 = \\( 7 \\) (\\( +3 \\)). Dengan kelanjutan beda tetap \\( +3 \\bmod 8 \\): \\( (7 + 3) \\bmod 8 = 2 \\), yaitu posisi <strong>sudut kanan atas</strong>.`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Serial)",
                    q: `Perhatikan serial perputaran jarum penunjuk: Suku ke-1 mengarah ke \\( 10^\\circ \\), Suku ke-2 mengarah ke \\( 40^\\circ \\), Suku ke-3 mengarah ke \\( 85^\\circ \\), dan Suku ke-4 mengarah ke \\( 145^\\circ \\). Sudut arah jarum pada Suku ke-5 adalah...`,
                    ans: "220 derajat searah jarum jam dari titik acuan",
                    opts: cleanAndValidateOptions([
                        { text: "220 derajat searah jarum jam dari titik acuan", score: 1 },
                        { text: "205 derajat searah jarum jam dari titik acuan", score: 0 },
                        { text: "235 derajat searah jarum jam dari titik acuan", score: 0 },
                        { text: "190 derajat searah jarum jam dari titik acuan", score: 0 },
                        { text: "250 derajat searah jarum jam dari titik acuan", score: 0 }
                    ]),
                    exp: `Selisih sudut antar suku membentuk deret aritmetika bertingkat: \\( \\Delta \\theta_1 = 30^\\circ \\), \\( \\Delta \\theta_2 = 45^\\circ \\), \\( \\Delta \\theta_3 = 60^\\circ \\) (bertambah \\( +15^\\circ \\) setiap langkah). Maka \\( \\Delta \\theta_4 = 75^\\circ \\), sehingga \\( \\theta_5 = 145^\\circ + 75^\\circ = 220^\\circ \\).`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Serial)",
                    q: `Dalam serial matriks \\( 3 \\times 3 \\), baris pertama berisi: (1 lingkaran), (2 lingkaran), (3 lingkaran). Baris kedua berisi: (2 persegi), (4 persegi), (6 persegi). Baris ketiga berisi: (3 segitiga), (6 segitiga), dan kotak terakhir kosong. Isi kotak terakhir adalah...`,
                    ans: "9 segitiga",
                    opts: cleanAndValidateOptions([
                        { text: "9 segitiga", score: 1 },
                        { text: "7 segitiga", score: 0 },
                        { text: "8 segitiga", score: 0 },
                        { text: "12 segitiga", score: 0 },
                        { text: "6 segitiga", score: 0 }
                    ]),
                    exp: `Pada setiap baris ke-\\( i \\) (\\( i = 1, 2, 3 \\)) dan kolom ke-\\( j \\) (\\( j = 1, 2, 3 \\)), banyaknya elemen memenuhi hasil kali \\( N_{i,j} = i \\times j \\). Untuk baris ke-3 dan kolom ke-3: \\( N_{3,3} = 3 \\times 3 = 9\\text{ segitiga} \\).`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Serial)",
                    q: `Sebuah deret pola garis menampilkan: Gambar 1 memiliki \\( 1 \\) ruas garis, Gambar 2 memiliki \\( 2 \\) ruas garis, Gambar 3 memiliki \\( 4 \\) ruas garis, dan Gambar 4 memiliki \\( 7 \\) ruas garis. Banyaknya ruas garis pada Gambar 5 adalah...`,
                    ans: "11 ruas garis",
                    opts: cleanAndValidateOptions([
                        { text: "11 ruas garis", score: 1 },
                        { text: "10 ruas garis", score: 0 },
                        { text: "12 ruas garis", score: 0 },
                        { text: "14 ruas garis", score: 0 },
                        { text: "9 ruas garis", score: 0 }
                    ]),
                    exp: `Barisan banyaknya garis adalah \\( 1, 2, 4, 7, \\dots \\) dengan selisih bertingkat \\( +1, +2, +3, +4 \\). Suku ke-5 adalah \\( 7 + 4 = 11\\text{ ruas garis} \\) (rumus umum \\( U_n = \\frac{n(n-1)}{2} + 1 \\)).`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Serial)",
                    q: `Perhatikan serial kotak berisi bulatan hitam dan tanda silang: Kotak 1 (5 bulatan, 0 silang), Kotak 2 (4 bulatan, 1 silang), Kotak 3 (3 bulatan, 2 silang), Kotak 4 (2 bulatan, 3 silang). Komposisi pada Kotak 5 adalah...`,
                    ans: "1 bulatan hitam dan 4 tanda silang",
                    opts: cleanAndValidateOptions([
                        { text: "1 bulatan hitam dan 4 tanda silang", score: 1 },
                        { text: "0 bulatan hitam dan 5 tanda silang", score: 0 },
                        { text: "2 bulatan hitam dan 4 tanda silang", score: 0 },
                        { text: "1 bulatan hitam dan 3 tanda silang", score: 0 },
                        { text: "4 bulatan hitam dan 1 tanda silang", score: 0 }
                    ]),
                    exp: `Jumlah total simbol di setiap kotak konstan \\( B + S = 5 \\), di mana pada setiap langkah \\( 1 \\) bulatan hitam dikonversi menjadi \\( 1 \\) tanda silang. Pada Kotak 5 terdapat \\( 5 - 4 = 1 \\) bulatan hitam dan \\( 4 \\) tanda silang.`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Serial)",
                    q: `Sebuah batang berputar secara bolak-balik (osilasi): Posisi 1 vertikal (\\( 0^\\circ \\)), Posisi 2 miring ke kanan (\\( +45^\\circ \\)), Posisi 3 miring ke kiri (\\( -45^\\circ \\)), Posisi 4 mendatar ke kanan (\\( +90^\\circ \\)), dan Posisi 5 mendatar ke kiri (\\( -90^\\circ \\)). Posisi ke-6 adalah...`,
                    ans: "Miring ke kanan bawah (+135 derajat)",
                    opts: cleanAndValidateOptions([
                        { text: "Miring ke kanan bawah (+135 derajat)", score: 1 },
                        { text: "Miring ke kiri bawah (-135 derajat)", score: 0 },
                        { text: "Vertikal mengarah ke bawah (180 derajat)", score: 0 },
                        { text: "Kembali ke posisi vertikal atas (0 derajat)", score: 0 },
                        { text: "Miring ke kanan atas (+45 derajat)", score: 0 }
                    ]),
                    exp: `Barisan sudut membentuk pola pasangan simetris dengan amplitudo bertambah \\( 45^\\circ \\): \\( 0^\\circ, +45^\\circ, -45^\\circ, +90^\\circ, -90^\\circ, \\mathbf{+135^\\circ}, -135^\\circ \\).`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Serial)",
                    q: `Pada serial gambar fraktal sederhana: Tahap 1 berupa \\( 1 \\) persegi besar; Tahap 2 membagi persegi menjadi \\( 4 \\) persegi kecil; Tahap 3 membagi setiap persegi kecil menjadi \\( 4 \\) persegi lebih kecil lagi (\\( 16 \\) persegi). Banyaknya persegi terkecil pada Tahap 4 adalah...`,
                    ans: "64 persegi terkecil",
                    opts: cleanAndValidateOptions([
                        { text: "64 persegi terkecil", score: 1 },
                        { text: "32 persegi terkecil", score: 0 },
                        { text: "48 persegi terkecil", score: 0 },
                        { text: "256 persegi terkecil", score: 0 },
                        { text: "24 persegi terkecil", score: 0 }
                    ]),
                    exp: `Jumlah bagian terkecil mengikuti barisan geometri \\( U_n = 4^{n-1} \\). Untuk \\( n = 4 \\): \\( U_4 = 4^{4-1} = 4^3 = 64\\text{ persegi terkecil} \\).`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Serial)",
                    q: `Perhatikan pergeseran dua elemen di dalam kisi \\( 2 \\times 2 \\): Elemen Bintang berpindah searah jarum jam (Kiri Atas \\( \\rightarrow \\) Kanan Atas \\( \\rightarrow \\) Kanan Bawah), sedangkan Elemen Bulan berpindah searah jarum jam mulai dari Kanan Bawah (Kanan Bawah \\( \\rightarrow \\) Kiri Bawah \\( \\rightarrow \\) Kiri Atas). Pada Langkah ke-4, posisi kedua elemen adalah...`,
                    ans: "Bintang di Kiri Bawah dan Bulan di Kanan Atas",
                    opts: cleanAndValidateOptions([
                        { text: "Bintang di Kiri Bawah dan Bulan di Kanan Atas", score: 1 },
                        { text: "Bintang dan Bulan berada bersama-sama di petak Kiri Bawah", score: 0 },
                        { text: "Bintang di Kiri Atas dan Bulan di Kanan Bawah", score: 0 },
                        { text: "Bintang dan Bulan berada bersama-sama di petak Kiri Atas", score: 0 },
                        { text: "Bintang di Kanan Atas dan Bulan di Kiri Bawah", score: 0 }
                    ]),
                    exp: `Lintasan Bintang (searah jarum jam): (1) Kiri Atas, (2) Kanan Atas, (3) Kanan Bawah, (4) <strong>Kiri Bawah</strong>. Lintasan Bulan (searah jarum jam dari Kanan Bawah): (1) Kanan Bawah, (2) Kiri Bawah, (3) Kiri Atas, (4) <strong>Kanan Atas</strong>.`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Serial)",
                    q: `Sebuah serial pola menampilkan tumpukan kubus satuan: Tumpukan 1 terdiri dari \\( 1 \\) kubus, Tumpukan 2 terdiri dari \\( 4 \\) kubus (\\( 1 + 3 \\)), Tumpukan 3 terdiri dari \\( 9 \\) kubus (\\( 1 + 3 + 5 \\)). Banyaknya kubus satuan pada Tumpukan ke-5 adalah...`,
                    ans: "25 kubus satuan",
                    opts: cleanAndValidateOptions([
                        { text: "25 kubus satuan", score: 1 },
                        { text: "16 kubus satuan", score: 0 },
                        { text: "21 kubus satuan", score: 0 },
                        { text: "36 kubus satuan", score: 0 },
                        { text: "20 kubus satuan", score: 0 }
                    ]),
                    exp: `Jumlah bilangan ganjil berurutan pertama membentuk bilangan kuadrat \\( U_n = \\sum_{k=1}^{n} (2k - 1) = n^2 \\). Untuk \\( n = 5 \\): \\( U_5 = 5^2 = 25\\text{ kubus satuan} \\).`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Serial)",
                    q: `Perhatikan serial rotasi huruf <strong>P</strong> berikut: Gambar 1 adalah huruf P normal (\\( 0^\\circ \\)), Gambar 2 diputar \\( 90^\\circ \\) searah jarum jam, Gambar 3 diputar \\( 180^\\circ \\), dan Gambar 4 diputar \\( 270^\\circ \\) searah jarum jam. Gambar ke-5 akan tampak identik dengan...`,
                    ans: "Gambar 1 (kembali ke posisi normal 0 derajat setelah satu putaran penuh 360 derajat)",
                    opts: cleanAndValidateOptions([
                        { text: "Gambar 1 (kembali ke posisi normal 0 derajat setelah satu putaran penuh 360 derajat)", score: 1 },
                        { text: "Gambar 2 (miring horizontal dengan lengkungan di bagian bawah)", score: 0 },
                        { text: "Gambar 3 (terbalik vertikal dengan lengkungan di bagian bawah kiri)", score: 0 },
                        { text: "Huruf q kecil akibat pencerminan horizontal terhadap sumbu vertikal", score: 0 },
                        { text: "Huruf b kecil akibat pencerminan vertikal terhadap sumbu horizontal", score: 0 }
                    ]),
                    exp: `Rotasi bertahap sebesar \\( +90^\\circ \\) memiliki orde siklik \\( \\frac{360^\\circ}{90^\\circ} = 4 \\). Pada suku ke-5, total sudut rotasi adalah \\( 4 \\times 90^\\circ = 360^\\circ \\equiv 0^\\circ \\), sehingga kembali identik dengan Gambar 1.`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Serial)",
                    q: `Dalam suatu serial diagram Venn, Gambar 1 menampilkan \\( 2 \\) lingkaran saling lepas (\\( 2 \\) daerah dalam), Gambar 2 menampilkan \\( 2 \\) lingkaran berpotongan (\\( 3 \\) daerah dalam), dan Gambar 3 menampilkan \\( 3 \\) lingkaran yang saling berpotongan maksimal. Banyaknya daerah tertutup di dalam gabungan \\( 3 \\) lingkaran pada Gambar 3 adalah...`,
                    ans: "7 daerah tertutup",
                    opts: cleanAndValidateOptions([
                        { text: "7 daerah tertutup", score: 1 },
                        { text: "6 daerah tertutup", score: 0 },
                        { text: "8 daerah tertutup", score: 0 },
                        { text: "5 daerah tertutup", score: 0 },
                        { text: "9 daerah tertutup", score: 0 }
                    ]),
                    exp: `Banyaknya daerah bidang yang dibentuk oleh \\( n \\) lingkaran yang berpotongan maksimal adalah \\( R(n) = n^2 - n + 2 \\) termasuk daerah luar, atau \\( n^2 - n + 1 \\) untuk daerah tertutup di dalam gabungan. Untuk \\( n = 3 \\): \\( 3^2 - 3 + 1 = 7\\text{ daerah tertutup} \\).`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Serial)",
                    q: `Perhatikan barisan kotak berarsir berikut: Kotak 1 memiliki rasio luas hitam terhadap putih \\( 1 : 3 \\), Kotak 2 memiliki rasio \\( 2 : 2 \\), dan Kotak 3 memiliki rasio \\( 3 : 1 \\). Jika pola berlanjut dengan membalik arah arsiran pada Kotak 4, maka rasio luas hitam terhadap putih pada Kotak 4 adalah...`,
                    ans: "2 : 2 (luas daerah hitam sama dengan luas daerah putih)",
                    opts: cleanAndValidateOptions([
                        { text: "2 : 2 (luas daerah hitam sama dengan luas daerah putih)", score: 1 },
                        { text: "4 : 0 (seluruh bagian kotak berwarna hitam penuh)", score: 0 },
                        { text: "1 : 3 (seperempat bagian kotak berwarna hitam)", score: 0 },
                        { text: "0 : 4 (seluruh bagian kotak berwarna putih bersih)", score: 0 },
                        { text: "3 : 1 (tiga perempat bagian kotak berwarna hitam)", score: 0 }
                    ]),
                    exp: `Jumlah bagian hitam bergerak bolak-balik (pantulan pada batas \\( 1 \\) dan \\( 3 \\)): \\( 1 \\rightarrow 2 \\rightarrow 3 \\rightarrow \\mathbf{2} \\rightarrow 1 \\). Maka pada Kotak 4 terdapat \\( 2 \\) bagian hitam dan \\( 2 \\) bagian putih (rasio \\( 2 : 2 \\)).`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Serial)",
                    q: `Sebuah poligon beraturan mengalami pertambahan jumlah diagonal: Gambar 1 adalah segiempat (\\( 2 \\) diagonal), Gambar 2 adalah segilima (\\( 5 \\) diagonal), Gambar 3 adalah segienam (\\( 9 \\) diagonal). Banyaknya diagonal pada Gambar 4 (segitujuh beraturan) adalah...`,
                    ans: "14 diagonal",
                    opts: cleanAndValidateOptions([
                        { text: "14 diagonal", score: 1 },
                        { text: "12 diagonal", score: 0 },
                        { text: "15 diagonal", score: 0 },
                        { text: "13 diagonal", score: 0 },
                        { text: "16 diagonal", score: 0 }
                    ]),
                    exp: `Banyaknya diagonal poligon bersisi \\( n \\) dirumuskan sebagai \\( D(n) = \\frac{n(n-3)}{2} \\). Untuk Gambar 4 dengan \\( n = 7 \\): \\( D(7) = \\frac{7 \\times (7 - 3)}{2} = \\frac{7 \\times 4}{2} = 14\\text{ diagonal} \\).`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Serial)",
                    q: `Perhatikan serial perpaduan simbol berikut: Suku 1 = \\( (\\triangle, \\square) \\), Suku 2 = \\( (\\square, \\bigcirc) \\), Suku 3 = \\( (\\bigcirc, \\star) \\), Suku 4 = \\( (\\star, \\triangle) \\). Pasangan simbol pada Suku ke-5 adalah...`,
                    ans: "Segitiga di kiri dan persegi di kanan (kembali seperti Suku 1)",
                    opts: cleanAndValidateOptions([
                        { text: "Segitiga di kiri dan persegi di kanan (kembali seperti Suku 1)", score: 1 },
                        { text: "Persegi di kiri dan segitiga di kanan", score: 0 },
                        { text: "Lingkaran di kiri dan persegi di kanan", score: 0 },
                        { text: "Bintang di kiri dan lingkaran di kanan", score: 0 },
                        { text: "Segitiga di kiri dan bintang di kanan", score: 0 }
                    ]),
                    exp: `Setiap suku menggeser elemen kanan menjadi elemen kiri berikutnya dalam siklus periodik \\( 4 \\) simbol: \\( \\triangle \\rightarrow \\square \\rightarrow \\bigcirc \\rightarrow \\star \\rightarrow \\triangle \\). Pada Suku ke-5, siklus berulang kembali ke \\( (\\triangle, \\square) \\).`
                },
                {
                    type: "BINARY",
                    cat: "TIU - Figural (Serial)",
                    q: `Pada serial susunan titik segitiga (bilangan triangular): Gambar 1 memiliki \\( 1 \\) titik, Gambar 2 memiliki \\( 3 \\) titik, Gambar 3 memiliki \\( 6 \\) titik, dan Gambar 4 memiliki \\( 10 \\) titik. Jika Gambar 5 dibentuk dengan menambahkan satu baris alas baru di bagian bawah, maka total titik pada Gambar 5 adalah...
                    <div class="figural-svg-box">
                        <svg width="350" height="76" viewBox="0 0 350 76">
                            <!-- T1 -->
                            <circle cx="30" cy="40" r="4" fill="#4f46e5"/>
                            <!-- T2 -->
                            <circle cx="85" cy="30" r="4" fill="#4f46e5"/>
                            <circle cx="77" cy="46" r="4" fill="#4f46e5"/>
                            <circle cx="93" cy="46" r="4" fill="#4f46e5"/>
                            <!-- T3 -->
                            <circle cx="150" cy="22" r="4" fill="#ec4899"/>
                            <circle cx="142" cy="37" r="4" fill="#ec4899"/>
                            <circle cx="158" cy="37" r="4" fill="#ec4899"/>
                            <circle cx="134" cy="52" r="4" fill="#ec4899"/>
                            <circle cx="150" cy="52" r="4" fill="#ec4899"/>
                            <circle cx="166" cy="52" r="4" fill="#ec4899"/>
                            <!-- T4 -->
                            <circle cx="230" cy="16" r="3.5" fill="#d97706"/>
                            <circle cx="222" cy="30" r="3.5" fill="#d97706"/>
                            <circle cx="238" cy="30" r="3.5" fill="#d97706"/>
                            <circle cx="214" cy="44" r="3.5" fill="#d97706"/>
                            <circle cx="230" cy="44" r="3.5" fill="#d97706"/>
                            <circle cx="246" cy="44" r="3.5" fill="#d97706"/>
                            <circle cx="206" cy="58" r="3.5" fill="#d97706"/>
                            <circle cx="222" cy="58" r="3.5" fill="#d97706"/>
                            <circle cx="238" cy="58" r="3.5" fill="#d97706"/>
                            <circle cx="254" cy="58" r="3.5" fill="#d97706"/>
                            <!-- T5 -->
                            <rect x="285" y="14" width="46" height="48" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-dasharray="4"/>
                            <text x="302" y="45" font-size="22" font-weight="bold" fill="#4f46e5">?</text>
                        </svg>
                    </div>`,
                    ans: "15 titik (hasil penjumlahan 1 + 2 + 3 + 4 + 5)",
                    opts: cleanAndValidateOptions([
                        { text: "15 titik (hasil penjumlahan 1 + 2 + 3 + 4 + 5)", score: 1 },
                        { text: "14 titik (hasil penjumlahan 2 + 3 + 4 + 5)", score: 0 },
                        { text: "16 titik (bilangan kuadrat keempat)", score: 0 },
                        { text: "21 titik (bilangan triangular keenam)", score: 0 },
                        { text: "13 titik (penambahan tiga titik di baris bawah)", score: 0 }
                    ]),
                    exp: `Pola mengikuti rumus bilangan triangular \\( T_n = \\frac{n(n+1)}{2} \\). Untuk \\( n = 5 \\): \\( T_5 = \\frac{5 \\times (5 + 1)}{2} = \\frac{30}{2} = 15\\text{ titik} \\).`
                }
            ];
        
            soalfigural.forEach((item) => {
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