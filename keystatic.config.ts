import { config, fields, collection, singleton } from '@keystatic/core';

const priceValidation = {
  isRequired: true,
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
        name: fields.text({ label: 'Name', validation: { isRequired: true } }),
        taglineFi: fields.text({ label: 'Tagline (FI)', validation: { isRequired: true } }),
        taglineEn: fields.text({ label: 'Tagline (EN)', validation: { isRequired: true } }),

        address: fields.text({ label: 'Address', validation: { isRequired: true } }),
        locationNoteFi: fields.text({ label: 'Location Note (FI)', validation: { isRequired: true } }),
        locationNoteEn: fields.text({ label: 'Location Note (EN)', validation: { isRequired: true } }),

        hoursWeekday: fields.text({ label: 'Hours (Mon–Fri)', validation: { isRequired: true } }),
        hoursSaturday: fields.text({ label: 'Hours (Sat)', validation: { isRequired: true } }),
        hoursSunday: fields.text({ label: 'Hours (Sun)', validation: { isRequired: true } }),

        lounasHoursFi: fields.text({ label: 'Lounas Hours (FI)', validation: { isRequired: true } }),
        lounasHoursEn: fields.text({ label: 'Lounas Hours (EN)', validation: { isRequired: true } }),

        kitchenNoticeFi: fields.text({ label: 'Kitchen Notice (FI)', validation: { isRequired: true } }),
        kitchenNoticeEn: fields.text({ label: 'Kitchen Notice (EN)', validation: { isRequired: true } }),

        holidayNoticeFi: fields.text({ label: 'Holiday Notice (FI)', multiline: true }),
        holidayNoticeEn: fields.text({ label: 'Holiday Notice (EN)', multiline: true }),

        contactName: fields.text({ label: 'Contact Name', validation: { isRequired: true } }),
        contactPhone: fields.text({ label: 'Contact Phone', validation: { isRequired: true } }),
        contactEmail: fields.text({ label: 'Contact Email' }),

        allergyNoticeFi: fields.text({
          label: 'Allergy Notice (FI)',
          multiline: true,
          validation: { isRequired: true }
        }),
        allergyNoticeEn: fields.text({
          label: 'Allergy Notice (EN)',
          multiline: true,
          validation: { isRequired: true }
        }),

        extraProteinLounas: fields.text({ label: 'Extra Protein (Lounas)', validation: priceValidation }),
        extraProteinRegular: fields.text({ label: 'Extra Protein (Regular)', validation: priceValidation }),
        extraAvocadoLounas: fields.text({ label: 'Extra Avocado (Lounas)', validation: priceValidation }),
        extraAvocadoRegular: fields.text({ label: 'Extra Avocado (Regular)', validation: priceValidation }),
        kidsMenuLounas: fields.text({ label: 'Kids Menu (Lounas)', validation: priceValidation }),
        kidsMenuRegular: fields.text({ label: 'Kids Menu (Regular)', validation: priceValidation }),

        proteinOptions: fields.array(
          fields.object({
            nameFi: fields.text({ label: 'Protein Name (FI)', validation: { isRequired: true } }),
            nameEn: fields.text({ label: 'Protein Name (EN)', validation: { isRequired: true } })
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
        title: fields.slug({ name: { label: 'Title (FI)', validation: { isRequired: true } } }),
        titleEn: fields.text({ label: 'Title (EN)' }),
        lounasPrice: fields.text({ label: 'Lounas Price', validation: priceValidation }),
        regularPrice: fields.text({ label: 'Regular Price', validation: priceValidation }),
        isAvailable: fields.checkbox({ label: 'Available', defaultValue: true }),
        isHot: fields.checkbox({ label: 'Hot Dish', defaultValue: false }),
        dietaryTags: fields.multiselect({
          label: 'Dietary Tags',
          options: [...dietaryTagOptions]
        }),
        descriptionFi: fields.text({
          label: 'Description (FI)',
          multiline: true,
          validation: { isRequired: true }
        }),
        descriptionEn: fields.text({
          label: 'Description (EN)',
          multiline: true,
          validation: { isRequired: true }
        }),
        order: fields.integer({ label: 'Sort Order', validation: { isRequired: true } })
      }
    }),

    menuSandwiches: collection({
      label: 'Menu: Avokadoleivät & Bites',
      slugField: 'title',
      path: 'src/content/menu-sandwiches/*',
      format: { data: 'json' },
      schema: {
        title: fields.slug({ name: { label: 'Title (FI)', validation: { isRequired: true } } }),
        titleEn: fields.text({ label: 'Title (EN)' }),
        price: fields.text({ label: 'Price', validation: priceValidation }),
        isAvailable: fields.checkbox({ label: 'Available', defaultValue: true }),
        dietaryTags: fields.multiselect({
          label: 'Dietary Tags',
          options: [...dietaryTagOptions]
        }),
        descriptionFi: fields.text({
          label: 'Description (FI)',
          multiline: true,
          validation: { isRequired: true }
        }),
        descriptionEn: fields.text({
          label: 'Description (EN)',
          multiline: true,
          validation: { isRequired: true }
        }),
        order: fields.integer({ label: 'Sort Order', validation: { isRequired: true } })
      }
    }),

    menuDrinks: collection({
      label: 'Menu: Juomat & Kahvit',
      slugField: 'title',
      path: 'src/content/menu-drinks/*',
      format: { data: 'json' },
      schema: {
        title: fields.slug({ name: { label: 'Title (FI)', validation: { isRequired: true } } }),
        titleEn: fields.text({ label: 'Title (EN)' }),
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
        order: fields.integer({ label: 'Sort Order', validation: { isRequired: true } })
      }
    })
  }
});
