"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Articulo = void 0;
class Articulo {
    constructor(codigo, denominacion, precio, unidadMedida) {
        this.detalles = [];
        this.codigo = codigo;
        this.denominacion = denominacion;
        this.precio = precio;
        this.unidadMedida = unidadMedida;
    }
    pushDetalleFactura(detalleFactura) {
        if (!this.detalles)
            this.detalles = [];
        this.detalles.push(detalleFactura);
    }
}
exports.Articulo = Articulo;
