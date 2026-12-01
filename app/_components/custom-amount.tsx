"use client";

import { useState } from "react";
import { buttonClass, donateUrl } from "./donate";

export function CustomAmount() {
  const [value, setValue] = useState("");

  return (
    <div className="col-span-full mt-[18px] flex flex-wrap items-center gap-[18px] rounded-[20px] border border-dashed border-line-strong bg-white/5 px-[26px] py-6 mobile:mt-1 mobile:justify-center mobile:rounded-[18px] mobile:px-[18px] mobile:py-[22px] mobile:text-center">
      <div className="flex-[1_1_220px] font-sans text-[18px] font-bold text-navy-deep mobile:basis-full mobile:text-center">
        Prefer a custom amount?
      </div>
      <div className="flex items-center overflow-hidden rounded-full border border-line bg-white/6 mobile:flex-auto">
        <span className="px-3.5 font-sans text-[20px] font-bold text-navy">$</span>
        <input
          className="amount-input w-[150px] border-0 bg-transparent py-3.5 pr-4 pl-0 font-sans text-[20px] leading-[normal] text-ink placeholder:text-ink/42 focus:outline-none mobile:w-full mobile:min-w-0"
          type="number"
          min={1}
          inputMode="numeric"
          placeholder="0"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") window.location.href = donateUrl;
          }}
          aria-label="Custom giving amount"
        />
      </div>
      <a className={`${buttonClass} px-6 py-3.5 text-[15px] mobile:flex-[1_1_100%]`} href={donateUrl}>
        Dontation
      </a>
    </div>
  );
}
