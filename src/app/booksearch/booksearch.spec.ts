import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Booksearch } from './booksearch';

describe('Booksearch', () => {
  let component: Booksearch;
  let fixture: ComponentFixture<Booksearch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Booksearch]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Booksearch);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
