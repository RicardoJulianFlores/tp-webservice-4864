import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Peliculas {
  constructor(private http: HttpClient){
  }
  getPelis():Observable<any>{
    let httpsOptions ={
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'x-rapidapi-host': 'imdb-top-100-movies.p.rapidapi.com',
        'x-rapidapi-key': '0a4c77aef0msh275a55a41ae50d4p128971jsn1908c4f047b9'
      })
    }
    return this.http.get("https://imdb-top-100-movies.p.rapidapi.com/", httpsOptions)
  }
}
