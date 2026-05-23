import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ConvertService {
  constructor(private http: HttpClient){
  }
  getSymbols():Observable<any>{
    let httpsOptions ={
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'x-rapidapi-host': 'currency-conversion-and-exchange-rates.p.rapidapi.com',
        'x-rapidapi-key': '0a4c77aef0msh275a55a41ae50d4p128971jsn1908c4f047b9'
      })
    }
    return this.http.get("https://currency-conversion-and-exchange-rates.p.rapidapi.com/symbols", httpsOptions)
  }

  getConvert(from:string,to:string,amount:string):Observable<any>{
    let httpsOptions ={
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'x-rapidapi-host': 'currency-conversion-and-exchange-rates.p.rapidapi.com',
        'x-rapidapi-key': '0a4c77aef0msh275a55a41ae50d4p128971jsn1908c4f047b9'
      })
    }
    return this.http.get("https://currency-conversion-and-exchange-rates.p.rapidapi.com/convert?from="+from+"&to="+to+"&amount="+amount, httpsOptions)
  }
}
