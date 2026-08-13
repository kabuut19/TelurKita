/* =========================================================
   TELURKITA PREMIUM V3
   js/pelanggan.js
   BAGIAN 1
   CORE, STORAGE, STATE & UTILITY
========================================================= */


/* =========================================================
   STORAGE KEY
========================================================= */

const STORAGE_KEY_PELANGGAN =
    (
        typeof KEY_PELANGGAN !== "undefined"
            ? KEY_PELANGGAN
            : "telurkita_pelanggan"
    );


/* =========================================================
   DEFAULT DATA
========================================================= */

const DEFAULT_DATA_PELANGGAN = [];


/* =========================================================
   STATE
========================================================= */

let dataPelanggan = [];

let pelangganTerpilih = null;

let halamanPelanggan = 1;

const ITEM_PER_HALAMAN_PELANGGAN = 10;

let filterPelanggan = "SEMUA";

let keywordPelanggan = "";


/* =========================================================
   CLONE DATA
========================================================= */

function cloneDataPelanggan(data) {

    return JSON.parse(
        JSON.stringify(data)
    );

}


/* =========================================================
   GENERATE ID
========================================================= */

function generateIdPelanggan() {

    return (
        "PLG-" +
        Date.now().toString(36) +
        "-" +
        Math.random()
            .toString(36)
            .substring(2, 8)
            .toUpperCase()
    );

}


/* =========================================================
   TANGGAL SEKARANG
========================================================= */

function tanggalSekarangPelanggan() {

    const now = new Date();

    const tahun =
        now.getFullYear();

    const bulan =
        String(
            now.getMonth() + 1
        ).padStart(2, "0");

    const tanggal =
        String(
            now.getDate()
        ).padStart(2, "0");


    return `${tahun}-${bulan}-${tanggal}`;

}


/* =========================================================
   TIMESTAMP
========================================================= */

function timestampPelanggan() {

    return new Date().toISOString();

}


/* =========================================================
   LOAD STORAGE
========================================================= */

function loadDataPelanggan() {

    try {

        const raw =
            localStorage.getItem(
                STORAGE_KEY_PELANGGAN
            );


        if (!raw) {

            dataPelanggan =
                cloneDataPelanggan(
                    DEFAULT_DATA_PELANGGAN
                );

            return dataPelanggan;

        }


        const parsed =
            JSON.parse(raw);


        if (
            !Array.isArray(parsed)
        ) {

            dataPelanggan =
                cloneDataPelanggan(
                    DEFAULT_DATA_PELANGGAN
                );

            return dataPelanggan;

        }


        dataPelanggan =
            parsed.map(
                normalisasiDataPelanggan
            );


    } catch (error) {

        console.error(
            "Gagal membaca data pelanggan:",
            error
        );


        dataPelanggan =
            cloneDataPelanggan(
                DEFAULT_DATA_PELANGGAN
            );

    }


    return dataPelanggan;

}


/* =========================================================
   SAVE STORAGE
========================================================= */

function saveDataPelanggan() {

    try {

        localStorage.setItem(
            STORAGE_KEY_PELANGGAN,
            JSON.stringify(
                dataPelanggan
            )
        );


        return true;

    } catch (error) {

        console.error(
            "Gagal menyimpan data pelanggan:",
            error
        );


        tampilkanAlertPelanggan(
            "Data pelanggan gagal disimpan.",
            "danger"
        );


        return false;

    }

}


/* =========================================================
   NORMALISASI DATA
========================================================= */

function normalisasiDataPelanggan(
    pelanggan
) {

    if (
        !pelanggan ||
        typeof pelanggan !== "object"
    ) {

        pelanggan = {};

    }


    return {

        id:
            pelanggan.id ||
            generateIdPelanggan(),


        nama:
            String(
                pelanggan.nama || ""
            ).trim(),


        nomorHP:
            String(
                pelanggan.nomorHP || ""
            ).trim(),


        email:
            String(
                pelanggan.email || ""
            ).trim(),


        alamat:
            String(
                pelanggan.alamat || ""
            ).trim(),


        catatan:
            String(
                pelanggan.catatan || ""
            ).trim(),


        status:
            pelanggan.status ===
            "NONAKTIF"
                ? "NONAKTIF"
                : "AKTIF",


        totalTransaksi:
            angkaPelanggan(
                pelanggan.totalTransaksi
            ),


        totalBelanja:
            angkaPelanggan(
                pelanggan.totalBelanja
            ),


        totalPiutang:
            angkaPelanggan(
                pelanggan.totalPiutang
            ),


        tanggalDibuat:
            pelanggan.tanggalDibuat ||
            tanggalSekarangPelanggan(),


        tanggalDiubah:
            pelanggan.tanggalDiubah ||
            tanggalSekarangPelanggan(),


        createdAt:
            pelanggan.createdAt ||
            timestampPelanggan(),


        updatedAt:
            pelanggan.updatedAt ||
            timestampPelanggan()

    };

}


/* =========================================================
   ANGKA AMAN
========================================================= */

