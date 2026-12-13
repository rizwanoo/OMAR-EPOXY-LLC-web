import { useEffect, useState } from 'react';
import { PageRoute } from './data/brandData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { EpoxyFloorsPage } from './pages/EpoxyFloorsPage';
import { ConcreteServicesPage } from './pages/ConcreteServicesPage';
import { OurWorkContactPage } from './pages/OurWorkContactPage';

const PAGE_META: Record<PageRoute, { title: string; description: string }> = {
  '/': {
    title: 'OMAR EPOXY LLC | Luxury Epoxy Flooring & Concrete Finishing',
    description:
      'Premium epoxy garage floors, metallic epoxy, decorative flake, polished concrete, urethane concrete, repairs, staining, and pool decks by Omar Epoxy LLC.',
  },
  '/epoxy-floors': {
    title: 'Epoxy Garage Floors & Metallic Epoxy | OMAR EPOXY LLC',
    description:
      'Explore residential garage epoxy, full-broadcast decorative flake, metallic epoxy, and commercial epoxy flooring installed by Omar Epoxy LLC.',
  },
  '/concrete-services': {
    title: 'Urethane Concrete, Polished Concrete & Pool Decks | OMAR EPOXY LLC',
    description:
      'Urethane concrete, diamond-polished concrete, concrete repairs, concrete staining, and pool deck resurfacing across Houston and the Gulf Coast.',
  },
  '/our-work': {
    title: 'Our Work, About & Free Estimate | OMAR EPOXY LLC',
    description:
      'View verified Omar Epoxy flooring projects, learn about our certified application process, and request a free on-site flooring estimate.',
  },
};

function parseRoute(pathname: string): PageRoute {
  if (pathname.startsWith('/epoxy-floors')) return '/epoxy-floors';
  if (pathname.startsWith('/concrete-services')) return '/concrete-services';
  if (pathname.startsWith('/our-work')) return '/our-work';
  return '/';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() =>
    typeof window !== 'undefined' ? parseRoute(window.location.pathname) : '/'
  );
  const [defaultFlooring, setDefaultFlooring] = useState<string | undefined>(undefined);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const meta = PAGE_META[currentPage];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);
  }, [currentPage]);

  const handleNavigate = (page: PageRoute, hash?: string, flooringOption?: string) => {
    if (flooringOption) setDefaultFlooring(flooringOption);
    const targetUrl = hash ? `${page}${hash}` : page;
    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
    setCurrentPage(page);

    if (hash) {
      const targetId = hash.replace('#', '');
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-[#161B21]">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentPage === '/' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === '/epoxy-floors' && <EpoxyFloorsPage onNavigate={handleNavigate} />}
        {currentPage === '/concrete-services' && <ConcreteServicesPage onNavigate={handleNavigate} />}
        {currentPage === '/our-work' && (
          <OurWorkContactPage onNavigate={handleNavigate} defaultFlooring={defaultFlooring} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
