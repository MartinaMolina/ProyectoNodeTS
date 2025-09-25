"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HojaRuta = void 0;
class HojaRuta {
    constructor(fecha, numero) {
        this.detalles = [];
        this.fecha = fecha;
        this.numero = numero;
    }
    calcularTotalKilometros() {
        let total = 0;
        for (const d of this.detalles) {
            total += d.calcularKilometros();
        }
        return total;
    }
}
exports.HojaRuta = HojaRuta;
