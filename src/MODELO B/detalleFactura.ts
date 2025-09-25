import { Articulo } from "./articulo";

export class DetalleFactura {

    cantidad: number;
    subtotal: number = 0;
    articulo: Articulo;

    constructor(articulo: Articulo, cantidad: number) {
        this.articulo = articulo;
        this.cantidad = cantidad;
    }

    calcularSubTotal(): number {
        this.subtotal = this.articulo.precio * this.cantidad;
        return this.subtotal;
    }
}