import { Injectable } from '@angular/core';
import { map, Observable, of } from 'rxjs';
import { TournamentDetailsModel } from '../models/tournamentDetails.model';
import { TournamentService } from './tournament';
import { NationService } from './nation';

@Injectable({
  providedIn: 'root',
})
export class TournamentDetailsService {

  constructor(
    private tournamentService: TournamentService,
    private nationService: NationService
  ) {}

  getCurrentTournamentWithNations(): TournamentDetailsModel | null {
    const tournament = this.tournamentService.getCurrentTournament();

    if (!tournament) {
      return null;
    }

    const nations = this.nationService.getNationsByTournamentId(tournament.id);

    return {
      tournament,
      nations
    };
  }
}
