function contarConsonantes_for() {
    let texto = prompt("Ingrese el texto:");
    let vocales = "aeiouAEIOU";
    let total = 0;

    for (let i = 0; i < texto.length; i++) {
        let c = texto[i];

        // Verificamos si es letra
        let esLetra = 
            (c >= "A" && c <= "Z") || 
            (c >= "a" && c <= "z");

        // verificar si es vocal
        let esVocal = false;
        for (let j = 0; j < vocales.length; j++) {
            if (c === vocales[j]) {
                esVocal = true;
            }
        }

        // si es letra y no vocal → consonante
        if (esLetra === true && esVocal === false) {
            total++;
        }
    }

    alert("Consonantes (for): " + total);
}

function contarConsonantes_while() {
    let texto = prompt("Ingrese el texto:");
    let vocales = "aeiouAEIOU";
    let total = 0;
    let i = 0;

    while (i < texto.length) {
        let c = texto[i];

        let esLetra = 
            (c >= "A" && c <= "Z") || 
            (c >= "a" && c <= "z");

        let esVocal = false;
        let j = 0;

        while (j < vocales.length) {
            if (c === vocales[j]) {
                esVocal = true;
            }
            j++;
        }

        if (esLetra === true && esVocal === false) {
            total++;
        }

        i++;
    }

    alert("Consonantes (while): " + total);
}
