=========================================================
   TELURKITA PREMIUM V3
   js/laporan.js
   BAGIAN 1
   CORE DATA, STORAGE & UTILITIES
========================================================= */


/* =========================================================
   GLOBAL STATE
========================================================= */

let laporanData = [];

let laporanPenjualan = [];
let laporanPengeluaran = [];
let laporanPiutang = [];
let laporanStok = [];
let laporanSupplier = [];

let laporanFilteredData = [];

let laporanCurrentPage = 1;

const LAPORAN_ITEMS_PER_PAGE = 20;


/* =========================================================
   STORAGE KEY
========================================================= */

const STORAGE_KEYS_LAPORAN = {

    penjualan: [
        "telurKitaPenjualan",
        "penjualanData",
        "telurKita_penjualan"
    ],

    pengeluaran: [
        "telurKitaPengeluaran",
        "pengeluaranData",
        "telurKita_pengeluaran"
    ],

    piutang: [
        "telurKitaPiutang",
        "piutangData",
        "telurKita_piutang"
    ],

    stok: [
        "telurKitaStok",
        "stokData",
        "telurKita_stok"
    ],

    supplier: [
        "telurKitaSupplier",
        "supplierData",
        "telurKita_supplier"
    ]

};


/* =========================================================
   DOM HELPER
========================================================= */

function getLaporanElement(id) {

    return document.getElementById(id);

}


/* =========================================================
   SAFE NUMBER
========================================================= */

function laporanNumber(value) {

    if (
        value === null ||
        value === undefined ||
        value === ""
    ) {

        return 0;

    }


    if (
        typeof value === "number"
    ) {

        return Number.isFinite(value)
            ? value
            : 0;

    }


    const cleaned =
        String(value)
            .replace(/[^\d,-]/g, "")
            .replace(/\./g, "")
            .replace(",", ".");


    const number =
        Number(cleaned);


    return Number.isFinite(number)
        ? number
        : 0;

}


/* =========================================================
   FORMAT RUPIAH
========================================================= */

function formatRupiahLaporan(value) {

    const number =
        laporanNumber(value);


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
   FORMAT RAK
========================================================= */

function formatRakLaporan(value) {

    const rak =
        laporanNumber(value);


    return `${rak.toLocaleString("id-ID")} Rak`;

}


/* =========================================================
   NORMALISASI ARRAY
========================================================= */

function normalizeArrayLaporan(data) {

    if (
        Array.isArray(data)
    ) {

        return data;

    }


    if (
        data &&
        Array.isArray(data.data)
    ) {

        return data.data;

    }


    if (
        data &&
        Array.isArray(data.items)
    ) {

        return data.items;

    }


    return [];

}


/* =========================================================
   BACA STORAGE
========================================================= */

function readStorageLaporan(keys) {

    for (
        const key of keys
    ) {

        try {

            const raw =
                localStorage.getItem(
                    key
                );


            if (
                !raw
            ) {

                continue;

            }


            const parsed =
                JSON.parse(
                    raw
                );


            const data =
                normalizeArrayLaporan(
                    parsed
                );


            if (
                Array.isArray(data)
            ) {

                return data;

            }

        } catch (error) {

            console.warn(
                `TelurKita: storage ${key} tidak dapat dibaca.`,
                error
            );

        }

    }


    return [];

}


/* =========================================================
   TANGGAL HARI INI
========================================================= */

function tanggalHariIniLaporan() {

    const now =
        new Date();


    const year =
        now.getFullYear();


    const month =
        String(
            now.getMonth() + 1
        ).padStart(
            2,
            "0"
        );


    const day =
        String(
            now.getDate()
        ).padStart(
            2,
            "0"
        );


    return `${year}-${month}-${day}`;

}


/* =========================================================
   NORMALISASI TANGGAL
========================================================= */

function normalizeTanggalLaporan(value) {

    if (
        !value
    ) {

        return null;

    }


    if (
        value instanceof Date
    ) {

        if (
            Number.isNaN(
                value.getTime()
            )
        ) {

            return null;

        }


        return (
            value.getFullYear()
            + "-"
            + String(
                value.getMonth() + 1
            ).padStart(2, "0")
            + "-"
            + String(
                value.getDate()
            ).padStart(2, "0")
        );

    }


    const text =
        String(value).trim();


    /*
     * Format ISO:
     * 2026-08-12
     */

    const iso =
        text.match(
            /^(\d{4})-(\d{1,2})-(\d{1,2})/
        );


    if (
        iso
    ) {

        return (
            `${iso[1]}-` +
            `${String(iso[2]).padStart(2, "0")}-` +
            `${String(iso[3]).padStart(2, "0")}`
        );

    }


    /*
     * Format Indonesia:
     * 12/08/2026
     * 12-08-2026
     */

    const indo =
        text.match(
            /^(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})/
        );


    if (
        indo
    ) {

        return (
            `${indo[3]}-` +
            `${String(indo[2]).padStart(2, "0")}-` +
            `${String(indo[1]).padStart(2, "0")}`
        );

    }


    /*
     * Timestamp / Date string
     */

    const parsed =
        new Date(text);


    if (
        !Number.isNaN(
            parsed.getTime()
        )
    ) {

        return normalizeTanggalLaporan(
            parsed
        );

    }


    return null;

}


/* =========================================================
   AMBIL TANGGAL DARI OBJECT
========================================================= */

function getTanggalDataLaporan(item) {

    if (
        !item
    ) {

        return null;

    }


    const candidates = [

        item.tanggal,

        item.date,

        item.tgl,

        item.createdAt,

        item.created_at,

        item.timestamp,

        item.waktu,

        item.tanggalTransaksi,

        item.tanggalPenjualan,

        item.tanggalPengeluaran,

        item.tanggalPembayaran

    ];


    for (
        const value of candidates
    ) {

        const tanggal =
            normalizeTanggalLaporan(
                value
            );


        if (
            tanggal
        ) {

            return tanggal;

        }

    }


    return null;

}


/* =========================================================
   CEK TANGGAL DALAM PERIODE
========================================================= */

function tanggalDalamPeriodeLaporan(
    tanggal,
    mulai,
    akhir
) {

    if (
        !tanggal
    ) {

        return false;

    }


    const date =
        normalizeTanggalLaporan(
            tanggal
        );


    if (
        !date
    ) {

        return false;

    }


    if (
        mulai &&
        date < mulai
    ) {

        return false;

    }


    if (
        akhir &&
        date > akhir
    ) {

        return false;

    }


    return true;

}


/* =========================================================
   NAMA PELANGGAN
========================================================= */

function getNamaPelangganLaporan(item) {

    return (
        item?.namaPelanggan ||
        item?.pelanggan ||
        item?.nama ||
        item?.customer ||
        item?.customerName ||
        "-"
    );

}


/* =========================================================
   NOMOR TRANSAKSI
========================================================= */

function getNomorTransaksiLaporan(item) {

    return (
        item?.nomorTransaksi ||
        item?.noTransaksi ||
        item?.kodeTransaksi ||
        item?.invoice ||
        item?.noInvoice ||
        item?.id ||
        "-"
    );

}


/* =========================================================
   JUMLAH RAK
========================================================= */

function getJumlahRakLaporan(item) {

    return laporanNumber(

        item?.jumlahRak ??

        item?.rak ??

        item?.qtyRak ??

        item?.qty ??

        item?.quantity ??

        item?.jumlah ??

        0

    );

}


/* =========================================================
   TOTAL TRANSAKSI
========================================================= */

function getTotalTransaksiLaporan(item) {

    return laporanNumber(

        item?.total ??

        item?.totalHarga ??

        item?.totalPenjualan ??

        item?.grandTotal ??

        item?.nominal ??

        item?.jumlahBayar ??

        0

    );

}


/* =========================================================
   HARGA PER RAK
========================================================= */

