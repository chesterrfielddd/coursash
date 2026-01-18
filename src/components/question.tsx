import { useContext } from "react";
import type { IQuestion } from "../models/question";
import { activeAnswerContext, type IActiveAnswerIndexContext } from "../answer-context/active-answer-index-context";

interface IQuestionProps {
  question: Partial<IQuestion>;
  className: string;
}

export function Question({ question, className = "" }: IQuestionProps) {
  const answerContext = useContext<IActiveAnswerIndexContext | undefined>(activeAnswerContext);

  if (!answerContext) {
    return (
      <h1>Error</h1>
    )
  }

  const { activeAnswerIndex, setActiveAnswerIndex } = answerContext;

  const answers = question.answers;
  function handleAnswerClick(index: number): void {
    if (index === activeAnswerIndex) {
      return;
    }
    setActiveAnswerIndex(index);
  }
  return (
    <div
      className={`w-full bg-[#F6F6F6] border border-[#E2E2E2] rounded-xl p-2.5 flex flex-col gap-2.5 ${className}`}
    >
      {answers && answers.map((item, index) => (
        <div
          className="w-full bg-white rounded-xl px-2.5 py-4 border border-[#405FE9] flex items-center gap-2.5 cursor-pointer"
          onClick={() => handleAnswerClick(index)}
        >
          <div className="h-4 w-4 bg-white border border-[#405FE9] rounded-full flex justify-center items-center p-0.5">
            {index === activeAnswerIndex && (
              <div className="w-full h-full bg-[#405FE9] rounded-full"></div>
            )}
          </div>
          <span>{item.text}</span>
        </div>
      ))}
    </div>
  );
}
