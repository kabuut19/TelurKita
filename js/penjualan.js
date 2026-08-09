/*==================================================
    TELURKITA PREMIUM V3
    js/penjualan.js
    BAGIAN 1
==================================================*/

/*=========================================
    DATA UTAMA
=========================================*/

let penjualanData = getPenjualan();
let stokDataPenjualan = getStok();
let supplierDataPenjualan = getSupplier();

/*=========================================
    ELEMEN TABEL
=========================================*/

const penjualanTable =
    document.getElementById("penjualanTable");

const cariPenjualan =
    document.getElementById("cariPenjualan");

/*=========================================
    ELEMEN TRANSAKSI
=========================================*/

const penjualanId =
    document.getElementById("penjualanId");

const tanggalPenjualan =
    document.getElementById("tanggalPenjualan");

const nomorInvoice =
    document.getElementById("nomorInvoice");

const supplierPenjualan =
    document.getElementById("supplierPenjualan");

const stokTersedia =
    document.getElementById("stokTersedia");

const pelangganPenjualan =
    document.getElementById("pelangganPenjualan");

const jumlahRakJual =
    document.getElementById("jumlahRakJual");

const hargaJualRak =
    document.getElementById("hargaJualRak");

const hargaBeliRak =
    document.getElementById("hargaBeliRak");

const totalPenjualan =
    document.getElementById("totalPenjualan");

const labaPenjualan =
    document.getElementById("labaPenjualan");

const metodePembayaran =
    document.getElementById("metodePembayaran");

const keteranganPenjualan =
    document.getElementById("keteranganPenjualan");

/*=========================================
    RINGKASAN TRANSAKSI
=========================================*/

const ringkasanRak =
    document.getElementById("ringkasanRak");

const ringkasanHarga =
    document.getElementById("ringkasanHarga");

const ringkasanTotal =
    document.getElementById("ringkasanTotal");

/*=========================================
    MODAL
=========================================*/

const modalPenjualanElement =
    document.getElementById("modalPenjualan");

const modalPenjualan =
    modalPenjualanElement
        ? new bootstrap.Modal(modalPenjualanElement)
        : null;

/*=========================================
    TOMBOL SIMPAN
=========================================*/

const btnSimpanPenjualan =
    document.getElementById(
        "btnSimpanPenjualan"
    );

/*=========================================
    LOAD AWAL
=========================================*/

document.addEventListener(
    "DOMContentLoaded",
    function () {

        loadSupplierPenjualan();

        loadPelangganPenjualan();

        loadPenjualan();

        loadStatistikPenjualan();

        resetFormPenjualan();

    }
);

/*=========================================
    EVENT SUPPLIER
=========================================*/

if (supplierPenjualan) {

    supplierPenjualan.addEventListener(
        "change",
        function () {

            updateStokSupplier();

        }
    );

}

/*=========================================
    EVENT JUMLAH RAK
=========================================*/

if (jumlahRakJual) {

    jumlahRakJual.addEventListener(
        "input",
        hitungTransaksi
    );

}

/*=========================================
    EVENT HARGA JUAL
=========================================*/

if (hargaJualRak) {

    hargaJualRak.addEventListener(
        "input",
        hitungTransaksi
    );

}

/*=========================================
    TOMBOL SIMPAN
=========================================*/

if (btnSimpanPenjualan) {

    btnSimpanPenjualan.addEventListener(
        "click",
        simpanPenjualan
    );

}

/*=========================================
    PENCARIAN
=========================================*/

if (cariPenjualan) {

    cariPenjualan.addEventListener(
        "input",
        function () {

            loadPenjualan(
                this.value.trim()
            );

        }
    );

}
/*==================================================
    TELURKITA PREMIUM V3
    js/penjualan.js
    BAGIAN 2
==================================================*/

/*=========================================
    LOAD SUPPLIER
=========================================*/

function loadSupplierPenjualan() {

    supplierDataPenjualan = getSupplier();
    stokDataPenjualan = getStok();

    if (!supplierPenjualan) return;

    supplierPenjualan.innerHTML = `
        <option value="">
            -- Pilih Supplier --
        </option>
    `;

    /*
     * Hanya supplier yang mempunyai
     * stok rak ditampilkan.
     */

    stokDataPenjualan
        .filter(item => Number(item.jumlahRak) > 0)
        .forEach(item => {

            supplierPenjualan.innerHTML += `
                <option value="${item.supplier}">
                    ${item.supplier}
                </option>
            `;

        });

}

/*=========================================
    LOAD PELANGGAN
=========================================*/

function loadPelangganPenjualan() {

    if (!pelangganPenjualan) return;

    /*
     * Menggunakan fungsi getPelanggan()
     * dari sistem utama TelurKita.
     */

    let pelangganData = [];

    try {

        pelangganData = getPelanggan();

    } catch (error) {

        pelangganData = [];

    }

    pelangganPenjualan.innerHTML = `
        <option value="">
            -- Pilih Pelanggan --
        </option>
    `;

    pelangganData.forEach(item => {

        const nama =
            item.nama ||
            item.namaPelanggan ||
            "";

        if (!nama) return;

        pelangganPenjualan.innerHTML += `
            <option value="${nama}">
                ${nama}
            </option>
        `;

    });

}

