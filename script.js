// ====== DATA DUMMY INTERNAL (LEVEL 5: SMART SCHEDULE) ======
const databaseJadwal = [
    { hari: "Senin", jam: "08:00 - 10:30", matkul: "Sistem Informasi Akuntansi", ruang: "Lab Komputer 2" },
    { hari: "Selasa", jam: "10:45 - 13:15", matkul: "Pemrograman Web Mobile", ruang: "Ruang R.302" },
    { hari: "Rabu", jam: "13:30 - 16:00", matkul: "Basis Data Akuntansi", ruang: "Lab Komputer 1" },
    { hari: "Kamis", jam: "08:00 - 10:30", matkul: "Etika Profesi TI", ruang: "Ruang R.201" },
    { hari: "Jumat", jam: "09:00 - 11:30", matkul: "Kewirausahaan Tehnologi", ruang: "Aula Smart" }
];

const daftarHariInggris = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

// ====== INITIALIZER SAAT HALAMAN DIMUAT ======
document.addEventListener("DOMContentLoaded", () => {
    // 1. Jalankan Simulasi Splash Screen Premium (Hilang setelah 2.5 Detik)
    setTimeout(() => {
        navigateTo('login-page');
    }, 2500);

    // 2. Set Informasi Tanggal & Hari secara Realtime di Dashboard
    initDashboardTime();

    // 3. Render Jadwal Pintar (Level 5)
    renderSmartSchedule();
});

// ====== LEVEL 3: NAVIGATION ANTAR LAYER UTAMA ======
function navigateTo(screenId) {
    // Sembunyikan semua layar
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    // Tampilkan layar target
    document.getElementById(screenId).classList.add('active');
}

// ====== LEVEL 4: SPA BOTTOM NAV SYSTEM ======
function changePage(pageId) {
    // Sembunyikan semua section halaman di dalam shell
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    // Tampilkan halaman aktif yang dituju
    document.getElementById(`page-${pageId}`).classList.add('active');

    // Update status indikator active pada Bottom Navigation
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => item.classList.remove('active'));

    // Map index tombol untuk kecocokan kelas aktif
    const mapping = { 'dashboard': 0, 'jadwal': 1, 'tugas': 2, 'profil': 3 };
    if (mapping[pageId] !== undefined) {
        navItems[mapping[pageId]].classList.add('active');
    }
}

// ====== FITUR UTALITAS WAKTU DASHBOARD ======
function initDashboardTime() {
    const waktuSekarang = new Date();
    const namaHariHariIni = daftarHariInggris[waktuSekarang.getDay()];
    
    const opsiFormat = { year: 'numeric', month: 'long', day: 'numeric' };
    const tanggalFormatIndo = waktuSekarang.toLocaleDateString('id-ID', opsiFormat);

    document.getElementById('day-now').innerText = namaHariHariIni;
    document.getElementById('date-now').innerText = tanggalFormatIndo;
}

// ====== LEVEL 5: DATA RENDERING & AUTOMATIC HIGHLIGHT ======
function renderSmartSchedule() {
    const scheduleListContainer = document.getElementById('schedule-list');
    if (!scheduleListContainer) return;

    const hariIni = daftarHariInggris[new Date().getDay()]; // Deteksi hari saat ini (e.g., "Selasa")
    scheduleListContainer.innerHTML = "";

    databaseJadwal.forEach(item => {
        const isToday = item.hari === hariIni; // Cek kecocokan hari untuk highlight
        
        const cardNode = document.createElement('div');
        // Jika cocok hari ini, sematkan kelas CSS khusus: 'today-highlight'
        cardNode.className = `schedule-card ${isToday ? 'today-highlight' : ''}`;

        cardNode.innerHTML = `
            <div class="sched-header">
                <span class="sched-time">⏱️ ${item.jam}</span>
                <span class="sched-tag">${item.hari} ${isToday ? '(Hari Ini)' : ''}</span>
            </div>
            <h4 class="sched-title">${item.matkul}</h4>
            <div class="sched-footer">
                <span>📍 ${item.ruang}</span>
                <span>👤 Iin, M.Kom</span>
            </div>
        `;
        scheduleListContainer.appendChild(cardNode);
    });
}