function getHargaRakLaporan(item) {

    return laporanNumber(

        item?.hargaRak ??

        item?.hargaPerRak ??

        item?.harga ??

        0

    );

}


/* =========================================================
   STATUS
========================================================= */

function getStatusLaporan(item) {

    return (
        item?.status ||
        item?.statusPembayaran ||
        item?.keteranganStatus ||
        "-"
    );

}


/* =========================================================
   SET DEFAULT PERIODE
========================================================= */

function setDefaultPeriodeLaporan() {

    const mulai =
        getLaporanElement(
            "laporanTanggalMulai"
        );


    const akhir =
        getLaporanElement(
            "laporanTanggalAkhir"
        );


    if (
        !mulai ||
        !akhir
    ) {

        return;

    }


    /*
     * Default:
     * bulan berjalan
     */

    const today =
        new Date();


    const firstDay =
        new Date(
            today.getFullYear(),
            today.getMonth(),
            1
        );


    const lastDay =
        new Date(
            today.getFullYear(),
            today.getMonth() + 1,
            0
        );


    mulai.value =
        normalizeTanggalLaporan(
            firstDay
        );


    akhir.value =
        normalizeTanggalLaporan(
            lastDay
        );

}


/* =========================================================
   AMBIL FILTER PERIODE
========================================================= */

function getFilterPeriodeLaporan() {

    const mulai =
        getLaporanElement(
            "laporanTanggalMulai"
        )?.value || "";


    const akhir =
        getLaporanElement(
            "laporanTanggalAkhir"
        )?.value || "";


    return {

        mulai:
            normalizeTanggalLaporan(
                mulai
            ),

        akhir:
            normalizeTanggalLaporan(
                akhir
            )

    };

}


/* =========================================================
   VALIDASI PERIODE
========================================================= */

function validasiPeriodeLaporan() {

    const {
        mulai,
        akhir
    } =
        getFilterPeriodeLaporan();


    if (
        mulai &&
        akhir &&
        mulai > akhir
    ) {

        showAlertLaporan(
            "Tanggal mulai tidak boleh lebih besar dari tanggal akhir.",
            "danger"
        );


        return false;

    }


    return true;

}


/* =========================================================
   ALERT LAPORAN
========================================================= */

function showAlertLaporan(
    message,
    type = "info"
) {

    const container =
        getLaporanElement(
            "alertLaporan"
        );


    if (
        !container
    ) {

        return;

    }


    container.innerHTML = `

        <div
            class="alert
                   alert-${type}
                   alert-dismissible
                   fade
                   show
                   rounded-3"
            role="alert">

            <i
                class="bi
                       bi-info-circle-fill
                       me-2">
            </i>

            ${message}

            <button
                type="button"
                class="btn-close"
                data-bs-dismiss="alert">
            </button>

        </div>

    `;

}


/* =========================================================
   LOAD SEMUA DATA
========================================================= */

function loadDataLaporan() {

    laporanPenjualan =
        readStorageLaporan(
            STORAGE_KEYS_LAPORAN.penjualan
        );


    laporanPengeluaran =
        readStorageLaporan(
            STORAGE_KEYS_LAPORAN.pengeluaran
        );


    laporanPiutang =
        readStorageLaporan(
            STORAGE_KEYS_LAPORAN.piutang
        );


    laporanStok =
        readStorageLaporan(
            STORAGE_KEYS_LAPORAN.stok
        );


    laporanSupplier =
        readStorageLaporan(
            STORAGE_KEYS_LAPORAN.supplier
        );


    console.log(
        "TelurKita Premium V3 â Data laporan dimuat:",
        {
            penjualan:
                laporanPenjualan.length,

            pengeluaran:
                laporanPengeluaran.length,

            piutang:
                laporanPiutang.length,

            stok:
                laporanStok.length,

            supplier:
                laporanSupplier.length
        }
    );

}


/* =========================================================
   DATA AWAL LAPORAN
========================================================= */

function resetLaporanData() {

    laporanData = [];

    laporanFilteredData = [];

    laporanCurrentPage = 1;

}
/* =========================================================
   TELURKITA PREMIUM V3
   js/laporan.js
   BAGIAN 2
   NORMALISASI TRANSAKSI & PERHITUNGAN
========================================================= */


/* =========================================================
   NORMALISASI DATA PENJUALAN
========================================================= */

function normalisasiPenjualanLaporan(item) {

    const tanggal =
        getTanggalDataLaporan(item);

    const rak =
        getJumlahRakLaporan(item);

    const hargaRak =
        getHargaRakLaporan(item);

    let total =
        getTotalTransaksiLaporan(item);


    /*
     * Jika total belum tersedia,
     * hitung berdasarkan Rak Ã Harga/Rak.
     */

    if (
        total <= 0 &&
        rak > 0 &&
        hargaRak > 0
    ) {

        total =
            rak *
            hargaRak;

    }


    return {

        id:
            item?.id ||
            item?.nomorTransaksi ||
            cryptoRandomIdLaporan(),

        tanggal,

        nomorTransaksi:
            getNomorTransaksiLaporan(item),

        pelanggan:
            getNamaPelangganLaporan(item),

        rak,

        hargaRak,

        total,

        status:
            getStatusLaporan(item),

        metodePembayaran:
            item?.metodePembayaran ||
            item?.metodeBayar ||
            item?.paymentMethod ||
            "-",

        keterangan:
            item?.keterangan ||
            item?.catatan ||
            ""

    };

}


/* =========================================================
   NORMALISASI DATA PENGELUARAN
========================================================= */

function normalisasiPengeluaranLaporan(item) {

    const tanggal =
        getTanggalDataLaporan(item);


    const nominal =
        laporanNumber(

            item?.nominal ??

            item?.jumlah ??

            item?.total ??

            item?.harga ??

            0

        );


    return {

        id:
            item?.id ||
            cryptoRandomIdLaporan(),

        tanggal,

        kategori:
            item?.kategori ||
            item?.jenis ||
            item?.tipe ||
            "Operasional",

        nominal,

        keterangan:
            item?.keterangan ||
            item?.catatan ||
            item?.deskripsi ||
            ""

    };

}


/* =========================================================
   NORMALISASI DATA PIUTANG
========================================================= */

function normalisasiPiutangLaporan(item) {

    const tanggal =
        getTanggalDataLaporan(item);


    const rak =
        getJumlahRakLaporan(item);


    const hargaRak =
        getHargaRakLaporan(item);


    let total =
        getTotalTransaksiLaporan(item);


    if (
        total <= 0 &&
        rak > 0 &&
        hargaRak > 0
    ) {

        total =
            rak *
            hargaRak;

    }


    /*
     * Ambil pembayaran.
     */

    const pembayaran =
        Array.isArray(
            item?.pembayaran
        )
            ? item.pembayaran
            : [];


    let dibayar =
        laporanNumber(
            item?.dibayar ??
            item?.totalDibayar ??
            item?.jumlahDibayar ??
            0
        );


    /*
     * Jika ada riwayat pembayaran,
     * hitung dari riwayat agar lebih akurat.
     */

    if (
        pembayaran.length > 0
    ) {

        dibayar =
            pembayaran.reduce(
                (
                    totalBayar,
                    payment
                ) => {

                    return (
                        totalBayar +
                        laporanNumber(
                            payment?.nominal ??
                            payment?.jumlah ??
                            payment?.total ??
                            0
                        )
                    );

                },
                0
            );

    }


    const sisa =
        Math.max(
            0,
            total -
            dibayar
        );


    let status =
        item?.status ||
        "";


    if (
        sisa <= 0 &&
        total > 0
    ) {

        status =
            "Lunas";

    } else if (
        dibayar > 0
    ) {

        status =
            "Sebagian";

    } else {

        status =
            "Belum Lunas";

    }


    return {

        id:
            item?.id ||
            cryptoRandomIdLaporan(),

        tanggal,

        nomorTransaksi:
            getNomorTransaksiLaporan(item),

        pelanggan:
            getNamaPelangganLaporan(item),

        rak,

        hargaRak,

        total,

        dibayar,

        sisa,

        status,

        jatuhTempo:
            item?.jatuhTempo ||
            item?.tanggalJatuhTempo ||
            null,

        pembayaran

    };

}


