function invertir_for() {
    let texto = prompt("Ingrese el texto:");
    let nuevo = "";

    for (let i = texto.length - 1; i >= 0; i--) {
        nuevo += texto[i];
    }

    alert("Invertido (for): " + nuevo);
}

function invertir_while() {
    let texto = prompt("Ingrese el texto:");
    let nuevo = "";
    let i = texto.length - 1;

    while (i >= 0) {
        nuevo += texto[i];
        i--;
    }

    alert("Invertido (while): " + nuevo);
}
