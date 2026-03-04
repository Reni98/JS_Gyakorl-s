// 1.feladat
// Hozz létre, egy homerseklet nevű tömböt,
//  kérj be 5 adatot a felhasználótól
//Viszont a konzolra, úgy kell kiírni, hogy ami korábban páros volt, ahhoz hozzá kell adni, 3 fokot.

// let homerseklet = []

// for (let i = 0; i < 5; i++){
//     let szam =Number(prompt("Adj meg egy számot:"))
//     homerseklet.push(szam)
// }
// let ujhomersekletek=[]
// for (let h=0;h < homerseklet.length;h++){
//     if(homerseklet[h] % 2 == 0){
//        let ujhomerseklet= homerseklet[h]+3
//         ujhomersekletek.push(ujhomerseklet)
        
//     }
//     else{
//         ujhomersekletek.push(homerseklet[h])
//     }

// }
// console.log(homerseklet);
// console.log(ujhomersekletek);

//2.feladat
//Kérjetek be a felhasznától szavakat, adjátok hozzá egy tömbhöz.
//Írjátok ki, hogy az adott szó milyen hosszú pl.: alma - 4
//Majd vizsgáljátok meg a szavak hosszát és adjátok össze őket. 
// let szavak =[]
// for (let i = 0; i < 3; i++){
//     let szo = prompt("Adj meg egy szót:")
//     szavak.push(szo)
// }
// let szohossza=0
// for (let sz=0;sz<szavak.length;sz++){
//     let hossz=szavak[sz].length
//     szohossza+=hossz
//     console.log(szavak[sz] + " - " + hossz);
    
// }
// console.log("A szavak össz hossza: "+ szohossza);

function veletlenSzamok(min,max){
    return Math.floor(Math.random() * (max-min +1)+min)
}
let szam=veletlenSzamok(1,100)

let szamok=[]
while (szamok.length!=szam){
    let veletlenszam=Math.floor(Math.random()*50)
    szamok.push(veletlenszam)
}
console.log(szamok);

//Melyik a legnagyobb és melyik a legkisebb szám a tömben?

// let maximum=Math.max(...szamok)
// console.log("Legnagyobb szám: " + maximum);
// let minimum=Math.min(...szamok)
// console.log("Legkisebb szám: " + minimum);

