const assert = require('node:assert');
const {
    validarCorreo,
    validarContrasena
} = require('./validaciones');

// Pruebas del correo
assert.strictEqual(validarCorreo('usuario@gmail.com'), true);
assert.strictEqual(validarCorreo('usuariogmail.com'), false);

// Pruebas del carrito
const { productos, calcularTotal } = require('./carrito');

assert.strictEqual(productos.length, 6);

assert.strictEqual(
    calcularTotal([
        productos[0],
        productos[1]
    ]),
    1100
);

assert.strictEqual(calcularTotal([]), 0);

// Pruebas de contraseña
assert.strictEqual(validarContrasena('12345678'), true);
assert.strictEqual(validarContrasena('1234'), false);

console.log('¡Todas las pruebas pasaron!');