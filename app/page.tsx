import Image from "next/image";
import type { ReactNode } from "react";
import { CustomAmount } from "./_components/custom-amount";
import { buttonClass, donateUrl, formatDollars } from "./_components/donate";
import { GivingTicker } from "./_components/giving-ticker";
import { HeroVideo } from "./_components/hero-video";

const funds = [
  {
    amount: 25,
    name: "General Offering",
    perk: "Supports weekly ministry, hospitality, and care for day-to-day church needs.",
  },
  {
    amount: 75,
    name: "Community Outreach",
    perk: "Helps provide meals, counseling support, and neighborhood care initiatives.",
  },
  {
    amount: 150,
    name: "Youth & Family",
    perk: "Invests in student gatherings, children's ministry, and family discipleship resources.",
  },
  {
    amount: 300,
    name: "Building Fund",
    perk: "Moves forward facility updates that create more room for worship, prayer, and service.",
  },
];

const testimonials = [
  {
    quote:
      "Giving online has made it easy for our family to stay consistent and support the ministries that have served us so well.",
    who: "Angela M.",
    sub: "Member since 2018",
  },
  {
    quote:
      "We have seen firsthand how generosity funds practical care, from pantry boxes to prayer support during difficult seasons.",
    who: "David and Rebekah T.",
    sub: "Serve on the outreach team",
  },
  {
    quote:
      "The giving page feels simple and clear, and I appreciate knowing exactly which area of ministry my gift is helping strengthen.",
    who: "Marcus L.",
    sub: "First-time giver",
  },
];

const services = [
  { day: "Sunday Worship", when: "9:00 AM and 11:00 AM" },
  { day: "Wednesday Prayer", when: "7:00 PM" },
  { day: "Friday Young Adults", when: "6:30 PM" },
  { day: "Saturday Community Pantry", when: "10:00 AM to 1:00 PM" },
];

const wrap = "mx-auto w-full max-w-[1120px] px-6 mobile:px-[18px]";
const heroWrap = "mx-auto w-full max-w-[1260px] px-6 mobile:px-[18px]";
const sectionPadding = "py-[82px] mobile:py-14";
const section = `${sectionPadding} border-t border-line`;
const card = "rounded-[20px] border border-line bg-paper shadow-soft";
const heroShadow = "[text-shadow:0_8px_22px_rgb(0_0_0/.4)]";

