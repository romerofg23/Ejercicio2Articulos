import { Component, OnInit } from '@angular/core';
import { ArticuloService } from '../../Services/articulo.service';
import { Articulo } from '../../../Models/Articulo';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-get-all',
  standalone: false,
  templateUrl: './get-all.component.html',
  styleUrls: ['./get-all.component.css']
})
export class GetAllComponent implements OnInit {

  articulos: Articulo[] = [];
  paisSeleccionado: string = 'MX'; 
  fechaSeleccionada: string = new Date().toISOString().split('T')[0];
  tasaConversion: number = 1;
  simboloMoneda: string = '$ (MXN)';
  codigoMoneda: string = 'MXN';
  modoOffline: boolean = false; 

  constructor(
    private articuloService: ArticuloService,
    private router: Router,
    private http: HttpClient
  ) { }

  ngOnInit(): void {
    this.cargarArticulos();
  }

  cargarArticulos() {
    this.articuloService.GetAll().subscribe({
      next: (data) => {
        this.articulos = data;
      },
      error: (err) => console.error(err)
    });
  }

  onCambioConversion() {
    let base = 'MXN';
    let target = '';

    switch (this.paisSeleccionado) {
      case 'MX': target = 'MXN'; this.simboloMoneda = '$ (MXN)'; this.codigoMoneda = 'MXN'; this.tasaConversion = 1; break;
      case 'US': target = 'USD'; this.simboloMoneda = '$ (USD)'; this.codigoMoneda = 'USD'; break;
      case 'ES': target = 'EUR'; this.simboloMoneda = '€ (EUR)'; this.codigoMoneda = 'EUR'; break;
    }

    if (target === 'MXN') return;

    const accessKey = 'f3aa9ffeb480f62661f48ae404bec94d'; 
    const url = `https://api.exchangeratesapi.io/v1/${this.fechaSeleccionada}?access_key=${accessKey}&base=${base}&symbols=${target}`;

    this.http.get<any>(url).subscribe({
      next: (response) => {
        if (response?.rates?.[target]) {
          this.tasaConversion = response.rates[target];
          this.modoOffline = false;
          console.log(`1 MXN = ${this.tasaConversion} ${target}`);
        } else {
          this.usarConversionLocal(target);
        }
      },
      error: (err) => {
        this.usarConversionLocal(target);
      }
    });
  }

  usarConversionLocal(target: string) {
    const tasasLocales: any = { USD: 0.055, EUR: 0.047 };
    this.tasaConversion = tasasLocales[target] || 1;
    this.modoOffline = true;
    console.log(`1 MXN = ${this.tasaConversion} ${target}`);
  }

  convertirPrecio(precioMXN: number): string {
    const convertido = precioMXN * this.tasaConversion;
    return convertido.toLocaleString('es-MX', { minimumFractionDigits: 2 });
  }

  editar(id: number) {
    this.router.navigate(['/formulario', id]);
  }

  eliminar(id: number) {
    if (confirm('¿Deseas eliminar este artículo?')) {
      this.articuloService.Delete(id).subscribe(() => this.cargarArticulos());
    }
  }

  nuevo() {
    this.router.navigate(['/formulario']);
  }
}
