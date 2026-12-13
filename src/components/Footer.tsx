import React from 'react';
import { Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND, PageRoute } from '../data/brandData';
import { BorderlessCTA, BrandLogo } from './UI';

interface FooterProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#161B21] text-white border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 pt-20 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pb-16 border-b border-white/15">
          {/* Prominent Brand Zone */}
          <div className="lg:col-span-5 space-y-6">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              aria-label="OMAR EPOXY LLC Home"
            >
              <BrandLogo variant="light" />
            </a>
            <p className="text-[#BFC8D0] text-base leading-relaxed max-w-md">
              Resinous epoxy flooring, decorative flake systems, metallic epoxy, urethane concrete, polished
              concrete, concrete repairs, staining, and pool deck coatings for residential and commercial spaces.
            </p>
            <div className="pt-2">
              <BorderlessCTA
                label="BOOK YOUR FLOORING CONSULTATION"
                tone="light"
                size="md"
                onClick={() => onNavigate('/our-work', '#estimate-form')}
              />
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3 space-y-4">
            <p className="font-display font-bold text-sm tracking-widest uppercase text-[#24B9D8]">
              Explore Pages
            </p>
            <ul className="space-y-3 text-sm font-semibold text-[#E9ECEF]">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/');
                  }}
                  className="hover:text-[#24B9D8] transition-colors"
                >
                  Home Overview
                </a>
              </li>
              <li>
                <a
                  href="/epoxy-floors"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/epoxy-floors');
                  }}
                  className="hover:text-[#24B9D8] transition-colors"
                >
                  Epoxy Flooring &amp; Garages
                </a>
              </li>
              <li>
                <a
                  href="/concrete-services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/concrete-services');
                  }}
                  className="hover:text-[#24B9D8] transition-colors"
                >
                  Concrete Services &amp; Pool Decks
                </a>
              </li>
              <li>
                <a
                  href="/our-work"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/our-work');
                  }}
                  className="hover:text-[#24B9D8] transition-colors"
                >
                  Our Work, About &amp; Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Verified Contact Details */}
          <div className="lg:col-span-4 space-y-4">
            <p className="font-display font-bold text-sm tracking-widest uppercase text-[#24B9D8]">
              Direct Contact
            </p>
            <div className="space-y-3.5 text-sm text-[#E9ECEF]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#24B9D8] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">{BRAND.serviceArea}</p>
                  <p className="text-xs text-[#BFC8D0] mt-0.5">{BRAND.hours}</p>
                </div>
              </div>

              {BRAND.phones.map((p) => (
                <div key={p.display} className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#24B9D8] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <a
                      href={p.href}
                      className="font-semibold text-white hover:text-[#24B9D8] transition-colors tabular-nums"
                    >
                      {p.display}
                    </a>
                    <span className="block text-xs text-[#BFC8D0]">{p.note}</span>
                  </div>
                </div>
              ))}

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#24B9D8] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${BRAND.email}`}
                  className="font-semibold text-white hover:text-[#24B9D8] transition-colors"
                >
                  {BRAND.email}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Instagram className="w-4 h-4 text-[#24B9D8] shrink-0" aria-hidden="true" />
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-white hover:text-[#24B9D8] transition-colors"
                >
                  {BRAND.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#BFC8D0]">
          <p>&copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <p>
            Official Website:{' '}
            <a
              href={BRAND.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-[#24B9D8] underline underline-offset-4"
            >
              omarepoxy.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
