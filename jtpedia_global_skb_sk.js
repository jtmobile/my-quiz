/* Global Variabel */
        let JTPediaSelectedQuiz = 'JTPediaSKBGKhusus';
        let bank = [];
        let questionTracker = new Set();
        let idCounter = 1;
        let SelectQuXYZ = '';
        let SelectQuCtrl = '';
        const Nprefixes = '5';
        const prefixes = ['A', 'B', 'C', 'D', 'E'];

        const tKategori = 'SKB CPNS';
        const SelectedQuizA = 'SD';
        const SelectedQuizB = 'SMP';
        const SelectedQuizC = 'SMA';
        const SelectedQuizD = 'SMK';
        const SelectedQuizE = 'ALL';

        const descALL = `<b>Contoh-contoh Soal</b> Ujian Seleksi Kompetensi Bidang <b>${tKategori} Kompetensi Pedagogik Studi Kasus</b> untuk `;
        const descMIX = 'yang Menguji: Teori Belajar & Perkembangan Peserta Didik, Perencanaan Pembelajaran, Model & Strategi Pembelajaran, Pembelajaran Berdiferensiasi & Inklusif, Literasi & Numerasi, Inovasi Teknologi, Psikologi Pendidikan, Pengelolaan Kelas, Asesmen, Evaluasi, dan Refleksi Profesi Guru';
        const descA = `<span style="color:blue"><b>Guru ${SelectedQuizA}</b></span> ${descMIX}`;
        const descB = `<span style="color:blue"><b>Guru ${SelectedQuizB}</b></span> ${descMIX}`;
        const descC = `<span style="color:blue"><b>Guru ${SelectedQuizC}</b></span> ${descMIX}`;
        const descD = `<span style="color:blue"><b>Guru ${SelectedQuizD}</b></span> ${descMIX}`;
        
        const tInfoA = 'Pastikan setiap soal telah terjawab dan sudah diperiksa kembali sebelum menekan tombol Selesai.';
        const tInfoB = `Bank Soal ini dirancang khusus untuk persiapan Ujian ${tKategori} Kompetensi Pedagogik Berbasis Studi Kasus sesuai standar CAT BKN.`;
        const tInfoC = 'Periksalah kembali hasil kunci jawaban dan pembahasan untuk memperdalam pemahaman materi ujian.';
        const tInfoD = 'Periksa kembali setiap kunci jawaban dan pemabahasan pada aplikasi <b>JTPediaQuiz</b> ini dari berbagai sumber (lain)';
        
        document.addEventListener('DOMContentLoaded', function() {
            LoadSelectSoal();
        });

        function LoadSelectSoal(){
            const savedValue = localStorage.getItem(JTPediaSelectedQuiz);
            const InfoSelectBox = document.getElementById('InfoSelectBox'); 
            const textdesc = document.getElementById('textdesc');
            const texresult = document.getElementById('tResult');
                       
            if (savedValue) {
                SelectQuXYZ = savedValue;
                SelectQuCtrl = savedValue;
                InfoSelectBox.classList.remove('hidden');
            }

            if(SelectQuXYZ===SelectedQuizE){
                SelectALL();
                textdesc.innerHTML = `${descALL} ...`;
                texresult.textContent = `Evaluasi Pencapaian Skor ${tKategori} ...`;
            } else {
                if(SelectQuXYZ===SelectedQuizA){
                    SelectSoalA();
                    textdesc.innerHTML = `${descALL} ${descA}`;
                }else if(SelectQuXYZ===SelectedQuizB){
                    SelectSoalB();
                    textdesc.innerHTML = `${descALL} ${descB}`;
                }else if(SelectQuXYZ===SelectedQuizC){
                    SelectSoalC();
                    textdesc.innerHTML = `${descALL} ${descC}`;
                }else if(SelectQuXYZ===SelectedQuizD){
                    SelectSoalD();
                    textdesc.innerHTML = `${descALL} ${descD}`;
                }    

                texresult.textContent = `Evaluasi Pencapaian Skor ${tKategori} (Kopetensi Pedagogik Studi Kasus untuk Guru ${SelectQuXYZ})`;
            }
        }

        /* ==========================================================================
           1. COMPREHENSIVE CPNS QUESTION BANK GENERATOR (500 UNIQUE QUESTIONS)
           ========================================================================== */
                
        function generateJTPediaQuestions() {           
            if(SelectQuXYZ===SelectedQuizA){
                LoadSoalA();
            }else if(SelectQuXYZ===SelectedQuizB){
                LoadSoalB();
            }else if(SelectQuXYZ===SelectedQuizC){
                LoadSoalC();    
            }else if(SelectQuXYZ===SelectedQuizD){
                LoadSoalD();  
            }

            return bank;
        }

        /* soal dinamis */ 
        /* Change Select Option */
        function SelectSoalA(){
            const selectQu = document.getElementById("selectQuestionCount");
            const newOptions = [
            { value: "10", label: "10 Soal (Latihan Cepat)", selected: true },
            { value: "25", label: "25 Soal (Latihan Standard)", selected: false },
            { value: "50", label: "50 Soal (Latihan Sedang)", selected: false },
            { value: "75", label: "75 Soal (Latihan Lanjutan)", selected: false },
            { value: "100", label: "100 Soal (Separuh Bank Soal)", selected: false },
            { value: "150", label: "150 Soal (Latihan Intensif)", selected: false },
            { value: "200", label: "200 Soal (Maksimal Soal)", selected: false }
            ];

            if (selectQu) {
                selectQu.replaceChildren();

                newOptions.forEach((item) => {
                    const option = document.createElement("option");
                    option.value = item.value;
                    option.textContent = item.label;
                    if (item.selected) {
                    option.selected = true;
                    }
                    selectQu.appendChild(option);
                });

                const selectedItem = newOptions.find((item) => item.selected);
                if (selectedItem) {
                    selectQu.value = selectedItem.value;
                }
            }
		}

        function SelectSoalB(){
            const selectQu = document.getElementById("selectQuestionCount");
            const newOptions = [
                { value: "10", label: "10 Soal (Latihan Cepat)", selected: true },
                { value: "25", label: "25 Soal (Latihan Standard)", selected: false },
                { value: "50", label: "50 Soal (Latihan Sedang)", selected: false },
                { value: "75", label: "75 Soal (Latihan Lanjutan)", selected: false },
                { value: "100", label: "100 Soal (Separuh Bank Soal)", selected: false },
                { value: "150", label: "150 Soal (Latihan Intensif)", selected: false },
                { value: "200", label: "200 Soal (Maksimal Soal)", selected: false }
            ];

            if (selectQu) {
                selectQu.replaceChildren();

                newOptions.forEach((item) => {
                    const option = document.createElement("option");
                    option.value = item.value;
                    option.textContent = item.label;
                    if (item.selected) {
                    option.selected = true;
                    }
                    selectQu.appendChild(option);
                });

                const selectedItem = newOptions.find((item) => item.selected);
                if (selectedItem) {
                    selectQu.value = selectedItem.value;
                }
            }
		}

        function SelectSoalC(){
            const selectQu = document.getElementById("selectQuestionCount");
            const newOptions = [
            { value: "10", label: "10 Soal (Latihan Cepat)", selected: true },
            { value: "25", label: "25 Soal (Latihan Standard)", selected: false },
            { value: "50", label: "50 Soal (Latihan Sedang)", selected: false },
            { value: "100", label: "100 Soal (Separuh Bank Soal)", selected: false },
            { value: "150", label: "150 Soal (Latihan Intensif)", selected: false },
            { value: "200", label: "200 Soal (Maksimal Soal)", selected: false }
            ];

            if (selectQu) {
                selectQu.replaceChildren();

                newOptions.forEach((item) => {
                    const option = document.createElement("option");
                    option.value = item.value;
                    option.textContent = item.label;
                    if (item.selected) {
                    option.selected = true;
                    }
                    selectQu.appendChild(option);
                });

                const selectedItem = newOptions.find((item) => item.selected);
                if (selectedItem) {
                    selectQu.value = selectedItem.value;                    
                }
            }
		}

        function SelectSoalD(){
            const selectQu = document.getElementById("selectQuestionCount");
            const newOptions = [
            { value: "10", label: "10 Soal (Latihan Cepat)", selected: true },
            { value: "25", label: "25 Soal (Latihan Standard)", selected: false },
            { value: "50", label: "50 Soal (Latihan Lanjutan)", selected: false },
            { value: "90", label: "90 Soal (Separuh Bank Soal)", selected: false },
            { value: "150", label: "150 Soal (Latihan Intensif)", selected: false },
            { value: "180", label: "180 Soal (Maksimal Soal)", selected: false }
            ];

            if (selectQu) {
                selectQu.replaceChildren();

                newOptions.forEach((item) => {
                    const option = document.createElement("option");
                    option.value = item.value;
                    option.textContent = item.label;
                    if (item.selected) {
                    option.selected = true;
                    }
                    selectQu.appendChild(option);
                });

                const selectedItem = newOptions.find((item) => item.selected);
                if (selectedItem) {
                    selectQu.value = selectedItem.value;                    
                }
            }
		}

        function SelectALL(){
            const selectQu = document.getElementById("selectQuestionCount");
            const newOptions = [
            { value: "25", label: "25 Soal (Latihan Cepat)", selected: true },
            { value: "50", label: "50 Soal (Latihan Standard)", selected: false },
            { value: "150", label: "150 Soal (Latihan Intensif)", selected: false },
            { value: "250", label: "250 Soal (Separuh Bank Soal)", selected: false },
            { value: "500", label: "500 Soal (Maraton Soal SKD)", selected: false }
            ];

            if (selectQu) {
                selectQu.replaceChildren();

                newOptions.forEach((item) => {
                    const option = document.createElement("option");
                    option.value = item.value;
                    option.textContent = item.label;
                    if (item.selected) {
                    option.selected = true;
                    }
                    selectQu.appendChild(option);
                });

                const selectedItem = newOptions.find((item) => item.selected);
                if (selectedItem) {
                    selectQu.value = selectedItem.value;                    
                }
            }
		}

        /* myCUSTOM */
        const mapSelectQu = {
            SelectQuX: SelectedQuizA,
            SelectQuY: SelectedQuizB,
            SelectQuZ: SelectedQuizC,
            SelectQuD: SelectedQuizD,
            SelectQuALL: SelectedQuizE
        };

        Object.keys(mapSelectQu).forEach((id) => {
            const el = document.getElementById(id);
            const textpaket = document.getElementById('textpaket');
            const isipaket = document.getElementById('isipaket');
            if (el) {
                el.addEventListener("click", () => {
                    SelectQuXYZ = mapSelectQu[id];
                    textpaket.textContent = mapSelectQu[id];

                    if(SelectQuXYZ===SelectedQuizA){
                        isipaket.innerHTML = `${descALL} ${descA}`;
                    }else if(SelectQuXYZ===SelectedQuizB){
                        isipaket.innerHTML = `${descALL} ${descB}`;
                    }else if(SelectQuXYZ===SelectedQuizC){
                        isipaket.innerHTML = `${descALL} ${descC}`;
                    }else if(SelectQuXYZ===SelectedQuizD){
                        isipaket.innerHTML = `${descALL} ${descD}`;
                    }

                    openModal('ModalJTPediaEksekusi');

                });
            }
        });
