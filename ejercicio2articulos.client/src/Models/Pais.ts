import { Moneda } from './Moneda';

export interface Pais {
  idPais: number;
  nombre?: string;
  codigoIso: string;
  moneda?: Moneda;
}
