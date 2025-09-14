import React, { useRef } from "react";
import { AgeForm } from "../components/AgeForm";
import { AgeResults } from "../components/AgeResults";
import { useAgeCalculator } from "../hooks/useAgeCalculator";

export default function Home() {
  const resultRef = useRef<HTMLDivElement | null>(null);
  const { age, calculateAge } = useAgeCalculator(resultRef);

  return (
    <div className="min-h-screen flex items-start md:items-center justify-center bg-[#f0f0f0] px-3 py-10 sm:py-14 md:py-0">
      <div className="w-full max-w-[760px] bg-white rounded-3xl rounded-br-[160px] sm:rounded-br-[200px] p-6 sm:p-8 md:p-12 shadow">
        <AgeForm onCalculate={calculateAge} />
        <AgeResults ref={resultRef} age={age} />
      </div>
    </div>
  );
}