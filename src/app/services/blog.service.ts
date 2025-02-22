import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Blog } from '../module/blog';
import { Article } from '../pages/home/article.model';

@Injectable({
  providedIn: 'root'
})
export class BlogService {
  private readonly API_URL = 'http://localhost:8080';

  constructor(private http: HttpClient) { }

  saveBlog(formData: FormData): Observable<any> {
    return this.http.post(`${this.API_URL}/api/blogs`, formData);
  }

  getArticleById(id: number):Observable<any> {
    return this.http.get(`${this.API_URL}/api/blogs/details?id=${id}`);
  }

  getArticles(category:string): Observable<Article[]> {
    let params = {
      category: category
    }
    return this.http.get<Article[]>(`${this.API_URL}/api/blogs`, {params: params});
  }
}