/* =========================================================
   NORMALISASI DATA STOK
========================================================= */

function normalisasiStokLaporan(item) {

    const tanggal =
        getTanggalDataLaporan(item);


    const rak =
        getJumlahRakLaporan(item);


    return {

        id:
            item?.id ||
            cryptoRandomIdLaporan(),

        tanggal,

        supplier:
            item?.supplier ||
            item?.namaSupplier ||
            item?.supplierName ||
            "-",

        rak,

        tipe:
            (
                item?.tipe ||
                item?.jenis ||
                item?.status ||
                "masuk"
            ).toString().toLowerCase(),

        hargaRak:
            getHargaRakLaporan(item),

        total:
            getTotalTransaksiLaporan(item),

        keterangan:
            item?.keterangan ||
            item?.catatan ||
            ""

    };

}


/* =========================================================
   NORMALISASI DATA SUPPLIER
========================================================= */

function normalisasiSupplierLaporan(item) {

    return {

        id:
            item?.id ||
            cryptoRandomIdLaporan(),

        nama:
            item?.nama ||
            item?.namaSupplier ||
            item?.supplier ||
            item?.name ||
            "-",

        telepon:
            item?.telepon ||
            item?.noHp ||
            item?.nomorHp ||
            item?.phone ||
            "",

        alamat:
            item?.alamat ||
            item?.address ||
            "",

        rak:
            laporanNumber(
                item?.rak ??
                item?.stokRak ??
                item?.jumlahRak ??
                0
            )

    };

}


/* =========================================================
   ID RANDOM INTERNAL
========================================================= */

function cryptoRandomIdLaporan() {

    if (
        typeof crypto !== "undefined" &&
        typeof crypto.randomUUID === "function"
    ) {

        return crypto.randomUUID();

    }


    return (
        "LAP-" +
        Date.now() +
        "-" +
        Math.random()
            .toString(36)
            .substring(2, 9)
    );

}


/* =========================================================
   BENTUK DATA LAPORAN
========================================================= */

function buildLaporanData() {

    const data = [];


    /*
     * PENJUALAN
     */

    laporanPenjualan.forEach(
        item => {

            const transaksi =
                normalisasiPenjualanLaporan(
                    item
                );


            data.push({

                tipe:
                    "penjualan",

                tanggal:
                    transaksi.tanggal,

                id:
                    transaksi.id,

                nomorTransaksi:
                    transaksi.nomorTransaksi,

                keterangan:
                    transaksi.pelanggan,

                pelanggan:
                    transaksi.pelanggan,

                rak:
                    transaksi.rak,

                nilai:
                    transaksi.total,

                status:
                    transaksi.status,

                metodePembayaran:
                    transaksi.metodePembayaran

            });

        }
    );


    /*
     * PENGELUARAN
     */

    laporanPengeluaran.forEach(
        item => {

            const transaksi =
                normalisasiPengeluaranLaporan(
                    item
                );


            data.push({

                tipe:
                    "pengeluaran",

                tanggal:
                    transaksi.tanggal,

                id:
                    transaksi.id,

                nomorTransaksi:
                    transaksi.id,

                keterangan:
                    transaksi.keterangan ||
                    transaksi.kategori,

                kategori:
                    transaksi.kategori,

                rak:
                    0,

                nilai:
                    transaksi.nominal,

                status:
                    "Selesai"

            });

        }
    );


    /*
     * PIUTANG
     */

    laporanPiutang.forEach(
        item => {

            const transaksi =
                normalisasiPiutangLaporan(
                    item
                );


            data.push({

                tipe:
                    "piutang",

                tanggal:
                    transaksi.tanggal,

                id:
                    transaksi.id,

                nomorTransaksi:
                    transaksi.nomorTransaksi,

                keterangan:
                    transaksi.pelanggan,

                pelanggan:
                    transaksi.pelanggan,

                rak:
                    transaksi.rak,

                nilai:
                    transaksi.total,

                dibayar:
                    transaksi.dibayar,

                sisa:
                    transaksi.sisa,

                status:
                    transaksi.status

            });


            /*
             * Masukkan riwayat pembayaran
             * sebagai aktivitas terpisah.
             */

            transaksi.pembayaran.forEach(
                payment => {

                    const tanggalPembayaran =
                        normalizeTanggalLaporan(

                            payment?.tanggal ??

                            payment?.tanggalPembayaran ??

                            transaksi.tanggal

                        );


                    const nominalPembayaran =
                        laporanNumber(

                            payment?.nominal ??

                            payment?.jumlah ??

                            payment?.total ??

                            0

                        );


                    data.push({

                        tipe:
                            "pembayaran_piutang",

                        tanggal:
                            tanggalPembayaran,

                        id:
                            payment?.id ||
                            cryptoRandomIdLaporan(),

                        nomorTransaksi:
                            transaksi.nomorTransaksi,

                        keterangan:
                            transaksi.pelanggan,

                        pelanggan:
                            transaksi.pelanggan,

                        rak:
                            0,

                        nilai:
                            nominalPembayaran,

                        status:
                            "Diterima",

                        metodePembayaran:
                            payment?.metodePembayaran ||
                            payment?.metode ||
                            "-"

                    });

                }
            );

        }
    );


    /*
     * STOK
     */

    laporanStok.forEach(
        item => {

            const transaksi =
                normalisasiStokLaporan(
                    item
                );


            data.push({

                tipe:
                    "stok",

                tanggal:
                    transaksi.tanggal,

                id:
                    transaksi.id,

                nomorTransaksi:
                    transaksi.id,

                keterangan:
                    transaksi.keterangan ||
                    transaksi.supplier,

                supplier:
                    transaksi.supplier,

                rak:
                    transaksi.rak,

                nilai:
                    transaksi.total,

                status:
                    transaksi.tipe

            });

        }
    );


    /*
     * Hapus transaksi tanpa tanggal.
     */

    laporanData =
        data.filter(
            item =>
                Boolean(
                    item.tanggal
                )
        );


    /*
     * Urutkan dari terbaru.
     */

    laporanData.sort(
        (
            a,
            b
        ) => {

            return (
                b.tanggal.localeCompare(
                    a.tanggal
                )
            );

        }
    );


    return laporanData;

}


/* =========================================================
   FILTER DATA LAPORAN
========================================================= */

function filterDataLaporan() {

    if (
        !validasiPeriodeLaporan()
    ) {

        return [];

    }


    const {
        mulai,
        akhir
    } =
        getFilterPeriodeLaporan();


    const jenis =
        getLaporanElement(
            "jenisLaporan"
        )?.value ||
        "semua";


    laporanFilteredData =
        laporanData.filter(
            item => {

                const sesuaiTanggal =
                    tanggalDalamPeriodeLaporan(
                        item.tanggal,
                        mulai,
                        akhir
                    );


                if (
                    !sesuaiTanggal
                ) {

                    return false;

                }


                if (
                    jenis === "semua"
                ) {

                    return true;

                }


                return (
                    item.tipe ===
                    jenis
                );

            }
        );


    laporanCurrentPage =
        1;


    return laporanFilteredData;

}


/* =========================================================
   TOTAL PENJUALAN
========================================================= */

