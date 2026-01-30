import { Hero, Features, Newsletter, Testimonials, Stats } from '@/components/sections';
import { Schema } from '@/components/seo';
import { generateOrganizationSchema } from '@/lib/seo';

export default function HomePage() {
  return (
    <>
      <Schema data={generateOrganizationSchema()} />
      <Hero />
      <Stats />
      <Features />
      <Testimonials />
      <Newsletter />
    </>
  );
}
