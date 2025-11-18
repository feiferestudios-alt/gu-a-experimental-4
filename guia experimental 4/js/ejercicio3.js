function contarVocales_for() {
    let texto = prompt("Ingrese el texto:");
    let vocales = "aeiouAEIOU";
    let total = 0;

    for (let i = 0; i < texto.length; i++) {

        // comparo con cada vocal
        for (let j = 0; j < vocales.length; j++) {
            if (texto[i] === vocales[j]) {
                total++;
            }
        }
    }

    alert("Vocales (for): " + total);
}

function contarVocales_while() {
    let texto = prompt("Ingrese el texto:");
    let vocales = "aeiouAEIOU";
    let total = 0;
    let i = 0;

    while (i < texto.length) {
        let j = 0;

        // revisar si coincide con una vocal
        while (j < vocales.length) {
            if (texto[i] === vocales[j]) {
                total++;
            }
            j++;
        }

        i++;
    }

    alert("Vocales (while): " + total);
}