function hitungTotalPenjualanLaporan() {

    return laporanFilteredData
        .filter(
            item =>
                item.tipe ===
                "penjualan"
        )
        .reduce(
            (
                total,
                item
            ) => {

                return (
                    total +
                    laporanNumber(
                        item.nilai
                    )
                );

            },
            0
        );

}


/* =========================================================
   TOTAL PENGELUARAN
========================================================= */

function hitungTotalPengeluaranLaporan() {

    return laporanFilteredData
        .filter(
            item =>
                item.tipe ===
                "pengeluaran"
        )
        .reduce(
            (
                total,
                item
            ) => {

                return (
                    total +
                    laporanNumber(
                        item.nilai
                    )
                );

            },
            0
        );

}


/* =========================================================
   TOTAL RAK TERJUAL
========================================================= */

function hitungRakTerjualLaporan() {

    return laporanFilteredData
        .filter(
            item =>
                item.tipe ===
                "penjualan"
        )
        .reduce(
            (
                total,
                item
            ) => {

                return (
                    total +
                    laporanNumber(
                        item.rak
                    )
                );

            },
            0
        );

}


/* =========================================================
   TOTAL PEMBAYARAN PIUTANG
========================================================= */

function hitungPembayaranPiutangLaporan() {

    return laporanFilteredData
        .filter(
            item =>
                item.tipe ===
                "pembayaran_piutang"
        )
        .reduce(
            (
                total,
                item
            ) => {

                return (
                    total +
                    laporanNumber(
                        item.nilai
                    )
                );

            },
            0
        );

}


/* =========================================================
   TOTAL PIUTANG
========================================================= */

function hitungTotalPiutangLaporan() {

    return laporanFilteredData
        .filter(
            item =>
                item.tipe ===
                "piutang"
        )
        .reduce(
            (
                total,
                item
            ) => {

                return (
                    total +
                    laporanNumber(
                        item.nilai
                    )
                );

            },
            0
        );

}


/* =========================================================
   TOTAL SISA PIUTANG
========================================================= */

function hitungSisaPiutangLaporan() {

    return laporanFilteredData
        .filter(
            item =>
                item.tipe ===
                "piutang"
        )
        .reduce(
            (
                total,
                item
            ) => {

                return (
                    total +
                    laporanNumber(
                        item.sisa
                    )
                );

            },
            0
        );

}


/* =========================================================
   TOTAL PIUTANG DIBAYAR
========================================================= */

function hitungPiutangDibayarLaporan() {

    return laporanFilteredData
        .filter(
            item =>
                item.tipe ===
                "piutang"
        )
        .reduce(
            (
                total,
                item
            ) => {

                return (
                    total +
                    laporanNumber(
                        item.dibayar
                    )
                );

            },
            0
        );

}


/* =========================================================
   LABA BERSIH
========================================================= */

function hitungLabaBersihLaporan() {

    const penjualan =
        hitungTotalPenjualanLaporan();


    const pengeluaran =
        hitungTotalPengeluaranLaporan();


    return (
        penjualan -
        pengeluaran
    );

}
/* =========================================================
   TELURKITA PREMIUM V3
   js/laporan.js
   BAGIAN 3
   RENDER RINGKASAN LAPORAN
========================================================= */


/* =========================================================
   SET TEXT ELEMENT
========================================================= */

function setTextLaporan(id, value) {

    const element =
        getLaporanElement(id);


    if (!element) {

        return;

    }


    element.textContent =
        value;

}


/* =========================================================
   RENDER RINGKASAN UTAMA
========================================================= */

function renderRingkasanUtamaLaporan() {

    const totalPenjualan =
        hitungTotalPenjualanLaporan();


    const totalPengeluaran =
        hitungTotalPengeluaranLaporan();


    const labaBersih =
        hitungLabaBersihLaporan();


    const sisaPiutang =
        hitungSisaPiutangLaporan();


    /*
     * TOTAL PENJUALAN
     */

    setTextLaporan(
        "laporanTotalPenjualan",
        formatRupiahLaporan(
            totalPenjualan
        )
    );


    /*
     * TOTAL PENGELUARAN
     */

    setTextLaporan(
        "laporanTotalPengeluaran",
        formatRupiahLaporan(
            totalPengeluaran
        )
    );


    /*
     * LABA BERSIH
     */

    setTextLaporan(
        "laporanLabaBersih",
        formatRupiahLaporan(
            labaBersih
        )
    );


    /*
     * SISA PIUTANG
     */

    setTextLaporan(
        "laporanSisaPiutang",
        formatRupiahLaporan(
            sisaPiutang
        )
    );


    /*
     * Warna laba otomatis.
     */

    const labaElement =
        getLaporanElement(
            "laporanLabaBersih"
        );


    if (
        labaElement
    ) {

        labaElement.classList.remove(
            "text-success",
            "text-danger"
        );


        if (
            labaBersih >= 0
        ) {

            labaElement.classList.add(
                "text-success"
            );

        } else {

            labaElement.classList.add(
                "text-danger"
            );

        }

    }

}


/* =========================================================
   RENDER RINGKASAN OPERASIONAL
========================================================= */

function renderRingkasanOperasionalLaporan() {

    const rakTerjual =
        hitungRakTerjualLaporan();


    const jumlahTransaksi =
        laporanFilteredData.filter(
            item =>
                item.tipe ===
                "penjualan"
        ).length;


    const pembayaranPiutang =
        hitungPembayaranPiutangLaporan();


    /*
     * Rak terjual
     */

    setTextLaporan(
        "laporanRakTerjual",
        formatRakLaporan(
            rakTerjual
        )
    );


    /*
     * Jumlah transaksi
     */

    setTextLaporan(
        "laporanJumlahTransaksi",
        jumlahTransaksi.toLocaleString(
            "id-ID"
        )
    );


    /*
     * Pembayaran piutang
     */

    setTextLaporan(
        "laporanPembayaranPiutang",
        formatRupiahLaporan(
            pembayaranPiutang
        )
    );


    /*
     * Rak masuk
     *
     * Mengambil aktivitas stok masuk
     * dalam periode terpilih.
     */

    const rakMasuk =
        laporanFilteredData
            .filter(
                item =>
                    item.tipe ===
                    "stok" &&
                    (
                        item.status ===
                        "masuk" ||
                        item.status ===
                        "stok masuk" ||
                        item.status ===
                        "penerimaan"
                    )
            )
            .reduce(
                (
                    total,
                    item
                ) => {

                    return (
                        total +
                        laporanNumber(
                            item.rak
                        )
                    );

                },
                0
            );


    setTextLaporan(
        "laporanRakMasuk",
        formatRakLaporan(
            rakMasuk
        )
    );

}


/* =========================================================
   RENDER PERBANDINGAN KEUANGAN
========================================================= */

function renderPerbandinganKeuanganLaporan() {

    const penjualan =
        hitungTotalPenjualanLaporan();


    const pengeluaran =
        hitungTotalPengeluaranLaporan();


    const laba =
        hitungLabaBersihLaporan();


    const nilaiDasar =
        Math.max(
            penjualan,
            pengeluaran,
            laba > 0
                ? laba
                : 0,
            1
        );


    const persenPenjualan =
        Math.min(
            100,
            (penjualan / nilaiDasar) * 100
        );


    const persenPengeluaran =
        Math.min(
            100,
            (pengeluaran / nilaiDasar) * 100
        );


    const persenLaba =
        Math.min(
            100,
            (
                Math.max(
                    laba,
                    0
                ) /
                nilaiDasar
            ) * 100
        );


    /*
     * Nilai persen
     */

    setTextLaporan(
        "persentasePenjualan",
        `${Math.round(
            persenPenjualan
        )}%`
    );


    setTextLaporan(
        "persentasePengeluaran",
        `${Math.round(
            persenPengeluaran
        )}%`
    );


    setTextLaporan(
        "persentaseLaba",
        `${Math.round(
            persenLaba
        )}%`
    );


    /*
     * Nilai Rupiah
     */

    setTextLaporan(
        "nilaiBarPenjualan",
        formatRupiahLaporan(
            penjualan
        )
    );


    setTextLaporan(
        "nilaiBarPengeluaran",
        formatRupiahLaporan(
            pengeluaran
        )
    );


    setTextLaporan(
        "nilaiBarLaba",
        formatRupiahLaporan(
            laba
        )
    );


    /*
     * Progress bar
     */

    const barPenjualan =
        getLaporanElement(
            "barPenjualan"
        );


    const barPengeluaran =
        getLaporanElement(
            "barPengeluaran"
        );


    const barLaba =
        getLaporanElement(
            "barLaba"
        );


    if (
        barPenjualan
    ) {

        barPenjualan.style.width =
            `${persenPenjualan}%`;

    }


    if (
        barPengeluaran
    ) {

        barPengeluaran.style.width =
            `${persenPengeluaran}%`;

    }


    if (
        barLaba
    ) {

        barLaba.style.width =
            `${persenLaba}%`;

    }

}


