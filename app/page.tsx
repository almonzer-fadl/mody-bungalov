"use client";

import { useState } from "react";
import Image from "next/image";

const business = {
  name: "Mody Bungalov",
  category: "Bungalov & Kamp Kabini",
  phone: "+905300694154",
  phoneDisplay: "0530 069 41 54",
  address: "AKİF ÖZKILIÇ, Çayiçi, Fide Sk. NO: 122 /2, 54600 Sapanca/Sakarya",
  plusCode: "M6RX+FQ Sapanca, Sakarya",
  rating: "5.0",
  reviewCount: "64",
};

const wa = (text: string) =>
  `https://wa.me/${business.phone.slice(1)}?text=${encodeURIComponent(text)}`;

const whatsappUrl = wa("Merhaba, rezervasyon yapmak istiyorum");
const whatsappReservationUrl = wa(
  "Merhaba, rezervasyon talebim var:\nAd Soyad:\nGiriş Tarihi:\nÇıkış Tarihi:\nKişi Sayısı:"
);
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  business.address
)}`;
const mapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
  business.address
)}&z=15&output=embed`;

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: business.name,
  telephone: business.phone,
  image: [
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1600&q=80",
    "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1600&q=80",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Çayiçi, Fide Sk. No: 122/2",
    addressLocality: "Sapanca",
    addressRegion: "Sakarya",
    postalCode: "54600",
    addressCountry: "TR",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "64",
  },
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Jakuzi" },
    { "@type": "LocationFeatureSpecification", name: "Havuz" },
    { "@type": "LocationFeatureSpecification", name: "Barbekü" },
    { "@type": "LocationFeatureSpecification", name: "Geniş Bahçe" },
  ],
  hasMap: mapsUrl,
  priceRange: "₺₺",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
      />
      <Nav />
      <main>
        <Hero />
        <Olanaklar />
        <Story />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}

/* ---------- İkonlar ---------- */

function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function MenuIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className={className}
    >
      <path d="M4 6h16" />
      <path d="M4 12h16" />
      <path d="M4 18h16" />
    </svg>
  );
}

function XIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className={className}
    >
      <path d="M18 6L6 18" />
      <path d="M6 6l12 12" />
    </svg>
  );
}

function StarIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function StrokeIcon({
  className = "h-7 w-7",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {children}
    </svg>
  );
}

const JacuzziIcon = ({ className }: { className?: string }) => (
  <StrokeIcon className={className}>
    <path d="M4 12h16a2 2 0 0 1 2 2v1H2v-1a2 2 0 0 1 2-2z" />
    <path d="M6 12V5a2 2 0 0 1 2-2h6" />
    <path d="M18 3.5a2.5 2.5 0 1 1-2.5 2.5M19.5 5a1 1 0 1 1-1 1" />
    <path d="M9 5h3" />
  </StrokeIcon>
);

const PoolIcon = ({ className }: { className?: string }) => (
  <StrokeIcon className={className}>
    <path d="M2 16c1.5 1 3 1 4.5 0s3-1 4.5 0 3 1 4.5 0 3-1 4.5 0" />
    <path d="M2 12c1.5 1 3 1 4.5 0s3-1 4.5 0 3 1 4.5 0 3-1 4.5 0" />
    <path d="M4 8c3-1.5 6-1.5 9 0" />
    <path d="M11 8V5M9 5h4" />
  </StrokeIcon>
);

const GrillIcon = ({ className }: { className?: string }) => (
  <StrokeIcon className={className}>
    <path d="M6 15h12l2 4H4l2-4z" />
    <path d="M9 15V9M15 15V9" />
    <path d="M5 9h14a1 1 0 0 1 0 2H5a1 1 0 0 1 0-2z" />
    <path d="M12 9V7M9 7l3-3 3 3" />
  </StrokeIcon>
);

const TreeIcon = ({ className }: { className?: string }) => (
  <StrokeIcon className={className}>
    <path d="M12 22v-4" />
    <path d="M12 18c-4 0-6.5-2.5-7-6 1.5-.5 3 0 3.5 1.5C8 10 10 8.5 11 6c1 1.5 1 3.5 1.5 4.5.5-1.5 2-2.5 4-2 0 4.5-2 9.5-4.5 9.5z" />
  </StrokeIcon>
);

