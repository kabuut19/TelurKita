/*==================================================
    TELURKITA PREMIUM V3
    js/pengeluaran.js
    BAGIAN 1
==================================================*/

/*=========================================
    DATA UTAMA
=========================================*/

let pengeluaranData = [];


/*=========================================
    ELEMEN UTAMA
=========================================*/

const pengeluaranTable =
    document.getElementById(
        "pengeluaranTable"
    );

const cariPengeluaran =
    document.getElementById(
        "cariPengeluaran"
    );

const filterKategori =
    document.getElementById(
        "filterKategori"
    );


/*=========================================
    ELEMEN FORM
=========================================*/

const pengeluaranId =
    document.getElementById(
        "pengeluaranId"
    );

const tanggalPengeluaran =
    document.getElementById(
        "tanggalPengeluaran"
    );

const nomorPengeluaran =
    document.getElementById(
        "nomorPengeluaran"
    );

const kategoriPengeluaran =
    document.getElementById(
        "kategoriPengeluaran"
    );

const keteranganPengeluaran =
    document.getElementById(
        "keteranganPengeluaran"
    );

const nominalPengeluaran =
    document.getElementById(
        "nominalPengeluaran"
    );

const metodePembayaranPengeluaran =
    document.getElementById(
        "metodePembayaranPengeluaran"
    );

const previewNominalPengeluaran =
    document.getElementById(
        "previewNominalPengeluaran"
    );


/*=========================================
    TOMBOL
=========================================*/

const btnSimpanPengeluaran =
    document.getElementById(
        "btnSimpanPengeluaran"
    );

const btnFilterPengeluaran =
    document.getElementById(
        "btnFilterPengeluaran"
    );

const btnResetFilterPengeluaran =
    document.getElementById(
        "btnResetFilterPengeluaran"
    );


/*=========================================
    RINGKASAN
=========================================*/

const totalPengeluaran =
    document.getElementById(
        "totalPengeluaran"
    );

const pengeluaranBulanIni =
    document.getElementById(
        "pengeluaranBulanIni"
    );

const jumlahPengeluaran =
    document.getElementById(
        "jumlahPengeluaran"
    );

const ringkasanTotalPengeluaran =
    document.getElementById(
        "ringkasanTotalPengeluaran"
    );

const ringkasanJumlahPengeluaran =
    document.getElementById(
        "ringkasanJumlahPengeluaran"
    );

const ringkasanRataPengeluaran =
    document.getElementById(
        "ringkasanRataPengeluaran"
    );


/*=========================================
    MODAL
=========================================*/

const modalPengeluaranElement =
    document.getElementById(
        "modalPengeluaran"
    );

let modalPengeluaran = null;

if (
    modalPengeluaranElement &&
    typeof bootstrap !== "undefined"
) {

    modalPengeluaran =
        bootstrap.Modal.getOrCreateInstance(
            modalPengeluaranElement
        );

}


/*=========================================
    LOAD AWAL
=========================================*/

document.addEventListener(
    "DOMContentLoaded",
    function () {

        loadDataPengeluaran();

        loadPengeluaran();

        loadStatistikPengeluaran();

        loadKategoriFilter();

        resetFormPengeluaran();

    }
);


/*=========================================
    LOAD DATA
=========================================*/

function loadDataPengeluaran() {

    /*
     * Ambil data dari localStorage.
     *
     * Struktur penyimpanan utama:
     *
     * telurKita_pengeluaran
     */

    try {

        const data =
            localStorage.getItem(
                "telurKita_pengeluaran"
            );

        pengeluaranData =
            data
                ? JSON.parse(data)
                : [];

        if (
            !Array.isArray(
                pengeluaranData
            )
        ) {

            pengeluaranData = [];

        }

    } catch (error) {

        console.error(
            "Gagal membaca data pengeluaran:",
            error
        );

        pengeluaranData = [];

    }

}


/*=========================================
    SIMPAN DATA
=========================================*/

function savePengeluaran(
    data = pengeluaranData
) {

    try {

        localStorage.setItem(
            "telurKita_pengeluaran",
            JSON.stringify(data)
        );

        pengeluaranData = data;

        return true;

    } catch (error) {

        console.error(
            "Gagal menyimpan data pengeluaran:",
            error
        );

        showAlertPengeluaran(
            "Data pengeluaran gagal disimpan."
        );

        return false;

    }

}


/*=========================================
    FORMAT RUPIAH
=========================================*/

function rupiahPengeluaran(
    angka
) {

    const nilai =
        Number(
            angka || 0
        );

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
    FORMAT ANGKA
=========================================*/

function angkaPengeluaran(
    angka
) {

    return Number(
        angka || 0
    ).toLocaleString(
        "id-ID"
    );

}


/*=========================================
    GENERATE ID
=========================================*/

function generateIdPengeluaran() {

    return (
        "PG-" +
        Date.now().toString(36) +
        "-" +
        Math.random()
            .toString(36)
            .substring(2, 8)
            .toUpperCase()
    );

}


/*=========================================
    GENERATE NOMOR TRANSAKSI
=========================================*/

function generateNomorPengeluaran() {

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
            pengeluaranData.length + 1
        ).padStart(4, "0");

    return (
        `PG-${tahun}${bulan}${tanggal}-${nomor}`
    );

}


/*=========================================
    SET DEFAULT TANGGAL
=========================================*/

function setTanggalDefaultPengeluaran() {

    if (!tanggalPengeluaran) {
        return;
    }

    if (
        !tanggalPengeluaran.value
    ) {

        tanggalPengeluaran.value =
            new Date()
                .toISOString()
                .split("T")[0];

    }

}


/*=========================================
    PREVIEW NOMINAL
=========================================*/

