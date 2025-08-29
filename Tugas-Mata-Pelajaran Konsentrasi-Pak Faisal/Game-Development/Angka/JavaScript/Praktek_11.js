// perulangan/looping
// perulangan akan membantu kita mengeksekusi  kode yang berulang-ulang berappapun yang kita mau.ada lima macam bentuk perulangan diJavaScript.Secarta umum,perulangan ini dibagi 2 :
// yaitu:counted loop dan uncounted loop

// counted loop merupakan perulangan yang jelas dan sudah jelas jumlah banyak perulangan nya.
// sedangkan uncounted loop,merupakan perulangan yang tidak jelas berapa kali ia harus mengulang.

// perulangan yang termasuk dalam counted loop:
// -perulangan for
// -perulangan
// -perulangan repeat 

// perulangan yang termasuk dalam uncounted loop:
// -perulangan while 
// -perulangan Do/while

console.log(1);
console.log(2);
console.log(3);
console.log(4);
console.log(5);
// for loop
for (let a = 1; a <= 5; a++) {
    console.log("perulangan ke-" + a);
}
// while loop
// digunakan jika prulangan tergantung kondisi,dan kita belum tahu berapa kali kita akan mengulang
let c =1;
while (c <= 5) {
    console.log("angka:"+c);
    c++;
}

// DO...whileLOOP
// hampir sama dengan while,tetapi minimal satu kali dijalankan meskipun kondisi salah.
// let b = 6;
// do {
//     console.log("Angka:" +b);
//     b++;
// } while (b >=5);

let d = 6;
do {
    console.log("Angka:" +d);
    d++;
} while (d <=5);

// for..of  loop
// digunakan untuk mengisi ulang arrray

let buah= ["apel", "jeruk", "mangga", "pisang","anggur"];
for (let item of buah) {
    console.log("ini adalah buah" + item);
}

// for..in loop
// digunakan untuk mengisi ulang object
let mobil = {
    merk: "Toyota",
    model: "Avanza",
    tahun: 2020
};
for (let key in mobil) {
    console.log(key + ": " + mobil[key]);
}

let siswa = {
    nama: "Budi",
    umur: 20,
    kelas: "12 IPA"
};
for (let key in siswa) {
    console.log(key + ": " + siswa[key]);
}
let warna = ["merah", "hijau", "biru"];
for (let index in warna) {
    console.log("Warna " + index + ": " + warna[index]);
}

let hewan = {
    mamalia: "Kucing",   
    reptil: "Ular",
    burung: "Elang",    
    ikan: "Ikan Paus"
};
for (let jenis in hewan) {
    console.log(jenis + ": " + hewan[jenis]);
}









