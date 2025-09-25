import { Articulo } from "./articulo";
import { Factura } from "./factura";

export class DetalleFactura {

    cantidad: number;
    subtotal: number = 0;
    articulo: Articulo;
    factura?: Factura;

    constructor(articulo: Articulo, cantidad: number) {
        this.articulo = articulo;
        this.cantidad = cantidad;
        articulo.pushDetalleFactura(this);
    }

    set Factura(factura: Factura){
        this.factura = factura;
    }

    calcularSubTotal(): number {
        this.subtotal = this.articulo.precio * this.cantidad;
        return this.subtotal;
    }
}