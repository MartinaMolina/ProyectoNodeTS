import { Factura } from "./factura";

export class Cliente {

    numero: number;
    razonSocial: string;
    cuit: number;
    facturas: Factura[] = [];

    constructor(numero: number, razonSocial: string, cuit: number) {
        this.numero = numero;
        this.razonSocial = razonSocial;
        this.cuit = cuit;
    }

    pushFactura(factura: Factura){
        this.facturas.push(factura);
        factura.Cliente = this;
    }

    totalFacturadoXTipoPago(tipoPago?: string): number {

    const tiposValidos = ["E", "TD", "TC", "CC", "TR"];
    let total = 0;

    if (tipoPago && !tiposValidos.includes(tipoPago)) {
        throw new Error("Tipo de pago inválido");
    }

    this.facturas.forEach(f => {
        if (!tipoPago || f.tipoPago === tipoPago) {
            total += f.calcularTotalFinal();
        }
    });
    return total;
    }
}
