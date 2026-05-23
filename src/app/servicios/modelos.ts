import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {of, tap } from 'rxjs';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root',
})
export class ModelosService {

private cache: Map<string, any>= new Map();


  constructor(private http: HttpClient) {

  }

  getModelos(id: string):Observable<any>{
    if (this.cache.has(id)) {
      console.log("CACHE DE "+id);
      return of(this.cache.get(id)!);
    }
    let httpsOptions ={
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'x-rapidapi-host': 'car-specs.p.rapidapi.com',
        'x-rapidapi-key': '0a4c77aef0msh275a55a41ae50d4p128971jsn1908c4f047b9'
      })
    }
    return this.http.get("https://car-specs.p.rapidapi.com/v2/cars/makes/"+id+"/models", httpsOptions).pipe(tap(response => this.cache.set(id, response)));
  }
}
