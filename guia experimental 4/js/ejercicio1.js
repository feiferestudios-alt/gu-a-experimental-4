function contarPalabras_for() {
    let texto = prompt("Ingrese el texto:");
    let palabras = 0;

    for (let i = 0; i < texto.length; i++) {

        // Verificar si el caracter actual es letra
        let actualEsLetra = (
            (texto[i] >= "A" && texto[i] <= "Z") ||
            (texto[i] >= "a" && texto[i] <= "z")
        );

        // Verificar si el caracter anterior es letra
        // Si i=0, no hay anterior, entonces false
        let anteriorLetra = false;
        if (i > 0) {
            let ant = texto[i - 1];
            if ((ant >= "A" && ant <= "Z") || (ant >= "a" && ant <= "z")) {
                anteriorLetra = true;
            }
        }

        // Si la letra actual es letra y antes NO había una letra
        // entonces inicia una palabra
        if (actualEsLetra === true && anteriorLetra === false) {
            palabras++;
        }
    }

    alert("Palabras (for): " + palabras);
}

function contarPalabras_while() {
    let texto = prompt("Ingrese el texto:");
    let palabras = 0;
    let i = 0;

    while (i < texto.length) {

        // Verificar si el caracter actual es letra
        let actualEsLetra = (
            (texto[i] >= "A" && texto[i] <= "Z") ||
            (texto[i] >= "a" && texto[i] <= "z")
        );

        // Verificar si el caracter anterior era letra
        let anteriorLetra = false;
        if (i > 0) {
            let ant = texto[i - 1];
            if ((ant >= "A" && ant <= "Z") || (ant >= "a" && ant <= "z")) {
                anteriorLetra = true;
            }
        }

        // Inicia una palabra
        if (actualEsLetra === true && anteriorLetra === false) {
            palabras++;
        }

        i++;
    }

    alert("Palabras (while): " + palabras);
}

debugger
//contarPalabras_for();
contarPalabras_while();