import {useEffect, useState} from 'react';
import {ContactSection} from './components/ContactSection';
import {FitnessToolsSection} from './components/FitnessToolsSection';
import {FloatingActions} from './components/FloatingActions';
import {Footer} from './components/Footer';
import {GallerySection} from './components/GallerySection';
import {HallOfFameSection} from './components/HallOfFameSection';
import {HeroSection} from './components/HeroSection';
import {ImportantNotesSection} from './components/ImportantNotesSection';
import {InstagramSection} from './components/InstagramSection';
import {Navbar} from './components/Navbar';
import {PayFeesSection} from './components/PayFeesSection';
import {PlansSection} from './components/PlansSection';
import {RevealSection} from './components/RevealSection';
import {ReviewsSection} from './components/ReviewsSection';
import {RulesAndTermsSection} from './components/RulesAndTermsSection';
import {TimingsBanner} from './components/TimingsBanner';
import {TrainersAndTimingsSection} from './components/TrainersAndTimingsSection';
import {TransformationsSection} from './components/TransformationsSection';
import {WhyChooseSection} from './components/WhyChooseSection';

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
        <div className="bg-zinc-900 border-b border-yellow-400 text-zinc-100 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-yellow-400 hover:text-yellow-300"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar onJoinClick={() => scrollToTrialForm()} />

      <main>
        {/* 1. Hero */}
        <HeroSection onJoinClick={() => scrollToTrialForm()} />

        {/* 2. GYM TIMINGS (First After Hero) */}
        <TimingsBanner />

        {/* 3. ALL PLANS & PRICES (Personal Training ₹5999 + Plans + Fitness & Transformation Services) */}
        <RevealSection>
          <PlansSection />
        </RevealSection>

        {/* 4. WHY CHOOSE RAV GYM */}
        <RevealSection>
          <WhyChooseSection />
        </RevealSection>

        {/* 5. REVIEWS */}
        <RevealSection>
          <ReviewsSection />
        </RevealSection>

        {/* 5. Transformations */}
        <RevealSection>
          <TransformationsSection />
        </RevealSection>

        {/* 6. 6 Sequential Fitness & Nutrition Tools */}
        <RevealSection>
          <FitnessToolsSection />
        </RevealSection>

        {/* 7. Hall of Fame / Iron Room / Trainers / Fees / Rules / Contact / Footer */}
        <RevealSection>
          <HallOfFameSection />
        </RevealSection>

        <RevealSection>
          <GallerySection />
        </RevealSection>

        <RevealSection>
          <TrainersAndTimingsSection />
        </RevealSection>

        <RevealSection>
          <PayFeesSection />
        </RevealSection>

        <RevealSection>
          <RulesAndTermsSection />
        </RevealSection>

        <RevealSection>
          <ContactSection selectedPlan={selectedPlan} />
        </RevealSection>

        <RevealSection>
          <InstagramSection />
        </RevealSection>

        {/* Important Notes / Gym Rules (Before Footer) */}
        <RevealSection>
          <ImportantNotesSection />
        </RevealSection>
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
}
