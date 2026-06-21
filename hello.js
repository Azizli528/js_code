// 3. ternary operator Tapşırığı — Endirim Hesabı
// Məhsul qiyməti:
// JavaScript
// let price = 120;
// Əgər qiymət 100 və ya daha çoxdursa:
// 20% endirim tətbiq et.
// Əks halda:
// qiyməti dəyişmə.

let price = +prompt("Mehsul qiymeti daxil et:");
let endirim = price - price * 20 / 100 ;
price >= 100 ? console.log(endirim) : console.log(`Qiymeti deyisme, ${price} qalsin.`) ;
