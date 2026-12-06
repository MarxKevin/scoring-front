import { TestBed } from '@angular/core/testing';

import { TournamentDetails } from './tournament-details';

describe('TournamentDetails', () => {
  let service: TournamentDetails;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TournamentDetails);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
