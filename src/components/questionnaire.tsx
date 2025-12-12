import { useState, useEffect } from "react";
import { Button } from "./button";
import { ProgressBar } from "./progress-bar";
import { Question } from "./question";
import { questions } from "../config/questions";
import { activeAnswerContext } from "../answer-context/active-answer-index-context";
import { getWinner } from "../services/get-winner";
import type { IResponse } from "../models/response";

type Points = {
  a_line: number;
  ball_gown: number;
  mermaid: number;
  sheath: number;
  off_shoulder: number;
  slit: number;
  asymmetric: number;
  corset: number;
  short: number;
  long_sleeve: number;
};

const initialPoints: Points = {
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

export default function Questionnaire() {
  const [isStarted, setIsStarted] = useState<boolean>(false);
  const [step, setStep] = useState<number>(0);
  const [activeAnswerIndex, setActiveAnswerIndex] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [winner, setWinner] = useState<IResponse | null>(null);
  const [points, setPoints] = useState<Points>(initialPoints);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  useEffect(() => {
    console.log("Текущий шаг:", step);
    console.log("Количество вопросов:", questions.length);
    console.log("isCompleted:", isCompleted);
  }, [step, isCompleted]);

  function handleStartClick() {
    setIsStarted(true);
  }

  function switchStep() {
    if (questions[step] && questions[step].answers[activeAnswerIndex]) {
      const newPoints = {
        ...points,
        ...questions[step].answers[activeAnswerIndex].points,
      };
      setPoints(newPoints);
      console.log("Обновленные очки:", newPoints);
    }

    if (step === questions.length - 1) {
      setIsCompleted(true);
      getResult();
    } else {
      const nextStep = step + 1;
      setStep(nextStep);
      setActiveAnswerIndex(0);
      console.log("Переход к шагу:", nextStep);
    }
  }

  async function getResult() {
    console.log("Запуск getResult с очками:", points);
    setIsLoading(true);
    try {
      const result = await getWinner(points);
      console.log("Результат от API:", result);
      if (result) {
        setWinner(result);
      } else {
        setWinner(null);
      }
    } catch (error) {
      console.error("Ошибка при получении результата:", error);
      setWinner(null);
    } finally {
      setIsLoading(false);
    }
  }

  function resetTest() {
    setStep(0);
    setPoints(initialPoints);
    setWinner(null);
    setIsCompleted(false);
    setActiveAnswerIndex(0);
  }

  function goBack() {
    if (step > 0) {
      setStep(step - 1);
      setActiveAnswerIndex(0);
    }
  }

  return (
    <div className="bg-white flex flex-col rounded-4xl max-w-[600px] w-full shadow-sm my-8">
      <div className="flex flex-col gap-3">
        {isStarted ? (
          <div className="p-5">
            {isCompleted ? (
              <>
                <span>Ваше идеальное платье:</span>
                {isLoading ? (
                  <div className="my-4">
                    <h1 className="text-3xl">Загрузка...</h1>
                    <div className="animate-pulse space-y-2">
                      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  </div>
                ) : winner ? (
                  <div className="my-4">
                    <h1 className="text-3xl font-bol mb-2">{winner.title}</h1>
                    <div className="w-full bg-[#F6F6F6] border border-[#E2E2E2] rounded-xl p-2.5 flex flex-col gap-2.5">
                      <p className="text-gray-600">
                        Поздравляем! Мы нашли идеальное платье для вас на основе
                        ваших предпочтений.
                      </p>
                      {winner.src && (
                        <div className="mt-4">
                          <img
                            src={winner.src}
                            alt={winner.title}
                            className="w-full h-auto rounded-lg"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="my-4">
                    <h1 className="text-3xl text-red-600 mb-2">
                      Не удалось найти подходящее платье
                    </h1>
                    <p className="text-gray-500">
                      Попробуйте пройти тест еще раз или изменить ответы
                    </p>
                  </div>
                )}
              </>
            ) : (
              <>
                <span>Выбор свадебного платья</span>
                <h1 className="text-3xl font-semibold mt-2">
                  {questions[step]?.text || "Вопрос не найден"}
                </h1>
                <ProgressBar
                  currentStep={step}
                  stepsCount={questions.length}
                />
              </>
            )}
          </div>
        ) : (
          <div className="p-5">
            <h1 className="text-3xl font-bold">Выбор свадебного платья</h1>
            <p className="text-gray-600 mt-2">
              Пройдите короткий тест, чтобы найти идеальное платье для вашей
              свадьбы
            </p>
          </div>
        )}
      </div>

      <div className="w-full flex flex-col items-end p-5">
        {!isStarted ? (
          <Button onClick={handleStartClick}>Начать тест</Button>
        ) : (
          <>
            {isCompleted ? (
                <Button onClick={resetTest}>Пройти заново</Button>
            ) : (
              <>
                <activeAnswerContext.Provider
                  value={{ activeAnswerIndex, setActiveAnswerIndex }}
                >
                  <Question question={questions[step]} className="mb-4" />
                </activeAnswerContext.Provider>
                <div className="flex gap-4 w-full justify-end">
                  <Button onClick={goBack} disabled={step === 0}>
                    Назад
                  </Button>
                  <Button onClick={switchStep}>
                    {step === questions.length - 1
                      ? "Узнать результат"
                      : "Дальше"}
                  </Button>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
