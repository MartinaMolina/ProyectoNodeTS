import { HojaRuta } from "./hojaRuta";

export class Vehiculo {

    patente: string;
    marca: string;
    modelo: string;
    hojasRutas: HojaRuta[] = [];

    constructor(patente: string, marca: string, modelo: string) {
        this.patente = patente;
        this.marca = marca;
        this.modelo = modelo;
    }

    calcularTotalKilometrosRecorridos(fechaDesde: Date, fechaHasta: Date): number {
        let total = 0;
        for (const h of this.hojasRutas) {
            if (h.fecha >= fechaDesde && h.fecha <= fechaHasta) {
                total += h.calcularTotalKilometros();
            }
        }
        return total;
    }

}