/*=========================================
    UPDATE STOK SUPPLIER
=========================================*/

function updateStokSupplier() {

    const supplier =
        supplierPenjualan.value;

    stokDataPenjualan = getStok();

    const dataStok =
        stokDataPenjualan.find(
            item =>
                item.supplier === supplier
        );

    /*
     * Jika supplier belum dipilih
     */

    if (!supplier || !dataStok) {

        stokTersedia.value = "0";

        hargaBeliRak.value = "0";

        hitungTransaksi();

        return;

    }

    /*
     * Tampilkan stok rak
     */

    stokTersedia.value =
        Number(dataStok.jumlahRak || 0);

    /*
     * Ambil harga beli per rak
     */

    hargaBeliRak.value =
        Number(dataStok.hargaBeli || 0);

    /*
     * Reset jumlah jual
     * agar tidak membawa transaksi
     * supplier sebelumnya.
     */

    jumlahRakJual.value = "";

    hitungTransaksi();

}

/*=========================================
    HITUNG TRANSAKSI
=========================================*/

function hitungTransaksi() {

    const rak =
        Number(jumlahRakJual.value || 0);

    const hargaJual =
        Number(hargaJualRak.value || 0);

    const hargaBeli =
        Number(hargaBeliRak.value || 0);

    /*
     * TOTAL PENJUALAN
     */

    const total =
        rak * hargaJual;

    /*
     * MODAL / HARGA POKOK
     */

    const modal =
        rak * hargaBeli;

    /*
     * LABA
     */

    const laba =
        total - modal;

    if (totalPenjualan) {

        totalPenjualan.value =
            formatAngka(total);

    }

    if (labaPenjualan) {

        labaPenjualan.value =
            formatAngka(laba);

    }

    /*
     * RINGKASAN
     */

    if (ringkasanRak) {

        ringkasanRak.textContent =
            `${formatAngka(rak)} Rak`;

    }

    if (ringkasanHarga) {

        ringkasanHarga.textContent =
            rupiah(hargaJual);

    }

    if (ringkasanTotal) {

        ringkasanTotal.textContent =
            rupiah(total);

    }

}

/*=========================================
    FORMAT ANGKA
=========================================*/

function formatAngka(angka) {

    return Number(
        angka || 0
    ).toLocaleString("id-ID");

}
/*==================================================
    TELURKITA PREMIUM V3
    js/penjualan.js
    BAGIAN 3
==================================================*/

/*=========================================
    SIMPAN PENJUALAN
=========================================*/

