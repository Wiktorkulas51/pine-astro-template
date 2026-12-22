import { z } from 'zod';

const linkSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
});

const menuLinkSchema = linkSchema.extend({
  children: z.array(linkSchema).optional(),
});

const ctaSchema = linkSchema.extend({
  hoverLabel: z.string().min(1).optional(),
});

export const siteSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  locale: z.string().min(2),
});

export const companySchema = z.object({
  fullName: z.string().min(1),
  name: z.string().min(1),
  branding: z.object({
    icon: z.string().min(1),
    font: z.string().min(1),
    tagline: z.string().min(1),
    logoImage: z.string().min(1),
    favicon: z.string().min(1),
    logoSuffix: z.string().min(1),
  }),
  tagline: z.string().min(1),
  email: z.email(),
  phone: z.string().min(1),
  address: z.string().min(1),
  zipCode: z.string().min(1),
  city: z.string().min(1),
  hours: z.string().min(1),
  socials: z.record(z.string(), z.url()),
});

export const seoSchema = z.object({
  defaultTitle: z.string().min(1),
  defaultDescription: z.string().min(1),
  defaultOgImage: z.string().min(1),
  index: z.boolean(),
  follow: z.boolean(),
  analytics: z.object({
    googleAnalyticsId: z.string(),
    googleTagManagerId: z.string(),
    clarityId: z.string(),
  }),
});

export const headerSchema = z.object({
  items: z.array(menuLinkSchema),
  cta: ctaSchema,
  aria: z.object({
    menuOpen: z.string().min(1),
    menuClose: z.string().min(1),
    menuExpand: z.string().min(1),
    navMain: z.string().min(1),
    drawer: z.string().min(1),
    language: z.string().min(1),
  }),
});

export const footerSchema = z.object({
  about: z.string().min(1),
  contactTitle: z.string().min(1),
  copyrightText: z.string().min(1),
  attribution: z.object({
    label: z.string().min(1),
    href: z.url(),
    prefix: z.string().min(1),
    linkLabel: z.string().min(1),
  }),
  aria: z.object({
    quickNav: z.string().min(1),
    legalDocs: z.string().min(1),
  }),
  columns: z.array(
    z.object({
      title: z.string().min(1),
      links: z.array(linkSchema),
    }),
  ),
  legal: z.array(linkSchema),
  newsletter: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    placeholder: z.string().min(1),
    consent: z.string().min(1),
  }),
  promo: z.object({
    tagline: z.string().min(1),
    title: z.string().min(1),
    description: z.string().min(1),
    ctaLabel: z.string().min(1),
    ctaHref: z.string().min(1),
    imageSrc: z.string().min(1),
    imageAlt: z.string().min(1),
  }),
});

export const breadcrumbsSchema = z.object({
  homeLabel: z.string().min(1),
  ariaLabel: z.string().min(1),
});

export const paginationSchema = z.object({
  ariaLabel: z.string().min(1),
  prevLabel: z.string().min(1),
  nextLabel: z.string().min(1),
});

export const formMessagesSchema = z.object({
  submitLabel: z.string().min(1),
  submittingLabel: z.string().min(1),
  loadingTitle: z.string().min(1),
  loadingMessage: z.string().min(1),
  successTitle: z.string().min(1),
  errorTitle: z.string().min(1),
  resetLabel: z.string().min(1),
  retryLabel: z.string().min(1),
  successMessage: z.string().min(1),
  errorMessage: z.string().min(1),
  networkError: z.string().min(1),
  privacyNote: z.string().min(1),
  privacyLinkLabel: z.string().min(1),
  privacyHref: z.string().min(1),
  heading: z.string().min(1),
  intro: z.string().min(1).optional(),
  rodoConsent: z.string().min(1),
  /** Adres, na który formularz wysyła dane metodą POST. Pusty adres włącza tryb demo bez wysyłki. */
  endpoint: z.string().optional(),
  demoMessage: z.string().min(1).optional(),
  /** Field messages in the page language; they replace the browser's own validation text. */
  validation: z.object({
    required: z.string().min(1),
    email: z.string().min(1),
    invalid: z.string().min(1),
  }),
  serviceField: z
    .object({
      name: z.string().min(1),
      label: z.string().min(1),
      placeholder: z.string().min(1),
      otherOption: z.string().min(1),
    })
    .optional(),
  defaultFields: z.array(
    z.object({
      name: z.string().min(1),
      label: z.string().min(1),
      type: z.string().min(1),
      required: z.boolean(),
      placeholder: z.string().min(1),
      autoComplete: z.string().min(1).optional(),
      rows: z.number().int().positive().optional(),
    }),
  ),
});

export const cookieConsentSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  acceptLabel: z.string().min(1),
  essentialLabel: z.string().min(1),
  settingsLabel: z.string().min(1),
  privacyHref: z.string().min(1),
});

export const legalSchema = z.object({
  updatedLabel: z.string().min(1),
  legalBackLabel: z.string().min(1),
  legalFaqTitle: z.string().min(1),
  legalFaqText: z.string().min(1),
  legalContactCta: z.string().min(1),
  legalContactHref: z.string().min(1),
});

export const lightboxSchema = z.object({
  closeLabel: z.string().min(1),
  alt: z.string().min(1),
  prevLabel: z.string().min(1),
  nextLabel: z.string().min(1),
  emptyLabel: z.string().min(1),
});

export const floatingBarSchema = z.object({
  ariaBackToTop: z.string().min(1),
  ariaCall: z.string().min(1),
  ariaEmail: z.string().min(1),
  backToTopLabel: z.string().min(1),
});

