import { SectionShell } from '@/components/ui/SectionShell';
import { Reveal } from '@/components/ui/Reveal';
import { ImageGallery } from '@/components/ui/ImageGallery';
import { credentials } from '@/data/credentials';

// Certification badges shown centred above each certificate image.
// NOTE: the Google and Azure badge source files are mislabelled — each file
// actually contains the OTHER provider's badge. So the Google card maps to the
// azure-named file and the Azure card to the google-named file. (AWS is correct.)
const CERT_BADGE: Record<string, string> = {
  'aws-ml': '/assets/targeted-changes/aws-certification-badge.png',
  'gcp-de': '/assets/targeted-changes/microsoft-azure-certification-badge.png',
  'azure-ds': '/assets/targeted-changes/google-cloud-certification-badge.png',
};

const galleryImages = credentials.map((c) => ({
  src: c.image,
  alt: `${c.title} certificate`,
  caption: `${c.provider} — ${c.title}`,
  badge: CERT_BADGE[c.id],
  // Only the certificate title renders under each image; the track subtitle was
  // removed per request.
  infoTitle: c.title,
  // Official verification link (Credly / Microsoft Learn) opens in a new tab.
  action: { label: 'Verify Credential', href: c.verifyUrl },
}));

export function CredentialsSection() {
  return (
    <SectionShell
      id="certifications"
      index="07"
      eyebrow="Certifications"
      title={
        <>
          Verified <span className="text-accent">cloud certifications.</span>
        </>
      }
      intro="Professional certifications across the three major cloud platforms. Select a certificate to view it full-screen."
    >
      <Reveal>
        <ImageGallery
          images={galleryImages}
          cols="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          aspect="aspect-[4/3]"
        />
      </Reveal>
    </SectionShell>
  );
}
