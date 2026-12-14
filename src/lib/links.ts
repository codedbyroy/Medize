/**
 * Outbound links that never need a stored coordinate. A facility in the seed
 * catalog has a name, a city and a state but no verified street address, so
 * directions are a Google Maps *search* (not a pin-drop) and phones are only
 * offered when the catalog holds a published number.
 */
import type { Facility } from '../../shared/types';

/** Google Maps search URL for a facility ("api=1" is the documented search endpoint). */
export function mapsSearchUrl(facility: Pick<Facility, 'nameEn' | 'city' | 'district' | 'stateNameEn'>): string {
  const where = [facility.nameEn, facility.city ?? facility.district, facility.stateNameEn]
    .filter((part): part is string => Boolean(part && String(part).trim()))
    .join(', ');
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(where)}`;
}

/** The number a visitor can actually dial: the verified helpline first, then a published phone. */
export function callableNumber(item: Pick<Facility, 'phone' | 'helpline'>): string | null {
  const number = item.helpline ?? item.phone;
  return number && /^[\d+\- ]{3,20}$/.test(number) ? number : null;
}
