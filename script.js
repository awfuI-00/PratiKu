// 1. Simulasi Layar HP Interaktif
const layarHP = {
    beranda: `
        <div class="screen-animate">
            <div class="bg-cream px-3 py-2 border-bottom d-flex justify-content-between align-items-center">
                <span class="fw-bold text-dark-forest small">Beranda</span>
                <span class="badge bg-forest-subtle text-forest rounded-pill" style="font-size: 0.65rem;">Mahasiswa</span>
            </div>
            <div class="p-3 bg-cream border-bottom">
                <div class="text-forest fw-bold" style="font-size: 0.62rem; letter-spacing: 0.5px;">RINGKASAN HARI INI</div>
                <div class="fw-bold text-dark-forest fs-6">Joy Gekko</div>
                <div class="text-muted-forest" style="font-size: 0.7rem;">112233445566 • MAHASISWA</div>
            </div>
            <div class="p-3 bg-white flex-grow-1 d-flex flex-column justify-content-between">
                <div>
                    <div class="text-forest fw-bold mb-2" style="font-size: 0.62rem; letter-spacing: 0.5px;">MENU FITUR</div>
                    <div class="list-group list-group-flush small">
                        <div class="list-group-item phone-menu-item px-1 py-2 d-flex align-items-center justify-content-between">
                            <div class="d-flex align-items-center gap-2">
                                <i class="bi bi-book text-forest"></i>
                                <div>
                                    <div class="fw-semibold text-dark-forest" style="font-size: 0.75rem;">Kelas saya</div>
                                    <div class="text-muted-forest" style="font-size: 0.64rem;">Daftar kelas praktikum aktif</div>
                                </div>
                            </div>
                            <i class="bi bi-arrow-right text-muted"></i>
                        </div>
                        <div class="list-group-item phone-menu-item px-1 py-2 d-flex align-items-center justify-content-between">
                            <div class="d-flex align-items-center gap-2">
                                <i class="bi bi-plus-lg text-forest"></i>
                                <div>
                                    <div class="fw-semibold text-dark-forest" style="font-size: 0.75rem;">Gabung kelas</div>
                                    <div class="text-muted-forest" style="font-size: 0.64rem;">Kode gabung 6 karakter dari dosen</div>
                                </div>
                            </div>
                            <i class="bi bi-arrow-right text-muted"></i>
                        </div>
                        <div class="list-group-item phone-menu-item px-1 py-2 d-flex align-items-center justify-content-between">
                            <div class="d-flex align-items-center gap-2">
                                <i class="bi bi-card-checklist text-forest"></i>
                                <div>
                                    <div class="fw-semibold text-dark-forest" style="font-size: 0.75rem;">Presensi</div>
                                    <div class="text-muted-forest" style="font-size: 0.64rem;">Buka sesi atau input kode 4 digit</div>
                                </div>
                            </div>
                            <i class="bi bi-arrow-right text-muted"></i>
                        </div>
                        <div class="list-group-item phone-menu-item px-1 py-2 d-flex align-items-center justify-content-between border-bottom-0">
                            <div class="d-flex align-items-center gap-2">
                                <i class="bi bi-megaphone text-forest"></i>
                                <div>
                                    <div class="fw-semibold text-dark-forest" style="font-size: 0.75rem;">Pengumuman</div>
                                    <div class="text-muted-forest" style="font-size: 0.64rem;">Info praktikum terbaru</div>
                                </div>
                            </div>
                            <i class="bi bi-arrow-right text-muted"></i>
                        </div>
                    </div>
                </div>
                <div class="bg-cream border rounded-3 px-2 py-1 text-center text-muted-forest" style="font-size: 0.65rem;">
                    <i class="bi bi-cloud-check-fill text-forest me-1"></i> Tersinkronisasi dengan Firestore
                </div>
            </div>
        </div>
    `,
    presensi: `
        <div class="screen-animate">
            <div class="bg-cream px-3 py-2 border-bottom d-flex justify-content-between align-items-center">
                <span class="fw-bold text-dark-forest small">Sesi Presensi</span>
                <span class="badge bg-forest-subtle text-forest rounded-pill d-inline-flex align-items-center gap-1" style="font-size: 0.62rem;">
                    <span class="live-dot"></span> Sesi Aktif
                </span>
            </div>
            <div class="p-3 bg-white text-center flex-grow-1 d-flex flex-column justify-content-between">
                <div class="bg-cream border rounded-4 p-3">
                    <div class="eyebrow-label" style="font-size: 0.6rem;">KODE PRESENSI BERBATAS WAKTU</div>
                    <div class="display-6 fw-extrabold text-forest my-1" style="letter-spacing: 6px;">4829</div>
                    <span class="badge bg-white text-dark-forest border rounded-pill px-3 py-1" style="font-size: 0.65rem;">
                        <i class="bi bi-stopwatch text-danger me-1"></i> Sisa waktu: <strong id="presensi-timer">09:58</strong>
                    </span>
                </div>
                <div class="text-start">
                    <label class="fw-bold text-dark-forest mb-1" style="font-size: 0.72rem;">Input Kode Hadir (Mahasiswa)</label>
                    <div class="d-flex gap-2 mb-2">
                        <input type="text" class="form-control form-control-sm text-center fw-bold" value="4829" readonly>
                        <button type="button" id="btn-simulasi-hadir" class="btn btn-forest btn-sm px-3 fw-semibold">Hadir</button>
                    </div>
                    <div id="status-presensi-box" class="bg-forest-subtle text-forest rounded-3 p-2 small" style="font-size: 0.68rem;">
                        <i class="bi bi-check-circle-fill me-1"></i> Kehadiran Modul 3 tercatat otomatis ke rekap kelas.
                    </div>
                </div>
            </div>
        </div>
    `,
    nilai: `
        <div class="screen-animate">
            <div class="bg-cream px-3 py-2 border-bottom d-flex justify-content-between align-items-center">
                <span class="fw-bold text-dark-forest small">Rubrik & Rekap</span>
                <span class="badge bg-forest text-white rounded-pill" style="font-size: 0.62rem;">Bobot 100</span>
            </div>
            <div class="p-3 bg-white flex-grow-1 d-flex flex-column justify-content-between">
                <div>
                    <div class="bg-cream border rounded-3 p-2 mb-3 d-flex justify-content-between align-items-center">
                        <div>
                            <div class="text-muted-forest" style="font-size: 0.64rem;">Nilai Akhir Modul 2</div>
                            <div class="fw-extrabold text-forest fs-4 lh-1 mt-1">92.5</div>
                        </div>
                        <div class="text-end">
                            <div class="text-muted-forest" style="font-size: 0.64rem;">Persen Hadir</div>
                            <div class="fw-bold text-dark-forest fs-6 mt-1">100%</div>
                        </div>
                    </div>
                    <div class="fw-bold text-dark-forest mb-2" style="font-size: 0.68rem;">RINCIAN KRITERIA RUBRIK</div>
                    <div class="border rounded-3 p-2 mb-2">
                        <div class="d-flex justify-content-between small mb-1" style="font-size: 0.68rem;">
                            <span>1. Implementasi Kode (50%)</span>
                            <span class="fw-bold text-forest">47 / 50</span>
                        </div>
                        <div class="bg-light rounded-pill overflow-hidden">
                            <div class="score-bar-fill" style="width: 94%;"></div>
                        </div>
                    </div>
                    <div class="border rounded-3 p-2">
                        <div class="d-flex justify-content-between small mb-1" style="font-size: 0.68rem;">
                            <span>2. Analisis & Laporan (50%)</span>
                            <span class="fw-bold text-forest">45.5 / 50</span>
                        </div>
                        <div class="bg-light rounded-pill overflow-hidden">
                            <div class="score-bar-fill" style="width: 91%;"></div>
                        </div>
                    </div>
                </div>
                <div class="bg-cream border rounded-3 p-2 text-center text-forest fw-semibold" style="font-size: 0.68rem;">
                    <i class="bi bi-file-earmark-spreadsheet me-1"></i> Siap Ekspor Rekap Excel (.xlsx)
                </div>
            </div>
        </div>
    `
};

