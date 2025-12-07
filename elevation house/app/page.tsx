import Hero from '@/components/home/Hero';
import UploadSection from '@/components/home/UploadSection';
import WorkflowSection from '@/components/home/WorkflowSection';
import KeyFeatures from '@/components/home/KeyFeatures';
import TemplatesSection from '@/components/home/TemplatesSection';
import FAQSection from '@/components/home/FAQSection';
import Testimonials from '@/components/home/Testimonials';
import Newsletter from '@/components/home/Newsletter';

export default function Home() {
  return (
    <div className="pt-16">
      <Hero />
      <UploadSection />
      <WorkflowSection />
      <KeyFeatures />
      <TemplatesSection />
      <FAQSection />
      <Testimonials />
      <Newsletter />
    </div>
  );
}

