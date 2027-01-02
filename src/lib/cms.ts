import { createReader } from '@keystatic/core/reader';
import keystaticConfig from '../../keystatic.config';

export interface ProteinOption {
  nameFi: string;
  nameEn: string;
}

export interface SiteInfo {
  name: string;
  taglineFi: string;
  taglineEn: string;
  heroTitleFi: string;
  heroTitleEn: string;
  founderTitleFi: string;
  founderTitleEn: string;
  founderBodyFi: string;
  founderBodyEn: string;
  heroImage?: string | null;
  lunchCardImage?: string | null;
  regularCardImage?: string | null;
  toastsCardImage?: string | null;
  founderImage?: string | null;
  address: string;
  locationNoteFi: string;
  locationNoteEn: string;
  hoursWeekday: string;
  hoursSaturday: string;
  hoursSunday: string;
  lounasHoursFi: string;
  lounasHoursEn: string;
  kitchenNoticeFi: string;
  kitchenNoticeEn: string;
  holidayNoticeFi: string;
  holidayNoticeEn: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  allergyNoticeFi: string;
  allergyNoticeEn: string;
  extraProteinLounas: string;
  extraProteinRegular: string;
  extraAvocadoLounas: string;
  extraAvocadoRegular: string;
  kidsMenuLounas: string;
  kidsMenuRegular: string;
  proteinOptions: ProteinOption[];
}

export type DietaryTag = 'gluten-free' | 'vegan' | 'vegetarian';

export interface MenuMainItem {
  slug: string;
  title: string;
  titleEn: string;
  image?: string | null;
  lounasPrice: string;
  regularPrice: string;
  isAvailable: boolean;
  isHot: boolean;
  dietaryTags: DietaryTag[];
  descriptionFi: string;
  descriptionEn: string;
  order: number;
}

export interface MenuSandwichItem {
  slug: string;
  title: string;
  titleEn: string;
  image?: string | null;
  price: string;
  isAvailable: boolean;
  dietaryTags: DietaryTag[];
  descriptionFi: string;
  descriptionEn: string;
  order: number;
}

export interface MenuDrinkItem {
  slug: string;
  title: string;
  titleEn: string;
  image?: string | null;
  category: 'pirtelo' | 'kahvit';
  price: string;
  isAvailable: boolean;
  dietaryTags: DietaryTag[];
  descriptionFi: string;
  descriptionEn: string;
  order: number;
}

const DEFAULT_SITE_INFO: SiteInfo = {
  name: 'The Avocado Cafeteria',
  taglineFi: 'Tuoretta avokadoa jokaiseen päivään.',
  taglineEn: 'Fresh avocado for every day.',
  heroTitleFi: '',
  heroTitleEn: '',
  founderTitleFi: '',
  founderTitleEn: '',
  founderBodyFi: '',
  founderBodyEn: '',
  heroImage: null,
  lunchCardImage: null,
  regularCardImage: null,
  toastsCardImage: null,
  founderImage: null,
  address: 'Fredikanterasi 1, 00520 Helsinki',
  locationNoteFi: 'Mall Of Tripla - Pasila, 2. kerros',
  locationNoteEn: 'Mall Of Tripla - Pasila, 2nd floor',
  hoursWeekday: '10:00–20:00',
  hoursSaturday: '11:00–20:00',
  hoursSunday: '11:00–18:00',
  lounasHoursFi: 'Ma–Pe 10:00–15:00',
  lounasHoursEn: 'Mon–Fri 10:00–15:00',
  kitchenNoticeFi: 'Keittiö sulkeutuu 15 minuuttia ennen sulkemisaikaa',
  kitchenNoticeEn: 'Kitchen closes 15 minutes before closing time',
  holidayNoticeFi: '',
  holidayNoticeEn: '',
  contactName: 'Chau Pham',
  contactPhone: '0402170620',
  contactEmail: '',
  allergyNoticeFi: '',
  allergyNoticeEn: '',
  extraProteinLounas: '+4,00 €',
  extraProteinRegular: '+5,00 €',
  extraAvocadoLounas: '+2,50 €',
  extraAvocadoRegular: '+3,00 €',
  kidsMenuLounas: '10,00 €',
  kidsMenuRegular: '12,00 €',
  proteinOptions: []
};

function getReader() {
  return createReader(process.cwd(), keystaticConfig);
}

function sortMenuItems<T extends { order: number; title: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => {
    if (a.order !== b.order) return a.order - b.order;
    return a.title.localeCompare(b.title, 'fi');
  });
}

function normalizeSiteImage(value: string | null | undefined): string | null {
  const trimmed = value?.trim();
  if (!trimmed) return null;
  return trimmed.startsWith('/') ? trimmed : `/images/site/${trimmed}`;
}

