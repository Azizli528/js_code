// 2. switch case Tapşırığı — Fəsilə görə Aylar
// İstifadəçidən fəsil daxil et:
// "yay" → İyun, İyul, Avqust
// "qış" → Dekabr, Yanvar, Fevral
// "yaz" → Mart, Aprel, May
// "payız" → Sentyabr, Oktyabr, Noyabr
// Əgər səhv daxil edilərsə:
// JavaScript
// "Belə fəsil yoxdur"

let Aylar = prompt("Fesil daxil et:");

switch (Aylar) {
    case "yay":
        console.log("İyun, İyul, Avqust");
        break;
    case "qis" :
        console.log("Dekabr, Yanvar, Fevral");
        break;
    
    case "yaz" :
        console.log("Mart, Aprel, May");
        break;
    case "payiz" :
        console.log("Sentyabr, Oktyabr, Noyabr");
        break;
    default :
    console.log("Bele fesil yoxdur.");
}