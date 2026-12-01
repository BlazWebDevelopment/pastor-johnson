export const donateUrl = "http://www.netflix.com/collect&praise";

export const buttonClass =
  "inline-block cursor-pointer rounded-[10px] border border-transparent bg-accent text-center font-sans leading-[normal] font-bold tracking-[.03em] text-btn-ink no-underline shadow-[0_10px_24px_rgb(0_0_0/.28)] [transition:transform_.12s_ease,box-shadow_.2s_ease,background-color_.2s_ease] hover:bg-accent-hover hover:shadow-[0_14px_28px_rgb(0_0_0/.34)] hover:[transform:translateY(-1px)] active:[transform:translateY(0)] motion-reduce:transition-none";

export function formatDollars(amount: number) {
  return "$" + amount.toLocaleString("en-US");
}
