// 1. CONTAR PALABRAS
function contarPalabras_for() {
    let t = prompt("Ingrese texto:");
    let palabras = 0;

    for (let i = 0; i < t.length; i++) {

        let letraActual = 0;
        if ((t[i] >= "A" && t[i] <= "Z") || (t[i] >= "a" && t[i] <= "z"))
            letraActual = 1;

        let anteriorLetra = 0;
        if (i > 0) {
            let a = t[i - 1];
            if ((a >= "A" && a <= "Z") || (a >= "a" && a <= "z"))
                anteriorLetra = 1;
        }

        if (letraActual === 1 && anteriorLetra === 0)
            palabras++;
    }

    alert("Palabras (for): " + palabras);
}

function contarPalabras_while() {
    let t = prompt("Ingrese texto:");
    let palabras = 0;
    let i = 0;

    while (i < t.length) {

        let letraActual = 0;
        if ((t[i] >= "A" && t[i] <= "Z") || (t[i] >= "a" && t[i] <= "z"))
            letraActual = 1;

        let anteriorLetra = 0;
        if (i > 0) {
            let a = t[i - 1];
            if ((a >= "A" && a <= "Z") || (a >= "a" && a <= "z"))
                anteriorLetra = 1;
        }

        if (letraActual === 1 && anteriorLetra === 0)
            palabras++;

        i++;
    }

    alert("Palabras (while): " + palabras);
}

// 2. SIGNOS DE PUNTUACION
function signos_for() {
    let t = prompt("Ingrese texto:");
    let s = ".,;:!?¿¡\"";
    let total = 0;

    for (let i = 0; i < t.length; i++) {
        for (let j = 0; j < s.length; j++) {
            if (t[i] === s[j]) total++;
        }
    }

    alert("Signos (for): " + total);
}

function signos_while() {
    let t = prompt("Ingrese texto:");
    let s = ".,;:!?¿¡\"";
    let total = 0;
    let i = 0;

    while (i < t.length) {
        let j = 0;
        while (j < s.length) {
            if (t[i] === s[j]) total++;
            j++;
        }
        i++;
    }

    alert("Signos (while): " + total);
}

// 3. VOCALES
function vocales_for() {
    let t = prompt("Ingrese texto:");
    let v = "aeiouAEIOU";
    let total = 0;

    for (let i = 0; i < t.length; i++) {
        for (let j = 0; j < v.length; j++) {
            if (t[i] === v[j]) total++;
        }
    }

    alert("Vocales (for): " + total);
}

function vocales_while() {
    let t = prompt("Ingrese texto:");
    let v = "aeiouAEIOU";
    let total = 0;
    let i = 0;

    while (i < t.length) {
        let j = 0;
        while (j < v.length) {
            if (t[i] === v[j]) total++;
            j++;
        }
        i++;
    }

    alert("Vocales (while): " + total);
}

// 4. CONSONANTES
function consonantes_for() {
    let t = prompt("Ingrese texto:");
    let v = "aeiouAEIOU";
    let total = 0;

    for (let i = 0; i < t.length; i++) {

        let letra = 0;
        if ((t[i] >= "A" && t[i] <= "Z") || (t[i] >= "a" && t[i] <= "z"))
            letra = 1;

        let vocal = 0;
        for (let j = 0; j < v.length; j++) if (t[i] === v[j]) vocal = 1;

        if (letra === 1 && vocal === 0)
            total++;
    }

    alert("Consonantes (for): " + total);
}

function consonantes_while() {
    let t = prompt("Ingrese texto:");
    let v = "aeiouAEIOU";
    let total = 0;
    let i = 0;

    while (i < t.length) {

        let letra = 0;
        if ((t[i] >= "A" && t[i] <= "Z") || (t[i] >= "a" && t[i] <= "z"))
            letra = 1;

        let vocal = 0;
        let j = 0;
        while (j < v.length) {
            if (t[i] === v[j]) vocal = 1;
            j++;
        }

        if (letra === 1 && vocal === 0)
            total++;

        i++;
    }

    alert("Consonantes (while): " + total);
}

// 5. DIGITOS
function digitos_for() {
    let t = prompt("Ingrese texto:");
    let total = 0;

    for (let i = 0; i < t.length; i++) {
        if (t[i] >= "0" && t[i] <= "9")
            total++;
    }

    alert("Digitos (for): " + total);
}

function digitos_while() {
    let t = prompt("Ingrese texto:");
    let total = 0;
    let i = 0;

    while (i < t.length) {
        if (t[i] >= "0" && t[i] <= "9")
            total++;

        i++;
    }

    alert("Digitos (while): " + total);
}

// 6. PALABRAS QUE EMPIEZAN EN MAYUSCULA
function mayus_for() {
    let t = prompt("Ingrese texto:");
    let total = 0;

    for (let i = 0; i < t.length; i++) {

        let letra = 0;
        if ((t[i] >= "A" && t[i] <= "Z") || (t[i] >= "a" && t[i] <= "z"))
            letra = 1;

        let anterior = 0;
        if (i > 0) {
            let a = t[i - 1];
            if ((a >= "A" && a <= "Z") || (a >= "a" && a <= "z"))
                anterior = 1;
        }

        if (letra === 1 && anterior === 0 && (t[i] >= "A" && t[i] <= "Z"))
            total++;
    }

    alert("Palabras con mayuscula (for): " + total);
}

