import { createContext, type Dispatch, type SetStateAction } from "react";

export interface IActiveAnswerIndexContext {
  activeAnswerIndex: number;
  setActiveAnswerIndex: Dispatch<SetStateAction<number>>;
}

export const activeAnswerContext = createContext<IActiveAnswerIndexContext | undefined>(
  undefined
);
