import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private url = "http://localhost:8111";

  constructor(private http: HttpClient) { }

  public login(username: string, password: string) {
    const data = {
      username: username,
      password: password
    };

    return this.http.post(`${this.url}/api/auth/signin`, data);
  }
}
