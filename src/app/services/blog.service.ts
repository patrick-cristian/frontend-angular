import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Blog } from '../module/blog';

@Injectable({
  providedIn: 'root'
})
export class BlogService {
  private readonly API_URL = 'http://localhost:8111';

  constructor(private http: HttpClient) { }

  saveBlog(blog: Blog): Observable<any> {
    return this.http.post(`${this.API_URL}/api/blogs`, blog);
  }
}