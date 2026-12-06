import { Match } from "./match.model"

export interface TeamModel {
  id?: number;
  name: string;
  total_points?: number;
  matches?: Match[]
}