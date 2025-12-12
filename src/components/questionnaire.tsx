import { useState } from "react";
import { Button } from "./button";
import { ProgressBar } from "./progress-bar";
import { Question } from "./question";
import { questions } from "../config/questions";
import { activeAnswerContext } from "../answer-context/active-answer-index-context";

export default function Questionnaire() {
  const [isStarted, setIsStarted] = useState<boolean>(false);
  const [step, setStep] = useState<number>(0);
  const [activeAnswerIndex, setActiveAnswerIndex] = useState<number>(0);

  let points = {
    a_line: 0,
    ball_gown: 0,
    mermaid: 0,
    sheath: 0,
    off_shoulder: 0,
    slit: 0,
    asymmetric: 0,
    corset: 0,
    short: 0,
    long_sleeve: 0,
  };

  function handleStartClick() {
    setIsStarted(true);
  }

  function switchStep() {
    if (step <= 15) {
      setStep(step + 1);
      setActiveAnswerIndex(0);
      updatePoints();
    }
  }

  function updatePoints() {
    points = {
      ...points,
      ...questions[step].answers[activeAnswerIndex].points,
    };
  }

  return (
    <div className="bg-white flex flex-col rounded-4xl max-w-[600px] w-full shadow-sm">
      <div className="flex flex-col gap-3">
        {isStarted ? (
          <div className="p-5">
            <span>Выбор свадебного платья</span>
            <h1 className="text-3xl">{questions[step].text}</h1>
            <ProgressBar currentStep={step} stepsCount={15}></ProgressBar>
          </div>
        ) : (
          <div className="p-5">
            <h1 className="text-3xl">Выбор свадебного платья</h1>
          </div>
        )}
      </div>

      <div className="w-full flex flex-col items-end p-5">
        {!isStarted ? (
          <Button onClick={handleStartClick}>Начать</Button>
        ) : (
          <>
            <activeAnswerContext.Provider
              value={{ activeAnswerIndex, setActiveAnswerIndex }}
            >
              <Question question={questions[step]} className="mb-4"></Question>
            </activeAnswerContext.Provider>
            <Button onClick={switchStep}>Дальше</Button>
          </>
        )}
      </div>
    </div>
  );
}
