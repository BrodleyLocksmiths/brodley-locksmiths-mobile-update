import JsonLd from '@/components/JsonLd';
import { ContactCTA, PageShell } from '@/components/Shared';
import { FullRealWorkGallery } from '@/components/RealWork';
import { breadcrumbSchema, localBusinessSchema, pageMetadata } from '@/lib/schema';

export const metadata = pageMetadata({
  title: 'Real Locksmith Work Gallery Tendring | Brodley Locksmiths',
  description: 'Genuine Brodley Locksmiths photographs showing lock changes, uPVC door repairs, high-security cylinder upgrades, key safes, gate security, internal access locks and security storage support across Tendring.',
  path: '/real-work-gallery',
  keywords: 'locksmith work photos Tendring, uPVC door repair photos Clacton, high security cylinder upgrade, key safe fitting Essex, lock upgrade gallery, security safe fitting'
});

export default function RealWorkGalleryPage() {
  return (
    <>
      <JsonLd data={[localBusinessSchema(), breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Real Work Gallery', path: '/real-work-gallery' }])]} />
      <PageShell
        eyebrow="Real Work Gallery"
        title="Locks, doors and key safes"
        intro="See our work across Tendring, from a digital lock on a glazed door to repairs on gates and uPVC doors. We keep customer details private."
      >
        <FullRealWorkGallery />
      </PageShell>
      <ContactCTA />
    </>
  );
}
