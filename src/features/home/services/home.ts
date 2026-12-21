import { getLocalizedProfile } from '@/data/profile.js';
import type { Locale } from '@/i18n/types.js';
import { getAtlasWorlds, getContactLinks, getHeroKeywords, getNestStatus } from '../data/index.js';

export function getHomePageData(locale: Locale = 'en') {
  return {
    profile: getLocalizedProfile(locale),
    atlasWorlds: getAtlasWorlds(locale),
    nestStatus: getNestStatus(locale),
    heroKeywords: getHeroKeywords(locale),
    contactLinks: getContactLinks(locale),
  };
}
