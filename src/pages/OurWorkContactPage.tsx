import React, { useMemo, useRef, useState } from 'react';
import { Instagram, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import {
  BRAND,
  CONCEPT_VISUALS,
  FlooringAsset,
  HERO_VISUALS,
  OWNER_PHOTO,
  PageRoute,
  VERIFIED_OMAR_PHOTOS,
} from '../data/brandData';
import { useCinematicReveal } from '../hooks/useCinematicReveal';
import { BorderlessCTA, EditorialImage } from '../components/UI';
import { EstimateForm } from '../components/EstimateForm';

interface OurWorkContactPageProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
  defaultFlooring?: string;
}

type FilterCategory = 'all' | 'epoxy' | 'metallic' | 'concrete' | 'commercial' | 'concept';

export const OurWorkContactPage: React.FC<OurWorkContactPageProps> = ({
  onNavigate,
  defaultFlooring,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  useCinematicReveal(containerRef, []);

  const [filter, setFilter] = useState<FilterCategory>('all');

  const combinedGallery = useMemo(() => {
    const concepts: { item: FlooringAsset; isConcept: boolean }[] = [
      {
        item: {
          src: HERO_VISUALS.homeHero.src,
          alt: HERO_VISUALS.homeHero.alt,
          title: 'Signature Blue & Silver Collector Garage',
          category: 'metallic',
          origin: 'Architectural Concept Visual',
          caption: 'Conceptual showroom visualization illustrating electric-blue and metallic silver resin depth.',
        },
        isConcept: true,
      },
      {
        item: {
          src: CONCEPT_VISUALS.decorativeFlakeGarage.src,
          alt: CONCEPT_VISUALS.decorativeFlakeGarage.alt,
          title: 'Two-Car Full Broadcast Flake Garage',
          category: 'epoxy',
          origin: 'Architectural Concept Visual',
          caption: 'Conceptual modern residential bay showcasing granite-style decorative flake texture.',
        },
        isConcept: true,
      },
      {
        item: {
          src: CONCEPT_VISUALS.poolDeck.src,
          alt: CONCEPT_VISUALS.poolDeck.alt,
          title: 'Textured Slate Residential Pool Deck',
          category: 'pool',
          origin: 'Architectural Concept Visual',
          caption: 'Conceptual Texas backyard pool deck finishing.',
        },
        isConcept: true,
      },
      {
        item: {
          src: CONCEPT_VISUALS.concreteStaining.src,
          alt: CONCEPT_VISUALS.concreteStaining.alt,
          title: 'Mineral Stained Indoor-Outdoor Patio',
          category: 'concrete',
          origin: 'Architectural Concept Visual',
          caption: 'Conceptual architectural concrete staining and satin sealer finish.',
        },
        isConcept: true,
      },
    ];

    const verified = [OWNER_PHOTO, ...VERIFIED_OMAR_PHOTOS].map((item) => ({ item, isConcept: false }));

    const all = [...verified, ...concepts];
    if (filter === 'all') return all;
    if (filter === 'concept') return concepts;
    return all.filter((entry) =>
      filter === 'concrete'
        ? entry.item.category === 'concrete' || entry.item.category === 'pool'
        : entry.item.category === filter
    );
  }, [filter]);

  return (
    <div ref={containerRef}>
      {/* PAGE HERO */}
      <section className="relative min-h-[68vh] flex items-end pb-14 sm:pb-20 pt-32 overflow-hidden bg-[#161B21]">
        <img
          src={HERO_VISUALS.commercialHero.src}
          alt={HERO_VISUALS.commercialHero.alt}
          referrerPolicy="no-referrer"
          className="hero-parallax absolute inset-0 w-full h-[112%] -top-[6%] object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#161B21]/92 via-[#161B21]/55 to-[#161B21]/45"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-16">
          <p className="hero-reveal text-xs sm:text-sm font-bold uppercase tracking-widest text-[#24B9D8] mb-4">
            Page 04 · Portfolio, About &amp; Free Estimate · {HERO_VISUALS.commercialHero.origin}
          </p>
          <h1 className="hero-reveal font-display font-black text-white uppercase tracking-tight leading-[0.94] text-[clamp(2.4rem,5.4vw,4.7rem)] max-w-4xl">
            OUR WORK, CRAFTSMANSHIP &amp;{' '}
            <span className="text-[#24B9D8]">DIRECT CONTACT.</span>
          </h1>
          <p className="hero-reveal mt-5 text-base sm:text-lg text-[#E9ECEF] max-w-2xl leading-relaxed">
            Browse verified Omar Epoxy project photography alongside architectural system concepts, review our
            workmanship standards, and request a tailored flooring estimate.
          </p>
        </div>
      </section>

      {/* SECTION 1: OPEN EDITORIAL PORTFOLIO GALLERY (NO SQUARE-CARD GRID) */}
      <section id="gallery" className="bg-[#FAF9F5] text-[#161B21] py-20 lg:py-28 border-b border-[#123B64]/10">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 space-y-12">
          <div className="scroll-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-[#123B64]/15">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#167BC5] mb-3">
                Open Editorial Showcase
              </p>
              <h2 className="font-display font-black text-[clamp(2rem,3.8vw,3.4rem)] leading-[1.0]">
                FLOOR TRANSFORMATIONS &amp;{' '}
                <span className="text-[#167BC5]">SYSTEM FINISHES.</span>
              </h2>
            </div>

            {/* Interactive Filter Controls */}
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter flooring showcase">
              {(
                [
                  { id: 'all', label: 'All Showcases' },
                  { id: 'epoxy', label: 'Epoxy & Flake' },
                  { id: 'metallic', label: 'Metallic' },
                  { id: 'concrete', label: 'Concrete & Pool' },
                  { id: 'commercial', label: 'Commercial' },
                  { id: 'concept', label: 'Concept Visuals' },
                ] as { id: FilterCategory; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === tab.id
                      ? 'bg-[#123B64] text-white'
                      : 'bg-white text-[#334155] hover:text-[#167BC5]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Asymmetric Editorial Gallery Rows (Alternating 7/5 and 5/7 spans, zero boxes) */}
          <div className="space-y-16">
            {combinedGallery.map((entry, idx) => {
              const isEven = idx % 2 === 0;
              const isOwner = entry.item.src === OWNER_PHOTO.src;
              const isHighRes =
                entry.isConcept ||
                isOwner ||
                entry.item.src.includes('carousel_') ||
                entry.item.src.includes('about_1');
              return (
                <article
                  key={`${entry.item.title}-${idx}`}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-12 border-b border-[#123B64]/10 last:border-b-0"
                >
                  <div className={`${isEven ? 'lg:col-span-7' : 'lg:col-span-7 lg:order-2'}`}>
                    {isOwner ? (
                      <figure className="w-full overflow-hidden bg-[#161B21]">
                        <img
                          src={entry.item.src}
                          alt={entry.item.alt}
                          referrerPolicy="no-referrer"
                          className="w-full h-auto block object-contain"
                        />
                      </figure>
                    ) : (
                      <EditorialImage
                        src={entry.item.src}
                        alt={entry.item.alt}
                        aspectClass={isHighRes ? 'aspect-[16/10]' : 'aspect-[5/3]'}
                        originLabel={entry.item.origin}
                      />
                    )}
                  </div>
                  <div className={`${isEven ? 'lg:col-span-5' : 'lg:col-span-5 lg:order-1'} space-y-4`}>
                    <p className="text-xs font-bold uppercase tracking-widest text-[#167BC5]">
                      {String(idx + 1).padStart(2, '0')}. {entry.item.category} · {entry.item.origin}
                    </p>
                    <h3 className="font-display font-extrabold text-2xl sm:text-3xl leading-tight">
                      {entry.item.title}
                    </h3>
                    <p className="text-[#334155] leading-relaxed">{entry.item.caption}</p>
                    <div className="pt-2">
                      <BorderlessCTA
                        label="REQUEST ESTIMATE FOR THIS FINISH"
                        tone="blue"
                        size="sm"
                        onClick={() => {
                          const el = document.getElementById('estimate-form');
                          el?.scrollIntoView({ behavior: 'smooth' });
                        }}
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: ABOUT OMAR EPOXY & WARRANTY PRESENTATION */}
      <section id="about" className="bg-white text-[#161B21] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 space-y-20">
          <div className="scroll-reveal grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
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
                  {OWNER_PHOTO.origin}
                </span>
              </p>
            </div>
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-bold uppercase tracking-widest text-[#167BC5]">
                About {BRAND.name} &amp; The Owner
              </p>
              <h2 className="font-display font-black text-[clamp(2rem,3.8vw,3.4rem)] leading-[1.02]">
                CERTIFIED APPLICATORS SERVING{' '}
                <span className="text-[#167BC5]">HOUSTON &amp; THE GULF COAST.</span>
              </h2>
              <p className="text-[#334155] text-base sm:text-lg leading-relaxed">
                Omar Epoxy LLC is a concrete coating and commercial remodeling company serving Houston, Texas and
                surrounding Gulf Coast communities. We specialize in protective resin systems and decorative concrete
                finishing engineered to resist daily wear, abrasion, chemicals, and weathering.
              </p>
              <p className="text-[#475569] leading-relaxed">
                As certified applicators for major protective coating and cement resurfacing manufacturers, we place
                quality installation, trained crews, and clear communication ahead of shortcuts. Follow ongoing project
                updates on Instagram at{' '}
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#167BC5] font-semibold underline underline-offset-4"
                >
                  {BRAND.instagramHandle}
                </a>
                .
              </p>
            </div>
          </div>

          {/* Dedicated Experience & Warranty Presentation */}
          <div
            id="warranty"
            className="scroll-reveal bg-[#123B64] text-white p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
          >
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2.5 text-[#24B9D8] text-xs font-bold uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Workmanship &amp; Material Assurance</span>
              </div>
              <h3 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl leading-tight">
                15+ YEARS OF EXPERIENCE · 10-YEAR WARRANTY
              </h3>
              <p className="text-[#E7F4FA] leading-relaxed">
                Backed by decades-deep field craftsmanship and a 10-year warranty commitment on qualifying systems.
                Exact warranty terms, product coverage, and substrate prep requirements are confirmed in writing for
                your specific project prior to installation.
              </p>
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-10 space-y-4">
              <p className="text-sm text-[#BFC8D0] leading-relaxed">
                Every slab is evaluated individually for moisture, joint movement, and prior coatings so your finished
                floor carries authentic manufacturer and workmanship support.
              </p>
              <BorderlessCTA
                label="BOOK YOUR FLOORING CONSULTATION"
                tone="light"
                size="md"
                onClick={() => {
                  const el = document.getElementById('estimate-form');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: DIRECT CONTACT & FUNCTIONAL ESTIMATE FORM */}
      <section id="estimate-form" className="bg-[#FAF9F5] text-[#161B21] py-20 lg:py-28 border-t border-[#123B64]/10">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="scroll-reveal grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
            {/* Left Contact Summary */}
            <div className="lg:col-span-4 space-y-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#167BC5] mb-3">
                  Direct Estimates &amp; Consultations
                </p>
                <h2 className="font-display font-black text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.0]">
                  REQUEST YOUR <span className="text-[#167BC5]">FREE ESTIMATE.</span>
                </h2>
                <p className="mt-4 text-[#334155] leading-relaxed">
                  Tell us about your garage, warehouse, pool deck, or commercial concrete project. Attach photos if
                  available so our team can prepare an accurate initial assessment.
                </p>
              </div>

              <div className="space-y-5 pt-6 border-t border-[#123B64]/15 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#167BC5] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-[#161B21]">{BRAND.serviceArea}</p>
                    <p className="text-[#475569] mt-0.5">{BRAND.hours}</p>
                  </div>
                </div>

                {BRAND.phones.map((p) => (
                  <div key={p.display} className="flex items-start gap-3.5">
                    <Phone className="w-5 h-5 text-[#167BC5] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <a
                        href={p.href}
                        className="font-display font-extrabold text-xl text-[#161B21] hover:text-[#167BC5] transition-colors tabular-nums"
                      >
                        {p.display}
                      </a>
                      <p className="text-xs text-[#7F8D99]">{p.note}</p>
                    </div>
                  </div>
                ))}

                <div className="flex items-center gap-3.5">
                  <Mail className="w-5 h-5 text-[#167BC5] shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="font-semibold text-[#161B21] hover:text-[#167BC5] transition-colors"
                  >
                    {BRAND.email}
                  </a>
                </div>

                <div className="flex items-center gap-3.5">
                  <Instagram className="w-5 h-5 text-[#167BC5] shrink-0" aria-hidden="true" />
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#161B21] hover:text-[#167BC5] transition-colors"
                  >
                    {BRAND.instagramHandle}
                  </a>
                </div>
              </div>

              <div className="pt-4">
                <BorderlessCTA
                  label="BACK TO HOME OVERVIEW"
                  tone="dark"
                  size="sm"
                  onClick={() => onNavigate('/')}
                />
              </div>
            </div>

            {/* Right Clean Unboxed Estimate Form */}
            <div className="lg:col-span-8 bg-white p-7 sm:p-10 lg:p-12 border-t-4 border-[#167BC5]">
              <EstimateForm defaultFlooring={defaultFlooring} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
