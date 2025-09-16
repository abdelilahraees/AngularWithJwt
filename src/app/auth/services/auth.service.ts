import {Injectable} from '@angular/core';
import {HttpClient, HttpHeaders, HttpParams} from "@angular/common/http";
import {Observable} from "rxjs";
import {jwtDecode} from "jwt-decode";

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly TOKEN_KEY = 'auth_token'; // Clé pour stocker le jeton

  constructor(private readonly http: HttpClient) {
  }

  login(username: string, password: string): Observable<any> {
    const headers = new HttpHeaders()
      .set('Content-Type', 'application/x-www-form-urlencoded');
    const body = new HttpParams()
      .set('username', username)
      .set('password', password).toString();
    return this.http.post<any>(
      "http://localhost:8080/api/auth/login",
      body,
      {headers: headers}
    );
  }


  logout(): void {
    this.removeToken();
  }

  setToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  private removeToken(): void {
    localStorage.removeItem(this.TOKEN_KEY);
  }

  isAuthenticated(): boolean {
    const token = this.getToken();
    return !!token; // Retourne true si un jeton existe
  }


  // Récupère les données décodées du jeton
  getDecodedToken(): any | null {
    const token = this.getToken();
    if (token) {
      try {
        return jwtDecode(token);
      } catch (Error) {
        return null;
      }
    }
    return null;
  }

  getUsername(): string | null {
    const decodedToken = this.getDecodedToken();
    return decodedToken ? decodedToken.sub : null;
  }

  getRoles(): string[] {
    const decodedToken = this.getDecodedToken();
    if (!decodedToken || !decodedToken.scope) {
      return [];
    }
    const scope = decodedToken.scope;
    if (Array.isArray(scope)) {
      return scope;
    }
    if (typeof scope === 'string') {
      return scope.split(' ');
    }
    return [];
  }


  hasRole(role: string): boolean {
    const userRoles = this.getRoles();
    return userRoles.includes(role);
  }

  hasAnyRole(roles: string[]): boolean {
    const userRoles = this.getRoles()
    return roles.some(requiredRole => userRoles.includes(requiredRole));
  }

}