export async function getSiteInfo(): Promise<SiteInfo> {
  const reader = getReader();
  const data = await reader.singletons.siteInfo.read();
  if (!data) return DEFAULT_SITE_INFO;

  return {
    name: data.name ?? DEFAULT_SITE_INFO.name,
    taglineFi: data.taglineFi ?? DEFAULT_SITE_INFO.taglineFi,
    taglineEn: data.taglineEn ?? DEFAULT_SITE_INFO.taglineEn,
    heroTitleFi: data.heroTitleFi ?? '',
    heroTitleEn: data.heroTitleEn ?? '',
    founderTitleFi: data.founderTitleFi ?? '',
    founderTitleEn: data.founderTitleEn ?? '',
    founderBodyFi: data.founderBodyFi ?? '',
    founderBodyEn: data.founderBodyEn ?? '',
    heroImage: normalizeSiteImage(data.heroImage),
    lunchCardImage: normalizeSiteImage(data.lunchCardImage),
    regularCardImage: normalizeSiteImage(data.regularCardImage),
    toastsCardImage: normalizeSiteImage(data.toastsCardImage),
    founderImage: normalizeSiteImage(data.founderImage),
    address: data.address ?? '',
    locationNoteFi: data.locationNoteFi ?? '',
    locationNoteEn: data.locationNoteEn ?? '',
    hoursWeekday: data.hoursWeekday ?? '',
    hoursSaturday: data.hoursSaturday ?? '',
    hoursSunday: data.hoursSunday ?? '',
    lounasHoursFi: data.lounasHoursFi ?? '',
    lounasHoursEn: data.lounasHoursEn ?? '',
    kitchenNoticeFi: data.kitchenNoticeFi ?? '',
    kitchenNoticeEn: data.kitchenNoticeEn ?? '',
    holidayNoticeFi: data.holidayNoticeFi ?? '',
    holidayNoticeEn: data.holidayNoticeEn ?? '',
    contactName: data.contactName ?? '',
    contactPhone: data.contactPhone ?? '',
    contactEmail: data.contactEmail ?? '',
    allergyNoticeFi: data.allergyNoticeFi ?? '',
    allergyNoticeEn: data.allergyNoticeEn ?? '',
    extraProteinLounas: data.extraProteinLounas ?? '',
    extraProteinRegular: data.extraProteinRegular ?? '',
    extraAvocadoLounas: data.extraAvocadoLounas ?? '',
    extraAvocadoRegular: data.extraAvocadoRegular ?? '',
    kidsMenuLounas: data.kidsMenuLounas ?? '',
    kidsMenuRegular: data.kidsMenuRegular ?? '',
    proteinOptions: (data.proteinOptions ?? []).map((p) => ({
      nameFi: p.nameFi ?? '',
      nameEn: p.nameEn ?? ''
    }))
  };
}

export async function getMenuMain(): Promise<MenuMainItem[]> {
  const reader = getReader();
  const entries = await reader.collections.menuMain.all();

  const items: MenuMainItem[] = entries
    .filter((entry) => entry.entry.isAvailable !== false)
    .map((entry) => ({
      slug: entry.slug,
      title: entry.entry.title ?? '',
      titleEn: entry.entry.titleEn ?? '',
      image: entry.entry.image ?? null,
      lounasPrice: entry.entry.lounasPrice ?? '',
      regularPrice: entry.entry.regularPrice ?? '',
      isAvailable: entry.entry.isAvailable ?? true,
      isHot: entry.entry.isHot ?? false,
      dietaryTags: [...(entry.entry.dietaryTags ?? [])] as DietaryTag[],
      descriptionFi: entry.entry.descriptionFi ?? '',
      descriptionEn: entry.entry.descriptionEn ?? '',
      order: entry.entry.order ?? 0
    }));

  return sortMenuItems(items);
}

export async function getMenuSandwiches(): Promise<MenuSandwichItem[]> {
  const reader = getReader();
  const entries = await reader.collections.menuSandwiches.all();

  const items: MenuSandwichItem[] = entries
    .filter((entry) => entry.entry.isAvailable !== false)
    .map((entry) => ({
      slug: entry.slug,
      title: entry.entry.title ?? '',
      titleEn: entry.entry.titleEn ?? '',
      image: entry.entry.image ?? null,
      price: entry.entry.price ?? '',
      isAvailable: entry.entry.isAvailable ?? true,
      dietaryTags: [...(entry.entry.dietaryTags ?? [])] as DietaryTag[],
      descriptionFi: entry.entry.descriptionFi ?? '',
      descriptionEn: entry.entry.descriptionEn ?? '',
      order: entry.entry.order ?? 0
    }));

  return sortMenuItems(items);
}

export async function getMenuDrinks(): Promise<MenuDrinkItem[]> {
  const reader = getReader();
  const entries = await reader.collections.menuDrinks.all();

  const items: MenuDrinkItem[] = entries
    .filter((entry) => entry.entry.isAvailable !== false)
    .map((entry) => ({
      slug: entry.slug,
      title: entry.entry.title ?? '',
      titleEn: entry.entry.titleEn ?? '',
      image: entry.entry.image ?? null,
      category: entry.entry.category === 'kahvit' ? 'kahvit' : 'pirtelo',
      price: entry.entry.price ?? '',
      isAvailable: entry.entry.isAvailable ?? true,
      dietaryTags: [...(entry.entry.dietaryTags ?? [])] as DietaryTag[],
      descriptionFi: entry.entry.descriptionFi ?? '',
      descriptionEn: entry.entry.descriptionEn ?? '',
      order: entry.entry.order ?? 0
    }));

  return sortMenuItems(items);
}

export function getLowestPrice(prices: string[]): string | null {
  let lowestNum = Infinity;
  let lowestStr: string | null = null;

  for (const raw of prices) {
    const cleaned = raw.replace(/[^\d,]/g, '').replace(',', '.');
    const num = Number.parseFloat(cleaned);
    if (!Number.isNaN(num) && num < lowestNum) {
      lowestNum = num;
      lowestStr = raw;
    }
  }

  return lowestStr;
}
