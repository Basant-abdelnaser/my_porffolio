import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  private apiUrl = 'http://localhost:3000/api/contact/';
  constructor(private http: HttpClient) {}
  getContactInfo(): Observable<any> {
    return this.http.get(this.apiUrl);
  }
  // addContactInfo(data: any): Observable<any> {
  //   return this.http.post(this.apiUrl, data);
  // }
  updateContactInfo(id: string, data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}${id}`, data);
  }
}