/* =========================================================
   RENDER STATUS PIUTANG
========================================================= */

function renderStatusPiutangLaporan() {

    const totalPiutang =
        hitungTotalPiutangLaporan();


    const piutangDibayar =
        hitungPiutangDibayarLaporan();


    const piutangBelumDibayar =
        hitungSisaPiutangLaporan();


    /*
     * Total
     */

    setTextLaporan(
        "laporanTotalPiutang",
        formatRupiahLaporan(
            totalPiutang
        )
    );


    /*
     * Dibayar
     */

    setTextLaporan(
        "laporanPiutangDibayar",
        formatRupiahLaporan(
            piutangDibayar
        )
    );


    /*
     * Belum dibayar
     */

    setTextLaporan(
        "laporanPiutangBelumDibayar",
        formatRupiahLaporan(
            piutangBelumDibayar
        )
    );


    /*
     * Peringatan piutang
     */

    const peringatan =
        getLaporanElement(
            "laporanPeringatanPiutang"
        );


    if (
        peringatan
    ) {

        if (
            piutangBelumDibayar <= 0
        ) {

            peringatan.textContent =
                "Tidak ada piutang yang belum dibayar.";

        } else {

            peringatan.textContent =
                `Masih terdapat ${formatRupiahLaporan(
                    piutangBelumDibayar
                )} piutang yang belum tertagih.`;

        }

    }

}


/* =========================================================
   HITUNG STOK AWAL
========================================================= */

function hitungStokAwalLaporan() {

    const {
        mulai
    } =
        getFilterPeriodeLaporan();


    if (
        !mulai
    ) {

        return 0;

    }


    /*
     * Cari seluruh stok sebelum
     * tanggal awal periode.
     */

    return laporanStok
        .map(
            item =>
                normalisasiStokLaporan(
                    item
                )
        )
        .filter(
            item =>
                item.tanggal &&
                item.tanggal < mulai
        )
        .reduce(
            (
                total,
                item
            ) => {

                const tipe =
                    item.tipe
                        .toLowerCase();


                /*
                 * Stok masuk menambah.
                 */

                if (
                    tipe.includes(
                        "masuk"
                    ) ||
                    tipe.includes(
                        "tambah"
                    ) ||
                    tipe.includes(
                        "penerimaan"
                    )
                ) {

                    return (
                        total +
                        item.rak
                    );

                }


                /*
                 * Stok keluar/penjualan
                 * mengurangi.
                 */

                if (
                    tipe.includes(
                        "keluar"
                    ) ||
                    tipe.includes(
                        "jual"
                    ) ||
                    tipe.includes(
                        "terjual"
                    )
                ) {

                    return (
                        total -
                        item.rak
                    );

                }


                return total;

            },
            0
        );

}


/* =========================================================
   HITUNG STOK AKHIR
========================================================= */

function hitungStokAkhirLaporan() {

    const stokAwal =
        hitungStokAwalLaporan();


    const rakMasuk =
        laporanFilteredData
            .filter(
                item =>
                    item.tipe ===
                    "stok" &&
                    (
                        item.status ===
                        "masuk" ||
                        item.status ===
                        "stok masuk" ||
                        item.status ===
                        "penerimaan"
                    )
            )
            .reduce(
                (
                    total,
                    item
                ) => {

                    return (
                        total +
                        item.rak
                    );

                },
                0
            );


    const rakTerjual =
        hitungRakTerjualLaporan();


    /*
     * Rumus utama stok:
     *
     * Stok Akhir =
     * Stok Awal
     * + Rak Masuk
     * - Rak Terjual
     */

    return Math.max(
        0,
        stokAwal +
        rakMasuk -
        rakTerjual
    );

}


/* =========================================================
   RENDER RINGKASAN STOK
========================================================= */

function renderRingkasanStokLaporan() {

    const stokAwal =
        hitungStokAwalLaporan();


    const rakMasuk =
        laporanFilteredData
            .filter(
                item =>
                    item.tipe ===
                    "stok" &&
                    (
                        item.status ===
                        "masuk" ||
                        item.status ===
                        "stok masuk" ||
                        item.status ===
                        "penerimaan"
                    )
            )
            .reduce(
                (
                    total,
                    item
                ) => {

                    return (
                        total +
                        laporanNumber(
                            item.rak
                        )
                    );

                },
                0
            );


    const rakTerjual =
        hitungRakTerjualLaporan();


    const stokAkhir =
        hitungStokAkhirLaporan();


    /*
     * Stok awal
     */

    setTextLaporan(
        "laporanStokAwal",
        formatRakLaporan(
            stokAwal
        )
    );


    /*
     * Rak masuk
     */

    setTextLaporan(
        "laporanStokMasuk",
        formatRakLaporan(
            rakMasuk
        )
    );


    /*
     * Rak terjual
     */

    setTextLaporan(
        "laporanStokTerjual",
        formatRakLaporan(
            rakTerjual
        )
    );


    /*
     * Stok akhir
     */

    setTextLaporan(
        "laporanStokAkhir",
        formatRakLaporan(
            stokAkhir
        )

    );

}


/* =========================================================
   RENDER SEMUA RINGKASAN
========================================================= */

function renderSemuaRingkasanLaporan() {

    renderRingkasanUtamaLaporan();

    renderRingkasanOperasionalLaporan();

    renderPerbandinganKeuanganLaporan();

    renderStatusPiutangLaporan();

    renderRingkasanStokLaporan();

}


/* =========================================================
   REFRESH DATA LAPORAN
========================================================= */

function refreshDataLaporan() {

    loadDataLaporan();

    buildLaporanData();

    filterDataLaporan();

    renderSemuaRingkasanLaporan();

}
/* =========================================================
   TELURKITA PREMIUM V3
   js/laporan.js
   BAGIAN 4
   RENDER TABEL LAPORAN
========================================================= */


/* =========================================================
   FORMAT TANGGAL
========================================================= */

function formatTanggalLaporan(value) {

    const tanggal =
        normalizeTanggalLaporan(value);

    if (!tanggal) {

        return "-";

    }

    const [tahun, bulan, hari] =
        tanggal.split("-");


    const namaBulan = [

        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "Mei",
        "Jun",
        "Jul",
        "Agu",
        "Sep",
        "Okt",
        "Nov",
        "Des"

    ];


    return `${hari} ${namaBulan[
        Number(bulan) - 1
    ]} ${tahun}`;

}


/* =========================================================
   BADGE TIPE TRANSAKSI
========================================================= */

