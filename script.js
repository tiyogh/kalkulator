// Dapatkan semua elemen yang dibutuhkan
const layarKalkulator = document.querySelector('.layar-kalkulator');
const tombolAngka = document.querySelectorAll('.tombol-angka');
const tombolOperator = document.querySelectorAll('.tombol-operator');
const tombolHasil = document.querySelector('.tombol-hasil');
const tombolClear = document.querySelector('.tombol-clear');

// Variable untuk menyimpan data
let angkaPertama = '';
let operator = '';
let angkaKedua = '';

// Fungsi untuk menampilkan angka di layar
function tampilkanAngka(angka) {
  if (operator === '') {
    angkaPertama += angka;
    layarKalkulator.value = angkaPertama;
  } else {
    angkaKedua += angka;
    layarKalkulator.value = angkaKedua;
  }
}

// Fungsi untuk memilih operator
function pilihOperator(op) {
  if (angkaPertama !== '') {
    operator = op;
    console.log(operator)
  }
}

// Fungsi untuk menghitung hasil
function hitungHasil() {
  let hasil = 0;
  const num1 = parseFloat(angkaPertama);
  const num2 = parseFloat(angkaKedua);

  if (operator === 'tambah') {
    hasil = num1 + num2;
  } else if (operator === 'kurang') {
    hasil = num1 - num2;
  } else if (operator === 'kali') {
    hasil = num1 * num2;
  } else if (operator === 'bagi') {
    hasil = num1 / num2;
  }

  layarKalkulator.value = hasil;
  // Reset variable untuk perhitungan selanjutnya
  angkaPertama = hasil;
  angkaKedua = '';
  operator = '';
}

// Fungsi untuk membersihkan kalkulator
function bersihkan() {
  angkaPertama = '';
  angkaKedua = '';
  operator = '';
  layarKalkulator.value = '';
}

// Tambahkan event listener untuk setiap tombol
tombolAngka.forEach(tombol => {
  tombol.addEventListener('click', () => tampilkanAngka(tombol.textContent));
});

tombolOperator.forEach(tombol => {
  tombol.addEventListener('click', () => pilihOperator(tombol.dataset.operator));
});

tombolHasil.addEventListener('click', hitungHasil);
tombolClear.addEventListener('click', bersihkan);
