import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApiRestService {
  constructor(protected httpClient: HttpClient) {}

  post<T>(url: string, body: []): Observable<T> {
    return this.httpClient.post<T>(url, body);
  }

  get<T>(url: string): Observable<T> {
    return this.httpClient.get<T>(url);
  }
}
