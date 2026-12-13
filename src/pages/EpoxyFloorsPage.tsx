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

interface EpoxyFloorsPageProps {
  onNavigate: (page: PageRoute, hash?: string, defaultFlooring?: string) => void;
}

export const EpoxyFloorsPage: React.FC<EpoxyFloorsPageProps> = ({ onNavigate }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  useCinematicReveal(containerRef, []);

  const crewPhoto = VERIFIED_OMAR_PHOTOS[0];
  const flakeGarage = VERIFIED_OMAR_PHOTOS[3];
  const metallicPhoto = VERIFIED_OMAR_PHOTOS[4];
  const labBluePhoto = VERIFIED_OMAR_PHOTOS[5];
  const fullFlake = VERIFIED_OMAR_PHOTOS[6];
  const partialFlake = VERIFIED_OMAR_PHOTOS[7];
  const solidEpoxy = VERIFIED_OMAR_PHOTOS[8];
  const coveBase = VERIFIED_OMAR_PHOTOS[11];
  const antiSlip = VERIFIED_OMAR_PHOTOS[12];
  const antiStatic = VERIFIED_OMAR_PHOTOS[13];

  return (
    <div ref={containerRef}>
      {/* HERO */}
      <section className="relative min-h-[82vh] flex items-end pb-16 sm:pb-24 pt-32 overflow-hidden bg-[#161B21]">
        <img
          src={HERO_VISUALS.epoxyHero.src}
          alt={HERO_VISUALS.epoxyHero.alt}
          referrerPolicy="no-referrer"
          className="hero-parallax absolute inset-0 w-full h-[112%] -top-[6%] object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#161B21]/92 via-[#161B21]/45 to-[#161B21]/35"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-16">
          <p className="hero-reveal text-xs sm:text-sm font-bold uppercase tracking-widest text-[#24B9D8] mb-4">
            Page 02 · Epoxy Flooring &amp; Garage Transformations · {HERO_VISUALS.epoxyHero.origin}
          </p>
          <h1 className="hero-reveal font-display font-black text-white uppercase tracking-tight leading-[0.94] text-[clamp(2.5rem,5.5vw,4.8rem)] max-w-4xl">
            GARAGE EPOXY FLOORS &amp;{' '}
            <span className="text-[#24B9D8]">METALLIC SYSTEMS.</span>
          </h1>
          <p className="hero-reveal mt-6 text-base sm:text-lg text-[#E9ECEF] max-w-2xl leading-relaxed">
            Seamless residential garage coatings, custom three-dimensional metallic epoxy, partial &amp; full-broadcast
            decorative flake, and high-build solid-color systems built for everyday longevity.
          </p>
          <div className="hero-reveal mt-9">
            <BorderlessCTA
              label="TRANSFORM YOUR GARAGE TODAY"
              tone="light"
              size="lg"
              onClick={() => onNavigate('/our-work', '#estimate-form', 'Epoxy Garage Floor')}
            />
          </div>
        </div>
      </section>

      {/* SECTION 1: RESIDENTIAL GARAGE TRANSFORMATIONS (WARM IVORY) */}
      <section id="garage-epoxy" className="bg-[#FAF9F5] text-[#161B21] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 space-y-16">
          <div className="scroll-reveal grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <EditorialImage
                src={CONCEPT_VISUALS.decorativeFlakeGarage.src}
                alt={CONCEPT_VISUALS.decorativeFlakeGarage.alt}
                aspectClass="aspect-[4/3]"
                caption="Clean two-car residential garage layout showcasing full-broadcast slate and charcoal flake."
                originLabel={CONCEPT_VISUALS.decorativeFlakeGarage.origin}
              />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs font-bold uppercase tracking-widest text-[#167BC5]">
                Garage Epoxy Flooring
              </p>
              <h2 className="font-display font-black text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.02]">
                CLEAN, SEAMLESS &amp; <span className="text-[#167BC5]">LOW MAINTENANCE.</span>
              </h2>
              <p className="text-[#334155] leading-relaxed">
                Bare garage concrete dusts, stains from hot tires and oil drips, and cracks over time. Our garage
                flooring systems seal your concrete behind a protective epoxy and polyurea/polyaspartic topcoat matrix
                that cuts upkeep time and keeps your garage looking showroom-fresh.
              </p>
              <EditorialImage
                src={flakeGarage.src}
                alt={flakeGarage.alt}
                aspectClass="aspect-[5/3]"
                caption={flakeGarage.caption}
                originLabel={flakeGarage.origin}
              />
              <div className="pt-2">
                <BorderlessCTA
                  label="GET YOUR FREE GARAGE ESTIMATE"
                  tone="blue"
                  size="md"
                  onClick={() => onNavigate('/our-work', '#estimate-form', 'Epoxy Garage Floor')}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: METALLIC EPOXY FLOORING (CHARCOAL) */}
      <section id="metallic-epoxy" className="bg-[#161B21] text-white py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 space-y-14">
          <div className="scroll-reveal grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-10 border-b border-white/15">
            <div className="lg:col-span-8">
              <p className="text-xs font-bold uppercase tracking-widest text-[#24B9D8] mb-3">
                Custom Pigment Artistry
              </p>
              <h2 className="font-display font-black text-[clamp(2.1rem,4vw,3.6rem)] leading-[1.0]">
                METALLIC EPOXY WITH{' '}
                <span className="text-[#24B9D8]">MIRROR-LIKE DEPTH.</span>
              </h2>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <BorderlessCTA
                label="REQUEST METALLIC SAMPLE CONSULTATION"
                tone="light"
                size="sm"
                onClick={() => onNavigate('/our-work', '#estimate-form', 'Metallic Epoxy')}
              />
            </div>
          </div>

          <div className="scroll-reveal grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-[#E9ECEF] text-base sm:text-lg leading-relaxed">
                Metallic pigments blended into crystal-clear epoxy resin create organic veining, liquid silver
                reflections, and deep cobalt or charcoal movement across every square foot—never repeating the same
                pattern twice.
              </p>
              <p className="text-[#BFC8D0] text-sm sm:text-base leading-relaxed">
                Ideal for collector garages, residential interiors, gyms, showrooms, and boutique commercial spaces
                seeking seamless visual impact.
              </p>
              <EditorialImage
                src={metallicPhoto.src}
                alt={metallicPhoto.alt}
                aspectClass="aspect-[5/3]"
                caption={metallicPhoto.caption}
                originLabel={metallicPhoto.origin}
              />
            </div>
            <div className="lg:col-span-7">
              <EditorialImage
                src={HERO_VISUALS.homeHero.src}
                alt={HERO_VISUALS.homeHero.alt}
                aspectClass="aspect-[16/9]"
                caption="Electric blue and silver metallic resin depth under architectural garage lighting."
                originLabel={HERO_VISUALS.homeHero.origin}
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: DECORATIVE FLAKE & SOLID COLOR EPOXY (WHITE EDITORIAL SPLIT) */}
      <section id="flake-flooring" className="bg-white text-[#161B21] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 space-y-16">
          <div className="scroll-reveal max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#167BC5] mb-3">
              Verified Garage &amp; Workshop Coatings
            </p>
            <h2 className="font-display font-black text-[clamp(2.1rem,3.8vw,3.4rem)] leading-[1.02]">
              PARTIAL FLAKE, FULL BROADCAST &amp; <span className="text-[#167BC5]">SOLID EPOXY.</span>
            </h2>
          </div>

          <div className="scroll-reveal space-y-12">
            {/* Editorial Horizontal Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-8 border-t border-[#123B64]/15">
              <div className="lg:col-span-4">
                <EditorialImage
                  src={fullFlake.src}
                  alt={fullFlake.alt}
                  aspectClass="aspect-[5/3]"
                  originLabel={fullFlake.origin}
                />
              </div>
              <div className="lg:col-span-8 space-y-3">
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl">
                  01. Full Broadcast Flake System
                </h3>
                <p className="text-[#334155] leading-relaxed max-w-3xl">
                  The base coat is completely saturated to rejection with multi-size decorative chips, producing a
                  granite-like finish with added thickness, texture, and enduring surface protection.
                </p>
              </div>
            </div>

            {/* Editorial Horizontal Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-8 border-t border-[#123B64]/15">
              <div className="lg:col-span-4">
                <EditorialImage
                  src={partialFlake.src}
                  alt={partialFlake.alt}
                  aspectClass="aspect-[5/3]"
                  originLabel={partialFlake.origin}
                />
              </div>
              <div className="lg:col-span-8 space-y-3">
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl">
                  02. Partial Flake System
                </h3>
                <p className="text-[#334155] leading-relaxed max-w-3xl">
                  A pigmented epoxy base coat accented with a measured broadcast of decorative chips, letting your
                  selected base color shine through while adding visual texture and grip.
                </p>
              </div>
            </div>

            {/* Editorial Horizontal Row 3 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-8 border-t border-[#123B64]/15">
              <div className="lg:col-span-4">
                <EditorialImage
                  src={solidEpoxy.src}
                  alt={solidEpoxy.alt}
                  aspectClass="aspect-[5/3]"
                  originLabel={solidEpoxy.origin}
                />
              </div>
              <div className="lg:col-span-8 space-y-3">
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl">
                  03. Solid Color Epoxy Systems
                </h3>
                <p className="text-[#334155] leading-relaxed max-w-3xl">
                  Clean, uniform high-build solid-pigment epoxy designed for heavy-traffic commercial bays, workshops,
                  and industrial spaces needing crisp reflectivity and straightforward sanitation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: COMMERCIAL EPOXY & SURFACE PREPARATION (ARCHITECTURAL GREY) */}
      <section id="commercial-epoxy" className="bg-[#E9ECEF] text-[#161B21] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 space-y-16">
          <div className="scroll-reveal grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-bold uppercase tracking-widest text-[#167BC5]">
                Commercial, Lab &amp; Preparation Craft
              </p>
              <h2 className="font-display font-black text-[clamp(2rem,3.8vw,3.3rem)] leading-[1.02]">
                INDUSTRIAL EPOXY, COVE BASE &amp;{' '}
                <span className="text-[#167BC5]">SURFACE PREP.</span>
              </h2>
              <p className="text-[#334155] leading-relaxed">
                Alongside residential garages, {BRAND.name} installs commercial and laboratory flooring including
                sanitary cove base transitions, anti-slip safety textures, and anti-static coatings. Every system starts
                with mechanical slab preparation and careful resin application.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-3 border-t border-[#123B64]/15">
                <EditorialImage
                  src={coveBase.src}
                  alt={coveBase.alt}
                  aspectClass="aspect-[5/3]"
                  caption="Sanitary Cove Base"
                  originLabel={coveBase.origin}
                />
                <EditorialImage
                  src={antiSlip.src}
                  alt={antiSlip.alt}
                  aspectClass="aspect-[5/3]"
                  caption="Anti-Slip Texture"
                  originLabel={antiSlip.origin}
                />
                <EditorialImage
                  src={antiStatic.src}
                  alt={antiStatic.alt}
                  aspectClass="aspect-[5/3]"
                  caption="Anti-Static System"
                  originLabel={antiStatic.origin}
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-8">
              <EditorialImage
                src={labBluePhoto.src}
                alt={labBluePhoto.alt}
                aspectClass="aspect-[5/3]"
                caption={labBluePhoto.caption}
                originLabel={labBluePhoto.origin}
              />
              <EditorialImage
                src={crewPhoto.src}
                alt={crewPhoto.alt}
                aspectClass="aspect-[16/10]"
                caption="Active resin pour and gauge-rake spreading by Omar Epoxy applicators."
                originLabel={crewPhoto.origin}
              />
            </div>
          </div>

          <div className="scroll-reveal pt-10 border-t border-[#123B64]/15 flex flex-wrap items-center justify-between gap-6">
            <div>
              <h3 className="font-display font-black text-2xl sm:text-3xl text-[#161B21]">
                READY TO UPGRADE YOUR GARAGE OR FACILITY FLOOR?
              </h3>
              <p className="text-sm text-[#475569] mt-1">
                Schedule an on-site slab evaluation and written quote anywhere across Houston and the Gulf Coast.
              </p>
            </div>
            <BorderlessCTA
              label="GET YOUR PROJECT STARTED"
              tone="blue"
              size="lg"
              onClick={() => onNavigate('/our-work', '#estimate-form', 'Epoxy Garage Floor')}
            />
          </div>
        </div>
      </section>
    </div>
  );
};
