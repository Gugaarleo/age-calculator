import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import type { Inputs } from "../types/age";
import { InputField } from "./InputField";
import iconArrow from "../../assets/images/icon-arrow.svg";

interface AgeFormProps {
  onCalculate: (data: Inputs) => void;
}

export function AgeForm({ onCalculate }: AgeFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm<Inputs>();

  const dayInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    dayInputRef.current?.focus();
  }, []);

  const inputBase =
    "w-full max-w-[100px] xs:max-w-[110px] md:max-w-none border rounded-md px-3 sm:px-4 py-2.5 sm:py-3 font-bold text-base sm:text-lg md:text-xl tracking-wide text-black placeholder:text-gray-400 focus:outline-none focus:border-[#854dff] transition";
  const labelBase =
    "block text-[10px] sm:text-[11px] tracking-[0.25em] font-bold uppercase mb-1.5 sm:mb-2 text-gray-500";
  const errorInput = "border-red-500";
  const errorLabel = "text-red-500";
  const errorMsg = "text-red-500 italic text-[9px] sm:text-[10px] mt-1";

  return (
    <form onSubmit={handleSubmit(onCalculate)} noValidate>
      {/* Inputs grid */}
      <div className="grid grid-cols-3 gap-4 sm:gap-6 md:gap-8 justify-items-start">
        <InputField
          id="day"
          label="Day"
          placeholder="DD"
          registration={register("day", {
            required: "This field is required",
            min: { value: 1, message: "Must be a valid day" },
            max: { value: 31, message: "Must be a valid day" },
            validate: (v) => {
              const { month, year } = getValues();
              if (!month || !year) return true;
              const last = new Date(year, month, 0).getDate();
              return v <= last || "Must be a valid day";
            },
          })}
          error={errors.day?.message}
          inputBase={inputBase}
          labelBase={labelBase}
          errorInput={errorInput}
          errorLabel={errorLabel}
          errorMsg={errorMsg}
          ref={dayInputRef}
        />

        <InputField
          id="month"
          label="Month"
          placeholder="MM"
          registration={register("month", {
            required: "This field is required",
            min: { value: 1, message: "Must be a valid month" },
            max: { value: 12, message: "Must be a valid month" },
          })}
          error={errors.month?.message}
          inputBase={inputBase}
          labelBase={labelBase}
          errorInput={errorInput}
          errorLabel={errorLabel}
          errorMsg={errorMsg}
        />

        <InputField
          id="year"
          label="Year"
          placeholder="YYYY"
          registration={register("year", {
            required: "This field is required",
            max: {
              value: new Date().getFullYear(),
              message: "Must be in the past",
            },
            min: { value: 1000, message: "Must be valid" },
          })}
          error={errors.year?.message}
          inputBase={inputBase}
          labelBase={labelBase}
          errorInput={errorInput}
          errorLabel={errorLabel}
          errorMsg={errorMsg}
        />
      </div>

      {/* Divider + button (center overlap on mobile, right on md+) */}
      <div className="relative my-8 sm:my-10">
        <hr className="border-gray-200" />
        <button
          type="submit"
          aria-label="calculate age"
          className="group absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                     md:right-0 md:left-auto md:translate-x-0 md:-translate-y-1/2
                     w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20
                     rounded-full bg-[#854dff] hover:bg-black transition
                     flex items-center justify-center shadow
                     focus:outline-none focus:ring-4 focus:ring-[#854dff]/30"
        >
          <img
            src={iconArrow}
            alt=""
            className="w-5 sm:w-6 md:w-8 transition-transform duration-300 group-hover:scale-110"
          />
        </button>
      </div>
    </form>
  );
}