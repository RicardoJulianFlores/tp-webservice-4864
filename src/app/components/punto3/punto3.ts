import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ConvertService } from '../../servicios/convert';

@Component({
  selector: 'app-punto3',
  imports: [FormsModule,CommonModule],
  templateUrl: './punto3.html',
  styleUrl: './punto3.css',
})
export class Punto3 {
  amount="";
  to="";
  from="";
  result="";
  monedas=[];
  constructor(private convertService: ConvertService,private cdr: ChangeDetectorRef) {
    this.obtenerSymbols();
  }


  obtenerSymbols(){
    this.convertService.getSymbols().subscribe(
      (result:any)=>{
        this.monedas=result.symbols;
        this.cdr.detectChanges();
      },
      (data:any)=>{
        console.log(data);
      }
    );
  }

  convert(){
    this.convertService.getConvert(this.from,this.to,this.amount).subscribe(
      (result:any)=>{
        this.result=result.result;
        console.log(result);
        this.cdr.detectChanges();
      },
      (data:any)=>{
        console.log(data);
      }
    );
  }
}
