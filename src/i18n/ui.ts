export const languages = {
  fi: 'Suomi',
  en: 'English'
} as const;

export type Locale = keyof typeof languages;

export const defaultLang: Locale = 'fi';

export const ui = {
  fi: {
    nav: {
      menu: 'MENU',
      hours: 'Aukioloajat',
      info: 'INFO',
      founder: 'PERUSTAJA',
      location: 'Sijainti',
      contact: 'YHTEYSTIEDOT',
      skipToContent: 'Siirry sisältöön'
    },
    hero: {
      headline: 'Tuoretta, sesonginmukaista ja ennen kaikkea hyvää!',
      ctaMenu: 'TUTUSTU MENUUN ↓',
      ctaLocation: 'Löydä meidät'
    },
    founder: {
      eyebrow: 'PERUSTAJA',
      heading: 'Intohimona hyvä ruoka ja parempi hyvinvointi.',
      story:
        'The Avocado Cafeteria syntyi halusta tarjota Pasilan sydämessä tuoreita, ravitsevia ja huolella valmistettuja annoksia kiireettömässä ja lämpimässä tunnelmassa. Jokainen kulho, leipä ja smoothie tehdään laadukkaista raaka-aineista päivän jokaiseen hetkeen.'
    },
    tabs: {
      lounas: 'Lounas',
      regular: 'À la carte',
      sandwiches: 'Avokadoleivät',
      drinks: 'Juomat & Kahvit'
    },
    menu: {
      sectionEyebrow: 'MENU',
      sectionHeading: 'Valitse suosikkisi päivän hetkeen',
      fromPrefix: 'alk.',
      lounasCardTagline: 'Tuoreita kulhoja ja lämpimiä suosikkeja lounashintaan arkisin.',
      regularCardTagline: 'Koko päivän saatavilla olevat kulhot, pastat ja burgerit.',
      sandwichesCardTagline: 'Rapeat avokadoleivät, nachot, soft tacot ja sushi mountain.',
      drinksCardTagline: 'Kermainen avokadopirtelö, marjasmoothiet ja tuore kahvi.',
      viewLounasBtn: 'AVAA LOUNASMENU →',
      viewRegularBtn: 'AVAA À LA CARTE →',
      viewSandwichesBtn: 'AVAA AVOKADOLEIVÄT →',
      viewDrinksBtn: 'AVAA JUOMALISTA →',
      hotDish: 'Lämmin annos',
      proteinsHeading: 'VALITSE PROTEIINI',
      addonsHeading: 'Lisukkeet & Lasten menu',
      extraProtein: 'Extra proteiini',
      extraAvocado: 'Extra avocado',
      kidsMenu: 'Lasten menu',
      pirteloHeading: 'JUOMAT',
      kahvitHeading: 'KAHVIT',
      allergyHeading: 'TÄRKEÄÄ TIETOA',
      closeModal: 'Sulje menu'
    },
    dietary: {
      'gluten-free': 'Gluteeniton',
      vegan: 'Vegaaninen',
      vegetarian: 'Kasvis'
    },
    hours: {
      heading: 'Aukioloajat',
      weekday: 'Ma–Pe',
      saturday: 'La',
      sunday: 'Su',
      lounasLabel: 'Lounasaika',
      quote: 'Good food. Good mood.'
    },
    location: {
      heading: 'Sijainti',
      directions: 'Avaa Google Mapsissa'
    },
    contact: {
      heading: 'Ota yhteyttä!',
      subtitle: 'Kysyttävää allergeeneista, ryhmätilauksista tai palautteesta? Laita meille viestiä.',
      contactPerson: 'Yhteyshenkilö',
      phone: 'Puhelin',
      email: 'Sähköposti',
      nameLabel: 'Nimesi',
      emailLabel: 'Sähköpostiosoitteesi',
      messageLabel: 'Viestisi',
      submitLabel: 'LÄHETÄ VIESTI →',
      sendingLabel: 'Lähetetään...',
      successMessage: 'Kiitos viestistäsi! Palaamme sinulle pian.',
      errorMessage: 'Viestin lähetys epäonnistui. Yritä uudelleen tai soita meille.',
      missingKeyMessage: 'Yhteydenottolomake ei ole vielä käytössä. Soita meille suoraan.'
    },
    footer: {
      hashtags: '#fresh #healthy #avocado #helsinki',
      rights: 'Kaikki oikeudet pidätetään.',
      backToTop: 'Takaisin ylös'
    }
  },
  en: {
    nav: {
      menu: 'MENU',
      hours: 'Opening Hours',
      info: 'INFO',
      founder: 'FOUNDER',
      location: 'Location',
      contact: 'CONTACT',
      skipToContent: 'Skip to content'
    },
    hero: {
      headline: 'Fresh, seasonal, refined — and above all, good!',
      ctaMenu: 'EXPLORE MENU ↓',
      ctaLocation: 'Find Us'
    },
    founder: {
      eyebrow: 'FOUNDER',
      heading: 'A passion for good food and better wellbeing.',
      story:
        'The Avocado Cafeteria was born from a simple idea: bringing fresh, nourishing, thoughtfully crafted avocado bowls, toasts, and shakes to the heart of Pasila in a warm and welcoming setting. Every dish is made to brighten your day.'
    },
    tabs: {
      lounas: 'Lunch',
      regular: 'Regular Menu',
      sandwiches: 'Avocado Toasts & Bites',
      drinks: 'Drinks & Coffee'
    },
    menu: {
      sectionEyebrow: 'MENU',
      sectionHeading: 'Crafted fresh for every part of your day',
      fromPrefix: 'from',
      lounasCardTagline: 'Fresh poke bowls and warm favorites at weekday lunch prices.',
      regularCardTagline: 'All-day bowls, avocado pasta, baked potatoes, and burgers.',
      sandwichesCardTagline: 'Artisan avocado toasts, nachos supreme, soft tacos, and sushi mountain.',
      drinksCardTagline: 'Creamy avocado shakes, berry smoothies, and freshly brewed coffee.',
      viewLounasBtn: 'VIEW LUNCH MENU →',
      viewRegularBtn: 'VIEW REGULAR MENU →',
      viewSandwichesBtn: 'VIEW TOASTS & BITES →',
      viewDrinksBtn: 'VIEW DRINKS →',
      hotDish: 'Hot Dish',
      proteinsHeading: 'CHOOSE YOUR PROTEIN',
      addonsHeading: 'Add-ons & Kids Menu',
      extraProtein: 'Extra protein',
      extraAvocado: 'Extra avocado',
      kidsMenu: 'Kids menu',
      pirteloHeading: 'JUOMAT · DRINKS',
      kahvitHeading: 'KAHVIT · COFFEE',
      allergyHeading: 'IMPORTANT INFO',
      closeModal: 'Close menu'
    },
    dietary: {
      'gluten-free': 'Gluten-free',
      vegan: 'Vegan',
      vegetarian: 'Vegetarian'
    },
    hours: {
      heading: 'Opening Hours',
      weekday: 'Mon–Fri',
      saturday: 'Sat',
      sunday: 'Sun',
      lounasLabel: 'Lunch Hours',
      quote: 'Good food. Good mood.'
    },
    location: {
      heading: 'Location',
      directions: 'Open in Google Maps'
    },
    contact: {
      heading: 'Get in touch!',
      subtitle: 'Questions about allergens, group orders, or feedback? Send us a quick message.',
      contactPerson: 'Contact Person',
      phone: 'Phone',
      email: 'Email',
      nameLabel: 'Your Name',
      emailLabel: 'Your Email',
      messageLabel: 'Your Message',
      submitLabel: 'SEND MESSAGE →',
      sendingLabel: 'Sending...',
      successMessage: 'Thank you for your message! We will get back to you soon.',
      errorMessage: 'Something went wrong. Please try again or call us directly.',
      missingKeyMessage: 'Contact form is not configured yet. Please reach us by phone.'
    },
    footer: {
      hashtags: '#fresh #healthy #avocado #helsinki',
      rights: 'All rights reserved.',
      backToTop: 'Back to top'
    }
  }
} as const;

export function useTranslations(lang: Locale) {
  return ui[lang] ?? ui[defaultLang];
}