if (nominalPengeluaran) {

    nominalPengeluaran.addEventListener(
        "input",
        function () {

            const nominal =
                Number(
                    this.value || 0
                );

            if (
                previewNominalPengeluaran
            ) {

                previewNominalPengeluaran
                    .textContent =
                    rupiahPengeluaran(
                        nominal
                    );

            }

        }
    );

}


/*=========================================
    INISIALISASI FORM
=========================================*/

function resetFormPengeluaran() {

    if (pengeluaranId) {

        pengeluaranId.value = "";

    }

    setTanggalDefaultPengeluaran();

    if (nomorPengeluaran) {

        nomorPengeluaran.value =
            generateNomorPengeluaran();

    }

    if (kategoriPengeluaran) {

        kategoriPengeluaran.value = "";

    }

    if (keteranganPengeluaran) {

        keteranganPengeluaran.value = "";

    }

    if (nominalPengeluaran) {

        nominalPengeluaran.value = "";

    }

    if (
        metodePembayaranPengeluaran
    ) {

        metodePembayaranPengeluaran
            .value = "Tunai";

    }

    if (
        previewNominalPengeluaran
    ) {

        previewNominalPengeluaran
            .textContent = "Rp0";

    }


    /*
     * Kembalikan judul modal
     * ke mode transaksi baru.
     */

    const modalTitle =
        document.getElementById(
            "modalPengeluaranLabel"
        );

    if (modalTitle) {

        modalTitle.innerHTML =
            `
            <i class="bi bi-wallet-fill"></i>
            Tambah Pengeluaran
            `;

    }

}


/*=========================================
    EVENT TOMBOL SIMPAN
=========================================*/

if (btnSimpanPengeluaran) {

    btnSimpanPengeluaran.addEventListener(
        "click",
        function () {

            simpanPengeluaran();

        }
    );

}


/*=========================================
    EVENT PENCARIAN
=========================================*/

if (cariPengeluaran) {

    cariPengeluaran.addEventListener(
        "input",
        function () {

            loadPengeluaran(
                this.value.trim()
            );

        }
    );

}


/*=========================================
    EVENT FILTER KATEGORI
=========================================*/

if (filterKategori) {

    filterKategori.addEventListener(
        "change",
        function () {

            loadPengeluaran(
                cariPengeluaran
                    ? cariPengeluaran.value.trim()
                    : ""
            );

        }
    );

}
/*==================================================
    TELURKITA PREMIUM V3
    js/pengeluaran.js
    BAGIAN 2
    SIMPAN & VALIDASI TRANSAKSI
==================================================*/


/*=========================================
    SIMPAN PENGELUARAN
=========================================*/

