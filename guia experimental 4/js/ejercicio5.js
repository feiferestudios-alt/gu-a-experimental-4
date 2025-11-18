function contarDigitos_for() {
    let texto = prompt("Ingrese el texto:");
    let total = 0;

    for (let i = 0; i < texto.length; i++) {

        // Si está entre '0' y '9'
        if (texto[i] >= "0" && texto[i] <= "9") {
            total++;
        }
    }

    alert("Dígitos (for): " + total);
}

function contarDigitos_while() {
    let texto = prompt("Ingrese el texto:");
    let total = 0;
    let i = 0;

    while (i < texto.length) {
        if (texto[i] >= "0" && texto[i] <= "9") {
            total++;
        }
        i++;
    }

    alert("Dígitos (while): " + total);
}
