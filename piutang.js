/* =====================================================
   TELURKITA PREMIUM V3
   js/piutang.js
   BAGIAN 1
   CORE DATA & KONFIGURASI PIUTANG
===================================================== */


/* =====================================================
   KONFIGURASI
===================================================== */

const PIUTANG_STORAGE_KEY =
    "telurKita_piutang";


/*
 * Semua transaksi piutang disimpan
 * dalam satu storage khusus piutang.
 *
 * Tidak membuat database baru di luar
 * struktur TelurKita Premium V3.
 */


/* =====================================================
   STATE UTAMA
===================================================== */

let piutangData = [];

let piutangSedangDiedit = null;

let piutangSedangDilihat = null;


/* =====================================================
   ELEMENT HTML
===================================================== */

const formPiutang =
    document.getElementById(
        "formPiutang"
    );


const piutangId =
    document.getElementById(
        "piutangId"
    );


const tanggalPiutang =
    document.getElementById(
        "tanggalPiutang"
    );


const nomorPiutang =
    document.getElementById(
        "nomorPiutang"
    );


const namaPelangganPiutang =
    document.getElementById(
        "namaPelangganPiutang"
    );


const nomorHpPiutang =
    document.getElementById(
        "nomorHpPiutang"
    );


const jumlahRakPiutang =
    document.getElementById(
        "jumlahRakPiutang"
    );


const hargaRakPiutang =
    document.getElementById(
        "hargaRakPiutang"
    );


const totalPiutangForm =
    document.getElementById(
        "totalPiutangForm"
    );


const dibayarPiutang =
    document.getElementById(
        "dibayarPiutang"
    );


const sisaPiutangForm =
    document.getElementById(
        "sisaPiutangForm"
    );


const metodePembayaranPiutang =
    document.getElementById(
        "metodePembayaranPiutang"
    );


const jatuhTempoPiutang =
    document.getElementById(
        "jatuhTempoPiutang"
    );


const catatanPiutang =
    document.getElementById(
        "catatanPiutang"
    );


const btnSimpanPiutang =
    document.getElementById(
        "btnSimpanPiutang"
    );


const piutangTable =
    document.getElementById(
        "piutangTable"
    );


const cariPiutang =
    document.getElementById(
        "cariPiutang"
    );


const filterStatusPiutang =
    document.getElementById(
        "filterStatusPiutang"
    );


const sortPiutang =
    document.getElementById(
        "sortPiutang"
    );


const totalPiutang =
    document.getElementById(
        "totalPiutang"
    );


const piutangBelumLunas =
    document.getElementById(
        "piutangBelumLunas"
    );


const piutangLunas =
    document.getElementById(
        "piutangLunas"
    );


const ringkasanJumlahPiutang =
    document.getElementById(
        "ringkasanJumlahPiutang"
    );


const ringkasanTotalPiutang =
    document.getElementById(
        "ringkasanTotalPiutang"
    );


const ringkasanSudahDibayar =
    document.getElementById(
        "ringkasanSudahDibayar"
    );


const ringkasanSisaPiutang =
    document.getElementById(
        "ringkasanSisaPiutang"
    );


const emptyPiutang =
    document.getElementById(
        "emptyPiutang"
    );


const alertPiutang =
    document.getElementById(
        "alertPiutang"
    );


/* =====================================================
   ELEMENT DETAIL
===================================================== */

const detailPiutangId =
    document.getElementById(
        "detailPiutangId"
    );


const detailNomorPiutang =
    document.getElementById(
        "detailNomorPiutang"
    );


const detailTanggalPiutang =
    document.getElementById(
        "detailTanggalPiutang"
    );


const detailNamaPelanggan =
    document.getElementById(
        "detailNamaPelanggan"
    );


const detailNomorHp =
    document.getElementById(
        "detailNomorHp"
    );


const detailJumlahRak =
    document.getElementById(
        "detailJumlahRak"
    );


const detailHargaRak =
    document.getElementById(
        "detailHargaRak"
    );


const detailTotalPiutang =
    document.getElementById(
        "detailTotalPiutang"
    );


const detailTotalPembayaran =
    document.getElementById(
        "detailTotalPembayaran"
    );


const detailSudahDibayar =
    document.getElementById(
        "detailSudahDibayar"
    );


const detailSisaPiutang =
    document.getElementById(
        "detailSisaPiutang"
    );


const detailStatusPiutang =
    document.getElementById(
        "detailStatusPiutang"
    );


const detailJatuhTempo =
    document.getElementById(
        "detailJatuhTempo"
    );


const detailJatuhTempoContainer =
    document.getElementById(
        "detailJatuhTempoContainer"
    );


const detailCatatan =
    document.getElementById(
        "detailCatatan"
    );


const detailCatatanContainer =
    document.getElementById(
        "detailCatatanContainer"
    );


const riwayatPembayaranPiutang =
    document.getElementById(
        "riwayatPembayaranPiutang"
    );


const btnBayarPiutangDetail =
    document.getElementById(
        "btnBayarPiutangDetail"
    );


/* =====================================================
   ELEMENT PEMBAYARAN
===================================================== */

const bayarPiutangId =
    document.getElementById(
        "bayarPiutangId"
    );


const bayarNamaPelanggan =
    document.getElementById(
        "bayarNamaPelanggan"
    );


const bayarNomorTransaksi =
    document.getElementById(
        "bayarNomorTransaksi"
    );


const bayarSisaPiutang =
    document.getElementById(
        "bayarSisaPiutang"
    );


const tanggalPembayaranPiutang =
    document.getElementById(
        "tanggalPembayaranPiutang"
    );


const nominalPembayaranPiutang =
    document.getElementById(
        "nominalPembayaranPiutang"
    );


const metodePembayaranPelunasan =
    document.getElementById(
        "metodePembayaranPelunasan"
    );


const keteranganPembayaranPiutang =
    document.getElementById(
        "keteranganPembayaranPiutang"
    );


const sisaSetelahPembayaran =
    document.getElementById(
        "sisaSetelahPembayaran"
    );


const btnSimpanPembayaranPiutang =
    document.getElementById(
        "btnSimpanPembayaranPiutang"
    );


/* =====================================================
   MODAL
===================================================== */

const modalPiutangElement =
    document.getElementById(
        "modalPiutang"
    );


const modalDetailPiutangElement =
    document.getElementById(
        "modalDetailPiutang"
    );


const modalBayarPiutangElement =
    document.getElementById(
        "modalBayarPiutang"
    );


let modalPiutang = null;

let modalDetailPiutang = null;

let modalBayarPiutang = null;


/* =====================================================
   INISIALISASI BOOTSTRAP MODAL
===================================================== */

function initModalPiutang() {

    if (
        typeof bootstrap ===
        "undefined"
    ) {

        return;

    }


    if (modalPiutangElement) {

        modalPiutang =
            bootstrap.Modal
                .getOrCreateInstance(
                    modalPiutangElement
                );

    }


    if (modalDetailPiutangElement) {

        modalDetailPiutang =
            bootstrap.Modal
                .getOrCreateInstance(
                    modalDetailPiutangElement
                );

    }


    if (modalBayarPiutangElement) {

        modalBayarPiutang =
            bootstrap.Modal
                .getOrCreateInstance(
                    modalBayarPiutangElement
                );

    }

}


/* =====================================================
   FORMAT RUPIAH
===================================================== */

function rupiahPiutang(
    angka
) {

    const nilai =
        Number(angka) || 0;


    return new Intl.NumberFormat(
        "id-ID",
        {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }
    ).format(nilai);

}


/* =====================================================
   FORMAT ANGKA
===================================================== */

function angkaPiutang(
    angka
) {

    return new Intl.NumberFormat(
        "id-ID"
    ).format(
        Number(angka) || 0
    );

}


/* =====================================================
   TANGGAL HARI INI
===================================================== */

function tanggalHariIniPiutang() {

    const sekarang =
        new Date();


    const tahun =
        sekarang.getFullYear();


    const bulan =
        String(
            sekarang.getMonth() + 1
        ).padStart(
            2,
            "0"
        );


    const hari =
        String(
            sekarang.getDate()
        ).padStart(
            2,
            "0"
        );


    return `${tahun}-${bulan}-${hari}`;

}


