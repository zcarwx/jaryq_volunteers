import { lazy, Suspense, useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutAndStats } from './components/AboutAndStats';
import { TeamsAndManagement } from './components/TeamsAndManagement';
import { DirectionsAndBenefits } from './components/DirectionsAndBenefits';
import { ProjectsGallery } from './components/ProjectsGallery';
import { NewsSection } from './components/NewsSection';
import { BranchesAndTeam } from './components/BranchesAndTeam';
import { DepartmentsAndSocials } from './components/DepartmentsAndSocials';
import { FaqSection } from './components/FaqSection';
import { CtaAndContacts } from './components/CtaAndContacts';
import { ApplicationModal, DepartmentModal, PartnerModal, PrivacyModal } from './components/Modals';
import { SEO_DATA } from './data/siteData';

// Код админки загружается только при открытии #/admin.
const AdminPage = lazy(() => import('./components/admin/AdminPage').then((m) => ({ default: m.AdminPage })));

const isAdminHash = () => window.location.hash === '#/admin';

function setMeta(selector, content) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute('content', content);
}

export default function App() {
  const [lang, setLang] = useState('ru');
  const [openModal, setOpenModal] = useState(null); // null | 'volunteer' | 'partner'
  const [modalDirection, setModalDirection] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  const [isAdmin, setIsAdmin] = useState(isAdminHash);

  // Простая маршрутизация по hash — работает на GitHub Pages без серверных правил.
  useEffect(() => {
    const onHashChange = () => setIsAdmin(isAdminHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (isAdmin) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [isAdmin]);

  // Язык документа и SEO-теги — синхронно с переключателем RU / ҚАЗ.
  useEffect(() => {
    document.documentElement.lang = lang === 'kz' ? 'kk' : 'ru';
    document.title = SEO_DATA.title[lang];
    setMeta('meta[name="description"]', SEO_DATA.description[lang]);
    setMeta('meta[property="og:title"]', SEO_DATA.title[lang]);
    setMeta('meta[property="og:description"]', SEO_DATA.description[lang]);
    setMeta('meta[property="og:locale"]', SEO_DATA.ogLocale[lang]);
  }, [lang]);

  const handleOpenModal = (direction = '') => {
    setModalDirection(direction);
    setOpenModal('volunteer');
  };
  const openPartner = () => setOpenModal('partner');
  const openPrivacy = () => setIsPrivacyOpen(true);

  if (isAdmin) {
    return (
      <MotionConfig reducedMotion="user">
        <Suspense fallback={<div className="min-h-screen bg-[#F4F9FD]" />}>
          <AdminPage lang={lang} setLang={setLang} />
        </Suspense>
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-slate-900 flex flex-col">
        <Navbar lang={lang} setLang={setLang} onOpenModal={handleOpenModal} />

        <main className="flex-1">
          <Hero lang={lang} onOpenModal={handleOpenModal} />
          <AboutAndStats lang={lang} />
          <TeamsAndManagement lang={lang} />
          <DirectionsAndBenefits lang={lang} />
          <ProjectsGallery lang={lang} />
          <NewsSection lang={lang} />
          <BranchesAndTeam lang={lang} />
          <DepartmentsAndSocials lang={lang} onSelectDepartment={setSelectedDepartment} />
          <FaqSection lang={lang} />
          <CtaAndContacts
            lang={lang}
            onOpenModal={handleOpenModal}
            onOpenPartner={openPartner}
            onOpenPrivacy={openPrivacy}
          />
        </main>

        <DepartmentModal
          department={selectedDepartment}
          lang={lang}
          onClose={() => setSelectedDepartment(null)}
          onApply={(direction) => handleOpenModal(direction)}
        />

        <ApplicationModal
          isOpen={openModal === 'volunteer'}
          initialDirection={modalDirection}
          lang={lang}
          onClose={() => setOpenModal(null)}
          onOpenPrivacy={openPrivacy}
        />

        <PartnerModal
          isOpen={openModal === 'partner'}
          lang={lang}
          onClose={() => setOpenModal(null)}
          onOpenPrivacy={openPrivacy}
        />

        <PrivacyModal isOpen={isPrivacyOpen} lang={lang} onClose={() => setIsPrivacyOpen(false)} />
      </div>
    </MotionConfig>
  );
}
