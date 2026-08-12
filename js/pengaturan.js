/* =========================================================

   TELURKITA PREMIUM V3

   js/pengaturan.js

   BAGIAN 1

   CORE, STORAGE & DEFAULT SETTINGS

========================================================= */





/* =========================================================

   STORAGE KEY

========================================================= */



const STORAGE_KEY_PENGATURAN =

    "telurkita_premium_v3_pengaturan";





/* =========================================================

   DEFAULT PENGATURAN

========================================================= */



const DEFAULT_PENGATURAN = {



    profil: {



        namaUsaha: "TelurKita",



        namaPemilik: "",



        nomorTelepon: "",



        alamatUsaha: "",



        catatanUsaha: ""



    },





    operasional: {



        satuanStok: "Rak",



        satuanPenjualan: "Rak",



        autoKurangiStok: true,



        autoTambahStok: true,



        hargaDefaultRak: 0,



        targetPenjualanMingguan: 0,



        targetOmzetMingguan: 0,



        operasionalMingguan: 0



    },





    notifikasi: {



        notifStokMenipis: true,



        batasMinimumStok: 5,



        notifPiutang: true,



        notifJatuhTempo: true



    }



};





/* =========================================================

   STATE PENGATURAN

========================================================= */



let dataPengaturan =

    null;





/* =========================================================

   DEEP CLONE

========================================================= */



function cloneDefaultPengaturan() {



    return JSON.parse(

        JSON.stringify(

            DEFAULT_PENGATURAN

        )

    );



}





/* =========================================================

   MERGE DATA

========================================================= */



function mergePengaturan(

    defaults,

    saved

) {



    if (

        !saved ||

        typeof saved !== "object"

    ) {



        return cloneDefaultPengaturan();



    }





    const result =

        cloneDefaultPengaturan();





    Object.keys(result).forEach(

        section => {



            if (

                saved[section] &&

                typeof saved[section] === "object"

            ) {



                Object.keys(

                    result[section]

                ).forEach(

                    key => {



                        if (

                            Object.prototype

                                .hasOwnProperty

                                .call(

                                    saved[section],

                                    key

                                )

                        ) {



                            result[section][key] =

                                saved[section][key];



                        }



                    }

                );



            }



        }

    );





    return result;



}





/* =========================================================

   LOAD STORAGE

========================================================= */



function loadPengaturan() {



    try {



        const raw =

            localStorage.getItem(

                STORAGE_KEY_PENGATURAN

            );





        if (!raw) {



            dataPengaturan =

                cloneDefaultPengaturan();





            return dataPengaturan;



        }





        const saved =

            JSON.parse(raw);





        dataPengaturan =

            mergePengaturan(

                DEFAULT_PENGATURAN,

                saved

            );





    } catch (error) {



        console.error(

            "Gagal membaca pengaturan:",

            error

        );





        dataPengaturan =

            cloneDefaultPengaturan();



    }





    return dataPengaturan;



}





/* =========================================================

   SAVE STORAGE

========================================================= */



function savePengaturan() {



    try {



        localStorage.setItem(

            STORAGE_KEY_PENGATURAN,

            JSON.stringify(

                dataPengaturan

            )

        );





        return true;



    } catch (error) {



        console.error(

            "Gagal menyimpan pengaturan:",

            error

        );





        tampilkanAlertPengaturan(

            "Gagal menyimpan pengaturan.",

            "danger"

        );





        return false;



    }



}





/* =========================================================

   GET ELEMENT

========================================================= */



function getPengaturanElement(

    id

) {



    return document.getElementById(id);



}





/* =========================================================

   SET VALUE

========================================================= */



function setPengaturanValue(

    id,

    value

) {



    const element =

        getPengaturanElement(id);





    if (!element) {



        return;



    }





    element.value =

        value ?? "";



}





/* =========================================================

   GET VALUE

========================================================= */



function getPengaturanValue(

    id

) {



    const element =

        getPengaturanElement(id);





    if (!element) {



        return "";



    }





    return element.value;



}





/* =========================================================

   SET CHECKBOX

========================================================= */



function setPengaturanChecked(

    id,

    value

) {



    const element =

        getPengaturanElement(id);





    if (!element) {



        return;



    }





    element.checked =

        Boolean(value);



}





/* =========================================================

   GET CHECKBOX

========================================================= */



