import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const shellClass = "mx-auto w-full max-w-[80rem] px-5 sm:px-8 lg:px-10";