function mayus_while() {
    let t = prompt("Ingrese texto:");
    let total = 0;
    let i = 0;

    while (i < t.length) {

        let letra = 0;
        if ((t[i] >= "A" && t[i] <= "Z") || (t[i] >= "a" && t[i] <= "z"))
            letra = 1;

        let anterior = 0;
        if (i > 0) {
            let a = t[i - 1];
            if ((a >= "A" && a <= "Z") || (a >= "a" && a <= "z"))
                anterior = 1;
        }

        if (letra === 1 && anterior === 0 && (t[i] >= "A" && t[i] <= "Z"))
            total++;

        i++;
    }

    alert("Palabras con mayuscula (while): " + total);
}
// 7. PALABRAS QUE EMPIEZAN EN MINUCULA
function minus_for() {
    let t = prompt("Ingrese texto:");
    let total = 0;

    for (let i = 0; i < t.length; i++) {

        let letra = 0;
        if ((t[i] >= "A" && t[i] <= "Z") || (t[i] >= "a" && t[i] <= "z"))
            letra = 1;

        let anterior = 0;
        if (i > 0) {
            let a = t[i - 1];
            if ((a >= "A" && a <= "Z") || (a >= "a" && a <= "z"))
                anterior = 1;
        }

        if (letra === 1 && anterior === 0 && (t[i] >= "a" && t[i] <= "z"))
            total++;
    }

    alert("Palabras con minuscula (for): " + total);
}

function minus_while() {
    let t = prompt("Ingrese texto:");
    let total = 0;
    let i = 0;

    while (i < t.length) {

        let letra = 0;
        if ((t[i] >= "A" && t[i] <= "Z") || (t[i] >= "a" && t[i] <= "z"))
            letra = 1;

        let anterior = 0;
        if (i > 0) {
            let a = t[i - 1];
            if ((a >= "A" && a <= "Z") || (a >= "a" && a <= "z"))
                anterior = 1;
        }

        if (letra === 1 && anterior === 0 && (t[i] >= "a" && t[i] <= "z"))
            total++;

        i++;
    }

    alert("Palabras con minuscula (while): " + total);
}

// 8. PARRAFOS
function parrafos_for() {
    let t = prompt("Ingrese texto:");
    let total = 1;

    for (let i = 0; i < t.length; i++) {
        if (t[i] === "\n") total++;
    }

    alert("Parrafos (for): " + total);
}

function parrafos_while() {
    let t = prompt("Ingrese texto:");
    let total = 1;
    let i = 0;

    while (i < t.length) {
        if (t[i] === "\n") total++;
        i++;
    }

    alert("Parrafos (while): " + total);
}

// 9. INVERTIR TEXTO
function invertir_for() {
    let t = prompt("Ingrese texto:");
    let r = "";

    for (let i = t.length - 1; i >= 0; i--) {
        r = r + t[i];
    }

    alert("Invertido (for): " + r);
}

function invertir_while() {
    let t = prompt("Ingrese texto:");
    let r = "";
    let i = t.length - 1;

    while (i >= 0) {
        r = r + t[i];
        i--;
    }

    alert("Invertido (while): " + r);
}

// 10. BUSCAR PALABRA
function buscar_for() {
    let texto = prompt("Ingrese texto:");
    let palabra = prompt("Palabra a buscar:");
    let encontrado = 0;

    for (let i = 0; i < texto.length; i++) {
        let iguales = 1;
        for (let j = 0; j < palabra.length; j++) {
            if (texto[i + j] !== palabra[j]) iguales = 0;
        }
        if (iguales === 1) encontrado++;
    }

    alert("Aparece (for): " + encontrado);
}

function buscar_while() {
    let texto = prompt("Ingrese texto:");
    let palabra = prompt("Palabra a buscar:");
    let encontrado = 0;
    let i = 0;

    while (i < texto.length) {
        let iguales = 1;
        let j = 0;
        while (j < palabra.length) {
            if (texto[i + j] !== palabra[j]) iguales = 0;
            j++;
        }
        if (iguales === 1) encontrado++;
        i++;
    }

    alert("Aparece (while): " + encontrado);
}

// 11. PALABRAS CON +3 CONSONANTES
function mas3consonantes_for() {
    let t = prompt("Ingrese texto:");
    let v = "aeiouAEIOU";
    let total = 0;
    let consonantes = 0;
    let enpalabra = 0;

    for (let i = 0; i < t.length; i++) {

        let c = t[i];
        let letra = 0;
        if ((c >= "A" && c <= "Z") || (c >= "a" && c <= "z"))
            letra = 1;

        let vocal = 0;
        for (let j = 0; j < v.length; j++) if (c === v[j]) vocal = 1;

        if (letra === 1) {
            if (vocal === 0) consonantes++;
            enpalabra = 1;
        } else {
            if (enpalabra === 1 && consonantes > 3) total++;
            consonantes = 0;
            enpalabra = 0;
        }
    }

    if (enpalabra === 1 && consonantes > 3) total++;

    alert("Palabras >3 consonantes (for): " + total);
}

