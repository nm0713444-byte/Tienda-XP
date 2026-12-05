function calcularTotal(carrito) {
    return carrito.reduce((total, producto) => {
        return total + producto.precio;
    }, 0);
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { calcularTotal };
}

function calcularTotal(carrito) {
    return carrito.reduce((total, producto) => {
        return total + producto.precio;
    }, 0);
}

if (typeof module !== "undefined") {
    module.exports = { productos, calcularTotal };
}