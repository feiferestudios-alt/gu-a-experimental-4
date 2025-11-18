function contarCaracter_for() {
    let texto = prompt("Ingrese el texto:");
    let c = prompt("Ingrese el carácter:");
    let total = 0;

    for (let i = 0; i < texto.length; i++) {
        if (texto[i] === c) {
            total++;
        }
    }

    alert("El carácter aparece (for): " + total);
}

function contarCaracter_while() {
    let texto = prompt("Ingrese el texto:");
    let c = prompt("Ingrese el carácter:");
    let total = 0;
    let i = 0;

    while (i < texto.length) {
        if (texto[i] === c) {
            total++;
        }
        i++;
    }

    alert("El carácter aparece (while): " + total);
}
