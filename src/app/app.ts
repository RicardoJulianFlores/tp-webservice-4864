import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';
import { Punto1 } from './components/punto1/punto1';
import { Punto2 } from './components/punto2/punto2';
import { Punto3 } from './components/punto3/punto3';
import { Punto4 } from './components/punto4/punto4';
import { Punto5 } from './components/punto5/punto5';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Header,Punto1,Punto2,Punto3,Punto4,Punto5],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('tp-webservice-4864');
}
