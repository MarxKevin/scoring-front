import { TournamentStatus } from "../models/tournament-status.model";

export interface TournamentModel {
  id: number;
  name: string;
  status: TournamentStatus;
  game: string | null;
  startDate: Date;
  endDate: Date | null;
}

export type createTournament = Omit<TournamentModel, 'id'>;