/* =====================================================
   NOMOR TRANSAKSI OTOMATIS
===================================================== */

function generateNomorPiutang() {

    const tanggal =
        new Date();


    const tahun =
        tanggal.getFullYear();


    const bulan =
        String(
            tanggal.getMonth() + 1
        ).padStart(
            2,
            "0"
        );


    const hari =
        String(
            tanggal.getDate()
        ).padStart(
            2,
            "0"
        );


    const prefix =
        `PI-${tahun}${bulan}${hari}`;


    const jumlahHariIni =
        piutangData.filter(
            item =>
                String(
                    item.nomor || ""
                ).startsWith(
                    prefix
                )
        ).length + 1;


    return (
        prefix +
        "-" +
        String(
            jumlahHariIni
        ).padStart(
            3,
            "0"
        )
    );

}


/* =====================================================
   HITUNG TOTAL PENJUALAN
===================================================== */

function hitungTotalPiutang() {

    const rak =
        Number(
            jumlahRakPiutang?.value
        ) || 0;


    const harga =
        Number(
            hargaRakPiutang?.value
        ) || 0;


    return rak * harga;

}


/* =====================================================
   HITUNG SISA PIUTANG
===================================================== */

function hitungSisaPiutang() {

    const total =
        hitungTotalPiutang();


    const dibayar =
        Number(
            dibayarPiutang?.value
        ) || 0;


    return Math.max(
        0,
        total - dibayar
    );

}


/* =====================================================
   TENTUKAN STATUS
===================================================== */

function tentukanStatusPiutang(
    total,
    dibayar
) {

    const nilaiTotal =
        Number(total) || 0;


    const nilaiDibayar =
        Number(dibayar) || 0;


    if (
        nilaiDibayar <= 0
    ) {

        return "Belum Lunas";

    }


    if (
        nilaiDibayar >=
        nilaiTotal
    ) {

        return "Lunas";

    }


    return "Sebagian";

}


/* =====================================================
   RESET FORM
===================================================== */

function resetFormPiutang() {

    if (formPiutang) {

        formPiutang.reset();

    }


    if (piutangId) {

        piutangId.value =
            "";

    }


    piutangSedangDiedit =
        null;


    if (tanggalPiutang) {

        tanggalPiutang.value =
            tanggalHariIniPiutang();

    }


    if (nomorPiutang) {

        nomorPiutang.value =
            generateNomorPiutang();

    }


    if (dibayarPiutang) {

        dibayarPiutang.value =
            0;

    }


    if (
        metodePembayaranPiutang
    ) {

        metodePembayaranPiutang.value =
            "Tunai";

    }


    updatePreviewPiutang();

}


/* =====================================================
   PREVIEW TOTAL & SISA
===================================================== */

function updatePreviewPiutang() {

    const total =
        hitungTotalPiutang();


    const sisa =
        hitungSisaPiutang();


    if (totalPiutangForm) {

        totalPiutangForm.textContent =
            rupiahPiutang(
                total
            );

    }


    if (sisaPiutangForm) {

        sisaPiutangForm.textContent =
            rupiahPiutang(
                sisa
            );

    }

}


/* =====================================================
   BATASI PEMBAYARAN AGAR TIDAK MELEBIHI TOTAL
===================================================== */

function validasiPembayaranAwal() {

    const total =
        hitungTotalPiutang();


    let dibayar =
        Number(
            dibayarPiutang?.value
        ) || 0;


    if (
        dibayar < 0
    ) {

        dibayar = 0;

    }


    if (
        dibayar > total
    ) {

        dibayar =
            total;


        if (dibayarPiutang) {

            dibayarPiutang.value =
                dibayar;

        }

    }


    updatePreviewPiutang();

}


/* =====================================================
   ALERT
===================================================== */

function showAlertPiutang(
    pesan,
    tipe = "success"
) {

    if (!alertPiutang) {

        return;

    }


    const icon =
        tipe === "success"
            ? "bi-check-circle-fill"
            : tipe === "danger"
                ? "bi-exclamation-triangle-fill"
                : "bi-info-circle-fill";


    alertPiutang.innerHTML = `

        <div
            class="alert alert-${tipe}
                   alert-dismissible fade show shadow"
            role="alert">

            <i
                class="bi ${icon} me-2">
            </i>

            ${pesan}

            <button
                type="button"
                class="btn-close"
                data-bs-dismiss="alert">
            </button>

        </div>

    `;


    setTimeout(
        () => {

            const alert =
                alertPiutang.querySelector(
                    ".alert"
                );


            if (alert) {

                alert.classList.remove(
                    "show"
                );

            }

        },
        3500
    );

}


/* =====================================================
   LOAD DATA DARI LOCAL STORAGE
===================================================== */

function loadDataPiutang() {

    try {

        const data =
            localStorage.getItem(
                PIUTANG_STORAGE_KEY
            );


        if (!data) {

            piutangData =
                [];

            return piutangData;

        }


        const parsed =
            JSON.parse(
                data
            );


        piutangData =
            Array.isArray(
                parsed
            )
                ? parsed
                : [];


    } catch (error) {

        console.error(
            "Gagal membaca data piutang:",
            error
        );


        piutangData =
            [];

    }


    return piutangData;

}


/* =====================================================
   SIMPAN DATA KE LOCAL STORAGE
===================================================== */

function saveDataPiutang() {

    try {

        localStorage.setItem(
            PIUTANG_STORAGE_KEY,
            JSON.stringify(
                piutangData
            )
        );


        return true;

    } catch (error) {

        console.error(
            "Gagal menyimpan data piutang:",
            error
        );


        showAlertPiutang(
            "Data piutang gagal disimpan.",
            "danger"
        );


        return false;

    }

}


/* =====================================================
   SANITASI TEKS
===================================================== */

function escapePiutang(
    value
) {

    return String(
        value ?? ""
    )
    .replace(
        /&/g,
        "&amp;"
    )
    .replace(
        /</g,
        "&lt;"
    )
    .replace(
        />/g,
        "&gt;"
    )
    .replace(
        /"/g,
        "&quot;"
    )
    .replace(
        /'/g,
        "&#039;"
    );

}


/* =====================================================
   FORMAT TANGGAL
===================================================== */

function formatTanggalPiutang(
    tanggal
) {

    if (!tanggal) {

        return "-";

    }


    const parts =
        String(
            tanggal
        ).split(
            "-"
        );


    if (
        parts.length !== 3
    ) {

        return tanggal;

    }


    return `${parts[2]}/${parts[1]}/${parts[0]}`;

}


/* =====================================================
   INIT MODUL
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        loadDataPiutang();

        initModalPiutang();

        resetFormPiutang();

        updatePreviewPiutang();

    }
);
/* =====================================================
   TELURKITA PREMIUM V3
   js/piutang.js
   BAGIAN 2
   TRANSAKSI PIUTANG & INTEGRASI STOK
===================================================== */


/* =====================================================
   VALIDASI FORM PIUTANG
===================================================== */

function validasiFormPiutang() {

    const tanggal =
        tanggalPiutang?.value || "";


    const nama =
        namaPelangganPiutang?.value.trim() || "";


    const jumlahRak =
        Number(
            jumlahRakPiutang?.value
        ) || 0;


    const hargaRak =
        Number(
            hargaRakPiutang?.value
        ) || 0;


    const dibayar =
        Number(
            dibayarPiutang?.value
        ) || 0;


    if (!tanggal) {

        showAlertPiutang(
            "Tanggal transaksi wajib diisi.",
            "danger"
        );

        tanggalPiutang?.focus();

        return false;

    }


    if (!nama) {

        showAlertPiutang(
            "Nama pelanggan wajib diisi.",
            "danger"
        );

        namaPelangganPiutang?.focus();

        return false;

    }


    if (
        jumlahRak <= 0
    ) {

        showAlertPiutang(
            "Jumlah rak harus lebih dari 0.",
            "danger"
        );

        jumlahRakPiutang?.focus();

        return false;

    }


    if (
        !Number.isInteger(
            jumlahRak
        )
    ) {

        showAlertPiutang(
            "Jumlah rak harus berupa angka bulat.",
            "danger"
        );

        jumlahRakPiutang?.focus();

        return false;

    }


    if (
        hargaRak <= 0
    ) {

        showAlertPiutang(
            "Harga per rak wajib diisi.",
            "danger"
        );

        hargaRakPiutang?.focus();

        return false;

    }


    const total =
        jumlahRak *
        hargaRak;


    if (
        dibayar < 0
    ) {

        showAlertPiutang(
            "Pembayaran tidak boleh negatif.",
            "danger"
        );

        dibayarPiutang?.focus();

        return false;

    }


    if (
        dibayar > total
    ) {

        showAlertPiutang(
            "Pembayaran tidak boleh melebihi total transaksi.",
            "danger"
        );

        dibayarPiutang?.focus();

        return false;

    }


    return true;

}


