function agregar_for() {
    let texto = prompt("Ingrese el texto:");
    let extra = prompt("Ingrese el texto adicional:");

    // Agregar al inicio y al final
    let inicio = extra + " " + texto;
    let final = texto + " " + extra;

    alert("Inicio (for): " + inicio);
    alert("Final (for): " + final);
}

function agregar_while() {
    let texto = prompt("Ingrese el texto:");
    let extra = prompt("Ingrese el texto adicional:");

    let inicio = extra + " " + texto;
    let final = texto + " " + extra;

    alert("Inicio (while): " + inicio);
    alert("Final (while): " + final);
}
