import { certImageSrc, type Certification } from "@/data/certifications";
import { ArrowUpRight } from "./Icons";

const rots = ["rot-a", "rot-b", "rot-c", "rot-d", "rot-e", "rot-f"];
const rads = ["rad-1", "rad-2", "rad-3", "rad-4", "rad-5", "rad-blob"];

// A certificate card: a topic photo, the credential, and a link to its public
// verification page. The whole card is the link. Photos sit in greyscale like
// a photocopy pasted into the notebook and pick up their colour on hover.
export function CertCard({ cert, index = 0 }: { cert: Certification; index?: number }) {
  return (
    <a
      href={cert.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${cert.title}, ${cert.issuer}. Verify the certificate (opens in a new tab)`}
      className={`group sk-card sk-press ${rots[index % rots.length]} ${rads[index % rads.length]} flex h-full flex-col overflow-hidden`}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b-2 border-ink bg-raised">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={certImageSrc(cert.image.id)}
          srcSet={`${certImageSrc(cert.image.id, 480)} 480w, ${certImageSrc(cert.image.id, 800)} 800w`}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          alt={cert.image.alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover grayscale contrast-[1.1] transition-[filter] duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0"
        />
        <span className="chip rot-b absolute bottom-2.5 left-2.5 bg-yellow">{cert.kind}</span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg leading-tight">{cert.title}</h3>
        <p className="mt-2 font-hand text-sm font-bold text-red">{cert.issuer}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-display text-base text-ink transition-colors group-hover:text-red">
          Verify certificate
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </a>
  );
}
