import type { ButtonHTMLAttributes, ReactNode } from "react";

interface IButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export const Button = function ({ children, ...props }: IButtonProps) {
  return (
    <button
      className="bg-[#405FE9] py-3 px-6 rounded-xl text-white cursor-pointer"
      {...props}
    >
      {children}
    </button>
  );
};
