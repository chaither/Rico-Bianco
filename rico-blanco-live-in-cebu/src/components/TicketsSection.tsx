import { useState } from 'react';
import { Check, Info, Ticket } from 'lucide-react';
import { motion } from 'motion/react';
import { TICKET_TIERS, type TicketTier } from '../data/concertData';
import { EDITORIAL_EASE, ParallaxFloat, ParallaxWatermark } from './Parallax';

interface TicketsSectionProps {
  onOpenTicketInfo: (tier?: TicketTier) => void;
  onInquireTier: (tierName: string) => void;
}

interface StandardTierCardProps {
  tier: TicketTier;
  isSelected: boolean;
  accented?: boolean;
  delay: number;
  parallaxOffset: number;
  onSelect: () => void;
  onOpenInfo: () => void;
}

function StandardTierCard({
  tier,
  isSelected,
  accented = false,
  delay,
  parallaxOffset,
  onSelect,
  onOpenInfo,
}: StandardTierCardProps) {
  const borderClass = isSelected
    ? accented
      ? 'border-crimson-bright bg-[#161616]'
      : 'border-cream/55 bg-[#161616]'
    : accented
      ? 'border-cream/15 bg-obsidian hover:border-cream/35'
      : 'border-cream/12 bg-obsidian hover:border-cream/30';

  return (
    <ParallaxFloat offset={parallaxOffset} className="lg:col-span-6">
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, delay, ease: EDITORIAL_EASE }}
        onClick={onSelect}
        className={`flex h-full cursor-pointer flex-col justify-between rounded-sm border transition-[transform,border-color,background-color] duration-200 hover:-translate-y-1 ${borderClass}`}
      >
        <div className={`${accented ? 'border-t-2 border-crimson' : ''} p-5 sm:p-8`}>
          <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
            <span
              className={`text-xs tracking-[0.18em] uppercase ${
                accented
                  ? 'font-semibold text-crimson-bright'
                  : 'font-medium text-cream-muted'
              }`}
            >
              {tier.subtitle}
            </span>
            <span className="font-mono-tabular text-xs text-cream-muted">
              {tier.proposedAllocation} est. passes
            </span>
          </div>

          <div className="mt-4 flex flex-col gap-2 sm:mt-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <h3 className="font-display text-3xl font-bold text-cream uppercase sm:text-4xl">
              {tier.name}
            </h3>
            <div className="sm:text-right">
              <span className="font-display font-mono-tabular text-3xl font-bold text-cream sm:text-4xl">
                {tier.illustrativePrice}
              </span>
              <p className="text-[10px] tracking-wider text-cream-muted uppercase">
                Illustrative
              </p>
            </div>
          </div>

          <p className="mt-3 text-xs text-cream-muted">{tier.viewingZone}</p>

          <ul className="mt-6 space-y-2.5 border-t border-cream/10 pt-5">
            {tier.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-cream-muted">
                <Check
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    accented ? 'text-crimson-bright' : 'text-cream-muted'
                  }`}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className={`flex flex-col items-stretch justify-between gap-3 border-t sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 ${
            accented ? 'border-dashed border-cream/15' : 'border-cream/10'
          } bg-[#0C0C0C] px-5 py-4 sm:px-8 sm:py-5`}
        >
          <span className="text-xs text-cream-muted">
            Includes: <strong className="text-cream">{tier.keepsakeIncluded}</strong>
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenInfo();
            }}
            className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm border border-cream/25 px-4 py-2 text-xs font-semibold tracking-wider text-cream uppercase transition-colors whitespace-nowrap sm:min-h-[40px] sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright ${
              accented
                ? 'hover:border-crimson-bright hover:bg-crimson'
                : 'hover:border-cream/60 hover:bg-charcoal-elevated'
            }`}
          >
            <Ticket className="h-3.5 w-3.5" />
            <span>Ticket Information</span>
          </button>
        </div>
      </motion.article>
    </ParallaxFloat>
  );
}

export default function TicketsSection({
  onOpenTicketInfo,
  onInquireTier,
}: TicketsSectionProps) {
  const [selectedTierId, setSelectedTierId] = useState<TicketTier['id']>('platinum');

  const [gaTier, vipTier, platinumTier] = TICKET_TIERS;
  const activeTier =
    TICKET_TIERS.find((t) => t.id === selectedTierId) ?? platinumTier;

  return (
    <section
      id="tickets"
      className="relative overflow-hidden border-t border-cream/10 bg-charcoal py-16 sm:py-24 lg:py-32"
    >
      {/* Subtle Drifting Background Watermark */}
      <ParallaxWatermark
        text="PLATINUM · VIP · ARENA PASSES"
        direction="right"
        distance={100}
        className="absolute top-10 inset-x-0 z-0 text-[12vw] text-cream/[0.025]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-cream/12 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] text-crimson-bright uppercase">
              03 · Proposed Ticket Experiences
            </p>
            <h2 className="font-display mt-3 text-balance text-4xl font-bold tracking-tight text-cream uppercase leading-[0.94] sm:text-6xl">
              Choose Your Experience.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-cream-muted sm:text-base">
              Three distinct concert tiers envisioned for a 10,000-guest arena layout. All prices
              and capacities are illustrative proposed figures subject to confirmation—no tickets
              are sold here.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenTicketInfo(activeTier)}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 self-start rounded-sm border border-cream/25 bg-obsidian px-6 py-3 text-xs font-semibold tracking-[0.16em] text-cream uppercase transition-colors duration-150 hover:border-crimson-bright whitespace-nowrap shrink-0 sm:w-auto md:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright"
          >
            <Info className="h-4 w-4 text-crimson-bright" />
            <span>Ticket Information</span>
          </button>
        </div>

        {/* Distinct Ticket Experience Layouts */}
        <div className="mt-10 space-y-6 sm:mt-14 sm:space-y-8">
          {/* FEATURED: PLATINUM VIP — Bespoke Full-Width Collector Pass */}
          <ParallaxFloat offset={16}>
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              onClick={() => setSelectedTierId('platinum')}
              className={`group relative cursor-pointer overflow-hidden rounded-sm border transition-[transform,border-color] duration-200 hover:-translate-y-1 ${
                selectedTierId === 'platinum'
                  ? 'border-crimson-bright bg-gradient-to-br from-[#1C0A0D] via-[#12090A] to-obsidian'
                  : 'border-crimson/70 bg-gradient-to-br from-[#16080A] via-[#0E0809] to-obsidian hover:border-crimson-bright'
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Main Ticket Body */}
                <div className="p-5 sm:p-8 md:p-10 lg:col-span-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cream/12 pb-4 sm:gap-4 sm:pb-5">
                    <span className="text-xs font-semibold tracking-[0.18em] text-crimson-bright uppercase sm:tracking-[0.2em]">
                      Collector Stage-Front Tier · Premier Experience
                    </span>
                    <span className="font-mono-tabular text-xs text-cream-muted">
                      Proposed Allocation: {platinumTier.proposedAllocation} Passes
                    </span>
                  </div>

                  <div className="mt-5 flex flex-col justify-between gap-4 sm:mt-6 sm:flex-row sm:items-end">
                    <div>
                      <h3 className="font-display text-3xl font-bold tracking-tight text-cream uppercase sm:text-5xl">
                        {platinumTier.name}
                      </h3>
                      <p className="mt-2 text-sm text-cream-muted">{platinumTier.viewingZone}</p>
                    </div>
                    <div className="sm:text-right">
                      <p className="font-display font-mono-tabular text-4xl font-bold text-cream sm:text-6xl">
                        {platinumTier.illustrativePrice}
                      </p>
                      <p className="mt-1 text-[11px] tracking-[0.16em] text-cream-muted uppercase">
                        Illustrative Price
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 grid grid-cols-1 gap-3 border-t border-cream/10 pt-6 sm:grid-cols-2">
                    {platinumTier.highlights.map((item) => (
                      <div key={item} className="flex items-start gap-2.5 text-sm text-cream/90">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-crimson-bright" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Perforated Collector Stub */}
                <div className="flex flex-col justify-between border-t border-dashed border-cream/20 bg-[#0A0607] p-5 sm:p-8 lg:col-span-4 lg:border-t-0 lg:border-l">
                  <div>
                    <p className="font-mono-tabular text-xs tracking-[0.2em] text-crimson-bright uppercase">
                      Stub 03 · Section P-VIP
                    </p>
                    <p className="mt-3 text-xs tracking-wider text-cream-muted uppercase">
                      Included Keepsake Concept
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-cream">
                      {platinumTier.keepsakeIncluded}
                    </p>
                  </div>

                  <div className="mt-8 space-y-3">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenTicketInfo(platinumTier);
                      }}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm bg-crimson px-5 py-2.5 text-xs font-semibold tracking-[0.16em] text-cream uppercase transition-colors hover:bg-crimson-bright whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
                    >
                      <Ticket className="h-4 w-4" />
                      <span>Ticket Information</span>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onInquireTier(platinumTier.name);
                      }}
                      className="inline-flex min-h-[40px] w-full items-center justify-center rounded-sm border border-cream/20 px-4 py-2 text-xs font-medium tracking-wider text-cream-muted uppercase transition-colors hover:border-cream/50 hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright"
                    >
                      Register Interest
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          </ParallaxFloat>

          {/* LOWER ROW: VIP & GENERAL ADMISSION with Subtle Differential Parallax */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <StandardTierCard
              tier={vipTier}
              isSelected={selectedTierId === 'vip'}
              accented
              delay={0.06}
              parallaxOffset={22}
              onSelect={() => setSelectedTierId('vip')}
              onOpenInfo={() => onOpenTicketInfo(vipTier)}
            />
            <StandardTierCard
              tier={gaTier}
              isSelected={selectedTierId === 'ga'}
              delay={0.12}
              parallaxOffset={-14}
              onSelect={() => setSelectedTierId('ga')}
              onOpenInfo={() => onOpenTicketInfo(gaTier)}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