function badgeTipeLaporan(tipe) {

    const config = {

        penjualan: {
            text: "Penjualan",
            className: "bg-primary-subtle text-primary"
        },

        pengeluaran: {
            text: "Pengeluaran",
            className: "bg-danger-subtle text-danger"
        },

        piutang: {
            text: "Piutang",
            className: "bg-warning-subtle text-warning-emphasis"
        },

        pembayaran_piutang: {
            text: "Pembayaran",
            className: "bg-success-subtle text-success"
        },

        stok: {
            text: "Stok",
            className: "bg-info-subtle text-info-emphasis"
        }

    };


    const item =
        config[tipe] || {

            text: tipe || "-",

            className:
                "bg-light text-dark"

        };


    return `

        <span
            class="badge rounded-pill ${item.className}">

            ${item.text}

        </span>

    `;

}


/* =========================================================
   BADGE STATUS
========================================================= */

function badgeStatusLaporan(status) {

    const text =
        String(
            status || "-"
        );


    const lower =
        text.toLowerCase();


    let className =
        "bg-light text-dark";


    if (
        lower.includes("lunas") ||
        lower.includes("selesai") ||
        lower.includes("diterima")
    ) {

        className =
            "bg-success-subtle text-success";

    }
    else if (
        lower.includes("sebagian")
    ) {

        className =
            "bg-warning-subtle text-warning-emphasis";

    }
    else if (
        lower.includes("belum") ||
        lower.includes("pending")
    ) {

        className =
            "bg-danger-subtle text-danger";

    }


    return `

        <span
            class="badge rounded-pill ${className}">

            ${text}

        </span>

    `;

}


/* =========================================================
   EMPTY STATE
========================================================= */

function renderEmptyLaporan(
    tbody,
    colspan,
    message
) {

    if (!tbody) {

        return;

    }


    tbody.innerHTML = `

        <tr>

            <td
                colspan="${colspan}"
                class="text-center py-5">

                <div class="mb-2">

                    <i
                        class="bi bi-inbox display-6 text-muted">
                    </i>

                </div>

                <div class="fw-semibold">

                    ${message}

                </div>

                <small class="text-muted">

                    Belum ada data pada periode yang dipilih.

                </small>

            </td>

        </tr>

    `;

}


/* =========================================================
   RENDER TABEL AKTIVITAS UTAMA
========================================================= */

function renderTabelLaporan() {

    const tbody =
        getLaporanElement(
            "tabelLaporanBody"
        );


    if (!tbody) {

        return;

    }


    if (
        laporanFilteredData.length === 0
    ) {

        renderEmptyLaporan(
            tbody,
            7,
            "Belum ada aktivitas"
        );


        setTextLaporan(
            "jumlahDataLaporan",
            "0 transaksi"
        );


        setTextLaporan(
            "infoPaginationLaporan",
            "Menampilkan 0 transaksi"
        );


        return;

    }


    const start =
        (
            laporanCurrentPage - 1
        ) *
        LAPORAN_ITEMS_PER_PAGE;


    const end =
        start +
        LAPORAN_ITEMS_PER_PAGE;


    const pageData =
        laporanFilteredData.slice(
            start,
            end
        );


    tbody.innerHTML =
        pageData.map(
            (
                item,
                index
            ) => {

                const nomor =
                    start +
                    index +
                    1;


                const nilai =
                    formatRupiahLaporan(
                        item.nilai
                    );


                const rak =
                    item.tipe ===
                    "pembayaran_piutang"

                        ? "-"

                        : formatRakLaporan(
                            item.rak
                        );


                return `

                    <tr>

                        <td class="px-4 fw-semibold">

                            ${nomor}

                        </td>


                        <td>

                            ${formatTanggalLaporan(
                                item.tanggal
                            )}

                        </td>


                        <td>

                            ${badgeTipeLaporan(
                                item.tipe
                            )}

                        </td>


                        <td>

                            <div class="fw-semibold">

                                ${item.keterangan || "-"}

                            </div>


                            ${
                                item.nomorTransaksi &&
                                item.nomorTransaksi !== "-"
                                    ? `
                                        <small
                                            class="text-muted">

                                            ${item.nomorTransaksi}

                                        </small>
                                      `
                                    : ""
                            }

                        </td>


                        <td class="text-center">

                            ${rak}

                        </td>


                        <td class="text-end fw-semibold">

                            ${nilai}

                        </td>


                        <td class="text-center px-4">

                            ${badgeStatusLaporan(
                                item.status
                            )}

                        </td>

                    </tr>

                `;

            }
        ).join("");


    setTextLaporan(
        "jumlahDataLaporan",
        `${laporanFilteredData.length.toLocaleString(
            "id-ID"
        )} transaksi`
    );


    setTextLaporan(
        "infoPaginationLaporan",
        `Menampilkan ${
            start + 1
        }â${
            Math.min(
                end,
                laporanFilteredData.length
            )
        } dari ${
            laporanFilteredData.length
        } transaksi`
    );


    renderPaginationLaporan();

}


/* =========================================================
   PAGINATION
========================================================= */

function renderPaginationLaporan() {

    const pagination =
        getLaporanElement(
            "paginationLaporan"
        );


    if (!pagination) {

        return;

    }


    const totalPages =
        Math.ceil(
            laporanFilteredData.length /
            LAPORAN_ITEMS_PER_PAGE
        );


    if (
        totalPages <= 1
    ) {

        pagination.innerHTML = "";

        return;

    }


    let html = "";


    html += `

        <li
            class="page-item ${
                laporanCurrentPage <= 1
                    ? "disabled"
                    : ""
            }">

            <button
                class="page-link"
                type="button"
                onclick="ubahHalamanLaporan(
                    ${laporanCurrentPage - 1}
                )">

                <i class="bi bi-chevron-left"></i>

            </button>

        </li>

    `;


    const maxVisible =
        5;


    let startPage =
        Math.max(
            1,
            laporanCurrentPage -
            Math.floor(
                maxVisible / 2
            )
        );


    let endPage =
        Math.min(
            totalPages,
            startPage +
            maxVisible -
            1
        );


    if (
        endPage -
        startPage +
        1 <
        maxVisible
    ) {

        startPage =
            Math.max(
                1,
                endPage -
                maxVisible +
                1
            );

    }


    for (
        let page = startPage;
        page <= endPage;
        page++
    ) {

        html += `

            <li
                class="page-item ${
                    page ===
                    laporanCurrentPage
                        ? "active"
                        : ""
                }">

                <button
                    class="page-link"
                    type="button"
                    onclick="ubahHalamanLaporan(
                        ${page}
                    )">

                    ${page}

                </button>

            </li>

        `;

    }


    html += `

        <li
            class="page-item ${
                laporanCurrentPage >= totalPages
                    ? "disabled"
                    : ""
            }">

            <button
                class="page-link"
                type="button"
                onclick="ubahHalamanLaporan(
                    ${laporanCurrentPage + 1}
                )">

                <i class="bi bi-chevron-right"></i>

            </button>

        </li>

    `;


    pagination.innerHTML =
        html;

}


/* =========================================================
   UBAH HALAMAN
========================================================= */

function ubahHalamanLaporan(page) {

    const totalPages =
        Math.ceil(
            laporanFilteredData.length /
            LAPORAN_ITEMS_PER_PAGE
        );


    if (
        page < 1 ||
        page > totalPages
    ) {

        return;

    }


    laporanCurrentPage =
        page;


    renderTabelLaporan();

}


/* =========================================================
   RENDER RINCIAN PENJUALAN
========================================================= */

