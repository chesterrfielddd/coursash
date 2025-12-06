interface IProgressBarProps {
  currentStep: number;
  stepsCount: number;
}

export function ProgressBar({ currentStep, stepsCount }: IProgressBarProps) {
  const stepsArray = new Array(stepsCount).fill(0);
  return (
    <div className="w-full h-1 flex gap-1">
      {stepsArray.map((item, index) => {
        if (index === currentStep) {
          return <div className="h-full w-full bg-[#405FE9] rounded-sm"></div>;
        }
        if (index >= currentStep) {
          return <div className="h-full w-full bg-[#D9D9D9] rounded-sm"></div>;
        }
        return <div className="h-full w-full bg-[#96A6EE] rounded-sm"></div>;
      })}
    </div>
  );
}