function getPengaturanChecked(

    id

) {



    const element =

        getPengaturanElement(id);





    if (!element) {



        return false;



    }





    return element.checked;



}





/* =========================================================

   SET TEXT

========================================================= */



function setPengaturanText(

    id,

    value

) {



    const element =

        getPengaturanElement(id);





    if (!element) {



        return;



    }





    element.textContent =

        value ?? "";



}





/* =========================================================

   ANGKA AMAN

========================================================= */



function angkaPengaturan(

    value

) {



    const number =

        Number(value);





    if (

        !Number.isFinite(number)

    ) {



        return 0;



    }





    return Math.max(

        0,

        number

    );



}





/* =========================================================

   FORMAT RUPIAH

========================================================= */



function formatRupiahPengaturan(

    value

) {



    const number =

        angkaPengaturan(value);





    return new Intl.NumberFormat(

        "id-ID",

        {

            style: "currency",

            currency: "IDR",

            minimumFractionDigits: 0,

            maximumFractionDigits: 0

        }

    ).format(number);



}





/* =========================================================

   ALERT

========================================================= */



function tampilkanAlertPengaturan(

    message,

    type = "success"

) {



    const container =

        getPengaturanElement(

            "alertPengaturan"

        );





    if (!container) {



        return;



    }





    container.innerHTML = `



        <div

            class="alert

                   alert-${type}

                   alert-dismissible

                   fade

                   show"

            role="alert">



            <i

                class="bi ${

                    type === "success"

                        ? "bi-check-circle-fill"

                        : "bi-exclamation-triangle-fill"

                }

                me-2">

            </i>



            ${message}



            <button

                type="button"

                class="btn-close"

                data-bs-dismiss="alert"

                aria-label="Close">

            </button>



        </div>



    `;





    setTimeout(

        () => {



            const alert =

                container.querySelector(

                    ".alert"

                );





            if (alert) {



                alert.remove();



            }



        },

        3500

    );



}





/* =========================================================

   NORMALISASI DATA PENGATURAN

========================================================= */



function normalisasiPengaturan() {



    if (!dataPengaturan) {



        dataPengaturan =

            cloneDefaultPengaturan();



    }





    dataPengaturan.profil =

        dataPengaturan.profil ||

        {};





    dataPengaturan.operasional =

        dataPengaturan.operasional ||

        {};





    dataPengaturan.notifikasi =

        dataPengaturan.notifikasi ||

        {};





    dataPengaturan.operasional

        .satuanStok =

        "Rak";





    dataPengaturan.operasional

        .satuanPenjualan =

        "Rak";





    dataPengaturan.operasional

        .hargaDefaultRak =

        angkaPengaturan(

            dataPengaturan.operasional

                .hargaDefaultRak

        );





    dataPengaturan.operasional

        .targetPenjualanMingguan =

        angkaPengaturan(

            dataPengaturan.operasional

                .targetPenjualanMingguan

        );





    dataPengaturan.operasional

        .targetOmzetMingguan =

        angkaPengaturan(

            dataPengaturan.operasional

                .targetOmzetMingguan

        );





    dataPengaturan.operasional

        .operasionalMingguan =

        angkaPengaturan(

            dataPengaturan.operasional

                .operasionalMingguan

        );





    dataPengaturan.notifikasi

        .batasMinimumStok =

        angkaPengaturan(

            dataPengaturan.notifikasi

                .batasMinimumStok

        );





    return dataPengaturan;



}





/* =========================================================

   INIT DATA PENGATURAN

========================================================= */



function initDataPengaturan() {



    loadPengaturan();



    normalisasiPengaturan();



    savePengaturan();



}
/* =========================================================
   TELURKITA PREMIUM V3
   js/pengaturan.js
   BAGIAN 2
   LOAD DATA KE FORM & SIMPAN PENGATURAN
========================================================= */


/* =========================================================
   LOAD PROFIL KE FORM
========================================================= */

function loadProfilKeForm() {

    if (!dataPengaturan) {
        initDataPengaturan();
    }


    const profil =
        dataPengaturan.profil || {};


    setPengaturanValue(
        "namaUsaha",
        profil.namaUsaha
    );


    setPengaturanValue(
        "namaPemilik",
        profil.namaPemilik
    );


    setPengaturanValue(
        "nomorTeleponUsaha",
        profil.nomorTelepon
    );


    setPengaturanValue(
        "alamatUsaha",
        profil.alamatUsaha
    );


    setPengaturanValue(
        "catatanUsaha",
        profil.catatanUsaha
    );

}