function mas3consonantes_while() {
    let t = prompt("Ingrese texto:");
    let v = "aeiouAEIOU";
    let total = 0;
    let consonantes = 0;
    let enpalabra = 0;
    let i = 0;

    while (i < t.length) {

        let c = t[i];
        let letra = 0;
        if ((c >= "A" && c <= "Z") || (c >= "a" && c <= "z"))
            letra = 1;

        let vocal = 0;
        let j = 0;
        while (j < v.length) {
            if (c === v[j]) vocal = 1;
            j++;
        }

        if (letra === 1) {
            if (vocal === 0) consonantes++;
            enpalabra = 1;
        } else {
            if (enpalabra === 1 && consonantes > 3) total++;
            consonantes = 0;
            enpalabra = 0;
        }

        i++;
    }

    if (enpalabra === 1 && consonantes > 3) total++;

    alert("Palabras >3 consonantes (while): " + total);
}

//PALÍNDROMO
function palindromo_for() {
    let t = prompt("Ingrese palabra:");
    let iguales = 1;

    for (let i = 0; i < t.length; i++) {
        if (t[i] !== t[t.length - 1 - i])
            iguales = 0;
    }

    if (iguales === 1) alert("Es palíndromo (for)");
    else alert("No es palíndromo (for)");
}

function palindromo_while() {
    let t = prompt("Ingrese palabra:");
    let iguales = 1;
    let i = 0;

    while (i < t.length) {
        if (t[i] !== t[t.length - 1 - i])
            iguales = 0;

        i++;
    }

    if (iguales === 1) alert("Es palíndromo (while)");
    else alert("No es palíndromo (while)");
}

//PALABRAS QUE TERMINAN EN VOCAL
function terminaVocal_for() {
    let t = prompt("Ingrese texto:");
    let v = "aeiouAEIOU";
    let total = 0;

    for (let i = 0; i < t.length; i++) {

        if (t[i] === " " || t[i] === "\n") {

            let ant = t[i - 1];
            let letra = 0;
            if ((ant >= "A" && ant <= "Z") || (ant >= "a" && ant <= "z"))
                letra = 1;

            let vocal = 0;
            for (let j = 0; j < v.length; j++) if (ant === v[j]) vocal = 1;

            if (letra === 1 && vocal === 1)
                total++;
        }
    }

    alert("Terminan en vocal (for): " + total);
}

function terminaVocal_while() {
    let t = prompt("Ingrese texto:");
    let v = "aeiouAEIOU";
    let total = 0;
    let i = 0;

    while (i < t.length) {

        if (t[i] === " " || t[i] === "\n") {

            let ant = t[i - 1];
            let letra = 0;
            if ((ant >= "A" && ant <= "Z") || (ant >= "a" && ant <= "z"))
                letra = 1;

            let vocal = 0;
            let j = 0;
            while (j < v.length) {
                if (ant === v[j]) vocal = 1;
                j++;
            }

            if (letra === 1 && vocal === 1)
                total++;
        }

        i++;
    }

    alert("Terminan en vocal (while): " + total);
}

// MAYÚSCULAS
function mayusculas_for() {
    let t = prompt("Ingrese texto:");
    let total = 0;

    for (let i = 0; i < t.length; i++) {
        if (t[i] >= "A" && t[i] <= "Z")
            total++;
    }

    alert("Mayusculas (for): " + total);
}

function mayusculas_while() {
    let t = prompt("Ingrese texto:");
    let total = 0;
    let i = 0;

    while (i < t.length) {
        if (t[i] >= "A" && t[i] <= "Z")
            total++;
        i++;
    }

    alert("Mayúsculas (while): " + total);
}

//MINUSCULAS
function minusculas_for() {
    let t = prompt("Ingrese texto:");
    let total = 0;

    for (let i = 0; i < t.length; i++) {
        if (t[i] >= "a" && t[i] <= "z")
            total++;
    }

    alert("Minusculas (for): " + total);
}

function minusculas_while() {
    let t = prompt("Ingrese texto:");
    let total = 0;
    let i = 0;

    while (i < t.length) {
        if (t[i] >= "a" && t[i] <= "z")
            total++;
        i++;
    }

    alert("Minusculas (while): " + total);
}
debugger ;
//contarPalabras_for();
//contarPalabras_while();
//signos_for();
signos_while();
//vocales_for();
//vocales_while();
//consonantes_for();
//consonantes_while();
//digitos_for();
//digitos_while();
//mayus_for();
//mayus_while();
//minus_for();
//minus_while();
//parrafos_for();
//parrafos_while();
//invertir_for();
//invertir_while();
//buscar_for();
//buscar_while();
//mas3consonantes_for();
//mas3consonantes_while();
//palindromo_for();
//palindromo_while();
//terminaVocal_for();
//terminaVocal_while();
//mayusculas_for();
//mayusculas_while();
//minusculas_for();
//minusculas_while();       