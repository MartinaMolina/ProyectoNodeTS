import { Detalle } from "./detalle";

export class HojaRuta {

    fecha: Date;
    numero: number;
    detalles: Detalle[] = [];

    constructor(fecha: Date, numero: number) {
        this.fecha = fecha;
        this.numero = numero;
    }

    calcularTotalKilometros(): number {
        let total = 0;
        for (const d of this.detalles) {total += d.calcularKilometros();}
        return total;
    }
}