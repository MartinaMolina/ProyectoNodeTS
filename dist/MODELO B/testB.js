"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TestB = void 0;
const cliente_1 = require("./cliente");
const articulo_1 = require("./articulo");
const factura_1 = require("./factura");
const detalleFactura_1 = require("./detalleFactura");
class TestB {
    static ejecutarTestB() {
        console.log("===== TEST B =====");
        const cliente = new cliente_1.Cliente(1, "Verduleria Juan", 123456);
        const a1 = new articulo_1.Articulo(1, "Manzana", 100, "kg");
        const a2 = new articulo_1.Articulo(2, "Banana", 50, "kg");
        const a3 = new articulo_1.Articulo(3, "Uva", 150, "kg");
        const a4 = new articulo_1.Articulo(4, "Sandia", 200, "kg");
        const a5 = new articulo_1.Articulo(5, "Frutilla", 300, "kg");
        const f1 = new factura_1.Factura("A", 1, cliente, "E", new Date(2025, 10, 15));
        f1.detalles.push(new detalleFactura_1.DetalleFactura(a1, 1));
        f1.detalles.push(new detalleFactura_1.DetalleFactura(a2, 2));
        const f2 = new factura_1.Factura("B", 2, cliente, "TC", new Date(2025, 8, 20)); // tarjeta credito
        f2.detalles.push(new detalleFactura_1.DetalleFactura(a3, 1));
        f2.detalles.push(new detalleFactura_1.DetalleFactura(a4, 1));
        const f3 = new factura_1.Factura("C", 3, cliente, "TR", new Date(2025, 7, 31)); // transferencia
        f3.detalles.push(new detalleFactura_1.DetalleFactura(a5, 1));
        f3.detalles.push(new detalleFactura_1.DetalleFactura(a2, 3));
        cliente.facturas.push(f1, f2, f3);
        console.log("Total Factura n° 1: $", f1.calcularTotalFinal());
        console.log("Total Factura n° 2: $", f2.calcularTotalFinal());
        console.log("Total Factura n° 3: $", f3.calcularTotalFinal());
        console.log("Total facturado en efectivo: $", cliente.totalFacturadoXTipoPago("E"));
        console.log("Total facturado con tarjeta de crédito: $", cliente.totalFacturadoXTipoPago("TC"));
        console.log("Total facturado (todos los medios): $", cliente.totalFacturadoXTipoPago());
    }
}
exports.TestB = TestB;
