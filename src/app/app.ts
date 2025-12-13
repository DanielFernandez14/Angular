import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MiComponente } from './mi-componente/mi-componente';
import { Contador } from './contador/contador';
import { ReactiveFormsModule } from '@angular/forms';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MiComponente, Contador, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('clase-1');
  text = 'Hello World';
  saludar(){
    alert('Hola')
    this.text = 'Adios'
  }
}
