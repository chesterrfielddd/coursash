import { useState } from "react";
import { Button } from "./button";
import { ProgressBar } from "./progress-bar";

export default function Questionnaire() {
  const [isStarted, setIsStarted] = useState<boolean>(false);
  const [step, setStep] = useState<number>(0);

  function handleStartClick() {
    setIsStarted(true);
  }

  return (
    <div className="bg-white flex flex-col rounded-4xl max-w-[600px] w-full shadow-sm">
      <div className="flex flex-col gap-3">
        {isStarted ? (
          <div className="p-5">
            <span>Выбор свадебного платья</span>
            <h1 className="text-3xl">Какой стиль у вашей одежды?</h1>
            <ProgressBar currentStep={step} stepsCount={15}></ProgressBar>
          </div>
        ) : (
          <div className="p-5">
            <h1 className="text-3xl">Выбор свадебного платья</h1>
          </div>
        )}
      </div>

      <div className="w-full flex justify-end p-5">
        {!isStarted ? (
          <Button onClick={handleStartClick}>Начать</Button>
        ) : (
          <div className="w-full bg-[#F6F6F6] border border-[#E2E2E2] rounded-xl p-2.5">

          </div>
        )}
      </div>
    </div>
  );
}
