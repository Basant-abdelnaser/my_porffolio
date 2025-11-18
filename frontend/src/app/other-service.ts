import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ProfileDate } from './dashboard/home-dashboard/home-dashboard';

@Injectable({
  providedIn: 'root',
})
export class OtherService {
  private apiUrl = 'http://localhost:3000/api/others';
  constructor(private http: HttpClient) {}
  uploadOtherData(): Observable<any> {
    return this.http.get<any[]>(this.apiUrl);
  }
  addOtherData(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }
  updateOtherData(id: string, data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }

  deleteOtherData(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
