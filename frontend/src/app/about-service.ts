import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AboutService {
  private apiUrl = 'http://localhost:3000/api/about/';
  constructor(private http: HttpClient) {}
  getAboutData(): Observable<any> {
    return this.http.get(this.apiUrl);
  }
  deleteAboutData(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}${id}`);
  }
  addAboutData(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

  updateAboutData(id: string, data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}${id}`, data);
  }
}
