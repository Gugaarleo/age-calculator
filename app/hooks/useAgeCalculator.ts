import { useState, useCallback, type RefObject } from "react";
import type { Inputs, Age } from "../types/age";

export function useAgeCalculator(resultRef: RefObject<HTMLDivElement | null>) {
  const [age, setAge] = useState<Age>({ days: "--", months: "--", years: "--" });

  const calculateAge = useCallback((data: Inputs) => {
    const { day, month, year } = data;
    const birthDate = new Date(year, month - 1, day);
    const today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (months < 0 || (months === 0 && today.getDate() < birthDate.getDate())) {
      years--;
      months += 12;
    }
    if (days < 0) {
      const prevMonthLastDay = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
      days += prevMonthLastDay;
      months--;
    }

    setAge({ years, months, days });

    requestAnimationFrame(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }, [resultRef]);

  return { age, calculateAge };
}