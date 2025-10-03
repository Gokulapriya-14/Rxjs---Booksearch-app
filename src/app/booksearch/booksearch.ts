import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { BookService } from '../book.service';
import {
  debounceTime,
  distinctUntilChanged,
  switchMap,
  catchError,
  startWith,
  retry,
} from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-book-search',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './booksearch.html',
})
export class BookSearchComponent {
  private bookService = inject(BookService);

  searchControl = new FormControl('');
  books = signal<any[]>([]);

  constructor() {
    this.searchControl.valueChanges.pipe(
      startWith(''),
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(term => {
        console.log('User typed:', term);

        if (!term || term.trim() === '') {
          console.log('Input is empty. Returning empty list.');
          return of([]);
        }
        
        return this.bookService.searchBooks(term).pipe(
          retry(2),
          catchError(err => {
            console.error('Search error:', err);
            return of([]);
          })
        );
      })
    ).subscribe(results => {
      console.log('Search results:', results);
      this.books.set(results);
    });
  }
}
