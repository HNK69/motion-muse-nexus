import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, ArrowUpRight, Instagram, Play, X } from "lucide-react";
import { useState } from "react";
import { Section, SectionLabel } from "@/components/layout/Section";
import { Counter } from "@/components/motion/Counter";
import { Reveal } from "@/components/motion/Reveal";
import { PUBLISHED_CAMPAIGNS, type PublishedCampaign } from "@/data/site";
import { cn } from "@/lib/utils";

type ReelFilter = "all" | "brand" | "ai" | "cinematic";

/**
 * 02 · Professional & Social Work
 * Showcases real client, brand, and AI-storytelling Instagram reels with
 * verified reach figures and an in-portfolio reel player lightbox.
 */
export function PublishedWork() {
  const [activeReel, setActiveReel] = useState<PublishedCampaign | null>(null);
  const [filter, setFilter] = useState<ReelFilter>("all");

  const filtered =
    filter === "all"
      ? PUBLISHED_CAMPAIGNS
      : PUBLISHED_CAMPAIGNS.filter((c) => c.filterGroup === filter);

  return (
    <Section id="work">
      <Reveal>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionLabel index="02">Professional &amp; Social Work</SectionLabel>
            <h2 className="display mt-5 text-[clamp(2.25rem,5.5vw,4.75rem)] leading-[0.9] text-foreground">
              Edits That{" "}
              <span className="font-serif italic font-normal lowercase tracking-normal text-primary">
                hold attention
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground lg:text-right">
              Real brand, cultural, and AI-assisted reels engineered for retention —{" "}
              <span className="font-medium text-foreground">620K+ organic views</span> across{" "}
              {String(PUBLISHED_CAMPAIGNS.length).padStart(2, "0")} featured reels.
            </p>
            <a
              href="#contact"
              data-cursor="Hire"
              className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-primary transition-colors hover:text-foreground"
            >
              <span>Book an edit like this</span>
              <ArrowRight
                className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          {[
            { id: "all", label: "All Reels", count: PUBLISHED_CAMPAIGNS.length },
            {
              id: "brand",
              label: "Brand & Cultural",
              count: PUBLISHED_CAMPAIGNS.filter((c) => c.filterGroup === "brand").length,
            },
            {
              id: "ai",
              label: "AI Storytelling",
              count: PUBLISHED_CAMPAIGNS.filter((c) => c.filterGroup === "ai").length,
            },
            {
              id: "cinematic",
              label: "Cinematic & Heritage",
              count: PUBLISHED_CAMPAIGNS.filter((c) => c.filterGroup === "cinematic").length,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id as ReelFilter)}
              className={cn(
                "inline-flex items-center gap-2 border px-3.5 py-1.5 text-xs uppercase tracking-wider transition-all duration-300",
                filter === tab.id
                  ? "border-primary bg-primary font-medium text-primary-foreground shadow-sm"
                  : "border-border/70 bg-card/40 text-muted-foreground hover:border-border hover:text-foreground",
              )}
            >
              <span>{tab.label}</span>
              <span className="text-[10px] opacity-70">({tab.count})</span>
            </button>
          ))}
        </div>
      </Reveal>

      <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:gap-8">
        {filtered.map((campaign, i) => (
          <Reveal as="li" key={campaign.id} delay={(i % 2) * 0.08}>
            <article
              className={cn(
                "group relative flex h-full flex-col justify-between overflow-hidden border bg-card/45 p-6 transition-all duration-500 ease-out sm:p-7",
                "hover:-translate-y-1 hover:border-primary/60 hover:bg-card/85",
                campaign.featured ? "border-primary/35" : "border-hairline",
              )}
            >
              {/* Subtle cinematic corner glow on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
              />

              {/* Clickable main area opens in-portfolio video player */}
              <button
                type="button"
                onClick={() => setActiveReel(campaign)}
                data-cursor="Play"
                aria-label={`Play ${campaign.title} (${campaign.viewsLabel}) in portfolio`}
                className="block w-full text-left focus:outline-none"
              >
                {/* Top bar: index + platform + play trigger */}
                <div className="flex items-center justify-between gap-4 border-b border-hairline pb-4">
                  <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    <span className="font-medium text-primary">02.{i + 1}</span>
                    <span aria-hidden="true">·</span>
                    <Instagram className="size-3.5 text-foreground/80" aria-hidden="true" />
                    <span>{campaign.platform} Reel</span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 border border-primary/50 bg-primary/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-foreground transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <Play className="size-2.5 fill-current" aria-hidden="true" />
                    <span>Play Reel</span>
                  </span>
                </div>

                {/* Prominent performance metric */}
                <div className="mt-6 flex items-baseline justify-between gap-4">
                  <div>
                    <span className="eyebrow block text-[10px]">Organic Reach</span>
                    <p className="display mt-1 text-[clamp(2.75rem,5.5vw,4.25rem)] leading-[0.88] text-foreground transition-colors duration-300 group-hover:text-primary">
                      <Counter value={campaign.viewsValue} suffix={campaign.viewsSuffix} />
                      <span className="ml-2 font-serif text-lg italic font-normal lowercase tracking-normal text-muted-foreground">
                        views
                      </span>
                    </p>
                  </div>

                  <span className="eyebrow border border-hairline bg-secondary/40 px-2.5 py-1 text-right text-[10px] text-foreground/85">
                    {campaign.category}
                  </span>
                </div>

                {/* Title & concise conversion-oriented description */}
                <h3 className="display mt-5 text-2xl tracking-tight text-foreground sm:text-3xl">
                  {campaign.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {campaign.description}
                </p>
              </button>

              {/* Bottom metadata: Instagram handles, collaboration & direct external link */}
              <div className="mt-6 space-y-3 border-t border-hairline pt-4">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-muted-foreground">Account</span>
                    <span className="font-medium tracking-wide text-foreground">
                      {campaign.account}
                    </span>
                  </div>

                  {campaign.collaboration && (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-muted-foreground">Collab</span>
                      <span className="font-medium tracking-wide text-foreground">
                        {campaign.collaboration}
                      </span>
                    </div>
                  )}
                </div>

                <a
                  href={campaign.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="Open"
                  className="flex items-center justify-between gap-3 bg-background/50 px-3 py-2 text-[11px] text-muted-foreground transition-colors duration-300 hover:bg-background/90 hover:text-foreground"
                >
                  <span className="truncate font-mono">{campaign.url}</span>
                  <span className="inline-flex shrink-0 items-center gap-1 uppercase tracking-[0.16em] text-primary">
                    <span>Instagram</span>
                    <ArrowUpRight className="size-3" aria-hidden="true" />
                  </span>
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </ul>

      {/* In-portfolio Reel Player Lightbox */}
      {activeReel && (
        <Dialog.Root
          open={Boolean(activeReel)}
          onOpenChange={(open) => !open && setActiveReel(null)}
        >
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-[80] bg-background/95 backdrop-blur-md data-[state=open]:animate-in data-[state=open]:fade-in-0" />
            <Dialog.Content className="fixed inset-0 z-[85] flex flex-col items-center justify-center p-4 sm:p-6 focus:outline-none">
              <div className="mx-auto flex w-full max-w-[420px] flex-col">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <Dialog.Title className="display truncate text-lg tracking-tight text-foreground sm:text-xl">
                      {activeReel.title}
                    </Dialog.Title>
                    <p className="eyebrow mt-0.5 text-[10px] text-primary">
                      {activeReel.viewsLabel} · {activeReel.account}
                      {activeReel.collaboration ? ` × ${activeReel.collaboration}` : ""}
                    </p>
                  </div>

                  <a
                    href={activeReel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 border border-border/80 bg-card/70 px-2.5 py-1.5 text-[10px] uppercase tracking-[0.16em] text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="size-3" aria-hidden="true" />
                  </a>
                </div>

                <Dialog.Description className="sr-only">
                  In-portfolio reel player for {activeReel.title}. Press Escape to close.
                </Dialog.Description>

                <div className="relative aspect-[9/16] max-h-[75vh] w-full overflow-hidden border border-border/70 bg-black shadow-2xl">
                  {activeReel.video ? (
                    <video
                      src={activeReel.video}
                      controls
                      autoPlay
                      playsInline
                      className="size-full object-cover"
                    />
                  ) : (
                    <iframe
                      title={activeReel.title}
                      src={`https://www.instagram.com/reel/${activeReel.reelId}/embed/`}
                      className="size-full border-0 bg-black"
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  )}
                </div>

                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  {activeReel.description}
                </p>
              </div>

              <Dialog.Close
                aria-label="Close reel player"
                className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full border border-border bg-card/70 text-foreground backdrop-blur-sm transition-colors hover:border-primary hover:bg-card sm:right-8 sm:top-8"
              >
                <X className="size-5" aria-hidden="true" />
              </Dialog.Close>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      )}
    </Section>
  );
}
