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
import { ApplicationModal, DepartmentModal } from './components/Modals';

export default function App() {
  const [lang, setLang] = useState('ru');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalDirection, setModalDirection] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState(null);

  useEffect(() => {
    document.documentElement.lang = lang === 'kz' ? 'kk' : 'ru';
  }, [lang]);

  const handleOpenModal = (direction = '') => {
    setModalDirection(direction);
    setIsModalOpen(true);
  };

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
          <DepartmentsAndSocials
            lang={lang}
            onSelectDepartment={setSelectedDepartment}
          />
          <FaqSection lang={lang} />
          <CtaAndContacts lang={lang} onOpenModal={handleOpenModal} />
        </main>

        <DepartmentModal
          department={selectedDepartment}
          lang={lang}
          onClose={() => setSelectedDepartment(null)}
          onApply={(direction) => handleOpenModal(direction)}
        />

        <ApplicationModal
          isOpen={isModalOpen}
          initialDirection={modalDirection}
          lang={lang}
          onClose={() => setIsModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