/* =====================================================
   CEK STOK RAK
===================================================== */

function cekStokRakPiutang(
    jumlahRak
) {

    /*
     * Modul piutang menggunakan satuan RAK.
     *
     * Tidak ada konversi ke butir.
     * Tidak ada dropdown rak.
     */

    const jumlah =
        Number(
            jumlahRak
        ) || 0;


    if (
        jumlah <= 0
    ) {

        return false;

    }


    /*
     * Jika modul stok menyediakan fungsi
     * pengecekan stok, gunakan fungsi tersebut.
     *
     * Jika belum tersedia, transaksi tetap
     * dapat dibuat dan sinkronisasi stok
     * ditangani oleh modul stok.
     */

    if (
        typeof window.cekKetersediaanStokRak ===
        "function"
    ) {

        return window.cekKetersediaanStokRak(
            jumlah
        );

    }


    return true;

}


/* =====================================================
   KURANGI STOK BERDASARKAN RAK
===================================================== */

function kurangiStokPiutang(
    jumlahRak,
    transaksiId
) {

    const jumlah =
        Number(
            jumlahRak
        ) || 0;


    if (
        jumlah <= 0
    ) {

        return true;

    }


    /*
     * Prioritas 1:
     * gunakan fungsi stok yang sudah
     * disediakan oleh modul stok.
     */

    if (
        typeof window.kurangiStokRak ===
        "function"
    ) {

        try {

            const hasil =
                window.kurangiStokRak(
                    jumlah,
                    transaksiId
                );


            return hasil !== false;

        } catch (error) {

            console.error(
                "Gagal mengurangi stok rak:",
                error
            );

            return false;

        }

    }


    /*
     * Prioritas 2:
     * event sinkronisasi stok.
     *
     * Modul stok Premium V3 dapat
     * menangkap event ini.
     */

    try {

        window.dispatchEvent(
            new CustomEvent(
                "telurKitaKurangiStokRak",
                {
                    detail: {

                        jumlahRak:
                            jumlah,

                        sumber:
                            "piutang",

                        transaksiId:
                            transaksiId,

                        waktu:
                            new Date().toISOString()

                    }
                }
            )
        );


        return true;

    } catch (error) {

        console.error(
            "Gagal mengirim sinkronisasi stok:",
            error
        );


        return false;

    }

}


/* =====================================================
   BUAT RIWAYAT PEMBAYARAN AWAL
===================================================== */

function buatPembayaranAwalPiutang(
    data
) {

    const dibayar =
        Number(
            data.dibayar
        ) || 0;


    if (
        dibayar <= 0
    ) {

        return [];

    }


    return [

        {

            id:
                "BYR-" +
                Date.now(),

            tanggal:
                data.tanggal,

            nominal:
                dibayar,

            metode:
                data.metodePembayaran ||
                "Tunai",

            keterangan:
                "Pembayaran awal transaksi",

            timestamp:
                new Date().toISOString()

        }

    ];

}


/* =====================================================
   BUAT OBJECT TRANSAKSI PIUTANG
===================================================== */

function buatObjectPiutang() {

    const jumlahRak =
        Number(
            jumlahRakPiutang.value
        ) || 0;


    const hargaRak =
        Number(
            hargaRakPiutang.value
        ) || 0;


    const total =
        jumlahRak *
        hargaRak;


    const dibayar =
        Number(
            dibayarPiutang.value
        ) || 0;


    const sisa =
        Math.max(
            0,
            total - dibayar
        );


    const status =
        tentukanStatusPiutang(
            total,
            dibayar
        );


    const id =
        piutangId.value ||
        "PIUT-" +
        Date.now();


    const nomor =
        nomorPiutang.value.trim() ||
        generateNomorPiutang();


    const pembayaran =
        buatPembayaranAwalPiutang(
            {

                tanggal:
                    tanggalPiutang.value,

                dibayar:
                    dibayar,

                metodePembayaran:
                    metodePembayaranPiutang.value

            }
        );


    return {

        id:
            id,

        nomor:
            nomor,

        tanggal:
            tanggalPiutang.value,

        namaPelanggan:
            namaPelangganPiutang.value.trim(),

        nomorHp:
            nomorHpPiutang.value.trim(),

        jumlahRak:
            jumlahRak,

        hargaRak:
            hargaRak,

        total:
            total,

        dibayar:
            dibayar,

        sisa:
            sisa,

        status:
            status,

        metodePembayaran:
            metodePembayaranPiutang.value,

        jatuhTempo:
            jatuhTempoPiutang.value || "",

        catatan:
            catatanPiutang.value.trim(),

        pembayaran:
            pembayaran,

        stokDikurangi:
            false,

        createdAt:
            new Date().toISOString(),

        updatedAt:
            new Date().toISOString()

    };

}


/* =====================================================
   SIMPAN TRANSAKSI PIUTANG
===================================================== */

function simpanPiutang() {

    if (
        !validasiFormPiutang()
    ) {

        return;

    }


    const jumlahRak =
        Number(
            jumlahRakPiutang.value
        ) || 0;


    /*
     * Pastikan stok cukup sebelum
     * transaksi baru dibuat.
     */

    if (
        !piutangSedangDiedit &&
        !cekStokRakPiutang(
            jumlahRak
        )
    ) {

        showAlertPiutang(
            "Stok rak tidak mencukupi untuk transaksi ini.",
            "danger"
        );

        return;

    }


    const transaksi =
        buatObjectPiutang();


    /*
     * MODE EDIT
     */

    if (
        piutangSedangDiedit
    ) {

        const index =
            piutangData.findIndex(
                item =>
                    item.id ===
                    piutangSedangDiedit
            );


        if (
            index === -1
        ) {

            showAlertPiutang(
                "Data piutang yang diedit tidak ditemukan.",
                "danger"
            );

            return;

        }


        /*
         * Saat edit, jangan mengurangi stok
         * untuk kedua kalinya.
         */

        transaksi.stokDikurangi =
            piutangData[index]
                .stokDikurangi ||
            false;


        transaksi.createdAt =
            piutangData[index]
                .createdAt ||
            transaksi.createdAt;


        /*
         * Pertahankan riwayat pembayaran
         * yang sudah ada.
         */

        transaksi.pembayaran =
            piutangData[index]
                .pembayaran ||
            transaksi.pembayaran;


        /*
         * Pembayaran yang sudah terjadi
         * tetap menjadi dasar saldo.
         */

        if (
            transaksi.pembayaran.length
            > 0
        ) {

            const totalDibayar =
                transaksi.pembayaran.reduce(
                    (
                        total,
                        item
                    ) =>
                        total +
                        Number(
                            item.nominal ||
                            0
                        ),
                    0
                );


            transaksi.dibayar =
                totalDibayar;


            transaksi.sisa =
                Math.max(
                    0,
                    transaksi.total -
                    totalDibayar
                );


            transaksi.status =
                tentukanStatusPiutang(
                    transaksi.total,
                    totalDibayar
                );

        }


        piutangData[index] =
            transaksi;


    } else {

        /*
         * TRANSAKSI BARU
         */

        if (
            !kurangiStokPiutang(
                jumlahRak,
                transaksi.id
            )
        ) {

            showAlertPiutang(
                "Transaksi gagal karena stok tidak dapat diperbarui.",
                "danger"
            );

            return;

        }


        transaksi.stokDikurangi =
            true;


        piutangData.push(
            transaksi
        );

    }


    if (
        !saveDataPiutang()
    ) {

        return;

    }


    loadDataPiutang();


    renderPiutang();


    updateRingkasanPiutang();


    resetFormPiutang();


    if (
        modalPiutang
    ) {

        modalPiutang.hide();

    }


    showAlertPiutang(
        piutangSedangDiedit
            ? "Piutang berhasil diperbarui."
            : "Piutang berhasil disimpan.",
        "success"
    );


    piutangSedangDiedit =
        null;


    /*
     * Beri tahu modul lain bahwa
     * data piutang telah berubah.
     */

    window.dispatchEvent(
        new CustomEvent(
            "telurKitaPiutangUpdated",
            {
                detail: {
                    data:
                        piutangData
                }
            }
        )
    );

}


