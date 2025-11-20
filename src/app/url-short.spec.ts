import { TestBed } from '@angular/core/testing';

import { UrlShort } from './url-short';

describe('UrlShort', () => {
  let service: UrlShort;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UrlShort);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
