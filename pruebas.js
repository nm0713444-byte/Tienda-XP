const assert = require('node:assert');
const {
    validarCorreo,
    validarContrasena
} = require('./validaciones');
const {calcularTotal, calcularDescuento} = require('./carrito')

// Pruebas del correo
assert.strictEqual(validarCorreo('usuario@gmail.com'), true);
assert.strictEqual(validarCorreo('usuariogmail.com'), false);

// Pruebas del carrito
assert.strictEqual(
    calcularTotal([
        { nombre: "Audífonos", precio: 450 },
        { nombre: "Teclado", precio: 650 }
    ]),
    1100
);

assert.strictEqual(calcularTotal([]), 0);

// Pruebas de contraseña
assert.strictEqual(validarContrasena('12345678'), true);
assert.strictEqual(validarContrasena('1234'), false);

//Pruebas de descuento
assert.strictEqual(calcularDescuento(1000,10),900);

assert.strictEqual(calcularDescuento(1000,0),1000);

assert.strictEqual(calcularDescuento(1000,100),0);

console.log('¡Todas las pruebas pasaron!');