function simpanPengeluaran() {

    /*-------------------------------------
        PASTIKAN DATA TERBARU
    -------------------------------------*/

    loadDataPengeluaran();


    /*-------------------------------------
        AMBIL NILAI FORM
    -------------------------------------*/

    const id =
        pengeluaranId
            ? pengeluaranId.value.trim()
            : "";

    const tanggal =
        tanggalPengeluaran
            ? tanggalPengeluaran.value
            : "";

    const nomor =
        nomorPengeluaran
            ? nomorPengeluaran.value.trim()
            : "";

    const kategori =
        kategoriPengeluaran
            ? kategoriPengeluaran.value
            : "";

    const keterangan =
        keteranganPengeluaran
            ? keteranganPengeluaran.value.trim()
            : "";

    const nominal =
        nominalPengeluaran
            ? Number(nominalPengeluaran.value || 0)
            : 0;

    const metodePembayaran =
        metodePembayaranPengeluaran
            ? metodePembayaranPengeluaran.value
            : "Tunai";


    /*=====================================
        VALIDASI TANGGAL
    =====================================*/

    if (!tanggal) {

        showAlertPengeluaran(
            "Tanggal pengeluaran wajib diisi."
        );

        if (tanggalPengeluaran) {
            tanggalPengeluaran.focus();
        }

        return false;
    }


    /*=====================================
        VALIDASI KATEGORI
    =====================================*/

    if (!kategori) {

        showAlertPengeluaran(
            "Silakan pilih kategori pengeluaran."
        );

        if (kategoriPengeluaran) {
            kategoriPengeluaran.focus();
        }

        return false;
    }


    /*=====================================
        VALIDASI KETERANGAN
    =====================================*/

    if (!keterangan) {

        showAlertPengeluaran(
            "Keterangan pengeluaran wajib diisi."
        );

        if (keteranganPengeluaran) {
            keteranganPengeluaran.focus();
        }

        return false;
    }


    /*=====================================
        VALIDASI NOMINAL
    =====================================*/

    if (
        !Number.isFinite(nominal) ||
        nominal <= 0
    ) {

        showAlertPengeluaran(
            "Nominal pengeluaran harus lebih dari Rp0."
        );

        if (nominalPengeluaran) {
            nominalPengeluaran.focus();
        }

        return false;
    }


    /*=====================================
        BATAS NOMINAL
    =====================================*/

    if (nominal > 1000000000) {

        showAlertPengeluaran(
            "Nominal terlalu besar. Periksa kembali data."
        );

        if (nominalPengeluaran) {
            nominalPengeluaran.focus();
        }

        return false;
    }


    /*=====================================
        VALIDASI METODE PEMBAYARAN
    =====================================*/

    const metodeValid = [
        "Tunai",
        "Transfer",
        "Kas Usaha"
    ];

    if (
        !metodeValid.includes(
            metodePembayaran
        )
    ) {

        showAlertPengeluaran(
            "Metode pembayaran tidak valid."
        );

        return false;
    }


    /*=====================================
        NOMOR OTOMATIS
    =====================================*/

    const nomorFinal =
        nomor ||
        generateNomorPengeluaran();


    /*=====================================
        CEK NOMOR DUPLIKAT
    =====================================*/

    const nomorDuplikat =
        pengeluaranData.some(
            item =>
                item.nomor === nomorFinal &&
                item.id !== id
        );


    if (nomorDuplikat) {

        showAlertPengeluaran(
            "Nomor transaksi sudah digunakan."
        );

        if (nomorPengeluaran) {
            nomorPengeluaran.focus();
        }

        return false;
    }


    /*=====================================
        MODE EDIT
    =====================================*/

    if (id) {

        const index =
            pengeluaranData.findIndex(
                item =>
                    item.id === id
            );


        if (index === -1) {

            showAlertPengeluaran(
                "Data pengeluaran tidak ditemukan."
            );

            return false;
        }


        /*
         * Pertahankan waktu input lama
         */

        const dataLama =
            pengeluaranData[index];


        pengeluaranData[index] = {

            ...dataLama,

            tanggal:
                tanggal,

            nomor:
                nomorFinal,

            kategori:
                kategori,

            keterangan:
                keterangan,

            nominal:
                nominal,

            metodePembayaran:
                metodePembayaran,

            diperbaruiPada:
                new Date().toISOString()

        };


        const berhasil =
            savePengeluaran(
                pengeluaranData
            );


        if (!berhasil) {

            return false;

        }


        /*---------------------------------
            REFRESH
        ----------------------------------*/

        loadPengeluaran();

        loadStatistikPengeluaran();

        loadKategoriFilter();


        /*---------------------------------
            TUTUP MODAL
        ----------------------------------*/

        if (modalPengeluaran) {

            modalPengeluaran.hide();

        }


        resetFormPengeluaran();


        showAlertPengeluaran(
            "Pengeluaran berhasil diperbarui.",
            "success"
        );


        return true;
    }


    /*=====================================
        TRANSAKSI BARU
    =====================================*/

    const transaksiBaru = {

        id:
            generateIdPengeluaran(),

        nomor:
            nomorFinal,

        tanggal:
            tanggal,

        kategori:
            kategori,

        keterangan:
            keterangan,

        nominal:
            nominal,

        metodePembayaran:
            metodePembayaran,

        waktuInput:
            new Date().toISOString(),

        diperbaruiPada:
            new Date().toISOString()

    };


    /*=====================================
        TAMBAHKAN DATA
    =====================================*/

    pengeluaranData.push(
        transaksiBaru
    );


    /*=====================================
        SIMPAN
    =====================================*/

    const berhasil =
        savePengeluaran(
            pengeluaranData
        );


    if (!berhasil) {

        /*
         * Jika gagal menyimpan,
         * batalkan perubahan array.
         */

        pengeluaranData.pop();

        return false;

    }


    /*=====================================
        REFRESH DATA
    =====================================*/

    loadPengeluaran();

    loadStatistikPengeluaran();

    loadKategoriFilter();


    /*=====================================
        REFRESH DASHBOARD
    =====================================*/

    refreshDashboardPengeluaran();


    /*=====================================
        TUTUP MODAL
    =====================================*/

    if (modalPengeluaran) {

        modalPengeluaran.hide();

    }


    /*=====================================
        RESET FORM
    =====================================*/

    resetFormPengeluaran();


    /*=====================================
        NOTIFIKASI
    =====================================*/

    showAlertPengeluaran(
        "Pengeluaran berhasil disimpan.",
        "success"
    );


    return true;

}


/*=========================================
    LOAD KATEGORI FILTER
=========================================*/

function loadKategoriFilter() {

    if (!filterKategori) {
        return;
    }


    /*
     * Ambil semua kategori yang benar-benar
     * terdapat dalam data.
     */

    const kategoriSet =
        new Set();


    pengeluaranData.forEach(
        item => {

            if (item.kategori) {

                kategoriSet.add(
                    item.kategori
                );

            }

        }
    );


    const kategoriLama =
        filterKategori.value;


    filterKategori.innerHTML = `

        <option value="">
            Semua Kategori
        </option>

    `;


    Array.from(kategoriSet)
        .sort()
        .forEach(
            kategori => {

                const option =
                    document.createElement(
                        "option"
                    );

                option.value =
                    kategori;

                option.textContent =
                    kategori;

                filterKategori.appendChild(
                    option
                );

            }
        );


    /*
     * Kembalikan pilihan filter
     */

    if (
        kategoriSet.has(
            kategoriLama
        )
    ) {

        filterKategori.value =
            kategoriLama;

    }

}


/*=========================================
    NOTIFIKASI PENGELUARAN
=========================================*/

function showAlertPengeluaran(
    message,
    type = "warning"
) {

    /*
     * Gunakan toast utama apabila
     * tersedia di script.js.
     */

    if (
        typeof showToast ===
        "function"
    ) {

        showToast(
            message,
            type
        );

        return;

    }


    /*-------------------------------------
        FALLBACK ALERT
    -------------------------------------*/

    let container =
        document.getElementById(
            "pengeluaranAlertContainer"
        );


    if (!container) {

        container =
            document.createElement(
                "div"
            );

        container.id =
            "pengeluaranAlertContainer";

        container.className =
            "position-fixed top-0 end-0 p-3";

        container.style.zIndex =
            "99999";

        document.body.appendChild(
            container
        );

    }


    const alert =
        document.createElement(
            "div"
        );


    const bootstrapType =
        type === "success"
            ? "success"
            : type === "danger"
                ? "danger"
                : "warning";


    alert.className =
        `alert alert-${bootstrapType} shadow-sm`;


    alert.innerHTML = `

        <i class="bi bi-info-circle-fill me-2"></i>

        ${escapePengeluaranHTML(message)}

    `;


    container.appendChild(
        alert
    );


    setTimeout(
        () => {

            alert.remove();

        },
        3000
    );

}


