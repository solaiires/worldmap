import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Country {
  id: string;
  name: string;
  capitalCity: string;
  region: { id: string; iso2code: string; value: string };
  incomeLevel: { id: string; value: string };
  lendingType: { id: string; value: string };
  longitude: string;
  latitude: string;
}

@Injectable({
  providedIn: 'root',
})
export class WorldBank {
  private readonly apiUrl = 'https://api.worldbank.org/v2/country';

  constructor(private http: HttpClient) {}

  // get all countries
  getAllCountries(): Observable<[any, Country[]]> {
    return this.http.get<[any, Country[]]>(`${this.apiUrl}?format=json&per_page=300`);
  }

  // get details for a single country by its ISO code
  getCountryByCode(code: string): Observable<[any, Country[]]> {
    return this.http.get<[any, Country[]]>(`${this.apiUrl}/${code}?format=json`);
  }
}
