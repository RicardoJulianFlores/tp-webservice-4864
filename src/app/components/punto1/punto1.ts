import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { Peliculas } from '../../servicios/peliculas';

@Component({
  selector: 'app-punto1',
  imports: [CommonModule],
  templateUrl: './punto1.html',
  styleUrl: './punto1.css',
})
export class Punto1 {
  peliculas: Array<any> = [];
  constructor(private peliculasService:Peliculas, private cdr:ChangeDetectorRef){
  }

  obtenerPeliculas(){
    this.peliculasService.getPelis().subscribe(
      (result:any)=>{
        console.log(result);
        this.peliculas=result;
        this.cdr.detectChanges();
      },
      (data:any)=>{
        console.log(data);
      }
    );
  }
}
