import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ArticleService {
  private readonly API_URL = 'http://localhost:8111';

  constructor(private http: HttpClient) {}

  getArticles(): Observable<any> {
    return this.http.get(`${this.API_URL}/api/blogs`);
  }
}
