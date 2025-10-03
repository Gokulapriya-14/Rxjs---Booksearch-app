import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Book {
  id: number;
  title: string;
}

@Injectable({
  providedIn: 'root',
})
export class BookService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:3000/books'; // JSON Server
//private baseUrl = 'http://localhost:9999/wrong-url'; //error handling
//private baseUrl = 'http://localhost:3000/WRONG_ENDPOINT'; //retry

  searchBooks(query: string): Observable<Book[]> {
    return this.http.get<Book[]>(`${this.baseUrl}?title_like=${encodeURIComponent(query)}`);
  }
}
