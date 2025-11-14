import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ArticuloService } from '../../Services/articulo.service';
import { Articulo } from '../../../Models/Articulo';

@Component({
  selector: 'app-formulario',
  standalone: false,
  templateUrl: './formulario.component.html',
  styleUrls: ['./formulario.component.css']
})
export class FormularioComponent implements OnInit {

  articulo: Articulo = {
    idArticulo: 0,
    nombre: '',
    descripcion: '',
    precio: 0,
    fechaRegistro: new Date().toISOString().split('T')[0],
    imagen: '', 
    moneda: {
      idMoneda: 1,
      nombre: 'Peso Mexicano',
      simbolo: '$',
      codigoIso: 'MXN'
    }
  };

  esEdicion: boolean = false;
  titulo: string = 'Agregar Artículo';

  previewImagen: string | null = null;

  monedas = [
    { idMoneda: 1, nombre: 'Peso Mexicano', simbolo: '$', codigoIso: 'MXN' },
    { idMoneda: 2, nombre: 'Dólar Americano', simbolo: '$', codigoIso: 'USD' },
    { idMoneda: 3, nombre: 'Euro', simbolo: '€', codigoIso: 'EUR' }
  ];

  constructor(
    private articuloService: ArticuloService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.esEdicion = true;
      this.titulo = "Editar Artículo";
      this.obtenerArticulo(+id);
    }
  }

  obtenerArticulo(id: number) {
    this.articuloService.GetById(id).subscribe({
      next: (data) => {
        this.articulo = data;

        if (!this.articulo.moneda) {
          this.articulo.moneda = { idMoneda: 1, nombre: 'Peso Mexicano', simbolo: '$', codigoIso: 'MXN' };
        }

        if (this.articulo.imagen) {
          this.previewImagen = `data:image/jpeg;base64,${this.articulo.imagen}`;
        }
      },
      error: err => console.error("Error:", err)
    });
  }

  onMonedaChange(id: number) {
    const m = this.monedas.find(x => x.idMoneda === +id);
    if (m) this.articulo.moneda = { ...m };
  }

  onFileSelected(event: any) {
    const archivo = event.target.files[0];
    if (!archivo) return;

    const reader = new FileReader();

    reader.onload = () => {
      const base64 = (reader.result as string).split(',')[1];
      this.articulo.imagen = base64;
      this.previewImagen = reader.result as string;
    };

    reader.readAsDataURL(archivo);
  }

  guardar() {
    if (!this.esEdicion) {
      this.articulo.moneda = {
        idMoneda: 1, nombre: 'Peso Mexicano', simbolo: '$', codigoIso: 'MXN'
      };
    }

    const request$ = this.esEdicion
      ? this.articuloService.Update(this.articulo)
      : this.articuloService.Add(this.articulo);

    request$.subscribe({
      next: () => {
        alert(this.esEdicion ? 'Artículo actualizado.' : 'Artículo agregado.');
        this.router.navigate(['/get-all']);
      },
      error: err => console.error(err)
    });
  }

  cancelar() {
    this.router.navigate(['/get-all']);
  }
}
