function comprar(producto) {
    let mensaje = `Hola, quiero pedir: ${producto}`;

    // 👉 Cambia TU_NUMERO por tu número real:
    let numero = "TU_NUMERO";

    window.open("https://wa.me/521" + numero + "?text=" + encodeURIComponent(mensaje), "_blank");
}