/* =========================================================
   LOAD OPERASIONAL KE FORM
========================================================= */

function loadOperasionalKeForm() {

    if (!dataPengaturan) {
        initDataPengaturan();
    }


    const operasional =
        dataPengaturan.operasional || {};


    /*
     * Satuan dikunci sebagai Rak
     * sesuai blueprint Premium V3.
     */

    setPengaturanValue(
        "hargaDefaultRak",
        operasional.hargaDefaultRak
    );


    setPengaturanValue(
        "targetPenjualanMingguan",
        operasional.targetPenjualanMingguan
    );


    setPengaturanValue(
        "targetOmzetMingguan",
        operasional.targetOmzetMingguan
    );


    setPengaturanValue(
        "operasionalMingguan",
        operasional.operasionalMingguan
    );


    setPengaturanChecked(
        "autoKurangiStok",
        operasional.autoKurangiStok
    );


    setPengaturanChecked(
        "autoTambahStok",
        operasional.autoTambahStok
    );

}


/* =========================================================
   LOAD NOTIFIKASI KE FORM
========================================================= */

function loadNotifikasiKeForm() {

    if (!dataPengaturan) {
        initDataPengaturan();
    }


    const notifikasi =
        dataPengaturan.notifikasi || {};


    setPengaturanChecked(
        "notifStokMenipis",
        notifikasi.notifStokMenipis
    );


    setPengaturanValue(
        "batasMinimumStok",
        notifikasi.batasMinimumStok
    );


    setPengaturanChecked(
        "notifPiutang",
        notifikasi.notifPiutang
    );


    setPengaturanChecked(
        "notifJatuhTempo",
        notifikasi.notifJatuhTempo
    );

}


/* =========================================================
   LOAD SELURUH FORM
========================================================= */

function loadSemuaPengaturanKeForm() {

    loadProfilKeForm();

    loadOperasionalKeForm();

    loadNotifikasiKeForm();

}


/* =========================================================
   AMBIL DATA PROFIL DARI FORM
========================================================= */

function ambilProfilDariForm() {

    return {

        namaUsaha:
            getPengaturanValue(
                "namaUsaha"
            ).trim(),

        namaPemilik:
            getPengaturanValue(
                "namaPemilik"
            ).trim(),

        nomorTelepon:
            getPengaturanValue(
                "nomorTeleponUsaha"
            ).trim(),

        alamatUsaha:
            getPengaturanValue(
                "alamatUsaha"
            ).trim(),

        catatanUsaha:
            getPengaturanValue(
                "catatanUsaha"
            ).trim()

    };

}


/* =========================================================
   AMBIL DATA OPERASIONAL DARI FORM
========================================================= */

function ambilOperasionalDariForm() {

    return {

        /*
         * Tetap Rak.
         * Tidak boleh berubah menjadi satuan lain.
         */

        satuanStok: "Rak",

        satuanPenjualan: "Rak",

        autoKurangiStok:
            getPengaturanChecked(
                "autoKurangiStok"
            ),

        autoTambahStok:
            getPengaturanChecked(
                "autoTambahStok"
            ),

        hargaDefaultRak:
            angkaPengaturan(
                getPengaturanValue(
                    "hargaDefaultRak"
                )
            ),

        targetPenjualanMingguan:
            angkaPengaturan(
                getPengaturanValue(
                    "targetPenjualanMingguan"
                )
            ),

        targetOmzetMingguan:
            angkaPengaturan(
                getPengaturanValue(
                    "targetOmzetMingguan"
                )
            ),

        operasionalMingguan:
            angkaPengaturan(
                getPengaturanValue(
                    "operasionalMingguan"
                )
            )

    };

}


/* =========================================================
   AMBIL DATA NOTIFIKASI DARI FORM
========================================================= */

function ambilNotifikasiDariForm() {

    return {

        notifStokMenipis:
            getPengaturanChecked(
                "notifStokMenipis"
            ),

        batasMinimumStok:
            angkaPengaturan(
                getPengaturanValue(
                    "batasMinimumStok"
                )
            ),

        notifPiutang:
            getPengaturanChecked(
                "notifPiutang"
            ),

        notifJatuhTempo:
            getPengaturanChecked(
                "notifJatuhTempo"
            )

    };

}


