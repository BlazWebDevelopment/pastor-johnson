"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { buttonClass, donateUrl, formatDollars } from "./donate";

const raised = 190_000;
const goal = 1_009_139;
const countUpMs = 2200;

export function GivingTicker() {
  const [amount, setAmount] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = reducedMotion ? 1 : Math.min(1, (now - start) / countUpMs);
      setAmount(Math.floor(raised * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const percent = Math.min(100, (amount / goal) * 100);

  return (
    <div className="rounded-3xl border border-line bg-[rgb(14_8_6/.76)] px-[30px] py-8 shadow-card backdrop-blur-[10px] mobile:rounded-[18px] mobile:bg-[rgb(14_8_6/.68)] mobile:px-5 mobile:py-6 mobile:text-center">
      <div className="flex items-center gap-3.5 mobile:flex-col mobile:gap-2.5">
        <Image
          className="size-20 flex-none object-contain drop-shadow-[0_6px_14px_rgb(232_160_102/.35)]"
          src="/cnp-coin.png"
          alt="Collect & Praise $CNP coin"
          width={554}
          height={564}
          sizes="80px"
          preload
        />
        <div className="font-display text-[12px] leading-[1.5] font-bold tracking-[.14em] text-accent uppercase mobile:text-[10.5px]">
          Support with Collect &amp; Praise $CNP
        </div>
      </div>
      <div
        className="mt-3.5 mb-1.5 font-sans text-[length:clamp(42px,7vw,68px)] leading-none font-bold tracking-[-.04em] text-navy-deep tabular-nums mobile:text-[48px]"
        aria-live="polite"
      >
        {formatDollars(amount)}
      </div>
      <div className="text-[14px] tracking-[.02em] text-ink-soft">
        of <b className="font-bold text-navy-deep">{formatDollars(goal)}</b> summer giving goal
      </div>
      <div className="mt-4 mb-[18px] h-3 overflow-hidden rounded-[20px] bg-white/8 shadow-[inset_0_0_0_1px_rgb(24_53_79/.06)]">
        <span
          className="block h-full rounded-[20px] bg-[linear-gradient(90deg,#d9481f,var(--color-accent))] [transition:width_.6s_cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="mb-[18px] text-[14px] text-ink-soft mobile:text-[13.5px]">
        Every gift helps create more room for worship, counseling, and children&apos;s ministry.
      </p>
      <p className="mb-4 text-[13px] font-bold tracking-[.02em] text-[#ffdaa1] mobile:text-[12px]">
        Parody mode: this button does not process real donations.
      </p>
      <a className={`${buttonClass} block w-full px-6 py-3.5 text-[15px]`} href={donateUrl}>
        Donate
      </a>
    </div>
  );
}
