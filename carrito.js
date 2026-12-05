const productos = [
    { nombre: "Audífonos Bluetooth", precio: 450 },
    { nombre: "Teclado Gamer", precio: 650 },
    { nombre: "Mouse Inalámbrico", precio: 300 },
    { nombre: "Reloj Inteligente", precio: 850 },
    { nombre: "Parlante Bluetooth", precio: 550 },
    { nombre: "Cargador USB-C", precio: 250 }
];

function calcularTotal(carrito) {
    return carrito.reduce((total, producto) => {
        return total + producto.precio;
    }, 0);
}

if (typeof module !== "undefined") {
    module.exports = { productos, calcularTotal };
}