/* =========================================================
   VALIDASI PROFIL
========================================================= */

function validasiProfilPengaturan() {

    const namaUsaha =
        getPengaturanValue(
            "namaUsaha"
        ).trim();


    if (!namaUsaha) {

        tampilkanAlertPengaturan(
            "Nama usaha wajib diisi.",
            "warning"
        );


        const input =
            getPengaturanElement(
                "namaUsaha"
            );


        if (input) {
            input.focus();
        }


        return false;

    }


    return true;

}


/* =========================================================
   VALIDASI OPERASIONAL
========================================================= */

function validasiOperasionalPengaturan() {

    const harga =
        angkaPengaturan(
            getPengaturanValue(
                "hargaDefaultRak"
            )
        );


    const targetRak =
        angkaPengaturan(
            getPengaturanValue(
                "targetPenjualanMingguan"
            )
        );


    const targetOmzet =
        angkaPengaturan(
            getPengaturanValue(
                "targetOmzetMingguan"
            )
        );


    const operasional =
        angkaPengaturan(
            getPengaturanValue(
                "operasionalMingguan"
            )
        );


    if (harga < 0) {

        tampilkanAlertPengaturan(
            "Harga default per Rak tidak valid.",
            "warning"
        );

        return false;

    }


    if (targetRak < 0) {

        tampilkanAlertPengaturan(
            "Target penjualan tidak valid.",
            "warning"
        );

        return false;

    }


    if (targetOmzet < 0) {

        tampilkanAlertPengaturan(
            "Target omzet tidak valid.",
            "warning"
        );

        return false;

    }


    if (operasional < 0) {

        tampilkanAlertPengaturan(
            "Biaya operasional tidak valid.",
            "warning"
        );

        return false;

    }


    return true;

}


/* =========================================================
   VALIDASI NOTIFIKASI
========================================================= */

function validasiNotifikasiPengaturan() {

    const batas =
        angkaPengaturan(
            getPengaturanValue(
                "batasMinimumStok"
            )
        );


    if (batas < 0) {

        tampilkanAlertPengaturan(
            "Batas minimum stok tidak valid.",
            "warning"
        );

        return false;

    }


    return true;

}


/* =========================================================
   SIMPAN PROFIL
========================================================= */

function simpanProfilPengaturan() {

    if (
        !validasiProfilPengaturan()
    ) {

        return;

    }


    dataPengaturan.profil =
        ambilProfilDariForm();


    if (
        savePengaturan()
    ) {

        tampilkanAlertPengaturan(
            "Profil usaha berhasil disimpan.",
            "success"
        );

    }

}


/* =========================================================
   SIMPAN OPERASIONAL
========================================================= */

function simpanOperasionalPengaturan() {

    if (
        !validasiOperasionalPengaturan()
    ) {

        return;

    }


    dataPengaturan.operasional =
        ambilOperasionalDariForm();


    if (
        savePengaturan()
    ) {

        tampilkanAlertPengaturan(
            "Pengaturan operasional berhasil disimpan.",
            "success"
        );

    }

}


/* =========================================================
   SIMPAN NOTIFIKASI
========================================================= */

function simpanNotifikasiPengaturan() {

    if (
        !validasiNotifikasiPengaturan()
    ) {

        return;

    }


    dataPengaturan.notifikasi =
        ambilNotifikasiDariForm();


    if (
        savePengaturan()
    ) {

        tampilkanAlertPengaturan(
            "Pengaturan notifikasi berhasil disimpan.",
            "success"
        );

    }

}


/* =========================================================
   SIMPAN SEMUA
========================================================= */

function simpanSemuaPengaturan() {

    if (
        !validasiProfilPengaturan()
    ) {
        return;
    }


    if (
        !validasiOperasionalPengaturan()
    ) {
        return;
    }


    if (
        !validasiNotifikasiPengaturan()
    ) {
        return;
    }


    dataPengaturan.profil =
        ambilProfilDariForm();


    dataPengaturan.operasional =
        ambilOperasionalDariForm();


    dataPengaturan.notifikasi =
        ambilNotifikasiDariForm();


    if (
        savePengaturan()
    ) {

        tampilkanAlertPengaturan(
            "Semua pengaturan berhasil disimpan.",
            "success"
        );

    }

}


