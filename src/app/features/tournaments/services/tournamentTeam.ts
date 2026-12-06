import { Injectable } from '@angular/core';
import { TournamentTeamModel } from '../models/tournamentTeam.model';

@Injectable({
  providedIn: 'root',
})
export class TournamentTeamService {
    private tournamentTeams: Array<TournamentTeamModel> = [
        { // Jaffa
            id: 1,
            tournamentId: 1,
            teamId: 1,
            nationId: 1
        },
        { //Tokra
            id: 2,
            tournamentId: 1,
            teamId: 4,
            nationId: 1
        },
        { //Medusa
            id: 3,
            tournamentId: 1,
            teamId: 2,
            nationId: 2
        },
        { //Abyssal Soldier
            id: 4,
            tournamentId: 1,
            teamId: 3,
            nationId: 2
        }
    ]
}