function renderRincianPenjualanLaporan() {

    const tbody =
        getLaporanElement(
            "tabelRincianPenjualan"
        );


    if (!tbody) {

        return;

    }


    const data =
        laporanFilteredData
            .filter(
                item =>
                    item.tipe ===
                    "penjualan"
            );


    if (
        data.length === 0
    ) {

        renderEmptyLaporan(
            tbody,
            5,
            "Belum ada data penjualan"
        );


        return;

    }


    tbody.innerHTML =
        data.map(
            item => {

                return `

                    <tr>

                        <td class="px-4">

                            ${formatTanggalLaporan(
                                item.tanggal
                            )}

                        </td>


                        <td>

                            <div class="fw-semibold">

                                ${item.pelanggan || "-"}

                            </div>


                            <small
                                class="text-muted">

                                ${
                                    item.nomorTransaksi ||
                                    "-"
                                }

                            </small>

                        </td>


                        <td class="text-center">

                            <span
                                class="fw-semibold">

                                ${item.rak || 0}

                            </span>

                            <small
                                class="text-muted">

                                Rak

                            </small>

                        </td>


                        <td class="text-end fw-semibold">

                            ${formatRupiahLaporan(
                                item.nilai
                            )}

                        </td>


                        <td class="text-center px-4">

                            ${badgeStatusLaporan(
                                item.status
                            )}

                        </td>

                    </tr>

                `;

            }
        ).join("");

}


/* =========================================================
   RENDER RINCIAN PENGELUARAN
========================================================= */

function renderRincianPengeluaranLaporan() {

    const tbody =
        getLaporanElement(
            "tabelRincianPengeluaran"
        );


    if (!tbody) {

        return;

    }


    const data =
        laporanFilteredData
            .filter(
                item =>
                    item.tipe ===
                    "pengeluaran"
            );


    if (
        data.length === 0
    ) {

        renderEmptyLaporan(
            tbody,
            3,
            "Belum ada data pengeluaran"
        );


        return;

    }


    tbody.innerHTML =
        data.map(
            item => {

                return `

                    <tr>

                        <td class="px-4">

                            ${formatTanggalLaporan(
                                item.tanggal
                            )}

                        </td>


                        <td>

                            ${item.kategori || "-"}

                        </td>


                        <td class="text-end fw-semibold px-4">

                            ${formatRupiahLaporan(
                                item.nilai
                            )}

                        </td>

                    </tr>

                `;

            }
        ).join("");

}


/* =========================================================
   RENDER RINCIAN PIUTANG
========================================================= */

function renderRincianPiutangLaporan() {

    const tbody =
        getLaporanElement(
            "tabelRincianPiutang"
        );


    if (!tbody) {

        return;

    }


    const data =
        laporanFilteredData
            .filter(
                item =>
                    item.tipe ===
                    "piutang"
            );


    if (
        data.length === 0
    ) {

        renderEmptyLaporan(
            tbody,
            7,
            "Belum ada data piutang"
        );


        return;

    }


    tbody.innerHTML =
        data.map(
            item => {

                return `

                    <tr>

                        <td class="px-4">

                            ${formatTanggalLaporan(
                                item.tanggal
                            )}

                        </td>


                        <td>

                            ${item.pelanggan || "-"}

                        </td>


                        <td class="text-center">

                            ${item.rak || 0} Rak

                        </td>


                        <td class="text-end">

                            ${formatRupiahLaporan(
                                item.nilai
                            )}

                        </td>


                        <td class="text-end text-success">

                            ${formatRupiahLaporan(
                                item.dibayar
                            )}

                        </td>


                        <td class="text-end fw-semibold text-danger">

                            ${formatRupiahLaporan(
                                item.sisa
                            )}

                        </td>


                        <td class="text-center px-4">

                            ${badgeStatusLaporan(
                                item.status
                            )}

                        </td>

                    </tr>

                `;

            }
        ).join("");

}


/* =========================================================
   RENDER RIWAYAT PEMBAYARAN PIUTANG
========================================================= */

function renderPembayaranPiutangLaporan() {

    const tbody =
        getLaporanElement(
            "tabelPembayaranPiutang"
        );


    if (!tbody) {

        return;

    }


    const data =
        laporanFilteredData
            .filter(
                item =>
                    item.tipe ===
                    "pembayaran_piutang"
            );


    if (
        data.length === 0
    ) {

        renderEmptyLaporan(
            tbody,
            6,
            "Belum ada pembayaran piutang"
        );


        return;

    }


    tbody.innerHTML =
        data.map(
            item => {

                return `

                    <tr>

                        <td class="px-4">

                            ${formatTanggalLaporan(
                                item.tanggal
                            )}

                        </td>


                        <td>

                            ${item.pelanggan || "-"}

                        </td>


                        <td>

                            ${item.nomorTransaksi || "-"}

                        </td>


                        <td>

                            ${item.metodePembayaran || "-"}

                        </td>


                        <td class="text-end fw-semibold text-success">

                            ${formatRupiahLaporan(
                                item.nilai
                            )}

                        </td>


                        <td class="px-4">

                            Pembayaran piutang

                        </td>

                    </tr>

                `;

            }
        ).join("");

}


/* =========================================================
   RENDER SEMUA TABEL
========================================================= */

function renderSemuaTabelLaporan() {

    renderTabelLaporan();

    renderRincianPenjualanLaporan();

    renderRincianPengeluaranLaporan();

    renderRincianPiutangLaporan();

    renderPembayaranPiutangLaporan();

}


/* =========================================================
   UPDATE SELURUH TAMPILAN LAPORAN
========================================================= */

function renderSemuaLaporan() {

    renderSemuaRingkasanLaporan();

    renderSemuaTabelLaporan();

}


/* =========================================================
   REFRESH LENGKAP
========================================================= */

function refreshLaporanLengkap() {

    loadDataLaporan();

    buildLaporanData();

    filterDataLaporan();

    renderSemuaLaporan();

}
/* =========================================================
   TELURKITA PREMIUM V3
   js/laporan.js
   BAGIAN 5
   FILTER, EVENT & INITIALIZATION
========================================================= */


/* =========================================================
   RENDER PERIODE AKTIF
========================================================= */

function renderPeriodeAktifLaporan() {

    const {
        mulai,
        akhir
    } = getFilterPeriodeLaporan();


    const element =
        getLaporanElement(
            "rekapPeriodeLaporan"
        );


    if (!element) {

        return;

    }


    if (
        !mulai &&
        !akhir
    ) {

        element.textContent =
            "Semua periode";

        return;

    }


    if (
        mulai &&
        akhir
    ) {

        element.textContent =
            `${formatTanggalLaporan(
                mulai
            )} â ${formatTanggalLaporan(
                akhir
            )}`;

        return;

    }


    if (
        mulai
    ) {

        element.textContent =
            `Mulai ${formatTanggalLaporan(
                mulai
            )}`;

        return;

    }


    if (
        akhir
    ) {

        element.textContent =
            `Sampai ${formatTanggalLaporan(
                akhir
            )}`;

    }

}


/* =========================================================
   UPDATE REKAP FOOTER
========================================================= */

function renderRekapFooterLaporan() {

    const omzet =
        hitungTotalPenjualanLaporan();


    const pengeluaran =
        hitungTotalPengeluaranLaporan();


    const laba =
        hitungLabaBersihLaporan();


    const rakTerjual =
        hitungRakTerjualLaporan();


    const sisaPiutang =
        hitungSisaPiutangLaporan();


    setTextLaporan(
        "rekapOmzetLaporan",
        formatRupiahLaporan(
            omzet
        )
    );


    setTextLaporan(
        "rekapPengeluaran",
        formatRupiahLaporan(
            pengeluaran
        )
    );


    setTextLaporan(
        "rekapLabaLaporan",
        formatRupiahLaporan(
            laba
        )
    );


    setTextLaporan(
        "rekapRakTerjual",
        formatRakLaporan(
            rakTerjual
        )
    );


    setTextLaporan(
        "rekapSisaPiutang",
        formatRupiahLaporan(
            sisaPiutang
        )
    );


    renderPeriodeAktifLaporan();

}


/* =========================================================
   PENCARIAN LAPORAN
========================================================= */

