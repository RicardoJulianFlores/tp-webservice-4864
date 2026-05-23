import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TextToSpeechService {
  constructor(private http: HttpClient) {}
  getAudio(input:string,instrucciones:string,voz:string):Observable<Blob>{
    let httpsOptions ={
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'x-rapidapi-host': 'open-ai-text-to-speech1.p.rapidapi.com',
        'x-rapidapi-key': '0a4c77aef0msh275a55a41ae50d4p128971jsn1908c4f047b9'
      }),
      responseType: 'blob' as 'blob'
    }
    
    let body = {
      "model": "tts-1",
      "input": input,
      "instructions": instrucciones,
      "voice": voz
    }
    return this.http.post("https://open-ai-text-to-speech1.p.rapidapi.com/",body, httpsOptions)
  }
}
