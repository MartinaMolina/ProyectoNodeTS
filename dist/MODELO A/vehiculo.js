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
    pushHojaRuta(hojaRuta) {
        this.hojasRutas.push(hojaRuta);
        hojaRuta.Vehiculo = this;
    }
    spliceHojaRuta(hojaRuta) {
        if (!this.hojasRutas)
            return;
        const indice = this.hojasRutas.findIndex(hoja => hoja.numero === hojaRuta.numero);
        if (indice !== -1)
            this.hojasRutas.splice(indice, 1);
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
