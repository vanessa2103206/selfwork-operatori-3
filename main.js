// 1. Chiedo i due numeri all'utente tramite prompt
// Usiamo iNumber o parseFloat per convertire il testo inserito in veri numeri
let string1 = prompt("Inserisci il primo numero:");
let string2 = prompt("Inserisci il secondo numero:");

let num1 = parseFloat(string1);
let num2 = parseFloat(string2);

// 2. Eseguo i calcoli matematici richiesti
let somma = num1 + num2;
let sottrazione = num1 - num2;
let moltiplicazione = num1 * num2;
let divisione = num1 / num2;
let potenza = num1 ** num2;

// 3. Stampo i risultati in console usando la formattazione richiesta
console.log("Con i numeri da te scelti, i risultati delle operazioni sono:");
console.log("Somma: " + somma);
console.log("Sottrazione: " + sottrazione);
console.log("Moltiplicazione: " + moltiplicazione);
console.log("Divisione: " + divisione);
console.log("Potenza: " + potenza);
