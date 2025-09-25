import { Detalle } from "./detalle";
import { Vehiculo } from "./vehiculo";

export class HojaRuta {

    fecha: Date;
    numero: number;
    detalles: Detalle[] = [];
    vehiculo?: Vehiculo;

    constructor(fecha: Date, numero: number) {
        this.fecha = fecha;
        this.numero = numero;
    }

    set Vehiculo(vehiculo: Vehiculo) {
        this.Vehiculo = vehiculo;
    }

    pushDetalle(detalle: Detalle) {
        if (!this.detalles) this.detalles = [];
        this.detalles.push(detalle);
        detalle.HojaRuta = this;
    }

    calcularTotalKilometros(): number {
        let total = 0;
        for (const d of this.detalles) {total += d.calcularKilometros();}
        return total;
    }
}