const screenContainer = document.getElementById("phone-screen-content");
const phoneTabs = document.querySelectorAll(".phone-tab");
let timerInterval = null;

function mulaiTimerPresensi() {
    clearInterval(timerInterval);
    let detik = 598;
    timerInterval = setInterval(() => {
        const el = document.getElementById("presensi-timer");
        if (!el) return clearInterval(timerInterval);
        detik = detik > 0 ? detik - 1 : 599;
        const m = String(Math.floor(detik / 60)).padStart(2, "0");
        const s = String(detik % 60).padStart(2, "0");
        el.textContent = `${m}:${s}`;
    }, 1000);

    const btnHadir = document.getElementById("btn-simulasi-hadir");
    if (btnHadir) {
        btnHadir.addEventListener("click", () => {
            btnHadir.textContent = "Tercatat ✓";
            btnHadir.classList.replace("btn-forest", "btn-success");
        });
    }
}

function renderPhoneScreen(key) {
    screenContainer.innerHTML = layarHP[key];
    phoneTabs.forEach(btn => btn.classList.toggle("active", btn.dataset.screen === key));
    if (key === "presensi") {
        mulaiTimerPresensi();
    } else {
        clearInterval(timerInterval);
    }
}

phoneTabs.forEach(btn => btn.addEventListener("click", () => renderPhoneScreen(btn.dataset.screen)));
renderPhoneScreen("beranda");

