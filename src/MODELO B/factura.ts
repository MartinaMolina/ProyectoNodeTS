import { Cliente } from "./cliente";
import { DetalleFactura } from "./detalleFactura";

export class Factura {

    letra: string;
    numero: number;
    recargo: number = 0;
    tipoPago: string;
    totalItems?: number;
    totalFinal?: number;
    fecha: Date;
    cliente: Cliente;
    detalles: DetalleFactura[] = [];
    
    constructor(letra: string, numero: number,cliente: Cliente, tipoPago: string, fecha: Date) {
        this.letra = letra;
        this.cliente = cliente;
        this.numero = numero;
        this.tipoPago = tipoPago;
        this.fecha = fecha;

        // Recargo según tipo de pago
        switch (tipoPago) {
            case "E":  // Efectivo
            case "TD": // Débito
            case "TR": // Transferencia
                this.recargo = 0.05;
                break;
            case "TC": // Crédito
                this.recargo = 0.15;
                break;
            case "CC": // Cuenta Corriente
                this.recargo = 0.20;
                break;
            default:
                throw new Error("Tipo de pago inválido");
        }
    }

    set Cliente(cliente: Cliente) {
        this.cliente = cliente;
    }

    pushDetalleFactura(detalleFactura: DetalleFactura){
        this.detalles.push(detalleFactura);
        detalleFactura.Factura = this;
    }

    calcularTotalItems(): number {
        
        let total = 0;
        for (const d of this.detalles) {
            total += d.calcularSubTotal();
        }
        this.totalItems = total;
        return this.totalItems;
    }

    calcularTotalFinal(): number {
        const totalItems = this.calcularTotalItems();
        this.totalFinal = totalItems + (totalItems * this.recargo);
        return this.totalFinal;
    }

}