function simpanPenjualan() {

    /*-------------------------------------
        AMBIL DATA TERBARU
    -------------------------------------*/

    penjualanData = getPenjualan();
    stokDataPenjualan = getStok();

    const id =
        penjualanId.value.trim();

    const tanggal =
        tanggalPenjualan.value;

    const invoice =
        nomorInvoice.value.trim();

    const supplier =
        supplierPenjualan.value;

    const pelanggan =
        pelangganPenjualan.value;

    const rak =
        Number(jumlahRakJual.value || 0);

    const hargaJual =
        Number(hargaJualRak.value || 0);

    const hargaBeli =
        Number(hargaBeliRak.value || 0);

    const metode =
        metodePembayaran.value;

    const keterangan =
        keteranganPenjualan.value.trim();


    /*=====================================
        VALIDASI TANGGAL
    =====================================*/

    if (!tanggal) {

        showAlert(
            "Tanggal transaksi wajib diisi."
        );

        tanggalPenjualan.focus();

        return;
    }


    /*=====================================
        VALIDASI SUPPLIER
    =====================================*/

    if (!supplier) {

        showAlert(
            "Silakan pilih supplier."
        );

        supplierPenjualan.focus();

        return;
    }


    /*=====================================
        VALIDASI PELANGGAN
    =====================================*/

    if (!pelanggan) {

        showAlert(
            "Silakan pilih pelanggan."
        );

        pelangganPenjualan.focus();

        return;
    }


    /*=====================================
        VALIDASI JUMLAH RAK
    =====================================*/

    if (!Number.isFinite(rak) || rak <= 0) {

        showAlert(
            "Jumlah rak yang dijual harus lebih dari 0."
        );

        jumlahRakJual.focus();

        return;
    }


    /*=====================================
        CARI STOK SUPPLIER
    =====================================*/

    const indexStok =
        stokDataPenjualan.findIndex(
            item =>
                item.supplier === supplier
        );


    if (indexStok === -1) {

        showAlert(
            "Data stok supplier tidak ditemukan."
        );

        return;
    }


    const stokSupplier =
        Number(
            stokDataPenjualan[indexStok].jumlahRak || 0
        );


    /*=====================================
        VALIDASI STOK
    =====================================*/

    if (rak > stokSupplier) {

        showAlert(
            `Stok ${supplier} hanya tersedia ` +
            `${formatAngka(stokSupplier)} Rak.`
        );

        jumlahRakJual.focus();

        return;
    }


    /*=====================================
        VALIDASI HARGA
    =====================================*/

    if (!Number.isFinite(hargaJual) || hargaJual <= 0) {

        showAlert(
            "Harga jual per rak harus lebih dari 0."
        );

        hargaJualRak.focus();

        return;
    }


    /*=====================================
        HARGA BELI
    =====================================*/

    const hargaBeliFinal =
        hargaBeli > 0
            ? hargaBeli
            : Number(
                stokDataPenjualan[indexStok]
                    .hargaBeli || 0
            );


    /*=====================================
        HITUNG TRANSAKSI
    =====================================*/

    const total =
        rak * hargaJual;

    const modal =
        rak * hargaBeliFinal;

    const laba =
        total - modal;


    /*=====================================
        EDIT TRANSAKSI
    =====================================*/

    if (id !== "") {

        const indexPenjualan =
            penjualanData.findIndex(
                item => item.id == id
            );

        if (indexPenjualan === -1) {

            showAlert(
                "Data transaksi tidak ditemukan."
            );

            return;
        }

        /*
         * Untuk keamanan sistem,
         * transaksi lama tidak diubah
         * stoknya secara langsung.
         *
         * Edit transaksi akan diproses
         * pada bagian berikutnya.
         */

        penjualanData[indexPenjualan] = {

            ...penjualanData[indexPenjualan],

            tanggal: tanggal,

            invoice: invoice,

            supplier: supplier,

            pelanggan: pelanggan,

            jumlahRak: rak,

            hargaJual: hargaJual,

            hargaBeli: hargaBeliFinal,

            total: total,

            laba: laba,

            metodePembayaran: metode,

            keterangan: keterangan

        };

        savePenjualan(
            penjualanData
        );

        refreshPenjualanPage();

        refreshDashboard();

        resetFormPenjualan();

        if (modalPenjualan) {

            modalPenjualan.hide();

        }

        showAlert(
            "Transaksi berhasil diperbarui."
        );

        return;
    }


    /*=====================================
        KURANGI STOK
    =====================================*/

    const stokSebelum =
        stokSupplier;

    const stokSesudah =
        stokSebelum - rak;


    /*
     * Pastikan tidak pernah negatif
     */

    if (stokSesudah < 0) {

        showAlert(
            "Stok tidak mencukupi."
        );

        return;
    }


    /*=====================================
        UPDATE STOK SUPPLIER
    =====================================*/

    stokDataPenjualan[indexStok]
        .jumlahRak = stokSesudah;


    /*=====================================
        BUAT TRANSAKSI BARU
    =====================================*/

    const transaksiBaru = {

        id: generateID(),

        invoice:
            invoice ||
            generateInvoice(),

        tanggal: tanggal,

        supplier: supplier,

        pelanggan: pelanggan,

        jumlahRak: rak,

        hargaJual: hargaJual,

        hargaBeli: hargaBeliFinal,

        total: total,

        laba: laba,

        metodePembayaran: metode,

        keterangan: keterangan,

        stokSebelum: stokSebelum,

        stokSesudah: stokSesudah,

        waktuInput:
            new Date().toISOString()

    };


    /*=====================================
        SIMPAN PENJUALAN
    =====================================*/

    penjualanData.push(
        transaksiBaru
    );


    /*=====================================
        SIMPAN STOK
    =====================================*/

    saveStok(
        stokDataPenjualan
    );


    /*=====================================
        SIMPAN TRANSAKSI
    =====================================*/

    savePenjualan(
        penjualanData
    );


    /*=====================================
        REFRESH SISTEM
    =====================================*/

    refreshPenjualanPage();

    refreshDashboard();


    /*=====================================
        RESET FORM
    =====================================*/

    resetFormPenjualan();


    /*=====================================
        TUTUP MODAL
    =====================================*/

    if (modalPenjualan) {

        modalPenjualan.hide();

    }


    /*=====================================
        NOTIFIKASI
    =====================================*/

    showAlert(
        `Penjualan ${formatAngka(rak)} Rak berhasil disimpan. ` +
        `Stok ${supplier} sekarang ` +
        `${formatAngka(stokSesudah)} Rak.`
    );

}


/*=========================================
    GENERATE INVOICE
=========================================*/

function generateInvoice() {

    const sekarang =
        new Date();

    const tahun =
        sekarang.getFullYear();

    const bulan =
        String(
            sekarang.getMonth() + 1
        ).padStart(2, "0");

    const tanggal =
        String(
            sekarang.getDate()
        ).padStart(2, "0");

    const nomor =
        String(
            penjualanData.length + 1
        ).padStart(4, "0");

    return `INV-${tahun}${bulan}${tanggal}-${nomor}`;
}
/*==================================================
    TELURKITA PREMIUM V3
    js/penjualan.js
    BAGIAN 4
==================================================*/

/*=========================================
    LOAD RIWAYAT PENJUALAN
=========================================*/

