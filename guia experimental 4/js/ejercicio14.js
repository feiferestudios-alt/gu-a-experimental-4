function impares_for() {
    let texto = prompt("Ingrese el texto:");
    let total = 0;

    for (let i = 1; i < texto.length; i += 2) {
        total++;
    }

    alert("Caracteres en índices impares (for): " + total);
}

function impares_while() {
    let texto = prompt("Ingrese el texto:");
    let total = 0;
    let i = 1;

    while (i < texto.length) {
        total++;
        i += 2;
    }

    alert("Caracteres en índices impares (while): " + total);
}