function angkaPelanggan(value) {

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

function formatRupiahPelanggan(
    value
) {

    const number =
        angkaPelanggan(value);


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
   FORMAT TANGGAL
========================================================= */

function formatTanggalPelanggan(
    value
) {

    if (!value) {

        return "-";

    }


    const date =
        new Date(value);


    if (
        Number.isNaN(
            date.getTime()
        )
    ) {

        return "-";

    }


    return new Intl.DateTimeFormat(
        "id-ID",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    ).format(date);

}


/* =========================================================
   GET ELEMENT
========================================================= */

function getElementPelanggan(
    id
) {

    return document.getElementById(id);

}


/* =========================================================
   ESCAPE HTML
========================================================= */

function escapeHtmlPelanggan(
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


/* =========================================================
   INISIALISASI DATA
========================================================= */

function initDataPelanggan() {

    /*
     * Migrasi satu kali dari storage Premium V3 lama
     * ke storage pelanggan utama TelurKita.
     */
    const legacyKey =
        "telurkita_premium_v3_pelanggan";

    const currentRaw =
        localStorage.getItem(
            STORAGE_KEY_PELANGGAN
        );

    const legacyRaw =
        localStorage.getItem(
            legacyKey
        );

    if (
        !currentRaw &&
        legacyRaw &&
        STORAGE_KEY_PELANGGAN !== legacyKey
    ) {
        localStorage.setItem(
            STORAGE_KEY_PELANGGAN,
            legacyRaw
        );
    }

    loadDataPelanggan();

    dataPelanggan =
        dataPelanggan.map(
            normalisasiDataPelanggan
        );

    saveDataPelanggan();

}


/* =========================================================
   CARI PELANGGAN BERDASARKAN ID
========================================================= */

function cariPelangganById(
    id
) {

    if (!id) {

        return null;

    }


    return (
        dataPelanggan.find(
            pelanggan =>
                pelanggan.id === id
        ) || null
    );

}


/* =========================================================
   JUMLAH TOTAL PELANGGAN
========================================================= */

function getTotalPelanggan() {

    return dataPelanggan.length;

}


/* =========================================================
   JUMLAH PELANGGAN AKTIF
========================================================= */

function getTotalPelangganAktif() {

    return dataPelanggan.filter(
        pelanggan =>
            pelanggan.status === "AKTIF"
    ).length;

}


/* =========================================================
   JUMLAH PELANGGAN DENGAN PIUTANG
========================================================= */

function getTotalPelangganPiutang() {

    return dataPelanggan.filter(
        pelanggan =>
            angkaPelanggan(
                pelanggan.totalPiutang
            ) > 0
    ).length;

}


/* =========================================================
   TOTAL SELURUH PIUTANG
========================================================= */

function getTotalPiutangPelanggan() {

    return dataPelanggan.reduce(
        (
            total,
            pelanggan
        ) => {

            return (
                total +
                angkaPelanggan(
                    pelanggan.totalPiutang
                )
            );

        },
        0
    );

}


/* =========================================================
   TOTAL SELURUH BELANJA
========================================================= */

function getTotalBelanjaPelanggan() {

    return dataPelanggan.reduce(
        (
            total,
            pelanggan
        ) => {

            return (
                total +
                angkaPelanggan(
                    pelanggan.totalBelanja
                )
            );

        },
        0
    );

}


/* =========================================================
   ALERT
========================================================= */

function tampilkanAlertPelanggan(
    message,
    type = "success"
) {

    const container =
        getElementPelanggan(
            "alertPelanggan"
        );


    if (!container) {

        return;

    }


    const icon =
        type === "success"
            ? "bi-check-circle-fill"
            : type === "warning"
                ? "bi-exclamation-triangle-fill"
                : "bi-x-circle-fill";


    container.innerHTML = `

        <div
            class="alert
                   alert-${escapeHtmlPelanggan(type)}
                   alert-dismissible
                   fade
                   show"
            role="alert">

            <i
                class="bi ${icon}
                       me-2">
            </i>

            ${escapeHtmlPelanggan(message)}

            <button
                type="button"
                class="btn-close"
                data-bs-dismiss="alert"
                aria-label="Tutup">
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
   AVATAR INITIAL
========================================================= */

function initialPelanggan(
    nama
) {

    const text =
        String(
            nama || "?"
        ).trim();


    if (!text) {

        return "?";

    }


    const words =
        text
            .split(/\s+/)
            .filter(Boolean);


    if (
        words.length === 1
    ) {

        return words[0]
            .substring(0, 2)
            .toUpperCase();

    }


    return (
        words[0][0] +
        words[1][0]
    ).toUpperCase();

}


/* =========================================================
   NOMOR TELEPON NORMALISASI
========================================================= */

function normalisasiNomorHPPelanggan(
    nomor
) {

    return String(
        nomor || ""
    )
        .replace(
            /[^\d+]/g,
            ""
        )
        .trim();

}


/* =========================================================
   RESET STATE
========================================================= */

function resetStatePelanggan() {

    pelangganTerpilih = null;

    halamanPelanggan = 1;

    filterPelanggan = "SEMUA";

    keywordPelanggan = "";

}
/* =========================================================
   TELURKITA PREMIUM V3
   js/pelanggan.js
   BAGIAN 2
   FILTER, SEARCH, STATISTIK & RENDER TABLE
========================================================= */


/* =========================================================
   FILTER DATA PELANGGAN
========================================================= */

function getFilteredPelanggan() {

    let hasil =
        [...dataPelanggan];


    /* =====================================================
       FILTER STATUS
    ====================================================== */

    if (
        filterPelanggan !== "SEMUA"
    ) {

        hasil =
            hasil.filter(
                pelanggan =>
                    pelanggan.status ===
                    filterPelanggan
            );

    }


    /* =====================================================
       SEARCH
    ====================================================== */

    const keyword =
        keywordPelanggan
            .trim()
            .toLowerCase();


    if (keyword) {

        hasil =
            hasil.filter(
                pelanggan => {

                    const nama =
                        String(
                            pelanggan.nama || ""
                        ).toLowerCase();


                    const nomor =
                        String(
                            pelanggan.nomorHP || ""
                        ).toLowerCase();


                    const email =
                        String(
                            pelanggan.email || ""
                        ).toLowerCase();


                    const alamat =
                        String(
                            pelanggan.alamat || ""
                        ).toLowerCase();


                    return (
                        nama.includes(keyword) ||
                        nomor.includes(keyword) ||
                        email.includes(keyword) ||
                        alamat.includes(keyword)
                    );

                }
            );

    }


    /*
     * Pelanggan terbaru
     * ditampilkan terlebih dahulu.
     */

    hasil.sort(
        (
            a,
            b
        ) => {

            const tanggalA =
                new Date(
                    a.updatedAt ||
                    a.createdAt ||
                    0
                ).getTime();


            const tanggalB =
                new Date(
                    b.updatedAt ||
                    b.createdAt ||
                    0
                ).getTime();


            return tanggalB - tanggalA;

        }
    );


    return hasil;

}


/* =========================================================
   UPDATE STATISTIK
========================================================= */

function updateStatistikPelanggan() {

    const total =
        getTotalPelanggan();


    const aktif =
        getTotalPelangganAktif();


    const denganPiutang =
        getTotalPelangganPiutang();


    const totalPiutang =
        getTotalPiutangPelanggan();


    setTextPelanggan(
        "statTotalPelanggan",
        total
    );


    setTextPelanggan(
        "statPelangganAktif",
        aktif
    );


    setTextPelanggan(
        "statPelangganPiutang",
        denganPiutang
    );


    setTextPelanggan(
        "statTotalPiutangPelanggan",
        formatRupiahPelanggan(
            totalPiutang
        )
    );

}


/* =========================================================
   SET TEXT ELEMENT
========================================================= */

function setTextPelanggan(
    id,
    value
) {

    const element =
        getElementPelanggan(id);


    if (!element) {

        return;

    }


    element.textContent =
        value ?? "";

}


/* =========================================================
   STATUS BADGE
========================================================= */

function badgeStatusPelanggan(
    status
) {

    if (
        status === "NONAKTIF"
    ) {

        return `
            <span
                class="badge
                       badge-status
                       bg-secondary-subtle
                       text-secondary">

                <i
                    class="bi bi-person-dash-fill
                           me-1">
                </i>

                Nonaktif

            </span>
        `;

    }


    return `
        <span
            class="badge
                   badge-status
                   bg-success-subtle
                   text-success">

            <i
                class="bi bi-person-check-fill
                       me-1">
            </i>

            Aktif

        </span>
    `;

}


/* =========================================================
   RENDER SATU BARIS
========================================================= */

function renderRowPelanggan(
    pelanggan
) {

    const nama =
        escapeHtmlPelanggan(
            pelanggan.nama ||
            "Tanpa Nama"
        );


    const nomor =
        escapeHtmlPelanggan(
            pelanggan.nomorHP ||
            "-"
        );


    const totalTransaksi =
        angkaPelanggan(
            pelanggan.totalTransaksi
        );


    const totalBelanja =
        angkaPelanggan(
            pelanggan.totalBelanja
        );


    const totalPiutang =
        angkaPelanggan(
            pelanggan.totalPiutang
        );


    const avatar =
        escapeHtmlPelanggan(
            initialPelanggan(
                pelanggan.nama
            )
        );


    const id =
        escapeHtmlPelanggan(
            pelanggan.id
        );


    return `

        <tr
            data-pelanggan-id="${id}">

            <!-- =============================================
                 PELANGGAN
            ============================================== -->

            <td>

                <div
                    class="d-flex
                           align-items-center
                           gap-3">

                    <div
                        class="pelanggan-avatar
                               bg-primary-subtle
                               text-primary">

                        ${avatar}

                    </div>


                    <div>

                        <div
                            class="fw-semibold">

                            ${nama}

                        </div>


                        <div
                            class="small
                                   text-muted">

                            ID:
                            ${id}

                        </div>

                    </div>

                </div>

            </td>


            <!-- =============================================
                 NOMOR HP
            ============================================== -->

            <td>

                ${
                    nomor !== "-"
                        ? `
                            <a
                                href="tel:${nomor}"
                                class="text-decoration-none">

                                <i
                                    class="bi bi-telephone
                                           me-1">
                                </i>

                                ${nomor}

                            </a>
                          `
                        : "-"
                }

            </td>


            <!-- =============================================
                 TRANSAKSI
            ============================================== -->

            <td>

                <span
                    class="fw-semibold">

                    ${totalTransaksi}

                </span>

                <div
                    class="small
                           text-muted">

                    transaksi

                </div>

            </td>


            <!-- =============================================
                 BELANJA
            ============================================== -->

            <td>

                <span
                    class="fw-semibold">

                    ${formatRupiahPelanggan(
                        totalBelanja
                    )}

                </span>

            </td>


            <!-- =============================================
                 PIUTANG
            ============================================== -->

            <td>

                ${
                    totalPiutang > 0
                        ? `
                            <span
                                class="fw-semibold
                                       text-danger">

                                ${formatRupiahPelanggan(
                                    totalPiutang
                                )}

                            </span>
                          `
                        : `
                            <span
                                class="text-muted">

                                Rp 0

                            </span>
                          `
                }

            </td>


            <!-- =============================================
                 STATUS
            ============================================== -->

            <td>

                ${badgeStatusPelanggan(
                    pelanggan.status
                )}

            </td>


            <!-- =============================================
                 AKSI
            ============================================== -->

            <td
                class="text-end">

                <div
                    class="btn-group"
                    role="group">

                    <button
                        type="button"
                        class="btn
                               btn-sm
                               btn-light"
                        title="Detail"
                        data-action="detail"
                        data-id="${id}">

                        <i
                            class="bi bi-eye">
                        </i>

                    </button>


                    <button
                        type="button"
                        class="btn
                               btn-sm
                               btn-light"
                        title="Edit"
                        data-action="edit"
                        data-id="${id}">

                        <i
                            class="bi bi-pencil-square">
                        </i>

                    </button>


                    <button
                        type="button"
                        class="btn
                               btn-sm
                               btn-light
                               text-danger"
                        title="Hapus"
                        data-action="delete"
                        data-id="${id}">

                        <i
                            class="bi bi-trash3">
                        </i>

                    </button>

                </div>

            </td>

        </tr>

    `;

}


/* =========================================================
   RENDER EMPTY STATE
========================================================= */

function renderEmptyPelanggan(
    show = true
) {

    const empty =
        getElementPelanggan(
            "emptyPelanggan"
        );


    const table =
        getElementPelanggan(
            "tabelPelanggan"
        );


    if (empty) {

        empty.classList.toggle(
            "d-none",
            !show
        );

    }


    if (
        show &&
        table
    ) {

        table.innerHTML = "";

    }

}


/* =========================================================
   RENDER TABEL
========================================================= */

function renderTabelPelanggan() {

    const table =
        getElementPelanggan(
            "tabelPelanggan"
        );


    if (!table) {

        return;

    }


    const hasil =
        getFilteredPelanggan();


    /* =====================================================
       TIDAK ADA DATA
    ====================================================== */

    if (
        hasil.length === 0
    ) {

        renderEmptyPelanggan(
            true
        );


        updatePaginationPelanggan(
            0
        );


        return;

    }


    renderEmptyPelanggan(
        false
    );


    /* =====================================================
       PAGINATION
    ====================================================== */

    const totalItem =
        hasil.length;


    const totalHalaman =
        Math.max(
            1,
            Math.ceil(
                totalItem /
                ITEM_PER_HALAMAN_PELANGGAN
            )
        );


    if (
        halamanPelanggan >
        totalHalaman
    ) {

        halamanPelanggan =
            totalHalaman;

    }


    const start =
        (
            halamanPelanggan - 1
        ) *
        ITEM_PER_HALAMAN_PELANGGAN;


    const end =
        start +
        ITEM_PER_HALAMAN_PELANGGAN;


    const halamanData =
        hasil.slice(
            start,
            end
        );


    table.innerHTML =
        halamanData
            .map(
                renderRowPelanggan
            )
            .join("");


    updatePaginationPelanggan(
        totalItem
    );

}


/* =========================================================
   UPDATE PAGINATION
========================================================= */

function updatePaginationPelanggan(
    totalItem
) {

    const pagination =
        getElementPelanggan(
            "paginationPelanggan"
        );


    const info =
        getElementPelanggan(
            "infoPaginationPelanggan"
        );


    const totalHalaman =
        Math.max(
            1,
            Math.ceil(
                totalItem /
                ITEM_PER_HALAMAN_PELANGGAN
            )
        );


    if (
        halamanPelanggan >
        totalHalaman
    ) {

        halamanPelanggan =
            totalHalaman;

    }


    if (info) {

        if (
            totalItem === 0
        ) {

            info.textContent =
                "Menampilkan 0 pelanggan";

        } else {

            const start =
                (
                    halamanPelanggan - 1
                ) *
                ITEM_PER_HALAMAN_PELANGGAN +
                1;


            const end =
                Math.min(
                    halamanPelanggan *
                    ITEM_PER_HALAMAN_PELANGGAN,
                    totalItem
                );


            info.textContent =
                `Menampilkan ${start}–${end} dari ${totalItem} pelanggan`;

        }

    }


    if (!pagination) {

        return;

    }


    pagination.innerHTML = "";


    if (
        totalItem === 0 ||
        totalHalaman <= 1
    ) {

        return;

    }


    /* =====================================================
       PREVIOUS
    ====================================================== */

    const previousDisabled =
        halamanPelanggan <= 1
            ? "disabled"
            : "";


    pagination.innerHTML += `

        <li
            class="page-item
                   ${previousDisabled}">

            <button
                type="button"
                class="page-link"
                data-page="${halamanPelanggan - 1}"
                ${previousDisabled}>

                <i
                    class="bi bi-chevron-left">
                </i>

            </button>

        </li>

    `;


    /* =====================================================
       NOMOR HALAMAN
    ====================================================== */

    const maxPageButton = 5;

    let startPage =
        Math.max(
            1,
            halamanPelanggan -
            Math.floor(
                maxPageButton / 2
            )
        );


    let endPage =
        Math.min(
            totalHalaman,
            startPage +
            maxPageButton -
            1
        );


    if (
        endPage - startPage + 1 <
        maxPageButton
    ) {

        startPage =
            Math.max(
                1,
                endPage -
                maxPageButton +
                1
            );

    }


    for (
        let page = startPage;
        page <= endPage;
        page++
    ) {

        const active =
            page === halamanPelanggan
                ? "active"
                : "";


        pagination.innerHTML += `

            <li
                class="page-item ${active}">

                <button
                    type="button"
                    class="page-link"
                    data-page="${page}">

                    ${page}

                </button>

            </li>

        `;

    }


    /* =====================================================
       NEXT
    ====================================================== */

    const nextDisabled =
        halamanPelanggan >= totalHalaman
            ? "disabled"
            : "";


    pagination.innerHTML += `

        <li
            class="page-item
                   ${nextDisabled}">

            <button
                type="button"
                class="page-link"
                data-page="${halamanPelanggan + 1}"
                ${nextDisabled}>

                <i
                    class="bi bi-chevron-right">
                </i>

            </button>

        </li>

    `;

}


/* =========================================================
   RENDER SEMUA
========================================================= */

function renderPelanggan() {

    updateStatistikPelanggan();

    renderTabelPelanggan();

}


/* =========================================================
   SET SEARCH
========================================================= */

function setSearchPelanggan(
    value
) {

    keywordPelanggan =
        String(
            value || ""
        );


    halamanPelanggan =
        1;


    renderTabelPelanggan();

}


/* =========================================================
   SET FILTER
========================================================= */

function setFilterPelanggan(
    value
) {

    const allowed = [
        "SEMUA",
        "AKTIF",
        "NONAKTIF"
    ];


    filterPelanggan =
        allowed.includes(
            value
        )
            ? value
            : "SEMUA";


    halamanPelanggan =
        1;


    renderTabelPelanggan();

}


/* =========================================================
   SET HALAMAN
========================================================= */

function setHalamanPelanggan(
    page
) {

    const total =
        getFilteredPelanggan().length;


    const totalHalaman =
        Math.max(
            1,
            Math.ceil(
                total /
                ITEM_PER_HALAMAN_PELANGGAN
            )
        );


    const halaman =
        Number(page);


    if (
        !Number.isFinite(
            halaman
        )
    ) {

        return;

    }


    halamanPelanggan =
        Math.min(
            Math.max(
                1,
                Math.floor(
                    halaman
                )
            ),
            totalHalaman
        );


    renderTabelPelanggan();

}
/* =========================================================
   TELURKITA PREMIUM V3
   js/pelanggan.js
   BAGIAN 3
   TAMBAH, EDIT, SIMPAN, DETAIL & HAPUS
========================================================= */


/* =========================================================
   BUKA MODAL PELANGGAN
========================================================= */

function bukaModalPelanggan() {

    const modalElement =
        getElementPelanggan(
            "modalPelanggan"
        );


    if (!modalElement) {

        return;

    }


    const modal =
        bootstrap.Modal.getOrCreateInstance(
            modalElement
        );


    modal.show();

}


/* =========================================================
   TUTUP MODAL PELANGGAN
========================================================= */

function tutupModalPelanggan() {

    const modalElement =
        getElementPelanggan(
            "modalPelanggan"
        );


    if (!modalElement) {

        return;

    }


    const modal =
        bootstrap.Modal.getInstance(
            modalElement
        );


    if (modal) {

        modal.hide();

    }

}


/* =========================================================
   RESET FORM
========================================================= */

function resetFormPelanggan() {

    const form =
        getElementPelanggan(
            "formPelanggan"
        );


    if (form) {

        form.reset();

    }


    setValuePelanggan(
        "pelangganId",
        ""
    );


    setValuePelanggan(
        "statusPelanggan",
        "AKTIF"
    );


    setTextPelanggan(
        "modalPelangganLabel",
        "Tambah Pelanggan"
    );

}


/* =========================================================
   SET VALUE
========================================================= */

function setValuePelanggan(
    id,
    value
) {

    const element =
        getElementPelanggan(id);


    if (!element) {

        return;

    }


    element.value =
        value ?? "";

}


/* =========================================================
   GET VALUE
========================================================= */

function getValuePelanggan(
    id
) {

    const element =
        getElementPelanggan(id);


    if (!element) {

        return "";

    }


    return element.value;

}


/* =========================================================
   BUKA FORM TAMBAH
========================================================= */

function tambahPelanggan() {

    resetFormPelanggan();

    setTextPelanggan(
        "modalPelangganLabel",
        "Tambah Pelanggan"
    );

    bukaModalPelanggan();

    setTimeout(
        () => {
            const input =
                getElementPelanggan(
                    "namaPelanggan"
                );

            if (input) {
                input.focus();
            }
        },
        250
    );

}



/* =========================================================
   TELURKITA PREMIUM V3
   js/pelanggan.js
   BAGIAN 4
   DETAIL, EDIT, HAPUS & EVENT HANDLER
========================================================= */


/* =========================================================
   BUKA DETAIL PELANGGAN
========================================================= */

function bukaDetailPelanggan(id) {

    const pelanggan =
        cariPelangganById(id);


    if (!pelanggan) {

        tampilkanAlertPelanggan(
            "Data pelanggan tidak ditemukan.",
            "warning"
        );

        return;

    }


    pelangganTerpilih =
        pelanggan;


    /* =====================================================
       IDENTITAS
    ====================================================== */

    setTextPelanggan(
        "detailNamaPelanggan",
        pelanggan.nama || "Tanpa Nama"
    );


    setTextPelanggan(
        "detailAvatarPelanggan",
        initialPelanggan(
            pelanggan.nama
        )
    );


    /* =====================================================
       STATUS
    ====================================================== */

    const statusContainer =
        getElementPelanggan(
            "detailStatusPelanggan"
        );


    if (statusContainer) {

        statusContainer.innerHTML =
            badgeStatusPelanggan(
                pelanggan.status
            );

    }


    /* =====================================================
       KONTAK
    ====================================================== */

    setTextPelanggan(
        "detailNomorHPPelanggan",
        pelanggan.nomorHP || "-"
    );


    setTextPelanggan(
        "detailEmailPelanggan",
        pelanggan.email || "-"
    );


    setTextPelanggan(
        "detailAlamatPelanggan",
        pelanggan.alamat || "-"
    );


    /* =====================================================
       STATISTIK
    ====================================================== */

    setTextPelanggan(
        "detailTotalTransaksi",
        angkaPelanggan(
            pelanggan.totalTransaksi
        )
    );


    setTextPelanggan(
        "detailTotalBelanja",
        formatRupiahPelanggan(
            pelanggan.totalBelanja
        )
    );


    setTextPelanggan(
        "detailPiutang",
        formatRupiahPelanggan(
            pelanggan.totalPiutang
        )
    );


    /* =====================================================
       CATATAN
    ====================================================== */

    setTextPelanggan(
        "detailCatatanPelanggan",
        pelanggan.catatan || "-"
    );


    const modalElement =
        getElementPelanggan(
            "modalDetailPelanggan"
        );


    if (!modalElement) {

        return;

    }


    const modal =
        bootstrap.Modal.getOrCreateInstance(
            modalElement
        );


    modal.show();

}


/* =========================================================
   EDIT PELANGGAN
========================================================= */

function editPelanggan(id) {

    const pelanggan =
        cariPelangganById(id);


    if (!pelanggan) {

        tampilkanAlertPelanggan(
            "Data pelanggan tidak ditemukan.",
            "warning"
        );

        return;

    }


    pelangganTerpilih =
        pelanggan;


    /* =====================================================
       ISI FORM
    ====================================================== */

    setValuePelanggan(
        "pelangganId",
        pelanggan.id
    );


    setValuePelanggan(
        "namaPelanggan",
        pelanggan.nama
    );


    setValuePelanggan(
        "statusPelanggan",
        pelanggan.status
    );


    setValuePelanggan(
        "nomorHPPelanggan",
        pelanggan.nomorHP
    );


    setValuePelanggan(
        "emailPelanggan",
        pelanggan.email
    );


    setValuePelanggan(
        "alamatPelanggan",
        pelanggan.alamat
    );


    setValuePelanggan(
        "catatanPelanggan",
        pelanggan.catatan
    );


    setTextPelanggan(
        "modalPelangganLabel",
        "Edit Pelanggan"
    );


    /*
     * Tutup modal detail jika sedang terbuka.
     */

    const detailModalElement =
        getElementPelanggan(
            "modalDetailPelanggan"
        );


    if (detailModalElement) {

        const detailModal =
            bootstrap.Modal.getInstance(
                detailModalElement
            );


        if (detailModal) {

            detailModal.hide();

        }

    }


    bukaModalPelanggan();


    setTimeout(
        () => {

            const input =
                getElementPelanggan(
                    "namaPelanggan"
                );


            if (input) {

                input.focus();

            }

        },
        300
    );

}


/* =========================================================
   VALIDASI FORM
========================================================= */

function validasiFormPelanggan() {

    const nama =
        getValuePelanggan(
            "namaPelanggan"
        ).trim();


    const nomorHP =
        getValuePelanggan(
            "nomorHPPelanggan"
        ).trim();


    const email =
        getValuePelanggan(
            "emailPelanggan"
        ).trim();


    /* =====================================================
       NAMA WAJIB
    ====================================================== */

    if (!nama) {

        tampilkanAlertPelanggan(
            "Nama pelanggan wajib diisi.",
            "warning"
        );


        const input =
            getElementPelanggan(
                "namaPelanggan"
            );


        if (input) {

            input.focus();

        }


        return false;

    }


    /* =====================================================
       NOMOR HP
    ====================================================== */

    if (nomorHP) {

        const nomorBersih =
            normalisasiNomorHPPelanggan(
                nomorHP
            );


        if (
            nomorBersih.length < 8
        ) {

            tampilkanAlertPelanggan(
                "Nomor HP pelanggan tidak valid.",
                "warning"
            );


            const input =
                getElementPelanggan(
                    "nomorHPPelanggan"
                );


            if (input) {

                input.focus();

            }


            return false;

        }

    }


    /* =====================================================
       EMAIL
    ====================================================== */

    if (email) {

        const polaEmail =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (
            !polaEmail.test(email)
        ) {

            tampilkanAlertPelanggan(
                "Format email pelanggan tidak valid.",
                "warning"
            );


            const input =
                getElementPelanggan(
                    "emailPelanggan"
                );


            if (input) {

                input.focus();

            }


            return false;

        }

    }


    return true;

}


/* =========================================================
   AMBIL DATA DARI FORM
========================================================= */

function ambilDataFormPelanggan() {

    return {

        id:
            getValuePelanggan(
                "pelangganId"
            ).trim(),

        nama:
            getValuePelanggan(
                "namaPelanggan"
            ).trim(),

        nomorHP:
            normalisasiNomorHPPelanggan(
                getValuePelanggan(
                    "nomorHPPelanggan"
                )
            ),

        email:
            getValuePelanggan(
                "emailPelanggan"
            ).trim(),

        alamat:
            getValuePelanggan(
                "alamatPelanggan"
            ).trim(),

        catatan:
            getValuePelanggan(
                "catatanPelanggan"
            ).trim(),

        status:
            getValuePelanggan(
                "statusPelanggan"
            ) === "NONAKTIF"
                ? "NONAKTIF"
                : "AKTIF"

    };

}


/* =========================================================
   SIMPAN PELANGGAN
========================================================= */

function simpanPelanggan() {

    if (
        !validasiFormPelanggan()
    ) {

        return;

    }


    const formData =
        ambilDataFormPelanggan();


    const id =
        formData.id;


    /* =====================================================
       EDIT DATA LAMA
    ====================================================== */

    if (id) {

        const index =
            dataPelanggan.findIndex(
                pelanggan =>
                    pelanggan.id === id
            );


        if (index === -1) {

            tampilkanAlertPelanggan(
                "Data pelanggan tidak ditemukan.",
                "warning"
            );

            return;

        }


        const dataLama =
            dataPelanggan[index];


        dataPelanggan[index] =
            normalisasiDataPelanggan({

                ...dataLama,

                ...formData,

                /*
                 * Statistik transaksi
                 * tidak boleh berubah
                 * ketika profil diedit.
                 */

                totalTransaksi:
                    dataLama.totalTransaksi,

                totalBelanja:
                    dataLama.totalBelanja,

                totalPiutang:
                    dataLama.totalPiutang,

                tanggalDibuat:
                    dataLama.tanggalDibuat,

                createdAt:
                    dataLama.createdAt,

                tanggalDiubah:
                    tanggalSekarangPelanggan(),

                updatedAt:
                    timestampPelanggan()

            });


        pelangganTerpilih =
            dataPelanggan[index];


        if (
            saveDataPelanggan()
        ) {

            tutupModalPelanggan();

            renderPelanggan();

            tampilkanAlertPelanggan(
                "Data pelanggan berhasil diperbarui.",
                "success"
            );

        }


        return;

    }


    /* =====================================================
       TAMBAH DATA BARU
    ====================================================== */

    const pelangganBaru =
        normalisasiDataPelanggan({

            ...formData,

            id:
                generateIdPelanggan(),

            totalTransaksi:
                0,

            totalBelanja:
                0,

            totalPiutang:
                0,

            tanggalDibuat:
                tanggalSekarangPelanggan(),

            tanggalDiubah:
                tanggalSekarangPelanggan(),

            createdAt:
                timestampPelanggan(),

            updatedAt:
                timestampPelanggan()

        });


    dataPelanggan.unshift(
        pelangganBaru
    );


    pelangganTerpilih =
        pelangganBaru;


    if (
        saveDataPelanggan()
    ) {

        tutupModalPelanggan();

        halamanPelanggan = 1;

        renderPelanggan();

        tampilkanAlertPelanggan(
            "Pelanggan berhasil ditambahkan.",
            "success"
        );

    }

}


/* =========================================================
   BUKA KONFIRMASI HAPUS
========================================================= */

function konfirmasiHapusPelanggan(
    id
) {

    const pelanggan =
        cariPelangganById(id);


    if (!pelanggan) {

        tampilkanAlertPelanggan(
            "Data pelanggan tidak ditemukan.",
            "warning"
        );

        return;

    }


    pelangganTerpilih =
        pelanggan;


    setTextPelanggan(
        "namaPelangganHapus",
        pelanggan.nama ||
        "Tanpa Nama"
    );


    const modalElement =
        getElementPelanggan(
            "modalHapusPelanggan"
        );


    if (!modalElement) {

        return;

    }


    const modal =
        bootstrap.Modal.getOrCreateInstance(
            modalElement
        );


    modal.show();

}


/* =========================================================
   HAPUS PELANGGAN
========================================================= */

function hapusPelanggan() {

    if (
        !pelangganTerpilih
    ) {

        tampilkanAlertPelanggan(
            "Pelanggan belum dipilih.",
            "warning"
        );

        return;

    }


    const id =
        pelangganTerpilih.id;


    const index =
        dataPelanggan.findIndex(
            pelanggan =>
                pelanggan.id === id
        );


    if (index === -1) {

        tampilkanAlertPelanggan(
            "Data pelanggan tidak ditemukan.",
            "warning"
        );

        return;

    }


    /*
     * Data transaksi/piutang tidak
     * dihapus dari modul masing-masing.
     * Yang dihapus hanya master pelanggan.
     */

    dataPelanggan.splice(
        index,
        1
    );


    if (
        saveDataPelanggan()
    ) {

        pelangganTerpilih = null;


        const modalElement =
            getElementPelanggan(
                "modalHapusPelanggan"
            );


        if (modalElement) {

            const modal =
                bootstrap.Modal.getInstance(
                    modalElement
                );


            if (modal) {

                modal.hide();

            }

        }


        renderPelanggan();


        tampilkanAlertPelanggan(
            "Pelanggan berhasil dihapus.",
            "success"
        );

    }

}
/* =========================================================
   TELURKITA PREMIUM V3
   js/pelanggan.js
   BAGIAN 5
   EVENT LISTENER, INITIALIZATION & INTEGRATION
========================================================= */


/* =========================================================
   EVENT: TAMBAH PELANGGAN
========================================================= */

function setupTambahPelanggan() {

    const buttons = [

        getElementPelanggan(
            "btnTambahPelanggan"
        ),

        getElementPelanggan(
            "btnTambahPelangganEmpty"
        )

    ];


    buttons.forEach(
        button => {

            if (!button) {
                return;
            }


            button.addEventListener(
                "click",
                tambahPelanggan
            );

        }
    );

}


/* =========================================================
   EVENT: SIMPAN PELANGGAN
========================================================= */

function setupSimpanPelanggan() {

    const button =
        getElementPelanggan(
            "btnSimpanPelanggan"
        );


    if (!button) {
        return;
    }


    button.addEventListener(
        "click",
        simpanPelanggan
    );

}


/* =========================================================
   EVENT: SEARCH
========================================================= */

function setupSearchPelanggan() {

    const input =
        getElementPelanggan(
            "searchPelanggan"
        );


    if (!input) {
        return;
    }


    input.addEventListener(
        "input",
        function () {

            setSearchPelanggan(
                this.value
            );

        }
    );

}


/* =========================================================
   EVENT: FILTER STATUS
========================================================= */

function setupFilterPelanggan() {

    const select =
        getElementPelanggan(
            "filterStatusPelanggan"
        );


    if (!select) {
        return;
    }


    select.addEventListener(
        "change",
        function () {

            setFilterPelanggan(
                this.value
            );

        }
    );

}


/* =========================================================
   EVENT: AKSI PADA TABEL
========================================================= */

function setupAksiTabelPelanggan() {

    const table =
        getElementPelanggan(
            "tabelPelanggan"
        );


    if (!table) {
        return;
    }


    table.addEventListener(
        "click",
        function (event) {

            const button =
                event.target.closest(
                    "[data-action]"
                );


            if (!button) {
                return;
            }


            const action =
                button.dataset.action;


            const id =
                button.dataset.id;


            if (!id) {
                return;
            }


            switch (action) {

                case "detail":

                    bukaDetailPelanggan(
                        id
                    );

                    break;


                case "edit":

                    editPelanggan(
                        id
                    );

                    break;


                case "delete":

                    konfirmasiHapusPelanggan(
                        id
                    );

                    break;

            }

        }
    );

}


/* =========================================================
   EVENT: PAGINATION
========================================================= */

function setupPaginationPelanggan() {

    const pagination =
        getElementPelanggan(
            "paginationPelanggan"
        );


    if (!pagination) {
        return;
    }


    pagination.addEventListener(
        "click",
        function (event) {

            const button =
                event.target.closest(
                    "[data-page]"
                );


            if (!button) {
                return;
            }


            if (
                button.disabled
            ) {
                return;
            }


            const page =
                Number(
                    button.dataset.page
                );


            if (
                !Number.isFinite(page)
            ) {
                return;
            }


            setHalamanPelanggan(
                page
            );

        }
    );

}


/* =========================================================
   EVENT: KONFIRMASI HAPUS
========================================================= */

function setupHapusPelanggan() {

    const button =
        getElementPelanggan(
            "btnKonfirmasiHapusPelanggan"
        );


    if (!button) {
        return;
    }


    button.addEventListener(
        "click",
        hapusPelanggan
    );

}


/* =========================================================
   EVENT: EDIT DARI DETAIL
========================================================= */

function setupEditDariDetailPelanggan() {

    const button =
        getElementPelanggan(
            "btnEditDariDetailPelanggan"
        );


    if (!button) {
        return;
    }


    button.addEventListener(
        "click",
        function () {

            if (
                !pelangganTerpilih ||
                !pelangganTerpilih.id
            ) {

                tampilkanAlertPelanggan(
                    "Pelanggan belum dipilih.",
                    "warning"
                );

                return;

            }


            editPelanggan(
                pelangganTerpilih.id
            );

        }
    );

}


/* =========================================================
   EVENT: SUBMIT FORM
========================================================= */

function setupSubmitFormPelanggan() {

    const form =
        getElementPelanggan(
            "formPelanggan"
        );


    if (!form) {
        return;
    }


    form.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            simpanPelanggan();

        }
    );

}


/* =========================================================
   EVENT: ENTER PADA FORM
========================================================= */

function setupKeyboardFormPelanggan() {

    const form =
        getElementPelanggan(
            "formPelanggan"
        );


    if (!form) {
        return;
    }


    form.addEventListener(
        "keydown",
        function (event) {

            /*
             * Ctrl + Enter
             * menyimpan form.
             */

            if (
                event.ctrlKey &&
                event.key === "Enter"
            ) {

                event.preventDefault();

                simpanPelanggan();

            }

        }
    );

}


/* =========================================================
   EVENT: MODAL TAMBAH/EDIT
========================================================= */

function setupModalPelanggan() {

    const modalElement =
        getElementPelanggan(
            "modalPelanggan"
        );


    if (!modalElement) {
        return;
    }


    modalElement.addEventListener(
        "hidden.bs.modal",
        function () {

            /*
             * Jangan langsung menghapus
             * pelangganTerpilih karena
             * masih dapat digunakan oleh
             * modal detail/hapus.
             */

            const id =
                getValuePelanggan(
                    "pelangganId"
                );


            if (!id) {

                resetFormPelanggan();

            }

        }
    );

}


/* =========================================================
   EVENT: MODAL DETAIL
========================================================= */

function setupModalDetailPelanggan() {

    const modalElement =
        getElementPelanggan(
            "modalDetailPelanggan"
        );


    if (!modalElement) {
        return;
    }


    modalElement.addEventListener(
        "hidden.bs.modal",
        function () {

            /*
             * Jangan reset pelangganTerpilih
             * di sini karena tombol Edit
             * dan Hapus masih menggunakan
             * state tersebut.
             */

        }
    );

}


/* =========================================================
   EVENT: MODAL HAPUS
========================================================= */

function setupModalHapusPelanggan() {

    const modalElement =
        getElementPelanggan(
            "modalHapusPelanggan"
        );


    if (!modalElement) {
        return;
    }


    modalElement.addEventListener(
        "hidden.bs.modal",
        function () {

            const nama =
                getElementPelanggan(
                    "namaPelangganHapus"
                );


            if (nama) {

                nama.textContent =
                    "";

            }

        }
    );

}


/* =========================================================
   EVENT: NOMOR HP
========================================================= */

function setupNomorHPPelanggan() {

    const input =
        getElementPelanggan(
            "nomorHPPelanggan"
        );


    if (!input) {
        return;
    }


    input.addEventListener(
        "input",
        function () {

            /*
             * Hanya mempertahankan
             * angka dan tanda +.
             */

            this.value =
                this.value.replace(
                    /[^\d+]/g,
                    ""
                );

        }
    );

}


/* =========================================================
   EVENT: EMAIL
========================================================= */

function setupEmailPelanggan() {

    const input =
        getElementPelanggan(
            "emailPelanggan"
        );


    if (!input) {
        return;
    }


    input.addEventListener(
        "blur",
        function () {

            this.value =
                this.value.trim();

        }
    );

}


/* =========================================================
   EVENT: PERUBAHAN STATUS
========================================================= */

function setupStatusPelanggan() {

    const select =
        getElementPelanggan(
            "statusPelanggan"
        );


    if (!select) {
        return;
    }


    select.addEventListener(
        "change",
        function () {

            if (
                this.value !== "AKTIF" &&
                this.value !== "NONAKTIF"
            ) {

                this.value =
                    "AKTIF";

            }

        }
    );

}


/* =========================================================
   INTEGRASI DENGAN DATA TRANSAKSI
========================================================= */

function sinkronisasiStatistikPelanggan() {

    /*
     * Fungsi ini menjaga agar master pelanggan
     * tetap dapat dihitung ulang dari transaksi
     * apabila modul transaksi tersedia.
     *
     * Untuk sementara statistik master tetap
     * digunakan sebagai sumber utama.
     */


    dataPelanggan =
        dataPelanggan.map(
            normalisasiDataPelanggan
        );


    saveDataPelanggan();

}


/* =========================================================
   STORAGE EVENT
========================================================= */

function setupStorageEventPelanggan() {

    window.addEventListener(
        "storage",
        function (event) {

            if (
                event.key ===
                STORAGE_KEY_PELANGGAN
            ) {

                loadDataPelanggan();

                renderPelanggan();

            }

        }
    );

}


/* =========================================================
   SETUP SELURUH EVENT
========================================================= */

function setupEventPelanggan() {

    setupTambahPelanggan();

    setupSimpanPelanggan();

    setupSearchPelanggan();

    setupFilterPelanggan();

    setupAksiTabelPelanggan();

    setupPaginationPelanggan();

    setupHapusPelanggan();

    setupEditDariDetailPelanggan();

    setupSubmitFormPelanggan();

    setupKeyboardFormPelanggan();

    setupModalPelanggan();

    setupModalDetailPelanggan();

    setupModalHapusPelanggan();

    setupNomorHPPelanggan();

    setupEmailPelanggan();

    setupStatusPelanggan();

    setupStorageEventPelanggan();

}


/* =========================================================
   INITIALIZATION
========================================================= */

function initPelanggan() {

    console.log(
        "TelurKita Premium V3 — Memuat modul Pelanggan..."
    );


    /*
     * 1. Reset state
     */

    resetStatePelanggan();


    /*
     * 2. Load data
     */

    initDataPelanggan();


    /*
     * 3. Pasang event listener
     */

    setupEventPelanggan();


    /*
     * 4. Render halaman
     */

    renderPelanggan();


    console.log(
        "TelurKita Premium V3 — Modul Pelanggan siap."
    );

}


/* =========================================================
   DOM READY
========================================================= */

if (
    document.readyState ===
    "loading"
) {

    document.addEventListener(
        "DOMContentLoaded",
        function () {

            /*
             * pelanggan.html sudah memiliki
             * pemanggilan initPelanggan().
             *
             * Karena itu bagian ini hanya
             * menjalankan init otomatis
             * jika halaman belum memanggilnya.
             */

            if (
                !window.__TELURKITA_PELANGGAN_INIT__
            ) {

                window.__TELURKITA_PELANGGAN_INIT__ =
                    true;

                initPelanggan();

            }

        }
    );

} else {

    if (
        !window.__TELURKITA_PELANGGAN_INIT__
    ) {

        window.__TELURKITA_PELANGGAN_INIT__ =
            true;

        initPelanggan();

    }

}


/* =========================================================
   END OF js/pelanggan.js
========================================================= */