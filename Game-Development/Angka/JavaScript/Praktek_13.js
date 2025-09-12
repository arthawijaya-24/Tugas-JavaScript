// === Sturktur Data JavaScript === //
// == Struktur data adakah cara kita menyimoan dan mengatur data == //
// contoh : rak buku, lemari, atau daftar antrian //

// == struktur data javascript terdiri dari 2 yaitu == //
// 1. Array //
// 2. Object //

// === Array === //
// == Array adalah stuktur data yang digunakan untuk menyimpan sekumpulan data dalam saatu variable == //
// Contoh : Daftar Nama, daftar angka, daftar barang
// index array dimulai dari 0
var hewan = ['Ayam', 'Bebek', 'Kambing']
let teman = ['Zikri', 'Fadli', 'Fadel', 'Fahri']

// Ini adalah cara menambahkan data di sebuah array
teman.push("rahman");
console.log(teman)

// ini adalah cara menghapus data di sebuah array
teman.pop("Fadel");
console.log(teman);

// ini adalah cara menghapus tanpa menggunakan lifo sesuai dengan urutan index dan jumlah data
teman.splice(2,2);
console.log(teman);

// array filter adalah digunakan untuk memfilter apa saja yang akan ditampilkan dalam sebuah array

genap = angka.filter((item) =>{
    return item  % 2 === 0
});
console.log(genap)
ganjil = angka.filter((item) =>{
    return item  % 2 !== 0
});
console.log(ganjil);

// metode include dalam javascript
let buah = ['rambutan', 'mangga', 'pisang', 'semangka']
var cek = buah.includes('mangga');
// jika kita membuat console log nya nama let maka yang muncull semua
console.log(buah);
// jika kita membuat console log nya nama var maka yang muncull true or false
console.log(cek);
// menghapus rambutan dan mangga
buah.splice(0,2)
console.log(buah);



