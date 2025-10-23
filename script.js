// Dapatkan elemen H1 (judul) dan tombol dari HTML menggunakan ID mereka
const judulElement = document.getElementById('judul');
const tombolUbah = document.getElementById('tombolUbah');

// Definisikan fungsi yang akan dijalankan saat tombol diklik
function ubahWarnaJudul() {
    // Array berisi beberapa pilihan warna
    const warna = ['#ff6347', '#4682b4', '#3cb371', '#dda0dd', '#ffa500'];
    
    // Pilih warna acak dari array
    const warnaAcak = warna[Math.floor(Math.random() * warna.length)];
    
    // Terapkan warna acak ke properti 'color' dari elemen judul
    judulElement.style.color = warnaAcak;
}

// Tambahkan "event listener" ke tombol. Saat tombol diklik, jalankan fungsi ubahWarnaJudul.
tombolUbah.addEventListener('click', ubahWarnaJudul);