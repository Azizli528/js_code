// Task1:
// Növbəti maaş gününü hesabla
// Şərtlər:
// Maaş hər ayın 15-i verilir.
// Əgər 15-i həftəsonuna düşərsə, əvvəlki iş günü seçilir.

function novbetiMaasGununuHesabla() {
    let bugun = new Date();
    let cariIl = bugun.getFullYear();
    let cariAy = bugun.getMonth(); 

    let maasGunu = new Date(cariIl, cariAy, 15);

    if (bugun.getDate() >= 15) {
        maasGunu.setMonth(cariAy + 1);
    }

    let hefteninGunu = maasGunu.getDay();

    if (hefteninGunu === 6) { 
        maasGunu.setDate(maasGunu.getDate() - 1);
    } else if (hefteninGunu === 0) { 
        maasGunu.setDate(maasGunu.getDate() - 2);
    }

    let il = maasGunu.getFullYear();
    let ay = String(maasGunu.getMonth() + 1).padStart(2, '0');
    let gun = String(maasGunu.getDate()).padStart(2, '0');

    return `${il}-${ay}-${gun}`;
}

console.log("Növbəti maaş günü:", novbetiMaasGununuHesabla());