/*=========================================
    AMANKAN TEXT HTML
=========================================*/

function escapePengeluaranHTML(
    text
) {

    return String(text)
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
/*==================================================
    TELURKITA PREMIUM V3
    js/pengeluaran.js
    BAGIAN 3
    TABEL, PENCARIAN & FILTER
==================================================*/


/*=========================================
    LOAD / TAMPILKAN PENGELUARAN
=========================================*/

function loadPengeluaran(
    keyword = ""
) {

    if (!pengeluaranTable) {
        return;
    }


    /*
     * Pastikan data terbaru
     */

    loadDataPengeluaran();


    const search =
        String(keyword || "")
            .toLowerCase()
            .trim();


    const kategori =
        filterKategori
            ? filterKategori.value
            : "";


    /*
     * Filter data
     */

    let data =
        [...pengeluaranData];


    if (search) {

        data =
            data.filter(
                item => {

                    const nomor =
                        String(
                            item.nomor || ""
                        ).toLowerCase();

                    const kategoriItem =
                        String(
                            item.kategori || ""
                        ).toLowerCase();

                    const keterangan =
                        String(
                            item.keterangan || ""
                        ).toLowerCase();

                    const metode =
                        String(
                            item.metodePembayaran || ""
                        ).toLowerCase();


                    return (
                        nomor.includes(search) ||
                        kategoriItem.includes(search) ||
                        keterangan.includes(search) ||
                        metode.includes(search)
                    );

                }
            );

    }


    if (kategori) {

        data =
            data.filter(
                item =>
                    item.kategori === kategori
            );

    }


    /*
     * Urutkan terbaru → terlama
     */

    data.sort(
        (a, b) => {

            const tanggalA =
                new Date(
                    a.tanggal || 0
                ).getTime();

            const tanggalB =
                new Date(
                    b.tanggal || 0
                ).getTime();


            if (
                tanggalA !==
                tanggalB
            ) {

                return (
                    tanggalB -
                    tanggalA
                );

            }


            return (
                new Date(
                    b.waktuInput || 0
                ).getTime() -
                new Date(
                    a.waktuInput || 0
                ).getTime()
            );

        }
    );


    /*
     * Jika kosong
     */

    if (!data.length) {

        pengeluaranTable.innerHTML = `

            <tr>

                <td
                    colspan="8"
                    class="text-center py-5 text-muted">

                    <i
                        class="bi bi-search fs-1 d-block mb-3">
                    </i>

                    Tidak ada data pengeluaran
                    yang ditemukan.

                </td>

            </tr>

        `;

        updateRingkasanPengeluaran(
            data
        );

        return;

    }


    /*
     * Render tabel
     */

    pengeluaranTable.innerHTML =
        data.map(
            (item, index) =>
                renderBarisPengeluaran(
                    item,
                    index
                )
        ).join("");


    /*
     * Update ringkasan sesuai
     * data yang sedang tampil
     */

    updateRingkasanPengeluaran(
        data
    );

}


/*=========================================
    RENDER BARIS
=========================================*/

function renderBarisPengeluaran(
    item,
    index
) {

    const tanggal =
        formatTanggalPengeluaran(
            item.tanggal
        );


    const nominal =
        rupiahPengeluaran(
            item.nominal
        );


    const kategori =
        escapePengeluaranHTML(
            item.kategori || "-"
        );


    const keterangan =
        escapePengeluaranHTML(
            item.keterangan || "-"
        );


    const nomor =
        escapePengeluaranHTML(
            item.nomor || "-"
        );


    const metode =
        escapePengeluaranHTML(
            item.metodePembayaran || "-"
        );


    /*
     * Badge kategori
     */

    const badgeKategori =
        getBadgeKategoriPengeluaran(
            item.kategori
        );


    /*
     * Badge pembayaran
     */

    const badgePembayaran =
        getBadgePembayaranPengeluaran(
            item.metodePembayaran
        );


    return `

        <tr>

            <td>

                ${index + 1}

            </td>


            <td>

                <span class="text-nowrap">

                    ${tanggal}

                </span>

            </td>


            <td>

                <small class="fw-semibold">

                    ${nomor}

                </small>

            </td>


            <td>

                ${badgeKategori}

            </td>


            <td>

                <div
                    class="text-truncate"
                    style="max-width:280px;"
                    title="${keterangan}">

                    ${keterangan}

                </div>

            </td>


            <td
                class="text-end fw-semibold">

                ${nominal}

            </td>


            <td class="text-center">

                ${badgePembayaran}

            </td>


            <td class="text-center">

                <div
                    class="btn-group"
                    role="group">


                    <button
                        type="button"
                        class="btn btn-sm btn-outline-primary"
                        onclick="editPengeluaran('${item.id}')"
                        title="Edit">

                        <i
                            class="bi bi-pencil">
                        </i>

                    </button>


                    <button
                        type="button"
                        class="btn btn-sm btn-outline-danger"
                        onclick="hapusPengeluaran('${item.id}')"
                        title="Hapus">

                        <i
                            class="bi bi-trash">
                        </i>

                    </button>


                </div>

            </td>

        </tr>

    `;

}


/*=========================================
    FORMAT TANGGAL
=========================================*/

function formatTanggalPengeluaran(
    tanggal
) {

    if (!tanggal) {
        return "-";
    }


    const date =
        new Date(
            tanggal + "T00:00:00"
        );


    if (
        Number.isNaN(
            date.getTime()
        )
    ) {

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
    BADGE KATEGORI
=========================================*/

function getBadgeKategoriPengeluaran(
    kategori
) {

    const value =
        String(
            kategori || "Lainnya"
        );


    let icon =
        "bi-tag-fill";


    switch (value) {

        case "BBM":

            icon =
                "bi-fuel-pump-fill";

            break;


        case "Transportasi":

            icon =
                "bi-truck";

            break;


        case "Listrik":

            icon =
                "bi-lightning-charge-fill";

            break;


        case "Air":

            icon =
                "bi-droplet-fill";

            break;


        case "Telekomunikasi":

            icon =
                "bi-wifi";

            break;


        case "Perawatan":

            icon =
                "bi-tools";

            break;


        case "Peralatan":

            icon =
                "bi-box-seam-fill";

            break;


        case "Administrasi":

            icon =
                "bi-file-earmark-text-fill";

            break;


        case "Operasional":

            icon =
                "bi-building-gear";

            break;

    }


    return `

        <span class="badge rounded-pill text-bg-light">

            <i class="bi ${icon} me-1"></i>

            ${escapePengeluaranHTML(value)}

        </span>

    `;

}


/*=========================================
    BADGE PEMBAYARAN
=========================================*/

function getBadgePembayaranPengeluaran(
    metode
) {

    const value =
        String(
            metode || "-"
        );


    let icon =
        "bi-wallet2";


    if (
        value === "Transfer"
    ) {

        icon =
            "bi-bank";

    }


    if (
        value === "Tunai"
    ) {

        icon =
            "bi-cash-stack";

    }


    if (
        value === "Kas Usaha"
    ) {

        icon =
            "bi-safe2-fill";

    }


    return `

        <span class="badge rounded-pill text-bg-secondary">

            <i class="bi ${icon} me-1"></i>

            ${escapePengeluaranHTML(value)}

        </span>

    `;

}


/*=========================================
    UPDATE RINGKASAN FILTER
=========================================*/

function updateRingkasanPengeluaran(
    data
) {

    const list =
        Array.isArray(data)
            ? data
            : [];


    const total =
        list.reduce(
            (
                sum,
                item
            ) =>
                sum +
                Number(
                    item.nominal || 0
                ),
            0
        );


    const jumlah =
        list.length;


    const rata =
        jumlah > 0
            ? total / jumlah
            : 0;


    if (
        ringkasanTotalPengeluaran
    ) {

        ringkasanTotalPengeluaran
            .textContent =
            rupiahPengeluaran(
                total
            );

    }


    if (
        ringkasanJumlahPengeluaran
    ) {

        ringkasanJumlahPengeluaran
            .textContent =
            angkaPengeluaran(
                jumlah
            );

    }


    if (
        ringkasanRataPengeluaran
    ) {

        ringkasanRataPengeluaran
            .textContent =
            rupiahPengeluaran(
                rata
            );

    }

}


/*=========================================
    FILTER BERDASARKAN TANGGAL
=========================================*/

function getFilteredPengeluaranByDate() {

    const mulaiElement =
        document.getElementById(
            "filterTanggalMulaiPengeluaran"
        );


    const akhirElement =
        document.getElementById(
            "filterTanggalAkhirPengeluaran"
        );


    const mulai =
        mulaiElement
            ? mulaiElement.value
            : "";


    const akhir =
        akhirElement
            ? akhirElement.value
            : "";


    let data =
        [...pengeluaranData];


    if (mulai) {

        data =
            data.filter(
                item =>
                    item.tanggal >= mulai
            );

    }


    if (akhir) {

        data =
            data.filter(
                item =>
                    item.tanggal <= akhir
            );

    }


    return data;

}


/*=========================================
    TAMPILKAN DATA HASIL FILTER TANGGAL
=========================================*/

function tampilkanFilterTanggalPengeluaran() {

    loadDataPengeluaran();


    const mulaiElement =
        document.getElementById(
            "filterTanggalMulaiPengeluaran"
        );


    const akhirElement =
        document.getElementById(
            "filterTanggalAkhirPengeluaran"
        );


    const kategoriElement =
        document.getElementById(
            "filterKategoriPengeluaran"
        );


    const mulai =
        mulaiElement
            ? mulaiElement.value
            : "";


    const akhir =
        akhirElement
            ? akhirElement.value
            : "";


    const kategori =
        kategoriElement
            ? kategoriElement.value
            : "";


    let data =
        [...pengeluaranData];


    if (mulai) {

        data =
            data.filter(
                item =>
                    item.tanggal >= mulai
            );

    }


    if (akhir) {

        data =
            data.filter(
                item =>
                    item.tanggal <= akhir
            );

    }


    if (kategori) {

        data =
            data.filter(
                item =>
                    item.kategori === kategori
            );

    }


    renderFilteredPengeluaran(
        data
    );

}


/*=========================================
    RENDER HASIL FILTER TANGGAL
=========================================*/

function renderFilteredPengeluaran(
    data
) {

    if (!pengeluaranTable) {
        return;
    }


    const list =
        Array.isArray(data)
            ? data
            : [];


    list.sort(
        (a, b) =>
            String(
                b.tanggal || ""
            ).localeCompare(
                String(
                    a.tanggal || ""
                )
            )
    );


    if (!list.length) {

        pengeluaranTable.innerHTML = `

            <tr>

                <td
                    colspan="8"
                    class="text-center py-5 text-muted">

                    <i
                        class="bi bi-calendar-x fs-1 d-block mb-3">
                    </i>

                    Tidak ada pengeluaran
                    pada periode tersebut.

                </td>

            </tr>

        `;

        updateRingkasanPengeluaran(
            []
        );

        return;

    }


    pengeluaranTable.innerHTML =
        list.map(
            (item, index) =>
                renderBarisPengeluaran(
                    item,
                    index
                )
        ).join("");


    updateRingkasanPengeluaran(
        list
    );

}
/*==================================================
    TELURKITA PREMIUM V3
    js/pengeluaran.js
    BAGIAN 4
    STATISTIK, EDIT & HAPUS
==================================================*/


/*=========================================
    LOAD STATISTIK PENGELUARAN
=========================================*/

function loadStatistikPengeluaran() {

    loadDataPengeluaran();

    const total =
        pengeluaranData.reduce(
            (sum, item) =>
                sum +
                Number(
                    item.nominal || 0
                ),
            0
        );


    const jumlah =
        pengeluaranData.length;


    /*
     * Total seluruh pengeluaran
     */

    if (totalPengeluaran) {

        totalPengeluaran.textContent =
            rupiahPengeluaran(
                total
            );

    }


    /*
     * Jumlah seluruh transaksi
     */

    if (jumlahPengeluaran) {

        jumlahPengeluaran.textContent =
            angkaPengeluaran(
                jumlah
            );

    }


    /*
     * Total bulan berjalan
     */

    const sekarang =
        new Date();


    const tahunSekarang =
        sekarang.getFullYear();


    const bulanSekarang =
        sekarang.getMonth();


    const totalBulanIni =
        pengeluaranData.reduce(
            (
                sum,
                item
            ) => {

                if (!item.tanggal) {
                    return sum;
                }


                const tanggal =
                    new Date(
                        item.tanggal +
                        "T00:00:00"
                    );


                if (
                    tanggal.getFullYear() ===
                    tahunSekarang &&
                    tanggal.getMonth() ===
                    bulanSekarang
                ) {

                    return (
                        sum +
                        Number(
                            item.nominal || 0
                        )
                    );

                }


                return sum;

            },
            0
        );


    if (pengeluaranBulanIni) {

        pengeluaranBulanIni.textContent =
            rupiahPengeluaran(
                totalBulanIni
            );

    }


    /*
     * Ringkasan awal
     */

    updateRingkasanPengeluaran(
        pengeluaranData
    );

}


/*=========================================
    EDIT PENGELUARAN
=========================================*/

function editPengeluaran(id) {

    loadDataPengeluaran();


    const data =
        pengeluaranData.find(
            item =>
                item.id === id
        );


    if (!data) {

        showAlertPengeluaran(
            "Data pengeluaran tidak ditemukan.",
            "danger"
        );

        return;

    }


    /*
     * Isi form
     */

    if (pengeluaranId) {

        pengeluaranId.value =
            data.id || "";

    }


    if (tanggalPengeluaran) {

        tanggalPengeluaran.value =
            data.tanggal || "";

    }


    if (nomorPengeluaran) {

        nomorPengeluaran.value =
            data.nomor || "";

    }


    if (kategoriPengeluaran) {

        kategoriPengeluaran.value =
            data.kategori || "";

    }


    if (keteranganPengeluaran) {

        keteranganPengeluaran.value =
            data.keterangan || "";

    }


    if (nominalPengeluaran) {

        nominalPengeluaran.value =
            Number(
                data.nominal || 0
            );

    }


    if (
        metodePembayaranPengeluaran
    ) {

        metodePembayaranPengeluaran.value =
            data.metodePembayaran ||
            "Tunai";

    }


    /*
     * Update preview nominal
     */

    if (
        previewNominalPengeluaran
    ) {

        previewNominalPengeluaran
            .textContent =
            rupiahPengeluaran(
                data.nominal
            );

    }


    /*
     * Ubah judul modal
     */

    const modalTitle =
        document.getElementById(
            "modalPengeluaranLabel"
        );


    if (modalTitle) {

        modalTitle.innerHTML = `

            <i class="bi bi-pencil-square"></i>

            Edit Pengeluaran

        `;

    }


    /*
     * Tampilkan modal
     */

    if (modalPengeluaran) {

        modalPengeluaran.show();

    } else {

        const modalElement =
            document.getElementById(
                "modalPengeluaran"
            );


        if (
            modalElement &&
            typeof bootstrap !==
            "undefined"
        ) {

            modalPengeluaran =
                bootstrap.Modal
                    .getOrCreateInstance(
                        modalElement
                    );

            modalPengeluaran.show();

        }

    }

}


/*=========================================
    HAPUS PENGELUARAN
=========================================*/

function hapusPengeluaran(id) {

    loadDataPengeluaran();


    const data =
        pengeluaranData.find(
            item =>
                item.id === id
        );


    if (!data) {

        showAlertPengeluaran(
            "Data pengeluaran tidak ditemukan.",
            "danger"
        );

        return;

    }


    /*
     * Konfirmasi sebelum menghapus
     */

    const konfirmasi =
        confirm(

            "Hapus transaksi pengeluaran ini?\n\n" +

            `Nomor: ${
                data.nomor || "-"
            }\n` +

            `Kategori: ${
                data.kategori || "-"
            }\n` +

            `Nominal: ${
                rupiahPengeluaran(
                    data.nominal
                )
            }\n\n` +

            "Data yang dihapus tidak dapat " +
            "dikembalikan."

        );


    if (!konfirmasi) {

        return;

    }


    /*
     * Cari index
     */

    const index =
        pengeluaranData.findIndex(
            item =>
                item.id === id
        );


    if (index === -1) {

        showAlertPengeluaran(
            "Data gagal ditemukan.",
            "danger"
        );

        return;

    }


    /*
     * Hapus data
     */

    pengeluaranData.splice(
        index,
        1
    );


    /*
     * Simpan kembali
     */

    const berhasil =
        savePengeluaran(
            pengeluaranData
        );


    if (!berhasil) {

        return;

    }


    /*
     * Refresh tampilan
     */

    loadPengeluaran();

    loadStatistikPengeluaran();

    loadKategoriFilter();

    refreshDashboardPengeluaran();


    showAlertPengeluaran(
        "Pengeluaran berhasil dihapus.",
        "success"
    );

}


/*=========================================
    FILTER BUTTON
=========================================*/

if (btnFilterPengeluaran) {

    btnFilterPengeluaran.addEventListener(
        "click",
        function () {

            tampilkanFilterTanggalPengeluaran();

        }
    );

}


/*=========================================
    RESET FILTER
=========================================*/

if (
    btnResetFilterPengeluaran
) {

    btnResetFilterPengeluaran
        .addEventListener(
            "click",
            function () {

                const mulai =
                    document.getElementById(
                        "filterTanggalMulaiPengeluaran"
                    );


                const akhir =
                    document.getElementById(
                        "filterTanggalAkhirPengeluaran"
                    );


                const kategori =
                    document.getElementById(
                        "filterKategoriPengeluaran"
                    );


                if (mulai) {

                    mulai.value = "";

                }


                if (akhir) {

                    akhir.value = "";

                }


                if (kategori) {

                    kategori.value = "";

                }


                if (cariPengeluaran) {

                    cariPengeluaran.value =
                        "";

                }


                loadPengeluaran();

                loadStatistikPengeluaran();

            }
        );

}


/*=========================================
    MODAL EVENT
=========================================*/

if (
    modalPengeluaranElement
) {

    modalPengeluaranElement
        .addEventListener(
            "show.bs.modal",
            function () {

                /*
                 * Jika bukan mode edit,
                 * gunakan form transaksi baru.
                 */

                if (
                    !pengeluaranId ||
                    !pengeluaranId.value
                ) {

                    resetFormPengeluaran();

                }

            }
        );


    modalPengeluaranElement
        .addEventListener(
            "hidden.bs.modal",
            function () {

                /*
                 * Setelah modal ditutup,
                 * bersihkan form.
                 */

                resetFormPengeluaran();

            }
        );

}


/*=========================================
    REFRESH DASHBOARD
=========================================*/

function refreshDashboardPengeluaran() {

    /*
     * Fungsi ini sengaja dibuat aman.
     *
     * Dashboard Premium V3 dapat mengambil
     * data pengeluaran dari localStorage
     * yang sama tanpa membuat duplikasi data.
     */

    const data =
        localStorage.getItem(
            "telurKita_pengeluaran"
        );


    if (!data) {
        return;
    }


    /*
     * Kirim event internal agar dashboard
     * atau modul lain dapat melakukan refresh
     * jika memang memiliki listener.
     */

    try {

        window.dispatchEvent(
            new CustomEvent(
                "telurKitaPengeluaranUpdated",
                {
                    detail: {
                        data:
                            JSON.parse(
                                data
                            )
                    }
                }
            )
        );

    } catch (error) {

        console.warn(
            "Refresh dashboard pengeluaran:",
            error
        );

    }

}


/*=========================================
    SINKRONISASI ANTAR TAB
=========================================*/

window.addEventListener(
    "storage",
    function (event) {

        if (
            event.key !==
            "telurKita_pengeluaran"
        ) {

            return;

        }


        loadDataPengeluaran();

        loadPengeluaran();

        loadStatistikPengeluaran();

        loadKategoriFilter();

    }
);


/*=========================================
    EVENT UPDATE PENGELUARAN
=========================================*/

window.addEventListener(
    "telurKitaPengeluaranUpdated",
    function () {

        loadDataPengeluaran();

        loadPengeluaran();

        loadStatistikPengeluaran();

    }
);
/*==================================================
    TELURKITA PREMIUM V3
    js/pengeluaran.js
    BAGIAN 5 — FINAL
    INTEGRASI DASHBOARD & LAPORAN
==================================================*/


/*=========================================
    AMBIL SEMUA DATA PENGELUARAN
=========================================*/

function getDataPengeluaran() {

    try {

        const data =
            localStorage.getItem(
                "telurKita_pengeluaran"
            );

        if (!data) {
            return [];
        }

        const parsed =
            JSON.parse(data);

        return Array.isArray(parsed)
            ? parsed
            : [];

    } catch (error) {

        console.error(
            "Gagal mengambil data pengeluaran:",
            error
        );

        return [];

    }

}


/*=========================================
    TOTAL SELURUH PENGELUARAN
=========================================*/

function getTotalPengeluaran() {

    const data =
        getDataPengeluaran();


    return data.reduce(
        (total, item) => {

            return (
                total +
                Number(
                    item.nominal || 0
                )
            );

        },
        0
    );

}


/*=========================================
    TOTAL PENGELUARAN BERDASARKAN PERIODE
=========================================*/

function getTotalPengeluaranPeriode(
    tanggalMulai = "",
    tanggalAkhir = ""
) {

    const data =
        getDataPengeluaran();


    return data.reduce(
        (
            total,
            item
        ) => {

            const tanggal =
                item.tanggal || "";


            if (
                tanggalMulai &&
                tanggal < tanggalMulai
            ) {

                return total;

            }


            if (
                tanggalAkhir &&
                tanggal > tanggalAkhir
            ) {

                return total;

            }


            return (
                total +
                Number(
                    item.nominal || 0
                )
            );

        },
        0
    );

}


/*=========================================
    TOTAL PENGELUARAN BULAN INI
=========================================*/

function getTotalPengeluaranBulanIni() {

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


    const awalBulan =
        `${tahun}-${bulan}-01`;


    /*
     * Hari terakhir bulan berjalan
     */

    const hariTerakhir =
        new Date(
            tahun,
            sekarang.getMonth() + 1,
            0
        ).getDate();


    const akhirBulan =
        `${tahun}-${bulan}-${String(
            hariTerakhir
        ).padStart(
            2,
            "0"
        )}`;


    return getTotalPengeluaranPeriode(
        awalBulan,
        akhirBulan
    );

}


/*=========================================
    TOTAL PENGELUARAN BERDASARKAN KATEGORI
=========================================*/

function getPengeluaranPerKategori() {

    const data =
        getDataPengeluaran();


    const hasil = {};


    data.forEach(
        item => {

            const kategori =
                item.kategori ||
                "Lainnya";


            const nominal =
                Number(
                    item.nominal || 0
                );


            if (
                !hasil[kategori]
            ) {

                hasil[kategori] =
                    0;

            }


            hasil[kategori] +=
                nominal;

        }
    );


    return hasil;

}


/*=========================================
    JUMLAH TRANSAKSI PENGELUARAN
=========================================*/

function getJumlahPengeluaran() {

    return getDataPengeluaran().length;

}


/*=========================================
    DATA PENGELUARAN UNTUK LAPORAN
=========================================*/

function getPengeluaranUntukLaporan(
    tanggalMulai = "",
    tanggalAkhir = ""
) {

    const data =
        getDataPengeluaran();


    return data
        .filter(
            item => {

                const tanggal =
                    item.tanggal || "";


                if (
                    tanggalMulai &&
                    tanggal < tanggalMulai
                ) {

                    return false;

                }


                if (
                    tanggalAkhir &&
                    tanggal > tanggalAkhir
                ) {

                    return false;

                }


                return true;

            }
        )
        .sort(
            (
                a,
                b
            ) =>
                String(
                    b.tanggal || ""
                ).localeCompare(
                    String(
                        a.tanggal || ""
                    )
                )
        );

}


/*=========================================
    RINGKASAN KEUANGAN PENGELUARAN
=========================================*/

function getRingkasanPengeluaran() {

    const data =
        getDataPengeluaran();


    const total =
        data.reduce(
            (
                sum,
                item
            ) =>
                sum +
                Number(
                    item.nominal || 0
                ),
            0
        );


    const jumlah =
        data.length;


    const rataRata =
        jumlah > 0
            ? total / jumlah
            : 0;


    return {

        total:
            total,

        jumlah:
            jumlah,

        rataRata:
            rataRata,

        bulanIni:
            getTotalPengeluaranBulanIni(),

        perKategori:
            getPengeluaranPerKategori()

    };

}


/*=========================================
    EVENT GLOBAL DATA BERUBAH
=========================================*/

function emitPengeluaranUpdated() {

    window.dispatchEvent(
        new CustomEvent(
            "telurKitaPengeluaranUpdated",
            {
                detail: {

                    total:
                        getTotalPengeluaran(),

                    bulanIni:
                        getTotalPengeluaranBulanIni(),

                    jumlah:
                        getJumlahPengeluaran(),

                    perKategori:
                        getPengeluaranPerKategori()

                }
            }
        )
    );

}


/*=========================================
    FORMAT DATA UNTUK DASHBOARD
=========================================*/

function getDashboardPengeluaran() {

    const ringkasan =
        getRingkasanPengeluaran();


    return {

        totalPengeluaran:
            ringkasan.total,

        pengeluaranBulanIni:
            ringkasan.bulanIni,

        jumlahPengeluaran:
            ringkasan.jumlah

    };

}


/*=========================================
    UPDATE DASHBOARD JIKA ELEMEN TERSEDIA
=========================================*/

function updateDashboardPengeluaran() {

    const data =
        getDashboardPengeluaran();


    const totalElement =
        document.getElementById(
            "dashboardTotalPengeluaran"
        );


    const bulanElement =
        document.getElementById(
            "dashboardPengeluaranBulanIni"
        );


    const jumlahElement =
        document.getElementById(
            "dashboardJumlahPengeluaran"
        );


    if (totalElement) {

        totalElement.textContent =
            rupiahPengeluaran(
                data.totalPengeluaran
            );

    }


    if (bulanElement) {

        bulanElement.textContent =
            rupiahPengeluaran(
                data.pengeluaranBulanIni
            );

    }


    if (jumlahElement) {

        jumlahElement.textContent =
            angkaPengeluaran(
                data.jumlahPengeluaran
            );

    }

}


/*=========================================
    LISTENER UPDATE
=========================================*/

window.addEventListener(
    "telurKitaPengeluaranUpdated",
    function () {

        updateDashboardPengeluaran();

    }
);


/*=========================================
    UPDATE SETELAH SIMPAN / HAPUS / EDIT
=========================================*/

const originalSavePengeluaran =
    savePengeluaran;


/*
 * Tidak mengganti fungsi utama.
 * Kita hanya menyediakan event setelah
 * perubahan data berhasil dilakukan.
 */

function notifyPengeluaranChanged() {

    emitPengeluaranUpdated();

    updateDashboardPengeluaran();

}


/*=========================================
    AUTO UPDATE DASHBOARD SAAT HALAMAN SIAP
=========================================*/

document.addEventListener(
    "DOMContentLoaded",
    function () {

        updateDashboardPengeluaran();

    }
);


/*=========================================
    API INTERNAL TELURKITA
=========================================*/

/*
 * Fungsi-fungsi ini sengaja diletakkan
 * pada window agar modul:
 *
 * Dashboard
 * Laporan
 * Statistik
 *
 * dapat membaca data pengeluaran
 * tanpa membuat database baru.
 */

window.TelurKitaPengeluaran = {

    getAll:
        getDataPengeluaran,

    getTotal:
        getTotalPengeluaran,

    getTotalPeriode:
        getTotalPengeluaranPeriode,

    getBulanIni:
        getTotalPengeluaranBulanIni,

    getJumlah:
        getJumlahPengeluaran,

    getPerKategori:
        getPengeluaranPerKategori,

    getUntukLaporan:
        getPengeluaranUntukLaporan,

    getRingkasan:
        getRingkasanPengeluaran

};


/*=========================================
    FINAL CHECK
=========================================*/

console.log(
    "TelurKita Premium V3: Modul Pengeluaran aktif."
);