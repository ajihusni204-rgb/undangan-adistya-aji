// --- KONTROL LAYAR PEMBUKA DAN MUSIK ---
document.addEventListener('DOMContentLoaded', (event) => {
    const openingScreen = document.getElementById('opening-screen');
    const openButton = document.getElementById('open-button');
    const backgroundMusic = document.getElementById('background-music');
    const undanganKontainer = document.querySelector('.undangan-kontainer');

    openButton.addEventListener('click', () => {
        // 1. Coba Putar Musik
        // backgroundMusic.play() mengembalikan Promise, handle error jika browser memblokir.
        backgroundMusic.play().catch(error => {
            console.warn("Autoplay diblokir oleh browser. Musik tidak dapat diputar otomatis.", error);
        });

        // 2. Sembunyikan Layar Pembuka dengan efek fade out
        openingScreen.style.opacity = '0';
        
        // 3. Tampilkan Konten Utama Undangan dan hapus layar pembuka dari DOM
        setTimeout(() => {
            openingScreen.style.display = 'none';
            undanganKontainer.style.display = 'block';
            
            // Opsional: Setelah konten muncul, segera mulai hitungan mundur
            startCountdown();
            
        }, 1000); // Durasi harus sama dengan transisi opacity di CSS (1s)
    });
});

// --- FUNGSI HITUNGAN MUNDUR (DIISOLASI) ---
function startCountdown() {
    // Tanggal pernikahan kamu (format: "Bulan Hari, Tahun Jam:Menit:Detik")
    const weddingDate = new Date("March 26, 2026 10:00:00").getTime();

    // Perbarui hitungan mundur setiap 1 detik
    const countdown = setInterval(function() {
        const now = new Date().getTime();
        const distance = weddingDate - now;

        // Hitung hari, jam, menit, dan detik
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Tampilkan di halaman HTML
        document.getElementById("countdown").innerHTML = 
            `<span class="countdown-value">${days}</span> Hari ` +
            `<span class="countdown-value">${hours}</span> Jam ` +
            `<span class="countdown-value">${minutes}</span> Menit ` +
            `<span class="countdown-value">${seconds}</span> Detik `;

        // Jika hitungan mundur selesai
        if (distance < 0) {
            clearInterval(countdown);
            document.getElementById("countdown").innerHTML = "Kami Telah Menikah!";
        }
    }, 1000);
}

// --- FUNGSI CONFETTI ---
function createConfetti() {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.animationDuration = Math.random() * 3 + 2 + "s";
    confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 70%)`;
    confetti.style.animationDelay = -Math.random() * 2 + "s";
    
    document.body.appendChild(confetti);

    // Hapus confetti setelah selesai animasi
    confetti.addEventListener("animationend", () => {
        confetti.remove();
    });
}

// Tambahkan confetti secara berkala
setInterval(createConfetti, 500);

// Tambahkan confetti yang padat di awal (tapi akan dimulai setelah halaman dimuat)
for (let i = 0; i < 30; i++) {
    createConfetti();
}