/* =====================================================
   EVENT INPUT FORM
===================================================== */

if (
    jumlahRakPiutang
) {

    jumlahRakPiutang.addEventListener(
        "input",
        updatePreviewPiutang
    );

}


if (
    hargaRakPiutang
) {

    hargaRakPiutang.addEventListener(
        "input",
        updatePreviewPiutang
    );

}


if (
    dibayarPiutang
) {

    dibayarPiutang.addEventListener(
        "input",
        validasiPembayaranAwal
    );

}


/* =====================================================
   EVENT SIMPAN
===================================================== */

if (
    btnSimpanPiutang
) {

    btnSimpanPiutang.addEventListener(
        "click",
        simpanPiutang
    );

}


/* =====================================================
   SUBMIT FORM
===================================================== */

if (
    formPiutang
) {

    formPiutang.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            simpanPiutang();

        }
    );

}


/* =====================================================
   SAAT MODAL TAMBAH DIBUKA
===================================================== */

if (
    modalPiutangElement
) {

    modalPiutangElement.addEventListener(
        "show.bs.modal",
        function () {

            /*
             * Hanya reset jika bukan
             * sedang melakukan edit.
             */

            if (
                !piutangSedangDiedit
            ) {

                resetFormPiutang();

            }

        }
    );

}


/* =====================================================
   INIT TRANSAKSI
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        renderPiutang();

        updateRingkasanPiutang();

    }
);
/* =====================================================
   TELURKITA PREMIUM V3
   js/piutang.js
   BAGIAN 3
   RENDER DATA, FILTER & RINGKASAN PIUTANG
===================================================== */


/* =====================================================
   FILTER DATA PIUTANG
===================================================== */

function getFilteredPiutang() {

    let data =
        [...piutangData];

    const keyword =
        cariPiutang
            ? String(
                cariPiutang.value || ""
              ).trim().toLowerCase()
            : "";

    const status =
        filterStatusPiutang
            ? (
                filterStatusPiutang.value ||
                "Semua"
              )
            : "Semua";

    const sort =
        sortPiutang
            ? (
                sortPiutang.value ||
                "terbaru"
              )
            : "terbaru";


    if (keyword) {

        data =
            data.filter(
                item => {

                    const nomor =
                        String(
                            item.nomor || ""
                        ).toLowerCase();

                    const nama =
                        String(
                            item.namaPelanggan || ""
                        ).toLowerCase();

                    const hp =
                        String(
                            item.nomorHp || ""
                        ).toLowerCase();

                    return (
                        nomor.includes(keyword) ||
                        nama.includes(keyword) ||
                        hp.includes(keyword)
                    );

                }
            );

    }


    if (
        status &&
        status !== "Semua"
    ) {

        data =
            data.filter(
                item =>
                    String(
                        item.status || ""
                    ) === status
            );

    }


    data.sort(
        (a,b) => {

            const da =
                new Date(
                    a.tanggal ||
                    a.createdAt ||
                    0
                ).getTime();

            const db =
                new Date(
                    b.tanggal ||
                    b.createdAt ||
                    0
                ).getTime();

            switch (sort) {

                case "terlama":
                    return da - db;

                case "terbesar":
                    return (
                        Number(b.sisa || 0) -
                        Number(a.sisa || 0)
                    );

                case "terkecil":
                    return (
                        Number(a.sisa || 0) -
                        Number(b.sisa || 0)
                    );

                default:
                    return db - da;

            }

        }
    );

    return data;

}


/* =====================================================
   RENDER TABEL
===================================================== */




/* =====================================================
   RINGKASAN PIUTANG
===================================================== */


/* =====================================================
   TELURKITA PREMIUM V3
   js/piutang.js
   BAGIAN 4
   DETAIL, EDIT, HAPUS & STATUS PIUTANG
===================================================== */


/* =====================================================
   BADGE STATUS
===================================================== */

function badgeStatusPiutang(status) {

    let className =
        "text-bg-warning";

    let icon =
        "bi-hourglass-split";


    if (
        status === "Lunas"
    ) {

        className =
            "text-bg-success";

        icon =
            "bi-check-circle-fill";

    }


    if (
        status === "Sebagian"
    ) {

        className =
            "text-bg-info";

        icon =
            "bi-clock-history";

    }


    return `
        <span
            class="badge ${className}
                   rounded-pill px-3 py-2">

            <i
                class="bi ${icon} me-1">
            </i>

            ${escapePiutang(status)}

        </span>
    `;

}


/* =====================================================
   RENDER TABEL PIUTANG
===================================================== */

function renderPiutang() {

    if (!piutangTable) {

        return;

    }


    const data =
        getFilteredPiutang();


    if (
        data.length === 0
    ) {

        piutangTable.innerHTML = `

            <tr>

                <td
                    colspan="10"
                    class="text-center py-5">

                    <i
                        class="bi bi-credit-card
                               fs-1 text-muted d-block mb-3">
                    </i>

                    <div class="fw-semibold">

                        Tidak ada data piutang

                    </div>

                    <small class="text-muted">

                        Belum ada transaksi
                        yang sesuai dengan pencarian.

                    </small>

                </td>

            </tr>

        `;


        if (emptyPiutang) {

            emptyPiutang.classList.toggle(
                "d-none",
                piutangData.length > 0
            );

        }


        return;

    }


    if (emptyPiutang) {

        emptyPiutang.classList.add(
            "d-none"
        );

    }


    piutangTable.innerHTML =
        data.map(
            (
                item,
                index
            ) => {

                return `

                    <tr>

                        <td>
                            ${index + 1}
                        </td>


                        <td>

                            ${formatTanggalPiutang(
                                item.tanggal
                            )}

                        </td>


                        <td>

                            <span
                                class="fw-semibold">

                                ${escapePiutang(
                                    item.nomor
                                )}

                            </span>

                        </td>


                        <td>

                            <div
                                class="fw-semibold">

                                ${escapePiutang(
                                    item.namaPelanggan
                                )}

                            </div>


                            ${
                                item.nomorHp
                                    ? `
                                    <small
                                        class="text-muted">

                                        ${escapePiutang(
                                            item.nomorHp
                                        )}

                                    </small>
                                    `
                                    : ""
                            }

                        </td>


                        <td
                            class="text-center">

                            <span
                                class="badge
                                       text-bg-light
                                       border">

                                ${angkaPiutang(
                                    item.jumlahRak
                                )}
                                Rak

                            </span>

                        </td>


                        <td
                            class="text-end">

                            ${rupiahPiutang(
                                item.total
                            )}

                        </td>


                        <td
                            class="text-end
                                   text-success">

                            ${rupiahPiutang(
                                item.dibayar
                            )}

                        </td>


                        <td
                            class="text-end
                                   fw-semibold
                                   ${
                                       Number(
                                           item.sisa
                                       ) > 0
                                           ? "text-danger"
                                           : "text-success"
                                   }">

                            ${rupiahPiutang(
                                item.sisa
                            )}

                        </td>


                        <td
                            class="text-center">

                            ${badgeStatusPiutang(
                                item.status
                            )}

                        </td>


                        <td
                            class="text-center">

                            <div
                                class="btn-group"
                                role="group">


                                <!-- DETAIL -->

                                <button
                                    type="button"
                                    class="btn btn-sm
                                           btn-outline-primary"
                                    title="Detail"
                                    onclick="lihatDetailPiutang('${escapePiutang(
                                        item.id
                                    )}')">

                                    <i
                                        class="bi bi-eye">
                                    </i>

                                </button>


                                <!-- EDIT -->

                                <button
                                    type="button"
                                    class="btn btn-sm
                                           btn-outline-warning"
                                    title="Edit"
                                    onclick="editPiutang('${escapePiutang(
                                        item.id
                                    )}')">

                                    <i
                                        class="bi bi-pencil">
                                    </i>

                                </button>


                                <!-- BAYAR -->

                                ${
                                    Number(
                                        item.sisa
                                    ) > 0
                                        ? `
                                        <button
                                            type="button"
                                            class="btn btn-sm
                                                   btn-outline-success"
                                            title="Bayar"
                                            onclick="bukaPembayaranPiutang('${escapePiutang(
                                                item.id
                                            )}')">

                                            <i
                                                class="bi bi-cash-coin">
                                            </i>

                                        </button>
                                        `
                                        : ""
                                }


                                <!-- HAPUS -->

                                <button
                                    type="button"
                                    class="btn btn-sm
                                           btn-outline-danger"
                                    title="Hapus"
                                    onclick="hapusPiutang('${escapePiutang(
                                        item.id
                                    )}')">

                                    <i
                                        class="bi bi-trash">
                                    </i>

                                </button>


                            </div>

                        </td>

                    </tr>

                `;

            }
        ).join("");

}


