const apartado1 = document.querySelector("#a1");

const apartado2 = document.querySelector("#a2");

const apartado3 = document.querySelector("#a3");

const apartado4 = document.querySelector("#a4");

const boton1 = document.querySelector("#btnA1")

const boton2 = document.querySelector("#btnA2")

const boton3 = document.querySelector("#btnA3")

const boton4 = document.querySelector("#btnA4")

function a1funcion() {
    let precio = 10;

    let cantidad = 5;

    let total = precio * cantidad

    cantidad++

    total = precio * cantidad

    apartado1.innerHTML = El precio es = ${precio}
}

boton1.addEventListener('click', a1funcion)

function a2funcion() {
    let edad = 20;

    let tieneCarnet
}

