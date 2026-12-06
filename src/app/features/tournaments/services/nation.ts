import { Injectable } from '@angular/core';
import { NationModel } from '../models/nation.model';

@Injectable({
  providedIn: 'root',
})
export class NationService {
    private nations: Array<NationModel> = [
        { 
            id: 1,
            name: "Belgique",
            code_iso: "BE",
            tournamentId: 1,
            total_points: 100
        },
        { 
            id: 2,
            name: "France",
            code_iso: "FR",
            tournamentId: 1,
            total_points: 98
        }
    ]


    getNationsByTournamentId(tournamentId: number): NationModel[] {
        return this.nations.filter(
            nation => nation.tournamentId === tournamentId
        );
    }
}