/* =====================================================
   UPDATE RINGKASAN
===================================================== */

function updateRingkasanPiutang() {

    const jumlah =
        piutangData.length;


    const total =
        piutangData.reduce(
            (
                sum,
                item
            ) =>
                sum +
                Number(
                    item.total || 0
                ),
            0
        );


    const sudahDibayar =
        piutangData.reduce(
            (
                sum,
                item
            ) =>
                sum +
                Number(
                    item.dibayar || 0
                ),
            0
        );


    const sisa =
        piutangData.reduce(
            (
                sum,
                item
            ) =>
                sum +
                Number(
                    item.sisa || 0
                ),
            0
        );


    /*
     * SUMMARY CARD ATAS
     */

    if (totalPiutang) {

        totalPiutang.textContent =
            rupiahPiutang(
                total
            );

    }


    if (piutangBelumLunas) {

        piutangBelumLunas.textContent =
            rupiahPiutang(
                sisa
            );

    }


    if (piutangLunas) {

        const lunas =
            piutangData
                .filter(
                    item =>
                        item.status ===
                        "Lunas"
                )
                .reduce(
                    (
                        sum,
                        item
                    ) =>
                        sum +
                        Number(
                            item.total || 0
                        ),
                    0
                );


        piutangLunas.textContent =
            rupiahPiutang(
                lunas
            );

    }


    /*
     * SUMMARY BAWAH
     */

    if (
        ringkasanJumlahPiutang
    ) {

        ringkasanJumlahPiutang.textContent =
            angkaPiutang(
                jumlah
            );

    }


    if (
        ringkasanTotalPiutang
    ) {

        ringkasanTotalPiutang.textContent =
            rupiahPiutang(
                total
            );

    }


    if (
        ringkasanSudahDibayar
    ) {

        ringkasanSudahDibayar.textContent =
            rupiahPiutang(
                sudahDibayar
            );

    }


    if (
        ringkasanSisaPiutang
    ) {

        ringkasanSisaPiutang.textContent =
            rupiahPiutang(
                sisa
            );

    }

}


/* =====================================================
   CARI PIUTANG
===================================================== */

if (cariPiutang) {

    cariPiutang.addEventListener(
        "input",
        function () {

            renderPiutang();

        }
    );

}


/* =====================================================
   FILTER STATUS
===================================================== */

if (
    filterStatusPiutang
) {

    filterStatusPiutang.addEventListener(
        "change",
        function () {

            renderPiutang();

        }
    );

}


/* =====================================================
   SORTING
===================================================== */

if (sortPiutang) {

    sortPiutang.addEventListener(
        "change",
        function () {

            renderPiutang();

        }
    );

}


/* =====================================================
   LIHAT DETAIL
===================================================== */

function lihatDetailPiutang(
    id
) {

    const item =
        piutangData.find(
            data =>
                String(
                    data.id
                ) ===
                String(id)
        );


    if (!item) {

        showAlertPiutang(
            "Data piutang tidak ditemukan.",
            "danger"
        );

        return;

    }


    piutangSedangDilihat =
        item.id;


    if (detailPiutangId) {

        detailPiutangId.value =
            item.id;

    }


    if (detailNomorPiutang) {

        detailNomorPiutang.textContent =
            item.nomor || "-";

    }


    if (detailTanggalPiutang) {

        detailTanggalPiutang.textContent =
            formatTanggalPiutang(
                item.tanggal
            );

    }


    if (detailNamaPelanggan) {

        detailNamaPelanggan.textContent =
            item.namaPelanggan || "-";

    }


    if (detailNomorHp) {

        detailNomorHp.textContent =
            item.nomorHp || "-";

    }


    if (detailJumlahRak) {

        detailJumlahRak.textContent =
            angkaPiutang(
                item.jumlahRak
            ) +
            " Rak";

    }


    if (detailHargaRak) {

        detailHargaRak.textContent =
            rupiahPiutang(
                item.hargaRak
            );

    }


    if (detailTotalPiutang) {

        detailTotalPiutang.textContent =
            rupiahPiutang(
                item.total
            );

    }


    if (detailTotalPembayaran) {

        detailTotalPembayaran.textContent =
            rupiahPiutang(
                item.total
            );

    }


    if (detailSudahDibayar) {

        detailSudahDibayar.textContent =
            rupiahPiutang(
                item.dibayar
            );

    }


    if (detailSisaPiutang) {

        detailSisaPiutang.textContent =
            rupiahPiutang(
                item.sisa
            );

    }


    if (detailStatusPiutang) {

        detailStatusPiutang.outerHTML =
            `
            <span
                id="detailStatusPiutang"
                class="badge rounded-pill px-3 py-2">

                ${item.status}

            </span>
            `;


        const badge =
            document.getElementById(
                "detailStatusPiutang"
            );


        if (
            badge &&
            item.status === "Lunas"
        ) {

            badge.classList.add(
                "text-bg-success"
            );

        } else if (
            badge &&
            item.status === "Sebagian"
        ) {

            badge.classList.add(
                "text-bg-info"
            );

        } else if (badge) {

            badge.classList.add(
                "text-bg-warning"
            );

        }

    }


    if (detailJatuhTempo) {

        detailJatuhTempo.textContent =
            item.jatuhTempo
                ? formatTanggalPiutang(
                    item.jatuhTempo
                )
                : "Tidak ditentukan";

    }


    if (
        detailJatuhTempoContainer
    ) {

        detailJatuhTempoContainer.classList.toggle(
            "d-none",
            !item.jatuhTempo
        );

    }


    if (detailCatatan) {

        detailCatatan.textContent =
            item.catatan ||
            "Tidak ada catatan.";

    }


    if (
        detailCatatanContainer
    ) {

        detailCatatanContainer.classList.toggle(
            "d-none",
            !item.catatan
        );

    }


    renderRiwayatPembayaran(
        item
    );


    if (modalDetailPiutang) {

        modalDetailPiutang.show();

    }

}


/* =====================================================
   RIWAYAT PEMBAYARAN
===================================================== */

function renderRiwayatPembayaran(
    item
) {

    if (
        !riwayatPembayaranPiutang
    ) {

        return;

    }


    const riwayat =
        Array.isArray(
            item.pembayaran
        )
            ? item.pembayaran
            : [];


    if (
        riwayat.length === 0
    ) {

        riwayatPembayaranPiutang.innerHTML = `

            <tr>

                <td
                    colspan="4"
                    class="text-center
                           text-muted py-3">

                    Belum ada riwayat pembayaran.

                </td>

            </tr>

        `;

        return;

    }


    riwayatPembayaranPiutang.innerHTML =
        riwayat
            .map(
                pembayaran => `

                    <tr>

                        <td>

                            ${formatTanggalPiutang(
                                pembayaran.tanggal
                            )}

                        </td>


                        <td>

                            ${escapePiutang(
                                pembayaran.metode ||
                                "-"
                            )}

                        </td>


                        <td>

                            ${escapePiutang(
                                pembayaran.keterangan ||
                                "-"
                            )}

                        </td>


                        <td
                            class="text-end
                                   text-success
                                   fw-semibold">

                            ${rupiahPiutang(
                                pembayaran.nominal
                            )}

                        </td>

                    </tr>

                `
            )
            .join("");

}


