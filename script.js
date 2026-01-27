document.getElementById("btnA1").addEventListener("click", apartado1);
document.getElementById("btnA2").addEventListener("click", apartado2);
document.getElementById("btnA3").addEventListener("click", apartado3);
document.getElementById("btnA4").addEventListener("click", apartado4);

function apartado1() {
    let precio = 10;
    let cantidad = 2;

    let totalInicial = precio * cantidad;

    cantidad++;
    let totalIncrementado = precio * cantidad;

    document.getElementById("a1").innerHTML = `
    <p>Precio: ${precio} €</p>
    <p>Cantidad inicial: 2</p>
    <p>Total inicial: ${totalInicial} €</p>
    <hr>
    <p>Cantidad tras incremento: ${cantidad}</p>
    <p>Nuevo total: ${totalIncrementado} €</p>
  `;
}

function apartado2() {
    let edad = 20;
    let tieneCarnet = true;

    let esMayorEdad = edad >= 18;
    let puedeConducir = esMayorEdad && tieneCarnet;

    document.getElementById("a2").innerHTML = `
    <p>Edad: ${edad}</p>
    <p>Mayor de edad: ${esMayorEdad}</p>
    <p>Tiene carnet: ${tieneCarnet}</p>
    <p>Puede conducir: ${puedeConducir}</p>
  `;
}

function apartado3() {
    let x = 5;
    let y = x++;

    let resultado1 = `
    <p>Usando x++</p>
    <p>x: ${x}</p>
    <p>y: ${y}</p>
  `;

    x = 5;
    y = ++x;

    let resultado2 = `
    <p>Usando ++x</p>
    <p>x: ${x}</p>
    <p>y: ${y}</p>
  `;

    let sinParentesis = 2 + 3 * 4;
    let conParentesis = (2 + 3) * 4;

    document.getElementById("a3").innerHTML = `
    ${resultado1}
    <hr>
    ${resultado2}
    <hr>
    <p>Expresión sin paréntesis (2 + 3 * 4): ${sinParentesis}</p>
    <p>Expresión con paréntesis ((2 + 3) * 4): ${conParentesis}</p>
  `;
}

function apartado4() {
    let texto = "El número es ";
    let numero = 10;

    let resultado = texto + numero;

    document.getElementById("a4").innerHTML = `
    <p>Resultado: ${resultado}</p>
    <p>Tipo del resultado: ${typeof resultado}</p>
  `;
}

