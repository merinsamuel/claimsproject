import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Claim, ClaimsResponse } from '../models/claim';
import { FilterParams } from '../models/filter-params';

@Injectable({
  providedIn: 'root'
})
export class ClaimsService {
  private apiUrl = '/api/claims';

  constructor(private http: HttpClient) {}

  // Existing searchClaims method
  searchClaims(filters: FilterParams): Observable<ClaimsResponse> {
    let params = new HttpParams();
    
    Object.keys(filters).forEach(key => {
      const value = (filters as any)[key];
      if (value !== undefined && value !== null && value !== '') {
        if (Array.isArray(value) && value.length > 0) {
          params = params.set(key, value.join(','));
        } else if (!Array.isArray(value)) {
          params = params.set(key, value.toString());
        }
      }
    });

    return this.http.get<ClaimsResponse>(this.apiUrl, { params });
  }

  // New getClaims method for pagination
  getClaims(page: number, pageSize: number): Observable<ClaimsResponse> {
    const filters: FilterParams = { page, pageSize };
    return this.searchClaims(filters);
  }

  exportClaims(filters: FilterParams, format: 'csv' | 'xlsx' | 'json'): Observable<Blob> {
    let params = new HttpParams();
    
    Object.keys(filters).forEach(key => {
      const value = (filters as any)[key];
      if (value !== undefined && value !== null && value !== '') {
        if (Array.isArray(value) && value.length > 0) {
          params = params.set(key, value.join(','));
        } else if (!Array.isArray(value)) {
          params = params.set(key, value.toString());
        }
      }
    });

    return this.http.get(`/api/claims/export?format=${format}`, {
      params,
      responseType: 'blob'
    });
  }
}