/* =====================================================
   EDIT PIUTANG
===================================================== */

function editPiutang(
    id
) {

    const item =
        piutangData.find(
            data =>
                String(
                    data.id
                ) ===
                String(id)
        );


    if (!item) {

        showAlertPiutang(
            "Data piutang tidak ditemukan.",
            "danger"
        );

        return;

    }


    piutangSedangDiedit =
        item.id;


    if (piutangId) {

        piutangId.value =
            item.id;

    }


    if (tanggalPiutang) {

        tanggalPiutang.value =
            item.tanggal || "";

    }


    if (nomorPiutang) {

        nomorPiutang.value =
            item.nomor || "";

    }


    if (
        namaPelangganPiutang
    ) {

        namaPelangganPiutang.value =
            item.namaPelanggan || "";

    }


    if (
        nomorHpPiutang
    ) {

        nomorHpPiutang.value =
            item.nomorHp || "";

    }


    if (
        jumlahRakPiutang
    ) {

        jumlahRakPiutang.value =
            item.jumlahRak || 0;

    }


    if (
        hargaRakPiutang
    ) {

        hargaRakPiutang.value =
            item.hargaRak || 0;

    }


    if (
        dibayarPiutang
    ) {

        dibayarPiutang.value =
            item.dibayar || 0;

    }


    if (
        metodePembayaranPiutang
    ) {

        metodePembayaranPiutang.value =
            item.metodePembayaran ||
            "Tunai";

    }


    if (
        jatuhTempoPiutang
    ) {

        jatuhTempoPiutang.value =
            item.jatuhTempo || "";

    }


    if (
        catatanPiutang
    ) {

        catatanPiutang.value =
            item.catatan || "";

    }


    updatePreviewPiutang();


    /*
     * Ubah judul modal
     */

    const title =
        document.getElementById(
            "modalPiutangLabel"
        );


    if (title) {

        title.innerHTML = `

            <i
                class="bi bi-pencil-square">
            </i>

            Edit Piutang

        `;

    }


    if (btnSimpanPiutang) {

        btnSimpanPiutang.innerHTML = `

            <i
                class="bi bi-check-lg">
            </i>

            Simpan Perubahan

        `;

    }


    if (modalPiutang) {

        modalPiutang.show();

    }

}


/* =====================================================
   HAPUS PIUTANG
===================================================== */

function hapusPiutang(
    id
) {

    const item =
        piutangData.find(
            data =>
                String(
                    data.id
                ) ===
                String(id)
        );


    if (!item) {

        showAlertPiutang(
            "Data piutang tidak ditemukan.",
            "danger"
        );

        return;

    }


    const yakin =
        confirm(
            `Hapus transaksi piutang ${item.nomor} atas nama ${item.namaPelanggan}?`
        );


    if (!yakin) {

        return;

    }


    /*
     * Transaksi yang sudah mengurangi stok
     * tidak langsung mengembalikan stok secara
     * otomatis pada tahap ini.
     *
     * Ini mencegah stok berubah dua kali.
     *
     * Pengembalian stok saat pembatalan transaksi
     * akan ditangani melalui mekanisme stok V3.
     */

    piutangData =
        piutangData.filter(
            data =>
                String(
                    data.id
                ) !==
                String(id)
        );


    if (
        !saveDataPiutang()
    ) {

        return;

    }


    renderPiutang();

    updateRingkasanPiutang();


    window.dispatchEvent(
        new CustomEvent(
            "telurKitaPiutangUpdated",
            {
                detail: {
                    data:
                        piutangData
                }
            }
        )
    );


    showAlertPiutang(
        "Transaksi piutang berhasil dihapus.",
        "success"
    );

}


/* =====================================================
   RESET JUDUL MODAL SETELAH DITUTUP
===================================================== */

if (
    modalPiutangElement
) {

    modalPiutangElement.addEventListener(
        "hidden.bs.modal",
        function () {

            piutangSedangDiedit =
                null;


            const title =
                document.getElementById(
                    "modalPiutangLabel"
                );


            if (title) {

                title.innerHTML = `

                    <i
                        class="bi bi-credit-card-fill">
                    </i>

                    Tambah Piutang

                `;

            }


            if (btnSimpanPiutang) {

                btnSimpanPiutang.innerHTML = `

                    <i
                        class="bi bi-check-lg">
                    </i>

                    Simpan Piutang

                `;

            }

        }
    );

}
/* =====================================================
   TELURKITA PREMIUM V3
   js/piutang.js
   BAGIAN 5
   PEMBAYARAN PIUTANG, PELUNASAN & RIWAYAT
===================================================== */


/* =====================================================
   BUKA MODAL PEMBAYARAN
===================================================== */

function bukaPembayaranPiutang(id) {

    const item =
        piutangData.find(
            data =>
                String(data.id) ===
                String(id)
        );


    if (!item) {

        showAlertPiutang(
            "Data piutang tidak ditemukan.",
            "danger"
        );

        return;

    }


    if (
        Number(item.sisa || 0) <= 0
    ) {

        showAlertPiutang(
            "Piutang ini sudah lunas.",
            "info"
        );

        return;

    }


    if (bayarPiutangId) {

        bayarPiutangId.value =
            item.id;

    }


    if (bayarNamaPelanggan) {

        bayarNamaPelanggan.value =
            item.namaPelanggan || "";

    }


    if (bayarNomorTransaksi) {

        bayarNomorTransaksi.value =
            item.nomor || "";

    }


    if (bayarSisaPiutang) {

        bayarSisaPiutang.value =
            rupiahPiutang(
                item.sisa
            );

    }


    if (tanggalPembayaranPiutang) {

        tanggalPembayaranPiutang.value =
            tanggalHariIniPiutang();

    }


    if (
        nominalPembayaranPiutang
    ) {

        nominalPembayaranPiutang.value =
            "";

        nominalPembayaranPiutang.max =
            item.sisa;

    }


    if (
        metodePembayaranPelunasan
    ) {

        metodePembayaranPelunasan.value =
            "Tunai";

    }


    if (
        keteranganPembayaranPiutang
    ) {

        keteranganPembayaranPiutang.value =
            "";

    }


    if (
        sisaSetelahPembayaran
    ) {

        sisaSetelahPembayaran.textContent =
            rupiahPiutang(
                item.sisa
            );

    }


    if (modalBayarPiutang) {

        modalBayarPiutang.show();

    }

}


/* =====================================================
   PREVIEW PEMBAYARAN
===================================================== */

function updatePreviewPembayaranPiutang() {

    const id =
        bayarPiutangId?.value;


    const item =
        piutangData.find(
            data =>
                String(data.id) ===
                String(id)
        );


    if (!item) {

        return;

    }


    let nominal =
        Number(
            nominalPembayaranPiutang?.value
        ) || 0;


    if (nominal < 0) {

        nominal = 0;

    }


    if (
        nominal > Number(item.sisa)
    ) {

        nominal =
            Number(item.sisa);


        if (
            nominalPembayaranPiutang
        ) {

            nominalPembayaranPiutang.value =
                nominal;

        }

    }


    const sisa =
        Math.max(
            0,
            Number(item.sisa) -
            nominal
        );


    if (
        sisaSetelahPembayaran
    ) {

        sisaSetelahPembayaran.textContent =
            rupiahPiutang(
                sisa
            );

    }

}


/* =====================================================
   VALIDASI PEMBAYARAN
===================================================== */

