// 1. if...else Tapşırığı — İmtahan Nəticəsi
// İstifadəçidən bal daxil et (0-100) və nəticəyə görə qiymət çıxart:
// 90+ → A
// 75-89 → B
// 60-74 → C
// 40-59 → D
// 0-39 → F
// Əgər bal düzgün deyilsə → "Yanlış bal daxil edilib"

let bal = +prompt("bal daxil edin (0-100) arasi:");
if (bal > 90 && bal <=100){
    console.log("A");
}
else if (bal >= 75 && bal <= 90){
    console.log("B");
}
else if (bal >= 60 && bal <= 74){
    console.log("C");
} 
else if (bal >= 40 && bal <= 59){
    console.log("D");
}
else if (bal >= 0 && bal <= 39){
    console.log("F");
}
else{
    console.log("Yanlis bal daxil edilib.");
}