function loadPenjualan(keyword = "") {

    penjualanData = getPenjualan();

    if (!penjualanTable) return;

    penjualanTable.innerHTML = "";

    const kata =
        String(keyword || "").toLowerCase();

    const dataFilter =
        penjualanData.filter(item => {

            return (

                String(item.invoice || "")
                    .toLowerCase()
                    .includes(kata)

                ||

                String(item.supplier || "")
                    .toLowerCase()
                    .includes(kata)

                ||

                String(item.pelanggan || "")
                    .toLowerCase()
                    .includes(kata)

                ||

                String(item.metodePembayaran || "")
                    .toLowerCase()
                    .includes(kata)

            );

        });


    /*=====================================
        DATA KOSONG
    =====================================*/

    if (dataFilter.length === 0) {

        penjualanTable.innerHTML = `

            <tr>

                <td
                    colspan="10"
                    class="text-center py-5 text-muted">

                    <i
                        class="bi bi-receipt fs-1 d-block mb-3">
                    </i>

                    Belum ada transaksi penjualan

                </td>

            </tr>

        `;

        return;

    }


    /*=====================================
        URUTKAN TERBARU
    =====================================*/

    dataFilter.sort((a, b) => {

        const waktuA =
            new Date(
                a.waktuInput ||
                a.tanggal ||
                0
            ).getTime();

        const waktuB =
            new Date(
                b.waktuInput ||
                b.tanggal ||
                0
            ).getTime();

        return waktuB - waktuA;

    });


    /*=====================================
        TAMPILKAN DATA
    =====================================*/

    dataFilter.forEach((item, index) => {

        const metode =
            item.metodePembayaran ||
            "-";


        let badgePembayaran =
            "secondary";

        if (metode === "Tunai") {

            badgePembayaran = "success";

        }

        if (metode === "Transfer") {

            badgePembayaran = "primary";

        }

        if (metode === "Piutang") {

            badgePembayaran = "warning";

        }


        penjualanTable.innerHTML += `

            <tr>

                <td>
                    ${index + 1}
                </td>

                <td>

                    <strong>
                        ${item.invoice || "-"}
                    </strong>

                </td>

                <td>
                    ${formatTanggal(item.tanggal)}
                </td>

                <td>
                    ${item.supplier || "-"}
                </td>

                <td>
                    ${item.pelanggan || "-"}
                </td>

                <td class="text-center">

                    <strong>
                        ${formatAngka(item.jumlahRak)}
                    </strong>

                    Rak

                </td>

                <td class="text-end">

                    ${rupiah(item.hargaJual)}

                </td>

                <td class="text-end">

                    <strong>
                        ${rupiah(item.total)}
                    </strong>

                </td>

                <td>

                    <span
                        class="badge text-bg-${badgePembayaran}">

                        ${metode}

                    </span>

                </td>

                <td class="text-center">

                    <button
                        type="button"
                        class="btn btn-sm btn-info"
                        onclick="lihatPenjualan('${item.id}')"
                        title="Lihat">

                        <i class="bi bi-eye"></i>

                    </button>

                    <button
                        type="button"
                        class="btn btn-sm btn-warning"
                        onclick="editPenjualan('${item.id}')"
                        title="Edit">

                        <i class="bi bi-pencil"></i>

                    </button>

                    <button
                        type="button"
                        class="btn btn-sm btn-danger"
                        onclick="hapusPenjualan('${item.id}')"
                        title="Hapus">

                        <i class="bi bi-trash"></i>

                    </button>

                </td>

            </tr>

        `;

    });

}


/*=========================================
    STATISTIK PENJUALAN
=========================================*/

function loadStatistikPenjualan(
    data = null
) {

    const dataPenjualan =
        data || getPenjualan();


    let totalTransaksi = 0;

    let totalRak = 0;

    let totalOmzet = 0;

    let totalLaba = 0;


    dataPenjualan.forEach(item => {

        totalTransaksi += 1;

        totalRak +=
            Number(item.jumlahRak || 0);

        totalOmzet +=
            Number(item.total || 0);

        totalLaba +=
            Number(item.laba || 0);

    });


    /*=====================================
        KARTU STATISTIK
    =====================================*/

    setText(
        "totalTransaksi",
        formatAngka(totalTransaksi)
    );

    setText(
        "totalRakTerjual",
        formatAngka(totalRak)
    );

    setText(
        "totalOmzet",
        rupiah(totalOmzet)
    );

    setText(
        "totalLaba",
        rupiah(totalLaba)
    );


    /*=====================================
        RINGKASAN
    =====================================*/

    setText(
        "ringkasanTransaksi",
        formatAngka(totalTransaksi)
    );

    setText(
        "ringkasanRakTerjual",
        `${formatAngka(totalRak)} Rak`
    );

    setText(
        "ringkasanOmzet",
        rupiah(totalOmzet)
    );

    setText(
        "ringkasanLaba",
        rupiah(totalLaba)
    );

}


/*=========================================
    HELPER SET TEXT
=========================================*/

function setText(id, value) {

    const element =
        document.getElementById(id);

    if (element) {

        element.textContent =
            value;

    }

}


/*=========================================
    FORMAT TANGGAL
=========================================*/

