import React, { useEffect, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { PageRoute } from '../data/brandData';
import { BorderlessCTA, BrandLogo } from './UI';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, hash?: string) => void;
}

interface DropdownMenu {
  id: 'epoxy' | 'concrete' | 'work';
  label: string;
  route: PageRoute;
  items: { label: string; hash: string }[];
}

const DROPDOWNS: DropdownMenu[] = [
  {
    id: 'epoxy',
    label: 'Epoxy Floors',
    route: '/epoxy-floors',
    items: [
      { label: 'Garage Epoxy Floors', hash: '#garage-epoxy' },
      { label: 'Metallic Epoxy Systems', hash: '#metallic-epoxy' },
      { label: 'Decorative Flake Flooring', hash: '#flake-flooring' },
      { label: 'Commercial & Solid Epoxy', hash: '#commercial-epoxy' },
    ],
  },
  {
    id: 'concrete',
    label: 'Concrete Services',
    route: '/concrete-services',
    items: [
      { label: 'Urethane Concrete', hash: '#urethane' },
      { label: 'Polished Concrete', hash: '#polished' },
      { label: 'Concrete Repairs', hash: '#repairs' },
      { label: 'Concrete Staining', hash: '#staining' },
      { label: 'Pool Deck Coatings', hash: '#pool-decks' },
    ],
  },
  {
    id: 'work',
    label: 'Our Work',
    route: '/our-work',
    items: [
      { label: 'Project Gallery', hash: '#gallery' },
      { label: 'About Omar Epoxy', hash: '#about' },
      { label: 'Warranty & Experience', hash: '#warranty' },
      { label: 'Free Estimate Form', hash: '#estimate-form' },
    ],
  },
];

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (route: PageRoute, hash?: string) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigate(route, hash);
  };

  const isLightMode = scrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isLightMode
          ? 'bg-white/95 backdrop-blur-md text-[#161B21] border-b border-[#123B64]/10 shadow-[0_6px_30px_rgba(18,59,100,0.06)]'
          : 'bg-gradient-to-b from-[#161B21]/65 via-[#161B21]/30 to-transparent text-white'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-20 lg:h-24 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Large Prominent Brand Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          aria-label="OMAR EPOXY LLC Home"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24B9D8]"
        >
          <BrandLogo variant={isLightMode ? 'dark' : 'light'} />
        </a>

        {/* Zone 2: Concise Single-Line Navigation Links with Seamless Dropdown Hover */}
        <nav
          className="hidden xl:flex items-center gap-7 text-sm font-bold tracking-wide"
          aria-label="Primary Navigation"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/');
            }}
            className={`whitespace-nowrap shrink-0 py-2 transition-colors ${
              currentPage === '/'
                ? isLightMode
                  ? 'text-[#167BC5]'
                  : 'text-[#24B9D8]'
                : isLightMode
                ? 'text-[#161B21] hover:text-[#167BC5]'
                : 'text-white/95 hover:text-[#24B9D8]'
            }`}
          >
            Home
          </a>

          {DROPDOWNS.map((menu) => {
            const isOpen = openDropdown === menu.id;
            const isActive = currentPage === menu.route;
            return (
              <div
                key={menu.id}
                className="relative"
                onMouseEnter={() => setOpenDropdown(menu.id)}
                onMouseLeave={() => setOpenDropdown((prev) => (prev === menu.id ? null : prev))}
              >
                <button
                  type="button"
                  onClick={() => handleLinkClick(menu.route)}
                  onFocus={() => setOpenDropdown(menu.id)}
                  aria-expanded={isOpen}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 py-2 transition-colors cursor-pointer ${
                    isActive
                      ? isLightMode
                        ? 'text-[#167BC5]'
                        : 'text-[#24B9D8]'
                      : isLightMode
                      ? 'text-[#161B21] hover:text-[#167BC5]'
                      : 'text-white/95 hover:text-[#24B9D8]'
                  }`}
                >
                  <span>{menu.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {/* Invisible pt-3 hover bridge prevents dropdown from closing when cursor moves down */}
                {isOpen && (
                  <div className="absolute left-0 top-full pt-3 w-64 z-50">
                    <div className="bg-white text-[#161B21] shadow-[0_24px_48px_rgba(18,59,100,0.16)] border-t-2 border-[#167BC5] py-3">
                      {menu.items.map((item) => (
                        <a
                          key={item.hash}
                          href={`${menu.route}${item.hash}`}
                          onClick={(e) => {
                            e.preventDefault();
                            handleLinkClick(menu.route, item.hash);
                          }}
                          className="block px-5 py-2.5 text-sm font-semibold text-[#161B21] hover:bg-[#E7F4FA] hover:text-[#167BC5] transition-colors whitespace-nowrap"
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          <a
            href="/our-work#estimate-form"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/our-work', '#estimate-form');
            }}
            className={`whitespace-nowrap shrink-0 py-2 transition-colors ${
              isLightMode
                ? 'text-[#161B21] hover:text-[#167BC5]'
                : 'text-white/95 hover:text-[#24B9D8]'
            }`}
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Single Borderless Primary CTA + Mobile Drawer Trigger */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="hidden md:block">
            <BorderlessCTA
              label="GET YOUR FREE ESTIMATE"
              tone={isLightMode ? 'blue' : 'light'}
              size="sm"
              onClick={() => handleLinkClick('/our-work', '#estimate-form')}
            />
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className={`xl:hidden p-2.5 min-h-[44px] min-w-[44px] inline-flex items-center justify-center transition-colors ${
              isLightMode ? 'text-[#161B21]' : 'text-white'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-white text-[#161B21] border-t border-[#123B64]/10 px-6 py-6 max-h-[82vh] overflow-y-auto">
          <div className="flex flex-col divide-y divide-[#123B64]/10">
            <button
              type="button"
              onClick={() => handleLinkClick('/')}
              className="py-4 text-left font-display font-extrabold text-xl tracking-tight text-[#161B21]"
            >
              Home
            </button>
            {DROPDOWNS.map((menu) => (
              <div key={menu.id} className="py-4">
                <button
                  type="button"
                  onClick={() => handleLinkClick(menu.route)}
                  className="font-display font-extrabold text-xl tracking-tight text-[#161B21] mb-2 block"
                >
                  {menu.label}
                </button>
                <div className="flex flex-col gap-1.5 pl-3">
                  {menu.items.map((item) => (
                    <button
                      key={item.hash}
                      type="button"
                      onClick={() => handleLinkClick(menu.route, item.hash)}
                      className="text-left py-1.5 text-sm font-semibold text-[#475569] hover:text-[#167BC5]"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            <div className="pt-5">
              <BorderlessCTA
                label="GET YOUR FREE ESTIMATE"
                tone="blue"
                size="md"
                onClick={() => handleLinkClick('/our-work', '#estimate-form')}
              />
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
