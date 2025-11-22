import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Config {

  private apiUrl = 'http://localhost:8080/api'; // URL de votre backend Spring Boot

  getApiUrl(): string {
    return this.apiUrl;
  }

  getEndpoints() {
    return {
      auth: {
        login: `${this.apiUrl}/auth/login`,
        register: `${this.apiUrl}/auth/register`
      },
      users: `${this.apiUrl}/users`,
      missions: `${this.apiUrl}/missions`
    };
  }
  
}