function formatTanggal(tanggal) {

    if (!tanggal) return "-";

    const date =
        new Date(tanggal);

    if (isNaN(date.getTime())) {

        return tanggal;

    }

    return date.toLocaleDateString(
        "id-ID",
        {
            day: "2-digit",
            month: "2-digit",
            year: "numeric"
        }
    );

}


/*=========================================
    FILTER PENJUALAN
=========================================*/

function filterPenjualan() {

    const mulai =
        document.getElementById(
            "filterTanggalMulai"
        )?.value || "";

    const akhir =
        document.getElementById(
            "filterTanggalAkhir"
        )?.value || "";

    const pembayaran =
        document.getElementById(
            "filterPembayaran"
        )?.value || "";


    let hasil =
        getPenjualan();


    /*=====================================
        FILTER TANGGAL
    =====================================*/

    if (mulai) {

        hasil =
            hasil.filter(item =>
                String(item.tanggal) >= mulai
            );

    }


    if (akhir) {

        hasil =
            hasil.filter(item =>
                String(item.tanggal) <= akhir
            );

    }


    /*=====================================
        FILTER PEMBAYARAN
    =====================================*/

    if (pembayaran) {

        hasil =
            hasil.filter(item =>
                item.metodePembayaran === pembayaran
            );

    }


    /*=====================================
        TAMPILKAN
    =====================================*/

    tampilkanHasilFilter(hasil);

}


/*=========================================
    TAMPILKAN HASIL FILTER
=========================================*/

function tampilkanHasilFilter(data) {

    if (!penjualanTable) return;

    penjualanTable.innerHTML = "";


    if (data.length === 0) {

        penjualanTable.innerHTML = `

            <tr>

                <td
                    colspan="10"
                    class="text-center py-5 text-muted">

                    <i
                        class="bi bi-search fs-1 d-block mb-3">
                    </i>

                    Tidak ada transaksi
                    sesuai filter.

                </td>

            </tr>

        `;

        loadStatistikPenjualan([]);

        return;

    }


    const dataUrut =
        [...data].sort((a, b) => {

            return new Date(
                b.waktuInput ||
                b.tanggal
            ) -
            new Date(
                a.waktuInput ||
                a.tanggal
            );

        });


    dataUrut.forEach((item, index) => {

        const metode =
            item.metodePembayaran || "-";


        let badge =
            "secondary";

        if (metode === "Tunai")
            badge = "success";

        if (metode === "Transfer")
            badge = "primary";

        if (metode === "Piutang")
            badge = "warning";


        penjualanTable.innerHTML += `

            <tr>

                <td>
                    ${index + 1}
                </td>

                <td>
                    <strong>
                        ${item.invoice || "-"}
                    </strong>
                </td>

                <td>
                    ${formatTanggal(item.tanggal)}
                </td>

                <td>
                    ${item.supplier || "-"}
                </td>

                <td>
                    ${item.pelanggan || "-"}
                </td>

                <td class="text-center">

                    ${formatAngka(item.jumlahRak)}
                    Rak

                </td>

                <td class="text-end">

                    ${rupiah(item.hargaJual)}

                </td>

                <td class="text-end">

                    <strong>
                        ${rupiah(item.total)}
                    </strong>

                </td>

                <td>

                    <span
                        class="badge text-bg-${badge}">

                        ${metode}

                    </span>

                </td>

                <td class="text-center">

                    <button
                        class="btn btn-sm btn-info"
                        onclick="lihatPenjualan('${item.id}')">

                        <i class="bi bi-eye"></i>

                    </button>

                </td>

            </tr>

        `;

    });


    loadStatistikPenjualan(data);

}
/*==================================================
    TELURKITA PREMIUM V3
    js/penjualan.js
    BAGIAN 5
==================================================*/

/*=========================================
    LIHAT DETAIL PENJUALAN
=========================================*/