// 2. Data Tab Interaktif Peran
const detailPeran = {
    dosen: {
        judul: "Dosen — Pemilik & Pengelola Kelas",
        subjudul: "Kendali penuh atas struktur praktikum, rubrik penilaian, dan rekapitulasi akhir.",
        langkah: [
            "Buat kelas praktikum baru dan bagikan kode gabung 6 karakter kepada mahasiswa.",
            "Susun modul praktikum lengkap dengan rubrik penilaian (total bobot 100).",
            "Angkat mahasiswa terpilih menjadi asisten praktikum langsung dari daftar anggota kelas.",
            "Pantau rekap kehadiran dan nilai seluruh kelas, lalu ekspor ke file Excel (.xlsx)."
        ]
    },
    asisten: {
        judul: "Asisten — Pelaksana Sesi & Penilai",
        subjudul: "Peran ditentukan per kelas, membantu dosen menjalankan sesi praktikum harian.",
        langkah: [
            "Buka sesi praktikum dan bagikan kode presensi 4 digit berbatas waktu ke peserta.",
            "Periksa antrean tautan laporan praktikum yang dikumpulkan mahasiswa.",
            "Berikan skor per kriteria rubrik secara objektif beserta catatan evaluasi.",
            "Minta revisi laporan apabila masih terdapat kekurangan sebelum tenggat waktu."
        ]
    },
    mahasiswa: {
        judul: "Mahasiswa — Peserta Praktikum",
        subjudul: "Akses cepat presensi, pengumpulan laporan, dan transparansi nilai per kriteria.",
        langkah: [
            "Daftar akun dan gabung ke kelas praktikum menggunakan kode 6 karakter dari dosen.",
            "Masukkan kode presensi 4 digit saat sesi praktikum dibuka oleh asisten.",
            "Kumpulkan tautan laporan (seperti Google Drive) sebelum batas tenggat modul.",
            "Pantau rincian nilai per kriteria rubrik, catatan revisi, serta persentase kehadiran."
        ]
    }
};

const roleBox = document.getElementById("role-detail-box");
const roleTabs = document.querySelectorAll(".role-tab");

function renderRoleDetail(roleKey) {
    const data = detailPeran[roleKey];
    roleBox.innerHTML = `
        <div class="row align-items-center g-4 role-panel-animate">
            <div class="col-lg-4">
                <span class="badge bg-forest-subtle text-forest rounded-pill px-3 py-2 mb-2 text-uppercase">${roleKey}</span>
                <h4 class="fw-bold text-dark-forest mb-2">${data.judul}</h4>
                <p class="text-muted-forest small mb-0">${data.subjudul}</p>
            </div>
            <div class="col-lg-8">
                <div class="row g-3">
                    ${data.langkah.map((teks, idx) => `
                        <div class="col-sm-6">
                            <div class="bg-cream border rounded-3 p-3 h-100">
                                <span class="badge bg-forest text-white rounded-circle mb-2">${idx + 1}</span>
                                <p class="text-dark-forest small mb-0 fw-medium">${teks}</p>
                            </div>
                        </div>
                    `).join("")}
                </div>
            </div>
        </div>
    `;
    roleTabs.forEach(btn => btn.classList.toggle("active", btn.dataset.role === roleKey));
}
roleTabs.forEach(btn => btn.addEventListener("click", () => renderRoleDetail(btn.dataset.role)));
renderRoleDetail("dosen");

