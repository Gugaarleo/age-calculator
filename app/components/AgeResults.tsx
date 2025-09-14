import React, { forwardRef } from "react";
import type { Age } from "../types/age";

interface AgeResultsProps {
  age: Age;
}

export const AgeResults = forwardRef<HTMLDivElement, AgeResultsProps>(
  ({ age }, ref) => (
    <div ref={ref} className="space-y-1.5 sm:space-y-2 md:space-y-3">
      <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold italic leading-[1.15]">
        <span className="text-[#854dff]">{age.years}</span>{" "}
        <span className="text-black">Years</span>
      </h1>
      <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold italic leading-[1.15]">
        <span className="text-[#854dff]">{age.months}</span>{" "}
        <span className="text-black">Months</span>
      </h1>
      <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold italic leading-[1.15]">
        <span className="text-[#854dff]">{age.days}</span>{" "}
        <span className="text-black">Days</span>
      </h1>
    </div>
  )
);
 
AgeResults.displayName = "AgeResults";