function lihatPenjualan(id) {

    penjualanData = getPenjualan();

    const data = penjualanData.find(
        item => item.id == id
    );

    if (!data) {

        showAlert(
            "Data transaksi tidak ditemukan."
        );

        return;
    }

    const detail = `

        <div class="text-start">

            <div class="mb-3">

                <small class="text-muted">
                    Invoice
                </small>

                <h5>
                    ${data.invoice || "-"}
                </h5>

            </div>

            <div class="row g-3">

                <div class="col-6">

                    <small class="text-muted">
                        Tanggal
                    </small>

                    <div>
                        ${formatTanggal(data.tanggal)}
                    </div>

                </div>

                <div class="col-6">

                    <small class="text-muted">
                        Supplier
                    </small>

                    <div>
                        ${data.supplier || "-"}
                    </div>

                </div>

                <div class="col-6">

                    <small class="text-muted">
                        Pelanggan
                    </small>

                    <div>
                        ${data.pelanggan || "-"}
                    </div>

                </div>

                <div class="col-6">

                    <small class="text-muted">
                        Pembayaran
                    </small>

                    <div>
                        ${data.metodePembayaran || "-"}
                    </div>

                </div>

                <div class="col-6">

                    <small class="text-muted">
                        Jumlah
                    </small>

                    <div>
                        <strong>
                            ${formatAngka(data.jumlahRak)}
                            Rak
                        </strong>
                    </div>

                </div>

                <div class="col-6">

                    <small class="text-muted">
                        Harga Jual / Rak
                    </small>

                    <div>
                        ${rupiah(data.hargaJual)}
                    </div>

                </div>

                <div class="col-6">

                    <small class="text-muted">
                        Harga Beli / Rak
                    </small>

                    <div>
                        ${rupiah(data.hargaBeli)}
                    </div>

                </div>

                <div class="col-6">

                    <small class="text-muted">
                        Laba
                    </small>

                    <div>
                        <strong>
                            ${rupiah(data.laba)}
                        </strong>
                    </div>

                </div>

            </div>

            <hr>

            <div class="d-flex
                        justify-content-between">

                <strong>
                    Total Penjualan
                </strong>

                <strong>
                    ${rupiah(data.total)}
                </strong>

            </div>

            <hr>

            <div class="row">

                <div class="col-6">

                    <small class="text-muted">
                        Stok Sebelum
                    </small>

                    <div>
                        ${formatAngka(data.stokSebelum || 0)}
                        Rak
                    </div>

                </div>

                <div class="col-6">

                    <small class="text-muted">
                        Stok Sesudah
                    </small>

                    <div>
                        ${formatAngka(data.stokSesudah || 0)}
                        Rak
                    </div>

                </div>

            </div>

            ${
                data.keterangan
                ? `
                    <hr>

                    <small class="text-muted">
                        Keterangan
                    </small>

                    <div>
                        ${data.keterangan}
                    </div>
                  `
                : ""
            }

        </div>
    `;

    tampilkanDetail(
        "Detail Penjualan",
        detail
    );

}


/*=========================================
    MODAL DETAIL
=========================================*/

function tampilkanDetail(
    judul,
    isi
) {

    let modal =
        document.getElementById(
            "modalDetailPenjualan"
        );

    /*
     * Buat modal jika belum tersedia.
     */

    if (!modal) {

        document.body.insertAdjacentHTML(
            "beforeend",
            `

            <div
                class="modal fade"
                id="modalDetailPenjualan"
                tabindex="-1">

                <div
                    class="modal-dialog modal-dialog-centered">

                    <div class="modal-content">

                        <div class="modal-header">

                            <h5
                                class="modal-title"
                                id="judulDetailPenjualan">

                                Detail Penjualan

                            </h5>

                            <button
                                type="button"
                                class="btn-close"
                                data-bs-dismiss="modal">
                            </button>

                        </div>

                        <div
                            class="modal-body"
                            id="isiDetailPenjualan">

                        </div>

                        <div class="modal-footer">

                            <button
                                type="button"
                                class="btn btn-secondary"
                                data-bs-dismiss="modal">

                                Tutup

                            </button>

                        </div>

                    </div>

                </div>

            </div>

            `
        );

        modal =
            document.getElementById(
                "modalDetailPenjualan"
            );

    }

    document.getElementById(
        "judulDetailPenjualan"
    ).textContent = judul;

    document.getElementById(
        "isiDetailPenjualan"
    ).innerHTML = isi;

    const instance =
        bootstrap.Modal.getOrCreateInstance(
            modal
        );

    instance.show();

}


/*=========================================
    EDIT PENJUALAN
=========================================*/

function editPenjualan(id) {

    penjualanData = getPenjualan();

    const data =
        penjualanData.find(
            item => item.id == id
        );

    if (!data) {

        showAlert(
            "Data transaksi tidak ditemukan."
        );

        return;
    }

    /*
     * Isi form
     */

    penjualanId.value =
        data.id;

    tanggalPenjualan.value =
        data.tanggal || "";

    nomorInvoice.value =
        data.invoice || "";

    supplierPenjualan.value =
        data.supplier || "";

    pelangganPenjualan.value =
        data.pelanggan || "";

    jumlahRakJual.value =
        data.jumlahRak || 0;

    hargaJualRak.value =
        data.hargaJual || 0;

    hargaBeliRak.value =
        data.hargaBeli || 0;

    metodePembayaran.value =
        data.metodePembayaran ||
        "Tunai";

    keteranganPenjualan.value =
        data.keterangan || "";

    /*
     * Tampilkan stok supplier.
     */

    updateStokSupplier();

    /*
     * Kembalikan jumlah transaksi
     * setelah updateStokSupplier()
     * mereset input jumlah.
     */

    jumlahRakJual.value =
        data.jumlahRak || 0;

    hargaJualRak.value =
        data.hargaJual || 0;

    hitungTransaksi();

    /*
     * Ubah judul modal.
     */

    const title =
        document.querySelector(
            "#modalPenjualan .modal-title"
        );

    if (title) {

        title.innerHTML =
            "✏️ Edit Transaksi Penjualan";

    }

    if (modalPenjualan) {

        modalPenjualan.show();

    }

}


/*=========================================
    HAPUS PENJUALAN
=========================================*/

