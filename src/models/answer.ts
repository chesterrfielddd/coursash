import type { IPoints } from "./points";

export interface IAnswer {
  text: string;
  points: Partial<IPoints>;
}