function SectionHead({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="mb-11 text-center mobile:mb-7">
      <span className="eyebrow inline-flex items-center gap-2.5 font-display text-[12px] font-bold tracking-[.24em] text-accent uppercase">
        {eyebrow}
      </span>
      <h2 className="mt-3.5 font-sans text-[length:clamp(34px,5.4vw,54px)] font-bold tracking-[-.03em] text-navy-deep">
        {title}
      </h2>
      <p className="mx-auto mt-2.5 max-w-[560px] text-ink-soft mobile:text-[16px]">{children}</p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className="relative overflow-x-clip pb-[84px] mobile:pb-12">
        <HeroVideo />

        <header
          className={`${heroWrap} relative z-1 flex items-center justify-start pt-[22px] pb-5 mobile:flex-col mobile:gap-3.5 mobile:pt-[26px] mobile:pb-3`}
        >
          <div className="flex flex-col items-start gap-1 leading-[1.1] mobile:items-center">
            <Image
              className="block h-auto w-[min(220px,52vw)] rounded-[4px] mobile:w-[min(170px,50vw)]"
              src="/collect-and-praise-logo.png"
              alt="Collect and Praise logo"
              width={220}
              height={124}
              preload
            />
          </div>
        </header>

        <div
          className={`${heroWrap} relative z-1 grid min-h-[665px] grid-cols-[minmax(0,1fr)_minmax(380px,480px)] items-center gap-14 desktop:min-h-[627px] desktop:items-start desktop:pt-3.5 stacked:grid-cols-1 mobile:min-h-0 mobile:gap-[34px]`}
        >
          <div className="max-w-[720px] mobile:text-center">
            <div className="mb-4 text-left font-display text-[13px] font-bold tracking-[.24em] text-accent uppercase mobile:mb-3 mobile:text-center mobile:text-[11px]">
              Online Giving
            </div>
            <h1 className="font-sans text-[length:clamp(48px,8vw,86px)] leading-[.96] font-bold tracking-[-.04em] text-white [text-shadow:0_10px_28px_rgb(0_0_0/.45)] mobile:text-[length:clamp(42px,12.5vw,54px)]">
              Support the Mission
              <span
                className={`mt-4 block text-[.3em] tracking-[.01em] text-white/80 ${heroShadow} mobile:mt-3.5 mobile:text-[17px]`}
              >
                simple, secure, and centered on service
              </span>
            </h1>
            <p
              className={`mt-[22px] max-w-[680px] text-[length:clamp(18px,2.1vw,22px)] text-white/80 ${heroShadow} mobile:mx-auto mobile:mt-[18px] mobile:text-[16.5px] mobile:leading-[1.55]`}
            >
              Your generosity helps care for families, sustain weekly ministry, and invest in
              spaces where our community can gather, pray, and grow.
            </p>
          </div>

          <GivingTicker />
        </div>
      </section>

      <section className={sectionPadding} id="give">
        <div className={wrap}>
          <SectionHead eyebrow="Ways to Give" title="Choose a Fund">
            Give toward the area of ministry you want to strengthen, or enter a custom amount
            below.
          </SectionHead>

          <div className="grid grid-cols-4 gap-5 narrow:grid-cols-2 mobile:grid-cols-1 mobile:gap-3.5">
            {funds.map((fund) => (
              <div
                key={fund.amount}
                className={`${card} flex flex-col px-6 pt-7 pb-6 [transition:transform_.18s_ease,border-color_.2s_ease,box-shadow_.2s_ease] hover:border-line-strong hover:shadow-card hover:[transform:translateY(-4px)] motion-reduce:transition-none mobile:grid mobile:grid-cols-[auto_1fr] mobile:items-baseline mobile:gap-x-3.5 mobile:px-5 mobile:pt-5 mobile:pb-[18px] mobile:hover:[transform:none]`}
              >
                <div className="font-sans text-[40px] leading-none font-bold text-navy mobile:text-[30px]">
                  {formatDollars(fund.amount)}
                </div>
                <div className="mt-3 mb-2 font-sans text-[20px] font-bold tracking-[-.01em] text-navy-deep mobile:m-0 mobile:text-[18px]">
                  {fund.name}
                </div>
                <div className="mb-[18px] flex-1 text-[15px] text-ink-soft mobile:col-span-full mobile:mt-2.5 mobile:mb-3.5 mobile:text-[14.5px]">
                  {fund.perk}
                </div>
                <a
                  className={`${buttonClass} block w-full px-[18px] py-3 text-[14px] mobile:col-span-full`}
                  href={donateUrl}
                >
                  Make Donation
                </a>
              </div>
            ))}
            <CustomAmount />
          </div>
        </div>
      </section>

      <section className={section}>
        <div className={wrap}>
          <SectionHead eyebrow="Stories of Impact" title="Why People Give">
            Generosity is one of the ways our church family makes ministry tangible throughout
            the week.
          </SectionHead>

          <div className="grid grid-cols-3 gap-5 narrow:grid-cols-1">
            {testimonials.map((testimonial) => (
              <figure
                key={testimonial.who}
                className={`${card} m-0 px-[26px] py-7 before:block before:h-[30px] before:font-serif before:text-[78px] before:leading-[.5] before:text-accent before:opacity-60 before:content-['“'] mobile:rounded-[18px] mobile:px-[22px] mobile:py-6`}
              >
                <p className="mt-1.5 mb-[18px] text-[17px] text-ink mobile:text-[16px]">
                  {testimonial.quote}
                </p>
                <figcaption className="font-sans text-[15px] font-bold text-navy-deep">
                  {testimonial.who}
                  <span className="mt-[3px] block text-[13px] font-normal tracking-[.02em] text-ink-soft">
                    {testimonial.sub}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className={section}>
        <div className={wrap}>
          <SectionHead eyebrow="Join Us" title="Service Times">
            We would love to welcome you in person during any of our weekly gatherings.
          </SectionHead>

          <div className={`${card} mx-auto max-w-[760px] overflow-hidden mobile:rounded-[18px]`}>
            {services.map((service) => (
              <div
                key={service.day}
                className="flex items-baseline justify-between gap-[18px] border-b border-line px-[26px] py-5 last:border-b-0 mobile:flex-col mobile:items-center mobile:gap-0.5 mobile:px-[18px] mobile:py-4 mobile:text-center"
              >
                <span className="font-sans text-[17px] font-bold text-navy-deep">
                  {service.day}
                </span>
                <span className="text-right text-ink-soft mobile:text-center mobile:text-[15px]">
                  {service.when}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-black py-[92px] text-center mobile:py-16">
        <div className={wrap}>
          <blockquote className="mx-auto max-w-[860px] font-serif text-[length:clamp(34px,5.8vw,60px)] leading-[1.08] text-navy-deep mobile:text-[length:clamp(30px,8.6vw,38px)]">
            Each of you should give what you have decided in your heart to give, not reluctantly
            or under compulsion.
          </blockquote>
          <div className="mt-[26px] font-display text-[12px] tracking-[.14em] text-accent uppercase">
            2 Corinthians 9:7
          </div>
        </div>
      </section>

      <footer className="border-t border-line bg-black pt-14 pb-7 mobile:pt-11 mobile:pb-6">
        <div className={wrap}>
          <div className="text-center font-display text-[18px] font-black tracking-[.08em] text-navy">
            Collectandpraise
          </div>
          <p className="mx-auto mt-[22px] max-w-[760px] text-center text-[13.5px] leading-[1.7] text-ink-soft">
            This page is a design demo for a church giving experience. No payments are processed,
            and no financial information is collected or stored.
          </p>
          <p className="mt-[52px] text-center text-[10px] tracking-[.02em] text-ink/28 mobile:mt-9">
            WEBSITE BY OUR AGENCY
          </p>
        </div>
      </footer>
    </>
  );
}
