import { taste } from "@/content/homepage";
import { Txt } from "./ui/Txt";
import { Video } from "./ui/Video";

/**
 * Taste & mix (#taste). Shown, not claimed. No burgundy in this section:
 * silver hairlines instead of the band's accent rules.
 */
export function TasteMix() {
  return (
    <section
      id="taste"
      aria-labelledby="taste-heading"
      className="scroll-mt-16 border-y border-hp-line bg-hp-tint py-16 text-hp-navy md:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <span aria-hidden="true" className="mb-5 block h-[2px] w-10 bg-hp-navy" />
            <h2 id="taste-heading" className="font-display text-[2.1rem] leading-[1.08] font-medium text-balance md:text-5xl">
              <Txt v={taste.heading} />
            </h2>
            <p className="mt-4 text-base md:text-lg">
              <Txt v={taste.subline} />
            </p>
            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8">
              {taste.sensory.map((item) => (
                <div key={item.label} className="border-t border-hp-silver pt-4">
                  <dt className="text-[0.66rem] font-semibold tracking-[0.18em] text-hp-ink-soft uppercase">{item.label}</dt>
                  <dd className="mt-2 text-sm leading-relaxed">
                    <Txt v={item.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mx-auto w-full max-w-sm">
            <Video {...taste.video} ratio="4 / 5" />
          </div>
        </div>

      </div>
    </section>
  );
}
