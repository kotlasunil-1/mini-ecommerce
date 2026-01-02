import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Product } from '../models/product';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private url = '/assets/products.json';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Product[]> {
    return this.http.get<Product[]>(this.url).pipe(
      catchError(err => {
        console.error('Product load error', err);
        return throwError(() => new Error('Failed to load products'));
      })
    );
  }

  getById(id: number): Observable<Product | undefined> {
    return this.getAll().pipe(map(items => items.find(p => p.id === id)));
  }
}