function validasiPembayaranPiutang() {

    const id =
        bayarPiutangId?.value;


    const item =
        piutangData.find(
            data =>
                String(data.id) ===
                String(id)
        );


    if (!item) {

        showAlertPiutang(
            "Data piutang tidak ditemukan.",
            "danger"
        );

        return null;

    }


    const nominal =
        Number(
            nominalPembayaranPiutang?.value
        ) || 0;


    if (
        nominal <= 0
    ) {

        showAlertPiutang(
            "Nominal pembayaran harus lebih dari Rp0.",
            "danger"
        );

        nominalPembayaranPiutang?.focus();

        return null;

    }


    if (
        nominal >
        Number(item.sisa)
    ) {

        showAlertPiutang(
            "Pembayaran melebihi sisa piutang.",
            "danger"
        );

        nominalPembayaranPiutang?.focus();

        return null;

    }


    const tanggal =
        tanggalPembayaranPiutang?.value ||
        tanggalHariIniPiutang();


    if (!tanggal) {

        showAlertPiutang(
            "Tanggal pembayaran wajib diisi.",
            "danger"
        );

        return null;

    }


    return {

        item:
            item,

        nominal:
            nominal,

        tanggal:
            tanggal,

        metode:
            metodePembayaranPelunasan?.value ||
            "Tunai",

        keterangan:
            keteranganPembayaranPiutang?.value
                .trim() ||
            "Pembayaran piutang"

    };

}


/* =====================================================
   SIMPAN PEMBAYARAN
===================================================== */

function simpanPembayaranPiutang() {

    const pembayaran =
        validasiPembayaranPiutang();


    if (!pembayaran) {

        return;

    }


    const item =
        pembayaran.item;


    const index =
        piutangData.findIndex(
            data =>
                String(data.id) ===
                String(item.id)
        );


    if (
        index === -1
    ) {

        showAlertPiutang(
            "Data piutang tidak ditemukan.",
            "danger"
        );

        return;

    }


    /*
     * Pastikan array riwayat tersedia.
     */

    if (
        !Array.isArray(
            piutangData[index]
                .pembayaran
        )
    ) {

        piutangData[index]
            .pembayaran = [];

    }


    /*
     * Buat ID pembayaran.
     */

    const idPembayaran =
        "BYR-" +
        Date.now() +
        "-" +
        Math.floor(
            Math.random() *
            1000
        );


    const dataPembayaran = {

        id:
            idPembayaran,

        tanggal:
            pembayaran.tanggal,

        nominal:
            pembayaran.nominal,

        metode:
            pembayaran.metode,

        keterangan:
            pembayaran.keterangan,

        timestamp:
            new Date().toISOString()

    };


    /*
     * Tambahkan ke riwayat.
     */

    piutangData[index]
        .pembayaran
        .push(
            dataPembayaran
        );


    /*
     * Hitung ulang total pembayaran
     * dari seluruh riwayat.
     *
     * Ini lebih aman daripada hanya
     * menambahkan angka secara manual.
     */

    const totalDibayar =
        piutangData[index]
            .pembayaran
            .reduce(
                (
                    total,
                    pembayaranItem
                ) =>
                    total +
                    Number(
                        pembayaranItem
                            .nominal ||
                        0
                    ),
                0
            );


    const totalTransaksi =
        Number(
            piutangData[index]
                .total ||
            0
        );


    const sisa =
        Math.max(
            0,
            totalTransaksi -
            totalDibayar
        );


    /*
     * Update saldo.
     */

    piutangData[index]
        .dibayar =
        totalDibayar;


    piutangData[index]
        .sisa =
        sisa;


    piutangData[index]
        .status =
        tentukanStatusPiutang(
            totalTransaksi,
            totalDibayar
        );


    piutangData[index]
        .updatedAt =
        new Date().toISOString();


    /*
     * Jika nominal tepat melunasi
     * piutang, pastikan status benar-benar
     * Lunas.
     */

    if (
        sisa === 0
    ) {

        piutangData[index]
            .status =
            "Lunas";

    }


    /*
     * Simpan.
     */

    if (
        !saveDataPiutang()
    ) {

        return;

    }


    /*
     * Refresh seluruh tampilan.
     */

    loadDataPiutang();

    renderPiutang();

    updateRingkasanPiutang();


    /*
     * Tutup modal pembayaran.
     */

    if (
        modalBayarPiutang
    ) {

        modalBayarPiutang.hide();

    }


    /*
     * Refresh detail jika sedang
     * melihat transaksi yang sama.
     */

    if (
        piutangSedangDilihat &&
        String(
            piutangSedangDilihat
        ) ===
        String(
            item.id
        )
    ) {

        lihatDetailPiutang(
            item.id
        );

    }


    /*
     * Broadcast perubahan.
     */

    window.dispatchEvent(
        new CustomEvent(
            "telurKitaPiutangUpdated",
            {
                detail: {

                    data:
                        piutangData,

                    transaksi:
                        piutangData[index],

                    pembayaran:
                        dataPembayaran

                }
            }
        )
    );


    showAlertPiutang(
        sisa === 0
            ? "Pembayaran berhasil. Piutang sudah LUNAS."
            : "Pembayaran piutang berhasil dicatat.",
        "success"
    );

}


/* =====================================================
   BAYAR DARI DETAIL
===================================================== */

if (
    btnBayarPiutangDetail
) {

    btnBayarPiutangDetail.addEventListener(
        "click",
        function () {

            if (
                !piutangSedangDilihat
            ) {

                return;

            }


            /*
             * Tutup detail terlebih dahulu.
             */

            if (
                modalDetailPiutang
            ) {

                modalDetailPiutang.hide();

            }


            /*
             * Buka pembayaran.
             */

            setTimeout(
                function () {

                    bukaPembayaranPiutang(
                        piutangSedangDilihat
                    );

                },
                200
            );

        }
    );

}


/* =====================================================
   INPUT NOMINAL PEMBAYARAN
===================================================== */

if (
    nominalPembayaranPiutang
) {

    nominalPembayaranPiutang.addEventListener(
        "input",
        updatePreviewPembayaranPiutang
    );

}


/* =====================================================
   SUBMIT PEMBAYARAN
===================================================== */

if (
    btnSimpanPembayaranPiutang
) {

    btnSimpanPembayaranPiutang.addEventListener(
        "click",
        simpanPembayaranPiutang
    );

}


/* =====================================================
   FORM PEMBAYARAN
===================================================== */

const formPembayaranPiutang =
    document.getElementById(
        "formPembayaranPiutang"
    );


if (
    formPembayaranPiutang
) {

    formPembayaranPiutang.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            simpanPembayaranPiutang();

        }
    );

}


/* =====================================================
   SET PEMBAYARAN KE NILAI LUNAS
===================================================== */

/* =====================================================
   TELURKITA PREMIUM V3
   js/piutang.js
   BAGIAN 6
   PELUNASAN CEPAT, JATUH TEMPO & FINAL SYNC
===================================================== */


/* =====================================================
   LUNASI OTOMATIS
===================================================== */

function bayarLunasPiutang() {

    const id =
        bayarPiutangId?.value;


    const item =
        piutangData.find(
            data =>
                String(data.id) ===
                String(id)
        );


    if (!item) {

        showAlertPiutang(
            "Data piutang tidak ditemukan.",
            "danger"
        );

        return;

    }


    const sisa =
        Number(
            item.sisa || 0
        );


    if (
        sisa <= 0
    ) {

        showAlertPiutang(
            "Piutang ini sudah lunas.",
            "info"
        );

        return;

    }


    if (
        nominalPembayaranPiutang
    ) {

        nominalPembayaranPiutang.value =
            sisa;

    }


    updatePreviewPembayaranPiutang();

}


/* =====================================================
   CEK JATUH TEMPO
===================================================== */

function statusJatuhTempoPiutang(
    item
) {

    if (
        !item ||
        !item.jatuhTempo
    ) {

        return "Tidak Ada";

    }


    if (
        Number(item.sisa || 0) <= 0
    ) {

        return "Lunas";

    }


    const hariIni =
        new Date(
            tanggalHariIniPiutang()
        );


    const jatuhTempo =
        new Date(
            item.jatuhTempo
        );


    hariIni.setHours(
        0,
        0,
        0,
        0
    );


    jatuhTempo.setHours(
        0,
        0,
        0,
        0
    );


    const selisih =
        Math.ceil(
            (
                jatuhTempo -
                hariIni
            ) /
            (
                1000 *
                60 *
                60 *
                24
            )
        );


    if (
        selisih < 0
    ) {

        return "Jatuh Tempo";

    }


    if (
        selisih === 0
    ) {

        return "Hari Ini";

    }


    if (
        selisih <= 3
    ) {

        return "Segera";

    }


    return "Aman";

}


