import { Component, signal } from '@angular/core';
import { NgClass } from '@angular/common';

interface Producto{
  id:number
  nombre:string
  precio:number
}

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [NgClass],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ejercicio-repaso');

  usuarioLogueado: boolean  = false; 

  Nombre: string='bentru7';

toggleLogin() {
    this.usuarioLogueado = !this.usuarioLogueado;
  }

  productos: Producto []=[

{id:1,nombre:'compuesto V',precio:670},
{id:2,nombre:'PC gaming',precio:15000},
{id:3,nombre:'botella',precio:200},
{id:4,nombre:'celular',precio:1000}

];

}