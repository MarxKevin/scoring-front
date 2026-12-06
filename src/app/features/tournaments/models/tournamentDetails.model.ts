import { NationModel } from "./nation.model";
import { TournamentModel } from "./tournament.model";

export interface TournamentDetailsModel {
  tournament: TournamentModel;
  nations: NationModel[];
}