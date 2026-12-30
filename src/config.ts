/**
 * ============================================================
 *  DANE KONTAKTOWE I USTAWIENIA STRONY – edytuj tylko ten plik
 * ============================================================
 * Wartości są używane w nagłówku, stopce i na stronie „Kontakt”.
 * Pozostaw pusty tekst ('') aby dany element się nie wyświetlał.
 */
export const SITE = {
  name: 'Kancelaria Radcy Prawnego Tomasz Jopek',
  shortName: 'Kancelaria Jopek',
  description:
    'Kancelaria Radcy Prawnego Tomasz Jopek – usługi prawne dla branży kreatywnej oraz FMCG. Prawo żywnościowe, marketing i reklama, e-commerce, RODO, znaki towarowe.',

  // TODO: uzupełnij dane kontaktowe
  phone: '+48 783 368 170', // format wyświetlany na stronie
  email: 'kancelaria@kancelaria-jopek.pl',
  linkedin: 'https://www.linkedin.com/in/kancelaria-jopek/',
  linkedinLabel: 'Tomasz Jopek',

  // Adres biura (z archiwum starej strony) – sprawdź, czy jest aktualny
  address: {
    line1: 'ul. Katowicka 67a/9',
    line2: '61-131 Poznań',
  },
  officeHours: 'poniedziałek – piątek, 9:00 – 17:00', // TODO: sprawdź / zmień
};

/** Numer w formacie do linku tel: (same cyfry i +) */
export const phoneHref = () => 'tel:' + SITE.phone.replace(/[^\d+]/g, '');