/* =========================================================
   UPDATE NAMA USAHA DI TITLE
========================================================= */

function updateNamaUsahaPengaturan() {

    const nama =
        dataPengaturan
            ?.profil
            ?.namaUsaha ||
        "TelurKita";


    document.title =
        `${nama} — Pengaturan`;

}


/* =========================================================
   LOAD AWAL FORM
========================================================= */

function prepareFormPengaturan() {

    if (!dataPengaturan) {

        initDataPengaturan();

    }


    loadSemuaPengaturanKeForm();

    updateNamaUsahaPengaturan();

}
/* =========================================================
   TELURKITA PREMIUM V3
   js/pengaturan.js
   BAGIAN 3
   TAB, BACKUP, RESTORE & RESET DATA
========================================================= */


/* =========================================================
   PINDAH TAB PENGATURAN
========================================================= */

function bukaTabPengaturan(tab) {

    const tabs =
        document.querySelectorAll(
            ".setting-tab-content"
        );


    const buttons =
        document.querySelectorAll(
            "[data-setting-tab]"
        );


    tabs.forEach(
        section => {

            section.classList.add(
                "d-none"
            );

        }
    );


    buttons.forEach(
        button => {

            button.classList.remove(
                "active"
            );

        }
    );


    const target =
        getPengaturanElement(
            `settingTab${capitalizePengaturan(tab)}`
        );


    if (target) {

        target.classList.remove(
            "d-none"
        );

    }


    const button =
        document.querySelector(
            `[data-setting-tab="${tab}"]`
        );


    if (button) {

        button.classList.add(
            "active"
        );

    }

}


/* =========================================================
   CAPITALIZE
========================================================= */

function capitalizePengaturan(
    value
) {

    if (!value) {

        return "";

    }


    return (
        value.charAt(0).toUpperCase() +
        value.slice(1)
    );

}


/* =========================================================
   SETUP TAB
========================================================= */

function setupTabPengaturan() {

    const buttons =
        document.querySelectorAll(
            "[data-setting-tab]"
        );


    buttons.forEach(
        button => {

            button.addEventListener(
                "click",
                () => {

                    const tab =
                        button.dataset
                            .settingTab;


                    bukaTabPengaturan(
                        tab
                    );

                }
            );

        }
    );

}


/* =========================================================
   BACKUP DATA
========================================================= */

function exportDataPengaturan() {

    try {

        /*
         * Ambil seluruh LocalStorage.
         * Dengan demikian backup mencakup
         * data TelurKita yang digunakan
         * oleh modul-modul Premium V3.
         */

        const backup = {};


        for (
            let i = 0;
            i < localStorage.length;
            i++
        ) {

            const key =
                localStorage.key(i);


            if (!key) {
                continue;
            }


            backup[key] =
                localStorage.getItem(
                    key
                );

        }


        const payload = {

            aplikasi:
                "TelurKita",

            versi:
                "Premium V3",

            tanggalBackup:
                new Date().toISOString(),

            data:
                backup

        };


        const json =
            JSON.stringify(
                payload,
                null,
                2
            );


        const blob =
            new Blob(
                [json],
                {
                    type:
                        "application/json"
                }
            );


        const url =
            URL.createObjectURL(
                blob
            );


        const link =
            document.createElement(
                "a"
            );


        const tanggal =
            new Date()
                .toISOString()
                .slice(
                    0,
                    10
                );


        link.href =
            url;


        link.download =
            `TelurKita-Premium-V3-Backup-${tanggal}.json`;


        document.body.appendChild(
            link
        );


        link.click();


        link.remove();


        URL.revokeObjectURL(
            url
        );


        tampilkanAlertPengaturan(
            "Backup data berhasil dibuat.",
            "success"
        );


    } catch (error) {

        console.error(
            "Gagal melakukan backup:",
            error
        );


        tampilkanAlertPengaturan(
            "Backup data gagal dibuat.",
            "danger"
        );

    }

}


/* =========================================================
   PILIH FILE IMPORT
========================================================= */

function pilihFileImportPengaturan() {

    const input =
        getPengaturanElement(
            "inputImportData"
        );


    if (input) {

        input.click();

    }

}


