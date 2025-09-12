// latihan
//1. buatlah perulangan yang menampilkan bilangan ganjil
//2. buatlah perulangan yang menmapilkan bilangan genap
//3. buatlah perulangan yang menmapilkan nama-nama teman kalian dari array

// 4.bintang pola 5 kebawah
// *
// *
// *
// *
// *

// 5. bintang pola kotak persegi
// *****
// //6. bintang pola segitiga menurun
// *
// **
// ***
// ****
// *****
// //7. bintang pola segitiga terbalik keatas
// *****
// ****
// ***
// **
// *

// jawaban
//no.1
console.log ("bilangan ganjil");
for (let i = 1; i <= 20; i++) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}

//no.2
console.log("bilangan genap");
for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

//no.3
console.log("nama kawan");
let kawan = ["andre", "fahri", "zikri", "fadli"];
for (let item of kawan) {
    console.log("ini teman saya " + item);
}

// no.4
console.log("bintang 1");
for (let i = 1; i <= 5; i++) {
    console.log("*");
}

// no.5
console.log("kotak persegi");
for (let a = 1; a<= 5; a++) {
    console.log("*****");
}

// no.6
console.log("bintang kebawah");
for (let i = 1; i <= 5; i++) {
    let bintang = "";
    for (let j = 1; j <= i; j++) {
        bintang += "*";
    }
    console.log(bintang);
}

// no.7
console.log("bintang keatas");
for (let i = 5; i >= 1; i--) {
    let bintang = "";
    for (let j = 1; j <= i; j++) {
        bintang += "*";
    }
    console.log(bintang);
}

