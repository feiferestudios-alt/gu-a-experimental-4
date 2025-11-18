function totalCaracteres_for() {
    let texto = prompt("Ingrese el texto:");
    let total = 0;

    for (let i = 0; i < texto.length; i++) {
        total++; // contar todo
    }

    alert("Total de caracteres (for): " + total);
}

function totalCaracteres_while() {
    let texto = prompt("Ingrese el texto:");
    let total = 0;
    let i = 0;

    while (i < texto.length) {
        total++;
        i++;
    }

    alert("Total de caracteres (while): " + total);
}
