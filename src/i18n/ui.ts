import { defaultLocale, type Locale } from './config';

const en = {
  'contact.callUs': 'Call us',
  'contact.writeEmail': 'Write an email',
  'cookieConsent.accept': 'Accept',
  'cookieConsent.descriptionIntro': 'We use cookies to improve your browsing experience. By using this site you agree to our',
  'cookieConsent.essential': 'Essential',
  'cookieConsent.policyLink': 'privacy policy',
  'cookieConsent.settings': 'Cookie settings',
  'cookieConsent.title': 'Privacy and cookies',
  'pageHero.breadcrumbs': 'Breadcrumb',
  'pageHero.scrollToContent': 'Scroll to content',
  'serviceSidebar.contactText': 'Call us with your dates and number of guests. We will suggest the room that suits you.',
  'serviceSidebar.contactTitle': 'Not sure which room to choose?',
  'serviceSidebar.navLabel': 'Our rooms',
  'serviceSidebar.title': 'Our rooms',
};

type UiKey = keyof typeof en;

const dictionaries: Record<Locale, Partial<Record<UiKey, string>>> = {
  en,
  pl: {
    'contact.callUs': 'Zadzwoń',
    'contact.writeEmail': 'Napisz e-mail',
    'cookieConsent.accept': 'Akceptuję',
    'cookieConsent.descriptionIntro': 'Używamy plików cookie, aby poprawić wygodę przeglądania. Korzystając ze strony, zgadzasz się na naszą',
    'cookieConsent.essential': 'Niezbędne',
    'cookieConsent.policyLink': 'politykę prywatności',
    'cookieConsent.settings': 'Ustawienia cookies',
    'cookieConsent.title': 'Prywatność i cookies',
    'pageHero.breadcrumbs': 'Ścieżka nawigacji',
    'pageHero.scrollToContent': 'Przewiń do treści',
    'serviceSidebar.contactText': 'Zadzwoń i podaj daty oraz liczbę gości. Podpowiemy, który pokój będzie najlepszy.',
    'serviceSidebar.contactTitle': 'Nie wiesz, który pokój wybrać?',
    'serviceSidebar.navLabel': 'Nasze pokoje',
    'serviceSidebar.title': 'Nasze pokoje',
  },
};

/** Słownik krótkich tekstów interfejsu. Brakujący klucz bierze z angielskiego. */
export function useTranslations(locale: Locale) {
  return (key: UiKey): string => dictionaries[locale]?.[key] ?? dictionaries[defaultLocale]?.[key] ?? en[key];
}
