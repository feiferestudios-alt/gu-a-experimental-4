function parrafos_for() {
    let texto = prompt("Ingrese el texto:");
    let total = 1; // cada salto de línea es un párrafo

    for (let i = 0; i < texto.length; i++) {
        if (texto[i] === "\n") {
            total++;
        }
    }

    alert("Párrafos (for): " + total);
}

function parrafos_while() {
    let texto = prompt("Ingrese el texto:");
    let total = 1;
    let i = 0;

    while (i < texto.length) {
        if (texto[i] === "\n") {
            total++;
        }
        i++;
    }

    alert("Párrafos (while): " + total);
}
