import React, { useRef } from 'react';
import {
  BRAND,
  CONCEPT_VISUALS,
  HERO_VISUALS,
  OWNER_PHOTO,
  PageRoute,
  VERIFIED_OMAR_PHOTOS,
} from '../data/brandData';
import { useCinematicReveal } from '../hooks/useCinematicReveal';
import { BorderlessCTA, EditorialImage } from '../components/UI';

interface HomePageProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  useCinematicReveal(containerRef, []);

  const flakeGaragePhoto = VERIFIED_OMAR_PHOTOS[3]; // service_1.jpg
  const metallicPhoto = VERIFIED_OMAR_PHOTOS[4]; // metallic_flooring.jpg
  const commercialDeckPhoto = VERIFIED_OMAR_PHOTOS[1]; // carousel_1.jpg
  const polishedRetailPhoto = VERIFIED_OMAR_PHOTOS[2]; // carousel_2.jpg

  return (
    <div ref={containerRef}>
      {/* SECTION 1: FULL-BLEED CINEMATIC HERO EXTENDING BEHIND NAVBAR */}
      <section className="relative min-h-[92vh] lg:min-h-screen flex items-end pb-16 sm:pb-24 pt-32 overflow-hidden bg-[#161B21]">
        <img
          src={HERO_VISUALS.homeHero.src}
          alt={HERO_VISUALS.homeHero.alt}
          referrerPolicy="no-referrer"
          className="hero-parallax absolute inset-0 w-full h-[112%] -top-[6%] object-cover object-center"
        />
        {/* Measured scrim keeping epoxy reflections bright while guaranteeing AA contrast */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#161B21]/90 via-[#161B21]/45 to-[#161B21]/40"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-16">
          <div className="max-w-4xl">
            <p className="hero-reveal font-sans text-xs sm:text-sm font-semibold tracking-widest uppercase text-[#24B9D8] mb-5">
              {BRAND.name} · {BRAND.serviceArea} · {HERO_VISUALS.homeHero.origin}
            </p>
            <h1 className="hero-reveal font-display font-black text-white uppercase tracking-tight leading-[0.94] text-[clamp(2.6rem,6vw,5.4rem)]">
              YOUR CONCRETE.
              <br />
              OUR CRAFTSMANSHIP.
              <br />
              <span className="text-[#24B9D8]">A PERFECT FINISH.</span>
            </h1>
            <p className="hero-reveal mt-7 text-base sm:text-lg lg:text-xl text-[#E9ECEF] max-w-2xl leading-relaxed font-normal">
              Premium epoxy flooring, polished concrete, urethane concrete, and architectural surface-finishing
              solutions engineered for demanding residential garages and commercial spaces.
            </p>

            <div className="hero-reveal mt-10 flex flex-wrap items-center gap-x-12 gap-y-6">
              <BorderlessCTA
                label="GET YOUR FREE ESTIMATE"
                tone="light"
                size="lg"
                onClick={() => onNavigate('/our-work', '#estimate-form')}
              />
              <BorderlessCTA
                label="EXPLORE OUR FLOORING"
                tone="light"
                size="md"
                onClick={() => onNavigate('/epoxy-floors')}
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: EDITORIAL BRAND INTRODUCTION & PROPOSITION */}
      <section className="bg-[#FAF9F5] text-[#161B21] py-20 lg:py-28 border-b border-[#123B64]/10">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="scroll-reveal grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-widest text-[#167BC5] mb-4">
                Architectural Epoxy &amp; Concrete Specialists
              </p>
              <h2 className="font-display font-extrabold text-[clamp(2.1rem,4vw,3.6rem)] leading-[1.02] tracking-tight text-[#161B21]">
                TURN ORDINARY FLOORS INTO SOMETHING{' '}
                <span className="text-[#167BC5]">EXTRAORDINARY.</span>
              </h2>
            </div>

            <div className="lg:col-span-5 space-y-6 text-base text-[#334155] leading-relaxed">
              <p>
                We are a commercial remodeling and concrete coating specialist serving Houston, Texas and the Gulf Coast
                with seamless epoxy garage systems, metallic finishes, urethane concrete, polished concrete, concrete
                repairs, acid &amp; mineral staining, and pool deck coatings.
              </p>
              <p>
                As certified applicators for major protective coating and cement resurfacing manufacturers, our crews
                prioritize thorough mechanical surface preparation and disciplined installation from substrate prep to
                final topcoat.
              </p>
              <div className="pt-2">
                <BorderlessCTA
                  label="DISCOVER PREMIUM EPOXY FLOORS"
                  tone="blue"
                  size="md"
                  onClick={() => onNavigate('/epoxy-floors')}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: FULL-SIZE GENUINE OWNER SHOWCASE & BRAND STORYTELLING */}
      <section className="bg-white text-[#161B21] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 space-y-12">
          <div className="scroll-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-[#123B64]/15">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#167BC5] mb-3">
                About The Owner · {BRAND.instagramHandle} · {OWNER_PHOTO.origin}
              </p>
              <h2 className="font-display font-black text-[clamp(2.1rem,4vw,3.6rem)] leading-[1.0] tracking-tight text-[#161B21]">
                HANDS-ON LEADERSHIP ON{' '}
                <span className="text-[#167BC5]">EVERY SINGLE FLOOR.</span>
              </h2>
            </div>
            <BorderlessCTA
              label="LET'S TRANSFORM YOUR SPACE"
              tone="blue"
              size="md"
              onClick={() => onNavigate('/our-work', '#about')}
            />
          </div>

          {/* Full-Size Uncropped Owner Portrait + Editorial Narrative */}
          <div className="scroll-reveal grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-8">
              <figure className="w-full overflow-hidden bg-[#161B21]">
                <img
                  src={OWNER_PHOTO.src}
                  alt={OWNER_PHOTO.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block object-contain"
                />
              </figure>
              <p className="mt-3 text-xs sm:text-sm text-[#475569] flex flex-wrap items-baseline justify-between gap-4">
                <span>{OWNER_PHOTO.caption}</span>
                <span className="font-semibold text-[#167BC5] whitespace-nowrap">
                  Genuine Owner Photograph
                </span>
              </p>
            </div>

            <div className="lg:col-span-4 space-y-7">
              <p className="text-base sm:text-lg text-[#334155] leading-relaxed">
                Every durable floor begins long before resin meets concrete. From diamond-grinding slabs and coating
                perimeter stem walls in full-broadcast flake to inspecting the final mirror gloss in spiked shoes,{' '}
                <strong className="text-[#161B21] font-semibold">OMAR EPOXY LLC</strong> stands directly behind every
                residential garage and commercial installation.
              </p>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                No subcontracted guesswork—our trained applicators follow manufacturer-certified preparation and resin
                application protocols for long-term adhesion and clean aesthetics.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6 pt-5 border-t border-[#123B64]/15">
                <div>
                  <p className="font-display font-black text-3xl sm:text-4xl text-[#123B64] tabular-nums">
                    15+ YEARS
                  </p>
                  <p className="mt-1 text-sm text-[#475569]">
                    Hands-on concrete coating &amp; remodeling experience claim (subject to project verification).
                  </p>
                </div>
                <div>
                  <p className="font-display font-black text-3xl sm:text-4xl text-[#167BC5] tabular-nums">
                    10-YEAR
                  </p>
                  <p className="mt-1 text-sm text-[#475569]">
                    Warranty commitment available on qualifying installed systems per written estimate terms.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: SELECTIVE DARK CHARCOAL EPOXY GARAGE & METALLIC SHOWCASE */}
      <section className="bg-[#161B21] text-white py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 space-y-20">
          <div className="scroll-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/15">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#24B9D8] mb-4">
                Epoxy Flooring &amp; Garage Transformations
              </p>
              <h2 className="font-display font-black text-[clamp(2.2rem,4.5vw,4rem)] leading-[0.98] tracking-tight">
                HIGH-GLOSS METALLICS &amp;{' '}
                <span className="text-[#24B9D8]">FULL-BROADCAST FLAKE.</span>
              </h2>
            </div>
            <BorderlessCTA
              label="TRANSFORM YOUR GARAGE TODAY"
              tone="light"
              size="md"
              onClick={() => onNavigate('/epoxy-floors')}
            />
          </div>

          {/* Asymmetric Feature 1: Metallic Epoxy */}
          <div className="scroll-reveal grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-8">
              <EditorialImage
                src={HERO_VISUALS.epoxyHero.src}
                alt={HERO_VISUALS.epoxyHero.alt}
                aspectClass="aspect-[16/9]"
                caption="Seamless three-dimensional metallic resin depth crafted for modern collector garages and showrooms."
                originLabel={HERO_VISUALS.epoxyHero.origin}
              />
            </div>
            <div className="lg:col-span-4 space-y-6">
              <p className="font-display font-bold text-sm uppercase tracking-widest text-[#24B9D8]">
                01. Metallic Epoxy Systems
              </p>
              <h3 className="font-display font-extrabold text-3xl leading-tight">
                Liquid Silver, Charcoal &amp; Electric Blue Depth
              </h3>
              <p className="text-[#BFC8D0] text-sm sm:text-base leading-relaxed">
                Hand-toweled metallic pigments suspended inside high-clarity epoxy create flowing, one-of-a-kind floor
                art with seamless maintenance.
              </p>
              {/* Verified authentic Omar Epoxy thumbnail presented cleanly at disciplined scale */}
              <div className="pt-2">
                <EditorialImage
                  src={metallicPhoto.src}
                  alt={metallicPhoto.alt}
                  aspectClass="aspect-[5/3]"
                  caption="Completed silver & charcoal swirl metallic floor."
                  originLabel={metallicPhoto.origin}
                />
              </div>
            </div>
          </div>

          {/* Asymmetric Feature 2: Decorative Flake & Residential Garage */}
          <div className="scroll-reveal grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pt-10 border-t border-white/10">
            <div className="lg:col-span-5 order-2 lg:order-1 space-y-6">
              <p className="font-display font-bold text-sm uppercase tracking-widest text-[#24B9D8]">
                02. Decorative Flake Garage Floors
              </p>
              <h3 className="font-display font-extrabold text-3xl leading-tight">
                Partial &amp; Full Broadcast Granite-Look Systems
              </h3>
              <p className="text-[#BFC8D0] text-sm sm:text-base leading-relaxed">
                Available in partial decorative broadcast or complete full-chip saturation for granite-like texture,
                built to resist everyday tire traffic and simplify garage cleanup.
              </p>
              <div className="pt-2">
                <EditorialImage
                  src={flakeGaragePhoto.src}
                  alt={flakeGaragePhoto.alt}
                  aspectClass="aspect-[5/3]"
                  caption="Actual residential garage finished in multi-tone flake."
                  originLabel={flakeGaragePhoto.origin}
                />
              </div>
            </div>
            <div className="lg:col-span-7 order-1 lg:order-2">
              <EditorialImage
                src={CONCEPT_VISUALS.decorativeFlakeGarage.src}
                alt={CONCEPT_VISUALS.decorativeFlakeGarage.alt}
                aspectClass="aspect-[4/3]"
                caption="Full-broadcast slate and charcoal garage environment paired with custom cabinetry."
                originLabel={CONCEPT_VISUALS.decorativeFlakeGarage.origin}
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: CONCRETE SERVICES & POOL DECKS EDITORIAL SEQUENCE */}
      <section className="bg-[#E9ECEF] text-[#161B21] py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 space-y-16">
          <div className="scroll-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[#123B64]/15">
            <div className="lg:col-span-8">
              <p className="text-xs font-bold uppercase tracking-widest text-[#167BC5] mb-3">
                Concrete Finishing &amp; Exterior Coatings
              </p>
              <h2 className="font-display font-black text-[clamp(2.2rem,4.2vw,3.75rem)] leading-[0.98] tracking-tight">
                URETHANE, POLISHED CONCRETE &amp; <span className="text-[#167BC5]">POOL DECKS.</span>
              </h2>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <BorderlessCTA
                label="UPGRADE YOUR CONCRETE"
                tone="blue"
                size="md"
                onClick={() => onNavigate('/concrete-services')}
              />
            </div>
          </div>

          {/* Open Asymmetric Editorial Rows (No Boxes/Cards) */}
          <div className="space-y-16">
            <div className="scroll-reveal grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <EditorialImage
                  src={polishedRetailPhoto.src}
                  alt={polishedRetailPhoto.alt}
                  aspectClass="aspect-[16/9]"
                  caption={polishedRetailPhoto.caption}
                  originLabel={polishedRetailPhoto.origin}
                />
              </div>
              <div className="lg:col-span-5 space-y-5">
                <span className="font-display font-bold text-sm text-[#167BC5]">01. Polished &amp; Stained Concrete</span>
                <h3 className="font-display font-extrabold text-3xl">
                  Architectural Sheen Without Surface Peel
                </h3>
                <p className="text-[#334155] leading-relaxed">
                  We refine raw concrete slabs into reflective commercial and residential floors, or enrich interior
                  patios and galleries with mineral concrete staining and protective sealers.
                </p>
                <BorderlessCTA
                  label="EXPLORE POLISHED & STAINED CONCRETE"
                  tone="dark"
                  size="sm"
                  onClick={() => onNavigate('/concrete-services', '#polished')}
                />
              </div>
            </div>

            <div className="scroll-reveal grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-12 border-t border-[#123B64]/15">
              <div className="lg:col-span-5 order-2 lg:order-1 space-y-5">
                <span className="font-display font-bold text-sm text-[#167BC5]">
                  02. Urethane Concrete &amp; Repairs
                </span>
                <h3 className="font-display font-extrabold text-3xl">
                  Heavy-Duty Restoration for Demanding Slabs
                </h3>
                <p className="text-[#334155] leading-relaxed">
                  From concrete crack repair and spall patching to heavy-duty urethane concrete systems and integral cove
                  base, we restore damaged concrete for industrial and commercial uptime.
                </p>
                <div className="pt-2">
                  <EditorialImage
                    src={commercialDeckPhoto.src}
                    alt={commercialDeckPhoto.alt}
                    aspectClass="aspect-[16/9]"
                    caption={commercialDeckPhoto.caption}
                    originLabel={commercialDeckPhoto.origin}
                  />
                </div>
              </div>
              <div className="lg:col-span-7 order-1 lg:order-2">
                <EditorialImage
                  src={CONCEPT_VISUALS.poolDeck.src}
                  alt={CONCEPT_VISUALS.poolDeck.alt}
                  aspectClass="aspect-[16/9]"
                  caption="Custom textured pool deck resurfacing built for backyard living."
                  originLabel={CONCEPT_VISUALS.poolDeck.origin}
                />
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <p className="font-display font-bold text-xl text-[#161B21]">
                    03. Pool Deck Coatings &amp; Concrete Repairs
                  </p>
                  <BorderlessCTA
                    label="VIEW ALL CONCRETE SERVICES"
                    tone="blue"
                    size="sm"
                    onClick={() => onNavigate('/concrete-services', '#pool-decks')}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: DEEP NAVY HIGH-CONVERSION ESTIMATE & WARRANTY CALLOUT */}
      <section className="bg-[#123B64] text-white py-24 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="scroll-reveal grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8 space-y-6">
              <p className="text-xs font-bold uppercase tracking-widest text-[#24B9D8]">
                Free On-Site Measurement &amp; Quote
              </p>
              <h2 className="font-display font-black text-[clamp(2.3rem,4.5vw,4.2rem)] leading-[0.96] tracking-tight">
                READY TO TRANSFORM YOUR GARAGE OR COMMERCIAL FLOOR?
              </h2>
              <p className="text-[#E7F4FA] text-base sm:text-lg max-w-2xl leading-relaxed">
                Request your complimentary estimate online or speak directly with Omar Epoxy LLC. Backed by an
                experience-driven approach and a 10-year warranty commitment on qualifying systems.
              </p>
              <div className="pt-3 flex flex-wrap items-center gap-x-12 gap-y-5">
                <BorderlessCTA
                  label="GET YOUR FREE FLOORING ESTIMATE"
                  tone="light"
                  size="lg"
                  onClick={() => onNavigate('/our-work', '#estimate-form')}
                />
                <BorderlessCTA
                  label={`CALL ${BRAND.phones[0].display}`}
                  href={BRAND.phones[0].href}
                  tone="light"
                  size="md"
                />
              </div>
            </div>

            <div className="lg:col-span-4 lg:border-l lg:border-white/15 lg:pl-10 space-y-5">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#24B9D8] font-bold">
                  Published Website Line
                </p>
                <a
                  href={BRAND.phones[0].href}
                  className="font-display font-black text-3xl text-white hover:text-[#24B9D8] transition-colors tabular-nums"
                >
                  {BRAND.phones[0].display}
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-[#24B9D8] font-bold">
                  Houston / Tomball Area Line
                </p>
                <a
                  href={BRAND.phones[1].href}
                  className="font-display font-black text-3xl text-white hover:text-[#24B9D8] transition-colors tabular-nums"
                >
                  {BRAND.phones[1].display}
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-[#24B9D8] font-bold">Direct Email</p>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="text-base font-semibold text-white hover:text-[#24B9D8] transition-colors"
                >
                  {BRAND.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
