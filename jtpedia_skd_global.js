/* Global Variabel */
        let JTPediaSelectedQuiz = 'JTPediaSKD';
        let bank = [];
        let questionTracker = new Set();
        let idCounter = 1;
        let SelectQuXYZ = '';
        let SelectQuCtrl = '';
        
        const descALL = `<b>Contoh-contoh Soal</b> Ujian Seleksi Kompetensi Dasar <b>(SKD) CPNS</b> yang Mencakup`;
        const descA = `<b>Tes Wawasan Kebangsaan (TWK)</b> yang Terdiri dari Soal Pancasila, UUD 1945, NKRI, Bhineka Tunggal Ika, dan Tata Bahasa Indonesia Resmi`;
        const descB = `<b>Tes Intelegensi Umum (TIU)</b> yang Terdiri dari Soal Kemampuan Verbal, Kemampunan Numerik (Rumus Eksak dan Simbol), dan Kemampuan Pola Gambar Figural`;
        const descC = `<b>Tes Karakteristik Pribadi (TKP)</b> yang Terdiri dari Soal Pelayanan Publik, Kerjasama TIM, Adaftasi Teknologi, Integritas ASN dan Anti-Radikalisme`;

        const tKategori = 'SKD CPNS';
        const tInfoA = 'Pastikan setiap soal telah terjawab dan sudah diperiksa kembali sebelum menekan tombol Selesai.';
        const tInfoB = 'Bank Soal ini dirancang khusus untuk persiapan Seleksi SKD CPNS 2026/2027 (Guru & Tendik) sesuai standar CAT BKN.';
        const tInfoC = 'Periksalah kembali hasil kunci jawaban dan pembahasan untuk memperdalam pemahaman materi ujian.';
        const tInfoD = 'Periksa kembali setiap kunci jawaban dan pemabahasan pada aplikasi <b>JTPediaQuiz</b> ini dari berbagai sumber (lain)';
        
        document.addEventListener('DOMContentLoaded', function() {
            const savedValue = localStorage.getItem(JTPediaSelectedQuiz);
            const InfoSelectBox = document.getElementById('InfoSelectBox'); 
            const textdesc = document.getElementById('textdesc');
            const texresult = document.getElementById('tResult');
                       
            if (savedValue) {
                SelectQuXYZ = savedValue;
                SelectQuCtrl = savedValue;
                InfoSelectBox.classList.remove('hidden');
            }

            if(SelectQuXYZ==='ALL'){
                selectALL();
                textdesc.innerHTML = `${descALL} Tes Wawasan Kebangsaan (TWK), Tes Intelegensi Umum (TIU), dan Tes Karakteristik Pribadi (TKP)`;
                texresult.textContent = `Evaluasi Pencapaian Skor ${tKategori} (TWK, TIU, dan TKP) 2026/2027.`;
            } else {
                if(SelectQuXYZ==='TWK'){
                    selectTWK();
                    textdesc.innerHTML = `${descALL} ${descA}`;
                }else if(SelectQuXYZ==='TIU'){
                    selectTIU();
                    textdesc.innerHTML = `${descALL} ${descB}`;
                }else if(SelectQuXYZ==='TKP'){
                    selectTKP();
                    textdesc.innerHTML = `${descALL} ${descC}`;
                }
                texresult.textContent = `Evaluasi Pencapaian Skor ${tKategori} (${SelectQuXYZ}) 2026/2027.`;
            }
        });

        /* ==========================================================================
           1. COMPREHENSIVE CPNS QUESTION BANK GENERATOR (500 UNIQUE QUESTIONS)
           ========================================================================== */
                
        function generateJTPediaQuestions() {

            if(SelectQuXYZ==='TWK'){
                loadTWK();
            }else if(SelectQuXYZ==='TIU'){
                loadTIU();
            }else if(SelectQuXYZ==='TKP'){
                loadTKP();    
            }else if(SelectQuXYZ==='ALL'){
                loadTWK();
                loadTIU();
                loadTKP();  
            }

            return bank;
        }

        /* soal dinamis */ 
        /* Change Select Option */
        function selectTWK(){
            const selectQu = document.getElementById("selectQuestionCount");
            const newOptions = [
            { value: "10", label: "10 Soal (Latihan Cepat)", selected: true },
            { value: "25", label: "25 Soal (Latihan Standard)", selected: false },
            { value: "50", label: "50 Soal (Latihan Sedang)", selected: false },
            { value: "75", label: "75 Soal (Separuh Bank Soal)", selected: false },
            { value: "100", label: "100 Soal (Latihan Intensif)", selected: false },
            { value: "150", label: "150 Soal (Maksimal Soal)", selected: false }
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

        function selectTIU(){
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

        function selectTKP(){
            const selectQu = document.getElementById("selectQuestionCount");
            const newOptions = [
            { value: "10", label: "10 Soal (Latihan Cepat)", selected: true },
            { value: "25", label: "25 Soal (Latihan Standard)", selected: false },
            { value: "50", label: "50 Soal (Latihan Sedang)", selected: false },
            { value: "75", label: "75 Soal (Separuh Bank Soal)", selected: false },
            { value: "100", label: "100 Soal (Latihan Intensif)", selected: false },
            { value: "150", label: "150 Soal (Maksimal Soal)", selected: false }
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

        function selectALL(){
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
            SelectQuX: "TWK",
            SelectQuY: "TIU",
            SelectQuZ: "TKP",
            SelectQuALL: "ALL"
        };

        Object.keys(mapSelectQu).forEach((id) => {
            const el = document.getElementById(id);
            const textpaket = document.getElementById('textpaket');
            const isipaket = document.getElementById('isipaket');
            if (el) {
                el.addEventListener("click", () => {
                    SelectQuXYZ = mapSelectQu[id];
                    textpaket.textContent = mapSelectQu[id];

                    if(SelectQuXYZ==='TWK'){
                        isipaket.innerHTML = `${descALL} ${descA}`;
                    }else if(SelectQuXYZ==='TIU'){
                        isipaket.innerHTML = `${descALL} ${descB}`;
                    }else if(SelectQuXYZ==='TKP'){
                        isipaket.innerHTML = `${descALL} ${descC}`;
                    }else if(SelectQuXYZ==='ALL'){
                        isipaket.innerHTML = `${descALL} Tes Wawasan Kebangsaan (TWK), Tes Intelegensi Umum (TIU), dan Tes Karakteristik Pribadi (TKP)`;
                    }

                    openModal('ModalJTPediaEksekusi');

                });
            }
        });
