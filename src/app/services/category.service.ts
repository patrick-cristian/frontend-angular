import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {Categories, CategoryPayload} from "../module/categories";

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private readonly API_URL = `http://localhost:8080`
  constructor(private http: HttpClient) {}

  getCategories(): Observable<any> {
    return this.http.get(`${this.API_URL}/api/categories`);
  }

  saveCategories(category: CategoryPayload): Observable<any> {
    return this.http.post(`${this.API_URL}/api/categories`,category)
  }
}
