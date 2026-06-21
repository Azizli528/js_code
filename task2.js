// Task 2: 
// İki tarix arasındakı gün sayını tap.

function gunFerqiniTap(tarix1, tarix2) {
    const d1 = new Date(tarix1);
    const d2 = new Date(tarix2);

    const milisaniyeFerqi = Math.abs(d2 - d1);

    const birGunMilisaniye = 24 * 60 * 60 * 1000;

    const gunSayi = Math.floor(milisaniyeFerqi / birGunMilisaniye);

    return gunSayi;
}

const tarixA = "2026-06-01";
const tarixB = "2026-06-22";

console.log(`${tarixA} və ${tarixB} arasındakı gün sayı:`, gunFerqiniTap(tarixA, tarixB)); 