/* =====================================================
   BADGE JATUH TEMPO
===================================================== */

function badgeJatuhTempoPiutang(
    item
) {

    const status =
        statusJatuhTempoPiutang(
            item
        );


    if (
        status === "Tidak Ada"
    ) {

        return `
            <span class="text-muted">
                -
            </span>
        `;

    }


    if (
        status === "Lunas"
    ) {

        return `
            <span
                class="badge text-bg-success">

                Lunas

            </span>
        `;

    }


    if (
        status === "Jatuh Tempo"
    ) {

        return `
            <span
                class="badge text-bg-danger">

                <i
                    class="bi bi-exclamation-circle me-1">
                </i>

                Jatuh Tempo

            </span>
        `;

    }


    if (
        status === "Hari Ini"
    ) {

        return `
            <span
                class="badge text-bg-warning">

                Hari Ini

            </span>
        `;

    }


    if (
        status === "Segera"
    ) {

        return `
            <span
                class="badge text-bg-warning">

                Segera

            </span>
        `;

    }


    return `
        <span
            class="badge text-bg-light border">

            Aman

        </span>
    `;

}


/* =====================================================
   HITUNG PIUTANG JATUH TEMPO
===================================================== */

function getPiutangJatuhTempo() {

    return piutangData.filter(
        item => {

            return (
                Number(
                    item.sisa || 0
                ) > 0 &&
                (
                    statusJatuhTempoPiutang(
                        item
                    ) ===
                    "Jatuh Tempo"
                )
            );

        }
    );

}


/* =====================================================
   HITUNG PIUTANG SEGERA JATUH TEMPO
===================================================== */

function getPiutangSegeraJatuhTempo() {

    return piutangData.filter(
        item => {

            const status =
                statusJatuhTempoPiutang(
                    item
                );


            return (
                Number(
                    item.sisa || 0
                ) > 0 &&
                (
                    status === "Hari Ini" ||
                    status === "Segera"
                )
            );

        }
    );

}


/* =====================================================
   TOTAL PIUTANG JATUH TEMPO
===================================================== */

function getTotalPiutangJatuhTempo() {

    return getPiutangJatuhTempo()
        .reduce(
            (
                total,
                item
            ) =>
                total +
                Number(
                    item.sisa || 0
                ),
            0
        );

}


/* =====================================================
   REFRESH SEMUA DATA
===================================================== */

function refreshPiutang() {

    loadDataPiutang();

    renderPiutang();

    updateRingkasanPiutang();

}


/* =====================================================
   EXPORT DATA PIUTANG
===================================================== */

function exportPiutangJSON() {

    if (
        piutangData.length === 0
    ) {

        showAlertPiutang(
            "Belum ada data piutang untuk diekspor.",
            "info"
        );

        return;

    }


    const data =
        JSON.stringify(
            piutangData,
            null,
            2
        );


    const blob =
        new Blob(
            [data],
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


    link.href =
        url;


    link.download =
        `telurKita-piutang-${tanggalHariIniPiutang()}.json`;


    document.body.appendChild(
        link
    );


    link.click();


    document.body.removeChild(
        link
    );


    URL.revokeObjectURL(
        url
    );

}


/* =====================================================
   IMPORT DATA PIUTANG
===================================================== */

function importPiutangJSON(
    file
) {

    if (!file) {

        return;

    }


    const reader =
        new FileReader();


    reader.onload =
        function (event) {

            try {

                const data =
                    JSON.parse(
                        event.target.result
                    );


                if (
                    !Array.isArray(data)
                ) {

                    throw new Error(
                        "Format data tidak valid."
                    );

                }


                /*
                 * Normalisasi data
                 */

                const dataNormal =
                    data.map(
                        item => {

                            const total =
                                Number(
                                    item.total ||
                                    (
                                        Number(
                                            item.jumlahRak ||
                                            0
                                        ) *
                                        Number(
                                            item.hargaRak ||
                                            0
                                        )
                                    )
                                );


                            const pembayaran =
                                Array.isArray(
                                    item.pembayaran
                                )
                                    ? item.pembayaran
                                    : [];


                            const dibayar =
                                pembayaran.length
                                    ? pembayaran.reduce(
                                        (
                                            sum,
                                            pembayaranItem
                                        ) =>
                                            sum +
                                            Number(
                                                pembayaranItem.nominal ||
                                                0
                                            ),
                                        0
                                    )
                                    : Number(
                                        item.dibayar ||
                                        0
                                    );


                            const sisa =
                                Math.max(
                                    0,
                                    total -
                                    dibayar
                                );


                            return {

                                ...item,

                                total:
                                    total,

                                jumlahRak:
                                    Number(
                                        item.jumlahRak ||
                                        0
                                    ),

                                hargaRak:
                                    Number(
                                        item.hargaRak ||
                                        0
                                    ),

                                dibayar:
                                    dibayar,

                                sisa:
                                    sisa,

                                status:
                                    tentukanStatusPiutang(
                                        total,
                                        dibayar
                                    ),

                                pembayaran:
                                    pembayaran

                            };

                        }
                    );


                piutangData =
                    dataNormal;


                saveDataPiutang();

                refreshPiutang();


                showAlertPiutang(
                    "Data piutang berhasil diimpor.",
                    "success"
                );


            } catch (error) {

                console.error(
                    error
                );


                showAlertPiutang(
                    "File piutang tidak dapat dibaca.",
                    "danger"
                );

            }

        };


    reader.readAsText(
        file
    );

}


/* =====================================================
   EVENT GLOBAL
===================================================== */

window.addEventListener(
    "telurKitaPiutangUpdated",
    function () {

        refreshPiutang();

    }
);


/* =====================================================
   EVENT DARI MODUL PENJUALAN
===================================================== */

window.addEventListener(
    "telurKitaPenjualanUpdated",
    function () {

        /*
         * Modul piutang tidak mengubah
         * transaksi penjualan secara langsung.
         *
         * Event hanya digunakan untuk
         * memperbarui tampilan jika
         * dashboard berubah.
         */

        refreshPiutang();

    }
);


/* =====================================================
   EVENT DARI MODUL STOK
===================================================== */

window.addEventListener(
    "telurKitaStokUpdated",
    function () {

        /*
         * Piutang tetap dihitung berdasarkan
         * transaksi piutang yang tersimpan.
         *
         * Tidak mengubah jumlah piutang
         * ketika stok berubah.
         */

        refreshPiutang();

    }
);


/* =====================================================
   AUTO REFRESH
===================================================== */

let piutangRefreshTimer =
    null;


function startPiutangAutoRefresh() {

    if (
        piutangRefreshTimer
    ) {

        clearInterval(
            piutangRefreshTimer
        );

    }


    piutangRefreshTimer =
        setInterval(
            function () {

                loadDataPiutang();

                updateRingkasanPiutang();

            },
            30000
        );

}


/* =====================================================
   HENTIKAN AUTO REFRESH
===================================================== */

function stopPiutangAutoRefresh() {

    if (
        piutangRefreshTimer
    ) {

        clearInterval(
            piutangRefreshTimer
        );


        piutangRefreshTimer =
            null;

    }

}


/* =====================================================
   FINAL INITIALIZATION
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        loadDataPiutang();

        renderPiutang();

        updateRingkasanPiutang();

        startPiutangAutoRefresh();

    }
);


/* =====================================================
   CLEANUP
===================================================== */

window.addEventListener(
    "beforeunload",
    function () {

        stopPiutangAutoRefresh();

    }
);


/* =====================================================
   PUBLIC API
===================================================== */

window.TelurKitaPiutang = {

    getData:
        function () {

            return [
                ...piutangData
            ];

        },


    refresh:
        function () {

            refreshPiutang();

        },


    getJatuhTempo:
        function () {

            return getPiutangJatuhTempo();

        },


    getSegeraJatuhTempo:
        function () {

            return getPiutangSegeraJatuhTempo();

        },


    getTotalJatuhTempo:
        function () {

            return getTotalPiutangJatuhTempo();

        },


    exportJSON:
        function () {

            exportPiutangJSON();

        },


    importJSON:
        function (
            file
        ) {

            importPiutangJSON(
                file
            );

        }

};