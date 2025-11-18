function pares_for() {
    let texto = prompt("Ingrese el texto:");
    let total = 0;

    for (let i = 0; i < texto.length; i += 2) {
        total++;
    }

    alert("Caracteres en índices pares (for): " + total);
}


function pares_while() {
    let texto = prompt("Ingrese el texto:");
    let total = 0;
    let i = 0;

    while (i < texto.length) {
        total++;
        i += 2;
    }

    alert("Caracteres en índices pares (while): " + total);
}
