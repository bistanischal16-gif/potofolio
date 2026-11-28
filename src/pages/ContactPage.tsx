import { SeoHead } from '@/components/common/SeoHead';
import { MainLayout } from '@/components/layout/MainLayout';
import { ContactSection } from '@/components/portfolio/ContactSection';

export function ContactPage() {
  return (
    <MainLayout>
      <SeoHead
        title="Contact"
        description="Get in touch with Nischal Bist via the contact form, email, GitHub, or LinkedIn."
      />
      <div className="pt-4">
        <ContactSection />
      </div>
    </MainLayout>
  );
}
