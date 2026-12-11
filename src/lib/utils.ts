import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
export const pad2 = (n: number) => String(n).padStart(2, "0");
export const formatDate = (d: { day: number; month: number; year: number }) => `${pad2(d.day)}/${pad2(d.month)}/${d.year}`;
