import { Moneda } from './Moneda';

export interface Articulo {
  idArticulo: number;
  nombre?: string;
  descripcion?: string;
  precio: number;
  moneda?: Moneda;
  fechaRegistro?: string;
  imagen?: string;
}