// 3. Bento Grid Fitur Utama (2 Sorotan Besar + 6 Kartu Standar)
const dataFitur = [
    {
        col: "col-lg-6",
        featured: true,
        ikon: `<i class="bi bi-card-checklist fs-4"></i>`,
        judul: "Presensi Berkode 4 Digit & Batas Waktu",
        deskripsi: "Asisten membuka sesi dengan kode singkat 4 digit yang otomatis kedaluwarsa sesuai durasi. Menggantikan daftar hadir kertas dan mencegah titip absen."
    },
    {
        col: "col-lg-6",
        featured: true,
        ikon: `<svg width="24" height="24" viewBox="0 0 960 960" fill="currentColor"><path d="M160,840Q127,840 103.5,816.5Q80,793 80,760L80,200Q80,167 103.5,143.5Q127,120 160,120L800,120Q833,120 856.5,143.5Q880,167 880,200L880,760Q880,793 856.5,816.5Q833,840 800,840L160,840ZM160,760L800,760L800,200L160,200L160,760ZM200,680L400,680L400,600L200,600L200,680ZM582,600L780,402L723,345L582,487L525,430L469,487L582,600ZM200,520L400,520L400,440L200,440L200,520ZM200,360L400,360L400,280L200,280L200,360Z"/></svg>`,
        judul: "Modul Praktikum & Rubrik Bobot 100",
        deskripsi: "Dosen menyusun kriteria penilaian terstruktur dengan total bobot 100. Mahasiswa dapat melihat rincian skor per kriteria dan feedback revisi secara transparan."
    },
    {
        col: "col-sm-6 col-lg-4",
        ikon: `<svg width="24" height="24" viewBox="0 0 960 960" fill="currentColor"><path d="M360,720Q327,720 303.5,696.5Q280,673 280,640L280,160Q280,127 303.5,103.5Q327,80 360,80L720,80Q753,80 776.5,103.5Q800,127 800,160L800,640Q800,673 776.5,696.5Q753,720 720,720L360,720ZM360,640L720,640L720,160L360,160L360,640ZM200,880Q167,880 143.5,856.5Q120,833 120,800L120,240L200,240L200,800L640,800L640,880L200,880Z"/></svg>`,
        judul: "Kode Gabung 6 Karakter",
        deskripsi: "Buat kelas baru dan salin kode 6 karakter untuk mengundang mahasiswa bergabung secara instan."
    },
    {
        col: "col-sm-6 col-lg-4",
        ikon: `<i class="bi bi-person-up fs-4"></i>`,
        judul: "Asisten Dinamis Per Kelas",
        deskripsi: "Angkat atau turunkan peran asisten kapan saja tanpa memengaruhi status akun di kelas lain."
    },
    {
        col: "col-sm-6 col-lg-4",
        ikon: `<i class="bi bi-file-earmark-spreadsheet fs-4"></i>`,
        judul: "Rekap & Ekspor Excel (.xlsx)",
        deskripsi: "Hitung otomatis nilai akhir dan persentase kehadiran, lalu ekspor langsung ke format Excel."
    },
    {
        col: "col-sm-6 col-lg-4",
        ikon: `<i class="bi bi-link-45deg fs-4"></i>`,
        judul: "Laporan Tautan & Revisi",
        deskripsi: "Pengumpulan laporan berbasis link terverifikasi lengkap dengan alur permintaan revisi."
    },
    {
        col: "col-sm-6 col-lg-4",
        ikon: `<i class="bi bi-megaphone fs-4"></i>`,
        judul: "Pengumuman Kelas Terpusat",
        deskripsi: "Informasi jadwal dan instruksi praktikum tersimpan rapi di kelas tanpa tenggelam di grup chat."
    },
    {
        col: "col-sm-6 col-lg-4",
        ikon: `<svg width="24" height="24" viewBox="0 0 960 960" fill="currentColor"><path d="M240,880Q207,880 183.5,856.5Q160,833 160,800L160,400Q160,367 183.5,343.5Q207,320 240,320L280,320L280,240Q280,157 338.5,98.5Q397,40 480,40Q563,40 621.5,98.5Q680,157 680,240L680,320L720,320Q753,320 776.5,343.5Q800,367 800,400L800,800Q800,833 776.5,856.5Q753,880 720,880L240,880ZM240,800L720,800L720,400L240,400L240,800ZM480,680Q513,680 536.5,656.5Q560,633 560,600Q560,567 536.5,543.5Q513,520 480,520Q447,520 423.5,543.5Q400,567 400,600Q400,633 423.5,656.5Q447,680 480,680ZM360,320L600,320L600,240Q600,190 565,155Q530,120 480,120Q430,120 395,155Q360,190 360,240L360,320Z"/></svg>`,
        judul: "Keamanan & Profil NIM/NIP",
        deskripsi: "Autentikasi Firebase, pemulihan kata sandi, dan pengelolaan identitas akademik NIM/NIP."
    }
];

