function calcularTotal(carrito) {
    return carrito.reduce((total, producto) => {
        return total + producto.precio;
    }, 0);
}

function calcularDescuento(total, porcentaje) {
    const descuento = total * porcentaje / 100;
    return total - descuento;
}

module.exports = {
    calcularTotal,
    calcularDescuento
};