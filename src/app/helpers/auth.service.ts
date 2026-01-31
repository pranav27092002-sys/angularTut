import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);

  private httpheaders = {
    'Content-Type': 'application/json',
  };

  public callApi(reqBody: any): Observable<any> {
    return this.http.post('https://fake-json-api.mock.beeceptor.com/users', reqBody, this.httpheaders);
  }
}
