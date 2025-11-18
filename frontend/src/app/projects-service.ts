import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProjectsService {
  private apiUrl = 'http://localhost:3000/api/projects/';
  constructor(private http: HttpClient) {}
  getProjects(): Observable<any> {
    return this.http.get(this.apiUrl);
  }
  deleteProject(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}${id}`);
  }
  addProject(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }
  updateProject(id: string, data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}${id}`, data);
  }
}
