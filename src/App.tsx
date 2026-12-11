import {useEffect, useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {CalorieAndWorkoutSection} from './components/CalorieAndWorkoutSection';
import {CommunityGallerySection} from './components/CommunityGallerySection';
import {ContactSection} from './components/ContactSection';
import {FloatingActions} from './components/FloatingActions';
import {Footer} from './components/Footer';
import {GallerySection} from './components/GallerySection';
import {HeroSection} from './components/HeroSection';
import {InstagramSection} from './components/InstagramSection';
import {Navbar} from './components/Navbar';
import {PayFeesSection} from './components/PayFeesSection';
import {PlansAndProofSection} from './components/PlansAndProofSection';
import {ProteinAndWaterSection} from './components/ProteinAndWaterSection';
import {RulesAndTermsSection} from './components/RulesAndTermsSection';
import {ServicesSection} from './components/ServicesSection';
import {TimerAndProgressSection} from './components/TimerAndProgressSection';
import {TrainersAndTimingsSection} from './components/TrainersAndTimingsSection';

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState('');
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuota = () => {
      setMapsQuotaExceeded(true);
    };
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  const scrollToTrialForm = (planName?: string) => {
    if (planName) {
      setSelectedPlan(planName);
    }
    const target = document.getElementById('trial-form');
    if (target) {
      target.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar onJoinClick={() => scrollToTrialForm()} />

      <main>
        <HeroSection onJoinClick={() => scrollToTrialForm()} />
        <AboutSection />
        <PlansAndProofSection onSelectPlan={(plan) => scrollToTrialForm(plan)} />
        <ServicesSection />
        <CalorieAndWorkoutSection />
        <ProteinAndWaterSection />
        <TimerAndProgressSection />
        <PayFeesSection />
        <TrainersAndTimingsSection />
        <RulesAndTermsSection />
        <GallerySection />
        <CommunityGallerySection />
        <ContactSection selectedPlan={selectedPlan} />
        <InstagramSection />
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
}
