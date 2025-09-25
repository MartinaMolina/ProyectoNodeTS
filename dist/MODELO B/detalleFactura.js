"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DetalleFactura = void 0;
class DetalleFactura {
    constructor(articulo, cantidad) {
        this.subtotal = 0;
        this.articulo = articulo;
        this.cantidad = cantidad;
    }
    calcularSubTotal() {
        this.subtotal = this.articulo.precio * this.cantidad;
        return this.subtotal;
    }
}
exports.DetalleFactura = DetalleFactura;
