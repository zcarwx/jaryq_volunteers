import { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutAndStats } from './components/AboutAndStats';
import { TeamsAndManagement } from './components/TeamsAndManagement';
import { DirectionsAndBenefits } from './components/DirectionsAndBenefits';
import { ProjectsGallery } from './components/ProjectsGallery';
import { BranchesAndTeam } from './components/BranchesAndTeam';
import { DepartmentsAndSocials } from './components/DepartmentsAndSocials';
import { FaqSection } from './components/FaqSection';
import { CtaAndContacts } from './components/CtaAndContacts';
import { ApplicationModal, DepartmentModal, PartnerModal, PrivacyModal } from './components/Modals';
import { SEO_DATA } from './data/siteData';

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
