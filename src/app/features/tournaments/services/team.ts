import { Injectable } from '@angular/core';
import { NationModel } from '../models/nation.model';
import { TeamModel } from '../models/team.model';

@Injectable({
  providedIn: 'root',
})
export class TeamService {
    private teams: Array<TeamModel> = [
        {
            id: 1,
            name: "Jaffa",
            total_points: 80,
            matches: [
                {
                    id:1,
                    datetime: new Date(),
                    opponent_team_id: 2,
                    points_scored:30
                },
                {
                    id:2,
                    datetime: new Date(),
                    opponent_team_id: 3,
                    points_scored:50
                }
            ]
        },
        {
            id: 4,
            name: "Tok'Ra",
            total_points: 20,
            matches: [
                {
                    id:3,
                    datetime: new Date(),
                    opponent_team_id: 2,
                    points_scored:5
                },
                {
                    id:4,
                    datetime: new Date(),
                    opponent_team_id: 3,
                    points_scored:15
                }
            ]
        },
        {
            id: 2,
            name: "Medusa",
            total_points: 90,
            matches: [
                {
                    id:5,
                    datetime: new Date(),
                    opponent_team_id: 1,
                    points_scored:50
                },
                {
                    id:6,
                    datetime: new Date(),
                    opponent_team_id: 2,
                    points_scored:40
                }
            ]
        },
        {
            id: 3,
            name: "Abyssal Soldier",
            total_points: 8,
            matches: [
                {
                    id:7,
                    datetime: new Date(),
                    opponent_team_id: 1,
                    points_scored:3
                },
                {
                    id:8,
                    datetime: new Date(),
                    opponent_team_id: 2,
                    points_scored:5
                }
            ]
            
        }
    ]
}
