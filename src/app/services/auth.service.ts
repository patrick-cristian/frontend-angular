import { Injectable, inject } from '@angular/core';
import { User } from '../module/user';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly API_URL = 'http://localhost:8111';

  constructor(private http: HttpClient) {}

  login(user: User): Observable<any> {
    return this.http.post(`${this.API_URL}/api/auth/signin`, user);
  }

  register(user: User): Observable<any> {
    return this.http.post(`${this.API_URL}/api/auth/signup`, user);
  }

  setToken(token: string) {
    localStorage.setItem('jwt-token', token);
  }

  getToken() {
    localStorage.getItem('jwt-token');
  }

  logout() {
    localStorage.clear();
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('jwt-token');
  }
}