function hapusPenjualan(id) {

    penjualanData =
        getPenjualan();

    const data =
        penjualanData.find(
            item => item.id == id
        );

    if (!data) {

        showAlert(
            "Data transaksi tidak ditemukan."
        );

        return;
    }


    /*
     * Konfirmasi
     */

    const yakin =
        typeof konfirmasi === "function"
            ? konfirmasi(
                `Hapus transaksi ${data.invoice || ""}?`
              )
            : confirm(
                `Hapus transaksi ${data.invoice || ""}?`
              );

    if (!yakin) return;


    /*
     * Karena transaksi telah mengurangi
     * stok saat dibuat, ketika transaksi
     * dihapus stok harus dikembalikan.
     */

    stokDataPenjualan =
        getStok();

    const indexStok =
        stokDataPenjualan.findIndex(
            item =>
                item.supplier === data.supplier
        );


    if (indexStok !== -1) {

        const jumlahSaatIni =
            Number(
                stokDataPenjualan[indexStok]
                    .jumlahRak || 0
            );

        const jumlahDikembalikan =
            Number(
                data.jumlahRak || 0
            );

        stokDataPenjualan[indexStok]
            .jumlahRak =
                jumlahSaatIni +
                jumlahDikembalikan;

        saveStok(
            stokDataPenjualan
        );

    }


    /*
     * Hapus transaksi
     */

    penjualanData =
        penjualanData.filter(
            item => item.id != id
        );

    savePenjualan(
        penjualanData
    );


    /*
     * Refresh
     */

    refreshPenjualanPage();

    refreshDashboard();


    showAlert(
        "Transaksi berhasil dihapus dan stok dikembalikan."
    );

}


/*=========================================
    RESET FORM PENJUALAN
=========================================*/

function resetFormPenjualan() {

    if (penjualanId)
        penjualanId.value = "";

    if (tanggalPenjualan) {

        tanggalPenjualan.value =
            new Date()
                .toISOString()
                .split("T")[0];

    }

    if (nomorInvoice) {

        nomorInvoice.value =
            generateInvoice();

    }

    if (supplierPenjualan)
        supplierPenjualan.value = "";

    if (pelangganPenjualan)
        pelangganPenjualan.value = "";

    if (stokTersedia)
        stokTersedia.value = "0";

    if (jumlahRakJual)
        jumlahRakJual.value = "";

    if (hargaJualRak)
        hargaJualRak.value = "";

    if (hargaBeliRak)
        hargaBeliRak.value = "0";

    if (totalPenjualan)
        totalPenjualan.value = "0";

    if (labaPenjualan)
        labaPenjualan.value = "0";

    if (metodePembayaran)
        metodePembayaran.value = "Tunai";

    if (keteranganPenjualan)
        keteranganPenjualan.value = "";

    if (ringkasanRak)
        ringkasanRak.textContent = "0 Rak";

    if (ringkasanHarga)
        ringkasanHarga.textContent = "Rp0";

    if (ringkasanTotal)
        ringkasanTotal.textContent = "Rp0";


    const title =
        document.querySelector(
            "#modalPenjualan .modal-title"
        );

    if (title) {

        title.innerHTML =
            "🛒 Transaksi Penjualan";

    }

}
/*==================================================
    TELURKITA PREMIUM V3
    js/penjualan.js
    BAGIAN 6 — FINAL
==================================================*/


/*=========================================
    EVENT FILTER
=========================================*/

const btnFilterPenjualan =
    document.getElementById(
        "btnFilterPenjualan"
    );

const btnResetFilterPenjualan =
    document.getElementById(
        "btnResetFilterPenjualan"
    );


if (btnFilterPenjualan) {

    btnFilterPenjualan.addEventListener(
        "click",
        function () {

            filterPenjualan();

        }
    );

}


/*=========================================
    RESET FILTER
=========================================*/

if (btnResetFilterPenjualan) {

    btnResetFilterPenjualan.addEventListener(
        "click",
        function () {

            const mulai =
                document.getElementById(
                    "filterTanggalMulai"
                );

            const akhir =
                document.getElementById(
                    "filterTanggalAkhir"
                );

            const pembayaran =
                document.getElementById(
                    "filterPembayaran"
                );


            if (mulai)
                mulai.value = "";

            if (akhir)
                akhir.value = "";

            if (pembayaran)
                pembayaran.value = "";


            loadPenjualan();

            loadStatistikPenjualan();

        }
    );

}


/*=========================================
    METODE PEMBAYARAN
=========================================*/

if (metodePembayaran) {

    metodePembayaran.addEventListener(
        "change",
        function () {

            /*
             * Jika Piutang dipilih,
             * transaksi tetap disimpan sebagai
             * penjualan dengan status Piutang.
             *
             * Modul piutang dapat membaca
             * transaksi tersebut.
             */

            if (this.value === "Piutang") {

                console.log(
                    "Transaksi akan dicatat sebagai Piutang."
                );

            }

        }
    );

}


/*=========================================
    UPDATE TOTAL SAAT HARGA BERUBAH
=========================================*/

if (hargaBeliRak) {

    hargaBeliRak.addEventListener(
        "input",
        hitungTransaksi
    );

}


/*=========================================
    VALIDASI JUMLAH RAK REAL-TIME
=========================================*/

