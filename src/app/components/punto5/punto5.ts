import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CarrerasService } from '../../servicios/carreras-service';
declare var bootstrap: any;

@Component({
  selector: 'app-punto5',
  imports: [FormsModule,CommonModule],
  templateUrl: './punto5.html',
  styleUrl: './punto5.css',
})
export class Punto5 {
  yearRace=""
  yearConstructor=""
  carreras=[{
    race_id:1,
    name:"Prueba",
    sessions:[{
      date:"2020-03-13T01:00:00+00:00",
      id:2542,
      session_name:"Practice 1"
    }]
  }]
  conductores=[{
    name:"ejemplo",
    position:1
  }
  ]

  constructores=[{
    team_name:"ejemplo",
    position:1
  }
  ]
  constructor(private carrerasService:CarrerasService, private cdr:ChangeDetectorRef){

  }

  buscar(){
    this.carrerasService.getRaces(this.yearRace).subscribe(
      (result:any)=>{
        this.carreras=result.results;
        console.log(this.carreras);
        this.cdr.detectChanges();
      },
      (data:any)=>{
        console.log(data);
      }
    )
  }

  verSesion(id:number){
    this.carrerasService.getSessions(id).subscribe(
      (result:any)=>{
        this.conductores=result.results.drivers;
        console.log(this.conductores);
        this.cdr.detectChanges();
        const modalElement = document.getElementById('modalCarreras');
        if(modalElement){
          const modal = new bootstrap.Modal(modalElement);
          modal.show();
        }
      },
      (data:any)=>{
        console.log(data);
      }
    )
  }

  verConstructores(){
    this.carrerasService.getConstructor(this.yearConstructor).subscribe(
      (result:any)=>{
        this.constructores=result.results;
        console.log(result.results);
        this.cdr.detectChanges();
        const modalElement = document.getElementById('modalConstructores');
        if(modalElement){
          const modal = new bootstrap.Modal(modalElement);
          modal.show();
        }
      },
      (data:any)=>{
        console.log(data);
      }
    )
  }
}
