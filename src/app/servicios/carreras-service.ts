import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CarrerasService {
  constructor(private http: HttpClient) { }

  getRaces(year: string): Observable<any> {
    let httpsOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'x-rapidapi-host': 'f1-live-motorsport-data.p.rapidapi.com',
        'x-rapidapi-key': '0a4c77aef0msh275a55a41ae50d4p128971jsn1908c4f047b9'
      })
    }
    return this.http.get("https://f1-live-motorsport-data.p.rapidapi.com/races/" + year, httpsOptions)
  }

  getSessions(id: number): Observable<any> {
    let httpsOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'x-rapidapi-host': 'f1-live-motorsport-data.p.rapidapi.com',
        'x-rapidapi-key': '0a4c77aef0msh275a55a41ae50d4p128971jsn1908c4f047b9'
      })
    }
    return this.http.get("https://f1-live-motorsport-data.p.rapidapi.com/session/" + id, httpsOptions)
  }
  getConstructor(id: string): Observable<any> {
    let httpsOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'x-rapidapi-host': 'f1-live-motorsport-data.p.rapidapi.com',
        'x-rapidapi-key': '0a4c77aef0msh275a55a41ae50d4p128971jsn1908c4f047b9'
      })
    }
    return this.http.get("https://f1-live-motorsport-data.p.rapidapi.com/constructors/standings/" + id, httpsOptions)
  }
}