const BreakfastIcon = ({ className }: { className?: string }) => (
  <StrokeIcon className={className}>
    <path d="M4 11h13a3 3 0 0 1 0 6h-1" />
    <path d="M4 11V8a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3v3" />
    <path d="M8 21h8M12 17v4" />
    <path d="M2 11c2 1.5 3-1 3 1.5S2 14.5 2 17" />
  </StrokeIcon>
);

const CinemaIcon = ({ className }: { className?: string }) => (
  <StrokeIcon className={className}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="M7 4v16M17 4v16" />
    <path d="M7 8.5l3 3-3 3zM17 8.5l3 3-3 3z" />
  </StrokeIcon>
);

const BedIcon = ({ className }: { className?: string }) => (
  <StrokeIcon className={className}>
    <path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6" />
    <path d="M3 16h18v2H3z" />
    <path d="M5 10V6h6v4" />
    <circle cx="7" cy="8" r="1" />
  </StrokeIcon>
);

const LeafIcon = ({ className }: { className?: string }) => (
  <StrokeIcon className={className}>
    <path d="M4 20c8 0 14-6 14-14 0 8-6 14-14 14z" />
    <path d="M4 20C4 12 9 6 14 4" />
  </StrokeIcon>
);

const MapPinIcon = ({ className }: { className?: string }) => (
  <StrokeIcon className={className}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </StrokeIcon>
);

const PhoneIcon = ({ className }: { className?: string }) => (
  <StrokeIcon className={className}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </StrokeIcon>
);

const CompassIcon = ({ className }: { className?: string }) => (
  <StrokeIcon className={className}>
    <circle cx="12" cy="12" r="10" />
    <path d="m16.2 7.8-2.2 6.2-6.2 2.2 2.2-6.2 6.2-2.2z" />
  </StrokeIcon>
);

const Stars = ({ className = "h-4 w-4" }: { className?: string }) => (
  <div className="flex gap-0.5 text-terra-500">
    {[...Array(5)].map((_, i) => (
      <StarIcon key={i} className={className} />
    ))}
  </div>
);

/* ---------- Navigasyon ---------- */

const navLinks = [
  { href: "#olanaklar", label: "Olanaklar" },
  { href: "#hikayemiz", label: "Hikayemiz" },
  { href: "#yorumlar", label: "Yorumlar" },
  { href: "#iletisim", label: "İletişim" },
];

