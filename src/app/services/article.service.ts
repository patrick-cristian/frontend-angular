import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ArticleService {
  private readonly API_URL = 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  getArticles(category:string): Observable<any> {
    let params = {
      category: category
    }
    return this.http.get(`${this.API_URL}/api/blogs`, {params: params});
  }
}