function cariLaporan() {

    const input =
        getLaporanElement(
            "searchLaporan"
        );


    if (!input) {

        return;

    }


    const keyword =
        input.value
            .trim()
            .toLowerCase();


    if (!keyword) {

        filterDataLaporan();

        renderSemuaLaporan();

        renderRekapFooterLaporan();

        return;

    }


    const {
        mulai,
        akhir
    } =
        getFilterPeriodeLaporan();


    const jenis =
        getLaporanElement(
            "jenisLaporan"
        )?.value ||
        "semua";


    laporanFilteredData =
        laporanData.filter(
            item => {

                if (
                    !tanggalDalamPeriodeLaporan(
                        item.tanggal,
                        mulai,
                        akhir
                    )
                ) {

                    return false;

                }


                if (
                    jenis !== "semua" &&
                    item.tipe !== jenis
                ) {

                    return false;

                }


                const searchable = [

                    item.tipe,

                    item.keterangan,

                    item.pelanggan,

                    item.nomorTransaksi,

                    item.kategori,

                    item.supplier,

                    item.status,

                    item.metodePembayaran

                ]
                    .filter(Boolean)
                    .join(" ")
                    .toLowerCase();


                return searchable.includes(
                    keyword
                );

            }
        );


    laporanCurrentPage =
        1;


    renderSemuaLaporan();

    renderRekapFooterLaporan();

}


/* =========================================================
   TERAPKAN FILTER
========================================================= */

function terapkanFilterLaporan() {

    if (
        !validasiPeriodeLaporan()
    ) {

        return;

    }


    filterDataLaporan();

    renderSemuaLaporan();

    renderRekapFooterLaporan();

}


/* =========================================================
   RESET FILTER
========================================================= */

function resetFilterLaporan() {

    const tanggalMulai =
        getLaporanElement(
            "laporanTanggalMulai"
        );


    const tanggalAkhir =
        getLaporanElement(
            "laporanTanggalAkhir"
        );


    const jenis =
        getLaporanElement(
            "jenisLaporan"
        );


    const search =
        getLaporanElement(
            "searchLaporan"
        );


    if (
        tanggalMulai
    ) {

        tanggalMulai.value = "";

    }


    if (
        tanggalAkhir
    ) {

        tanggalAkhir.value = "";

    }


    if (
        jenis
    ) {

        jenis.value =
            "semua";

    }


    if (
        search
    ) {

        search.value = "";

    }


    /*
     * Setelah reset,
     * tampilkan seluruh data.
     */

    laporanFilteredData =
        laporanData.filter(
            item =>
                Boolean(
                    item.tanggal
                )
        );


    laporanCurrentPage =
        1;


    renderSemuaLaporan();

    renderRekapFooterLaporan();

}


/* =========================================================
   REFRESH MANUAL
========================================================= */

function refreshLaporan() {

    const button =
        getLaporanElement(
            "btnRefreshLaporan"
        );


    if (
        button
    ) {

        button.disabled =
            true;


        button.classList.add(
            "disabled"
        );

    }


    try {

        loadDataLaporan();

        buildLaporanData();

        filterDataLaporan();

        renderSemuaLaporan();

        renderRekapFooterLaporan();


    } finally {

        if (
            button
        ) {

            setTimeout(
                () => {

                    button.disabled =
                        false;

                    button.classList.remove(
                        "disabled"
                    );

                },
                300
            );

        }

    }

}


/* =========================================================
   EVENT FILTER TANGGAL
========================================================= */

function setupFilterTanggalLaporan() {

    const mulai =
        getLaporanElement(
            "laporanTanggalMulai"
        );


    const akhir =
        getLaporanElement(
            "laporanTanggalAkhir"
        );


    if (
        mulai
    ) {

        mulai.addEventListener(
            "change",
            terapkanFilterLaporan
        );

    }


    if (
        akhir
    ) {

        akhir.addEventListener(
            "change",
            terapkanFilterLaporan
        );

    }

}


/* =========================================================
   EVENT JENIS LAPORAN
========================================================= */

function setupJenisLaporan() {

    const select =
        getLaporanElement(
            "jenisLaporan"
        );


    if (
        !select
    ) {

        return;

    }


    select.addEventListener(
        "change",
        terapkanFilterLaporan
    );

}


/* =========================================================
   EVENT PENCARIAN
========================================================= */

function setupSearchLaporan() {

    const input =
        getLaporanElement(
            "searchLaporan"
        );


    if (
        !input
    ) {

        return;

    }


    let timeout;


    input.addEventListener(
        "input",
        () => {

            clearTimeout(
                timeout
            );


            timeout =
                setTimeout(
                    cariLaporan,
                    250
                );

        }
    );

}


/* =========================================================
   EVENT BUTTON
========================================================= */

function setupButtonLaporan() {

    const btnRefresh =
        getLaporanElement(
            "btnRefreshLaporan"
        );


    const btnFilter =
        getLaporanElement(
            "btnTerapkanFilterLaporan"
        );


    const btnReset =
        getLaporanElement(
            "btnResetFilterLaporan"
        );


    if (
        btnRefresh
    ) {

        btnRefresh.addEventListener(
            "click",
            refreshLaporan
        );

    }


    if (
        btnFilter
    ) {

        btnFilter.addEventListener(
            "click",
            terapkanFilterLaporan
        );

    }


    if (
        btnReset
    ) {

        btnReset.addEventListener(
            "click",
            resetFilterLaporan
        );

    }

}


/* =========================================================
   EVENT KEYBOARD
========================================================= */

function setupKeyboardLaporan() {

    document.addEventListener(
        "keydown",
        event => {

            /*
             * Ctrl + Enter
             * menerapkan filter.
             */

            if (
                event.ctrlKey &&
                event.key === "Enter"
            ) {

                event.preventDefault();

                terapkanFilterLaporan();

            }


            /*
             * Escape
             * menghapus pencarian.
             */

            if (
                event.key === "Escape"
            ) {

                const search =
                    getLaporanElement(
                        "searchLaporan"
                    );


                if (
                    search &&
                    document.activeElement === search
                ) {

                    search.value = "";

                    cariLaporan();

                }

            }

        }
    );

}


/* =========================================================
   AUTO REFRESH SAAT STORAGE BERUBAH
========================================================= */

function setupStorageListenerLaporan() {

    window.addEventListener(
        "storage",
        event => {

            const keys =
                Object.values(
                    STORAGE_KEYS_LAPORAN
                ).flat();


            if (
                keys.includes(
                    event.key
                )
            ) {

                refreshLaporan();

            }

        }
    );

}


/* =========================================================
   EVENT VISIBILITY
========================================================= */

function setupVisibilityLaporan() {

    document.addEventListener(
        "visibilitychange",
        () => {

            if (
                document.visibilityState ===
                "visible"
            ) {

                refreshLaporan();

            }

        }
    );

}


/* =========================================================
   INITIALIZE EVENT
========================================================= */

function initEventLaporan() {

    setupFilterTanggalLaporan();

    setupJenisLaporan();

    setupSearchLaporan();

    setupButtonLaporan();

    setupKeyboardLaporan();

    setupStorageListenerLaporan();

    setupVisibilityLaporan();

}


/* =========================================================
   INITIALIZE LAPORAN
========================================================= */

function initLaporan() {

    /*
     * Set periode default
     */

    setDefaultPeriodeLaporan();


    /*
     * Ambil data
     */

    loadDataLaporan();


    /*
     * Bentuk data gabungan
     */

    buildLaporanData();


    /*
     * Terapkan filter
     */

    filterDataLaporan();


    /*
     * Render seluruh tampilan
     */

    renderSemuaLaporan();

    renderRekapFooterLaporan();


    /*
     * Pasang event
     */

    initEventLaporan();


    console.log(
        "TelurKita Premium V3 â Laporan siap."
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
        initLaporan
    );

} else {

    initLaporan();

}