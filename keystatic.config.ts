import { config, fields, collection, singleton } from '@keystatic/core';

const priceValidation = {
  isRequired: false,
  pattern: {
    regex: /^\+?\d+,\d{2} €$/,
    message: 'Format must be e.g. 14,40 € or +4,00 €'
  }
} as const;

const dietaryTagOptions = [
  { label: 'Gluten-free', value: 'gluten-free' },
  { label: 'Vegan', value: 'vegan' },
  { label: 'Vegetarian', value: 'vegetarian' }
] as const;

export default config({
  storage: import.meta.env.DEV
    ? { kind: 'local' }
    : {
        kind: 'github',
        repo: 'The-Avocado-Cafeteria/avocado-cafeteria-web'
      },

  singletons: {
    siteInfo: singleton({
      label: 'Site Info & Hours',
      path: 'src/content/site-info',
      format: { data: 'json' },
      schema: {
        name: fields.text({ label: 'Name' }),
        taglineFi: fields.text({ label: 'Tagline (FI)' }),
        taglineEn: fields.text({ label: 'Tagline (EN)' }),

        heroTitleFi: fields.text({ label: 'Hero Headline (FI)', multiline: true }),
        heroTitleEn: fields.text({ label: 'Hero Headline (EN)', multiline: true }),
        founderTitleFi: fields.text({ label: 'Founder Heading (FI)' }),
        founderTitleEn: fields.text({ label: 'Founder Heading (EN)' }),
        founderBodyFi: fields.text({ label: 'Founder Story (FI)', multiline: true }),
        founderBodyEn: fields.text({ label: 'Founder Story (EN)', multiline: true }),

        heroImage: fields.image({
          label: 'Hero Image (Circular Bowl)',
          directory: 'public/images/site',
          publicPath: '/images/site/'
        }),
        lunchCardImage: fields.image({
          label: 'Menu Card Image — Lunch',
          directory: 'public/images/site',
          publicPath: '/images/site/'
        }),
        regularCardImage: fields.image({
          label: 'Menu Card Image — Regular Menu',
          directory: 'public/images/site',
          publicPath: '/images/site/'
        }),
        toastsCardImage: fields.image({
          label: 'Menu Card Image — Avocado Toasts & Bites',
          directory: 'public/images/site',
          publicPath: '/images/site/'
        }),
        founderImage: fields.image({
          label: 'Info / Founder Image (Arch Frame)',
          directory: 'public/images/site',
          publicPath: '/images/site/'
        }),

        address: fields.text({ label: 'Address' }),
        locationNoteFi: fields.text({ label: 'Location Note (FI)' }),
        locationNoteEn: fields.text({ label: 'Location Note (EN)' }),

        hoursWeekday: fields.text({ label: 'Hours (Mon–Fri)' }),
        hoursSaturday: fields.text({ label: 'Hours (Sat)' }),
        hoursSunday: fields.text({ label: 'Hours (Sun)' }),

        lounasHoursFi: fields.text({ label: 'Lounas Hours (FI)' }),
        lounasHoursEn: fields.text({ label: 'Lounas Hours (EN)' }),

        kitchenNoticeFi: fields.text({ label: 'Kitchen Notice (FI)' }),
        kitchenNoticeEn: fields.text({ label: 'Kitchen Notice (EN)' }),

        holidayNoticeFi: fields.text({ label: 'Holiday Notice (FI)', multiline: true }),
        holidayNoticeEn: fields.text({ label: 'Holiday Notice (EN)', multiline: true }),

        contactName: fields.text({ label: 'Contact Name' }),
        contactPhone: fields.text({ label: 'Contact Phone' }),
        contactEmail: fields.text({ label: 'Contact Email' }),

        allergyNoticeFi: fields.text({ label: 'Allergy Notice (FI)', multiline: true }),
        allergyNoticeEn: fields.text({ label: 'Allergy Notice (EN)', multiline: true }),

        extraProteinLounas: fields.text({ label: 'Extra Protein (Lounas)', validation: priceValidation }),
        extraProteinRegular: fields.text({ label: 'Extra Protein (Regular)', validation: priceValidation }),
        extraAvocadoLounas: fields.text({ label: 'Extra Avocado (Lounas)', validation: priceValidation }),
        extraAvocadoRegular: fields.text({ label: 'Extra Avocado (Regular)', validation: priceValidation }),
        kidsMenuLounas: fields.text({ label: 'Kids Menu (Lounas)', validation: priceValidation }),
        kidsMenuRegular: fields.text({ label: 'Kids Menu (Regular)', validation: priceValidation }),

        proteinOptions: fields.array(
          fields.object({
            nameFi: fields.text({ label: 'Protein Name (FI)' }),
            nameEn: fields.text({ label: 'Protein Name (EN)' })
          }),
          {
            label: 'Protein Options',
            itemLabel: (props) => props.fields.nameFi.value || 'Protein Option'
          }
        )
      }
    })
  },

  collections: {
    menuMain: collection({
      label: 'Menu: Main & Lounas',
      slugField: 'title',
      path: 'src/content/menu-main/*',
      format: { data: 'json' },
      schema: {
        title: fields.slug({ name: { label: 'Title (FI)', validation: { isRequired: false } } }),
        titleEn: fields.text({ label: 'Title (EN)' }),
        image: fields.image({
          label: 'Kuva / Dish Image',
          directory: 'public/images/menu',
          publicPath: '/images/menu/'
        }),
        lounasPrice: fields.text({ label: 'Lounas Price', validation: priceValidation }),
        regularPrice: fields.text({ label: 'Regular Price', validation: priceValidation }),
        isAvailable: fields.checkbox({ label: 'Available', defaultValue: true }),
        isHot: fields.checkbox({ label: 'Hot Dish', defaultValue: false }),
        dietaryTags: fields.multiselect({
          label: 'Dietary Tags',
          options: [...dietaryTagOptions]
        }),
        descriptionFi: fields.text({ label: 'Description (FI)', multiline: true }),
        descriptionEn: fields.text({ label: 'Description (EN)', multiline: true }),
        order: fields.integer({ label: 'Sort Order', validation: { isRequired: false } })
      }
    }),

    menuSandwiches: collection({
      label: 'Menu: Avokadoleivät & Bites',
      slugField: 'title',
      path: 'src/content/menu-sandwiches/*',
      format: { data: 'json' },
      schema: {
        title: fields.slug({ name: { label: 'Title (FI)', validation: { isRequired: false } } }),
        titleEn: fields.text({ label: 'Title (EN)' }),
        image: fields.image({
          label: 'Kuva / Dish Image',
          directory: 'public/images/menu',
          publicPath: '/images/menu/'
        }),
        price: fields.text({ label: 'Price', validation: priceValidation }),
        isAvailable: fields.checkbox({ label: 'Available', defaultValue: true }),
        dietaryTags: fields.multiselect({
          label: 'Dietary Tags',
          options: [...dietaryTagOptions]
        }),
        descriptionFi: fields.text({ label: 'Description (FI)', multiline: true }),
        descriptionEn: fields.text({ label: 'Description (EN)', multiline: true }),
        order: fields.integer({ label: 'Sort Order', validation: { isRequired: false } })
      }
    }),

    menuDrinks: collection({
      label: 'Menu: Juomat & Kahvit',
      slugField: 'title',
      path: 'src/content/menu-drinks/*',
      format: { data: 'json' },
      schema: {
        title: fields.slug({ name: { label: 'Title (FI)', validation: { isRequired: false } } }),
        titleEn: fields.text({ label: 'Title (EN)' }),
        image: fields.image({
          label: 'Kuva / Dish Image',
          directory: 'public/images/menu',
          publicPath: '/images/menu/'
        }),
        category: fields.select({
          label: 'Category',
          options: [
            { label: 'Pirtelö & Smoothiet', value: 'pirtelo' },
            { label: 'Kahvit', value: 'kahvit' }
          ],
          defaultValue: 'pirtelo'
        }),
        price: fields.text({ label: 'Price', validation: priceValidation }),
        isAvailable: fields.checkbox({ label: 'Available', defaultValue: true }),
        dietaryTags: fields.multiselect({
          label: 'Dietary Tags',
          options: [...dietaryTagOptions]
        }),
        descriptionFi: fields.text({ label: 'Description (FI)', multiline: true }),
        descriptionEn: fields.text({ label: 'Description (EN)', multiline: true }),
        order: fields.integer({ label: 'Sort Order', validation: { isRequired: false } })
      }
    })
  }
});
