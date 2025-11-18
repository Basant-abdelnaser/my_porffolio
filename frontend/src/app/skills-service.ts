import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SkillsService {
  private apiUrl = 'http://localhost:3000/api/skills/';
  constructor(private http: HttpClient) {}
  getSkill(): Observable<any> {
    return this.http.get(this.apiUrl);
  }
  deleteSkill(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}${id}`);
  }
  addSkill(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }
}
