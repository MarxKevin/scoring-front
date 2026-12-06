import { Injectable } from '@angular/core';
import { TournamentModel } from '../models/tournament.model';

@Injectable({
  providedIn: 'root',
})
export class TournamentService {
    private tournaments: Array<TournamentModel> = [
    {
      id: 1,
      name: "Tournament Février 2027",
      status: "ongoing",
      game: "EVA Battle Arena",
      startDate: new Date("10-20-2026"),
      endDate: null
    },
    {
      id: 2,
      name: "Tournament Avril 2026",
      status: "archived",
      game: "EVA BATTLE ARENA",
      startDate: new Date("10-15-2026"),
      endDate: new Date("10-20-2026")
    },
    {
      id: 3,
      name: "Tournament Octobre 2025",
      status: "archived",
      game: "EVA BATTLE ARENA",
      startDate: new Date("10-20-2026"),
      endDate: new Date("10-20-2026")
    },
    {
      id: 1,
      name: "Tournament Mars 2027",
      status: "upcoming",
      game: "EVA BATTLE ARENA",
      startDate: new Date("10-20-2026"),
      endDate: new Date("10-20-2026")
    },
  ];

  getTournaments(): Array<TournamentModel> {
    return [...this.tournaments];
  }

  getOneTournament(id: number) {
    return this.tournaments.filter((tournament) => tournament.id === id)[0]
  }

  createTournament(item: TournamentModel): void {
    this.tournaments.push(item);
  }

  updateTournament(item: TournamentModel): void {
    
  }

  deleteTournament(id: number) {
    this.tournaments = this.tournaments.filter((tournament) => tournament.id !== id)
  }

  getCurrentTournament(){
    return this.tournaments.find((tournament) => tournament.status == "ongoing")
  }
}
