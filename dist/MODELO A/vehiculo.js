"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Vehiculo = void 0;
class Vehiculo {
    constructor(patente, marca, modelo) {
        this.hojasRutas = [];
        this.patente = patente;
        this.marca = marca;
        this.modelo = modelo;
    }
    calcularTotalKilometrosRecorridos(fechaDesde, fechaHasta) {
        let total = 0;
        for (const h of this.hojasRutas) {
            if (h.fecha >= fechaDesde && h.fecha <= fechaHasta) {
                total += h.calcularTotalKilometros();
            }
        }
        return total;
    }
}
exports.Vehiculo = Vehiculo;
