import React, { useRef } from 'react';
import {
  BRAND,
  CONCEPT_VISUALS,
  HERO_VISUALS,
  PageRoute,
  VERIFIED_OMAR_PHOTOS,
} from '../data/brandData';
import { useCinematicReveal } from '../hooks/useCinematicReveal';
import { BorderlessCTA, EditorialImage } from '../components/UI';

interface ConcreteServicesPageProps {
  onNavigate: (page: PageRoute, hash?: string, defaultFlooring?: string) => void;
}

export const ConcreteServicesPage: React.FC<ConcreteServicesPageProps> = ({ onNavigate }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  useCinematicReveal(containerRef, []);

  const commercialDeck = VERIFIED_OMAR_PHOTOS[1];
  const urethanePhoto = VERIFIED_OMAR_PHOTOS[9];
  const polishedThumb = VERIFIED_OMAR_PHOTOS[10];

  return (
    <div ref={containerRef}>
      {/* HERO WITH VERIFIED 1920x1080 OMAR EPOXY POLISHED FLOOR PHOTO */}
      <section className="relative min-h-[82vh] flex items-end pb-16 sm:pb-24 pt-32 overflow-hidden bg-[#161B21]">
        <img
          src={HERO_VISUALS.concreteHero.src}
          alt={HERO_VISUALS.concreteHero.alt}
          referrerPolicy="no-referrer"
          className="hero-parallax absolute inset-0 w-full h-[112%] -top-[6%] object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#161B21]/92 via-[#161B21]/50 to-[#161B21]/40"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-16">
          <p className="hero-reveal text-xs sm:text-sm font-bold uppercase tracking-widest text-[#24B9D8] mb-4">
            Page 03 · Concrete Services &amp; Pool Decks · {HERO_VISUALS.concreteHero.origin}
          </p>
          <h1 className="hero-reveal font-display font-black text-white uppercase tracking-tight leading-[0.94] text-[clamp(2.4rem,5.4vw,4.7rem)] max-w-4xl">
            URETHANE CONCRETE, POLISHED SLABS &amp;{' '}
            <span className="text-[#24B9D8]">POOL DECKS.</span>
          </h1>
          <p className="hero-reveal mt-6 text-base sm:text-lg text-[#E9ECEF] max-w-2xl leading-relaxed">
            Dedicated concrete finishing, restoration, staining, urethane overlays, and backyard pool deck coatings
            installed by {BRAND.name} for residential and commercial properties.
          </p>
          <div className="hero-reveal mt-9">
            <BorderlessCTA
              label="UPGRADE YOUR CONCRETE"
              tone="light"
              size="lg"
              onClick={() => onNavigate('/our-work', '#estimate-form', 'Polished Concrete')}
            />
          </div>
        </div>
      </section>

      {/* SERVICE 1: URETHANE CONCRETE (WARM IVORY SPLIT) */}
      <section id="urethane" className="bg-[#FAF9F5] text-[#161B21] py-20 lg:py-28 border-b border-[#123B64]/10">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="scroll-reveal grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-bold uppercase tracking-widest text-[#167BC5]">01. Urethane Concrete</p>
              <h2 className="font-display font-black text-[clamp(2rem,3.8vw,3.3rem)] leading-[1.02]">
                HIGH-PERFORMANCE <span className="text-[#167BC5]">URETHANE CONCRETE.</span>
              </h2>
              <p className="text-[#334155] text-base sm:text-lg leading-relaxed">
                Designed for demanding commercial, kitchen, warehouse, and industrial environments where abrasive
                equipment, heavy washdowns, and harsh exposure wear down ordinary coatings.
              </p>
              <p className="text-[#475569] text-sm sm:text-base leading-relaxed">
                Paired with integral cove base detailing and textured broadcast options, our urethane concrete systems
                deliver seamless floor continuity tailored to your facility workflow.
              </p>
              <EditorialImage
                src={urethanePhoto.src}
                alt={urethanePhoto.alt}
                aspectClass="aspect-[5/3]"
                caption={urethanePhoto.caption}
                originLabel={urethanePhoto.origin}
              />
              <div className="pt-2">
                <BorderlessCTA
                  label="REQUEST URETHANE CONCRETE QUOTE"
                  tone="blue"
                  size="md"
                  onClick={() => onNavigate('/our-work', '#estimate-form', 'Urethane Concrete')}
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <EditorialImage
                src={CONCEPT_VISUALS.urethaneFacility.src}
                alt={CONCEPT_VISUALS.urethaneFacility.alt}
                aspectClass="aspect-[4/3]"
                caption="Clean commercial corridor featuring matte-satin charcoal urethane concrete and perimeter cove base."
                originLabel={CONCEPT_VISUALS.urethaneFacility.origin}
              />
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE 2: POLISHED CONCRETE (CHARCOAL EDITORIAL WIDE) */}
      <section id="polished" className="bg-[#161B21] text-white py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 space-y-12">
          <div className="scroll-reveal grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-widest text-[#24B9D8] mb-3">
                02. Polished Concrete
              </p>
              <h2 className="font-display font-black text-[clamp(2.1rem,4vw,3.5rem)] leading-[1.0]">
                REFINED SHEEN FROM{' '}
                <span className="text-[#24B9D8]">DIAMOND-HONED SLABS.</span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[#BFC8D0] leading-relaxed">
                We turn dull, dusty concrete slabs into clean, reflective surfaces with customized sheen levels—giving
                retail storefronts, showrooms, warehouses, and modern homes lasting durability with minimal upkeep.
              </p>
            </div>
          </div>

          <div className="scroll-reveal grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8">
              <EditorialImage
                src={HERO_VISUALS.concreteHero.src}
                alt={HERO_VISUALS.concreteHero.alt}
                aspectClass="aspect-[16/9]"
                caption="High-gloss commercial retail floor polished by Omar Epoxy LLC."
                originLabel={HERO_VISUALS.concreteHero.origin}
              />
            </div>
            <div className="lg:col-span-4 space-y-6">
              <EditorialImage
                src={polishedThumb.src}
                alt={polishedThumb.alt}
                aspectClass="aspect-[5/3]"
                caption={polishedThumb.caption}
                originLabel={polishedThumb.origin}
              />
              <BorderlessCTA
                label="BOOK POLISHED CONCRETE CONSULTATION"
                tone="light"
                size="md"
                onClick={() => onNavigate('/our-work', '#estimate-form', 'Polished Concrete')}
              />
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE 3 & 4: CONCRETE REPAIRS & CONCRETE STAINING (PURE WHITE ASYMMETRIC) */}
      <section id="repairs" className="bg-white text-[#161B21] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 space-y-20">
          {/* Concrete Repairs */}
          <div className="scroll-reveal grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <EditorialImage
                src={commercialDeck.src}
                alt={commercialDeck.alt}
                aspectClass="aspect-[16/9]"
                caption="Prepared, repaired, and coated commercial concrete deck finished by Omar Epoxy."
                originLabel={commercialDeck.origin}
              />
            </div>
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#167BC5]">03. Concrete Repairs</p>
              <h2 className="font-display font-black text-[clamp(2rem,3.5vw,3.1rem)] leading-[1.02]">
                STRUCTURAL PREP, CRACK CHASING &amp;{' '}
                <span className="text-[#167BC5]">SLAB RESTORATION.</span>
              </h2>
              <p className="text-[#334155] leading-relaxed">
                Pitted concrete, hairline cracking, spalled expansion joints, and surface delamination never stay
                hidden under cheap paint. Before installing any resin or decorative finish, our crew grinds, routes,
                patches, and profiles the slab to restore sound concrete integrity.
              </p>
              <div className="pt-2">
                <BorderlessCTA
                  label="SCHEDULE CONCRETE REPAIR ASSESSMENT"
                  tone="blue"
                  size="md"
                  onClick={() => onNavigate('/our-work', '#estimate-form', 'Concrete Repairs')}
                />
              </div>
            </div>
          </div>

          {/* Concrete Staining */}
          <div
            id="staining"
            className="scroll-reveal grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-16 border-t border-[#123B64]/15"
          >
            <div className="lg:col-span-5 space-y-5 order-2 lg:order-1">
              <p className="text-xs font-bold uppercase tracking-widest text-[#167BC5]">04. Concrete Staining</p>
              <h2 className="font-display font-black text-[clamp(2rem,3.5vw,3.1rem)] leading-[1.02]">
                RICH MINERAL &amp; <span className="text-[#167BC5]">ARCHITECTURAL TONES.</span>
              </h2>
              <p className="text-[#334155] leading-relaxed">
                Concrete staining transforms interior slabs, covered patios, walkways, and living spaces with rich,
                variegated earth and slate coloration sealed beneath UV-stable satin or gloss topcoats.
              </p>
              <div className="pt-2">
                <BorderlessCTA
                  label="EXPLORE CONCRETE STAINING OPTIONS"
                  tone="dark"
                  size="md"
                  onClick={() => onNavigate('/our-work', '#estimate-form', 'Concrete Staining')}
                />
              </div>
            </div>
            <div className="lg:col-span-7 order-1 lg:order-2">
              <EditorialImage
                src={CONCEPT_VISUALS.concreteStaining.src}
                alt={CONCEPT_VISUALS.concreteStaining.alt}
                aspectClass="aspect-[4/3]"
                caption="Indoor-outdoor mineral concrete staining paired with architectural satin sealing."
                originLabel={CONCEPT_VISUALS.concreteStaining.origin}
              />
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE 5: POOL DECKS (FULL-WIDTH LUXURY TRANSFORMATION) */}
      <section id="pool-decks" className="bg-[#E9ECEF] text-[#161B21] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 space-y-12">
          <div className="scroll-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-widest text-[#167BC5] mb-3">
                05. Pool Deck Coatings
              </p>
              <h2 className="font-display font-black text-[clamp(2.1rem,4vw,3.6rem)] leading-[1.0]">
                BACKYARD POOL DECK <span className="text-[#167BC5]">FINISHES &amp; RESURFACING.</span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[#334155] leading-relaxed">
                Refresh weathered, cracked, or sun-faded pool surrounds with decorative concrete coatings engineered
                for barefoot comfort, clean drainage lines, and enduring outdoor appeal.
              </p>
            </div>
          </div>

          <div className="scroll-reveal">
            <EditorialImage
              src={CONCEPT_VISUALS.poolDeck.src}
              alt={CONCEPT_VISUALS.poolDeck.alt}
              aspectClass="aspect-[16/9]"
              caption="Luxury residential pool deck concept featuring textured cool-slate concrete resurfacing."
              originLabel={CONCEPT_VISUALS.poolDeck.origin}
            />
          </div>

          <div className="scroll-reveal pt-6 flex flex-wrap items-center justify-between gap-6 border-t border-[#123B64]/15">
            <h3 className="font-display font-black text-2xl sm:text-3xl">
              GIVE YOUR PROPERTY A NEW FINISH.
            </h3>
            <BorderlessCTA
              label="GET YOUR FREE FLOORING ESTIMATE"
              tone="blue"
              size="lg"
              onClick={() => onNavigate('/our-work', '#estimate-form', 'Pool Deck Coating')}
            />
          </div>
        </div>
      </section>
    </div>
  );
};