document.getElementById("fitur-list").innerHTML = dataFitur.map(item => `
    <div class="${item.col}">
        <div class="card app-card ${item.featured ? 'bento-featured' : 'bg-cream'} h-100 rounded-4 p-3">
            <div class="card-body">
                <div class="d-inline-flex align-items-center justify-content-center ${item.featured ? 'cta-badge text-warning' : 'bg-forest-subtle text-forest'} rounded-3 p-3 mb-3">
                    ${item.ikon}
                </div>
                <h5 class="card-title fw-bold ${item.featured ? 'text-white' : 'text-dark-forest'}">${item.judul}</h5>
                <p class="card-text ${item.featured ? 'text-white-50' : 'text-muted-forest'} small mb-0">${item.deskripsi}</p>
            </div>
        </div>
    </div>
`).join("");

// 4. Daftar Teknologi & Tim
const daftarTeknologi = [
    "Android SDK (minSdk 30 / Android 11, targetSdk 34)",
    "Kotlin 1.9.0",
    "XML + ViewBinding",
    "Material Components 1.13.0 (Light)",
    "ViewModel & LiveData MVVM",
    "Kotlin Coroutines",
    "Firebase Authentication",
    "Cloud Firestore + Security Rules v2",
    "XlsxWriter (ZipOutputStream)"
];

const dataTim = [
    { kode: "P1", nama: "Nama Anggota Tim 1", job: "Arsitektur Proyek, Skema Firestore & Fase Fondasi" },
    { kode: "P2", nama: "Nama Anggota Tim 2", job: "Autentikasi, Profil, Kelas, Anggota & Modul" },
    { kode: "P3", nama: "Nama Anggota Tim 3", job: "Sesi Presensi, Pengumpulan Laporan, Penilaian & Rekap" },
    { kode: "P4", nama: "Nama Anggota Tim 4", job: "Skenario Uji Kualitas (QA), Uji Perangkat, Dokumentasi & Web Demo" }
];

document.getElementById("tech-list").innerHTML = daftarTeknologi.map(tech => `
    <span class="badge bg-cream text-dark-forest border px-3 py-2 rounded-pill fw-semibold tech-pill">
        ${tech}
    </span>
`).join("");

document.getElementById("tim-list").innerHTML = dataTim.map(anggota => `
    <div class="col-sm-6 col-lg-3">
        <div class="card app-card bg-cream h-100 rounded-4 p-3">
            <div class="card-body">
                <span class="badge bg-forest text-white fw-bold mb-2">${anggota.kode}</span>
                <h6 class="card-title fw-bold text-dark-forest mb-2">${anggota.nama}</h6>
                <p class="card-text text-muted-forest small mb-0">${anggota.job}</p>
            </div>
        </div>
    </div>
`).join("");

// 5. Animasi Scroll Reveal
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal-up").forEach(el => observer.observe(el));