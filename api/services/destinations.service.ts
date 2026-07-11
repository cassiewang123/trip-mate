// 目的地与同行人群服务

import { getDestinationOptions, parseDestination, getCityProfile } from '../data/destinations.js';
import { companions } from '../data/companions.js';
import type { DestinationOption, Companion } from '../../shared/types.js';

export function listDestinations(): DestinationOption[] {
  return getDestinationOptions();
}

export function listCompanions(): Companion[] {
  return companions;
}

export function getCityByValue(value: string) {
  const { country, province, city } = parseDestination(value);
  const profile = getCityProfile(country, province, city);
  if (!profile) return null;
  return { country, province, city, profile };
}