const imageSlotSchema = z.object({
  src: z.string().min(1).optional(),
  alt: z.string().min(1),
  placeholder: z.string().min(1),
});

// PTTK trail colours, used by signposts and trail lists.
const trailColorSchema = z.enum(['red', 'blue', 'green', 'yellow', 'black']);

export const heroSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  primaryCta: ctaSchema,
  secondaryCta: ctaSchema,
  rating: z.object({ score: z.string().min(1), label: z.string().min(1) }),
  image: imageSlotSchema,
  imageNote: z.string().min(1),
  signs: z
    .array(
      z.object({
        destination: z.string().min(1),
        time: z.string().min(1),
        trail: trailColorSchema,
      }),
    )
    .min(2),
  booking: z.object({
    arrival: z.string().min(1),
    departure: z.string().min(1),
    guests: z.string().min(1),
    guestOptions: z.array(z.string().min(1)).min(2),
    note: z.string().min(1),
  }),
});

export const servicesSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  link: linkSchema,
  items: z.array(
    z.object({
      title: z.string().min(1),
      description: z.string().min(1),
      price: z.string().min(1).optional(),
      priceUnit: z.string().min(1).optional(),
      href: z.string().min(1),
      image: imageSlotSchema,
    }),
  ),
});

export const proofSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  image: imageSlotSchema,
  stats: z.array(z.object({ value: z.string().min(1), label: z.string().min(1) })).min(2),
});

export const breakfastSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  hoursLabel: z.string().min(1),
  hours: z.string().min(1),
  menuLabel: z.string().min(1),
  menu: z.array(z.object({ name: z.string().min(1), detail: z.string().min(1) })).min(3),
  dietNote: z.string().min(1),
  cta: ctaSchema,
  images: z.array(imageSlotSchema).length(3),
});

const isoDateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

export const availabilitySchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  currency: z.string().min(3),
  minimumNights: z.number().int().min(1),
  rooms: z
    .array(
      z.object({
        id: z.string().min(1),
        name: z.string().min(1),
        pricePerNight: z.number().positive(),
        maxGuests: z.number().int().min(1),
        booked: z.array(z.object({ from: isoDateSchema, to: isoDateSchema })),
      }),
    )
    .min(1),
  seasons: z.array(z.object({ name: z.string().min(1), months: z.array(z.number().int().min(1).max(12)), multiplier: z.number().positive() })),
  guestOptions: z.array(z.string().min(1)).min(1),
  nightForms: z.record(z.string(), z.string()),
  labels: z.object({
    room: z.string().min(1),
    guests: z.string().min(1),
    calendar: z.string().min(1),
    previousMonth: z.string().min(1),
    nextMonth: z.string().min(1),
    available: z.string().min(1),
    booked: z.string().min(1),
    yourStay: z.string().min(1),
    arrival: z.string().min(1),
    departure: z.string().min(1),
    notSet: z.string().min(1),
    perNight: z.string().min(1),
    seasonRate: z.string().min(1),
    breakfast: z.string().min(1),
    total: z.string().min(1),
    keyboardHint: z.string().min(1),
  }),
  status: z.object({
    pickArrival: z.string().min(1),
    pickDeparture: z.string().min(1),
    tooShort: z.string().min(1),
    booked: z.string().min(1),
    tooManyGuests: z.string().min(1),
    ready: z.string().min(1),
  }),
  cta: ctaSchema,
  ctaNote: z.string().min(1),
  enquiryMessage: z.string().min(1),
});

export const stayRulesSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  rules: z.array(z.object({ label: z.string().min(1), value: z.string().min(1), detail: z.string().min(1) })).min(3),
  cta: ctaSchema,
});

export const trailsSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  seasonsLabel: z.string().min(1),
  seasons: z
    .array(z.object({ name: z.string().min(1), note: z.string().min(1), images: z.array(imageSlotSchema).length(2) }))
    .min(2),
  trails: z
    .array(
      z.object({
        name: z.string().min(1),
        trail: trailColorSchema,
        time: z.string().min(1),
        distance: z.string().min(1),
        level: z.string().min(1),
      }),
    )
    .min(2),
  labels: z.object({ time: z.string().min(1), distance: z.string().min(1), level: z.string().min(1) }),
});

export const processSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  steps: z.array(z.object({ title: z.string().min(1), description: z.string().min(1) })).min(2),
});

export const testimonialsSchema = z.object({
  title: z.string().min(1),
  rating: z.object({ score: z.string().min(1), label: z.string().min(1) }),
  items: z.array(
    z.object({
      quote: z.string().min(1),
      author: z.string().min(1),
      role: z.string().min(1),
    }),
  ),
});

export const ctaSectionSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  cta: ctaSchema,
});

export const pageSchema = z.object({
  seo: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
  }),
  /** Krótka nazwa strony w okruszkach i w etykiecie nad tytułem. */
  label: z.string().min(1),
  tagline: z.string().min(1),
  title: z.string().min(1),
  lead: z.string().min(1),
  heroImage: z.object({ src: z.string().min(1).optional(), alt: z.string().min(1), note: z.string().min(1).optional() }).optional(),
  /** Teksty karty kontaktu, używane tylko na stronie kontaktu. */
  contactCard: z
    .object({
      title: z.string().min(1),
      phone: z.string().min(1),
      email: z.string().min(1),
      hours: z.string().min(1),
      address: z.string().min(1),
    })
    .optional(),
  sections: z.array(
    z.object({
      heading: z.string().min(1),
      body: z.string().min(1),
      image: z.object({ src: z.string().min(1), alt: z.string().min(1) }).optional(),
    }),
  ),
  cta: ctaSchema.optional(),
});