if (jumlahRakJual) {

    jumlahRakJual.addEventListener(
        "input",
        function () {

            const stok =
                Number(
                    stokTersedia.value || 0
                );

            const rak =
                Number(
                    this.value || 0
                );


            if (rak > stok) {

                this.classList.add(
                    "is-invalid"
                );

            } else {

                this.classList.remove(
                    "is-invalid"
                );

            }

            hitungTransaksi();

        }
    );

}


/*=========================================
    REFRESH HALAMAN PENJUALAN
=========================================*/

function refreshPenjualanPage() {

    penjualanData =
        getPenjualan();

    stokDataPenjualan =
        getStok();

    supplierDataPenjualan =
        getSupplier();


    loadSupplierPenjualan();

    loadPelangganPenjualan();

    loadPenjualan();

    loadStatistikPenjualan();

}


/*=========================================
    REFRESH DASHBOARD
=========================================*/

function refreshDashboard() {

    /*
     * Dashboard utama akan membaca
     * localStorage ketika halaman dibuka.
     *
     * Jika fungsi refreshDashboardGlobal
     * tersedia dari script.js,
     * gunakan fungsi tersebut.
     */

    try {

        if (
            typeof refreshDashboardGlobal ===
            "function"
        ) {

            refreshDashboardGlobal();

        }

    } catch (error) {

        console.warn(
            "Dashboard belum dapat direfresh:",
            error
        );

    }

}


/*=========================================
    NOTIFIKASI
=========================================*/

function showAlert(message) {

    /*
     * Gunakan fungsi notifikasi utama
     * apabila tersedia di script.js.
     */

    if (
        typeof showToast ===
        "function"
    ) {

        showToast(
            message,
            "warning"
        );

        return;

    }


    /*
     * Fallback notification
     */

    let alertBox =
        document.getElementById(
            "penjualanAlert"
        );


    if (!alertBox) {

        document.body.insertAdjacentHTML(
            "beforeend",
            `

            <div
                id="penjualanAlert"
                class="position-fixed
                       top-0
                       end-0
                       p-3"
                style="z-index:9999;">

                <div
                    class="alert
                           alert-warning
                           shadow"
                    role="alert">

                    <span
                        id="penjualanAlertText">
                    </span>

                </div>

            </div>

            `
        );

        alertBox =
            document.getElementById(
                "penjualanAlert"
            );

    }


    const text =
        document.getElementById(
            "penjualanAlertText"
        );


    if (text) {

        text.textContent =
            message;

    }


    alertBox.style.display =
        "block";


    setTimeout(
        function () {

            alertBox.style.display =
                "none";

        },
        3000
    );

}


/*=========================================
    KONFIRMASI
=========================================*/

function konfirmasi(message) {

    return window.confirm(
        message
    );

}


/*=========================================
    FORMAT RUPIAH
=========================================*/

function rupiah(angka) {

    const nilai =
        Number(angka || 0);

    return nilai.toLocaleString(
        "id-ID",
        {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }
    );

}


/*=========================================
    GENERATE ID
=========================================*/

function generateID() {

    return (
        Date.now().toString(36) +
        Math.random()
            .toString(36)
            .substring(2, 8)
    );

}


/*=========================================
    STORAGE EVENT
=========================================*/

window.addEventListener(
    "storage",
    function (event) {

        /*
         * Jika stok atau penjualan berubah
         * dari halaman/tab lain, halaman ini
         * ikut diperbarui.
         */

        if (
            event.key === "penjualan" ||
            event.key === "stok" ||
            event.key === "supplier"
        ) {

            refreshPenjualanPage();

        }

    }
);


/*=========================================
    MODAL BARU
=========================================*/

if (modalPenjualanElement) {

    modalPenjualanElement.addEventListener(
        "show.bs.modal",
        function () {

            /*
             * Jika bukan mode edit,
             * siapkan transaksi baru.
             */

            if (
                !penjualanId.value
            ) {

                resetFormPenjualan();

                loadSupplierPenjualan();

                loadPelangganPenjualan();

            }

        }
    );

}


/*=========================================
    MODAL DITUTUP
=========================================*/

if (modalPenjualanElement) {

    modalPenjualanElement.addEventListener(
        "hidden.bs.modal",
        function () {

            resetFormPenjualan();

        }
    );

}


/*=========================================
    INISIALISASI AKHIR
=========================================*/

(function initPenjualanV3() {

    try {

        penjualanData =
            getPenjualan();

    } catch (error) {

        penjualanData = [];

        console.warn(
            "Data penjualan belum tersedia."
        );

    }


    try {

        stokDataPenjualan =
            getStok();

    } catch (error) {

        stokDataPenjualan = [];

        console.warn(
            "Data stok belum tersedia."
        );

    }


    try {

        supplierDataPenjualan =
            getSupplier();

    } catch (error) {

        supplierDataPenjualan = [];

        console.warn(
            "Data supplier belum tersedia."
        );

    }


    loadSupplierPenjualan();

    loadPelangganPenjualan();

    loadPenjualan();

    loadStatistikPenjualan();

    resetFormPenjualan();

})();