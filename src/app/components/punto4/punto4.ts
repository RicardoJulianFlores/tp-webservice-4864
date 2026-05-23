import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TextToSpeechService } from '../../servicios/text-to-speech';
import { SafeUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-punto4',
  imports: [FormsModule,CommonModule],
  templateUrl: './punto4.html',
  styleUrl: './punto4.css',
})
export class Punto4 {
  voces=["Alloy","Echo","Fable","Onyx2","Nova","Shimmer"]
  vozSeleccionada=""
  input=""
  instrucciones=""
  result:SafeUrl =""
  constructor(private textToSpeechService: TextToSpeechService, private cdr:ChangeDetectorRef) {
  }
  convert(){
    this.textToSpeechService.getAudio(this.input,this.instrucciones,this.vozSeleccionada).subscribe(
      result=>{
        let objectUrl = URL.createObjectURL(result);
        this.result = objectUrl;
        this.cdr.detectChanges();
      },
      (data:any)=>{
        console.log(data);
      }
    );
  }
}
