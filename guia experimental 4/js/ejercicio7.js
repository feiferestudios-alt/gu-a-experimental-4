function minusInicial_for() {
    let texto = prompt("Ingrese el texto:");
    let total = 0;

    for (let i = 0; i < texto.length; i++) {

        let actualEsLetra =
            (texto[i] >= "A" && texto[i] <= "Z") ||
            (texto[i] >= "a" && texto[i] <= "z");

        let anteriorLetra = false;
        if (i > 0) {
            let a = texto[i - 1];
            if ((a >= "A" && a <= "Z") || (a >= "a" && a <= "z")) {
                anteriorLetra = true;
            }
        }

        if (
            actualEsLetra === true &&
            anteriorLetra === false &&
            (texto[i] >= "a" && texto[i] <= "z")
        ) {
            total++;
        }
    }

    alert("Palabras con minúscula inicial (for): " + total);
}

function minusInicial_while() {
    let texto = prompt("Ingrese el texto:");
    let total = 0;
    let i = 0;

    while (i < texto.length) {

        let actualEsLetra =
            (texto[i] >= "A" && texto[i] <= "Z") ||
            (texto[i] >= "a" && texto[i] <= "z");

        let anteriorLetra = false;
        if (i > 0) {
            let a = texto[i - 1];
            if ((a >= "A" && a <= "Z") || (a >= "a" && a <= "z")) {
                anteriorLetra = true;
            }
        }

        if (
            actualEsLetra === true &&
            anteriorLetra === false &&
            (texto[i] >= "a" && texto[i] <= "z")
        ) {
            total++;
        }

        i++;
    }

    alert("Palabras con minúscula inicial (while): " + total);
}
