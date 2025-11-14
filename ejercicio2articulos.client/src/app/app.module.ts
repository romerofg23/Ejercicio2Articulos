import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { GetAllComponent } from './Articulo/get-all/get-all.component';
import { FormularioComponent } from './Articulo/formulario/formulario.component';
import { NavBarComponent } from '../app/Components/nav-bar/nav-bar.component';

@NgModule({
  declarations: [
    AppComponent,
    GetAllComponent,
    FormularioComponent,
    NavBarComponent
  ],
  imports: [
    BrowserModule, HttpClientModule,
    AppRoutingModule, FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