function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-char-950/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:h-20 lg:px-10">
        <a href="#top" className="font-display text-xl font-bold tracking-tight text-sand-50 lg:text-2xl">
          Mody<span className="text-terra-400">.</span>Bungalov
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-sand-100/70 transition-colors hover:text-terra-300"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-[#25D366]/25 transition-all hover:scale-[1.02] hover:bg-[#1fb958]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span className="hidden sm:inline">Rezervasyon</span>
            <span className="sm:hidden">Ara</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
            className="flex h-10 w-10 items-center justify-center rounded-full text-sand-100 transition-colors hover:text-terra-300 md:hidden"
          >
            {open ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-char-950/95 backdrop-blur-md md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-6 py-4">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/10 py-3.5 text-sm font-medium text-sand-100/85 transition-colors hover:text-terra-300"
              >
                {l.label}
              </a>
            ))}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-[#1fb958]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp&apos;tan Rezervasyon
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

/* ---------- Hero ---------- */

const heroChips = [
  "Jakuzi",
  "Havuz",
  "Barbekü",
  "Geniş Bahçe",
  "2 Kişilik Bungalovlar",
  "Aile Dostu",
];

function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-end overflow-hidden"
    >
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1600&q=80"
          alt="Mody Bungalov - doğayla iç içe bungalov"
          fill
          priority
          className="hero-zoom object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-char-950 via-char-950/55 to-char-950/25" />
      </div>

      <div className="fade-in relative z-10 mx-auto w-full max-w-7xl px-6 pb-24 pt-40 lg:px-10" style={{ animationDelay: "0.1s" }}>
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-sand-50 backdrop-blur">
          Sapanca &bull; Çayiçi
        </span>
        <h1 className="mt-6 font-display text-5xl font-bold leading-none tracking-tight text-white sm:text-7xl lg:text-8xl">
          Mody
          <br />
          <span className="text-terra-400">Bungalov</span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-sand-100/85 sm:text-lg">
          {business.category}. Jakuzili ve havuzlu bungalovlarımızda, doğayla
          baş başa huzurlu bir tatil sizi bekliyor.
        </p>

        <div className="mt-8 flex flex-wrap gap-2.5">
          {heroChips.map((c) => (
            <span
              key={c}
              className="rounded-full border border-white/20 bg-char-950/50 px-4 py-2 text-sm font-medium text-sand-50 backdrop-blur"
            >
              {c}
            </span>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 rounded-full bg-[#25D366] px-8 py-4 text-sm font-bold text-white shadow-xl shadow-[#25D366]/30 transition-all hover:scale-105 hover:bg-[#1fb958]"
          >
            <WhatsAppIcon className="h-5 w-5" />
            WhatsApp&apos;tan Rezervasyon
          </a>
          <a
            href="#olanaklar"
            className="rounded-full border-2 border-terra-400 bg-terra-500/20 px-8 py-4 text-sm font-bold text-sand-50 backdrop-blur transition-all hover:scale-[1.02] hover:bg-terra-500 hover:border-terra-500"
          >
            Olanakları Keşfet
          </a>
        </div>

        <div className="mt-10 flex items-center gap-3">
          <Stars />
          <span className="text-sm font-medium text-sand-100/80">
            {business.rating} &middot; {business.reviewCount} Google
            değerlendirmesi
          </span>
        </div>
      </div>
    </section>
  );
}

/* ---------- Olanaklar ---------- */

const features = [
  {
    icon: JacuzziIcon,
    title: "Jakuzi",
    desc: "İki kişilik jakuzide keyifli anlar sizi bekliyor.",
    img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&q=80",
    alt: "Jakuzi",
  },
  {
    icon: PoolIcon,
    title: "Sıcak Havuz",
    desc: "Akşamları yıldızların ve ay ışığının altında havuz keyfi.",
    img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&q=80",
    alt: "Havuz",
  },
  {
    icon: GrillIcon,
    title: "Barbekü Alanı",
    desc: "Ailenizle birlikte gönül rahatlığıyla mangal keyfi.",
    img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200&q=80",
    alt: "Barbekü",
  },
  {
    icon: TreeIcon,
    title: "Geniş Bahçe",
    desc: "Meyve ağaçlarının arasında ferah, yemyeşil bir bahçe.",
    img: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=1200&q=80",
    alt: "Geniş bahçe",
  },
  {
    icon: BreakfastIcon,
    title: "Kahvaltı",
    desc: "Konuklarımızın çok sevdiği kahvaltımızla güne başlayın.",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&q=80",
    alt: "Kahvaltı",
  },
  {
    icon: CinemaIcon,
    title: "Sinema Alanı",
    desc: "Keyifli film geceleri için sinema alanımız hazır.",
    img: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1200&q=80",
    alt: "Sinema alanı",
  },
  {
    icon: BedIcon,
    title: "Konforlu Bungalovlar",
    desc: "Her detayı düşünülmüş, tertemiz bungalovlar.",
    img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&q=80",
    alt: "Bungalov içi",
  },
  {
    icon: LeafIcon,
    title: "Sessiz & Huzurlu",
    desc: "Şehirden uzakta, doğayla baş başa bir kaçamak.",
    img: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1200&q=80",
    alt: "Doğada bungalov",
  },
];

function Olanaklar() {
  return (
    <section id="olanaklar" className="scroll-mt-24 bg-sand-50 py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="fade-in mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between" style={{ animationDelay: "0.1s" }}>
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-terra-600">
              Olanaklar
            </p>
            <h2 className="font-display text-4xl font-bold tracking-tight text-char-900 sm:text-5xl">
              Konforlu Bir Kaçamak
              <br />
              <span className="text-terra-500">İçin Her Şey</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-char-600">
            Kaydırın, keşfedin. Her ayrıntı, siz huzurla tatilinizi yaşayın
            diye düşünüldü.
          </p>
        </div>

        <div className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 lg:-mx-10 lg:px-10">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="fade-in w-72 flex-shrink-0 snap-start overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-char-900/5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-terra-500/10"
              style={{ animationDelay: `${0.1 + i * 0.05}s` }}
            >
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={f.img}
                  alt={f.alt}
                  width={600}
                  height={400}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
                  sizes="288px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-char-950/40 to-transparent" />
                <div className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-terra-500 text-white shadow-lg">
                  <f.icon className="h-6 w-6" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-char-900">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-char-600">
                  {f.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="fade-in mt-14 overflow-hidden rounded-3xl bg-terra-500 px-8 py-14 text-center shadow-2xl shadow-terra-500/30 lg:px-16" style={{ animationDelay: "0.2s" }}>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-terra-100">
            Rezervasyon Talebi
          </p>
          <h3 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Bungalovunuz Bir Mesaj Uzağınızda
          </h3>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-terra-50/85">
            Tarih ve kişi sayısını WhatsApp üzerinden iletin; en kısa sürede
            size dönüş yapalım.
          </p>
          <a
            href={whatsappReservationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-white px-8 py-4 text-sm font-bold text-terra-600 shadow-xl transition-all hover:scale-105"
          >
            <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
            Rezervasyon Talebi Oluştur
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- Hikayemiz ---------- */

function Story() {
  return (
    <section
      id="hikayemiz"
      className="scroll-mt-24 bg-char-900 py-28 text-sand-100"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="fade-in" style={{ animationDelay: "0.1s" }}>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-terra-400">
              Hikayemiz
            </p>
            <h2 className="font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              Meyve Ağaçlarının
              <br />
              <span className="text-terra-400">Arasında Bir Yuva</span>
            </h2>
            <div className="mt-7 space-y-5 text-base leading-relaxed text-sand-100/75">
              <p>
                Mody Bungalov, Sapanca&apos;nın Çayiçi bölgesinde, meyve
                ağaçlarının arasında yer alan sevimli bungalovlardan oluşan bir
                aile işletmesidir. Doğayla iç içe, sessiz ve huzurlu ortamıyla
                konuklarına şehrin kalabalığından uzak bir mola sunar.
              </p>
              <p>
                İşletmemiz, konuklarını aileden biri gibi ağırlama anlayışıyla
                çalışır. Temiz odalarımız, sıcak havuzumuz ve jakuzilerimiz
                hakkında konuklarımızdan aldığımız güzel geri bildirimler, bizi
                her gün daha iyisini yapmaya teşvik ediyor.
              </p>
              <p>
                Merkeze ve tren istasyonuna yakın konumumuz sayesinde ulaşım
                kolay; dilediğinizde Sapanca&apos;nın tüm güzelliklerini
                keşfedebilirsiniz. Ailenizle, arkadaşlarınızla ya da baş başa;
                Mody Bungalov herkes için huzurlu bir kaçamak.
              </p>
            </div>
          </div>
          <div className="fade-in relative" style={{ animationDelay: "0.2s" }}>
            <div className="overflow-hidden rounded-3xl shadow-2xl shadow-char-950/60">
              <Image
                src="https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=1200&q=80"
                alt="Mody Bungalov bahçesi"
                width={1000}
                height={750}
                className="w-full object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-8 -left-4 rounded-2xl bg-terra-500 px-8 py-6 shadow-xl sm:-left-8">
              <p className="font-display text-3xl font-bold text-white">
                {business.rating}
              </p>
              <p className="mt-0.5 text-xs font-medium text-terra-100">
                {business.reviewCount} Google değerlendirmesi
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Yorumlar ---------- */

const reviews = [
  {
    author: "Damla",
    rating: "5/5",
    when: "Bir ay önce",
    text: "We went for the first time on a recommendation and were very pleased. It was very clean and nice. It was centrally located in terms of transportation; we could easily access everything we needed, including markets, etc. If we were to go again, we would definitely choose this place.",
  },
  {
    author: "hkosar53",
    rating: "5/5",
    when: "2 yıl önce",
    text: "It consists of 3 bungalows designed to accommodate two people, nestled among fruit trees. The owner and operator is a very warm and friendly young man named Gökhan.",
  },
  {
    author: "Aysegul Eksi",
    rating: "5/5",
    when: "10 ay önce",
    text: "This was our first time here and overall we were very pleased. It was very clean. We stayed as a group of five and fit comfortably.",
  },
  {
    author: "Onur Ünal",
    rating: "5/5",
    when: "Bir yıl önce",
    text: "I've been there twice now, and we had a wonderful holiday in every detail. My children loved the two-person jacuzzi. Swimming in the warm pool under the stars and moon in the evening was a wonderful experience.",
  },
  {
    author: "Gül Çağlar",
    rating: "5/5",
    when: "Bir yıl önce",
    text: "We stayed for two days. We were pleased with Mr. Akif's attentiveness. The heating and cleanliness were good. It's a nice place to relax, I recommend it.",
  },
  {
    author: "Habibe Ceylan",
    rating: "5/5",
    when: "Bir yıl önce",
    text: "We had two wonderful nights; we were very pleased with both the comfort and the attention from the staff. The house is incredibly charming, every detail has been thought of. The pool, jacuzzi, and fire pit were all fantastic.",
  },
  {
    author: "Bahadır Köstereli",
    rating: "5/5",
    when: "Bir yıl önce",
    text: "It's a very beautiful and stylish place. We thank Akif abi very much for his wonderful hospitality; we felt right at home. The pool, jacuzzi, and cinema area were excellent.",
  },
  {
    author: "Edanur Mutlu",
    rating: "5/5",
    when: "Bir yıl önce",
    text: "It's close to the train station, easy to get around. We had a bridal shower with my friends. It's a reliable establishment. We also really liked the breakfast. It's a quiet, peaceful, and clean place.",
  },
  {
    author: "Emre Güneşli",
    rating: "5/5",
    when: "Bir yıl önce",
    text: "We went as a family and had a quiet, peaceful holiday. It was a 10-minute drive from the train station. The owner, Mr. Akif, greeted us and was very attentive and helpful.",
  },
  {
    author: "Abdullah K.",
    rating: "5/5",
    when: "Bir yıl önce",
    text: "We were very pleased with our stay. We paid particular attention to the cleanliness of the pool. The barbecue area was also quite adequate.",
  },
];

const topicChips = [
  "Jakuzi",
  "Sessiz ve Huzurlu Ortam",
  "Geniş Bahçe",
  "İlgili Personel",
  "Merkeze Yakınlık",
  "Temiz Odalar",
  "Barbekü",
  "Aile Dostu",
];

function Reviews() {
  return (
    <section id="yorumlar" className="scroll-mt-24 bg-sand-50 py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="fade-in mb-16 text-center" style={{ animationDelay: "0.1s" }}>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-terra-600">
            Yorumlar
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tight text-char-900 sm:text-5xl">
            Konuklarımız Ne Diyor?
          </h2>
          <div className="mt-7 flex items-center justify-center gap-4">
            <span className="font-display text-6xl font-bold text-char-900">
              {business.rating}
            </span>
            <span className="text-left">
              <Stars />
              <span className="mt-1 block text-sm text-char-600">
                {business.reviewCount} Google değerlendirmesi
              </span>
            </span>
          </div>

          <div className="mt-10">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-char-600">
              Konuklar Neyi Seviyor
            </p>
            <div className="flex flex-wrap justify-center gap-2.5">
              {topicChips.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-terra-100 px-4 py-1.5 text-sm font-semibold text-terra-700"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {reviews.map((r, i) => (
            <article
              key={r.author}
              className="fade-in flex h-full flex-col rounded-3xl bg-white p-7 shadow-sm ring-1 ring-char-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-terra-500/10"
              style={{ animationDelay: `${0.1 + i * 0.04}s` }}
            >
              <div className="flex items-center justify-between">
                <Stars className="h-3.5 w-3.5" />
                <span className="text-xs font-medium text-char-600">
                  {r.when}
                </span>
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-char-700">
                &ldquo;{r.text}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3 border-t border-sand-200 pt-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-terra-500 font-display text-base font-bold text-white">
                  {r.author.charAt(0).toUpperCase()}
                </span>
                <div>
                  <p className="text-sm font-semibold text-char-900">
                    {r.author}
                  </p>
                  <p className="text-xs text-char-600">Google Yorumu</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="fade-in mt-14 text-center" style={{ animationDelay: "0.3s" }}>
          <a
            href={`https://www.google.com/search?q=${encodeURIComponent(
              business.name
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-terra-500 px-8 py-3.5 text-sm font-bold text-terra-600 transition-all hover:scale-[1.02] hover:bg-terra-500 hover:text-white"
          >
            <StarIcon className="h-4 w-4" />
            Google&apos;da Tüm Yorumları Görün
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- İletişim ---------- */

function Contact() {
  return (
    <section id="iletisim" className="scroll-mt-24 bg-char-900 py-28 text-sand-100">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="fade-in mb-16 text-center" style={{ animationDelay: "0.1s" }}>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-terra-400">
            İletişim
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Bize Ulaşın
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-5">
          <div className="fade-in flex flex-col gap-9 lg:col-span-2" style={{ animationDelay: "0.2s" }}>
            <div className="flex items-start gap-5">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-terra-500 text-white">
                <MapPinIcon />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Adres
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-sand-100/70">
                  {business.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-terra-500 text-white">
                <PhoneIcon />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Telefon
                </h3>
                <a
                  href={`tel:${business.phone}`}
                  className="mt-1.5 block text-sm text-sand-100/70 transition-colors hover:text-terra-300"
                >
                  {business.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-terra-500 text-white">
                <CompassIcon />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Konum Kodu
                </h3>
                <p className="mt-1.5 text-sm text-sand-100/70">
                  {business.plusCode}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-8 py-4 text-sm font-bold text-white shadow-xl shadow-[#25D366]/25 transition-all hover:scale-105 hover:bg-[#1fb958]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                WhatsApp&apos;tan Yazın
              </a>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 rounded-full border-2 border-terra-500 px-8 py-4 text-sm font-bold text-sand-50 transition-all hover:scale-[1.02] hover:bg-terra-500"
              >
                <MapPinIcon className="h-5 w-5" />
                Yol Tarifi Alın
              </a>
            </div>
          </div>

          <div className="fade-in overflow-hidden rounded-3xl ring-1 ring-white/10 lg:col-span-3" style={{ animationDelay: "0.3s" }}>
            <iframe
              title="Mody Bungalov Konum"
              src={mapsEmbedUrl}
              width="100%"
              height="100%"
              className="min-h-[420px]"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer & Yüzen Buton ---------- */

function Footer() {
  return (
    <footer className="bg-char-950 px-6 py-14">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 text-center">
        <p className="font-display text-3xl font-bold text-sand-50">
          Mody<span className="text-terra-400">.</span>Bungalov
        </p>
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-terra-400">
          Sapanca &bull; Sakarya
        </p>
        <nav className="mt-2 flex flex-wrap items-center justify-center gap-6">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-sand-100/50 transition-colors hover:text-terra-300"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="mt-3 flex items-center gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="text-sand-100/50 transition-colors hover:text-[#25D366]"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
          <a
            href={`tel:${business.phone}`}
            aria-label="Telefon"
            className="text-sand-100/50 transition-colors hover:text-terra-300"
          >
            <PhoneIcon className="h-5 w-5" />
          </a>
        </div>
        <p className="mt-4 text-sm text-sand-100/40">
          &copy; {new Date().getFullYear()} {business.name}. Tüm hakları
          saklıdır.
        </p>
      </div>
    </footer>
  );
}

function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp ile yazın"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl shadow-[#25D366]/40 transition-transform hover:scale-110"
    >
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-30" />
      <WhatsAppIcon className="relative h-7 w-7" />
    </a>
  );
}
