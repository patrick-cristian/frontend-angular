import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Article } from '../pages/home/article.model';

@Injectable({
  providedIn: 'root',
})
export class ArticleService {
  private readonly API_URL = 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  getArticles(category:string): Observable<Article[]> {
    let params = {
      category: category
    }
    return this.http.get<Article[]>(`${this.API_URL}/api/blogs`, {params: params});
  }
}
