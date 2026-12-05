function calcularTotal(carrito) {
    return carrito.reduce((total, producto) => {
        return total + producto.precio;
    }, 0);
}

function calcularDescuento(total,porcentaje){
    return total - (total*porcentaje/100);
}

module.exports = { 
    calcularTotal, 
    calcularDescuento
 };