/* =========================================================
   BACA FILE IMPORT
========================================================= */

function importDataPengaturan(
    event
) {

    const input =
        event.target;


    if (
        !input ||
        !input.files ||
        !input.files.length
    ) {

        return;

    }


    const file =
        input.files[0];


    const reader =
        new FileReader();


    reader.onload =
        function () {

            try {

                const payload =
                    JSON.parse(
                        reader.result
                    );


                if (
                    !payload ||
                    typeof payload !==
                        "object"
                ) {

                    throw new Error(
                        "Format file tidak valid."
                    );

                }


                if (
                    payload.aplikasi !==
                    "TelurKita"
                ) {

                    throw new Error(
                        "File bukan backup TelurKita."
                    );

                }


                if (
                    !payload.data ||
                    typeof payload.data !==
                        "object"
                ) {

                    throw new Error(
                        "Data backup tidak ditemukan."
                    );

                }


                const konfirmasi =
                    confirm(
                        "Pulihkan backup TelurKita?\n\n" +
                        "Data yang memiliki key sama " +
                        "akan ditimpa oleh data backup."
                    );


                if (!konfirmasi) {

                    input.value = "";

                    return;

                }


                Object.entries(
                    payload.data
                ).forEach(
                    (
                        [key, value]
                    ) => {

                        localStorage.setItem(
                            key,
                            value
                        );

                    }
                );


                /*
                 * Muat kembali pengaturan
                 * setelah restore.
                 */

                initDataPengaturan();

                prepareFormPengaturan();


                tampilkanAlertPengaturan(
                    "Data berhasil dipulihkan. Halaman akan dimuat ulang.",
                    "success"
                );


                setTimeout(
                    () => {

                        window.location.reload();

                    },
                    1000
                );


            } catch (error) {

                console.error(
                    "Gagal restore:",
                    error
                );


                tampilkanAlertPengaturan(
                    "File backup tidak valid atau rusak.",
                    "danger"
                );

            }


            input.value = "";

        };


    reader.onerror =
        function () {

            tampilkanAlertPengaturan(
                "File tidak dapat dibaca.",
                "danger"
            );


            input.value = "";

        };


    reader.readAsText(
        file
    );

}


/* =========================================================
   RESET SELURUH DATA
========================================================= */

function resetSeluruhDataPengaturan() {

    const konfirmasiPertama =
        confirm(
            "PERINGATAN!\n\n" +
            "Anda akan menghapus seluruh data " +
            "TelurKita dari perangkat ini.\n\n" +
            "Pastikan Anda sudah membuat backup " +
            "jika data masih diperlukan.\n\n" +
            "Lanjutkan?"
        );


    if (
        !konfirmasiPertama
    ) {

        return;

    }


    const konfirmasiKedua =
        prompt(
            "Untuk memastikan, ketik:\n\n" +
            "HAPUS DATA"
        );


    if (
        konfirmasiKedua !==
        "HAPUS DATA"
    ) {

        tampilkanAlertPengaturan(
            "Penghapusan dibatalkan.",
            "warning"
        );


        return;

    }


    try {

        /*
         * Hapus seluruh LocalStorage.
         */

        localStorage.clear();


        /*
         * Kembalikan pengaturan
         * ke kondisi default.
         */

        dataPengaturan =
            cloneDefaultPengaturan();


        savePengaturan();


        tampilkanAlertPengaturan(
            "Seluruh data telah dihapus. Aplikasi dikembalikan ke pengaturan awal.",
            "success"
        );


        setTimeout(
            () => {

                window.location.reload();

            },
            1000
        );


    } catch (error) {

        console.error(
            "Gagal menghapus data:",
            error
        );


        tampilkanAlertPengaturan(
            "Gagal menghapus seluruh data.",
            "danger"
        );

    }

}


/* =========================================================
   SETUP BACKUP & RESTORE
========================================================= */

function setupDataPengaturan() {

    const btnExport =
        getPengaturanElement(
            "btnExportData"
        );


    const btnImport =
        getPengaturanElement(
            "btnImportData"
        );


    const inputImport =
        getPengaturanElement(
            "inputImportData"
        );


    const btnReset =
        getPengaturanElement(
            "btnResetData"
        );


    if (btnExport) {

        btnExport.addEventListener(
            "click",
            exportDataPengaturan
        );

    }


    if (btnImport) {

        btnImport.addEventListener(
            "click",
            pilihFileImportPengaturan
        );

    }


    if (inputImport) {

        inputImport.addEventListener(
            "change",
            importDataPengaturan
        );

    }


    if (btnReset) {

        btnReset.addEventListener(
            "click",
            resetSeluruhDataPengaturan
        );

    }

}


