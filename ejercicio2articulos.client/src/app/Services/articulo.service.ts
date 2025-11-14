import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Result } from '../../Models/Result';
import { Articulo } from '../../Models/Articulo';
import { Moneda } from '../../Models/Moneda';

@Injectable({
  providedIn: 'root'
})
export class ArticuloService {

  private configUrl: string = "http://localhost:5183/api/Articulo";

  constructor(private httpClient: HttpClient) { }

  GetAll(): Observable<Articulo[]> {
    return this.httpClient.get<Result>(this.configUrl).pipe(
      map((respuesta: Result) => {
        const articulos: Articulo[] = respuesta?.objects?.map((articulo: any) => {
          const articuloObj: Articulo = {
            idArticulo: articulo.idArticulo,
            nombre: articulo.nombre,
            precio: articulo.precio,
            descripcion: articulo.descripcion,
            fechaRegistro: articulo.fechaRegistro,
            imagen: articulo.imagen,
            moneda: {
              idMoneda: articulo.moneda?.idMoneda ?? 0,
              nombre: articulo.moneda?.nombre ?? '',
              simbolo: articulo.moneda?.simbolo ?? '',
              codigoIso: articulo.moneda?.codigoIso ?? ''
            }
          };
          return articuloObj;
        }) ?? [];
        return articulos;
      })
    );
  }

  GetById(idArticulo: number): Observable<Articulo> {
    return this.httpClient.get<Result>(`${this.configUrl}/${idArticulo}`).pipe(
      map((respuesta: Result) => {
        const articulo: any = respuesta.object;
        const articuloObj: Articulo = {
          idArticulo: articulo.idArticulo,
          nombre: articulo.nombre,
          descripcion: articulo.descripcion,
          precio: articulo.precio,
          fechaRegistro: articulo.fechaRegistro,
          imagen: articulo.imagen,
          moneda: {
            idMoneda: articulo.moneda?.idMoneda ?? 0,
            nombre: articulo.moneda?.nombre ?? '',
            simbolo: articulo.moneda?.simbolo ?? '',
            codigoIso: articulo.moneda?.codigoIso ?? ''
          }
        };
        return articuloObj;
      })
    );
  }

  Add(articulo: Articulo): Observable<Result> {
    const body = {
      idArticulo: articulo.idArticulo,
      nombre: articulo.nombre,
      descripcion: articulo.descripcion,
      precio: articulo.precio,
      fechaRegistro: articulo.fechaRegistro,
      imagen: articulo.imagen,
      moneda: {
        idMoneda: articulo.moneda?.idMoneda ?? 0,
        nombre: articulo.moneda?.nombre ?? '',
        simbolo: articulo.moneda?.simbolo ?? '',
        codigoIso: articulo.moneda?.codigoIso ?? ''
      }
    };
    return this.httpClient.post<Result>(this.configUrl, body);
  }

  Update(articulo: Articulo): Observable<Result> {
    const body = {
      idArticulo: articulo.idArticulo,
      nombre: articulo.nombre,
      descripcion: articulo.descripcion,
      precio: articulo.precio,
      fechaRegistro: articulo.fechaRegistro,
      imagen: articulo.imagen,
      moneda: {
        idMoneda: articulo.moneda?.idMoneda ?? 0,
        nombre: articulo.moneda?.nombre ?? '',
        simbolo: articulo.moneda?.simbolo ?? '',
        codigoIso: articulo.moneda?.codigoIso ?? ''
      }
    };
    return this.httpClient.put<Result>(this.configUrl, body);
  }

  Delete(idArticulo: number): Observable<Result> {
    return this.httpClient.delete<Result>(`${this.configUrl}/${idArticulo}`);
  }

}
