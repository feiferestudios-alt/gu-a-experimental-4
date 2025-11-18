function contarSignos_for() {
    let texto = prompt("Ingrese el texto:");
    let signos = ".,;:!?¿¡\"";
    let total = 0;

    for (let i = 0; i < texto.length; i++) {

        // Revisar si cada caracter coincide con algún signo
        for (let j = 0; j < signos.length; j++) {
            if (texto[i] === signos[j]) {
                total++;
            }
        }
    }

    alert("Signos de puntuación (for): " + total);
}

function contarSignos_while() {
    let texto = prompt("Ingrese el texto:");
    let signos = ".,;:!?¿¡\"";
    let total = 0;
    let i = 0;

    while (i < texto.length) {
        let j = 0;

        // Comparar con cada signo
        while (j < signos.length) {
            if (texto[i] === signos[j]) {
                total++;
            }
            j++;
        }

        i++;
    }

    alert("Signos de puntuación (while): " + total);
}
