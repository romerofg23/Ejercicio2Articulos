import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GetAllComponent } from '../app/Articulo/get-all/get-all.component'
import { FormularioComponent } from '../app/Articulo/formulario/formulario.component'

const routes: Routes = [
  { path: "", component: GetAllComponent },
  { path: "formulario", component: FormularioComponent },
  { path: 'formulario/:id', component: FormularioComponent },
  { path: "**", redirectTo: "" }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

