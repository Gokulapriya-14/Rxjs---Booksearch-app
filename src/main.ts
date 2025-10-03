import { bootstrapApplication } from '@angular/platform-browser';
import { importProvidersFrom } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';

import { BookSearchComponent } from './app/booksearch/booksearch';

bootstrapApplication(BookSearchComponent, {
  providers: [importProvidersFrom(HttpClientModule)]
}).catch(err => console.error(err));
