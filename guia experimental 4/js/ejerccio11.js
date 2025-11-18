function buscar_for() {
    let texto = prompt("Ingrese el texto:");
    let palabra = prompt("Ingrese la palabra a buscar:");
    let existe = false;

    for (let i = 0; i < texto.length; i++) {

        let coincide = true;

        // comparar letra por letra
        for (let j = 0; j < palabra.length; j++) {
            if (texto[i + j] !== palabra[j]) {
                coincide = false;
            }
        }

        if (coincide === true) {
            existe = true;
        }
    }

    alert(existe === true ? "Sí existe" : "No existe");
}

function buscar_while() {
    let texto = prompt("Ingrese el texto:");
    let palabra = prompt("Ingrese la palabra a buscar:");
    let existe = false;
    let i = 0;

    while (i < texto.length) {
        let coincide = true;
        let j = 0;

        while (j < palabra.length) {
            if (texto[i + j] !== palabra[j]) {
                coincide = false;
            }
            j++;
        }

        if (coincide === true) {
            existe = true;
        }

        i++;
    }

    alert(existe === true ? "Sí existe" : "No existe");
}