/* =========================================================
   SETUP BUTTON SIMPAN
========================================================= */

function setupSimpanPengaturan() {

    const btnProfil =
        getPengaturanElement(
            "btnSimpanProfil"
        );


    const btnOperasional =
        getPengaturanElement(
            "btnSimpanOperasional"
        );


    const btnNotifikasi =
        getPengaturanElement(
            "btnSimpanNotifikasi"
        );


    if (btnProfil) {

        btnProfil.addEventListener(
            "click",
            simpanProfilPengaturan
        );

    }


    if (btnOperasional) {

        btnOperasional.addEventListener(
            "click",
            simpanOperasionalPengaturan
        );

    }


    if (btnNotifikasi) {

        btnNotifikasi.addEventListener(
            "click",
            simpanNotifikasiPengaturan
        );

    }

}


/* =========================================================
   EVENT PERUBAHAN FORM
========================================================= */

function setupFormPengaturan() {

    const inputNamaUsaha =
        getPengaturanElement(
            "namaUsaha"
        );


    if (inputNamaUsaha) {

        inputNamaUsaha.addEventListener(
            "input",
            () => {

                const value =
                    inputNamaUsaha.value
                        .trim();


                if (value) {

                    document.title =
                        `${value} — Pengaturan`;

                }

            }
        );

    }


    /*
     * Mencegah angka negatif
     * pada input numerik.
     */

    const numberInputs =
        document.querySelectorAll(
            'input[type="number"]'
        );


    numberInputs.forEach(
        input => {

            input.addEventListener(
                "input",
                () => {

                    if (
                        Number(input.value) <
                        0
                    ) {

                        input.value = 0;

                    }

                }
            );

        }
    );

}


/* =========================================================
   EVENT KEYBOARD
========================================================= */

function setupKeyboardPengaturan() {

    document.addEventListener(
        "keydown",
        event => {

            /*
             * Ctrl + S
             * menyimpan seluruh pengaturan.
             */

            if (
                event.ctrlKey &&
                event.key.toLowerCase() ===
                    "s"
            ) {

                event.preventDefault();

                simpanSemuaPengaturan();

            }

        }
    );

}


/* =========================================================
   STORAGE EVENT
========================================================= */

function setupStoragePengaturan() {

    window.addEventListener(
        "storage",
        event => {

            if (
                event.key ===
                STORAGE_KEY_PENGATURAN
            ) {

                loadPengaturan();

                normalisasiPengaturan();

                loadSemuaPengaturanKeForm();

                updateNamaUsahaPengaturan();

            }

        }
    );

}
/* =========================================================
   TELURKITA PREMIUM V3
   js/pengaturan.js
   BAGIAN 4
   INITIALIZATION & FINAL
========================================================= */


/* =========================================================
   SETUP SELURUH EVENT
========================================================= */

function initEventPengaturan() {

    setupTabPengaturan();

    setupSimpanPengaturan();

    setupDataPengaturan();

    setupFormPengaturan();

    setupKeyboardPengaturan();

    setupStoragePengaturan();

}


/* =========================================================
   INITIALIZE PENGATURAN
========================================================= */

function initPengaturan() {

    /*
     * 1. Siapkan data dari LocalStorage
     */

    initDataPengaturan();


    /*
     * 2. Pastikan struktur data valid
     */

    normalisasiPengaturan();


    /*
     * 3. Masukkan data ke seluruh form
     */

    prepareFormPengaturan();


    /*
     * 4. Pasang seluruh event
     */

    initEventPengaturan();


    /*
     * 5. Pastikan tab pertama aktif
     */

    bukaTabPengaturan(
        "profil"
    );


    console.log(
        "TelurKita Premium V3 — Pengaturan siap."
    );

}


/* =========================================================
   DOCUMENT READY
========================================================= */

if (
    document.readyState ===
    "loading"
) {

    document.addEventListener(
        "DOMContentLoaded",
        initPengaturan
    );

} else {

    initPengaturan();

}