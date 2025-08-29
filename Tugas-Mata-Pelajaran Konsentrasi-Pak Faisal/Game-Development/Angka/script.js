
// Ambil elemen dari HTML
const waktuEl = document.getElementById("waktu");
const nyawaEl = document.getElementById("nyawa");
const tebakanInput = document.getElementById("tebakanInput");
const hasilEl = document.getElementById("hasil");
const skorEl = document.getElementById("skor");
const btnSubmit = document.getElementById("Masukkan");
const btnMainLagi = document.getElementById("Mainlagi");

// Variabel permainan
let angkaRahasia;
let waktu = 30;
let nyawa = 5;
let skor = 0;
let timer;
let highScore = localStorage.getItem("highScore") || 0;

// Tampilkan high score awal
skorEl.textContent = highScore;

// Fungsi mulai permainan
function mulaiGame() {
    angkaRahasia = Math.floor(Math.random() * 100) + 1;
    waktu = 30;
    nyawa = 5;
    skor = 0;
    waktuEl.textContent = waktu;
    nyawaEl.textContent = nyawa;
    hasilEl.textContent = "";
    tebakanInput.value = "";
    tebakanInput.disabled = false;
    btnSubmit.disabled = false;

    clearInterval(timer);
    timer = setInterval(() => {
        waktu--;
        waktuEl.textContent = waktu;
        if (waktu <= 0) {
            gameOver("Waktu habis!");
        }
    }, 1000);
}

// Fungsi cek tebakan
function cekTebakan() {
    const tebakan = parseInt(tebakanInput.value);

    if (isNaN(tebakan) || tebakan < 1 || tebakan > 100) {
        hasilEl.textContent = "Masukkan angka 1-100!";
        return;
    }

    if (tebakan === angkaRahasia) {
        hasilEl.textContent = "🎉 Benar! Kamu dapat 10 poin.";
        skor += 10;
        angkaRahasia = Math.floor(Math.random() * 100) + 1;
        tebakanInput.value = "";
    } else if (tebakan > angkaRahasia) {
        hasilEl.textContent = "Terlalu besar!";
        nyawa--;
    } else {
        hasilEl.textContent = "Terlalu kecil!";
        nyawa--;
    }

    nyawaEl.textContent = nyawa;

    if (nyawa <= 0) {
        gameOver("Nyawa habis!");
    }
}

// Fungsi game over
function gameOver(pesan) {
    clearInterval(timer);
    hasilEl.textContent = pesan + ` Skor: ${skor}`;
    tebakanInput.disabled = true;
    btnSubmit.disabled = true;

    if (skor > highScore) {
        highScore = skor;
        localStorage.setItem("highScore", highScore);
        skorEl.textContent = highScore;
    }
}

// Event listener tombol
btnSubmit.addEventListener("click", cekTebakan);
btnMainLagi.addEventListener("click", mulaiGame);

// Mulai pertama kali
mulaiGame();
