import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { TournamentDetailsModel } from '../../../tournaments/models/tournamentDetails.model';
import { TournamentDetailsService } from '../../../tournaments/services/tournament-details'


@Component({
  selector: 'app-homepage',
  imports: [DatePipe],
  templateUrl: './homepage.html',
  styleUrl: './homepage.css',
})
export class Homepage implements OnInit {

  /*tournamentService = inject(TournamentService)
  currentTournament = signal<TournamentModel | null>(null)
  nationsService = inject(NationService)
  nations = signal<NationModel | null>(null)

  ngOnInit(): void {
    this.getCurrentTournamentWithNations()
  }*/

  tournamentDetails: TournamentDetailsModel | null = null;

  constructor(
    private tournamentDetailsService: TournamentDetailsService
  ) {}

  ngOnInit(): void {
    this.tournamentDetails =
      this.tournamentDetailsService.getCurrentTournamentWithNations();
      console.table(this.tournamentDetails)
  }

}
